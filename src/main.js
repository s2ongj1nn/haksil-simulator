import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ROOM, MAT, DOOR, PILLARS, SINK, TILE, MOLDINGS, CARPETS, TYPES, CURRENT, CATALOG } from './data.js';
import { footprint, bounds, solve, carried, problems, gaps, place, foldTable, foldMattress, landing, DOOR_SWING } from './layout.js';
import { createReal } from './real/index.js';
import { initBoard, INSIDE_APP } from './board.js';

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const phone = matchMedia('(max-width: 800px)');
const touch = matchMedia('(pointer: coarse)').matches;
// 보는 방향마다의 조작법: [동작, 결과]
const HINTS = touch ? {
  '3d': [['가구 드래그', '이동'], ['가구 두 번 탭', '90° 회전'], ['빈 곳 드래그', '시점 회전'], ['두 손가락 드래그', '시점 이동'], ['두 손가락 벌리기', '확대·축소']],
  plan: [['가구 드래그', '이동'], ['가구 두 번 탭', '90° 회전'], ['빈 곳 드래그', '화면 이동'], ['두 손가락 벌리기', '확대·축소']],
  eye: [['빈 곳 드래그', '둘러보기'], ['바닥 탭', '그 자리로 이동'], ['왼쪽 조이스틱', '걷기'], ['가구 드래그', '이동']],
} : {
  '3d': [['가구 드래그', '이동'], ['가구 더블클릭', '90° 회전'], ['빈 곳 드래그', '시점 회전'], ['Shift + 빈 곳 드래그', '시점 이동'], ['스크롤', '확대·축소']],
  plan: [['가구 드래그', '이동'], ['가구 더블클릭', '90° 회전'], ['빈 곳 드래그', '화면 이동'], ['스크롤', '확대·축소']],
  eye: [['빈 곳 드래그', '둘러보기'], ['바닥 클릭', '그 자리로 이동'], ['방향키 · 스크롤', '걷기'], ['가구 드래그', '이동']],
};
const WALK = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'];
const KEY = 'haksil-layout-v2', OLD_KEY = 'haksil-layout-v1';

// ───────── 상태
let nextId = 1;
const withIds = (list) => list.map((i) => ({ ...i, id: nextId++ }));
const initial = () => ({ items: withIds(CURRENT), carpet: 'navy', molding: '01', decor: true });
let state, selected = null, undo = [];

const clamp = (v, lo, hi, def) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : def);
// 예전 배치의 접이식 매트리스는 반으로 접는 것이었다. 3단으로 바꾸고, 직접 고치지 않은 두께(estH)는 지금 기본값으로 맞춘다.
function triple(i) {
  if (i.type !== 'mattress' || !i.fold || i.ply === 3) return i;
  return { ...i, ply: 3, ...(i.fold === 'closed' ? { w: Math.round((i.w * 20) / 3) / 10 } : {}), ...(i.estH ? { h: i.fold === 'open' ? 15 : 45 } : {}) };
}
// 공유 링크와 저장값은 그대로 믿지 않고 아는 항목만 골라 읽는다.
function sanitize(raw) {
  if (!raw || !Array.isArray(raw.items)) return null;
  const items = raw.items.slice(0, 80).filter((i) => i && Object.hasOwn(TYPES, i.type)).map(triple).map((i) => ({
    type: i.type, name: String(i.name ?? '가구').slice(0, 30),
    w: clamp(i.w, 5, 400, 50), d: clamp(i.d, 5, 400, 50), h: clamp(i.h, 5, 260, 50),
    x: clamp(i.x, 0, ROOM.w, 300), z: clamp(i.z, 0, ROOM.d, 150), rot: clamp(i.rot, 0, 359, 0),
    est: !!i.est, added: !!i.added, ...(Number.isFinite(i.alt) ? { alt: clamp(i.alt, 5, 260, 33) } : {}),
    ...(['open', 'closed'].includes(i.fold) ? { fold: i.fold, ply: 3, dir: Math.sign(clamp(i.dir, -1, 1, 1)) } : {}), ...(i.estH ? { estH: true } : {}), ...(/^#[0-9a-f]{6}$/i.test(i.color) ? { color: i.color } : {}),
  }));
  return { items: withIds(items), carpet: CARPETS.some(([id]) => id === raw.carpet) ? raw.carpet : 'navy', molding: MOLDINGS.some(([n]) => n === raw.molding) ? raw.molding : '01', decor: raw.decor !== false };
}
const serialize = (s) => JSON.stringify({ ...s, items: s.items.map(({ id, ...i }) => i) });
// 예전 '링크 복사'로 만든 #p= 링크도 계속 열리게 한다.
const decode = (t) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const attempt = (f) => { try { return f(); } catch { return null; } };

const load = (key) => attempt(() => sanitize(JSON.parse(localStorage.getItem(key))));
const saved = load(KEY), old = saved ? null : load(OLD_KEY);
const shared = location.hash.startsWith('#p=') ? attempt(() => decode(location.hash.slice(3))) : null;
state = saved || initial();

// 지금 화면의 배치가 어느 배치에서 시작했는지(origin)와, 다른 배치를 보는 동안 보관한 작업(stash). 화면의 배치는 늘 자동 저장된다.
const canon = (s) => serialize(sanitize(JSON.parse(serialize(s)))); // 비교할 수 있게 같은 모양으로 맞춘 글
const HALF = { ...initial(), items: CURRENT.map((i) => (i.fold ? { ...i, w: 100, h: 30, x: i.x === 160 ? 155 : 255, z: 251, rot: 0, ply: 2 } : i)) }; // 반으로 접던 때의 기본 배치
if (canon(state) === serialize(sanitize(HALF))) state = initial(); // 옮긴 것 없이 저장된 예전 기본 배치는 새 기본 배치로 연다
const NOW = { id: 'now', title: '현재 학실 배치', json: canon(initial()) };
const FROM = 'haksil-origin', STASH = 'haksil-stash';
let origin = attempt(() => { const o = JSON.parse(localStorage.getItem(FROM)); return o.id !== 'now' && o.json ? { ...o, json: serialize(sanitize(JSON.parse(o.json))) } : null; }) ?? NOW; // 예전에 저장한 글도 지금 모양으로 맞춘다
let stash = attempt(() => { const { s, o } = JSON.parse(localStorage.getItem(STASH)); const next = sanitize(s); return next && { s: next, o }; });
const edited = () => canon(state) !== origin.json;
const pack = () => JSON.stringify({ s: state, o: origin });
function unpack({ s, o }) {
  state = s; origin = o.id === 'now' ? NOW : o; nextId = Math.max(nextId, ...state.items.map((i) => i.id + 1));
  if (stash && canon(stash.s) === canon(state)) stash = null;
}
if (old) undo.push(JSON.stringify({ s: old, o: NOW }));

const remember = (before) => { undo.push(before); if (undo.length > 60) undo.shift(); };
const save = () => attempt(() => {
  localStorage.setItem(KEY, JSON.stringify(state)); localStorage.setItem(FROM, JSON.stringify(origin));
  if (stash) localStorage.setItem(STASH, JSON.stringify(stash)); else localStorage.removeItem(STASH);
});
const find = (id) => state.items.find((i) => i.id === id);

// ───────── 장면
const canvas = $('#view');
const viewport = window.visualViewport;
const pageZoomed = () => viewport?.scale > 1.01;
if (viewport) {
  const syncZoom = () => document.body.classList.toggle('page-zoomed', pageZoomed());
  viewport.addEventListener('resize', syncZoom);
  window.addEventListener('pageshow', syncZoom);
  syncZoom();
}

// iOS에서 같은 자리의 연속 탭이 페이지 확대가 되지 않도록 동적 버튼까지 한 곳에서 처리한다.
// 캔버스의 가구 더블탭, 입력란의 글자 선택, 스크롤과 두 손가락 조작은 그대로 둔다.
{
  let start, last;
  document.addEventListener('touchstart', (e) => {
    start = e.touches.length === 1 && !pageZoomed() && !e.target.closest('#view, #stick, input:not([type=checkbox]), textarea')
      ? e.touches[0] : null;
    if (!start) last = null;
  }, { passive: true });
  const cancel = () => { start = last = null; };
  document.addEventListener('touchmove', (e) => {
    if (!start) return;
    const t = e.touches[0];
    if (e.touches.length !== 1 || Math.hypot(t.clientX - start.clientX, t.clientY - start.clientY) > 5) cancel();
  }, { passive: true });
  document.addEventListener('touchcancel', cancel);
  document.addEventListener('touchend', (e) => {
    if (!start || e.touches.length || pageZoomed() || !e.cancelable || e.defaultPrevented) return cancel();
    const { clientX: x, clientY: y } = start;
    start = null;
    const twice = last && e.timeStamp - last.time < 400 && Math.hypot(x - last.x, y - last.y) < 30;
    last = { x, y, time: e.timeStamp };
    if (!twice) return;
    e.preventDefault();
    // 기본 클릭도 취소되므로 회전·되돌리기 등 연타 가능한 동작은 한 번 전달한다.
    const control = e.target.closest('button, summary, label.check');
    if (control && control.id !== 'reset' && control.id !== 'grip') control.click();
  }, { passive: false });
}

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
} catch (e) {
  $('#nogl').hidden = false; $('#loading').hidden = true;
  throw e;
}
renderer.outputColorSpace = THREE.SRGBColorSpace;
const small = matchMedia('(pointer: coarse)').matches || innerWidth < 800;
const view3d = createReal(renderer, { small, redraw: () => draw() });

