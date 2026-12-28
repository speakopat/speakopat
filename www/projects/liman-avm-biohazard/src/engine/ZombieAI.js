/**
 * ZombieAI.js — Resident Evil 1–3 Enemy State Machine & Smooth Animation Controller
 * Supports 5 enemy types:
 *  - zombie (classic RE1 shamble, dragging foot, reaching arms, wind-up lunge, falldown, headshot pop)
 *  - security_zombie (armored mall guard)
 *  - crawler (low-profile ankle grabber)
 *  - hunter ("İskele Avcısı" — fast leaping slash like RE1/RE3 Hunter!)
 *  - boss_tyrant ("T-LİMAN" — towering mutated Security Chief Boss!)
 */

export const ZOMBIE_STATE = {
  IDLE: 'IDLE',
  CHASE: 'CHASE',
  WINDUP: 'WINDUP',
  LUNGE: 'LUNGE',
  DAMAGED: 'DAMAGED',
  FALLDOWN: 'FALLDOWN',
  DEAD: 'DEAD'
};

const ENEMY_CONFIG = {
  zombie:          { hp: 80,  speed: 0.94, lungeRange: 1.18, detectRange: 6.4, damage: 22, windup: 0.36, radius: 0.36, name: 'AVM Zombisi' },
  security_zombie: { hp: 130, speed: 1.08, lungeRange: 1.26, detectRange: 7.0, damage: 28, windup: 0.34, radius: 0.38, name: 'Güvenlik Zombisi' },
  crawler:         { hp: 58,  speed: 1.26, lungeRange: 1.10, detectRange: 5.8, damage: 18, windup: 0.30, radius: 0.34, name: 'Sürünen Zombi' },
  hunter:          { hp: 165, speed: 2.15, lungeRange: 1.68, detectRange: 8.5, damage: 32, windup: 0.27, radius: 0.40, name: 'İskele Avcısı (Hunter)' },
  boss_tyrant:     { hp: 420, speed: 1.62, lungeRange: 1.82, detectRange: 9.8, damage: 36, windup: 0.40, radius: 0.54, name: 'T-LİMAN (Mutant Şef)' }
};

function damp(cur, target, lambda, dt) {
  return cur + (target - cur) * (1 - Math.exp(-lambda * dt));
}

export class EnemyActor {
  constructor(def, mesh, isDead = false, hpMult = 1.0) {
    this.id = def.id;
    this.type = def.type || 'zombie';
    const cfg = ENEMY_CONFIG[this.type] || ENEMY_CONFIG.zombie;

    this.maxHp = Math.round(cfg.hp * (hpMult || 1.0));
    this.hp = isDead ? 0 : this.maxHp;
    this.speed = cfg.speed;
    this.lungeRange = cfg.lungeRange;
    this.detectRange = cfg.detectRange;
    this.damage = cfg.damage;
    this.windupDuration = cfg.windup;
    this.radius = cfg.radius;
    this.name = cfg.name;

    this.mesh = mesh;
    this.x = def.x;
    this.z = def.z;
    this.angle = def.angle || 0;
    this.headPopped = false;

    this.state = isDead ? ZOMBIE_STATE.DEAD : ZOMBIE_STATE.IDLE;
    this.stateTimer = 0;
    this.attackCooldown = 0;
    this.alerted = false;
    this.groanTimer = 1.4 + Math.random() * 3.2;
    this.animTime = Math.random() * 10;
    this.deathProg = isDead ? 1 : 0;
    this.flinchAmt = 0;
    this.lungeHitDone = false;

    // Remote interpolation targets (used only when non-simulating in co-op)
    this._remoteTarget = null;

    this.mesh.position.set(this.x, 0, this.z);
    this.mesh.rotation.y = this.angle;

    if (isDead) this._applyDeadPose();
  }

  getSnapshot() {
    return {
      id: this.id,
      x: Math.round(this.x * 1000) / 1000,
      z: Math.round(this.z * 1000) / 1000,
      a: Math.round(this.angle * 1000) / 1000,
      hp: Math.round(this.hp * 10) / 10,
      maxHp: this.maxHp,
      st: this.state,
      hd: !!this.headPopped
    };
  }

