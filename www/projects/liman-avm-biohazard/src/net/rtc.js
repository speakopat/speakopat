// İki cihaz arasında doğrudan bağlantı (WebRTC). sig yalnızca el sıkışma içindir; maç verisi sunucudan geçmez.
const ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
const gathered = pc => new Promise(r => { if (pc.iceGatheringState === 'complete') return r(); const t = setTimeout(r, 2500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); r(); } }); });
export const PIN = /^\d{6}$/;
function wrap(pc, cb) {
  const o = { r: null, u: null, dead: false, last: performance.now() };
  o.attach = c => {
    o[c.label] = c; c.onmessage = e => { o.last = performance.now(); try { cb.message(JSON.parse(e.data)); } catch (x) { console.error(x); } };
    c.onclose = () => o.fail(); const ok = () => { if (!o.up && o.r?.readyState === 'open' && o.u?.readyState === 'open') { o.up = true; o.last = performance.now(); cb.open(); } }; c.onopen = ok; ok();
  };
  o.fail = () => { if (!o.dead) { o.dead = true; pc.close(); cb.close(!!o.up); } };
  o.close = () => { o.dead = true; pc.close(); };
  o.send = s => { if (o.u?.readyState === 'open' && o.u.bufferedAmount < 60000) o.u.send(s); };
  o.tell = m => { if (o.r?.readyState === 'open') o.r.send(JSON.stringify(m)); };
  pc.addEventListener('connectionstatechange', () => { if (pc.connectionState === 'failed') o.fail(); });
  return o;
}
export async function host(sig, name, cb) {
  const pc = new RTCPeerConnection(ICE), o = wrap(pc, cb);
  o.attach(pc.createDataChannel('r')); o.attach(pc.createDataChannel('u', { ordered: false, maxRetransmits: 0 }));
  await pc.setLocalDescription(await pc.createOffer()); await gathered(pc);
  for (let i = 0; ; i++) { o.pin = String(100000 + Math.floor(Math.random() * 900000)); try { await sig.create(o.pin, { hostName: name, offer: pc.localDescription.sdp }); break; } catch (e) { if (i > 3 || e.code !== 'taken') { o.close(); throw e; } } }
  const drop = () => { off?.(); off = null; return Promise.resolve(sig.remove(o.pin)).catch(() => {}); };
  let off = sig.watch(o.pin, r => { if (r?.answer && !pc.currentRemoteDescription && !o.dead) { cb.found?.(r.guestName); pc.setRemoteDescription({ type: 'answer', sdp: r.answer }).catch(() => o.fail()); setTimeout(() => { if (!o.up) o.fail(); }, 15000); } });
  const c0 = o.close, f0 = o.fail; o.close = () => { drop(); c0(); }; o.fail = () => { drop(); f0(); }; const op = cb.open; cb.open = () => { drop(); op(); };
  return o;
}
export async function join(sig, pin, name, cb) {
  if (!PIN.test(pin)) throw Error('6 haneli maç kodunu yaz.');
  const r = await sig.get(pin); if (!r || r.answer) throw Error('Bu kodla bekleyen bir maç yok.'); if (r.host === sig.uid) throw Error('Bu maçı bu hesapla sen kurdun. Rakibin başka bir hesapla girmeli.');
  if (r.offer === 'team') return joinTeam(sig, pin, name, cb);
  const pc = new RTCPeerConnection(ICE), o = wrap(pc, cb); pc.ondatachannel = e => o.attach(e.channel);
  try { await pc.setRemoteDescription({ type: 'offer', sdp: r.offer }); await pc.setLocalDescription(await pc.createAnswer()); await gathered(pc); await sig.answer(pin, { guestName: name, answer: pc.localDescription.sdp }); } catch (e) { o.close(); throw e; }
  setTimeout(() => { if (!o.up) o.fail(); }, 15000); return o;
}
// Aynı bilgisayardaki sekmelerle deneme (?net=local)
export function localSig() {
  const uid = 'u' + Math.random().toString(36).slice(2, 8), K = p => 'kafa_' + p, get = p => JSON.parse(localStorage.getItem(K(p)) || 'null');
  return { uid, peers: localPeers(uid), async create(p, d) { localStorage.setItem(K(p), JSON.stringify({ host: uid, ...d })); }, async get(p) { return get(p); }, async answer(p, d) { localStorage.setItem(K(p), JSON.stringify({ ...get(p), guest: uid, ...d })); }, watch(p, cb) { const t = setInterval(() => cb(get(p)), 200); return () => clearInterval(t); }, async remove(p) { localStorage.removeItem(K(p)); } };
}