const swingShape = new THREE.Shape(DOOR_SWING.map(([x, z]) => new THREE.Vector2(x, z)));
const swing = new THREE.Mesh(new THREE.ShapeGeometry(swingShape),
  new THREE.MeshBasicMaterial({ color: '#c8641e', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
swing.rotation.x = Math.PI / 2; swing.position.y = 2;

const persp = new THREE.PerspectiveCamera(42, 1, 5, 5000);
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 3000);
ortho.up.set(0, 0, -1);
const orbit = new OrbitControls(persp, canvas), pan = new OrbitControls(ortho, canvas);
Object.assign(orbit, { maxPolarAngle: Math.PI * 0.62, minDistance: 10, maxDistance: 2600 });
orbit.touches.TWO = pan.touches.TWO = -1; // 두 손가락은 가구 위에 닿아도 되도록 아래에서 직접 다룬다
pan.enableRotate = false; pan.enabled = false;
pan.mouseButtons.LEFT = THREE.MOUSE.PAN; pan.touches.ONE = THREE.TOUCH.PAN; pan.screenSpacePanning = true;
let mode = '3d';
const cam = () => (mode === 'plan' ? ortho : persp), ctl = () => (mode === 'plan' ? pan : orbit);

// 방 전체가 화면에 들어오는 거리로 카메라를 둔다. 직접 시점을 움직인 뒤에는 건드리지 않는다.
let steered = false;
const gaze = { yaw: 0, pitch: 0 }, strides = []; // 문 앞에서: 보는 방향과, 바닥을 눌러 걸어가는 중인 걸음
const face = () => { persp.rotation.set(gaze.pitch, gaze.yaw, 0, 'YXZ'); draw(); };
// 아래 시트(가구를 고르면 124px까지 커진다)가 가린 만큼을 뺀, 실제로 보이는 높이
const cover = () => Math.min(sheet.at === 'low' && !sheet.moving ? sheet.base : sheet.shown, canvas.clientHeight * 0.55); // 가구를 고를 때 막대가 조금 커져도 화면은 흔들리지 않게 한다
const above = () => (phone.matches ? 54 : 0); // 위쪽 단추 줄
const tall = () => canvas.clientHeight - sheet.base > canvas.clientWidth * 1.05;
function fitRoom() {
  const h = canvas.clientHeight, room = tall() ? 1 : 0; // 세로 화면에서는 긴 쪽이 위아래로 놓이게 비스듬히 본다
  const way = new THREE.Vector3(...(room ? [640, 620, 230] : [45, 515, 620])).normalize();
  orbit.target.set(ROOM.w / 2, 85, ROOM.d / 2 + 10);
  let lo = 300, hi = 2600;
  for (let n = 0; n < 14; n++) {
    const far = (lo + hi) / 2; persp.position.copy(orbit.target).addScaledVector(way, far); persp.lookAt(orbit.target); persp.updateMatrixWorld();
    const t = Math.tan((persp.fov * Math.PI) / 360); let fits = true;
    for (const x of [0, ROOM.w]) for (const y of [0, ROOM.h]) for (const z of [0, ROOM.d]) { const v = new THREE.Vector3(x, y, z).applyMatrix4(persp.matrixWorldInverse); if (Math.abs(v.x / -v.z) > t * persp.aspect * 0.97 || Math.abs(v.y / -v.z) > (t * (above() ? 0.97 : 0.9) * (h - cover() - above())) / h) fits = false; }
    if (fits) hi = far; else lo = far;
  }
  persp.position.copy(orbit.target).addScaledVector(way, hi);
}
orbit.addEventListener('start', () => { steered = true; });

function setMode(m) {
  mode = m;
  orbit.enabled = m === '3d'; pan.enabled = m === 'plan'; strides.length = 0;
  const cx = ROOM.w / 2, cz = ROOM.d / 2;
  if (m === 'plan') {
    ortho.position.set(cx, 1000, cz); pan.target.set(cx, 0, cz); ortho.zoom = 1;
  } else if (m === 'eye') {
    persp.fov = 68; persp.position.set(662, 160, 215); Object.assign(gaze, { yaw: 1.35, pitch: -0.26 });
  } else {
    persp.fov = 42; steered = false; fitRoom();
  }
  resize(); if (m === 'eye') face(); else ctl().update();
  $('#hint').replaceChildren(...HINTS[m].flatMap(([how, what]) => [el('dt', { textContent: how }), el('dd', { textContent: what })])); $('#stick').hidden = m === 'plan';
  document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === m));
  slide();
}
// 선택 표시를 누른 탭 자리로 옮긴다.
function slide() {
  const on = $('.seg [aria-pressed=true]'), thumb = $('#thumb');
  if (!on) return;
  thumb.style.width = `${on.offsetWidth}px`;
  thumb.style.transform = `translateX(${on.offsetLeft}px)`;
}

