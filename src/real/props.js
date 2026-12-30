// 가구와 물건의 사실적인 모양. 정면은 +z, 가로는 x, 바닥은 y=0. 크기(m)는 배치의 값을 그대로 따른다.
import { Kit } from './kit.js';

const rand = (seed) => { let s = seed; return () => { s = (s * 16807 + 11) % 2147483647; return s / 2147483647; }; };
const TAU = Math.PI * 2;

// ── 책장 속 물건
const SPINES = ['#e9e4d8', '#27416d', '#7c2329', '#c39a35', '#2f5a44', '#4a3c63', '#b9b4a8', '#1f1f22', '#a8512c', '#d8d2c4', '#3e6f8c', '#6d2036'];
function books(k, x0, w, y, room, front, seed) {
  const r = rand(seed), paper = k.m.paint('#e8e1cf', 0.9);
  let x = x0;
  while (x < x0 + w - 0.02) {
    const t = 0.012 + r() * 0.026, h = Math.min(room - 0.015, 0.205 + r() * 0.055), d = 0.15 + r() * 0.03, set = r() * 0.008;
    if (x + t > x0 + w) break;
    const c = SPINES[Math.floor(r() * SPINES.length)], m = k.m.paint(c, 0.38 + r() * 0.25), z = front - set - d / 2, cx = x + t / 2;
    k.box(t - 0.001, h, 0.0035, cx, y, front - set - 0.0018, m, 0.0015);
    for (const s of [-1, 1]) k.box(0.0018, h, d, cx + s * (t / 2 - 0.0014), y, z, m, 0);
    k.box(t - 0.005, h - 0.006, d - 0.006, cx, y + 0.003, z - 0.001, paper, 0);
    if (r() > 0.35) { // 책등 띠와 라벨
      const tone = k.m.paint(r() > 0.5 ? '#efe9da' : '#c7a24a', 0.45);
      k.box(t - 0.004, 0.004 + r() * 0.012, 0.0008, cx, y + h * (0.12 + r() * 0.1), front - set + 0.0002, tone, 0);
      k.box(t - 0.007, h * (0.18 + r() * 0.2), 0.0008, cx, y + h * 0.5, front - set + 0.0002, tone, 0);
    }
    x += t + 0.0006;
  }
}
function crate(k, x, y, z, w, h, d, color = '#6d6d4c') { // 접이식 구멍 바구니
  const m = k.m.paint(color, 0.55), t = 0.004;
  k.box(w, t, d, x, y, z, m); k.block(w - 0.04, h - 0.03, d - 0.04, x, y, z, m);
  const face = (len, px, pz, turn) => {
    const put = (l, hh, a, yy, th = t) => (turn ? k.box(th, hh, l, px, y + yy, pz + a, m, 0.0012) : k.box(l, hh, th, px + a, y + yy, pz, m, 0.0012));
    for (const [yy, hh] of [[0, 0.025], [h * 0.47, 0.022], [h - 0.032, 0.032]]) put(len, hh, 0, yy, t * 1.6);
    const n = Math.max(4, Math.round(len / 0.026));
    for (let i = 0; i <= n; i++) put(0.009, h, -len / 2 + (len * i) / n + (i === 0 ? 0.0045 : i === n ? -0.0045 : 0), 0);
    for (const yy of [0.14, 0.26, 0.6, 0.72]) put(len, 0.008, 0, h * yy);
  };
  face(w, x, z + d / 2 - t, false); face(w, x, z - d / 2 + t, false); face(d, x - w / 2 + t, z, true); face(d, x + w / 2 - t, z, true);
}
function carton(k, x, y, z, w, h, d, color) { // 뚜껑 닫힌 종이 상자
  const m = k.m.card(color), tape = k.m.plain('#b8935c', 0.28, { clearcoat: 0.5 });
  k.box(w, h, d, x, y, z, m, 0.003);
  k.box(0.045, 0.0006, d * 0.99, x, y + h, z, tape, 0); k.box(0.045, h * 0.22, 0.0006, x, y + h * 0.78, z + d / 2 + 0.0002, tape, 0);
  k.box(w * 0.36, h * 0.24, 0.0008, x - w * 0.18, y + h * 0.36, z + d / 2 + 0.0004, k.m.paint('#efece4', 0.8), 0);
}
function lidBox(k, x, y, z, w, h, d, color, lid = '#f0efe9') { // 뚜껑 있는 정리함
  const m = k.m.paint(color, 0.42), l = k.m.paint(lid, 0.4);
  k.box(w * 0.96, h * 0.86, d * 0.96, x, y, z, m, 0.012); k.box(w, h * 0.13, d, x, y + h * 0.86, z, l, 0.008);
  for (const s of [-1, 1]) k.box(0.012, h * 0.2, d * 0.22, x + s * w * 0.49, y + h * 0.72, z, l, 0.003);
  k.box(w * 0.3, h * 0.2, 0.001, x, y + h * 0.4, z + d * 0.48 + 0.0006, k.m.paint('#f5f3ec', 0.75), 0);
}
function games(k, x, y, z, w, d, list, seed) { // 눕혀 쌓은 보드게임
  const r = rand(seed); let yy = y;
  for (const [c, c2] of list) {
    const h = 0.038 + r() * 0.018, ww = w * (0.86 + r() * 0.13), dx = (r() - 0.5) * 0.012;
    k.box(ww, h, d * 0.94, x + dx, yy, z, k.m.paint(c, 0.33, { clearcoat: 0.3 }), 0.0015);
    k.box(ww * 0.5, h * 0.42, 0.0008, x + dx - ww * 0.12, yy + h * 0.3, z + d * 0.47 + 0.0004, k.m.paint(c2, 0.35), 0);
    k.box(h * 0.6, h * 0.6, 0.0008, x + dx + ww * 0.36, yy + h * 0.2, z + d * 0.47 + 0.0004, k.m.paint('#f3efe4', 0.4), 0);
    yy += h + 0.0004;
  }
}

