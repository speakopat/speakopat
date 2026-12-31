// Web worker: the whole game server. A worker keeps its clock when the tab is in the background.
// In: {metin}, {kaydet}, {indir}, {yukle: bytes}, {hesap: {ad, sifre}, no}, {yetki: character name, no}, connections of players {ag: 'ac', id, port}, {ag: 'veri', id, b}, {ag: 'kapat', id}.
// Out: {log}, {hazir}, {durum}, {kaydedildi}, {dosya}, {yenile}, {hesap / yetki: error text, no}, {ag: 'veri', id, b}, {ag: 'kapat', id}
importScripts('../depo.js', 'ag.js', 'kopru.js', 'baslat.js', 'kayit.js', 'calis/vt.js', 'calis/db.js', 'calis/game.js');
const F = { vt: MT2Vt, db: MT2_db, game: MT2_game };
(async () => {
  const t = performance.now(), log = s => postMessage({ log: s }), Q = new URL(self.location).searchParams, ad = Q.get('kayit') || 'gramer';
  // Two tabs with the same save would overwrite each other.
  if (!await new Promise(ok => navigator.locks.request('mt2-' + ad, { ifAvailable: true }, l => { ok(!!l); return l && new Promise(() => {}); }))) { postMessage({ acik: true }); return; }
  const D = await mt2Depo('prog/', self.location.hash.slice(1), { kok: '../', bellek: 1 }), wasm = {}; for (const n in F) wasm[n] = await D.oku(n + '.wasm');
  const [data, vt, kayit] = await Promise.all([D.oku('dosya.tar').then(mt2Tgz), D.oku('vt.tar').then(mt2Tgz), mt2Kayit.oku(ad)]); log(`dosyalar ${Math.round(performance.now() - t)} ms`);
  const s = await mt2Baslat({ factory: n => o => F[n]({ ...o, locateFile: () => URL.createObjectURL(new Blob([wasm[n]], { type: 'application/wasm' })) }), vtFiles: Object.fromEntries([...vt].map(([n, d]) => [n.replace(/^.*\//, ''), d])), kayit: kayit?.dosyalar, files: data, maps: Q.get('harita') || undefined, log });
  let last = s.vt._vt_degisim(), busy = null;
  const save = () => busy ??= (async () => { const n = s.vt._vt_degisim(); if (n !== last) { const f = s.vt.dosyalar(); await mt2Kayit.yaz(ad, f); last = n; postMessage({ kaydedildi: Date.now(), bayt: Object.values(f).reduce((a, b) => a + b.length, 0) }); } })().catch(e => log('HATA kayit ' + e)).finally(() => busy = null);
  setInterval(save, 5000); setInterval(() => postMessage({ durum: s.durum(), sql: [...s.hatalar.keys()].slice(0, 5) }), 1000);
  // Players of the page (the host itself and, through the page, friends): their connections enter the servers here.
  const oy = new Map(), node = new mt2Ag.Node(), buf = new Uint8Array(65536);
  const pump = () => { for (const [id, fd] of oy) for (;;) { const n = node.read(fd, buf); if (n > 0) { const b = buf.slice(0, n); postMessage({ ag: 'veri', id, b }, [b.buffer]); } else { if (n < 0) { node.close(fd); oy.delete(id); postMessage({ ag: 'kapat', id }); } break; } } };
  setInterval(pump, 5);
  const agMesaj = m => {
    if (m.ag === 'ac') { const fd = node.connect(m.port); if (fd < 0) postMessage({ ag: 'kapat', id: m.id }); else oy.set(m.id, fd); return; }
    const fd = oy.get(m.id); if (fd === undefined) return;
    if (m.ag === 'veri') node.write(fd, m.b); else { node.close(fd); oy.delete(m.id); }
  };
  // A new account. '' = done, else what is wrong.
  const hesapAc = ({ ad, sifre }) => {
    if (!/^[a-z0-9]{4,16}$/i.test(ad)) return 'The user name must have 4-16 English letters and digits.';
    if (!/^[a-z0-9]{4,16}$/i.test(sifre)) return 'The password must have 4-16 English letters and digits.';
    const q = x => { const r = s.vt.sor('account', x); if (r.err) throw new Error(r.err); return r.rows; };
    if (q(`SELECT id FROM account WHERE LOWER(login)=LOWER('${ad}')`).length) return 'This user name is taken.';
    q(`INSERT INTO account (login,password,social_id,status) VALUES ('${ad}',PASSWORD('${sifre}'),'1234567','OK')`); return '';
  };
  // The owner of this save makes one of their own characters an admin (F9 menu, GM commands). The server reads the list when it starts.
  const yetkiVer = ad => {
    if (!/^[A-Za-z0-9]{2,24}$/.test(ad)) return 'This character name is not valid.';
    const q = (db, x) => { const r = s.vt.sor(db, x); if (r.err) throw new Error(r.err); return r.rows; };
    const c = q('player', `SELECT account_id,name FROM player WHERE name='${ad}'`)[0]; if (!c) return 'There is no character with this name.';
    const a = q('account', `SELECT login FROM account WHERE id=${Number(c[0] ?? c.account_id)}`)[0], login = a[0] ?? a.login;
    q('common', `DELETE FROM gmlist WHERE mName='${ad}'`);
    q('common', `INSERT INTO gmlist (mAccount,mName,mContactIP,mServerIP,mAuthority) VALUES ('${login}','${ad}','','ALL','IMPLEMENTOR')`); return '';
  };
  onmessage = async ({ data: m }) => {
    try {
      if (m.ag) return agMesaj(m);
      if (m.metin) postMessage({ metin: s.text(s.run.find(x => x.n === m.metin), m.dosya).split('\n').slice(-(m.son || 40)) });
      if (m.hesap) postMessage({ hesap: hesapAc(m.hesap), no: m.no });
      if (m.yetki) { const r = yetkiVer(m.yetki); await busy; await save(); postMessage({ yetki: r, no: m.no }); }
      if (m.kaydet) { await busy; await save(); postMessage({ tamam: true }); }
      if (m.indir) postMessage({ dosya: await mt2Kayit.paketle(s.vt.dosyalar()) });
      if (m.yukle) { const f = await mt2Kayit.ac(m.yukle); s.stop(); await busy; busy = Promise.resolve(); await mt2Kayit.yaz(ad, f); postMessage({ yenile: true }); }
      if (m.oyuncu) { importScripts('calis/oyuncu.js', 'giris-ortak.js'); postMessage({ deneme: await mt2Deneme(s, F.oyuncu ??= o => MT2_oyuncu({ ...o, locateFile: f => 'calis/' + f }), m.oyuncu, x => log('oyuncu: ' + x)) }); }
    } catch (e) { postMessage({ hata: String(e.message || e), no: m.no }); }
  };
  const say = s.vt.sor('account', 'SELECT COUNT(*) AS n FROM account').rows?.[0];
  postMessage({ hazir: Math.round(performance.now() - t), kayitVar: !!kayit, hesapSayisi: Number(say?.[0] ?? say?.n ?? 0) });
})().catch(e => postMessage({ log: 'HATA ' + (e.stack || e) }));
