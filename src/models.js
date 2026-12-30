import * as THREE from 'three';
import { ROOM, SILL, MAT, PILLARS, WINDOW, DOOR, SINK, TILE } from './data.js';

const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...extra });

function box(g, w, h, d, x, y, z, m) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === 'string' ? mat(m) : m);
  mesh.position.set(x, y + h / 2, z);
  mesh.castShadow = mesh.receiveShadow = true;
  g.add(mesh);
  return mesh;
}

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

const woodTexture = () => canvasTexture(256, 256, (c, w, h) => {
  c.fillStyle = '#7d4526'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    c.fillStyle = `rgba(${Math.random() < 0.5 ? '50,22,10' : '170,100,60'},${Math.random() * 0.16})`;
    c.fillRect(0, Math.random() * h, w, 1 + Math.random() * 3);
  }
});

// 네이비 타일카페트: 골이 진 결 + 50cm 이음선. 2×2장을 한 장의 무늬로 쓴다.
const carpetTexture = () => canvasTexture(1024, 1024, (c, w) => {
  const T = w / 2;
  for (let ty = 0; ty < 2; ty++) for (let tx = 0; tx < 2; tx++) {
    const k = (tx + ty) % 2 ? 3 : -2;
    c.fillStyle = `rgb(${47 + k},${72 + k},${104 + k})`;
    c.fillRect(tx * T, ty * T, T, T);
    for (let y = 0; y < T; y += 8) {
      c.fillStyle = 'rgba(14,26,46,.5)'; c.fillRect(tx * T, ty * T + y, T, 3);
      for (let x = 0; x < T; x += 4) {
        c.fillStyle = `rgba(150,180,212,${Math.random() * 0.34})`;
        c.fillRect(tx * T + x, ty * T + y + 3, 3, 4);
      }
    }
    c.strokeStyle = 'rgba(8,16,32,.75)'; c.lineWidth = 3; c.strokeRect(tx * T, ty * T, T, T);
  }
});

const vinylTexture = () => canvasTexture(256, 256, (c, w, h) => {
  c.fillStyle = '#d3bf95'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) {
    c.fillStyle = `rgba(150,120,70,${Math.random() * 0.12})`;
    c.fillRect(Math.random() * w, Math.random() * h, 3, 2);
  }
  c.strokeStyle = 'rgba(110,85,45,.55)'; c.lineWidth = 2; c.strokeRect(0, 0, w, h);
});

let wood;
const woodMat = () => mat('#ffffff', { map: (wood ??= woodTexture()), roughness: 0.55 });

// 선반 한 칸을 왼쪽부터 채운다. 항목: [폭 비율, 높이, 색, 모양]
const BOOKS = ['#f0ede4', '#2d4f86', '#8e2f35', '#d2b04a', '#3e6b4f', '#5a4a72', '#c9c5bb'];
const fillRow = (g, w, d, y, room, row) => {
  const depth = Math.min(d - 5, 32), front = d / 2 - 2, inner = w - 4;
  let x = -inner / 2;
  for (const [part, height, color, kind] of row) {
    const pw = inner * part, h = Math.min(height, room - 2);
    if (kind === 'books') {
      const bd = Math.min(17, depth);
      for (let bx = 0, i = Math.round(y); bx < pw - 4; i++) {
        const bw = 2.4 + ((i * 7) % 4) * 0.6;
        const bh = Math.min(room - 2, height - ((i * 5) % 4));
        box(g, bw - 0.2, bh, bd, x + bx + bw / 2, y, front - bd / 2, BOOKS[i % BOOKS.length]);
        bx += bw;
      }
    } else if (kind === 'games') { // 눕혀 쌓은 보드게임
      color.forEach((c, i) => { if ((i + 1) * 5 < room) box(g, pw - 4 - i * 1.5, 4.8, depth * 0.8, x + pw / 2, y + i * 5, front - depth * 0.4, c); });
    } else if (color) {
      box(g, pw - 2, h, depth, x + pw / 2, y, front - depth / 2, color);
      if (kind === 'lid') box(g, pw - 1.4, Math.min(3, h / 5), depth + 0.6, x + pw / 2, y + h * 0.82, front - depth / 2, '#f4f3ee');
      if (kind === 'label') box(g, pw * 0.35, h * 0.25, 0.4, x + pw / 2, y + h * 0.45, front + 0.1, '#f4f3ee');
      if (kind === 'crate') for (let i = 0; i < 3; i++) box(g, pw - 8, 1.6, 0.4, x + pw / 2, y + h * (0.25 + i * 0.22), front + 0.1, '#57583f');
    }
    x += pw;
  }
};

