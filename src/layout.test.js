import test from 'node:test';
import assert from 'node:assert/strict';
import { CURRENT } from './data.js';
import { solve, problems, bounds, footprint, gaps, place, carried, foldTable } from './layout.js';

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
  assert.equal(s.get(by(items, '매트리스 3').id).y, 21.4);
  assert.deepEqual(carried(by(items, '냉장고').id, s), [by(items, '전자').id]);
});

test('겹침과 문 막힘을 알린다', () => {
  const l = items.map((i) => ({ ...i }));
  Object.assign(by(l, '좌식'), { x: 640, z: 230 });
  assert.ok(problems(l).get(by(l, '좌식').id).includes('문 여는 공간을 막음'));
  Object.assign(by(l, '좌식'), { x: 205, z: 256 });
  assert.ok(problems(l).get(by(l, '좌식').id).some((m) => m.includes('매트리스 1')));
});

test('복구된 세면대 자리와 겹치면 알린다', () => {
  const l = items.map((i) => ({ ...i }));
  Object.assign(by(l, '수납함'), { x: 660, z: 115 });
  assert.ok(problems(l).get(by(l, '수납함').id).includes('세면대 자리와 겹침'));
});

test('테이블을 펼쳤다 접으면 원래 크기로 돌아온다', () => {
  const t = by(items, '검은'), open = foldTable(t);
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
  assert.equal(g[3].cm, 93.5);
});
