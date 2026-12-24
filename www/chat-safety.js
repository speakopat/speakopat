/* Sohbet güvenliği: kişi engelleme ve kullanım koşulları onayı.
   Kayıt kişinin yalnızca kendisinin görebildiği accountPrefs/{uid} belgesinde ve cihazda durur; engellenen kişi bunu öğrenemez. */
export const TERMS = '2026-12-24', MAX = 200;
export const ACCEPT_TEXT = '<a href="kullanim-kosullari.html" target="_blank" rel="noopener">Kullanım koşullarını</a> ve <a href="gizlilik.html" target="_blank" rel="noopener">gizlilik politikasını</a> okudum, kabul ediyorum.';
const cleanPrefs = x => ({ blocked: [...new Set((Array.isArray(x?.blocked) ? x.blocked : []).filter(u => typeof u === 'string' && u))].slice(-MAX), terms: typeof x?.terms === 'string' ? x.terms : '' });

export function createChatSafety({ context, store, esc, wait = 4000 }) {
  let owner = '', prefs = cleanPrefs(), loading = null;
  const key = uid => 'safe.' + uid, ref = (f, uid) => f.doc(f.db, 'accountPrefs', uid);
  function load() {
    const { fb: f, me } = context(), uid = me?.uid || ''; if (owner === uid && loading) return loading;
    owner = uid; prefs = cleanPrefs(uid && store.get(key(uid), null)); if (!uid) return loading = Promise.resolve();
    return loading = Promise.race([f.getDoc(ref(f, uid)).then(s => { if (owner === uid && s.exists()) { prefs = cleanPrefs(s.data()); store.set(key(uid), prefs); } }).catch(() => {}), new Promise(r => setTimeout(r, wait))]);
  }
  // Sunucuya yazılamazsa seçim bu cihazda geçerli kalır.
  async function save(change, uid = owner) { if (!uid) return false; const next = cleanPrefs({ ...prefs, ...change }); prefs = next; store.set(key(uid), next);
    const { fb: f } = context(); try { await f.setDoc(ref(f, uid), next); return true; } catch { return false; } }
  const isBlocked = uid => prefs.blocked.includes(uid), accepted = () => prefs.terms === TERMS;
  async function block(uid) {
    const { fb: f, me } = context(); if (!uid || uid === me.uid) return 'Kendini engelleyemezsin.';
    if (!(await f.getDoc(f.doc(f.db, 'users', uid))).exists()) return 'Öğretmenini engelleyemezsin. Bir sorun varsa velinle ya da okul yönetimiyle konuş.';
    if (prefs.blocked.length >= MAX) return 'En fazla ' + MAX + ' kişi engelleyebilirsin.'; await save({ blocked: [...prefs.blocked, uid] }); return '';
  }
  const unblock = uid => save({ blocked: prefs.blocked.filter(x => x !== uid) });
  const accept = async uid => { if (uid && uid !== owner) { owner = uid; prefs = cleanPrefs(); loading = Promise.resolve(); } await save({ terms: TERMS }); };
  const gateHtml = () => `<form id="termsf"><h2>Yazmadan önce</h2><ul class="rules"><li>Kibar ol. Hakaret, tehdit, zorbalık ve ayrımcılık yasak.</li><li>Cinsel, şiddet içeren ya da yasa dışı bir şey paylaşma.</li><li>Telefon, adres, şifre gibi kişisel bilgileri yazma.</li><li>Rahatsız eden mesajı <b>Report</b> ile öğretmenine bildir, kişiyi <b>Block</b> ile engelle.</li><li>Öğretmenin bütün mesajları görebilir, silebilir ve yazmanı durdurabilir.</li></ul>
    <p><label><input type="checkbox" name="ok" required> ${ACCEPT_TEXT}</label></p><button class="btn">Kabul et ve devam et</button></form>`;
  async function listHtml() {
    if (!prefs.blocked.length) return ''; const { fb: f } = context();
    const names = await Promise.all(prefs.blocked.map(u => f.getDoc(f.doc(f.db, 'users', u)).then(s => s.exists() ? s.data().name : 'Silinmiş hesap').catch(() => 'Bilinmeyen kişi')));
    return `<details class="qcard" style="margin-top:14px"><summary><b>Blocked · Engellediklerin (${names.length})</b></summary>${prefs.blocked.map((u, i) => `<p class="row"><span>${esc(names[i])}</span> <button type="button" class="btn sm alt" data-unblock="${esc(u)}">Engeli kaldır</button></p>`).join('')}</details>`;
  }
  return { load, isBlocked, accepted, block, unblock, accept, gateHtml, listHtml };
}
