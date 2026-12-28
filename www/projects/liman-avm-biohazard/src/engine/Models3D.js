/**
 * Models3D.js — Upgraded RE1–RE3 Articulated PS1/Dreamcast-Era 3D Models
 * Multi-jointed limbs (thigh+knee+shin, upperArm+elbow+forearm, neck+head+hair/ponytail),
 * dynamic swappable 3D weapons (9mm Pistol, M870 Shotgun, .44 Magnum, Combat Knife),
 * and 5 distinct enemy rigs (Zombie, Security Zombie, Crawler, Hunter, T-LİMAN Tyrant Boss).
 */
import * as THREE from 'three';

function mat(color, opts = {}) {
  return new THREE.MeshLambertMaterial({ color, flatShading: true, ...opts });
}

function buildWeaponMeshes() {
  const group = new THREE.Group();

  // 1. 9mm Beretta Pistol
  const pistol = new THREE.Group();
  const pSlide = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.07, 0.28), mat(0x2b303a));
  pSlide.position.set(0, 0.03, 0.12);
  const pGrip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.07), mat(0x181b20));
  pGrip.position.set(0, -0.04, 0.02);
  pGrip.rotation.x = 0.25;
  pistol.add(pSlide, pGrip);

  // 2. M870 Pump-Action Shotgun
  const shotgun = new THREE.Group();
  const sBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.68, 6), mat(0x22262e));
  sBarrel.rotation.x = Math.PI / 2;
  sBarrel.position.set(0, 0.04, 0.30);
  const sPump = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.06, 0.20), mat(0x5c361d));
  sPump.position.set(0, 0.01, 0.34);
  const sStock = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.10, 0.24), mat(0x4a2a16));
  sStock.position.set(0, 0.0, -0.04);
  shotgun.add(sBarrel, sPump, sStock);

  // 3. .44 Magnum Revolver (Bandırma Magnum — Silver Chrome!)
  const magnum = new THREE.Group();
  const mBarrel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.065, 0.38), mat(0xcfd8e3));
  mBarrel.position.set(0, 0.04, 0.18);
  const mCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.11, 8), mat(0x9aa8b8));
  mCyl.rotation.x = Math.PI / 2;
  mCyl.position.set(0, 0.03, 0.08);
  const mGrip = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.13, 0.075), mat(0x4f2c17));
  mGrip.position.set(0, -0.04, 0.01);
  mGrip.rotation.x = 0.3;
  magnum.add(mBarrel, mCyl, mGrip);

  // 4. Combat Knife
  const knife = new THREE.Group();
  const kBlade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.05, 0.26), mat(0xbec8d6));
  kBlade.position.set(0, 0.01, 0.16);
  const kHandle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.055, 0.11), mat(0x1e2229));
  kHandle.position.set(0, 0.01, 0.0);
  knife.add(kBlade, kHandle);

  group.add(pistol, shotgun, magnum, knife);
  group.userData = { pistol, shotgun, magnum, knife };
  return group;
}