  applyRemoteSnapshot(snap, immediate = false) {
    if (!snap) return;
    if (snap.maxHp && snap.maxHp > 0) this.maxHp = snap.maxHp;
    this.hp = Math.max(0, Math.min(this.maxHp, snap.hp));
    const wasDead = this.state === ZOMBIE_STATE.DEAD;
    this.state = snap.st || this.state;

    if (snap.hd && this.type !== 'boss_tyrant' && this.mesh.userData.head) {
      this.headPopped = true;
      this.mesh.userData.head.visible = false;
    }

    if (this.state === ZOMBIE_STATE.DEAD && !wasDead) {
      this.deathProg = immediate ? 1 : 0.05;
      if (this.mesh.userData.bloodPool) {
        this.mesh.userData.bloodPool.visible = true;
        this.mesh.userData.bloodPool.scale.setScalar(immediate ? 1 : 0.2);
      }
      if (immediate) this._applyDeadPose();
    }

    if (immediate) {
      this.x = snap.x;
      this.z = snap.z;
      this.angle = snap.a;
      this._remoteTarget = { x: snap.x, z: snap.z, a: snap.a };
      this.mesh.position.x = this.x;
      this.mesh.position.z = this.z;
      this.mesh.rotation.y = this.angle;
    } else {
      this._remoteTarget = { x: snap.x, z: snap.z, a: snap.a };
    }
  }

