/**
 * ZombieAI.js — Two-level Resident Evil 1–3 Enemy State Machine
 * Supports 5 enemy types:
 *  - zombie (classic RE1 shamble, lunge, falldown, headshot pop)
 *  - security_zombie (armored mall guard)
 *  - crawler (low-profile ankle grabber)
 *  - hunter ("İskele Avcısı" — fast leaping slash like RE1/RE3 Hunter!)
 *  - boss_tyrant ("T-LİMAN" — towering mutated Security Chief Boss!)
 */

export const ZOMBIE_STATE = {
  IDLE: 'IDLE',
  CHASE: 'CHASE',
  LUNGE: 'LUNGE',
  DAMAGED: 'DAMAGED',
  FALLDOWN: 'FALLDOWN',
  DEAD: 'DEAD'
};

const ENEMY_CONFIG = {
  zombie:          { hp: 80,  speed: 0.94, lungeRange: 1.15, detectRange: 6.4, damage: 22, name: 'AVM Zombisi' },
  security_zombie: { hp: 130, speed: 1.08, lungeRange: 1.25, detectRange: 7.0, damage: 28, name: 'Güvenlik Zombisi' },
  crawler:         { hp: 58,  speed: 1.26, lungeRange: 1.08, detectRange: 5.8, damage: 18, name: 'Sürünen Zombi' },
  hunter:          { hp: 165, speed: 2.15, lungeRange: 1.65, detectRange: 8.5, damage: 32, name: 'İskele Avcısı (Hunter)' },
  boss_tyrant:     { hp: 420, speed: 1.62, lungeRange: 1.78, detectRange: 9.8, damage: 36, name: 'T-LİMAN (Mutant Şef)' }
};

export class EnemyActor {
  constructor(def, mesh, isDead = false) {
    this.id = def.id;
    this.type = def.type || 'zombie';
    const cfg = ENEMY_CONFIG[this.type] || ENEMY_CONFIG.zombie;

    this.maxHp = cfg.hp;
    this.hp = isDead ? 0 : cfg.hp;
    this.speed = cfg.speed;
    this.lungeRange = cfg.lungeRange;
    this.detectRange = cfg.detectRange;
    this.damage = cfg.damage;
    this.name = cfg.name;

    this.mesh = mesh;
    this.x = def.x;
    this.z = def.z;
    this.angle = def.angle || 0;

    this.state = isDead ? ZOMBIE_STATE.DEAD : ZOMBIE_STATE.IDLE;
    this.stateTimer = 0;
    this.attackCooldown = 0;
    this.groanTimer = 1.4 + Math.random() * 3.2;
    this.animTime = Math.random() * 10;

    this.mesh.position.set(this.x, 0, this.z);
    this.mesh.rotation.y = this.angle;

    if (isDead) this._applyDeadPose();
  }

  _applyDeadPose() {
    const u = this.mesh.userData;
    u.bodyGroup.rotation.x = -Math.PI / 2;
    u.bodyGroup.position.y = 0.16;
    u.bloodPool.visible = true;
  }

