// 방의 빛 계산. 천장 조명에서 바로 오는 빛과 벽·바닥·가구에 튄 빛을, 정해진 점마다 광선을 쏘아 구한다.
// 화면을 그리는 코드와 무관한 순수 계산이라 worker.js 여러 개가 나눠 돌린다. 길이 단위는 m.
import { ROOM, MAT, WINDOW } from '../data.js';

const W = ROOM.w / 100, H = ROOM.h / 100, D = ROOM.d / 100, CELL = 0.3;
export const LAMP = { xs: [1.35, 3.45, 5.65], w: 1.194, d: 0.294, y: H - 0.003, z: D / 2, color: [20.3, 20.3, 19.6] };

// ── 방의 여섯 면을 CELL 간격 칸으로 나눈다. 튄 빛은 칸마다 한 값으로 본다.
const nx = Math.ceil(W / CELL), ny = Math.ceil(H / CELL), nz = Math.ceil(D / CELL);
const SIDES = [[ny, nz], [ny, nz], [nx, nz], [nx, nz], [nx, ny], [nx, ny]]; // x=0, x=W, y=0, y=H, z=0, z=D
const START = SIDES.reduce((a, [p, q]) => [...a, a[a.length - 1] + p * q], [0]);
export const ROOM_CELLS = START[6];
const cell = (v, max, n) => Math.min(n - 1, Math.max(0, Math.floor((v / max) * n)));
function roomCell(side, x, y, z) {
  if (side < 2) return START[side] + cell(y, H, ny) * nz + cell(z, D, nz);
  if (side < 4) return START[side] + cell(x, W, nx) * nz + cell(z, D, nz);
  return START[side] + cell(x, W, nx) * ny + cell(y, H, ny);
}
function roomPoint(i, out) { // 칸 번호 → 위치와 방향
  const side = START.findIndex((s, k) => i < START[k + 1]), k = i - START[side], q = SIDES[side][1], a = (Math.floor(k / q) + 0.5) / SIDES[side][0], b = ((k % q) + 0.5) / q;
  const e = 0.004, s = side % 2 ? -1 : 1;
  if (side < 2) out.set([side ? W - e : e, a * H, b * D, s, 0, 0]); else if (side < 4) out.set([a * W, side === 3 ? H - e : 0.02, b * D, 0, s, 0]); else out.set([a * W, b * H, side === 5 ? D - e : e, 0, 0, s]);
}
// 칸마다의 색 (tints: 재질별 평균 색)
export function roomTints(tints) {
  const out = new Float32Array(ROOM_CELLS * 3), p = new Float32Array(6);
  for (let i = 0; i < ROOM_CELLS; i++) {
    roomPoint(i, p);
    const x = p[0] * 100, y = p[1] * 100, z = p[2] * 100;
    out.set(i < START[1] && z > WINDOW.z0 && z < WINDOW.z1 && y > WINDOW.y0 && y < WINDOW.y0 + WINDOW.h ? [0.09, 0.1, 0.1] : i >= START[2] && i < START[3] ? (x < MAT.x1 ? tints.carpet : tints.vinyl) : i >= START[3] && i < START[4] ? tints.ceiling : tints.wall, i * 3);
  }
  return out;
}

// ── 상자 묶음 하나(가구 한 개, 또는 방에 붙은 것들)를 빨리 뒤지기 위한 나무. 상자 9칸: 최소 xyz, 최대 xyz, 색 rgb
export function plant(blocks) {
  const n = blocks.length / 9, order = Array.from({ length: n }, (_, i) => i), box = [], info = [];
  const grow = (a, b) => {
    const at = info.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (let i = a; i < b; i++) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], blocks[order[i] * 9 + k]); hi[k] = Math.max(hi[k], blocks[order[i] * 9 + 3 + k]); }
    box.push(...lo, ...hi); info.push(0, 0, 0);
    if (b - a <= 3) { info[at * 3 + 1] = a; info[at * 3 + 2] = b; } else {
      const k = [0, 1, 2].reduce((m, i) => (hi[i] - lo[i] > hi[m] - lo[m] ? i : m), 0), mid = (a + b) >> 1, part = order.slice(a, b).sort((p, q) => blocks[p * 9 + k] + blocks[p * 9 + 3 + k] - blocks[q * 9 + k] - blocks[q * 9 + 3 + k]);
      part.forEach((v, i) => { order[a + i] = v; });
      grow(a, mid); grow(mid, b);
    }
    info[at * 3] = info.length / 3; // 이 가지를 건너뛰면 갈 곳
  };
  if (n) grow(0, n);
  return { n, blocks, order: new Int32Array(order), box: new Float32Array(box), info: new Int32Array(info), count: info.length / 3 };
}

