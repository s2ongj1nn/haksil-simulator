// 조명 계산과 UV 배치에 필요한 값만 번들에 넣는다. 원본 픽셀은 작업 스레드에서 준비한다.
import { writeFileSync } from 'node:fs';
import { TEXTURES } from './src/real/textures.js';

const info = {};
for (const [name, draw] of Object.entries(TEXTURES)) {
  const { size, tint } = draw(1);
  info[name] = { size, tint };
}
writeFileSync('build/textures.json', JSON.stringify(info));
