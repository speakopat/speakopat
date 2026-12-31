// The player's save: kept in the browser (IndexedDB), and as one file (.mt2kayit = tar.gz of the database files) to carry between computers.
globalThis.mt2Kayit = (() => {
  const db = () => new Promise((ok, no) => { const r = indexedDB.open('mt2', 1); r.onupgradeneeded = () => r.result.createObjectStore('kayit'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const work = async (mode, f) => { const d = await db(); try { return await new Promise((ok, no) => { const t = d.transaction('kayit', mode, { durability: 'strict' }), r = f(t.objectStore('kayit')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error); }); } finally { d.close(); } };
  return {
    oku: ad => work('readonly', s => s.get(ad)),
    // The one before stays as "onceki"; both move in one transaction, so a closed tab never leaves half a save.
    yaz: (ad, dosyalar) => work('readwrite', s => { const g = s.get(ad); g.onsuccess = () => { if (g.result) s.put(g.result, ad + '-onceki'); s.put({ zaman: Date.now(), dosyalar }, ad); }; }),
    sil: ad => work('readwrite', s => s.delete(ad)),
    async paketle(dosyalar) {
      const parts = [], e = new TextEncoder();
      for (const [n, d] of Object.entries(dosyalar)) {
        const h = new Uint8Array(512), w = (o, t) => h.set(e.encode(t), o), oct = (v, k) => v.toString(8).padStart(k, '0') + '\0';
        w(0, n); w(100, oct(420, 7)); w(108, oct(0, 7)); w(116, oct(0, 7)); w(124, oct(d.length, 11)); w(136, oct(0, 11)); w(148, '        '); w(156, '0'); w(257, 'ustar\0' + '00'); w(148, oct(h.reduce((a, b) => a + b, 0), 6) + ' ');
        parts.push(h, d, new Uint8Array((512 - d.length % 512) % 512));
      }
      parts.push(new Uint8Array(1024)); return new Uint8Array(await new Response(new Blob(parts).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
    },
    // Only our own file names, and only real SQLite files.
    async ac(bytes) {
      const o = {}; for (const [n, d] of await mt2Tgz(bytes).catch(() => [])) { const k = n.replace(/^.*\//, ''); if (/^(account|common|log|player|hotbackup|server_settings)\.sqlite$/.test(k) && new TextDecoder().decode(d.subarray(0, 15)) === 'SQLite format 3') o[k] = d.slice(); }
      if (!o['player.sqlite'] || !o['account.sqlite']) throw new Error('this is not a save of the game'); return o;
    },
  };
})();