// scene: [{ tree, x, y, z, cos, sin, base }] base: 이 묶음의 첫 면 번호
let hitFace = 0;
// 가장 가까운 것까지의 거리. any면 max 안에 무엇이든 있으면 바로 0을 준다.
function shoot(scene, ox, oy, oz, dx, dy, dz, max, any) {
  let best = max; hitFace = -1;
  for (const s of scene) {
    const { tree } = s; if (!tree.n) continue;
    const rx = ox - s.x, rz = oz - s.z, px = rx * s.cos - rz * s.sin, pz = rx * s.sin + rz * s.cos, py = oy - s.y;
    const ix = 1 / (dx * s.cos - dz * s.sin + 1e-9), iz = 1 / (dx * s.sin + dz * s.cos + 1e-9), iy = 1 / (dy + 1e-9), { box, info, blocks, order, count } = tree;
    for (let i = 0; i < count;) {
      const b = i * 6; let a = (box[b] - px) * ix, c = (box[b + 3] - px) * ix, t0, t1;
      if (a < c) { t0 = a; t1 = c; } else { t0 = c; t1 = a; }
      a = (box[b + 1] - py) * iy; c = (box[b + 4] - py) * iy; if (a > c) { const q = a; a = c; c = q; } if (a > t0) t0 = a; if (c < t1) t1 = c;
      a = (box[b + 2] - pz) * iz; c = (box[b + 5] - pz) * iz; if (a > c) { const q = a; a = c; c = q; } if (a > t0) t0 = a; if (c < t1) t1 = c;
      if (t0 > t1 || t1 < 0 || t0 > best) { i = info[i * 3]; continue; }
      for (let j = info[i * 3 + 1]; j < info[i * 3 + 2]; j++) {
        const q = order[j] * 9; let axis = 0;
        a = (blocks[q] - px) * ix; c = (blocks[q + 3] - px) * ix; if (a < c) { t0 = a; t1 = c; } else { t0 = c; t1 = a; }
        a = (blocks[q + 1] - py) * iy; c = (blocks[q + 4] - py) * iy; if (a > c) { const w = a; a = c; c = w; } if (a > t0) { t0 = a; axis = 1; } if (c < t1) t1 = c;
        a = (blocks[q + 2] - pz) * iz; c = (blocks[q + 5] - pz) * iz; if (a > c) { const w = a; a = c; c = w; } if (a > t0) { t0 = a; axis = 2; } if (c < t1) t1 = c;
        if (t0 > 0 && t0 <= t1 && t0 < best) { if (any) return 0; best = t0; hitFace = s.base + order[j] * 6 + axis * 2 + ((axis ? (axis === 1 ? iy : iz) : ix) > 0 ? 0 : 1); }
      }
      i++;
    }
  }
  return best;
}
function inside(scene, x, y, z) { // 점이 상자 속에 묻혔는지
  for (const s of scene) {
    const { tree } = s; if (!tree.n) continue;
    const rx = x - s.x, rz = z - s.z, px = rx * s.cos - rz * s.sin, pz = rx * s.sin + rz * s.cos, py = y - s.y, { box, info, blocks, order, count } = tree;
    for (let i = 0; i < count;) {
      const b = i * 6;
      if (px < box[b] || px > box[b + 3] || py < box[b + 1] || py > box[b + 4] || pz < box[b + 2] || pz > box[b + 5]) { i = info[i * 3]; continue; }
      for (let j = info[i * 3 + 1]; j < info[i * 3 + 2]; j++) { const q = order[j] * 9; if (px > blocks[q] && px < blocks[q + 3] && py > blocks[q + 1] && py < blocks[q + 4] && pz > blocks[q + 2] && pz < blocks[q + 5]) return true; }
      i++;
    }
  }
  return false;
}

