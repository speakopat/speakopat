// Connections of the client (uyum/ag.cpp) into the server worker of this page.
//   Module.mt2Ag = mt2Kopru(message => worker.postMessage(message));  worker.onmessage gives {ag: ...} to .gelen()
globalThis.mt2Kopru = function (send) {
  const c = new Map(); let next = 1;
  return {
    ac(port) { const id = next++; c.set(id, { q: [], son: false }); send({ ag: 'ac', id, port }); return id; },
    yaz(id, b) { if (c.has(id)) send({ ag: 'veri', id, b }); },
    oku(id, max) {
      const o = c.get(id); if (!o) return -1; const h = o.q[0]; if (!h) return o.son ? -1 : null;
      if (h.length <= max) return o.q.shift(); o.q[0] = h.subarray(max); return h.subarray(0, max);
    },
    var(id) { const o = c.get(id); return !o || o.q.length || o.son ? 1 : 0; },
    kapat(id) { if (c.delete(id)) send({ ag: 'kapat', id }); },
    gelen(m) { const o = c.get(m.id); if (!o) return; if (m.ag === 'veri') o.q.push(m.b); else o.son = true; },
  };
};
// Shares one road to the server between several clients (the player, the second half of the screen, friends): each has its own numbers.
//   const hub = mt2Hub(send);  const k = hub.yeni(message => ...);  k.gelen(message to the server);  hub.gelen(message from the server)
globalThis.mt2Hub = function (send) {
  const yol = new Map(); let n = 0;
  return {
    yeni(ileti) {
      const c = new Map();
      return {
        gelen(m) {
          if (m.ag === 'ac') { if (c.size > 8) return ileti({ ag: 'kapat', id: m.id }); const g = ++n; c.set(m.id, g); yol.set(g, { id: m.id, ileti, c }); return send({ ag: 'ac', id: g, port: m.port }); }
          const g = c.get(m.id); if (g === undefined) return;
          if (m.ag === 'veri') return send({ ag: 'veri', id: g, b: m.b });
          c.delete(m.id); yol.delete(g); send({ ag: 'kapat', id: g });
        },
        bitti() { for (const g of c.values()) { yol.delete(g); send({ ag: 'kapat', id: g }); } c.clear(); },
      };
    },
    gelen(m) { const y = yol.get(m.id); if (!y) return; if (m.ag === 'kapat') { yol.delete(m.id); y.c.delete(y.id); } y.ileti({ ...m, id: y.id }); },
    hepsiBitti() { for (const [g, y] of yol) y.ileti({ ag: 'kapat', id: y.id }); yol.clear(); },
  };
};
