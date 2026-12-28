/**
 * Models3D.js — Stylised Semi-Low-Poly (PS1/Dreamcast Remaster) 3D Character & Enemy Models
 * Smooth sculpted geometry (LatheGeometry, CapsuleGeometry, tapered cylinders, scaled spheres,
 * ExtrudeGeometry) with cached procedural CanvasTextures, merged sub-parts for low draw calls
 * (< 30 draw calls & < 5k triangles per character), gapless rounded joints, and floor-grounded feet.
 */
import * as THREE from 'three';

// ============================================================================
// MODULE-LEVEL CACHES (never dispose cached geometries, materials, or textures)
// ============================================================================
const GEO_CACHE = new Map();
const MAT_CACHE = new Map();
const TEX_CACHE = new Map();
let _autoZombieCounter = 0;

function cachedGeo(key, factory) {
  if (!GEO_CACHE.has(key)) {
    GEO_CACHE.set(key, factory());
  }
  return GEO_CACHE.get(key);
}

function cachedTex(key, factory) {
  if (!TEX_CACHE.has(key)) {
    TEX_CACHE.set(key, factory());
  }
  return TEX_CACHE.get(key);
}

function cachedMat(key, factory) {
  if (!MAT_CACHE.has(key)) {
    MAT_CACHE.set(key, factory());
  }
  return MAT_CACHE.get(key);
}

function lambert(key, color, opts = {}) {
  return cachedMat(`lam_${key}`, () => new THREE.MeshLambertMaterial({ color, ...opts }));
}

function hashString(str) {
  if (typeof str === 'number') return Math.abs(Math.floor(str));
  const s = String(str || '');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// ============================================================================
// GEOMETRY MERGING & SCULPTING HELPERS (keeps draw calls low & parts smooth)
// ============================================================================
function mergeGeometries(geoms) {
  const prepared = [];
  let totalVerts = 0;

  for (const g of geoms) {
    if (!g) continue;
    const ng = g.index ? g.toNonIndexed() : g.clone();
    if (!ng.getAttribute('normal')) ng.computeVertexNormals();
    const pos = ng.getAttribute('position');
    if (!ng.getAttribute('uv')) {
      const uvs = new Float32Array(pos.count * 2);
      ng.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    }
    prepared.push(ng);
    totalVerts += pos.count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);

  let offset = 0;
  for (const ng of prepared) {
    const pos = ng.getAttribute('position');
    const norm = ng.getAttribute('normal');
    const uv = ng.getAttribute('uv');
    positions.set(pos.array, offset * 3);
    normals.set(norm.array, offset * 3);
    uvs.set(uv.array, offset * 2);
    offset += pos.count;
    ng.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  merged.computeBoundingSphere();
  return merged;
}

function xform(geo, { px = 0, py = 0, pz = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'XYZ'));
  m.compose(new THREE.Vector3(px, py, pz), q, new THREE.Vector3(sx, sy, sz));
  geo.applyMatrix4(m);
  return geo;
}

function makeLathe(profile, segments = 12, scaleX = 1, scaleZ = 1, phiStart = 0, phiLength = Math.PI * 2) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(0.0005, r), y));
  const geo = new THREE.LatheGeometry(pts, segments, phiStart, phiLength);
  if (scaleX !== 1 || scaleZ !== 1) geo.scale(scaleX, 1, scaleZ);
  geo.computeVertexNormals();
  return geo;
}

function makeRoundedPanel(w, h, r, depth) {
  const hw = w / 2;
  const hh = h / 2;
  const cr = Math.min(r, hw * 0.8, hh * 0.8);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + cr, -hh);
  shape.lineTo(hw - cr, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  shape.lineTo(hw, hh - cr);
  shape.quadraticCurveTo(hw, hh, hw - cr, hh);
  shape.lineTo(-hw + cr, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  shape.lineTo(-hw, -hh + cr);
  shape.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: Math.min(0.008, depth * 0.4),
    bevelThickness: Math.min(0.008, depth * 0.4)
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

// ============================================================================
// PROCEDURAL CANVAS TEXTURES (cloth weave, denim stitching, dirt, blood, faces)
// ============================================================================
function makeCanvas(w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function getDenimTex(key, baseHex, stitchHex, seam = true) {
  return cachedTex(key, () => makeCanvas(128, 128, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);
    // Neutral grey diagonal denim twill weave (no blue hue)
    ctx.strokeStyle = 'rgba(220, 220, 224, 0.08)';
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 4) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - h, h);
      ctx.stroke();
    }
    // Neutral charcoal grain / subtle stone-wash texture
    for (let i = 0; i < 420; i++) {
      const x = (i * 47) % w;
      const y = (i * 83) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(224, 224, 228, 0.055)' : 'rgba(0, 0, 0, 0.09)';
      ctx.fillRect(x, y, 2, 2);
    }
    if (seam) {
      // Lighter neutral seam edges + crisp double-needle stitching for dark-room readability
      ctx.fillStyle = 'rgba(218, 218, 222, 0.14)';
      ctx.fillRect(11, 0, 10, h);
      ctx.fillRect(w - 18, 0, 8, h);
      ctx.fillStyle = 'rgba(215, 215, 220, 0.10)';
      ctx.fillRect(0, 0, w, 6);
      ctx.fillRect(0, h - 6, w, 6);
      ctx.strokeStyle = stitchHex;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(14, 0); ctx.lineTo(14, h);
      ctx.moveTo(18, 0); ctx.lineTo(18, h);
      ctx.moveTo(w - 14, 0); ctx.lineTo(w - 14, h);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }));
}

function getClothTex(key, baseHex, opts = {}) {
  return cachedTex(key, () => makeCanvas(128, 128, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);

    // Subtle fabric weave
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    for (let y = 0; y < h; y += 4) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    for (let x = 0; x < w; x += 6) {
      ctx.strokeStyle = 'rgba(0,0,0,0.04)';
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }

    if (opts.stripes) {
      ctx.fillStyle = opts.stripes;
      ctx.fillRect(0, 42, w, 14);
      ctx.fillRect(0, 86, w, 14);
    }

    if (opts.dirt) {
      for (let i = 0; i < 24; i++) {
        const x = ((i * 53) % w);
        const y = ((i * 37) % h);
        const r = 6 + (i % 5) * 4;
        const g = ctx.createRadialGradient(x, y, 1, x, y, r);
        g.addColorStop(0, 'rgba(32, 26, 18, 0.38)');
        g.addColorStop(1, 'rgba(32, 26, 18, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    }

    if (opts.blood) {
      for (let i = 0; i < 12; i++) {
        const x = 18 + ((i * 31) % (w - 36));
        const y = 16 + ((i * 41) % (h - 32));
        const r = 5 + (i % 4) * 5;
        const g = ctx.createRadialGradient(x, y, 1, x, y, r);
        g.addColorStop(0, 'rgba(118, 12, 16, 0.82)');
        g.addColorStop(0.6, 'rgba(78, 8, 12, 0.5)');
        g.addColorStop(1, 'rgba(78, 8, 12, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    }

    if (opts.tears) {
      ctx.strokeStyle = 'rgba(20, 14, 14, 0.65)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        const sx = 14 + i * 24;
        const sy = 20 + (i % 3) * 28;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 8, sy + 14);
        ctx.lineTo(sx + 2, sy + 26);
        ctx.stroke();
      }
    }
  }));
}

function getZombieSkinTex(key, baseHex, veinHex = 'rgba(42, 58, 42, 0.45)', bloody = true) {
  return cachedTex(key, () => makeCanvas(128, 128, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);
    // Mottled pallor patches
    for (let i = 0; i < 36; i++) {
      const x = (i * 37) % w;
      const y = (i * 61) % h;
      const r = 8 + (i % 5) * 4;
      const g = ctx.createRadialGradient(x, y, 1, x, y, r);
      g.addColorStop(0, i % 3 === 0 ? 'rgba(46, 62, 46, 0.34)' : 'rgba(165, 178, 152, 0.16)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    // Dark veins
    ctx.strokeStyle = veinHex;
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 10; i++) {
      let vx = (i * 29) % w;
      let vy = (i * 43) % h;
      ctx.beginPath();
      ctx.moveTo(vx, vy);
      ctx.lineTo(vx + 10, vy + 8);
      ctx.lineTo(vx + 6, vy + 20);
      ctx.stroke();
    }
    if (bloody) {
      for (let i = 0; i < 6; i++) {
        const bx = 18 + (i * 23) % (w - 36);
        const by = 22 + (i * 31) % (h - 36);
        const g = ctx.createRadialGradient(bx, by, 1, bx, by, 11);
        g.addColorStop(0, 'rgba(110, 12, 16, 0.72)');
        g.addColorStop(1, 'rgba(110, 12, 16, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
      }
    }
  }));
}

function getElifFaceTex() {
  return cachedTex('elif_face_tex', () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');

    // Warm base skin matching Elif's head skinColor (#e3b89b)
    ctx.fillStyle = '#e3b89b';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle cheek blush & nose bridge highlight
    const blushL = ctx.createRadialGradient(78, 150, 4, 78, 150, 34);
    blushL.addColorStop(0, 'rgba(210, 118, 108, 0.24)');
    blushL.addColorStop(1, 'rgba(210, 118, 108, 0)');
    ctx.fillStyle = blushL;
    ctx.fillRect(40, 110, 80, 80);

    const blushR = ctx.createRadialGradient(178, 150, 4, 178, 150, 34);
    blushR.addColorStop(0, 'rgba(210, 118, 108, 0.24)');
    blushR.addColorStop(1, 'rgba(210, 118, 108, 0)');
    ctx.fillStyle = blushR;
    ctx.fillRect(136, 110, 80, 80);

    // Nose shadow & highlight
    ctx.fillStyle = 'rgba(150, 102, 78, 0.28)';
    ctx.beginPath();
    ctx.ellipse(128, 146, 11, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 232, 215, 0.25)';
    ctx.fillRect(124, 102, 8, 38);

    // Eyebrows (shaped dark brown)
    ctx.strokeStyle = '#2d1c13';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(64, 98); ctx.quadraticCurveTo(88, 88, 110, 96);
    ctx.moveTo(192, 98); ctx.quadraticCurveTo(168, 88, 146, 96);
    ctx.stroke();

    // Eyes (sclera + hazel-brown iris + pupil + specular + lashes)
    const drawEye = (cx, cy) => {
      ctx.fillStyle = '#f4f0eb';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 18, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#4e3422';
      ctx.beginPath();
      ctx.arc(cx, cy, 8.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#140f0c';
      ctx.beginPath();
      ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx - 3, cy - 3, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Upper lash line
      ctx.strokeStyle = '#20140f';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 1, 19, 10, 0, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    };
    drawEye(88, 116);
    drawEye(168, 116);

    // Determined natural lips
    ctx.fillStyle = '#b96963';
    ctx.beginPath();
    ctx.moveTo(104, 184);
    ctx.quadraticCurveTo(128, 174, 152, 184);
    ctx.quadraticCurveTo(128, 198, 104, 184);
    ctx.fill();

    ctx.strokeStyle = '#7e3f3b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(105, 184);
    ctx.quadraticCurveTo(128, 187, 151, 184);
    ctx.stroke();

    // Soft elliptical alpha fade at border so it blends into the 3D head seamlessly
    ctx.globalCompositeOperation = 'destination-in';
    const mask = ctx.createRadialGradient(128, 134, 52, 128, 134, 116);
    mask.addColorStop(0, 'rgba(255,255,255,1)');
    mask.addColorStop(0.72, 'rgba(255,255,255,0.92)');
    mask.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, 256, 256);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  });
}

function getKeremBlendedFaceTex(faceUrl) {
  return cachedTex(`kerem_face_${faceUrl}`, () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');

    // Immediate procedural fallback (Kerem's features: brown eyes, straight nose, light stubble)
    const drawFallback = () => {
      ctx.clearRect(0, 0, 256, 256);
      ctx.fillStyle = '#cfa082';
      ctx.fillRect(0, 0, 256, 256);
      // Light jaw stubble
      ctx.fillStyle = 'rgba(55, 42, 34, 0.20)';
      ctx.beginPath();
      ctx.ellipse(128, 192, 62, 46, 0, 0, Math.PI * 2);
      ctx.fill();
      // Brows
      ctx.strokeStyle = '#241812';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(64, 96); ctx.lineTo(110, 98);
      ctx.moveTo(192, 96); ctx.lineTo(146, 98);
      ctx.stroke();
      // Brown eyes
      for (const cx of [88, 168]) {
        ctx.fillStyle = '#eee8e0';
        ctx.beginPath(); ctx.ellipse(cx, 116, 17, 9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3c2516';
        ctx.beginPath(); ctx.arc(cx, 116, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#110b08';
        ctx.beginPath(); ctx.arc(cx, 116, 4, 0, Math.PI * 2); ctx.fill();
      }
      // Mouth
      ctx.strokeStyle = '#7e4d43';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(100, 184); ctx.quadraticCurveTo(128, 188, 156, 184);
      ctx.stroke();
      // Elliptical soft alpha mask
      ctx.globalCompositeOperation = 'destination-in';
      const mask = ctx.createRadialGradient(128, 134, 52, 128, 134, 112);
      mask.addColorStop(0, 'rgba(255,255,255,1)');
      mask.addColorStop(0.7, 'rgba(255,255,255,0.92)');
      mask.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, 256, 256);
      ctx.globalCompositeOperation = 'source-over';
    };

    drawFallback();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;

    if (faceUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, 256, 256);
        // Crop tightly onto face region of hero_face_tex.jpg so dark studio background is excluded
        const sx = img.width * 0.14;
        const sy = img.height * 0.16;
        const sw = img.width * 0.72;
        const sh = img.height * 0.68;
        ctx.drawImage(img, sx, sy, sw, sh, 16, 16, 224, 224);

        // Soft elliptical alpha feather at edges so face blends smoothly into 3D skin head
        ctx.globalCompositeOperation = 'destination-in';
        ctx.save();
        ctx.translate(128, 132);
        ctx.scale(0.86, 1.0);
        const mask = ctx.createRadialGradient(0, 0, 48, 0, 0, 108);
        mask.addColorStop(0.0, 'rgba(255,255,255,1)');
        mask.addColorStop(0.68, 'rgba(255,255,255,0.96)');
        mask.addColorStop(0.88, 'rgba(255,255,255,0.45)');
        mask.addColorStop(1.0, 'rgba(255,255,255,0)');
        ctx.fillStyle = mask;
        ctx.beginPath();
        ctx.arc(0, 0, 120, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.globalCompositeOperation = 'source-over';
        tex.needsUpdate = true;
      };
      img.src = faceUrl;
    }

    return tex;
  });
}

