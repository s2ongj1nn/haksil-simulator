// worker.js 여러 개에 일을 나눠 준다.
import code from '../../build/worker.txt'; // package.json의 build가 worker.js를 한 파일로 묶어 둔 것

export function makePool(size) {
  const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), queue = [];
  const crew = Array.from({ length: size }, () => {
    const w = { worker: new Worker(url), jobs: [] }; // jobs: 이 일꾼에게 이미 보낸 일들
    w.worker.onmessage = ({ data }) => { w.jobs.shift().ok(data); next(w); };
    w.worker.onerror = (e) => { w.jobs.shift()?.fail(e); next(w); };
    return w;
  });
  const send = (w, msg) => new Promise((ok, fail) => { w.jobs.push({ ok, fail }); w.worker.postMessage(msg); });
  const next = (w) => { if (!w.jobs.length && queue.length) { const { msg, ok, fail } = queue.shift(); send(w, msg).then(ok, fail); } };
  return {
    size,
    run: (msg) => new Promise((ok, fail) => { queue.push({ msg, ok, fail }); const idle = crew.find((w) => !w.jobs.length); if (idle) next(idle); }),
    all: (msg) => Promise.all(crew.map((w) => send(w, msg))), // 모두에게 같은 자료를 보낸다
  };
}
