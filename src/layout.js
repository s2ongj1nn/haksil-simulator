// 배치 계산(높이, 겹침, 간격). three.js에 의존하지 않아 node에서 바로 시험할 수 있다.
import { ROOM, SILL, MAT, PILLARS, DOOR, SINK, TYPES } from './data.js';

const rect = (r) => [[r.x0, r.z0], [r.x1, r.z0], [r.x1, r.z1], [r.x0, r.z1]];

export function footprint(it) {
  const a = (it.rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
    const lx = (i * it.w) / 2, lz = (j * it.d) / 2;
    return [it.x + lx * c + lz * s, it.z - lx * s + lz * c];
  });
}

export function bounds(poly) {
  const xs = poly.map((p) => p[0]), zs = poly.map((p) => p[1]);
  return { x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) };
}

// 볼록 다각형 두 개가 0.5cm 넘게 겹치는지 (분리축 판정)
export function overlaps(a, b, tol = 0.5) {
  for (const poly of [a, b]) {
    for (let i = 0; i < poly.length; i++) {
      const [x1, z1] = poly[i], [x2, z2] = poly[(i + 1) % poly.length];
      const len = Math.hypot(x2 - x1, z2 - z1), nx = (z2 - z1) / len, nz = (x1 - x2) / len;
      const pa = a.map((p) => p[0] * nx + p[1] * nz), pb = b.map((p) => p[0] * nx + p[1] * nz);
      if (Math.max(...pa) - Math.min(...pb) <= tol || Math.max(...pb) - Math.min(...pa) <= tol) return false;
    }
  }
  return true;
}

const contains = (it, x, z) => {
  const a = (it.rot * Math.PI) / 180, dx = x - it.x, dz = z - it.z;
  const lx = dx * Math.cos(a) - dz * Math.sin(a), lz = dx * Math.sin(a) + dz * Math.cos(a);
  return Math.abs(lx) <= it.w / 2 && Math.abs(lz) <= it.d / 2;
};

export const DOOR_SWING = (() => {
  const r = DOOR.z1 - DOOR.z0, pts = [[ROOM.w, DOOR.z1]];
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * (Math.PI / 2);
    pts.push([ROOM.w - r * Math.sin(a), DOOR.z1 - r * Math.cos(a)]);
  }
  return pts;
})();

const OBSTACLES = [
  { name: '창틀', poly: rect(SILL), top: SILL.h },
  { name: '세면대', poly: rect(SINK), top: SINK.h },
  ...PILLARS.map((p) => ({ name: '기둥', poly: rect(p), top: ROOM.h })),
];

// 각 물건의 바닥 높이(y)와 받치는 물건(base)을 구한다.
export function solve(items) {
  const out = new Map();
  const ordered = [...items.filter((i) => !TYPES[i.type].on), ...items.filter((i) => TYPES[i.type].on)];
  for (const it of ordered) {
    let y = it.x <= MAT.x1 ? MAT.h : 0, base = null;
    const on = TYPES[it.type].on;
    if (on) {
      for (const [id, o] of out) {
        const top = o.y + o.it.h;
        if (on.includes(o.it.type) && top > y && contains(o.it, it.x, it.z)) { y = top; base = id; }
      }
      if (on.includes('sill') && it.x <= SILL.x1 && it.z <= SILL.z1 && SILL.h > y) { y = SILL.h; base = null; }
    }
    out.set(it.id, { it, y, base });
  }
  return out;
}

// 끌고 있는 물건이 내려앉을 자리. centerAt(높이)는 그 높이에 놓일 때 커서 아래에 오는 중심이다.
// 높은 받침부터 살펴, 중심이 받침 안에 들어오면 그 위에 올리고 아니면 바닥에 놓는다.
export function landing(it, centerAt, items, solved, moving = []) {
  const on = TYPES[it.type].on ?? [];
  const spots = items.filter((o) => on.includes(o.type) && o.id !== it.id && !moving.includes(o.id))
    .map((o) => ({ y: solved.get(o.id).y + o.h, has: (c) => contains(o, c.x, c.z) }));
  if (on.includes('sill')) spots.push({ y: SILL.h, has: (c) => c.x >= SILL.x0 && c.x <= SILL.x1 && c.z >= SILL.z0 && c.z <= SILL.z1 });
  for (const s of spots.sort((a, b) => b.y - a.y)) {
    const c = centerAt(s.y);
    if (c && s.has(c)) return { ...c, y: s.y };
  }
  const c = centerAt(MAT.h);
  return c && { ...c, y: c.x <= MAT.x1 ? MAT.h : 0 };
}

