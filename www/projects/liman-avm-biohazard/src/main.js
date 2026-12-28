/**
 * main.js — BIOHAZARD: LİMAN AVM 2026 — Bandırma (RE1–RE3 Engine)
 * Full features:
 *  - 5 Floors (-2, -1, 0, 1, 2) & 14 Interconnected Bandırma Liman AVM Rooms
 *  - Stylised Semi-Low-Poly 3D Character & Enemy Models with Smooth Blended Animation
 *  - RE1–RE3 Tank Controls (Keyboard) + Floating Screen-Relative Analog Stick & Arc Touch Controls
 *  - Combat Feel: Target Marker, 120ms Fire Buffer, 60ms Hit-Stop, Camera Shake, Blood Puff,
 *    Wall-Respecting Knockback, 0.8s Post-Hit I-Frames, Dodge Cooldown, Low-HP Heartbeat & Limp
 *  - Cinematic Intro & In-Game Cutscenes (CutsceneSystem), Auto Checkpoint + Manual Save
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
import { CoopMenu } from './ui/CoopMenu.js';
import { CoopSession, COOP_SAVE_KEY, COOP_CHECKPOINT_KEY, sanitizeName } from './net/CoopSession.js';

const SAVE_KEY = 'bandirma_liman_re1_save_v2';
const CHECKPOINT_KEY = 'bandirma_liman_re1_checkpoint_v2';

// Cached blood particle geometry & materials (never recreated per shot)
const BLOOD_DROP_GEO = new THREE.SphereGeometry(0.045, 6, 5);
const BLOOD_PUFF_GEO = new THREE.SphereGeometry(0.11, 7, 6);
const BLOOD_DROP_MAT = new THREE.MeshBasicMaterial({ color: 0xa60c14 });
const BLOOD_DARK_MAT = new THREE.MeshBasicMaterial({ color: 0x6b060c });

function damp(cur, target, lambda, dt) {
  return cur + (target - cur) * (1 - Math.exp(-lambda * dt));
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

class LimanREGame {
  constructor() {
    const urlParams = new URLSearchParams(window.location.search);
    this.isSplitChild = urlParams.get('bol') === '1';
    this.splitNo = Number(urlParams.get('no')) || 1;
    this.splitPaused = false;

    this.audio = new AudioSystem();
    if (this.isSplitChild && this.splitNo === 2) {
      this.audio.setMusicMuted(true);
    }

    // Co-op session hook (null in single-player!)
    this.coop = null;
    this.partnerMesh = null;
    this.partnerCharId = null;
    this.partnerWeaponVisual = null;
    this.partnerAnim = { animTime: 0, idleTime: 0 };
    this.reviveHoldTimer = 0;
    this.touchInteractHeld = false;

    this.keys = {};
    this.mouseRightDown = false;
    this.paused = true;
    this.inGameplay = false;
    this.debugOverlay = false;

    this.charDef = CHARACTERS.kerem;
    this.currentRoom = ROOMS.R00_ATRIUM;
    this.activeCamIdx = 0;
    this.camBasePos = new THREE.Vector3();

    this.state = this._createFreshState('kerem');

    this.playerMesh = null;
    this.enemies = [];
    this.pickupMeshes = [];
    this.roomLights = [];
    this.bloodParticles = [];
    this.floatingHits = [];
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
      visualAngle: Math.PI,
      isAiming: false,
      aimPitch: 0, // -1 down (crawlers), 0 straight, +1 up (headshots)
      fireCooldown: 0,
      fireBufferTimer: 0,
      muzzleTimer: 0,
      recoilTimer: 0,
      recoilMax: 0.14,
      dodgeTimer: 0,
      dodgeIFrames: 0,
      dodgeCooldown: 0,
      dodgeDirX: 0,
      dodgeDirZ: 0,
      invulnTimer: 0,
      stepTimer: 0,
      animTime: 0,
      idleTime: 0,
      hurtFlash: 0,
      heartbeatTimer: 0,
      down: false,
      downTimer: 0
    };

    // External analog stick (gamepad / split-screen host)
    this.externalStick = {
      active: false,
      sx: 0,
      sy: 0,
      rawMag: 0,
      magnitude: 0,
      camBasis: { fx: 0, fz: -1, rx: 1, rz: 0 },
      basisLocked: false,
      lockedAngle: 0
    };

    // Combat feel state
    this.hitStopTimer = 0;
    this.shakeTimer = 0;
    this.shakeDuration = 0.12;
    this.shakeIntensity = 0;
    this.aimTarget = null;
    this.manualTargetEnemy = null;
    this.manualAimSuppressTimer = 0;

    // Touch controls state
    this.touchEnabled = false;
    this.touchAimToggle = false;
    this.touchAimHeld = false;
    this.touchFireHeld = false;
    this.touchFireAiming = false;
    this.touchStick = {
      active: false,
      pointerId: null,
      originX: 0,
      originY: 0,
      sx: 0, // normalized screen-right (-1..1)
      sy: 0, // normalized screen-up (-1..1)
      rawMag: 0, // 0..1 before deadzone
      magnitude: 0, // 0..1 after deadzone
      camBasis: { fx: 0, fz: -1, rx: 1, rz: 0 },
      basisLocked: false,
      lockedAngle: 0
    };
    this.touchAimDrag = {
      active: false,
      pointerId: null,
      lastX: 0,
      lastY: 0,
      accumX: 0,
      accumY: 0
    };
    this._touchPointers = {
      aimBtnId: null,
      aimDownAt: 0,
      fireBtnId: null
    };

    this.messageQueue = [];
    this.radioTimer = 0;
    this.checkpointToastTimer = 0;
    this.lastTime = performance.now();

    this._initThree();
    this._initUI();
    this._bindInputs();
    this._initTouchControls();

    if (this.isSplitChild) {
      document.body.classList.add('split-mode');
      window.__LIMAN_COOP__ = {
        key: (code, down) => this.injectKey(code, down),
        ready: true,
        pause: (b) => this.setSplitPaused(b),
        stick: (x, y) => this.setExternalStick(x, y)
      };
      this._bootSplitChild(urlParams);
    }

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
    if (this.isSplitChild) {
      this.renderer.setPixelRatio(1);
    }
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
    if (this.isSplitChild) {
      this.dirLight.shadow.mapSize.set(256, 256);
    }
    this.scene.add(this.dirLight);

    // Subtle neutral back-rim light (no blue tint on Kerem's black denim!)
    this.rimLight = new THREE.DirectionalLight(0xd8d8dc, 0.28);
    this.rimLight.position.set(-2.5, 4.2, -5.0);
    this.scene.add(this.rimLight);

    this.fxCanvas = document.getElementById('bg-fx-canvas');
    this.fxCtx = this.fxCanvas.getContext('2d');
    this.hudFxCanvas = document.getElementById('hud-fx-canvas');
    this.hudFxCtx = this.hudFxCanvas ? this.hudFxCanvas.getContext('2d') : this.fxCtx;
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
    this.coopMenu = new CoopMenu(this, this.isSplitChild);

    this._refreshTitleButtons();

    document.querySelectorAll('#title-menu .re-menu-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.audio.init();
        this.audio.playUI('confirm');
        const act = btn.dataset.action;
        if (act === 'new') {
          document.getElementById('title-screen').classList.add('hidden');
          document.getElementById('char-select-screen').classList.remove('hidden');
        } else if (act === 'coop') {
          this.coopMenu.open();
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
      if (this.coop) {
        if (this.coop.role === 'host') {
          this.restoreCoopCheckpoint();
        }
        return;
      }
      if (localStorage.getItem(CHECKPOINT_KEY)) this.loadFromStorage(CHECKPOINT_KEY, 'Son Checkpoint\'ten devam ediliyor.');
      else this.startNewGame(this.state.charId);
    });
    document.getElementById('death-load-btn').addEventListener('click', () => {
      if (this.coop) return;
      if (localStorage.getItem(SAVE_KEY)) this.loadFromStorage(SAVE_KEY, 'Manuel kayıttan devam ediliyor.');
      else this.startNewGame(this.state.charId);
    });
    document.getElementById('death-title-btn').addEventListener('click', () => this.returnToTitle());
    document.getElementById('ending-title-btn').addEventListener('click', () => this.returnToTitle());

    // Pause screen buttons
    document.getElementById('pause-resume-btn')?.addEventListener('click', () => {
      this.audio.playUI('confirm');
      this._setPauseMenu(false);
    });
    document.getElementById('pause-inv-btn')?.addEventListener('click', () => {
      this._setPauseMenu(false);
      this.inventoryUI.open('items');
    });
    document.getElementById('pause-map-btn')?.addEventListener('click', () => {
      this._setPauseMenu(false);
      this.inventoryUI.open('map');
    });
    document.getElementById('pause-title-btn')?.addEventListener('click', () => {
      this._setPauseMenu(false);
      this.returnToTitle();
    });

    // Tapping message box directly dismisses it (essential on touchscreens!)
    document.getElementById('message-box')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (!document.getElementById('message-box').classList.contains('hidden')) {
        this.dismissMessage();
      }
    });
  }

  _setPauseMenu(open) {
    const el = document.getElementById('pause-screen');
    if (!el) return;
    if (open) {
      this._releaseAllTouchInputs();
      this.paused = true;
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
      this.paused = false;
    }
  }

  _refreshTitleButtons() {
    document.getElementById('btn-load-game').disabled = !localStorage.getItem(SAVE_KEY);
    document.getElementById('btn-load-checkpoint').disabled = !localStorage.getItem(CHECKPOINT_KEY);
  }

  _bindInputs() {
    window.addEventListener('keydown', (e) => {
      if (this.coopMenu?.splitActive) return;
      // Do not intercept typing inside co-op text inputs
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        if (e.code === 'Escape') {
          e.preventDefault();
          this.coopMenu?.handleEscape();
        }
        return;
      }
      this.injectKey(e.code, true, e);
    });

    window.addEventListener('keyup', (e) => {
      if (this.coopMenu?.splitActive) return;
      this.injectKey(e.code, false, e);
    });

    window.addEventListener('blur', () => {
      this.keys = {};
      this.mouseRightDown = false;
      this._releaseAllTouchInputs();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.keys = {};
        this.mouseRightDown = false;
        this._releaseAllTouchInputs();
      }
    });

    const frame = document.getElementById('game-frame');
    frame.addEventListener('contextmenu', (e) => e.preventDefault());
    frame.addEventListener('mousedown', (e) => {
      if (this.cutscene.active) { this.cutscene.advance(); return; }
      if (!this.inGameplay || this.paused || this.doorTransition.active || this.player.down) return;
      if (e.button === 2) this.mouseRightDown = true;
      if (e.button === 0) {
        if (!document.getElementById('message-box').classList.contains('hidden')) {
          this.dismissMessage();
        } else if (this.player.isAiming) {
          this._requestFire();
        }
      }
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 2) this.mouseRightDown = false;
    });
  }

  setSplitPaused(paused) {
    this.splitPaused = !!paused;
    if (this.splitPaused) {
      this.keys = {};
      this._releaseAllTouchInputs();
    }
  }

  setExternalStick(sx, sy) {
    const st = this.externalStick;
    const mag = Math.hypot(sx, sy);
    const clamped = Math.min(1, mag);
    const DEADZONE = 0.12;
    const LOCK_RELEASE_RAD = (25 * Math.PI) / 180;

    if (clamped < DEADZONE) {
      st.active = false;
      st.sx = 0;
      st.sy = 0;
      st.rawMag = 0;
      st.magnitude = 0;
      st.basisLocked = false;
      return;
    }
    if (!st.active) {
      st.active = true;
      st.camBasis = this._getCameraGroundBasis();
      st.basisLocked = false;
    }
    const nx = sx / (mag || 1);
    const ny = sy / (mag || 1);
    st.rawMag = clamped;
    st.sx = nx;
    st.sy = ny;
    st.magnitude = Math.min(1, (clamped - DEADZONE) / (1 - DEADZONE));

    if (st.basisLocked) {
      const curAng = Math.atan2(st.sx, st.sy);
      if (Math.abs(wrapAngle(curAng - st.lockedAngle)) > LOCK_RELEASE_RAD) {
        st.basisLocked = false;
        st.camBasis = this._getCameraGroundBasis();
      }
    }
  }

  injectKey(code, down, origEvent = null) {
    const prev = !!this.keys[code];
    this.keys[code] = !!down;
    if (!down) return;
    const prevent = () => origEvent?.preventDefault?.();

    // Co-op menu Escape handling
    if (code === 'Escape' && this.coopMenu?.activeView) {
      prevent();
      this.coopMenu.handleEscape();
      return;
    }

    // Cutscene controls
    if (this.cutscene.active) {
      if (code === 'Space' || code === 'Enter' || code === 'KeyC') {
        prevent();
        this.cutscene.advance();
      } else if (code === 'Escape') {
        prevent();
        this.cutscene.finish();
      }
      return;
    }

    // Death screen confirm via keyboard/gamepad (host in co-op or single-player)
    if (!document.getElementById('death-screen').classList.contains('hidden')) {
      if (code === 'KeyC' || code === 'Space' || code === 'Enter') {
        prevent();
        document.getElementById('death-checkpoint-btn')?.click();
      }
      return;
    }

    if (!this.inGameplay) return;

    // Quick ping menu selection in co-op (works with 1-4 on desktop AND W/A/S/D + C in split screen!)
    if (this.coop && this.coopMenu?.pingMenuOpen) {
      if (code === 'Digit1' || code === 'Digit2' || code === 'Digit3' || code === 'Digit4') {
        prevent();
        this.coopMenu.sendPing(Number(code.slice(5)) - 1);
        return;
      }
      if (code === 'KeyA' || code === 'ArrowLeft' || code === 'KeyW' || code === 'ArrowUp') {
        prevent();
        this.coopMenu.movePingFocus(-1);
        return;
      }
      if (code === 'KeyD' || code === 'ArrowRight' || code === 'KeyS' || code === 'ArrowDown') {
        prevent();
        this.coopMenu.movePingFocus(1);
        return;
      }
      if (code === 'KeyC' || code === 'Space' || code === 'Enter') {
        prevent();
        this.coopMenu.confirmPingFocus();
        return;
      }
      if (code === 'KeyV' || code === 'Escape') {
        prevent();
        this.coopMenu.togglePingMenu(false);
        return;
      }
    }

    if (!document.getElementById('message-box').classList.contains('hidden')) {
      if (code === 'KeyC' || code === 'Space' || code === 'Enter') {
        prevent();
        this.dismissMessage();
      }
      return;
    }

    // Keyboard / Gamepad navigation inside Inventory, Item Box, and Puzzles
    if (
      this.inventoryUI.isOpen() ||
      !document.getElementById('itembox-screen').classList.contains('hidden') ||
      !document.getElementById('puzzle-screen').classList.contains('hidden')
    ) {
      if (code === 'KeyZ' || code === 'Tab') {
        if (this.inventoryUI.isOpen()) {
          prevent();
          this.inventoryUI.close();
          return;
        }
      }
      if (code === 'KeyM' && this.inventoryUI.isOpen()) {
        prevent();
        this.inventoryUI.close();
        return;
      }
      if (code !== 'Escape' && this.inventoryUI.handleKey(code)) {
        prevent();
        return;
      }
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
      const pauseEl = document.getElementById('pause-screen');
      if (pauseEl && !pauseEl.classList.contains('hidden')) {
        this._setPauseMenu(false);
        return;
      }
      if (!this.paused && !this.doorTransition.active && !this.isSplitChild) {
        this._setPauseMenu(true);
        return;
      }
    }

    if (code === 'KeyZ' || code === 'Tab' || code === 'KeyI') {
      prevent();
      if (this.inventoryUI.isOpen()) this.inventoryUI.close();
      else if (!this.paused && !this.doorTransition.active) {
        this._releaseAllTouchInputs();
        this.inventoryUI.open('items');
      }
      return;
    }

    if (code === 'KeyM') {
      if (this.inventoryUI.isOpen()) this.inventoryUI.close();
      else if (!this.paused && !this.doorTransition.active) {
        this._releaseAllTouchInputs();
        this.inventoryUI.open('map');
      }
      return;
    }

    if (code === 'KeyV' && this.coop && !this.paused && !this.doorTransition.active) {
      if (!prev) {
        prevent();
        this.coopMenu?.togglePingMenu();
      }
      return;
    }

    if (code === 'F8') {
      prevent();
      this.debugOverlay = !this.debugOverlay;
      this.audio.playUI('tick');
      return;
    }

    if (code === 'KeyF' && !this.isSplitChild) {
      this.toggleFullscreen();
      return;
    }

    if (this.paused || this.doorTransition.active || this.splitPaused) return;
    if (this.player.down) return;

    // 180-degree Quick Turn (Q)
    if (code === 'KeyQ' && !prev) {
      this.player.angle += Math.PI;
      return;
    }

    // RE3 Quick Dodge (E)
    if (code === 'KeyE' && !prev) {
      this.tryDodge();
      return;
    }

    // Manual Reload (R)
    if (code === 'KeyR' && !prev) {
      this.manualReload();
      return;
    }

    // Action / Fire (with 120ms fire input buffer!)
    if ((code === 'KeyC' || code === 'Space' || code === 'Enter') && !prev) {
      prevent();
      if (this.player.isAiming) this._requestFire();
      else this.tryInteract();
    }
  }

  _vibrate(ms = 20) {
    if (!this.touchEnabled) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(ms);
      }
    } catch {}
  }

  _getCameraGroundBasis() {
    const fwd = new THREE.Vector3();
    this.camera.getWorldDirection(fwd);
    fwd.y = 0;
    if (fwd.lengthSq() < 1e-6) fwd.set(0, 0, -1);
    fwd.normalize();
    // Screen right on XZ ground plane: forward x (0, 1, 0) = (-fwd.z, 0, fwd.x)
    return { fx: fwd.x, fz: fwd.z, rx: -fwd.z, rz: fwd.x };
  }

  _releaseAllTouchInputs() {
    const st = this.touchStick;
    st.active = false;
    st.pointerId = null;
    st.sx = 0;
    st.sy = 0;
    st.rawMag = 0;
    st.magnitude = 0;
    st.basisLocked = false;

    const base = document.getElementById('tc-stick-base');
    const knob = document.getElementById('tc-stick-knob');
    if (base) {
      base.classList.remove('active', 'running');
      base.style.left = '';
      base.style.top = '';
    }
    if (knob) {
      knob.style.transform = 'translate(0px, 0px)';
    }

    this.touchAimDrag.active = false;
    this.touchAimDrag.pointerId = null;
    this.touchAimDrag.accumX = 0;
    this.touchAimDrag.accumY = 0;

    this.touchAimHeld = false;
    this.touchAimToggle = false;
    this.touchFireHeld = false;
    this.touchFireAiming = false;
    this.touchInteractHeld = false;
    this._touchPointers.aimBtnId = null;
    this._touchPointers.fireBtnId = null;

    document.getElementById('tc-aim-btn')?.classList.remove('active', 'pressed');
    document.getElementById('tc-fire-btn')?.classList.remove('pressed');
    document.getElementById('tc-dodge-btn')?.classList.remove('pressed');
    document.getElementById('tc-interact-btn')?.classList.remove('pressed');
    document.getElementById('tc-reload-btn')?.classList.remove('pressed');
    document.getElementById('tc-turn-btn')?.classList.remove('pressed');
  }

  _initTouchControls() {
    this.touchEnabled = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    this.touchAimToggle = false;

    const tcEl = document.getElementById('touch-controls');
    const toggleBtn = document.getElementById('touch-toggle-btn');
    const fsBtn = document.getElementById('fullscreen-btn');
    const stickZone = document.getElementById('tc-stick-zone');
    const stickBase = document.getElementById('tc-stick-base');
    const stickKnob = document.getElementById('tc-stick-knob');
    const aimDragZone = document.getElementById('tc-aim-drag-zone');
    const aimBtn = document.getElementById('tc-aim-btn');
    const fireBtn = document.getElementById('tc-fire-btn');
    const interactBtn = document.getElementById('tc-interact-btn');
    const dodgeBtn = document.getElementById('tc-dodge-btn');
    const reloadBtn = document.getElementById('tc-reload-btn');
    const turnBtn = document.getElementById('tc-turn-btn');
    const pauseBtn = document.getElementById('tc-pause-btn');

    const safeCapture = (el, id) => {
      try { el.setPointerCapture(id); } catch {}
    };
    const safeRelease = (el, id) => {
      try { if (el.hasPointerCapture?.(id)) el.releasePointerCapture(id); } catch {}
    };

    fsBtn?.addEventListener('click', () => this.toggleFullscreen());
    document.addEventListener('fullscreenchange', () => {
      if (fsBtn) fsBtn.textContent = document.fullscreenElement ? '✕' : '⛶';
    });

    const syncVisibility = () => {
      document.body.classList.toggle('touch-active', !!this.touchEnabled);
      this._syncKeyHintDOM();
      const msgOpen = !document.getElementById('message-box').classList.contains('hidden');
      const show = this.touchEnabled && this.inGameplay && !this.paused && !this.cutscene.active && !this.doorTransition.active && !msgOpen;
      const wasVisible = !tcEl.classList.contains('hidden');
      tcEl.classList.toggle('hidden', !show);
      if (wasVisible && !show) {
        this._releaseAllTouchInputs();
      }
    };
    this._syncTouchVisibility = syncVisibility;
    syncVisibility();

    toggleBtn?.addEventListener('click', () => {
      this.touchEnabled = !this.touchEnabled;
      this.audio.init();
      this.audio.playUI('tick');
      if (!this.touchEnabled) this._releaseAllTouchInputs();
      syncVisibility();
    });

    // Auto-enable on first touch anywhere
    window.addEventListener('touchstart', () => {
      if (!this.touchEnabled) {
        this.touchEnabled = true;
        syncVisibility();
      }
    }, { once: true, passive: true });

    // Top-right pills (ENVANTER, HARİTA, DURAKLAT)
    tcEl.querySelectorAll('[data-tap]').forEach((btn) => {
      const code = btn.dataset.tap;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.audio.init();
        if (code === 'KeyZ') {
          this._releaseAllTouchInputs();
          if (this.inventoryUI.isOpen()) this.inventoryUI.close();
          else if (!this.paused) this.inventoryUI.open('items');
        } else if (code === 'KeyM') {
          this._releaseAllTouchInputs();
          if (this.inventoryUI.isOpen()) this.inventoryUI.close();
          else if (!this.paused) this.inventoryUI.open('map');
        }
      });
    });

    pauseBtn?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.audio.init();
      this.audio.playUI('tick');
      this._setPauseMenu(true);
    });

    // ---- 1. FLOATING ANALOG STICK (left ~40% zone) ----
    const MAX_R = 52;
    const DEADZONE = 0.12;
    const LOCK_RELEASE_RAD = (25 * Math.PI) / 180;

    const updateStickFromEvent = (e) => {
      const st = this.touchStick;
      const dx = e.clientX - st.originX;
      const dy = e.clientY - st.originY;
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(dist, MAX_R);
      const nx = dist > 0.001 ? dx / dist : 0;
      const ny = dist > 0.001 ? dy / dist : 0;
      const rawMag = clamped / MAX_R;

      if (stickKnob) {
        stickKnob.style.transform = `translate(${(nx * clamped).toFixed(1)}px, ${(ny * clamped).toFixed(1)}px)`;
      }
      stickBase?.classList.toggle('running', rawMag > 0.8);

      st.rawMag = rawMag;
      if (rawMag < DEADZONE) {
        st.sx = 0;
        st.sy = 0;
        st.magnitude = 0;
      } else {
        const eff = (rawMag - DEADZONE) / (1 - DEADZONE);
        st.sx = nx;
        st.sy = -ny; // up on screen = +forward
        st.magnitude = Math.min(1, eff);

        // If camera changed while held, keep old camera basis until stick rotates > 25°
        if (st.basisLocked) {
          const curAng = Math.atan2(st.sx, st.sy);
          const delta = Math.abs(wrapAngle(curAng - st.lockedAngle));
          if (delta > LOCK_RELEASE_RAD) {
            st.basisLocked = false;
            st.camBasis = this._getCameraGroundBasis();
          }
        }
      }
    };

    const endStick = (e) => {
      const st = this.touchStick;
      if (!st.active || e.pointerId !== st.pointerId) return;
      safeRelease(stickZone, e.pointerId);
      st.active = false;
      st.pointerId = null;
      st.sx = 0;
      st.sy = 0;
      st.rawMag = 0;
      st.magnitude = 0;
      st.basisLocked = false;
      stickBase?.classList.remove('active', 'running');
      if (stickBase) {
        stickBase.style.left = '';
        stickBase.style.top = '';
      }
      if (stickKnob) stickKnob.style.transform = 'translate(0px, 0px)';
    };

    stickZone?.addEventListener('pointerdown', (e) => {
      if (this.touchStick.active) return;
      e.preventDefault();
      this.audio.init();
      const rect = stickZone.getBoundingClientRect();
      const localX = Math.max(58, Math.min(rect.width - 58, e.clientX - rect.left));
      const localY = Math.max(58, Math.min(rect.height - 58, e.clientY - rect.top));

      const st = this.touchStick;
      st.active = true;
      st.pointerId = e.pointerId;
      st.originX = rect.left + localX;
      st.originY = rect.top + localY;
      st.camBasis = this._getCameraGroundBasis();
      st.basisLocked = false;

      if (stickBase) {
        stickBase.style.left = `${localX}px`;
        stickBase.style.top = `${localY}px`;
        stickBase.classList.add('active');
      }
      safeCapture(stickZone, e.pointerId);
      updateStickFromEvent(e);
    });
    stickZone?.addEventListener('pointermove', (e) => {
      if (!this.touchStick.active || e.pointerId !== this.touchStick.pointerId) return;
      e.preventDefault();
      updateStickFromEvent(e);
    });
    stickZone?.addEventListener('pointerup', endStick);
    stickZone?.addEventListener('pointercancel', endStick);

    // ---- 2. RIGHT EMPTY AREA DRAG (turn / switch aim target while aiming) ----
    const endAimDrag = (e) => {
      if (!this.touchAimDrag.active || e.pointerId !== this.touchAimDrag.pointerId) return;
      safeRelease(aimDragZone, e.pointerId);
      this.touchAimDrag.active = false;
      this.touchAimDrag.pointerId = null;
      this.touchAimDrag.accumX = 0;
      this.touchAimDrag.accumY = 0;
    };

    aimDragZone?.addEventListener('pointerdown', (e) => {
      if (this.touchAimDrag.active) return;
      e.preventDefault();
      this.audio.init();
      this.touchAimDrag.active = true;
      this.touchAimDrag.pointerId = e.pointerId;
      this.touchAimDrag.lastX = e.clientX;
      this.touchAimDrag.lastY = e.clientY;
      this.touchAimDrag.accumX = 0;
      this.touchAimDrag.accumY = 0;
      safeCapture(aimDragZone, e.pointerId);
    });
    aimDragZone?.addEventListener('pointermove', (e) => {
      if (!this.touchAimDrag.active || e.pointerId !== this.touchAimDrag.pointerId) return;
      e.preventDefault();
      const dx = e.clientX - this.touchAimDrag.lastX;
      const dy = e.clientY - this.touchAimDrag.lastY;
      this.touchAimDrag.lastX = e.clientX;
      this.touchAimDrag.lastY = e.clientY;

      if (!this.player.isAiming) return;

      // Turn aim smoothly & allow switching target with horizontal swipe
      this.player.angle -= dx * 0.0085;
      this.manualAimSuppressTimer = 0.55;
      this.touchAimDrag.accumX += dx;
      this.touchAimDrag.accumY += dy;

      if (Math.abs(this.touchAimDrag.accumX) > 48) {
        const dir = this.touchAimDrag.accumX > 0 ? -1 : 1;
        this._switchAimTarget(dir);
        this.touchAimDrag.accumX = 0;
      }
      if (this.touchAimDrag.accumY < -36) {
        this.player.aimPitch = Math.min(1, this.player.aimPitch + 1);
        this.touchAimDrag.accumY = 0;
      } else if (this.touchAimDrag.accumY > 36) {
        this.player.aimPitch = Math.max(-1, this.player.aimPitch - 1);
        this.touchAimDrag.accumY = 0;
      }
    });
    aimDragZone?.addEventListener('pointerup', endAimDrag);
    aimDragZone?.addEventListener('pointercancel', endAimDrag);

    // ---- 3. NİŞAN BUTTON (Hold OR Tap to toggle!) ----
    const endAimBtn = (e, cancelled = false) => {
      if (e.pointerId !== this._touchPointers.aimBtnId) return;
      safeRelease(aimBtn, e.pointerId);
      this._touchPointers.aimBtnId = null;
      this.touchAimHeld = false;
      aimBtn?.classList.remove('pressed');
      if (cancelled) {
        this.touchAimToggle = false;
      } else {
        const heldMs = performance.now() - this._touchPointers.aimDownAt;
        if (heldMs < 240) {
          this.touchAimToggle = !this.touchAimToggle;
        } else {
          this.touchAimToggle = false;
        }
      }
      if (!this.touchAimToggle) this.manualTargetEnemy = null;
      aimBtn?.classList.toggle('active', this.touchAimToggle || this.touchAimHeld);
    };

    aimBtn?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.audio.init();
      this._touchPointers.aimBtnId = e.pointerId;
      this._touchPointers.aimDownAt = performance.now();
      this.touchAimHeld = true;
      safeCapture(aimBtn, e.pointerId);
      aimBtn.classList.add('active', 'pressed');
      this.audio.playUI('tick');
    });
    aimBtn?.addEventListener('pointerup', (e) => endAimBtn(e, false));
    aimBtn?.addEventListener('pointercancel', (e) => endAimBtn(e, true));

    // ---- 4. ATEŞ BUTTON (Hold = repeat with weapon cadence; if not aiming, aims first!) ----
    const endFireBtn = (e) => {
      if (e.pointerId !== this._touchPointers.fireBtnId) return;
      safeRelease(fireBtn, e.pointerId);
      this._touchPointers.fireBtnId = null;
      this.touchFireHeld = false;
      this.touchFireAiming = false;
      fireBtn?.classList.remove('pressed');
    };

    fireBtn?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.audio.init();
      this._touchPointers.fireBtnId = e.pointerId;
      this.touchFireHeld = true;
      this.touchFireAiming = true;
      safeCapture(fireBtn, e.pointerId);
      fireBtn.classList.add('pressed');

      if (!this.player.isAiming) {
        this.player.isAiming = true;
        this._autoAimSnap(1.0);
      }
      this._requestFire();
    });
    fireBtn?.addEventListener('pointerup', endFireBtn);
    fireBtn?.addEventListener('pointercancel', endFireBtn);

    // ---- 5. ETKİLEŞİM, KAÇ, ŞARJÖR, 180° BUTTONS ----
    const bindActionBtn = (el, fn) => {
      if (!el) return;
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.audio.init();
        safeCapture(el, e.pointerId);
        el.classList.add('pressed');
        fn();
      });
      const rel = (e) => {
        safeRelease(el, e.pointerId);
        el.classList.remove('pressed');
      };
      el.addEventListener('pointerup', rel);
      el.addEventListener('pointercancel', rel);
    };

    if (interactBtn) {
      interactBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.audio.init();
        safeCapture(interactBtn, e.pointerId);
        interactBtn.classList.add('pressed');
        this.touchInteractHeld = true;
        this.tryInteract();
      });
      const relInt = (e) => {
        safeRelease(interactBtn, e.pointerId);
        interactBtn.classList.remove('pressed');
        this.touchInteractHeld = false;
      };
      interactBtn.addEventListener('pointerup', relInt);
      interactBtn.addEventListener('pointercancel', relInt);
    }
    bindActionBtn(dodgeBtn, () => this.tryDodge());
    bindActionBtn(reloadBtn, () => this.manualReload());
    bindActionBtn(turnBtn, () => {
      if (this.player.down) return;
      this.player.angle += Math.PI;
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
    this._releaseAllTouchInputs();
    this.charDef = CHARACTERS[charId];
    this.state = this._createFreshState(charId);
    document.getElementById('char-select-screen').classList.add('hidden');
    document.getElementById('death-screen').classList.add('hidden');
    document.getElementById('ending-screen').classList.add('hidden');
    document.getElementById('pause-screen')?.classList.add('hidden');
    document.getElementById('hud-top').classList.remove('hidden');

    this._rebuildPlayerMesh();
    this.inGameplay = true;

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
    if (this.coop) {
      if (this.coop.role !== 'host') return;
      const snap = this._buildCoopSavePayload();
      this.coop.lastCheckpointData = snap;
      localStorage.setItem(COOP_CHECKPOINT_KEY, JSON.stringify(snap));
      this.coop.hostBroadcastCheckpointSaved();
    } else {
      localStorage.setItem(CHECKPOINT_KEY, JSON.stringify(this.state));
      this._refreshTitleButtons();
    }

    const toast = document.getElementById('checkpoint-toast');
    toast.classList.remove('hidden');
    this.checkpointToastTimer = 2.6;
  }

  loadFromStorage(key, msg) {
    const raw = localStorage.getItem(key);
    if (!raw) return;
    try {
      const data = JSON.parse(raw);
      this._releaseAllTouchInputs();
      this.state = data;
      this.charDef = CHARACTERS[data.charId] || CHARACTERS.kerem;
      document.getElementById('title-screen').classList.add('hidden');
      document.getElementById('death-screen').classList.add('hidden');
      document.getElementById('pause-screen')?.classList.add('hidden');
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
    if (this.coop) {
      if (this.coop.role === 'host') {
        const snap = this._buildCoopSavePayload();
        this.coop.lastCheckpointData = snap;
        localStorage.setItem(COOP_SAVE_KEY, JSON.stringify(snap));
        localStorage.setItem(COOP_CHECKPOINT_KEY, JSON.stringify(snap));
        this.coop.hostBroadcastCheckpointSaved();
      } else {
        this.syncCoopInventory();
      }
      this.audio.playUI('save');
      this.showMessage(`Co-op Kayıt Defteri'ne kaydedildi! (Toplam Manuel Kayıt: ${this.state.stats.saves})`);
      return;
    }
    localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
    this._refreshTitleButtons();
    this.audio.playUI('save');
    this.showMessage(`Kayıt Defteri'ne kaydedildi! (Toplam Manuel Kayıt: ${this.state.stats.saves})`);
  }

  returnToTitle() {
    if (this.isSplitChild) {
      try { window.parent?.__LIMAN_SPLIT_HOST__?.exitSplit?.(); } catch {}
      return;
    }
    this._endCoopCleanup();
    this._releaseAllTouchInputs();
    this.inGameplay = false;
    this.paused = true;
    this.player.down = false;
    this.player.downTimer = 0;
    this.reviveHoldTimer = 0;
    this.audio.stopAmbient();
    document.getElementById('hud-top').classList.add('hidden');
    document.getElementById('hud-aim-status').classList.add('hidden');
    document.getElementById('boss-hud').classList.add('hidden');
    document.getElementById('death-screen').classList.add('hidden');
    document.getElementById('ending-screen').classList.add('hidden');
    document.getElementById('pause-screen')?.classList.add('hidden');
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
    this._releaseAllTouchInputs();
    const prevRoomId = this.currentRoom?.id;
    const prevFloor = this.currentRoom?.floor;
    if (this.coop && prevRoomId && prevRoomId !== roomId) {
      this.coop.notifyLeavingRoom(prevRoomId, this.enemies.map((e) => e.getSnapshot()));
    }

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
    this.bloodParticles.forEach((bp) => this.scene.remove(bp.mesh));
    this.bloodParticles = [];
    this.floatingHits = [];
    this.aimTarget = null;
    this.manualTargetEnemy = null;
    this.hitStopTimer = 0;
    this.shakeTimer = 0;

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
      const hpMult = (this.coop && eDef.type === 'boss_tyrant') ? 1.6 : 1.0;
      const mesh = createEnemyModel(eDef.type, eDef.id);
      this.scene.add(mesh);
      this.enemies.push(new EnemyActor(eDef, mesh, isDead, hpMult));
    }

    const boss = this.enemies.find((e) => e.type === 'boss_tyrant' && e.state !== ZOMBIE_STATE.DEAD);
    document.getElementById('boss-hud').classList.toggle('hidden', !boss);
    if (boss) this._updateBossBar(boss);

    this.player.x = spawn.x;
    this.player.z = spawn.z;
    this.player.angle = spawn.angle ?? Math.PI;
    this.player.visualAngle = this.player.angle;
    this.player.invulnTimer = 0;
    this.player.fireBufferTimer = 0;
    this.playerMesh.position.set(this.player.x, 0, this.player.z);
    this.playerMesh.rotation.y = this.player.angle;
    this._setCamera(0);

    if (this.coop) {
      this.coop.notifyEnteredRoom(roomId, prevRoomId, spawn);
      this.syncCoopInventory();
      if (roomId === 'R09_TERAS' && this.coop.partner.room !== 'R09_TERAS') {
        this.showRadio('2. Kat Dış Teras\'tasın! Arkadaşına haber verildi — T-LİMAN için birlikte savaşın!');
      }
    }

    if (allowCheckpoint && (prevFloor !== room.floor || room.isSafeRoom || room.id === 'R09_TERAS')) {
      this.saveCheckpoint();
    }

    if (room.onEnterCutscene && !this.state.seenCutscenes[room.onEnterCutscene]) {
      this.state.seenCutscenes[room.onEnterCutscene] = true;
      this.coop?.sendCutsceneSeen(room.onEnterCutscene);
      this._releaseAllTouchInputs();
      this.cutscene.play(room.onEnterCutscene, () => {
        this.audio.setAmbient(room.ambient);
      });
    }
  }

  _setCamera(idx) {
    const prevIdx = this.activeCamIdx;
    const camDef = this.currentRoom.cameras[idx] || this.currentRoom.cameras[0];
    this.activeCamIdx = idx;
    this.camera.fov = camDef.fov || 46;
    this.camera.position.set(camDef.eye[0], camDef.eye[1], camDef.eye[2]);
    this.camera.lookAt(camDef.lookAt[0], camDef.lookAt[1], camDef.lookAt[2]);
    this.camera.updateProjectionMatrix();
    this.camBasePos.copy(this.camera.position);

    // If camera changed while floating analog stick or gamepad stick is held, lock OLD camera basis
    // until stick direction changes > 25° or is released!
    if (prevIdx !== idx && this.touchStick.active && this.touchStick.magnitude > 0) {
      this.touchStick.basisLocked = true;
      this.touchStick.lockedAngle = Math.atan2(this.touchStick.sx, this.touchStick.sy);
    } else if (!this.touchStick.active) {
      this.touchStick.camBasis = this._getCameraGroundBasis();
      this.touchStick.basisLocked = false;
    }
    if (prevIdx !== idx && this.externalStick.active && this.externalStick.magnitude > 0) {
      this.externalStick.basisLocked = true;
      this.externalStick.lockedAngle = Math.atan2(this.externalStick.sx, this.externalStick.sy);
    } else if (!this.externalStick.active) {
      this.externalStick.camBasis = this._getCameraGroundBasis();
      this.externalStick.basisLocked = false;
    }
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
    p.dodgeIFrames = 0.36;
    p.dodgeCooldown = 1.15;
    const backAng = p.angle + Math.PI + 0.35;
    p.dodgeDirX = Math.sin(backAng);
    p.dodgeDirZ = Math.cos(backAng);
    this.audio.playUI('dodge');
  }

  manualReload() {
    const wId = this.state.equippedWeapon;
    if (!wId) return false;
    const wDef = ITEMS[wId];
    if (!wDef.ammoType) return false;
    const wSlot = this.state.inventory.find((s) => s.id === wId);
    const aIdx = this.state.inventory.findIndex((s) => s.id === wDef.ammoType);
    if (!wSlot || wSlot.qty >= wDef.maxClip) return false;
    if (aIdx === -1) {
      this.audio.playUI('cancel');
      this.showRadio(`${wDef.name} için yedek mermi yok!`);
      return false;
    }
    const aSlot = this.state.inventory[aIdx];
    const load = Math.min(wDef.maxClip - wSlot.qty, aSlot.qty);
    wSlot.qty += load;
    aSlot.qty -= load;
    if (aSlot.qty <= 0) this.state.inventory.splice(aIdx, 1);
    this.audio.playUI('reload');
    this.showRadio(`${wDef.name} şarjörü dolduruldu (${wSlot.qty}/${wDef.maxClip}).`);
    return true;
  }

  // ==================== INVENTORY HELPERS ====================
  canAddItem(itemId, qty = 1) {
    const def = ITEMS[itemId];
    if (!def) return false;
    if (def.type === 'ammo' || def.type === 'save') {
      if (this.state.inventory.some((s) => s.id === itemId)) return true;
    }
    return this.state.inventory.length < this.charDef.slots;
  }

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
    if (this.player.down) return null;

    // Co-op priority: revive downed partner nearby (hold 2.5s)
    if (this.coop?.partner?.down && this.isPartnerWithin(1.65)) {
      return {
        kind: 'revive',
        obj: null,
        label: `Kaldır: ${this.coop.partner.name} (Basılı Tut 2.5s)`,
        shortLabel: 'Kaldır',
        icon: '❤️'
      };
    }

    let best = null;
    let bestDist = Infinity;

    for (const p of this.pickupMeshes) {
      const d = Math.hypot(p.def.x - this.player.x, p.def.z - this.player.z);
      if (d < 1.18 && d < bestDist) {
        bestDist = d;
        best = { kind: 'pickup', obj: p, label: `Al: ${p.itemDef.name}`, shortLabel: p.itemDef.name, icon: '✋' };
      }
    }
    for (const hs of this.currentRoom.hotspots || []) {
      const d = Math.hypot(hs.x - this.player.x, hs.z - this.player.z);
      if (d < (hs.radius || 1.2) && d < bestDist) {
        bestDist = d;
        const icon =
          hs.type === 'save_point' ? '💾' :
          hs.type === 'item_box' ? '📦' :
          hs.type === 'file' ? '📄' :
          hs.type?.startsWith('puzzle') ? '🔢' : '🔍';
        best = { kind: 'hotspot', obj: hs, label: hs.label, shortLabel: hs.label, icon };
      }
    }
    for (const door of this.currentRoom.doors || []) {
      const d = Math.hypot(door.x - this.player.x, door.z - this.player.z);
      if (d < (door.radius || 1.2) && d < bestDist) {
        bestDist = d;
        best = { kind: 'door', obj: door, label: `Kapı: ${door.label}`, shortLabel: door.label, icon: '🚪' };
      }
    }
    return best;
  }

  tryInteract() {
    if (this.player.down) return;
    const target = this._findNearestInteractable();
    if (!target) return;

    if (target.kind === 'revive') {
      // Handled continuously while holding interact button for 2.5s in _updatePlayer
      return;
    }

    if (target.kind === 'pickup') {
      const p = target.obj;
      if (!this.canAddItem(p.def.itemId, p.def.qty)) {
        this.audio.playUI('cancel');
        this.showMessage('Envanterin dolu! (Güvenli Odalardaki Emanet Dolabı\'na eşya bırakabilirsin.)');
        return;
      }
      if (this.coop && this.coop.role === 'guest') {
        this.coop.requestPickup(this.currentRoom.id, p.def.id);
        return;
      }
      if (this.addItem(p.def.itemId, p.def.qty)) {
        this.state.collectedItems[p.def.id] = true;
        this.scene.remove(p.mesh);
        this.pickupMeshes = this.pickupMeshes.filter((x) => x !== p);
        this.coop?.hostBroadcastPickupTaken(this.currentRoom.id, p.def.id, p.def.itemId, p.def.qty);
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
          this.coop?.sendFileCollected(hs.fileId);
        }
        this.audio.playUI('pickup');
        const f = FILES[hs.fileId];
        this.showMessage(`${hs.msg}\n\n[${f.title}] — Envanter (Z) -> Dosyalar sekmesinden tamamını okuyabilirsin.`);
      } else if (hs.type === 'save_point') {
        this.saveGame();
      } else if (hs.type === 'item_box') {
        this._releaseAllTouchInputs();
        this.inventoryUI.openItemBox();
      } else if (hs.type === 'puzzle_keypad') {
        this._releaseAllTouchInputs();
        this.inventoryUI.openKeypadPuzzle();
      } else if (hs.type === 'puzzle_generator') {
        this._releaseAllTouchInputs();
        this.inventoryUI.openGeneratorPuzzle();
      } else if (hs.type === 'escape_gate') {
        const bossAlive = this.enemies.some((e) => e.type === 'boss_tyrant' && e.state !== ZOMBIE_STATE.DEAD);
        if (bossAlive) {
          this.audio.playDoor('locked');
          this.showMessage('T-LİMAN Mutant Güvenlik Şefi yolu kesiyor! Önce onu etkisiz hale getirmelisin!');
        } else {
          this.coop?.sendEnding();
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
          this.coop?.sendDoorUnlocked(door.id);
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
      this._releaseAllTouchInputs();
      this.doorTransition.play(door.doorType, door.label, () => {
        this.loadRoom(door.targetRoom, door.spawn, true);
      });
    }
  }

  // ==================== COMBAT & TARGETING ====================
  _triggerShake(intensity, duration = 0.14) {
    if (intensity >= this.shakeIntensity || this.shakeTimer <= 0) {
      this.shakeIntensity = intensity;
      this.shakeDuration = duration;
      this.shakeTimer = duration;
    }
  }

  _findAimTarget(preferFront = false) {
    const p = this.player;
    const wDef = ITEMS[this.state.equippedWeapon];
    const maxRange = wDef ? Math.max(wDef.range + 0.6, wDef.id === 'knife' ? 3.8 : wDef.range) : 9.0;

    if (this.manualTargetEnemy && this.manualTargetEnemy.state !== ZOMBIE_STATE.DEAD) {
      const md = Math.hypot(this.manualTargetEnemy.x - p.x, this.manualTargetEnemy.z - p.z);
      if (md <= maxRange) return this.manualTargetEnemy;
      this.manualTargetEnemy = null;
    }

    const fx = Math.sin(p.angle);
    const fz = Math.cos(p.angle);
    let bestFront = null;
    let bestFrontD = maxRange;
    let bestAny = null;
    let bestAnyD = maxRange;

    for (const e of this.enemies) {
      if (e.state === ZOMBIE_STATE.DEAD) continue;
      const dx = e.x - p.x;
      const dz = e.z - p.z;
      const d = Math.hypot(dx, dz);
      if (d > maxRange) continue;
      if (d < bestAnyD) { bestAnyD = d; bestAny = e; }
      const dot = (dx * fx + dz * fz) / (d || 1);
      if (dot > -0.22 && d < bestFrontD) {
        bestFrontD = d;
        bestFront = e;
      }
    }
    return preferFront ? (bestFront || bestAny) : (bestAny || bestFront);
  }

  _switchAimTarget(dir) {
    const p = this.player;
    const wDef = ITEMS[this.state.equippedWeapon];
    const maxRange = wDef ? Math.max(wDef.range + 0.8, 6.0) : 9.0;
    const candidates = this.enemies
      .filter((e) => e.state !== ZOMBIE_STATE.DEAD && Math.hypot(e.x - p.x, e.z - p.z) <= maxRange)
      .map((e) => ({
        enemy: e,
        relAng: wrapAngle(Math.atan2(e.x - p.x, e.z - p.z) - p.angle)
      }));
    if (candidates.length === 0) return;

    const directional = candidates
      .filter((c) => c.enemy !== this.aimTarget && (dir > 0 ? c.relAng > 0.05 : c.relAng < -0.05))
      .sort((a, b) => Math.abs(a.relAng) - Math.abs(b.relAng));

    const chosen = directional[0] || candidates.find((c) => c.enemy !== this.aimTarget) || candidates[0];
    if (chosen) {
      this.manualTargetEnemy = chosen.enemy;
      this.aimTarget = chosen.enemy;
      this.player.angle = Math.atan2(chosen.enemy.x - p.x, chosen.enemy.z - p.z);
      this.manualAimSuppressTimer = 0.25;
      this.audio.playUI('tick');
    }
  }

  _autoAimSnap(blend = 0.35) {
    const target = this._findAimTarget(this.touchEnabled);
    this.aimTarget = target;
    if (!target) return;
    const targetAng = Math.atan2(target.x - this.player.x, target.z - this.player.z);
    const diff = wrapAngle(targetAng - this.player.angle);
    this.player.angle += diff * blend;
  }

  _requestFire() {
    if (this.player.fireCooldown > 0) {
      this.player.fireBufferTimer = 0.12; // 120ms fire input buffer
      return;
    }
    this.player.fireBufferTimer = 0;
    this.fireWeapon();
  }

  fireWeapon() {
    if (this.player.fireCooldown > 0) {
      this.player.fireBufferTimer = 0.12;
      return;
    }
    const wId = this.state.equippedWeapon;
    if (!wId) { this.showMessage('Kuşanılı silah yok! Envanterden (Z) bir silah kuşan.'); return; }

    const wDef = ITEMS[wId];
    const wSlot = this.state.inventory.find((s) => s.id === wId);
    if (!wSlot) return;

    if (wDef.ammoType && wSlot.qty <= 0) {
      this.audio.playWeapon('empty');
      this.player.fireCooldown = 0.42;
      const reloaded = this.manualReload();
      if (!reloaded) {
        this.showRadio(`Şarjör boş! ${wDef.name} için mermi bulunamadı.`);
      }
      return;
    }

    if (wDef.ammoType) wSlot.qty--;
    this.syncCoopInventory();
    this.player.fireCooldown = wDef.fireRate;
    this.player.muzzleTimer = wId === 'knife' ? 0 : 0.08;
    const recoilDur = wId === 'magnum' ? 0.24 : wId === 'shotgun' ? 0.20 : 0.11;
    this.player.recoilTimer = recoilDur;
    this.player.recoilMax = recoilDur;
    this.audio.playWeapon(wId);
    this.coop?.sendShot(this.currentRoom.id, wId);
    this._vibrate(20);

    // Subtle weapon fire camera shake & gunshot room alert
    if (wId !== 'knife') {
      this._triggerShake(wId === 'magnum' ? 0.085 : wId === 'shotgun' ? 0.068 : 0.028, 0.12);
      for (const enemy of this.enemies) {
        if (enemy.state !== ZOMBIE_STATE.DEAD) enemy.alert();
      }
    }

    const fx = Math.sin(this.player.angle);
    const fz = Math.cos(this.player.angle);
    const simulating = !this.coop || this.coop.isSimulatingRoom(this.currentRoom.id);
    let anyHit = false;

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

        if (!simulating) {
          this.coop.sendEnemyHit(this.currentRoom.id, enemy.id, dmg, isHeadshot, !!wDef.knockback, fx, fz);
          anyHit = true;
          this._spawnBlood(enemy.x, enemy.z, isHeadshot ? 12 : 7, isHeadshot);
          if (isHeadshot) {
            this.floatingHits.push({ x: enemy.x, y: 1.75, z: enemy.z, text: 'KRİTİK!', life: 0.7 });
          }
          if (wId !== 'shotgun') break;
          continue;
        }

        const killed = enemy.takeDamage(
          dmg,
          { x: fx, z: fz },
          !!wDef.knockback,
          isHeadshot,
          this.audio,
          (nx, nz, r) => this._resolveCollision(nx, nz, r)
        );
        anyHit = true;
        this._spawnBlood(enemy.x, enemy.z, isHeadshot ? 12 : 7, isHeadshot);
        if (isHeadshot) {
          this.floatingHits.push({ x: enemy.x, y: 1.75, z: enemy.z, text: 'KRİTİK!', life: 0.7 });
        }

        if (enemy.type === 'boss_tyrant') this._updateBossBar(enemy);
        if (killed) {
          this._onEnemyKilled(enemy, isHeadshot, true);
        }
        if (wId !== 'shotgun') break;
      }
    }

    // 60ms tactile hit-stop + impact camera shake on hit!
    if (anyHit) {
      this.hitStopTimer = 0.06;
      this._triggerShake(wId === 'magnum' ? 0.10 : wId === 'shotgun' ? 0.08 : 0.045, 0.14);
    }
  }

  _spawnBlood(x, z, count = 7, isHeadshot = false) {
    const baseY = isHeadshot ? 1.48 : 1.05;
    // Droplets
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(BLOOD_DROP_GEO, i % 3 === 0 ? BLOOD_DARK_MAT : BLOOD_DROP_MAT);
      m.position.set(x, baseY + (Math.random() - 0.5) * 0.35, z);
      m.scale.setScalar(0.65 + Math.random() * 0.85);
      this.scene.add(m);
      this.bloodParticles.push({
        mesh: m,
        kind: 'drop',
        vx: (Math.random() - 0.5) * 2.8,
        vy: 1.1 + Math.random() * 1.8,
        vz: (Math.random() - 0.5) * 2.8,
        life: 0.45 + Math.random() * 0.12,
        maxLife: 0.55
      });
    }
    // Expanding blood mist puff (2 puffs per hit)
    for (let p = 0; p < (isHeadshot ? 3 : 2); p++) {
      const puffMat = new THREE.MeshBasicMaterial({
        color: 0x990a12,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
      });
      const puff = new THREE.Mesh(BLOOD_PUFF_GEO, puffMat);
      puff.position.set(
        x + (Math.random() - 0.5) * 0.18,
        baseY + (Math.random() - 0.5) * 0.22,
        z + (Math.random() - 0.5) * 0.18
      );
      this.scene.add(puff);
      this.bloodParticles.push({
        mesh: puff,
        kind: 'puff',
        matToDispose: puffMat,
        vx: (Math.random() - 0.5) * 0.7,
        vy: 0.35 + Math.random() * 0.45,
        vz: (Math.random() - 0.5) * 0.7,
        life: 0.26,
        maxLife: 0.26
      });
    }
  }

  _updateBossBar(boss) {
    const pct = Math.max(0, (boss.hp / boss.maxHp) * 100);
    document.getElementById('boss-bar-fill').style.width = `${pct}%`;
  }

  _onEnemyKilled(enemy, isHeadshot, broadcast = true) {
    if (!this.state.deadEnemies[enemy.id]) {
      this.state.deadEnemies[enemy.id] = true;
      this.state.stats.kills++;
    }
    if (this.manualTargetEnemy === enemy) this.manualTargetEnemy = null;
    if (broadcast) {
      this.coop?.sendEnemyDead(this.currentRoom.id, enemy.id, isHeadshot);
    }
    if (enemy.type === 'boss_tyrant') {
      this.state.flags.bossDefeated = true;
      document.getElementById('boss-hud').classList.add('hidden');
      this.saveCheckpoint();
      if (this.coop) {
        if (broadcast) this.coop.sendEnding();
        this.triggerEnding();
      } else {
        this.showMessage('T-LİMAN YERE SERİLDİ! Sol duvardaki ACİL TAHLİYE MERDİVENİ\'nden Bandırma Liman AVM\'den kaç!');
      }
    }
  }

  _onPlayerHit(damage, attackerName) {
    // Invulnerable during RE3 Quick Dodge!
    if (this.player.dodgeTimer > 0 || this.player.dodgeIFrames > 0) {
      this.showRadio('⚡ RE3 HIZLI KAÇIŞ! Saldırıdan sıyrıldın!');
      return;
    }
    // Already downed in co-op or in 0.8s post-hit i-frames
    if (this.player.down || this.player.invulnTimer > 0) return;

    this.state.hp -= damage;
    this.player.invulnTimer = 0.8;
    this.player.hurtFlash = 0.92;
    this.hitStopTimer = 0.06;
    this._triggerShake(0.11, 0.20);
    this._vibrate(25);
    this._spawnBlood(this.player.x, this.player.z, 5, false);
    document.getElementById('damage-vignette').style.opacity = '0.95';

    if (this.state.hp <= 0) {
      this.state.hp = 0;
      if (this.coop) {
        this.player.down = true;
        this.player.downTimer = 30.0;
        this.player.isAiming = false;
        this.reviveHoldTimer = 0;
        this.coop.sendDownState(true, 0);
        this.showRadio('⚠ YARALI! Sürünerek uzaklaş, arkadaşının seni kaldırmasını bekle (30 sn)!');
        if (this.coop.partner.down) {
          this._triggerCoopGameOver(true);
        }
        return;
      }
      this.inGameplay = false;
      this.paused = true;
      this._releaseAllTouchInputs();
      this.audio.stopAmbient();
      document.getElementById('death-screen').classList.remove('hidden');
    } else {
      this.showRadio(`${attackerName} saldırdı! Kalan sağlık: ${Math.ceil(this.state.hp)} HP`);
    }
  }

  // ==================== MESSAGES & ENDING ====================
  getKeyHints() {
    if (this.touchEnabled) return null;
    if (this.isSplitChild && this.splitNo === 1) {
      return {
        interact: 'G',
        aim: 'F',
        reload: 'R',
        inv: 'Tab',
        map: '1',
        ping: '2',
        dodge: 'E',
        turn: 'Q',
        pitch: 'W/S',
        confirm: 'G',
        close: 'Tab',
        isDefault: false
      };
    }
    if (this.isSplitChild && this.splitNo === 2) {
      return {
        interact: 'L',
        aim: 'K',
        reload: 'O',
        inv: 'U',
        map: 'M',
        ping: 'N',
        dodge: 'I',
        turn: 'P',
        pitch: '↑/↓',
        confirm: 'L',
        close: 'U',
        isDefault: false
      };
    }
    return {
      interact: 'C',
      aim: 'X',
      reload: 'R',
      inv: 'Z',
      map: 'M',
      ping: 'V',
      dodge: 'E',
      turn: 'Q',
      pitch: 'W/S',
      confirm: 'C / SPACE',
      close: 'Z',
      escClose: 'ESC',
      isDefault: true
    };
  }

  formatKeyHints(text) {
    if (!text) return '';
    const h = this.getKeyHints();
    if (h && h.isDefault) return text;
    if (!h) {
      // Touch mode: show no key letters
      return String(text)
        .replace('[X] ile nişan al, [W/S] ile yukarı/aşağı açı ver, [C/Space] ile ateş et, [R] ile şarjör değiştir.', 'NİŞAN düğmesiyle nişan al, ATEŞ ile ateş et, ŞARJÖR ile doldur.')
        .replace('[R] tuşu ile veya ', '')
        .replace('[V] ile hızlı mesaj gönderebilirsin.', '💬 düğmesiyle hızlı mesaj gönderebilirsin.')
        .replace(/\s*\(Z\)/g, '')
        .replace(/\s*\[[^\]]+\]/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    }
    return String(text)
      .replace(/\[X\]/g, `[${h.aim}]`)
      .replace(/\[W\/S\]/g, `[${h.pitch}]`)
      .replace(/\[C\/Space\]/g, `[${h.interact}]`)
      .replace(/\[C \/ SPACE\]/g, `[${h.confirm}]`)
      .replace(/\[R\]/g, `[${h.reload}]`)
      .replace(/\(Z\)/g, `(${h.inv})`)
      .replace(/\[Z\]/g, `[${h.inv}]`)
      .replace(/\[V\]/g, `[${h.ping}]`)
      .replace(/\[SPACE\]/g, `[${h.confirm}]`)
      .replace(/\[ESC\]/g, `[${h.close}]`);
  }

  _syncKeyHintDOM(force = false) {
    const modeKey = this.touchEnabled
      ? 'touch'
      : this.isSplitChild
      ? `split_${this.splitNo}`
      : 'default';
    if (!force && this._lastKeyHintMode === modeKey) return;
    this._lastKeyHintMode = modeKey;

    const h = this.getKeyHints();
    const reloadHint = document.getElementById('aim-reload-hint');
    if (reloadHint) {
      reloadHint.textContent = !h ? 'BOŞ · ŞARJÖR' : `BOŞ · [${h.reload}] ŞARJÖR`;
    }
    const msgCont = document.getElementById('message-continue');
    if (msgCont) {
      msgCont.textContent = !h ? '▼ DEVAM' : `▼ DEVAM [${h.confirm}]`;
    }
    const invClose = document.getElementById('inv-close-btn');
    if (invClose) {
      invClose.textContent = !h ? 'KAPAT' : `KAPAT [${h.close}]`;
    }
    const boxClose = document.getElementById('itembox-close-btn');
    if (boxClose) {
      boxClose.textContent = !h ? 'DOLABI KAPAT' : `DOLABI KAPAT [${h.escClose || h.close}]`;
    }
    const puzClose = document.getElementById('puzzle-close-btn');
    if (puzClose) {
      puzClose.textContent = !h ? 'VAZGEÇ' : `VAZGEÇ [${h.escClose || h.close}]`;
    }
    const csSkip = document.getElementById('cutscene-skip-btn');
    if (csSkip) {
      csSkip.textContent = (!h || !h.isDefault) ? 'ATLA' : 'ATLA [ESC]';
    }
    const csNext = document.getElementById('cutscene-next-btn');
    if (csNext) {
      csNext.textContent = !h ? 'DEVAM ▶' : h.isDefault ? 'DEVAM [SPACE] ▶' : `DEVAM [${h.confirm}] ▶`;
    }
    this.coopMenu?.syncPingLabels(h);
  }

  showMessage(text) {
    this._releaseAllTouchInputs();
    this.messageQueue.push(this.formatKeyHints(text));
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
    document.getElementById('radio-text').textContent = this.formatKeyHints(text);
    document.getElementById('radio-box').classList.remove('hidden');
    this.radioTimer = 5.5;
  }

  triggerEnding() {
    if (!document.getElementById('ending-screen').classList.contains('hidden')) return;
    this._releaseAllTouchInputs();
    this.inGameplay = false;
    this.paused = true;
    this.coopMenu?.hideAllGameHUD();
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
    this.coopMenu?.tickHUD(dt);

    if (this.checkpointToastTimer > 0) {
      this.checkpointToastTimer -= dt;
      if (this.checkpointToastTimer <= 0) document.getElementById('checkpoint-toast').classList.add('hidden');
    }

    const msgOpen = !document.getElementById('message-box').classList.contains('hidden');
    const worldActive = this.inGameplay && !this.splitPaused && !this.doorTransition.active && !this.cutscene.active && (this.coop ? true : !this.paused);
    const localCanAct = this.inGameplay && !this.splitPaused && !this.paused && !this.doorTransition.active && !this.cutscene.active && !msgOpen;

    if (worldActive) {
      if (localCanAct || this.coop) {
        this.state.stats.playTimeSec += dt;
        if (this.hitStopTimer > 0) {
          this.hitStopTimer = Math.max(0, this.hitStopTimer - dt);
        } else {
          if (localCanAct) {
            this._updatePlayer(dt);
          } else if (this.coop) {
            // In co-op, even with inventory/map/pause/message open, timers & down countdown keep ticking!
            this._updatePlayerBackgroundCoop(dt);
          }
          this._updateEnemies(dt);
          if (this.coop) {
            this._updatePartnerModel(dt);
          }
        }
      }
      this._updatePickupsAndParticles(dt);
      this._updateFX(dt);
      if (this.debugOverlay) this._drawDebugOverlay();
      else this.debugCtx.clearRect(0, 0, 640, 480);

      if (this.coop) {
        this.coop.tick(dt, {
          roomId: this.currentRoom.id,
          x: this.player.x,
          z: this.player.z,
          angle: this.player.angle,
          animState: this._getLocalAnimState(),
          weapon: this.state.equippedWeapon,
          hp: this.state.hp,
          maxHp: this.charDef.maxHp,
          down: this.player.down,
          downTimer: this.player.downTimer,
          aimPitch: this.player.aimPitch,
          moveNorm: this._lastMoveNorm || 0
        });
        this.coopMenu?.updatePartnerHUD(this.coop, this.currentRoom.id);
        this.coopMenu?.updateDownHUD(this.player.down, this.player.downTimer, this.reviveHoldTimer / 2.5);
      }

      // Apply temporary camera shake without drifting camBasePos
      let shook = false;
      if (this.shakeTimer > 0) {
        this.shakeTimer = Math.max(0, this.shakeTimer - dt);
        const amt = this.shakeIntensity * (this.shakeTimer / (this.shakeDuration || 0.12));
        this.camera.position.set(
          this.camBasePos.x + (Math.random() - 0.5) * 2 * amt,
          this.camBasePos.y + (Math.random() - 0.5) * 2 * amt,
          this.camBasePos.z + (Math.random() - 0.5) * 2 * amt
        );
        shook = true;
      }

      this.renderer.render(this.scene, this.camera);

      if (shook) {
        this.camera.position.copy(this.camBasePos);
      }
    } else if (this.coop && this.inGameplay) {
      this.coopMenu?.updatePartnerHUD(this.coop, this.currentRoom.id);
    }

    if (this.radioTimer > 0) {
      this.radioTimer -= dt;
      if (this.radioTimer <= 0) document.getElementById('radio-box').classList.add('hidden');
    }

    requestAnimationFrame((t) => this._loop(t));
  }

  _updatePlayer(dt) {
    const p = this.player;
    p.idleTime += dt;
    if (p.fireCooldown > 0) p.fireCooldown = Math.max(0, p.fireCooldown - dt);
    if (p.fireBufferTimer > 0) p.fireBufferTimer = Math.max(0, p.fireBufferTimer - dt);
    if (p.muzzleTimer > 0) p.muzzleTimer = Math.max(0, p.muzzleTimer - dt);
    if (p.recoilTimer > 0) p.recoilTimer = Math.max(0, p.recoilTimer - dt);
    if (p.dodgeCooldown > 0) p.dodgeCooldown = Math.max(0, p.dodgeCooldown - dt);
    if (p.dodgeIFrames > 0) p.dodgeIFrames = Math.max(0, p.dodgeIFrames - dt);
    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    if (this.manualAimSuppressTimer > 0) this.manualAimSuppressTimer = Math.max(0, this.manualAimSuppressTimer - dt);

    const hpPct = this.state.hp / this.charDef.maxHp;
    const injured = hpPct < 0.35;

    // Low-health heartbeat & red screen-edge pulse
    let vigOpacity = 0;
    if (p.hurtFlash > 0) {
      p.hurtFlash = Math.max(0, p.hurtFlash - dt * 1.35);
      vigOpacity = Math.max(vigOpacity, p.hurtFlash);
    }
    if (injured && this.state.hp > 0) {
      const beatPeriod = hpPct < 0.18 ? 0.78 : 1.08;
      p.heartbeatTimer -= dt;
      if (p.heartbeatTimer <= 0) {
        this.audio.playHeartbeat(hpPct < 0.18 ? 1.25 : 0.9);
        p.heartbeatTimer = beatPeriod;
      }
      const pulse = Math.pow(Math.max(0, p.heartbeatTimer / beatPeriod), 3) * 0.36;
      vigOpacity = Math.max(vigOpacity, 0.14 + pulse);
    } else {
      p.heartbeatTimer = 0.2;
    }
    document.getElementById('damage-vignette').style.opacity = String(Math.min(1, vigOpacity));

    const u = this.playerMesh.userData;

    // RE3 Dodge motion
    if (p.dodgeTimer > 0) {
      p.dodgeTimer = Math.max(0, p.dodgeTimer - dt);
      const next = this._resolveCollision(p.x + p.dodgeDirX * 5.6 * dt, p.z + p.dodgeDirZ * 5.6 * dt, 0.34);
      p.x = next.x; p.z = next.z;
      u.bodyPivot.rotation.x = damp(u.bodyPivot.rotation.x, -0.34, 22, dt);
      u.bodyPivot.position.y = damp(u.bodyPivot.position.y, 0.04, 18, dt);
      this.playerMesh.position.set(p.x, 0, p.z);
      this._syncTouchHUD(null);
      return;
    } else {
      u.bodyPivot.rotation.x = damp(u.bodyPivot.rotation.x, 0, 14, dt);
    }

    const touchAimActive = !!(this.touchAimToggle || this.touchAimHeld || this.touchFireAiming);
    p.isAiming = !p.down && !!(this.keys['KeyX'] || this.mouseRightDown || touchAimActive);

    // Co-op Downed ("YARALI") 30s countdown
    if (p.down && this.coop) {
      p.downTimer = Math.max(0, p.downTimer - dt);
      if (p.downTimer <= 0) {
        if (this.coop.partner.down) {
          this._triggerCoopGameOver(true);
          return;
        }
        // Partner alive -> respawn at last checkpoint room with 50% hp
        this._respawnFromDown();
        return;
      }
    }

    // Co-op 2.5s Revive hold check when standing next to downed partner
    const holdingRevive = !p.down && !p.isAiming && !!(this.keys['KeyC'] || this.keys['Space'] || this.keys['Enter'] || this.touchInteractHeld);
    if (this.coop?.partner?.down && holdingRevive && this.isPartnerWithin(1.8)) {
      this.reviveHoldTimer += dt;
      if (this.reviveHoldTimer >= 2.5) {
        this.reviveHoldTimer = 0;
        this.audio.playUI('pickup');
        this.coop.sendRevivePartner(0.35);
        this.showRadio(`${this.coop.partner.name} ayağa kaldırıldı!`);
      }
    } else {
      this.reviveHoldTimer = 0;
    }

    // Aim Pitch & Auto-lock
    if (p.isAiming) {
      if (this.keys['KeyW'] || this.keys['ArrowUp']) p.aimPitch = 1;
      else if (this.keys['KeyS'] || this.keys['ArrowDown']) p.aimPitch = -1;
      else if (!this.touchAimDrag.active) {
        // Keep touch-selected pitch while touch aiming, reset to straight on keyboard release
        if (!touchAimActive) p.aimPitch = 0;
      }

      if (this.manualAimSuppressTimer <= 0) {
        const target = this._findAimTarget(touchAimActive);
        this.aimTarget = target;
        if (target) {
          const targetAng = Math.atan2(target.x - p.x, target.z - p.z);
          const diff = wrapAngle(targetAng - p.angle);
          p.angle += diff * Math.min(1, dt * 11.5);
        }
      } else {
        this.aimTarget = this._findAimTarget(touchAimActive);
      }

      // Continuous fire while holding touch ATEŞ button OR consuming 120ms fire buffer
      if (this.touchFireHeld && p.fireCooldown <= 0) {
        this.fireWeapon();
      } else if (p.fireBufferTimer > 0 && p.fireCooldown <= 0) {
        p.fireBufferTimer = 0;
        this.fireWeapon();
      }
    } else {
      p.aimPitch = 0;
      this.aimTarget = null;
      this.manualTargetEnemy = null;
    }

    // ---- MOVEMENT: Keyboard Tank Controls (untouched!) + Touch Floating Analog Stick ----
    const turnSpeed = 2.65;
    if (this.keys['ArrowLeft'] || this.keys['KeyA']) p.angle += turnSpeed * dt;
    if (this.keys['ArrowRight'] || this.keys['KeyD']) p.angle -= turnSpeed * dt;

    let moveSpeedNorm = 0; // -1..1 for animation
    let isRunning = false;
    let moved = false;

    const kbdMove = !p.isAiming
      ? ((this.keys['ArrowUp'] || this.keys['KeyW']) ? 1 : (this.keys['ArrowDown'] || this.keys['KeyS']) ? -0.58 : 0)
      : 0;

    const activeStick = (this.touchStick.active && this.touchStick.magnitude > 0)
      ? this.touchStick
      : (this.externalStick.active && this.externalStick.magnitude > 0)
      ? this.externalStick
      : null;

    if (kbdMove !== 0) {
      const runKey = this.coop
        ? !!(this.keys['ShiftLeft'] || this.keys['ShiftRight'])
        : !!(this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.keys['KeyV']);
      isRunning = !p.down && kbdMove > 0 && runKey;
      const spd = (p.down ? this.charDef.walkSpeed * 0.42 : (isRunning ? this.charDef.runSpeed : this.charDef.walkSpeed)) * (injured && !p.down ? 0.78 : 1.0);
      const next = this._resolveCollision(
        p.x + Math.sin(p.angle) * kbdMove * spd * dt,
        p.z + Math.cos(p.angle) * kbdMove * spd * dt,
        0.34
      );
      p.x = next.x;
      p.z = next.z;
      moveSpeedNorm = kbdMove;
      moved = true;
    } else if (activeStick) {
      // Screen-relative movement from camera ground-projected basis!
      const st = activeStick;
      const b = st.camBasis;
      const wx = b.rx * st.sx + b.fx * st.sy;
      const wz = b.rz * st.sx + b.fz * st.sy;
      const wLen = Math.hypot(wx, wz) || 1;
      const dirX = wx / wLen;
      const dirZ = wz / wLen;

      if (!p.isAiming) {
        const desiredAngle = Math.atan2(dirX, dirZ);
        const diff = wrapAngle(desiredAngle - p.angle);
        p.angle += diff * (1 - Math.exp(-12 * dt));
      }

      // Light push = walk, > 80% = run (while aiming, allow slow tactical reposition)
      isRunning = !p.down && !p.isAiming && st.rawMag > 0.80;
      const baseSpd = p.down
        ? this.charDef.walkSpeed * 0.42
        : p.isAiming
        ? this.charDef.walkSpeed * 0.52
        : isRunning
        ? this.charDef.runSpeed
        : this.charDef.walkSpeed * (0.62 + 0.38 * Math.min(1, st.magnitude / 0.8));
      const spd = baseSpd * (injured && !p.down ? 0.78 : 1.0);

      const next = this._resolveCollision(p.x + dirX * spd * dt, p.z + dirZ * spd * dt, 0.34);
      p.x = next.x;
      p.z = next.z;
      moveSpeedNorm = isRunning ? 1.0 : Math.max(0.45, st.magnitude);
      moved = true;
    }

    // Co-op soft push so partners never overlap
    if (this.coop && this.coop.isPartnerInSameRoom(this.currentRoom.id)) {
      const ip = this.coop.getInterpolatedPartner(performance.now());
      const sx = p.x - ip.x;
      const sz = p.z - ip.z;
      const d = Math.hypot(sx, sz);
      const minSep = 0.68;
      if (d > 0.001 && d < minSep) {
        const push = (minSep - d) * Math.min(1, dt * 8.0);
        const pushed = this._resolveCollision(p.x + (sx / d) * push, p.z + (sz / d) * push, 0.34);
        p.x = pushed.x;
        p.z = pushed.z;
      }
    }
    this._lastMoveNorm = moved ? moveSpeedNorm : 0;
    this._lastRunning = isRunning;

    if (moved) {
      p.animTime += dt * (isRunning ? 10.6 : 6.4) * (injured ? 0.85 : 1.0);
      p.stepTimer -= dt;
      if (p.stepTimer <= 0) {
        this.audio.playFootstep(this.currentRoom.surface);
        p.stepTimer = isRunning ? 0.29 : 0.47;
      }
      this._checkCamSwitchZones();
    }

    // ---- SMOOTH FRAME-RATE INDEPENDENT CHARACTER ANIMATION ----
    this.playerMesh.position.set(p.x, 0, p.z);
    // Smooth visual rotation (keeps p.angle instant for gameplay & tests while smoothing 180° turns)
    const yawDiff = wrapAngle(p.angle - p.visualAngle);
    p.visualAngle += yawDiff * (1 - Math.exp(-26 * dt));
    this.playerMesh.rotation.y = p.visualAngle;

    this._animatePlayer(dt, moved ? moveSpeedNorm : 0, isRunning, injured);

    // Aim HUD + Auto-Reload Prompt
    const aimHud = document.getElementById('hud-aim-status');
    const reloadHint = document.getElementById('aim-reload-hint');
    if (p.isAiming && this.state.equippedWeapon) {
      const wDef = ITEMS[this.state.equippedWeapon];
      const wSlot = this.state.inventory.find((s) => s.id === this.state.equippedWeapon);
      const ammoQty = wDef.ammoType ? (wSlot?.qty ?? 0) : null;
      document.getElementById('aim-pitch-tag').textContent =
        p.aimPitch === 1 ? 'YUKARI ▲' : p.aimPitch === -1 ? 'AŞAĞI ▼' : 'DÜZ •';
      document.getElementById('aim-weapon-name').textContent = wDef.name;
      document.getElementById('aim-ammo-count').textContent = ammoQty !== null ? ammoQty : '∞';
      const isEmpty = ammoQty !== null && ammoQty <= 0;
      if (reloadHint) reloadHint.classList.toggle('hidden', !isEmpty);
      aimHud.classList.remove('hidden');
    } else {
      aimHud.classList.add('hidden');
    }

    // Pick-up / Door Prompt near the bottom
    const near = this._findNearestInteractable();
    const promptEl = document.getElementById('interact-prompt');
    if (near && !p.isAiming) {
      const keyEl = document.getElementById('interact-key');
      const sepEl = promptEl.querySelector('.prompt-sep');
      const hints = this.getKeyHints();
      if (!hints) {
        keyEl?.classList.add('hidden');
        sepEl?.classList.add('hidden');
      } else {
        keyEl?.classList.remove('hidden');
        sepEl?.classList.remove('hidden');
        if (keyEl) keyEl.textContent = hints.interact;
      }
      document.getElementById('interact-label').textContent = near.label;
      promptEl.classList.remove('hidden');
    } else {
      promptEl.classList.add('hidden');
    }

    this._syncTouchHUD(near);
  }

  _animatePlayer(dt, moveNorm, isRunning, injured) {
    const p = this.player;
    const u = this.playerMesh.userData;

    if (p.down) {
      const crawl = Math.abs(moveNorm) > 0.05 ? Math.sin(p.animTime * 0.9) * 0.35 : 0;
      u.bodyPivot.rotation.x = damp(u.bodyPivot.rotation.x, 1.18, 12, dt);
      u.bodyPivot.position.y = damp(u.bodyPivot.position.y, 0.24, 12, dt);
      u.torsoGroup.rotation.x = damp(u.torsoGroup.rotation.x, 0.15, 12, dt);
      u.torsoGroup.rotation.z = damp(u.torsoGroup.rotation.z, crawl * 0.25, 10, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -1.6 + crawl, 12, dt);
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -1.6 - crawl, 12, dt);
      u.leftLegPivot.rotation.x = damp(u.leftLegPivot.rotation.x, 0.25, 10, dt);
      u.rightLegPivot.rotation.x = damp(u.rightLegPivot.rotation.x, 0.25, 10, dt);
      u.aimLine.visible = false;
      u.muzzleFlash.visible = false;
      return;
    }

    const moving = Math.abs(moveNorm) > 0.05;
    const amp = moving ? (isRunning ? 0.72 : 0.46) * Math.min(1, Math.abs(moveNorm)) : 0;
    const swing = moving ? Math.sin(p.animTime) * amp : 0;

    // Leg swing + limp asymmetry + knee bend (feet never sink below y=0)
    const lLegTgt = moving ? swing : 0;
    const rLegTgt = moving ? (injured ? -swing * 0.58 + 0.12 : -swing) : 0;
    const lKneeTgt = moving ? Math.max(0, -swing) * (isRunning ? 0.95 : 0.65) : 0.03;
    const rKneeTgt = moving ? Math.max(0, swing) * (injured ? 0.35 : (isRunning ? 0.95 : 0.65)) : 0.03;

    u.leftLegPivot.rotation.x = damp(u.leftLegPivot.rotation.x, lLegTgt, 16, dt);
    u.rightLegPivot.rotation.x = damp(u.rightLegPivot.rotation.x, rLegTgt, 16, dt);
    u.leftKnee.rotation.x = damp(u.leftKnee.rotation.x, lKneeTgt, 16, dt);
    u.rightKnee.rotation.x = damp(u.rightKnee.rotation.x, rKneeTgt, 16, dt);

    // Subtle upward gait bob (always >= 0 so feet stay grounded!) + idle breathing
    const breath = Math.sin(p.idleTime * (injured ? 3.8 : 2.1));
    const bobY = moving ? Math.abs(Math.sin(p.animTime)) * (isRunning ? 0.042 : 0.022) : 0;
    u.bodyPivot.position.y = damp(u.bodyPivot.position.y, bobY, 16, dt);
    u.torsoGroup.position.y = damp(u.torsoGroup.position.y, 0.95 + breath * (injured ? 0.012 : 0.006), 12, dt);

    // Torso lean (run forward lean, injured side tilt, subtle walk counter-twist, firing recoil)
    const recoilNorm = p.recoilTimer > 0 ? (p.recoilTimer / (p.recoilMax || 0.14)) : 0;
    const torsoRxTgt = p.isAiming
      ? (p.aimPitch === 1 ? -0.09 : p.aimPitch === -1 ? 0.12 : 0.02) - recoilNorm * 0.12
      : isRunning ? 0.17 : injured ? 0.14 : moving ? 0.05 : 0.01;
    const torsoRzTgt = injured ? (0.14 + Math.sin(p.animTime) * 0.07) : (moving ? Math.sin(p.animTime) * 0.025 : 0);
    const torsoRyTgt = p.isAiming ? -0.14 : (moving ? -swing * 0.18 : 0);

    u.torsoGroup.rotation.x = damp(u.torsoGroup.rotation.x, torsoRxTgt, 14, dt);
    u.torsoGroup.rotation.z = damp(u.torsoGroup.rotation.z, torsoRzTgt, 12, dt);
    u.torsoGroup.rotation.y = damp(u.torsoGroup.rotation.y, torsoRyTgt, 14, dt);

    if (u.headGroup) {
      const headRx = p.isAiming ? (p.aimPitch === 1 ? -0.22 : p.aimPitch === -1 ? 0.24 : 0) : (injured ? 0.10 : breath * 0.02);
      u.headGroup.rotation.x = damp(u.headGroup.rotation.x, headRx, 12, dt);
      u.headGroup.rotation.y = damp(u.headGroup.rotation.y, p.isAiming ? 0.12 : 0, 12, dt);
    }

    // Elif's ponytail bounce while running/moving
    if (u.ponytailPivot) {
      const ponyRx = moving ? (isRunning ? 0.42 : 0.20) + Math.abs(Math.sin(p.animTime)) * 0.22 : 0.06 + breath * 0.03;
      u.ponytailPivot.rotation.x = damp(u.ponytailPivot.rotation.x, ponyRx, 12, dt);
      u.ponytailPivot.rotation.z = damp(u.ponytailPivot.rotation.z, moving ? Math.cos(p.animTime) * 0.14 : 0, 10, dt);
    }

    // Arms (aim stance + recoil kick vs natural counter-swinging walk/run/limp)
    if (p.isAiming) {
      const pitchOff = p.aimPitch === 1 ? -0.34 : p.aimPitch === -1 ? 0.38 : 0;
      const recoilKick = -recoilNorm * 0.28;
      const isKnife = this.state.equippedWeapon === 'knife';
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -Math.PI / 2 + pitchOff + recoilKick, 22, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, isKnife ? -0.35 : (-Math.PI / 2.25 + pitchOff + recoilKick * 0.6), 20, dt);
      u.leftArmPivot.rotation.z = damp(u.leftArmPivot.rotation.z, isKnife ? 0.08 : 0.22, 18, dt);
      u.rightArmPivot.rotation.z = damp(u.rightArmPivot.rotation.z, -0.06, 18, dt);
      u.rightElbow.rotation.x = damp(u.rightElbow.rotation.x, isKnife ? -0.45 : -0.08, 20, dt);
      u.leftElbow.rotation.x = damp(u.leftElbow.rotation.x, isKnife ? -0.55 : -0.36, 20, dt);
      u.aimLine.visible = !isKnife;
    } else {
      const rArmTgt = moving ? -swing * (isRunning ? 0.82 : 0.56) : breath * 0.03;
      const lArmTgt = injured ? -0.48 : (moving ? swing * (isRunning ? 0.82 : 0.56) : -breath * 0.03);
      const rElbTgt = moving ? (isRunning ? -0.82 : -0.34) : -0.18;
      const lElbTgt = injured ? -0.92 : (moving ? (isRunning ? -0.82 : -0.34) : -0.18);

      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, rArmTgt, 14, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, lArmTgt, 14, dt);
      u.leftArmPivot.rotation.z = damp(u.leftArmPivot.rotation.z, injured ? 0.26 : 0.095, 14, dt);
      u.rightArmPivot.rotation.z = damp(u.rightArmPivot.rotation.z, -0.095, 14, dt);
      u.rightElbow.rotation.x = damp(u.rightElbow.rotation.x, rElbTgt, 14, dt);
      u.leftElbow.rotation.x = damp(u.leftElbow.rotation.x, lElbTgt, 14, dt);
      u.aimLine.visible = false;
    }

    u.muzzleFlash.visible = p.muzzleTimer > 0;
  }

  _syncTouchHUD(near) {
    if (!this.touchEnabled) return;

    // 1. Dynamic ETKİLEŞİM button: highlighted & enlarged ONLY when something usable is nearby
    const intBtn = document.getElementById('tc-interact-btn');
    const intIco = document.getElementById('tc-interact-ico');
    const intWhat = document.getElementById('tc-interact-what');
    if (intBtn) {
      const ready = !!near;
      intBtn.classList.toggle('ready', ready);
      if (intIco) intIco.textContent = ready ? near.icon : '✋';
      if (intWhat) {
        intWhat.textContent = ready ? near.label : '';
        intWhat.classList.toggle('hidden', !ready);
      }
    }

    // 2. KAÇ (Dodge) cooldown display on button
    const dodgeBtn = document.getElementById('tc-dodge-btn');
    const dodgeCd = document.getElementById('tc-dodge-cd');
    if (dodgeBtn && dodgeCd) {
      const cd = this.player.dodgeCooldown;
      const onCd = cd > 0.02;
      dodgeBtn.classList.toggle('on-cooldown', onCd);
      dodgeCd.classList.toggle('hidden', !onCd);
      if (onCd) dodgeCd.textContent = cd.toFixed(1);
    }

    // 3. NİŞAN active visual
    const aimBtn = document.getElementById('tc-aim-btn');
    if (aimBtn) {
      aimBtn.classList.toggle('active', !!(this.touchAimToggle || this.touchAimHeld));
    }

    // 4. ŞARJÖR highlight when empty
    const reloadBtn = document.getElementById('tc-reload-btn');
    if (reloadBtn) {
      const wId = this.state.equippedWeapon;
      const wDef = ITEMS[wId];
      const wSlot = this.state.inventory.find((s) => s.id === wId);
      const needsReload = !!(wDef?.ammoType && wSlot && wSlot.qty <= 0);
      reloadBtn.classList.toggle('needs-reload', needsReload);
    }
  }

  _updateEnemies(dt) {
    if (this.coop && !this.coop.isSimulatingRoom(this.currentRoom.id)) {
      for (const enemy of this.enemies) {
        enemy.updateRemote(dt);
      }
      return;
    }

    let targetInput = this.player;
    if (this.coop && this.coop.isPartnerInSameRoom(this.currentRoom.id)) {
      const ip = this.coop.getInterpolatedPartner(performance.now());
      targetInput = {
        targets: [
          { id: 'local', x: this.player.x, z: this.player.z, alive: !this.player.down && this.state.hp > 0 },
          { id: 'partner', x: ip.x, z: ip.z, alive: !this.coop.partner.down && this.coop.partner.hp > 0 }
        ]
      };
    }

    for (const enemy of this.enemies) {
      enemy.update(
        dt,
        targetInput,
        (nx, nz, r) => this._resolveCollision(nx, nz, r),
        (dmg, name, targetId) => {
          if (targetId === 'partner' && this.coop) {
            this.coop.sendDamageToPartner(dmg, name);
          } else {
            this._onPlayerHit(dmg, name);
          }
        },
        this.audio,
        this.enemies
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
      if (bp.kind === 'puff') {
        const prog = 1 - Math.max(0, bp.life / bp.maxLife);
        bp.mesh.position.x += bp.vx * dt;
        bp.mesh.position.y += bp.vy * dt;
        bp.mesh.position.z += bp.vz * dt;
        bp.mesh.scale.setScalar(1 + prog * 2.2);
        bp.mesh.material.opacity = Math.max(0, (1 - prog) * 0.72);
      } else {
        bp.vy -= 5.8 * dt;
        bp.mesh.position.x += bp.vx * dt;
        bp.mesh.position.y = Math.max(0.03, bp.mesh.position.y + bp.vy * dt);
        bp.mesh.position.z += bp.vz * dt;
      }
      if (bp.life <= 0) {
        this.scene.remove(bp.mesh);
        if (bp.matToDispose) bp.matToDispose.dispose();
        this.bloodParticles.splice(i, 1);
      }
    }

    for (let i = this.floatingHits.length - 1; i >= 0; i--) {
      const fh = this.floatingHits[i];
      fh.life -= dt;
      fh.y += dt * 0.65;
      if (fh.life <= 0) this.floatingHits.splice(i, 1);
    }
  }

  _projectTo2D(x, y, z) {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    if (v.z > 1) return null;
    return { x: (v.x * 0.5 + 0.5) * 640, y: (-v.y * 0.5 + 0.5) * 480 };
  }

  _updateFX(dt) {
    const ctx = this.fxCtx;
    ctx.clearRect(0, 0, 640, 480);

    // Rain on 2nd Floor Terrace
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

    // Draw target lock-on marker & critical hit labels ABOVE the 3D WebGL canvas!
    const hctx = this.hudFxCtx;
    if (hctx !== ctx) hctx.clearRect(0, 0, 640, 480);

    // Auto-aim Target Reticle Marker on locked enemy
    if (this.player.isAiming && this.aimTarget && this.aimTarget.state !== ZOMBIE_STATE.DEAD) {
      const e = this.aimTarget;
      const isHead = this.player.aimPitch === 1;
      const targetY = e.type === 'crawler'
        ? 0.35
        : e.type === 'boss_tyrant'
        ? (isHead ? 2.25 : 1.55)
        : (isHead ? 1.55 : this.player.aimPitch === -1 ? 0.55 : 1.12);
      const pt = this._projectTo2D(e.x, targetY, e.z);
      if (pt) {
        const pulse = 1 + Math.sin(performance.now() * 0.014) * 0.12;
        const r = (isHead ? 13 : 16) * pulse;
        const color = isHead ? '#ffcf48' : '#ff3342';
        hctx.save();
        hctx.strokeStyle = color;
        hctx.lineWidth = 2;
        const b = 6;
        // Corner brackets
        hctx.beginPath();
        hctx.moveTo(pt.x - r, pt.y - r + b); hctx.lineTo(pt.x - r, pt.y - r); hctx.lineTo(pt.x - r + b, pt.y - r);
        hctx.moveTo(pt.x + r - b, pt.y - r); hctx.lineTo(pt.x + r, pt.y - r); hctx.lineTo(pt.x + r, pt.y - r + b);
        hctx.moveTo(pt.x + r, pt.y + r - b); hctx.lineTo(pt.x + r, pt.y + r); hctx.lineTo(pt.x + r - b, pt.y + r);
        hctx.moveTo(pt.x - r + b, pt.y + r); hctx.lineTo(pt.x - r, pt.y + r); hctx.lineTo(pt.x - r, pt.y + r - b);
        hctx.stroke();
        // Center dot
        hctx.fillStyle = color;
        hctx.beginPath();
        hctx.arc(pt.x, pt.y, 2.4, 0, Math.PI * 2);
        hctx.fill();
        hctx.restore();
      }
    }

    // Floating critical headshot labels
    for (const fh of this.floatingHits) {
      const pt = this._projectTo2D(fh.x, fh.y, fh.z);
      if (!pt) continue;
      hctx.save();
      hctx.globalAlpha = Math.min(1, fh.life * 2.2);
      hctx.font = 'bold 12px Consolas, monospace';
      hctx.textAlign = 'center';
      hctx.fillStyle = '#000';
      hctx.fillText(fh.text, pt.x + 1, pt.y + 1);
      hctx.fillStyle = '#ffdf66';
      hctx.fillText(fh.text, pt.x, pt.y);
      hctx.restore();
    }

    // Co-op Partner Name Tag (drawn safely via canvas fillText, never innerHTML!)
    if (this.coop && this.coop.isPartnerInSameRoom(this.currentRoom.id) && this.partnerMesh?.visible) {
      const ip = this.coop.getInterpolatedPartner(performance.now());
      const tagY = this.coop.partner.down ? 0.72 : 2.08;
      const pt = this._projectTo2D(ip.x, tagY, ip.z);
      if (pt) {
        const label = this.coop.partner.down
          ? `${this.coop.partner.name} [YARALI]`
          : this.coop.partner.name;
        hctx.save();
        hctx.font = 'bold 11px Consolas, monospace';
        hctx.textAlign = 'center';
        const tw = hctx.measureText(label).width + 10;
        hctx.fillStyle = this.coop.partner.down ? 'rgba(130, 14, 22, 0.85)' : 'rgba(8, 16, 28, 0.78)';
        hctx.fillRect(pt.x - tw / 2, pt.y - 12, tw, 16);
        hctx.strokeStyle = this.coop.partner.down ? '#ff7078' : '#6ec6ff';
        hctx.lineWidth = 1;
        hctx.strokeRect(pt.x - tw / 2, pt.y - 12, tw, 16);
        hctx.fillStyle = this.coop.partner.down ? '#ffe4e6' : '#e4f2ff';
        hctx.fillText(label, pt.x, pt.y);
        hctx.restore();
      }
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

  // ==================== CO-OP LIFECYCLE & SYNC HELPERS ====================
  _bootSplitChild(params) {
    const ch = CHARACTERS[params.get('char')] ? params.get('char') : (this.splitNo === 1 ? 'kerem' : 'elif');
    const nm = sanitizeName(params.get('name') || '', this.splitNo === 1 ? 'Oyuncu 1' : 'Oyuncu 2');
    const cont = params.get('cont') === '1';

    const link = window.parent?.__LIMAN_SPLIT_HOST__?.getLink(this.splitNo);
    if (!link) return;

    document.getElementById('title-screen')?.classList.add('hidden');
    const session = new CoopSession(link, { name: nm, charId: ch });

    if (this.splitNo === 1) {
      let started = false;
      const launch = () => {
        if (started) return;
        started = true;
        this.startCoopAsHost(session, ch, cont);
      };
      session.setCallbacks({
        onLobbyUpdate: () => launch()
      });
      session.markConnected();
      setTimeout(launch, 350);
    } else {
      session.setCallbacks({
        onGameStart: (payload) => this.startCoopAsGuest(session, payload)
      });
      session.markConnected();
    }
  }

  _extractSharedWorld() {
    const boss = this.enemies.find((e) => e.type === 'boss_tyrant');
    return {
      visitedRooms: [...this.state.visitedRooms],
      collectedItems: { ...this.state.collectedItems },
      collectedFiles: [...this.state.collectedFiles],
      unlockedDoors: { ...this.state.unlockedDoors },
      deadEnemies: { ...this.state.deadEnemies },
      seenCutscenes: { ...this.state.seenCutscenes },
      flags: { ...this.state.flags },
      itemBox: this.state.itemBox.map((s) => ({ ...s })),
      bossProgress: boss ? { hp: boss.hp, maxHp: boss.maxHp, dead: boss.state === ZOMBIE_STATE.DEAD } : { hp: null, maxHp: null, dead: !!this.state.deadEnemies['boss_t_liman'] }
    };
  }

  _applySharedWorld(world) {
    this.state.visitedRooms = [...world.visitedRooms];
    this.state.collectedItems = { ...world.collectedItems };
    this.state.collectedFiles = [...world.collectedFiles];
    this.state.unlockedDoors = { ...world.unlockedDoors };
    this.state.deadEnemies = { ...world.deadEnemies };
    this.state.seenCutscenes = { ...world.seenCutscenes };
    this.state.flags = { ...world.flags };
    this.state.itemBox = world.itemBox.map((s) => ({ ...s }));
  }

  _buildCoopSavePayload() {
    return {
      version: 2,
      coop: true,
      world: this._extractSharedWorld(),
      stats: { ...this.state.stats },
      host: {
        charId: this.state.charId,
        hp: this.state.hp,
        roomId: this.currentRoom.id,
        playerPos: { x: this.player.x, z: this.player.z, angle: this.player.angle },
        inventory: this.state.inventory.map((s) => ({ ...s })),
        equippedWeapon: this.state.equippedWeapon
      },
      guest: {
        ...this.coop.guestSnapshot,
        inventory: (this.coop.guestSnapshot.inventory || []).map((s) => ({ ...s }))
      }
    };
  }

  startCoopAsHost(session, charId, isContinue = false) {
    this._releaseAllTouchInputs();
    this.coop = session;
    this.coop.localCharId = charId;
    this._bindCoopSession(session);

    let saved = null;
    if (isContinue) {
      const raw = localStorage.getItem(COOP_CHECKPOINT_KEY) || localStorage.getItem(COOP_SAVE_KEY);
      if (raw) {
        try { saved = JSON.parse(raw); } catch {}
      }
    }

    const useChar = saved?.host?.charId && CHARACTERS[saved.host.charId] ? saved.host.charId : charId;
    this.charDef = CHARACTERS[useChar];
    this.state = this._createFreshState(useChar);
    this.player.down = false;
    this.player.downTimer = 0;
    this.reviveHoldTimer = 0;

    let guestInit;
    if (saved && saved.world && saved.host && saved.guest) {
      this._applySharedWorld(saved.world);
      if (saved.stats) this.state.stats = { ...this.state.stats, ...saved.stats };
      this.state.hp = Math.max(1, saved.host.hp || this.charDef.maxHp);
      this.state.roomId = ROOMS[saved.host.roomId] ? saved.host.roomId : 'R00_ATRIUM';
      this.state.playerPos = saved.host.playerPos || { x: -0.4, z: 2.2, angle: Math.PI };
      this.state.inventory = (saved.host.inventory || []).map((s) => ({ ...s }));
      this.state.equippedWeapon = saved.host.equippedWeapon ?? this.charDef.equippedWeapon;
      guestInit = saved.guest;
    } else {
      this.state.playerPos = { x: -0.45, z: 2.2, angle: Math.PI };
      const gChar = CHARACTERS[session.partner.charId] ? session.partner.charId : 'elif';
      const gDef = CHARACTERS[gChar];
      guestInit = {
        charId: gChar,
        hp: gDef.maxHp,
        roomId: 'R00_ATRIUM',
        playerPos: { x: 0.45, z: 2.2, angle: Math.PI },
        inventory: gDef.startInventory.map((s) => ({ ...s })),
        equippedWeapon: gDef.equippedWeapon
      };
    }

    this.coop.localRoom = this.state.roomId;
    this.coop.hostStartGame(this._extractSharedWorld(), guestInit, !!saved);

    document.getElementById('title-screen').classList.add('hidden');
    document.getElementById('char-select-screen').classList.add('hidden');
    document.getElementById('death-screen').classList.add('hidden');
    document.getElementById('ending-screen').classList.add('hidden');
    document.getElementById('pause-screen')?.classList.add('hidden');
    document.getElementById('hud-top').classList.remove('hidden');

    this._rebuildPlayerMesh();
    this.inGameplay = true;

    const enterWorld = () => {
      this.paused = false;
      this.loadRoom(this.state.roomId, this.state.playerPos, false);
      this.saveCheckpoint();
      this.showRadio(saved ? 'Co-op kayıt yüklendi! Birlikte hayatta kalın!' : '2 oyunculu Co-op başladı! [V] ile hızlı mesaj gönderebilirsin.');
    };

    if (saved) enterWorld();
    else this.cutscene.play('intro', enterWorld);
  }

  startCoopAsGuest(session, { world, guestInit, isContinue }) {
    this._releaseAllTouchInputs();
    this.coop = session;
    this._bindCoopSession(session);

    const ch = CHARACTERS[guestInit.charId] ? guestInit.charId : 'elif';
    this.charDef = CHARACTERS[ch];
    this.state = this._createFreshState(ch);
    this._applySharedWorld(world);
    this.state.hp = Math.max(1, guestInit.hp || this.charDef.maxHp);
    this.state.roomId = ROOMS[guestInit.roomId] ? guestInit.roomId : 'R00_ATRIUM';
    this.state.playerPos = guestInit.playerPos || { x: 0.45, z: 2.2, angle: Math.PI };
    this.state.inventory = (guestInit.inventory || []).map((s) => ({ ...s }));
    this.state.equippedWeapon = guestInit.equippedWeapon ?? this.charDef.equippedWeapon;
    this.player.down = false;
    this.player.downTimer = 0;
    this.reviveHoldTimer = 0;
    this._guestLastCpRoom = this.state.roomId;
    this._guestLastCpPos = { ...this.state.playerPos };

    document.getElementById('title-screen').classList.add('hidden');
    document.getElementById('char-select-screen').classList.add('hidden');
    document.getElementById('death-screen').classList.add('hidden');
    document.getElementById('ending-screen').classList.add('hidden');
    document.getElementById('pause-screen')?.classList.add('hidden');
    document.getElementById('hud-top').classList.remove('hidden');

    this._rebuildPlayerMesh();
    this.inGameplay = true;

    const enterWorld = () => {
      this.paused = false;
      this.loadRoom(this.state.roomId, this.state.playerPos, false);
      this.syncCoopInventory();
      this.showRadio(isContinue ? 'Co-op kayda bağlandın!' : '2 oyunculu Co-op başladı! [V] ile hızlı mesaj gönderebilirsin.');
    };

    if (isContinue) enterWorld();
    else this.cutscene.play('intro', enterWorld);
  }

  _bindCoopSession(session) {
    session.setCallbacks({
      getEnemySnapshot: () => this.enemies.map((e) => e.getSnapshot()),

      onEnemySnapshot: (roomId, list) => {
        if (roomId !== this.currentRoom.id) return;
        for (const s of list) {
          const e = this.enemies.find((x) => x.id === s.id);
          if (!e) continue;
          e.applyRemoteSnapshot(s, false);
          if (e.type === 'boss_tyrant') this._updateBossBar(e);
        }
      },

      onEnemySyncImmediate: (roomId, list) => {
        if (roomId !== this.currentRoom.id) return;
        for (const s of list) {
          const e = this.enemies.find((x) => x.id === s.id);
          if (!e) continue;
          e.applyRemoteSnapshot(s, true);
          if (e.type === 'boss_tyrant') this._updateBossBar(e);
        }
      },

      onRemoteEnemyHit: ({ roomId, enemyId, damage, isHeadshot, isHeavy, dx, dz }) => {
        if (roomId !== this.currentRoom.id) return;
        if (!this.coop?.isSimulatingRoom(roomId)) return;
        const enemy = this.enemies.find((e) => e.id === enemyId);
        if (!enemy || enemy.state === ZOMBIE_STATE.DEAD) return;
        const killed = enemy.takeDamage(
          damage,
          { x: dx, z: dz },
          isHeavy,
          isHeadshot,
          this.audio,
          (nx, nz, r) => this._resolveCollision(nx, nz, r)
        );
        this._spawnBlood(enemy.x, enemy.z, isHeadshot ? 10 : 6, isHeadshot);
        if (enemy.type === 'boss_tyrant') this._updateBossBar(enemy);
        if (killed) this._onEnemyKilled(enemy, isHeadshot, true);
      },

      onRemoteEnemyDead: ({ roomId, enemyId, isHeadshot }) => {
        const wasDead = !!this.state.deadEnemies[enemyId];
        this.state.deadEnemies[enemyId] = true;
        if (!wasDead) this.state.stats.kills++;
        if (roomId === this.currentRoom.id) {
          const enemy = this.enemies.find((e) => e.id === enemyId);
          if (enemy && enemy.state !== ZOMBIE_STATE.DEAD) {
            enemy.hp = 0;
            enemy.state = ZOMBIE_STATE.DEAD;
            enemy.deathProg = 0.05;
            if (isHeadshot && enemy.type !== 'boss_tyrant' && enemy.mesh.userData.head) {
              enemy.headPopped = true;
              enemy.mesh.userData.head.visible = false;
            }
            this.audio.playZombie('die');
          }
        }
        if (enemyId === 'boss_t_liman') {
          this.state.flags.bossDefeated = true;
          document.getElementById('boss-hud').classList.add('hidden');
          this.triggerEnding();
        }
      },

      onPartnerShot: (weaponId) => {
        this.audio.playWeapon(weaponId);
        for (const enemy of this.enemies) {
          if (enemy.state !== ZOMBIE_STATE.DEAD) enemy.alert();
        }
      },

      onRemotePlayerDamage: (dmg, by) => {
        this._onPlayerHit(dmg, by);
      },

      onHostPickupRequest: (roomId, pDef) => {
        if (this.state.collectedItems[pDef.id]) return false;
        this.state.collectedItems[pDef.id] = true;
        if (roomId === this.currentRoom.id) {
          const p = this.pickupMeshes.find((x) => x.def.id === pDef.id);
          if (p) {
            this.scene.remove(p.mesh);
            this.pickupMeshes = this.pickupMeshes.filter((x) => x !== p);
          }
        }
        const iDef = ITEMS[pDef.itemId];
        if (iDef?.type === 'key' || iDef?.type === 'weapon') this.saveCheckpoint();
        return true;
      },

      onPickupGranted: ({ roomId, pickupId, itemId, qty, forMe }) => {
        this.state.collectedItems[pickupId] = true;
        if (roomId === this.currentRoom.id) {
          const p = this.pickupMeshes.find((x) => x.def.id === pickupId);
          if (p) {
            this.scene.remove(p.mesh);
            this.pickupMeshes = this.pickupMeshes.filter((x) => x !== p);
          }
        }
        if (forMe) {
          const def = ITEMS[itemId];
          this.addItem(itemId, qty);
          this.syncCoopInventory();
          this.audio.playUI('pickup');
          if (def) {
            this.showMessage(`"${def.name}"${qty > 1 ? ` (x${qty})` : ''} envanterine eklendi.`);
          }
        }
      },

      onPickupRefused: () => {
        this.audio.playUI('cancel');
        this.showRadio('Bu eşya zaten alınmış.');
      },

      onRemoteDoorUnlock: (doorId) => {
        this.state.unlockedDoors[doorId] = true;
        this.audio.playUI('tick');
        if (this.coop?.role === 'host') this.saveCheckpoint();
      },

      onRemoteFlag: (k, v) => {
        this.state.flags[k] = v;
        if (k === 'generatorPower' && v) {
          this.showRadio('Yedek jeneratör aktif edildi! 2. Kat Dış Teras kapısı artık açılabilir!');
        }
        if (this.coop?.role === 'host') this.saveCheckpoint();
      },

      onRemoteFile: (fileId) => {
        if (!this.state.collectedFiles.includes(fileId)) {
          this.state.collectedFiles.push(fileId);
        }
      },

      onRemoteCutsceneSeen: (csId) => {
        this.state.seenCutscenes[csId] = true;
      },

      onRemoteCutsceneSkip: () => {
        if (this.cutscene.active) this.cutscene.finish(true);
      },

      onPartnerEnteredRoom: (newRoom) => {
        if (!this.state.visitedRooms.includes(newRoom)) {
          this.state.visitedRooms.push(newRoom);
        }
      },

      onPartnerDownChanged: (isDown) => {
        if (isDown) {
          this.showRadio(`⚠ ${this.coop.partner.name} YARALI! Kaldırmak için yanında ETKİLEŞİM'e basılı tut!`);
          if (this.player.down) {
            this._triggerCoopGameOver(true);
          }
        }
      },

      onRevivedByPartner: (hpPct) => {
        if (!this.player.down) return;
        this.player.down = false;
        this.player.downTimer = 0;
        this.state.hp = Math.max(1, Math.ceil(this.charDef.maxHp * hpPct));
        this.player.invulnTimer = 1.5;
        this.audio.playUI('pickup');
        this.coop?.sendDownState(false, this.state.hp);
        this.showRadio(`${this.coop.partner.name} seni ayağa kaldırdı! (${this.state.hp} HP)`);
      },

      onHealedByPartner: (amount, revive) => {
        if (this.player.down && revive) {
          this.player.down = false;
          this.player.downTimer = 0;
          this.state.hp = Math.min(this.charDef.maxHp, Math.max(Math.ceil(this.charDef.maxHp * 0.35), amount));
          this.player.invulnTimer = 1.5;
          this.coop?.sendDownState(false, this.state.hp);
          this.showRadio(`${this.coop.partner.name} şifalı eşyayla seni ayağa kaldırdı!`);
        } else {
          this.state.hp = Math.min(this.charDef.maxHp, this.state.hp + amount);
          this.showRadio(`${this.coop.partner.name} seni iyileştirdi! (${Math.ceil(this.state.hp)} HP)`);
        }
        this.audio.playUI('pickup');
      },

      onRemoteGameOver: () => {
        this._triggerCoopGameOver(false);
      },

      onRemoteEnding: () => {
        this.triggerEnding();
      },

      onBossCall: () => {
        this.showRadio(`⚠ ${this.coop.partner.name} 2. Kat Dış Teras'ta! T-LİMAN Boss savaşı için oraya gel!`);
      },

      onPartnerPing: (_idx, text, name) => {
        this.coopMenu?.showPingToast(name, text);
      },

      onReceiveGiveItem: (itemId, qty) => {
        if (!this.isPartnerWithin(2.8)) return false;
        if (!this.canAddItem(itemId, qty)) return false;
        const added = this.addItem(itemId, qty);
        if (!added) return false;
        this.syncCoopInventory();
        this.audio.playUI('pickup');
        const def = ITEMS[itemId];
        this.showRadio(`${this.coop.partner.name} sana "${def?.name || itemId}" verdi!`);
        if (this.inventoryUI.isOpen()) this.inventoryUI.renderItems();
        return true;
      },

      onGiveItemResult: (ok, pg) => {
        if (ok) {
          let idx = pg.slotIndex;
          if (!this.state.inventory[idx] || this.state.inventory[idx].id !== pg.itemId) {
            idx = this.state.inventory.findIndex((s) => s.id === pg.itemId);
          }
          if (idx !== -1) {
            const slot = this.state.inventory[idx];
            if (this.state.equippedWeapon === slot.id) {
              this.state.equippedWeapon = null;
              this.syncWeaponVisual();
            }
            this.state.inventory.splice(idx, 1);
          }
          this.syncCoopInventory();
          this.audio.playUI('confirm');
          this.inventoryUI.selectedIndex = -1;
          this.inventoryUI._setCombineFeedback('Eşya arkadaşına verildi.', 'ok');
          if (this.inventoryUI.isOpen()) this.inventoryUI.renderItems();
        } else {
          this.audio.playUI('cancel');
          this.inventoryUI._setCombineFeedback('Arkadaşının envanteri dolu!', 'err');
          if (this.inventoryUI.isOpen()) this.inventoryUI.renderSelectionDetails();
        }
      },

      onHostBoxPut: (itemId, qty) => {
        this.state.itemBox.push({ id: itemId, qty });
        this.coop?.hostBroadcastItemBox(this.state.itemBox);
        if (!document.getElementById('itembox-screen').classList.contains('hidden')) {
          this.inventoryUI.renderItemBox();
        }
      },

      onHostBoxTake: (idx, itemId) => {
        const slot = this.state.itemBox[idx];
        if (!slot || slot.id !== itemId) return null;
        this.state.itemBox.splice(idx, 1);
        this.coop?.hostBroadcastItemBox(this.state.itemBox);
        if (!document.getElementById('itembox-screen').classList.contains('hidden')) {
          this.inventoryUI.renderItemBox();
        }
        return slot;
      },

      onGuestBoxTakeGranted: (itemId, qty) => {
        this.state.inventory.push({ id: itemId, qty });
        this.syncCoopInventory();
        this.audio.playUI('confirm');
        if (!document.getElementById('itembox-screen').classList.contains('hidden')) {
          this.inventoryUI.renderItemBox();
        }
      },

      onRemoteBoxSync: (box) => {
        this.state.itemBox = box;
        if (!document.getElementById('itembox-screen').classList.contains('hidden')) {
          this.inventoryUI.renderItemBox();
        }
      },

      onRemoteCheckpointSaved: () => {
        this._guestLastCpRoom = this.currentRoom.id;
        this._guestLastCpPos = { x: this.player.x, z: this.player.z, angle: this.player.angle };
        const toast = document.getElementById('checkpoint-toast');
        toast.classList.remove('hidden');
        this.checkpointToastTimer = 2.6;
      },

      onRemoteCheckpointLoad: ({ world, guestInit }) => {
        this._applySharedWorld(world);
        this.charDef = CHARACTERS[guestInit.charId] || this.charDef;
        this.state.charId = this.charDef.id;
        this.state.hp = Math.max(1, guestInit.hp || this.charDef.maxHp);
        this.state.roomId = guestInit.roomId;
        this.state.playerPos = guestInit.playerPos;
        this.state.inventory = guestInit.inventory.map((s) => ({ ...s }));
        this.state.equippedWeapon = guestInit.equippedWeapon;
        this.player.down = false;
        this.player.downTimer = 0;
        this.reviveHoldTimer = 0;
        this._rebuildPlayerMesh();
        document.getElementById('death-screen').classList.add('hidden');
        this.inGameplay = true;
        this.paused = false;
        this.loadRoom(this.state.roomId, this.state.playerPos, false);
        this.showRadio('Son ortak Checkpoint\'ten devam ediliyor!');
      },

      onConnectionWarning: (show) => {
        this.coopMenu?.setConnectionWarning(show);
      },

      onDisconnect: (reason) => {
        const wasHost = this.coop?.role === 'host';
        this._endCoopCleanup();
        if (wasHost) {
          this.showMessage(`${reason || 'Arkadaşının bağlantısı koptu.'} Mevcut dünya durumuyla tek başına devam ediyorsun.`);
        } else {
          this.returnToTitle();
          this.coopMenu?._showError(reason || 'Kurucu ile bağlantı koptu.');
        }
      }
    });
  }

  _endCoopCleanup() {
    if (this.coop) {
      this.coop.close();
      this.coop = null;
    }
    if (this.partnerMesh) {
      this.scene.remove(this.partnerMesh);
      this.partnerMesh = null;
      this.partnerCharId = null;
      this.partnerWeaponVisual = null;
    }
    this.coopMenu?.hideAllGameHUD();
    const loadBtn = document.getElementById('death-load-btn');
    if (loadBtn) loadBtn.classList.remove('hidden');
    const cpBtn = document.getElementById('death-checkpoint-btn');
    if (cpBtn) {
      cpBtn.disabled = false;
      cpBtn.textContent = "SON CHECKPOINT'TEN DEVAM";
    }
  }

  _triggerCoopGameOver(broadcast) {
    if (!this.inGameplay) return;
    this.inGameplay = false;
    this.paused = true;
    this._releaseAllTouchInputs();
    this.audio.stopAmbient();
    if (broadcast) this.coop?.sendGameOver();

    const cpBtn = document.getElementById('death-checkpoint-btn');
    const loadBtn = document.getElementById('death-load-btn');
    if (loadBtn) loadBtn.classList.add('hidden');
    if (cpBtn) {
      if (this.coop?.role === 'host') {
        cpBtn.disabled = false;
        cpBtn.textContent = "CHECKPOINT'TEN DEVAM";
      } else {
        cpBtn.disabled = true;
        cpBtn.textContent = 'KURUCUNUN DEVAM ETMESİ BEKLENİYOR...';
      }
    }
    document.getElementById('death-screen').classList.remove('hidden');
  }

  restoreCoopCheckpoint() {
    if (!this.coop || this.coop.role !== 'host') return;
    let snap = this.coop.lastCheckpointData;
    if (!snap) {
      try { snap = JSON.parse(localStorage.getItem(COOP_CHECKPOINT_KEY) || 'null'); } catch {}
    }
    if (!snap || !snap.world || !snap.host || !snap.guest) {
      this.startCoopAsHost(this.coop, this.state.charId, false);
      return;
    }

    this._applySharedWorld(snap.world);
    this.charDef = CHARACTERS[snap.host.charId] || this.charDef;
    this.state.charId = this.charDef.id;
    this.state.hp = Math.max(1, snap.host.hp || this.charDef.maxHp);
    this.state.roomId = ROOMS[snap.host.roomId] ? snap.host.roomId : 'R00_ATRIUM';
    this.state.playerPos = snap.host.playerPos || { x: -0.4, z: 2.2, angle: Math.PI };
    this.state.inventory = (snap.host.inventory || []).map((s) => ({ ...s }));
    this.state.equippedWeapon = snap.host.equippedWeapon;
    this.player.down = false;
    this.player.downTimer = 0;
    this.reviveHoldTimer = 0;
    this.coop.partner.down = false;

    this._rebuildPlayerMesh();
    document.getElementById('death-screen').classList.add('hidden');
    this.inGameplay = true;
    this.paused = false;

    this.coop.localRoom = this.state.roomId;
    this.coop.hostBroadcastCheckpointRestore(snap.world, snap.guest);
    this.loadRoom(this.state.roomId, this.state.playerPos, false);
    this.showRadio('Son ortak Checkpoint\'ten devam ediliyor!');
  }

  _respawnFromDown() {
    this.player.down = false;
    this.player.downTimer = 0;
    this.state.hp = Math.max(1, Math.ceil(this.charDef.maxHp * 0.5));
    this.player.invulnTimer = 2.0;
    this.coop?.sendDownState(false, this.state.hp);

    let targetRoom = 'R00_ATRIUM';
    let targetPos = { x: 0, z: 2.2, angle: Math.PI };
    if (this.coop?.role === 'host' && this.coop.lastCheckpointData?.host) {
      targetRoom = this.coop.lastCheckpointData.host.roomId || 'R00_ATRIUM';
      targetPos = this.coop.lastCheckpointData.host.playerPos || targetPos;
    } else if (this._guestLastCpRoom && ROOMS[this._guestLastCpRoom]) {
      targetRoom = this._guestLastCpRoom;
      targetPos = this._guestLastCpPos || targetPos;
    }
    this.loadRoom(targetRoom, targetPos, false);
    this.showRadio('Süre doldu — son checkpoint odasında %50 canla yeniden doğdun!');
  }

  _updatePlayerBackgroundCoop(dt) {
    const p = this.player;
    p.idleTime += dt;
    if (p.fireCooldown > 0) p.fireCooldown = Math.max(0, p.fireCooldown - dt);
    if (p.muzzleTimer > 0) p.muzzleTimer = Math.max(0, p.muzzleTimer - dt);
    if (p.dodgeCooldown > 0) p.dodgeCooldown = Math.max(0, p.dodgeCooldown - dt);
    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    if (p.hurtFlash > 0) {
      p.hurtFlash = Math.max(0, p.hurtFlash - dt * 1.35);
      document.getElementById('damage-vignette').style.opacity = String(Math.min(1, p.hurtFlash));
    }
    if (p.down) {
      p.downTimer = Math.max(0, p.downTimer - dt);
      if (p.downTimer <= 0) {
        if (this.coop?.partner?.down) this._triggerCoopGameOver(true);
        else this._respawnFromDown();
      }
    }
    this._animatePlayer(dt, 0, false, (this.state.hp / this.charDef.maxHp) < 0.35);
  }

  isPartnerWithin(maxDist) {
    if (!this.coop) return false;
    return this.coop.getPartnerDistance(this.player.x, this.player.z, this.currentRoom.id) <= maxDist;
  }

  syncCoopInventory() {
    if (this.coop?.role === 'guest') {
      this.coop.sendGuestInventorySync(this.state, {
        x: this.player.x,
        z: this.player.z,
        angle: this.player.angle
      });
    }
  }

  giveItemToPartner(slotIndex) {
    if (!this.coop || !this.isPartnerWithin(2.5)) {
      this.audio.playUI('cancel');
      return false;
    }
    const slot = this.state.inventory[slotIndex];
    if (!slot) return false;
    const sent = this.coop.requestGiveItem(slotIndex, slot.id, slot.qty);
    if (sent) {
      this.audio.playUI('tick');
      this.inventoryUI._setCombineFeedback('Arkadaşına gönderiliyor...', 'info');
    }
    return sent;
  }

  healPartnerWithSlot(slotIndex) {
    if (!this.coop || !this.isPartnerWithin(2.5)) {
      this.audio.playUI('cancel');
      return false;
    }
    const slot = this.state.inventory[slotIndex];
    if (!slot) return false;
    const def = ITEMS[slot.id];
    if (!def || def.type !== 'heal') return false;
    this.consumeSlot(slotIndex, 1);
    this.syncCoopInventory();
    this.coop.sendHealPartner(def.healAmount, !!this.coop.partner.down);
    this.audio.playUI('pickup');
    this.showRadio(`${this.coop.partner.name} için "${def.name}" kullandın!`);
    return true;
  }

  _getLocalAnimState() {
    const p = this.player;
    if (p.down) return 'down';
    if (p.dodgeTimer > 0) return 'dodge';
    if (p.hurtFlash > 0.45) return 'hurt';
    if (p.isAiming) return 'aim';
    if (Math.abs(this._lastMoveNorm || 0) > 0.05) return this._lastRunning ? 'run' : 'walk';
    return 'idle';
  }

  _updatePartnerModel(dt) {
    if (!this.coop) return;
    const partner = this.coop.partner;
    const sameRoom = this.coop.isPartnerInSameRoom(this.currentRoom.id);

    if (!sameRoom) {
      if (this.partnerMesh) this.partnerMesh.visible = false;
      return;
    }

    const wantedChar = CHARACTERS[partner.charId] ? partner.charId : 'elif';
    if (!this.partnerMesh || this.partnerCharId !== wantedChar) {
      if (this.partnerMesh) this.scene.remove(this.partnerMesh);
      this.partnerMesh = createPlayerModel(CHARACTERS[wantedChar]);
      this.partnerCharId = wantedChar;
      this.partnerWeaponVisual = null;
      this.scene.add(this.partnerMesh);
    }

    this.partnerMesh.visible = true;
    if (this.partnerWeaponVisual !== partner.weapon) {
      this.partnerWeaponVisual = partner.weapon;
      setPlayerWeaponVisual(this.partnerMesh, partner.weapon);
    }

    const ip = this.coop.getInterpolatedPartner(performance.now());
    this.partnerMesh.position.set(ip.x, 0, ip.z);
    this.partnerMesh.rotation.y = ip.angle;

    this._animatePartnerMesh(dt, partner);
  }

  _animatePartnerMesh(dt, partner) {
    const u = this.partnerMesh.userData;
    const pa = this.partnerAnim;
    pa.idleTime += dt;
    const st = partner.animState || 'idle';
    const isRunning = st === 'run';
    const isMoving = st === 'walk' || st === 'run' || (st === 'down' && Math.abs(partner.moveNorm) > 0.05);
    const injured = (partner.hp / Math.max(1, partner.maxHp || 100)) < 0.35;

    if (isMoving) {
      pa.animTime += dt * (isRunning ? 10.6 : 6.4);
    }

    if (st === 'down' || partner.down) {
      const crawl = isMoving ? Math.sin(pa.animTime * 0.9) * 0.35 : 0;
      u.bodyPivot.rotation.x = damp(u.bodyPivot.rotation.x, 1.18, 12, dt);
      u.bodyPivot.position.y = damp(u.bodyPivot.position.y, 0.24, 12, dt);
      u.torsoGroup.rotation.x = damp(u.torsoGroup.rotation.x, 0.15, 12, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -1.6 + crawl, 12, dt);
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -1.6 - crawl, 12, dt);
      u.aimLine.visible = false;
      u.muzzleFlash.visible = false;
      return;
    }

    if (st === 'dodge') {
      u.bodyPivot.rotation.x = damp(u.bodyPivot.rotation.x, -0.34, 18, dt);
      u.bodyPivot.position.y = damp(u.bodyPivot.position.y, 0.04, 16, dt);
    } else {
      u.bodyPivot.rotation.x = damp(u.bodyPivot.rotation.x, 0, 14, dt);
      const bobY = isMoving ? Math.abs(Math.sin(pa.animTime)) * (isRunning ? 0.042 : 0.022) : 0;
      u.bodyPivot.position.y = damp(u.bodyPivot.position.y, bobY, 16, dt);
    }

    const amp = isMoving ? (isRunning ? 0.72 : 0.46) : 0;
    const swing = isMoving ? Math.sin(pa.animTime) * amp : 0;
    u.leftLegPivot.rotation.x = damp(u.leftLegPivot.rotation.x, swing, 16, dt);
    u.rightLegPivot.rotation.x = damp(u.rightLegPivot.rotation.x, -swing, 16, dt);
    u.leftKnee.rotation.x = damp(u.leftKnee.rotation.x, isMoving ? Math.max(0, -swing) * 0.7 : 0.03, 16, dt);
    u.rightKnee.rotation.x = damp(u.rightKnee.rotation.x, isMoving ? Math.max(0, swing) * 0.7 : 0.03, 16, dt);

    const breath = Math.sin(pa.idleTime * 2.1);
    u.torsoGroup.position.y = damp(u.torsoGroup.position.y, 0.95 + breath * 0.006, 12, dt);
    const recoil = partner.recoilTimer > 0 ? Math.min(1, partner.recoilTimer / 0.14) : 0;
    const isAim = st === 'aim';
    u.torsoGroup.rotation.x = damp(u.torsoGroup.rotation.x, isAim ? -recoil * 0.12 : (isRunning ? 0.17 : st === 'hurt' ? -0.18 : 0.02), 14, dt);
    u.torsoGroup.rotation.z = damp(u.torsoGroup.rotation.z, injured ? 0.12 : 0, 12, dt);

    if (isAim) {
      const pitchOff = partner.aimPitch === 1 ? -0.34 : partner.aimPitch === -1 ? 0.38 : 0;
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, -Math.PI / 2 + pitchOff - recoil * 0.25, 20, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, -Math.PI / 2.25 + pitchOff, 18, dt);
      u.leftArmPivot.rotation.z = damp(u.leftArmPivot.rotation.z, 0.22, 16, dt);
      u.rightElbow.rotation.x = damp(u.rightElbow.rotation.x, -0.08, 18, dt);
      u.leftElbow.rotation.x = damp(u.leftElbow.rotation.x, -0.36, 18, dt);
      u.aimLine.visible = partner.weapon !== 'knife' && !!partner.weapon;
    } else {
      u.rightArmPivot.rotation.x = damp(u.rightArmPivot.rotation.x, isMoving ? -swing * 0.65 : breath * 0.03, 14, dt);
      u.leftArmPivot.rotation.x = damp(u.leftArmPivot.rotation.x, isMoving ? swing * 0.65 : -breath * 0.03, 14, dt);
      u.leftArmPivot.rotation.z = damp(u.leftArmPivot.rotation.z, 0.095, 14, dt);
      u.rightArmPivot.rotation.z = damp(u.rightArmPivot.rotation.z, -0.095, 14, dt);
      u.rightElbow.rotation.x = damp(u.rightElbow.rotation.x, isMoving ? (isRunning ? -0.82 : -0.34) : -0.18, 14, dt);
      u.leftElbow.rotation.x = damp(u.leftElbow.rotation.x, isMoving ? (isRunning ? -0.82 : -0.34) : -0.18, 14, dt);
      u.aimLine.visible = false;
    }

    u.muzzleFlash.visible = partner.muzzleTimer > 0;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__LIMAN_RE__ = new LimanREGame();
});
