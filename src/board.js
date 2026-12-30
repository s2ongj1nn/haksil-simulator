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

export function initBoard({ $, el, toast, serialize, view, uploaded, leave, viewing }) {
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
  const list = $('#board-list'), note = $('#board-note'), form = $('#board-form'), save = form.querySelector('button'), own = $('#board-mine');
  let current = null; // 지금 보고 있는 목록 항목
  const denied = (e) => !!e.code?.includes('permission-denied');
  const explain = (e) => (denied(e) ? '학생회 링크가 바뀌었거나 맞지 않습니다. 새 링크를 받아 다시 들어와 주세요.'
    : '연결하지 못했습니다. 인터넷을 확인하고 새로고침을 눌러주세요.');

  // 지금 화면에 있는 배치를 목록에서 표시하고, 올리기 버튼이 무엇을 올리는지 알려준다.
  function mark() {
    if (!viewing()) current = null;
    own.setAttribute('aria-pressed', !viewing());
    list.querySelectorAll('[data-id]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === current));
    save.textContent = viewing() ? '이 사본 올리기' : '내 배치 올리기';
  }

  function row(d) {
    const { title, author, data, uid, at } = d.data(), isMine = uid === auth.currentUser?.uid;
    const date = at.toDate().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
    const open = el('button', { type: 'button', onclick: () => {
      let raw = null;
      try { raw = JSON.parse(data); } catch { /* 아래에서 안내 */ }
      const before = current;
      current = d.id;
      const ok = view(raw, title, isMine ? `내가 올린 '${title}'의 사본` : `${author} 님의 '${title}' 사본`);
      if (!ok) { current = before; mark(); }
      if (ok === false) toast('이 배치는 열 수 없습니다');
    } }, el('span', { textContent: title }), el('small', { textContent: `${isMine ? `${author} (나)` : author} · ${date}` }));
    open.dataset.id = d.id;
    const li = el('li', {}, open);
    if (isMine) {
      li.append(el('button', { type: 'button', className: 'danger', textContent: '삭제', ariaLabel: `${title} 삭제`, onclick: async () => {
        if (!confirm(`목록에서 '${title}' 배치를 지울까요? 다른 사람도 볼 수 없게 되고, 되돌릴 수 없습니다.`)) return;
        try { await deleteDoc(doc(layouts, d.id)); await refresh(); } catch (e) { toast(explain(e)); }
      } }));
    }
    return li;
  }

  async function refresh() {
    note.textContent = '불러오는 중…';
    try {
      await auth.authStateReady();
      const { docs } = await getDocs(query(layouts, orderBy('at', 'desc'), limit(100)));
      list.replaceChildren(...docs.map(row));
      form.hidden = $('#viewing-save').hidden = false;
      note.textContent = docs.length ? '' : '아직 올라온 배치가 없습니다. 첫 배치를 올려보세요.';
      mark();
    } catch (e) {
      note.textContent = explain(e);
      form.hidden = $('#viewing-save').hidden = denied(e); // 맞지 않는 링크로는 올릴 수도 없다
    }
  }

  form.author.value = store.get(AUTHOR) || '';
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = form.title.value.trim(), author = form.author.value.trim();
    if (!title || !author) return toast('배치 이름과 내 이름을 적어주세요');
    save.disabled = true;
    try {
      const uid = (auth.currentUser ?? (await signInAnonymously(auth)).user).uid;
      const { id } = await addDoc(layouts, { title, author, data: serialize(), uid, at: serverTimestamp() });
      store.set(AUTHOR, author); form.title.value = '';
      if (viewing()) current = id;
      uploaded(title, `내가 올린 '${title}'의 사본`);
      toast(`'${title}' 배치를 목록에 올렸습니다`);
      await refresh();
    } catch (err) { toast(explain(err)); }
    save.disabled = false;
  });
  own.onclick = () => leave(false);
  $('#board-refresh').onclick = refresh;
  refresh();
  return { mark };
}
