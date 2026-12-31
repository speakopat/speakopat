// A small QR code writer: byte mode, error level L, versions 1-6 (up to 134 bytes).  mt2Qr(text) -> rows of booleans
globalThis.mt2Qr = function (text) {
  const d = new TextEncoder().encode(text), T = [0, [19, 7, 1], [34, 10, 1], [55, 15, 1], [80, 20, 1], [108, 26, 1], [136, 18, 2]];
  let v = 1; while (v < 7 && T[v][0] < d.length + 2) v++; if (v > 6) throw new Error('QR: metin uzun');
  const [cap, ec, blocks] = T[v], bits = [], add = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >> i & 1); };
  add(4, 4); add(d.length, 8); d.forEach(b => add(b, 8)); add(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
  const bytes = []; for (let i = 0; i < bits.length; i += 8) bytes.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b)); for (let i = 0; bytes.length < cap; i++) bytes.push(i % 2 ? 17 : 236);
  const E = [], L = []; for (let i = 0, x = 1; i < 255; i++) { E[i] = E[i + 255] = x; L[x] = i; x = x * 2 ^ (x > 127 ? 285 : 0); }
  let g = [1]; for (let i = 0; i < ec; i++) { const n = Array(g.length + 1).fill(0); g.forEach((c, j) => { n[j] ^= c; n[j + 1] ^= c && E[L[c] + i]; }); g = n; }
  const each = cap / blocks, B = [], C = [];
  for (let b = 0; b < blocks; b++) { const p = bytes.slice(b * each, (b + 1) * each), r = p.concat(Array(ec).fill(0)); for (let i = 0; i < each; i++) if (r[i]) { const k = L[r[i]]; g.forEach((c, j) => { r[i + j] ^= E[L[c] + k]; }); } B.push(p); C.push(r.slice(each)); }
  const all = []; for (let i = 0; i < each; i++) B.forEach(b => all.push(b[i])); for (let i = 0; i < ec; i++) C.forEach(c => all.push(c[i]));
  const N = 17 + 4 * v, m = Array.from({ length: N }, () => Array(N)), set = (r, c, x) => { if (r >= 0 && c >= 0 && r < N && c < N) m[r][c] = !!x; };
  for (const [r, c] of [[0, 0], [0, N - 7], [N - 7, 0]]) for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) { const k = Math.max(Math.abs(i - 3), Math.abs(j - 3)); set(r + i, c + j, k !== 2 && k < 4); }
  for (let i = 8; i < N - 8; i++) { m[6][i] = m[i][6] = i % 2 === 0; }
  if (v > 1) for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) set(N - 7 + i, N - 7 + j, Math.max(Math.abs(i), Math.abs(j)) !== 1);
  let f = 1 << 3, r = f << 10; for (let i = 14; i > 9; i--) if (r >> i & 1) r ^= 0x537 << (i - 10); f = (f << 10 | r) ^ 0x5412;     // level L, mask 0
  for (let i = 0; i < 15; i++) { const x = f >> i & 1; if (i < 6) set(i, 8, x); else if (i < 8) set(i + 1, 8, x); else set(N - 15 + i, 8, x); if (i < 8) set(8, N - 1 - i, x); else set(8, i < 9 ? 7 : 14 - i, x); }
  set(N - 8, 8, 1);
  let k = 0; for (let c = N - 1, up = true; c > 0; c -= 2, up = !up) { if (c === 6) c--; for (let i = 0; i < N; i++) { const y = up ? N - 1 - i : i; for (const x of [c, c - 1]) if (m[y][x] === undefined) { m[y][x] = !!((all[k >> 3] >> (7 - k % 8) & 1) ^ ((x + y) % 2 === 0)); k++; } } }
  return m;
};
// ... as a picture with a white edge
globalThis.mt2QrSvg = t => { const m = mt2Qr(t), n = m.length + 8; return `<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="Katılma QR kodu" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path d="${m.map((r, y) => r.map((x, c) => x ? `M${c + 4} ${y + 4}h1v1h-1z` : '').join('')).join('')}"/></svg>`; };