export function createPlayerModel(charDef) {
  const root = new THREE.Group();
  const isFemale = charDef.id === 'elif';
  const isHeroCustom = charDef.id === 'kerem';
  if (charDef.heightScale) root.scale.setScalar(charDef.heightScale);

  const jacketMat = mat(charDef.jacketColor);
  const shirtMat = mat(charDef.shirtColor || 0x161b24);
  const pantsMat = mat(charDef.pantsColor);
  const skinMat = mat(charDef.skinColor);
  const hairMat = mat(charDef.hairColor);
  const bootMat = mat(charDef.shoeColor || 0x121418);
  const beltMat = mat(0x29231d);

  // Master body pivot (allows breathing, limping, dodge lean)
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Pelvis / Belt
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.36 : 0.42, 0.16, 0.24), pantsMat);
  pelvis.position.y = 0.86;
  pelvis.castShadow = true;
  bodyPivot.add(pelvis);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.38 : 0.44, 0.06, 0.26), beltMat);
  belt.position.y = 0.92;
  bodyPivot.add(belt);

  // Upper Torso + Tactical Vest + Shoulder Pads
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.94;
  bodyPivot.add(torsoGroup);

  const chest = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.38 : 0.45, 0.48, 0.25), jacketMat);
  chest.position.y = 0.24;
  chest.castShadow = true;
  torsoGroup.add(chest);

  if (isHeroCustom) {
    // Open black denim jacket showing crisp white T-shirt & sunglasses tucked in collar!
    const whiteShirt = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.47, 0.265), shirtMat);
    whiteShirt.position.set(0, 0.24, 0.008);
    torsoGroup.add(whiteShirt);
    const shades = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.03), mat(0x0d0f12));
    shades.position.set(0, 0.40, 0.148);
    torsoGroup.add(shades);
  } else {
    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.36, 0.28), shirtMat);
    vest.position.y = 0.25;
    torsoGroup.add(vest);
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.02), mat(0xe6c15a));
    badge.position.set(0.11, 0.34, 0.15);
    torsoGroup.add(badge);
  }

  // Shoulder pads (RE1 STARS / RE3 Jill vibe)
  const padL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 0.24), jacketMat);
  padL.position.set(isFemale ? -0.24 : -0.28, 0.45, 0);
  const padR = padL.clone();
  padR.position.x = -padL.position.x;
  torsoGroup.add(padL, padR);

  // Neck & Head
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.52, 0);
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.10, 6), skinMat);
  neck.position.y = 0.04;
  headGroup.add(neck);

  let headMat = skinMat;
  if (charDef.faceTexture) {
    const tex = new THREE.TextureLoader().load(charDef.faceTexture);
    tex.colorSpace = THREE.SRGBColorSpace;
    const faceMat = new THREE.MeshLambertMaterial({ map: tex });
    headMat = [skinMat, skinMat, hairMat, skinMat, faceMat, hairMat];
  }
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.24), headMat);
  head.position.y = 0.20;
  head.castShadow = true;
  headGroup.add(head);

  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.12, 0.26), hairMat);
  hair.position.set(0, 0.31, -0.01);
  headGroup.add(hair);

  if (isFemale) {
    // Elif's ponytail!
    const pony = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.22, 0.09), hairMat);
    pony.position.set(0, 0.22, -0.16);
    pony.rotation.x = 0.35;
    headGroup.add(pony);
  }

  // Articulated Left Arm (Upper + Forearm)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(isFemale ? -0.25 : -0.30, 0.44, 0);
  const lUpper = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.12), jacketMat);
  lUpper.position.y = -0.14;
  lUpper.castShadow = true;
  leftArmPivot.add(lUpper);

  const leftElbow = new THREE.Group();
  leftElbow.position.y = -0.28;
  const lFore = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.26, 0.105), isHeroCustom ? skinMat : jacketMat);
  lFore.position.y = -0.13;
  const lHand = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), skinMat);
  lHand.position.y = -0.28;
  leftElbow.add(lFore, lHand);
  if (isHeroCustom) {
    // Wristwatch on left forearm
    const watch = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.04, 0.115), mat(0x22262e));
    watch.position.y = -0.21;
    leftElbow.add(watch);
  }
  leftArmPivot.add(leftElbow);
  torsoGroup.add(leftArmPivot);

  // Articulated Right Arm + Weapon Mount
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(isFemale ? 0.25 : 0.30, 0.44, 0);
  const rUpper = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.12), jacketMat);
  rUpper.position.y = -0.14;
  rUpper.castShadow = true;
  rightArmPivot.add(rUpper);

  const rightElbow = new THREE.Group();
  rightElbow.position.y = -0.28;
  const rFore = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.26, 0.105), isHeroCustom ? skinMat : jacketMat);
  rFore.position.y = -0.13;
  const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), skinMat);
  rHand.position.y = -0.28;
  rightElbow.add(rFore, rHand);

  const weapons = buildWeaponMeshes();
  weapons.position.set(0, -0.30, 0.04);
  weapons.rotation.x = Math.PI / 2;
  rightElbow.add(weapons);

  const muzzleFlash = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.19, 0),
    new THREE.MeshBasicMaterial({ color: 0xffe478 })
  );
  muzzleFlash.position.set(0, -0.62, 0.04);
  muzzleFlash.visible = false;
  rightElbow.add(muzzleFlash);

  const aimLine = new THREE.Mesh(
    new THREE.BoxGeometry(0.016, 5.5, 0.016),
    new THREE.MeshBasicMaterial({ color: 0xff2233, transparent: true, opacity: 0.46 })
  );
  aimLine.position.set(0, -3.15, 0.04);
  aimLine.visible = false;
  rightElbow.add(aimLine);

  rightArmPivot.add(rightElbow);
  torsoGroup.add(rightArmPivot);

  // Articulated Legs (Thigh + Knee + Shin + Boot)
  const makeLeg = (xOff) => {
    const hip = new THREE.Group();
    hip.position.set(xOff, 0.80, 0);
    const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.38, 0.17), pantsMat);
    thigh.position.y = -0.19;
    thigh.castShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.y = -0.38;
    const shin = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.34, 0.15), pantsMat);
    shin.position.y = -0.17;
    shin.castShadow = true;
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.12, 0.24), bootMat);
    boot.position.set(0, -0.36, 0.04);
    knee.add(shin, boot);
    hip.add(knee);
    return { hip, knee };
  };

  const legL = makeLeg(isFemale ? -0.11 : -0.13);
  const legR = makeLeg(isFemale ? 0.11 : 0.13);
  bodyPivot.add(legL.hip, legR.hip);

  // Dynamic Flashlight
  const flashLight = new THREE.PointLight(0xfff0cc, 1.5, 7.2);
  flashLight.position.set(0, 1.38, 0.8);
  root.add(flashLight);

  root.userData = {
    bodyPivot,
    torsoGroup,
    headGroup,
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

export function createEnemyModel(type = 'zombie') {
  const root = new THREE.Group();
  const isBoss = type === 'boss_tyrant';
  const isHunter = type === 'hunter';
  const isSecurity = type === 'security_zombie';
  const isCrawler = type === 'crawler';

  const scale = isBoss ? 1.48 : isHunter ? 0.94 : isSecurity ? 1.1 : 1.0;
  root.scale.setScalar(scale);

  const skinColor = isBoss ? 0x626c68 : isHunter ? 0x3b593c : isSecurity ? 0x768570 : 0x86947c;
  const shirtColor = isBoss ? 0x222832 : isHunter ? 0x2e4a30 : isSecurity ? 0x15223b : 0x4b423a;
  const pantsColor = isBoss ? 0x171b22 : isHunter ? 0x263d28 : 0x25282e;
  const bloodMat = mat(0x7d0e14);

  const skinMat = mat(skinColor);
  const shirtMat = mat(shirtColor);
  const pantsMat = mat(pantsColor);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(isHunter ? 0.52 : 0.46, isHunter ? 0.54 : 0.62, isHunter ? 0.34 : 0.28),
    shirtMat
  );
  torso.position.y = isHunter ? 0.95 : 1.12;
  if (isHunter) torso.rotation.x = 0.42;
  torso.castShadow = true;
  bodyGroup.add(torso);

  if (isBoss) {
    const heart = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.15, 0),
      new THREE.MeshBasicMaterial({ color: 0xff2233 })
    );
    heart.position.set(-0.14, 1.26, 0.17);
    bodyGroup.add(heart);
  } else {
    const stain = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.25, 0.29), bloodMat);
    stain.position.set(0.04, isHunter ? 0.95 : 1.15, 0.02);
    bodyGroup.add(stain);
  }

  // Head (can be popped by Magnum/Shotgun headshot!)
  const head = new THREE.Group();
  head.position.set(0, isHunter ? 1.28 : 1.60, isHunter ? 0.22 : 0.05);
  const skull = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.27), skinMat);
  skull.castShadow = true;
  head.add(skull);

  if (isBoss || isSecurity || isHunter) {
    const eyeMat = new THREE.MeshBasicMaterial({
      color: isBoss ? 0xff1e24 : isHunter ? 0xffcc22 : 0xdde066
    });
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.04), eyeMat);
    eyeL.position.set(-0.06, 0.03, 0.14);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.06;
    head.add(eyeL, eyeR);
  }

  if (isSecurity) {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.10, 0.32), mat(0x101829));
    cap.position.set(0, 0.17, 0.02);
    head.add(cap);
  }
  bodyGroup.add(head);

  // Arms
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.32, isHunter ? 1.15 : 1.38, isHunter ? 0.1 : 0);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, isHunter ? 0.72 : 0.60, 0.14), isHunter ? skinMat : shirtMat);
  leftArm.position.y = -0.28;
  leftArm.castShadow = true;
  leftArmPivot.add(leftArm);
  if (isHunter) {
    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.26, 4), mat(0xd8d0c0));
    claw.rotation.x = Math.PI;
    claw.position.y = -0.72;
    leftArmPivot.add(claw);
  }
  bodyGroup.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.32, isHunter ? 1.15 : 1.38, isHunter ? 0.1 : 0);
  const rightArm = new THREE.Mesh(
    new THREE.BoxGeometry(isBoss ? 0.23 : 0.14, isBoss ? 0.88 : isHunter ? 0.72 : 0.60, isBoss ? 0.23 : 0.14),
    isBoss ? bloodMat : isHunter ? skinMat : shirtMat
  );
  rightArm.position.y = isBoss ? -0.38 : -0.28;
  rightArm.castShadow = true;
  rightArmPivot.add(rightArm);
  if (isBoss || isHunter) {
    const claw = new THREE.Mesh(new THREE.ConeGeometry(isBoss ? 0.11 : 0.06, isBoss ? 0.42 : 0.26, 4), mat(isBoss ? 0x4a0b0e : 0xd8d0c0));
    claw.rotation.x = Math.PI;
    claw.position.y = isBoss ? -0.92 : -0.72;
    rightArmPivot.add(claw);
  }
  bodyGroup.add(rightArmPivot);

  // Legs
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.14, isHunter ? 0.68 : 0.80, 0);
  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, isHunter ? 0.68 : 0.78, 0.20), pantsMat);
  leftLeg.position.y = isHunter ? -0.34 : -0.39;
  leftLeg.castShadow = true;
  leftLegPivot.add(leftLeg);
  bodyGroup.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.14, isHunter ? 0.68 : 0.80, 0);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, isHunter ? 0.68 : 0.78, 0.20), pantsMat);
  rightLeg.position.y = isHunter ? -0.34 : -0.39;
  rightLeg.castShadow = true;
  rightLegPivot.add(rightLeg);
  bodyGroup.add(rightLegPivot);

  if (isCrawler) {
    bodyGroup.rotation.x = Math.PI / 2 - 0.18;
    bodyGroup.position.y = 0.26;
    bodyGroup.position.z = -0.5;
  }

  const bloodPool = new THREE.Mesh(
    new THREE.CircleGeometry(isBoss ? 1.25 : 0.74, 14),
    new THREE.MeshBasicMaterial({ color: 0x5c060a, transparent: true, opacity: 0.88 })
  );
  bloodPool.rotation.x = -Math.PI / 2;
  bloodPool.position.y = 0.02;
  bloodPool.visible = false;
  root.add(bloodPool);

  root.userData = {
    bodyGroup,
    head,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    bloodPool,
    isCrawler,
    isHunter,
    isBoss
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
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshLambertMaterial({ color: col, emissive: col, emissiveIntensity: 0.5, flatShading: true })
  );
  box.position.y = 0.36;
  group.add(box);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.20, 0.29, 16),
    new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  group.add(ring);

  group.userData = { box, ring };
  return group;
}
