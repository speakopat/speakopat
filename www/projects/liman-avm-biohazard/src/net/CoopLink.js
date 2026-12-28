/**
 * CoopLink.js — Unified transport wrapper for Online WebRTC (rtc.js / sig.js)
 * and Same-Origin Split-Screen in-memory link.
 * Exposes identical interface: { role, tell, send, onMessage, onClose, close }
 */
import { hostTeam, join, PIN } from './rtc.js';
import { getSig } from './sig.js';

export function formatRtcError(err) {
  const raw = err?.message ? String(err.message) : String(err || 'Bağlantı hatası.');
  if (/Bu maçı bu hesapla sen kurdun/i.test(raw)) {
    return 'Bu odayı bu hesapla sen kurdun. Arkadaşın başka bir hesapla katılmalı.';
  }
  if (/Bu kodla bekleyen bir maç yok/i.test(raw)) {
    return 'Bu kodla bekleyen bir oda yok.';
  }
  if (/6 haneli maç kodunu yaz/i.test(raw)) {
    return '6 haneli oda kodunu yaz.';
  }
  const replaced = raw
    .replace(/Maçı/g, 'Odayı')
    .replace(/maçı/g, 'odayı')
    .replace(/Maç/g, 'Oda')
    .replace(/maç/g, 'oda');
  return replaced || 'Bağlantı kurulamadı.';
}

function makeEmitter() {
  const msgListeners = new Set();
  const closeListeners = new Set();
  const pendingMessages = [];
  let closed = false;

  return {
    emitMessage(obj) {
      if (closed) return;
      if (msgListeners.size === 0) {
        if (pendingMessages.length < 128) pendingMessages.push(obj);
        return;
      }
      for (const fn of msgListeners) {
        try { fn(obj); } catch (e) { console.error('[CoopLink] onMessage error:', e); }
      }
    },
    emitClose(info) {
      if (closed) return;
      closed = true;
      for (const fn of closeListeners) {
        try { fn(info); } catch (e) { console.error('[CoopLink] onClose error:', e); }
      }
    },
    onMessage(fn) {
      msgListeners.add(fn);
      if (pendingMessages.length > 0) {
        const queued = pendingMessages.splice(0, pendingMessages.length);
        for (const obj of queued) {
          try { fn(obj); } catch (e) { console.error('[CoopLink] queued message error:', e); }
        }
      }
      return () => msgListeners.delete(fn);
    },
    onClose(fn) {
      closeListeners.add(fn);
      return () => closeListeners.delete(fn);
    },
    isClosed() {
      return closed;
    },
    markClosed() {
      closed = true;
    }
  };
}

export async function createOnlineHostLink(name, hooks = {}) {
  const sig = await getSig();
  const em = makeEmitter();
  let peerUid = null;
  let isConnected = false;

  let raw;
  let api;
  try {
    raw = await hostTeam(sig, name, {
      join(uid) {
        peerUid = uid;
        isConnected = true;
        hooks.onJoin?.(uid, api);
      },
      leave(uid) {
        if (peerUid && uid !== peerUid) return;
        isConnected = false;
        em.emitClose({ wasUp: true, full: false, reason: 'Arkadaşının bağlantısı koptu.' });
      },
      message(uid, obj) {
        if (peerUid && uid !== peerUid) return;
        em.emitMessage(obj);
      }
    }, 1);
  } catch (e) {
    throw new Error(formatRtcError(e));
  }

  api = {
    role: 'host',
    isSplit: false,
    pin: raw.pin,
    get connected() { return isConnected && !em.isClosed(); },
    tell(obj) {
      if (em.isClosed()) return;
      try { raw.tell(obj, peerUid || undefined); } catch {}
    },
    send(jsonStr) {
      if (em.isClosed()) return;
      const s = typeof jsonStr === 'string' ? jsonStr : JSON.stringify(jsonStr);
      try { raw.send(s); } catch {}
    },
    check(ms) {
      if (em.isClosed()) return;
      try { raw.check?.(ms); } catch {}
    },
    onMessage(fn) { return em.onMessage(fn); },
    onClose(fn) { return em.onClose(fn); },
    close() {
      if (em.isClosed()) return;
      em.markClosed();
      isConnected = false;
      try { raw.close(); } catch {}
    }
  };
  return api;
}

export async function createOnlineGuestLink(pin, name, hooks = {}) {
  const cleanPin = String(pin || '').trim();
  if (!PIN.test(cleanPin)) {
    throw new Error('6 haneli oda kodunu yaz.');
  }
  const sig = await getSig();
  const em = makeEmitter();
  let isConnected = false;

  let raw;
  let api;
  try {
    raw = await join(sig, cleanPin, name, {
      open() {
        isConnected = true;
        hooks.onOpen?.(api);
      },
      close(wasUp, full) {
        isConnected = false;
        const reason = full
          ? 'Bu oda dolu.'
          : wasUp
          ? 'Kurucu ile bağlantı koptu.'
          : 'Odaya bağlanılamadı veya zaman aşımına uğradı.';
        em.emitClose({ wasUp: !!wasUp, full: !!full, reason });
      },
      message(obj) {
        em.emitMessage(obj);
      }
    });
  } catch (e) {
    throw new Error(formatRtcError(e));
  }

  api = {
    role: 'guest',
    isSplit: false,
    pin: cleanPin,
    get connected() { return isConnected && !em.isClosed(); },
    get last() { return raw.last; },
    tell(obj) {
      if (em.isClosed()) return;
      try { raw.tell(obj); } catch {}
    },
    send(jsonStr) {
      if (em.isClosed()) return;
      const s = typeof jsonStr === 'string' ? jsonStr : JSON.stringify(jsonStr);
      try { raw.send(s); } catch {}
    },
    onMessage(fn) { return em.onMessage(fn); },
    onClose(fn) { return em.onClose(fn); },
    close() {
      if (em.isClosed()) return;
      em.markClosed();
      isConnected = false;
      try { raw.close(); } catch {}
    }
  };
  return api;
}

export function createSplitLinkPair() {
  const emA = makeEmitter();
  const emB = makeEmitter();
  let closed = false;

  function deliverAsync(targetEm, payload) {
    if (closed || targetEm.isClosed()) return;
    let cloned;
    try {
      const json = typeof payload === 'string' ? payload : JSON.stringify(payload);
      cloned = JSON.parse(json);
    } catch {
      return;
    }
    setTimeout(() => {
      if (!closed && !targetEm.isClosed()) {
        targetEm.emitMessage(cloned);
      }
    }, 0);
  }

  function makeSide(role, myEm, peerEm) {
    return {
      role,
      isSplit: true,
      pin: 'SPLIT',
      get connected() { return !closed && !myEm.isClosed(); },
      tell(obj) { deliverAsync(peerEm, obj); },
      send(jsonStr) { deliverAsync(peerEm, jsonStr); },
      onMessage(fn) { return myEm.onMessage(fn); },
      onClose(fn) { return myEm.onClose(fn); },
      close() {
        if (closed) return;
        closed = true;
        myEm.markClosed();
        setTimeout(() => {
          peerEm.emitClose({ wasUp: true, full: false, reason: 'Bölünmüş ekran kapatıldı.' });
        }, 0);
      }
    };
  }

  return {
    hostLink: makeSide('host', emA, emB),
    guestLink: makeSide('guest', emB, emA)
  };
}
