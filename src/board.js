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

export function initBoard({ $, el, toast, serialize, view, uploaded, leave, viewing }) {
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
  const list = $('#board-list'), note = $('#board-note'), form = $('#board-form'), save = form.querySelector('button'), own = $('#board-mine'), again = $('#board-refresh');
  let current = null; // 지금 보고 있는 목록 항목
  let titles = []; // 목록에 있는 배치 이름
  const denied = (e) => !!e.code?.includes('permission-denied');
  const explain = (e) => (denied(e) ? '목록을 열 수 없습니다. 받은 주소로 다시 들어와 주세요.'
    : '연결하지 못했습니다. 인터넷을 확인하고 둥근 화살표를 눌러주세요.');

  // 지금 화면에 있는 배치를 목록에서 표시하고, 올리기 버튼이 무엇을 올리는지 알려준다.
  function mark() {
    if (!viewing()) current = null;
    own.setAttribute('aria-pressed', !viewing());
    list.querySelectorAll('[data-id]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === current));
    save.textContent = viewing() ? '이 사본 올리기' : '내 배치 올리기';
  }

  function row(d) {
    const { title, data, uid, at } = d.data(), isMine = uid === auth.currentUser?.uid;
    const date = at.toDate().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
    const open = el('button', { type: 'button', onclick: () => {
      let raw = null;
      try { raw = JSON.parse(data); } catch { /* 아래에서 안내 */ }
      const before = current;
      current = d.id;
      const ok = view(raw, title, `'${title}' 배치의 사본`);
      if (!ok) { current = before; mark(); }
      if (ok === false) toast('이 배치는 열 수 없습니다');
    } }, el('span', { textContent: title }), el('small', { textContent: isMine ? `${date} · 내가 올림` : date }));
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
    note.textContent = '불러오는 중…'; again.classList.add('spin');
    try {
      await auth.authStateReady();
      const { docs } = await getDocs(query(layouts, orderBy('at', 'desc'), limit(100)));
      titles = docs.map((d) => d.data().title);
      list.replaceChildren(...docs.map(row));
      form.hidden = $('#viewing-save').hidden = false;
      note.textContent = docs.length ? '' : '아직 올라온 배치가 없습니다. 첫 배치를 올려보세요.';
      mark();
    } catch (e) {
      note.textContent = explain(e);
      form.hidden = $('#viewing-save').hidden = denied(e); // 맞지 않는 링크로는 올릴 수도 없다
    }
    again.classList.remove('spin');
  }

  const used = (title) => titles.some((t) => clean(t).toLowerCase() === title.toLowerCase());
  const taken = (title) => { toast(`'${title}'은(는) 이미 있는 이름입니다. 다른 이름을 적어주세요`); form.title.focus(); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = clean(form.title.value);
    if (!title) return toast('배치 이름을 적어주세요');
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
      if (viewing()) current = id;
      uploaded(title, `'${title}' 배치의 사본`);
      toast(`'${title}' 배치를 목록에 올렸습니다`);
      await refresh();
    } catch (err) { toast(explain(err)); } finally { save.disabled = false; }
  });
  own.onclick = () => leave(false);
  again.onclick = refresh;
  refresh();
  // 사본을 올릴 때 권하는 이름: 아직 없는 '○○ 수정안', '○○ 수정안 2' …
  const suggest = (title) => {
    const base = `${title.slice(0, 23).trim()} 수정안`;
    let name = base;
    for (let n = 2; used(name); n++) name = `${base} ${n}`;
    return name;
  };
  return { mark, suggest };
}