  takeDamage(amount, knockbackDir, isHeavy = false, isHeadshot = false, audio) {
    if (this.state === ZOMBIE_STATE.DEAD) return false;
    this.hp -= amount;
    this.x += knockbackDir.x * (isHeavy ? 0.52 : 0.16);
    this.z += knockbackDir.z * (isHeavy ? 0.52 : 0.16);

    if (this.hp <= 0) {
      this.hp = 0;
      this.state = ZOMBIE_STATE.DEAD;
      // Classic RE1 Headshot Pop!
      if (isHeadshot && this.type !== 'boss_tyrant' && this.mesh.userData.head) {
        this.mesh.userData.head.visible = false;
      }
      this._applyDeadPose();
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

  update(dt, playerPos, resolveCollision, onHitPlayer, audio) {
    if (this.state === ZOMBIE_STATE.DEAD) return;

    this.animTime += dt;
    if (this.attackCooldown > 0) this.attackCooldown -= dt;

    const dx = playerPos.x - this.x;
    const dz = playerPos.z - this.z;
    const dist = Math.hypot(dx, dz);
    const targetAngle = Math.atan2(dx, dz);

    this.groanTimer -= dt;
    if (this.groanTimer <= 0 && dist < 7.8) {
      audio?.playZombie(this.type === 'boss_tyrant' ? 'boss' : this.type === 'hunter' ? 'hunter' : 'groan');
      this.groanTimer = this.type === 'hunter' ? 2.4 + Math.random() * 2.2 : 3.2 + Math.random() * 3.8;
    }

    const u = this.mesh.userData;

    if (this.state === ZOMBIE_STATE.DAMAGED) {
      this.stateTimer -= dt;
      u.bodyGroup.rotation.x = u.isCrawler ? (Math.PI / 2 - 0.18) : -0.25;
      if (this.stateTimer <= 0) {
        u.bodyGroup.rotation.x = u.isCrawler ? (Math.PI / 2 - 0.18) : 0;
        this.state = ZOMBIE_STATE.CHASE;
      }
      this.mesh.position.set(this.x, 0, this.z);
      return;
    }

    if (this.state === ZOMBIE_STATE.FALLDOWN) {
      this.stateTimer -= dt;
      u.bodyGroup.rotation.x = -Math.PI / 2.2;
      u.bodyGroup.position.y = 0.22;
      if (this.stateTimer <= 0) {
        u.bodyGroup.rotation.x = u.isCrawler ? (Math.PI / 2 - 0.18) : 0;
        u.bodyGroup.position.y = u.isCrawler ? 0.26 : 0;
        this.state = ZOMBIE_STATE.CHASE;
      }
      this.mesh.position.set(this.x, 0, this.z);
      return;
    }

    if (this.state === ZOMBIE_STATE.IDLE) {
      u.leftArmPivot.rotation.x = -0.35 + Math.sin(this.animTime * 2) * 0.1;
      u.rightArmPivot.rotation.x = -0.35 - Math.sin(this.animTime * 2) * 0.1;
      if (dist < this.detectRange) {
        this.state = ZOMBIE_STATE.CHASE;
        audio?.playZombie(this.type === 'boss_tyrant' ? 'boss' : this.type === 'hunter' ? 'hunter' : 'groan');
      }
    } else if (this.state === ZOMBIE_STATE.CHASE) {
      let diff = targetAngle - this.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.angle += Math.sign(diff) * Math.min(Math.abs(diff), dt * (this.type === 'hunter' ? 4.8 : 2.9));

      const step = this.speed * dt;
      const next = resolveCollision(
        this.x + Math.sin(this.angle) * step,
        this.z + Math.cos(this.angle) * step,
        this.type === 'boss_tyrant' ? 0.54 : 0.36
      );
      this.x = next.x;
      this.z = next.z;

      const strideFreq = this.type === 'hunter' ? 9.5 : this.type === 'boss_tyrant' ? 6.5 : 4.6;
      const swing = Math.sin(this.animTime * strideFreq);
      u.leftLegPivot.rotation.x = swing * 0.5;
      u.rightLegPivot.rotation.x = -swing * 0.5;
      u.leftArmPivot.rotation.x = -1.25 + swing * 0.2;
      u.rightArmPivot.rotation.x = -1.25 - swing * 0.2;

      if (this.type === 'hunter') {
        // Hunter bounding hop while chasing
        this.mesh.position.y = Math.abs(Math.sin(this.animTime * 6)) * 0.22;
      }

      if (dist < this.lungeRange && this.attackCooldown <= 0) {
        this.state = ZOMBIE_STATE.LUNGE;
        this.stateTimer = 0.45;
        this.attackCooldown = this.type === 'hunter' ? 1.15 : this.type === 'boss_tyrant' ? 1.3 : 1.55;
        audio?.playZombie(this.type === 'hunter' ? 'hunter' : 'bite');
        onHitPlayer(this.damage, this.name);
      }
    } else if (this.state === ZOMBIE_STATE.LUNGE) {
      this.stateTimer -= dt;
      u.leftArmPivot.rotation.x = -1.85;
      u.rightArmPivot.rotation.x = -1.85;
      if (this.type === 'hunter') {
        this.mesh.position.y = Math.sin((this.stateTimer / 0.45) * Math.PI) * 0.55;
      }
      if (this.stateTimer <= 0) {
        this.mesh.position.y = 0;
        this.state = ZOMBIE_STATE.CHASE;
      }
    }

    this.mesh.position.x = this.x;
    this.mesh.position.z = this.z;
    this.mesh.rotation.y = this.angle;
  }
}