const spread = (i, k) => (0.5 + i * (k ? 0.5698402909980532 : 0.7548776662466927)) % 1; // 고르게 흩어진 수열
const fan = new Map(); // 반구로 고르게 퍼진 방향들 (정면에 가까울수록 많다)
function directions(n) {
  if (!fan.has(n)) { const f = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const r = Math.sqrt((i + 0.5) / n), a = Math.PI * 2 * spread(i, 0); f.set([r * Math.cos(a), r * Math.sin(a), Math.sqrt(1 - r * r)], i * 3); } fan.set(n, f); }
  return fan.get(n);
}
// 점 하나에 닿는 빛. glow가 있으면 튄 빛까지 더해 rgb와 트인 정도(a)를, 없으면 바로 온 빛과 광선이 닿은 면 번호를 준다.
function light(scene, x, y, z, ax, ay, az, code, shadow, rays, glow, out, at, faces, fat) {
  const px = x + ax * 0.0025, py = y + ay * 0.0025, pz = z + az * 0.0025, turn = code ? code - 1 : 0;
  let sum = 0;
  for (const lx of LAMP.xs) for (let i = 0; i < shadow; i++) {
    const n = i + turn * shadow, dx = lx + (spread(n, 0) - 0.5) * LAMP.w - px, dz = LAMP.z + (spread(n, 1) - 0.5) * LAMP.d - pz, dy = LAMP.y - py, r = Math.sqrt(dx * dx + dy * dy + dz * dz), c = (dx * ax + dy * ay + dz * az) / r;
    if (c > 0 && dy > 0 && shoot(scene, px, py, pz, dx / r, dy / r, dz / r, r, true)) sum += (c * dy) / (r * r * r);
  }
  sum *= (LAMP.w * LAMP.d) / shadow;
  const f = directions(rays), a = (turn / 16) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), s = az < 0 ? -1 : 1, k = -1 / (s + az), m = ax * ay * k; // 법선에 맞춘 좌표축
  let R = 0, G = 0, B = 0, far = 0;
  for (let i = 0; i < rays; i++) {
    const u = f[i * 3] * ca - f[i * 3 + 1] * sa, v = f[i * 3] * sa + f[i * 3 + 1] * ca, w = f[i * 3 + 2];
    const dx = u * (1 + s * ax * ax * k) + v * m + w * ax, dy = u * s * m + v * (s + ay * ay * k) + w * ay, dz = -u * s * ax - v * ay + w * az;
    const tx = dx > 0 ? (W - px) / dx : Math.max(-px, 0.03) / -dx, ty = dy > 0 ? (H - py) / dy : -py / dy, tz = dz > 0 ? (D - pz) / dz : -pz / dz, room = Math.min(tx, ty, tz), t = shoot(scene, px, py, pz, dx, dy, dz, room, false);
    const face = hitFace >= 0 ? hitFace : roomCell(room === tx ? (dx > 0 ? 1 : 0) : room === ty ? (dy > 0 ? 3 : 2) : dz > 0 ? 5 : 4, px + dx * t, py + dy * t, pz + dz * t);
    if (glow) { R += glow[face * 3]; G += glow[face * 3 + 1]; B += glow[face * 3 + 2]; far += Math.min(1, t / 0.5); } else faces[fat + i] = face;
  }
  out[at] = sum * LAMP.color[0] + R / rays; out[at + 1] = sum * LAMP.color[1] + G / rays; out[at + 2] = sum * LAMP.color[2] + B / rays; out[at + 3] = far / rays;
}