// 정리된 뒤의 모습 (아래 칸부터). 영상에 있던 책, 접이식 바구니, 보드게임, 상자를 참고했다.
const KRAFT = '#b98f62', OLIVE = '#7b7a55', WHITE = '#e6e6e1', NAVY = '#33486a', GRAY = '#8b9096';
const BOOKSHELF_ROWS = [
  [[0.82, 25, null, 'books'], [0.18, 24, NAVY, 'label']],
  [[0.62, 24, null, 'books'], [0.38, 17, WHITE, 'label']],
  [[0.5, 23, OLIVE, 'crate'], [0.5, 23, OLIVE, 'crate']],
  [[0.45, 24, WHITE, 'lid'], [0.1, 0, null], [0.45, 18, KRAFT, 'label']],
  [[0.45, 0, ['#2f5fa8', '#b8332f', '#e0b23c', '#3d7d58'], 'games'], [0.1, 0, null], [0.45, 0, ['#5a4a72', '#d9752f', '#2f6f86'], 'games']],
  [[0.33, 18, GRAY, 'label'], [0.33, 18, GRAY, 'label'], [0.34, 0, null]],
];
const STEEL_ROWS = [
  [[0.5, 30, KRAFT, 'label'], [0.5, 30, KRAFT, 'label']],
  [[0.34, 24, WHITE, 'lid'], [0.33, 24, WHITE, 'lid'], [0.33, 24, WHITE, 'lid']],
  [[0.5, 22, NAVY, 'label'], [0.12, 0, null], [0.38, 18, GRAY, 'label']],
  [[0.46, 26, KRAFT, 'label'], [0.54, 25, null, 'books']],
  [[0.4, 20, OLIVE, 'crate'], [0.4, 20, OLIVE, 'crate'], [0.2, 0, null]],
];

const shelfUnit = (g, { w, h, d, added }, color, rows) => {
  const t = 2.5, m = mat(color), count = rows.length;
  box(g, t, h, d, -w / 2 + t / 2, 0, 0, m); box(g, t, h, d, w / 2 - t / 2, 0, 0, m);
  box(g, w - 2 * t, h, 1.5, 0, 0, -d / 2 + 0.75, m);
  for (let i = 0; i <= count; i++) box(g, w - 2 * t, t, d - 1, 0, (i * (h - t)) / count, 0, m);
  if (added) return; // 새로 산 책장은 비어 있다
  const room = (h - t) / count - t;
  rows.forEach((row, i) => fillRow(g, w - 2 * t, d, (i * (h - t)) / count + t, room, row));
};

const legs = (g, w, d, h, t, m) => {
  for (const i of [-1, 1]) for (const j of [-1, 1]) box(g, t, h, t, i * (w / 2 - t * 1.6), 0, j * (d / 2 - t * 1.6), m);
};