function shelf(k, { w, d, h, added }, metal) {
  const n = metal ? 5 : 6, t = metal ? 0.022 : 0.018, m = metal ? k.m.paint('#909685', 0.4, { metalness: 0.15 }) : k.m.espresso(), pitch = (h - t) / n;
  if (metal) {
    const s = 0.0016, lip = 0.02;
    for (const q of [-1, 1]) {
      k.box(s, h, d, q * (w / 2 - s / 2), 0, 0, m, 0);
      k.box(0.03, h, s, q * (w / 2 - 0.015), 0, d / 2 - s / 2, m, 0); k.box(0.03, h, s, q * (w / 2 - 0.015), 0, -d / 2 + s / 2, m, 0);
      k.box(s, h, 0.014, q * (w / 2 - 0.03), 0, d / 2 - 0.008, m, 0);
      for (let y = 0.05; y < h - 0.03; y += 0.025) k.box(0.0008, 0.011, 0.004, q * (w / 2 - 0.0312), y, d / 2 - 0.009, k.m.black(), 0); // 선반 높이 조절 구멍
      for (const zz of [-0.32, 0.32]) k.box(0.0012, 0.006, 0.006, q * (w / 2 + 0.0003), h * 0.94, zz * d, k.m.black(), 0);
    }
    k.box(w - 0.004, h, s, 0, 0, -d / 2 + s, m, 0);
    for (let i = 0; i <= n; i++) {
      const y = i * pitch;
      k.box(w - 0.008, s, d - 0.006, 0, y + t - s, 0, m, 0);
      k.box(w - 0.064, lip, s, 0, y + t - lip, d / 2 - 0.004, m, 0.0006);
    }
  } else {
    for (const q of [-1, 1]) k.box(t, h, d, q * (w / 2 - t / 2), 0, 0, m, 0.0012, { turn: true });
    k.box(w - 2 * t, h, 0.006, 0, 0, -d / 2 + 0.004, m, 0);
    for (let i = 0; i <= n; i++) k.box(w - 2 * t, t, d - 0.01, 0, i * pitch, -0.003, m, 0.001);
    k.box(w - 2 * t, 0.04, 0.012, 0, 0, d / 2 - 0.02, m, 0.001);
  }
  if (added) return;
  const inner = w - 2 * (metal ? 0.034 : t) - 0.01, x0 = -inner / 2, dep = Math.min(d - 0.05, 0.36), front = d / 2 - 0.025, z = front - dep / 2, room = pitch - t, Y = (i) => i * pitch + t + 0.0003, H = (v) => Math.min(v, room - 0.02);
  if (metal) {
    carton(k, x0 + inner * 0.25, Y(0), z, inner * 0.46, H(0.3), dep, '#ffffff'); carton(k, x0 + inner * 0.74, Y(0), z, inner * 0.44, H(0.27), dep, '#f4e6d2');
    for (let i = 0; i < 3; i++) lidBox(k, x0 + inner * (0.17 + i * 0.33), Y(1), z, inner * 0.31, H(0.24), dep, '#d9dcdc');
    lidBox(k, x0 + inner * 0.25, Y(2), z, inner * 0.46, H(0.22), dep, '#2c4163', '#33507c'); lidBox(k, x0 + inner * 0.79, Y(2), z, inner * 0.36, H(0.18), dep, '#7c8288', '#8d9399');
    carton(k, x0 + inner * 0.22, Y(3), z, inner * 0.42, H(0.25), dep, '#ffffff'); books(k, x0 + inner * 0.47, inner * 0.52, Y(3), room, front, 77);
    crate(k, x0 + inner * 0.21, Y(4), z, inner * 0.4, H(0.2), dep); crate(k, x0 + inner * 0.63, Y(4), z, inner * 0.4, H(0.2), dep);
  } else {
    books(k, x0, inner * 0.8, Y(0), room, front, 5); lidBox(k, x0 + inner * 0.905, Y(0), z, inner * 0.17, H(0.23), dep * 0.8, '#2c4163', '#33507c');
    books(k, x0, inner * 0.6, Y(1), room, front, 19); lidBox(k, x0 + inner * 0.81, Y(1), z, inner * 0.35, H(0.17), dep, '#dfe0dd');
    crate(k, x0 + inner * 0.25, Y(2), z, inner * 0.485, H(0.24), dep); crate(k, x0 + inner * 0.75, Y(2), z, inner * 0.485, H(0.24), dep);
    lidBox(k, x0 + inner * 0.23, Y(3), z, inner * 0.44, H(0.25), dep, '#eeeeea'); carton(k, x0 + inner * 0.77, Y(3), z, inner * 0.4, H(0.19), dep, '#ffffff');
    games(k, x0 + inner * 0.24, Y(4), z, inner * 0.44, dep, [['#2a55a0', '#f1d24a'], ['#b12b2b', '#f4efe2'], ['#e0ad2f', '#7a2222'], ['#2f7a55', '#f2e9cf']], 3);
    games(k, x0 + inner * 0.76, Y(4), z, inner * 0.42, dep, [['#4b3a66', '#e9c14f'], ['#cf6a28', '#fff3dc'], ['#2b6b85', '#f3e6c4']], 8);
    lidBox(k, x0 + inner * 0.18, Y(5), z, inner * 0.33, H(0.17), dep, '#7c8288', '#8d9399'); lidBox(k, x0 + inner * 0.52, Y(5), z, inner * 0.33, H(0.17), dep, '#7c8288', '#8d9399');
  }
}
const legs = (k, w, d, h, t, m, foot = true) => {
  for (const i of [-1, 1]) for (const j of [-1, 1]) { k.box(t, h - 0.012, t, i * (w / 2 - t), 0.012, j * (d / 2 - t), m, 0.004); if (foot) k.box(t + 0.006, 0.012, t + 0.006, i * (w / 2 - t), 0, j * (d / 2 - t), k.m.paint('#d8d6cf', 0.6), 0.003); }
};

