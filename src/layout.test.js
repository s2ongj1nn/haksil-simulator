import test from 'node:test';
import assert from 'node:assert/strict';
import { CURRENT, PILLARS, SILL, SINK, ROOM } from './data.js';
import { solve, problems, bounds, footprint, gaps, place, carried, foldTable, foldMattress, landing } from './layout.js';

const items = CURRENT.map((i, n) => ({ ...i, id: n + 1 }));
const by = (l, name) => l.find((i) => i.name.startsWith(name));

test('현재 배치에는 겹침 경고가 없다', () => {
  for (const [id, p] of problems(items)) assert.deepEqual(p, [], items.find((i) => i.id === id).name);
});

test('평면도 치수대로 놓인다', () => {
  const f = bounds(footprint(by(items, '냉장고')));
  assert.equal(Math.round(f.x1 - f.x0), 47);
  assert.equal(Math.round(f.z1 - f.z0), 50);
  const s = bounds(footprint(by(items, '철제')));
  assert.equal(s.x0 - 542, 55);
  assert.equal(s.z0, 0);
});

test('올려둔 물건은 받침 위에 있고 함께 움직인다', () => {
  const s = solve(items);
  assert.equal(s.get(by(items, '전자').id).y, 126.4);
  assert.equal(s.get(by(items, '아이스').id).y, 190);
  const l = items.map((i) => ({ ...i }));
  Object.assign(by(l, '접이식 매트리스 2'), { x: 160 });
  assert.equal(solve(l).get(by(l, '접이식 매트리스 2').id).y, 46.4);
  assert.deepEqual(carried(by(items, '냉장고').id, s), [by(items, '전자').id]);
});

test('겹침과 문 막힘을 알린다', () => {
  const l = items.map((i) => ({ ...i }));
  Object.assign(by(l, '좌식'), { x: 640, z: 230 });
  assert.ok(problems(l).get(by(l, '좌식').id).includes('문 여는 공간을 막음'));
  Object.assign(by(l, '좌식'), { x: 180, z: 251 });
  assert.ok(problems(l).get(by(l, '좌식').id).some((m) => m.includes('매트리스 1')));
});

test('복구된 세면대 자리와 겹치면 알린다', () => {
  const l = items.map((i) => ({ ...i }));
  Object.assign(by(l, '수납함'), { x: 660, z: 115 });
  assert.ok(problems(l).get(by(l, '수납함').id).includes('세면대 자리와 겹침'));
});

test('테이블을 펼쳤다 접으면 원래 크기로 돌아온다', () => {
  const t = { type: 'foldedTable', w: 80, d: 8, h: 110 }, open = foldTable(t);
  assert.deepEqual([open.type, open.w, open.d, open.h], ['lowTable', 110, 80, 33]);
  const back = foldTable({ ...open, h: 70 });
  assert.deepEqual([back.type, back.w, back.d, back.h], ['foldedTable', 80, 8, 110]);
  assert.equal(foldTable(back).h, 70);
});

test('벽에 붙고 방 밖으로 나가지 않는다', () => {
  const t = by(items, '좌식');
  assert.equal(place(t, 300, 40, items).z, 37.5);
  assert.equal(place(t, 300, -500, items).z, 37.5);
  assert.equal(place(t, 9000, 150, items).x, 695 - 75);
});

test('간격을 잰다', () => {
  const g = gaps(by(items, '좌식'), items);
  assert.equal(g[2].cm, 37.5);
  assert.equal(g[3].cm, 126.2);
});

test('왼쪽 아래 기둥은 창틀 밖으로 35cm 나오고 책장은 기둥에 붙는다', () => {
  assert.equal(PILLARS[0].x1 - SILL.x1, 35);
  const b = bounds(footprint(by(items, '나무')));
  assert.deepEqual([b.x0, b.x1, b.z1].map(Math.round), [30, 70, 291]);
});

test('접이식 매트리스는 3단으로 한 번에 접히고 200×110으로 펴진다', () => {
  const m = { ...by(items, '접이식 매트리스 2'), rot: 0, x: 300, z: 200 }, l = [m], open = { ...m, ...foldMattress(m, l) };
  assert.deepEqual([open.w, open.d, open.h, Math.round(open.x)], [200, 110, 15, 367]);
  const back = foldMattress(open, l);
  assert.deepEqual([back.w, back.h, Math.round(back.x)], [66.7, 45, 300]);
});

test('거리선은 실제로 닿는 물체 자리에서 끝난다', () => {
  // 매트리스가 문 옆 기둥(z 289~306)에만 걸리는 경우
  const l = items.map((i) => ({ ...i })), m = by(l, '접이식 매트리스 2');
  Object.assign(m, { x: 317, z: 251, rot: 0, w: 100 });
  const g = gaps(m, l)[1];
  assert.equal(g.name, '기둥');
  assert.equal(g.cm, 636 - 367);
  assert.ok(g.to[1] > PILLARS[1].z0 && g.to[1] < PILLARS[1].z1);
});

test('모든 가구의 네 방향 거리선 끝은 벽이나 이름 붙은 물체의 면에 닿는다', () => {
  const boxes = [
    ...items.map((i) => ({ name: i.name, ...bounds(footprint(i)) })), { name: '창틀', ...SILL }, { name: '세면대', ...SINK },
    ...PILLARS.map((p) => ({ name: '기둥', ...p })), { name: '벽', x0: 0, x1: ROOM.w, z0: 0, z1: ROOM.d },
  ];
  const on = (v, lo, hi) => v >= lo - 0.01 && v <= hi + 0.01;
  for (const it of items) gaps(it, items).forEach((g, k) => {
    const [x, z] = k === 0 || k === 2 ? g.from : g.to;
    const touches = boxes.some((b) => b.name === g.name && on(x, b.x0, b.x1) && on(z, b.z0, b.z1)
      && (k < 2 ? [b.x0, b.x1].some((e) => Math.abs(e - x) < 0.01) : [b.z0, b.z1].some((e) => Math.abs(e - z) < 0.01)));
    assert.ok(touches, `${it.name} ${g.dir} → ${g.name}`);
  });
});

test('전자레인지는 냉장고와 따로 다른 가구 위나 바닥에 내려놓을 수 있다', () => {
  const m = by(items, '전자'), s = solve(items), to = (x, z) => landing(m, () => ({ x, z }), items, s);
  assert.equal(to(56.5, 33).y, 126.4); // 냉장고
  assert.equal(to(642, 24).y, 190); // 철제 책장
  assert.equal(to(215, 75).y, 34.4); // 좌식 테이블
  assert.equal(to(15, 150).y, 80); // 창틀
  assert.equal(to(420, 120).y, 1.4); // 카펫
  assert.equal(to(600, 150).y, 0); // 현관
  assert.equal(landing(by(items, '냉장'), () => ({ x: 215, z: 75 }), items, s).y, 1.4); // 냉장고는 테이블 위에 못 올린다
});