function getSneakerTex() {
  return cachedTex('kerem_sneaker_tex', () => makeCanvas(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#eceff3';
    ctx.fillRect(0, 0, w, h);
    // Sole seam stripe at bottom
    ctx.fillStyle = '#cfd5de';
    ctx.fillRect(0, h - 22, w, 4);
    ctx.fillStyle = '#dfe4ec';
    ctx.fillRect(0, h - 18, w, 18);
    // Subtle stitch panels
    ctx.strokeStyle = 'rgba(130, 140, 155, 0.45)';
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(18, 22, w - 36, 48);
    ctx.setLineDash([]);
    // Laces pattern along upper middle
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const y = 26 + i * 11;
      ctx.beginPath();
      ctx.moveTo(42, y); ctx.lineTo(86, y + 4);
      ctx.moveTo(86, y); ctx.lineTo(42, y + 4);
      ctx.stroke();
    }
  }));
}

// ============================================================================
// SCULPTED ANATOMICAL GEOMETRY BUILDERS (NO BOXES FOR BODY PARTS!)
// ============================================================================
function buildSculptedHeadGeo(isFemale) {
  return cachedGeo(isFemale ? 'head_female' : 'head_male', () => {
    const parts = [];
    // Neck (tapered cylinder)
    const neck = new THREE.CylinderGeometry(isFemale ? 0.052 : 0.064, isFemale ? 0.062 : 0.074, 0.13, 10);
    xform(neck, { py: 0.05 });
    parts.push(neck);

    // Cranium + defined jawline via sculpted LatheGeometry
    const headProfile = isFemale
      ? [
          [0.001, 0.08], [0.055, 0.09], [0.086, 0.13], [0.104, 0.19],
          [0.108, 0.25], [0.102, 0.30], [0.076, 0.34], [0.001, 0.355]
        ]
      : [
          [0.001, 0.075], [0.064, 0.088], [0.098, 0.125], [0.112, 0.185],
          [0.114, 0.255], [0.108, 0.308], [0.080, 0.348], [0.001, 0.362]
        ];
    const skull = makeLathe(headProfile, 14, 0.94, 1.06);
    parts.push(skull);

    // Defined chin / jaw ridge for athletic male face
    const jaw = new THREE.SphereGeometry(isFemale ? 0.056 : 0.068, 10, 8);
    xform(jaw, { py: 0.132, pz: 0.052, sx: isFemale ? 1.0 : 1.12, sy: 0.78, sz: 0.92 });
    parts.push(jaw);

    // Straight nose bridge
    const nose = new THREE.CylinderGeometry(0.011, 0.019, 0.062, 6);
    xform(nose, { py: 0.198, pz: 0.112, rx: -0.22 });
    parts.push(nose);

    // Ears (left & right sculpted capsules/flattened spheres)
    for (const side of [-1, 1]) {
      const ear = new THREE.SphereGeometry(0.032, 8, 6);
      xform(ear, {
        px: side * (isFemale ? 0.102 : 0.110),
        py: 0.205,
        pz: -0.006,
        sx: 0.42,
        sy: 1.15,
        sz: 0.68,
        ry: side * -0.18
      });
      parts.push(ear);
    }

    return mergeGeometries(parts);
  });
}

function buildCurvedFacePatchGeo(isFemale) {
  return cachedGeo(isFemale ? 'face_patch_f' : 'face_patch_m', () => {
    // Curved front sphere segment hugging the sculpted head cleanly
    const r = isFemale ? 0.110 : 0.116;
    const phiStart = Math.PI * 0.18;
    const phiLen = Math.PI * 0.64;
    const thetaStart = Math.PI * 0.24;
    const thetaLen = Math.PI * 0.56;
    const geo = new THREE.SphereGeometry(r, 14, 12, phiStart, phiLen, thetaStart, thetaLen);
    // Align front (+Z) and match cranium aspect ratio
    geo.scale(0.96, 1.15, 1.07);
    geo.translate(0, 0.205, 0.003);
    return geo;
  });
}

function buildKeremHairGeo() {
  return cachedGeo('kerem_hair_wavy', () => {
    const parts = [];

    // 1. Solid scalp cap in hair colour hugging the skull (+0.008 clearance over cranium)
    //    so skin NEVER peeks through between locks, with a clean front hairline and back nape!
    const topCap = makeLathe([
      [0.106, 0.255],
      [0.118, 0.275],
      [0.121, 0.305],
      [0.114, 0.334],
      [0.086, 0.356],
      [0.040, 0.367],
      [0.001, 0.370]
    ], 16, 0.96, 1.07);
    xform(topCap, { pz: -0.006 });
    parts.push(topCap);

    // Solid side & back hair shell sweeping from temples behind ears down to a clean tapered nape
    const backSideCap = makeLathe([
      [0.068, 0.145], // Clean nape taper on back of neck
      [0.092, 0.178],
      [0.109, 0.218],
      [0.119, 0.262],
      [0.120, 0.305],
      [0.108, 0.340],
      [0.001, 0.364]
    ], 16, 0.97, 1.08, Math.PI * 0.42, Math.PI * 1.16);
    xform(backSideCap, { pz: -0.006 });
    parts.push(backSideCap);

    // Clean curved front hairline band (bridges topCap cleanly across the upper forehead)
    const hairline = new THREE.SphereGeometry(0.117, 12, 8, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.16, Math.PI * 0.28);
    xform(hairline, { py: 0.252, pz: 0.002, sx: 0.95, sy: 1.03, sz: 1.05 });
    parts.push(hairline);

    // 2. Many flatter, shingled overlapping wavy locks conforming closely to the skull contour
    //    (flattened ribbon capsules: sx/sz scaled flat against the scalp so it never looks like a crown!)
    const addFlatLock = ({ px, py, pz, rx = 0, ry = 0, rz = 0, r = 0.022, l = 0.072, flatX = 1.25, flatZ = 0.58 }) => {
      const cap = new THREE.CapsuleGeometry(r, l * 0.55, 3, 6);
      xform(cap, { px, py, pz, rx, ry, rz, sx: flatX, sy: 1.0, sz: flatZ });
      parts.push(cap);
    };

    // Front wavy sweep (clean hairline, lifted slight right-swept volume)
    const frontLocks = [
      { px: -0.072, py: 0.312, pz: 0.064, rx: -0.58, ry: -0.35, rz: 0.48, r: 0.022, l: 0.076 },
      { px: -0.040, py: 0.328, pz: 0.078, rx: -0.64, ry: -0.18, rz: 0.26, r: 0.024, l: 0.082 },
      { px: -0.004, py: 0.334, pz: 0.082, rx: -0.66, ry: 0.02, rz: 0.06, r: 0.025, l: 0.084 },
      { px: 0.032, py: 0.332, pz: 0.076, rx: -0.62, ry: 0.20, rz: -0.20, r: 0.025, l: 0.084 },
      { px: 0.068, py: 0.314, pz: 0.060, rx: -0.55, ry: 0.38, rz: -0.44, r: 0.022, l: 0.074 },
      // Loose subtle forehead wisp
      { px: 0.042, py: 0.296, pz: 0.098, rx: 0.25, ry: 0.12, rz: -0.18, r: 0.009, l: 0.042, flatX: 1.0, flatZ: 0.65 }
    ];
    for (const lk of frontLocks) addFlatLock(lk);

    // Top crown shingled wavy locks (flat & overlapping along skull roof)
    const crownLocks = [
      { px: -0.074, py: 0.332, pz: 0.014, rx: -0.22, ry: -0.28, rz: 0.68, r: 0.024, l: 0.084 },
      { px: -0.042, py: 0.352, pz: 0.022, rx: -0.20, ry: -0.10, rz: 0.34, r: 0.026, l: 0.090 },
      { px: -0.004, py: 0.358, pz: 0.020, rx: -0.18, ry: 0.06, rz: 0.04, r: 0.027, l: 0.092 },
      { px: 0.036, py: 0.354, pz: 0.018, rx: -0.18, ry: 0.18, rz: -0.28, r: 0.026, l: 0.090 },
      { px: 0.072, py: 0.334, pz: 0.010, rx: -0.22, ry: 0.30, rz: -0.66, r: 0.024, l: 0.084 },
      // Mid-rear top layer
      { px: -0.066, py: 0.326, pz: -0.044, rx: 0.46, ry: -0.24, rz: 0.44, r: 0.025, l: 0.086 },
      { px: -0.026, py: 0.344, pz: -0.056, rx: 0.54, ry: -0.08, rz: 0.14, r: 0.026, l: 0.090 },
      { px: 0.018, py: 0.346, pz: -0.056, rx: 0.54, ry: 0.08, rz: -0.12, r: 0.026, l: 0.090 },
      { px: 0.062, py: 0.328, pz: -0.044, rx: 0.46, ry: 0.24, rz: -0.44, r: 0.025, l: 0.086 }
    ];
    for (const lk of crownLocks) addFlatLock(lk);

    // Rear shingled locks sweeping smoothly down into the nape (flat against back of head)
    const backLocks = [
      { px: -0.072, py: 0.272, pz: -0.082, rx: 0.26, ry: -0.48, rz: 0.16, r: 0.024, l: 0.092, flatX: 1.35, flatZ: 0.52 },
      { px: -0.036, py: 0.278, pz: -0.104, rx: 0.28, ry: -0.22, rz: 0.06, r: 0.025, l: 0.096, flatX: 1.35, flatZ: 0.52 },
      { px: 0.000, py: 0.280, pz: -0.110, rx: 0.30, ry: 0.0, rz: 0.0, r: 0.026, l: 0.098, flatX: 1.40, flatZ: 0.52 },
      { px: 0.036, py: 0.278, pz: -0.104, rx: 0.28, ry: 0.22, rz: -0.06, r: 0.025, l: 0.096, flatX: 1.35, flatZ: 0.52 },
      { px: 0.072, py: 0.272, pz: -0.082, rx: 0.26, ry: 0.48, rz: -0.16, r: 0.024, l: 0.092, flatX: 1.35, flatZ: 0.52 },
      // Lower clean tapered nape locks
      { px: -0.056, py: 0.206, pz: -0.088, rx: 0.18, ry: -0.42, rz: 0.12, r: 0.022, l: 0.084, flatX: 1.3, flatZ: 0.48 },
      { px: -0.020, py: 0.200, pz: -0.104, rx: 0.20, ry: -0.14, rz: 0.04, r: 0.023, l: 0.088, flatX: 1.35, flatZ: 0.48 },
      { px: 0.020, py: 0.200, pz: -0.104, rx: 0.20, ry: 0.14, rz: -0.04, r: 0.023, l: 0.088, flatX: 1.35, flatZ: 0.48 },
      { px: 0.056, py: 0.206, pz: -0.088, rx: 0.18, ry: 0.42, rz: -0.12, r: 0.022, l: 0.084, flatX: 1.3, flatZ: 0.48 }
    ];
    for (const lk of backLocks) addFlatLock(lk);

    // Flat side temple layers & clean tapered sideburns
    for (const side of [-1, 1]) {
      addFlatLock({ px: side * 0.098, py: 0.292, pz: 0.028, rx: 0.14, ry: side * 1.35, rz: side * -0.16, r: 0.021, l: 0.076, flatX: 1.3, flatZ: 0.5 });
      addFlatLock({ px: side * 0.102, py: 0.268, pz: -0.022, rx: 0.20, ry: side * 1.45, rz: side * -0.10, r: 0.022, l: 0.082, flatX: 1.35, flatZ: 0.48 });
      addFlatLock({ px: side * 0.100, py: 0.232, pz: 0.024, rx: 0.08, ry: side * 1.40, rz: side * -0.05, r: 0.013, l: 0.054, flatX: 1.15, flatZ: 0.48 });
    }

    return mergeGeometries(parts);
  });
}

