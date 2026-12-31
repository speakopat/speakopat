// Touch controls: a stick, action buttons, the camera with one finger, zoom with two, and a line for writing.
//   mt2Dokun(M, canvas)  M: the running game.  One tap: click.  Long press: right click (use an item).  Drag on a window: moves it or the item.
globalThis.mt2Dokun = function (M, canvas) {
  const tus = (() => { const e = new TextEncoder(); return (code, down) => { const b = e.encode(code + '\0'), p = M._malloc(b.length); M.HEAPU8.set(b, p); M._mt2_olay_tus(p, down ? 1 : 0); M._free(p); }; })();
  const bas = (...c) => { c.forEach(x => tus(x, 1)); setTimeout(() => c.reverse().forEach(x => tus(x, 0)), 70); };
  const kok = document.createElement('div'); kok.id = 'dokun';
  kok.innerHTML = `<div id="cubuk" aria-hidden="true"><i></i></div>
    <div id="eylem"><button data-tut="Space" class="vur">Hit</button><button data-tek="KeyZ">Pick up</button><button data-tek="ControlLeft KeyG">Horse</button><button data-tek="KeyV">Skills</button></div>
    <div id="yuva">${['1', '2', '3', '4', 'F1', 'F2', 'F3', 'F4'].map(k => `<button data-tut="${k.length < 2 ? 'Digit' + k : k}">${k}</button>`).join('')}</div>
    <div id="pencere"><button id="yazac">Chat</button><button id="dahaac" aria-expanded="false">Windows</button><div id="daha" hidden><button data-tek="KeyI">Inventory</button><button data-tek="KeyC">Character</button><button data-tek="KeyN">Quests</button><button data-tek="KeyM">Map</button><button data-tek="F9">F9 menu<</button><button data-tek="F7">Grammar (F7)</button><button data-tek="Escape">Close / Esc</button><button id="gizle">Hide the buttons</button></div></div>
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
  dinle(cubuk, (n, ts) => { for (const t of ts) { if (n === 'start' && parmak === null) { parmak = t.identifier; gizle(false); } if (t.identifier !== parmak) continue; if (n === 'end' || n === 'cancel') birak(); else it(t); } });

  // ---- buttons
  const daha = v => { $('daha').hidden = !v; $('dahaac').setAttribute('aria-expanded', String(v)); };
  for (const b of kok.querySelectorAll('button[data-tut],button[data-tek]')) {
    const tut = b.dataset.tut, tek = b.dataset.tek?.split(' '), f = down => { b.classList.toggle('basik', down); if (tut) tus(tut, down); else if (down) { bas(...tek); if (b.closest('#daha')) { daha(false); if (tek[0] !== 'Escape') gizle(true); } } };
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

  // ---- fingers on the picture (the game knows only after a frame what is under the finger: "hazir")
  let ana = null, iki = 0; const P = new Map();
  const yer = t => { const r = canvas.getBoundingClientRect(); return [Math.max(0, Math.min(canvas.width - 1, Math.round((t.clientX - r.left) * canvas.width / r.width))), Math.max(0, Math.min(canvas.height - 1, Math.round((t.clientY - r.top) * canvas.height / r.height)))]; };
  const birakAna = () => { if (ana) { clearTimeout(ana.uzun); if (ana.dugme !== null) M._mt2_olay_dugme(ana.dugme, 0); } ana = null; }, tikla = d => { M._mt2_olay_dugme(d, 1); setTimeout(() => M._mt2_olay_dugme(d, 0), 50); };
  const ara = () => { const [a, b] = [...P.values()]; return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); };
  dinle(canvas, (n, ts) => {
    daha(false);
    for (const t of ts) {
      if (n === 'end' || n === 'cancel') P.delete(t.identifier); else P.set(t.identifier, t);
      if (n === 'start' && P.size === 1) { const [x, y] = yer(t); M._mt2_olay_fare(x, y); ana = { yazi: M._mt2_yaziyor(), id: t.identifier, x, y, dugme: null, uzun: setTimeout(() => { if (ana && ana.dugme === null) { tikla(2); ana.bitti = true; navigator.vibrate?.(15); } }, 480) }; const a = ana; requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => { a.hazir = true; }))); }
      if (P.size === 2 && n === 'start') { birakAna(); iki = ara(); }
      if (!ana || t.identifier !== ana.id) continue;
      const [x, y] = yer(t);
      if (n === 'move' && !ana.bitti) {
        if (ana.dugme === null) { if (Math.hypot(x - ana.x, y - ana.y) < 14 || !ana.hazir) continue; clearTimeout(ana.uzun); ana.dugme = M._mt2_arayuz() ? 0 : 2; M._mt2_olay_dugme(ana.dugme, 1); }
        M._mt2_olay_fare(x, y);
      } else if (n === 'end' || n === 'cancel') { const a = ana; if (n === 'end' && a.dugme === null && !a.bitti) { clearTimeout(a.uzun); ana = null; tikla(0); setTimeout(() => { if (yazi.hidden && M._mt2_yaziyor() && (!a.yazi || M._mt2_yazialani())) yazAc(); }, 180); } else birakAna(); }
    }
    if (n === 'move' && P.size === 2) { const d = ara(); while (Math.abs(d - iki) > 28) { const s = Math.sign(d - iki); M._mt2_olay_teker(120 * s); iki += 28 * s; } }
  });
  // In a split screen the other half may take the keyboard; what a finger holds here stays held.
  addEventListener('blur', () => setTimeout(() => { for (const k of basili) tus(k, 1); for (const b of kok.querySelectorAll('.basik[data-tut]')) tus(b.dataset.tut, 1); }, 30));
  setInterval(() => { const a = M._mt2_asama(); document.body.classList.toggle('oyunda', a === 4); document.body.classList.toggle('yazar', a > 0 && a < 3 && !!M._mt2_yaziyor()); }, 400);
};
