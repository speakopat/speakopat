// Speakopat English: class features (accounts, rankings, class goals, chat, messages, live game).
// Needs firebase-config.js with the project's web config. Without it the app runs offline as before.
import { createSchool } from './school.js';
import { createSchoolLive } from './school-live.js';
import { createJourneyLive } from './journey-live.js';
import { createTeacherResources } from './teacher-resources.js';
import { createTeacherPanel, addAnswer, cleanProgress } from './teacher-panel.js';
import { createChatSafety, ACCEPT_TEXT } from './chat-safety.js';
import { createAccountDelete } from './account-delete.js';
import { FIREBASE_CONFIG } from './firebase-config.js';

const A = window.SPKAPP;
const { esc, notify, store, shuffle, U, PK, CLASSES } = A;
const CLS = CLASSES.map(n => ({ id: n.replace('/', ''), name: n })); // 9A, 10A, 11A, 11B
const clsName = id => (CLS.find(c => c.id === id) || { name: id || '' }).name;
const ROUTES = ['hesapsil','tresources','jlive','slive','account','school', 'login', 'class', 'rank', 'chat', 'dm', 'live', 'teacher', 'media', 'profile', 'classstory'];
const ready = !!(FIREBASE_CONFIG && FIREBASE_CONFIG.apiKey);

let authReady = false, fb = null, me = null, profile = null, schoolProfile = null, schoolOff = null, family = null, isAdmin = false, unsub = [];
const school = createSchool(() => ({fb, me}));
const schoolLive=createSchoolLive({context:()=>({fb,me}),esc,units:U});
const journeyLive=createJourneyLive({context:()=>({fb,me}),esc,store});
const teacherPanel=createTeacherPanel({esc,store});
const teacherResources=createTeacherResources({context:()=>({fb,me,isAdmin}),esc});
const safety=createChatSafety({context:()=>({fb,me}),store,esc});
const accountDelete=createAccountDelete({context:()=>({fb,me,isAdmin,schoolProfile,classes:CLS.map(c=>c.id)}),esc,forgetTodo:id=>A.todo?.forget(id),clearDevice:()=>{window.SPKOYUN?.sil?.();for(const k of Object.keys(localStorage))if(/^(spk[._-]|d105_|doga_|kafa_)/.test(k))localStorage.removeItem(k);A.todo?.forget()}});
const S = { tclass: store.get('tclass', '9A'), chatCls: null, dmWith: null, game: null, pin: null };

function weekId(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return t.getUTCFullYear() + '-W' + String(Math.ceil(((t - y) / 864e5 + 1) / 7)).padStart(2, '0');
}
const BAD = /\b(fuck|shit|bitch|asshole|dick|bastard|amk|aq|siktir|orospu|piç|yarrak|göt|salak|aptal|gerizekal[ıi])\b/i;
const clean = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 300);
const emailFor = u => u.toLowerCase().replace(/[^a-z0-9._-]/g, '') + '@students.speakopat.app';
const clear = () => { unsub.forEach(f => { try { f() } catch (e) { } }); unsub = []; };
const el = id => document.getElementById(id);
const fmtT = ts => { try { const d = ts?.toDate ? ts.toDate() : new Date(ts); return d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + ' ' + d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }) } catch (e) { return '' } };