function buildElifHairGeo() {
  return cachedGeo('elif_hair_cap', () => {
    const parts = [];
    // Solid full scalp cap covering crown, sides & pulled-back nape with zero skin gaps
    const topCap = makeLathe([
      [0.101, 0.248],
      [0.112, 0.268],
      [0.115, 0.298],
      [0.108, 0.328],
      [0.082, 0.349],
      [0.001, 0.362]
    ], 16, 0.96, 1.07);
    xform(topCap, { pz: -0.006 });
    parts.push(topCap);

    const backSideCap = makeLathe([
      [0.064, 0.152],
      [0.088, 0.184],
      [0.105, 0.222],
      [0.114, 0.262],
      [0.114, 0.298],
      [0.102, 0.332],
      [0.001, 0.358]
    ], 16, 0.97, 1.08, Math.PI * 0.42, Math.PI * 1.16);
    xform(backSideCap, { pz: -0.006 });
    parts.push(backSideCap);

    // Flatter swept bangs & pulled-back side/nape strands
    const locks = [
      { px: -0.062, py: 0.304, pz: 0.070, rx: -0.42, ry: -0.25, rz: 0.46, r: 0.022, l: 0.072, sx: 1.3, sz: 0.52 },
      { px: -0.012, py: 0.316, pz: 0.078, rx: -0.52, ry: -0.06, rz: 0.18, r: 0.024, l: 0.078, sx: 1.35, sz: 0.52 },
      { px: 0.036, py: 0.312, pz: 0.074, rx: -0.48, ry: 0.18, rz: -0.28, r: 0.024, l: 0.076, sx: 1.35, sz: 0.52 },
      { px: 0.068, py: 0.294, pz: 0.064, rx: -0.36, ry: 0.35, rz: -0.48, r: 0.021, l: 0.072, sx: 1.25, sz: 0.52 },
      { px: -0.094, py: 0.252, pz: 0.018, rx: 0.18, ry: -1.3, rz: 0.12, r: 0.018, l: 0.070, sx: 1.25, sz: 0.48 },
      { px: 0.094, py: 0.252, pz: 0.018, rx: 0.18, ry: 1.3, rz: -0.12, r: 0.018, l: 0.070, sx: 1.25, sz: 0.48 },
      // Pulled-back rear strands converging cleanly into the hair tie
      { px: -0.048, py: 0.242, pz: -0.096, rx: 0.22, ry: -0.32, rz: -0.24, r: 0.023, l: 0.088, sx: 1.35, sz: 0.48 },
      { px: 0.000, py: 0.236, pz: -0.106, rx: 0.24, ry: 0.0, rz: 0.0, r: 0.025, l: 0.092, sx: 1.4, sz: 0.48 },
      { px: 0.048, py: 0.242, pz: -0.096, rx: 0.22, ry: 0.32, rz: 0.24, r: 0.023, l: 0.088, sx: 1.35, sz: 0.48 },
      // Hair tie bun base at back
      { px: 0, py: 0.242, pz: -0.112, rx: 0.4, ry: 0, rz: 0, r: 0.032, l: 0.026, sx: 1.0, sz: 1.0 }
    ];
    for (const lk of locks) {
      const g = new THREE.CapsuleGeometry(lk.r, lk.l * 0.5, 3, 6);
      xform(g, { px: lk.px, py: lk.py, pz: lk.pz, rx: lk.rx || 0, ry: lk.ry || 0, rz: lk.rz || 0, sx: lk.sx || 1, sz: lk.sz || 1 });
      parts.push(g);
    }
    return mergeGeometries(parts);
  });
}

function buildPonytailGeo() {
  return cachedGeo('elif_ponytail', () => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, -0.05, -0.06),
      new THREE.Vector3(0, -0.15, -0.09),
      new THREE.Vector3(0, -0.26, -0.07)
    ]);
    const parts = [];
    const main = new THREE.TubeGeometry(curve, 10, 0.032, 7, false);
    parts.push(main);
    const tip = new THREE.ConeGeometry(0.030, 0.09, 7);
    xform(tip, { py: -0.29, pz: -0.065, rx: Math.PI + 0.15 });
    parts.push(tip);
    return mergeGeometries(parts);
  });
}

function buildLimbSegmentGeo(key, topR, botR, len, capTop = true, capBot = true) {
  return cachedGeo(key, () => {
    const parts = [];
    const cyl = new THREE.CylinderGeometry(topR, botR, len, 10, 1);
    xform(cyl, { py: -len / 2 });
    parts.push(cyl);
    if (capTop) {
      const sTop = new THREE.SphereGeometry(topR * 1.04, 10, 8);
      parts.push(sTop);
    }
    if (capBot) {
      const sBot = new THREE.SphereGeometry(botR * 1.06, 10, 8);
      xform(sBot, { py: -len });
      parts.push(sBot);
    }
    return mergeGeometries(parts);
  });
}

function buildSculptedHandGeo(key, scale = 1.0) {
  return cachedGeo(key, () => {
    const parts = [];
    const palm = new THREE.SphereGeometry(0.044 * scale, 8, 6);
    xform(palm, { py: -0.03 * scale, sx: 0.85, sy: 1.12, sz: 0.65 });
    parts.push(palm);
    const fingers = new THREE.CapsuleGeometry(0.024 * scale, 0.042 * scale, 4, 6);
    xform(fingers, { py: -0.072 * scale, pz: 0.012 * scale, rx: 0.25, sx: 1.15, sz: 0.65 });
    parts.push(fingers);
    const thumb = new THREE.CapsuleGeometry(0.014 * scale, 0.03 * scale, 3, 5);
    xform(thumb, { px: -0.032 * scale, py: -0.038 * scale, pz: 0.022 * scale, rx: 0.4, rz: 0.45 });
    parts.push(thumb);
    return mergeGeometries(parts);
  });
}

function buildSneakerGeo(key) {
  return cachedGeo(key, () => {
    const parts = [];
    // Flat sneaker outsole
    const sole = makeRoundedPanel(0.115, 0.245, 0.045, 0.032);
    xform(sole, { py: 0.016, pz: 0.042, rx: Math.PI / 2 });
    parts.push(sole);
    // Upper shoe body + rounded toe box
    const upper = new THREE.CapsuleGeometry(0.052, 0.115, 5, 8);
    xform(upper, { py: 0.058, pz: 0.046, rx: Math.PI / 2, sx: 1.02, sy: 0.78 });
    parts.push(upper);
    // Ankle collar cuff
    const collar = new THREE.CylinderGeometry(0.048, 0.055, 0.068, 8);
    xform(collar, { py: 0.072, pz: -0.008 });
    parts.push(collar);
    // Tongue
    const tongue = new THREE.SphereGeometry(0.042, 7, 6);
    xform(tongue, { py: 0.088, pz: 0.045, sx: 0.9, sy: 0.55, sz: 1.2, rx: 0.35 });
    parts.push(tongue);
    return mergeGeometries(parts);
  });
}

function buildBootGeo(key, scale = 1.0) {
  return cachedGeo(key, () => {
    const parts = [];
    const sole = makeRoundedPanel(0.12 * scale, 0.25 * scale, 0.04 * scale, 0.036 * scale);
    xform(sole, { py: 0.018 * scale, pz: 0.042 * scale, rx: Math.PI / 2 });
    parts.push(sole);
    const toe = new THREE.SphereGeometry(0.058 * scale, 8, 6);
    xform(toe, { py: 0.056 * scale, pz: 0.095 * scale, sx: 0.98, sy: 0.72, sz: 1.15 });
    parts.push(toe);
    const vamp = new THREE.CapsuleGeometry(0.054 * scale, 0.095 * scale, 4, 8);
    xform(vamp, { py: 0.062 * scale, pz: 0.038 * scale, rx: Math.PI / 2, sy: 0.85 });
    parts.push(vamp);
    const shaft = new THREE.CylinderGeometry(0.056 * scale, 0.052 * scale, 0.15 * scale, 9);
    xform(shaft, { py: 0.115 * scale, pz: -0.005 * scale });
    parts.push(shaft);
    return mergeGeometries(parts);
  });
}

// ============================================================================
// WEAPONS (Stylised smooth geometry, same userData keys: pistol/shotgun/magnum/knife)
// ============================================================================
function buildWeaponMeshes() {
  const group = new THREE.Group();
  const gunDark = lambert('gun_dark', 0x262b34);
  const gunGrip = lambert('gun_grip', 0x16191f);
  const woodMat = lambert('gun_wood', 0x5c361d);
  const chromeMat = lambert('gun_chrome', 0xd5dee8);
  const steelMat = lambert('gun_steel', 0xb8c4d2);

  // 1. 9mm Beretta 92F
  const pistol = new THREE.Group();
  const pSlideGeo = cachedGeo('w_pistol_slide', () => {
    const slide = makeRoundedPanel(0.048, 0.062, 0.012, 0.26);
    xform(slide, { py: 0.032, pz: 0.12 });
    const barrel = new THREE.CylinderGeometry(0.014, 0.014, 0.06, 8);
    xform(barrel, { py: 0.036, pz: 0.26, rx: Math.PI / 2 });
    return mergeGeometries([slide, barrel]);
  });
  const pGripGeo = cachedGeo('w_pistol_grip', () => {
    const g = new THREE.CapsuleGeometry(0.025, 0.095, 4, 6);
    return xform(g, { py: -0.042, pz: 0.02, rx: 0.28, sx: 0.88, sz: 1.25 });
  });
  pistol.add(new THREE.Mesh(pSlideGeo, gunDark), new THREE.Mesh(pGripGeo, gunGrip));

  // 2. M870 Pump-Action Shotgun
  const shotgun = new THREE.Group();
  const sMetalGeo = cachedGeo('w_shotgun_metal', () => {
    const b1 = new THREE.CylinderGeometry(0.020, 0.022, 0.68, 8);
    xform(b1, { py: 0.046, pz: 0.30, rx: Math.PI / 2 });
    const tube = new THREE.CylinderGeometry(0.018, 0.018, 0.50, 8);
    xform(tube, { py: 0.014, pz: 0.24, rx: Math.PI / 2 });
    const rec = makeRoundedPanel(0.056, 0.075, 0.014, 0.20);
    xform(rec, { py: 0.032, pz: 0.08 });
    return mergeGeometries([b1, tube, rec]);
  });
  const sWoodGeo = cachedGeo('w_shotgun_wood', () => {
    const pump = new THREE.CylinderGeometry(0.028, 0.028, 0.20, 8);
    xform(pump, { py: 0.012, pz: 0.34, rx: Math.PI / 2 });
    const stock = new THREE.CylinderGeometry(0.028, 0.046, 0.26, 8);
    xform(stock, { py: -0.012, pz: -0.10, rx: Math.PI / 2 + 0.14, sx: 0.72 });
    return mergeGeometries([pump, stock]);
  });
  shotgun.add(new THREE.Mesh(sMetalGeo, gunDark), new THREE.Mesh(sWoodGeo, woodMat));

  // 3. .44 Bandırma Magnum Revolver
  const magnum = new THREE.Group();
  const mChromeGeo = cachedGeo('w_magnum_chrome', () => {
    const barrel = makeRoundedPanel(0.042, 0.054, 0.012, 0.36);
    xform(barrel, { py: 0.044, pz: 0.20 });
    const cyl = new THREE.CylinderGeometry(0.042, 0.042, 0.105, 10);
    xform(cyl, { py: 0.032, pz: 0.09, rx: Math.PI / 2 });
    return mergeGeometries([barrel, cyl]);
  });
  const mGripGeo = cachedGeo('w_magnum_grip', () => {
    const g = new THREE.CapsuleGeometry(0.026, 0.10, 4, 6);
    return xform(g, { py: -0.046, pz: 0.01, rx: 0.34, sx: 0.88, sz: 1.22 });
  });
  magnum.add(new THREE.Mesh(mChromeGeo, chromeMat), new THREE.Mesh(mGripGeo, woodMat));

  // 4. Combat Knife
  const knife = new THREE.Group();
  const kBladeGeo = cachedGeo('w_knife_blade', () => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.018);
    shape.lineTo(0.24, -0.014);
    shape.lineTo(0.29, 0.008);
    shape.lineTo(0.22, 0.022);
    shape.lineTo(0, 0.022);
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.008, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 1 });
    return xform(g, { px: -0.004, py: 0.01, pz: 0.04, ry: -Math.PI / 2 });
  });
  const kHandleGeo = cachedGeo('w_knife_handle', () => {
    const h = new THREE.CapsuleGeometry(0.018, 0.09, 4, 6);
    xform(h, { py: 0.01, pz: -0.01, rx: Math.PI / 2 });
    const guard = new THREE.CylinderGeometry(0.028, 0.028, 0.014, 8);
    xform(guard, { py: 0.01, pz: 0.04, rx: Math.PI / 2, sx: 0.55 });
    return mergeGeometries([h, guard]);
  });
  knife.add(new THREE.Mesh(kBladeGeo, steelMat), new THREE.Mesh(kHandleGeo, gunGrip));

  group.add(pistol, shotgun, magnum, knife);
  group.userData = { pistol, shotgun, magnum, knife };
  return group;
}