// 시트에 가리지 않는 가운데에 방이 오도록 화면 중심을 옮긴다. 세로 화면의 평면도는 90° 돌려 크게 보여준다.
function aimView() {
  const w = canvas.clientWidth, h = canvas.clientHeight, free = h - cover() - above(), up = tall(), down = (cover() - above()) / 2;
  persp.aspect = w / h; persp.setViewOffset(w, h, 0, down, w, h);
  ortho.up.set(up ? -1 : 0, 0, up ? 0 : -1);
  const [a, b] = up ? [ROOM.d + 110, ROOM.w + 100] : [ROOM.w + (w < 600 ? 70 : 90), ROOM.d + 110], k = Math.max(a / w, b / free) / 2;
  Object.assign(ortho, { left: -w * k, right: w * k, top: h * k, bottom: -h * k }); ortho.setViewOffset(w, h, 0, down, w, h);
  if (mode === 'plan') pan.update();
}
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  ratio = 0; setSharpness(0);
  aimView();
  if (mode === '3d' && !steered) { fitRoom(); orbit.update(); }
  slide(); draw();
}

// ───────── 가구를 누를 때 쓰는 모형 (화면에는 그리지 않는다)
const meshes = new Map();
const outline = new THREE.Group(), gapLines = new THREE.Group();
const marks = new THREE.Scene(); // 방 위에 덧그리는 표시
marks.add(swing, outline, gapLines);
const dispose = (g) => g.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
function touchable(it) { // 다리 사이가 빈 테이블과 책상만 상판과 다리로 나누고, 나머지는 상자 하나로 본다
  const g = new THREE.Group(); g.userData.id = it.id;
  const box = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d)); m.position.set(x, y + h / 2, z); g.add(m); };
  if (it.type === 'lowTable' || it.type === 'desk') {
    box(it.w, 5, it.d, 0, it.h - 5, 0);
    for (const i of [-1, 1]) for (const j of [-1, 1]) box(7, it.h, 7, i * (it.w / 2 - 9), 0, j * (it.d / 2 - 8));
  } else box(it.w, it.h, it.d, 0, 0, 0);
  return g;
}
let solved = new Map(), warns = new Map();

// 이미 겹쳐 있으면 거리가 의미 없으므로 재지 않는다.
const clearances = (it) => (warns.get(it.id).some((m) => m.includes('겹침')) ? [] : gaps(it, state.items, solved).filter((g) => g.cm >= 1));

function sync() {
  solved = solve(state.items); warns = problems(state.items, solved);
  for (const [id, m] of meshes) if (!find(id)) { dispose(m); meshes.delete(id); }
  for (const it of state.items) {
    const key = `${it.type}|${it.w}|${it.d}|${it.h}`;
    let m = meshes.get(it.id);
    if (!m || m.userData.key !== key) {
      if (m) dispose(m);
      m = touchable(it); m.userData.key = key; meshes.set(it.id, m);
    }
    m.position.set(it.x, solved.get(it.id).y, it.z);
    m.rotation.y = (it.rot * Math.PI) / 180;
    m.updateMatrixWorld(); // 그리지 않는 모형이라 직접 갱신해야 옮긴 자리에서 다시 잡힌다
  }
  for (const g of [outline, gapLines]) { dispose(g); g.clear(); }
  const edge = (it, color) => {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(it.w + 1.5, it.h + 1.5, it.d + 1.5)),
      new THREE.LineBasicMaterial({ color, depthTest: false }));
    e.position.set(it.x, solved.get(it.id).y + it.h / 2, it.z);
    e.rotation.y = (it.rot * Math.PI) / 180; e.renderOrder = 5; outline.add(e);
  };
  for (const it of state.items) if (warns.get(it.id).length && it.id !== selected) edge(it, '#d4351c');
  const sel = find(selected);
  if (sel) {
    edge(sel, warns.get(sel.id).length ? '#d4351c' : '#ffb000');
    const y = solved.get(sel.id).y + 3, pts = [];
    for (const g of clearances(sel)) pts.push(new THREE.Vector3(g.from[0], y, g.from[1]), new THREE.Vector3(g.to[0], y, g.to[1]));
    const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#ffb000', depthTest: false }));
    l.renderOrder = 5; gapLines.add(l);
  }
  draw(); view3d.update(state, solved);
}