const ITEMS = {
  fridge(k, { w, d, h }) {
    const body = k.m.paint('#5e5e5c', 0.36, { metalness: 0.35 }), door = k.m.steel(), gasket = k.m.rubber(), split = h * 0.625, t = 0.052, z = d / 2 - t / 2 - 0.004;
    for (const i of [-1, 1]) for (const j of [-1, 1]) k.rod([i * (w / 2 - 0.05), 0, j * (d / 2 - 0.09)], [i * (w / 2 - 0.05), 0.02, j * (d / 2 - 0.09)], 0.016, k.m.black());
    k.box(w, h - 0.02, d - t - 0.012, 0, 0.018, -t / 2 - 0.004, body, 0.006);
    k.box(w - 0.02, h - 0.05, 0.012, 0, 0.035, d / 2 - t - 0.009, gasket, 0.002);
    k.box(w, split - 0.06, t, 0, 0.045, z, door, 0.007, { turn: false }); k.box(w, h - split - 0.004, t, 0, split + 0.004, z, door, 0.007);
    k.box(w * 0.985, 0.011, t * 0.8, 0, split - 0.0125, z - 0.006, k.m.black(), 0.002); // 손잡이 홈
    k.box(w * 0.8, 0.007, 0.008, 0, split - 0.0215, d / 2 - 0.002, k.m.satin(), 0.002);
    for (const y of [h - 0.012, split - 0.006]) k.box(0.05, 0.014, 0.05, w / 2 - 0.04, y, d / 2 - 0.06, k.m.black(), 0.003);
    k.box(0.034, 0.006, 0.0008, w / 2 - 0.05, h - 0.075, d / 2 - 0.0036, k.m.chrome(), 0);
  },
  microwave(k, { w, d, h }) {
    const red = k.m.paint('#6f0a22', 0.24, { clearcoat: 1, clearcoatRoughness: 0.08 }), shell = k.m.paint('#640b1f', 0.35, { clearcoat: 0.6 }), f = d / 2 - 0.022;
    k.box(w, h - 0.014, d - 0.03, 0, 0.012, -0.015, shell, 0.01); k.box(w, h - 0.012, 0.034, 0, 0.012, f, red, 0.013);
    for (const i of [-1, 1]) for (const j of [-1, 1]) k.rod([i * w * 0.4, 0, j * d * 0.36], [i * w * 0.4, 0.014, j * d * 0.36], 0.014, k.m.black());
    const cx = -w * 0.12, cy = h * 0.52, glass = k.m.plain('#08080a', 0.06, { clearcoat: 1, clearcoatRoughness: 0.03 });
    k.lathe([[1, 0], [0.985, 0.003], [0.9, 0.0055], [0, 0.0065]], 0, 0, 0, glass);
    const parts = k.parts.get(glass), g = parts.pop(); g.rotateX(Math.PI / 2); g.scale(w * 0.3, h * 0.36, 1); g.translate(cx, cy, d / 2 - 0.0052); parts.push(g);
    k.box(0.02, h * 0.62, 0.012, w * 0.235, h * 0.21, d / 2 + 0.018, k.m.chrome(), 0.006);
    for (const y of [h * 0.23, h * 0.78]) k.box(0.016, 0.016, 0.026, w * 0.235, y, d / 2 + 0.006, k.m.chrome(), 0.004);
    k.box(w * 0.13, h * 0.13, 0.002, w * 0.39, h * 0.72, d / 2 - 0.0048, glass, 0.001);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) k.ball(0.0055, w * (0.35 + c * 0.04), h * (0.62 - r * 0.075), d / 2 - 0.005, k.m.paint('#b9a3a8', 0.4), [1, 1, 0.35]);
    k.lathe([[0.02, 0], [0.019, 0.009], [0.016, 0.012], [0, 0.012]], 0, 0, 0, k.m.satin());
    const s = k.parts.get(k.m.satin()), dial = s.pop(); dial.rotateX(Math.PI / 2); dial.translate(w * 0.39, h * 0.25, d / 2 - 0.006); s.push(dial);
  },
  cooler(k, { w, d, h }) {
    const blue = k.m.paint('#365c86', 0.46), white = k.m.paint('#ecece8', 0.4), black = k.m.black(), lid = h * 0.16;
    k.box(w * 0.95, h - lid - 0.02, d * 0.93, 0, 0.02, 0, blue, 0.03); k.box(w * 0.975, 0.03, d * 0.955, 0, h - lid - 0.032, 0, blue, 0.012);
    k.box(w * 0.985, lid, d * 0.985, 0, h - lid, 0, white, 0.018); k.box(w * 0.82, 0.008, d * 0.72, 0, h - 0.006, 0, white, 0.004);
    for (let i = 0; i < 3; i++) k.box(w * 0.34, 0.008, 0.006, w * 0.22, h * (0.3 + i * 0.05), d * 0.465, blue, 0.003);
    k.box(0.1, 0.045, 0.012, 0, h - lid - 0.03, d * 0.485, white, 0.005);
    for (const s of [-1, 1]) { // 접이 손잡이
      const x = s * w * 0.482, y = h * 0.62;
      k.tube([[x, y + 0.05, -d * 0.26], [x + s * 0.014, y - 0.05, -d * 0.27], [x + s * 0.018, y - 0.16, -d * 0.24], [x + s * 0.02, y - 0.205, -d * 0.12], [x + s * 0.02, y - 0.205, d * 0.12], [x + s * 0.018, y - 0.16, d * 0.24], [x + s * 0.014, y - 0.05, d * 0.27], [x, y + 0.05, d * 0.26]], 0.0095, white);
      for (const q of [-1, 1]) k.box(0.022, 0.05, 0.04, x, y + 0.03, q * d * 0.26, white, 0.006);
    }
    for (const q of [-1, 1]) { k.rod([w * 0.42, 0.062, q * (d * 0.44)], [w * 0.42, 0.062, q * (d * 0.49)], 0.062, black, 32); k.rod([w * 0.42, 0.062, q * (d * 0.488)], [w * 0.42, 0.062, q * (d * 0.496)], 0.03, white, 24); }
  },
  steelShelf: (k, s) => shelf(k, s, true),
  bookshelf: (k, s) => shelf(k, s, false),
  lowTable(k, { w, d, h }) {
    const top = k.m.walnut(), white = k.m.paint('#e9e7e0', 0.36), t = 0.028;
    k.box(w, t, d, 0, h - t, 0, top, 0.0025); k.box(w - 0.08, 0.018, 0.03, 0, h - t - 0.018, d / 2 - 0.075, k.m.paint('#cfccc4', 0.5), 0.002); k.box(w - 0.08, 0.018, 0.03, 0, h - t - 0.018, -d / 2 + 0.075, k.m.paint('#cfccc4', 0.5), 0.002);
    for (const i of [-1, 1]) { // 접이식 다리
      k.box(0.03, 0.02, d - 0.17, i * (w / 2 - 0.14), h - t - 0.03, 0, white, 0.004);
      for (const j of [-1, 1]) { const x = i * (w / 2 - 0.115), z = j * (d / 2 - 0.09); k.box(0.044, h - t - 0.022, 0.03, x, 0.012, z, white, 0.007, { rot: [0, 0, i * 0.05] }); k.box(0.052, 0.014, 0.038, x + i * 0.007, 0, z, k.m.paint('#dcdad2', 0.6), 0.004); }
    }
  },
  foldedTable(k, { w, d, h }) {
    k.box(w, h, d * 0.42, 0, 0, -d * 0.27, k.m.walnut(), 0.002, { turn: true }); k.box(w * 0.94, h * 0.96, d * 0.12, 0, h * 0.02, 0, k.m.black(), 0.002);
    for (const y of [0.1, 0.86]) k.rod([-w * 0.42, h * y, d * 0.25], [w * 0.42, h * y, d * 0.25], 0.012, k.m.chrome());
  },
  mattress(k, { w, d, h, fold }) {
    const m = k.m.quilt(), pipe = k.m.cloth('#4a4e5a');
    const layer = (y, t, x = 0, ww = w) => {
      k.box(ww - 0.006, t - 0.004, d - 0.006, x, y + 0.002, 0, m, Math.min(0.032, t * 0.3));
      for (const yy of [y + t * 0.13, y + t * 0.87]) { // 가장자리 파이핑
        const a = ww / 2 - 0.004, b = d / 2 - 0.004, r = 0.03, p = [];
        for (const [sx, sz, st] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= 5; i++) { const an = ((st + i / 5) * Math.PI) / 2; p.push([x + sx * (a - r) + Math.cos(an) * r, yy, sz * (b - r) + Math.sin(an) * r]); }
        p.push(p[0]); k.tube(p, 0.0036, pipe, 120);
      }
    };
    if (fold === 'closed') { layer(0, h * 0.495); layer(h * 0.505, h * 0.495); } else if (fold) { layer(0, h, -w / 4, w / 2); layer(0, h, w / 4, w / 2); } else layer(0, h);
  },
  bin(k, { w, d, h }) {
    const m = k.m.paint('#ddd8c6', 0.44), t = 0.004, low = h * 0.48;
    k.box(w - 0.02, t, d - 0.02, 0, 0.012, 0, m);
    for (const s of [-1, 1]) { k.box(t, h - 0.012, d - 0.01, s * (w / 2 - 0.008), 0.01, 0, m, 0.0015); k.box(0.016, 0.012, d, s * (w / 2 - 0.008), h - 0.012, 0, m, 0.004); k.box(0.007, h * 0.6, 0.012, s * (w / 2 - 0.004), 0.03, d * 0.2, m, 0.003); k.box(0.007, h * 0.6, 0.012, s * (w / 2 - 0.004), 0.03, -d * 0.2, m, 0.003); }
    k.box(w - 0.016, h - 0.012, t, 0, 0.01, -d / 2 + 0.008, m, 0.0015); k.box(w, 0.012, 0.016, 0, h - 0.012, -d / 2 + 0.008, m, 0.004);
    k.box(w - 0.016, low, t, 0, 0.01, d / 2 - 0.008, m, 0.0015); k.box(w - 0.012, 0.012, 0.014, 0, low, d / 2 - 0.008, m, 0.004);
    for (const s of [-1, 1]) for (const q of [-1, 1]) k.rod([s * w * 0.42, 0.012, q * d * 0.4 - 0.008], [s * w * 0.42, 0.012, q * d * 0.4 + 0.008], 0.012, k.m.black());
  },
  desk(k, { w, d, h }) {
    k.box(w, 0.025, d, 0, h - 0.025, 0, k.m.oak(), 0.002); const m = k.m.paint('#2c2e31', 0.45, { metalness: 0.3 });
    legs(k, w - 0.02, d - 0.04, h - 0.025, 0.03, m); for (const s of [-1, 1]) k.box(0.025, 0.03, d - 0.1, s * (w / 2 - 0.04), h - 0.058, 0, m, 0.002); k.box(w - 0.1, 0.03, 0.02, 0, h - 0.058, -d / 2 + 0.05, m, 0.002);
  },
  chair(k, { w, d, h }) {
    const s = Math.min(0.45, h * 0.55), m = k.m.paint('#2b2d30', 0.4, { metalness: 0.4 }), c = k.m.cloth('#6f7887');
    for (const i of [-1, 1]) { k.rod([i * (w / 2 - 0.02), 0, d / 2 - 0.03], [i * (w / 2 - 0.03), s - 0.03, d / 2 - 0.05], 0.011, m); k.tube([[i * (w / 2 - 0.02), 0, -d / 2 + 0.02], [i * (w / 2 - 0.03), s, -d / 2 + 0.06], [i * (w / 2 - 0.035), h - 0.03, -d / 2 + 0.02]], 0.011, m); }
    k.box(w - 0.03, 0.05, d - 0.05, 0, s - 0.04, 0.01, c, 0.02); k.box(w - 0.07, (h - s) * 0.62, 0.035, 0, s + (h - s) * 0.36, -d / 2 + 0.035, c, 0.015, { rot: [-0.08, 0, 0] });
  },
  sofa(k, { w, d, h }) {
    const c = k.m.cloth('#8a8178'), s = Math.min(0.42, h * 0.55), arm = 0.14, n = Math.max(1, Math.round((w - 2 * arm) / 0.65)), iw = (w - 2 * arm) / n;
    k.box(w - 0.02, s * 0.55, d - 0.04, 0, 0.05, 0, c, 0.02); k.box(w - 2 * arm, h - 0.12, 0.16, 0, 0.1, -d / 2 + 0.09, c, 0.04);
    for (const i of [-1, 1]) { k.box(arm, s + (h - s) * 0.42, d, i * (w / 2 - arm / 2), 0.05, 0, c, 0.045); for (const j of [-1, 1]) k.box(0.04, 0.05, 0.04, i * (w / 2 - 0.06), 0, j * (d / 2 - 0.06), k.m.espresso(), 0.004); }
    for (let i = 0; i < n; i++) { const x = -w / 2 + arm + iw * (i + 0.5); k.box(iw - 0.008, s * 0.42, d - 0.2, x, s * 0.62, 0.08, c, 0.045); k.box(iw - 0.02, (h - s) * 0.86, 0.15, x, s + 0.02, -d / 2 + 0.24, c, 0.06, { rot: [-0.14, 0, 0] }); }
  },
  drawers(k, { w, d, h }) {
    const m = k.m.paint('#ebe7dc', 0.4); k.box(w, h, d - 0.02, 0, 0, -0.01, m, 0.004);
    for (let i = 0; i < 4; i++) { const y = 0.03 + (i * (h - 0.045)) / 4; k.box(w - 0.02, (h - 0.045) / 4 - 0.006, 0.02, 0, y, d / 2 - 0.01, m, 0.004); k.box(w * 0.28, 0.01, 0.018, 0, y + (h - 0.045) / 8, d / 2 + 0.009, k.m.satin(), 0.004); }
  },
  hanger(k, { w, d, h }) {
    const m = k.m.paint('#26282b', 0.38, { metalness: 0.5 });
    for (const s of [-1, 1]) { const x = s * (w / 2 - 0.015); k.rod([x, 0.02, 0], [x, h, 0], 0.012, m); k.rod([x, 0.02, -d / 2], [x, 0.02, d / 2], 0.012, m); }
    k.rod([-w / 2, h - 0.02, 0], [w / 2, h - 0.02, 0], 0.013, m); k.rod([-w / 2 + 0.015, 0.14, 0], [w / 2 - 0.015, 0.14, 0], 0.009, m);
  },
  box: (k, { w, d, h }) => carton(k, 0, 0, 0, w, h, d, '#ffffff'),
};

export function buildProp(it, m) {
  const k = new Kit(m);
  ITEMS[it.type](k, { ...it, w: it.w / 100, d: it.d / 100, h: it.h / 100 });
  return k.build();
}