// ============================================================================
// KEREM & ELİF TORSO / CLOTHING GEOMETRIES
// ============================================================================
function buildKeremJacketGeo() {
  return cachedGeo('kerem_denim_jacket', () => {
    const parts = [];
    // Open jacket back & side shell: slightly tapered at the waist, smoothly sloped trapezius shoulders!
    const backShell = makeLathe([
      [0.158, 0.00], // Slightly tapered waist hem
      [0.150, 0.11], // Athletic tapered waist
      [0.172, 0.26], // Ribcage
      [0.194, 0.37], // Broad athletic chest
      [0.180, 0.425], // Natural shoulder slope start
      [0.138, 0.468], // Sloped trapezius toward neck
      [0.086, 0.498]  // Collar base
    ], 16, 1.06, 0.74, Math.PI * 0.24, Math.PI * 1.52);
    parts.push(backShell);

    // Tapered front denim panels (shaped with sloped top shoulder seam & slight waist taper — NO square shoulder pad corners!)
    const makeFrontPanel = (side) => {
      const sh = new THREE.Shape();
      // Local X: inner edge (toward center) at -0.056*side, outer edge toward arm at +0.062*side
      const inn = -0.056 * side;
      const outW = 0.056 * side;
      const outC = 0.066 * side;
      sh.moveTo(inn, -0.22);
      sh.lineTo(outW, -0.215);               // Tapered waist hem
      sh.quadraticCurveTo(outC, 0.04, outC * 0.94, 0.14); // Chest contour
      sh.lineTo(inn + 0.025 * side, 0.225);  // Sloped trapezius shoulder seam!
      sh.lineTo(inn, 0.215);
      sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, {
        depth: 0.036,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.007,
        bevelThickness: 0.007
      });
      geo.translate(0, 0, -0.018);
      return geo;
    };

    for (const side of [-1, 1]) {
      const panel = makeFrontPanel(side);
      xform(panel, {
        px: side * 0.116,
        py: 0.238,
        pz: 0.106,
        ry: side * 0.30
      });
      parts.push(panel);

      // Folded denim jacket collar lapel hugging the sloped trapezius
      const lapel = makeRoundedPanel(0.068, 0.13, 0.018, 0.024);
      xform(lapel, {
        px: side * 0.084,
        py: 0.448,
        pz: 0.104,
        rx: -0.24,
        ry: side * 0.36,
        rz: side * -0.34
      });
      parts.push(lapel);

      // Chest pocket body + angled flap
      const pocket = makeRoundedPanel(0.082, 0.076, 0.012, 0.016);
      xform(pocket, { px: side * 0.118, py: 0.318, pz: 0.132, ry: side * 0.28 });
      parts.push(pocket);

      const flap = makeRoundedPanel(0.088, 0.030, 0.008, 0.020);
      xform(flap, { px: side * 0.118, py: 0.358, pz: 0.136, ry: side * 0.28, rx: 0.12 });
      parts.push(flap);

      // Vertical front denim seam ridge
      const seam = new THREE.CylinderGeometry(0.006, 0.006, 0.40, 5);
      xform(seam, { px: side * 0.070, py: 0.23, pz: 0.136, ry: side * 0.22 });
      parts.push(seam);

      // Sloped trapezius slope muscle + rounded deltoid shoulder cap (upper arm starts cleanly underneath!)
      const trap = new THREE.CapsuleGeometry(0.044, 0.105, 4, 7);
      xform(trap, {
        px: side * 0.126,
        py: 0.452,
        pz: -0.008,
        rz: side * 1.12,
        sx: 0.85,
        sz: 1.05
      });
      parts.push(trap);

      const deltoid = new THREE.SphereGeometry(0.072, 10, 8);
      xform(deltoid, {
        px: side * 0.188,
        py: 0.408,
        pz: -0.004,
        sx: 0.92,
        sy: 1.08,
        sz: 0.94,
        rz: side * -0.18
      });
      parts.push(deltoid);
    }

    // Back collar roll around neck (set slightly lower & wider so white T-shirt collar shows cleanly above/inside from behind & sides!)
    const backCollar = new THREE.TorusGeometry(0.092, 0.020, 6, 12, Math.PI * 1.25);
    xform(backCollar, { py: 0.478, pz: -0.012, rx: Math.PI / 2 - 0.16, rz: Math.PI * 0.875 });
    parts.push(backCollar);

    return mergeGeometries(parts);
  });
}

function buildKeremHardwareGeo() {
  return cachedGeo('kerem_jacket_buttons', () => {
    const parts = [];
    // Pocket buttons
    for (const side of [-1, 1]) {
      const pb = new THREE.CylinderGeometry(0.009, 0.009, 0.008, 7);
      xform(pb, { px: side * 0.126, py: 0.362, pz: 0.156, rx: Math.PI / 2 });
      parts.push(pb);
    }
    // Placket denim jacket buttons down right front edge
    for (let i = 0; i < 4; i++) {
      const b = new THREE.CylinderGeometry(0.009, 0.009, 0.008, 7);
      xform(b, { px: 0.068, py: 0.10 + i * 0.095, pz: 0.148, rx: Math.PI / 2 });
      parts.push(b);
    }
    return mergeGeometries(parts);
  });
}

function buildKeremShirtAndShadesGeo() {
  const shirtGeo = cachedGeo('kerem_white_vneck', () => {
    const parts = [];
    // Crisp white V-neck T-shirt torso core (sits cleanly inside open denim jacket)
    const body = makeLathe([
      [0.154, 0.00], [0.150, 0.13], [0.168, 0.28], [0.184, 0.41], [0.136, 0.475], [0.072, 0.502]
    ], 14, 1.04, 0.69);
    xform(body, { pz: 0.004 });
    parts.push(body);

    // White T-shirt collar band visible around the neck from behind and sides above the denim collar
    const neckBand = new THREE.TorusGeometry(0.073, 0.014, 6, 16);
    xform(neckBand, { py: 0.505, pz: -0.004, rx: Math.PI / 2 + 0.06, sx: 1.04, sy: 1.0 });
    parts.push(neckBand);

    // Subtle V-neck trim collar lines
    for (const side of [-1, 1]) {
      const vTrim = new THREE.CapsuleGeometry(0.008, 0.092, 3, 6);
      xform(vTrim, { px: side * 0.034, py: 0.435, pz: 0.118, rx: -0.22, rz: side * 0.36 });
      parts.push(vTrim);
    }
    return mergeGeometries(parts);
  });

  const shadesGeo = cachedGeo('kerem_sunglasses', () => {
    const parts = [];
    // Sunglasses hanging vertically from V-neck collar (just like hero_full.jpg!)
    const lensTop = new THREE.CylinderGeometry(0.023, 0.021, 0.009, 10);
    xform(lensTop, { px: 0.0, py: 0.402, pz: 0.136, rx: Math.PI / 2, sx: 1.05, sy: 1.15 });
    const lensBot = new THREE.CylinderGeometry(0.023, 0.021, 0.009, 10);
    xform(lensBot, { px: 0.0, py: 0.352, pz: 0.140, rx: Math.PI / 2, sx: 1.05, sy: 1.15 });
    const bridge = new THREE.CapsuleGeometry(0.005, 0.024, 3, 5);
    xform(bridge, { px: 0.0, py: 0.377, pz: 0.138 });
    const hook = new THREE.CapsuleGeometry(0.004, 0.055, 3, 5);
    xform(hook, { px: 0.018, py: 0.412, pz: 0.128, rz: -0.22 });
    parts.push(lensTop, lensBot, bridge, hook);
    return mergeGeometries(parts);
  });

  return { shirtGeo, shadesGeo };
}

function buildElifUniformTorsoGeo() {
  return cachedGeo('elif_uniform_torso', () => {
    const parts = [];
    // Feminine contoured navy security jacket with natural sloped trapezius shoulders & tapered waist
    const body = makeLathe([
      [0.140, 0.00],
      [0.122, 0.11],
      [0.152, 0.26],
      [0.168, 0.37],
      [0.152, 0.425],
      [0.112, 0.468],
      [0.068, 0.496]
    ], 16, 1.04, 0.76);
    parts.push(body);

    const collar = new THREE.TorusGeometry(0.075, 0.019, 6, 12);
    xform(collar, { py: 0.484, rx: Math.PI / 2 });
    parts.push(collar);

    for (const side of [-1, 1]) {
      // Sloped trapezius + rounded deltoid sitting cleanly over the upper arm pivot
      const trap = new THREE.CapsuleGeometry(0.036, 0.085, 4, 7);
      xform(trap, { px: side * 0.106, py: 0.448, pz: -0.006, rz: side * 1.08, sx: 0.85, sz: 1.0 });
      parts.push(trap);

      const deltoid = new THREE.SphereGeometry(0.062, 10, 8);
      xform(deltoid, { px: side * 0.166, py: 0.406, sx: 0.92, sy: 1.06, sz: 0.92, rz: side * -0.16 });
      parts.push(deltoid);

      // Epaulettes angled naturally along the sloped shoulder line
      const ep = makeRoundedPanel(0.076, 0.034, 0.009, 0.012);
      xform(ep, { px: side * 0.132, py: 0.452, rx: Math.PI / 2, ry: side * 0.28 });
      parts.push(ep);

      const pkt = makeRoundedPanel(0.066, 0.068, 0.010, 0.014);
      xform(pkt, { px: side * 0.084, py: 0.318, pz: 0.114, ry: side * 0.24 });
      parts.push(pkt);
    }
    return mergeGeometries(parts);
  });
}