// ───────── 이름표
const labels = $('#labels'), v3 = new THREE.Vector3();
function drawLabels() {
  const list = [];
  const at = (x, y, z, text, cls, gap) => list.push([x, y, z, text, cls, gap]);
  const sel = find(selected), narrow = canvas.clientWidth < 600;
  if (mode === 'plan') {
    // 겹쳐 놓인 물건은 맨 아래 물건의 이름표에 함께 적는다.
    for (const it of state.items) if (solved.get(it.id).base === null) {
      const up = carried(it.id, solved).filter((id) => id !== selected).map((id) => find(id).name);
      // 좁은 화면에서는 짧게 적는다.
      const name = narrow ? it.name.replace(/^접이식 /, '') : it.name;
      at(it.x, 0, it.z, narrow && up.length ? `${name} +${up.length}` : [name, ...up].join(' + '), it.id === selected ? 'name on' : 'name');
    }
    at((MAT.x0 + MAT.x1) / 2, 0, -16, '카펫 512cm', 'dim'); at((MAT.x1 + ROOM.w) / 2, 0, -16, '153cm', 'dim');
    if (narrow) at((MAT.x1 + ROOM.w) / 2, 0, ROOM.d + 28, '세로 306cm', 'dim'); else at(ROOM.w + 24, 0, 110, '306cm', 'dim');
    at(ROOM.w - 34, 0, (DOOR.z0 + DOOR.z1) / 2 + 10, '문', 'dim'); at(14, 0, 125, '창틀', 'dim');
    at((SINK.x0 + SINK.x1) / 2, 0, (SINK.z0 + SINK.z1) / 2, '세면대', 'dim');
    for (const c of PILLARS) at((c.x0 + c.x1) / 2, 0, (c.z0 + c.z1) / 2, '기둥', 'dim');
    if (sel && solved.get(sel.id).base !== null) at(sel.x, 0, sel.z, sel.name, 'name on');
  } else if (sel) at(sel.x, solved.get(sel.id).y + sel.h + 8, sel.z, sel.name, 'name');
  if (sel) for (const g of clearances(sel)) at((g.from[0] + g.to[0]) / 2, solved.get(sel.id).y + 3, (g.from[1] + g.to[1]) / 2, `${Math.round(g.cm)}`, 'gap', g);
  while (labels.children.length > list.length) labels.lastChild.remove();
  while (labels.children.length < list.length) labels.append(el('span'));
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const flat = (x, y, z) => { v3.set(x, y, z).project(cam()); return [((v3.x + 1) / 2) * w, ((1 - v3.y) / 2) * h]; };
  const spots = list.map(([x, y, z, text, cls, gap], i) => {
    const e = labels.children[i];
    if (gap) { // 선이 충분히 길면 무엇까지의 거리인지도 적는다
      const [ax, ay] = flat(gap.from[0], y, gap.from[1]), [bx, by] = flat(gap.to[0], y, gap.to[1]);
      const name = gap.name.replace(/^접이식 /, '');
      if (Math.max(Math.abs(ax - bx), Math.abs(ay - by) * 2.5) > name.length * 12 + 44) text = `${name}까지 ${text}`;
    }
    v3.set(x, y, z).project(cam());
    if (e.className !== cls) e.className = cls;
    if (e.textContent !== text) e.textContent = text;
    e.hidden = v3.z > 1;
    return { e, cls, x: ((v3.x + 1) / 2) * w, y: ((1 - v3.y) / 2) * h };
  });
  // 거리 숫자, 고른 가구, 다른 가구, 방 치수 순으로 자리를 잡고 겹치면 위아래로 비킨다. 방 치수는 자리가 없으면 숨긴다.
  const order = ['gap', 'name on', 'name', 'dim'], taken = [];
  for (const s of spots.filter((s) => !s.e.hidden).sort((a, b) => order.indexOf(a.cls) - order.indexOf(b.cls))) {
    const hw = s.e.offsetWidth / 2, hh = s.e.offsetHeight / 2;
    if (s.x < 0 || s.x > w || s.y < 0 || s.y > h) { s.e.hidden = true; continue; } // 확대해서 화면 밖으로 나간 것
    const x = Math.min(w - hw - 2, Math.max(hw + 2, s.x));
    const free = (y) => taken.every((t) => Math.abs(t.x - x) >= t.hw + hw + 1 || Math.abs(t.y - y) >= t.hh + hh + 1);
    const step = hh * 2 + 2, tries = s.cls === 'dim' ? [0] : [0, -1, 1, -2, 2];
    const k = s.cls === 'gap' ? 0 : tries.find((n) => free(s.y + n * step));
    if (k === undefined && s.cls === 'dim') { s.e.hidden = true; continue; }
    const y = s.y + (k ?? 0) * step;
    taken.push({ x, y, hw, hh });
    s.e.style.transform = `translate(${x - hw}px,${y - hh}px)`;
  }
}

// 실기기에서 ?perf=1로 열었을 때만 다음 화면 갱신 시점을 표시한다. 외부 전송 없음.
let diagnose = new URLSearchParams(location.search).get('perf') === '1', firstFrame;
let queued = false, rest = 0;
function draw() {
  if (queued) return;
  queued = true;
  requestAnimationFrame((now) => {
    queued = false;
    if (view3d.lit()) {
      const still = pace.still; pace.still = false; setSharpness(still ? 0 : pace.level);
      renderer.autoClear = true; view3d.render(cam(), mode === 'plan', still || ++pace.frame % [1, 2, 4, 4][pace.level] === 0);
      renderer.autoClear = false; renderer.render(marks, cam());
      // 정지 후 화질을 복원하는 마지막 프레임은 다음 복원을 예약하지 않는다.
      if (!still) measure(now);
      if (diagnose) {
        const complete = view3d.complete();
        if (complete) diagnose = false;
        requestAnimationFrame(() => {
          firstFrame ??= performance.now();
          if (complete) toast(`첫 화면 ${(firstFrame / 1000).toFixed(2)}초 · 최종 화질 ${(performance.now() / 1000).toFixed(2)}초`, 10000);
        });
      }
    }
    drawLabels();
  });
}
// 느린 기기에서는 움직이는 동안 거울과 창문에 비친 모습을 몇 장에 한 번만 새로 그린다. 그래도 느릴 때만 해상도를 조금 낮추고, 멈추면 되돌린다.
const pace = { level: 0, last: 0, slow: [], before: 0, fixed: false, still: false, frame: 0 };
let ratio = 0;
function setSharpness(level) {
  const next = Math.min(devicePixelRatio, level < 3 ? (small ? 3 : 2) : small ? 2 : 1.25);
  if (next === ratio) return;
  ratio = next; renderer.setPixelRatio(ratio); renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
}
function measure(now) {
  const gap = now - pace.last; pace.last = now;
  if (gap < 200) pace.slow.push(gap); else pace.slow.length = 0;
  if (pace.slow.length >= 14) {
    const typical = pace.slow.sort((a, b) => a - b)[7]; pace.slow.length = 0;
    if (pace.level === 3 && pace.before && typical > pace.before * 0.85) { pace.level = 2; pace.fixed = true; } // 낮춰도 빨라지지 않으면(절전 모드 등) 되돌리고 그만둔다
    pace.before = 0;
    if (!pace.fixed && typical > 27 && pace.level < 3) { pace.level++; pace.before = typical; }
  }
  clearTimeout(rest);
  if (pace.level) rest = setTimeout(() => { pace.still = true; draw(); }, 220);
}
orbit.addEventListener('change', draw); pan.addEventListener('change', draw);

