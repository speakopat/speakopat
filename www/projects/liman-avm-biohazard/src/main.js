/**
 * main.js — BIOHAZARD: LİMAN AVM 2026 — Bandırma (RE1–RE3 Engine)
 * Full features:
 *  - 5 Floors (-2, -1, 0, 1, 2) & 14 Interconnected Bandırma Liman AVM Rooms
 *  - Custom User 3D Character Model (with real cropped face texture & matching outfit!)
 *  - RE1–RE3 Tank Controls + 3-Tier Aim Pitch (Up/Straight/Down) + RE3 Quick Dodge (E) + Manual Reload (R) + 180° Quick Turn (Q)
 *  - Injured Limping Animation (HP < 35%), Headshot Pop, 5 Enemy Types (including Hunter & T-LİMAN Boss)
 *  - Cinematic Intro & In-Game Cutscenes (CutsceneSystem)
 *  - Automatic Checkpoint System + Classic RE1 Manual Save (Kayıt Şeridi)
 */
import * as THREE from 'three';
import { CHARACTERS } from './data/characters.js';
import { ITEMS, FILES } from './data/items.js';
import { ROOMS } from './data/rooms.js';
import { AudioSystem } from './engine/AudioSystem.js';
import { createPlayerModel, setPlayerWeaponVisual, createEnemyModel, createPickupModel } from './engine/Models3D.js';
import { EnemyActor, ZOMBIE_STATE } from './engine/ZombieAI.js';
import { DoorTransition } from './engine/DoorTransition.js';
import { CutsceneSystem } from './engine/CutsceneSystem.js';
import { InventoryUI } from './ui/InventoryUI.js';

const SAVE_KEY = 'bandirma_liman_re1_save_v2';
const CHECKPOINT_KEY = 'bandirma_liman_re1_checkpoint_v2';

class LimanREGame {
  constructor() {
    this.audio = new AudioSystem();
    this.keys = {};
    this.mouseRightDown = false;
    this.paused = true;
    this.inGameplay = false;
    this.debugOverlay = false;

    this.charDef = CHARACTERS.kerem;
    this.currentRoom = ROOMS.R00_ATRIUM;
    this.activeCamIdx = 0;

    this.state = this._createFreshState('kerem');

    this.playerMesh = null;
    this.enemies = [];
    this.pickupMeshes = [];
    this.roomLights = [];
    this.bloodParticles = [];
    this.rainDrops = Array.from({ length: 80 }, () => ({
      x: Math.random() * 640,
      y: Math.random() * 480,
      len: 10 + Math.random() * 14,
      spd: 420 + Math.random() * 240
    }));

    this.player = {
      x: 0,
      z: 2.2,
      angle: Math.PI,
      isAiming: false,
      aimPitch: 0, // -1 down (crawlers), 0 straight, +1 up (headshots)
      fireCooldown: 0,
      muzzleTimer: 0,
      recoilTimer: 0,
      dodgeTimer: 0,
      dodgeCooldown: 0,
      dodgeDirX: 0,
      dodgeDirZ: 0,
      stepTimer: 0,
      animTime: 0,
      hurtFlash: 0
    };

    this.messageQueue = [];
    this.radioTimer = 0;
    this.checkpointToastTimer = 0;
    this.lastTime = performance.now();

    this._initThree();
    this._initUI();
    this._bindInputs();
    this._initTouchControls();

    requestAnimationFrame((t) => this._loop(t));
  }

  _createFreshState(charId) {
    const ch = CHARACTERS[charId];
    return {
      charId,
      hp: ch.maxHp,
      roomId: 'R00_ATRIUM',
      playerPos: { x: 0, z: 2.2, angle: Math.PI },
      inventory: ch.startInventory.map((s) => ({ ...s })),
      equippedWeapon: ch.equippedWeapon,
      itemBox: [],
      visitedRooms: ['R00_ATRIUM'],
      collectedItems: {},
      collectedFiles: [],
      unlockedDoors: {},
      deadEnemies: {},
      seenCutscenes: {},
      flags: {
        shotgunUnlocked: false,
        generatorPower: false,
        bossDefeated: false
      },
      stats: {
        playTimeSec: 0,
        kills: 0,
        saves: 0
      }
    };
  }

