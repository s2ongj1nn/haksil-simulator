// 사실적인 학실: 벽·천장·조명·창문·문·세면대·벽 게시물. 치수는 data.js를 그대로 쓴다(cm → m).
import * as THREE from 'three';
import { ROOM, SILL, MAT, PILLARS, WINDOW, DOOR, SINK } from '../data.js';
import { Kit } from './kit.js';

const c = (v) => v / 100;
const W = c(ROOM.w), D = c(ROOM.d), H = c(ROOM.h);

export const PANEL = { xs: [1.35, 3.45, 5.65], w: 1.194, d: 0.294, y: H + 0.009, z: D / 2 }; // 천장에 묻힌 평판 조명
const VENTS = [[2.35, 0.62], [4.55, 2.42]]; // 네모 송풍구
// 천장판을 뚫어 조명과 송풍구가 안으로 들어가 보이게 할 자리: 가운데 x, z와 절반 크기
export const HOLES = [...PANEL.xs.map((x) => [x, PANEL.z, PANEL.w / 2, PANEL.d / 2]), ...VENTS.map(([x, z]) => [x, z, 0.2, 0.2])];
// 창유리와 거울이 놓이는 자리 (index.js에서 반사면을 붙인다)
export const GLASS = { x: -0.061, y0: c(WINDOW.y0), y1: c(WINDOW.y0 + WINDOW.h), z0: c(WINDOW.z0), z1: c(WINDOW.z1) };
export const MIRROR = { x: W - 0.0165, y0: 1.095, y1: 1.885, z0: c(SINK.z0 + SINK.z1) / 2 - 0.195, z1: c(SINK.z0 + SINK.z1) / 2 + 0.195 };