async function boot() {
  if (!ready) return;
  const [app, auth, fs] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js'),
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js')]);
  const fapp = app.initializeApp(FIREBASE_CONFIG);
  fb = { ...auth, ...fs, auth: auth.getAuth(fapp), db: fs.initializeFirestore(fapp, { localCache: fs.persistentLocalCache() }) };
  try {
    const dir = await fb.getDocs(fb.collection(fb.db, 'classDirectory'));
    dir.forEach(d => { const name = String(d.data().name || '').slice(0, 60);
      if (/^C[A-F0-9]{12}$/.test(d.id) && name && !CLS.some(c => c.id === d.id)) { CLS.push({ id: d.id, name }); CLASSES.push(name); }
    });
  } catch (e) { }
  fb.onAuthStateChanged(fb.auth, async u => {
    schoolOff?.(); schoolOff=null;
    authReady = true; me = u; profile = null; schoolProfile = null; family = null; isAdmin = false;
    document.dispatchEvent(new Event("spk-auth-changed"));
    document.dispatchEvent(new Event("spk-auth-changed"));
    if (u) {
      try { isAdmin = (await fb.getDoc(fb.doc(fb.db, 'admins', u.uid))).exists() } catch (e) { }
      try { const s = await fb.getDoc(fb.doc(fb.db, 'users', u.uid)); profile = s.exists() ? s.data() : null } catch (e) { }
      try { const s = await fb.getDoc(fb.doc(fb.db, 'schoolProfiles', u.uid)); schoolProfile = s.exists() ? s.data() : null; } catch (e) {}
      schoolOff=fb.onSnapshot(fb.doc(fb.db,'schoolProfiles',u.uid),s=>{
        const before=JSON.stringify(schoolProfile);schoolProfile=s.exists()?s.data():null;
        if(before!==JSON.stringify(schoolProfile)&&/^(#class|#live|#teacher|#slive)$/.test(location.hash))A.route();
      },()=>{});
      if (!profile && !isAdmin) { try { const f = await fb.getDoc(fb.doc(fb.db,'families',u.uid)); family = f.exists()?f.data():null; } catch (e) {} }
      if (profile) unsub.push(fb.onSnapshot(fb.doc(fb.db, 'users', u.uid), s => { profile = s.data() || profile }));
    }
    window.SPKCLASSOPATCLOUD = isAdmin ? schoolClassApi() : null;
    todoAccount(); badge(); loadExtra(); loadSounds(); loadWatch();
    // Writing, yazma dersleri ve Speaking çarkı hesaba bağlı değil: geç gelen giriş bilgisi dönen çarkı ya da açık örneği silmesin
    if (!/^#(write$|writing-|speak$|speak-|lgs|exam|drama-maker|activities|todo|pomodoro|advisor)/.test(location.hash)) A.route();
  });
}

/* To-do list: kişinin yalnızca kendi okuyup yazabildiği belge (todoLists/{uid}) */
function todoAccount() {
  if (!A.todo) return; const u = me; if (!u) return A.todo.account(null);
  const ref = fb.doc(fb.db, 'todoLists', u.uid), mail = String(u.email || ''), data = s => s.exists() ? s.data().data : null;
  A.todo.account({ uid: u.uid, mail, name: profile?.name || u.displayName || mail.split('@')[0] }, {
    read: async () => data(await fb.getDocFromServer(ref)),
    listen: (ok, no) => fb.onSnapshot(ref, s => ok(data(s), s.metadata.fromCache), no),
    save: fn => fb.runTransaction(fb.db, async t => { const next = fn(data(await t.get(ref))); if (next != null) t.set(ref, { data: next, updatedAt: fb.serverTimestamp() }); return next; })
  });
}
/* class sounds: the teacher uploads them once (content/sound_*), every signed-in student's device gets them as its default */
let soundsLoaded = false; const classSnd = {};
async function loadSounds() {
  if (soundsLoaded || !me || !(isAdmin || profile?.approved)) return; soundsLoaded = true;
  const seen = A.store.get('classSnd', {});
  for (const k of ['song', 'notif', 'fail']) {
    try { const s = await fb.getDoc(fb.doc(fb.db, 'content', 'sound_' + k));
      if (!s.exists()) { classSnd[k] = ''; if (seen[k]) { await A.songPut(null, 'class_' + k); delete seen[k] } continue }
      const d = s.data(); classSnd[k] = d.name || 'sound';
      if (seen[k] !== d.v) { const bin = atob(d.data || ''), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
        await A.songPut(new Blob([u8], { type: /^audio\//.test(d.type) ? d.type : 'audio/mpeg' }), 'class_' + k); seen[k] = d.v }
    } catch (e) { soundsLoaded = false }
  }
  A.store.set('classSnd', seen); await A.loadSounds();
}
/* Watch & Listen: videos and transcripts/lyrics the teacher adds for all classes (content/watch_custom, content/watch_trans) */
let watchLoaded = false;
async function loadWatch() {
  const W = window.SPKW; if (!W || watchLoaded || !me || !(isAdmin || profile?.approved)) return; watchLoaded = true;
  W.teacher = !!isAdmin; let trans = {};
  if (isAdmin) {
    W.save = items => fb.setDoc(fb.doc(fb.db, 'content', 'watch_custom'), { items: JSON.parse(JSON.stringify(items)), updatedAt: fb.serverTimestamp() });
    W.saveTrans = async (id, text) => { trans[id] = String(text).slice(0, 20000); await fb.setDoc(fb.doc(fb.db, 'content', 'watch_trans'), { map: trans, updatedAt: fb.serverTimestamp() }); W.trans = trans };
  }
  try {
    const [a, b] = await Promise.all([fb.getDoc(fb.doc(fb.db, 'content', 'watch_custom')), fb.getDoc(fb.doc(fb.db, 'content', 'watch_trans'))]);
    trans = b.exists() ? (b.data().map || {}) : {};
    W.setClass(a.exists() ? (a.data().items || []).filter(x => x && x.id && x.title) : [], trans);
  } catch (e) { watchLoaded = false }
}
let extraLoaded = false;
async function loadExtra() {
  if (window.SPKLANG === 'en' && window.SPKBANK) return; // İngilizce sorular artık speaking-bank içinde, seviyeleri gözden geçirildi
  if (extraLoaded || !me || !(isAdmin || profile?.approved)) return;
  try { const s = await fb.getDoc(fb.doc(fb.db, 'content', 'speaking500')); if (!s.exists()) return; extraLoaded = true;
    const have = new Set(SPK.speaking.map(x => x.q)); (s.data().items || []).forEach(x => { if (x && x.q && !have.has(x.q)) SPK.speaking.push({ u: String(x.u), t: String(x.t), q: String(x.q), lv: /^[ABC][12]$/.test(x.lv) ? x.lv : '', src: '500' }) });
    if ((location.hash || '').startsWith('#speak')) A.route() } catch (e) { }
}
/* ---------- hooks from the app ---------- */
let xpQueue = 0, xpT = null;
function addXP(n, info) {
  if (!fb || !me || !profile || profile.role !== 'student' || !profile.approved) return;
  xpQueue += n; clearTimeout(xpT);
  xpT = setTimeout(async () => {
    const add = xpQueue; xpQueue = 0; const wk = weekId();
    const ref = fb.doc(fb.db, 'users', me.uid);
    const data = { xpTotal: fb.increment(add), todayXP: info.today, streak: info.streak, updatedAt: fb.serverTimestamp() };
    if (profile.weekId !== wk) { data.weekId = wk; data.weekXP = add } else data.weekXP = fb.increment(add);
    try { await fb.updateDoc(ref, data) } catch (e) { console.warn(e) }
  }, 1200);
}
/* Konu ve yanlış kaydı: yalnızca onaylı sınıf öğrencisi için, öğretmen panelinde görünür (progress/{uid}) */
let prg = null, prgUid = '', prgWait = [], prgT = null, prgBusy = false;
async function saveProgress() {
  clearTimeout(prgT); prgT = null; if (prgBusy || !prgWait.length || !me || !profile?.approved) return;
  const uid = me.uid, cls = profile.cls, ref = fb.doc(fb.db, 'progress', uid); prgBusy = true; const job = prgWait; prgWait = [];
  try {
    if (!prg || prgUid !== uid) { const s = await fb.getDoc(ref); prg = cleanProgress(s.exists() ? s.data() : null); prgUid = uid; }
    const next = job.filter(x => x.uid === uid).reduce(addAnswer, prg); prg = next;
    await fb.setDoc(ref, { cls, topics: next.topics, miss: next.miss, updatedAt: fb.serverTimestamp() });
  } catch (e) { if (e?.code === 'unavailable' && prgWait.length < 200) prgWait = job.concat(prgWait); else console.warn('progress', e?.code || e); }
  prgBusy = false; if (prgWait.length && !prgT) prgT = setTimeout(saveProgress, 15000);
}
function track(t, ok, q, r) {
  if (!fb || !me || !profile || profile.role !== 'student' || !profile.approved) return;
  prgWait.push({ uid: me.uid, t, ok: !!ok, q, r, at: Date.now() }); if (!prgT) prgT = setTimeout(saveProgress, 8000);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveProgress(); });
function badge() {
  const t = document.querySelector('#tabs a[data-t="class"]');
  if (t) t.lastChild.textContent = me ? (isAdmin ? 'Teacher' : 'Class') : 'Sign in';
}

/* ---------- views ---------- */
function has(h) { return ROUTES.includes(h.split('-')[0]) }
function tab(h) { return h === 'jlive' ? 'journey' : h === 'hesapsil' ? 'account' : h === 'school' || h === 'account' ? h : 'class' }
const accountLinks = h => ['account', 'school', 'class', 'login', 'profile'].includes(h) ? `<p class="muted" style="margin-top:28px"><a href="gizlilik.html">Gizlilik politikası</a> · <a href="kullanim-kosullari.html">Kullanım koşulları</a> · <a href="#hesapsil">Hesabımı sil</a></p>` : '';
function view(h) {
  if(h==='slive')return schoolLive.view();
  if(h==='tresources')return teacherResources.view();
  if(h==='jlive')return journeyLive.view();
  if (h === 'school' || h === 'account') return school.view();
  clear();
  if (h === 'hesapsil') return accountDelete.view();
  if (!ready) return `<h1>Class features</h1><p>Sınıf özellikleri henüz bağlanmadı. Öğretmen Firebase ayarlarını ekleyince giriş, sıralama ve sohbet açılacak.</p>`;
  if (!fb) return `<p class="muted">Connecting…</p>`;
  const r = h.split('-')[0];
  if (r === 'school') return school.view();
  if (!me || r === 'login') return loginView();
  if (isAdmin && r === 'class') return teacherView();
  if (family && !isAdmin) return familyView();
  if (schoolProfile && !isAdmin && r==='live') return schoolLive.view();
  if (schoolProfile && !isAdmin && ['class','teacher'].includes(r)) {
    if (!schoolProfile.approved) return '<h1>Öğretmen onayı bekleniyor</h1><p>Öğretmenin School Tournament → Sınıf yönetimi bölümünden başvurunu onaylamalı.</p><a class="btn" href="#school">Okul hesabını aç</a>';
    return '<h1>School Tournament</h1><p>Okul hesabın sınıfına bağlı.</p><div class="row"><a class="btn" href="#school">Sınıfım</a><a class="btn" href="#slive">Live Game · PIN</a></div>';
  }
  if (!profile && !isAdmin) return `<h1>Almost there</h1><p>Hesabın var ancak henüz bir sınıfa bağlanmamış. Öğretmeninden sınıf davet kodunu alıp hesabına ekle. <a class="btn" href="#account">Sınıfa katıl</a> <button class="btn sm alt" id="signout">Sign out</button></p>`;
  if (!isAdmin && !profile.approved) return `<h1>Waiting for your teacher</h1><p>Merhaba ${esc(profile.name)}! Öğretmenin hesabını onaylayınca sıralama, sohbet ve canlı oyunlar açılacak. Bu sırada derslere ve alıştırmalara devam edebilirsin.</p><div class="row"><a class="btn" href="#learn">Keep learning</a><button class="btn alt" id="signout">Sign out</button></div>`;
  if (r === 'classstory') return classStoryView();
  if (r === 'profile') return profileView();
  if (r === 'rank') return rankView();
  if (r === 'chat') return chatView(h.split('-')[1]);
  if (r === 'dm') return dmView(h.split('-')[1]);
  if (r === 'live') return liveView();
  if (r === 'media') return mediaView(h.slice(6));
  if (r === 'teacher' && isAdmin) return teacherView();
  return classView();
}

function loginView() {
  const mode = S.loginMode || 'join';
  const tabs = `<div class="row" style="margin-bottom:14px">${[['join', 'Join my class'], ['in', 'Sign in'], ['teacher', 'Teacher'], ['family', 'Family']].map(([k, l]) => `<button class="btn sm ${mode === k ? '' : 'alt'}" data-lm="${k}">${l}</button>`).join('')}</div>`;
  let form;
  if (mode === 'join') form = `<form id="joinf" class="qcard" style="max-width:520px">
   <p class="muted">Öğretmeninin verdiği sınıf kodunu kullan. Gerçek soyadını yazma: adın ve soyadının baş harfi yeterli (ör. Ozan K.).</p>
   <label>Name<br><input class="namein" id="jname" maxlength="24" required placeholder="Ozan K."></label>
   <label>Class<br><select id="jcls">${CLS.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
   <label>Class code<br><input class="namein" id="jcode" maxlength="12" required autocomplete="off"></label>
   <label>Username<br><input class="namein" id="juser" maxlength="20" required autocomplete="username" placeholder="ozank9a"></label>
   <label>PIN (6 digits)<br><input class="namein" id="jpin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required autocomplete="new-password"></label>
   <p><label><input type="checkbox" id="jterms" required> ${ACCEPT_TEXT}</label></p>
   <div class="row" style="margin-top:12px"><button class="btn">Join</button><span id="lmsg" class="muted"></span></div></form>`;
  else if (mode === 'in') form = `<form id="inf" class="qcard" style="max-width:520px">
   <label>Username<br><input class="namein" id="iuser" required autocomplete="username"></label>
   <label>PIN<br><input class="namein" id="ipin" type="password" inputmode="numeric" maxlength="6" required autocomplete="current-password"></label>
   <div class="row" style="margin-top:12px"><button class="btn">Sign in</button><span id="lmsg" class="muted"></span></div></form>`;
  else form = `<form id="tf" class="qcard" style="max-width:520px">
   <label>Account email<br><input class="namein" id="temail" type="email" required autocomplete="email"></label>
   <label>Password<br><input class="namein" id="tpass" type="password" minlength="8" required autocomplete="current-password"></label>
   <div class="row" style="margin-top:12px"><button class="btn" data-tm="in">Sign in</button>${mode === 'family' ? '' : '<button class="btn alt" data-tm="up">Create teacher account</button>'}<span id="lmsg" class="muted"></span></div>${mode === 'family' ? '' : '<p class="muted">Öğretmen hesabı açarak <a href="kullanim-kosullari.html">kullanım koşullarını</a> kabul edersin.</p>'}</form>`;
  return `<h1>${me ? 'Account' : 'Join Speakopat'}</h1>${me ? `<p>Signed in. <button class="btn sm alt" id="signout">Sign out</button></p>` : tabs + form}`;
}

function rowHtml(u, i, mine) {
  return `<div class="row1" style="${mine ? 'background:color-mix(in srgb,var(--sun) 35%,transparent);border-radius:10px;padding:2px 6px' : ''}"><b>${i + 1}. ${esc(u.name)}${mine ? ' (you)' : ''}</b><div class="bb" style="--c:${i === 0 ? '#ffd23f' : i === 1 ? '#c0c4d6' : i === 2 ? '#d99058' : 'var(--blue)'};width:${u.pct}%"></div><span style="font:800 18px 'Baloo 2';white-space:nowrap">${u.weekXP || 0} XP</span></div>`;
}
function schoolClassApi() {
  const guard = () => { if (!fb || !isAdmin || !me) throw Error('Öğretmen girişi gerekli.'); };
  const hex = n => [...crypto.getRandomValues(new Uint8Array(n))].map(v => v.toString(16).padStart(2,'0')).join('').toUpperCase();
  return {
    find: name => CLS.find(c => c.name.toLocaleLowerCase('tr') === String(name).toLocaleLowerCase('tr')),
    async createClass(name) {
      guard(); name = clean(name).slice(0,60); if (!name) throw Error('Sınıf adı gerekli.');
      if (CLS.some(c => c.name.toLocaleLowerCase('tr') === name.toLocaleLowerCase('tr'))) throw Error('Bu sınıf zaten var.');
      const id = 'C' + hex(6), code = hex(4), batch = fb.writeBatch(fb.db);
      batch.set(fb.doc(fb.db,'classes',id), {name,code,weeklyGoal:3000,chatOpen:true});
      batch.set(fb.doc(fb.db,'classDirectory',id), {name}); batch.set(fb.doc(fb.db,'classJoinCodes',code),{classId:id}); await batch.commit();
      CLS.push({id,name}); CLASSES.push(name); return {id,code};
    },
    async roster(id) { guard(); const q = await fb.getDocs(fb.query(fb.collection(fb.db,'users'),fb.where('cls','==',id)));
      return q.docs.filter(d => d.data().approved && d.data().role === 'student').map(d => ({uid:d.id,name:d.data().name,avatar:SPKAVATAR.valid(d.data().avatar)?d.data().avatar:''})); },
    async getBoard(id) { guard(); const d = await fb.getDoc(fb.doc(fb.db,'classBoards',id)); return d.exists()?{board:d.data().board,rev:d.data().rev}:{board:null,rev:0}; },
    async putBoard(id, board, rev) {
      guard(); const ref = fb.doc(fb.db,'classBoards',id);
      const copy = JSON.parse(JSON.stringify(board)); copy.students.forEach(s => { if (s.avatar?.startsWith('data:')) s.avatar = ''; });
      copy.drawn = []; copy.cloudId = id;
      return fb.runTransaction(fb.db, async tx => { const old = await tx.get(ref), current = old.exists()?old.data().rev:0;
        if (current !== rev) throw Error('Başka bir cihaz kaydı değiştirdi. Okul kaydını yeniden yükle.');
        tx.set(ref,{board:copy,rev:current+1,updatedAt:fb.serverTimestamp()}); return current+1; });
    },
    async createFamily(cls, student, email, password) {
      guard(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || password.length < 8) throw Error('Geçerli e-posta ve en az 8 karakterli parola gir.');
      const mod = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js');
      const secondary = mod.initializeApp(FIREBASE_CONFIG,'family-'+hex(8)), auth = fb.getAuth(secondary);
      try {
        await fb.setPersistence(auth,fb.inMemoryPersistence);
        const cred = await fb.createUserWithEmailAndPassword(auth,email,password);
        try { await fb.setDoc(fb.doc(fb.db,'families',cred.user.uid),{cls,studentId:student.id,studentName:student.name,email}); }
        catch(e) { await cred.user.delete().catch(()=>{}); throw e; }
        return cred.user.uid;
      } finally { await mod.deleteApp(secondary).catch(()=>{}); }
    },
    async families(cls) { guard(); const s=await fb.getDocs(fb.query(fb.collection(fb.db,'families'),fb.where('cls','==',cls)));return s.docs.map(d=>({uid:d.id,...d.data()})); },
    async familyReport(uid, student, attendance) { guard(); await fb.setDoc(fb.doc(fb.db,'familyReports',uid),{name:student.name,points:student.points,attendance:attendance||'unmarked',updatedAt:fb.serverTimestamp()}); },
    async familyMessages(uid) { guard();const s=await fb.getDocs(fb.collection(fb.db,'familyThreads',uid,'messages'));return s.docs.map(d=>d.data()).sort((a,b)=>(a.at?.seconds||0)-(b.at?.seconds||0)); },
    async familyMessage(uid,text) { guard(); await fb.addDoc(fb.collection(fb.db,'familyThreads',uid,'messages'),{text:clean(text).slice(0,500),teacher:true,at:fb.serverTimestamp()}); },
    async publish(id, post) { guard(); await fb.setDoc(fb.doc(fb.db,'classStories',id,'posts',post.id),{text:post.text,at:post.at}); },
    async unpublish(id, postId) { guard(); await fb.deleteDoc(fb.doc(fb.db,'classStories',id,'posts',postId)); }
  };
}
function familyView() {
  return '<h1>Family dashboard</h1><p>'+esc(family.studentName)+' · '+esc(clsName(family.cls))+'</p>'+
    '<div id="family-report" class="qcard">Loading…</div><h2>Class story</h2><div id="story-list" class="qcard">Loading…</div>'+
    '<h2>Teacher messages</h2><div id="family-messages" class="qcard"></div><form id="family-send" class="row"><input id="family-text" class="namein" maxlength="500" required><button class="btn">Send</button></form><p id="family-error" role="status"></p><button class="btn alt" id="signout">Sign out</button>';
}
function bindFamily() {
  const uid=me.uid;
  unsub.push(fb.onSnapshot(fb.doc(fb.db,'familyReports',uid),s=>{const x=s.data(),box=el('family-report');if(box)box.innerHTML=x?'<h2>'+esc(x.name)+'</h2><p>Puan: '+esc(x.points)+'</p><p>Son yoklama: '+esc(x.attendance||'—')+'</p>':'Öğretmen henüz rapor paylaşmadı.';}));
  bindClassStory(family.cls);
  unsub.push(fb.onSnapshot(fb.collection(fb.db,'familyThreads',uid,'messages'),s=>{const box=el('family-messages');if(box)box.innerHTML=s.docs.map(d=>d.data()).sort((a,b)=>(a.at?.seconds||0)-(b.at?.seconds||0)).map(m=>'<p><b>'+(m.teacher?'Teacher':'Family')+'</b> · '+esc(m.text)+'</p>').join('')||'Mesaj yok.';}));
  const f=el('family-send');if(f)f.onsubmit=async e=>{e.preventDefault();const text=clean(el('family-text').value);if(!text)return;
    try{await fb.addDoc(fb.collection(fb.db,'familyThreads',uid,'messages'),{text,teacher:false,at:fb.serverTimestamp()});el('family-text').value='';}
    catch(err){el('family-error').textContent=err.code||err.message;}};
}
function classStoryView() {
  return '<a class="crumb" href="#class">‹ My class</a><h1>Class story</h1><div id="story-list" class="qcard">Loading…</div>';
}
function bindClassStory(familyClass) {
  const cls = familyClass || (isAdmin ? S.tclass : profile?.cls), box = el('story-list'); if (!cls || !box) return;
  unsub.push(fb.onSnapshot(fb.collection(fb.db,'classStories',cls,'posts'), snap => {
    const rows = snap.docs.map(d=>d.data()).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
    box.innerHTML = rows.map(p=>'<p><small>'+esc(String(p.at).slice(0,10))+'</small><br>'+esc(p.text)+'</p>').join('') || '<p>Henüz duyuru yok.</p>';
  }, err => { box.textContent = 'Yüklenemedi: ' + (err.code || err.message); }));
}
let avatarDraft = null;
function profileView() {
  avatarDraft = SPKAVATAR.valid(profile?.avatar) ? profile.avatar : '';
  return `<a class="crumb" href="#class">‹ My class</a><h1>My profile</h1>
  <div class="qcard"><div id="avatar-preview">${SPKAVATAR.html(avatarDraft, profile?.name, 80)} <b>${esc(profile?.name || '')}</b></div>
  <p class="muted">Fotoğrafını veya bir simgeyi seç. Onaylı sınıf üyeleri ve öğretmenin canlı oyunlarda görebilir. Fotoğraf isteğe bağlıdır.</p>
  <div class="row">${Object.entries(SPKAVATAR.presets).map(([k,v]) => `<button class="btn alt" type="button" data-avatar="${k}" aria-label="${k}">${v}</button>`).join('')}</div>
  <p><label>Fotoğraf yükle (JPG, PNG, WebP, en fazla 5 MB)<br><input id="avatar-file" type="file" accept="image/jpeg,image/png,image/webp"></label></p>
  <div class="row"><button class="btn" id="avatar-save">Save profile picture</button><button class="btn alt" id="avatar-clear">Remove picture</button></div><p id="avatar-msg" class="muted" role="status"></p></div>`;
}
function bindProfile() {
  const preview = () => { el('avatar-preview').innerHTML = SPKAVATAR.html(avatarDraft, profile?.name, 80) + ' <b>' + esc(profile?.name || '') + '</b>'; };
  const msg = t => { el('avatar-msg').textContent = t; };
  document.querySelectorAll('[data-avatar]').forEach(b => b.onclick = () => { avatarDraft = 'preset:' + b.dataset.avatar; preview(); msg('Save to apply.'); });
  el('avatar-clear').onclick = () => { avatarDraft = ''; preview(); msg('Save to remove.'); };
  el('avatar-file').onchange = async e => { try { avatarDraft = await SPKAVATAR.resize(e.target.files[0]); preview(); msg('Save to apply.'); } catch (err) { msg(err.message); } };
  el('avatar-save').onclick = async () => { const b = el('avatar-save'); b.disabled = true; try {
    if (/^data:/.test(avatarDraft || '')) { await safety.load(); if (!safety.accepted()) { el('avatar-msg').innerHTML = `Fotoğraf yüklemeden önce: <label><input type="checkbox" id="avatar-terms"> ${ACCEPT_TEXT}</label>`; el('avatar-terms').onchange = async e => { if (e.target.checked) { await safety.accept(); el('avatar-save')?.click() } }; return } }
    await fb.updateDoc(fb.doc(fb.db, 'users', me.uid), { avatar: avatarDraft || '', updatedAt: fb.serverTimestamp() });
    msg('Profile picture saved.');
  } catch (err) { msg('Kaydedilemedi: ' + (err.code || err.message)); } finally { b.disabled = false; } };
}
function classView() {
  const c = profile.cls;
  return `<h1>${esc(clsName(c))}</h1><p class="muted">Merhaba ${esc(profile.name)}! Bu haftaki XP'n: <b>${profile.weekId === weekId() ? profile.weekXP || 0 : 0}</b> · Toplam: <b>${profile.xpTotal || 0}</b></p><p class="muted">Öğretmenin, sana yardım edebilmek için konu başarını ve son yanlışlarını görebilir.</p>
  <div class="grid">
   <a class="card" href="#classstory"><b>Class story</b><div class="muted">Sınıf duyuruları</div></a>
     <a class="card" href="#profile"><b>My profile</b><div class="muted">Profil fotoğrafını seç</div></a>
     <a class="card" href="#rank"><b>Rankings</b><div class="muted">Sınıfında ve okulda kaçıncısın?</div></a>
   <a class="card" href="#chat"><b>Class chat</b><div class="muted">Sınıf arkadaşlarınla İngilizce konuş</div></a>
   <a class="card" href="#dm"><b>Message my teacher</b><div class="muted">Sadece öğretmeninle</div></a>
   <a class="card" href="#live"><b>Live game</b><div class="muted">Öğretmenin PIN'i verince katıl</div></a>
   <a class="card" href="#media"><b>Videos & songs</b><div class="muted">Dinle, izle, söyle</div></a>
  </div>
  <div class="sec"><h2>Class goal this week</h2><div id="cgoal" class="muted">Loading…</div></div>
  <div class="sec"><h2>Class vs class</h2><div id="cvc" class="muted">Loading…</div></div>
  <div class="sec"><h2>Top of ${esc(clsName(c))}</h2><div id="ctop" class="board muted">Loading…</div></div>
  <button class="btn sm alt" id="signout">Sign out</button>`;
}
function rankView() {
  return `<a class="crumb" href="#class">‹ My class</a><h1>Rankings</h1><p class="muted">Haftalık XP sıralaması her pazartesi sıfırlanır. Her gün biraz çalışarak zirveye çık!</p>
  <div class="row" style="margin-bottom:12px">${[['cls', 'My class'], ['all', 'Whole school']].map(([k, l]) => `<button class="btn sm ${(S.rk || 'cls') === k ? '' : 'alt'}" data-rk="${k}">${l}</button>`).join('')}</div>
  <div id="rlist" class="board muted">Loading…</div>`;
}
function chatView(cid) {
  const c = isAdmin ? (cid || S.chatCls || S.tclass) : profile.cls; S.chatCls = c;
  return `<a class="crumb" href="${isAdmin ? '#teacher' : '#class'}">‹ Back</a><h1>${esc(clsName(c))} chat</h1>
  ${isAdmin ? `<div class="row" style="margin-bottom:10px">${CLS.map(x => `<a class="btn sm ${x.id === c ? '' : 'alt'}" href="#chat-${x.id}">${x.name}</a>`).join('')}</div>` : ''}
  <p class="muted">Kurallar: İngilizce yazmaya çalış, kibar ol, kişisel bilgi (telefon, adres, şifre) paylaşma. Öğretmenin tüm mesajları görebilir.</p>
  <div id="msgs" class="qcard" style="max-height:60vh;overflow:auto;display:grid;gap:8px"><span class="muted">Loading…</span></div>
  <form id="chatf" class="row" style="margin-top:10px"><input class="namein" id="chatin" maxlength="300" autocomplete="off" placeholder="Write in English…" style="flex:1"><button class="btn">Send</button></form><div id="chatmsg" class="muted" role="status"></div><div id="blockbox"></div>`;
}
function dmView(sid) {
  if (isAdmin && !sid) return `<a class="crumb" href="#teacher">‹ Teacher</a><h1>Messages</h1><div id="dmlist" class="muted">Loading…</div>`;
  const who = isAdmin ? sid : me.uid; S.dmWith = who;
  return `<a class="crumb" href="${isAdmin ? '#dm' : '#class'}">‹ Back</a><h1>${isAdmin ? 'Message' : 'Message my teacher'}</h1>
  <div id="msgs" class="qcard" style="max-height:60vh;overflow:auto;display:grid;gap:8px"><span class="muted">Loading…</span></div>
  <form id="dmf" class="row" style="margin-top:10px"><input class="namein" id="dmin" maxlength="500" autocomplete="off" style="flex:1"><button class="btn">Send</button></form>`;
}

/* ---------- teacher ---------- */
function teacherView() {
  const c = S.tclass;
  return `<h1>Teacher panel</h1><p class="muted">Your user id: <code>${esc(me.uid)}</code></p>
  <div class="row" style="margin-bottom:12px">${CLS.map(x => `<button class="btn sm ${x.id === c ? '' : 'alt'}" data-tc="${x.id}">${x.name}</button>`).join('')}</div>
  <div class="grid">
   <a class="card" href="#tresources"><b>Özel kaynaklar</b><div class="muted">Excellence Grade 11 PDF</div></a>
   <a class="card" href="#classopat"><b>Classopat</b><div class="muted">Puanlar, yoklama, gruplar ve sınıf araçları</div></a>
   <a class="card" href="#live"><b>Start a live game</b><div class="muted">Öğrenciler kendi telefonlarından katılır</div></a>
   <a class="card" href="#battle"><b>Team Battle</b><div class="muted">Projeksiyonda takım oyunu</div></a>
   <a class="card" href="#chat-${c}"><b>${clsName(c)} chat</b><div class="muted">Oku, gizle, sustur</div></a>
   <a class="card" href="#dm"><b>Messages</b><div class="muted">Öğrencilerden gelenler</div></a>
   <a class="card" href="#rank"><b>Rankings</b><div class="muted">Sınıf ve okul</div></a>
   <a class="card" href="#media"><b>Videos & songs</b><div class="muted">Klip ve şarkı etkinlikleri ekle</div></a>
  </div>
  ${teacherPanel.view()}
  <div class="sec qcard"><h2>${clsName(c)} settings</h2><div id="tset" class="muted">Loading…</div></div>
  <div class="sec"><h2>Waiting for approval</h2><div id="tpend" class="muted">Loading…</div></div>
  <div class="sec"><h2>Reports</h2><div id="trep" class="muted">Loading…</div><h3 style="margin:18px 0 8px">Game chat · Oyun sohbeti</h3><div id="tgrep" class="muted">Loading…</div></div>
  <div class="sec qcard"><h2>Speaking question bank</h2><p class="muted">500 soruluk kitaptaki soruları sadece onaylı öğrencilerin görmesi için buradan bir kez yükle (speaking-questions-500.json).</p><div class="row"><label class="btn sm" for="qimp">Import question file</label><input id="qimp" type="file" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"><span id="qimpmsg" class="muted">${extraLoaded ? 'Question bank is loaded.' : ''}</span></div></div>
  <div class="sec qcard"><h2>Class sounds</h2><p class="muted">Buraya bir kez yüklediğin sesler tüm öğrencilerin cihazında otomatik çalar (sadece giriş yapan onaylı öğrenciler). Öğrenci kendi Me sayfasında başka bir ses seçerse onunki çalar.</p>
   ${[['song', 'Daily goal song (Mission Passed)'], ['notif', 'Correct answer & notification sound'], ['fail', 'Wrong answer sound']].map(([k, l]) => `<div class="row" style="margin:6px 0"><b style="min-width:260px">${l}</b><label class="btn sm" for="csnd-${k}">Upload file</label><input id="csnd-${k}" data-csnd="${k}" type="file" accept="audio/*" style="position:absolute;opacity:0;width:1px;height:1px"><button class="btn sm alt" data-csdel="${k}">Remove</button><span id="csmsg-${k}" class="muted">${classSnd[k] ? 'Set: ' + esc(classSnd[k]) : 'Not set (built-in sound)'}</span></div>`).join('')}</div>
  <button class="btn sm alt" id="signout">Sign out</button>`;
}

/* ---------- live game (students on their phones) ---------- */
function liveView() {
  if (isAdmin) return hostView();
  if (!S.pin) return `<a class="crumb" href="#class">‹ My class</a><h1>Live game</h1><form id="pinf" onsubmit="return false" class="qcard" style="max-width:420px"><label>Game PIN<br><input class="namein" id="pinin" inputmode="numeric" maxlength="6" autocomplete="off" style="font-size:28px;letter-spacing:.2em"></label><div class="row" style="margin-top:12px"><button class="btn">Join</button><span id="pmsg" class="muted"></span></div></form>`;
  return `<h1>Live game</h1><div id="play" class="quiz"><p class="muted">Waiting for the teacher to start…</p></div>`;
}
function hostView() {
  if (!S.game) {
    const K = window.SPK || {}, LU = K.ling || [], V = K.vocab || [], W = K.watch || [], LV = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const cb = (v, label, extra) => `<label class="lsrc"><input type="checkbox" name="hsrc" value="${esc(v)}"> ${label}${extra ? ` <span class="muted">${extra}</span>` : ''}</label>`;
    const grp = (title, inner, open) => `<details class="lgrp" ${open ? 'open' : ''}><summary><b>${title}</b> <button type="button" class="btn sm alt" data-all>all</button></summary><div class="lgrid">${inner}</div></details>`;
    const unitBlock = u => `<div class="lunit"><b>${esc((u.ling ? '' : 'Unit ') + u.n + ': ' + u.title)}</b>${cb('u:' + u.id, 'Whole unit')}${u.topics.map(t => cb('t:' + t.id, esc(t.title), t.lv || '')).join('')}</div>`;
    const lit = LU.filter(u => u.lit), exam = LU.filter(u => u.exam), other = LU.filter(u => !u.lit && !u.exam);
    return `<a class="crumb" href="#teacher">‹ Teacher</a><h1>Live game</h1><p class="muted">Canlı bilgi yarışması: konuları, becerileri ve soru tiplerini seç, oyunu kur. Öğrenciler kendi telefonlarından <b>Class → Live game</b> sayfasına PIN girerek katılır. Birden fazla sınıf seçersen sınıflar birbirine karşı yarışır.</p>
    <form id="hostf" onsubmit="return false" class="qcard" style="max-width:980px">
     <h2 style="margin-top:0">1. Topics & skills</h2><p class="muted">İstediğin kadar seç; sorular hepsinden karışık gelir.</p>
     ${grp('🎮 Game packs', PK.map(p => cb('p:' + p.id, esc(p.title), p.cefr || p.lv || '')).join(''), true)}
     ${grp('📘 Grammar (Excellence units)', U.filter(u => u.topics.some(t => t.q.length)).map(unitBlock).join(''))}
     ${grp('🔤 Vocabulary', V.map(L => cb('v:' + (L.k || 'c-' + L.lv), esc(L.exam || '') + ' · ' + esc(L.lv || ''), L.sets.reduce((a, s) => a + s.w.length, 0) + ' words')).join(''))}
     ${grp('🎧 Listening: videos & songs', LV.filter(l => W.some(w => w.lv === l)).map(l => cb('w:' + l, 'Watch & Listen ' + l, W.filter(w => w.lv === l).length + ' videos')).join(''))}
     ${other.length ? grp('🗣 Sounds, pronunciation & linguistics', other.map(unitBlock).join('')) : ''}
     ${lit.length ? grp('📚 Literature', lit.map(unitBlock).join('')) : ''}
     ${exam.length ? grp('🎓 Exams (YDS, YDT, Cambridge, IELTS)', exam.map(unitBlock).join('')) : ''}
     ${window.GEN ? grp('♾ Endless (new questions every game)', GEN.cats.filter(c => !/^i?vs:(?!all)/.test(c.id)).map(c => cb('g:' + c.id, esc(c.title), esc(c.grp))).join(''), true) + grp('⚖️ Tense comparisons (every pair)', GEN.cats.filter(c => /^i?vs:(?!all)/.test(c.id)).map(c => cb('g:' + c.id, esc(c.title))).join('')) : ''}
     ${grp('🗣 Speaking topics', [...new Map((K.speaking||[]).map(x=>[String(x.u)+'~'+String(x.t),x])).entries()].map(([id,x])=>cb('s:'+id,esc(x.t),esc(x.u))).join(''))}
     ${grp('🧠 Trivia Talk', (K.triviaGroups||[]).map(g=>cb('x:trivia:'+g.id,esc(g.title),g.indexes.length+' questions')).join(''))}
     ${grp('🌍 Culture & fun', cb('x:facts', 'Facts about English') + cb('x:trivia', 'Trivia (general knowledge)') + cb('x:idioms', 'Idioms & expressions TR ↔ EN') + cb('x:literal', '😂 Literal translation game'))}
     <h2>2. Level</h2><div class="row">${LV.map(l => `<label><input type="checkbox" name="hlv" value="${l}" checked> ${l}</label>`).join('')}</div>
     <h2>3. Question types</h2><div class="row"><label><input type="checkbox" name="hty" value="mc" checked> Quiz (4 answers)</label><label><input type="checkbox" name="hty" value="tf"> True or false</label><label><input type="checkbox" name="hty" value="type"> Type the answer</label></div>
     <h2>4. Mode</h2><div class="row"><label><input type="radio" name="hmode" value="classic" ${!['royale','lp','cards'].includes(store.get('hmode', '')) ? 'checked' : ''}> 🏆 Classic (points)</label><label><input type="radio" name="hmode" value="royale" ${store.get('hmode', '') === 'royale' ? 'checked' : ''}> 👑 Battle royale: yanlış cevap veren elenir, son kalan kazanır (en fazla 50 kişi)</label>
     <label><input type="radio" name="hmode" value="lp" ${store.get('hmode', '') === 'lp' ? 'checked' : ''}> ❤️ LP Duel: yanlış cevapta 1000 LP gider</label>
     <label><input type="radio" name="hmode" value="cards" ${store.get('hmode','') === 'cards' ? 'checked' : ''}> 🃏 Card Duel</label>
     <label>Card deck <select id="hcardkind"><option value="grammar" ${store.get('hcardkind','grammar')==='grammar'?'selected':''}>Grammar</option><option value="skills" ${store.get('hcardkind','grammar')==='skills'?'selected':''}>English skills</option><option value="speaking" ${store.get('hcardkind','grammar')==='speaking'?'selected':''}>Speaking</option></select></label>
     <label>Starting LP <select id="hlp"><option>2000</option><option selected>4000</option><option>8000</option></select></label></div>
     <h2>5. Classes & timing</h2><div class="row"><b>Classes</b>${CLS.map(c => `<label><input type="checkbox" name="hc" value="${c.id}" ${c.id === S.tclass ? 'checked' : ''}> ${c.name}</label>`).join('')}</div>
     <div class="row" style="margin-top:10px"><label>Rounds <select id="hn">${[5, 10, 15, 20, 30, 40, 50].map(n => `<option ${n === 10 ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>Seconds <select id="hs">${[10, 15, 20, 30, 45, 60].map(n => `<option ${n === 20 ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
     <div class="row" style="margin-top:14px"><button class="btn">Create game</button><span id="hmsg" class="muted"></span></div></form>`;
  }
  return `<div id="host"><p class="muted">Loading…</p></div>`;
}
/* Build a question pool from the chosen sources. Raw items: ['mc',q,opts,idx,why] or ['gap',q,answers,why]. */
function rawFrom(src, lvs) {
  const K = window.SPK || {}, LU = K.ling || [], F = K.fun || {}, out = [], okLv = l => !l || lvs.includes(l);
  const [k, id] = [src.slice(0, src.indexOf(':')), src.slice(src.indexOf(':') + 1)];
  const allU = U.concat(LU);
  if (k === 'p') { const p = PK.find(x => x.id === id); if (p) out.push(...p.q) }
  else if (k === 'u') { const u = allU.find(x => x.id === id); if (u) u.topics.forEach(t => okLv(t.lv) && out.push(...t.q)) }
  else if (k === 't') { for (const u of allU) for (const t of u.topics) if (t.id === id) out.push(...t.q) }
  else if (k === 's') { for(const x of K.speaking||[]) if(String(x.u)+'~'+String(x.t)===id&&x.q&&okLv(x.lv))out.push(['manual',x.q,[],null,'Discuss your answer.']); }
  else if (k === 'v') { const L = (K.vocab || []).find(x => (x.k || 'c-' + x.lv) === id); if (L) { const ws = L.sets.flatMap(s => s.w); ws.forEach(w => { const o = shuffle(ws.filter(x => x[1] !== w[1])).slice(0, 3).map(x => x[1]); const opts = shuffle([w[1], ...o]); out.push(['mc', `What does “${w[0]}” mean?`, opts, opts.indexOf(w[1]), w[2] || '']); out.push(['gap', `${w[1]} = ___ (English)`, [w[0]], w[2] || '']) }) } }
  else if (k === 'w') { (K.watch || []).filter(w => w.lv === id).forEach(w => { (w.mc || []).forEach(m => out.push(['mc', `[${w.title}] ${m[0]}`, m[1], m[2], ''])); const vs = w.vocab || []; vs.forEach(v => { const o = shuffle(vs.filter(x => x !== v)).slice(0, 3).map(x => x[1]); if (o.length < 2) return; const opts = shuffle([v[1], ...o]); out.push(['mc', `[${w.title}] “${v[0]}” means…`, opts, opts.indexOf(v[1]), '']) }) }) }
  else if (k === 'g') { if (window.GEN) out.push(...GEN.make(id, 40)) }
  else if (k === 'x') {
    if (id === 'facts') (F.facts || []).forEach(f => { const opts = shuffle([f[2], ...f[3]]); out.push(['mc', f[1], opts, opts.indexOf(f[2]), f[0]]) });
    if (id === 'trivia' || id.startsWith('trivia:')) (F.trivia || []).filter((t,i) => okLv(t[1]) && (id==='trivia'||(K.triviaGroups||[]).find(g=>g.id===id.slice(7))?.indexes.includes(i))).forEach(t => { const opts = shuffle([t[3], ...t[4]]); out.push(['mc', t[2], opts, opts.indexOf(t[3]), t[5]]) });
    if (id === 'idioms' || id === 'literal') { const I = (K.idioms || []).filter(x => okLv(x[1])); const en = x => x[3].split(' / ')[0]; I.forEach(x => { const o = shuffle(I.filter(y => y !== x && y[0] === x[0])).slice(0, 3);
      if (id === 'idioms') { const opts = shuffle([en(x), ...o.map(en)]); out.push(['mc', `English for “${x[2]}”?`, opts, opts.indexOf(en(x)), x[5]]) }
      else { const opts = shuffle([x[2], ...o.map(y => y[2])]); out.push(['mc', `😂 Word for word: ${x[4]}. Which Turkish expression?`, opts, opts.indexOf(x[2]), 'Natural English: ' + x[3]]) } }) }
  }
  return out;
}
/* Turn raw items into live questions of the chosen types. */
function toLive(raw, types, pool) {
  if (typeof raw[1] === 'string' && raw[1].includes('⁂')) raw = [raw[0], raw[1].replace('⁂', '  ▶ '), ...raw.slice(2)];
  const gapAns = pool.filter(r => r[0] === 'gap').map(r => r[2][0]);
  const ty = shuffle(types.slice());
  for (const t of ty) {
    if (raw[0] === 'mc') {
      const right = raw[2][raw[3]];
      if (t === 'mc') { const wrong = shuffle(raw[2].filter((_, i) => i !== raw[3])).slice(0, 3); const opts = shuffle([right, ...wrong]); return { kind: 'mc', text: raw[1], opts, correct: opts.indexOf(right), why: raw[4] || '' } }
      if (t === 'tf') { const show = Math.random() < .5 ? right : shuffle(raw[2].filter((_, i) => i !== raw[3]))[0]; return { kind: 'tf', text: raw[1] + ' → ' + show, opts: ['True', 'False'], correct: show === right ? 0 : 1, why: 'Answer: ' + right + (raw[4] ? '. ' + raw[4] : '') } }
      if (t === 'type' && String(right).split(/\s+/).length <= 3 && right.length <= 24) return { kind: 'type', text: raw[1], opts: [], answers: [right], why: raw[4] || '' };
    } else if (raw[0] === 'gap') {
      const right = raw[2][0];
      if (t === 'type') return { kind: 'type', text: raw[1], opts: [], answers: raw[2], why: raw[3] || '' };
      const wrong = shuffle([...new Set(gapAns.filter(a => a.toLowerCase() !== right.toLowerCase()))]).slice(0, 3);
      if (t === 'mc' && wrong.length >= 2) { const opts = shuffle([right, ...wrong]); return { kind: 'mc', text: raw[1], opts, correct: opts.indexOf(right), why: raw[3] || '' } }
      if (t === 'tf' && wrong.length) { const show = Math.random() < .5 ? right : wrong[0]; return { kind: 'tf', text: raw[1].replace(/_{3,}( _{3,})*/, show.toUpperCase()), opts: ['True', 'False'], correct: show === right ? 0 : 1, why: 'Answer: ' + right } }
    }
  }
  return null;
}
const normA = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim();
async function createGame(srcs, classes, n, secs, types, lvs, mode, lpStart = 4000, cardKind = "grammar") {
  mode = ['royale','lp','cards'].includes(mode) ? mode : 'classic'; lpStart = [2000,4000,8000].includes(lpStart) ? lpStart : 4000; store.set('hmode', mode); store.set('hcardkind',cardKind);
  const pin = String(Math.floor(100000 + Math.random() * 900000));
  if(mode==='cards' && !srcs.length) {
    srcs=cardKind==='speaking'?[...new Set((window.SPK?.speaking||[]).map(x=>'s:'+String(x.u)+'~'+String(x.t)))]:cardKind==='grammar'?U.map(u=>'u:'+u.id):['x:trivia',...(window.SPK?.vocab||[]).map(v=>'v:'+(v.k||'c-'+v.lv))];
  }
  const raw = [...new Map(srcs.flatMap(s => rawFrom(s, lvs)).map(r => [r[1], r])).values()];
  const qs = mode==='cards' && cardKind==='speaking' ? shuffle(raw).slice(0,n).map(r=>({kind:'manual',text:r[1],opts:[],why:r[4]||'Discuss your answer.'})) : [];
  if(!qs.length) for (const r of shuffle(raw)) { const q = toLive(r, types, raw); if (q) qs.push(q); if (qs.length >= n) break }
  if (!qs.length) { notify('Bu seçimden soru çıkmadı. Başka konu ya da soru tipi seç.'); return }
  const mcRows=qs.filter(q=>q.kind==='mc');
  const balanced=window.SPKLIB.balanceQuestions(mcRows.map(q=>['mc',q.text,q.opts,q.correct]));
  mcRows.forEach((q,i)=>{q.opts=balanced[i][2];q.correct=balanced[i][3];});
  S.game = { pin, qs, secs, classes, mode, lpStart, cardKind, alive: null };
  const w = fb.setDoc(fb.doc(fb.db, 'games', pin), { host: me.uid, phase: 'lobby', qi: -1, total: qs.length, classes, secs, q: null, correct: null, endsAt: 0, board: [], classBoard: [], mode, lpStart, cardKind, alive: null, createdAt: fb.serverTimestamp() });
  store.set('hostgame', { pin, n, secs, classes, qs, mode, lpStart, cardKind });
  A.route();
  // the local write shows the lobby at once; a rules or network error comes back here
  w.catch(err => { notify('Oyun sunucuya kaydedilemedi: ' + (err.code || err.message)); S.game = null; store.set('hostgame', null); A.route() });
}
async function hostStep(action) {
  const g = S.game, ref = fb.doc(fb.db, 'games', g.pin);
  if (action === 'next') {
    g.qi = (g.qi ?? -1) + 1;
    if (g.qi >= g.qs.length || (['royale','lp','cards'].includes(g.mode) && g.alive != null && g.alive <= 1)) { g.qi--; return hostStep('end') }
    const q = g.qs[g.qi];
    await fb.updateDoc(ref, { phase: 'q', qi: g.qi, q: { text: q.text, opts: q.opts, kind: q.kind }, correct: null, answers: null, endsAt: Date.now() + g.secs * 1000 });
  } else if (action === 'reveal') {
    const q = g.qs[g.qi];
    const ans = await fb.getDocs(fb.query(fb.collection(ref, 'answers'), fb.where('qi', '==', g.qi)));
    const pl = await fb.getDocs(fb.collection(ref, 'players'));
    const players = {}; pl.forEach(d => players[d.id] = { ...d.data() });
    const batch = fb.writeBatch(fb.db); const tally = q.opts.map(() => 0); let nOk = 0, nAns = 0; const royale = g.mode === 'royale', okIds = new Set();
    ans.forEach(d => { const a = d.data(), p = players[a.uid]; if (!p || (royale && p.out)) return; nAns++;
      const ok = q.kind === 'manual' ? !!S.grades?.[a.uid] : q.kind === 'type' ? q.answers.some(x => normA(x) === normA(a.a)) : a.a === q.correct; if (typeof a.a === 'number' && tally[a.a] != null) tally[a.a]++;
      if(q.kind==='manual') {p.lastCorrect=ok;batch.update(fb.doc(ref,'players',a.uid),{lastCorrect:ok});}
      if (ok) { okIds.add(a.uid); nOk++; const pts = 500 + Math.round(500 * Math.max(0, Math.min(1, a.left / g.secs))); p.score = (p.score || 0) + pts; p.streak = (p.streak || 0) + 1; batch.update(fb.doc(ref, 'players', a.uid), { score: p.score, streak: p.streak }) } else if (p.streak) { p.streak = 0; batch.update(fb.doc(ref, 'players', a.uid), { streak: 0 }) } });
    let outNow = 0, saved = false, lpLost = 0;
    if (royale) { const aliveIds = Object.keys(players).filter(id => !players[id].out);
      if (aliveIds.length && !aliveIds.some(id => okIds.has(id))) saved = true; // everybody missed: nobody is out this round
      else aliveIds.filter(id => !okIds.has(id)).forEach(id => { players[id].out = true; players[id].outQ = g.qi; outNow++; batch.update(fb.doc(ref, 'players', id), { out: true, outQ: g.qi }) });
      g.alive = Object.values(players).filter(p => !p.out).length }
    if (g.mode === 'cards') {
      for(const p of Object.values(players)) { p.lp=p.lp??g.lpStart??4000;p.shield=!!p.shield; }
      for(const [id,p] of Object.entries(players)) if(!p.out&&!okIds.has(id)) {
        if(p.shield)p.shield=false;else {const before=p.lp;p.lp=Math.max(0,p.lp-1000);if(p.lp<before)lpLost++;}
      }
      ans.forEach(d=>{const a=d.data(),p=players[a.uid];if(!p||!okIds.has(a.uid)||p.lp<=0)return;
        const target=Object.entries(players).find(([id,v])=>id!==a.uid&&v.lp>0)?.[1];
        if(target&&['attack','shield','heal'].includes(a.card)){const before=target.lp;SPKSTUDIO.cardEffect(a.card,p,target,g.lpStart||4000);if(target.lp<before)lpLost++;}
      });
      for(const [id,p] of Object.entries(players)){p.out=p.lp===0;if(p.out)outNow++;batch.update(fb.doc(ref,'players',id),{lp:p.lp,shield:p.shield,out:p.out});}
      g.alive=Object.values(players).filter(p=>!p.out).length;
    }
    if (g.mode === 'lp') {
      for (const [id, p] of Object.entries(players)) {
        const before = p.lp ?? g.lpStart ?? 4000;
        const lp = Math.max(0, before - (!p.out && !okIds.has(id) ? 1000 : 0));
        if(lp<before)lpLost++;p.lp = lp; p.out = lp === 0;
        if (p.out && before > 0) outNow++;
        batch.update(fb.doc(ref, 'players', id), { lp, out: p.out });
      }
      g.alive = Object.values(players).filter(p => !p.out).length;
    }
    const rank = (a, b) => ['lp','cards'].includes(g.mode) ? (b.lp || 0) - (a.lp || 0) : royale ? ((a.out ? 1 : 0) - (b.out ? 1 : 0) || (b.out ? (b.outQ ?? -1) - (a.outQ ?? -1) : 0) || (b.score || 0) - (a.score || 0)) : (b.score || 0) - (a.score || 0);
    const list = Object.values(players).sort(rank);
    const byCls = {}; list.forEach(p => { (byCls[p.cls] = byCls[p.cls] || { cls: p.cls, sum: 0, n: 0 }); byCls[p.cls].sum += p.score || 0; byCls[p.cls].n++ });
    const classBoard = Object.values(byCls).map(c => ({ cls: c.cls, avg: Math.round(c.sum / c.n), n: c.n })).sort((a, b) => b.avg - a.avg);
    batch.update(ref, { phase: 'reveal', lpLost, correct: ['type','manual'].includes(q.kind) ? -1 : q.correct, answers: q.kind === 'type' ? q.answers : null, why: q.why || '', tally, nOk, nAns, board: list.slice(0, 10).map(p => ({ name: p.name, cls: p.cls, avatar: p.avatar || '', score: p.score || 0, lp: p.lp ?? null, out: !!p.out })), classBoard, ...((royale || ['lp','cards'].includes(g.mode)) ? { alive: g.alive, outNow, saved, survivors: list.filter(p => !p.out).slice(0, 50).map(p => p.name), last: g.alive <= 1 } : {}) });
    await batch.commit();
  } else if (action === 'end') {
    await fb.updateDoc(ref, { phase: 'end' }); store.set('hostgame', null);
  }
}
function boardList(board, classBoard) {
  return `${classBoard && classBoard.length > 1 ? `<h3>Classes (average points)</h3>${classBoard.map((c, i) => `<div class="row1"><b>${i + 1}. ${esc(clsName(c.cls))}</b><div class="bb" style="--c:var(--coral);width:${Math.max(3, c.avg / Math.max(1, classBoard[0].avg) * 100)}%"></div><span>${c.avg}</span></div>`).join('')}` : ''}
  <h3>Top players</h3>${(board || []).map((p, i) => `<div class="row1"><b>${i + 1}. ${SPKAVATAR.html(p.avatar, p.name, 28)} ${esc(p.name)} <span class="muted">${esc(clsName(p.cls))}</span></b><div class="bb" style="--c:var(--blue);width:${Math.max(3, p.score / Math.max(1, board[0].score) * 100)}%"></div><span>${p.lp != null ? p.lp + " LP" : p.score}</span></div>`).join('') || '<p class="muted">No points yet.</p>'}`;
}
const AC = ['#e5383b', '#1f6feb', '#c98a00', '#1f9d55'], SH = ['▲', '◆', '●', '■'];
function renderGame(g, host) {
  const box = el(host ? 'host' : 'play'); if (!box) return;
  const left = Math.max(0, Math.round((g.endsAt - Date.now()) / 1000));
  if (g.phase === 'lobby') { box.innerHTML = host ? `<h1>PIN: <span style="letter-spacing:.15em">${esc(S.game.pin)}</span></h1><p>Öğrenciler telefonlarında siteyi açıp <b>Class → Live game</b> (ya da 🎮 Play → Join with PIN) ile bu PIN'i girer. ${S.game.qs.length} soru · ${S.game.secs} saniye${S.game.mode === 'royale' ? ' · 👑 Battle royale (yanlış cevap veren elenir, en fazla 50 kişi)' : ''}.</p><div class="stat" id="pcount">0 players</div><div id="plist" class="muted"></div><div class="row"><button class="btn" data-host="next">Start</button><button class="btn alt" data-host="end">Cancel</button></div>` : `<div class="qcard"><h2>You're in!</h2><p>Öğretmen başlatınca soru burada görünecek.</p></div>`; return }
  if (g.phase === 'end') { box.innerHTML = `<h1>Final results</h1>${g.mode === 'royale' && (g.survivors || []).length ? `<div class="qcard" style="text-align:center;font-size:1.3em">👑 <b>${g.survivors.length === 1 ? 'Winner' : 'Winners'}:</b> ${g.survivors.map(esc).join(', ')}</div>` : ''}${(g.board || []).length ? `<div class="podium">${g.board.slice(0, 3).map((p, i) => `<div class="pod p${i + 1}"><div class="pn">${SPKAVATAR.html(p.avatar, p.name, 36)} ${esc(p.name)}</div><div class="pb">${['🥇', '🥈', '🥉'][i]}<br>${p.score}</div></div>`).join('')}</div>` : ''}${boardList(g.board, g.classBoard)}${host ? `<div class="row"><button class="btn" data-host="new">New game</button></div>` : ''}`; if (!S.endPlayed) { S.endPlayed = true; (A.playDone || A.playSong)() } return }
  const q = g.q || { text: '', opts: [], kind: 'mc' }, kind = q.kind || 'mc', royale = g.mode === 'royale', iOut = ['royale','lp','cards'].includes(g.mode) && !host && S.meOut;
  if (iOut && g.phase === 'reveal' && S.outShown !== true) { S.outShown = true; A.playFail && A.playFail() }
  const cueKey=(host?S.game?.pin:S.pin)+':'+g.qi;
  if (g.phase === 'q' && S.fxQi !== cueKey) { S.fxQi = cueKey; (g.qi===0?A.playStartQ:['lp','cards','royale'].includes(g.mode)?A.playDuelQ:A.playNewQ)?.() }
  if (host && g.phase === 'reveal' && S.fxRev !== g.qi) { S.fxRev = g.qi; if ((g.lpLost || g.nOk) && A.playPoints) A.playPoints() }
  const qt = esc(q.text).replace(/_{3,}( _{3,})*/, '<span style="border-bottom:3px solid var(--coral);padding:0 1.2em"></span>').replace(/\[\[say:([^\]]+)\]\]/g, (_, w) => A.sayBtn(w));
  const mine = S.myAns && S.myAns.qi === g.qi ? S.myAns.a : null;
  const tiles = kind === 'type' ? '' : q.opts.map((o, k) => {
    const cls = g.phase === 'reveal' ? (k === g.correct ? 'win' : 'dim') : (mine === k ? 'win' : '');
    const col = kind === 'tf' ? (k ? '#e5383b' : '#1f6feb') : AC[k];
    const cnt = host && g.phase === 'reveal' && g.tally ? ` <span class="tcount">${g.tally[k] || 0}</span>` : '';
    return host ? `<div class="tile ${cls}" style="background:${col}"><b>${kind === 'tf' ? (k ? '✗' : '✓') : SH[k]}</b>${esc(o)}${cnt}</div>` : `<button class="tile ${cls}" style="background:${col};text-align:left" data-ans="${k}" ${g.phase !== 'q' || mine != null || left <= 0 || iOut || (g.mode==='cards'&&!S.myCard) ? 'disabled' : ''}><b>${kind === 'tf' ? (k ? '✗' : '✓') : SH[k]}</b>${esc(o)}</button>`
  }).join('');
  const typeBox = kind !== 'type' ? '' : host ? (g.phase === 'reveal' ? `<div class="tile win" style="background:#1f9d55">✓ ${esc((g.answers || []).join(' / '))}</div>` : `<p class="muted">Öğrenciler cevabı telefonlarına yazıyor…</p>`)
    : g.phase === 'q' && mine == null && left > 0 && !iOut && (g.mode!=='cards'||S.myCard) ? `<form id="typef" class="row"><input class="namein" id="typein" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer" style="font-size:22px"><button class="btn">Send</button></form>` : g.phase === 'reveal' ? `<div class="tile win" style="background:#1f9d55">✓ ${esc((g.answers || []).join(' / '))}</div>` : '';
  const myOk = kind === 'manual' ? !!S.myCorrect : kind === 'type' ? (g.answers || []).some(x => normA(x) === normA(mine)) : mine === g.correct;
  const lpBar = ['lp','cards'].includes(g.mode) ? '<div class="qcard">❤️ LP · ' + (host ? (g.alive ?? '—') + ' alive' : (S.myLP ?? g.lpStart ?? 4000) + ' / ' + (g.lpStart ?? 4000)) + '</div>' : '';
  const royaleBar = !royale ? '' : `<div class="row" style="margin:6px 0"><span class="chip" style="background:#7b2d8e;color:#fff">👑 Battle royale · ${g.alive != null ? g.alive + ' alive' : 'everyone alive'}</span>${iOut ? '<span class="chip" style="background:#c62828;color:#fff">💀 Elendin, izlemeye devam et</span>' : ''}</div>`;
  const royaleRev = !royale || g.phase !== 'reveal' ? '' : `<div class="fb ${g.saved ? 'ok' : 'no'}">${g.saved ? '😅 Herkes yanıldı: bu turda kimse elenmedi!' : `💀 ${g.outNow || 0} kişi elendi. 👥 ${g.alive} kişi kaldı.`}</div>${(g.survivors || []).length ? `<p><b>${g.alive <= 1 ? '👑 Kazanan:' : 'Hâlâ oyunda:'}</b> ${g.survivors.map(esc).join(', ')}</p>` : ''}`;
  box.innerHTML = `${lpBar}${royaleBar}<span class="chip">Question ${g.qi + 1} of ${g.total} · ${kind === 'tf' ? 'True or false' : kind === 'type' ? 'Type the answer' : 'Quiz'}</span><div class="qtext" style="font-size:clamp(22px,4vw,40px)">${qt}</div>
   ${g.phase === 'q' ? `<div class="row"><span class="timer" data-ends="${g.endsAt}">${left}</span>${host ? `<span class="muted" id="acount"></span>` : mine != null ? '<b>Answer sent!</b>' : ''}</div>` : ''}
   ${!host && g.mode==='cards' && g.phase==='q' && mine==null && !iOut ? '<div class="row">'+['attack','shield','heal'].map(c=>'<button class="btn '+(S.myCard===c?'':'alt')+'" data-live-card="'+c+'">'+c+'</button>').join('')+'</div>' : ''}
   <div class="tiles" style="margin-top:12px">${tiles}</div>${typeBox}
   ${kind==='manual'&&!host&&g.phase==='q'&&mine==null&&!iOut ? '<button class="btn" data-spoken '+(g.mode==='cards'&&!S.myCard?'disabled':'')+'>Spoke / submit</button>' : ''}
   ${royaleRev}${g.phase === 'reveal' ? `${!host ? `<div class="fb ${myOk ? 'ok' : 'no'}">${myOk ? 'Correct!' : mine == null ? 'No answer.' : 'Not this time.'} ${esc(g.why || '')}</div>` : `<div class="fb ok">${g.nAns != null ? `<b>${g.nOk}/${g.nAns} correct.</b> ` : ''}${esc(g.why || '')}</div>`}<div class="sec board">${boardList(g.board, g.classBoard)}</div>` : ''}
   ${host ? `<div class="row" style="margin-top:14px">${g.phase === 'q' ? kind==='manual' ? '<button class="btn" data-host="review">Grade speaking</button>' : `<button class="btn" data-host="reveal">Reveal answer</button>` : `<button class="btn" data-host="next">${g.qi + 1 < g.total && !((royale || ['lp','cards'].includes(g.mode)) && g.last) ? 'Next question' : 'Final results'}</button>`}<button class="btn alt" data-host="end">End game</button></div>` : ''}`;
  if (!host) { const tf = el('typef'); if (tf) { el('typein').focus(); tf.onsubmit = e => { e.preventDefault(); const v = el('typein').value.trim(); if (v) S.sendAns && S.sendAns(v) } } }
  if (g.phase === 'reveal' && !host && S.notedQi !== g.qi) { S.notedQi = g.qi; if (myOk) (A.playPoints || A.playOk || A.playNotif)(); else if (['lp','cards'].includes(g.mode)&&g.lpLost&&A.playPoints) A.playPoints(); else if (A.playFail) A.playFail() }
}
setInterval(() => { document.querySelectorAll('[data-ends]').forEach(t => { const l = Math.max(0, Math.round((+t.dataset.ends - Date.now()) / 1000)); t.textContent = l > 0 ? l : "Time's up!" }) }, 500);

/* ---------- live data per view ---------- */
function bind(h) {
  if(h==='hesapsil')return accountDelete.bind();
  if(h==='slive'||(h==='live'&&schoolProfile&&!isAdmin))return schoolLive.bind();
  if(h==='tresources')return teacherResources.bind();
  if(h==='jlive')return journeyLive.bind();
  if (h === 'school' || h === 'account') return school.bind();
  if (!fb || !ready) return;
  const r = h.split('-')[0];
  if (r === 'school') return school.bind();
  document.querySelectorAll('#signout').forEach(b => b.onclick = () => { fb.signOut(fb.auth); location.hash = 'home' });
  if (!me || r === 'login') return bindLogin();
  if (family && !isAdmin) return bindFamily();
  if (isAdmin && (r === 'class' || r === 'teacher')) return bindTeacher();
  if (!isAdmin && (!profile || !profile.approved)) return;
  if (r === 'classstory') bindClassStory();
  if (r === 'profile') bindProfile();
  if (r === 'class') bindClass();
  if (r === 'rank') bindRank();
  if (r === 'chat') bindChat();
  if (r === 'dm') bindDm(h.split('-')[1]);
  if (r === 'live') bindLive();
  if (r === 'media') bindMedia(h.slice(6));
}
const authErr = err => ({ 'auth/configuration-not-found': 'Firebase Authentication açılmamış: Firebase Console → Authentication → Get started → Email/Password → Enable.', 'auth/operation-not-allowed': 'Email/Password girişi kapalı: Firebase Console → Authentication → Sign-in method → Email/Password → Enable.', 'auth/unauthorized-domain': 'Bu site adresi Firebase\'e eklenmemiş: Authentication → Settings → Authorized domains → speakopat.github.io ekle.', 'auth/weak-password': 'Şifre en az 6 karakter olmalı.', 'auth/invalid-email': 'E-posta adresi geçersiz.', 'auth/network-request-failed': 'İnternet bağlantısı yok.' })[err.code] || ('Olmadı: ' + (err.code || err.message));
function bindLogin() {
  document.querySelectorAll('[data-lm]').forEach(b => b.onclick = () => { S.loginMode = b.dataset.lm; A.route() });
  const msg = t => { const m = el('lmsg'); if (m) m.textContent = t };
  const jf = el('joinf'); if (jf) jf.onsubmit = async e => {
    e.preventDefault(); const name = clean(el('jname').value).slice(0, 24), user = el('juser').value.trim(), pin = el('jpin').value.trim(), cls = el('jcls').value, code = el('jcode').value.trim();
    if (!/^[0-9]{6}$/.test(pin)) return msg('PIN 6 rakam olmalı.');
    if (!/^[a-zA-Z0-9._-]{3,20}$/.test(user)) return msg('Kullanıcı adı 3-20 harf/rakam olmalı.');
    if (BAD.test(name)) return msg('Lütfen uygun bir isim yaz.');
    msg('Creating your account…');
    try {
      const cred = await fb.createUserWithEmailAndPassword(fb.auth, emailFor(user), pin);
      try {
        await fb.setDoc(fb.doc(fb.db, 'users', cred.user.uid), { name, username: user.toLowerCase(), cls, joinCode: code, role: 'student', approved: false, muted: false, xpTotal: 0, weekXP: 0, weekId: weekId(), streak: 0, todayXP: 0, createdAt: fb.serverTimestamp(), updatedAt: fb.serverTimestamp() });
      } catch (err) { await cred.user.delete().catch(() => { }); return msg(err.code === 'permission-denied' ? 'Sınıf kodu yanlış. Öğretmenine sor.' : 'Firestore hazır değil (' + (err.code || err.message) + '). Firebase Console → Firestore Database → Create database ve kuralları yayınla.') }
      await safety.accept(cred.user.uid);
      profile = (await fb.getDoc(fb.doc(fb.db, 'users', cred.user.uid))).data(); notify('Welcome to ' + clsName(cls) + '!'); location.hash = 'class'; A.route();
    } catch (err) { msg(err.code === 'auth/email-already-in-use' ? 'Bu kullanıcı adı alınmış.' : authErr(err)) }
  };
  const inf = el('inf'); if (inf) inf.onsubmit = async e => { e.preventDefault(); msg('Signing in…'); try { await fb.signInWithEmailAndPassword(fb.auth, emailFor(el('iuser').value.trim()), el('ipin').value.trim()); location.hash = 'class' } catch (err) { msg(/configuration-not-found|operation-not-allowed|unauthorized-domain|network/.test(err.code||'') ? authErr(err) : 'Kullanıcı adı ya da PIN yanlış.') } };
  const tf = el('tf'); if (tf) tf.onsubmit = e => e.preventDefault();
  document.querySelectorAll('[data-tm]').forEach(b => b.onclick = async e => { e.preventDefault(); const em = el('temail').value.trim(), pw = el('tpass').value; msg('…'); try { if (b.dataset.tm === 'up') await fb.createUserWithEmailAndPassword(fb.auth, em, pw); else await fb.signInWithEmailAndPassword(fb.auth, em, pw); location.hash = 'class' } catch (err) { msg(err.code === 'auth/email-already-in-use' ? 'Bu e-posta ile zaten hesap var: Sign in\'e bas.' : authErr(err)) } });
}
function rankRows(docs, box, mineUid) {
  const wk = weekId(); const list = docs.map(d => ({ id: d.id, ...d.data() })).filter(u => u.weekId === wk && u.approved);
  list.sort((a, b) => (b.weekXP || 0) - (a.weekXP || 0)); const max = Math.max(1, ...list.map(u => u.weekXP || 0));
  list.forEach(u => u.pct = Math.max(2, (u.weekXP || 0) / max * 100));
  box.classList.remove('muted');
  box.innerHTML = list.length ? list.slice(0, 50).map((u, i) => rowHtml({ ...u, name: u.name + (S.rk === 'all' ? ' · ' + clsName(u.cls) : '') }, i, u.id === mineUid)).join('') : '<p class="muted">Bu hafta henüz XP kazanan yok. İlk sen ol!</p>';
}
function classStats(cb) {
  unsub.push(fb.onSnapshot(fb.query(fb.collection(fb.db, 'users'), fb.where('approved', '==', true), fb.where('weekId', '==', weekId())), snap => {
    const by = {}; CLS.forEach(c => by[c.id] = { id: c.id, sum: 0, n: 0 });
    snap.forEach(d => { const u = d.data(); if (u.role === 'student' && by[u.cls]) { by[u.cls].sum += u.weekXP || 0; by[u.cls].n++ } });
    cb(by, snap.docs);
  }));
}
function cvcHtml(by) {
  const rows = Object.values(by).map(c => ({ ...c, avg: c.n ? Math.round(c.sum / c.n) : 0 })).sort((a, b) => b.avg - a.avg); const max = Math.max(1, ...rows.map(r => r.avg));
  return `<p class="muted">Öğrenci başına ortalama haftalık XP (adil karşılaştırma).</p>${rows.map((c, i) => `<div class="row1"><b>${i + 1}. ${esc(clsName(c.id))}</b><div class="bb" style="--c:${['#ffd23f', '#ff5a5f', '#8aa2ff', '#5ee39a'][i % 4]};width:${Math.max(2, c.avg / max * 100)}%"></div><span>${c.avg} XP</span></div>`).join('')}`;
}
function bindClass() {
  const c = profile.cls;
  unsub.push(fb.onSnapshot(fb.doc(fb.db, 'classes', c), s => { S.goal = (s.data() || {}).weeklyGoal || 3000; draw() }));
  let last = null; const draw = () => { if (!last) return; const g = last.by[c]; const box = el('cgoal'); if (!box) return; const pct = Math.min(100, Math.round(g.sum / (S.goal || 3000) * 100)); box.classList.remove('muted'); box.innerHTML = `<div class="stat">${g.sum} / ${S.goal || 3000} XP</div><div class="bar" style="height:16px"><i style="width:${pct}%;background:var(--ok)"></i></div><p>${pct >= 100 ? 'Hedef tamam! Harika iş, ' + esc(clsName(c)) + '!' : `Hedefe ${(S.goal || 3000) - g.sum} XP kaldı. Herkes katkı yapsın!`}</p>`; if (pct >= 100 && store.get('cgoalDone') !== weekId() + c) { store.set('cgoalDone', weekId() + c); A.celebrate('Class goal complete!', clsName(c) + ' reached ' + (S.goal || 3000) + ' XP this week') } };
  classStats((by, docs) => { last = { by }; draw(); const cv = el('cvc'); if (cv) { cv.classList.remove('muted'); cv.innerHTML = cvcHtml(by) } const t = el('ctop'); if (t) rankRows(docs.filter(d => d.data().cls === c), t, me.uid) });
}
function bindRank() {
  document.querySelectorAll('[data-rk]').forEach(b => b.onclick = () => { S.rk = b.dataset.rk; A.route() });
  const box = el('rlist'); const cls = isAdmin ? S.tclass : profile.cls;
  classStats((by, docs) => rankRows(S.rk === 'all' ? docs : docs.filter(d => d.data().cls === cls), box, me.uid));
}
function msgHtml(m, id, mod) {
  const mine = m.uid === me.uid;
  return `<div style="justify-self:${mine ? 'end' : 'start'};max-width:85%;background:${mine ? 'color-mix(in srgb,var(--sun) 40%,var(--bg))' : 'var(--bg)'};border:2px solid var(--line);border-radius:14px;padding:6px 10px">
   <div style="font-size:13px" class="muted"><b>${esc(m.name || 'Teacher')}</b> · ${fmtT(m.t)}</div><div>${m.hidden ? '<i class="muted">Removed by teacher</i>' : esc(m.text)}</div>
   ${mod ? `<div class="row" style="gap:6px;margin-top:4px">${isAdmin ? `<button class="btn sm alt" data-hide="${id}">${m.hidden ? 'Show' : 'Hide'}</button><button class="btn sm alt" data-mute="${esc(m.uid)}">Mute writer</button>` : !mine && !m.hidden ? `<button class="btn sm alt" data-report="${id}">Report</button><button class="btn sm alt" data-block="${esc(m.uid)}">Block</button>` : ''}</div>` : ''}</div>`;
}
// Öğrenci yazışma ekranlarını kullanım koşullarını kabul edince görür.
async function termsOk(form) {
  if (isAdmin) return true; const box = el('msgs'); await safety.load(); if (!box || el('msgs') !== box) return false; if (safety.accepted()) return true;
  el(form).style.display = 'none'; box.style.maxHeight = 'none'; box.innerHTML = safety.gateHtml(); el('termsf').onsubmit = async e => { e.preventDefault(); e.target.querySelector('button').disabled = true; await safety.accept(); A.route() }; return false;
}
async function bindChat() {
  if (!await termsOk('chatf')) return;
  const c = S.chatCls, col = fb.collection(fb.db, 'classes', c, 'messages'), box = el('msgs');
  let last = []; const seen = d => isAdmin || !safety.isBlocked(d.data().uid);
  const draw = () => { box.innerHTML = last.filter(seen).map(d => msgHtml(d.data(), d.id, true)).join('') || '<span class="muted">No messages yet. Say hello in English!</span>' };
  const drawBlocked = async () => { const b = el('blockbox'); if (!b || isAdmin) return; const h = await safety.listHtml(); if (el('blockbox') === b) b.innerHTML = h };
  drawBlocked(); if (el('blockbox')) el('blockbox').onclick = async e => { const b = e.target.closest('[data-unblock]'); if (!b) return; b.disabled = true; await safety.unblock(b.dataset.unblock); draw(); drawBlocked() };
  unsub.push(fb.onSnapshot(fb.doc(fb.db, 'classes', c), s => { const open = (s.data() || {}).chatOpen !== false; const f = el('chatf'); if (f) f.style.display = open || isAdmin ? '' : 'none'; const m = el('chatmsg'); if (m) m.textContent = open ? '' : 'Chat is closed right now. Öğretmenin sohbeti şu an kapattı.' }));
  let first = true;
  unsub.push(fb.onSnapshot(fb.query(col, fb.orderBy('t', 'desc'), fb.limit(100)), snap => {
    last = snap.docs.slice().reverse(); draw(); box.scrollTop = box.scrollHeight;
    if (!first && snap.docChanges().some(ch => ch.type === 'added' && ch.doc.data().uid !== me.uid && seen(ch.doc))) A.playNotif(); first = false;
  }));
  el('chatf').onsubmit = async e => { e.preventDefault(); const inp = el('chatin'), t = clean(inp.value); if (!t) return; if (BAD.test(t)) { el('chatmsg').textContent = 'Bu mesaj uygun değil. Lütfen kibar ol.'; return } if (profile?.muted) { el('chatmsg').textContent = 'Öğretmenin seni şimdilik susturdu.'; return } inp.value = ''; try { await fb.addDoc(col, { uid: me.uid, name: isAdmin ? 'Teacher' : profile.name, text: t, hidden: false, t: fb.serverTimestamp() }) } catch (err) { el('chatmsg').textContent = 'Gönderilemedi.' } };
  box.onclick = async e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.hide) { const ref = fb.doc(col, b.dataset.hide); const s = await fb.getDoc(ref); await fb.updateDoc(ref, { hidden: !s.data().hidden }) }
    if (b.dataset.mute) { await fb.updateDoc(fb.doc(fb.db, 'users', b.dataset.mute), { muted: true }).catch(() => { }); notify('Student muted. Unmute in the teacher panel.') }
    if (b.dataset.report) { await fb.addDoc(fb.collection(fb.db, 'reports'), { cls: c, msgId: b.dataset.report, by: me.uid, t: fb.serverTimestamp() }); b.textContent = 'Reported'; b.disabled = true }
    if (b.dataset.block) { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Engellensin mi? Yeniden dokun'; return }
      b.disabled = true; let why; try { why = await safety.block(b.dataset.block) } catch (err) { why = 'Engellenemedi. Bağlantını kontrol edip yeniden dene.' } if (why) { el('chatmsg').textContent = why; b.textContent = 'Block'; b.dataset.sure = ''; b.disabled = false; return }
      el('chatmsg').textContent = 'Engellendi. Bu kişinin mesajlarını artık görmeyeceksin; ona haber verilmez.'; draw(); drawBlocked() } };
}
async function bindDm(sid) {
  if (!(isAdmin && !sid) && !await termsOk('dmf')) return;
  if (isAdmin && !sid) { const box = el('dmlist'); unsub.push(fb.onSnapshot(fb.query(fb.collection(fb.db, 'dms'), fb.orderBy('lastT', 'desc'), fb.limit(100)), snap => { box.classList.remove('muted'); box.innerHTML = snap.docs.map(d => { const x = d.data(); return `<a class="card" style="margin-bottom:8px" href="#dm-${esc(d.id)}"><b>${esc(x.name)}</b> <span class="muted">${esc(clsName(x.cls))} · ${fmtT(x.lastT)}</span>${x.unreadTeacher ? ' <span class="chip" style="background:var(--coral);color:#fff">new</span>' : ''}</a>` }).join('') || '<p class="muted">No messages yet.</p>' })); return }
  const who = S.dmWith, col = fb.collection(fb.db, 'dms', who, 'messages'), box = el('msgs');
  fb.setDoc(fb.doc(fb.db, 'dms', who), isAdmin ? { unreadTeacher: false } : { name: profile.name, cls: profile.cls, unreadStudent: false }, { merge: true }).catch(() => { });
  let first = true;
  unsub.push(fb.onSnapshot(fb.query(col, fb.orderBy('t', 'asc'), fb.limit(200)), snap => { box.innerHTML = snap.docs.map(d => msgHtml(d.data(), d.id, false)).join('') || '<span class="muted">Öğretmenine İngilizce ya da Türkçe yazabilirsin.</span>'; box.scrollTop = box.scrollHeight; if (!first && snap.docChanges().some(ch => ch.type === 'added' && ch.doc.data().uid !== me.uid)) A.playNotif(); first = false }));
  el('dmf').onsubmit = async e => { e.preventDefault(); const inp = el('dmin'), t = String(inp.value || '').trim().slice(0, 500); if (!t) return; inp.value = '';
    await fb.addDoc(col, { uid: me.uid, name: isAdmin ? 'Teacher' : profile.name, text: t, t: fb.serverTimestamp() });
    await fb.setDoc(fb.doc(fb.db, 'dms', who), isAdmin ? { lastT: fb.serverTimestamp(), unreadStudent: true } : { lastT: fb.serverTimestamp(), name: profile.name, cls: profile.cls, unreadTeacher: true }, { merge: true }) };
}
function bindTeacher() {
  document.querySelectorAll('[data-tc]').forEach(b => b.onclick = () => { S.tclass = b.dataset.tc; store.set('tclass', S.tclass); A.route() });
  const c = S.tclass, cref = fb.doc(fb.db, 'classes', c);
  teacherPanel.bind({ classId: c, className: clsName(c), weekId: weekId(), load: async () => Object.fromEntries((await fb.getDocs(fb.query(fb.collection(fb.db, 'progress'), fb.where('cls', '==', c)))).docs.map(d => [d.id, d.data()])) });
  unsub.push(fb.onSnapshot(cref, s => { const d = s.data(); const box = el('tset'); if (!box) return; box.classList.remove('muted');
    box.innerHTML = d ? `<div class="row"><span>Class code: <b style="font-size:22px;letter-spacing:.1em">${esc(d.code)}</b></span><button class="btn sm alt" data-cset="newcode">New code</button></div>
     <div class="row" style="margin-top:8px"><label>Weekly class goal <input class="namein" id="cgoalin" type="number" min="100" step="100" value="${d.weeklyGoal || 3000}" style="width:8em"></label><button class="btn sm" data-cset="goal">Save</button></div>
     <div class="row" style="margin-top:8px"><span>Chat is <b>${d.chatOpen === false ? 'closed' : 'open'}</b></span><button class="btn sm alt" data-cset="chat">${d.chatOpen === false ? 'Open chat' : 'Close chat'}</button></div>`
      : `<p>Bu sınıf henüz kurulmadı.</p><button class="btn" data-cset="create">Set up ${clsName(c)}</button>` }));
  el('tset').onclick = async e => {
    const b=e.target.closest('[data-cset]');if(!b)return;const k=b.dataset.cset;
    try{
      if(k==='create'||k==='newcode'){
        const old=await fb.getDoc(cref),prev=old.data()?.code;
        const code=[...crypto.getRandomValues(new Uint8Array(4))].map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
        const batch=fb.writeBatch(fb.db);
        if(k==='create')batch.set(cref,{name:clsName(c),code,weeklyGoal:3000,chatOpen:true});
        else batch.update(cref,{code});
        batch.set(fb.doc(fb.db,'classJoinCodes',code),{classId:c});
        if(prev&&prev!==code)batch.delete(fb.doc(fb.db,'classJoinCodes',prev));
        await batch.commit();
      }
      if(k==='goal')await fb.updateDoc(cref,{weeklyGoal:Math.max(100,+el('cgoalin').value||3000)});
      if(k==='chat'){const s=await fb.getDoc(cref);await fb.updateDoc(cref,{chatOpen:s.data().chatOpen===false});}
    }catch(err){notify('Sınıf ayarı kaydedilemedi. Yeniden dene.');}
  };
  unsub.push(fb.onSnapshot(fb.query(fb.collection(fb.db, 'users'), fb.where('cls', '==', c)), snap => {
    const all = snap.docs.map(d => ({ id: d.id, ...d.data() })), pend = all.filter(u => !u.approved), ok = all.filter(u => u.approved).sort((a, b) => (b.weekXP || 0) - (a.weekXP || 0));
    const p = el('tpend'); if (!p) return; p.classList.remove('muted');
    p.innerHTML = pend.length ? pend.map(u => `<div class="team"><span class="nm">${esc(u.name)} <span class="muted">@${esc(u.username)}</span></span><button class="btn sm" data-ap="${u.id}">Approve</button><button class="btn sm alt" data-rej="${u.id}">Reject</button></div>`).join('') : '<p class="muted">Nobody is waiting.</p>';
    teacherPanel.users(ok);
  }));
  const main = document.getElementById('app');
  main.onclick = async e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ap) await fb.updateDoc(fb.doc(fb.db, 'users', b.dataset.ap), { approved: true, joinCode: fb.deleteField() });
    if (b.dataset.rej) await fb.deleteDoc(fb.doc(fb.db, 'users', b.dataset.rej));
    if (b.dataset.mt) { const [id, v] = b.dataset.mt.split(':'); await fb.updateDoc(fb.doc(fb.db, 'users', id), { muted: v === '1' }) }
    if (b.dataset.rdel) await fb.deleteDoc(fb.doc(fb.db, 'reports', b.dataset.rdel));
    if (b.dataset.grdel) await fb.deleteDoc(fb.doc(fb.db, 'gameReports', b.dataset.grdel)) };
  unsub.push(() => { main.onclick = null });
  const qi = el('qimp'); if (qi) qi.onchange = async () => { const f = qi.files[0]; if (!f) return; const m = el('qimpmsg');
    try { const j = JSON.parse(await f.text()); const items = (j.items || []).filter(x => x && x.q && x.u).map(x => ({ u: String(x.u), t: String(x.t || ''), q: String(x.q).slice(0, 300), lv: /^[ABC][12]$/.test(x.lv) ? x.lv : '' })).slice(0, 2000);
      await fb.setDoc(fb.doc(fb.db, 'content', 'speaking500'), { items, updatedAt: fb.serverTimestamp() }); extraLoaded = false; await loadExtra(); m.textContent = items.length + ' questions imported.' } catch (err) { m.textContent = 'Import failed: ' + (err.code || err.message) } };
  main.querySelectorAll('[data-csnd]').forEach(inp => inp.onchange = async () => { const k = inp.dataset.csnd, f = inp.files[0], m = el('csmsg-' + k); if (!f) return;
    if (f.size > 700e3) { m.textContent = 'File is too big (max 700 KB).'; return } m.textContent = 'Uploading…';
    try { const data = await new Promise((r, j) => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1]); fr.onerror = j; fr.readAsDataURL(f) });
      await fb.setDoc(fb.doc(fb.db, 'content', 'sound_' + k), { name: f.name.slice(0, 120), type: f.type || 'audio/mpeg', data, v: Date.now() }); soundsLoaded = false; await loadSounds(); m.textContent = 'Set: ' + f.name } catch (err) { m.textContent = 'Upload failed: ' + (err.code || err.message) } });
  main.querySelectorAll('[data-csdel]').forEach(b => b.onclick = async ev => { ev.stopPropagation(); const k = b.dataset.csdel; try { await fb.deleteDoc(fb.doc(fb.db, 'content', 'sound_' + k)); soundsLoaded = false; await loadSounds(); el('csmsg-' + k).textContent = 'Not set (built-in sound)' } catch (err) { el('csmsg-' + k).textContent = 'Failed: ' + (err.code || err.message) } });
  // Oyun sohbeti şikâyetleri: 90 günü geçenler panel açılınca silinir
  const NEDEN = { hakaret: 'Hakaret ya da küfür', zorbalik: 'Zorbalık ya da tehdit', kisisel: 'Kişisel bilgi istiyor ya da paylaşıyor', diger: 'Başka bir sorun' }, OYUNAD = { 'kapidag-2': 'Kapıdağ 2', 'kayip-can': 'Kayıp Çanın Yankısı' };
  unsub.push(fb.onSnapshot(fb.query(fb.collection(fb.db, 'gameReports'), fb.orderBy('t', 'desc'), fb.limit(60)), snap => { const r = el('tgrep'); if (!r) return; r.classList.remove('muted'); const eski = Date.now() - 90 * 864e5, l = snap.docs.filter(d => { const at = d.data().t?.toMillis?.(); if (at && at < eski) { fb.deleteDoc(d.ref).catch(() => {}); return false; } return true; });
    r.innerHTML = l.map(d => { const x = d.data(), m = Array.isArray(x.mesaj) ? x.mesaj : []; return `<div class="qcard" style="margin-bottom:10px"><div class="team"><span class="nm">${esc(OYUNAD[x.oyun] || x.oyun)} · ${fmtT(x.t)}</span><button class="btn sm alt" data-grdel="${esc(d.id)}">Done</button></div><p><b>${esc(x.kim)}</b>: ${esc(NEDEN[x.neden] || x.neden)}. Bildiren: ${esc(x.ben)}</p>${m.length ? `<ul>${m.map(y => `<li>${esc(y)}</li>`).join('')}</ul>` : '<p class="muted">Kayıtlı mesaj yok.</p>'}</div>` }).join('') || '<p class="muted">No reports.</p>' }, () => { const r = el('tgrep'); if (r) r.textContent = 'Firestore kuralları yayınlanınca burada görünecek.' }));
  unsub.push(fb.onSnapshot(fb.query(fb.collection(fb.db, 'reports'), fb.orderBy('t', 'desc'), fb.limit(30)), snap => { const r = el('trep'); if (!r) return; r.classList.remove('muted'); r.innerHTML = snap.docs.map(d => { const x = d.data(); return `<div class="team"><span class="nm">${esc(clsName(x.cls))} chat · ${fmtT(x.t)}</span><a class="btn sm alt" href="#chat-${esc(x.cls)}">Open chat</a><button class="btn sm alt" data-rdel="${d.id}">Done</button></div>` }).join('') || '<p class="muted">No reports.</p>' }));
}
function bindLive() {
  if (isAdmin) {
    const saved = store.get('hostgame', null); if (!S.game && saved) S.game = { ...saved, qi: undefined };
    const hf = el('hostf'); if (hf) { hf.onclick = e => { const b = e.target.closest('[data-all]'); if (!b) return; e.preventDefault(); const boxes = [...b.closest('details').querySelectorAll('input[type=checkbox]')]; const on = boxes.some(x => !x.checked); boxes.forEach(x => x.checked = on); b.closest('details').open = true };
      hf.onsubmit = e => { e.preventDefault(); const pick = n => [...document.querySelectorAll(`[name=${n}]:checked`)].map(x => x.value); const classes = pick('hc'), srcs = pick('hsrc'), types = pick('hty'), lvs = pick('hlv'); const mode=(document.querySelector('[name=hmode]:checked')||{}).value,cardKind=el('hcardkind').value; if (!srcs.length && mode!=='cards') return notify('En az bir konu seç'); if (!types.length) return notify('En az bir soru tipi seç'); if (!lvs.length) return notify('En az bir seviye seç'); if (!classes.length) return notify('Pick at least one class'); const btn = hf.querySelector('button.btn:not([type=button])'), hm = el('hmsg'); if (btn) btn.disabled = true; if (hm) hm.textContent = 'Oyun kuruluyor…'; createGame(srcs, classes, +el('hn').value, +el('hs').value, types, lvs, mode, +el('hlp').value, cardKind).catch(err => { S.game = null; store.set('hostgame', null); notify('Oyun kurulamadı: ' + (err.code || err.message)); if (hm) hm.textContent = 'Hata: ' + (err.code || err.message) }).finally(() => { if (btn) btn.disabled = false }) } }
    if (!S.game) return;
    const ref = fb.doc(fb.db, 'games', S.game.pin);
    unsub.push(fb.onSnapshot(ref, s => { const g = s.data(); if (!g) return; S.game.qi = g.qi; S.game.alive=g.alive; renderGame(g, true) }));
    unsub.push(fb.onSnapshot(fb.collection(ref, 'players'), s => { const pc = el('pcount'); if (pc) pc.textContent = s.size + ' players'; const pl = el('plist'); if (pl) { const by = {}; s.forEach(d => { const p = d.data(); (by[p.cls] = by[p.cls] || []).push(SPKAVATAR.html(p.avatar, p.name, 26) + ' ' + esc(p.name)) }); pl.innerHTML = Object.entries(by).map(([k, v]) => esc(clsName(k)) + ': ' + v.join(' · ')).join('<br>') } }));
    unsub.push(fb.onSnapshot(fb.collection(ref, 'answers'), s => { const a = el('acount'); if (a) a.textContent = s.docs.filter(d => d.data().qi === S.game.qi).length + ' answers' }));
    const box = el('host'); box.onclick = async e => {
      if(e.target.closest('[data-grade-submit]')) { S.grades={};box.querySelectorAll('[data-grade-uid]').forEach(x=>S.grades[x.dataset.gradeUid]=x.checked);try{await hostStep('reveal');}catch(err){notify(err.message);}return; }
      const b = e.target.closest('[data-host]'); if (!b) return; b.disabled = true; const k = b.dataset.host;
      if(k==='review') { try{const snap=await fb.getDocs(fb.query(fb.collection(fb.doc(fb.db,'games',S.game.pin),'answers'),fb.where('qi','==',S.game.qi)));
        const players=await fb.getDocs(fb.collection(fb.doc(fb.db,'games',S.game.pin),'players'));const names={};players.forEach(d=>names[d.id]=d.data().name);
        const panel=document.createElement('div');panel.className='qcard';panel.innerHTML='<h2>Mark correct speaking responses</h2>'+snap.docs.map(d=>{const uid=d.data().uid;return '<label><input type="checkbox" data-grade-uid="'+esc(uid)+'"> '+esc(names[uid]||uid)+'</label>';}).join(' ')+'<button class="btn" data-grade-submit>Reveal results</button>';box.prepend(panel);
      }catch(err){notify(err.message);}b.disabled=false;return; }
      if (k === 'new') { S.game = null; S.endPlayed = false; A.route(); return } try { await hostStep(k) } catch (err) { notify('Error: ' + (err.code || err.message)) } b.disabled = false };
    return;
  }
  const pf = el('pinf'); if (pf) pf.onsubmit = async e => { e.preventDefault(); const pin = el('pinin').value.trim(); const m = el('pmsg');
    try { const g = await fb.getDoc(fb.doc(fb.db, 'games', pin)); if (!g.exists() || g.data().phase === 'end') return m.textContent = 'PIN bulunamadı.'; if (!g.data().classes.includes(profile.cls)) return m.textContent = 'Bu oyun senin sınıfın için değil.';
      if (['royale','lp','cards'].includes(g.data().mode)) { const ex = await fb.getDoc(fb.doc(fb.db, 'games', pin, 'players', me.uid)); if (!ex.exists()) { if (g.data().phase !== 'lobby') return m.textContent = 'Oyun başladı, artık katılamazsın.'; const ps = await fb.getDocs(fb.collection(fb.db, 'games', pin, 'players')); if (ps.size >= 50) return m.textContent = 'Oyun dolu (en fazla 50 kişi).' } }
      const mineP = await fb.getDoc(fb.doc(fb.db, 'games', pin, 'players', me.uid));
      if (!mineP.exists()) await fb.setDoc(fb.doc(fb.db, 'games', pin, 'players', me.uid), { name: profile.name, cls: profile.cls, score: 0, avatar: SPKAVATAR.valid(profile.avatar) ? profile.avatar : '' }); S.pin = pin; S.endPlayed = false; A.route() } catch (err) { m.textContent = 'Katılamadın: ' + (err.code || err.message) } };
  if (!S.pin) return;
  const ref = fb.doc(fb.db, 'games', S.pin);
  S.meOut = false; S.outShown = false;
  unsub.push(fb.onSnapshot(fb.doc(ref, 'players', me.uid), s => { const p = s.data(); S.meOut = !!(p && p.out); S.myLP = p?.lp; S.myCorrect=p?.lastCorrect; if (S.cur) renderGame(S.cur, false) }));
  unsub.push(fb.onSnapshot(ref, s => { const g = s.data(); if (!g) return; if (g.phase === 'q' && (!S.myAns || S.myAns.qi !== g.qi)) { S.myAns = { qi: g.qi, a: null }; S.myCard=null; } renderGame(g, false); S.cur = g }));
  S.sendAns = async a => { if(S.cur?.mode==='cards'&&!S.myCard)return; if (!S.cur || S.cur.phase !== 'q' || (['royale','lp','cards'].includes(S.cur.mode) && S.meOut) || (S.myAns && S.myAns.qi === S.cur.qi && S.myAns.a != null)) return; S.myAns = { qi: S.cur.qi, a }; renderGame(S.cur, false);
    try { await fb.setDoc(fb.doc(ref, 'answers', me.uid + '_' + S.cur.qi), { uid: me.uid, qi: S.cur.qi, a, card:S.myCard||'', left: Math.max(0, (S.cur.endsAt - Date.now()) / 1000) }) } catch (err) { notify('Answer not sent') } };
  el('play').onclick = e => {
    const card=e.target.closest('[data-live-card]');if(card){S.myCard=card.dataset.liveCard;renderGame(S.cur,false);return;}
    if(e.target.closest('[data-spoken]')){S.sendAns('spoken');return;}
    const b = e.target.closest('[data-ans]'); if (!b) return; S.sendAns(+b.dataset.ans) };
}


/* ---------- videos & songs: listening, vocabulary, gap-fill, karaoke ---------- */
const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(u) ? u : null) };
const embed = id => `<div style="position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#000"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1" title="Video" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>`;
const parseLines = t => String(t || '').split('\n').map(s => s.trim()).filter(Boolean);
function mediaView(id) {
  if (id === 'new' && isAdmin) return mediaEditor(null);
  if (id && id.startsWith('edit-') && isAdmin) return `<div id="medit">Loading…</div>`;
  if (id) return `<div id="mact">Loading…</div>`;
  return `<a class="crumb" href="${isAdmin ? '#teacher' : '#class'}">‹ Back</a><h1>Videos & songs</h1><p class="muted">Çizgi film, dizi ve film sahneleri ile şarkılardan dinleme, kelime, boşluk doldurma ve karaoke etkinlikleri.</p>
  <a class="btn alt" href="#watch">Built-in library: Watch & Listen</a> ${isAdmin ? '<a class="btn" href="#media-new">Add a video or song</a>' : ''}<div class="row" style="margin:12px 0">${['all', 'clip', 'song'].map(k => `<button class="btn sm ${(S.mf || 'all') === k ? '' : 'alt'}" data-mf="${k}">${{ all: 'All', clip: 'Clips', song: 'Songs' }[k]}</button>`).join('')}</div><div id="mlist" class="grid"><span class="muted">Loading…</span></div>`;
}
function mediaEditor(m) {
  m = m || { type: 'clip', title: '', url: '', level: 'A2', classes: CLS.map(c => c.id), vocab: [], qs: [], gap: '', speak: [] };
  return `<a class="crumb" href="#media">‹ Videos & songs</a><h1>${m.id ? 'Edit activity' : 'New activity'}</h1>
  <form id="mform" class="qcard" style="max-width:820px;display:grid;gap:10px">
   <div class="row"><label>Type <select id="mtype"><option value="clip" ${m.type === 'clip' ? 'selected' : ''}>Clip (cartoon, series, film)</option><option value="song" ${m.type === 'song' ? 'selected' : ''}>Song</option></select></label><label>Level <select id="mlv">${['A1', 'A2', 'B1', 'B2', 'C1'].map(l => `<option ${m.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
   <label>Title<br><input class="namein" id="mtitle" maxlength="80" required value="${esc(m.title)}"></label>
   <label>YouTube link (official channel)<br><input class="namein" id="murl" required value="${esc(m.url)}" placeholder="https://www.youtube.com/watch?v=..."></label>
   <div class="row"><b>Classes</b>${CLS.map(c => `<label><input type="checkbox" name="mc" value="${c.id}" ${m.classes.includes(c.id) ? 'checked' : ''}> ${c.name}</label>`).join('')}</div>
   <label>Vocabulary: one per line, <code>word = Türkçe</code><br><textarea id="mvocab" style="min-height:110px">${esc((m.vocab || []).map(v => v[0] + ' = ' + v[1]).join('\n'))}</textarea></label>
   <label>Questions: one per line, <code>Question? | right answer | wrong | wrong</code> (choices are shuffled)<br><textarea id="mqs" style="min-height:110px">${esc((m.qs || []).map(q => [q.q, ...q.o].join(' | ')).join('\n'))}</textarea></label>
   <label>${'Gap-fill: a few short lines (keep it short for songs, not the whole lyrics). Put gaps in [brackets].'}<br><textarea id="mgap" style="min-height:90px" placeholder="You can [count] on me like one two three">${esc(m.gap || '')}</textarea></label>
   <label>Speaking questions, one per line<br><textarea id="mspeak" style="min-height:80px">${esc((m.speak || []).join('\n'))}</textarea></label>
   <div class="row"><button class="btn">Save</button>${m.id ? `<button class="btn alt" type="button" id="mdel">Delete</button>` : ''}<span id="mmsg" class="muted"></span></div></form>`;
}
function bindMedia(id) {
  const col = fb.collection(fb.db, 'media');
  if (!id) {
    document.querySelectorAll('[data-mf]').forEach(b => b.onclick = () => { S.mf = b.dataset.mf; A.route() });
    unsub.push(fb.onSnapshot(fb.query(col, fb.orderBy('createdAt', 'desc'), fb.limit(100)), snap => {
      const box = el('mlist'); if (!box) return;
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(m => (S.mf || 'all') === 'all' || m.type === S.mf).filter(m => isAdmin || (m.classes || []).includes(profile.cls));
      box.innerHTML = list.map(m => `<a class="card" href="#media-${esc(m.id)}"><span class="chip">${m.type === 'song' ? 'Song' : 'Clip'} · ${esc(m.level)}</span><h3 style="margin-top:6px">${esc(m.title)}</h3><div class="muted">${(m.vocab || []).length} words · ${(m.qs || []).length} questions${m.type === 'song' ? ' · karaoke' : ''}</div></a>`).join('') || `<p class="muted">${isAdmin ? 'No activities yet. Add your first video or song.' : 'Öğretmenin henüz video eklemedi.'}</p>`;
    })); return;
  }
  const editor = (m) => { const f = el('mform'); if (!f) return;
    f.onsubmit = async e => { e.preventDefault(); const vid = ytId(el('murl').value.trim()); if (!vid) { el('mmsg').textContent = 'YouTube linki tanınmadı.'; return }
      const data = { type: el('mtype').value, level: el('mlv').value, title: clean(el('mtitle').value).slice(0, 80), url: el('murl').value.trim(), vid,
        classes: [...document.querySelectorAll('[name=mc]:checked')].map(x => x.value),
        vocab: parseLines(el('mvocab').value).map(l => l.split('=').map(s => s.trim())).filter(v => v[0]).map(v => [v[0], v[1] || '']).slice(0, 40),
        qs: parseLines(el('mqs').value).map(l => l.split('|').map(s => s.trim())).filter(p => p.length >= 3).map(p => ({ q: p[0], o: p.slice(1, 5) })).slice(0, 20),
        gap: String(el('mgap').value || '').slice(0, 800), speak: parseLines(el('mspeak').value).slice(0, 10), updatedAt: fb.serverTimestamp() };
      try { if (m) await fb.updateDoc(fb.doc(col, m.id), data); else { data.createdAt = fb.serverTimestamp(); await fb.addDoc(col, data) } notify('Activity saved'); location.hash = 'media' } catch (err) { el('mmsg').textContent = 'Kaydedilemedi: ' + (err.code || err.message) } };
    const d = el('mdel'); if (d) d.onclick = async () => { if (d.dataset.c !== '1') { d.dataset.c = '1'; d.textContent = 'Tap again to delete'; return } await fb.deleteDoc(fb.doc(col, m.id)); location.hash = 'media' } };
  if (id === 'new') return editor(null);
  const mid = id.startsWith('edit-') ? id.slice(5) : id;
  fb.getDoc(fb.doc(col, mid)).then(s => {
    if (!s.exists()) { const b = el('mact') || el('medit'); if (b) b.textContent = 'Not found.'; return }
    const m = { id: s.id, ...s.data() };
    if (id.startsWith('edit-')) { el('medit').outerHTML = mediaEditor(m); return editor(m) }
    renderActivity(m);
  });
}
function renderActivity(m) {
  const box = el('mact'); if (!box) return;
  const qs = (m.qs || []).map(q => ({ q: q.q, right: q.o[0], opts: shuffle(q.o) }));
  const gapHtml = esc(m.gap || '').replace(/\[([^\]]{1,30})\]/g, (_, w) => `<input class="gapin gapw" data-a="${esc(w)}" data-gap="${esc(w.toLowerCase())}" style="display:inline-block;width:${Math.max(4, w.length + 2)}ch;padding:4px 6px;font-size:16px" autocomplete="off" aria-label="gap">`).replace(/\n/g, '<br>');
  box.innerHTML = `<a class="crumb" href="#media">‹ Videos & songs</a><span class="chip">${m.type === 'song' ? 'Song' : 'Clip'} · ${esc(m.level)}</span><h1 style="margin-top:6px">${esc(m.title)}</h1>
   ${isAdmin ? `<p><a class="btn sm alt" href="#media-edit-${esc(m.id)}">Edit</a></p>` : ''}
   ${(m.vocab || []).length ? `<div class="sec"><h2>1. Before you ${m.type === 'song' ? 'listen' : 'watch'}: vocabulary</h2><ul class="ex">${m.vocab.map(v => `<li>${A.sayBtn(v[0])}<span><b>${esc(v[0])}</b><span class="tr">${esc(v[1])}</span></span></li>`).join('')}</ul></div>` : ''}
   <div class="sec"><h2>2. ${m.type === 'song' ? 'Listen' : 'Watch'}</h2>${embed(m.vid)}<p class="muted" style="margin-top:6px">Video YouTube'dan oynatılıyor. Açılmazsa <a href="https://www.youtube.com/watch?v=${encodeURIComponent(m.vid)}" target="_blank" rel="noopener">YouTube'da aç</a>.</p></div>
   ${qs.length ? `<div class="sec"><h2>3. Questions</h2><div id="mq" class="opts">${qs.map((q, i) => `<div class="qcard"><b>${i + 1}. ${esc(q.q)}</b><div class="opts" style="margin-top:8px">${q.opts.map(o => `<button class="opt" data-mq="${i}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div></div>` : ''}
   ${m.gap ? `<div class="sec"><h2>${qs.length ? '4' : '3'}. Fill the gaps</h2><div class="gapbox"><div class="wbank"><span class="muted" style="font-size:.85em">Drag or tap ·</span> ${shuffle([...String(m.gap).matchAll(/\[([^\]]{1,30})\]/g)].map(x => x[1])).map(a => `<button class="chip wb" data-wb="${esc(a)}">${esc(a)}</button>`).join(' ')}</div><div class="qcard" style="line-height:2.4;font-size:18px">${gapHtml}</div></div><div class="row" style="margin-top:10px"><button class="btn" id="gapcheck">Check</button><span id="gapres" class="muted"></span></div></div>` : ''}
   ${m.type === 'song' ? `<div class="sec"><h2>Karaoke</h2><p class="muted">Videoyu tam ekran aç, sınıfça ya da gruplar halinde söyleyin. Öğretmen her grubu 1-5 yıldızla puanlar.</p><div class="row"><button class="btn" id="karaoke">Start karaoke (+10 XP)</button></div></div>` : ''}
   ${(m.speak || []).length ? `<div class="sec"><h2>Speak</h2><ul class="ex">${m.speak.map(s => `<li>${A.sayBtn(s)}<span>${esc(s)}</span></li>`).join('')}</ul></div>` : ''}`;
  let done = 0;
  box.onclick = e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.mq != null) { const q = qs[+b.dataset.mq]; const ok = b.dataset.o === q.right; b.parentElement.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (o.dataset.o === q.right) o.classList.add('ok'); else if (o === b) o.classList.add('no') }); done++; A.addXP(ok ? 10 : 2); if (done === qs.length) notify('Listening task completed') }
    if (b.id === 'gapcheck') { let ok = 0, all = 0; box.querySelectorAll('[data-gap]').forEach(i => { all++; const r = i.value.trim().toLowerCase() === i.dataset.gap; if (r) ok++; i.style.borderColor = r ? 'var(--ok)' : 'var(--bad)' }); el('gapres').textContent = `${ok} / ${all} correct`; if (ok === all && !b.dataset.done) { b.dataset.done = '1'; notify('Gap-fill completed! +10 XP'); A.addXP(10) } }
    if (b.id === 'karaoke') { b.disabled = true; b.textContent = 'Sing!'; notify('Karaoke time! +10 XP'); A.addXP(10) }
  };
}

// Oyun odalarına hesapsız katılma: sitenin oturumuna karışmasın diye ayrı bir Firebase uygulamasında anonim giriş
async function misafir() {
  const mod = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js');
  const a = mod.getApps().find(x => x.name === 'misafir') || mod.initializeApp(FIREBASE_CONFIG, 'misafir'), auth = fb.getAuth(a); await auth.authStateReady();
  const u = auth.currentUser || (await fb.signInAnonymously(auth)).user; return { fb: { ...fb, auth, db: fb.getFirestore(a) }, me: u };
}
window.DOGA_CTX = () => ({ fb, me, misafir, authReady, name: profile?.name || schoolProfile?.name || me?.displayName || '' });
window.CLOUD = { has, tab, view: h => view(h) + accountLinks(h), bind, addXP, track, userId:()=>me?.uid||"", getIdToken:()=>me?.getIdToken?.()||null, guestReady:()=>authReady&&!me };
badge();
boot().catch(e => console.error('Class features could not start', e));
if (location.hash.slice(1).split('-')[0] && has(location.hash.slice(1))) A.route();
