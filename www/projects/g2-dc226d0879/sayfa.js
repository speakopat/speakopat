// The page of the web client: menu, the server worker, friends, the two halves of a split screen, and the game itself.
//   ?oda=123456  joins that room   ?yari=1|2  a half of the split screen (made by this page itself)
//   for tests: ?sunucusuz only the client   ?boy=1280x720 fixed size   ?gizli full speed in a hidden tab   ?hemen starts without the menu
const bolmeMetni = {
  sol: 'Player 1 · WASD move · Space attack · Z pick up · 1–4 · Q/E camera · I bag',
  sag: 'Player 2 · Arrows move · Right Ctrl attack · Right Shift pick up · 7/8/9/0 · Comma/Period camera · P bag'
};

// One owner per physical key, even if focus or the keyboard layout changes before keyup.
function ortakKlavye(ana) {
  const sag = new Map(Object.entries({
    ArrowUp: 'ArrowUp', ArrowDown: 'ArrowDown', ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight',
    ControlRight: 'Space', ShiftRight: 'KeyZ', Digit7: 'Digit1', Digit8: 'Digit2',
    Digit9: 'Digit3', Digit0: 'Digit4', Comma: 'KeyQ', Period: 'KeyE', KeyP: 'KeyI'
  }));
  const yarilar = [null, null], basili = new Map(), kodla = new TextEncoder();
  let kip = null, sagCtrl = false;
  function tus(M, kod, down) {
    const b = kodla.encode(kod + '\0'), p = M._malloc(b.length);
    try { M.HEAPU8.set(b, p); M._mt2_olay_tus(p, down); }
    finally { M._free(p); }
  }
  function birak(code) {
    const k = basili.get(code);
    if (!k) return;
    basili.delete(code);
    // Two physical punctuation keys can mean the same game key.
    for (const diger of basili.values()) if (diger === k) return;
    tus(k.M, k.kod, 0);
  }
  function temizle() {
    basili.clear();
    sagCtrl = false;
    for (const w of yarilar) w?.M._mt2_olay_birak();
  }
  function sayfa(w) {
    const el = w.document.activeElement;
    return el?.isContentEditable || el?.closest('input,textarea,select,dialog,[data-menu]');
  }
  function durum() {
    const odak = yarilar.find(w => w?.document.hasFocus()) || ana;
    if (sayfa(odak)) return 'sayfa';
    if (!yarilar.every(w => w && w.M._mt2_asama() === 4)) return null;
    if (odak !== ana && odak.M._mt2_yaziyor()) return odak;
    return yarilar.find(w => w.M._mt2_yaziyor()) || 'ortak';
  }
  // A mouse click can open chat or leave the game without any keyboard event.
  function guncelle() {
    const yeni = durum();
    if (kip !== yeni) {
      for (const code of basili.keys()) birak(code);
      kip = yeni;
    }
  }
  function olay(e) {
    const { code, key, currentTarget: kaynak } = e, down = e.type === 'keydown';
    guncelle();
    if (code === 'F11' || code === 'F12') { e.stopImmediatePropagation(); return; }
    if (code === 'ControlRight' && !e.repeat) sagCtrl = down && kip === 'ortak';
    if (kip === 'sayfa') {
      // OnKey already ignores inputs and menus, but not other editable elements.
      if (kaynak !== ana && !kaynak.document.activeElement?.closest('input,dialog,[data-menu]'))
        e.stopImmediatePropagation();
      return;
    }
    if (!kip) {
      // Keep the client's normal login/selection handling. Remember keys across world entry.
      if (kaynak !== ana && down) basili.set(code, { M: kaynak.M, kod: code });
      else if (!down) basili.delete(code);
      return;
    }
    const ortak = kip === 'ortak', yerel = ['Escape', 'Enter', 'NumpadEnter'].includes(code);
    if (ortak && yerel && kaynak === ana && !basili.has(code)) return;
    e.stopImmediatePropagation();
    const ctrl = e.ctrlKey && (!sagCtrl || basili.has('ControlLeft'));
    if (kip !== kaynak || !ctrl || (code !== 'KeyC' && code !== 'KeyV')) e.preventDefault();
    if (!down) return birak(code);
    if (e.repeat || basili.has(code)) return;
    const es = ortak && (key === ',' ? 'KeyQ' : key === '.' ? 'KeyE' : sag.get(code));
    const hedef = ortak ? (yerel ? kaynak : yarilar[es ? 1 : 0]) : kip;
    const M = hedef.M, kod = es || code;
    for (const k of basili.values()) {
      if (k.M === M && k.kod === kod) { basili.set(code, k); return; }
    }
    basili.set(code, { M, kod });
    tus(M, kod, 1);
    // Match OnKey, including AltGr, without turning player two's attack into Ctrl.
    if ((!ctrl && !e.altKey && !e.metaKey) || (ctrl && e.altKey)) {
      const harf = es ? (kod === 'Space' ? ' ' : kod.replace(/^(Key|Digit)/, '').toLowerCase()) : key;
      const cp = harf.length === 1 ? harf.charCodeAt(0) :
        ({ Enter: 13, Backspace: 8, Tab: 9, Escape: 27 })[harf];
      if (cp) M._mt2_olay_harf(cp);
    }
  }
  function dinle(w) {
    w.addEventListener('keydown', olay, true);
    w.addEventListener('keyup', olay, true);
    w.addEventListener('focusin', guncelle, true);
    w.addEventListener('blur', e => {
      // Run before OnBlur. The top document regains focus after an internal transfer.
      if (w !== ana && kip) e.stopImmediatePropagation();
      else if (w !== ana) {
        // During login OnBlur itself releases these.
        for (const [code, k] of basili) if (k.M === w.M) basili.delete(code);
      }
      setTimeout(() => { if (!ana.document.hasFocus()) temizle(); else guncelle(); }, 0);
    });
  }
  dinle(ana);
  ana.document.addEventListener('visibilitychange', () => { if (ana.document.hidden) temizle(); });
  setInterval(guncelle, 50);
  return (i, w) => {
    yarilar[i - 1] = w;
    dinle(w);
    w.addEventListener('pagehide', e => {
      temizle();
      if (!e.persisted) yarilar[i - 1] = null;
    });
  };
}

