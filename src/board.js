// 이름 붙여 저장하고 서로 구경하는 배치 목록 (학생회 전용 링크로 들어온 사람만)
import { initializeApp } from 'firebase/app';
import { initializeAuth, browserLocalPersistence, signInAnonymously, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, collection, doc, query, orderBy, limit, getDoc, getDocs, setDoc, deleteDoc, serverTimestamp, connectFirestoreEmulator } from 'firebase/firestore/lite';
import config from './firebase-config.js';

const KEY = 'haksil-board-key';
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* 저장이 막힌 브라우저 */ } } };

// 카카오톡 같은 앱 안의 브라우저. 여기서 사파리나 크롬으로 옮겨 열 때 배치 목록이 끊기지 않게 주소의 키를 남겨 둔다.
export const INSIDE_APP = /KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\/|everytime/i.test(navigator.userAgent);
// 링크의 #k=키 를 기억하고 주소창에서는 지운다.
function readKey() {
  const m = location.hash.match(/^#k=([\w-]{20,100})$/);
  if (m) {
    store.set(KEY, m[1]);
    if (!INSIDE_APP) history.replaceState(null, '', location.pathname + location.search);
    return m[1];
  }
  return store.get(KEY);
}

// 앞뒤 공백, 이어진 공백, 대소문자만 다른 이름은 같은 이름으로 본다. 문서 이름은 firestore.rules와 같은 방식으로 만든다.
const clean = (title) => title.normalize('NFC').trim().replace(/\s+/g, ' ');
const docId = async (title) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(title.toLowerCase())))]
  .map((b) => b.toString(16).padStart(2, '0')).join('');

export function initBoard({ $, el, toast, serialize, view, showNow, resume, uploaded, current }) {
  if (!config) return;
  const key = readKey();
  if (!key) return;
  $('#board').hidden = $('#board-help').hidden = false;

  try { localStorage.removeItem('haksil-board-author'); } catch { /* 예전 버전이 기억하던 이름을 지운다 */ }
  const app = initializeApp(config), auth = initializeAuth(app, { persistence: browserLocalPersistence }), db = getFirestore(app);
  if (EMULATOR) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
  }
  const layouts = collection(db, 'boards', key, 'layouts');
  const list = $('#board-list'), note = $('#board-note'), form = $('#board-form'), save = form.querySelector('button'), again = $('#board-refresh');
  let titles = []; // 목록에 있는 배치 이름
  const denied = (e) => !!e.code?.includes('permission-denied');
  const explain = (e) => (denied(e) ? '목록에 접근할 수 없습니다. 공유받은 주소로 다시 접속해 주세요.'
    : '연결할 수 없습니다. 네트워크를 확인한 뒤 다시 시도해 주세요.');

  // 기기에만 있는 항목(현재 학실 배치, 작업 중인 배치)을 그리고, 지금 화면에 있는 배치를 표시한다.
  function mark() {
    const { id, title, edited, stash } = current();
    const item = (name, note, on, onclick) => { const b = el('button', { type: 'button', onclick }, el('span', { textContent: name }), el('small', { textContent: note })); b.setAttribute('aria-pressed', on); return el('li', {}, b); };
    const rows = [item('현재 학실 배치', '기본 배치', !edited && id === 'now', showNow)];
    if (edited) rows.push(item('작업 중인 배치', `‘${title}’에서 변경 · 이 기기에 저장됨`, true, null));
    if (stash) rows.push(item(edited ? '이전 작업' : '작업 중인 배치', `‘${stash.o.title}’에서 변경 · 이 기기에 저장됨`, false, resume));
    $('#board-here').replaceChildren(...rows);
    list.querySelectorAll('[data-id]').forEach((b) => b.setAttribute('aria-pressed', !edited && b.dataset.id === id));
  }

  function row(d) {
    const { title, data, uid, at } = d.data(), isMine = uid === auth.currentUser?.uid;
    const date = at.toDate().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
    const open = el('button', { type: 'button', onclick: () => {
      let raw = null;
      try { raw = JSON.parse(data); } catch { /* 아래에서 안내 */ }
      if (!view(raw, d.id, title)) toast('이 배치는 열 수 없습니다');
    } }, el('span', { textContent: title }), el('small', { textContent: isMine ? `${date} · 이 기기에서 올림` : date }));
    open.dataset.id = d.id;
    const li = el('li', {}, open);
    if (isMine) {
      li.append(el('button', { type: 'button', className: 'danger', textContent: '삭제', ariaLabel: `${title} 삭제`, onclick: async () => {
        if (!confirm(`'${title}' 배치를 삭제할까요? 모든 사용자의 목록에서 삭제되며 복구할 수 없습니다.`)) return;
        try { await deleteDoc(doc(layouts, d.id)); await refresh(); } catch (e) { toast(explain(e)); }
      } }));
    }
    return li;
  }

  async function refresh() {
    note.textContent = '불러오는 중'; again.classList.add('spin');
    try {
      await auth.authStateReady();
      const { docs } = await getDocs(query(layouts, orderBy('at', 'desc'), limit(100)));
      titles = docs.map((d) => d.data().title);
      list.replaceChildren(...docs.map(row));
      form.hidden = false;
      note.textContent = docs.length ? '' : '공유된 배치가 없습니다.';
      mark();
    } catch (e) {
      note.textContent = explain(e);
      form.hidden = denied(e); // 맞지 않는 링크로는 올릴 수도 없다
    }
    again.classList.remove('spin');
  }

  const used = (title) => titles.some((t) => clean(t).toLowerCase() === title.toLowerCase());
  const taken = (title) => { toast(`'${title}'은(는) 이미 사용 중인 이름입니다`); form.title.focus(); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = clean(form.title.value);
    if (!title) return toast('배치 이름을 입력해 주세요');
    if (!current().edited) return toast('변경된 내용이 없습니다. 가구를 옮긴 뒤 올려주세요');
    if (used(title)) return taken(title);
    save.disabled = true;
    try {
      const uid = (auth.currentUser ?? (await signInAnonymously(auth)).user).uid;
      const id = await docId(title), ref = doc(layouts, id);
      try {
        await setDoc(ref, { title, data: serialize(), uid, at: serverTimestamp() });
      } catch (err) { // 그사이 다른 사람이 같은 이름을 올렸는지 확인한다
        if (denied(err) && (await getDoc(ref)).exists()) { await refresh(); return taken(title); }
        throw err;
      }
      form.title.value = '';
      uploaded(id, title);
      toast(`'${title}' 배치를 목록에 올렸습니다`);
      await refresh();
    } catch (err) { toast(explain(err)); } finally { save.disabled = false; }
  });
  again.onclick = refresh;
  refresh();
  return { mark };
}
