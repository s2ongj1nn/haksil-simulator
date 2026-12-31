// 3D 화면의 부품: 재질과 모양 만들기. 길이 단위는 m.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ROOM } from '../data.js';

// ── 재질: 조명 대신, 미리 계산해 점마다 담아 둔 빛(bake)과 방을 찍어 둔 반사(envMap)로 칠한다
const HEAD = `
varying vec4 vBake, vTone; varying vec3 vAt; uniform float lift;
vec3 inRoom(vec3 p, vec3 d) { // 방 벽까지의 거리를 따져 반사 방향을 맞춘다
  vec3 hi = vec3(${ROOM.w / 100}, ${ROOM.h / 100}, ${ROOM.d / 100}), q = clamp(p, vec3(.01), hi - .01), e = d + vec3(1e-5), t = max(-q / e, (hi - q) / e);
  return normalize(q + d * min(t.x, min(t.y, t.z)) - vec3(3.6, 1.4, 1.55));
}
vec3 mirrored(vec3 v, vec3 n, float r) {
  vec3 d = normalize(mix(reflect(-v, n), n, r * r * r * r));
  return textureLod(envMap, envMapRotation * inRoom(vAt, transformDirectionByInverseViewMatrix(d, viewMatrix)), roughnessToMip(r)).rgb * envMapIntensity;
}`;
const LIGHT = `
vec3 lamp = normalize((viewMatrix * vec4(vec3(clamp(vAt.x, 1.0, 6.0), 2.65, 1.53) - vAt, 0.)).xyz);
float bump = clamp((max(dot(geometryNormal, lamp), 0.) + .35) / (max(dot(normalize(vNormal), lamp), 0.) + .35), .4, 1.6);
vec4 baked = max(vBake, 0.);
// 이미 계산한 주변 개방도로 가구 밑과 모서리의 접촉 그림자를 보강한다.
float contact = 1. - .42 * pow(1. - saturate(baked.a), 2.);
irradiance += (baked.rgb * bump + lift * exp(-3. * baked.g)) * contact; // lift: 벽을 숨기고 볼 때, 벽에 붙어 캄캄하던 면을 알아볼 만큼 밝힌다
float open = clamp(pow(saturate(dot(geometryNormal, geometryViewDir)) + baked.a, exp2(-16. * material.roughness - 1.)) - 1. + baked.a, 0., 1.) * .55 + .45; // 구석일수록 반사를 줄인다
radiance += mirrored(geometryViewDir, geometryNormal, material.roughness) * open;
#ifdef USE_CLEARCOAT
  clearcoatRadiance += mirrored(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness) * open;
#endif`;
export const LIFT = { value: 0 };
function patch(s) {
  s.uniforms.lift = LIFT;
  const put = (text, name, code) => text.replace(`#include <${name}>`, code);
  s.vertexShader = put(put(s.vertexShader, 'common', '#include <common>\nattribute vec4 bake, tone; varying vec4 vBake, vTone; varying vec3 vAt;'), 'begin_vertex', '#include <begin_vertex>\nvBake = bake; vTone = tone; vAt = (modelMatrix * vec4(position, 1.)).xyz * .01;');
  s.fragmentShader = put(s.fragmentShader, 'lights_physical_pars_fragment', `#include <lights_physical_pars_fragment>${HEAD}`);
  s.fragmentShader = put(s.fragmentShader, 'roughnessmap_fragment', 'float roughnessFactor = roughness * vTone.a; diffuseColor.rgb *= vTone.rgb * vTone.rgb;\n#ifdef USE_MAP\n roughnessFactor *= sampledDiffuseColor.a; diffuseColor.a = opacity;\n#endif');
  s.fragmentShader = put(s.fragmentShader, 'lights_fragment_maps', LIGHT);
}

// 카펫: 무늬에는 실의 밝기만 있고, 색은 고른 카펫의 어두운 색과 밝은 색 사이로 입힌다
export const YARN = { dark: { value: new THREE.Vector3() }, light: { value: new THREE.Vector3() } };
function dyeCarpet(s) {
  patch(s); s.uniforms.yarnDark = YARN.dark; s.uniforms.yarnLight = YARN.light;
  s.fragmentShader = `uniform vec3 yarnDark, yarnLight;\n${s.fragmentShader}`.replace('#include <map_fragment>', 'vec4 sampledDiffuseColor = texture2D(map, vMapUv); diffuseColor.rgb = pow(mix(yarnDark, yarnLight, sampledDiffuseColor.r) * sampledDiffuseColor.g, vec3(2.2));');
}
// 천장판: 조명과 송풍구 자리는 뚫어 둔다
const pierced = (holes) => { const cut = holes.map(([x, z, a, b]) => `(abs(vAt.x - ${x.toFixed(4)}) < ${a.toFixed(4)} && abs(vAt.z - ${z.toFixed(4)}) < ${b.toFixed(4)})`).join(' || '); return (s) => { patch(s); s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `if (${cut}) discard;\n#include <map_fragment>`); }; };

