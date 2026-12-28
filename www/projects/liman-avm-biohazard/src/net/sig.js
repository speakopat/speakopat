// El sıkışma: 6 haneli kodla oda bulma (Speakopat'ın ortak "kafaRooms" koleksiyonu). Oyun verisi sunucudan geçmez.
// ?net=local → aynı tarayıcıdaki iki sekmeyle deneme.
import { localSig } from './rtc.js';
const T="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
export async function getSig() {
  if (new URLSearchParams(location.search).get('net') === 'local') return localSig();
  const [{ FIREBASE_CONFIG }, app, auth, fs] = await Promise.all([import(new URL('../../firebase-config.js', location.href).href), import(T + 'app.js'), import(T + 'auth.js'), import(T + 'firestore.js')]);
  const open = n => app.getApps().find(a => a.name === (n || '[DEFAULT]')) || app.initializeApp(FIREBASE_CONFIG, n);
  let a = open(), au = auth.getAuth(a); await au.authStateReady(); let me = au.currentUser;
  if (!me) { a = open('misafir'); au = auth.getAuth(a); await au.authStateReady(); me = au.currentUser || (await auth.signInAnonymously(au)).user; }
  const db = fs.getFirestore(a), room = p => fs.doc(db, 'kafaRooms', p), peer = (p, u) => fs.doc(db, 'kafaRooms', p, 'peers', u), taken = () => Object.assign(Error('taken'), { code: 'taken' });
  return {
    uid: me.uid,
    async create(p, d) { let s; try { s = await fs.getDoc(room(p)); } catch (e) { throw e.code === 'permission-denied' ? taken() : e; } if (s.exists()) throw taken(); await fs.setDoc(room(p), { ...d, host: me.uid, createdAt: fs.serverTimestamp() }); },
    async get(p) { try { const s = await fs.getDoc(room(p)); return s.exists() ? s.data() : null; } catch (e) { if (e.code === 'permission-denied') return null; throw e; } },
    remove: p => fs.deleteDoc(room(p)),
    peers: {
      join: (p, d) => fs.setDoc(peer(p, me.uid), d), answer: (p, u, answer) => fs.updateDoc(peer(p, u), { answer }), drop: (p, u) => fs.deleteDoc(peer(p, u)),
      mine: (p, cb) => fs.onSnapshot(peer(p, me.uid), s => cb(s.exists() ? s.data() : null), () => {}),
      watch: (p, cb) => fs.onSnapshot(fs.collection(db, 'kafaRooms', p, 'peers'), s => cb(s.docs.map(d => ({ uid: d.id, ...d.data() }))), () => {}),
    },
  };
}
