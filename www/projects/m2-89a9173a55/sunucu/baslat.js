// Starts database, login and channel server in one place (Node or a web worker) and keeps them running.
// opt: factory(name) -> emscripten factory, vtFiles {name: bytes}, files Map(path -> bytes) of the server's data, maps, want, log
const common = 'BIND_IP: 127.0.0.1\nDB_PORT: 15000\nDB_ADDR: localhost\nTABLE_POSTFIX:\nPASSES_PER_SEC: 25\nSAVE_EVENT_SECOND_CYCLE: 20\nPING_EVENT_SECOND_CYCLE: 180\nPLAYER_SQL: web web web player\nCOMMON_SQL: web web web common\nLOG_SQL: web web web log\nTEST_SERVER: 0\nPK_SERVER: 0\nVIEW_RANGE: 8000\nITEM_COUNT_LIMIT: 10000\n';
// every map of the Windows server's channel 1 and 99 (about 860 MB, ready in a second)
const ALL = '1 3 4 6 21 23 24 25 26 41 43 44 45 46 61 62 63 64 65 66 67 68 69 70 71 72 73 81 90 91 92 103 104 105 108 109 110 111 112 113 114 118 119 120 121 122 123 124 125 126 127 128 181 182 183 200 208 216 217 301 302 303 304';
const parts = maps => ({
  db: { js: 'db', files: { 'conf.txt': `WELCOME_MSG = "DB Server"\n${['ACCOUNT', 'PLAYER', 'COMMON', 'HOTBACKUP', 'LOG'].map(x => `SQL_${x} = "web ${x.toLowerCase()} web web 0"`).join('\n')}\nBIND_PORT = 15000\nBIND_IP = "127.0.0.1"\nDB_SLEEP_MSEC = 10\nCLIENT_HEART_FPS = 10\nHASH_PLAYER_LIFE_SEC = 600\nBACKUP_LIMIT_SEC = 3600\nPLAYER_ID_START = 100\nPLAYER_CACHE_FLUSH_SECONDS = 5\nITEM_CACHE_FLUSH_SECONDS = 5\nITEM_PRICELIST_CACHE_FLUSH_SECONDS = 5\nPLAYER_DELETE_LEVEL_LIMIT = 95\nPLAYER_DELETE_CHECK_SIMPLE = 1\nTXT_STARTUP = 1\nITEM_ID_RANGE = 2000000000 2100000000\nMIN_LENGTH_OF_SOCIAL_ID = 6\nSIMPLE_SOCIALID = 1\nPROTO_FROM_DB = 0\nMIRROR2DB = 0\nLOCALE = latin1\nNAME_COLUMN = locale_name\n` }, copy: 'cores/db' },
  auth: { js: 'game', files: { CONFIG: 'HOSTNAME: auth\nCHANNEL: 1\nPORT: 11002\nP2P_PORT: 11012\nAUTH_SERVER: master\nITEM_ID_RANGE: 000000001 000000002\n' + common } },
  ch1: { js: 'game', files: { CONFIG: 'HOSTNAME: channel1\nCHANNEL: 1\nCHECK_VERSION_SERVER: 0\nPORT: 13000\nP2P_PORT: 13010\nMAP_ALLOW: ' + (maps) + '\nMAX_LEVEL: 99\nCHECK_MULTIHACK: 0\nPACKAGE_ENABLE: 0\nEMPIRE_LANGUAGE_CHECK: 0\n' + common } },
});
globalThis.mt2Baslat = async function (opt) {
  const log = opt.log, vt = await mt2VtAc(opt.factory('vt'), opt.vtFiles), run = [], hatalar = new Map(), P = parts(opt.maps || ALL), ip = opt.ip || '127.0.0.1';
  if (opt.kayit) log(`kayit: ${vt.aktar(opt.kayit)} satir`);
  vt.hata = (n, q, r) => { const k = new TextDecoder('latin1').decode(r.slice(24, 440)); hatalar.set(k, (hatalar.get(k) || 0) + 1); };
  for (const n of opt.want || Object.keys(P)) {
    const p = P[n], t = performance.now(), node = new mt2Ag.Node();
    const m = await opt.factory(p.js)({ ag: node, vt, print: s => log(`[${n}] ${s}`), printErr: s => log(`[${n}!] ${s}`) }), FS = m.FS;
    FS.mkdir('/c'); FS.chdir('/c'); for (const d of ['log', 'mark', 'package']) FS.mkdir('/c/' + d);
    const dirs = new Set(['/c', '/c/log', '/c/mark', '/c/package']);
    for (const [f, d] of opt.files) {           // the bytes are shared by the modules, not copied
      const to = f.startsWith('share/') ? '/c/' + f.slice(6) : p.copy && f.startsWith(p.copy + '/') ? '/c/' + f.slice(p.copy.length + 1) : 0; if (!to) continue;
      const parts = to.split('/'); for (let i = 3; i < parts.length; i++) { const x = parts.slice(0, i).join('/'); if (!dirs.has(x)) { dirs.add(x); FS.mkdir(x); } }
      FS.writeFile(to, d, { canOwn: true });
    }
    for (const [f, s] of Object.entries(p.files)) FS.writeFile('/c/' + f, s.replaceAll('127.0.0.1', ip));   // the address the game is told to go to
    let r; try { r = m.callMain(p.js === 'game' ? ['-v'] : []); } catch (e) { log(`[${n}] DURDU ${e.stack || e}`); r = -1; }
    run.push({ n, m, dead: r !== undefined, ms: Math.round(performance.now() - t), max: 0, sum: 0, since: performance.now() });
    log(`[${n}] acilis ${run.at(-1).ms} ms`);
  }
  const step = () => {
    for (const x of run) if (!x.dead) { const t = performance.now(); try { if (x.m._web_tick() <= 0) { x.dead = true; log(`[${x.n}] durdu`); } } catch (e) { x.dead = true; log(`[${x.n}] COKTU ${e.stack || e}`); } const d = performance.now() - t; x.sum += d; if (d > x.max) x.max = d; }
    if (!stopped) setTimeout(step, 5);
  };
  let stopped = false; step();
  const text = (x, f) => { try { return new TextDecoder('windows-1254').decode(x.m.FS.readFile('/c/' + f)); } catch { return ''; } };
  return {
    run, vt, hatalar, text, stop() { stopped = true; },
    // yukYuzde and enUzunTurMs: since the last call
    durum: () => run.map(x => { const now = performance.now(), o = { ad: x.n, calisiyor: !x.dead, acilisMs: x.ms, bellekMB: x.m.HEAPU8.length >> 20, enUzunTurMs: +x.max.toFixed(1), yukYuzde: +(100 * x.sum / (now - x.since)).toFixed(1), hataSatiri: text(x, 'syserr').split('\n').length - 1, kayitSatiri: text(x, 'syslog').split('\n').length - 1 }; x.max = x.sum = 0; x.since = now; return o; }).concat({ ad: 'vt', bellekMB: vt.HEAPU8.length >> 20, sqlHatasi: hatalar.size }),
    async baglan(port) { const c = new mt2Ag.Node(), fd = c.connect(port), b = new Uint8Array(4096); let all = []; for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 50)); const k = c.read(fd, b); if (k > 0) all.push(...b.slice(0, k)); } c.close(fd); return all; },
  };
};
// a .tgz as Map(path -> bytes)
// (or a plain .tar)
globalThis.mt2Tgz = async function (buf) {
  buf = new Uint8Array(buf);
  const u = buf[0] !== 0x1f || buf[1] !== 0x8b ? buf : new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), m = new Map(), s = (a, n) => { let e = a; while (e < a + n && u[e]) e++; return new TextDecoder().decode(u.subarray(a, e)); };
  for (let p = 0, long = ''; p + 512 <= u.length && u[p];) {
    const size = parseInt(s(p + 124, 12), 8) || 0, type = String.fromCharCode(u[p + 156]), pre = s(p + 345, 155); let name = long || (pre ? pre + '/' : '') + s(p, 100); long = '';
    if (type === 'L') long = s(p + 512, size); else if (type === 'x') { const h = s(p + 512, size).match(/ path=([^\n]*)/); if (h) long = h[1]; } else if (type === '0' || type === '\0') m.set(name, u.subarray(p + 512, p + 512 + size));
    p += 512 + Math.ceil(size / 512) * 512;
  }
  return m;
};