// 벽마다 따로 만든다. 밖에서 볼 때 앞을 가리는 벽을 숨기기 위해서다.
export function buildRoom(m) {
  const kits = {}, open = (name, solid) => (kits[name] = new Kit(m, solid));
  const inner = open('inner'), north = open('north'), south = open('south'), east = open('east'), west = open('west'), roof = open('roof', false), pillars = open('pillars');
  const northDecor = open('northDecor', false), southDecor = open('southDecor', false), eastDecor = open('eastDecor', false);
  const wall = m.wall(), skirt = m.paint('#584d4c', 0.42), cut = m.plain('#000000', 1, { emissive: '#7d8487' }), top2 = m.pillarTop();
  let k = inner;
  // 방향이 있는 면: 가운데(x, y, z), 크기(w, h), 바라보는 쪽
  const face = (to, w, h, pos, rot, mat = wall, step = 0.04, opt) => to.sheet(w, h, step, mat, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot)).setPosition(...pos), opt);
  const N = [0, 0, 0], S = [0, Math.PI, 0], E = [0, -Math.PI / 2, 0], Wt = [0, Math.PI / 2, 0], UP = [-Math.PI / 2, 0, 0]; // 위쪽(게시판), 아래쪽(화이트보드), 문, 창문 벽

  // ── 바닥
  const x0 = c(MAT.x0), x1 = c(MAT.x1), top = c(MAT.h);
  const flat = (a, b, y, mat, shift) => face(k, b - a, D, [(a + b) / 2, y, D / 2], UP, mat, 0.025, { shift, world: true });
  flat(x0, x1, top, m.carpet(), [1 - (x1 % 1), 0]); flat(x1 - 0.02, W, 0, m.vinyl(), [0.13, 0]);
  const strip = m.molding();
  for (let z = 0; z < D - 0.01; z += 1.2) { const len = Math.min(1.2, D - z) - 0.0006; k.box(0.029, top + 0.0035, len, x1 - 0.0085, 0, z + len / 2, strip, 0.0045, { turn: true }); }

  // ── 벽
  face(north, W, H, [W / 2, H / 2, 0], N); face(south, W, H, [W / 2, H / 2, D], S); face(east, D, H, [W, H / 2, D / 2], E);
  const wz0 = c(WINDOW.z0), wz1 = c(WINDOW.z1), wy0 = c(WINDOW.y0), wy1 = wy0 + c(WINDOW.h);
  const part = (za, zb, ya, yb) => face(west, zb - za, yb - ya, [0, (ya + yb) / 2, (za + zb) / 2], Wt);
  part(0, wz0, 0, H); part(wz1, D, 0, H); part(wz0, wz1, wy1, H); part(wz0, wz1, 0, wy0);
  const seam = m.plain('#c9cdc8', 0.8); // 벽 판 이음
  for (const z of [0, D]) { k = z ? south : north; const s = z ? D - 0.0003 : 0.0003; for (let x = 0.92; x < W; x += 0.92) k.box(0.0016, H, 0.0005, x, 0, s, seam, 0); k.box(W, 0.0014, 0.0005, W / 2, 1.99, s, seam, 0); }
  k = east; k.box(0.0005, 0.0014, D, W - 0.0003, 1.99, D / 2, seam, 0);
  const base = (w, d, x, z) => k.box(w, 0.09, d, x, 0, z, skirt, 0.003);
  k = north; base(W, 0.007, W / 2, 0.0035); k = south; base(W, 0.007, W / 2, D - 0.0035);
  k = east; base(0.007, c(DOOR.z0) - 0.05, W - 0.0035, (c(DOOR.z0) - 0.05) / 2); base(0.007, D - c(DOOR.z1) - 0.05, W - 0.0035, (D + c(DOOR.z1) + 0.05) / 2);
  k = pillars; for (const p of PILLARS) { const w = c(p.x1 - p.x0), d = c(p.z1 - p.z0), x = c(p.x0 + p.x1) / 2, z = c(p.z0 + p.z1) / 2; k.box(w, H, d, x, 0, z, m.pillar(), 0.004); base(w + 0.014, d + 0.014, x, z); }

  // ── 창틀 아래 낮은 벽과 창문
  const sd = c(SILL.x1), sl = c(SILL.z1), sh = c(SILL.h);
  k = inner; k.box(sd, sh - 0.022, sl, sd / 2, 0, sl / 2, wall, 0.003); k.box(sd + 0.014, 0.022, sl, (sd + 0.014) / 2, sh - 0.022, sl / 2, m.paint('#e3e1d9', 0.32), 0.006, { step: 0.03 }); base(0.007, sl, sd + 0.0035, sl / 2);
  const alu = m.paint('#c4c8ca', 0.36, { metalness: 0.25 }), gasket = m.rubber();
  k = west;
  const zm = (wz0 + wz1) / 2, ty = wy0 + 0.66, depth = 0.09;
  for (const z of [wz0, wz1]) k.box(depth, wy1 - wy0, 0.004, -depth / 2, wy0, z, wall, 0); k.box(depth, 0.004, wz1 - wz0, -depth / 2, wy1 - 0.002, zm, wall, 0); k.box(depth, 0.004, wz1 - wz0, -depth / 2, wy0 - 0.002, zm, m.paint('#e3e1d9', 0.32), 0);
  const bar = (h, d, y, z, x = -0.045, t = 0.05) => k.box(t, h, d, x, y, z, alu, 0.002);
  for (const z of [wz0 + 0.028, wz1 - 0.028]) bar(wy1 - wy0, 0.056, wy0, z); bar(wy1 - wy0, 0.07, wy0, zm, -0.042, 0.058); bar(0.05, wz1 - wz0, wy0, zm); bar(0.05, wz1 - wz0, wy1 - 0.05, zm); bar(0.06, wz1 - wz0, ty, zm, -0.042, 0.058);
  for (const [a, b] of [[wz0 + 0.056, zm - 0.035], [zm + 0.035, wz1 - 0.056]]) { // 아래 여닫이창
    const w = b - a, y = wy0 + 0.05, h = ty - y, z = (a + b) / 2;
    for (const q of [a + 0.021, b - 0.021]) k.box(0.03, h, 0.042, -0.03, y, q, alu, 0.003); for (const q of [y, y + h - 0.042]) k.box(0.03, 0.042, w, -0.03, q, z, alu, 0.003);
    for (const q of [a + 0.044, b - 0.044]) k.box(0.006, h - 0.08, 0.004, -0.044, y + 0.04, q, gasket, 0); k.box(0.018, 0.02, 0.09, -0.008, y + 0.012, z, m.satin(), 0.005);
  }
  k.box(0.075, 0.08, wz1 - wz0 + 0.06, 0.02, wy1 - 0.075, zm, m.paint('#d9d8d1', 0.42), 0.012); k.rod([0.03, wy1 - 0.1, wz0 + 0.03], [0.03, wy1 - 0.1, wz1 - 0.03], 0.017, m.cloth('#d8d5cb')); // 롤 블라인드

  // ── 천장, 조명, 환기구
  k = roof; face(roof, W, D, [W / 2, H, D / 2], [Math.PI / 2, 0, 0], m.ceiling(HOLES), 0.08);
  const trim = m.paint('#c9cccd', 0.4), { z } = PANEL, lip = m.plain('#ffffff', 0.6, { emissive: '#e9f1ff', emissiveIntensity: 0.3 });
  for (const x of PANEL.xs) for (const q of [-1, 1]) { // 얇은 테두리와, 덮개 빛을 받는 안쪽 턱
    k.box(PANEL.w + 0.03, 0.005, 0.016, x, H - 0.005, z + q * (PANEL.d / 2 + 0.007), trim, 0.0015); k.box(0.016, 0.005, PANEL.d, x + q * (PANEL.w / 2 + 0.007), H - 0.005, z, trim, 0.0015);
    k.box(PANEL.w, 0.013, 0.002, x, H - 0.003, z + q * PANEL.d / 2, lip, 0); k.box(0.002, 0.013, PANEL.d, x + q * PANEL.w / 2, H - 0.003, z, lip, 0);
  }
  // 바깥 네모(한 변 a, 높이 ya)에서 안쪽 네모(b, yb)로 이어지는 네 면
  const funnel = (x, vz, a, ya, b, yb, mat, both) => {
    const p = [], at = (s, y, i) => [x + (s / 2) * [-1, 1, 1, -1][i], y, vz + (s / 2) * [-1, -1, 1, 1][i]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.push(...at(a, ya, i), ...at(a, ya, j), ...at(b, yb, j), ...at(a, ya, i), ...at(b, yb, j), ...at(b, yb, i)); }
    if (both) for (let i = p.length / 9 - 1; i >= 0; i--) { const t = p.slice(i * 9, i * 9 + 9); p.push(...t.slice(0, 3), ...t.slice(6, 9), ...t.slice(3, 6)); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); k.add(g, mat);
  };
  const vent = m.paint('#dcd7cb', 0.5);
  for (const [x, vz] of VENTS) {
    funnel(x, vz, 0.47, H - 0.001, 0.46, H - 0.006, vent); funnel(x, vz, 0.46, H - 0.006, 0.395, H - 0.004, vent); // 평평한 테
    for (let i = 0; i < 3; i++) { const s = 0.395 - i * 0.105; funnel(x, vz, s, H - 0.004 + i * 0.003, s - 0.075, H + 0.036, vent, true); }
    k.box(0.095, 0.003, 0.095, x, H + 0.003, vz, vent, 0.001); k.box(0.4, 0.001, 0.4, x, H + 0.037, vz, m.black(), 0);
  }
  // 창가의 천장형 에어컨: 넓은 덮개와 길게 난 바람 날개
  const ac = m.paint('#ebebe8', 0.4), groove = m.paint('#6f7274', 0.6);
  k.box(0.46, 0.026, 1.2, 0.38, H - 0.026, 1.2, ac, 0.012); k.box(0.094, 0.001, 1.014, 0.505, H - 0.0268, 1.2, groove, 0); k.box(0.086, 0.004, 1.006, 0.505, H - 0.0295, 1.2, ac, 0.0015); for (const x of [0.43, 0.265]) k.box(0.0025, 0.001, 1.15, x, H - 0.0266, 1.2, groove, 0);
  k.rod([6.3, H - 0.035, 2.62], [6.3, H, 2.62], 0.045, trim, 28);

  // ── 문
  k = east;
  const dz0 = c(DOOR.z0), dz1 = c(DOOR.z1), dh = c(DOOR.h), dm = (dz0 + dz1) / 2, dw = dz1 - dz0, frame = m.orange(), leaf = m.paint('#cda551', 0.42, { clearcoat: 0.25, clearcoatRoughness: 0.45 });
  for (const z of [dz0 - 0.022, dz1 + 0.022]) k.box(0.05, dh + 0.045, 0.044, W - 0.02, 0, z, frame, 0.002, { turn: true }); k.box(0.05, 0.044, dw + 0.088, W - 0.02, dh, dm, frame, 0.002);
  k.box(0.03, dh - 0.01, dw - 0.006, W - 0.016, 0.007, dm, leaf, 0.0015);
  const fx = W - 0.031, satin = m.satin(), black = m.black();
  for (const y of [0.25, 1.05, 1.86]) k.rod([fx - 0.002, y, dz1 + 0.001], [fx - 0.002, y + 0.1, dz1 + 0.001], 0.007, satin); // 경첩
  k.box(0.034, 0.07, 0.17, fx - 0.017, 1.17, dz0 + 0.085, m.paint('#17181a', 0.28, { clearcoat: 0.6 }), 0.008); k.box(0.002, 0.045, 0.07, fx - 0.0345, 1.183, dz0 + 0.11, m.plain('#050506', 0.08), 0);
  k.rod([fx, 1.07, dz0 + 0.075], [fx - 0.014, 1.07, dz0 + 0.075], 0.017, satin, 24); k.rod([fx, 0.965, dz0 + 0.075], [fx - 0.009, 0.965, dz0 + 0.075], 0.026, satin, 28); k.rod([fx, 0.965, dz0 + 0.075], [fx - 0.05, 0.965, dz0 + 0.075], 0.009, satin); k.tube([[fx - 0.05, 0.965, dz0 + 0.07], [fx - 0.052, 0.965, dz0 + 0.12], [fx - 0.046, 0.962, dz0 + 0.19]], 0.009, satin);
  k.box(0.045, 0.055, 0.21, fx - 0.0225, dh - 0.09, dz1 - 0.2, satin, 0.01); k.box(0.012, 0.008, 0.24, fx - 0.05, dh - 0.03, dz1 - 0.28, satin, 0.002, { rot: [0, 0.35, 0] }); k.box(0.012, 0.008, 0.2, fx - 0.05, dh - 0.022, dz1 - 0.42, satin, 0.002, { rot: [0, -0.5, 0] });
  k.box(0.045, 0.05, 0.24, fx - 0.0225, dh - 0.055, dz0 + 0.14, satin, 0.003);
  k.box(0.13, 0.22, 0.3, W - 0.065, 2.3, dz0 + 0.1, m.paint('#7d8083', 0.5), 0.008); k.box(0.012, 0.14, 0.02, W - 0.006, 2.16, dz0 + 0.12, trim, 0.002);
  for (const [z, w, h, col] of [[1.55, 0.07, 0.1, '#ecece8'], [1.635, 0.062, 0.11, '#8f959b'], [1.725, 0.1, 0.095, '#ecece8'], [1.805, 0.045, 0.095, '#ecece8']]) k.box(0.02, h, w, W - 0.01, 1.32, z, m.paint(col, 0.38), 0.004);
  k.box(0.001, 0.035, 0.066, W - 0.0206, 1.365, 1.725, m.plain('#8d978c', 0.15), 0); k.box(0.001, 0.026, 0.045, W - 0.0206, 1.38, 1.55, m.plain('#8d978c', 0.15), 0); k.rod([W - 0.018, 1.375, 1.635], [W - 0.026, 1.375, 1.635], 0.02, black, 24);

  // ── 세면대 (공사로 복구한 모습)
  k = inner;
  const cz = c(SINK.z0 + SINK.z1) / 2, sy = c(SINK.h), china = m.plain('#f3f3ef', 0.08, { clearcoat: 1, clearcoatRoughness: 0.04 });
  const profile = [[0, -0.175], [0.3, -0.172], [0.62, -0.145], [0.86, -0.085], [0.97, -0.03], [1, -0.008], [0.99, 0], [0.955, 0.001], [0.93, -0.006], [0.86, -0.05], [0.72, -0.095], [0.45, -0.125], [0.14, -0.134], [0, -0.135]];
  k.lathe(profile, W - 0.235, sy, cz, china, [0.205, 1, 0.268], 72); k.block(0.3, 0.12, 0.42, W - 0.235, sy - 0.15, cz, china); k.box(0.115, 0.13, 0.46, W - 0.058, sy - 0.13, cz, china, 0.025);
  k.rod([W - 0.235, sy - 0.1345, cz], [W - 0.235, sy - 0.1305, cz], 0.022, m.chrome(), 28);
  k.rod([W - 0.075, sy - 0.002, cz], [W - 0.075, sy + 0.045, cz], 0.021, m.chrome(), 28); k.tube([[W - 0.075, sy + 0.04, cz], [W - 0.1, sy + 0.075, cz], [W - 0.15, sy + 0.082, cz], [W - 0.185, sy + 0.062, cz]], 0.0115, m.chrome()); k.tube([[W - 0.075, sy + 0.045, cz], [W - 0.07, sy + 0.07, cz], [W - 0.105, sy + 0.115, cz]], 0.007, m.chrome());
  k.rod([W - 0.235, sy - 0.17, cz], [W - 0.235, sy - 0.33, cz], 0.016, m.chrome(), 24); k.tube([[W - 0.235, sy - 0.3, cz], [W - 0.232, sy - 0.38, cz], [W - 0.18, sy - 0.41, cz], [W - 0.135, sy - 0.38, cz], [W - 0.13, sy - 0.33, cz], [W - 0.1, sy - 0.31, cz], [W, sy - 0.31, cz]], 0.016, m.chrome(), 60);
  for (const q of [-0.09, 0.09]) { k.rod([W, 0.42, cz + q], [W - 0.04, 0.42, cz + q], 0.011, m.chrome()); k.tube([[W - 0.04, 0.42, cz + q], [W - 0.07, 0.5, cz + q * 0.9], [W - 0.075, sy - 0.12, cz + q * 0.4]], 0.006, m.satin()); }

  // ── 콘센트
  const outlet = (x, y, z, s) => { k = z ? south : north; k.box(0.074, 0.118, 0.009, x, y, z + s * 0.0045, m.white(), 0.003); for (const q of [0.03, 0.082]) { k.rod([x, y + q, z + s * 0.009], [x, y + q, z + s * 0.0094], 0.0185, m.paint('#d5d3cc', 0.5), 24); for (const e of [-0.0085, 0.0085]) k.rod([x + e, y + q, z + s * 0.0094], [x + e, y + q, z + s * 0.0098], 0.0026, black); } };
  outlet(1.78, 0.24, 0, 1); outlet(5.05, 0.24, 0, 1); outlet(0.86, 0.32, D, -1); outlet(4.35, 0.3, D, -1);

  // ── 벽에 걸린 것
  {
    k = northDecor;
    // 안내판·코르크보드·화이트보드·옷걸이·거울. 사진과 글자는 공개 페이지라 비워 둔다.
    const frameBox = (x, y, z, w, h, t, d, mat, s, lie) => { // 액자 테두리 (s: 튀어나오는 방향)
      const put = (ww, hh, xx, yy, turn) => (lie ? k.box(d, hh, ww, x + s * d / 2, yy, z + xx, mat, t * 0.1, { turn }) : k.box(ww, hh, d, x + xx, yy, z + s * d / 2, mat, t * 0.1, { turn }));
      put(w, t, 0, y); put(w, t, 0, y + h - t); put(t, h - 2 * t + 0.001, -w / 2 + t / 2, y + t - 0.0005, true); put(t, h - 2 * t + 0.001, w / 2 - t / 2, y + t - 0.0005, true);
    };
    // 벽에 지는 그림자용: 벽에 딱 붙은 상자
    const wood = m.oak(); k.block(0.62, 0.9, 0.022, 1.25, 1.18, 0.011, wood); for (const x of [2.9, 4.25]) k.block(1.15, 0.85, 0.02, x, 1.35, 0.01, wood);
    southDecor.block(0.94, 0.74, 0.018, 2.5, 1.1, D - 0.009, wood); southDecor.block(0.8, 0.01, 0.065, 2.5, 1.085, D - 0.0325, wood); eastDecor.block(0.026, 0.88, 0.48, W - 0.013, 1.05, cz, wood);
    const burg = m.paint('#3d1826', 0.3, { clearcoat: 0.5 }), sheet = m.plain('#f1f1ec', 0.22, { clearcoat: 1, clearcoatRoughness: 0.12 });
    frameBox(1.25, 1.18, 0, 0.62, 0.9, 0.042, 0.022, burg, 1); k.box(0.55, 0.83, 0.006, 1.25, 1.215, 0.005, sheet, 0);
    for (const [x, y, w, h, col] of [[1.085, 1.95, 0.16, 0.07, '#d9b93b'], [1.25, 1.95, 0.15, 0.07, '#d9743a'], [1.415, 1.95, 0.16, 0.07, '#a8203a'], [1.12, 1.235, 0.23, 0.06, '#8c1d2e'], [1.38, 1.235, 0.23, 0.06, '#232326']]) k.box(w, h, 0.0006, x, y, 0.0083, m.plain(col, 0.25, { clearcoat: 1, clearcoatRoughness: 0.12 }), 0);
    for (const [x, seed] of [[2.9, 1], [4.25, 2]]) {
      frameBox(x, 1.35, 0, 1.15, 0.85, 0.034, 0.02, m.oak(), 1); k.box(1.09, 0.79, 0.008, x, 1.38, 0.004, m.cork(), 0, { shift: [seed * 0.37, 0] });
      const pins = ['#c02c2c', '#e2bf3a', '#2f62b5', '#e8e8e4', '#3c8a4e'];
      // 실물 사진과 글자 대신 풍경 엽서와 메모를 붙인다.
      const cards = seed === 1
        ? [[-0.36, 1.76, -0.07], [-0.14, 1.81, 0.03], [0.1, 1.77, -0.03], [0.35, 1.82, 0.04],
           [-0.33, 1.49, 0.05], [-0.08, 1.53, -0.04], [0.18, 1.48, 0.06]]
        : [[-0.32, 1.8, 0.04], [0.12, 1.74, -0.06], [0.34, 1.51, 0.05]];
      cards.forEach(([dx, y, angle], i) => {
        const px = x + dx, opt = { rot: [0, 0, angle] };
        k.box(0.165, 0.205, 0.001, px, y, 0.009, m.paint('#f4f2ea', 0.85), 0, opt);
        k.box(0.145, 0.145, 0.001, px, y + 0.04, 0.0102, m.postcards(), 0, { ...opt, shift: [((i + seed) % 4 + 0.5) / 4, 0.5] });
        k.ball(0.006, px, y + 0.196, 0.014, m.paint(pins[i % pins.length], 0.25));
      });
      for (const [dx, y, col] of [[0.41, 1.43, '#f3e08a'], [-0.43, 1.66, '#b8cce7'], [0.02, 1.67, '#ecc7cb']]) {
        k.box(0.09, 0.09, 0.001, x + dx, y, 0.012, m.paint(col, 0.85), 0, { rot: [0, 0, dx * 0.3] });
      }
    }
    k = southDecor;
    const bz = D, al = m.satin();
    frameBox(2.5, 1.1, bz, 0.94, 0.74, 0.022, 0.018, al, -1); k.box(0.9, 0.7, 0.008, 2.5, 1.12, bz - 0.005, m.plain('#eceae2', 0.12, { clearcoat: 1, clearcoatRoughness: 0.06 }), 0);
    for (const i of [-1, 1]) for (const y of [1.095, 1.805]) k.box(0.045, 0.045, 0.022, 2.5 + i * 0.4525, y, bz - 0.011, m.paint('#4c4d47', 0.5), 0.005);
    k.box(0.8, 0.008, 0.06, 2.5, 1.086, bz - 0.035, al, 0.002); for (const [x, col] of [[2.3, '#1b1b1d'], [2.46, '#1b1b1d'], [2.62, '#1f3f9a'], [2.77, '#1b1b1d']]) { k.rod([x - 0.06, 1.102, bz - 0.036], [x + 0.045, 1.102, bz - 0.036], 0.0078, m.paint('#e9e9e6', 0.35)); k.rod([x + 0.045, 1.102, bz - 0.036], [x + 0.07, 1.102, bz - 0.036], 0.0085, m.paint(col, 0.35)); }
    const peg = m.honey(), hz = bz - 0.018; // 마름모 옷걸이
    for (let i = 0; i < 4; i++) { const a = 3.45 + i * 0.2, b = a + 0.2; k.box(0.262, 0.022, 0.011, (a + b) / 2, 1.689, hz, peg, 0.003, { rot: [0, 0, 0.7] }); k.box(0.262, 0.022, 0.011, (a + b) / 2, 1.689, hz + 0.011, peg, 0.003, { rot: [0, 0, -0.7] }); }
    for (let i = 0; i <= 4; i++) for (const y of i === 0 || i === 4 ? [1.615, 1.785] : [1.615, 1.785]) { const x = 3.45 + i * 0.2; k.rod([x, y, bz - 0.004], [x, y + 0.012, bz - 0.085], 0.0085, peg); k.ball(0.0145, x, y + 0.013, bz - 0.088, peg); }
    k = eastDecor;
    const mz = cz, my = 1.05, mw = 0.48, mh = 0.88;
    frameBox(W, my, mz, mw, mh, 0.05, 0.026, m.honey(), -1, true); frameBox(W - 0.018, my + 0.036, mz, mw - 0.072, mh - 0.072, 0.012, 0.012, m.paint('#a98247', 0.4, { metalness: 0.3 }), -1, true);
  }
  // 방을 밖에서 볼 때 보이는 벽 두께
  for (const [to, w, d, x, z] of [[north, W + 0.2, 0.1, W / 2, -0.052], [south, W + 0.2, 0.1, W / 2, D + 0.052], [east, 0.1, D, W + 0.052, D / 2], [west, 0.1, D, -0.152, D / 2]]) to.box(w, 0.004, d, x, H - 0.004, z, cut, 0, { ghost: true });
  for (const p of PILLARS) pillars.box(c(p.x1 - p.x0), 0.002, c(p.z1 - p.z0), c(p.x0 + p.x1) / 2, H - 0.001, c(p.z0 + p.z1) / 2, top2, 0, { ghost: true });
  return Object.fromEntries(Object.entries(kits).map(([name, kit]) => [name, kit.build()]));
}
