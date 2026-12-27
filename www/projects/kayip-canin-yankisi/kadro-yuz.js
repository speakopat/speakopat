'use strict';
/**
 * Bandirma 10.5 — Oyuna Ozel Gelismis 3B Yuz ve Bas Olusturucu (65 Kahraman)
 * 10.5 Games kadrosundaki tum kahramanlari Bandirma 10.5'in gercekci 3B anatomisi,
 * YUZ fotogercekci doku birlestirme ve PBR sac/aksesuar stiliyle olusturur.
 */
(function (global) {
  const TAU = Math.PI * 2;
  const PI = Math.PI;

  // 65 kahramanin Bandirma 10.5 gercekci gorunum profilleri (index 0..64)
  // g: 'm' erkek, 'f' kadin, 's' ozel (robo/marti/angus/boran/pati/drpoyraz)
  // age: 0 genc, 1 yetiskin, 2 yasli
  // style: short, spiky, curly, parted, long, braids, bun, hood, scarf, bald
  // beard: '', stubble, mustache, full, white_mustache, white_full
  const PROFILES = [
    /* 0  emircan    */ { g:'m', age:0, skin:'#ecc19e', hair:'#4b3324', style:'short', beard:'', eye:'#4a3322', acc:['glasses'], acCol:'#2b2b30' },
    /* 1  formali    */ { g:'m', age:0, skin:'#e8b891', hair:'#2f221b', style:'short', beard:'', eye:'#3d2a1c', acc:[] },
    /* 2  kiz        */ { g:'f', age:0, skin:'#e8b994', hair:'#6e3f22', style:'long', beard:'', eye:'#4c321f', acc:['headband','earrings'], acCol:'#248f52' },
    /* 3  ahmet      */ { g:'m', age:1, skin:'#e4b08b', hair:'#3a3736', style:'short', beard:'stubble', eye:'#2e241e', acc:['shades'], acCol:'#1c222b' },
    /* 4  ozan       */ { g:'m', age:1, skin:'#eab995', hair:'#38271e', style:'short', beard:'stubble', eye:'#4a3222', acc:['wizard_hat'], acCol:'#492d7a' },
    /* 5  poyraz     */ { g:'m', age:2, skin:'#e3af8a', hair:'#dfe3ea', style:'parted', beard:'white_full', eye:'#3d607c', acc:['captain_hat'], acCol:'#1c3d75' },
    /* 6  robo       */ { g:'s', kind:'robo', col:'#16b3c9', neck:'#b8c6d2' },
    /* 7  marti      */ { g:'s', kind:'marti', col:'#f2a900', neck:'#ebeae4' },
    /* 8  simit      */ { g:'m', age:1, skin:'#dfaa82', hair:'#3d271c', style:'short', beard:'mustache', eye:'#3e281a', acc:['baker_hat'], acCol:'#d9863b' },
    /* 9  baran      */ { g:'f', age:0, skin:'#f2cbb0', hair:'#dfc066', style:'bun', beard:'', eye:'#456b88', acc:['ribbon'], acCol:'#f5c828' },
    /* 10 utkan      */ { g:'m', age:0, skin:'#e8b997', hair:'#232125', style:'hood', beard:'', eye:'#352b26', acc:[], acCol:'#242730' },
    /* 11 elis       */ { g:'f', age:0, skin:'#f2cbb0', hair:'#e2c46c', style:'long', beard:'', eye:'#4b708f', acc:[] },
    /* 12 ferda      */ { g:'f', age:0, skin:'#ebbd9a', hair:'#7d5030', style:'braids', beard:'', eye:'#563822', acc:['ribbon'], acCol:'#c28b4e' },
    /* 13 yavuz      */ { g:'m', age:0, skin:'#ebbca0', hair:'#463125', style:'spiky', beard:'', eye:'#453020', acc:[] },
    /* 14 dafne      */ { g:'f', age:0, skin:'#e6b794', hair:'#4f372b', style:'curly', beard:'', eye:'#4b3525', acc:['earrings'] },
    /* 15 akay       */ { g:'m', age:1, skin:'#e2ad87', hair:'#2b221e', style:'parted', beard:'stubble', eye:'#38261c', acc:[] },
    /* 16 escobar    */ { g:'m', age:2, skin:'#d89d78', hair:'#9da3ad', style:'parted', beard:'mustache', eye:'#3d291c', acc:['round_glasses'], acCol:'#302a24' },
    /* 17 duran      */ { g:'m', age:2, skin:'#e0a886', hair:'#c4c9d1', style:'parted', beard:'', eye:'#3b4d5e', acc:['glasses'], acCol:'#2c323b' },
    /* 18 angus      */ { g:'s', kind:'angus', col:'#2b2729', neck:'#2c2628' },
    /* 19 boran      */ { g:'s', kind:'boran', col:'#5d3d2a', neck:'#5b3b28' },
    /* 20 pati       */ { g:'s', kind:'pati', col:'#f09a3e', neck:'#d88332' },
    /* 21 ritim      */ { g:'m', age:0, skin:'#b5764c', hair:'#1bb8df', style:'spiky', beard:'', eye:'#3b2618', acc:['visor_cyan','headphones'], acCol:'#25c9f0' },
    /* 22 ada        */ { g:'f', age:0, skin:'#efc19d', hair:'#7c4d32', style:'bun', beard:'', eye:'#523824', acc:['astro_helm'], acCol:'#e07224' },
    /* 23 redder     */ { g:'m', age:1, skin:'#e6b28c', hair:'#2a201d', style:'short', beard:'stubble', eye:'#4a2c24', acc:['fedora'], acCol:'#a81c2e' },
    /* 24 osman      */ { g:'m', age:1, skin:'#e0ab85', hair:'#2a211d', style:'short', beard:'stubble', eye:'#3c291d', acc:[] },
    /* 25 elisv      */ { g:'f', age:0, skin:'#ebbca0', hair:'#5d3b26', style:'bun', beard:'', eye:'#4e3522', acc:['headband'], acCol:'#e36822' },
    /* 26 ecem       */ { g:'f', age:0, skin:'#f0c5a5', hair:'#2f1f19', style:'long', beard:'', eye:'#3e281d', acc:['round_glasses'], acCol:'#2a2320' },
    /* 27 mira       */ { g:'f', age:0, skin:'#e9bb98', hair:'#563422', style:'curly', beard:'', eye:'#4b3322', acc:['earrings'] },
    /* 28 tekin      */ { g:'m', age:0, skin:'#ecc09d', hair:'#241f1d', style:'curly', beard:'', eye:'#35271f', acc:['glasses'], acCol:'#1f2329' },
    /* 29 ugur       */ { g:'m', age:0, skin:'#edc19f', hair:'#2c211c', style:'curly', beard:'', eye:'#3c2a1f', acc:[] },
    /* 30 ayaz       */ { g:'m', age:0, skin:'#ecc09c', hair:'#252220', style:'spiky', beard:'', eye:'#392a20', acc:[] },
    /* 31 kaya       */ { g:'m', age:0, skin:'#efc5a4', hair:'#30251f', style:'short', beard:'', eye:'#3d2c20', acc:['round_glasses'], acCol:'#26282e' },
    /* 32 alinc      */ { g:'m', age:0, skin:'#edc2a0', hair:'#33241c', style:'short', beard:'', eye:'#402d20', acc:[] },
    /* 33 efsa       */ { g:'f', age:0, skin:'#ecbfa0', hair:'#5b3b27', style:'long', beard:'', eye:'#4b3423', acc:['ribbon'], acCol:'#e0527c' },
    /* 34 simay      */ { g:'f', age:0, skin:'#f1c7a7', hair:'#271c18', style:'long', beard:'', eye:'#3b281e', acc:['earrings'] },
    /* 35 bahri      */ { g:'m', age:2, skin:'#e2ae88', hair:'#d9dde3', style:'parted', beard:'white_mustache', eye:'#4c3824', acc:['rain_hat'], acCol:'#d89e1f' },
    /* 36 zeytin     */ { g:'f', age:2, skin:'#e4b38e', hair:'#d8dce2', style:'scarf', beard:'', eye:'#4b3928', acc:[], acCol:'#e6e3d5' },
    /* 37 kamil      */ { g:'m', age:2, skin:'#e2a584', hair:'#d6dadf', style:'short', beard:'white_mustache', eye:'#4a3423', acc:['baker_hat'], acCol:'#e2ded4' },
    /* 38 derya      */ { g:'f', age:0, skin:'#e5b48e', hair:'#754122', style:'long', beard:'', eye:'#3d6878', acc:['diving_goggles'], acCol:'#19a9b8' },
    /* 39 drpoyraz   */ { g:'s', kind:'drpoyraz', col:'#5f7388', neck:'#586a7d' },
    /* 40 lodos      */ { g:'m', age:2, skin:'#e0a982', hair:'#7b828e', style:'parted', beard:'white_mustache', eye:'#543a24', acc:['topknot'], acCol:'#e07a24' },
    /* 41 esnek      */ { g:'m', age:1, skin:'#ebb992', hair:'#7b4c2d', style:'spiky', beard:'mustache', eye:'#4c3522', acc:[] },
    /* 42 kapidag    */ { g:'m', age:1, skin:'#d89f78', hair:'#241b16', style:'curly', beard:'full', eye:'#3c281b', acc:[], scar:true },
    /* 43 kaptanb    */ { g:'m', age:1, skin:'#e8b891', hair:'#4e3525', style:'short', beard:'', eye:'#3a617e', acc:['captain_hat_white'], acCol:'#1b87a6' },
    /* 44 borman     */ { g:'m', age:1, skin:'#d8a07a', hair:'#30231b', style:'short', beard:'stubble', eye:'#3e2c20', acc:['mining_helm'], acCol:'#e3b826' },
    /* 45 potur      */ { g:'m', age:0, skin:'#edc09a', hair:'#281f1a', style:'curly', beard:'', eye:'#456b48', acc:['round_glasses'], acCol:'#262320' },
    /* 46 bordo      */ { g:'m', age:1, skin:'#dfa782', hair:'#221916', style:'short', beard:'full', eye:'#4a2b20', acc:['captain_hat_red'], acCol:'#7a1630', scar:true },
    /* 47 ladybordo  */ { g:'f', age:1, skin:'#eec2a0', hair:'#35211a', style:'long', beard:'', eye:'#5a2e30', acc:['tiara','earrings'], acCol:'#b01c48' },
    /* 48 ayda       */ { g:'f', age:0, skin:'#f0c6a8', hair:'#2c1e18', style:'long', beard:'', eye:'#543c6b', acc:['ribbon'], acCol:'#9b84e0' },
    /* 49 firat      */ { g:'m', age:1, skin:'#e3ae88', hair:'#2b1f1a', style:'curly', beard:'stubble', eye:'#402b1e', acc:[] },
    /* 50 burak      */ { g:'m', age:2, skin:'#e6b38f', hair:'#c4c8cf', style:'parted', beard:'white_mustache', eye:'#483828', acc:['glasses'], acCol:'#333942' },
    /* 51 rifki      */ { g:'m', age:0, skin:'#eec2a0', hair:'#231d1a', style:'parted', beard:'', eye:'#3b291e', acc:[] },
    /* 52 arzu       */ { g:'f', age:1, skin:'#ebbc99', hair:'#754226', style:'braids', beard:'', eye:'#563826', acc:['ribbon','earrings'], acCol:'#c03a86' },
    /* 53 niyazi     */ { g:'m', age:0, skin:'#f1c7a5', hair:'#4c3222', style:'curly', beard:'', eye:'#453224', acc:['round_glasses'], acCol:'#2e2a26' },
    /* 54 nergis     */ { g:'f', age:1, skin:'#eec09e', hair:'#c99c4e', style:'braids', beard:'', eye:'#4e6d44', acc:['sun_hat'], acCol:'#c9a85d' },
    /* 55 sarp       */ { g:'m', age:0, skin:'#e7b68e', hair:'#4e7a34', style:'curly', beard:'', eye:'#466b38', acc:['leaf_crown'], acCol:'#6fa842' },
    /* 56 kenan      */ { g:'m', age:2, skin:'#dda47f', hair:'#9a9ea6', style:'parted', beard:'white_mustache', eye:'#483324', acc:[] },
    /* 57 filiz      */ { g:'f', age:0, skin:'#eab996', hair:'#30211a', style:'bun', beard:'', eye:'#442e20', acc:['headband'], acCol:'#d93b3b' },
    /* 58 tevfik     */ { g:'m', age:2, skin:'#e4b08a', hair:'#8d929b', style:'parted', beard:'white_mustache', eye:'#463526', acc:['glasses'], acCol:'#38332b' },
    /* 59 yigit      */ { g:'m', age:0, skin:'#f2cab0', hair:'#d9862b', style:'short', beard:'', eye:'#4b3522', acc:['beanie','glasses'], acCol:'#e07222' },
    /* 60 cay        */ { g:'m', age:2, skin:'#efc0a0', hair:'#e3e6ec', style:'parted', beard:'white_mustache', eye:'#465a74', acc:['top_hat'], acCol:'#232c44' },
    /* 61 yagmur     */ { g:'f', age:0, skin:'#f0c6a6', hair:'#231b1b', style:'long', beard:'', eye:'#3d2a20', acc:['ribbon'], acCol:'#f0c224' },
    /* 62 bircan     */ { g:'m', age:0, skin:'#edc19e', hair:'#a8683a', style:'spiky', beard:'', eye:'#4a3624', acc:[] },
    /* 63 besir      */ { g:'m', age:1, skin:'#deb094', hair:'#3c322c', style:'parted', beard:'mustache', eye:'#423228', acc:['round_glasses'], acCol:'#2e2e36' },
    /* 64 seymen     */ { g:'f', age:0, skin:'#e8b996', hair:'#33231a', style:'long', beard:'', eye:'#422c1e', acc:['earrings'] },
  ];

  let yuzImg = null;
  let yuzPromise = null;
  const texCache = new Map();

  function loadYuz() {
    if (yuzImg) return Promise.resolve(yuzImg);
    if (yuzPromise) return yuzPromise;
    if (typeof YUZ === 'undefined' || typeof Image === 'undefined') return Promise.resolve(null);
    yuzPromise = new Promise(resolve => {
      const img = new Image();
      img.onload = () => { yuzImg = img; resolve(img); };
      img.onerror = () => resolve(null);
      img.src = YUZ;
    });
    return yuzPromise;
  }

  function hexToRgb(hex) {
    const n = parseInt(String(hex || '#e6b590').replace('#', ''), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  // locks dokusu koyu oldugu icin acik sac/kurk/tuy renklerini canlandir
  function liftForTex(hex, boost = 1.45) {
    const [r, g, b] = hexToRgb(hex);
    const f = x => Math.min(255, Math.round(x * boost));
    return (f(r) << 16) | (f(g) << 8) | f(b);
  }
  function isLightHex(hex) {
    const [r, g, b] = hexToRgb(hex);
    return (r * 0.299 + g * 0.587 + b * 0.114) > 135;
  }

  function makeFaceTexture(T, idx, prof) {
    if (texCache.has(idx)) return texCache.get(idx);
    if (!yuzImg || typeof document === 'undefined') return null;

    const S = 512;
    const hw = yuzImg.width >> 1, hh = yuzImg.height >> 1;
    const cv = document.createElement('canvas');
    cv.width = cv.height = S;
    const g = cv.getContext('2d');

    // Yardimci: YUZ atlasindan 0..3 ceyregini ciz
    const drawQuad = (ctx, q, alpha = 1) => {
      const qx = (q & 1) * hw, qy = (q >> 1) * hh;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(yuzImg, qx, qy, hw, hh, 0, 0, S, S);
      ctx.restore();
    };

    const isFemale = prof.g === 'f';
    const isElder = prof.age === 2;
    const baseQ = isFemale ? (prof.eye === '#4e6d44' || prof.eye === '#4b708f' ? 3 : 1) : (isElder ? 2 : 0);

    // 1. Ana fotogercekci yuz tabani
    drawQuad(g, baseQ, 1);

    // 2. Temiz tenli genc/yetiskin erkekler veya biyikli karakterler icin sakal bolgesini pürüzsüzleştir
    const wantCleanLower = !isFemale && (prof.beard === '' || prof.beard === 'mustache' || prof.beard === 'white_mustache' || prof.beard === 'stubble');
    if (wantCleanLower) {
      const cleanCv = document.createElement('canvas');
      cleanCv.width = cleanCv.height = S;
      const cg = cleanCv.getContext('2d');
      // Temiz yanak/cene dokusu icin YUZ[1]'i baz al ve erkek cilt tonuna esitle
      drawQuad(cg, 1, 1);
      cg.globalCompositeOperation = 'source-atop';
      cg.fillStyle = isElder ? 'rgba(182,138,108,0.22)' : 'rgba(176,120,84,0.26)';
      cg.fillRect(0, 0, S, S);
      cg.globalCompositeOperation = 'destination-in';
      // Alt yuz maskesi (ust dudak, yanak altlari ve cene — dudak merkezini hafif korur)
      const mask = cg.createRadialGradient(S * 0.5, S * 0.78, S * 0.04, S * 0.5, S * 0.74, S * 0.44);
      mask.addColorStop(0, 'rgba(0,0,0,1)');
      mask.addColorStop(0.62, 'rgba(0,0,0,0.96)');
      mask.addColorStop(0.86, 'rgba(0,0,0,0.45)');
      mask.addColorStop(1, 'rgba(0,0,0,0)');
      cg.fillStyle = mask;
      cg.fillRect(0, S * 0.48, S, S * 0.52);

      // Dudak cizgisini kaybetmemek icin agiz ortasinda maskeyi hafiflet
      cg.globalCompositeOperation = 'destination-out';
      const lipHole = cg.createRadialGradient(S * 0.5, S * 0.72, S * 0.01, S * 0.5, S * 0.72, S * 0.13);
      lipHole.addColorStop(0, 'rgba(0,0,0,0.58)');
      lipHole.addColorStop(1, 'rgba(0,0,0,0)');
      cg.fillStyle = lipHole;
      cg.fillRect(S * 0.34, S * 0.63, S * 0.32, S * 0.18);

      g.save();
      g.globalAlpha = prof.beard === 'stubble' ? 0.62 : 0.94;
      g.drawImage(cleanCv, 0, 0);
      g.restore();

      // Ust dudak ustundeki koyu biyik izini yumusakca temizle
      if (prof.beard === '' || prof.beard === 'white_mustache') {
        g.save();
        const ul = g.createRadialGradient(S * 0.5, S * 0.65, S * 0.01, S * 0.5, S * 0.65, S * 0.14);
        const [sr, sg, sb] = hexToRgb(prof.skin || '#e5b38c');
        ul.addColorStop(0, `rgba(${sr},${sg},${sb},0.78)`);
        ul.addColorStop(0.65, `rgba(${sr},${sg},${sb},0.42)`);
        ul.addColorStop(1, `rgba(${sr},${sg},${sb},0)`);
        g.fillStyle = ul;
        g.fillRect(S * 0.32, S * 0.56, S * 0.36, S * 0.14);
        g.restore();
      }
    }

    // 3. Yara izi temizleme (scar:true olmayan erkek karakterlerde YUZ[0] kas yarasini yumusat)
    if (!isFemale && !prof.scar && !isElder) {
      const [sr, sg, sb] = hexToRgb(prof.skin || '#e5b38c');
      const heal = g.createRadialGradient(S * 0.76, S * 0.22, 2, S * 0.76, S * 0.22, S * 0.08);
      heal.addColorStop(0, `rgba(${sr},${sg},${sb},0.85)`);
      heal.addColorStop(1, `rgba(${sr},${sg},${sb},0)`);
      g.fillStyle = heal;
      g.fillRect(S * 0.66, S * 0.12, S * 0.2, S * 0.2);
    }

    // 4. Yasli kadin (Zeytin Nine) icin hafif kirisiklik ve gumus kas harmani
    if (isFemale && isElder) {
      g.save();
      g.globalAlpha = 0.22;
      drawQuad(g, 2, 0.22);
      g.restore();
    }

    // 5. Karakter ten rengi uyumu (goz aklarini bozmadan yumusak tonlama)
    const [tr, tg, tb] = hexToRgb(prof.skin || '#e8b891');
    const lum = (tr * 0.299 + tg * 0.587 + tb * 0.114) / 255;
    g.save();
    g.globalCompositeOperation = lum < 0.62 ? 'multiply' : 'soft-light';
    g.fillStyle = `rgba(${tr},${tg},${tb},${lum < 0.62 ? 0.52 : 0.34})`;
    g.fillRect(0, 0, S, S);
    g.restore();

    // 6. Goz iris tonlama (YUZ atlasinda gozler yaklasik x:0.32 / 0.68, y:0.315)
    if (prof.eye) {
      const [er, eg, eb] = hexToRgb(prof.eye);
      const ey = isFemale ? S * 0.335 : S * 0.315;
      for (const ex of [S * 0.325, S * 0.675]) {
        g.save();
        g.globalCompositeOperation = 'color';
        const grd = g.createRadialGradient(ex, ey, 2, ex, ey, S * 0.036);
        grd.addColorStop(0, `rgba(${er},${eg},${eb},0.72)`);
        grd.addColorStop(0.7, `rgba(${er},${eg},${eb},0.35)`);
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = grd;
        g.beginPath();
        g.arc(ex, ey, S * 0.036, 0, TAU);
        g.fill();
        g.restore();
      }
    }

    // 7. Biyik ve beyaz sakal katmanlari (dokulu firca darbeleriyle)
    const drawHairStrokes = (cx, cy, rx, ry, col, count, curve = 0) => {
      const [hr, hg, hb] = hexToRgb(col);
      g.save();
      for (let i = 0; i < count; i++) {
        const t = (i / (count - 1)) * 2 - 1;
        const x0 = cx + t * rx;
        const y0 = cy + Math.abs(t) * curve;
        const shade = 0.8 + (Math.sin(i * 17.3) * 0.5 + 0.5) * 0.35;
        g.strokeStyle = `rgba(${Math.min(255, hr * shade)},${Math.min(255, hg * shade)},${Math.min(255, hb * shade)},0.82)`;
        g.lineWidth = 1.6 + (i % 3) * 0.7;
        g.beginPath();
        g.moveTo(x0, y0 - ry * 0.45);
        g.quadraticCurveTo(x0 + t * 5, y0 + ry * 0.25, x0 + t * 9, y0 + ry * 0.75);
        g.stroke();
      }
      g.restore();
    };

    if (prof.beard === 'mustache' || prof.beard === 'white_mustache') {
      const mc = prof.beard === 'white_mustache' ? '#e1e5ec' : (prof.hair || '#342218');
      drawHairStrokes(S * 0.5, S * 0.648, S * 0.145, S * 0.042, mc, 72, 11);
      drawHairStrokes(S * 0.5, S * 0.642, S * 0.115, S * 0.03, mc, 48, 6);
    } else if (prof.beard === 'white_full') {
      drawHairStrokes(S * 0.5, S * 0.79, S * 0.31, S * 0.17, '#dfe3ea', 165, 18);
      drawHairStrokes(S * 0.5, S * 0.65, S * 0.16, S * 0.045, '#e8ecf2', 78, 10);
    } else if (prof.beard === 'full' && prof.hair) {
      drawHairStrokes(S * 0.5, S * 0.79, S * 0.28, S * 0.15, prof.hair, 120, 14);
    }

    // 8. Yaslilarda veya acik saclilarda kas rengi uyumu
    if (isElder || prof.hair === '#dfc066' || prof.hair === '#e2c46c' || prof.hair === '#c99c4e') {
      const bc = isElder ? '#cfd4dc' : prof.hair;
      const by = isFemale ? S * 0.258 : S * 0.24;
      for (const side of [-1, 1]) {
        drawHairStrokes(S * (0.5 + side * 0.175), by, S * 0.11, S * 0.022, bc, 36, 4);
      }
    }

    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    texCache.set(idx, tex);
    return tex;
  }

  // Ozel (insan disi / zirhli maskot) 6 kahraman icin Bandirma 10.5 RPG stili 3B bas
  function buildSpecialHead(head, prof, T, ctx) {
    const { mat, shell, oval, box, bar, lock, tor, reflections, locks } = ctx;
    const pbr = (col, metal = 0.45, glow = 0.02, tex = null) => {
      const m = mat(col, tex, metal, glow);
      if (reflections && metal > 0.2) { m.envMap = reflections; m.envMapIntensity = 0.9; }
      return m;
    };

    if (prof.kind === 'robo') {
      const steel = pbr(0xdce4ec, 0.65, 0.02), dark = pbr(0x161f29, 0.45, 0.0);
      const cyan = mat(0x36f0ff, null, 0.12, 1.5), amber = pbr(0xf09224, 0.45, 0.04);
      const brass = pbr(0xc99c4a, 0.72, 0.04);
      shell(head, steel, [[0.01,0.088,0.082],[0.06,0.126,0.115],[0.15,0.132,0.118],[0.23,0.122,0.11],[0.275,0.075,0.068],[0.29,0.01,0.01]]);
      box(head, dark, 0, 0.145, 0.088, 0.195, 0.105, 0.068);
      box(head, brass, 0, 0.145, 0.084, 0.205, 0.115, 0.056);
      for (const s of [-1, 1]) {
        box(head, cyan, s * 0.048, 0.152, 0.124, 0.044, 0.028, 0.01);
        oval(head, amber, s * 0.138, 0.148, 0, 0.028, 0.042, 0.038);
        oval(head, brass, s * 0.154, 0.148, 0, 0.012, 0.02, 0.02);
      }
      box(head, cyan, 0, 0.112, 0.124, 0.055, 0.011, 0.008);
      bar(head, brass, [0, 0.275, 0], [0, 0.345, -0.01], 0.012, 0.008);
      oval(head, cyan, 0, 0.354, -0.01, 0.018, 0.018, 0.018);
      return;
    }

    if (prof.kind === 'drpoyraz') {
      const gun = pbr(0x526478, 0.72, 0.02), trim = pbr(0xd8a842, 0.78, 0.05);
      const dark = pbr(0x18212c, 0.45, 0.0), glow = mat(0x58e0ff, null, 0.12, 1.6);
      shell(head, gun, [[0.0,0.085,0.09],[0.07,0.118,0.122],[0.17,0.124,0.128],[0.25,0.108,0.114],[0.30,0.055,0.058],[0.32,0.005,0.005]]);
      shell(head, trim, [[0.165,0.128,0.132],[0.185,0.128,0.132]]);
      box(head, dark, 0, 0.145, 0.106, 0.165, 0.048, 0.042);
      for (const s of [-1, 1]) {
        const eye = box(head, glow, s * 0.044, 0.146, 0.128, 0.046, 0.015, 0.01);
        eye.rotation.z = s * 0.14;
        oval(head, trim, s * 0.128, 0.145, -0.005, 0.02, 0.036, 0.03);
      }
      // Zirhli tepe sorgucu
      bar(head, trim, [0, 0.295, 0.05], [0, 0.365, -0.05], 0.018, 0.012);
      box(head, trim, 0, 0.075, 0.118, 0.085, 0.022, 0.02);
      return;
    }

    if (prof.kind === 'marti') {
      const feather = mat(0xf6f6f2, null, 0, 0.04);
      const maskMat = pbr(0x1f66c4, 0.35, 0.04), beak = pbr(0xf0a81e, 0.22, 0.04);
      const eyeW = mat(0x191a1d, null, 0.25, 0), iris = mat(0xffc942, null, 0.12, 0.35);
      shell(head, feather, [[0.01,0.078,0.086],[0.08,0.112,0.116],[0.17,0.116,0.122],[0.24,0.095,0.102],[0.28,0.045,0.048],[0.295,0.004,0.004]]);
      // Mavi kahraman maskesi
      shell(head, maskMat, [[0.118,0.119,0.125],[0.176,0.121,0.127]]);
      // Keskin marti gagasi
      bar(head, beak, [0, 0.118, 0.11], [0, 0.095, 0.225], 0.034, 0.008);
      bar(head, beak, [0, 0.095, 0.11], [0, 0.082, 0.195], 0.024, 0.006);
      for (const s of [-1, 1]) {
        oval(head, iris, s * 0.048, 0.152, 0.115, 0.021, 0.018, 0.014);
        oval(head, eyeW, s * 0.05, 0.152, 0.125, 0.01, 0.01, 0.008);
      }
      // Tepe tuyleri
      for (let i = -2; i <= 2; i++) {
        lock(head, feather, [[i * 0.02, 0.25, 0.02], [i * 0.025, 0.305, -0.025], [i * 0.032, 0.275, -0.095]], 0.018);
      }
      return;
    }

    if (prof.kind === 'angus') {
      const fur = mat(0x282326, locks, 0, 0.01), muzzle = mat(0x473a3c, null, 0, 0.01);
      const horn = pbr(0xe8dec6, 0.18, 0.02), gold = pbr(0xf2c144, 0.8, 0.08);
      const eye = mat(0xffc048, null, 0.12, 0.55), pupil = mat(0x120e0d, null, 0.1, 0);
      shell(head, fur, [[0.0,0.095,0.105],[0.09,0.128,0.138],[0.19,0.132,0.136],[0.26,0.105,0.108],[0.295,0.035,0.035]]);
      oval(head, muzzle, 0, 0.082, 0.132, 0.072, 0.052, 0.065);
      tor(head, gold, 0, 0.048, 0.182, 0.026, 0.22);
      for (const s of [-1, 1]) {
        // Kivrık minotor boynuzlari
        lock(head, horn, [[s * 0.095, 0.22, 0.01], [s * 0.175, 0.255, 0.035], [s * 0.215, 0.325, 0.085], [s * 0.185, 0.385, 0.11]], 0.026);
        oval(head, fur, s * 0.14, 0.17, -0.02, 0.042, 0.022, 0.018).rotation.z = -s * 0.35;
        oval(head, eye, s * 0.052, 0.155, 0.126, 0.019, 0.015, 0.012);
        oval(head, pupil, s * 0.054, 0.155, 0.136, 0.009, 0.01, 0.008);
      }
      return;
    }

    if (prof.kind === 'boran') {
      const fur = mat(0x7c5034, locks, 0, 0.02), snout = mat(0xa87a58, null, 0, 0.01);
      const nose = mat(0x1f1511, null, 0.2, 0), eye = mat(0x1d130e, null, 0.3, 0);
      shell(head, fur, [[0.0,0.098,0.102],[0.09,0.134,0.136],[0.19,0.132,0.132],[0.26,0.102,0.102],[0.295,0.025,0.025]]);
      oval(head, snout, 0, 0.095, 0.128, 0.062, 0.052, 0.065);
      oval(head, nose, 0, 0.112, 0.184, 0.028, 0.02, 0.018);
      for (const s of [-1, 1]) {
        oval(head, fur, s * 0.102, 0.255, -0.01, 0.042, 0.042, 0.025);
        oval(head, snout, s * 0.102, 0.252, 0.008, 0.022, 0.022, 0.012);
        oval(head, eye, s * 0.048, 0.162, 0.124, 0.016, 0.016, 0.012);
      }
      return;
    }

    if (prof.kind === 'pati') {
      const fur = mat(0xf09238, null, 0, 0.02), cream = mat(0xf8ead6, null, 0, 0.01);
      const nose = mat(0xd46a6a, null, 0.1, 0), eye = mat(0x42c46a, null, 0.12, 0.45);
      const pupil = mat(0x141210, null, 0.1, 0), band = pbr(0x222938, 0.12, 0);
      shell(head, fur, [[0.01,0.082,0.086],[0.08,0.116,0.114],[0.16,0.118,0.116],[0.23,0.095,0.096],[0.265,0.025,0.025]]);
      oval(head, cream, 0, 0.085, 0.108, 0.056, 0.042, 0.048);
      oval(head, nose, 0, 0.105, 0.15, 0.016, 0.012, 0.012);
      // Ninja kafa bandi
      shell(head, band, [[0.185,0.119,0.118],[0.218,0.114,0.112]]);
      for (const s of [-1, 1]) {
        bar(head, fur, [s * 0.068, 0.215, 0], [s * 0.095, 0.315, 0.015], 0.036, 0.008);
        oval(head, eye, s * 0.046, 0.148, 0.108, 0.021, 0.017, 0.012);
        oval(head, pupil, s * 0.047, 0.148, 0.118, 0.007, 0.014, 0.008);
        for (const dy of [-0.012, 0, 0.012]) {
          bar(head, cream, [s * 0.052, 0.092 + dy, 0.132], [s * 0.138, 0.086 + dy * 1.4, 0.118], 0.003, 0.002);
        }
      }
      return;
    }
  }

  // Insan kahramanlar icin Bandirma 10.5 anatomik 3B bas + sac + aksesuar
  function buildHeroHead(head, idx, T, ctx) {
    const prof = PROFILES[idx];
    if (!prof) return false;
    if (prof.g === 's') {
      buildSpecialHead(head, prof, T, ctx);
      return true;
    }

    const { grid, mesh, mat, shell, oval, box, bar, lock, tor, reflections, locks, brass, fallbackFace } = ctx;
    const female = prof.g === 'f';
    const young = prof.age === 0;
    const skinMat = mat(prof.skin || '#e8b891', null, 0, 0.008);
    const hHex = prof.hair || '#3a2820';
    const hairMat = isLightHex(hHex)
      ? mat(hHex, null, 0, 0.02)
      : mat(liftForTex(hHex, 1.42), locks, 0, 0.01);
    const faceTex = makeFaceTexture(T, idx, prof) || fallbackFace;

    // 1. Anatomik 3B yuz kafasi (Bandirma 10.5 sculpt() geometrisiyle uyumlu)
    const bell = (x, w) => Math.exp(-(x * x) / (w * w));
    const face = grid(42, 38, (u, v) => {
      const a = (u - 0.5) * TAU, f = Math.cos(a), s = Math.sin(a), b = 1 - v, eye = female ? 0.34 : 0.303;
      const jaw = Math.min(1, Math.pow(v * 3.22, female ? 0.34 : 0.328));
      const wScale = female ? 0.94 : young ? 0.97 : 1.01;
      const w = 0.106 * wScale * (0.78 + 0.22 * Math.min(1, v * 2)) * jaw;
      let x = w * s, y = v * 0.231 + (0.008 + 0.035 * Math.pow(1 - v, 6)) * (1 - f);
      let z = 0.012 + (0.097 + 0.009 * bell(b - 0.46, 0.27)) * f;
      z -= 0.019 * (1 - jaw) + 0.058 * Math.pow(1 - v, 10);
      if (f > 0) {
        const j = Math.abs(s);
        z += f * (
          0.018 * bell(j, 0.19) * bell(b - eye - 0.117, 0.155) +
          0.028 * bell(j, 0.155) * bell(b - eye - 0.22, 0.062) +
          0.009 * bell(j - 0.182, 0.085) * bell(b - eye - 0.26, 0.042) -
          0.008 * bell(j - 0.43, 0.26) * bell(b - eye, 0.065) +
          0.009 * bell(j - 0.5, 0.3) * bell(b - eye + 0.098, 0.065) +
          0.011 * bell(j - 0.56, 0.28) * bell(b - eye - 0.17, 0.13) +
          0.012 * bell(j, 0.39) * bell(b - eye - 0.40, 0.069) +
          0.013 * bell(j, 0.42) * bell(b - 0.9, 0.077)
        );
      }
      return [x, y, z, 0.5 + 0.414 * s * w / 0.106, 0.006 + 0.988 * v];
    });
    mesh(head, face, mat(0xfff8f2, faceTex, 0, 0.008), 0, 0, 0);

    // Kulaklar (+ kupe)
    for (const side of [-1, 1]) {
      oval(head, skinMat, side * 0.105, 0.134, -0.001, 0.017, 0.036, 0.021).rotation.z = -side * 0.19;
      if (prof.acc?.includes('earrings')) tor(head, brass, 0.111 * side, 0.088, 0.007, 0.015, 0.15);
    }

    // 2. 3B Sac Stilleri (Bandirma 10.5 locks dokulu tutamlar)
    const st = prof.style || 'short';
    if (st === 'hood' || st === 'scarf') {
      const clothCol = prof.acCol || (st === 'hood' ? '#242730' : '#f0ece0');
      const cloth = mat(clothCol, null, 0, 0.02);
      if (st === 'scarf') {
        shell(head, cloth, [[-0.02,0.114,0.092,-0.036],[0.07,0.124,0.106,-0.038],[0.18,0.126,0.112,-0.026],[0.248,0.116,0.114,-0.01],[0.292,0.062,0.066],[0.308,0.004,0.004]]);
        const gold = mat(0xd8b256, null, 0.55, 0.04);
        shell(head, gold, [[0.232,0.121,0.116,-0.008],[0.244,0.119,0.115,-0.008]]);
      } else {
        shell(head, cloth, [[-0.015,0.118,0.102,-0.025],[0.07,0.128,0.114,-0.028],[0.18,0.13,0.12,-0.018],[0.25,0.118,0.12],[0.295,0.062,0.068],[0.31,0.004,0.004]]);
      }
    } else {
      // Kafa tasi sac tabani
      shell(head, hairMat, [[0.036,0.076,0.046,-0.059],[0.107,0.111,0.088,-0.039],[0.185,0.115,0.105,-0.014],[0.22,0.115,0.125],[0.257,0.097,0.109],[0.283,0.055,0.065],[0.29,0.002,0.002]]);

      if (st === 'short' || st === 'parted') {
        for (let i = -7; i <= 7; i++) {
          const x = i / 7;
          lock(head, hairMat, [[x*0.082,0.235,-0.02],[x*0.096,0.295-0.058*x*x,-0.012],[x*0.106,0.205,-0.102+0.04*x*x],[x*0.088,0.06,-0.108+0.04*x*x]], 0.024);
        }
        const bias = st === 'parted' ? 0.028 : -0.012;
        for (let i = -5; i <= 5; i++) {
          const s = i / 5, h = 0.218 - 0.045 * s * s;
          lock(head, hairMat, [[s*0.065+bias,0.268,0.018],[s*0.095+bias*0.6,0.255-0.04*s*s,0.092-0.03*s*s],[s*0.106,h,0.114-0.065*s*s]], 0.02);
        }
      } else if (st === 'spiky') {
        for (let i = -6; i <= 6; i++) {
          const x = i / 6;
          lock(head, hairMat, [[x*0.075,0.22,0.01],[x*0.095,0.315-0.04*x*x,0.045-0.02*Math.abs(x)],[x*0.105,0.345-0.06*x*x+(i%2)*0.02,0.08-0.05*Math.abs(x)]], 0.022);
          lock(head, hairMat, [[x*0.08,0.23,-0.03],[x*0.096,0.29,-0.05],[x*0.102,0.12,-0.105]], 0.024);
        }
      } else if (st === 'curly') {
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * TAU;
          const isFront = Math.cos(a) > 0.45;
          const r = isFront ? 0.105 : 0.124;
          const y = isFront ? 0.245 + Math.sin(i * 3.1) * 0.015 : 0.14 + (i % 3) * 0.055;
          oval(head, hairMat, Math.sin(a) * r, y, Math.cos(a) * r - 0.008, 0.036, 0.036, 0.034);
        }
        if (female) {
          for (const side of [-1, 1]) {
            for (let k = 0; k < 4; k++) {
              oval(head, hairMat, side * (0.118 + k * 0.005), 0.13 - k * 0.052, -0.025 - k * 0.012, 0.04, 0.042, 0.038);
            }
          }
        }
      } else if (st === 'long' || st === 'braids') {
        for (let i = -8; i <= 8; i++) {
          const x = i / 8;
          lock(head, hairMat, [[x*0.083,0.235,-0.02],[x*0.098,0.30-0.065*x*x,-0.014],[x*0.112,0.205,-0.105+0.044*x*x],[x*0.095,-0.04-0.03*Math.sin(i*9),-0.115+0.04*x*x]], 0.028);
        }
        for (let i = -6; i <= 6; i++) {
          const s = i / 6, side = s < 0 ? -1 : 1, h = 0.214 - 0.065 * s * s;
          lock(head, hairMat, [[s*0.07,0.268-0.025*s*s,0.011],[s*0.103,0.251-0.05*s*s,0.091-0.032*s*s],[s*0.112,h,0.115-0.072*s*s]], 0.021);
          if (Math.abs(i) > 3) {
            lock(head, hairMat, [[s*0.092,0.22,0.045],[side*0.11,0.17,0.055],[side*0.112,0.06,0.042],[side*0.102,-0.11,0.038]], st === 'braids' ? 0.026 : 0.019);
          }
        }
        if (st === 'braids') {
          const tie = mat(prof.acCol || '#c99c4a', null, 0.3, 0.02);
          for (const side of [-1, 1]) {
            for (let k = 0; k < 4; k++) oval(head, hairMat, side * 0.112, 0.07 - k * 0.048, 0.042, 0.026, 0.028, 0.026);
            tor(head, tie, side * 0.106, -0.095, 0.04, 0.024, 0.22);
          }
        } else {
          for (let i = -5; i <= 5; i++) {
            const s = i / 5;
            lock(head, hairMat, [[s*0.08,0.233,-0.043],[s*0.096,0.129,-0.09],[s*0.095,0.01,-0.126],[s*0.135,-0.22,-0.175]], 0.031);
          }
        }
      } else if (st === 'bun') {
        for (let i = -6; i <= 6; i++) {
          const x = i / 6;
          lock(head, hairMat, [[x*0.076,0.24,-0.01],[x*0.095,0.292-0.05*x*x,-0.02],[x*0.06,0.26,-0.105]], 0.023);
        }
        oval(head, hairMat, 0, 0.295, -0.085, 0.055, 0.052, 0.052);
        const tie = mat(prof.acCol || '#d8a642', null, 0.25, 0.02);
        tor(head, tie, 0, 0.278, -0.068, 0.046, 0.16).rotation.x = 0.7;
      }
    }

    // 3. Karakterin Imza 3B RPG Aksesuarlari (PBR metal/deri/cam/kumas)
    const acc = prof.acc || [];
    const acCol = prof.acCol || '#3a4a60';
    const metalMat = (col, met = 0.65, glow = 0.02) => {
      const m = mat(col, null, met, glow);
      if (reflections) { m.envMap = reflections; m.envMapIntensity = 0.95; }
      return m;
    };

    for (const a of acc) {
      if (a === 'shades') {
        const frame = metalMat(0x22262e, 0.72, 0.0);
        const lens = metalMat(0x0b0e14, 0.9, 0.0);
        for (const s of [-1, 1]) {
          box(head, lens, s * 0.043, 0.154, 0.123, 0.056, 0.028, 0.009);
          box(head, frame, s * 0.043, 0.154, 0.12, 0.061, 0.032, 0.006);
          bar(head, frame, [s * 0.073, 0.158, 0.118], [s * 0.108, 0.154, 0.008], 0.004, 0.004);
        }
        bar(head, frame, [-0.015, 0.16, 0.123], [0.015, 0.16, 0.123], 0.004, 0.004);
      } else if (a === 'glasses' || a === 'round_glasses') {
        const frame = metalMat(acCol, 0.65, 0.0);
        for (const s of [-1, 1]) {
          if (a === 'round_glasses') {
            tor(head, frame, s * 0.042, 0.152, 0.122, 0.026, 0.12);
          } else {
            box(head, frame, s * 0.042, 0.167, 0.122, 0.056, 0.005, 0.006);
            box(head, frame, s * 0.042, 0.137, 0.122, 0.056, 0.005, 0.006);
            box(head, frame, s * 0.015, 0.152, 0.122, 0.005, 0.032, 0.006);
            box(head, frame, s * 0.069, 0.152, 0.122, 0.005, 0.032, 0.006);
          }
          bar(head, frame, [s * 0.07, 0.154, 0.12], [s * 0.106, 0.15, 0.01], 0.0035, 0.0035);
        }
        bar(head, frame, [-0.015, 0.156, 0.123], [0.015, 0.156, 0.123], 0.0035, 0.0035);
      } else if (a === 'visor_cyan') {
        const glow = mat(0x28e6ff, null, 0.12, 1.35);
        const frame = metalMat(0x1f2836, 0.68, 0.0);
        box(head, frame, 0, 0.154, 0.12, 0.168, 0.036, 0.014);
        box(head, glow, 0, 0.154, 0.126, 0.154, 0.024, 0.008);
      } else if (a === 'headphones') {
        const hp = metalMat(0x222834, 0.58, 0.0), pad = mat(0x26c6ee, null, 0.15, 0.45);
        tor(head, hp, 0, 0.16, 0, 0.128, 0.12).rotation.x = 0.08;
        for (const s of [-1, 1]) {
          oval(head, hp, s * 0.126, 0.138, 0, 0.024, 0.044, 0.042);
          oval(head, pad, s * 0.136, 0.138, 0, 0.01, 0.026, 0.026);
        }
      } else if (a === 'wizard_hat') {
        const cloth = mat(acCol, null, 0, 0.02), gold = metalMat(0xe2b242, 0.72, 0.05);
        shell(head, cloth, [[0.242,0.235,0.235],[0.256,0.132,0.132],[0.324,0.095,0.095,-0.015],[0.422,0.045,0.045,-0.045],[0.492,0.006,0.006,-0.085]]);
        shell(head, gold, [[0.252,0.138,0.138],[0.276,0.132,0.132]]);
      } else if (a === 'captain_hat' || a === 'captain_hat_white' || a === 'captain_hat_red') {
        const baseC = a === 'captain_hat_white' ? 0xe8ecf0 : a === 'captain_hat_red' ? 0x5c1424 : 0x1a3360;
        const cap = mat(baseC, null, 0, 0.02), visor = metalMat(0x14171c, 0.45, 0.0), gold = metalMat(0xe5b84b, 0.78, 0.05);
        shell(head, cap, [[0.224,0.122,0.126],[0.274,0.136,0.142],[0.306,0.122,0.128],[0.32,0.01,0.01]]);
        shell(head, gold, [[0.226,0.125,0.13],[0.242,0.127,0.132]]);
        oval(head, visor, 0, 0.22, 0.118, 0.102, 0.012, 0.065).rotation.x = 0.22;
        oval(head, gold, 0, 0.266, 0.138, 0.022, 0.022, 0.01);
      } else if (a === 'baker_hat') {
        const cloth = mat(0xf2efe6, null, 0, 0.01), band = mat(acCol, null, 0, 0.02);
        shell(head, band, [[0.224,0.12,0.124],[0.25,0.124,0.128]]);
        shell(head, cloth, [[0.248,0.124,0.128],[0.302,0.138,0.14],[0.342,0.105,0.108],[0.358,0.01,0.01]]);
      } else if (a === 'fedora') {
        const felt = mat(0x1f2229, null, 0, 0.01), band = mat(acCol, null, 0, 0.03);
        shell(head, felt, [[0.236,0.205,0.215],[0.248,0.126,0.13],[0.314,0.108,0.115],[0.328,0.01,0.01]]);
        shell(head, band, [[0.246,0.129,0.133],[0.268,0.126,0.13]]);
      } else if (a === 'rain_hat') {
        const oil = mat(acCol, null, 0.12, 0.02);
        shell(head, oil, [[0.232,0.21,0.22,-0.015],[0.246,0.126,0.13],[0.304,0.102,0.106],[0.32,0.01,0.01]]);
      } else if (a === 'mining_helm') {
        const helm = metalMat(acCol, 0.52, 0.03), lamp = mat(0xfff1a8, null, 0.1, 1.5), rim = metalMat(0x283038, 0.65, 0.0);
        shell(head, helm, [[0.215,0.135,0.145],[0.268,0.132,0.14],[0.312,0.095,0.105],[0.338,0.008,0.008]]);
        oval(head, rim, 0, 0.262, 0.14, 0.03, 0.028, 0.022);
        oval(head, lamp, 0, 0.262, 0.154, 0.02, 0.018, 0.01);
      } else if (a === 'sun_hat') {
        const straw = mat(acCol, null, 0, 0.01), rib = mat(0x3f8a4a, null, 0, 0.02);
        shell(head, straw, [[0.236,0.235,0.235],[0.25,0.125,0.128],[0.308,0.105,0.108],[0.322,0.01,0.01]]);
        shell(head, rib, [[0.248,0.128,0.131],[0.268,0.125,0.128]]);
      } else if (a === 'top_hat') {
        const felt = mat(acCol, null, 0.08, 0.01), rib = mat(0xa82230, null, 0, 0.03);
        shell(head, felt, [[0.236,0.185,0.19],[0.248,0.118,0.122],[0.382,0.124,0.128],[0.392,0.01,0.01]]);
        shell(head, rib, [[0.248,0.121,0.125],[0.274,0.121,0.125]]);
      } else if (a === 'beanie') {
        const knit = mat(acCol, null, 0, 0.01);
        shell(head, knit, [[0.205,0.122,0.126],[0.26,0.12,0.124],[0.305,0.082,0.086],[0.325,0.015,0.015]]);
      } else if (a === 'headband' || a === 'ribbon') {
        const band = mat(acCol, null, 0.15, 0.03);
        shell(head, band, [[0.206,0.121,0.126],[0.226,0.118,0.122]]);
        if (a === 'ribbon') oval(head, band, 0.088, 0.235, 0.055, 0.028, 0.018, 0.018);
      } else if (a === 'astro_helm') {
        const brassRim = metalMat(0xc48d44, 0.72, 0.04), accent = metalMat(acCol, 0.45, 0.02);
        tor(head, brassRim, 0, 0.02, 0.01, 0.115, 0.14).rotation.x = PI / 2;
        for (const s of [-1, 1]) oval(head, accent, s * 0.132, 0.14, 0, 0.022, 0.036, 0.034);
      } else if (a === 'diving_goggles') {
        const strap = mat(0x1f2630, null, 0.1, 0.0), rim = metalMat(acCol, 0.55, 0.02), glass = metalMat(0x7be8ff, 0.8, 0.15);
        shell(head, strap, [[0.205,0.12,0.124],[0.225,0.118,0.122]]);
        for (const s of [-1, 1]) {
          oval(head, rim, s * 0.044, 0.218, 0.116, 0.036, 0.026, 0.02);
          oval(head, glass, s * 0.044, 0.218, 0.128, 0.028, 0.019, 0.01);
        }
      } else if (a === 'leaf_crown') {
        const leaf = mat(acCol, null, 0, 0.02);
        for (let j = 0; j < 10; j++) {
          const ang = (j / 10) * TAU;
          oval(head, leaf, Math.sin(ang) * 0.118, 0.235 + (j % 2) * 0.014, Math.cos(ang) * 0.12, 0.028, 0.018, 0.014).rotation.y = ang;
        }
      } else if (a === 'tiara') {
        const gold = metalMat(0xe6be5c, 0.82, 0.06), gem = mat(acCol, null, 0.2, 0.55);
        shell(head, gold, [[0.215,0.122,0.126],[0.23,0.12,0.124]]);
        box(head, gem, 0, 0.242, 0.125, 0.026, 0.032, 0.014).rotation.z = PI / 4;
      } else if (a === 'topknot') {
        const band = metalMat(acCol, 0.55, 0.02);
        oval(head, hairMat, 0, 0.31, -0.02, 0.038, 0.046, 0.038);
        tor(head, band, 0, 0.285, -0.02, 0.036, 0.18).rotation.x = PI / 2;
      }
    }

    return true;
  }

  function getNeckColor(idx, fallback) {
    const p = PROFILES[idx];
    if (!p) return fallback;
    return p.g === 's' ? (p.neck || fallback) : (p.skin || fallback);
  }

  global.KadroYuz = {
    count: PROFILES.length,
    profiles: PROFILES,
    ready: loadYuz,
    build: buildHeroHead,
    neck: getNeckColor,
    faceTexture: makeFaceTexture,
  };
})(typeof window !== 'undefined' ? window : globalThis);
