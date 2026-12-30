import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ROOM, MAT, DOOR, SINK, TILE, MOLDINGS, TYPES, CURRENT, CATALOG } from './data.js';
import { solve, carried, problems, gaps, place, foldTable, foldMattress, DOOR_SWING } from './layout.js';
import { buildItem, buildRoom, dispose } from './models.js';
import { initBoard } from './board.js';

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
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
const encode = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(serialize(s))))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const decode = (t) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));
const attempt = (f) => { try { return f(); } catch { return null; } };

const load = (key) => attempt(() => sanitize(JSON.parse(localStorage.getItem(key))));
const saved = load(KEY), old = saved ? null : load(OLD_KEY);
const shared = location.hash.startsWith('#p=') ? attempt(() => sanitize(decode(location.hash.slice(3)))) : null;
state = shared || saved || initial();
if (shared && saved) undo.push(JSON.stringify(saved));
else if (old) undo.push(JSON.stringify(old));

const snapshot = () => { undo.push(JSON.stringify(state)); if (undo.length > 60) undo.shift(); };
let mine = null; // 남의 배치를 구경하는 동안 내 배치를 보관한다. 이때는 저장하지 않는다.
const save = () => mine || attempt(() => localStorage.setItem(KEY, JSON.stringify(state)));
const find = (id) => state.items.find((i) => i.id === id);

// ───────── 장면
const canvas = $('#view');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
} catch (e) {
  $('#nogl').hidden = false;
  throw e;
}
renderer.shadowMap.enabled = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#dfe3e6');
scene.add(new THREE.HemisphereLight('#ffffff', '#dedbd3', 2.7));
const sun = new THREE.DirectionalLight('#fff8ec', 1.3);
sun.position.set(180, 700, 420); sun.target.position.set(ROOM.w / 2, 0, ROOM.d / 2);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 1.5;
Object.assign(sun.shadow.camera, { left: -450, right: 450, top: 350, bottom: -350, near: 100, far: 1300 });
scene.add(sun, sun.target);

const { room, molding, walls, decor, pillarMats } = buildRoom();
scene.add(room);

const swingShape = new THREE.Shape(DOOR_SWING.map(([x, z]) => new THREE.Vector2(x, z)));
const swing = new THREE.Mesh(new THREE.ShapeGeometry(swingShape),
  new THREE.MeshBasicMaterial({ color: '#c8641e', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
swing.rotation.x = Math.PI / 2; swing.position.y = 0.6; scene.add(swing);

const persp = new THREE.PerspectiveCamera(42, 1, 5, 5000);
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 3000);
ortho.up.set(0, 0, -1);
const orbit = new OrbitControls(persp, canvas), pan = new OrbitControls(ortho, canvas);
Object.assign(orbit, { maxPolarAngle: Math.PI * 0.62, minDistance: 10, maxDistance: 1800 });
pan.enableRotate = false; pan.enabled = false;
pan.mouseButtons.LEFT = THREE.MOUSE.PAN; pan.touches.ONE = THREE.TOUCH.PAN; pan.screenSpacePanning = true;
let mode = '3d';
const cam = () => (mode === 'plan' ? ortho : persp), ctl = () => (mode === 'plan' ? pan : orbit);

function setMode(m) {
  mode = m;
  orbit.enabled = m !== 'plan'; pan.enabled = m === 'plan';
  const cx = ROOM.w / 2, cz = ROOM.d / 2;
  if (m === 'plan') {
    ortho.position.set(cx, 1000, cz); pan.target.set(cx, 0, cz); ortho.zoom = 1;
  } else if (m === 'eye') {
    persp.fov = 68; persp.position.set(662, 160, 215); orbit.target.set(622, 149, 206);
  } else {
    const a = canvas.clientWidth / canvas.clientHeight, k = Math.max(1, 1.45 / a);
    persp.fov = 42; persp.position.set(cx + 45 * k, 600 * k, cz + 630 * k); orbit.target.set(cx, 85, cz + 10);
  }
  resize(); ctl().update();
  document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === m));
}

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(w, h, false);
  persp.aspect = w / h; persp.updateProjectionMatrix();
  const s = Math.max((ROOM.w + 90) / w, (ROOM.d + 110) / h) / 2;
  Object.assign(ortho, { left: -w * s, right: w * s, top: h * s, bottom: -h * s }); ortho.updateProjectionMatrix();
  draw();
}

// ───────── 가구 메시
const meshes = new Map();
const outline = new THREE.Group(), gapLines = new THREE.Group();
scene.add(outline, gapLines);
let solved = new Map(), warns = new Map();

// 이미 겹쳐 있으면 거리가 의미 없으므로 재지 않는다.
const clearances = (it) => (warns.get(it.id).some((m) => m.includes('겹침')) ? [] : gaps(it, state.items, solved).filter((g) => g.cm >= 1));

