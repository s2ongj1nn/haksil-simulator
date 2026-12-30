import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ROOM, MAT, DOOR, PILLARS, SINK, TILE, MOLDINGS, TYPES, CURRENT, CATALOG } from './data.js';
import { footprint, bounds, solve, carried, problems, gaps, place, foldTable, foldMattress, landing, DOOR_SWING } from './layout.js';
import { createReal } from './real/index.js';
import { initBoard } from './board.js';

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const HINT = $('#hint').textContent;
const HINT_EYE = '빈 곳을 끌면 둘러보고, 바닥을 누르면 그쪽으로 걸어갑니다. 두 손가락을 벌리거나 휠, 방향키로도 걷습니다. 가구는 끌면 옮겨지고, 두 번 연달아 누르면 90° 돕니다.';
const WALK = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'];
const KEY = 'haksil-layout-v2', OLD_KEY = 'haksil-layout-v1';

// ───────── 상태
let nextId = 1;
const withIds = (list) => list.map((i) => ({ ...i, id: nextId++ }));
const initial = () => ({ items: withIds(CURRENT), molding: '01', decor: true });
let state, selected = null, undo = [];

const clamp = (v, lo, hi, def) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : def);
// 공유 링크와 저장값은 그대로 믿지 않고 아는 항목만 골라 읽는다.
function sanitize(raw) {
  if (!raw || !Array.isArray(raw.items)) return null;
  const items = raw.items.slice(0, 80).filter((i) => i && Object.hasOwn(TYPES, i.type)).map((i) => ({
    type: i.type, name: String(i.name ?? '가구').slice(0, 30),
    w: clamp(i.w, 5, 400, 50), d: clamp(i.d, 5, 400, 50), h: clamp(i.h, 5, 260, 50),
    x: clamp(i.x, 0, ROOM.w, 300), z: clamp(i.z, 0, ROOM.d, 150), rot: clamp(i.rot, 0, 359, 0),
    est: !!i.est, added: !!i.added, ...(Number.isFinite(i.alt) ? { alt: clamp(i.alt, 5, 260, 33) } : {}),
    ...(['open', 'closed'].includes(i.fold) ? { fold: i.fold, dir: Math.sign(clamp(i.dir, -1, 1, 1)) } : {}), ...(i.estH ? { estH: true } : {}), ...(/^#[0-9a-f]{6}$/i.test(i.color) ? { color: i.color } : {}),
  }));
  return { items: withIds(items), molding: MOLDINGS.some(([n]) => n === raw.molding) ? raw.molding : '01', decor: raw.decor !== false };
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
if (old) undo.push(JSON.stringify(old));

const snapshot = () => { undo.push(JSON.stringify(state)); if (undo.length > 60) undo.shift(); };
let mine = null; // 목록의 배치를 보는 동안 내 배치를 보관한다. 이때는 저장하지 않는다.
const save = () => mine || attempt(() => localStorage.setItem(KEY, JSON.stringify(state)));
const find = (id) => state.items.find((i) => i.id === id);

// ───────── 장면
const canvas = $('#view');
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
Object.assign(orbit, { maxPolarAngle: Math.PI * 0.62, minDistance: 10, maxDistance: 1800 });
pan.enableRotate = false; pan.enabled = false;
pan.mouseButtons.LEFT = THREE.MOUSE.PAN; pan.touches.ONE = THREE.TOUCH.PAN; pan.screenSpacePanning = true;
let mode = '3d';
const cam = () => (mode === 'plan' ? ortho : persp), ctl = () => (mode === 'plan' ? pan : orbit);

// 방 전체가 화면에 들어오는 거리로 카메라를 둔다. 직접 시점을 움직인 뒤에는 건드리지 않는다.
let steered = false;
const gaze = { yaw: 0, pitch: 0 }, strides = []; // 문 앞에서: 보는 방향과, 바닥을 눌러 걸어가는 중인 걸음
const face = () => { persp.rotation.set(gaze.pitch, gaze.yaw, 0, 'YXZ'); draw(); };
function fitRoom() {
  const k = Math.max(1, 1.45 / (canvas.clientWidth / canvas.clientHeight)), cx = ROOM.w / 2, cz = ROOM.d / 2;
  persp.position.set(cx + 45 * k, 600 * k, cz + 630 * k); orbit.target.set(cx, 85, cz + 10);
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
  $('#hint').textContent = m === 'eye' ? HINT_EYE : HINT;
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

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  ratio = 0; setSharpness(0);
  persp.aspect = w / h; persp.updateProjectionMatrix();
  if (mode === '3d' && !steered) { fitRoom(); orbit.update(); }
  const s = Math.max((ROOM.w + (w < 600 ? 70 : 90)) / w, (ROOM.d + 110) / h) / 2;
  Object.assign(ortho, { left: -w * s, right: w * s, top: h * s, bottom: -h * s }); ortho.updateProjectionMatrix();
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

let queued = false, rest = 0;
function draw() {
  if (queued) return;
  queued = true;
  requestAnimationFrame((now) => {
    queued = false;
    if (view3d.lit()) {
      setSharpness(pace.level && !pace.still ? pace.level : 0); pace.still = false;
      renderer.autoClear = true; view3d.render(cam(), mode === 'plan', pace.level > 2);
      renderer.autoClear = false; renderer.render(marks, cam());
      measure(now);
    }
    drawLabels();
  });
}
// 느린 기기에서는 움직이는 동안만 해상도를 낮추고, 멈추면 선명하게 한 번 다시 그린다.
const pace = { level: 0, last: 0, slow: [], before: 0, fixed: false, still: false };
const SHARP = [small ? 1.5 : 2, 1.25, 1, 0.75];
let ratio = 0;
function setSharpness(level) {
  const next = Math.min(devicePixelRatio, SHARP[level]);
  if (next === ratio) return;
  ratio = next; renderer.setPixelRatio(ratio); renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
}
function measure(now) {
  const gap = now - pace.last; pace.last = now;
  if (gap < 200) pace.slow.push(gap); else pace.slow.length = 0;
  if (pace.slow.length >= 14) {
    const typical = pace.slow.sort((a, b) => a - b)[7]; pace.slow.length = 0;
    if (pace.before && typical > pace.before * 0.85) { pace.level--; pace.fixed = true; } // 낮춰도 빨라지지 않으면(절전 모드 등) 되돌리고 그만둔다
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
  drag = { id, picked, lift: Math.max(0, grab.y - y), pointer: e.pointerId, dx: it.x - grab.x, dz: it.z - grab.z, before: JSON.stringify(state), moved: false, sx: e.clientX, sy: e.clientY, with: carried(id, solved) };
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
    if (drag.moved) { undo.push(drag.before); save(); renderPanel(); tap = null; }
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
function stroll(now) { // 누르고 있는 방향키나 바닥을 눌러 정한 걸음을 이어 간다
  const dt = Math.min(50, now - last) / 1000, on = (...k) => (k.some((c) => held.has(c)) ? 1 : 0); last = now;
  const ahead = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown'), side = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft');
  if (ahead || side) { strides.length = 0; walk(ahead * 170 * dt, side * 170 * dt); } else if (strides.length) { const g = strides[0], p = persp.position, dx = g.x - p.x, dz = g.z - p.z, k = Math.min(1, (260 * dt) / Math.hypot(dx, dz)); const x = p.x, z = p.z; step(dx * k, dz * k); if (k === 1 || (x === p.x && z === p.z)) strides.length = 0; }
  if (mode === 'eye' && (held.size || strides.length)) requestAnimationFrame(stroll); else last = 0;
}
const go = () => { if (!last) { last = performance.now(); requestAnimationFrame(stroll); } };
function walkTo() {
  if (!ray.ray.intersectPlane(plane.set(UP, 0), hit)) return;
  const p = persp.position; strides[0] = { x: p.x + (hit.x - p.x) * 0.92, z: p.z + (hit.z - p.z) * 0.92 }; go();
}
const fingers = new Map(); let pinch = 0;
canvas.addEventListener('pointerdown', (e) => { fingers.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; if (drag && fingers.size > 1) drag.many = true; });
canvas.addEventListener('pointermove', (e) => {
  const f = fingers.get(e.pointerId); if (!f) return;
  const dx = e.clientX - f[0], dy = e.clientY - f[1]; f[0] = e.clientX; f[1] = e.clientY;
  if (mode !== 'eye' || drag?.id) return;
  if (fingers.size > 1) { const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) walk((d - pinch) * 0.6, 0); pinch = d; return; }
  const k = ((persp.fov * Math.PI) / 180 / canvas.clientHeight); gaze.yaw += dx * k; gaze.pitch = Math.max(-1.35, Math.min(1.2, gaze.pitch + dy * k)); face();
});
for (const type of ['pointerup', 'pointercancel']) addEventListener(type, (e) => { fingers.delete(e.pointerId); pinch = 0; });
canvas.addEventListener('wheel', (e) => { if (mode !== 'eye') return; e.preventDefault(); walk(-Math.sign(e.deltaY) * Math.min(14, Math.abs(e.deltaY) * 0.22), 0); }, { passive: false });
addEventListener('keyup', (e) => held.delete(e.code)); addEventListener('blur', () => held.clear());

function moveTo(it, x, z, withIds2, snap) {
  const p = place(it, x, z, state.items, snap), dx = p.x - it.x, dz = p.z - it.z;
  for (const id of [it.id, ...withIds2]) { const o = find(id); o.x += dx; o.z += dz; }
}

// ───────── 편집
function commit(fn) { snapshot(); fn(); sync(); save(); renderPanel(); }
function select(id) { if (selected === id) return; selected = id; sync(); renderPanel(); reveal(); }
// 고른 가구의 크기·회전 칸이 스크롤에 가려져 있으면 보이는 곳으로 옮긴다.
function reveal() {
  if (!find(selected)) return;
  const p = $('#panel'), a = p.getBoundingClientRect(), b = $('#editor').getBoundingClientRect();
  if (b.top < a.top || b.bottom > a.bottom) p.scrollTo({ top: p.scrollTop + b.top - a.top - 12, behavior: calm.matches ? 'auto' : 'smooth' });
}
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
  reveal();
}
function doUndo() {
  const prev = undo.pop(); if (!prev) return toast('되돌릴 작업이 없습니다');
  state = JSON.parse(prev); nextId = Math.max(nextId, ...state.items.map((i) => i.id + 1));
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
  const it = find(selected), box = $('#editor');
  box.hidden = !it; $('#hint').hidden = !!it;
  if (it) {
    const num = (label, key, max) => {
      const i = el('input', { type: 'number', value: it[key], min: 5, max, inputMode: 'decimal' });
      i.addEventListener('change', () => {
        const v = clamp(i.value || NaN, 5, max, it[key]);
        commit(() => { it[key] = v; if (key === 'h') delete it.estH; moveTo(it, it.x, it.z, [], false); });
      });
      return el('label', {}, label, i);
    };
    const btn = (text, fn, cls = '') => el('button', { type: 'button', textContent: text, onclick: fn, className: cls });
    const name = el('input', { type: 'text', value: it.name, maxLength: 30, className: 'title', ariaLabel: '가구 이름' });
    name.addEventListener('change', () => commit(() => { it.name = name.value.trim() || it.name; }));
    const [t, c] = badge(it);
    const tag = el('span', { textContent: t, className: `badge ${c}` });
    const rows = [el('div', { className: 'head' }, name, tag),
      el('div', { className: 'nums' }, num('가로', 'w', 400), num('세로', 'd', 400), num('높이', 'h', 260))];
    if (it.est) {
      const ok = btn('직접 재봤어요 (실측으로 표시)', () => commit(() => { it.est = false; }), 'link');
      rows.push(el('p', { className: 'note' }, '영상을 보고 어림한 크기입니다. ', ok));
    }
    if (it.estH) rows.push(el('p', { className: 'note' }, '가로·세로는 실측, 두께는 추정입니다. 재본 두께가 있으면 높이를 고쳐주세요.'));
    const base = find(solved.get(it.id).base), up = carried(it.id, solved).map((id) => find(id).name);
    if (base) rows.push(el('p', { className: 'note' }, `'${base.name}' 위에 있습니다. 끌면 따로 옮겨집니다.`));
    if (up.length) rows.push(el('p', { className: 'note' }, `위에 올린 물건(${up.join(', ')})도 함께 움직입니다.`));
    rows.push(el('p', { id: 'warn', className: 'warn' }), el('p', { id: 'near', className: 'note' }),
      el('div', { className: 'row' }, btn('90° 회전', () => rotate(90)), btn('15° 회전', () => rotate(15)),
        btn('복제', () => { const { id, ...r } = it; addItem({ ...r, x: it.x + 20, z: it.z + 20 }); }), btn('삭제', remove, 'danger')));
    if (it.type === 'foldedTable' || it.type === 'lowTable') {
      rows.push(btn(it.type === 'foldedTable' ? '테이블 펼치기' : '접어서 세우기', () => commit(() => { Object.assign(it, foldTable(it)); moveTo(it, it.x, it.z, [], false); }), 'wide'));
    }
    if (it.fold) {
      rows.push(btn(it.fold === 'open' ? '반으로 접기' : '펼치기', () => commit(() => { Object.assign(it, foldMattress(it, state.items)); moveTo(it, it.x, it.z, [], false); }), 'wide'));
    }
    box.replaceChildren(...rows);
  }
  $('#list').replaceChildren(...state.items.map((i) => {
    const [t, c] = badge(i);
    const b = el('button', { type: 'button', onclick: () => select(i.id) },
      el('span', { textContent: i.name }), el('small', { textContent: `${i.w}×${i.d}×${i.h}` }), el('span', { textContent: t, className: `badge ${c}` }));
    b.dataset.id = i.id; b.setAttribute('aria-pressed', i.id === selected);
    return el('li', {}, b);
  }));
  $('#moldings').replaceChildren(...MOLDINGS.map(([n, c]) => {
    const b = el('button', { type: 'button', title: `PVC 마감재 ${n}`, ariaLabel: `몰딩 ${n}번`, onclick: () => commit(() => { state.molding = n; }) });
    b.style.background = c; b.setAttribute('aria-pressed', n === state.molding); return b;
  }));
  $('#moldname').textContent = `${state.molding}번`;
  $('#decor').checked = state.decor;
  refreshPanel();
}
function refreshPanel() {
  const w = $('#warn'), it = find(selected);
  if (w && it) {
    w.textContent = warns.get(selected).join(' · ');
    const apart = warns.get(selected).some((m) => m.includes('겹침')) ? [] : gaps(it, state.items, solved);
    $('#near').replaceChildren(...apart.map((g) => el('span', {}, el('small', { textContent: g.dir }), `${g.name}${g.cm < 1 ? '에 붙음' : `까지 ${Math.round(g.cm)}cm`}`)));
  }
  document.querySelectorAll('#list button').forEach((b) => b.classList.toggle('bad', !!warns.get(+b.dataset.id)?.length));
  const n = [...warns.values()].filter((p) => p.length).length;
  $('#status').textContent = n ? `확인이 필요한 가구 ${n}개` : '겹치는 가구 없음';
  $('#status').className = n ? 'bad' : '';
}
let toastTimer;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2600); }

