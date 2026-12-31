// Loads vt and gives a plain JS query function.  (Node and browser)
globalThis.mt2VtAc = async function (factory, files) {
  const m = await factory();
  m.FS.mkdir('/vt');
  for (const [n, d] of Object.entries(files)) m.FS.writeFile('/vt/' + n, d);
  if (!m.ccall('vt_ac', 'number', ['string'], ['/vt'])) throw new Error('vt_ac');
  const out = m._malloc(4), db = {};
  // Reply bytes as described in vt.cpp; valid until the next call.
  m.sorgu = function (name, bytes) {
    db[name] ??= m.stringToNewUTF8(name);
    const p = m._malloc(bytes.length + 1); if (m.dinle) m.dinle(name, bytes); m.HEAPU8.set(bytes, p); m.HEAPU8[p + bytes.length] = 0;
    const r = m._vt_sorgu(db[name], p, bytes.length, out); m._free(p);
    if (m.hata && m.HEAPU32[r >> 2]) m.hata(name, bytes, m.HEAPU8.subarray(r, r + m.HEAP32[out >> 2]));
    return m.HEAPU8.subarray(r, r + m.HEAP32[out >> 2]);
  };
  // The files as they stand now; whole between two queries.
  m.dosyalar = () => Object.fromEntries(Object.keys(files).map(n => [n, m.FS.readFile('/vt/' + n)]));
  // Puts a save (the same files, from this page or from tasi.py) over the clean ones. Before the servers start.
  m.aktar = eski => {
    m.FS.mkdir('/eski'); for (const n of Object.keys(files)) { if (!eski[n]) throw new Error('kayit eksik: ' + n); m.FS.writeFile('/eski/' + n, eski[n]); }
    const r = m.ccall('vt_aktar', 'number', ['string'], ['/eski']); for (const n of Object.keys(files)) m.FS.unlink('/eski/' + n); m.FS.rmdir('/eski');
    if (r < 0) throw new Error('kayit aktarilamadi'); return r;
  };
  // Small helper for the page's own needs: text in, {err, rows} out.
  m.sor = (name, q) => {
    const b = m.sorgu(name, new TextEncoder().encode(q)).slice(), v = new DataView(b.buffer), t = new TextDecoder('windows-1254'); let o = 20;
    const cell = () => { const n = v.getInt32(o, true); o += 4; if (n < 0) return null; o += n; return t.decode(b.subarray(o - n, o)); }, err = cell(), c = v.getUint32(12, true), names = Array.from({ length: c }, cell);
    return { err, etkilenen: v.getUint32(4, true), rows: Array.from({ length: v.getUint32(16, true) }, () => Object.fromEntries(names.map(n => [n, cell()]))) };
  };
  return m;
};