function sync() {
  solved = solve(state.items); warns = problems(state.items, solved);
  for (const [id, m] of meshes) if (!find(id)) { scene.remove(m); dispose(m); meshes.delete(id); }
  for (const it of state.items) {
    const key = `${it.type}|${it.w}|${it.d}|${it.h}|${it.color}|${it.fold}`;
    let m = meshes.get(it.id);
    if (!m || m.userData.key !== key) {
      if (m) { scene.remove(m); dispose(m); }
      m = buildItem(it); m.userData.key = key; meshes.set(it.id, m); scene.add(m);
    }
    m.position.set(it.x, solved.get(it.id).y, it.z);
    m.rotation.y = (it.rot * Math.PI) / 180;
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
  molding.color.set(MOLDINGS.find(([n]) => n === state.molding)[1]);
  decor.forEach((d) => { d.visible = state.decor; });
  draw();
}

// ───────── 이름표
const labels = $('#labels'), v3 = new THREE.Vector3();
function drawLabels() {
  const list = [];
  const at = (x, y, z, text, cls) => list.push([x, y, z, text, cls]);
  const sel = find(selected), narrow = canvas.clientWidth < 600;
  if (mode === 'plan') {
    // 겹쳐 놓인 물건은 맨 아래 물건의 이름표에 함께 적는다.
    for (const it of state.items) if (solved.get(it.id).base === null) {
      const up = carried(it.id, solved).map((id) => find(id).name);
      at(it.x, 0, it.z, narrow && up.length ? `${it.name} +${up.length}` : [it.name, ...up].join(' + '), 'name');
    }
    at((MAT.x0 + MAT.x1) / 2, 0, -16, '카펫 512cm', 'dim'); at((MAT.x1 + ROOM.w) / 2, 0, -16, '153cm', 'dim');
    at(ROOM.w + 24, 0, 110, '306cm', 'dim'); at(ROOM.w - 34, 0, (DOOR.z0 + DOOR.z1) / 2 + 10, '문', 'dim'); at(14, 0, 125, '창틀', 'dim');
    at((SINK.x0 + SINK.x1) / 2, 0, (SINK.z0 + SINK.z1) / 2, '세면대', 'dim');
  } else if (sel) at(sel.x, solved.get(sel.id).y + sel.h + 8, sel.z, sel.name, 'name');
  if (sel) for (const g of clearances(sel)) at((g.from[0] + g.to[0]) / 2, solved.get(sel.id).y + 3, (g.from[1] + g.to[1]) / 2, `${Math.round(g.cm)}`, 'gap');
  while (labels.children.length > list.length) labels.lastChild.remove();
  while (labels.children.length < list.length) labels.append(el('span'));
  const w = canvas.clientWidth, h = canvas.clientHeight;
  list.forEach(([x, y, z, text, cls], i) => {
    const e = labels.children[i];
    v3.set(x, y, z).project(cam());
    e.className = cls; e.textContent = text; e.hidden = v3.z > 1;
    e.style.transform = `translate(${((v3.x + 1) / 2) * w}px,${((1 - v3.y) / 2) * h}px) translate(-50%,-50%)`;
  });
}

let queued = false;
function draw() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    const p = cam().position;
    for (const { g, inside } of walls) g.visible = mode !== 'plan' && inside(p);
    for (const m of pillarMats) m.opacity = mode === '3d' && p.z > ROOM.d ? 0.25 : 1;
    renderer.render(scene, cam());
    drawLabels();
  });
}
orbit.addEventListener('change', draw); pan.addEventListener('change', draw);

// ───────── 끌어서 옮기기
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), plane = new THREE.Plane(), hit = new THREE.Vector3();
let drag = null;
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
  // 아래 물건을 골라둔 상태라면 위에 올린 물건을 잡아도 통째로 옮긴다.
  const picked = id;
  if (id && find(selected) && carried(selected, solved).includes(id)) id = selected;
  if (!id) { drag = { id: null, sx: e.clientX, sy: e.clientY, pointer: e.pointerId }; return; }
  ctl().enabled = false;
  const it = find(id), y = solved.get(id).y;
  // 잡은 지점의 높이로 평면을 잡아야 커서와 가구가 어긋나지 않는다.
  const grab = ray.intersectObject(meshes.get(picked), true)[0].point;
  plane.set(new THREE.Vector3(0, 1, 0), -Math.max(y, grab.y));
  drag = { id, pointer: e.pointerId, dx: it.x - grab.x, dz: it.z - grab.z, before: JSON.stringify(state), moved: false, sx: e.clientX, sy: e.clientY, with: carried(id, solved) };
  canvas.setPointerCapture(e.pointerId);
  select(id);
}, { capture: true });
canvas.addEventListener('pointermove', (e) => {
  if (!drag) { if (e.pointerType === 'mouse') { aim(e); canvas.style.cursor = pickItem() ? 'grab' : ''; } return; }
  if (!drag.id || e.pointerId !== drag.pointer) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
  aim(e);
  if (!ray.ray.intersectPlane(plane, hit)) return;
  if (!drag.moved) {
    drag.moved = true;
    // 쌓는 순서: 방금 옮긴 물건과 그 위의 물건이 가장 나중에 놓인 것으로 본다.
    const top = new Set([drag.id, ...drag.with]);
    state.items = [...state.items.filter((i) => !top.has(i.id)), ...state.items.filter((i) => top.has(i.id))];
  }
  canvas.style.cursor = 'grabbing';
  moveTo(find(drag.id), hit.x + drag.dx, hit.z + drag.dz, drag.with, !e.altKey);
  sync(); refreshPanel();
});
const endDrag = (e) => {
  if (!drag || e.pointerId !== drag.pointer) return;
  if (drag.id) {
    ctl().enabled = true;
    if (drag.moved) { undo.push(drag.before); save(); renderPanel(); }
  } else if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5) select(null);
  drag = null; canvas.style.cursor = '';
};
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);

