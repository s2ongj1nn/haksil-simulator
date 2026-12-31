// 3D 화면에 쓰는 재질 무늬. 사진 없이 모두 계산해서 그린다(외부 이미지·저작권 문제 없음). 화면이 멈추지 않게 worker.js에서 돌린다.

// ── 이어 붙여도 티가 안 나는 잡음
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const smooth = (t) => t * t * (3 - 2 * t);
function lattice(px, py, seed) {
  const r = rng(seed), g = new Float32Array(px * py);
  for (let i = 0; i < g.length; i++) g[i] = r();
  return (u, v) => { // u, v: 0~1
    const x = u * px, y = v * py, x0 = Math.floor(x), y0 = Math.floor(y), fx = smooth(x - x0), fy = smooth(y - y0);
    const left = ((x0 % px) + px) % px, right = left + 1 === px ? 0 : left + 1;
    const top = ((y0 % py) + py) % py * px, bottom = top + px === g.length ? 0 : top + px;
    const a = g[top + left] * (1 - fx) + g[top + right] * fx;
    const b = g[bottom + left] * (1 - fx) + g[bottom + right] * fx;
    return a * (1 - fy) + b * fy;
  };
}
function fbm(px, py, octaves, seed) {
  const layers = Array.from({ length: octaves }, (_, i) => lattice(px << i, py << i, seed + i * 101));
  return (u, v) => { let s = 0, a = 0.5, n = 0; for (const l of layers) { s += l(u, v) * a; n += a; a *= 0.5; } return s / n; };
}
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const mix = (a, b, t) => a + (b - a) * t;
const known = new Map(), hex = (h) => { let c = known.get(h); if (!c) known.set(h, (c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)))); return c; };
const lerpHex = (a, b, t) => { const A = hex(a), B = hex(b); return [mix(A[0], B[0], t), mix(A[1], B[1], t), mix(A[2], B[2], t)]; };

const LINEAR = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 2.2);
// paint(u, v) → { c: [r,g,b] 0~255, h: 높이 0~1, r: 거칠기 0~1 }
// size: 무늬 한 장이 덮는 실제 크기(m), relief: 높이 1이 나타내는 실제 깊이(m)
export function surface(px, py, size, relief, paint) {
  const color = new Uint8Array(px * py * 4), sum = [0, 0, 0], H = new Float32Array(px * py), normal = new Uint8Array(px * py * 4);
  for (let j = 0, k = 0; j < py; j++) for (let i = 0; i < px; i++, k++) {
    const p = paint((i + 0.5) / px, (j + 0.5) / py, i, j);
    for (let c = 0; c < 3; c++) { color[k * 4 + c] = clamp(p.c[c], 0, 255); sum[c] += LINEAR[color[k * 4 + c]]; }
    color[k * 4 + 3] = clamp(p.r) * 255; // 거칠기는 투명도 자리에 함께 담는다
    H[k] = p.h ?? 0;
  }
  const sx = (relief * px) / size[0] / 2, sy = (relief * py) / size[1] / 2;
  for (let j = 0, k = 0; j < py; j++) for (let i = 0; i < px; i++, k++) {
    const l = H[j * px + ((i + px - 1) % px)], r = H[j * px + ((i + 1) % px)], d = H[((j + py - 1) % py) * px + i], u = H[((j + 1) % py) * px + i];
    let x = (l - r) * sx, y = (d - u) * sy; const n = 1 / Math.sqrt(x * x + y * y + 1);
    normal[k * 4] = (x * n * 0.5 + 0.5) * 255; normal[k * 4 + 1] = (y * n * 0.5 + 0.5) * 255; normal[k * 4 + 2] = (n * 0.5 + 0.5) * 255; normal[k * 4 + 3] = 255;
  }
  return { color, normal, px, py, size, tint: sum.map((v) => v / (px * py)) }; // tint: 평균 색(빛이 튈 때 쓴다)
}