$('#catalog').append(...CATALOG.map(([type, name, w, d, h]) => el('button', {
  type: 'button', onclick: () => addItem({ type, name, w, d, h, added: true }) }, name, el('small', { textContent: `${w}×${d}` }))));
document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
$('#undo').onclick = doUndo;
$('#reset').onclick = () => { commit(() => { state = initial(); selected = null; }); toast('지금 학실의 가구 배치로 되돌렸습니다. 되돌리기를 누르면 취소됩니다'); };
// 목록에서 고른 배치 보기: 사본이라 옮겨도 원본과 내 배치는 그대로다.
let clean = 0; // 마지막으로 열거나 올린 시점의 되돌리기 개수. 다르면 옮겨본 내용이 있다.
const edited = () => !!mine && undo.length !== clean;
const discard = () => !edited() || confirm('이 사본에서 옮긴 내용은 아직 올리지 않았습니다. 버릴까요?');
function show(next) { state = next; selected = null; sync(); renderPanel(); }
// 열었으면 true, 열 수 없는 배치면 false, 취소했으면 null
function view(raw, title, label) {
  const next = sanitize(raw);
  if (!next) return false;
  if (!discard()) return null;
  mine ??= { state, undo };
  undo = []; clean = 0; show(next); named(title, label);
  return true;
}
let board; // 목록 기능이 꺼져 있거나 전용 링크가 없으면 비어 있다
function named(title, label) {
  $('#viewing').hidden = false; $('#viewing').dataset.title = title;
  $('#viewing-name').textContent = label;
  $('#reset').hidden = true; board?.mark();
}
function uploaded(title, label) { if (mine) { clean = undo.length; named(title, label); } }
function leave(keep) {
  if (!mine || (!keep && !discard())) return;
  const back = mine; mine = null; $('#viewing').hidden = true; $('#reset').hidden = false;
  if (keep) { undo = [...back.undo, JSON.stringify(back.state)]; save(); toast('이제 내 배치입니다. 되돌리기를 누르면 바꾸기 전으로 돌아갑니다'); }
  else { undo = back.undo; show(back.state); }
  board?.mark();
}
$('#viewing-close').onclick = () => leave(false);
$('#viewing-keep').onclick = () => leave(true);
$('#viewing-save').onclick = () => {
  const input = $('#board-form').title;
  input.value = board.suggest($('#viewing').dataset.title.replace(/ 수정안( \d+)?$/, ''));
  input.scrollIntoView({ block: 'center' }); input.focus(); input.select();
};
addEventListener('beforeunload', (e) => { if (edited()) e.preventDefault(); });

