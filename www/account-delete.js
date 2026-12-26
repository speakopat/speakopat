/* Hesap silme: önce şifre doğrulanır, sonra kişiye ait kayıtlar, en son giriş hesabı silinir.
   Her adım yinelenebilir; yarıda kalırsa giriş hesabı durur ve kullanıcı yeniden deneyebilir. */
const ENDED_AFTER = 3 * 3600e3; // kurallardaki süreyle aynı: biten ya da 3 saati geçen oyun

export async function eraseAccount(f, uid, classes = [], step = () => {}) {
  const ref = (...p) => f.doc(f.db, ...p), col = (...p) => f.collection(f.db, ...p);
  const own = async (c, field) => (await f.getDocsFromServer(field ? f.query(c, f.where(field, '==', uid)) : c)).docs.map(d => d.ref);
  const wipe = async refs => { for (let i = 0; i < refs.length; i += 400) { const b = f.writeBatch(f.db); refs.slice(i, i + 400).forEach(r => b.delete(r)); await b.commit(); } };
  // İlk istek yeni kuralları da sınar: kurallar yayınlanmadıysa hiçbir şey silinmeden durur.
  step('Okul kaydı'); await f.deleteDoc(ref('schoolEnrollments', uid));
  // Profil her denemede sunucudan okunur; sayfadaki kopya yarıda kalmış bir silmeden sonra eskimiş olur.
  const [{ cls, approved } = {}, { schoolId, role } = {}] = (await Promise.all(['users', 'schoolProfiles'].map(c => f.getDocFromServer(ref(c, uid))))).map(s => s.data());
  if (cls && approved) {
    step('Canlı oyun sonuçları');
    const games = (await f.getDocsFromServer(f.query(col('games'), f.where('classes', 'array-contains', cls)))).docs, ready = [];
    for (const g of games) { const x = g.data(), at = x.createdAt?.toMillis?.() || 0;
      if (x.phase === 'end' || Date.now() - at > ENDED_AFTER + 60e3) ready.push(g.ref);
      else if ((await f.getDocFromServer(f.doc(g.ref, 'players', uid))).exists()) throw Object.assign(Error('playing'), { code: 'spk/playing' }); }
    for (let i = 0; i < ready.length; i += 10) await Promise.all(ready.slice(i, i + 10).map(async g => wipe([...await own(f.collection(g, 'answers'), 'uid'), f.doc(g, 'players', uid)])));
    // Mesaj silme izni yalnızca sınıftan çıkmış hesaba açıktır.
    await f.updateDoc(ref('users', uid), { approved: false });
  }
  step('Mesajlar');
  await wipe((await Promise.all(classes.map(c => own(col('classes', c, 'messages'), 'uid')))).flat());
  await wipe([...await own(col('dms', uid, 'messages')), ref('dms', uid), ...await own(col('reports'), 'by')]);
  await own(col('gameReports'), 'by').then(wipe).catch(e => { if (e.code !== 'permission-denied') throw e; });
  step('İlerleme ve skorlar');
  await wipe([ref('progress', uid), ref('raceScores', uid), ...await own(col('raceDuels'), 'from'), ...await own(col('raceDuels'), 'to')]);
  // Bu kaydın kuralı henüz yayınlanmadıysa kayıt da oluşamamıştır; silme bu yüzden durmasın.
  await f.deleteDoc(ref('accountPrefs', uid)).catch(e => { if (e.code !== 'permission-denied') throw e; });
  await f.deleteDoc(ref('todoLists', uid)).catch(e => { if (e.code !== 'permission-denied') throw e; });
  await f.deleteDoc(ref('gameSaves', uid)).catch(e => { if (e.code !== 'permission-denied') throw e; });
  step('Aile kayıtları');
  await wipe([ref('familyReports', uid), ref('families', uid)]);
  await wipe(await own(col('familyThreads', uid, 'messages')));
  if (role === 'teacher' && schoolId) { step('Davet kodları ve video dökümleri');
    await wipe([...await own(col('schoolInvites'), 'teacherId'), ...await own(col('schools', schoolId, 'videos'), 'teacherId')]); }
  step('Profil'); await wipe([ref('schoolProfiles', uid), ref('users', uid)]);
}

export const STUDENT_MAIL = '@students.speakopat.app';
export const errorText = e => ({
  'auth/wrong-password': 'Şifre ya da PIN yanlış. Hiçbir şey silinmedi.', 'auth/invalid-credential': 'Şifre ya da PIN yanlış. Hiçbir şey silinmedi.', 'auth/missing-password': 'Şifreni ya da PIN’ini yaz.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Birkaç dakika sonra yeniden dene.', 'auth/network-request-failed': 'İnternet bağlantısı yok. Bağlanınca yeniden dene.', unavailable: 'İnternet bağlantısı yok. Bağlanınca yeniden dene.',
  'permission-denied': 'Kayıtlar silinemedi, hesabın duruyor. Gizlilik politikasındaki adrese yaz, biz silelim.', 'spk/playing': 'Şu an süren bir canlı oyundasın. Oyun bitince yeniden dene.' })[e?.code] || 'Silme tamamlanamadı, hesabın duruyor. Yeniden dene. (' + (e?.code || e?.message || 'hata') + ')';