export function carried(id, solved) {
  const ids = [];
  for (const [cid, s] of solved) if (s.base === id) ids.push(cid, ...carried(cid, solved));
  return ids;
}

export function problems(items, solved = solve(items)) {
  const res = new Map(items.map((i) => [i.id, []]));
  const add = (id, msg) => { if (!res.get(id).includes(msg)) res.get(id).push(msg); };
  const polys = new Map(items.map((i) => [i.id, footprint(i)]));
  items.forEach((a, i) => {
    const pa = polys.get(a.id), ya = solved.get(a.id).y, b = bounds(pa);
    if (b.x0 < -0.5 || b.z0 < -0.5 || b.x1 > ROOM.w + 0.5 || b.z1 > ROOM.d + 0.5) add(a.id, '벽 밖으로 나감');
    if (ya + a.h > ROOM.h) add(a.id, '천장보다 높음');
    for (const o of OBSTACLES) if (ya < o.top - 0.5 && overlaps(pa, o.poly)) add(a.id, `${o.name} 자리와 겹침`);
    if (ya < DOOR.h && overlaps(pa, DOOR_SWING)) add(a.id, '문 여는 공간을 막음');
    for (const c of items.slice(i + 1)) {
      const yc = solved.get(c.id).y;
      if (ya < yc + c.h - 0.5 && yc < ya + a.h - 0.5 && overlaps(pa, polys.get(c.id))) {
        add(a.id, `${c.name} 자리와 겹침`);
        add(c.id, `${a.name} 자리와 겹침`);
      }
    }
  });
  return res;
}

const blockers = (it, items, solved) => {
  const y = solved.get(it.id).y, skip = new Set([it.id, ...carried(it.id, solved)]);
  return [
    ...OBSTACLES.filter((o) => y < o.top - 0.5).map((o) => ({ ...bounds(o.poly), name: o.name })),
    ...items.filter((o) => {
      const s = solved.get(o.id);
      return !skip.has(o.id) && s.y < y + it.h - 0.5 && y < s.y + o.h - 0.5;
    }).map((o) => ({ ...bounds(footprint(o)), name: o.name })),
  ];
};

// 테이블을 접어 세우거나 펼친다. 반대 상태의 높이(다리)·두께는 alt에 기억한다.
export const foldTable = ({ type, w, d, h, alt }) => (type === 'foldedTable'
  ? { type: 'lowTable', w: Math.max(w, h), d: Math.min(w, h), h: alt ?? 33, alt: d }
  : { type: 'foldedTable', w: Math.min(w, d), d: alt ?? 8, h: Math.min(260, Math.max(w, d)), alt: h });

// 접이식 매트리스를 3단으로 한 번에 접거나 펼친다. 자리가 비는 쪽으로 펼치고, 없으면 방 안에 들어가는 쪽으로 편다.
export function foldMattress(it, items) {
  const a = (it.rot * Math.PI) / 180, tenth = (v) => Math.round(v * 10) / 10;
  const shift = (cm) => ({ x: it.x + cm * Math.cos(a), z: it.z - cm * Math.sin(a) });
  // dir: 펼친 방향. 접을 때 원래 자리로 돌아가려고 기억한다.
  if (it.fold === 'open') return { fold: 'closed', w: tenth(it.w / 3), h: tenth(it.h * 3), ...shift((-(it.dir ?? 1) * it.w) / 3) };
  const options = [1, -1, 0].map((dir) => ({ fold: 'open', w: Math.round(it.w * 3), h: tenth(it.h / 3), dir, ...shift(dir * it.w) }));
  const clear = (o) => {
    const list = items.map((i) => (i.id === it.id ? { ...i, ...o } : i)), was = solve(items), now = solve(list);
    return !problems(list, now).get(it.id).length && list.every((i) => was.get(i.id).y === now.get(i.id).y);
  };
  const within = (o) => { const b = bounds(footprint({ ...it, ...o })); return b.x0 > -1 && b.z0 > -1 && b.x1 < ROOM.w + 1 && b.z1 < ROOM.d + 1; };
  return options.find(clear) ?? options.find(within) ?? options[2];
}