// 처음에는 크기와 평균 색만 사용하고, 원본이 도착하면 같은 재질에 연결한다.
export function materials(raw) {
  const made = new Map(), sheets = new Map();
  const once = (key, make) => { if (!made.has(key)) made.set(key, make()); return made.get(key); };
  const sheet = (name) => {
    if (!sheets.has(name)) {
      const map = new THREE.DataTexture(), normalMap = new THREE.DataTexture();
      map.colorSpace = THREE.SRGBColorSpace;
      sheets.set(name, { map, normalMap });
    }
    return sheets.get(name);
  };
  function fill(name, { color, normal, px, py }) {
    const { map, normalMap } = sheet(name);
    for (const t of [map, normalMap]) {
      t.image = { data: t === map ? color : normal, width: px, height: py };
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
      t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
    }
  }
  const make = (props, tint = [1, 1, 1], size) => {
    const m = new (props.clearcoat ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)(props);
    m.onBeforeCompile = patch;
    const k = 1 - 0.7 * m.metalness;
    m.userData = { size, tint: m.color.toArray().map((v, i) => v * tint[i] * k) };
    return m;
  };
  // 색과 거칠기만 다른 재질은 하나(base)로 그리고, 차이는 점마다 담는다(tone). 그리는 횟수가 크게 준다.
  const toned = (key, base, color, roughness) => once(`t:${key}:${color}:${roughness}`, () => { const c = new THREE.Color(color), t = base.userData.tint; return { base, tone: [...c.toArray().map((v) => Math.round(Math.sqrt(v) * 255)), Math.round(roughness * 255)], metalness: base.metalness, userData: { size: base.userData.size, tint: t.map((v, i) => v * c.toArray()[i]) } }; });
  const skin = (name, extra = {}) => once(`${name}:${JSON.stringify(extra)}`, () => make({ ...sheet(name), roughness: 1, ...extra }, raw[name].tint, raw[name].size)); // 무늬 재질
  const paint = (color, roughness = 0.5, extra = {}) => { const key = `p:${JSON.stringify(extra)}`; return toned(key, once(key, () => make({ ...sheet('orangePeel'), roughness: 1, normalScale: new THREE.Vector2(0.35, 0.35), ...extra }, undefined, raw.orangePeel.size)), color, Math.min(1, roughness / 0.9)); }; // 단색 도장
  const plain = (color, roughness = 0.5, extra = {}) => { const key = `f:${JSON.stringify(extra)}`; return toned(key, once(key, () => make({ color: '#ffffff', roughness: 1, ...extra })), color, roughness); };
  const dyed = (name, color) => toned(name, skin(name), color, 1);
  return {
    fill, paint, plain, postcards: () => skin('postcards'),
    carpet: () => { const c = skin('carpet'); c.map.colorSpace = THREE.NoColorSpace; c.onBeforeCompile = dyeCarpet; return c; }, vinyl: () => skin('vinyl'), wall: () => skin('plaster'), pillar: () => skin('plaster', { transparent: true }), pillarTop: () => once('pillarTop', () => make({ color: '#000000', emissive: '#7d8487', transparent: true })), ceiling: (holes) => { const c = skin('ceiling'); c.onBeforeCompile = pierced(holes); return c; }, cork: () => skin('cork'), quilt: () => skin('quilt'),
    card: (color = '#ffffff') => dyed('cardboard', color), steel: () => skin('brushed', { metalness: 0.92 }), cloth: (color) => dyed('fabric', color),
    walnut: () => skin('walnut', { clearcoat: 0.25, clearcoatRoughness: 0.35 }), espresso: () => skin('espresso'), oak: () => skin('oak'),
    honey: () => skin('honey', { clearcoat: 0.3, clearcoatRoughness: 0.4 }), orange: () => skin('orange', { clearcoat: 0.2 }), molding: () => skin('molding'),
    chrome: () => plain('#d9dadb', 0.12, { metalness: 1 }), satin: () => plain('#b9babb', 0.32, { metalness: 1 }),
    rubber: () => paint('#2b2929', 0.7), black: () => paint('#161617', 0.45), white: () => paint('#eceae4', 0.42),
  };
}