const BUILD = {
  fridge(g, { w, d, h }) {
    const body = mat('#5f605e', { metalness: 0.55, roughness: 0.38 }), split = h * 0.62;
    box(g, w, h, d - 3, 0, 0, -1.5, body);
    box(g, w - 0.6, split - 3, 3, 0, 2, d / 2 - 1.5, body);
    box(g, w - 0.6, h - split - 1.5, 3, 0, split + 1, d / 2 - 1.5, body);
    box(g, w * 0.8, 1.2, 0.8, 0, split - 4, d / 2 + 0.2, '#d6d7d8');
  },
  microwave(g, { w, d, h }) {
    box(g, w, h, d, 0, 0, 0, mat('#9b1530', { roughness: 0.35 }));
    const door = new THREE.Mesh(new THREE.CircleGeometry(1, 40), mat('#17171a', { roughness: 0.2 }));
    door.scale.set(w * 0.28, h * 0.36, 1); door.position.set(-w * 0.12, h / 2, d / 2 + 0.2); g.add(door);
    box(g, 1.6, h * 0.65, 2, w * 0.25, h * 0.17, d / 2 + 1, '#d9d9dc');
  },
  cooler(g, { w, d, h }) {
    box(g, w * 0.96, h * 0.84, d * 0.94, 0, 0, 0, '#2f5c93');
    box(g, w, h * 0.16, d, 0, h * 0.84, 0, '#d3d5d4');
    for (const s of [-1, 1]) box(g, 2, h * 0.45, d * 0.5, s * (w / 2 - 1), h * 0.3, 0, '#d3d5d4');
  },
  steelShelf: (g, s) => shelfUnit(g, s, '#8f9a80', STEEL_ROWS),
  bookshelf: (g, s) => shelfUnit(g, s, '#363230', BOOKSHELF_ROWS),
  lowTable(g, { w, d, h, color }) {
    box(g, w, 3, d, 0, h - 3, 0, color || woodMat());
    legs(g, w * 0.92, d * 0.9, h - 3, 4.5, mat('#ecebe6'));
  },
  desk(g, { w, d, h }) {
    box(g, w, 3, d, 0, h - 3, 0, '#d9c4a0');
    legs(g, w, d, h - 3, 4, mat('#3b3d42', { metalness: 0.4 }));
  },
  foldedTable(g, { w, d, h, color }) {
    box(g, w, h, d * 0.4, 0, 0, -d * 0.3, color || woodMat());
    box(g, w * 0.92, h * 0.96, d * 0.4, 0, h * 0.02, d * 0.1, '#26262a');
    for (const y of [0.06, 0.9]) box(g, w * 0.8, 3, d * 0.2, 0, h * y, d * 0.4, mat('#c3c5c8', { metalness: 0.6, roughness: 0.3 }));
  },
  mattress(g, { w, d, h, fold }) {
    // 커버를 씌운 상태라 전체가 회색이다
    const side = mat('#565a68'), top = mat('#646979');
    const layer = (lh, y) => {
      box(g, w - 0.4, lh * 0.85, d - 0.4, 0, y, 0, side);
      box(g, w - 1, lh * 0.15, d - 1, 0, y + lh * 0.85, 0, top);
    };
    if (fold === 'closed') { layer(h * 0.49, 0); layer(h * 0.49, h * 0.51); return; }
    layer(h, 0);
    if (fold) box(g, 0.8, 0.3, d - 1, 0, h, 0, '#474b57');
  },
  chair(g, { w, d, h }) {
    const seat = Math.min(45, h * 0.55), m = mat('#3b3d42');
    legs(g, w, d, seat, 3, m);
    box(g, w, 4, d, 0, seat - 4, 0, '#6d7480');
    box(g, w, h - seat, 4, 0, seat, -d / 2 + 2, '#6d7480');
  },
  sofa(g, { w, d, h }) {
    const m = mat('#77706a'), seat = Math.min(42, h * 0.55);
    box(g, w, seat, d, 0, 0, 0, m);
    box(g, w, h - seat, d * 0.25, 0, seat, -d * 0.375, m);
    for (const s of [-1, 1]) box(g, 14, (h - seat) * 0.5, d * 0.75, s * (w / 2 - 7), seat, d * 0.125, m);
  },
  drawers(g, { w, d, h }) {
    box(g, w, h, d - 2, 0, 0, -1, '#e9e5dc');
    for (let i = 0; i < 4; i++) {
      box(g, w - 3, h / 4 - 2, 2, 0, (i * h) / 4 + 1, d / 2 - 1, '#f4f1ea');
      box(g, w * 0.25, 1.2, 1, 0, (i * h) / 4 + h / 8, d / 2 + 0.4, '#8c8577');
    }
  },
  hanger(g, { w, d, h }) {
    const m = mat('#2f3136', { metalness: 0.4 });
    for (const s of [-1, 1]) { box(g, 3, h, 3, s * (w / 2 - 2), 0, 0, m); box(g, 3, 3, d, s * (w / 2 - 2), 0, 0, m); }
    box(g, w, 3, 3, 0, h - 3, 0, m);
  },
  bin(g, { w, d, h }) {
    // 뚜껑 없이 위가 열려 있고 앞쪽 벽이 낮다
    const t = 1.5, m = mat('#e2dfd1');
    box(g, w, t, d, 0, 0, 0, m);
    for (const s of [-1, 1]) box(g, t, h - t, d, s * (w / 2 - t / 2), t, 0, m);
    box(g, w - 2 * t, h - t, t, 0, t, -d / 2 + t / 2, m);
    box(g, w - 2 * t, h * 0.45, t, 0, t, d / 2 - t / 2, m);
  },
  box: (g, { w, d, h }) => box(g, w, h, d, 0, 0, 0, '#b9c2cc'),
};