// 네 방향으로 처음 닿는 벽이나 가구까지의 거리. 선은 실제로 닿는 자리에 긋는다.
export function gaps(it, items, solved = solve(items)) {
  const b = bounds(footprint(it)), near = blockers(it, items, solved);
  const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
  const first = (axis, far) => {
    const [a0, a1, c0, c1] = axis === 'x' ? ['x0', 'x1', 'z0', 'z1'] : ['z0', 'z1', 'x0', 'x1'];
    const center = axis === 'x' ? cz : cx;
    let hit = { at: far ? (axis === 'x' ? ROOM.w : ROOM.d) : 0, name: '벽', side: center };
    for (const o of near) {
      if (o[c0] >= b[c1] - 0.5 || o[c1] <= b[c0] + 0.5) continue;
      const at = far ? o[a0] : o[a1];
      if (far ? at >= b[a1] - 0.5 && at < hit.at : at <= b[a0] + 0.5 && at > hit.at) {
        const lo = Math.max(o[c0], b[c0]), hi = Math.min(o[c1], b[c1]);
        hit = { at, name: o.name, side: center >= lo && center <= hi ? center : (lo + hi) / 2 };
      }
    }
    return hit;
  };
  const left = first('x', false), right = first('x', true), up = first('z', false), down = first('z', true);
  return [
    { dir: '창문 쪽', name: left.name, from: [left.at, left.side], to: [b.x0, left.side] },
    { dir: '문 쪽', name: right.name, from: [b.x1, right.side], to: [right.at, right.side] },
    { dir: '게시판 쪽', name: up.name, from: [up.side, up.at], to: [up.side, b.z0] },
    { dir: '화이트보드 쪽', name: down.name, from: [down.side, b.z1], to: [down.side, down.at] },
  ].map((g) => ({ ...g, cm: Math.max(0, Math.round((g.to[0] - g.from[0] + g.to[1] - g.from[1]) * 10) / 10) }));
}

// 방 안으로 가두고, 가까운 모서리에 붙인다.
export function place(it, x, z, items, snap = true) {
  const t = { ...it, x: Math.round(x), z: Math.round(z) };
  let b = bounds(footprint(t));
  if (snap) {
    const solved = solve(items.map((i) => (i.id === it.id ? t : i)));
    const near = blockers(t, items, solved).filter(
      (o) => o.x0 < b.x1 + 6 && o.x1 > b.x0 - 6 && o.z0 < b.z1 + 6 && o.z1 > b.z0 - 6);
    const pick = (lo, hi, edges) => {
      let best = 0, dist = 5;
      for (const e of edges) for (const d of [e - lo, e - hi]) if (Math.abs(d) < dist) { dist = Math.abs(d); best = d; }
      return best;
    };
    t.x += pick(b.x0, b.x1, [0, ROOM.w, ...near.flatMap((o) => [o.x0, o.x1])]);
    t.z += pick(b.z0, b.z1, [0, ROOM.d, ...near.flatMap((o) => [o.z0, o.z1])]);
    b = bounds(footprint(t));
  }
  const fit = (lo, hi, max) => (hi - lo > max ? max / 2 - (lo + hi) / 2 : lo < 0 ? -lo : hi > max ? max - hi : 0);
  return { x: t.x + fit(b.x0, b.x1, ROOM.w), z: t.z + fit(b.z0, b.z1, ROOM.d) };
}