  updateRemote(dt) {
    const u = this.mesh.userData;
    if (this._remoteTarget) {
      this.x = damp(this.x, this._remoteTarget.x, 12, dt);
      this.z = damp(this.z, this._remoteTarget.z, 12, dt);
      let diff = this._remoteTarget.a - this.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.angle += diff * (1 - Math.exp(-12 * dt));
    }

    if (this.state === ZOMBIE_STATE.DEAD) {
      if (this.deathProg < 1) {
        this.deathProg = Math.min(1, this.deathProg + dt * 2.35);
        const ease = 1 - Math.pow(1 - this.deathProg, 3);
        const startRx = u.isCrawler ? (Math.PI / 2 - 0.18) : 0;
        const targetRx = u.isCrawler ? (Math.PI / 2 - 0.04) : -Math.PI / 2;
        u.bodyGroup.rotation.x = startRx + (targetRx - startRx) * ease;
        u.bodyGroup.position.y = (u.isCrawler ? 0.26 : 0) + (0.14 - (u.isCrawler ? 0.26 : 0)) * ease;
        if (u.bloodPool) {
          u.bloodPool.visible = true;
          u.bloodPool.scale.setScalar(0.2 + 0.8 * ease);
        }
        this.mesh.position.y = damp(this.mesh.position.y, 0, 14, dt);
      }
      this.mesh.position.x = this.x;
      this.mesh.position.z = this.z;
      this.mesh.rotation.y = this.angle;
      return;
    }

    this.animTime += dt;
    const baseBodyRx = u.isCrawler ? (Math.PI / 2 - 0.18) : 0;
    const baseBodyY = u.isCrawler ? 0.26 : 0;
    const baseTilt = u.shoulderTilt || 0;

    if (this.state === ZOMBIE_STATE.CHASE) {
      const strideFreq = this.type === 'hunter' ? 9.5 : this.type === 'boss_tyrant' ? 6.2 : 4.4;
      const phase = this.animTime * strideFreq;
      const swing = Math.sin(phase);
      const isZombieShamble = this.type === 'zombie' || this.type === 'security_zombie';
      u.leftLegPivot.rotation.x = damp(u.leftLegPivot.rotation.x, isZombieShamble ? swing * 0.56 : swing * 0.52, 12, dt);
      u.rightLegPivot.rotation.x = damp(u.rightLegPivot.rotation.x, isZombieShamble ? (-swing * 0.28 + 0.14) : (-swing * 0.52), 12, dt);
      if (u.leftKnee) u.leftKnee.rotation.x = damp(u.leftKnee.rotation.x, Math.max(0, -swing) * 0.65, 12, dt);
      if (u.rightKnee) u.rightKnee.rotation.x = damp(u.rightKnee.rotation.x, isZombieShamble ? 0.18 + Math.max(0, swing) * 0.25 : Math.max(0, swing) * 0.65, 12, dt);
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, baseBodyRx + (isZombieShamble ? 0.10 : 0.04), 10, dt);
      u.bodyGroup.position.y = damp(u.bodyGroup.position.y, baseBodyY + (isZombieShamble ? Math.abs(Math.sin(phase * 0.5)) * 0.035 : 0), 10, dt);
      if (u.torsoGroup) u.torsoGroup.rotation.z = damp(u.torsoGroup.rotation.z, baseTilt + swing * (isZombieShamble ? 0.12 : 0.06), 10, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -1.25 + swing * 0.18, 10, dt);
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -1.25 - swing * 0.18, 10, dt);
      this.mesh.position.y = this.type === 'hunter' ? Math.abs(Math.sin(this.animTime * 6)) * 0.22 : damp(this.mesh.position.y, 0, 12, dt);
    } else if (this.state === ZOMBIE_STATE.WINDUP) {
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, baseBodyRx - 0.16, 14, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -2.35, 14, dt);
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -2.45, 14, dt);
    } else if (this.state === ZOMBIE_STATE.LUNGE) {
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, baseBodyRx + 0.24, 18, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -1.65, 18, dt);
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -1.65, 18, dt);
    } else if (this.state === ZOMBIE_STATE.DAMAGED) {
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, u.isCrawler ? baseBodyRx - 0.12 : -0.34, 18, dt);
    } else if (this.state === ZOMBIE_STATE.FALLDOWN) {
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, -Math.PI / 2.15, 10, dt);
      u.bodyGroup.position.y = damp(u.bodyGroup.position.y, 0.20, 10, dt);
    } else {
      const sway = Math.sin(this.animTime * 1.8);
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, baseBodyRx + 0.06, 8, dt);
      u.bodyGroup.position.y = damp(u.bodyGroup.position.y, baseBodyY, 8, dt);
      if (u.torsoGroup) u.torsoGroup.rotation.z = damp(u.torsoGroup.rotation.z, baseTilt + sway * 0.05, 6, dt);
      if (u.leftArmPivot) u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -0.35 + sway * 0.1, 8, dt);
      if (u.rightArmPivot) u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -0.35 - sway * 0.1, 8, dt);
      if (u.leftLegPivot) u.leftLegPivot.rotation.x = damp(u.leftLegPivot.rotation.x, 0, 8, dt);
      if (u.rightLegPivot) u.rightLegPivot.rotation.x = damp(u.rightLegPivot.rotation.x, 0, 8, dt);
      this.mesh.position.y = damp(this.mesh.position.y, 0, 12, dt);
    }

    this.mesh.position.x = this.x;
    this.mesh.position.z = this.z;
    this.mesh.rotation.y = this.angle;
  }

  alert() {
    if (this.state === ZOMBIE_STATE.DEAD) return;
    this.alerted = true;
    if (this.state === ZOMBIE_STATE.IDLE) {
      this.state = ZOMBIE_STATE.CHASE;
    }
  }

  _applyDeadPose() {
    const u = this.mesh.userData;
    this.deathProg = 1;
    u.bodyGroup.rotation.x = -Math.PI / 2;
    u.bodyGroup.rotation.z = 0;
    u.bodyGroup.position.y = 0.14;
    if (u.bloodPool) {
      u.bloodPool.visible = true;
      u.bloodPool.scale.setScalar(1);
    }
  }

  takeDamage(amount, knockbackDir, isHeavy = false, isHeadshot = false, audio, resolveCollision = null) {
    if (this.state === ZOMBIE_STATE.DEAD) return false;
    this.hp -= amount;
    this.alerted = true;
    this.flinchAmt = 1.0;

    const pushDist = isHeavy ? 0.52 : 0.16;
    const rawX = this.x + (knockbackDir?.x || 0) * pushDist;
    const rawZ = this.z + (knockbackDir?.z || 0) * pushDist;
    if (resolveCollision) {
      const clamped = resolveCollision(rawX, rawZ, this.radius);
      this.x = clamped.x;
      this.z = clamped.z;
    } else {
      this.x = rawX;
      this.z = rawZ;
    }
    this.mesh.position.x = this.x;
    this.mesh.position.z = this.z;

    if (this.hp <= 0) {
      this.hp = 0;
      this.state = ZOMBIE_STATE.DEAD;
      this.deathProg = 0.05;
      // Classic RE1 Headshot Pop!
      if (isHeadshot && this.type !== 'boss_tyrant' && this.mesh.userData.head) {
        this.headPopped = true;
        this.mesh.userData.head.visible = false;
      }
      if (this.mesh.userData.bloodPool) {
        this.mesh.userData.bloodPool.visible = true;
        this.mesh.userData.bloodPool.scale.setScalar(0.18);
      }
      audio?.playZombie('die');
      return true;
    }

    if (isHeavy && this.type !== 'boss_tyrant' && this.type !== 'hunter') {
      this.state = ZOMBIE_STATE.FALLDOWN;
      this.stateTimer = 1.35;
    } else {
      this.state = ZOMBIE_STATE.DAMAGED;
      this.stateTimer = this.type === 'boss_tyrant' ? 0.22 : this.type === 'hunter' ? 0.30 : 0.44;
    }
    audio?.playZombie(this.type === 'boss_tyrant' ? 'boss' : this.type === 'hunter' ? 'hunter' : 'groan');
    return false;
  }

  update(dt, playerPos, resolveCollision, onHitPlayer, audio, allEnemies = []) {
    const u = this.mesh.userData;

    // Smooth death fall animation even after entering DEAD
    if (this.state === ZOMBIE_STATE.DEAD) {
      if (this.deathProg < 1) {
        this.deathProg = Math.min(1, this.deathProg + dt * 2.35);
        const ease = 1 - Math.pow(1 - this.deathProg, 3);
        const startRx = u.isCrawler ? (Math.PI / 2 - 0.18) : 0;
        const targetRx = u.isCrawler ? (Math.PI / 2 - 0.04) : -Math.PI / 2;
        u.bodyGroup.rotation.x = startRx + (targetRx - startRx) * ease;
        u.bodyGroup.position.y = (u.isCrawler ? 0.26 : 0) + (0.14 - (u.isCrawler ? 0.26 : 0)) * ease;
        if (u.leftArmPivot) u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -0.3, 8, dt);
        if (u.rightArmPivot) u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -0.2, 8, dt);
        if (u.bloodPool) {
          u.bloodPool.visible = true;
          u.bloodPool.scale.setScalar(0.2 + 0.8 * ease);
        }
        this.mesh.position.y = damp(this.mesh.position.y, 0, 14, dt);
      }
      return;
    }

    this.animTime += dt;
    if (this.attackCooldown > 0) this.attackCooldown -= dt;
    if (this.flinchAmt > 0) this.flinchAmt = Math.max(0, this.flinchAmt - dt * 3.5);

    // Resolve target: supports single playerPos OR co-op { targets: [...] } (nearest living player!)
    let targetPos = playerPos;
    let targetId = 'local';
    if (playerPos && Array.isArray(playerPos.targets)) {
      let best = null;
      let bestD = Infinity;
      for (const t of playerPos.targets) {
        if (!t || t.alive === false) continue;
        const td = Math.hypot(t.x - this.x, t.z - this.z);
        if (td < bestD) { bestD = td; best = t; }
      }
      if (!best) {
        // No living targets in room: stay/return to idle sway
        const baseBodyRx = u.isCrawler ? (Math.PI / 2 - 0.18) : 0;
        const baseBodyY = u.isCrawler ? 0.26 : 0;
        u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, baseBodyRx + 0.06, 8, dt);
        u.bodyGroup.position.y = damp(u.bodyGroup.position.y, baseBodyY, 8, dt);
        return;
      }
      targetPos = best;
      targetId = best.id || 'local';
    }

    const dx = targetPos.x - this.x;
    const dz = targetPos.z - this.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    const targetAngle = Math.atan2(dx, dz);

    this.groanTimer -= dt;
    if (this.groanTimer <= 0 && dist < 7.8) {
      audio?.playZombie(this.type === 'boss_tyrant' ? 'boss' : this.type === 'hunter' ? 'hunter' : 'groan');
      this.groanTimer = this.type === 'hunter' ? 2.4 + Math.random() * 2.2 : 3.2 + Math.random() * 3.8;
    }

    const baseBodyRx = u.isCrawler ? (Math.PI / 2 - 0.18) : 0;
    const baseBodyY = u.isCrawler ? 0.26 : 0;
    const baseTilt = u.shoulderTilt || 0;

    // 1. HIT FLINCH (DAMAGED)
    if (this.state === ZOMBIE_STATE.DAMAGED) {
      this.stateTimer -= dt;
      const targetRx = u.isCrawler ? baseBodyRx - 0.12 : -0.34;
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, targetRx, 18, dt);
      u.bodyGroup.rotation.z = damp(u.bodyGroup.rotation.z, baseTilt * 1.8, 16, dt);
      if (u.leftArmPivot) u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -0.55, 14, dt);
      if (u.rightArmPivot) u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -0.55, 14, dt);
      if (this.stateTimer <= 0) {
        this.state = ZOMBIE_STATE.CHASE;
      }
      this.mesh.position.set(this.x, damp(this.mesh.position.y, 0, 14, dt), this.z);
      return;
    }

    // 2. HEAVY KNOCKDOWN (FALLDOWN)
    if (this.state === ZOMBIE_STATE.FALLDOWN) {
      this.stateTimer -= dt;
      const rising = this.stateTimer < 0.42;
      const targetRx = rising ? baseBodyRx - 0.45 : -Math.PI / 2.15;
      const targetY = rising ? baseBodyY + 0.08 : 0.20;
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, targetRx, rising ? 7 : 12, dt);
      u.bodyGroup.position.y = damp(u.bodyGroup.position.y, targetY, rising ? 7 : 12, dt);
      if (this.stateTimer <= 0) {
        u.bodyGroup.rotation.x = baseBodyRx;
        u.bodyGroup.position.y = baseBodyY;
        this.state = ZOMBIE_STATE.CHASE;
      }
      this.mesh.position.set(this.x, 0, this.z);
      return;
    }

    // 3. IDLE (sight cone + proximity + gunshot wake-up)
    if (this.state === ZOMBIE_STATE.IDLE) {
      const sway = Math.sin(this.animTime * 1.8);
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, baseBodyRx + 0.06, 8, dt);
      u.bodyGroup.position.y = damp(u.bodyGroup.position.y, baseBodyY, 8, dt);
      if (u.torsoGroup) u.torsoGroup.rotation.z = damp(u.torsoGroup.rotation.z, baseTilt + sway * 0.05, 6, dt);
      if (u.leftArmPivot) u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -0.35 + sway * 0.1, 8, dt);
      if (u.rightArmPivot) u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -0.35 - sway * 0.1, 8, dt);
      if (u.leftElbow) u.leftElbow.rotation.x = damp(u.leftElbow.rotation.x, -0.35, 8, dt);
      if (u.rightElbow) u.rightElbow.rotation.x = damp(u.rightElbow.rotation.x, -0.35, 8, dt);
      if (u.leftLegPivot) u.leftLegPivot.rotation.x = damp(u.leftLegPivot.rotation.x, 0, 8, dt);
      if (u.rightLegPivot) u.rightLegPivot.rotation.x = damp(u.rightLegPivot.rotation.x, 0, 8, dt);

      // Sight cone in front + close-range hearing
      const fx = Math.sin(this.angle);
      const fz = Math.cos(this.angle);
      const facingDot = (dx * fx + dz * fz) / dist;
      const inSight = dist < this.detectRange && facingDot > -0.15;
      const heardClose = dist < this.detectRange * 0.58;

      if (this.alerted || inSight || heardClose) {
        this.state = ZOMBIE_STATE.CHASE;
        audio?.playZombie(this.type === 'boss_tyrant' ? 'boss' : this.type === 'hunter' ? 'hunter' : 'groan');
      }
    }
    // 4. CHASE (shamble with dragging foot, swaying torso, reaching arms, soft separation)
    else if (this.state === ZOMBIE_STATE.CHASE) {
      let diff = targetAngle - this.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.angle += Math.sign(diff) * Math.min(Math.abs(diff), dt * (this.type === 'hunter' ? 4.8 : 3.0));

      const step = this.speed * dt;
      let nx = this.x + Math.sin(this.angle) * step;
      let nz = this.z + Math.cos(this.angle) * step;

      // Soft separation so zombies don't walk through each other
      for (const other of allEnemies) {
        if (other === this || other.state === ZOMBIE_STATE.DEAD) continue;
        const sx = nx - other.x;
        const sz = nz - other.z;
        const d = Math.hypot(sx, sz);
        const minSep = (this.radius + (other.radius || 0.36)) * 1.08;
        if (d > 0.0001 && d < minSep) {
          const push = (minSep - d) * Math.min(1, dt * 6.5);
          nx += (sx / d) * push;
          nz += (sz / d) * push;
        }
      }

      const next = resolveCollision(nx, nz, this.radius);
      this.x = next.x;
      this.z = next.z;

      const strideFreq = this.type === 'hunter' ? 9.5 : this.type === 'boss_tyrant' ? 6.2 : 4.4;
      const phase = this.animTime * strideFreq;
      const swing = Math.sin(phase);

      // Dragging foot: left leg takes full stride, right leg drags asymmetrically
      const isZombieShamble = this.type === 'zombie' || this.type === 'security_zombie';
      const targetLLeg = isZombieShamble ? swing * 0.56 : swing * 0.52;
      const targetRLeg = isZombieShamble ? (-swing * 0.28 + 0.14) : (-swing * 0.52);
      u.leftLegPivot.rotation.x = damp(u.leftLegPivot.rotation.x, targetLLeg, 12, dt);
      u.rightLegPivot.rotation.x = damp(u.rightLegPivot.rotation.x, targetRLeg, 12, dt);

      if (u.leftKnee) {
        u.leftKnee.rotation.x = damp(u.leftKnee.rotation.x, Math.max(0, -swing) * 0.65, 12, dt);
      }
      if (u.rightKnee) {
        u.rightKnee.rotation.x = damp(u.rightKnee.rotation.x, isZombieShamble ? 0.18 + Math.max(0, swing) * 0.25 : Math.max(0, swing) * 0.65, 12, dt);
      }

      // Swaying hunched torso
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, baseBodyRx + (isZombieShamble ? 0.10 : 0.04), 10, dt);
      u.bodyGroup.position.y = damp(u.bodyGroup.position.y, baseBodyY + (isZombieShamble ? Math.abs(Math.sin(phase * 0.5)) * 0.035 : 0), 10, dt);
      if (u.torsoGroup) {
        u.torsoGroup.rotation.z = damp(u.torsoGroup.rotation.z, baseTilt + swing * (isZombieShamble ? 0.12 : 0.06), 10, dt);
      }

      // Reaching arms extend forward further when closing in on the player
      const reach = Math.max(0, Math.min(1, 1 - (dist - 1.1) / 3.6));
      const baseArmRaise = -0.92 - reach * 0.62;
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, baseArmRaise + swing * 0.18, 10, dt);
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, baseArmRaise - swing * 0.18, 10, dt);
      if (u.leftElbow) u.leftElbow.rotation.x = damp(u.leftElbow.rotation.x, -0.45 + reach * 0.25, 10, dt);
      if (u.rightElbow) u.rightElbow.rotation.x = damp(u.rightElbow.rotation.x, -0.45 + reach * 0.25, 10, dt);

      if (this.type === 'hunter') {
        this.mesh.position.y = Math.abs(Math.sin(this.animTime * 6)) * 0.22;
      } else {
        this.mesh.position.y = damp(this.mesh.position.y, 0, 12, dt);
      }

      if (dist < this.lungeRange && this.attackCooldown <= 0) {
        this.state = ZOMBIE_STATE.WINDUP;
        this.stateTimer = this.windupDuration;
        this.lungeHitDone = false;
        audio?.playZombie(this.type === 'boss_tyrant' ? 'boss' : this.type === 'hunter' ? 'hunter' : 'groan');
      }
    }
    // 5. READABLE ATTACK WIND-UP (telegraphs strike so player can dodge!)
    else if (this.state === ZOMBIE_STATE.WINDUP) {
      this.stateTimer -= dt;
      // Gently face player during early wind-up
      let diff = targetAngle - this.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.angle += Math.sign(diff) * Math.min(Math.abs(diff), dt * 4.5);

      // Cock torso back & lift arms high as readable telegraph
      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, baseBodyRx - 0.16, 14, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -2.35, 14, dt);
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -2.45, 14, dt);
      if (u.leftElbow) u.leftElbow.rotation.x = damp(u.leftElbow.rotation.x, -0.65, 14, dt);
      if (u.rightElbow) u.rightElbow.rotation.x = damp(u.rightElbow.rotation.x, -0.65, 14, dt);

      if (this.stateTimer <= 0) {
        this.state = ZOMBIE_STATE.LUNGE;
        this.stateTimer = 0.36;
        this.attackCooldown = this.type === 'hunter' ? 1.15 : this.type === 'boss_tyrant' ? 1.3 : 1.55;
        this.lungeHitDone = false;
      }
    }
    // 6. ATTACK LUNGE
    else if (this.state === ZOMBIE_STATE.LUNGE) {
      this.stateTimer -= dt;

      // Forward strike motion (respects walls)
      const lungeSpd = this.type === 'hunter' ? 3.2 : 1.35;
      const next = resolveCollision(
        this.x + Math.sin(this.angle) * lungeSpd * dt,
        this.z + Math.cos(this.angle) * lungeSpd * dt,
        this.radius
      );
      this.x = next.x;
      this.z = next.z;

      u.bodyGroup.rotation.x = damp(u.bodyGroup.rotation.x, baseBodyRx + 0.24, 18, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -1.65, 18, dt);
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -1.65, 18, dt);
      if (u.leftElbow) u.leftElbow.rotation.x = damp(u.leftElbow.rotation.x, -0.15, 16, dt);
      if (u.rightElbow) u.rightElbow.rotation.x = damp(u.rightElbow.rotation.x, -0.15, 16, dt);

      if (this.type === 'hunter') {
        this.mesh.position.y = Math.sin(Math.max(0, this.stateTimer / 0.36) * Math.PI) * 0.55;
      }

      // Deal damage once at strike moment if player is still in range (can be dodged!)
      if (!this.lungeHitDone && this.stateTimer <= 0.30) {
        this.lungeHitDone = true;
        const strikeDist = Math.hypot(targetPos.x - this.x, targetPos.z - this.z);
        if (strikeDist < this.lungeRange + 0.38) {
          audio?.playZombie(this.type === 'hunter' ? 'hunter' : 'bite');
          onHitPlayer(this.damage, this.name, targetId);
        }
      }

      if (this.stateTimer <= 0) {
        this.mesh.position.y = 0;
        u.bodyGroup.rotation.x = baseBodyRx;
        this.state = ZOMBIE_STATE.CHASE;
      }
    }

    this.mesh.position.x = this.x;
    this.mesh.position.z = this.z;
    this.mesh.rotation.y = this.angle;
  }
}