function moveTo(it, x, z, withIds2, snap) {
  const p = place(it, x, z, state.items, snap), dx = p.x - it.x, dz = p.z - it.z;
  for (const id of [it.id, ...withIds2]) { const o = find(id); o.x += dx; o.z += dz; }
}

// ───────── 편집
function commit(fn) { snapshot(); fn(); sync(); save(); renderPanel(); }
function select(id) { if (selected === id) return; selected = id; sync(); renderPanel(); }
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
    if (it.estH) rows.push(el('p', { className: 'note' }, '가로·세로는 재신 값이고, 두께는 추정입니다. 높이를 고치면 이 안내가 사라집니다.'));
    rows.push(el('p', { id: 'warn', className: 'warn' }),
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
  const w = $('#warn'); if (w && find(selected)) w.textContent = warns.get(selected).join(' · ');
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
$('#reset').onclick = () => { commit(() => { state = initial(); selected = null; }); toast('현재 학실 배치로 돌아왔습니다. 되돌리기로 취소할 수 있습니다'); };
$('#share').onclick = async () => {
  const url = `${location.href.split('#')[0]}#p=${encode(state)}`;
  try { await navigator.clipboard.writeText(url); toast('이 배치가 담긴 링크를 복사했습니다'); } catch { prompt('링크를 복사하세요', url); }
};
// 남의 배치 구경하기: 사본이라 마음껏 옮겨도 원본과 내 배치는 그대로다.
let clean = 0; // 마지막으로 열거나 올린 시점의 되돌리기 개수. 다르면 옮겨본 내용이 있다.
const discard = () => !mine || undo.length === clean || confirm('옮겨본 내용은 아직 올리지 않았습니다. 버리고 넘어갈까요?');
function show(next) { state = next; selected = null; sync(); renderPanel(); }
function view(data, title, author) {
  const next = attempt(() => sanitize(JSON.parse(data)));
  if (!next) return false;
  if (!discard()) return true;
  mine ??= { state, undo };
  undo = []; clean = 0; show(next); named(title, author);
  return true;
}
function named(title, author) {
  $('#viewing').hidden = false; $('#viewing').dataset.title = title;
  $('#viewing-name').textContent = `${author} 님의 '${title}' 사본입니다. 옮겨도 원본은 그대로입니다.`;
}
function uploaded(title, author) { if (mine) { clean = undo.length; named(title, author); } }
function leave(keep) {
  if (!keep && !discard()) return;
  const back = mine; mine = null; $('#viewing').hidden = true;
  if (keep) { undo = [...back.undo, JSON.stringify(back.state)]; save(); toast('내 배치로 가져왔습니다. 되돌리기로 취소할 수 있습니다'); }
  else { undo = back.undo; show(back.state); }
}
$('#viewing-back').onclick = () => leave(false);
$('#viewing-keep').onclick = () => leave(true);
$('#viewing-save').onclick = () => {
  const input = $('#board-form').title;
  input.value = `${$('#viewing').dataset.title.slice(0, 26)} 수정안`;
  input.scrollIntoView({ block: 'center' }); input.focus(); input.select();
};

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
if (shared) toast('공유받은 배치를 열었습니다');
else if (old) toast('학실 구조가 고쳐져 새 기본 배치로 시작합니다. 되돌리기를 누르면 이전 배치가 나옵니다');
initBoard({ $, el, toast, view, uploaded, serialize: () => serialize(state) });
// 이미 열어둔 탭에 공유 링크를 붙여 넣으면 주소의 # 뒤만 바뀌므로 다시 읽는다.
addEventListener('hashchange', () => { if (/^#[kp]=/.test(location.hash)) location.reload(); });