function buildPelvisAndBeltGeo(isFemale) {
  const pelvisGeo = cachedGeo(isFemale ? 'pelvis_f' : 'pelvis_m', () => {
    const profile = isFemale
      ? [[0.142, -0.08], [0.168, 0.00], [0.156, 0.08], [0.140, 0.14]]
      : [[0.152, -0.08], [0.168, 0.00], [0.165, 0.08], [0.158, 0.14]];
    const p = makeLathe(profile, 14, 1.08, 0.74);
    const hipL = new THREE.SphereGeometry(isFemale ? 0.082 : 0.088, 9, 8);
    xform(hipL, { px: isFemale ? -0.095 : -0.108, py: -0.04 });
    const hipR = new THREE.SphereGeometry(isFemale ? 0.082 : 0.088, 9, 8);
    xform(hipR, { px: isFemale ? 0.095 : 0.108, py: -0.04 });
    return mergeGeometries([p, hipL, hipR]);
  });

  const beltGeo = cachedGeo(isFemale ? 'belt_f' : 'belt_m', () => {
    const parts = [];
    const band = makeLathe([
      [isFemale ? 0.149 : 0.164, 0.08],
      [isFemale ? 0.152 : 0.168, 0.105],
      [isFemale ? 0.149 : 0.164, 0.13]
    ], 14, 1.09, 0.77);
    parts.push(band);

    // Belt pouches for Elif (security tactical belt)
    if (isFemale) {
      for (const [px, pz, ry] of [[-0.175, 0.02, -Math.PI / 2], [0.175, 0.02, Math.PI / 2], [0.095, -0.12, Math.PI * 0.8]]) {
        const pouch = makeRoundedPanel(0.068, 0.082, 0.014, 0.038);
        xform(pouch, { px, py: 0.095, pz, ry });
        parts.push(pouch);
      }
    }
    return mergeGeometries(parts);
  });

  return { pelvisGeo, beltGeo };
}

// ============================================================================
// CREATE PLAYER MODEL (Kerem & Elif)
// ============================================================================
export function createPlayerModel(charDef) {
  const root = new THREE.Group();
  const isFemale = charDef.id === 'elif';
  const isKerem = charDef.id === 'kerem';
  if (charDef.heightScale) root.scale.setScalar(charDef.heightScale);

  // Materials (cached!)
  const skinColor = isKerem ? 0xcfa082 : (charDef.skinColor || 0xe3b89b);
  const skinMat = lambert(`skin_${charDef.id}`, skinColor);
  const hairMat = lambert(`hair_${charDef.id}`, charDef.hairColor || 0x241a14);

  // Kerem: neutral charcoal-black denim (#2a2a2d jacket, #232326 jeans, zero blue hue; readability from lighter neutral seams/edges). Elif stays navy.
  const jacketMat = isKerem
    ? cachedMat('kerem_jacket_mat', () => new THREE.MeshPhongMaterial({
        color: 0xffffff,
        map: getDenimTex('kerem_denim_tex', '#2a2a2d', '#8a8a90', true),
        specular: 0x4c4c50,
        shininess: 14,
        emissive: 0x141416,
        emissiveIntensity: 0.42
      }))
    : cachedMat('elif_jacket_mat', () => new THREE.MeshPhongMaterial({
        color: 0xffffff,
        map: getClothTex('elif_uniform_tex', '#294d78', { dirt: false }),
        specular: 0x5c7ca3,
        shininess: 14,
        emissive: 0x101e30,
        emissiveIntensity: 0.45
      }));

  const shirtMat = isKerem
    ? cachedMat('kerem_shirt_mat', () => new THREE.MeshLambertMaterial({
        color: 0xffffff,
        map: getClothTex('kerem_tee_tex', '#f2f4f7', {})
      }))
    : lambert('elif_undershirt', charDef.shirtColor || 0x151b24);

  const pantsMat = isKerem
    ? cachedMat('kerem_jeans_mat', () => new THREE.MeshPhongMaterial({
        color: 0xffffff,
        map: getDenimTex('kerem_jeans_tex', '#232326', '#606066', false),
        specular: 0x3e3e42,
        shininess: 10,
        emissive: 0x101012,
        emissiveIntensity: 0.36
      }))
    : cachedMat('elif_pants_mat', () => new THREE.MeshPhongMaterial({
        color: 0xffffff,
        map: getClothTex('elif_pants_tex', '#29344a', {}),
        specular: 0x5d7496,
        shininess: 14,
        emissive: 0x131b2b,
        emissiveIntensity: 0.54
      }));

  const shoeMat = isKerem
    ? cachedMat('kerem_sneaker_mat', () => new THREE.MeshLambertMaterial({
        color: 0xffffff,
        map: getSneakerTex()
      }))
    : lambert('elif_boot_mat', charDef.shoeColor || 0x15171c);

  const beltMat = lambert('player_belt', 0x211d1a);
  const metalMat = lambert('player_metal', 0x9aa4b2);
  const goldMat = lambert('player_gold', 0xe6c15a);
  const darkAccessoryMat = lambert('player_dark_acc', 0x101318);

  // Master body pivot
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Pelvis & Belt (hip pivot at y=0.84, pelvis centered around 0.84)
  const { pelvisGeo, beltGeo } = buildPelvisAndBeltGeo(isFemale);
  const pelvis = new THREE.Mesh(pelvisGeo, pantsMat);
  pelvis.position.y = 0.84;
  pelvis.castShadow = true;
  pelvis.receiveShadow = true;
  bodyPivot.add(pelvis);

  const belt = new THREE.Mesh(beltGeo, beltMat);
  belt.position.y = 0.84;
  belt.castShadow = true;
  bodyPivot.add(belt);

  // Belt buckle
  const buckleGeo = cachedGeo('belt_buckle', () => makeRoundedPanel(0.058, 0.044, 0.008, 0.016));
  const buckle = new THREE.Mesh(buckleGeo, metalMat);
  buckle.position.set(0, 0.945, isFemale ? 0.118 : 0.132);
  bodyPivot.add(buckle);

  // Upper Torso Group
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.95;
  bodyPivot.add(torsoGroup);

  if (isKerem) {
    const { shirtGeo, shadesGeo } = buildKeremShirtAndShadesGeo();
    const whiteTee = new THREE.Mesh(shirtGeo, shirtMat);
    whiteTee.castShadow = true;
    whiteTee.receiveShadow = true;
    torsoGroup.add(whiteTee);

    const denimJacket = new THREE.Mesh(buildKeremJacketGeo(), jacketMat);
    denimJacket.castShadow = true;
    denimJacket.receiveShadow = true;
    torsoGroup.add(denimJacket);

    const buttons = new THREE.Mesh(buildKeremHardwareGeo(), metalMat);
    torsoGroup.add(buttons);

    const shades = new THREE.Mesh(shadesGeo, darkAccessoryMat);
    torsoGroup.add(shades);
  } else {
    const uniform = new THREE.Mesh(buildElifUniformTorsoGeo(), jacketMat);
    uniform.castShadow = true;
    uniform.receiveShadow = true;
    torsoGroup.add(uniform);

    // Badge + Radio on shoulder/chest
    const badgeGeo = cachedGeo('elif_badge', () => {
      const shield = makeRoundedPanel(0.054, 0.064, 0.016, 0.010);
      return xform(shield, { px: 0.088, py: 0.365, pz: 0.130, ry: 0.22 });
    });
    torsoGroup.add(new THREE.Mesh(badgeGeo, goldMat));

    const radioGeo = cachedGeo('elif_radio', () => {
      const box = makeRoundedPanel(0.046, 0.082, 0.010, 0.026);
      xform(box, { px: -0.112, py: 0.382, pz: 0.122, ry: -0.28 });
      const ant = new THREE.CylinderGeometry(0.004, 0.005, 0.11, 5);
      xform(ant, { px: -0.125, py: 0.465, pz: 0.118, rz: 0.12 });
      return mergeGeometries([box, ant]);
    });
    torsoGroup.add(new THREE.Mesh(radioGeo, darkAccessoryMat));
  }

  // Head Group (neck + sculpted cranium/jaw/ears/nose + blended face + hair)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.495, 0);
  torsoGroup.add(headGroup);

  const headMesh = new THREE.Mesh(buildSculptedHeadGeo(isFemale), skinMat);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  headGroup.add(headMesh);

  // Blended curved face patch
  const faceTex = isKerem
    ? getKeremBlendedFaceTex(charDef.faceTexture)
    : getElifFaceTex();
  const faceMat = cachedMat(`face_overlay_${charDef.id}`, () => new THREE.MeshLambertMaterial({
    map: faceTex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  }));
  const facePatch = new THREE.Mesh(buildCurvedFacePatchGeo(isFemale), faceMat);
  headGroup.add(facePatch);

  // Sculpted Hair
  const hairMesh = new THREE.Mesh(isKerem ? buildKeremHairGeo() : buildElifHairGeo(), hairMat);
  hairMesh.castShadow = true;
  headGroup.add(hairMesh);

  let ponytailPivot = null;
  if (isFemale) {
    ponytailPivot = new THREE.Group();
    ponytailPivot.position.set(0, 0.245, -0.115);
    const pony = new THREE.Mesh(buildPonytailGeo(), hairMat);
    pony.castShadow = true;
    ponytailPivot.add(pony);
    headGroup.add(ponytailPivot);
  }

  // Arms: start cleanly UNDER the rounded deltoid with natural hang!
  const shoulderX = isFemale ? 0.174 : 0.200;
  const shoulderY = isFemale ? 0.398 : 0.402;
  const upperLen = 0.258;
  const foreLen = 0.232;

  const upperGeo = cachedGeo(`p_upper_${charDef.id}`, () => {
    const rTop = isFemale ? 0.052 : 0.062;
    const rBot = isFemale ? 0.045 : 0.054;
    const seg = buildLimbSegmentGeo(`seg_u_${charDef.id}`, rTop, rBot, upperLen, true, true);
    if (isKerem) {
      // Rolled denim sleeve cuff just below the elbow/upper-forearm
      const cuff = new THREE.TorusGeometry(rBot * 1.06, 0.013, 6, 10);
      xform(cuff, { py: -upperLen + 0.02, rx: Math.PI / 2 });
      return mergeGeometries([seg, cuff]);
    }
    return seg;
  });

  const foreHandGeo = cachedGeo(`p_fore_${charDef.id}`, () => {
    const rTop = isFemale ? 0.042 : 0.050;
    const rBot = isFemale ? 0.034 : 0.039;
    const fore = buildLimbSegmentGeo(`seg_f_${charDef.id}`, rTop, rBot, foreLen, true, true);
    if (isKerem) {
      // Forearm & hand are both skin (rolled-up sleeves!), merge into 1 draw call
      const hand = buildSculptedHandGeo('hand_m', 1.0).clone();
      xform(hand, { py: -foreLen });
      return mergeGeometries([fore, hand]);
    }
    return fore;
  });

  // Left Arm
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-shoulderX, shoulderY, 0);
  const lUpper = new THREE.Mesh(upperGeo, jacketMat);
  lUpper.castShadow = true;
  leftArmPivot.add(lUpper);

  const leftElbow = new THREE.Group();
  leftElbow.position.y = -upperLen;
  const lFore = new THREE.Mesh(foreHandGeo, isKerem ? skinMat : jacketMat);
  lFore.castShadow = true;
  leftElbow.add(lFore);
  if (!isKerem) {
    const lHand = new THREE.Mesh(buildSculptedHandGeo('hand_f', 0.88), skinMat);
    lHand.position.y = -foreLen;
    leftElbow.add(lHand);
  } else {
    // Kerem's wristwatch on left wrist!
    const watchGeo = cachedGeo('kerem_watch', () => {
      const strap = new THREE.TorusGeometry(0.042, 0.008, 6, 12);
      xform(strap, { py: -foreLen + 0.038, rx: Math.PI / 2 });
      const dial = new THREE.CylinderGeometry(0.020, 0.020, 0.012, 10);
      xform(dial, { px: -0.042, py: -foreLen + 0.038, pz: 0.008, rz: Math.PI / 2 });
      return mergeGeometries([strap, dial]);
    });
    leftElbow.add(new THREE.Mesh(watchGeo, darkAccessoryMat));
  }
  leftArmPivot.add(leftElbow);
  torsoGroup.add(leftArmPivot);

  // Right Arm + Weapon Mount
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(shoulderX, shoulderY, 0);
  const rUpper = new THREE.Mesh(upperGeo, jacketMat);
  rUpper.castShadow = true;
  rightArmPivot.add(rUpper);

  const rightElbow = new THREE.Group();
  rightElbow.position.y = -upperLen;
  const rFore = new THREE.Mesh(foreHandGeo, isKerem ? skinMat : jacketMat);
  rFore.castShadow = true;
  rightElbow.add(rFore);
  if (!isKerem) {
    const rHand = new THREE.Mesh(buildSculptedHandGeo('hand_f', 0.88), skinMat);
    rHand.position.y = -foreLen;
    rightElbow.add(rHand);
  }

  const weapons = buildWeaponMeshes();
  weapons.position.set(0, -foreLen - 0.045, 0.04);
  weapons.rotation.x = Math.PI / 2;
  rightElbow.add(weapons);

  const muzzleFlash = new THREE.Mesh(
    cachedGeo('muzzle_flash', () => new THREE.OctahedronGeometry(0.18, 0)),
    cachedMat('muzzle_flash_mat', () => new THREE.MeshBasicMaterial({ color: 0xffe478 }))
  );
  muzzleFlash.position.set(0, -foreLen - 0.36, 0.04);
  muzzleFlash.visible = false;
  rightElbow.add(muzzleFlash);

  const aimLine = new THREE.Mesh(
    cachedGeo('aim_laser', () => new THREE.CylinderGeometry(0.007, 0.007, 5.5, 5)),
    cachedMat('aim_laser_mat', () => new THREE.MeshBasicMaterial({ color: 0xff2233, transparent: true, opacity: 0.46 }))
  );
  aimLine.position.set(0, -foreLen - 2.9, 0.04);
  aimLine.visible = false;
  rightElbow.add(aimLine);

  rightArmPivot.add(rightElbow);
  torsoGroup.add(rightArmPivot);

  // Articulated Legs: hip at y=0.84, thigh len=0.40 -> knee at y=0.44, shin len=0.35 -> ankle at 0.09, foot bottom at y=0.00!
  const thighLen = 0.40;
  const shinLen = 0.35;
  const thighGeo = buildLimbSegmentGeo(
    `p_thigh_${charDef.id}`,
    isFemale ? 0.082 : 0.090,
    isFemale ? 0.062 : 0.068,
    thighLen,
    true,
    true
  );
  const shinGeo = buildLimbSegmentGeo(
    `p_shin_${charDef.id}`,
    isFemale ? 0.060 : 0.066,
    isFemale ? 0.046 : 0.050,
    shinLen,
    true,
    true
  );
  const footGeo = isKerem
    ? buildSneakerGeo('kerem_sneaker')
    : buildBootGeo('elif_boot', 0.96);

  const makeLeg = (xOff) => {
    const hip = new THREE.Group();
    hip.position.set(xOff, 0.84, 0);
    const thigh = new THREE.Mesh(thighGeo, pantsMat);
    thigh.castShadow = true;
    thigh.receiveShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.y = -thighLen;
    const shin = new THREE.Mesh(shinGeo, pantsMat);
    shin.castShadow = true;
    shin.receiveShadow = true;
    const foot = new THREE.Mesh(footGeo, shoeMat);
    // Foot geometry bottom sits at y=0, so placing at -0.44 from knee (y=0.44) puts sole cleanly at y=0.00!
    foot.position.set(0, -0.44, 0);
    foot.castShadow = true;
    foot.receiveShadow = true;
    knee.add(shin, foot);
    hip.add(knee);
    return { hip, knee };
  };

  const legX = isFemale ? 0.10 : 0.112;
  const legL = makeLeg(-legX);
  const legR = makeLeg(legX);
  bodyPivot.add(legL.hip, legR.hip);

  // Dynamic Flashlight
  const flashLight = new THREE.PointLight(0xfff0cc, 1.5, 7.2);
  flashLight.position.set(0, 1.38, 0.8);
  root.add(flashLight);

  root.userData = {
    bodyPivot,
    torsoGroup,
    headGroup,
    ponytailPivot,
    leftArmPivot,
    leftElbow,
    rightArmPivot,
    rightElbow,
    leftLegPivot: legL.hip,
    leftKnee: legL.knee,
    rightLegPivot: legR.hip,
    rightKnee: legR.knee,
    weapons,
    muzzleFlash,
    aimLine
  };

  return root;
}