// ───────── 끌어서 옮기기
const UP = new THREE.Vector3(0, 1, 0), ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), plane = new THREE.Plane(), hit = new THREE.Vector3();
let drag = null, tap = null; // tap: 두 번 누르기를 알아보려고 기억하는 직전 누르기
const aim = (e) => {
  const r = canvas.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
  ray.setFromCamera(ptr, cam());
};
const pickItem = () => {
  let o = ray.intersectObjects([...meshes.values()], true)[0]?.object;
  while (o && !o.userData.id) o = o.parent;
  return o?.userData.id ?? null;
};
canvas.addEventListener('pointerdown', (e) => {
  if (drag) return;
  if (!e.isPrimary || e.button !== 0) return;
  aim(e);
  let id = pickItem();
  // 잡은 물건만 옮긴다. 다만 평면도에서 위 물건에 거의 다 가려진 아래 물건을 골라뒀다면 그 물건을 통째로 옮긴다.
  const picked = id, low = find(selected);
  if (id && low && mode === 'plan' && carried(selected, solved).includes(id) && find(id).w * find(id).d > low.w * low.d * 0.8) id = selected;
  if (!id) { drag = { id: null, sx: e.clientX, sy: e.clientY, pointer: e.pointerId }; return; }
  ctl().enabled = false;
  const it = find(id), y = solved.get(id).y;
  // 잡은 지점의 높이로 평면을 잡아야 커서와 가구가 어긋나지 않는다.
  const grab = ray.intersectObject(meshes.get(picked), true)[0].point;
  drag = { id, picked, lift: Math.max(0, grab.y - y), pointer: e.pointerId, dx: it.x - grab.x, dz: it.z - grab.z, before: pack(), moved: false, sx: e.clientX, sy: e.clientY, with: carried(id, solved) };
  canvas.setPointerCapture(e.pointerId);
  select(id);
}, { capture: true });
canvas.addEventListener('pointermove', (e) => {
  if (!drag) { if (e.pointerType === 'mouse') { aim(e); canvas.style.cursor = pickItem() ? 'grab' : ''; } return; }
  if (!drag.id || e.pointerId !== drag.pointer) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
  aim(e);
  // 물건이 놓일 높이에 따라 커서 아래의 위치가 달라지므로, 높이마다 중심을 따로 구한다.
  const it = find(drag.id);
  const centerAt = (y) => ray.ray.intersectPlane(plane.set(UP, -(y + drag.lift)), hit) && { x: hit.x + drag.dx, z: hit.z + drag.dz };
  const spot = landing(it, centerAt, state.items, solved, drag.with);
  if (!spot) return;
  if (!drag.moved) {
    drag.moved = true;
    // 쌓는 순서: 방금 옮긴 물건과 그 위의 물건이 가장 나중에 놓인 것으로 본다.
    const top = new Set([drag.id, ...drag.with]);
    state.items = [...state.items.filter((i) => !top.has(i.id)), ...state.items.filter((i) => top.has(i.id))];
  }
  canvas.style.cursor = 'grabbing';
  moveTo(it, spot.x, spot.z, drag.with, !e.altKey);
  // 벽에 붙이다가 받침에서 떨어지면 붙이지 않은 자리로 둔다.
  if (solve(state.items).get(it.id).y !== spot.y) moveTo(it, spot.x, spot.z, drag.with, false);
  sync(); refreshPanel();
});
const endDrag = (e) => {
  if (!drag || e.pointerId !== drag.pointer) return;
  if (drag.id) {
    ctl().enabled = mode !== 'eye';
    if (drag.moved) { remember(drag.before); save(); renderPanel(); tap = null; }
    else if (e.type === 'pointerup') {
      select(drag.picked);
      const twice = tap && tap.id === drag.picked && e.timeStamp - tap.t < 350 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30;
      tap = twice ? null : { id: drag.picked, t: e.timeStamp, x: e.clientX, y: e.clientY };
      if (twice) rotate(90);
    }
  } else if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5 && !drag.many) {
    if (mode === 'eye' && !find(selected) && e.type === 'pointerup') { aim(e); walkTo(); } else select(null);
  }
  drag = null; canvas.style.cursor = '';
};
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);

// ───────── 문 앞에서: 눈높이로 둘러보고 걷기
const canStand = (x, z) => x > 42 && x < ROOM.w - 28 && z > 28 && z < ROOM.d - 28
  && ![...state.items.filter((it) => solved.get(it.id).y + it.h > 125).map((it) => bounds(footprint(it))), ...PILLARS].some((b) => x > b.x0 - 16 && x < b.x1 + 16 && z > b.z0 - 16 && z < b.z1 + 16);
