// Küçük QR kod üreteci: bayt kipi, M düzeyi, 1-20. sürümler. Dış servis kullanmaz.
(function (G) {
  'use strict';
  // sürüm: [blok başına düzeltme baytı, 1. grup blok sayısı, veri baytı, 2. grup blok sayısı]
  const T = [, [10, 1, 16, 0], [16, 1, 28, 0], [26, 1, 44, 0], [18, 2, 32, 0], [24, 2, 43, 0], [16, 4, 27, 0], [18, 4, 31, 0], [22, 2, 38, 2], [22, 3, 36, 2], [26, 4, 43, 1],
    [30, 1, 50, 4], [22, 6, 36, 2], [22, 8, 37, 1], [24, 4, 40, 5], [24, 5, 41, 5], [28, 7, 45, 3], [28, 10, 46, 1], [26, 9, 43, 4], [26, 3, 44, 11], [26, 3, 41, 13]];
  const HIZA = [, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90]];
  const EXP = [], LOG = []; for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; } const carp = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);
  function duzelt(veri, n) { // Reed-Solomon
    let g = [1]; for (let i = 0; i < n; i++) { const y = Array(g.length + 1).fill(0); g.forEach((v, j) => { y[j] ^= v; y[j + 1] ^= carp(v, EXP[i]); }); g = y; }
    const r = Array(n).fill(0); for (const b of veri) { const f = b ^ r.shift(); r.push(0); for (let i = 0; i < n; i++) r[i] ^= carp(g[i + 1], f); } return r;
  }
  const kapasite = v => { const [, a, d, b] = T[v]; return a * d + b * (d + 1); };
  function baytlar(metin, v) {
    const m = [...new TextEncoder().encode(metin)], bit = [], yaz = (x, n) => { for (let i = n - 1; i >= 0; i--) bit.push(x >> i & 1); }, top = kapasite(v);
    yaz(4, 4); yaz(m.length, v < 10 ? 8 : 16); m.forEach(b => yaz(b, 8)); for (let i = 0; i < 4 && bit.length < top * 8; i++) bit.push(0); while (bit.length % 8) bit.push(0);
    const B = []; for (let i = 0; i < bit.length; i += 8) B.push(parseInt(bit.slice(i, i + 8).join(''), 2)); for (let i = 0; B.length < top; i++) B.push(i % 2 ? 17 : 236);
    const [ec, a, d, b] = T[v], D = []; let p = 0; for (let i = 0; i < a + b; i++) { const n = d + (i >= a); D.push(B.slice(p, p + n)); p += n; }
    const E = D.map(x => duzelt(x, ec)), son = []; for (let i = 0; i <= d; i++) for (const x of D) if (i < x.length) son.push(x[i]); for (let i = 0; i < ec; i++) for (const x of E) son.push(x[i]); return son;
  }
  const MASKE = [(r, c) => (r + c) % 2, r => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2, (r, c) => r * c % 2 + r * c % 3, (r, c) => (r * c % 2 + r * c % 3) % 2, (r, c) => ((r + c) % 2 + r * c % 3) % 2];
  const bch = (x, g, n) => { let d = x << n; const u = v => 32 - Math.clz32(v); while (u(d) >= u(g)) d ^= g << (u(d) - u(g)); return x << n | d; };
  function kur(v, B, mk) {
    const n = v * 4 + 17, M = Array.from({ length: n }, () => Array(n).fill(null)), koy = (r, c, x) => { if (r >= 0 && c >= 0 && r < n && c < n) M[r][c] = !!x; };
    for (const [y, x] of [[0, 0], [0, n - 7], [n - 7, 0]]) for (let r = -1; r < 8; r++) for (let c = -1; c < 8; c++) { const k = Math.max(Math.abs(r - 3), Math.abs(c - 3)); koy(y + r, x + c, k < 2 || k === 3); }
    const H = HIZA[v]; for (const r of H) for (const c of H) if (M[r][c] === null) for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) koy(r + i, c + j, Math.max(Math.abs(i), Math.abs(j)) !== 1);
    for (let i = 8; i < n - 8; i++) { if (M[6][i] === null) M[6][i] = i % 2 === 0; if (M[i][6] === null) M[i][6] = i % 2 === 0; }
    const f = bch(mk, 1335, 10) ^ 21522; for (let i = 0; i < 15; i++) { const b = f >> i & 1; koy(i < 6 ? i : i < 8 ? i + 1 : n - 15 + i, 8, b); koy(8, i < 8 ? n - 1 - i : i < 9 ? 7 : 14 - i, b); } koy(n - 8, 8, 1);
    if (v > 6) { const w = bch(v, 7973, 12); for (let i = 0; i < 18; i++) { const b = w >> i & 1, q = Math.floor(i / 3), z = i % 3 + n - 11; koy(q, z, b); koy(z, q, b); } }
    let i = 0, yon = -1, r = n - 1; for (let c = n - 1; c > 0; c -= 2) { if (c === 6) c--; for (; r >= 0 && r < n; r += yon) for (const x of [c, c - 1]) if (M[r][x] === null) { const b = (B[i >> 3] ?? 0) >> (7 - i % 8) & 1; i++; M[r][x] = !!(b ^ !MASKE[mk](r, x)); } r -= yon; yon = -yon; }
    return M;
  }
  function ceza(M) {
    const n = M.length; let p = 0, dolu = 0; const satir = f => { for (let r = 0; r < n; r++) { let s = 0, o = null, k = ''; for (let c = 0; c < n; c++) { const b = f(r, c); if (b === o) { if (++s === 5) p += 3; else if (s > 5) p++; } else { o = b; s = 1; } k += b ? 1 : 0; } for (const q of ['10111010000', '00001011101']) for (let i = k.indexOf(q); i >= 0; i = k.indexOf(q, i + 1)) p += 40; } };
    satir((r, c) => M[r][c]); satir((r, c) => M[c][r]); for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { dolu += M[r][c]; if (r && c && M[r][c] === M[r - 1][c] && M[r][c] === M[r][c - 1] && M[r][c] === M[r - 1][c - 1]) p += 3; } return p + Math.floor(Math.abs(dolu * 20 / (n * n) - 10)) * 10;
  }
  function matris(metin, mk) {
    const u = new TextEncoder().encode(metin).length; let v = 1; while (v <= 20 && u > kapasite(v) - (v < 10 ? 2 : 3)) v++; if (v > 20) throw Error('QR için metin çok uzun.');
    const B = baytlar(metin, v); if (mk !== undefined) return kur(v, B, mk); let iyi = null, en = Infinity; for (let i = 0; i < 8; i++) { const M = kur(v, B, i), c = ceza(M); if (c < en) { en = c; iyi = M; } } return iyi;
  }
  function svg(metin, etiket) { // beyaz kenar payı standarttaki gibi 4 kare
    const M = matris(metin), n = M.length + 8; let d = ''; M.forEach((s, r) => { for (let c = 0; c < s.length; c++) if (s[c]) { let k = c; while (s[k + 1]) k++; d += `M${c + 4} ${r + 4}h${k - c + 1}v1h-${k - c + 1}z`; c = k; } });
    return `<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="${etiket || 'QR kod'}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path fill="#000" d="${d}"/></svg>`;
  }
  // Sitedeki odalar için: küçük QR düğmesi, dokununca tam ekran büyür (akıllı tahta)
  const kutu = (hash, kod) => { const u = location.href.split('#')[0].split('?')[0] + hash; return `<button type="button" class="spkqr" data-spkqr="${u}" data-kod="${kod}" aria-label="QR kodu büyüt">${svg(u, 'Odaya katılma QR kodu')}<span>Telefonla okut · büyüt</span></button>`; };
  if (typeof document !== 'undefined') document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-spkqr]'); if (!b) return; const d = document.createElement('dialog'); d.className = 'spkqrb'; d.innerHTML = `${svg(b.dataset.spkqr, 'Odaya katılma QR kodu')}<strong>${b.dataset.kod}</strong><p>Kamerayla QR’ı okut ya da kodu yaz.</p><button type="button">Kapat</button>`;
    d.addEventListener('close', () => { d.remove(); b.focus(); }); d.querySelector('button').onclick = () => d.close(); document.body.append(d); d.showModal();
  });
  G.SPKQR = { matris, svg, kutu };
})(globalThis);
