// 이름 붙여 저장하고 서로 구경하는 배치 목록 (학생회 전용 링크로 들어온 사람만)
import { initializeApp } from 'firebase/app';
import { initializeAuth, browserLocalPersistence, signInAnonymously, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, collection, doc, query, orderBy, limit, getDocs, addDoc, deleteDoc, serverTimestamp, connectFirestoreEmulator } from 'firebase/firestore/lite';
import config from './firebase-config.js';

const KEY = 'haksil-board-key', AUTHOR = 'haksil-board-author';
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* 저장이 막힌 브라우저 */ } } };

// 링크의 #k=키 를 기억하고 주소창에서는 지운다.
function readKey() {
  const m = location.hash.match(/^#k=([\w-]{20,100})$/);
  if (m) {
    store.set(KEY, m[1]);
    history.replaceState(null, '', location.pathname + location.search);
    return m[1];
  }
  return store.get(KEY);
}

export function initBoard({ $, el, toast, serialize, view, uploaded }) {
  if (!config) return;
  const key = readKey();
  $('#board').hidden = false;
  $('#board-locked').hidden = !!key; $('#board-open').hidden = !key;
  if (!key) return;

  const app = initializeApp(config), auth = initializeAuth(app, { persistence: browserLocalPersistence }), db = getFirestore(app);
  if (EMULATOR) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
  }
  const layouts = collection(db, 'boards', key, 'layouts');
  const list = $('#board-list'), note = $('#board-note'), form = $('#board-form'), save = form.querySelector('button');
  const explain = (e) => (e.code?.includes('permission-denied') ? '링크가 바뀌었거나 맞지 않습니다. 새 학생회 링크를 받아 다시 들어와 주세요.'
    : '연결하지 못했습니다. 인터넷을 확인하고 새로고침을 눌러주세요.');

  async function refresh() {
    note.textContent = '불러오는 중…';
    try {
      await auth.authStateReady();
      const { docs } = await getDocs(query(layouts, orderBy('at', 'desc'), limit(100)));
      list.replaceChildren(...docs.map((d) => {
        const { title, author, data, uid, at } = d.data();
        const date = at.toDate().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
        const li = el('li', {}, el('button', { type: 'button', onclick: () => { if (!view(data, title, author)) toast('이 배치는 열 수 없습니다'); } },
          el('span', { textContent: title }), el('small', { textContent: `${author} · ${date}` })));
        if (uid === auth.currentUser?.uid) {
          li.append(el('button', { type: 'button', className: 'danger', textContent: '삭제', ariaLabel: `${title} 삭제`, onclick: async () => {
            if (!confirm(`'${title}'을(를) 목록에서 지울까요? 되돌릴 수 없습니다.`)) return;
            try { await deleteDoc(doc(layouts, d.id)); await refresh(); } catch (e) { toast(explain(e)); }
          } }));
        }
        return li;
      }));
      note.textContent = docs.length ? '' : '아직 저장된 배치가 없습니다. 첫 배치를 올려보세요.';
    } catch (e) { note.textContent = explain(e); }
  }

  form.author.value = store.get(AUTHOR) || '';
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = form.title.value.trim(), author = form.author.value.trim();
    if (!title || !author) return toast('배치 이름과 올린 사람을 적어주세요');
    save.disabled = true;
    try {
      const uid = (auth.currentUser ?? (await signInAnonymously(auth)).user).uid;
      await addDoc(layouts, { title, author, data: serialize(), uid, at: serverTimestamp() });
      store.set(AUTHOR, author); form.title.value = '';
      uploaded(title, author);
      toast('목록에 올렸습니다');
      await refresh();
    } catch (err) { toast(explain(err)); }
    save.disabled = false;
  });
  $('#board-refresh').onclick = refresh;
  refresh();
}
