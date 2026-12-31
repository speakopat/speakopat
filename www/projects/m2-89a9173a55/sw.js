// Blocks are named after their content, so a block that was fetched once never has to be fetched again (also makes the page work without internet).
const AD = 'mt2-1', BLOK = /\/(veri|prog)\/[0-9a-f]{2}\/[0-9a-f]{30}$/;
addEventListener('install', () => skipWaiting()); addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (BLOK.test(u.pathname)) return e.respondWith((async () => { const c = await caches.open(AD), h = await c.match(e.request); if (h) return h; const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(e.request, r.clone()).catch(() => { })); return r; })());
  // Everything else: the newest, or the last one seen when there is no connection.
  u.search = u.hash = ''; e.respondWith((async () => { const c = await caches.open(AD); try { const r = await fetch(e.request, { cache: 'no-cache' }); if (r.ok) e.waitUntil(c.put(u.href, r.clone()).catch(() => { })); return r; } catch (x) { const h = await c.match(u.href); if (h) return h; throw x; } })());
});