export function setPlayerWeaponVisual(playerMesh, weaponId) {
  const wm = playerMesh?.userData?.weapons?.userData;
  if (!wm) return;
  Object.keys(wm).forEach((k) => {
    wm[k].visible = k === weaponId;
  });
}

// ============================================================================
// ENEMY MODELS (4 distinct zombie variants + security + crawler + hunter + boss)
// ============================================================================
const ZOMBIE_VARIANTS = [
  {
    key: 'shop_apron',
    shirtHex: '#5a2d33', // Mall shop/cafe polo
    pantsHex: '#24272d',
    accentHex: '#c6bea8', // Bloodied shop apron
    skinHex: '#98aa8e',
    hairHex: '#2b2019',
    hasApron: true
  },
  {
    key: 'office_tie',
    shirtHex: '#b4bcc0', // Stained office shirt
    pantsHex: '#222630',
    accentHex: '#7a1f28', // Crooked tie
    skinHex: '#92a58c',
    hairHex: '#352b24',
    hasTie: true
  },
  {
    key: 'hoodie_youth',
    shirtHex: '#3a463d', // Faded olive-charcoal hoodie
    pantsHex: '#1f232c',
    accentHex: '#313b34', // Hood behind neck
    skinHex: '#9cac93',
    hairHex: '#1d1917',
    hasHood: true
  },
  {
    key: 'worker_vest',
    shirtHex: '#4b5058', // Grey work shirt
    pantsHex: '#252930',
    accentHex: '#c48f22', // Dirty high-vis worker vest
    skinHex: '#909f87',
    hairHex: '#2a2420',
    hasVest: true
  }
];

function buildZombieHeadGeo(key, opts = {}) {
  return cachedGeo(key, () => {
    const parts = [];
    const neck = new THREE.CylinderGeometry(0.056, 0.068, 0.11, 8);
    xform(neck, { py: -0.10 });
    parts.push(neck);

    const skull = makeLathe([
      [0.001, -0.09], [0.058, -0.08], [0.092, -0.03], [0.106, 0.03],
      [0.110, 0.09], [0.096, 0.14], [0.001, 0.16]
    ], 12, opts.wide ? 1.15 : 0.94, opts.wide ? 1.15 : 1.06);
    parts.push(skull);

    // Gaunt cheekbones & slightly slack jaw
    const jaw = new THREE.SphereGeometry(0.062, 8, 6);
    xform(jaw, { py: -0.055, pz: 0.048, sx: 0.98, sy: 0.85, sz: 0.95 });
    parts.push(jaw);

    // Nose & brow ridge
    const brow = new THREE.CapsuleGeometry(0.022, 0.11, 4, 6);
    xform(brow, { py: 0.055, pz: 0.092, rz: Math.PI / 2, sz: 0.6 });
    parts.push(brow);

    for (const side of [-1, 1]) {
      const ear = new THREE.SphereGeometry(0.028, 6, 5);
      xform(ear, { px: side * 0.104, py: 0.02, pz: -0.005, sx: 0.42, sy: 1.1 });
      parts.push(ear);
    }

    return mergeGeometries(parts);
  });
}

function buildZombieEyesAndWoundGeo() {
  return cachedGeo('z_sunken_sockets', () => {
    const parts = [];
    // Sunken eye sockets + open slack mouth cavity
    for (const side of [-1, 1]) {
      const sock = new THREE.SphereGeometry(0.026, 7, 6);
      xform(sock, { px: side * 0.044, py: 0.032, pz: 0.094, sx: 1.1, sy: 0.78, sz: 0.55 });
      parts.push(sock);
    }
    const mouth = new THREE.SphereGeometry(0.032, 7, 6);
    xform(mouth, { py: -0.048, pz: 0.092, sx: 1.15, sy: 0.72, sz: 0.5 });
    parts.push(mouth);
    return mergeGeometries(parts);
  });
}

function buildZombieGlowingEyesGeo(key = 'z_glow_eyes', xOff = 0.044, yOff = 0.033, zOff = 0.106, rad = 0.013) {
  return cachedGeo(key, () => {
    const parts = [];
    for (const side of [-1, 1]) {
      const eye = new THREE.SphereGeometry(rad, 6, 5);
      xform(eye, { px: side * xOff, py: yOff, pz: zOff });
      parts.push(eye);
    }
    return mergeGeometries(parts);
  });
}

function buildZombieTorsoGeo(key, scaleX = 1.0, scaleZ = 1.0, hunched = true) {
  return cachedGeo(key, () => {
    const parts = [];
    // Sloped trapezius shoulders & natural torso taper (no boxy shoulder pads!)
    const torso = makeLathe([
      [0.144, 0.00], [0.148, 0.12], [0.168, 0.28], [0.190, 0.40], [0.168, 0.465], [0.122, 0.515], [0.080, 0.555]
    ], 14, scaleX * 1.04, scaleZ * 0.76);
    if (hunched) xform(torso, { rx: 0.14 });
    parts.push(torso);
    for (const side of [-1, 1]) {
      const sh = new THREE.SphereGeometry(0.072 * scaleX, 8, 7);
      xform(sh, { px: side * 0.188 * scaleX, py: 0.43, pz: hunched ? 0.035 : 0, sx: 0.92, sy: 1.06, sz: 0.94 });
      parts.push(sh);
    }
    return mergeGeometries(parts);
  });
}

function buildHunterModel(root) {
  const scale = 0.94;
  root.scale.setScalar(scale);

  const skinMat = cachedMat('hunter_skin_mat', () => new THREE.MeshLambertMaterial({
    color: 0xffffff,
    map: getZombieSkinTex('hunter_scale_tex', '#395c3c', 'rgba(20, 42, 22, 0.65)', true)
  }));
  const bellyMat = lambert('hunter_belly', 0x5c734e);
  const spineMat = lambert('hunter_spine', 0x263b28);
  const clawMat = lambert('hunter_claw', 0xdcd3bf);
  const eyeMat = cachedMat('hunter_eye_mat', () => new THREE.MeshBasicMaterial({ color: 0xffcc22 }));
  const mouthMat = lambert('hunter_mouth', 0x590b10);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // Muscular hunched reptilian torso + dorsal spine plates
  const torsoGeo = cachedGeo('hunter_torso', () => {
    const parts = [];
    const core = makeLathe([
      [0.13, 0.0], [0.18, 0.14], [0.23, 0.34], [0.24, 0.48], [0.15, 0.56]
    ], 12, 1.08, 0.85);
    xform(core, { py: 0.64, rx: 0.52 });
    parts.push(core);
    for (const side of [-1, 1]) {
      const sh = new THREE.SphereGeometry(0.115, 8, 7);
      xform(sh, { px: side * 0.25, py: 1.04, pz: 0.14 });
      parts.push(sh);
    }
    return mergeGeometries(parts);
  });
  const torso = new THREE.Mesh(torsoGeo, skinMat);
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyGroup.add(torso);

  const spineGeo = cachedGeo('hunter_spines', () => {
    const parts = [];
    for (let i = 0; i < 5; i++) {
      const spike = new THREE.ConeGeometry(0.036, 0.11, 5);
      xform(spike, { py: 0.82 + i * 0.085, pz: -0.06 + i * 0.045, rx: -0.85 });
      parts.push(spike);
    }
    return mergeGeometries(parts);
  });
  bodyGroup.add(new THREE.Mesh(spineGeo, spineMat));

  // Reptilian snarl head
  const head = new THREE.Group();
  head.position.set(0, 1.24, 0.28);
  const hGeo = cachedGeo('hunter_head', () => {
    const cranium = new THREE.SphereGeometry(0.135, 10, 8);
    xform(cranium, { sx: 1.05, sy: 0.92, sz: 1.22 });
    const snout = new THREE.CylinderGeometry(0.075, 0.105, 0.13, 8);
    xform(snout, { py: -0.035, pz: 0.11, rx: Math.PI / 2 });
    return mergeGeometries([cranium, snout]);
  });
  const hMesh = new THREE.Mesh(hGeo, skinMat);
  hMesh.castShadow = true;
  head.add(hMesh);
  head.add(new THREE.Mesh(buildZombieGlowingEyesGeo('hunter_glow_eyes', 0.056, 0.042, 0.148, 0.018), eyeMat));
  const jawMesh = new THREE.Mesh(cachedGeo('hunter_mouth_g', () => xform(new THREE.SphereGeometry(0.065, 7, 5), { py: -0.07, pz: 0.12, sy: 0.45 })), mouthMat);
  head.add(jawMesh);
  bodyGroup.add(head);

  // Oversized clawed arms
  const armGeo = cachedGeo('hunter_arm', () => {
    const u = buildLimbSegmentGeo('h_u', 0.088, 0.072, 0.34, true, true).clone();
    const f = buildLimbSegmentGeo('h_f', 0.070, 0.056, 0.36, true, true).clone();
    xform(f, { py: -0.34, rx: -0.25 });
    return mergeGeometries([u, f]);
  });
  const clawsGeo = cachedGeo('hunter_claws', () => {
    const parts = [];
    for (let i = -1; i <= 1; i++) {
      const c = new THREE.ConeGeometry(0.022, 0.24, 5);
      xform(c, { px: i * 0.035, py: -0.78, pz: 0.09, rx: Math.PI - 0.22 });
      parts.push(c);
    }
    return mergeGeometries(parts);
  });

  const makeArm = (side) => {
    const piv = new THREE.Group();
    piv.position.set(side * 0.30, 1.06, 0.14);
    const arm = new THREE.Mesh(armGeo, skinMat);
    arm.castShadow = true;
    const claws = new THREE.Mesh(clawsGeo, clawMat);
    claws.castShadow = true;
    piv.add(arm, claws);
    return piv;
  };
  const leftArmPivot = makeArm(-1);
  const rightArmPivot = makeArm(1);
  bodyGroup.add(leftArmPivot, rightArmPivot);

  // Muscular crouched legs
  const legGeo = cachedGeo('hunter_leg', () => {
    const th = buildLimbSegmentGeo('h_th', 0.098, 0.076, 0.36, true, true).clone();
    xform(th, { rx: -0.28 });
    const sh = buildLimbSegmentGeo('h_sh', 0.072, 0.054, 0.36, true, true).clone();
    xform(sh, { py: -0.34, pz: 0.09, rx: 0.25 });
    const foot = new THREE.SphereGeometry(0.068, 7, 6);
    xform(foot, { py: -0.68, pz: 0.06, sx: 1.05, sy: 0.45, sz: 1.5 });
    return mergeGeometries([th, sh, foot]);
  });

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.15, 0.70, 0);
  const lLeg = new THREE.Mesh(legGeo, bellyMat);
  lLeg.castShadow = true;
  leftLegPivot.add(lLeg);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.15, 0.70, 0);
  const rLeg = new THREE.Mesh(legGeo, bellyMat);
  rLeg.castShadow = true;
  rightLegPivot.add(rLeg);
  bodyGroup.add(leftLegPivot, rightLegPivot);

  return { bodyGroup, torsoGroup: torso, head, leftArmPivot, rightArmPivot, leftLegPivot, rightLegPivot };
}

