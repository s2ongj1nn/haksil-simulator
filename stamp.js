// app.js 주소에 내용 해시를 붙여, 배포 직후 새 화면이 브라우저에 남은 옛 코드와 섞이지 않게 한다.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const hash = createHash('sha256').update(readFileSync('docs/app.js')).digest('hex').slice(0, 10);
const html = readFileSync('docs/index.html', 'utf8');
writeFileSync('docs/index.html', html.replace(/src="app\.js[^"]*"/, `src="app.js?v=${hash}"`));
