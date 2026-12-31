// The network between the server modules, inside one page. (Node and browser)
// A connection is two queues of bytes. Friends' players will enter through the same connect().
globalThis.mt2Ag = (() => {
  const ports = new Map();
  class Node {                                  // the descriptors of one module
    constructor() { this.fd = new Map(); }
    add(o) { let i = 10; while (this.fd.has(i)) i++; this.fd.set(i, o); return i; }
    listen(port) { if (ports.has(port)) return -1; const l = { port, wait: [] }; ports.set(port, l); return this.add(l); }
    connect(port) { const l = ports.get(port); if (!l) return -1; const [a, b] = pair(); l.wait.push(b); return this.add(a); }
    accept(i) { const l = this.fd.get(i), c = l?.wait?.shift(); return c ? this.add(c) : -1; }
    ready(i) { const o = this.fd.get(i); if (!o) return 8; if (o.wait) return o.wait.length ? 1 : 0; return o.q.length ? 1 : o.peer.closed ? 8 : 0; }
    read(i, into) {                             // bytes read, 0 nothing yet, -1 closed
      const o = this.fd.get(i); if (!o || o.wait) return -1; let n = 0;
      while (n < into.length && o.q.length) { const h = o.q[0], k = Math.min(h.length, into.length - n); into.set(h.subarray(0, k), n); n += k; if (k < h.length) o.q[0] = h.subarray(k); else o.q.shift(); }
      return n || (o.peer.closed ? -1 : 0);
    }
    write(i, bytes) { const o = this.fd.get(i); if (!o || o.wait || o.closed || o.peer.closed) return -1; o.peer.q.push(bytes.slice()); return bytes.length; }
    close(i) { const o = this.fd.get(i); if (!o) return; o.closed = true; if (o.wait) { ports.delete(o.port); for (const c of o.wait) c.closed = true; } this.fd.delete(i); }
  }
  const pair = () => { const a = { q: [], closed: false }, b = { q: [], closed: false }; a.peer = b; b.peer = a; return [a, b]; };
  return { Node, ports };
})();
