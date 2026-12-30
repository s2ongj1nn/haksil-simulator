// 사실적인 보기: 방의 빛을 배치가 바뀔 때마다 한 번 계산해 두고(bake.js), 화면은 게임처럼 바로 그린다.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { ROOM, MOLDINGS } from '../data.js';
import { materials, LIFT } from './kit.js';
import { buildProp } from './props.js';
import { buildRoom, GLASS, MIRROR, PANEL } from './room.js';
import { TEXTURES } from './textures.js';
import { ROOM_CELLS, LOOKS, roomTints, bounce, settle } from './bake.js';
import { makePool } from './pool.js';

const W = ROOM.w / 100, H = ROOM.h / 100, D = ROOM.d / 100, WALLS = ['north', 'south', 'east', 'west'];
const DECOR = { north: 'northDecor', south: 'southDecor', east: 'eastDecor' };

export function createReal(renderer, { small, redraw }) {
  const pool = makePool(Math.max(2, Math.min(small ? 4 : 8, (navigator.hardwareConcurrency || 4) - 1)));
  const scene = new THREE.Scene(), root = new THREE.Group(); // 모양은 m, 화면은 cm
  scene.background = new THREE.Color('#dfe3e6'); root.scale.setScalar(100); scene.add(root);
  let mats, room, tints, blank, state = null, solved = null, busy = false, dirty = false, lit = false;
  const props = new Map(), items = new Map(), sent = new Set(), lens = [];

  // ── 준비: 무늬를 그리고 방을 만든다. 버튼을 누르기 전에 미리 불러도 된다.
  let ready = null, drawn = null;
  const paint = () => (drawn ??= Promise.all(Object.keys(TEXTURES).map(async (name) => [name, await pool.run({ job: 'texture', name, q: small ? 0.5 : 1 })])));
  const prepare = () => (ready ??= (async () => {
    const raw = Object.fromEntries(await paint());
    mats = materials(raw);
    tints = roomTints({ carpet: raw.carpet.tint, vinyl: raw.vinyl.tint, ceiling: raw.ceiling.tint, wall: raw.plaster.tint });
    room = Object.fromEntries(Object.entries(buildRoom(mats)).map(([name, shape]) => [name, place(`room:${name}`, shape)]));
    const lamp = new THREE.MeshBasicMaterial(); lamp.color.setRGB(21, 21, 20.3);
    for (const x of PANEL.xs) { const p = new THREE.Mesh(new THREE.PlaneGeometry(PANEL.w, PANEL.d), lamp); p.rotation.x = Math.PI / 2; p.position.set(x, PANEL.y - 0.001, PANEL.z); room.roof.group.add(p); }
    room.west.group.add(glass(GLASS, 1, WINDOW_SHADE)); room.eastDecor.group.add(glass(MIRROR, -1, MIRROR_SHADE));
  })());

  // 만들어 둔 모양을 장면에 놓는다. 빛은 놓인 자리마다 다르므로 따로 담는다.
  function place(key, shape) {
    const group = new THREE.Group(), meshes = shape.meshes.map(({ geo, mat, pick }) => {
      const g = new THREE.BufferGeometry(); for (const [n, a] of Object.entries(geo.attributes)) g.setAttribute(n, a);
      g.setAttribute('bake', new THREE.BufferAttribute(new Float32Array(pick.length * 4), 4).setUsage(THREE.DynamicDrawUsage)); g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, mat); group.add(mesh);
      return { bake: g.attributes.bake, pick };
    });
    root.add(group);
    return { key, shape, group, meshes };
  }
  const remove = (part) => { root.remove(part.group); part.group.children.forEach((m) => m.geometry.deleteAttribute('position') && m.geometry.dispose()); };

  // ── 창문과 거울에 비친 모습
  let nested = false;
  function glass({ x, y0, y1, z0, z1 }, face, shader) {
    const r = new Reflector(new THREE.PlaneGeometry(z1 - z0, y1 - y0), { textureWidth: 512, textureHeight: 512, multisample: 4, shader, clipBias: 0.001 });
    r.position.set(x, (y0 + y1) / 2, (z0 + z1) / 2); r.rotation.y = (face * Math.PI) / 2;
    const render = r.onBeforeRender;
    r.onBeforeRender = (...a) => {
      if (nested) return; // 거울 속 거울은 그리지 않는다
      nested = true; const seen = Object.values(room).map((p) => p.group.visible);
      Object.entries(room).forEach(([name, p]) => { p.group.visible = state.decor || !name.endsWith('Decor'); }); // 숨긴 벽도 거울에는 비친다
      lens.forEach((l) => { if (l !== r) l.visible = false; });
      render.apply(r, a);
      lens.forEach((l) => { l.visible = true; });
      Object.values(room).forEach((p, i) => { p.group.visible = seen[i]; }); nested = false;
    };
    lens.push(r);
    return r;
  }

  // ── 방 안을 여섯 방향으로 찍어 금속·유약·마루에 비치게 한다
  const cube = new THREE.WebGLCubeRenderTarget(small ? 128 : 256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const eye = new THREE.CubeCamera(4, 2000, cube), filter = new THREE.PMREMGenerator(renderer); eye.position.set(360, 140, 155); scene.add(eye);
  let mirrorMap = null;
  function reflectRoom() {
    const old = mirrorMap;
    if (!old) { const s = new THREE.Scene(); s.background = new THREE.Color(0.8, 0.8, 0.8); const c = new THREE.CubeCamera(1, 10, cube); c.update(renderer, s); blank = filter.fromCubemap(cube.texture); scene.environment = blank.texture; }
    show(null); lens.forEach((l) => { l.visible = false; });
    // 찍는 자리를 가리는 높은 가구는 잠깐 숨긴다
    const near = state.items.filter((it) => Math.hypot(it.x - 360, it.z - 155) < Math.hypot(it.w, it.d) / 2 + 20 && solved.get(it.id).y + it.h > 100).map((it) => items.get(it.id).group);
    near.forEach((g) => { g.visible = false; }); eye.update(renderer, scene); near.forEach((g) => { g.visible = true; });
    mirrorMap = filter.fromCubemap(cube.texture, old); scene.environment = mirrorMap.texture;
    lens.forEach((l) => { l.visible = true; });
  }

  // ── 배치 반영: 자리는 바로 옮기고, 빛은 뒤에서 다시 계산해 갈아 끼운다
  function update(nextState, nextSolved) {
    state = nextState; solved = nextSolved;
    if (!mats) return;
    mats.molding().color.set(MOLDINGS.find(([n]) => n === state.molding)[1]);
    for (const [id, part] of items) if (!state.items.some((i) => i.id === id)) { remove(part); items.delete(id); }
    for (const it of state.items) {
      const key = [it.type, it.w, it.d, it.h, it.fold, it.type.includes('helf') && it.added].join('|');
      let part = items.get(it.id);
      if (part?.key !== key) {
        if (part) remove(part);
        if (!props.has(key)) props.set(key, buildProp(it, mats));
        part = place(key, props.get(key)); items.set(it.id, part);
      }
      part.group.position.set(it.x / 100, solved.get(it.id).y / 100 + 0.0006, it.z / 100); part.group.rotation.y = (it.rot * Math.PI) / 180;
    }
    const now = state.items.map((i) => [i.id, i.x, i.z, i.rot, solved.get(i.id).y, items.get(i.id).key].join()).join('|') + state.decor;
    if (now === done) return; // 자리가 그대로면 빛도 그대로다
    done = now; dirty = true; if (!busy) relight();
  }
  async function relight() {
    busy = true;
    while (dirty) {
      dirty = false;
      const used = [...Object.entries(room).filter(([name]) => state.decor || !name.endsWith('Decor')).map(([, p]) => p), ...items.values()], fresh = used.filter((p, i) => !sent.has(p.key) && used.findIndex((q) => q.key === p.key) === i);
      let base = ROOM_CELLS;
      const parts = used.map((p) => { const { x, y, z } = p.group.position, a = p.group.rotation.y, s = { key: p.key, x, y, z, cos: Math.cos(a), sin: Math.sin(a), base }; base += (p.shape.blocks.length / 9) * 6; return s; });
      sent.clear(); used.forEach((p) => sent.add(p.key));
      await pool.all({ job: 'scene', parts, fresh: fresh.map((p) => ({ key: p.key, blocks: p.shape.blocks, points: p.shape.points })) });
      // 면마다 바로 온 빛과 보이는 면을 모아, 여러 번 튄 빛을 구한다
      const direct = new Float32Array(base * 4), faces = new Int32Array(base * LOOKS), colors = new Float32Array(base * 3), cut = Math.ceil(base / pool.size);
      await Promise.all(Array.from({ length: pool.size }, async (_, i) => { const from = i * cut, to = Math.min(base, from + cut); if (from >= to) return; const r = await pool.run({ job: 'survey', from, to }); direct.set(r.out, from * 4); faces.set(r.faces, from * LOOKS); }));
      colors.set(tints); used.forEach((p, i) => { const b = p.shape.blocks; for (let k = 0; k < b.length / 9; k++) for (let f = 0; f < 6; f++) for (let c = 0; c < 3; c++) colors[(parts[i].base + k * 6 + f) * 3 + c] = b[k * 9 + 6 + c]; });
      await pool.all({ job: 'glow', glow: bounce(direct, faces, colors) });
      const results = await Promise.all(used.map(async (p, part) => {
        const n = p.shape.points.length / 7, out = new Float32Array(n * 4), chunk = 3000;
        await Promise.all(Array.from({ length: Math.ceil(n / chunk) }, async (_, i) => out.set(await pool.run({ job: 'gather', part, from: i * chunk, to: Math.min(n, (i + 1) * chunk), shadow: 12, rays: 48 }), i * chunk * 4)));
        return settle(out, p.shape.grids);
      }));
      used.forEach((p, k) => p.meshes.forEach(({ bake, pick }) => {
        const to = bake.array, from = results[k];
        for (let i = 0; i < pick.length; i++) { const a = i * 4, b = pick[i] * 4; to[a] = from[b]; to[a + 1] = from[b + 1]; to[a + 2] = from[b + 2]; to[a + 3] = from[b + 3]; }
        bake.needsUpdate = true;
      }));
      stale = true; lit = true; redraw();
    }
    busy = false; waiting.splice(0).forEach((f) => f());
  }
  let stale = true, done = ''; const waiting = [];
  // 처음 누를 때 멈칫하지 않도록 반사와 셰이더까지 미리 만들어 둔다
  async function warm(camera, ...now) {
    await prepare(); update(...now); await settled(); if (stale) { stale = false; reflectRoom(); }
    renderer.toneMapping = THREE.ACESFilmicToneMapping; const wait = renderer.compileAsync(scene, camera); renderer.toneMapping = THREE.NoToneMapping; await wait;
  }
  const settled = () => (busy || dirty ? new Promise((ok) => waiting.push(ok)) : Promise.resolve());

  // ── 그리기: 밖에서 보면 앞을 가리는 벽을 숨긴다
  function show(camera, plan) {
    const p = camera?.position, open = { north: !p || p.z > 0, south: !p || p.z < ROOM.d, east: !p || p.x < ROOM.w, west: !p || p.x > 0 };
    for (const n of WALLS) { const v = !plan && open[n]; room[n].group.visible = v; if (DECOR[n]) room[DECOR[n]].group.visible = v && state.decor; }
    room.roof.group.visible = !p || (!plan && p.y < ROOM.h);
    LIFT.value = p && (plan || p.z > ROOM.d || p.z < 0 || p.x < 0 || p.x > ROOM.w || p.y > ROOM.h) ? 0.55 : 0;
    mats.pillar().opacity = mats.pillarTop().opacity = !plan && p && p.z > ROOM.d ? 0.25 : 1;
  }
  const size = new THREE.Vector2(), sharp = small ? 0.5 : 0.8;
  function render(camera, plan) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.85;
    if (stale && lit && !busy) { stale = false; reflectRoom(); }
    if (!scene.environment) reflectRoom();
    show(camera, plan);
    renderer.getDrawingBufferSize(size); lens.forEach((l) => l.getRenderTarget().setSize(Math.round(size.x * sharp), Math.round(size.y * sharp)));
    renderer.render(scene, camera); renderer.toneMapping = THREE.NoToneMapping;
  }
  return { small, paint, prepare, update, render, lit: () => lit, settled, warm };
}

const VERTEX = `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vPos;
void main() { vUv = textureMatrix * vec4(position, 1.); vPos = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const reflecting = (name, body) => ({
  name, uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } }, vertexShader: VERTEX,
  fragmentShader: `uniform vec3 color; uniform sampler2D tDiffuse; varying vec4 vUv; varying vec3 vPos;
void main() { vec3 seen = clamp(texture2DProj(tDiffuse, vUv).rgb, 0., 25.); ${body}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
});
const MIRROR_SHADE = reflecting('mirror', 'gl_FragColor = vec4(seen * vec3(.86, .89, .88), 1.);');
// 밤의 창유리처럼 어둡고, 비스듬히 볼수록 방이 또렷하게 비친다
const WINDOW_SHADE = reflecting('window', 'float c = min(1., abs(normalize(cameraPosition - vPos).x)); gl_FragColor = vec4(vec3(.022, .026, .028) + seen * (.09 + .85 * pow(1. - c, 5.)), 1.);');