// ---- takım maçı: herkes kurucuya bağlanır. Oda belgesinde offer 'team' yazar, her misafirin kendi el sıkışma belgesi olur.
export const PEERS = 15;
export async function hostTeam(sig, name, cb, en = PEERS) {
  let pin; for (let i = 0; ; i++) { pin = String(100000 + Math.floor(Math.random() * 900000)); try { await sig.create(pin, { hostName: name, offer: 'team' }); break; } catch (e) { if (i > 3 || e.code !== 'taken') throw e; } }
  const all = new Map(), drop = u => Promise.resolve(sig.peers.drop(pin, u)).catch(() => {}); let dead = false;
  async function meet(d) {
    const old = all.get(d.uid); if (dead || d.answer || old?.offer === d.offer) return;
    if (!old && all.size >= en) { sig.peers.answer(pin, d.uid, 'full').catch(() => {}); return; }
    if (old) { old.o.close(); if (old.o.up) cb.leave(d.uid); }
    const pc = new RTCPeerConnection(ICE), o = wrap(pc, { message: m => all.get(d.uid)?.o === o && cb.message(d.uid, m), open: () => { drop(d.uid); cb.join(d.uid); }, close: was => { if (all.get(d.uid)?.o !== o) return; all.delete(d.uid); drop(d.uid); if (was) cb.leave(d.uid); } });
    all.set(d.uid, { o, offer: d.offer }); pc.ondatachannel = e => o.attach(e.channel);
    try { await pc.setRemoteDescription({ type: 'offer', sdp: d.offer }); await pc.setLocalDescription(await pc.createAnswer()); await gathered(pc); if (!o.dead) await sig.peers.answer(pin, d.uid, pc.localDescription.sdp); } catch (e) { console.warn(e); o.fail(); }
    setTimeout(() => { if (!o.up) o.fail(); }, 20000);
  }
  const off = sig.peers.watch(pin, l => l.forEach(meet));
  return {
    pin, host: true, get size() { return all.size; }, send: s => all.forEach(p => p.o.send(s)), tell: (m, u) => all.forEach((p, k) => { if (!u || k === u) p.o.tell(m); }),
    check: ms => all.forEach(p => { if (p.o.up && performance.now() - p.o.last > ms) p.o.fail(); }), fresh: () => all.forEach(p => { p.o.last = performance.now(); }),
    close() { if (dead) return; dead = true; off(); all.forEach((p, u) => { p.o.close(); if (!p.o.up) drop(u); }); Promise.resolve(sig.remove(pin)).catch(() => {}); },
  };
}
async function joinTeam(sig, pin, name, cb) {
  const pc = new RTCPeerConnection(ICE); let off, full = false; const drop = () => { off?.(); off = null; };
  const o = wrap(pc, { message: m => cb.message(m), open: () => { drop(); cb.open(); }, close: was => { drop(); if (!was) Promise.resolve(sig.peers.drop(pin, sig.uid)).catch(() => {}); cb.close(was, full); } }); o.team = true;
  o.attach(pc.createDataChannel('r')); o.attach(pc.createDataChannel('u', { ordered: false, maxRetransmits: 0 }));
  try { await pc.setLocalDescription(await pc.createOffer()); await gathered(pc); await Promise.resolve(sig.peers.drop(pin, sig.uid)).catch(() => {}); await sig.peers.join(pin, { name, offer: pc.localDescription.sdp }); } catch (e) { o.close(); throw e; }
  off = sig.peers.mine(pin, d => { if (d?.answer === 'full') { full = true; o.fail(); } else if (d?.answer && pc.signalingState === 'have-local-offer' && !o.busy) { o.busy = true; pc.setRemoteDescription({ type: 'answer', sdp: d.answer }).catch(() => o.fail()); } });
  const c = o.close; o.close = () => { drop(); c(); }; setTimeout(() => { if (!o.up) o.fail(); }, 25000); return o;
}
function localPeers(uid) {
  const K = (p, u) => `kafa_${p}_p_${u}`, get = k => JSON.parse(localStorage.getItem(k) || 'null'), poll = f => { const t = setInterval(f, 200); return () => clearInterval(t); };
  return { async join(p, d) { localStorage.setItem(K(p, uid), JSON.stringify(d)); }, async answer(p, u, answer) { localStorage.setItem(K(p, u), JSON.stringify({ ...get(K(p, u)), answer })); }, async drop(p, u) { localStorage.removeItem(K(p, u)); }, mine: (p, cb) => poll(() => cb(get(K(p, uid)))), watch: (p, cb) => poll(() => cb(Object.keys(localStorage).filter(k => k.startsWith(K(p, ''))).map(k => ({ uid: k.slice(K(p, '').length), ...get(k) })))) };
}
