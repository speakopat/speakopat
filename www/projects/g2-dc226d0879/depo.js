// The published files: blocks that are compressed, encrypted and named after their content. Without the key in the link they are noise.
//   const d = await mt2Depo('veri/', key);  d.dosyalar = { name: [size, [length, position, ...]] };  d.blokSimdi(i) waits;  await d.oku(name)
// The same content is stored once, however many files hold it. A changed file gets blocks with new names, so caches never mix versions.
globalThis.mt2Depo = async function (url, anahtar, opt = {}) {
  const kok = opt.kok || ''; url = kok + url;
  const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), hata = t => new Error(t), al = async u => { for (let k = 0; ; k++) { try { const r = await fetch(u); if (r.ok) return new Uint8Array(await r.arrayBuffer()); if (r.status === 404 || k > 2) throw hata('A file could not be loaded (' + r.status + ').'); } catch (e) { if (k > 2) throw e; } await new Promise(r => setTimeout(r, 400 * (k + 1))); } };
  const kod = await al(kok + 'coz.wasm'), x = (await WebAssembly.instantiate(kod)).instance.exports, bel = new Uint8Array(x.memory.buffer), inn = x.giris(), out = x.cikis();
  const key = b64(anahtar); if (key.length !== 32) throw hata('The link is incomplete. Use the whole address that was sent to you.'); bel.set(key, x.anahtar());
  const ac = (n, b, size) => { bel.set(n.subarray(0, 12), x.sayi()); bel.set(b, inn); return x.coz(b.length, size) ? bel.slice(out, out + size) : null; };
  const top = await al(url + 'liste.bin'), v = new DataView(top.buffer), parts = [];     // [12 number][n blocks]: { packed size, real size, bytes }
  for (let p = 12, i = 0; p < top.length; i++) { const a = v.getUint32(p, true), s = v.getUint32(p + 4, true), n = top.slice(0, 12); n[11] ^= i; const o = ac(n, top.subarray(p + 8, p + 8 + a), s); if (!o) throw hata('The key in the link is wrong.'); parts.push(o); p += 8 + a; }
  let L; try { L = JSON.parse(await new Blob(parts).text()); } catch { throw hata('The key in the link is wrong.'); }
  const P = L.parca, cache = new Map(), ham = new Map(), MAX = Math.max(1, Math.round((opt.bellek || 160) * 524288 / P)); let ms = 0, n = 0, bytes = 0;
  const hex = h => Uint8Array.from(h.match(/../g), c => parseInt(c, 16)), yer = i => url + L.bloklar[i].slice(0, 2) + '/' + L.bloklar[i].slice(2);
  const put = (i, b) => { cache.set(i, b); if (cache.size > MAX) cache.delete(cache.keys().next().value); return b; }, var_ = i => { const b = cache.get(i); if (b) { cache.delete(i); cache.set(i, b); } return b; };
  const boy = i => Math.min(P, L.toplam - i * P), kur = (i, b) => { const o = ac(hex(L.bloklar[i]), b, boy(i)); if (!o) throw hata('A game file arrived damaged: ' + i); bytes += b.length; n++; return put(i, o); };
  const once = i => { if (i >= L.bloklar.length || cache.has(i) || ham.has(i)) return; ham.set(i, null); fetch(yer(i)).then(async r => { if (!r.ok) throw 0; const b = new Uint8Array(await r.arrayBuffer()); if (ham.has(i)) ham.set(i, b); }).catch(() => ham.delete(i)); for (const k of ham.keys()) if (ham.size > 24 && ham.get(k)) ham.delete(k); };
  return {
    P, dosyalar: L.dosyalar,
    blokSimdi(i) {                                 // the game asks and waits
      let b = var_(i); if (b) return b; b = ham.get(i); ham.delete(i); const t = performance.now();
      for (let k = 0; !b; k++) {
        const r = new XMLHttpRequest(); r.open('GET', yer(i), false); r.overrideMimeType('text/plain; charset=x-user-defined');
        try { r.send(); if (r.status === 200) { const s = r.responseText; b = new Uint8Array(s.length); for (let j = 0; j < s.length; j++) b[j] = s.charCodeAt(j); break; } } catch { } if (k === 4) { console.error('mt2 dosya alinamadi', i, r.status); return null; }
      }
      b = kur(i, b); once(i + 1); once(i + 2); ms += performance.now() - t; return b;
    },
    async oku(ad) {
      const [size, S] = L.dosyalar[ad], o = new Uint8Array(size), is = []; let at = 0;
      for (let k = 0; k < S.length; k += 2) for (let len = S[k], p = S[k + 1]; len > 0;) { const i = Math.floor(p / P), c = Math.min(len, (i + 1) * P - p); is.push([i, p - i * P, c, at]); at += c; p += c; len -= c; }
      const q = [...is.entries()]; await Promise.all(Array.from({ length: 8 }, async () => { for (let e; e = q.shift();) { const [i, f, c, to] = e[1]; const b = var_(i) || kur(i, await al(yer(i))); o.set(b.subarray(f, f + c), to); opt.ilerle?.(c); } })); return o;
    },
    sayi: () => ({ istek: n, MB: +(bytes / 1048576).toFixed(1), beklemeMs: Math.round(ms) }),
  };
};
// Puts the files of a store into the game's file system; they are read when the game reads them.
globalThis.mt2Dosya = function (FS, root, D) {
  for (const [f, [size, S]] of Object.entries(D.dosyalar)) {
    const at = (root + '/' + f).lastIndexOf('/'), dir = (root + '/' + f).slice(0, at); FS.mkdirTree(dir);
    const node = FS.createFile(dir, f.slice(f.lastIndexOf('/') + 1), {}, true, false); let own = null;
    const n = S.length / 2, bas = new Float64Array(n + 1), P = D.P; for (let i = 0; i < n; i++) bas[i + 1] = bas[i] + S[2 * i];
    const base = node.stream_ops; Object.defineProperty(node, 'usedBytes', { get: () => own ?? size, set: v => own = v });
    node.stream_ops = {
      ...base,
      read(s, buf, off, len, pos) {
        if (pos >= size) return 0; len = Math.min(len, size - pos); let done = 0, a = 0, z = n - 1; while (a < z) { const m = (a + z + 1) >> 1; if (bas[m] <= pos) a = m; else z = m - 1; }
        while (done < len) {
          while (bas[a + 1] <= pos + done) a++;
          const p = S[2 * a + 1] + (pos + done - bas[a]), i = Math.floor(p / P), o = p - i * P, k = Math.min(len - done, bas[a + 1] - pos - done, P - o), b = D.blokSimdi(i); if (!b) throw new FS.ErrnoError(29);
          buf.set(b.subarray(o, o + k), off + done); done += k;
        }
        return done;
      },
      write() { throw new FS.ErrnoError(63); },
    };
  }
};