function buildBossTyrantModel(root) {
  root.scale.setScalar(1.48);

  const skinMat = cachedMat('boss_skin_mat', () => new THREE.MeshPhongMaterial({
    color: 0xffffff,
    map: getZombieSkinTex('boss_skin_tex', '#7d8a84', 'rgba(95, 16, 22, 0.65)', true),
    specular: 0x8ea09a,
    shininess: 18,
    emissive: 0x202826,
    emissiveIntensity: 0.45
  }));
  const coatMat = cachedMat('boss_coat_mat', () => new THREE.MeshLambertMaterial({
    color: 0xffffff,
    map: getClothTex('boss_coat_tex', '#1c2432', { dirt: true, blood: true, tears: true })
  }));
  const pantsMat = cachedMat('boss_pants_mat', () => new THREE.MeshLambertMaterial({
    color: 0xffffff,
    map: getClothTex('boss_pants_tex', '#141820', { dirt: true })
  }));
  const mutMat = cachedMat('boss_mut_mat', () => new THREE.MeshLambertMaterial({
    color: 0xffffff,
    map: getZombieSkinTex('boss_mut_tex', '#7a161d', 'rgba(40, 4, 8, 0.8)', true)
  }));
  const heartMat = cachedMat('boss_heart_mat', () => new THREE.MeshLambertMaterial({
    color: 0xff1e2d,
    emissive: 0xaa0b16,
    emissiveIntensity: 0.85
  }));
  const clawMat = lambert('boss_claw', 0x3b080b);
  const bootMat = lambert('boss_boot', 0x111318);
  const eyeMat = cachedMat('boss_eye_mat', () => new THREE.MeshBasicMaterial({ color: 0xff1e24 }));

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // Heavy pelvis so hips never show gaps
  const bossPelvis = new THREE.Mesh(buildPelvisAndBeltGeo(false).pelvisGeo, pantsMat);
  bossPelvis.position.y = 0.84;
  bossPelvis.scale.set(1.22, 1.05, 1.15);
  bossPelvis.castShadow = true;
  bodyGroup.add(bossPelvis);

  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.86;
  bodyGroup.add(torsoGroup);

  // Broad hulking mutated torso
  const torso = new THREE.Mesh(buildZombieTorsoGeo('boss_torso', 1.24, 1.18, true), coatMat);
  torso.castShadow = true;
  torso.receiveShadow = true;
  torsoGroup.add(torso);

  // Exposed pulsing crimson Tyrant heart organ + flesh veins on left chest
  const heartGeo = cachedGeo('boss_heart', () => {
    const h = new THREE.SphereGeometry(0.115, 10, 8);
    xform(h, { px: -0.10, py: 0.34, pz: 0.165, sx: 0.92, sy: 1.28, sz: 0.78 });
    const v1 = new THREE.CapsuleGeometry(0.022, 0.16, 4, 6);
    xform(v1, { px: -0.02, py: 0.39, pz: 0.16, rz: -0.8 });
    const v2 = new THREE.CapsuleGeometry(0.018, 0.14, 4, 6);
    xform(v2, { px: -0.16, py: 0.24, pz: 0.15, rz: 0.5 });
    return mergeGeometries([h, v1, v2]);
  });
  torsoGroup.add(new THREE.Mesh(heartGeo, heartMat));

  // Head
  const head = new THREE.Group();
  head.position.set(0, 1.54, 0.08);
  const headMesh = new THREE.Mesh(buildZombieHeadGeo('boss_head', { wide: true }), skinMat);
  headMesh.castShadow = true;
  head.add(headMesh);
  head.add(new THREE.Mesh(buildZombieGlowingEyesGeo('boss_glow_eyes', 0.050, 0.036, 0.120, 0.016), eyeMat));
  bodyGroup.add(head);

  // Left arm (normal hulking guard arm)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.32, 1.34, 0.04);
  const lArmGeo = cachedGeo('boss_l_arm', () => {
    const u = buildLimbSegmentGeo('b_lu', 0.09, 0.075, 0.32, true, true).clone();
    const f = buildLimbSegmentGeo('b_lf', 0.072, 0.058, 0.30, true, true).clone();
    xform(f, { py: -0.32, rx: -0.22 });
    return mergeGeometries([u, f]);
  });
  const lArm = new THREE.Mesh(lArmGeo, coatMat);
  lArm.castShadow = true;
  leftArmPivot.add(lArm);
  bodyGroup.add(leftArmPivot);

  // Right arm (MASSIVE asymmetrical mutated Tyrant claw arm!)
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.34, 1.34, 0.04);
  const rArmGeo = cachedGeo('boss_r_arm', () => {
    const sh = new THREE.SphereGeometry(0.145, 9, 8);
    const u = buildLimbSegmentGeo('b_ru', 0.125, 0.105, 0.38, true, true).clone();
    const f = buildLimbSegmentGeo('b_rf', 0.115, 0.095, 0.42, true, true).clone();
    xform(f, { py: -0.38, rx: -0.18 });
    return mergeGeometries([sh, u, f]);
  });
  const rClawGeo = cachedGeo('boss_r_claws', () => {
    const parts = [];
    for (let i = -1; i <= 1; i++) {
      const c = new THREE.ConeGeometry(0.036, 0.36, 6);
      xform(c, { px: i * 0.058, py: -0.92, pz: 0.09, rx: Math.PI - 0.18 });
      parts.push(c);
    }
    return mergeGeometries(parts);
  });
  const rArm = new THREE.Mesh(rArmGeo, mutMat);
  rArm.castShadow = true;
  const rClaws = new THREE.Mesh(rClawGeo, clawMat);
  rClaws.castShadow = true;
  rightArmPivot.add(rArm, rClaws);
  bodyGroup.add(rightArmPivot);

  // Heavy legs + boots grounded at y=0
  const legGeo = cachedGeo('boss_leg', () => {
    const th = buildLimbSegmentGeo('b_th', 0.115, 0.088, 0.42, true, true).clone();
    const sh = buildLimbSegmentGeo('b_sh', 0.084, 0.068, 0.34, true, true).clone();
    xform(sh, { py: -0.42 });
    return mergeGeometries([th, sh]);
  });
  const bootGeo = buildBootGeo('boss_boot_geo', 1.15);

  const makeLeg = (side) => {
    const piv = new THREE.Group();
    piv.position.set(side * 0.15, 0.84, 0);
    const leg = new THREE.Mesh(legGeo, pantsMat);
    leg.castShadow = true;
    const boot = new THREE.Mesh(bootGeo, bootMat);
    boot.position.y = -0.84;
    boot.castShadow = true;
    piv.add(leg, boot);
    return piv;
  };
  const leftLegPivot = makeLeg(-1);
  const rightLegPivot = makeLeg(1);
  bodyGroup.add(leftLegPivot, rightLegPivot);

  return { bodyGroup, torsoGroup, head, leftArmPivot, rightArmPivot, leftLegPivot, rightLegPivot };
}

