// 화면이 멈추지 않도록 따로 돌리는 계산: 재질 무늬 그리기와 빛 계산
import { TEXTURES } from './textures.js';
import { plant, survey, gather } from './bake.js';

const trees = new Map(), points = new Map(); let scene = [], glow = null;
const JOBS = {
  texture: ({ name, q }) => { const t = TEXTURES[name](q); return [t, [t.color.buffer, t.normal.buffer]]; },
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
onmessage = ({ data }) => { const [result, give] = JOBS[data.job](data); postMessage(result, give); };