// ── 바닥
// 오늘의집 layer 네이비 타일카페트: 가는 고리실이 줄지어 골이 진 짜임. 4장(1m)이 한 무늬.
export function carpet(q) {
  const n = 1024, soft = fbm(6, 6, 3, 11), yarn = lattice(256, 256, 12), fiber = lattice(512, 512, 13), tone = [0.0, 0.05, -0.04, 0.03];
  const ribs = 200; // 1m에 200줄 = 5mm 간격
  return surface(n, n, [1, 1], 0.0028, (u, v) => {
    const tx = u * 2, ty = v * 2, tile = (tx | 0) + (ty | 0) * 2, ex = Math.min(tx % 1, 1 - (tx % 1)), ey = Math.min(ty % 1, 1 - (ty % 1)), seam = Math.min(ex, ey) * 500; // 이음선까지 mm
    const row = Math.floor(v * ribs), wob = (yarn(u, v) - 0.5) * 0.25;
    const across = Math.abs(Math.sin(Math.PI * (v * ribs + wob)));
    const loops = 0.5 + 0.5 * Math.sin(Math.PI * 2 * (u * 170 + (row % 2) * 0.5 + yarn(v, u) * 0.6));
    const f = fiber(u, v), h = Math.pow(across, 0.7) * (0.68 + 0.2 * loops) + f * 0.12;
    const gap = clamp(1 - seam / 0.9);
    const k = clamp(0.24 + h * 0.5 + (f - 0.5) * 0.5 + (soft(u, v) - 0.5) * 0.22 + tone[tile]);
    return { c: [k * 255, (1 - gap * 0.55) * 255, 0], h: h * (1 - gap * 0.8), r: 0.96 }; // 색은 재질에서 입힌다: 실의 밝기, 이음선 어둡기
  });
}
// 현관 비닐 타일: 베이지 바탕에 잔 알갱이와 옅은 마블, 45cm
export function vinyl(q) {
  const n = 1024 * q, cloud = fbm(3, 3, 5, 21), grain = lattice(512, 512, 22), wear = fbm(4, 4, 4, 23);
  return surface(n, n, [0.9, 0.9], 0.0006, (u, v) => {
    const tx = (u * 2) % 1, ty = (v * 2) % 1, id = ((u * 2) | 0) + ((v * 2) | 0) * 2, e = Math.min(tx, 1 - tx, ty, 1 - ty) * 450, gap = clamp(1.4 - e);
    const k = clamp(0.5 + (cloud(u, v) - 0.5) * 1.1 + (grain(u, v) - 0.5) * 0.28 + [0, 0.05, -0.05, 0.02][id]);
    const c = lerpHex('#b89d6f', '#dcc89c', k);
    return { c: c.map((x) => x * (1 - gap * 0.6)), h: 1 - gap + grain(u, v) * 0.06, r: 0.34 + wear(u, v) * 0.22 + gap * 0.3 };
  });
}
// ── 벽과 천장
export function plaster(q) {
  const n = 1024 * q, roll = fbm(90, 90, 2, 31), broad = fbm(3, 3, 3, 32), wear = fbm(18, 36, 3, 33);
  return surface(n, n, [1.6, 1.6], 0.0007, (u, v) => {
    const b = broad(u, v), grain = roll(u, v);
    const scuff = Math.max(0, wear(u, v) - 0.68) * Math.max(0, b - 0.42);
    const t = 0.97 + (b - 0.5) * 0.075 + (grain - 0.5) * 0.03 - scuff * 1.05;
    return { c: [236 * t, 235 * t, 230 * t], h: grain, r: 0.68 + (b - 0.5) * 0.16 };
  });
}
// 미네랄 텍스 천장: 30×60cm를 반 장씩 어긋나게, 벌레 먹은 듯한 잔구멍
export function ceiling(q) {
  const n = 1024 * q, r = rng(41), pits = new Float32Array(n * n), soft = fbm(24, 24, 3, 42), warm = fbm(3, 3, 3, 43);
  for (let k = 0; k < 2600; k++) {
    let x = r() * n, y = r() * n; const len = 2 + r() * 9 * q, a = r() * 6.28, rad = (0.7 + r() * 1.5) * q;
    for (let s = 0; s < len; s++) {
      x += Math.cos(a + (r() - 0.5) * 1.8); y += Math.sin(a + (r() - 0.5) * 1.8);
      for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j) / rad; if (d < 1) { const p = (((y + j) | 0) + n) % n * n + (((x + i) | 0) + n) % n; pits[p] = Math.max(pits[p], 1 - d * d); } }
    }
  }
  return surface(n, n, [1.2, 1.2], 0.0022, (u, v, i, j) => {
    const y = v * 4, x = u * 2 + ((y | 0) % 2) * 0.5, ex = Math.min(x % 1, 1 - (x % 1)) * 600, ey = Math.min(y % 1, 1 - (y % 1)) * 300, gap = clamp(1.7 - Math.min(ex, ey)), p = pits[j * n + i];
    const t = 0.97 + (warm(u, v) - 0.5) * 0.05 - p * 0.42 - gap * 0.35 + (soft(u, v) - 0.5) * 0.04;
    return { c: [236 * t, 238 * t, 241 * t], h: 1 - p * 0.8 - gap + soft(u, v) * 0.1, r: 0.92 };
  });
}
// ── 가구
export function woodgrain(q, dark, mid, light, { plank = 1, seed = 51, gloss = 0.42 } = {}) { // u 방향이 결
  const w = 1024 * q, h = 512 * q, warp = fbm(3, 4, 3, seed), fine = lattice(24, 512, seed + 1), pore = lattice(64, 512, seed + 2), figure = fbm(2, 7, 4, seed + 3);
  return surface(w, h, [1.2, 0.6], 0.0004, (u, v) => {
    const p = Math.floor(v * 8 * plank), off = plank ? ((p * 0.37) % 1) : 0, uu = (u + off) % 1;
    const ring = 0.5 + 0.5 * Math.sin((v * 34 + warp(uu, v) * 6.5) * Math.PI * 2 * 0.5), k = clamp(ring * 0.14 + fine(uu, v) * 0.42 + figure(uu, v) * 0.42 - 0.02 + (((p * 7) % 5) - 2) * 0.035 * plank);
    const c = k < 0.5 ? lerpHex(dark, mid, k * 2) : lerpHex(mid, light, k * 2 - 1), po = pore(uu, v) > 0.86 ? 0.82 : 1;
    return { c: c.map((x) => x * po), h: fine(uu, v) * 0.6 + (po < 1 ? 0 : 0.4), r: gloss + (1 - k) * 0.1 };
  });
}
// 매트리스 커버: 촘촘한 니트에 물결 누빔
export function quilt(q) {
  const n = 1024 * q, w1 = fbm(4, 4, 3, 61), knit = lattice(512, 512, 62), pill = fbm(40, 40, 2, 63), folds = fbm(6, 2, 3, 64);
  return surface(n, n, [0.5, 0.5], 0.0032, (u, v) => {
    const slack = folds(u, v) - 0.5;
    const crease = Math.exp(-Math.pow(slack * 17, 2)) * w1(u, v);
    const f = v * 5 + slack * 0.32 + 0.22 * Math.sin(u * Math.PI * 2 * 2) + 0.1 * Math.sin(u * Math.PI * 2 * 5 + 1.3), d = Math.abs((f - Math.floor(f)) - 0.5) * 2; // 0 가운데, 1 바늘땀
    const puff = Math.sqrt(1 - Math.pow(d, 3)), stitch = d > 0.965 && Math.sin(u * Math.PI * 2 * 90) > -0.4 ? 1 : 0;
    const weave = 0.5 + 0.25 * Math.sin(u * Math.PI * 2 * 230) + 0.25 * Math.sin(v * Math.PI * 2 * 230);
    const k = clamp(0.35 + puff * 0.28 + (knit(u, v) - 0.5) * 0.4 + (w1(u, v) - 0.5) * 0.2), c = lerpHex('#40434d', '#6d717d', k);
    return { c: c.map((x) => x * (1 - stitch * 0.1 - crease * 0.12)), h: slack * 0.7 - crease * 0.36 + puff * 0.82 + weave * 0.035 + pill(u, v) * 0.03, r: 0.93 };
  });
}
export function cork(q) {
  const n = 1024 * q, a = lattice(150, 150, 71), b = lattice(260, 260, 72), c0 = fbm(5, 5, 3, 73);
  return surface(n, n, [0.6, 0.6], 0.0012, (u, v) => {
    const g = a(u, v), s = b(u, v), k = clamp(g * 0.55 + s * 0.35 + (c0(u, v) - 0.5) * 0.4), dark = g < 0.17 ? 0.55 : 1;
    return { c: lerpHex('#7d5430', '#c99a63', k).map((x) => x * dark), h: g * 0.6 + s * 0.4, r: 0.94 };
  });
}
export function cardboard(q) {
  const n = 512 * q, f = lattice(20, 256, 81), s = lattice(256, 256, 82), b = fbm(3, 3, 3, 83);
  return surface(n, n, [0.5, 0.5], 0.0005, (u, v) => {
    const flute = 0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 70), k = clamp(0.45 + (f(u, v) - 0.5) * 0.35 + (s(u, v) - 0.5) * 0.3 + (b(u, v) - 0.5) * 0.4 + flute * 0.05);
    return { c: lerpHex('#94693f', '#c79f70', k), h: flute * 0.5 + s(u, v) * 0.3, r: 0.88 };
  });
}
// 세로로 곱게 문지른 금속
export function brushed(q) {
  const w = 512 * q, h = 512 * q, l = lattice(512, 5, 91), m = fbm(3, 3, 3, 92);
  return surface(w, h, [0.5, 0.5], 0.00004, (u, v) => {
    const k = l(u, v), haze = m(u, v) - 0.5;
    const t = 0.96 + k * 0.08 + haze * 0.1;
    return { c: [120 * t, 117 * t, 115 * t], h: k, r: 0.15 + k * 0.06 + haze * 0.21 };
  });
}
// 도장한 철판·플라스틱의 아주 옅은 오렌지 껍질 결 (색은 재질에서 곱한다)
export function orangePeel(q) {
  const n = 512 * q, f = fbm(60, 60, 2, 95), m = fbm(4, 4, 3, 96);
  return surface(n, n, [0.4, 0.4], 0.0003, (u, v) => ({ c: [255, 255, 255].map((x) => x * (0.965 + m(u, v) * 0.035)), h: f(u, v), r: 0.9 + (m(u, v) - 0.5) * 0.2 }));
}
export function fabric(q) {
  const n = 512 * q, k0 = lattice(256, 256, 97), b = fbm(4, 4, 3, 98);
  return surface(n, n, [0.2, 0.2], 0.0009, (u, v) => {
    const a = Math.sin(u * Math.PI * 2 * 64), c = Math.sin(v * Math.PI * 2 * 64), over = a * c > 0 ? Math.abs(a) : Math.abs(c), t = 0.72 + over * 0.2 + (k0(u, v) - 0.5) * 0.2 + (b(u, v) - 0.5) * 0.1;
    return { c: [255 * t, 255 * t, 255 * t], h: over, r: 0.95 };
  });
}