  _initThree() {
    this.canvas = document.getElementById('webgl-canvas');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: false });
    this.renderer.setSize(640, 480, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.BasicShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(46, 640 / 480, 0.1, 60);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 24),
      new THREE.ShadowMaterial({ opacity: 0.54 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    this.ambientLight = new THREE.AmbientLight(0x404a58, 1.38);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight(0xdbe8ff, 0.92);
    this.dirLight.position.set(2, 8, 4);
    this.dirLight.castShadow = true;
    this.scene.add(this.dirLight);

    this.fxCanvas = document.getElementById('bg-fx-canvas');
    this.fxCtx = this.fxCanvas.getContext('2d');
    this.debugCanvas = document.getElementById('debug-canvas');
    this.debugCtx = this.debugCanvas.getContext('2d');
  }

  _initUI() {
    this.doorTransition = new DoorTransition(
      document.getElementById('door-overlay'),
      document.getElementById('door-canvas'),
      document.getElementById('door-caption'),
      this.audio
    );
    this.cutscene = new CutsceneSystem(this);
    this.inventoryUI = new InventoryUI(this);

    this._refreshTitleButtons();

    document.querySelectorAll('#title-menu .re-menu-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.audio.init();
        this.audio.playUI('confirm');
        const act = btn.dataset.action;
        if (act === 'new') {
          document.getElementById('title-screen').classList.add('hidden');
          document.getElementById('char-select-screen').classList.remove('hidden');
        } else if (act === 'checkpoint') {
          this.loadFromStorage(CHECKPOINT_KEY, 'Son Checkpoint yüklendi.');
        } else if (act === 'load') {
          this.loadFromStorage(SAVE_KEY, 'Kayıt Defteri yüklendi.');
        } else if (act === 'controls') {
          document.getElementById('title-screen').classList.add('hidden');
          document.getElementById('controls-screen').classList.remove('hidden');
        }
      });
    });

    document.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.audio.init();
        this.audio.playUI('confirm');
        this.startNewGame(btn.dataset.pick);
      });
    });

    document.getElementById('char-back-btn').addEventListener('click', () => {
      this.audio.playUI('cancel');
      document.getElementById('char-select-screen').classList.add('hidden');
      document.getElementById('title-screen').classList.remove('hidden');
    });

    document.getElementById('controls-back-btn').addEventListener('click', () => {
      this.audio.playUI('cancel');
      document.getElementById('controls-screen').classList.add('hidden');
      document.getElementById('title-screen').classList.remove('hidden');
    });

    document.getElementById('death-checkpoint-btn').addEventListener('click', () => {
      if (localStorage.getItem(CHECKPOINT_KEY)) this.loadFromStorage(CHECKPOINT_KEY, 'Son Checkpoint\'ten devam ediliyor.');
      else this.startNewGame(this.state.charId);
    });
    document.getElementById('death-load-btn').addEventListener('click', () => {
      if (localStorage.getItem(SAVE_KEY)) this.loadFromStorage(SAVE_KEY, 'Manuel kayıttan devam ediliyor.');
      else this.startNewGame(this.state.charId);
    });
    document.getElementById('death-title-btn').addEventListener('click', () => this.returnToTitle());
    document.getElementById('ending-title-btn').addEventListener('click', () => this.returnToTitle());
  }

  _refreshTitleButtons() {
    document.getElementById('btn-load-game').disabled = !localStorage.getItem(SAVE_KEY);
    document.getElementById('btn-load-checkpoint').disabled = !localStorage.getItem(CHECKPOINT_KEY);
  }

  _bindInputs() {
    window.addEventListener('keydown', (e) => {
      const code = e.code;
      this.keys[code] = true;

      // Cutscene controls
      if (this.cutscene.active) {
        if (code === 'Space' || code === 'Enter' || code === 'KeyC') {
          e.preventDefault();
          this.cutscene.advance();
        } else if (code === 'Escape') {
          e.preventDefault();
          this.cutscene.finish();
        }
        return;
      }

      if (!this.inGameplay) return;

      if (!document.getElementById('message-box').classList.contains('hidden')) {
        if (code === 'KeyC' || code === 'Space' || code === 'Enter') {
          e.preventDefault();
          this.dismissMessage();
        }
        return;
      }

      if (code === 'Escape') {
        if (this.inventoryUI.isOpen()) { this.inventoryUI.close(); return; }
        if (!document.getElementById('puzzle-screen').classList.contains('hidden')) {
          document.getElementById('puzzle-screen').classList.add('hidden');
          this.paused = false;
          return;
        }
        if (!document.getElementById('itembox-screen').classList.contains('hidden')) {
          document.getElementById('itembox-screen').classList.add('hidden');
          this.paused = false;
          return;
        }
      }

      if (code === 'KeyZ' || code === 'Tab' || code === 'KeyI') {
        e.preventDefault();
        if (this.inventoryUI.isOpen()) this.inventoryUI.close();
        else if (!this.paused) this.inventoryUI.open('items');
        return;
      }

      if (code === 'KeyM') {
        if (this.inventoryUI.isOpen()) this.inventoryUI.close();
        else if (!this.paused) this.inventoryUI.open('map');
        return;
      }

      if (code === 'F8') {
        e.preventDefault();
        this.debugOverlay = !this.debugOverlay;
        this.audio.playUI('tick');
        return;
      }

      if (code === 'KeyF') {
        this.toggleFullscreen();
        return;
      }

      if (this.paused || this.doorTransition.active) return;

      // 180-degree Quick Turn (Q)
      if (code === 'KeyQ') {
        this.player.angle += Math.PI;
        return;
      }

      // RE3 Quick Dodge (E)
      if (code === 'KeyE') {
        this.tryDodge();
        return;
      }

      // Manual Reload (R)
      if (code === 'KeyR') {
        this.manualReload();
        return;
      }

      // Action / Fire
      if (code === 'KeyC' || code === 'Space' || code === 'Enter') {
        e.preventDefault();
        if (this.player.isAiming) this.fireWeapon();
        else this.tryInteract();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    const frame = document.getElementById('game-frame');
    frame.addEventListener('contextmenu', (e) => e.preventDefault());
    frame.addEventListener('mousedown', (e) => {
      if (this.cutscene.active) { this.cutscene.advance(); return; }
      if (!this.inGameplay || this.paused || this.doorTransition.active) return;
      if (e.button === 2) this.mouseRightDown = true;
      if (e.button === 0) {
        if (!document.getElementById('message-box').classList.contains('hidden')) {
          this.dismissMessage();
        } else if (this.player.isAiming) {
          this.fireWeapon();
        }
      }
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 2) this.mouseRightDown = false;
    });
  }

  _initTouchControls() {
    this.touchEnabled = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    this.touchAimToggle = false;

    const tcEl = document.getElementById('touch-controls');
    const toggleBtn = document.getElementById('touch-toggle-btn');
    const fsBtn = document.getElementById('fullscreen-btn');
    const aimBtn = document.getElementById('tc-aim-btn');

    fsBtn.addEventListener('click', () => this.toggleFullscreen());
    document.addEventListener('fullscreenchange', () => {
      fsBtn.textContent = document.fullscreenElement ? '✕' : '⛶';
    });

    const syncVisibility = () => {
      const show = this.touchEnabled && this.inGameplay && !this.paused && !this.cutscene.active && !this.doorTransition.active;
      tcEl.classList.toggle('hidden', !show);
    };
    this._syncTouchVisibility = syncVisibility;

    toggleBtn.addEventListener('click', () => {
      this.touchEnabled = !this.touchEnabled;
      this.audio.init();
      this.audio.playUI('tick');
      syncVisibility();
    });

    // Auto-enable on first touch anywhere
    window.addEventListener('touchstart', () => {
      if (!this.touchEnabled) {
        this.touchEnabled = true;
        syncVisibility();
      }
    }, { once: true, passive: true });

    // Hold buttons (D-Pad & Run)
    tcEl.querySelectorAll('[data-hold]').forEach((btn) => {
      const code = btn.dataset.hold;
      const down = (e) => {
        e.preventDefault();
        this.audio.init();
        this.keys[code] = true;
        btn.classList.add('pressed');
      };
      const up = (e) => {
        e.preventDefault();
        this.keys[code] = false;
        btn.classList.remove('pressed');
      };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', up);
    });

    // Tap buttons (Action/Fire, Dodge, 180°, Reload, Inventory, Map)
    tcEl.querySelectorAll('[data-tap]').forEach((btn) => {
      const code = btn.dataset.tap;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.audio.init();
        if (!document.getElementById('message-box').classList.contains('hidden')) {
          if (code === 'KeyC') this.dismissMessage();
          return;
        }
        if (code === 'KeyZ') {
          if (this.inventoryUI.isOpen()) this.inventoryUI.close();
          else if (!this.paused) this.inventoryUI.open('items');
        } else if (code === 'KeyM') {
          if (this.inventoryUI.isOpen()) this.inventoryUI.close();
          else if (!this.paused) this.inventoryUI.open('map');
        } else if (code === 'KeyR') {
          this.manualReload();
        } else if (code === 'KeyQ') {
          this.player.angle += Math.PI;
        } else if (code === 'KeyE') {
          this.tryDodge();
        } else if (code === 'KeyC') {
          if (this.player.isAiming) this.fireWeapon();
          else this.tryInteract();
        }
      });
    });

    // Aim button (tap to toggle aim cleanly on touchscreens!)
    aimBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.audio.init();
      this.touchAimToggle = !this.touchAimToggle;
      aimBtn.classList.toggle('active', this.touchAimToggle);
      this.audio.playUI('tick');
    });
  }

  toggleFullscreen() {
    const el = document.getElementById('viewport-outer');
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  }

  startNewGame(charId) {
    this.charDef = CHARACTERS[charId];
    this.state = this._createFreshState(charId);
    document.getElementById('char-select-screen').classList.add('hidden');
    document.getElementById('death-screen').classList.add('hidden');
    document.getElementById('ending-screen').classList.add('hidden');
    document.getElementById('hud-top').classList.remove('hidden');

    this._rebuildPlayerMesh();
    this.inGameplay = true;

    // Play full RE1-RE3 Cinematic Intro Cutscene!
    this.cutscene.play('intro', () => {
      this.paused = false;
      this.loadRoom('R00_ATRIUM', this.state.playerPos, false);
      this.saveCheckpoint();
      this.showRadio('Önce Danışma masasına bak, ardından MediaMarkt koridorundan B1 Güvenlik Odası\'na ulaş!');
    });
  }

  saveCheckpoint() {
    this.state.roomId = this.currentRoom.id;
    this.state.playerPos = { x: this.player.x, z: this.player.z, angle: this.player.angle };
    localStorage.setItem(CHECKPOINT_KEY, JSON.stringify(this.state));
    this._refreshTitleButtons();

    const toast = document.getElementById('checkpoint-toast');
    toast.classList.remove('hidden');
    this.checkpointToastTimer = 2.6;
  }

  loadFromStorage(key, msg) {
    const raw = localStorage.getItem(key);
    if (!raw) return;
    try {
      const data = JSON.parse(raw);
      this.state = data;
      this.charDef = CHARACTERS[data.charId] || CHARACTERS.kerem;
      document.getElementById('title-screen').classList.add('hidden');
      document.getElementById('death-screen').classList.add('hidden');
      document.getElementById('hud-top').classList.remove('hidden');

      this._rebuildPlayerMesh();
      this.inGameplay = true;
      this.paused = false;
      this.loadRoom(this.state.roomId, this.state.playerPos, false);
      this.showMessage(msg);
    } catch {
      this.startNewGame('kerem');
    }
  }

  saveGame() {
    const ribbonIdx = this.state.inventory.findIndex((s) => s.id === 'ink_ribbon');
    if (ribbonIdx === -1) {
      this.audio.playUI('cancel');
      this.showMessage('Manuel kayıt için envanterinde "Kayıt Şeridi" olmalı. (Otomatik Checkpoint sistemi ayrıca aktiftir.)');
      return;
    }
    this.consumeSlot(ribbonIdx, 1);
    this.state.roomId = this.currentRoom.id;
    this.state.playerPos = { x: this.player.x, z: this.player.z, angle: this.player.angle };
    this.state.stats.saves++;
    localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
    this._refreshTitleButtons();
    this.audio.playUI('save');
    this.showMessage(`Kayıt Defteri'ne kaydedildi! (Toplam Manuel Kayıt: ${this.state.stats.saves})`);
  }

  returnToTitle() {
    this.inGameplay = false;
    this.paused = true;
    this.audio.stopAmbient();
    document.getElementById('hud-top').classList.add('hidden');
    document.getElementById('hud-aim-status').classList.add('hidden');
    document.getElementById('boss-hud').classList.add('hidden');
    document.getElementById('death-screen').classList.add('hidden');
    document.getElementById('ending-screen').classList.add('hidden');
    document.getElementById('title-screen').classList.remove('hidden');
    this._refreshTitleButtons();
  }

  _rebuildPlayerMesh() {
    if (this.playerMesh) this.scene.remove(this.playerMesh);
    this.playerMesh = createPlayerModel(this.charDef);
    this.scene.add(this.playerMesh);
    this.syncWeaponVisual();
  }

  syncWeaponVisual() {
    setPlayerWeaponVisual(this.playerMesh, this.state.equippedWeapon);
  }

  loadRoom(roomId, spawn, allowCheckpoint = true) {
    const prevFloor = this.currentRoom?.floor;
    const room = ROOMS[roomId];
    if (!room) return;
    this.currentRoom = room;
    this.state.roomId = roomId;
    const firstVisit = !this.state.visitedRooms.includes(roomId);
    if (firstVisit) this.state.visitedRooms.push(roomId);

    document.getElementById('room-bg-img').src = room.bg;
    document.getElementById('hud-floor').textContent = room.floorName;
    document.getElementById('hud-room-name').textContent = room.name;

    this.audio.setAmbient(room.ambient);

    this.enemies.forEach((e) => this.scene.remove(e.mesh));
    this.enemies = [];
    this.pickupMeshes.forEach((p) => this.scene.remove(p.mesh));
    this.pickupMeshes = [];
    this.roomLights.forEach((l) => this.scene.remove(l));
    this.roomLights = [];

    this.ambientLight.color.setHex(room.ambientColor || 0x384455);
    for (const l of room.lights || []) {
      const pt = new THREE.PointLight(l.color, l.intensity, 12);
      pt.position.set(l.pos[0], l.pos[1], l.pos[2]);
      this.scene.add(pt);
      this.roomLights.push(pt);
    }

    for (const item of room.items || []) {
      if (this.state.collectedItems[item.id]) continue;
      const def = ITEMS[item.itemId];
      if (!def) continue;
      const mesh = createPickupModel(def);
      mesh.position.set(item.x, 0, item.z);
      this.scene.add(mesh);
      this.pickupMeshes.push({ def: item, itemDef: def, mesh });
    }

    for (const eDef of room.enemies || []) {
      const isDead = !!this.state.deadEnemies[eDef.id];
      const mesh = createEnemyModel(eDef.type);
      this.scene.add(mesh);
      this.enemies.push(new EnemyActor(eDef, mesh, isDead));
    }

    const boss = this.enemies.find((e) => e.type === 'boss_tyrant' && e.state !== ZOMBIE_STATE.DEAD);
    document.getElementById('boss-hud').classList.toggle('hidden', !boss);
    if (boss) this._updateBossBar(boss);

    this.player.x = spawn.x;
    this.player.z = spawn.z;
    this.player.angle = spawn.angle ?? Math.PI;
    this.playerMesh.position.set(this.player.x, 0, this.player.z);
    this.playerMesh.rotation.y = this.player.angle;
    this._setCamera(0);

    // Automatic Checkpoint on floor transition, Safe Room entry, or Boss Arena entry
    if (allowCheckpoint && (prevFloor !== room.floor || room.isSafeRoom || room.id === 'R09_TERAS')) {
      this.saveCheckpoint();
    }

    // Trigger scripted room cutscene once!
    if (room.onEnterCutscene && !this.state.seenCutscenes[room.onEnterCutscene]) {
      this.state.seenCutscenes[room.onEnterCutscene] = true;
      this.cutscene.play(room.onEnterCutscene, () => {
        this.audio.setAmbient(room.ambient);
      });
    }
  }

  _setCamera(idx) {
    const camDef = this.currentRoom.cameras[idx] || this.currentRoom.cameras[0];
    this.activeCamIdx = idx;
    this.camera.fov = camDef.fov || 46;
    this.camera.position.set(camDef.eye[0], camDef.eye[1], camDef.eye[2]);
    this.camera.lookAt(camDef.lookAt[0], camDef.lookAt[1], camDef.lookAt[2]);
    this.camera.updateProjectionMatrix();
  }

  _checkCamSwitchZones() {
    for (const z of this.currentRoom.camSwitchZones || []) {
      if (
        z.from === this.activeCamIdx &&
        this.player.x >= z.minX && this.player.x <= z.maxX &&
        this.player.z >= z.minZ && this.player.z <= z.maxZ
      ) {
        this._setCamera(z.to);
        break;
      }
    }
  }

  _resolveCollision(nx, nz, radius = 0.34) {
    const b = this.currentRoom.walkBounds;
    let x = Math.max(b.minX + radius, Math.min(b.maxX - radius, nx));
    let z = Math.max(b.minZ + radius, Math.min(b.maxZ - radius, nz));

    for (const ob of this.currentRoom.obstacles || []) {
      const cx = Math.max(ob.minX, Math.min(x, ob.maxX));
      const cz = Math.max(ob.minZ, Math.min(z, ob.maxZ));
      const dx = x - cx;
      const dz = z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        const d = Math.sqrt(d2) || 0.001;
        x = cx + (dx / d) * radius;
        z = cz + (dz / d) * radius;
      }
    }
    return { x, z };
  }

  // ==================== RE3 DODGE & MANUAL RELOAD ====================
  tryDodge() {
    const p = this.player;
    if (p.dodgeCooldown > 0 || p.dodgeTimer > 0) return;
    p.dodgeTimer = 0.28;
    p.dodgeCooldown = 1.15;
    // Step backward-right like RE3 Nemesis quick-step
    const backAng = p.angle + Math.PI + 0.35;
    p.dodgeDirX = Math.sin(backAng);
    p.dodgeDirZ = Math.cos(backAng);
    this.audio.playUI('dodge');
  }

  manualReload() {
    const wId = this.state.equippedWeapon;
    if (!wId) return;
    const wDef = ITEMS[wId];
    if (!wDef.ammoType) return;
    const wSlot = this.state.inventory.find((s) => s.id === wId);
    const aIdx = this.state.inventory.findIndex((s) => s.id === wDef.ammoType);
    if (!wSlot || aIdx === -1 || wSlot.qty >= wDef.maxClip) return;
    const aSlot = this.state.inventory[aIdx];
    const load = Math.min(wDef.maxClip - wSlot.qty, aSlot.qty);
    wSlot.qty += load;
    aSlot.qty -= load;
    if (aSlot.qty <= 0) this.state.inventory.splice(aIdx, 1);
    this.audio.playUI('reload');
    this.showRadio(`${wDef.name} şarjörü dolduruldu (${wSlot.qty}/${wDef.maxClip}).`);
  }

  // ==================== INVENTORY HELPERS ====================
  addItem(itemId, qty = 1) {
    const def = ITEMS[itemId];
    if (!def) return false;
    if (def.type === 'ammo' || def.type === 'save') {
      const existing = this.state.inventory.find((s) => s.id === itemId);
      if (existing) { existing.qty += qty; return true; }
    }
    if (this.state.inventory.length >= this.charDef.slots) return false;
    this.state.inventory.push({ id: itemId, qty });
    return true;
  }

  hasItem(itemId) {
    return this.state.inventory.some((s) => s.id === itemId);
  }

  consumeSlot(idx, count = 1) {
    const slot = this.state.inventory[idx];
    if (!slot) return;
    slot.qty -= count;
    if (slot.qty <= 0) {
      if (this.state.equippedWeapon === slot.id) {
        this.state.equippedWeapon = null;
        this.syncWeaponVisual();
      }
      this.state.inventory.splice(idx, 1);
    }
  }

  // ==================== INTERACTION & DOORS ====================
  _findNearestInteractable() {
    let best = null;
    let bestDist = Infinity;

    for (const p of this.pickupMeshes) {
      const d = Math.hypot(p.def.x - this.player.x, p.def.z - this.player.z);
      if (d < 1.18 && d < bestDist) {
        bestDist = d;
        best = { kind: 'pickup', obj: p, label: `Al: ${p.itemDef.name}` };
      }
    }
    for (const hs of this.currentRoom.hotspots || []) {
      const d = Math.hypot(hs.x - this.player.x, hs.z - this.player.z);
      if (d < (hs.radius || 1.2) && d < bestDist) {
        bestDist = d;
        best = { kind: 'hotspot', obj: hs, label: hs.label };
      }
    }
    for (const door of this.currentRoom.doors || []) {
      const d = Math.hypot(door.x - this.player.x, door.z - this.player.z);
      if (d < (door.radius || 1.2) && d < bestDist) {
        bestDist = d;
        best = { kind: 'door', obj: door, label: `Kapı: ${door.label}` };
      }
    }
    return best;
  }

  tryInteract() {
    const target = this._findNearestInteractable();
    if (!target) return;

    if (target.kind === 'pickup') {
      const p = target.obj;
      if (this.addItem(p.def.itemId, p.def.qty)) {
        this.state.collectedItems[p.def.id] = true;
        this.scene.remove(p.mesh);
        this.pickupMeshes = this.pickupMeshes.filter((x) => x !== p);
        this.audio.playUI('pickup');
        if (p.itemDef.type === 'key' || p.itemDef.type === 'weapon') this.saveCheckpoint();
        this.showMessage(`"${p.itemDef.name}"${p.def.qty > 1 ? ` (x${p.def.qty})` : ''} envanterine eklendi.`);
      } else {
        this.audio.playUI('cancel');
        this.showMessage('Envanterin dolu! (Güvenli Odalardaki Emanet Dolabı\'na eşya bırakabilirsin.)');
      }
      return;
    }

    if (target.kind === 'hotspot') {
      const hs = target.obj;
      if (hs.type === 'examine') {
        this.audio.playUI('tick');
        this.showMessage(hs.msg);
      } else if (hs.type === 'file') {
        if (!this.state.collectedFiles.includes(hs.fileId)) {
          this.state.collectedFiles.push(hs.fileId);
        }
        this.audio.playUI('pickup');
        const f = FILES[hs.fileId];
        this.showMessage(`${hs.msg}\n\n[${f.title}] — Envanter (Z) -> Dosyalar sekmesinden tamamını okuyabilirsin.`);
      } else if (hs.type === 'save_point') {
        this.saveGame();
      } else if (hs.type === 'item_box') {
        this.inventoryUI.openItemBox();
      } else if (hs.type === 'puzzle_keypad') {
        this.inventoryUI.openKeypadPuzzle();
      } else if (hs.type === 'puzzle_generator') {
        this.inventoryUI.openGeneratorPuzzle();
      } else if (hs.type === 'escape_gate') {
        const bossAlive = this.enemies.some((e) => e.type === 'boss_tyrant' && e.state !== ZOMBIE_STATE.DEAD);
        if (bossAlive) {
          this.audio.playDoor('locked');
          this.showMessage('T-LİMAN Mutant Güvenlik Şefi yolu kesiyor! Önce onu etkisiz hale getirmelisin!');
        } else {
          this.triggerEnding();
        }
      }
      return;
    }

    if (target.kind === 'door') {
      const door = target.obj;
      if (door.unopenable) {
        this.audio.playDoor('locked');
        this.showMessage(door.lockedMsg);
        return;
      }
      if (door.requiresFlag && !this.state.flags[door.requiresFlag]) {
        this.audio.playDoor('locked');
        this.showMessage(door.noPowerMsg || door.lockedMsg);
        return;
      }
      if (door.keyId && !this.state.unlockedDoors[door.id]) {
        if (this.hasItem(door.keyId)) {
          this.state.unlockedDoors[door.id] = true;
          this.audio.playUI('pickup');
          this.saveCheckpoint();
          this.showMessage(door.unlockMsg || 'Kapının kilidi açıldı!');
          return;
        } else {
          this.audio.playDoor('locked');
          this.showMessage(door.lockedMsg);
          return;
        }
      }
      this.doorTransition.play(door.doorType, door.label, () => {
        this.loadRoom(door.targetRoom, door.spawn, true);
      });
    }
  }

  // ==================== COMBAT ====================
  fireWeapon() {
    if (this.player.fireCooldown > 0) return;
    const wId = this.state.equippedWeapon;
    if (!wId) { this.showMessage('Kuşanılı silah yok! Envanterden (Z) bir silah kuşan.'); return; }

    const wDef = ITEMS[wId];
    const wSlot = this.state.inventory.find((s) => s.id === wId);
    if (!wSlot) return;

    if (wDef.ammoType && wSlot.qty <= 0) {
      this.audio.playWeapon('empty');
      this.manualReload();
      this.player.fireCooldown = 0.35;
      return;
    }

    if (wDef.ammoType) wSlot.qty--;
    this.player.fireCooldown = wDef.fireRate;
    this.player.muzzleTimer = wId === 'knife' ? 0 : 0.08;
    this.player.recoilTimer = wId === 'magnum' ? 0.24 : wId === 'shotgun' ? 0.20 : 0.10;
    this.audio.playWeapon(wId);

    const fx = Math.sin(this.player.angle);
    const fz = Math.cos(this.player.angle);

    for (const enemy of this.enemies) {
      if (enemy.state === ZOMBIE_STATE.DEAD) continue;
      const dx = enemy.x - this.player.x;
      const dz = enemy.z - this.player.z;
      const dist = Math.hypot(dx, dz);
      if (dist > wDef.range) continue;

      // Aim Down (-1) bonus vs Crawlers; Aim Up (+1) bonus for Headshots!
      if (enemy.type === 'crawler' && this.player.aimPitch === 1) continue;

      const dot = (dx * fx + dz * fz) / (dist || 1);
      if (dot > (1 - wDef.spread)) {
        const isHeadshot =
          (wDef.headshotGuaranteed) ||
          (this.player.aimPitch === 1 && (wId === 'shotgun' || Math.random() < 0.38));

        let dmg = wDef.damage * this.charDef.damageMult;
        if (wId === 'shotgun' && dist < 3.4) dmg *= 1.35;
        if (isHeadshot) dmg *= 1.85;
        if (enemy.type === 'crawler' && this.player.aimPitch === -1) dmg *= 1.4;

        const killed = enemy.takeDamage(dmg, { x: fx, z: fz }, !!wDef.knockback, isHeadshot, this.audio);
        this._spawnBlood(enemy.x, enemy.z, isHeadshot ? 12 : 6);

        if (enemy.type === 'boss_tyrant') this._updateBossBar(enemy);
        if (killed) {
          this.state.deadEnemies[enemy.id] = true;
          this.state.stats.kills++;
          if (enemy.type === 'boss_tyrant') {
            this.state.flags.bossDefeated = true;
            document.getElementById('boss-hud').classList.add('hidden');
            this.saveCheckpoint();
            this.showMessage('T-LİMAN YERE SERİLDİ! Sol duvardaki ACİL TAHLİYE MERDİVENİ\'nden Bandırma Liman AVM\'den kaç!');
          }
        }
        if (wId !== 'shotgun') break;
      }
    }
  }

  _spawnBlood(x, z, count = 6) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.08, 0.08),
        new THREE.MeshBasicMaterial({ color: 0xa60c14 })
      );
      m.position.set(x, 1.0 + Math.random() * 0.45, z);
      this.scene.add(m);
      this.bloodParticles.push({
        mesh: m,
        vx: (Math.random() - 0.5) * 2.5,
        vy: 1.3 + Math.random() * 1.6,
        vz: (Math.random() - 0.5) * 2.5,
        life: 0.48
      });
    }
  }

  _updateBossBar(boss) {
    const pct = Math.max(0, (boss.hp / boss.maxHp) * 100);
    document.getElementById('boss-bar-fill').style.width = `${pct}%`;
  }

  _onPlayerHit(damage, attackerName) {
    // Invulnerable during RE3 Quick Dodge!
    if (this.player.dodgeTimer > 0) {
      this.showRadio('⚡ RE3 HIZLI KAÇIŞ! Saldırıdan sıyrıldın!');
      return;
    }
    this.state.hp -= damage;
    this.player.hurtFlash = 0.65;
    document.getElementById('damage-vignette').style.opacity = '0.9';
    if (this.state.hp <= 0) {
      this.state.hp = 0;
      this.inGameplay = false;
      this.paused = true;
      this.audio.stopAmbient();
      document.getElementById('death-screen').classList.remove('hidden');
    } else {
      this.showRadio(`${attackerName} saldırdı! Kalan sağlık: ${Math.ceil(this.state.hp)} HP`);
    }
  }

  // ==================== MESSAGES & ENDING ====================
  showMessage(text) {
    this.messageQueue.push(text);
    this._displayNextMessage();
  }

  _displayNextMessage() {
    const box = document.getElementById('message-box');
    if (!box.classList.contains('hidden')) return;
    const msg = this.messageQueue.shift();
    if (!msg) return;
    document.getElementById('message-text').textContent = msg;
    box.classList.remove('hidden');
  }

  dismissMessage() {
    document.getElementById('message-box').classList.add('hidden');
    this.audio.playUI('tick');
    if (this.messageQueue.length > 0) this._displayNextMessage();
  }

  showRadio(text) {
    document.getElementById('radio-text').textContent = text;
    document.getElementById('radio-box').classList.remove('hidden');
    this.radioTimer = 5.5;
  }

  triggerEnding() {
    this.inGameplay = false;
    this.paused = true;
    this.audio.setAmbient('ending');
    document.getElementById('hud-top').classList.add('hidden');
    document.getElementById('hud-aim-status').classList.add('hidden');

    const mins = Math.floor(this.state.stats.playTimeSec / 60);
    const secs = Math.floor(this.state.stats.playTimeSec % 60);
    const rank =
      mins < 18 && this.state.stats.saves <= 3 ? 'S' :
      mins < 30 ? 'A' :
      mins < 45 ? 'B' : 'C';

    document.getElementById('ending-story').textContent = this.charDef.endingText;
    document.getElementById('ending-stats').innerHTML = `
      KARAKTER: ${this.charDef.name}<br/>
      TAMAMLAMA SÜRESİ: ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}<br/>
      ETKİSİZ HALE GETİRİLEN DÜŞMAN: ${this.state.stats.kills}<br/>
      MANUEL KAYIT: ${this.state.stats.saves}  |  BULUNAN LORE DOSYASI: ${this.state.collectedFiles.length} / 8
    `;
    document.getElementById('ending-rank').textContent = `RANK ${rank}`;
    document.getElementById('ending-screen').classList.remove('hidden');
  }

  // ==================== MAIN LOOP ====================
  _loop(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    if (this.inventoryUI.isOpen()) this.inventoryUI.updateECG(dt);
    this._syncTouchVisibility?.();

    if (this.checkpointToastTimer > 0) {
      this.checkpointToastTimer -= dt;
      if (this.checkpointToastTimer <= 0) document.getElementById('checkpoint-toast').classList.add('hidden');
    }

    if (this.inGameplay && !this.paused && !this.doorTransition.active && !this.cutscene.active) {
      const msgOpen = !document.getElementById('message-box').classList.contains('hidden');
      if (!msgOpen) {
        this.state.stats.playTimeSec += dt;
        this._updatePlayer(dt);
        this._updateEnemies(dt);
      }
      this._updatePickupsAndParticles(dt);
      this._updateFX(dt);
      if (this.debugOverlay) this._drawDebugOverlay();
      else this.debugCtx.clearRect(0, 0, 640, 480);

      this.renderer.render(this.scene, this.camera);
    }

    if (this.radioTimer > 0) {
      this.radioTimer -= dt;
      if (this.radioTimer <= 0) document.getElementById('radio-box').classList.add('hidden');
    }

    requestAnimationFrame((t) => this._loop(t));
  }

  _updatePlayer(dt) {
    const p = this.player;
    if (p.fireCooldown > 0) p.fireCooldown -= dt;
    if (p.muzzleTimer > 0) p.muzzleTimer -= dt;
    if (p.recoilTimer > 0) p.recoilTimer -= dt;
    if (p.dodgeCooldown > 0) p.dodgeCooldown -= dt;
    if (p.hurtFlash > 0) {
      p.hurtFlash -= dt;
      document.getElementById('damage-vignette').style.opacity = String(Math.max(0, p.hurtFlash));
    }

    const u = this.playerMesh.userData;

    // RE3 Dodge motion
    if (p.dodgeTimer > 0) {
      p.dodgeTimer -= dt;
      const next = this._resolveCollision(p.x + p.dodgeDirX * 5.6 * dt, p.z + p.dodgeDirZ * 5.6 * dt, 0.34);
      p.x = next.x; p.z = next.z;
      u.bodyPivot.rotation.x = -0.32;
      this.playerMesh.position.set(p.x, 0, p.z);
      return;
    } else {
      u.bodyPivot.rotation.x = 0;
    }

    p.isAiming = !!(this.keys['KeyX'] || this.mouseRightDown || this.touchAimToggle);

    // 3-Tier RE1-RE3 Aim Pitch (W=Up, S=Down, Neutral=Straight)
    if (p.isAiming) {
      if (this.keys['KeyW'] || this.keys['ArrowUp']) p.aimPitch = 1;
      else if (this.keys['KeyS'] || this.keys['ArrowDown']) p.aimPitch = -1;
      else p.aimPitch = 0;

      // Auto-lock to nearest living enemy
      let closest = null;
      let bestD = 9.0;
      for (const e of this.enemies) {
        if (e.state === ZOMBIE_STATE.DEAD) continue;
        const d = Math.hypot(e.x - p.x, e.z - p.z);
        if (d < bestD) { bestD = d; closest = e; }
      }
      if (closest) {
        const targetAng = Math.atan2(closest.x - p.x, closest.z - p.z);
        let diff = targetAng - p.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        p.angle += diff * Math.min(1, dt * 11);
      }
    } else {
      p.aimPitch = 0;
    }

    // Tank Controls Rotation
    const turnSpeed = 2.65;
    if (this.keys['ArrowLeft'] || this.keys['KeyA']) p.angle += turnSpeed * dt;
    if (this.keys['ArrowRight'] || this.keys['KeyD']) p.angle -= turnSpeed * dt;

    let moveDir = 0;
    if (!p.isAiming) {
      if (this.keys['ArrowUp'] || this.keys['KeyW']) moveDir = 1;
      else if (this.keys['ArrowDown'] || this.keys['KeyS']) moveDir = -0.58;
    }

    const injured = (this.state.hp / this.charDef.maxHp) < 0.35;
    const isRunning = moveDir > 0 && !!(this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.keys['KeyV']);
    const spd = (isRunning ? this.charDef.runSpeed : this.charDef.walkSpeed) * (injured ? 0.78 : 1.0);

    if (moveDir !== 0) {
      const next = this._resolveCollision(
        p.x + Math.sin(p.angle) * moveDir * spd * dt,
        p.z + Math.cos(p.angle) * moveDir * spd * dt,
        0.34
      );
      p.x = next.x;
      p.z = next.z;
      p.animTime += dt * (isRunning ? 10.5 : 6.2);
      p.stepTimer -= dt;
      if (p.stepTimer <= 0) {
        this.audio.playFootstep(this.currentRoom.surface);
        p.stepTimer = isRunning ? 0.29 : 0.47;
      }
      this._checkCamSwitchZones();
    }

    // Articulated PS1/RE3 Character Animation
    this.playerMesh.position.set(p.x, 0, p.z);
    this.playerMesh.rotation.y = p.angle;

    const swing = moveDir !== 0 ? Math.sin(p.animTime) * (isRunning ? 0.68 : 0.44) : 0;
    u.leftLegPivot.rotation.x = swing;
    u.rightLegPivot.rotation.x = -swing;
    u.leftKnee.rotation.x = moveDir !== 0 ? Math.max(0, -swing) * 0.75 : 0;
    u.rightKnee.rotation.x = moveDir !== 0 ? Math.max(0, swing) * 0.75 : 0;

    // Injured limp torso tilt & clutching side when DANGER!
    u.torsoGroup.rotation.z = injured ? 0.14 + Math.sin(p.animTime) * 0.06 : 0;
    u.torsoGroup.rotation.x = isRunning ? 0.14 : injured ? 0.12 : 0;

    if (p.isAiming) {
      const pitchOff = p.aimPitch === 1 ? -0.34 : p.aimPitch === -1 ? 0.38 : 0;
      const recoilOff = p.recoilTimer > 0 ? -0.22 : 0;
      u.rightArmPivot.rotation.x = -Math.PI / 2 + pitchOff + recoilOff;
      u.leftArmPivot.rotation.x = -Math.PI / 2.2 + pitchOff;
      u.rightElbow.rotation.x = 0;
      u.leftElbow.rotation.x = -0.3;
      u.aimLine.visible = this.state.equippedWeapon !== 'knife';
    } else {
      u.rightArmPivot.rotation.x = -swing * 0.55;
      u.leftArmPivot.rotation.x = injured ? -0.45 : swing * 0.55;
      u.rightElbow.rotation.x = -0.25;
      u.leftElbow.rotation.x = injured ? -0.85 : -0.25;
      u.aimLine.visible = false;
    }
    u.muzzleFlash.visible = p.muzzleTimer > 0;

    // Aim HUD
    const aimHud = document.getElementById('hud-aim-status');
    if (p.isAiming && this.state.equippedWeapon) {
      const wDef = ITEMS[this.state.equippedWeapon];
      const wSlot = this.state.inventory.find((s) => s.id === this.state.equippedWeapon);
      document.getElementById('aim-pitch-tag').textContent =
        p.aimPitch === 1 ? 'YUKARI ▲' : p.aimPitch === -1 ? 'AŞAĞI ▼' : 'DÜZ •';
      document.getElementById('aim-weapon-name').textContent = wDef.name;
      document.getElementById('aim-ammo-count').textContent = wDef.ammoType ? (wSlot?.qty ?? 0) : '∞';
      aimHud.classList.remove('hidden');
    } else {
      aimHud.classList.add('hidden');
    }

    const near = this._findNearestInteractable();
    const promptEl = document.getElementById('interact-prompt');
    if (near && !p.isAiming) {
      document.getElementById('interact-label').textContent = near.label;
      promptEl.classList.remove('hidden');
    } else {
      promptEl.classList.add('hidden');
    }
  }

  _updateEnemies(dt) {
    for (const enemy of this.enemies) {
      enemy.update(
        dt,
        this.player,
        (nx, nz, r) => this._resolveCollision(nx, nz, r),
        (dmg, name) => this._onPlayerHit(dmg, name),
        this.audio
      );
    }
  }

  _updatePickupsAndParticles(dt) {
    const t = performance.now() * 0.003;
    for (const p of this.pickupMeshes) {
      p.mesh.userData.box.rotation.y = t;
      p.mesh.userData.box.position.y = 0.36 + Math.sin(t * 2) * 0.05;
    }

    for (let i = this.bloodParticles.length - 1; i >= 0; i--) {
      const bp = this.bloodParticles[i];
      bp.life -= dt;
      bp.vy -= 5.5 * dt;
      bp.mesh.position.x += bp.vx * dt;
      bp.mesh.position.y = Math.max(0.03, bp.mesh.position.y + bp.vy * dt);
      bp.mesh.position.z += bp.vz * dt;
      if (bp.life <= 0) {
        this.scene.remove(bp.mesh);
        this.bloodParticles.splice(i, 1);
      }
    }
  }

  _updateFX(dt) {
    const ctx = this.fxCtx;
    ctx.clearRect(0, 0, 640, 480);

    if (this.currentRoom.id === 'R09_TERAS') {
      ctx.strokeStyle = 'rgba(180, 215, 255, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const r of this.rainDrops) {
        r.y += r.spd * dt;
        r.x -= r.spd * 0.18 * dt;
        if (r.y > 480) { r.y = -15; r.x = Math.random() * 680; }
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - 3, r.y + r.len);
      }
      ctx.stroke();
    }
  }

  _drawDebugOverlay() {
    const ctx = this.debugCtx;
    ctx.clearRect(0, 0, 640, 480);

    const project = (x, y, z) => {
      const v = new THREE.Vector3(x, y, z).project(this.camera);
      return { x: (v.x * 0.5 + 0.5) * 640, y: (-v.y * 0.5 + 0.5) * 480 };
    };

    const drawBox = (minX, maxX, minZ, maxZ, color, label) => {
      const pts = [
        project(minX, 0.05, minZ),
        project(maxX, 0.05, minZ),
        project(maxX, 0.05, maxZ),
        project(minX, 0.05, maxZ)
      ];
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      pts.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.stroke();
      if (label) {
        ctx.fillStyle = color;
        ctx.font = '10px Consolas';
        ctx.fillText(label, pts[0].x + 3, pts[0].y - 3);
      }
    };

    const b = this.currentRoom.walkBounds;
    drawBox(b.minX, b.maxX, b.minZ, b.maxZ, '#33dd77', 'WALK_BOUNDS');
    for (const ob of this.currentRoom.obstacles || []) {
      drawBox(ob.minX, ob.maxX, ob.minZ, ob.maxZ, '#ffaa33', ob.label);
    }
    for (const d of this.currentRoom.doors || []) {
      const p = project(d.x, 0.2, d.z);
      ctx.fillStyle = '#ff4455';
      ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillText(d.label, p.x + 7, p.y);
    }
    ctx.fillStyle = '#77eeff';
    ctx.font = '11px Consolas';
    ctx.fillText(`DEBUG [F8] | CAM #${this.activeCamIdx} | POS (${this.player.x.toFixed(2)}, ${this.player.z.toFixed(2)})`, 12, 466);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__LIMAN_RE__ = new LimanREGame();
});