// ── 1단계: 면마다 바로 온 빛과, 그 면에서 보이는 다른 면들
export const LOOKS = 24;
export function survey(scene, from, to) {
  const out = new Float32Array((to - from) * 4), faces = new Int32Array((to - from) * LOOKS), p = new Float32Array(6);
  for (let i = from; i < to; i++) {
    if (i < ROOM_CELLS) roomPoint(i, p); else {
      const s = scene.findLast((q) => q.base <= i), b = s.tree.blocks, k = i - s.base, q = Math.floor(k / 6) * 9, axis = (k % 6) >> 1, side = k % 2;
      const at = [0, 1, 2].map((j) => (j === axis ? b[q + j + side * 3] : (b[q + j] + b[q + j + 3]) / 2)), n = [0, 0, 0]; n[axis] = side ? 1 : -1;
      p.set([at[0] * s.cos + at[2] * s.sin + s.x, at[1] + s.y, -at[0] * s.sin + at[2] * s.cos + s.z, n[0] * s.cos + n[2] * s.sin, n[1], -n[0] * s.sin + n[2] * s.cos]);
    }
    light(scene, p[0], p[1], p[2], p[3], p[4], p[5], 0, 6, LOOKS, null, out, (i - from) * 4, faces, (i - from) * LOOKS);
  }
  return { out, faces };
}
// ── 2단계: 빛이 여러 번 튄 결과 (면마다 내보내는 빛)
export function bounce(direct, faces, tints) {
  const n = tints.length / 3; let now = new Float32Array(n * 3), next = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) now[i * 3 + c] = direct[i * 4 + c] * tints[i * 3 + c];
  for (let step = 0; step < 7; step++) {
    for (let i = 0; i < n; i++) {
      let r = 0, g = 0, b = 0;
      for (let k = i * LOOKS; k < (i + 1) * LOOKS; k++) { const f = faces[k] * 3; r += now[f]; g += now[f + 1]; b += now[f + 2]; }
      next[i * 3] = (direct[i * 4] + r / LOOKS) * tints[i * 3]; next[i * 3 + 1] = (direct[i * 4 + 1] + g / LOOKS) * tints[i * 3 + 1]; next[i * 3 + 2] = (direct[i * 4 + 2] + b / LOOKS) * tints[i * 3 + 2];
    }
    [now, next] = [next, now];
  }
  return now;
}
// ── 3단계: 화면에 쓸 점마다의 빛. points 7칸: 위치, 방향, 무늬 번호. 묻힌 점은 트인 정도를 -1로 둔다.
export function gather(scene, part, points, from, to, glow, shadow, rays) {
  const out = new Float32Array((to - from) * 4), { x, y, z, cos, sin } = part;
  for (let i = from; i < to; i++) {
    const q = i * 7, a = points[q], b = points[q + 2], n = points[q + 3], m = points[q + 5], ax = n * cos + m * sin, az = -n * sin + m * cos, px = a * cos + b * sin + x, py = points[q + 1] + y, pz = -a * sin + b * cos + z, at = (i - from) * 4;
    if (inside(scene, px + ax * 0.0025, py + points[q + 4] * 0.0025, pz + az * 0.0025)) { out[at + 3] = -1; continue; }
    light(scene, px, py, pz, ax, points[q + 4], az, points[q + 6], points[q + 6] ? Math.ceil(shadow / 3) : shadow, points[q + 6] ? Math.ceil(rays / 2) : rays, glow, out, at);
  }
  return out;
}
// 천장은 조명과 나란해서 바로 받는 빛이 없다. 덮개 둘레로 새어 퍼지는 빛을 거리에 따라 더한다. (세기는 사진의 천장 밝기에 맞춘 값)
export function spill(out, points) {
  for (let i = 0; i < out.length / 4; i++) {
    let e = 0.24; for (const x of LAMP.xs) e += 0.4 * Math.exp(-Math.hypot(Math.max(0, Math.abs(points[i * 7] - x) - LAMP.w / 2), Math.max(0, Math.abs(points[i * 7 + 2] - LAMP.z) - LAMP.d / 2)) / 0.42);
    out[i * 4] += e * 0.95; out[i * 4 + 1] += e * 0.98; out[i * 4 + 2] += e * 1.06;
  }
  return out;
}
// ── 4단계: 넓은 면은 4×4칸이 서로 다른 광선을 쐈으므로 섞어서 고르게 만들고, 묻힌 점은 둘레 값으로 채운다
export function settle(out, grids) {
  for (const [from, gx, gy] of grids) for (const [step, count, line, lines] of [[4, gx, gx * 4, gy], [gx * 4, gy, 4, gx]]) {
    const row = new Float32Array(count * 4);
    for (let j = 0; j < lines; j++) {
      const at = from * 4 + j * line;
      for (let i = 0; i < count; i++) {
        let w = 0, r = 0, g = 0, b = 0, a = 0;
        for (let k = -2; k <= 2; k++) { const p = i + k; if (p < 0 || p >= count) continue; const q = at + p * step; if (out[q + 3] < 0) continue; const v = k === 2 || k === -2 ? 0.5 : 1; w += v; r += out[q] * v; g += out[q + 1] * v; b += out[q + 2] * v; a += out[q + 3] * v; }
        if (w) { row[i * 4] = r / w; row[i * 4 + 1] = g / w; row[i * 4 + 2] = b / w; row[i * 4 + 3] = a / w; } else row[i * 4 + 3] = -1;
      }
      for (let i = 0; i < count; i++) for (let c = 0; c < 4; c++) out[at + i * step + c] = row[i * 4 + c];
    }
  }
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < out.length; i += 4) if (out[i + 3] >= 0) { r += out[i]; g += out[i + 1]; b += out[i + 2]; n++; }
  for (let i = 0; i < out.length; i += 4) if (out[i + 3] < 0) { out[i] = (r / n) * 0.4; out[i + 1] = (g / n) * 0.4; out[i + 2] = (b / n) * 0.4; out[i + 3] = 0.3; }
  return out;
}