if (typeof window === 'undefined') module.exports = ortakKlavye;
else (async () => {
  const Q = new URLSearchParams(location.search), $ = i => document.getElementById(i), K = window.kayit = { log: [], hata: [], sunucu: [] };
  const say = t => { $('s').textContent = t; }, ac = (...i) => { for (const x of ['ana', 'hesapform', 'yeniden']) $(x).hidden = !i.includes(x); $('d').hidden = false; }, yari = Number(Q.get('yari')) || 0;
  if (Q.has('gizli')) {
    const w = new Worker(URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 16)']))), q = new Map(); let n = 0;
    window.requestAnimationFrame = f => { q.set(++n, f); return n; }; window.cancelAnimationFrame = i => q.delete(i);
    w.onmessage = () => { const a = [...q.values()]; q.clear(); for (const f of a) f(performance.now()); };
  }
  addEventListener('error', e => { const x = e.error; if (K.coktu || !window.M || !(x instanceof WebAssembly.RuntimeError || x instanceof WebAssembly.Exception)) return; K.coktu = true; K.hata.push('COKTU ' + (x.stack || x)); say('The game stopped unexpectedly. Your character is saved; restart and go on.'); ac('yeniden'); });
  // The files are encrypted; the key is the part of the link after #k= and is never sent to a server.
  const ANAHTAR = (location.hash.match(/k=([\w-]{43})/) || [])[1] || localStorage.getItem('mt2-anahtar') || '';
  if (!ANAHTAR) { say('This page opens with a private link.'); $('d').hidden = false; return; }
  localStorage.setItem('mt2-anahtar', ANAHTAR); const prog = () => prog.d ??= mt2Depo('prog/', ANAHTAR, { bellek: 1 });
  if (window.isSecureContext && navigator.serviceWorker && !yari) navigator.serviceWorker.register('sw.js').catch(() => { });
  $('yeniden').onclick = () => location.reload();

  // ---- the server: in this page, or a friend's
  let hub = null, sunucu = null, bekleyen = new Map(), no = 0, kanal = null;
  const cevap = (n, v) => { bekleyen.get(n)?.(v); bekleyen.delete(n); };
  const sor = window.mt2Sor = (tur, v) => yari ? parent.mt2Sor(tur, v) : new Promise(ok => { bekleyen.set(++no, ok); if (kanal) kanal.gonder({ soru: { [tur]: v }, no }); else isci.postMessage({ [tur]: v, no }); });
  const sunucuAc = () => sunucu ??= new Promise((ok, yok) => {
    const isci = window.isci = new Worker('sunucu/isci.js' + (Q.get('harita') ? '?harita=' + encodeURIComponent(Q.get('harita')) : '') + '#' + ANAHTAR); hub = mt2Hub(m => isci.postMessage(m));
    isci.onmessage = ({ data: m }) => {
      if (m.ag) return hub.gelen(m); if (m.log) return K.sunucu.push(m.log);
      if (m.no !== undefined) return cevap(m.no, m.hesap ?? m.yetki ?? m.hata ?? ''); if (m.dosya) return dosyaVer(m.dosya); if (m.yenile) return location.reload(); if (m.hata) { K.hata.push(m.hata); $('ms').textContent = 'That did not work: ' + m.hata; return; }
      Object.assign(K, m); if (m.hazir) ok(); if (m.acik) yok(new Error('The game is open in another tab. Close that one first.'));
    };
    isci.onerror = e => yok(new Error('The server could not start: ' + e.message));
  });
  const odayaGir = async kod => {
    say('Joining the room...'); let kapandi = false;
    kanal = await mt2Oda.katil(kod, 'Player', { gelen: m => m.cevap !== undefined ? cevap(m.no, m.cevap) : hub.gelen(m), koptu: () => { if (kapandi) return; kapandi = true; hub.hepsiBitti(); say('The connection to your friend was lost. Your character is saved in their game.'); ac('yeniden'); } });
    hub = mt2Hub(m => kanal.gonder(m)); sunucu = Promise.resolve(); $('kayitlar').hidden = $('arkadas').hidden = $('yetki').hidden = true;
  };
  const kopru = window.mt2Yeni = () => { let k; const a = mt2Kopru(m => k.gelen(m)); k = hub.yeni(m => a.gelen(m)); return a; };

  function reportHTML(data) {
    const escape = value => String(value).replace(/[&<>"']/g, c => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    })[c]);
    const score = (r, e) => Math.floor(100 * r / Math.max(1, +r + +e)) + '%';
    const records = data.split('|');
    const [date, since, level, right, wrong, days, streak, gold, silver, bronze, due, total, gm, name] = records.shift().split(':');
    const rows = records.map(record => {
      const [n, lv, r, e, medal, ...title] = record.split(':');
      return {lv, title:title.join(':'), r, e, medal:['-', 'Bronze', 'Silver', 'Gold'][medal]};
    });
    const cells = values => '<tr>' + values.map(v => '<td>' + escape(v) + '</td>').join('') + '</tr>';
    const next = rows.filter(row => +row.r + +row.e >= 3).slice(0, 10);
    const heading = 'Grammar Metin2 - Learning report';
    return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
      <title>${heading}</title><style>
      body{max-width:900px;margin:auto;padding:24px;color:#182c40;background:white;font:16px/1.5 system-ui,sans-serif}
      h1,h2{line-height:1.2} h2{margin:1.5em 0 .5em;font-size:1.25em}
      table{border-collapse:collapse;width:100%;font-size:14px}td,th{padding:6px;text-align:left;border-bottom:1px solid #cad4df}
      th{background:#eaf0f6}tr{break-inside:avoid}ol{columns:2}li{break-inside:avoid}
      nav{position:sticky;top:0;background:white;padding:8px 0}button{padding:9px 14px;margin-right:8px;cursor:pointer}
      @media print{nav{display:none}body{padding:0;font-size:11pt}table{font-size:10pt}h2{break-after:avoid}}
      </style><body><h1>${heading}</h1>
      <h2>${escape(name)} &middot; ${escape(level)} &middot; ${escape(date)}</h2>
      <p>Right ${escape(right)} &nbsp; Wrong ${escape(wrong)} &nbsp; Accuracy ${score(right, wrong)}<br>
      Active days ${escape(days)} &nbsp; Daily streak ${escape(streak)} &nbsp; Review ${escape(due)} due of ${escape(total)}<br>
      Gold ${escape(gold)} &nbsp; Silver ${escape(silver)} &nbsp; Bronze ${escape(bronze)}</p>
      <p>Topic mistakes and active days since ${escape(since)}.</p>
      <h2>Next to practise</h2>${next.length ? '<ol>' + next.map(row => '<li>' + escape(row.title) + ' (' + score(row.r,row.e) + ')</li>').join('') + '</ol>' : '<p>Try three questions in a topic first.</p>'}
      <h2>All topics with answers</h2><table><thead><tr><th>Level</th><th>Topic</th><th>Right</th><th>Wrong</th><th>Score</th><th>Medal</th></tr></thead>
      <tbody>${rows.map(row => cells([row.lv,row.title,row.r,row.e,score(row.r,row.e),row.medal])).join('')}</tbody></table></body></html>`;
  }

  window.mt2Report = data => {
    const html = reportHTML(data);
    // A modal frame keeps keyboard and pointer events outside the game's document.
    const dialog = document.createElement('dialog'), frame = document.createElement('iframe');
    dialog.style.cssText = 'width:96vw;height:94vh;border:0;padding:0';
    frame.style.cssText = 'display:block;width:100%;height:100%;border:0';
    frame.title = 'Learning report';
    dialog.append(frame);
    dialog.onclose = () => { dialog.remove(); document.getElementById('canvas').focus(); };
    frame.onload = () => {
      const doc = frame.contentDocument, nav = doc.createElement('nav');
      doc.body.prepend(nav);
      const button = (label, action) => {
        const b = doc.createElement('button');
        b.textContent = label;
        b.onclick = action;
        nav.append(b);
      };
      button('Print', () => frame.contentWindow.print());
      button('Save as file', () => {
        const a = doc.createElement('a');
        a.href = URL.createObjectURL(new Blob([html], {type:'text/html;charset=utf-8'}));
        a.download = 'learning-report.html';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      });
      button('Close', () => dialog.close());
      doc.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); dialog.close(); } });
      nav.firstChild.focus();
    };
    frame.srcdoc = html;
    document.body.append(dialog);
    dialog.showModal();
    frame.focus();
  };
  // ---- reads a sentence aloud with the voice of the device
  window.mt2Soyle = t => { const s = window.speechSynthesis; if (!s) return; s.cancel(); const u = new SpeechSynthesisUtterance(t), v = s.getVoices().filter(x => /^en[-_]/i.test(x.lang)); u.voice = v.find(x => /GB/i.test(x.lang) && x.localService) || v.find(x => x.localService) || v[0] || null; u.lang = u.voice?.lang || 'en-GB'; u.rate = .9; s.speak(u); };

  // ---- the game
  const oyna = async ag => {
    const canvas = $('canvas'), tam = devicePixelRatio > 1 && matchMedia('(pointer:coarse)').matches ? Math.min(devicePixelRatio, 1.5) : 1, sabit = Q.get('boy')?.split('x').map(Number), olc = () => { const w = innerWidth * tam, h = innerHeight * tam, k = Math.max(1, 800 / w, 600 / h); return [Math.round(w * k), Math.round(h * k)]; }, boy = sabit || olc();
    canvas.width = boy[0]; canvas.height = boy[1];
    const fit = () => { const k = Math.min(innerWidth / canvas.width, innerHeight / canvas.height); canvas.style.width = canvas.width * k + 'px'; canvas.style.height = canvas.height * k + 'px'; }; fit(); addEventListener('resize', fit);
    // Full screen, a larger window, a turned phone: in the world the game itself takes the new size (elsewhere the picture is only scaled). Not while somebody writes: that is the keyboard of the phone.
    let once = ''; if (!sabit) setInterval(() => { const M = window.M; if (!M?._mt2_olay_boyut || K.coktu || M._mt2_asama() !== 4 || M._mt2_yaziyor()) return; const b = olc(), yeni = b + ''; if (yeni === once && (b[0] !== canvas.width || b[1] !== canvas.height)) { M._mt2_olay_boyut(b[0], b[1]); fit(); } once = yeni; }, 400);
    say('Loading the game...'); const [E, D, wasm] = await Promise.all([mt2Depo('veri/', ANAHTAR, { bellek: 24 }), mt2Depo('../m2-89a9173a55/veri/', ANAHTAR, { bellek: matchMedia('(pointer:coarse)').matches || yari ? 72 : 160 }), prog().then(d => d.oku('istemci.wasm'))]);
    const M = window.M = await mt2Istemci({ mt2DxtYok: Q.has('dxtyok'), locateFile: () => URL.createObjectURL(new Blob([wasm], { type: 'application/wasm' })), canvas, mt2Ag: ag, print: t => K.log.push(t), printErr: t => { K.hata.push(t); console.warn(t); }, bitti: () => { say('The game is closed.'); ac('yeniden'); }, acilamadi: () => { throw new Error('The game could not start.'); } });
    for (const n in E.dosyalar) delete D.dosyalar[n]; mt2Dosya(M.FS, '/oyun', D); mt2Dosya(M.FS, '/oyun', E); M.dosya = D;
    M.FS.writeFile('/oyun/metin2.cfg', `WIDTH ${boy[0]}\nHEIGHT ${boy[1]}\nBPP 32\nFREQUENCY 60\nSOFTWARE_CURSOR 0\nOBJECT_CULLING 1\nVISIBILITY 3\nMUSIC_VOLUME 0.500\nVOICE_VOLUME 5\nGAMMA 3\nIS_SAVE_ID 0\nSAVE_ID 0\nWINDOWED 1\nUSE_DEFAULT_IME 0\nSOFTWARE_TILING 0\nSHADOW_LEVEL 0\n`);
    say('Starting the server...'); await sunucu; say('Starting the game...'); await new Promise(r => setTimeout(r, 30));
    if (yari) parent.mt2Klavye?.(yari, window);
    const t = performance.now(); M.callMain([]); K.acilisMs = Math.round(performance.now() - t); $('d').hidden = true; if (Q.has('dokun') || matchMedia('(any-pointer:coarse)').matches) mt2Dokun(M, canvas); if (!yari) $('ust').hidden = false; canvas.focus(); if (hesap) girisYaz(hesap);
  };
  const dene = f => async e => { e?.preventDefault?.(); const d = document.querySelectorAll('#d button'); d.forEach(x => x.disabled = true); try { await f(e); } catch (x) { K.hata.push(String(x.stack || x)); console.error(x); say(x.message || 'Something went wrong.'); if (window.M || sunucu) ac('yeniden'); else ac('ana'); } finally { d.forEach(x => x.disabled = false); } };
  // The account is written into the game's own login screen. It is remembered once it has worked.
  const YER = () => 'gm2-hesap' + (yari || '') + (kanal ? '-oda' : ''), hatirla = () => { try { return JSON.parse(localStorage.getItem(YER())); } catch { return null; } }; let hesap = null;
  const girisYaz = async h => {
    const bek = ms => new Promise(r => setTimeout(r, ms)), tus = (c, d) => { const b = new TextEncoder().encode(c + '\0'), p = M._malloc(b.length); M.HEAPU8.set(b, p); M._mt2_olay_tus(p, d); M._free(p); }, bas = async (c, k) => { tus(c, 1); M._mt2_olay_harf(k); await bek(60); tus(c, 0); await bek(60); };
    for (let i = 0; !M._mt2_yaziyor(); i++) { if (i > 200) return; await bek(100); } await bek(600);
    for (const c of h.ad) M._mt2_olay_harf(c.codePointAt(0)); await bek(200); await bas('Tab', 9); for (const c of h.sifre) M._mt2_olay_harf(c.codePointAt(0)); await bek(200); await bas('Enter', 13);
    for (let i = 0; i < 300; i++) { await bek(200); if (M._mt2_asama() > 1) { localStorage.setItem(YER(), JSON.stringify(h)); return; } }
  };
  let sonra = null;
  let baska = false; const basla = async f => { sonra = f; ac(); say('Starting the server...'); await sunucu; if (!kanal && !K.hesapSayisi) localStorage.removeItem(YER()); hesap = baska ? null : hatirla(); if (hesap || Q.has('hemen')) return f();
    const ilk = !kanal && !K.hesapSayisi; say(''); $('hesapyazi').textContent = kanal ? 'To play in your friend\'s game you need an account there.' : ilk ? 'There is no account in this browser yet. Make one for yourself.' : 'Which account do you want to play with?'; $('hesapvar').hidden = ilk; $('hesapac').classList.toggle('buyuk', ilk); ac('hesapform'); $('ad').focus(); };
  const tek = () => { ac(); return oyna(kopru()); };
  const bolunmus = () => {
    window.mt2Klavye = ortakKlavye(window);
    $('d').hidden = true; $('canvas').hidden = true; $('ust').hidden = false; const b = document.createElement('div'); b.id = 'bolme';
    for (const i of [1, 2]) { const f = document.createElement('iframe'); f.title = 'Player ' + i; f.src = '?yari=' + i + (Q.has('gizli') ? '&gizli' : '') + '#k=' + ANAHTAR; f.allow = 'fullscreen; gamepad; autoplay'; b.append(f); } $('ust').before(b);
  };
  const katil = dene(async () => { ac(); await odayaGir($('kod').value.trim()); await basla(tek); });
  $('oyna').onclick = dene(() => { sunucuAc(); return basla(tek); }); $('bol').onclick = dene(() => { sunucuAc(); return basla(bolunmus); }); $('katilform').onsubmit = katil;
  $('degis').onclick = dene(() => { baska = true; sunucuAc(); return basla(tek); }); $('hesapform').onsubmit = dene(async e => { const h = { ad: $('ad').value.trim(), sifre: $('sifre').value }; if (e.submitter?.id !== 'hesapvar') { const r = await sor('hesap', h); if (r) { say(r); return; } } $('sifre').value = ''; hesap = h; await sonra(); });

  // ---- the menu inside the game
  const M_ = $('menu'), ms = t => { $('ms').textContent = t; }, dugme = (el, f) => { const g = async e => { e.preventDefault(); el.disabled = true; try { await f(); } catch (x) { console.error(x); ms(x.message || 'Something went wrong.'); } finally { el.disabled = false; } }; if (el.tagName === 'FORM') el.onsubmit = g; else el.onclick = g; };
  $('menuac').onclick = () => { ms(''); M_.showModal(); }; $('kapat').onclick = () => M_.close(); M_.addEventListener('close', () => $('canvas').focus());
  let oda = null; const adres = () => { const u = new URL(location.href); u.search = '?oda=' + oda.kod; u.hash = 'k=' + ANAHTAR; return u.href; };
  dugme($('odaac'), async () => {
    if (oda) return; ms('Opening the room...');
    oda = await mt2Oda.kur({
      yeni: (gonder, ad) => { let hesap = 0; const k = hub.yeni(gonder); return { gelen: async m => { if (m.ag) return k.gelen(m); const h = m.soru.hesap; if (h && ++hesap <= 5) gonder({ cevap: await sor('hesap', { ad: String(h.ad), sifre: String(h.sifre) }), no: m.no }); else gonder({ cevap: 'That is not allowed.', no: m.no }); }, bitti: () => k.bitti() }; },
      degisti: a => { $('gelenler').textContent = a.length ? `Friends connected: ${a.length}` : 'Nobody is connected right now.'; },
    });
    $('odakod').textContent = oda.kod; $('qr').innerHTML = mt2QrSvg(adres()); $('oda').hidden = false; $('odaac').hidden = true; ms('');
  });
  dugme($('kopyala'), async () => { await navigator.clipboard.writeText(adres()); ms('The link is copied.'); });
  dugme($('yenihesap'), async () => { const r = await sor('hesap', { ad: $('ad2').value.trim(), sifre: $('sifre2').value }); ms(r || 'The account is ready. Leave the game and log in with it.'); if (!r) $('yenihesap').reset(); });
  dugme($('yetki'), async () => { const r = await sor('yetki', $('kr').value.trim()); ms(r || 'Done. It works after you reload the page and log in.'); });
  const dosyaVer = b => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([b])); a.download = 'grammar-metin2-' + new Date().toISOString().slice(0, 10) + '.mt2kayit'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); ms('The save file is downloaded.'); };
  $('indir').onclick = () => isci.postMessage({ indir: 1 }); $('yukle').onclick = () => $('dosya').click();
  $('kayitac').onclick = () => $('dosya').click();
  $('dosya').onchange = async e => { const f = e.target.files[0]; if (!f) return; e.target.value = ''; const y = t => { say(t); ms(t); }; if (!confirm('The save in this browser will be replaced by the file you chose. Go on?')) return; try { y('Loading the save...'); await sunucuAc(); const v = new Uint8Array(await f.arrayBuffer()); for (const x of ['', 1, 2]) localStorage.removeItem('gm2-hesap' + x); isci.postMessage({ yukle: v }); } catch (x) { y(x.message); } };
  $('tam').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => ms('This device does not support full screen.')); M_.close(); };

  if (yari) return dene(async () => {
    const bilgi = document.createElement('div');
    bilgi.textContent = yari === 1 ? bolmeMetni.sol : bolmeMetni.sag;
    bilgi.style.cssText = 'position:fixed;top:44px;left:50%;transform:translateX(-50%);z-index:100;pointer-events:none;box-sizing:border-box;width:max-content;max-width:94%;text-align:center;padding:5px;background:#000c;color:white;font-size:min(12px,2.45vw)';
    document.body.append(bilgi);
    const bak = setInterval(() => { if (window.M?._mt2_asama?.() !== 4) return; clearInterval(bak); setTimeout(() => bilgi.remove(), 12000); }, 500);	// the line goes 12 s after entering the game
    sunucu = Promise.resolve(); hesap = hatirla() || (yari === 1 ? JSON.parse(localStorage.getItem('gm2-hesap') || 'null') : null); const git = () => { ac(); return oyna(parent.mt2Yeni()); }; if (hesap) return git();
    sonra = git; say(''); $('hesapyazi').textContent = 'Which account does player ' + yari + ' use?'; ac('hesapform');
  })();
  if (Q.has('sunucusuz')) { sunucu = Promise.resolve(); return dene(() => oyna(null))(); }
  if (Q.has('hemen')) return dene(async () => { sunucuAc(); await sunucu; await tek(); })();
  if (Q.has('oda')) { $('kod').value = Q.get('oda'); return katil(); }
  $('degis').hidden = !hatirla(); if (hatirla()) $('oyna').textContent = 'Play (' + hatirla().ad + ')'; say(''); ac('ana');
})();