export function createEnemyModel(type = 'zombie', variantSeed = null) {
  const root = new THREE.Group();
  const isBoss = type === 'boss_tyrant';
  const isHunter = type === 'hunter';
  const isSecurity = type === 'security_zombie';
  const isCrawler = type === 'crawler';

  const bloodPool = new THREE.Mesh(
    cachedGeo(isBoss ? 'blood_pool_boss' : 'blood_pool_std', () => new THREE.CircleGeometry(isBoss ? 1.25 : 0.74, 14)),
    cachedMat('blood_pool_mat', () => new THREE.MeshBasicMaterial({ color: 0x5c060a, transparent: true, opacity: 0.88 }))
  );
  bloodPool.rotation.x = -Math.PI / 2;
  bloodPool.position.y = 0.02;
  bloodPool.visible = false;
  root.add(bloodPool);

  if (isHunter) {
    const h = buildHunterModel(root);
    root.userData = {
      ...h,
      bloodPool,
      isCrawler: false,
      isHunter: true,
      isBoss: false,
      variantIndex: 0
    };
    return root;
  }

  if (isBoss) {
    const b = buildBossTyrantModel(root);
    root.userData = {
      ...b,
      bloodPool,
      isCrawler: false,
      isHunter: false,
      isBoss: true,
      variantIndex: 0
    };
    return root;
  }

  // Standard Zombie / Security Zombie / Crawler
  const seedVal = variantSeed !== null && variantSeed !== undefined
    ? hashString(variantSeed)
    : (_autoZombieCounter++);
  const variantIdx = seedVal % ZOMBIE_VARIANTS.length;
  const v = isSecurity
    ? {
        key: 'security_guard',
        shirtHex: '#192b4a',
        pantsHex: '#181d26',
        accentHex: '#d8b44c',
        skinHex: '#8a9e86',
        hairHex: '#1b1d22',
        isSecurity: true
      }
    : ZOMBIE_VARIANTS[variantIdx];

  const scale = isSecurity ? 1.08 : (isCrawler ? 0.96 : (0.96 + (seedVal % 5) * 0.02));
  root.scale.setScalar(scale);

  // Zombie face/skin: raised value + soft rim sheen so faces are clearly readable in dark rooms!
  const skinMat = cachedMat(`z_skin_${v.key}`, () => new THREE.MeshPhongMaterial({
    color: 0xffffff,
    map: getZombieSkinTex(`z_skin_tex_${v.key}`, v.skinHex, 'rgba(36, 52, 34, 0.55)', true),
    specular: 0x8ea688,
    shininess: 18,
    emissive: 0x243022,
    emissiveIntensity: 0.48
  }));
  const shirtMat = cachedMat(`z_shirt_${v.key}`, () => new THREE.MeshLambertMaterial({
    color: 0xffffff,
    map: getClothTex(`z_shirt_tex_${v.key}`, v.shirtHex, { dirt: true, blood: true, tears: true })
  }));
  const pantsMat = cachedMat(`z_pants_${v.key}`, () => new THREE.MeshLambertMaterial({
    color: 0xffffff,
    map: getClothTex(`z_pants_tex_${v.key}`, v.pantsHex, { dirt: true, tears: true })
  }));
  const accentMat = cachedMat(`z_acc_${v.key}`, () => new THREE.MeshLambertMaterial({
    color: 0xffffff,
    map: getClothTex(`z_acc_tex_${v.key}`, v.accentHex, {
      dirt: true,
      blood: !!v.hasApron,
      stripes: v.hasVest ? 'rgba(235, 240, 210, 0.72)' : null
    })
  }));
  const hairMat = lambert(`z_hair_${v.key}`, v.hairHex);
  const socketMat = lambert('z_socket', 0x1a1516);
  const eyeMat = cachedMat(isSecurity ? 'z_eye_sec' : 'z_eye_std', () => new THREE.MeshBasicMaterial({
    color: isSecurity ? 0xdde066 : 0xc9d494
  }));
  const shoeMat = lambert('z_shoe', 0x1c1c20);
  const woundMat = lambert('z_wound', 0x6e0b10);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // Pelvis
  const pelvis = new THREE.Mesh(buildPelvisAndBeltGeo(false).pelvisGeo, pantsMat);
  pelvis.position.y = 0.82;
  pelvis.castShadow = true;
  bodyGroup.add(pelvis);

  // Asymmetric hunched torso group
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.88;
  const shoulderTilt = (seedVal % 2 === 0 ? 1 : -1) * (isCrawler ? 0.06 : 0.09);
  torsoGroup.rotation.z = shoulderTilt;
  bodyGroup.add(torsoGroup);

  const torsoMesh = new THREE.Mesh(
    buildZombieTorsoGeo(`z_torso_${isSecurity ? 'sec' : 'std'}`, isSecurity ? 1.08 : 0.98, 1.0, true),
    shirtMat
  );
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  torsoGroup.add(torsoMesh);

  // Open chest/shoulder wound patch
  const woundGeo = cachedGeo('z_wound_patch', () => {
    const w = new THREE.SphereGeometry(0.068, 7, 6);
    return xform(w, { px: 0.065, py: 0.30, pz: 0.138, sx: 1.2, sy: 1.4, sz: 0.35 });
  });
  torsoGroup.add(new THREE.Mesh(woundGeo, woundMat));

  // Variant-specific clothing details (1 extra mesh max!)
  if (v.hasApron) {
    const apronGeo = cachedGeo('z_apron', () => {
      const bib = makeRoundedPanel(0.24, 0.32, 0.025, 0.014);
      xform(bib, { py: 0.24, pz: 0.145, rx: 0.08 });
      const skirt = makeRoundedPanel(0.32, 0.30, 0.025, 0.014);
      xform(skirt, { py: -0.02, pz: 0.148, rx: 0.04 });
      return mergeGeometries([bib, skirt]);
    });
    torsoGroup.add(new THREE.Mesh(apronGeo, accentMat));
  } else if (v.hasTie) {
    const tieGeo = cachedGeo('z_tie', () => {
      const knot = new THREE.SphereGeometry(0.024, 6, 5);
      xform(knot, { py: 0.46, pz: 0.132 });
      const blade = new THREE.ConeGeometry(0.032, 0.27, 5);
      xform(blade, { px: 0.018, py: 0.31, pz: 0.150, rx: Math.PI + 0.12, rz: 0.14 });
      return mergeGeometries([knot, blade]);
    });
    torsoGroup.add(new THREE.Mesh(tieGeo, accentMat));
  } else if (v.hasHood) {
    const hoodGeo = cachedGeo('z_hood', () => {
      const collar = new THREE.TorusGeometry(0.115, 0.042, 6, 12);
      xform(collar, { py: 0.50, pz: -0.02, rx: Math.PI / 2 + 0.25 });
      const pouch = makeRoundedPanel(0.24, 0.12, 0.025, 0.024);
      xform(pouch, { py: 0.14, pz: 0.142 });
      return mergeGeometries([collar, pouch]);
    });
    torsoGroup.add(new THREE.Mesh(hoodGeo, accentMat));
  } else if (v.hasVest) {
    const vestGeo = cachedGeo('z_vest', () => {
      const pL = makeRoundedPanel(0.145, 0.42, 0.02, 0.035);
      xform(pL, { px: -0.105, py: 0.26, pz: 0.112, ry: -0.22 });
      const pR = makeRoundedPanel(0.145, 0.42, 0.02, 0.035);
      xform(pR, { px: 0.105, py: 0.26, pz: 0.112, ry: 0.22 });
      const bk = makeRoundedPanel(0.32, 0.42, 0.03, 0.032);
      xform(bk, { py: 0.28, pz: -0.115 });
      return mergeGeometries([pL, pR, bk]);
    });
    torsoGroup.add(new THREE.Mesh(vestGeo, accentMat));
  } else if (v.isSecurity) {
    const secGearGeo = cachedGeo('z_sec_gear', () => {
      const badge = makeRoundedPanel(0.056, 0.064, 0.014, 0.012);
      xform(badge, { px: 0.10, py: 0.36, pz: 0.146, ry: 0.2 });
      const epL = makeRoundedPanel(0.088, 0.04, 0.01, 0.016);
      xform(epL, { px: -0.16, py: 0.50, rx: Math.PI / 2 });
      const epR = makeRoundedPanel(0.088, 0.04, 0.01, 0.016);
      xform(epR, { px: 0.16, py: 0.50, rx: Math.PI / 2 });
      return mergeGeometries([badge, epL, epR]);
    });
    torsoGroup.add(new THREE.Mesh(secGearGeo, accentMat));
  }

  // Head (child of bodyGroup so headshot pop & ZombieAI head.visible = false keep working!)
  const head = new THREE.Group();
  head.position.set(shoulderTilt * 0.35, 1.56, 0.08);
  head.rotation.z = -shoulderTilt * 0.9;
  const hMesh = new THREE.Mesh(buildZombieHeadGeo('z_head_std'), skinMat);
  hMesh.castShadow = true;
  head.add(hMesh);
  head.add(new THREE.Mesh(buildZombieEyesAndWoundGeo(), socketMat));
  head.add(new THREE.Mesh(buildZombieGlowingEyesGeo(), eyeMat));

  if (isSecurity) {
    const capGeo = cachedGeo('z_sec_cap', () => {
      const crown = new THREE.CylinderGeometry(0.125, 0.112, 0.075, 12);
      xform(crown, { py: 0.135, pz: -0.005 });
      const brim = new THREE.CylinderGeometry(0.115, 0.122, 0.014, 10, 1, false, -Math.PI * 0.35, Math.PI * 0.7);
      xform(brim, { py: 0.10, pz: 0.065, rx: 0.12 });
      return mergeGeometries([crown, brim]);
    });
    head.add(new THREE.Mesh(capGeo, lambert('z_sec_cap_mat', 0x101829)));
  } else {
    // Solid scalp cap down to hairline & nape + flatter overlapping disheveled locks (no skin gaps / no crown!)
    const zHairGeo = cachedGeo(`z_hair_geo_${variantIdx}`, () => {
      const parts = [];
      const capTop = makeLathe([
        [0.098, 0.045], [0.112, 0.075], [0.113, 0.108], [0.098, 0.142], [0.001, 0.168]
      ], 14, 0.96, 1.07);
      xform(capTop, { pz: -0.005 });
      parts.push(capTop);

      const capBack = makeLathe([
        [0.062, -0.065], [0.088, -0.030], [0.106, 0.015], [0.113, 0.068], [0.108, 0.118], [0.001, 0.162]
      ], 14, 0.97, 1.08, Math.PI * 0.44, Math.PI * 1.12);
      xform(capBack, { pz: -0.005 });
      parts.push(capBack);

      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + variantIdx * 0.45;
        const tuft = new THREE.CapsuleGeometry(0.020, 0.056, 3, 5);
        xform(tuft, {
          px: Math.sin(a) * 0.078,
          py: 0.095 + (i % 2) * 0.024,
          pz: Math.cos(a) * 0.082 - 0.008,
          rx: Math.cos(a) * -0.55,
          rz: Math.sin(a) * 0.55,
          sx: 1.25,
          sz: 0.52
        });
        parts.push(tuft);
      }
      return mergeGeometries(parts);
    });
    head.add(new THREE.Mesh(zHairGeo, hairMat));
  }
  bodyGroup.add(head);

  // Articulated Arms starting cleanly underneath the sloped deltoids
  const zUpperGeo = buildLimbSegmentGeo('z_arm_u', 0.058, 0.050, 0.27, true, true);
  const zForeGeo = cachedGeo('z_arm_f', () => {
    const f = buildLimbSegmentGeo('z_arm_f_seg', 0.048, 0.036, 0.25, true, true).clone();
    const h = buildSculptedHandGeo('z_hand', 0.95).clone();
    xform(h, { py: -0.25 });
    return mergeGeometries([f, h]);
  });

  const makeZArm = (side) => {
    const piv = new THREE.Group();
    piv.position.set(side * (isSecurity ? 0.228 : 0.205), 1.31 + side * shoulderTilt * 0.22, 0.035);
    const u = new THREE.Mesh(zUpperGeo, shirtMat);
    u.castShadow = true;
    const elbow = new THREE.Group();
    elbow.position.y = -0.27;
    const f = new THREE.Mesh(zForeGeo, v.hasHood || isSecurity ? shirtMat : skinMat);
    f.castShadow = true;
    elbow.add(f);
    piv.add(u, elbow);
    return { piv, elbow };
  };
  const armL = makeZArm(-1);
  const armR = makeZArm(1);
  bodyGroup.add(armL.piv, armR.piv);

  // Articulated Legs (hip -> thigh -> knee -> shin -> boot, sole at y=0.00!)
  const zThighGeo = buildLimbSegmentGeo('z_thigh', 0.088, 0.066, 0.39, true, true);
  const zShinGeo = buildLimbSegmentGeo('z_shin', 0.064, 0.048, 0.34, true, true);
  const zBootGeo = buildBootGeo('z_boot', 0.98);

  const makeZLeg = (side) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.115, 0.82, 0);
    const th = new THREE.Mesh(zThighGeo, pantsMat);
    th.castShadow = true;
    const knee = new THREE.Group();
    knee.position.y = -0.39;
    const sh = new THREE.Mesh(zShinGeo, pantsMat);
    sh.castShadow = true;
    const boot = new THREE.Mesh(zBootGeo, shoeMat);
    boot.position.y = -0.43; // 0.82 - 0.39 - 0.43 = 0.00!
    boot.castShadow = true;
    knee.add(sh, boot);
    hip.add(th, knee);
    return { hip, knee };
  };
  const legL = makeZLeg(-1);
  const legR = makeZLeg(1);
  bodyGroup.add(legL.hip, legR.hip);

  if (isCrawler) {
    bodyGroup.rotation.x = Math.PI / 2 - 0.18;
    bodyGroup.position.y = 0.26;
    bodyGroup.position.z = -0.48;
  }

  root.userData = {
    bodyGroup,
    torsoGroup,
    head,
    leftArmPivot: armL.piv,
    leftElbow: armL.elbow,
    rightArmPivot: armR.piv,
    rightElbow: armR.elbow,
    leftLegPivot: legL.hip,
    leftKnee: legL.knee,
    rightLegPivot: legR.hip,
    rightKnee: legR.knee,
    bloodPool,
    isCrawler,
    isHunter: false,
    isBoss: false,
    variantIndex: variantIdx,
    shoulderTilt
  };

  return root;
}

export function createPickupModel(itemDef) {
  const group = new THREE.Group();
  const colorMap = {
    key: 0xffd24d,
    ammo: 0x66ccff,
    heal: 0x4de074,
    material: 0xe63946,
    save: 0xd9a8ff,
    weapon: 0xffaa33
  };
  const col = colorMap[itemDef.type] || 0xffffff;

  const box = new THREE.Mesh(
    cachedGeo('pickup_gem', () => new THREE.OctahedronGeometry(0.18, 0)),
    cachedMat(`pickup_mat_${col}`, () => new THREE.MeshLambertMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.5,
      flatShading: true
    }))
  );
  box.position.y = 0.36;
  group.add(box);

  const ring = new THREE.Mesh(
    cachedGeo('pickup_ring', () => new THREE.RingGeometry(0.20, 0.29, 16)),
    cachedMat(`pickup_ring_${col}`, () => new THREE.MeshBasicMaterial({
      color: col,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7
    }))
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  group.add(ring);

  group.userData = { box, ring };
  return group;
}