export function createAccountDelete({ context, esc, clearDevice, forgetTodo }) {
  let done = false, busy = false;
  const what = `<ul class="rules"><li>Adın, kullanıcı adın ya da e-postan ve giriş bilgin</li><li>Profil resmin, XP’n, konu başarın ve son yanlışların</li><li>Sınıf sohbetindeki mesajların ve öğretmeninle yazışman</li><li>Engellediklerinin listesi ve koşul onayın</li><li>To-do list’in ve hatırlatıcıların</li><li>Orman 10.5 Run rekorun ve meydan okumaların</li><li>Sınıf canlı oyunlarındaki oyuncu kaydın ve cevapların</li><li>Aile hesabıysa rapor ve mesajlar</li></ul>
   <p class="muted">Bitmiş oyunların sonuç tablosunda görünen adın kalabilir. Neyin neden kaldığını <a href="gizlilik.html#silme">gizlilik politikasında</a> okuyabilirsin.</p>`;
  function view() {
    const { fb: f, me, isAdmin, schoolProfile } = context();
    if (done && !me) return `<h1>Hesabın silindi</h1><p>Hesabın ve sana ait kayıtlar silindi. Dersleri hesap açmadan kullanmaya devam edebilirsin.</p><a class="btn" href="#home">Ana sayfa</a>`;
    if (!f) return '<h1>Hesabımı sil</h1><p class="muted">Bağlanıyor…</p>';
    if (!me) return `<h1>Hesabımı sil</h1><p>Hesabını silmek için önce giriş yap, sonra bu sayfaya dön.</p><div class="row"><a class="btn" href="#login">Kullanıcı adı ve PIN ile giriş</a><a class="btn alt" href="#account">E-posta ile giriş</a></div>
     <div class="sec"><h2>Silinecek bilgiler</h2>${what}</div><div class="sec"><h2>Giriş yapamıyorsan</h2><p>PIN’ini ya da şifreni unuttuysan <a href="gizlilik.html#iletisim">gizlilik politikasındaki adrese</a> kullanıcı adını ve sınıfını yaz.</p></div>`;
    if (isAdmin) return `<h1>Hesabımı sil</h1><p>Bu bir yönetici hesabı. Sınıfların ona bağlı olduğu için buradan silinemez.</p><a class="btn alt" href="#class">Geri dön</a>`;
    const mail = String(me.email || ''), student = mail.endsWith(STUDENT_MAIL);
    return `<a class="crumb" href="#${schoolProfile ? 'account' : 'class'}">‹ Vazgeç</a><h1>Hesabımı sil</h1><p>Giriş yapılan hesap: <b>${esc(student ? mail.slice(0, -STUDENT_MAIL.length) : mail)}</b></p>
     <div class="sec"><h2>Silinecek bilgiler</h2>${what}${schoolProfile?.role === 'teacher' ? '<p><b>Öğretmen hesabı:</b> davet kodların ve eklediğin video dökümleri de silinir. Okulun ve sınıf adların kalır; öğrencilerinin hesapları silinmez ama yeni bir öğretmenin koduyla yeniden katılmaları gerekir.</p>' : ''}</div>
     <form id="delf" class="qcard" style="max-width:560px"><label>${student ? 'PIN (6 rakam)' : 'Parola'}<br><input class="namein" name="pw" type="password" ${student ? 'inputmode="numeric" maxlength="6"' : ''} required autocomplete="current-password"></label>
     <p><label><input type="checkbox" name="sure" required> Silinen hesabın geri getirilemeyeceğini biliyorum.</label></p>
     <p><label><input type="checkbox" name="device"> Bu cihazdaki ders ve oyun ilerlemesini de sil.</label></p>
     <button class="btn" style="background:#c62828;border-color:#c62828;color:#fff">Hesabımı kalıcı olarak sil</button><p id="delmsg" role="status"></p></form>`;
  }
  function bind() {
    const form = document.getElementById('delf'); if (!form) return;
    const msg = t => { const m = document.getElementById('delmsg'); if (m) m.textContent = t; };
    form.onsubmit = async e => {
      e.preventDefault(); if (busy) return; busy = true; const b = form.querySelector('button'); b.disabled = true;
      const { fb: f, me, classes } = context(), device = form.device.checked; let erased = false;
      try {
        msg('Şifren kontrol ediliyor…'); await f.reauthenticateWithCredential(me, f.EmailAuthProvider.credential(me.email, form.pw.value));
        await eraseAccount(f, me.uid, classes, s => msg('Siliniyor: ' + s + '…'));
        erased = true; msg('Giriş hesabı siliniyor…'); done = true; const uid = me.uid; await f.deleteUser(me);
        await forgetTodo?.(uid); if (device) clearDevice();
      } catch (err) { done = false; console.error(err); msg(erased ? 'Kayıtların silindi ama giriş hesabın silinemedi. Bağlantını kontrol edip düğmeye yeniden bas.' : errorText(err)); b.disabled = false; }
      finally { busy = false; }
    };
  }
  return { view, bind };
}