function step(dx, dz) { const p = persp.position; if (canStand(p.x + dx, p.z)) p.x += dx; if (canStand(p.x, p.z + dz)) p.z += dz; draw(); }
const walk = (ahead, side) => { const s = Math.sin(gaze.yaw), c = Math.cos(gaze.yaw); step(-ahead * s + side * c, -ahead * c - side * s); };
const held = new Set(); let last = 0;
const stick = { x: 0, y: 0 }; // 휴대폰의 이동 막대 (-1~1)
function stroll(now) { // 누르고 있는 방향키, 이동 막대, 바닥을 눌러 정한 걸음을 이어 간다
  const dt = Math.min(50, now - last) / 1000, on = (...k) => (k.some((c) => held.has(c)) ? 1 : 0); last = now;
  const ahead = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown') - stick.y, side = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft') + stick.x;
  if (ahead || side) { strides.length = 0; if (mode === 'eye') walk(ahead * 170 * dt, side * 170 * dt); else glide(side * 420 * dt, ahead * 420 * dt); }
  else if (strides.length) { const g = strides[0], p = persp.position, dx = g.x - p.x, dz = g.z - p.z, k = Math.min(1, (260 * dt) / Math.hypot(dx, dz)); const x = p.x, z = p.z; step(dx * k, dz * k); if (k === 1 || (x === p.x && z === p.z)) strides.length = 0; }
  if (stick.x || stick.y || (mode === 'eye' && (held.size || strides.length))) requestAnimationFrame(stroll); else last = 0;
}
// 입체·평면도에서 보는 자리를 옆으로(side), 앞으로(ahead) 옮긴다. 방에서 너무 멀어지지는 않는다.
function glide(side, ahead) {
  const c = ctl(), p = cam().position, v = mode === 'plan' ? cam().up.clone() : c.target.clone().sub(p).setY(0).normalize();
  const x = Math.max(-150, Math.min(ROOM.w + 150, c.target.x + v.x * ahead - v.z * side)) - c.target.x, z = Math.max(-150, Math.min(ROOM.d + 150, c.target.z + v.z * ahead + v.x * side)) - c.target.z;
  steered = true; c.target.x += x; c.target.z += z; p.x += x; p.z += z; c.update(); draw();
}
function zoomBy(k) {
  if (mode === 'plan') { ortho.zoom = Math.max(0.6, Math.min(8, ortho.zoom * k)); ortho.updateProjectionMatrix(); return draw(); }
  const o = persp.position.clone().sub(orbit.target), d = Math.max(120, Math.min(2400, o.length() / k)); steered = true; persp.position.copy(orbit.target).add(o.setLength(d)); orbit.update(); draw();
}
const go = () => { if (!last) { last = performance.now(); requestAnimationFrame(stroll); } };
function walkTo() {
  if (!ray.ray.intersectPlane(plane.set(UP, 0), hit)) return;
  const p = persp.position; strides[0] = { x: p.x + (hit.x - p.x) * 0.92, z: p.z + (hit.z - p.z) * 0.92 }; go();
}
const fingers = new Map(); let pinch = null;
canvas.addEventListener('pointerdown', (e) => {
  fingers.set(e.pointerId, [e.clientX, e.clientY]); pinch = null;
  if (fingers.size < 2 || !drag) return;
  // 두 번째 손가락이 닿으면 가구 끌기를 그만두고 시점을 움직인다
  if (drag.id && drag.moved) { unpack(JSON.parse(drag.before)); sync(); renderPanel(); }
  if (drag.id) ctl().enabled = mode !== 'eye';
  drag = { id: null, many: true, sx: 0, sy: 0, pointer: drag.pointer };
});
canvas.addEventListener('pointermove', (e) => {
  const f = fingers.get(e.pointerId); if (!f) return;
  const dx = e.clientX - f[0], dy = e.clientY - f[1]; f[0] = e.clientX; f[1] = e.clientY;
  if (drag?.id) return;
  if (fingers.size > 1) { // 벌리고 오므리면 가까이·멀리, 함께 밀면 옆과 앞뒤로
    const [a, b] = [...fingers.values()], now = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 };
    if (pinch) {
      const mx = now.x - pinch.x, my = now.y - pinch.y;
      if (mode === 'eye') walk((now.d - pinch.d) * 0.6 + my * 0.8, -mx * 0.8);
      else { const cm = mode === 'plan' ? (ortho.right - ortho.left) / canvas.clientWidth / ortho.zoom : (2 * persp.position.distanceTo(orbit.target) * Math.tan((persp.fov * Math.PI) / 360)) / canvas.clientHeight; zoomBy(now.d / pinch.d); glide(-mx * cm, my * cm * (mode === 'plan' ? 1 : 1.3)); }
    }
    pinch = now; return;
  }
  if (mode !== 'eye' || drag?.many) return;
  const k = ((persp.fov * Math.PI) / 180 / canvas.clientHeight); gaze.yaw += dx * k; gaze.pitch = Math.max(-1.35, Math.min(1.2, gaze.pitch + dy * k)); face();
});
for (const type of ['pointerup', 'pointercancel']) addEventListener(type, (e) => { fingers.delete(e.pointerId); pinch = null; });
{ // 이동 막대: 누른 채 밀면 그쪽으로 움직인다
  const pad = $('#stick'), knob = pad.firstElementChild, R = 25;
  const push = (e) => { const b = pad.getBoundingClientRect(); let x = (e.clientX - b.left - b.width / 2) / R, y = (e.clientY - b.top - b.height / 2) / R; const l = Math.max(1, Math.hypot(x, y)); x /= l; y /= l; stick.x = Math.abs(x) < 0.12 ? 0 : x; stick.y = Math.abs(y) < 0.12 ? 0 : y; knob.style.transform = `translate(${x * R}px,${y * R}px)`; go(); };
  const drop = () => { stick.x = stick.y = 0; knob.style.transform = ''; };
  pad.addEventListener('pointerdown', (e) => { e.preventDefault(); pad.setPointerCapture(e.pointerId); push(e); });
  pad.addEventListener('pointermove', (e) => { if (pad.hasPointerCapture(e.pointerId)) push(e); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(t, drop);
}
canvas.addEventListener('wheel', (e) => { if (mode !== 'eye') return; e.preventDefault(); walk(-Math.sign(e.deltaY) * Math.min(14, Math.abs(e.deltaY) * 0.22), 0); }, { passive: false });
addEventListener('keyup', (e) => held.delete(e.code)); addEventListener('blur', () => held.clear());

function moveTo(it, x, z, withIds2, snap) {
  const p = place(it, x, z, state.items, snap), dx = p.x - it.x, dz = p.z - it.z;
  for (const id of [it.id, ...withIds2]) { const o = find(id); o.x += dx; o.z += dz; }
}

// ───────── 편집
function commit(fn) { remember(pack()); fn(); sync(); save(); renderPanel(); }
function select(id) { if (selected === id) return; selected = id; $('#size').open = false; sync(); renderPanel(); }
function nudge(dx, dz) { const it = find(selected); if (it) commit(() => moveTo(it, it.x + dx, it.z + dz, carried(it.id, solved), false)); }
function rotate(deg) {
  const it = find(selected); if (!it) return;
  commit(() => {
    const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), kids = carried(it.id, solved);
    for (const id of kids) {
      const o = find(id), dx = o.x - it.x, dz = o.z - it.z;
      o.x = it.x + dx * c + dz * s; o.z = it.z - dx * s + dz * c; o.rot = (o.rot + deg + 360) % 360;
    }
    it.rot = (it.rot + deg + 360) % 360;
    moveTo(it, it.x, it.z, kids, false);
  });
}
function remove() { if (find(selected)) commit(() => { state.items = state.items.filter((i) => i.id !== selected); selected = null; }); }
function addItem(props) {
  commit(() => {
    const it = { x: 330, z: 150, rot: 0, ...props, id: nextId++ };
    Object.assign(it, place(it, it.x, it.z, state.items, false));
    state.items.push(it); selected = it.id;
  });
  sheet.go('low');
}
function doUndo() {
  let prev = undo.pop(); while (prev === pack()) prev = undo.pop(); // 보관했다 돌아온 직후처럼 지금과 같은 기록은 건너뛴다
  if (!prev) return toast('되돌릴 작업이 없습니다');
  unpack(JSON.parse(prev));
  if (!find(selected)) selected = null;
  sync(); save(); renderPanel();
}

addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); return doUndo(); }
  if (mode === 'eye' && WALK.includes(e.code) && !e.metaKey && !e.ctrlKey && (!find(selected) || e.code.startsWith('Key'))) { e.preventDefault(); held.add(e.code); return go(); }
  if (!find(selected) || e.metaKey || e.ctrlKey) return;
  const n = e.shiftKey ? 10 : 1;
  const act = { ArrowLeft: () => nudge(-n, 0), ArrowRight: () => nudge(n, 0), ArrowUp: () => nudge(0, -n), ArrowDown: () => nudge(0, n),
    KeyR: () => rotate(e.shiftKey ? 15 : 90), Delete: remove, Backspace: remove, Escape: () => select(null) }[e.code];
  if (act) { e.preventDefault(); act(); }
});