const wood = (...a) => (q) => woodgrain(q, ...a), thin = { gloss: 0.5, plank: 0 };
// 실물 게시판의 사진 대신 산과 하늘을 그린 작은 엽서 네 장을 한 무늬로 묶는다.
function postcards() {
  const palettes = [
    ['#497bad', '#f7c599', '#685a76', '#32394a'],
    ['#985d78', '#ffd493', '#b75938', '#502938'],
    ['#75acbd', '#f3edcb', '#3c837b', '#1d4343'],
    ['#34395d', '#da9895', '#60517a', '#28253d'],
  ];
  const ridge = fbm(24, 4, 5, 165);
  return surface(512, 128, [0.6, 0.15], 0, (u, v) => {
    const index = Math.floor(u * 4), x = u * 4 - index;
    const [sky, horizon, far, near] = palettes[index];
    let c = lerpHex(horizon, sky, clamp((v - 0.4) * 1.65));
    const sun = index % 2 ? 0.68 : 0.32;
    if ((x - sun) ** 2 + (v - 0.72) ** 2 < 0.009) c = hex('#fff5da');
    if (v < 0.28 + ridge(u, 0.25) * 0.44) c = hex(far);
    if (v < 0.06 + ridge(u, 0.75) * 0.39) c = hex(near);
    return { c, r: 0.46 };
  });
}

export const TEXTURES = {
  postcards, carpet, vinyl, plaster, ceiling, quilt, cork, cardboard, brushed, orangePeel, fabric,
  walnut: wood('#47291b', '#6e4431', '#885a43', { seed: 51 }),
  espresso: wood('#3a3533', '#4d4744', '#5a5450', { ...thin, seed: 57 }),
  oak: (q) => woodgrain(q / 2, '#a97c4c', '#cda371', '#e2c398', { ...thin, seed: 63 }),
  honey: (q) => woodgrain(q / 2, '#4d3319', '#6e4b28', '#85603a', { ...thin, seed: 66, gloss: 0.42 }),
  orange: wood('#9c5a14', '#bd731f', '#cf8a35', { ...thin, seed: 68, gloss: 0.42 }),
  molding: (q) => woodgrain(q / 2, '#9c9c9c', '#d8d8d8', '#ffffff', { ...thin, seed: 71, gloss: 0.45 }), // 색은 재질에서 곱한다
};
