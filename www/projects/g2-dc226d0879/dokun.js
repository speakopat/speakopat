// Touch controls: a stick, action buttons, the camera with one finger, zoom with two, and a line for writing.
//   mt2Dokun(M, canvas)  M: the running game.  One tap: click.  Long press: right click.  Drag on a window: moves it.
//   On an item: a tap opens the choices (use, move, split, quick slot), a held finger picks it up and carries it, two taps use it.  Two fingers on a window: zoom and move the picture.
globalThis.mt2Dokun = function (M, canvas) {
  const tus = (() => { const e = new TextEncoder(); return (code, down) => { const b = e.encode(code + '\0'), p = M._malloc(b.length); M.HEAPU8.set(b, p); M._mt2_olay_tus(p, down ? 1 : 0); M._free(p); }; })();
  const bas = (...c) => { c.forEach(x => tus(x, 1)); setTimeout(() => c.reverse().forEach(x => tus(x, 0)), 70); };
  const kok = document.createElement('div'); kok.id = 'dokun';
  kok.innerHTML = `<div id="cubuk" aria-hidden="true"><i></i></div>
    <div id="eylem"><button data-tut="Space" class="vur">Hit</button><button data-tek="KeyZ">Pick up</button><button data-tek="ControlLeft KeyG">Horse</button><button data-tek="KeyV">Skills</button></div>
    <div id="yuva">${['1', '2', '3', '4', 'F1', 'F2', 'F3', 'F4'].map(k => `<button data-tut="${k.length < 2 ? 'Digit' + k : k}">${k}</button>`).join('')}</div>
    <div id="pencere"><button id="yazac">Chat</button><button data-tek="KeyI" id="canta">Bag</button><button data-tek="F7">Grammar</button><button id="dahaac" aria-expanded="false">Windows</button><div id="daha" hidden><button data-tek="KeyC">Character</button><button data-tek="KeyN">Quests</button><button data-tek="KeyM">Map</button><button data-tek="F9">F9 menu</button><button data-tek="Escape">Close / Esc</button><button id="gizle">Hide the buttons</button></div></div>
    <button id="normal" hidden>Normal size</button>
    <div id="secim" role="menu" hidden><button data-is="kullan">Use / Buy</button><button data-is="tasi">Move</button><button data-is="bol">Split</button><button data-is="kisayol">Quick slot</button><button data-is="kapat" aria-label="Close">✕</button></div>
    <canvas id="buyutec" width="260" height="260" hidden></canvas>
    <form id="yazi" data-menu hidden><input id="yazigir" aria-label="Write in the game" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send"><button>Send</button><button type="button" id="yazikapat" aria-label="Stop writing">✕</button></form>`;
  document.body.append(kok); const $ = i => kok.querySelector('#' + i);

  // ---- the stick: eight directions with the arrow keys
  const YON = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'], cubuk = $('cubuk'), top = cubuk.firstElementChild; let basili = [], parmak = null;
  const yon = a => { for (const k of basili) if (!a.includes(k)) tus(k, 0); for (const k of a) if (!basili.includes(k)) tus(k, 1); basili = a; };
  const it = t => {
    const r = cubuk.getBoundingClientRect(), R = r.width / 2; let x = (t.clientX - r.left - R) / R, y = (t.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    top.style.transform = `translate(${x * R * .6}px,${y * R * .6}px)`; if (l < .25) return yon([]);
    const s = Math.round(Math.atan2(x, -y) / (Math.PI / 4) + 8) % 8; yon(s & 1 ? [YON[s >> 1], YON[((s >> 1) + 1) % 4]] : [YON[s >> 1]]);
  };
  const birak = () => { parmak = null; top.style.transform = ''; yon([]); };
  // Pointer events, not touch events: a browser gives touch events only to the half of a split screen that was touched first.
  const dinle = (el, f) => {
    for (const [n, k] of [['pointerdown', 'start'], ['pointermove', 'move'], ['pointerup', 'end'], ['pointercancel', 'cancel']]) el.addEventListener(n, e => { if (e.pointerType === 'mouse') return; e.preventDefault(); f(k, [{ identifier: e.pointerId, clientX: e.clientX, clientY: e.clientY }]); });
    el.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); el.addEventListener('contextmenu', e => e.preventDefault());
  };
  dinle(cubuk, (n, ts) => { for (const t of ts) { if (n === 'start' && parmak === null) { parmak = t.identifier; gizle(false); secKapat(); buyut(1); } if (t.identifier !== parmak) continue; if (n === 'end' || n === 'cancel') birak(); else it(t); } });

  // ---- buttons
  const daha = v => { $('daha').hidden = !v; $('dahaac').setAttribute('aria-expanded', String(v)); };
  for (const b of kok.querySelectorAll('button[data-tut],button[data-tek]')) {
    const tut = b.dataset.tut, tek = b.dataset.tek?.split(' '), f = down => { b.classList.toggle('basik', down); if (tut) tus(tut, down); else if (down) { bas(...tek); if (b.closest('#pencere')) { daha(false); if (tek[0] !== 'Escape') gizle(true); } } };
    dinle(b, n => { if (n !== 'move') f(n === 'start'); }); b.onmousedown = () => { f(true); addEventListener('mouseup', () => f(false), { once: true }); };
  }
  // Windows open on the right, under the buttons: these go away until the stick is used again.
  const gizle = v => document.body.classList.toggle('sade', v); $('gizle').onclick = () => { gizle(true); daha(false); };
  $('dahaac').onclick = () => daha($('daha').hidden);

  // ---- writing: what stands in the page's line is kept the same in the game's line
  const yazi = $('yazi'), gir = $('yazigir'); let eski = '';
  const harf = c => M._mt2_olay_harf(c.codePointAt(0)), sil = () => { tus('Backspace', 1); M._mt2_olay_harf(8); tus('Backspace', 0); };
  const yazAc = () => { yazi.hidden = false; gir.value = eski = ''; gir.focus(); }, yazKapat = () => { yazi.hidden = true; gir.blur(); canvas.focus(); };
  gir.oninput = () => { const y = [...gir.value], o = [...eski]; let i = 0; while (i < y.length && y[i] === o[i]) i++; for (let k = o.length; k > i; k--) sil(); for (const c of y.slice(i)) harf(c); eski = gir.value; };
  const enter = () => { tus('Enter', 1); M._mt2_olay_harf(13); setTimeout(() => tus('Enter', 0), 70); };
  yazi.onsubmit = e => { e.preventDefault(); enter(); gir.value = eski = ''; setTimeout(() => { if (M._mt2_yaziyor()) gir.focus(); else yazKapat(); }, 200); };
  $('yazikapat').onclick = () => { if (M._mt2_yaziyor() && document.body.classList.contains('oyunda')) bas('Escape'); yazKapat(); };
  $('yazac').onclick = () => { if (!M._mt2_yaziyor()) enter(); yazAc(); };

  // ---- the magnifier above the finger, and what can be done with the item under it
  const buyutec = $('buyutec'), bc = buyutec.getContext('2d'), secim = $('secim'), rect = M._malloc(16); let mercek = null, sec = null;
  const yuva = () => { const tur = M._mt2_yuva(rect), [x, y, w, h] = new Int32Array(M.HEAPU8.buffer, rect, 4); return tur && y < canvas.height - 45 ? { tur, x, y, w, h } : null; };	// the bar at the bottom works with a plain tap
  const ekran = (x, y) => { const r = canvas.getBoundingClientRect(); return [r.left + x * r.width / canvas.width, r.top + y * r.height / canvas.height]; };
  M.kare = () => {	// called after each drawn frame
    if (!mercek) return;
    const k = 46 * Math.max(1, canvas.width / 1280), { x, y } = mercek; bc.fillStyle = '#000'; bc.fillRect(0, 0, 260, 260); bc.drawImage(canvas, x - k, y - k, 2 * k, 2 * k, 0, 0, 260, 260);
    const s = yuva(); bc.lineWidth = 4; bc.strokeStyle = '#e2b75c'; if (s) bc.strokeRect((s.x - x + k) * 130 / k, (s.y - y + k) * 130 / k, s.w * 130 / k, s.h * 130 / k); else { bc.beginPath(); bc.moveTo(118, 130); bc.lineTo(142, 130); bc.moveTo(130, 118); bc.lineTo(130, 142); bc.stroke(); }
  };
  const goster = (t, x, y) => { mercek = { x, y }; buyutec.hidden = false; const ust = t.clientY > 185, yan = t.clientX > 210 ? t.clientX - 200 : t.clientX + 70; buyutec.style.left = Math.max(4, Math.min(innerWidth - 134, ust ? t.clientX - 65 : yan)) + 'px'; buyutec.style.top = Math.max(4, Math.min(innerHeight - 134, t.clientY - (ust ? 180 : 65))) + 'px'; }, gosterme = () => { mercek = null; buyutec.hidden = true; };
  const secKapat = () => { sec = null; secim.hidden = true; };
  const secAc = s => {
    sec = s; secim.hidden = false; secim.querySelector('[data-is=bol]').hidden = s.tur !== 3; const [x, y] = ekran(s.x, s.y), [x2, y2] = ekran(s.x + s.w, s.y + s.h), w = secim.offsetWidth, h = secim.offsetHeight;
    secim.style.left = Math.max(4, Math.min(innerWidth - w - 4, (x + x2) / 2 - w / 2)) + 'px'; secim.style.top = (y2 + h + 12 < innerHeight ? y2 + 8 : Math.max(4, y - h - 8)) + 'px';
  };
  const git = s => M._mt2_olay_fare(s.x + 16, s.y + 16), sonra = f => setTimeout(f, 60), tikla = d => { M._mt2_olay_dugme(d, 1); setTimeout(() => M._mt2_olay_dugme(d, 0), 50); };
  const IS = { kullan: () => tikla(2), tasi: () => tikla(0), bol: () => { tus('ShiftLeft', 1); sonra(() => { tikla(0); setTimeout(() => tus('ShiftLeft', 0), 150); }); }, kisayol: () => { tus('ControlLeft', 1); sonra(() => { tikla(0); setTimeout(() => tus('ControlLeft', 0), 150); }); }, kapat: () => {} };
  for (const b of secim.children) { let once = 0; const f = () => { const s = sec, simdi = performance.now(); if (!s || simdi - once < 300) return; once = simdi; secKapat(); if (b.dataset.is === 'kapat') return; git(s); sonra(IS[b.dataset.is]); }; dinle(b, n => { if (n === 'end') f(); }); b.onclick = f; }

  // ---- the picture made bigger with two fingers, so that small windows can be reached
  let B = { k: 1, x: 0, y: 0 };
  const buyut = (k, x = 0, y = 0) => {
    const w = canvas.offsetWidth, h = canvas.offsetHeight; k = Math.max(1, Math.min(3, k)); if (k < 1.05) k = 1;
    B = { k, x: Math.min(0, Math.max(w - w * k, x)), y: Math.min(0, Math.max(h - h * k, y)) }; canvas.style.transformOrigin = '0 0'; canvas.style.transform = k === 1 ? '' : `translate(${B.x}px,${B.y}px) scale(${k})`; $('normal').hidden = k === 1; secKapat();
  };
  $('normal').onclick = () => buyut(1); addEventListener('resize', () => buyut(1));

  // ---- fingers on the picture (the game knows only after a frame what is under the finger: "hazir")
  let ana = null, iki = null, son = null; const P = new Map();
  const yer = t => { const r = canvas.getBoundingClientRect(); return [Math.max(0, Math.min(canvas.width - 1, Math.round((t.clientX - r.left) * canvas.width / r.width))), Math.max(0, Math.min(canvas.height - 1, Math.round((t.clientY - r.top) * canvas.height / r.height)))]; };
  const birakAna = () => { gosterme(); if (ana) { clearTimeout(ana.uzun); ana.bitti = true; if (ana.dugme !== null) M._mt2_olay_dugme(ana.dugme, 0); } ana = null; };
  const ara = () => { const [a, b] = [...P.values()]; return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; };
  const titre = () => navigator.vibrate?.(15), kare3 = f => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(f)));
  const basla = t => {
    const [x, y] = yer(t), a = ana = { yazi: M._mt2_yaziyor(), id: t.identifier, t, x, y, sx: x, sy: y, dugme: null, zaman: performance.now(), elde: M._mt2_elde() }; M._mt2_olay_fare(x, y); secKapat();
    a.uzun = setTimeout(() => {
      if (ana !== a || a.dugme !== null || a.oynadi || a.elde) return; const s = a.yuva && yuva();
      if (s && s.tur > 1) { a.tasir = true; tikla(0); titre(); } else if (!a.yuva) { tikla(2); a.bitti = true; titre(); }
    }, 420);
    kare3(() => { a.hazir = true; a.ui = M._mt2_arayuz(); a.yuva = !!yuva(); if (ana === a && !a.bitti && (a.yuva || a.elde)) goster(a.t, a.sx, a.sy); });
  };
  const bitir = (a, iptal) => {	// the finger left the picture
    clearTimeout(a.uzun); gosterme(); ana = null; if (a.dugme !== null) { M._mt2_olay_dugme(a.dugme, 0); return; } if (iptal || a.bitti) return;
    const is = () => {
      if (a.tasir || a.elde) { kare3(() => { if (M._mt2_elde()) tikla(0); }); return; }	// put the carried item down here
      const s = a.yuva && yuva();
      if (s && s.tur > 1) { if (son && performance.now() - son.zaman < 380 && son.x === s.x && son.y === s.y) { son = null; secKapat(); tikla(2); return; } son = { x: s.x, y: s.y, zaman: performance.now() }; return secAc(s); }
      tikla(0); setTimeout(() => { if (yazi.hidden && M._mt2_yaziyor() && (!a.yazi || M._mt2_yazialani())) yazAc(); }, 180);
    };
    if (a.hazir) is(); else kare3(() => { a.yuva = !!yuva(); is(); });
  };
  dinle(canvas, (n, ts) => {
    daha(false);
    for (const t of ts) {
      if (n === 'end' || n === 'cancel') P.delete(t.identifier); else if (n === 'start' || P.has(t.identifier)) P.set(t.identifier, t);
      if (n === 'start' && P.size === 1) basla(t);
      if (P.size === 2 && n === 'start') { const o = iki = { ...ara(), ui: ana?.hazir ? ana.ui || B.k > 1 : null, B: { ...B } }; birakAna(); if (o.ui === null) kare3(() => { o.ui = M._mt2_arayuz() || B.k > 1; }); }
      if (!ana || t.identifier !== ana.id) continue;
      const [x, y] = yer(t), a = ana; a.t = t;
      if (n === 'move' && !a.bitti) {
        if (a.dugme === null && Math.hypot(x - a.x, y - a.y) < 14 && !a.oynadi) continue; a.oynadi = true;
        if (!a.hazir) continue;
        if (a.yuva || a.elde || a.tasir) { a.sx = x; a.sy = y; goster(t, x, y); }	// aims with the magnifier, nothing is pressed yet
        else if (a.dugme === null) { clearTimeout(a.uzun); a.dugme = a.ui ? 0 : 2; M._mt2_olay_dugme(a.dugme, 1); }
        M._mt2_olay_fare(x, y);
      } else if (n === 'end' || n === 'cancel') bitir(a, n === 'cancel');
    }
    if (n === 'move' && P.size === 2 && iki) {
      const o = ara(); if (iki.ui === null) return; if (!iki.ui) { while (Math.abs(o.d - iki.d) > 28) { const s = Math.sign(o.d - iki.d); M._mt2_olay_teker(120 * s); iki.d += 28 * s; } return; }
      const k = Math.max(1, Math.min(3, iki.B.k * o.d / iki.d)), l = canvas.offsetLeft, u = canvas.offsetTop; buyut(k, o.x - l - (iki.x - l - iki.B.x) * k / iki.B.k, o.y - u - (iki.y - u - iki.B.y) * k / iki.B.k);
    }
    if (P.size < 2) iki = null;
  });
  // In a split screen the other half may take the keyboard; what a finger holds here stays held.
  addEventListener('blur', () => setTimeout(() => { for (const k of basili) tus(k, 1); for (const b of kok.querySelectorAll('.basik[data-tut]')) tus(b.dataset.tut, 1); }, 30));
  setInterval(() => { const a = M._mt2_asama(); document.body.classList.toggle('oyunda', a === 4); document.body.classList.toggle('yazar', a > 0 && a < 3 && !!M._mt2_yaziyor()); }, 400);
};