// ───────── 패널
const badge = (it) => (it.added ? ['새 가구', 'new'] : it.est ? ['추정', 'est'] : ['실측', 'real']);
function renderPanel() {
  const it = find(selected);
  $('#idle').hidden = $('#hint').hidden = !!it; $('#picked').hidden = $('#size').hidden = !it;
  if (it) {
    const btn = (text, fn, cls = '') => el('button', { type: 'button', textContent: text, onclick: fn, className: cls });
    // 늘 보이는 막대: 이름과 자주 쓰는 단추
    $('#picked-name').textContent = it.name;
    const bar = [btn('회전', () => rotate(90)), btn('복제', () => { const { id, ...r } = it; addItem({ ...r, x: it.x + 20, z: it.z + 20 }); })];
    if (it.type === 'foldedTable' || it.type === 'lowTable') bar.push(btn(it.type === 'foldedTable' ? '펼치기' : '접어서 세우기', () => commit(() => { Object.assign(it, foldTable(it)); moveTo(it, it.x, it.z, [], false); })));
    if (it.fold) bar.push(btn(it.fold === 'open' ? '접기' : '펼치기', () => commit(() => { Object.assign(it, foldMattress(it, state.items)); moveTo(it, it.x, it.z, [], false); })));
    $('#actions').replaceChildren(...bar, btn('삭제', remove, 'danger'));
    // 아래쪽 치수 칸
    const num = (label, key, max) => {
      const i = el('input', { type: 'number', value: it[key], min: 5, max, inputMode: 'decimal' });
      i.addEventListener('change', () => {
        const v = clamp(i.value || NaN, 5, max, it[key]);
        commit(() => { it[key] = v; if (key === 'h') delete it.estH; moveTo(it, it.x, it.z, [], false); });
      });
      return el('label', {}, label, i);
    };
    const name = el('input', { type: 'text', value: it.name, maxLength: 30, ariaLabel: '가구 이름' });
    name.addEventListener('change', () => commit(() => { it.name = name.value.trim() || it.name; }));
    const rows = [el('div', { className: 'nums' }, num('가로', 'w', 400), num('세로', 'd', 400), num('높이', 'h', 260))];
    if (it.est) rows.push(el('p', { className: 'note' }, '영상 기준 추정 치수입니다. ', btn('실측으로 변경', () => commit(() => { it.est = false; }), 'link')));
    if (it.estH) rows.push(el('p', { className: 'note' }, '두께는 추정값입니다. 실측 후 높이를 수정하세요.'));
    rows.push(el('div', { className: 'row' }, el('label', {}, '이름', name), btn('15° 회전', () => rotate(15))));
    $('#size-body').replaceChildren(...rows);
  }
  $('#list').replaceChildren(...state.items.map((i) => {
    const [t, c] = badge(i);
    const b = el('button', { type: 'button', onclick: () => { select(i.id); sheet.go('low'); } },
      el('span', { textContent: i.name }), el('small', { textContent: `${i.w}×${i.d}×${i.h}` }), el('span', { textContent: t, className: `badge ${c}` }));
    b.dataset.id = i.id; b.setAttribute('aria-pressed', i.id === selected);
    return el('li', {}, b);
  }));
  $('#moldings').replaceChildren(...MOLDINGS.map(([n, c]) => {
    const b = el('button', { type: 'button', title: `PVC 마감재 ${n}`, ariaLabel: `몰딩 ${n}번`, onclick: () => commit(() => { state.molding = n; }) });
    b.style.background = c; b.setAttribute('aria-pressed', n === state.molding); return b;
  }));
  $('#moldname').textContent = `${state.molding}번`;
  $('#carpets').replaceChildren(...CARPETS.map(([id, name, dark, light]) => {
    const b = el('button', { type: 'button', title: name, ariaLabel: `카펫 ${name}`, onclick: () => commit(() => { state.carpet = id; }) });
    b.style.background = `rgb(${dark.map((v, i) => Math.round(v * 0.2 + light[i] * 0.8))})`; b.setAttribute('aria-pressed', id === state.carpet); return b;
  }));
  $('#carpetname').textContent = CARPETS.find(([id]) => id === state.carpet)[1];
  $('#count').textContent = `${state.items.length}개`;
  $('#decor').checked = state.decor;
  board?.mark();
  refreshPanel();
}
function refreshPanel() {
  const it = find(selected);
  if (it) $('#warn').textContent = warns.get(selected).join(' · ');
  document.querySelectorAll('#list button').forEach((b) => b.classList.toggle('bad', !!warns.get(+b.dataset.id)?.length));
  const n = [...warns.values()].filter((p) => p.length).length;
  $('#status').textContent = n ? `배치 확인 필요 ${n}개` : edited() ? '작업 중인 배치' : origin.title;
  $('#status').className = n ? 'bad' : '';
}
// ───────── 휴대폰의 아래 시트: 손잡이 쪽을 끌어 올리고 내린다. 그 아래 칸은 시트 높이와 상관없이 안에서 스크롤된다
const sheet = { shown: 0, base: 0, moving: false, at: 'low', go: (to) => { if (phone.matches) settle(to); } };
const panel = $('#panel'), stops = () => ({ low: $('#head').offsetHeight, half: Math.round(innerHeight * 0.52), high: Math.round(innerHeight * 0.92) });
function lift(px, smooth) { // px: 화면에 보이는 시트 높이
  sheet.shown = px; sheet.moving = !smooth; panel.classList.toggle('moving', !smooth);
  document.body.style.setProperty('--sheet', `${px}px`);
  aimView(); if (mode === '3d' && !steered) { fitRoom(); orbit.update(); } draw();
}
function settle(to) {
  sheet.at = to; panel.dataset.at = to; $('#grip').setAttribute('aria-expanded', to !== 'low');
  if (phone.matches) { sheet.base = 124; lift(stops()[to], true); } else { sheet.shown = sheet.base = 0; document.body.style.removeProperty('--sheet'); aimView(); draw(); }
}
{
  let pull = null;
  const near = (h, v) => { const s = stops(), order = ['low', 'half', 'high']; if (Math.abs(v) > 0.45) { const next = v > 0 ? order.find((k) => s[k] > h) : order.findLast((k) => s[k] < h); return next ?? (v > 0 ? 'high' : 'low'); } return order.reduce((a, b) => (Math.abs(s[b] - h) < Math.abs(s[a] - h) ? b : a)); };
  const endPull = () => { if (pull?.on) settle(near(sheet.shown, pull.v)); pull = null; };
  panel.addEventListener('touchstart', (e) => {
    if (pageZoomed() || e.touches.length !== 1) return endPull();
    if (phone.matches && $('#head').contains(e.target)) { const t = e.touches[0]; pull = { x: t.clientX, y: t.clientY, from: sheet.shown, on: false, ly: t.clientY, lt: e.timeStamp, v: 0 }; }
  }, { passive: true });
  panel.addEventListener('touchmove', (e) => {
    if (!pull) return;
    if (pageZoomed() || e.touches.length !== 1) return endPull();
    const t = e.touches[0], dy = pull.y - t.clientY, dx = t.clientX - pull.x;
    if (!pull.on) {
      if (Math.hypot(dx, dy) < 6) return;
      if (Math.abs(dx) > Math.abs(dy)) { pull = null; return; }
      pull.on = true;
    }
    e.preventDefault();
    pull.v = (pull.ly - t.clientY) / Math.max(1, e.timeStamp - pull.lt); pull.ly = t.clientY; pull.lt = e.timeStamp;
    const s = stops(); lift(Math.max(s.low, Math.min(s.high, pull.from + dy)), false);
  }, { passive: false });
  for (const type of ['touchend', 'touchcancel']) panel.addEventListener(type, endPull);
  $('#grip').onclick = (e) => { if (!e.detail) settle(sheet.at === 'low' ? 'half' : 'low'); }; // 손으로 누를 때는 움직이지 않고, 키보드로만 여닫는다
  panel.addEventListener('focusin', (e) => { if (phone.matches && e.target.matches('input:not([type=checkbox])')) settle('high'); });
  phone.addEventListener('change', () => settle('low'));
  new ResizeObserver(() => { if (!phone.matches || sheet.at !== 'low' || sheet.moving) return; sheet.shown = stops().low; document.body.style.setProperty('--sheet', `${sheet.shown}px`); }).observe($('#head'));
}
$('#picked-close').onclick = () => select(null);
panel.addEventListener('click', (e) => { if (e.detail) e.target.closest('button')?.blur(); }); // 마우스로 누른 단추에는 키보드용 초점 테두리를 남기지 않는다
let toastTimer;
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, ms); }

