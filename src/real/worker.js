// 화면이 멈추지 않도록 따로 돌리는 계산: 재질 무늬 그리기와 빛 계산
import { TEXTURES } from './textures.js';
import { plant, survey, gather } from './bake.js';

const trees = new Map(), points = new Map(); let scene = [], glow = null;
// 브라우저가 저장을 막거나 캐시를 비우면 평소처럼 직접 그린다.
// 무늬 생성 방식이 달라지면 버전을 올려 이전 데이터를 교체한다.
const TEXTURE_VERSION = 1;
// 저장소 응답이 멈춰도 첫 화면이 무한 대기하지 않도록 한다.
function cachedRequest(start) {
  return new Promise((resolve) => {
    const request = start();
    const timer = setTimeout(() => resolve(null), 1500);
    request.onsuccess = () => {
      clearTimeout(timer);
      resolve(request.result);
    };
    request.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
  }).catch(() => null);
}

const cache = cachedRequest(() => {
  const request = indexedDB.open('haksil-textures', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('maps');
  return request;
});

// 빈 저장소에서는 다른 워커가 큰 무늬를 쓰는 동안 get 요청이 줄지어 대기한다.
// 작업 시작 전에 한 번 확인해 최초 방문에서는 바로 그린다.
const populated = cache.then((db) => db && cachedRequest(() => db.transaction('maps').objectStore('maps').count()));

async function texture(name, q) {
  const db = await cache;
  const key = [name, q];
  if (db && await populated) {
    const entry = await cachedRequest(() => db.transaction('maps').objectStore('maps').get(key));
    if (entry?.version === TEXTURE_VERSION) return entry.map;
  }

  const map = TEXTURES[name](q);
  if (db) {
    try {
      // put 호출 때 복제되므로 저장 완료를 기다리지 않고 버퍼를 화면으로 넘긴다.
      db.transaction('maps', 'readwrite').objectStore('maps').put({ version: TEXTURE_VERSION, map }, key);
    } catch { /* 저장이 불가능해도 현재 무늬는 사용할 수 있다 */ }
  }
  return map;
}

const JOBS = {
  scene: ({ parts, fresh }) => {
    for (const f of fresh) { trees.set(f.key, plant(f.blocks)); points.set(f.key, f.points); }
    const used = new Set(parts.map((p) => p.key)); for (const key of trees.keys()) if (!used.has(key)) { trees.delete(key); points.delete(key); }
    scene = parts.map((p) => ({ ...p, tree: trees.get(p.key) }));
    return [null, []];
  },
  survey: ({ from, to }) => { const r = survey(scene, from, to); return [r, [r.out.buffer, r.faces.buffer]]; },
  glow: (m) => { glow = m.glow; return [null, []]; },
  gather: ({ part, from, to, shadow, rays }) => { const self = scene[part], out = gather(self.key.endsWith('Decor') ? scene.filter((s) => s !== self) : scene, self, points.get(self.key), from, to, glow, shadow, rays); return [out, [out.buffer]]; },
};
onmessage = ({ data }) => {
  if (data.job === 'texture') {
    texture(data.name, data.q)
      .then((map) => postMessage(map, [map.color.buffer, map.normal.buffer]))
      .catch((error) => {
        // pool의 worker.onerror로 전달해 대기 중인 작업을 종료한다.
        queueMicrotask(() => { throw error; });
      });
    return;
  }
  const [result, give] = JOBS[data.job](data);
  postMessage(result, give);
};