export function buildItem(it) {
  const g = new THREE.Group();
  BUILD[it.type](g, it);
  g.userData.id = it.id;
  return g;
}

export function dispose(root) {
  root.traverse((o) => {
    o.geometry?.dispose();
    if (o.material && !o.material.map) o.material.dispose();
  });
}

// 학실 벽의 흰색. 조명만으로는 흰 벽이 회색으로 어두워져서 스스로 조금 밝게 한다. 가구와 바닥 색에는 영향이 없다.
const white = (glow = 0.06, extra = {}) => mat('#fdfdfb', { roughness: 0.95, emissive: '#fdfdfb', emissiveIntensity: glow + 0.22, ...extra });

export function buildRoom() {
  const room = new THREE.Group();
  const wallMat = white(), W = ROOM.w, D = ROOM.d, H = ROOM.h;
  const floor = (x0, x1, z0, z1, y, map, sx, sz) => {
    const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0);
    geo.rotateX(-Math.PI / 2);
    // 온장은 출입문 쪽 끝과 평면도 위쪽 벽에서 시작한다.
    const p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + (x0 + x1) / 2 - x1) / sx, -(p.getZ(i) + (z0 + z1) / 2 - z0) / sz);
    const m = new THREE.Mesh(geo, mat('#ffffff', { map, roughness: 0.97 }));
    m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
    m.receiveShadow = true;
    room.add(m);
  };
  floor(MAT.x0, MAT.x1, 0, D, MAT.h, carpetTexture(), TILE * 2, TILE * 2);
  floor(MAT.x1, W, 0, D, 0, vinylTexture(), 45, 45);

  const molding = mat('#b07a48', { roughness: 0.6 });
  const seams = Math.ceil(D / 120);
  for (let i = 0; i < seams; i++) {
    const z0 = i * 120, z1 = Math.min(D, z0 + 119.7);
    box(room, 2.9, MAT.h + 0.4, z1 - z0, MAT.x1 - 0.6, 0, (z0 + z1) / 2, molding);
  }

  // 앞쪽 벽을 숨길 때 기둥이 방을 가리지 않도록 투명도를 바꾼다.
  // 벽과 같은 흰색이다. 옆면만 살짝 낮추고, 얇은 모서리 선과 벽 쪽 옅은 그림자로 튀어나온 것을 알린다.
  const front = white(0.15, { transparent: true }), side = white(0.09, { transparent: true }), skirt = mat('#4b4142', { transparent: true });
  const cap = mat('#c3c8c6', { transparent: true }); // 평면도에서 보이는 윗면
  const pillarMats = [front, side, cap, skirt];
  const edgeMat = new THREE.LineBasicMaterial({ color: '#c3c8c6' });
  for (const p of PILLARS) {
    box(room, p.x1 - p.x0, H, p.z1 - p.z0, (p.x0 + p.x1) / 2, 0, (p.z0 + p.z1) / 2, [front, front, cap, cap, side, side]).castShadow = false;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(p.x1 - p.x0, H, p.z1 - p.z0)), edgeMat);
    edges.position.set((p.x0 + p.x1) / 2, H / 2, (p.z0 + p.z1) / 2); room.add(edges);
    box(room, p.x1 - p.x0 + 1, 9, p.z1 - p.z0 + 1, (p.x0 + p.x1) / 2, 0, (p.z0 + p.z1) / 2, skirt).castShadow = false;
  }
  box(room, SILL.x1, SILL.h, SILL.z1, SILL.x1 / 2, 0, SILL.z1 / 2, wallMat).castShadow = false;
  box(room, 1, 9, SILL.z1, SILL.x1 + 0.5, 0, SILL.z1 / 2, '#4b4142').castShadow = false;

  // 복구된 세면대
  const sw = SINK.z1 - SINK.z0, sd = SINK.x1 - SINK.x0, sx = (SINK.x0 + SINK.x1) / 2, sz = (SINK.z0 + SINK.z1) / 2;
  const china = mat('#fbfbf9', { roughness: 0.25 }), chrome = mat('#b9bcbf', { metalness: 0.6, roughness: 0.25 });
  box(room, sd, 5, sw, sx, SINK.h - 5, sz, china);
  box(room, sd * 0.8, 14, sw * 0.8, sx + 3, SINK.h - 19, sz, china);
  const bowl = new THREE.Mesh(new THREE.CircleGeometry(1, 40), mat('#cfd6d8', { roughness: 0.3 }));
  bowl.rotation.x = -Math.PI / 2; bowl.scale.set(sd * 0.32, sw * 0.38, 1); bowl.position.set(sx - 5, SINK.h + 0.2, sz); room.add(bowl);
  box(room, 4, 12, 4, SINK.x1 - 8, SINK.h, sz, chrome); box(room, 14, 2.5, 3, SINK.x1 - 14, SINK.h + 10, sz, chrome);
  box(room, 4, SINK.h - 45, 4, sx + 5, 26, sz, chrome); box(room, SINK.x1 - sx - 5, 4, 4, (SINK.x1 + sx + 5) / 2, 26, sz, chrome);

  // 벽: 카메라가 바깥에 있으면 그 벽은 숨긴다.
  const walls = [];
  const wall = (inside, len, place, glow = 0.15) => {
    const g = new THREE.Group(), d = new THREE.Group();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, H), white(glow));
    m.position.y = H / 2; m.receiveShadow = true; g.add(m);
    const skirt = new THREE.Mesh(new THREE.PlaneGeometry(len, 9), mat('#4b4142'));
    skirt.position.set(0, 4.5, 0.4); g.add(skirt, d);
    place(g); room.add(g); walls.push({ g, inside });
    return { g, d };
  };
  const panel = (g, x, y, w, h, z, color) => box(g, w, h, 2, x, y, z, color).castShadow = false;

  // 평면도 위쪽 벽: 안내판, 코르크보드 2개 (위치·크기 추정)
  const top = wall((c) => c.z > 0, W, (g) => g.position.set(W / 2, 0, 0), 0.06);
  const tx = (x) => x - W / 2;
  panel(top.d, tx(125), 118, 60, 88, 1, '#4a2030'); panel(top.d, tx(125), 123, 52, 78, 1.4, white());
  for (const x of [290, 425]) { panel(top.d, tx(x), 135, 115, 85, 1, '#e8c48a'); panel(top.d, tx(x), 139, 107, 77, 1.4, '#e3a866'); }

  // 아래쪽 벽: 화이트보드, 옷걸이 (추정)
  const bottom = wall((c) => c.z < D, W, (g) => { g.position.set(W / 2, 0, D); g.rotation.y = Math.PI; });
  const bx = (x) => W / 2 - x;
  panel(bottom.d, bx(250), 110, 94, 74, 1, '#b9bcbd'); panel(bottom.d, bx(250), 113, 88, 68, 1.4, white());
  panel(bottom.d, bx(385), 170, 90, 4, 1, '#a8703c');
  for (let i = 0; i < 5; i++) box(bottom.d, 2.5, 2.5, 7, bx(349 + i * 18), 171, 4, '#a8703c').castShadow = false; // 벽을 숨겨도 바닥에 점 그림자가 남지 않게

  // 출입문 벽
  const right = wall((c) => c.x < W, D, (g) => { g.position.set(W, 0, D / 2); g.rotation.y = -Math.PI / 2; });
  const rz = (z) => z - D / 2;
  const dm = (DOOR.z0 + DOOR.z1) / 2, dw = DOOR.z1 - DOOR.z0;
  panel(right.g, rz(dm), 0, dw + 8, DOOR.h + 4, 0.5, '#c77a24');
  panel(right.g, rz(dm), 0, dw, DOOR.h, 1.2, '#d6b25c');
  box(right.g, 12, 2, 3, rz(DOOR.z0 + 11), 98, 4, mat('#b8babc', { metalness: 0.6, roughness: 0.3 }));
  box(right.g, 14, 7, 3, rz(DOOR.z0 + 9), 115, 3, '#2a2a2c');
  panel(right.d, rz(115), 105, 46, 86, 1, '#8d6a3f'); panel(right.d, rz(115), 109, 38, 78, 1.4, '#c4d0d2');

  // 창문 벽
  const left = wall((c) => c.x > 0, D, (g) => { g.position.set(0, 0, D / 2); g.rotation.y = Math.PI / 2; });
  const lz = (z) => D / 2 - z;
  const ww = WINDOW.z1 - WINDOW.z0, wm = lz((WINDOW.z0 + WINDOW.z1) / 2);
  panel(left.g, wm, WINDOW.y0, ww, WINDOW.h, 0.5, '#f4f7f8');
  const glass = mat('#3a4042', { roughness: 0.15 }); // 실제처럼 보기와 같은 밤 창문
  for (const s of [-1, 1]) {
    panel(left.g, wm + (s * ww) / 4, WINDOW.y0 + 5, ww / 2 - 8, 58, 1.2, glass);
    panel(left.g, wm + (s * ww) / 4, WINDOW.y0 + 69, ww / 2 - 8, WINDOW.h - 75, 1.2, glass);
  }

  // 기둥이 벽과 만나는 구석의 옅은 그림자. 진한 쪽(x0)에서 옅은 쪽(x1)으로 번진다.
  const fade = canvasTexture(64, 1, (c) => {
    const g = c.createLinearGradient(0, 0, 64, 0);
    g.addColorStop(0, 'rgba(70,76,80,.10)'); g.addColorStop(0.35, 'rgba(70,76,80,.04)'); g.addColorStop(1, 'rgba(60,66,70,0)');
    c.fillStyle = g; c.fillRect(0, 0, 64, 1);
  });
  fade.wrapS = THREE.ClampToEdgeWrapping;
  const corner = (g, x0, x1) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x1 - x0), H), new THREE.MeshBasicMaterial({ map: fade, transparent: true, depthWrite: false }));
    m.position.set((x0 + x1) / 2, H / 2, 0.3);
    if (x1 < x0) m.rotation.z = Math.PI;
    g.add(m);
  };
  corner(bottom.g, bx(PILLARS[0].x1), bx(PILLARS[0].x1 + 12));
  corner(bottom.g, bx(PILLARS[1].x0), bx(PILLARS[1].x0 - 12));
  corner(right.g, rz(PILLARS[1].z0), rz(PILLARS[1].z0 - 12));
  corner(left.g, lz(PILLARS[0].z0), lz(PILLARS[0].z0 - 12));

  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), white(0));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(W / 2, H, D / 2); room.add(ceil);
  for (const x of [135, 345, 565]) { // 천장 조명
    const lamp = new THREE.Mesh(new THREE.PlaneGeometry(121, 30), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    lamp.rotation.x = Math.PI / 2; lamp.position.set(x, H - 0.5, D / 2); room.add(lamp);
  }

  return { room, molding, walls, pillarMats, decor: [top.d, bottom.d, right.d] };
}