// 무늬가 실제 크기로 보이게, 면 방향에 맞춰 좌표를 다시 매긴다. turn: 결을 90° 돌림
const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3();
function realUV(g, size, { turn = false, shift = [0, 0] } = {}) {
  const p = g.attributes.position, uv = new Float32Array(p.count * 2), three = [A, B, C];
  for (let i = 0; i < p.count; i += 3) {
    three.forEach((v, k) => v.fromBufferAttribute(p, i + k));
    N.copy(B).sub(A).cross(C.clone().sub(A));
    const x = Math.abs(N.x), y = Math.abs(N.y), z = Math.abs(N.z);
    three.forEach((v, k) => {
      let s, t;
      if (y >= x && y >= z) { s = v.x; t = -v.z * Math.sign(N.y || 1); } else if (x >= z) { s = -v.z * Math.sign(N.x || 1); t = v.y; } else { s = v.x * Math.sign(N.z || 1); t = v.y; }
      if (turn) [s, t] = [t, -s];
      uv[(i + k) * 2] = s / size[0] + shift[0]; uv[(i + k) * 2 + 1] = t / size[1] + shift[1];
    });
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

// 모서리가 둥근 상자. 넓은 면은 빛이 고르게 담기도록 STEP 간격으로 나눈다.
const STEP = 0.08;
function roundBox(w, h, d, r, step = STEP) {
  const half = [w / 2, h / 2, d / 2], pos = [], nrm = [];
  const cuts = half.map((e) => { const a = r ? (r > 0.008 ? [-e, -e + r * 0.29, -e + r * 0.62] : [-e]) : [], n = Math.max(1, Math.ceil((2 * (e - r)) / step)); return [...a, ...Array.from({ length: n + 1 }, (_, i) => -e + r + ((2 * (e - r)) * i) / n), ...a.map((v) => -v).reverse()]; });
  const put = (p, axis, sign) => {
    const q = p.map((v, i) => Math.max(-half[i] + r, Math.min(half[i] - r, v))), n = p.map((v, i) => v - q[i]), l = Math.hypot(...n);
    if (r && l > 1e-9) { nrm.push(n[0] / l, n[1] / l, n[2] / l); pos.push(q[0] + (n[0] / l) * r, q[1] + (n[1] / l) * r, q[2] + (n[2] / l) * r); } else { for (let i = 0; i < 3; i++) nrm.push(i === axis ? sign : 0); pos.push(...p); }
  };
  for (let axis = 0; axis < 3; axis++) for (const sign of [-1, 1]) {
    const u = (axis + 1) % 3, v = (axis + 2) % 3, U = cuts[u], V = cuts[v];
    for (let i = 0; i < U.length - 1; i++) for (let j = 0; j < V.length - 1; j++) {
      const at = (a, b) => { const p = [0, 0, 0]; p[axis] = sign * half[axis]; p[u] = U[a]; p[v] = V[b]; return p; };
      const q = sign > 0 ? [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]] : [[i, j], [i + 1, j + 1], [i + 1, j], [i, j], [i, j + 1], [i + 1, j + 1]];
      for (const [a, b] of q) put(at(a, b), axis, sign);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  return g;
}

export class Kit {
  // solid: 빛을 막는 물체인지. 벽에 붙은 얇은 것들은 막지 않는다고 본다.
  constructor(m, solid = true) { this.m = m; this.solid = solid; this.parts = new Map(); this.blocks = []; this.grids = []; }
  // 모양 하나를 더한다. 같은 재질끼리는 마지막에 합친다.
  add(geo, mat, matrix, opt) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k);
    if (mat.userData.size && !opt?.world) realUV(g, mat.userData.size, opt); else g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (matrix) g.applyMatrix4(matrix);
    if (opt?.world) realUV(g, mat.userData.size, opt); // 방 좌표에 맞춰 까는 무늬(타일)
    const tone = new Uint8Array(g.attributes.position.count * 4); if (mat.tone) for (let i = 0; i < tone.length; i++) tone[i] = mat.tone[i & 3]; else tone.fill(255);
    g.setAttribute('tone', new THREE.BufferAttribute(tone, 4, true));
    const base = mat.base ?? mat; if (!this.parts.has(base)) this.parts.set(base, []);
    this.parts.get(base).push(g);
    return g;
  }
  // 빛 계산에서 이 물체를 대신할 상자
  block(w, h, d, x, y, z, mat) { this.blocks.push([x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, ...mat.userData.tint]); }
  // 가운데 바닥이 (x, y, z)인 상자. r: 모서리 둥글기
  box(w, h, d, x, y, z, mat, r = 0.002, opt = {}) {
    const rr = Math.min(r, w / 2 - 1e-5, h / 2 - 1e-5, d / 2 - 1e-5), m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...(opt.rot ?? [0, 0, 0]))).setPosition(x, y + h / 2, z);
    this.add(roundBox(w, h, d, rr > 0.0004 ? rr : 0, opt.step), mat, m, opt);
    if (this.solid && [w, h, d].sort((a, b) => a - b)[1] > 0.04 && !opt.ghost) { const e = rr > 0.02 ? rr * 0.8 : 0; this.block(w - e, h - e, d - e, x, y + e / 2, z, mat); } // 많이 둥근 것은 모서리만큼 작게 본다
  }
  // 벽·바닥처럼 넓은 면. 가로 w(x), 세로 h(y), 앞이 +z인 면을 matrix로 놓는다.
  sheet(w, h, step, mat, matrix, opt) {
    const nx = Math.max(1, Math.round(w / step)), ny = Math.max(1, Math.round(h / step)), g = this.add(new THREE.PlaneGeometry(w, h, nx, ny), mat, matrix, opt);
    this.grids.push({ g, nx: nx + 1, ny: ny + 1, inv: matrix.clone().invert(), w, h });
  }
  // 두 점을 잇는 둥근 막대
  rod(a, b, r, mat, seg = 16) {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), len = d.length();
    const m = new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1));
    this.add(new THREE.CylinderGeometry(r, r, len, seg, Math.max(1, Math.ceil(len / 0.2))), mat, m);
  }
  tube(points, r, mat, seg = 40) { this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.15), seg, r, 8), mat); }
  lathe(profile, x, y, z, mat, scale = [1, 1, 1], seg = 48) { return this.add(new THREE.LatheGeometry(profile.map((p) => new THREE.Vector2(...p)), seg), mat, new THREE.Matrix4().makeScale(...scale).setPosition(x, y, z)); }
  ball(r, x, y, z, mat, scale = [1, 1, 1]) { this.add(new THREE.SphereGeometry(r, 14, 10), mat, new THREE.Matrix4().makeScale(...scale).setPosition(x, y, z)); }
  // 재질마다 하나로 합치고, 빛을 계산할 점을 뽑는다. 가까이 있고 같은 쪽을 보는 꼭짓점은 한 점을 같이 쓴다.
  build() {
    const points = [], seen = new Map(), grids = [], meshes = [], v = new THREE.Vector3();
    const point = (x, y, z, nx, ny, nz, code) => points.push(x, y, z, nx, ny, nz, code) / 7 - 1;
    for (const [mat, list] of this.parts) {
      const pick = new Uint32Array(list.reduce((n, g) => n + g.attributes.position.count, 0)); let at = 0;
      for (const g of list) {
        const p = g.attributes.position, n = g.attributes.normal, grid = this.grids.find((q) => q.g === g);
        if (grid) {
          const from = points.length / 7, { nx, ny, inv, w, h } = grid, m = inv.clone().invert(); N.set(0, 0, 1).transformDirection(m);
          for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { v.set((i / (nx - 1) - 0.5) * w, (0.5 - j / (ny - 1)) * h, 0); v.x *= 1 - 0.004 / w; v.y *= 1 - 0.004 / h; v.applyMatrix4(m); point(v.x, v.y, v.z, N.x, N.y, N.z, 1 + (i & 3) + (j & 3) * 4); }
          for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(inv); pick[at++] = from + Math.round((v.x / w + 0.5) * (nx - 1)) + Math.round((0.5 - v.y / h) * (ny - 1)) * nx; }
          grids.push([from, nx, ny]);
        } else for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i), nx = n.getX(i), ny = n.getY(i), nz = n.getZ(i);
          // 같은 12mm 격자와 법선을 가진 점을 묶는다. 좌표당 15비트, 법선은 각 축 -1, 0, 1.
          const ix = Math.round(x / 0.012), iy = Math.round(y / 0.012), iz = Math.round(z / 0.012);
          const dir = Math.round(nx * 1.4) * 9 + Math.round(ny * 1.4) * 3 + Math.round(nz * 1.4);
          const key = Math.max(Math.abs(ix), Math.abs(iy), Math.abs(iz)) < 16384
            ? ((ix * 32768 + iy) * 32768 + iz) * 27 + dir : `${ix},${iy},${iz}|${dir}`;
          let index = seen.get(key);
          if (index === undefined) { index = point(x, y, z, nx, ny, nz, 0); seen.set(key, index); }
          pick[at++] = index;
        }
      }
      meshes.push({ geo: list.length > 1 ? mergeGeometries(list) : list[0], mat, pick });
    }
    return { meshes, grids, points: new Float32Array(points), blocks: new Float32Array(this.blocks.flat()) };
  }
}