$('#decor').onchange = (e) => commit(() => { state.decor = e.target.checked; });

// 카펫 수량: 온장 + 가장자리 조각 (한 장에서 나오는 조각 수로 계산)
const L = MAT.x1 - MAT.x0, D = MAT.z1 - MAT.z0, full = Math.floor(L / TILE) * Math.floor(D / TILE);
const strip = (rest, run) => (rest ? Math.ceil(Math.ceil(run / TILE) / Math.floor(TILE / rest)) : 0);
const tiles = full + strip(L % TILE, D) + strip(D % TILE, L);
$('#tiles').textContent = `온장 ${full}장 + 가장자리 재단용 ${tiles - full}장 = 최소 ${tiles}장`;
$('#pieces').textContent = `${D}cm 구간, 120cm짜리 ${Math.ceil(D / 120)}개`;

if (shared) history.replaceState(null, '', location.pathname + location.search);
new ResizeObserver(resize).observe(canvas);
sync(); renderPanel(); setMode('3d');
if (old) toast('학실 구조가 고쳐져 새 기본 배치로 시작합니다. 되돌리기를 누르면 이전 배치가 나옵니다');
board = initBoard({ $, el, toast, view, uploaded, leave, viewing: () => !!mine, serialize: () => serialize(state) });
$('#viewing-save').hidden = !board;
if (shared) view(shared, '공유받은 배치', '공유받은 배치의 사본');
document.body.classList.remove('loading'); slide();
const failed = (e) => { console.warn(e); $('#loading').hidden = false; $('#loading').textContent = '3D 화면을 그리지 못했습니다. 페이지를 다시 열어주세요.'; };
view3d.prepare().then(async () => { view3d.update(state, solved); await view3d.first; $('#loading').hidden = true; draw(); }).catch(failed);
canvas.addEventListener('webglcontextlost', () => failed('그래픽 메모리 부족'));
canvas.addEventListener('webglcontextrestored', () => { view3d.refresh(); $('#loading').hidden = true; draw(); });
// 이미 열어둔 탭에 공유 링크를 붙여 넣으면 주소의 # 뒤만 바뀌므로 다시 읽는다.
addEventListener('hashchange', () => { if (/^#[kp]=/.test(location.hash)) location.reload(); });
