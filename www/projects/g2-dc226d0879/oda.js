// Playing together: friends find the host with a 6 digit code (the room documents of speakopat.com, as in its other games),
// then the two browsers talk directly. The game server runs in the host's page; nothing of the game goes through a server of ours.
(() => {
  const FB = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-', ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] }, PORT = [11002, 13000], MAX = 14;
  const hata = t => Object.assign(new Error(t), { bizden: true }), bekle = ms => new Promise(r => setTimeout(r, ms));
  const giris = async isim => {
    try {
      const [a, u, f, c] = await Promise.all([import(FB + 'app.js'), import(FB + 'auth.js'), import(FB + 'firestore.js'), import('https://speakopat.com/firebase-config.js')]);
      const app = a.getApps().find(x => x.name === isim) || a.initializeApp(c.FIREBASE_CONFIG, isim), auth = u.getAuth(app); await auth.authStateReady();
      const uid = (auth.currentUser || (await u.signInAnonymously(auth)).user).uid, db = f.getFirestore(app);
      return { f, uid, oda: k => f.doc(db, 'kafaRooms', k), kisi: (k, i) => f.doc(db, 'kafaRooms', k, 'peers', i), kisiler: k => f.collection(db, 'kafaRooms', k, 'peers') };
    } catch (e) { console.warn(e); throw hata('The room system cannot be reached. Check your internet connection.'); }
  };
  const topla = p => new Promise(ok => { if (p.iceGatheringState === 'complete') return ok(); const t = setTimeout(ok, 3000); p.addEventListener('icegatheringstatechange', () => { if (p.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }); });
  // One connection as messages: {ag: 'ac', id, port}, {ag: 'veri', id, b}, {ag: 'kapat', id} and small questions ({soru}, {cevap}).
  const kanal = (p, c, on) => {
    let bitti = false, sayac; c.binaryType = 'arraybuffer';
    const son = () => { if (bitti) return; bitti = true; clearTimeout(sayac); try { p.close(); } catch { } on.koptu?.(); };
    c.onopen = () => on.acildi?.(); c.onclose = son;
    c.onmessage = ({ data: d }) => { if (typeof d === 'string') { let m; try { m = JSON.parse(d); } catch { return; } on.gelen(m); } else if (d.byteLength > 4) on.gelen({ ag: 'veri', id: new DataView(d).getUint32(0, true), b: new Uint8Array(d, 4).slice() }); };
    p.addEventListener('connectionstatechange', () => { clearTimeout(sayac); if (p.connectionState === 'failed' || p.connectionState === 'closed') son(); else if (p.connectionState === 'disconnected') sayac = setTimeout(son, 15000); });
    return {
      gonder(m) {
        if (bitti || c.readyState !== 'open') return;
        if (m.ag !== 'veri') return c.send(JSON.stringify(m));
        for (let i = 0; i < m.b.length; i += 16000) { const k = m.b.subarray(i, i + 16000), b = new Uint8Array(k.length + 4); new DataView(b.buffer).setUint32(0, m.id, true); b.set(k, 4); c.send(b); }
      },
      kapat: son, get acik() { return !bitti && c.readyState === 'open'; },
    };
  };
  const temizAd = s => String(s || '').replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 16) || 'Oyuncu';

  // on.yeni(gonder) -> { gelen(message), bitti() } for every friend; on.degisti(names)
  async function kur(on) {
    const g = await giris('mt2-kur'), kisiler = new Map(); let kod, kapandi = false;
    const yaz = k => g.f.setDoc(g.oda(k), { host: g.uid, hostName: 'Metin2', offer: 'team', createdAt: g.f.serverTimestamp() });
    for (let i = 0; ; i++) { kod = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000); try { if ((await g.f.getDoc(g.oda(kod))).exists()) continue; await yaz(kod); break; } catch (e) { if (i > 5) { console.warn(e); throw hata('The room could not be opened. Try again in a moment.'); } } }
    const degisti = () => on.degisti?.([...kisiler.values()].filter(x => x.k?.acik).map(x => x.ad));
    const geldi = async (uid, d) => {
      const eski = kisiler.get(uid); if (kapandi || !d.offer || d.answer || eski?.offer === d.offer) return;
      if (!eski && kisiler.size >= MAX) return g.f.updateDoc(g.kisi(kod, uid), { answer: 'full' }).catch(() => { });
      eski?.k?.kapat(); const p = new RTCPeerConnection(ICE), x = { ad: temizAd(d.name), offer: d.offer }; kisiler.set(uid, x);
      const cik = () => { x.uc?.bitti(); x.uc = null; if (kisiler.get(uid) === x) kisiler.delete(uid); degisti(); };
      const izin = m => m && (m.soru ? typeof m.soru === 'object' : Number.isInteger(m.id) && (m.ag === 'ac' ? PORT.includes(m.port) : m.ag === 'kapat' || (m.ag === 'veri' && m.b instanceof Uint8Array)));
      p.ondatachannel = e => { x.k = kanal(p, e.channel, { gelen: m => { if (izin(m)) x.uc?.gelen(m); }, koptu: cik, acildi: degisti }); x.uc = on.yeni(m => x.k.gonder(m), x.ad); };
      try { await p.setRemoteDescription({ type: 'offer', sdp: d.offer }); await p.setLocalDescription(await p.createAnswer()); await topla(p); await g.f.updateDoc(g.kisi(kod, uid), { answer: p.localDescription.sdp }); } catch (e) { console.warn(e); p.close(); return cik(); }
      setTimeout(() => { if (!x.k) { p.close(); cik(); } }, 40000);
    };
    const birak = g.f.onSnapshot(g.kisiler(kod), s => s.docChanges().forEach(c => { if (c.type !== 'removed') geldi(c.doc.id, c.doc.data()); }), e => console.warn(e));
    // A room document is open for three hours: write it again before that.
    const yenile = setInterval(async () => { try { await g.f.deleteDoc(g.oda(kod)); await yaz(kod); } catch (e) { console.warn(e); } }, 165 * 60000);
    const kapat = () => { if (kapandi) return; kapandi = true; birak(); clearInterval(yenile); g.f.deleteDoc(g.oda(kod)).catch(() => { }); for (const x of kisiler.values()) x.k?.kapat(); };
    addEventListener('pagehide', kapat); return { kod, kapat };
  }

  // on.gelen(message), on.koptu()
  async function katil(kod, ad, on) {
    if (!/^\d{6}$/.test(kod)) throw hata('The code must have 6 digits.');
    const g = await giris('mt2-kat'), o = await g.f.getDoc(g.oda(kod)).catch(() => null);
    if (!o?.exists() || o.data().hostName !== 'Metin2') throw hata('There is no open room with this code. Check the code, and that your friend\'s game is open.');
    const p = new RTCPeerConnection(ICE), c = p.createDataChannel('mt2'), belge = g.kisi(kod, g.uid); let ok, no, birak; const acik = new Promise((a, b) => { ok = a; no = b; });
    const k = kanal(p, c, { gelen: m => on.gelen(m), acildi: () => ok(), koptu: () => { no(hata('No connection.')); on.koptu(); } });
    try {
      await p.setLocalDescription(await p.createOffer()); await topla(p); await g.f.deleteDoc(belge).catch(() => { }); await g.f.setDoc(belge, { name: temizAd(ad), offer: p.localDescription.sdp });
      birak = g.f.onSnapshot(belge, s => { const a = s.data()?.answer; if (!a || p.signalingState !== 'have-local-offer') return; if (a === 'full') return no(hata('The room is full: 15 people at most.')); p.setRemoteDescription({ type: 'answer', sdp: a }).catch(no); });
      await Promise.race([acik, bekle(35000).then(() => { throw hata('A direct connection was not possible. Try again while you are both on the same Wi-Fi network.'); })]);
    } catch (e) { on = { gelen() { }, koptu() { } }; k.kapat(); throw e.bizden ? e : hata('No connection. Try again.'); } finally { birak?.(); g.f.deleteDoc(belge).catch(() => { }); }
    return k;
  }
  globalThis.mt2Oda = { kur, katil };
})();
