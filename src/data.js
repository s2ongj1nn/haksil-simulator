// 단위는 모두 cm. x: 창문 벽(0) → 출입문 벽(695), z: 평면도 위쪽 벽(0) → 아래쪽 벽(306)
// 평면도에 적힌 값은 실측, "추정" 주석이 있는 값은 영상을 보고 어림한 값이다.
export const ROOM = { w: 30 + 512 + 153, d: 306, h: 265 /* 추정 */ };
export const SILL = { x0: 0, x1: 30, z0: 0, z1: 291, h: 80 /* 추정 */ };
export const MAT = { x0: 30, x1: 542, z0: 0, z1: 306, h: 1.4 /* 추정: 몰딩 높이에 맞춤 */ };
export const PILLARS = [
  { x0: 0, x1: 35, z0: 291, z1: 306 },
  { x0: 636, x1: 695, z0: 289, z1: 306 },
];
export const WINDOW = { z0: 40, z1: 210, y0: 80, h: 180 }; // 위치·창턱 높이는 추정
export const DOOR = { z0: 185, z1: 275, h: 210 }; // 전부 추정. 경첩은 기둥 쪽(z1), 안쪽으로 열림

// 공사로 원래 자리(거울 아래 벽 브래킷)에 복구한 상태로 가정. 위치·크기는 추정
export const SINK = { x0: 651, x1: 695, z0: 88, z1: 142, h: 82 };

export const TILE = 50;
export const MOLDINGS = [
  ['01', '#b07a48'], ['02', '#e9e6dc'], ['03', '#7b5f47'], ['04', '#a8623a'],
  ['05', '#6d5d52'], ['06', '#bdb7a3'], ['07', '#d0a463'], ['08', '#c3ad8c'],
  ['10', '#c9cccb'], ['11', '#a8adaa'], ['12', '#d9d5c4'],
];

// on: 이 종류의 물건 위에 올려놓을 수 있다. 'sill'은 창틀.
const SURFACES = ['fridge', 'steelShelf', 'bookshelf', 'lowTable', 'desk', 'drawers', 'box', 'sill'];
export const TYPES = {
  fridge: {}, steelShelf: {}, bookshelf: {}, lowTable: {}, foldedTable: {},
  desk: {}, chair: {}, sofa: {}, drawers: {}, hanger: {},
  mattress: { on: ['mattress'] },
  microwave: { on: SURFACES },
  cooler: { on: SURFACES },
  bin: { on: SURFACES },
  box: { on: SURFACES },
};

// rot 0이면 정면이 평면도 아래쪽(+z)을 본다. 90이면 출입문 쪽(+x).
export const CURRENT = [
  { type: 'fridge', name: '냉장고', w: 50, d: 47, h: 125, x: 56.5, z: 33, rot: 90 },
  { type: 'bookshelf', name: '나무 책장', w: 80, d: 40, h: 190, x: 55, z: 250, rot: 90 },
  { type: 'steelShelf', name: '철제 책장', w: 91, d: 48, h: 190, x: 642.5, z: 24, rot: 0 },
  { type: 'lowTable', name: '좌식 테이블', w: 150, d: 75, h: 33, x: 215, z: 75, rot: 0, est: true },
  { type: 'foldedTable', name: '접어둔 테이블', w: 60, d: 8, h: 180, x: 66, z: 203, rot: 0, est: true },
  { type: 'foldedTable', name: '검은 테이블', w: 80, d: 8, h: 110, x: 495, z: 4, rot: 0, est: true, color: '#1b1c20' },
  { type: 'mattress', name: '매트리스 1', w: 200, d: 100, h: 20, x: 205, z: 256, rot: 0, est: true, color: '#e4e2dd' },
  { type: 'mattress', name: '매트리스 2 (아래)', w: 200, d: 100, h: 20, x: 405, z: 256, rot: 0, est: true, color: '#565a68' },
  { type: 'mattress', name: '매트리스 3 (위)', w: 200, d: 100, h: 20, x: 405, z: 256, rot: 0, est: true, color: '#565a68' },
  { type: 'microwave', name: '전자레인지', w: 47, d: 36, h: 28, x: 56.5, z: 33, rot: 90, est: true },
  { type: 'cooler', name: '아이스박스', w: 85, d: 43, h: 43, x: 642.5, z: 24, rot: 0, est: true },
  { type: 'bin', name: '수납함', w: 40, d: 55, h: 30, x: 60, z: 90, rot: 90, est: true },
];

export const CATALOG = [
  ['mattress', '매트리스 싱글', 200, 100, 20], ['mattress', '매트리스 슈퍼싱글', 200, 110, 20],
  ['mattress', '매트리스 퀸', 200, 150, 20], ['lowTable', '좌식 테이블', 120, 60, 33],
  ['desk', '책상', 120, 60, 73], ['chair', '의자', 50, 52, 82], ['sofa', '2인 소파', 140, 80, 78],
  ['bookshelf', '책장', 80, 30, 180], ['drawers', '서랍장', 60, 45, 80], ['hanger', '행거', 100, 45, 160],
  ['bin', '수납함', 40, 55, 30], ['box', '직접 입력', 60, 60, 60],
];