$('#catalog').append(...CATALOG.map(([type, name, w, d, h]) => el('button', {
  type: 'button', onclick: () => addItem({ type, name, w, d, h, added: true }) }, name, el('small', { textContent: `${w}×${d}` }))));
document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
$('#undo').onclick = doUndo;
$('#reset').onclick = () => {
  if (board) return showNow(); // 옮기던 배치는 목록의 '작업 중인 배치'로 보관된다
  remember(pack()); unpack({ s: initial(), o: NOW }); shown(); toast('현재 학실 배치를 불러왔습니다. 되돌리기로 취소할 수 있습니다');
};

// ───────── 배치 목록에서 번갈아 보기. 올리지 않은 변경은 보관해 두고, 목록의 '작업 중인 배치'로 돌아온다.
let board; // 목록 기능이 꺼져 있거나 전용 링크가 없으면 비어 있다
function open(next) { // next: { s, o }
  if (edited()) {
    if (stash && !next.back && !confirm('이전에 보관한 작업이 있습니다. 지금 작업을 보관하면 이전 작업은 삭제됩니다. 계속할까요?')) return;
    remember(pack()); stash = { s: state, o: origin };
    if (next.back) { unpack(next); return shown(); }
  } else if (next.back) stash = null;
  unpack(next); shown();
}
function shown() { selected = null; sync(); save(); renderPanel(); }
const resume = () => { const { s, o } = stash; open({ s, o, back: true }); };
// 목록의 배치를 연다. 열 수 없는 내용이면 false
function view(raw, id, title) {
  const s = sanitize(raw);
  if (s) open({ s, o: { id, title, json: canon(s) } });
  return !!s;
}
const showNow = () => open({ s: initial(), o: NOW });
function uploaded(id, title) { origin = { id, title, json: canon(state) }; save(); renderPanel(); }

$('#decor').onchange = (e) => commit(() => { state.decor = e.target.checked; });

// 카펫 수량: 온장 + 가장자리 조각 (한 장에서 나오는 조각 수로 계산)
const L = MAT.x1 - MAT.x0, D = MAT.z1 - MAT.z0, full = Math.floor(L / TILE) * Math.floor(D / TILE);
const strip = (rest, run) => (rest ? Math.ceil(Math.ceil(run / TILE) / Math.floor(TILE / rest)) : 0);
const tiles = full + strip(L % TILE, D) + strip(D % TILE, L);
$('#tiles').textContent = `온장 ${full}장 + 가장자리 재단용 ${tiles - full}장 = 최소 ${tiles}장`;
$('#pieces').textContent = `${D}cm 구간, 120cm짜리 ${Math.ceil(D / 120)}개`;

if (shared) history.replaceState(null, '', location.pathname + location.search);
new ResizeObserver(resize).observe(canvas);
sync(); renderPanel(); settle('low'); setMode('3d');
if (old) toast('학실 구조가 변경되어 새 기본 배치로 시작합니다. 되돌리기로 이전 배치를 볼 수 있습니다');
board = initBoard({ $, el, toast, view, showNow, resume, uploaded, current: () => ({ id: origin.id, title: origin.title, edited: edited(), stash }), serialize: () => serialize(state) });
if (shared) view(shared, 'shared', '공유받은 배치');
renderPanel();
document.body.classList.remove('loading'); slide();
const failed = (e) => { console.warn(e); $('#loading').hidden = false; $('#loading').textContent = '3D 화면을 표시할 수 없습니다. Safari 또는 Chrome에서 다시 열어주세요.'; };
view3d.prepare().then(async () => { view3d.update(state, solved); await view3d.first; $('#loading').hidden = true; draw(); if (INSIDE_APP) toast('Safari 또는 Chrome에서 더 안정적으로 이용할 수 있습니다', 6000); }).catch(failed);
canvas.addEventListener('webglcontextlost', () => failed('그래픽 메모리 부족'));
canvas.addEventListener('webglcontextrestored', () => { view3d.refresh(); $('#loading').hidden = true; draw(); });
// 이미 열어둔 탭에 공유 링크를 붙여 넣으면 주소의 # 뒤만 바뀌므로 다시 읽는다.
addEventListener('hashchange', () => { if (/^#[kp]=/.test(location.hash)) location.reload(); });
