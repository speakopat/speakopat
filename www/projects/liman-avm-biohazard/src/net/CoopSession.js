/**
 * CoopSession.js — Authoritative Co-op Protocol & State Sync (Pure Logic, NO DOM)
 * Works identically over Online WebRTC (CoopLink) and Split-Screen in-memory link.
 * Host is authoritative over shared world state, pickups, doors, puzzles, item box,
 * room enemy simulation authority (`yetki`), checkpoints, and co-op saves.
 */
import { ROOMS } from '../data/rooms.js';
import { ITEMS, FILES } from '../data/items.js';
import { CHARACTERS } from '../data/characters.js';
import { ZOMBIE_STATE } from '../engine/ZombieAI.js';

export const QUICK_PINGS = [
  'Buraya gel',
  'Yardım et',
  'Teşekkürler',
  'Bekle'
];

export const COOP_SAVE_KEY = 'bandirma_liman_re1_save_v2_coop';
export const COOP_CHECKPOINT_KEY = 'bandirma_liman_re1_checkpoint_v2_coop';

const VALID_ROOMS = new Set(Object.keys(ROOMS));
const VALID_ITEMS = new Set(Object.keys(ITEMS));
const VALID_FILES = new Set(Object.keys(FILES));
const VALID_CHARS = new Set(Object.keys(CHARACTERS));
const VALID_ENEMY_STATES = new Set(Object.values(ZOMBIE_STATE));
const VALID_ANIM_STATES = new Set(['idle', 'walk', 'run', 'aim', 'dodge', 'hurt', 'down']);
const VALID_FLAGS = new Set(['shotgunUnlocked', 'generatorPower', 'bossDefeated']);
const VALID_CUTSCENES = new Set(['intro', 'first_zombie', 'hunter_reveal', 'generator_on', 'boss_intro']);

const VALID_PICKUPS_BY_ROOM = new Map();
const VALID_DOORS = new Set();
const VALID_ENEMIES = new Set();

for (const [rId, room] of Object.entries(ROOMS)) {
  const pMap = new Map();
  for (const it of room.items || []) pMap.set(it.id, it);
  VALID_PICKUPS_BY_ROOM.set(rId, pMap);
  for (const d of room.doors || []) VALID_DOORS.add(d.id);
  for (const e of room.enemies || []) VALID_ENEMIES.add(e.id);
}

export function sanitizeName(raw, fallback = 'Oyuncu') {
  if (typeof raw !== 'string') return fallback;
  const clean = raw.replace(/[\x00-\x1F\x7F<>]/g, '').trim().slice(0, 16);
  return clean || fallback;
}

function validNum(v, min, max, fallback = null) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return fallback;
  return Math.max(min, Math.min(max, v));
}

function validInt(v, min, max, fallback = null) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return fallback;
  const n = Math.round(v);
  if (n < min || n > max) return fallback;
  return n;
}

function sanitizeInventory(raw, maxSlots = 8) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const s of raw) {
    if (out.length >= maxSlots) break;
    if (!s || typeof s !== 'object') continue;
    if (!VALID_ITEMS.has(s.id)) continue;
    const qty = validInt(s.qty, 0, 999, null);
    if (qty === null) continue;
    // Weapons can have 0 ammo in clip
    const def = ITEMS[s.id];
    if (qty === 0 && def.type !== 'weapon') continue;
    out.push({ id: s.id, qty });
  }
  return out;
}

function sanitizeWorldState(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const visitedRooms = Array.isArray(src.visitedRooms)
    ? [...new Set(src.visitedRooms.filter((r) => VALID_ROOMS.has(r)))]
    : ['R00_ATRIUM'];
  if (!visitedRooms.includes('R00_ATRIUM')) visitedRooms.unshift('R00_ATRIUM');

  const collectedItems = {};
  if (src.collectedItems && typeof src.collectedItems === 'object') {
    for (const [k, v] of Object.entries(src.collectedItems)) {
      if (v && typeof k === 'string' && k.length <= 64) collectedItems[k] = true;
    }
  }

  const collectedFiles = Array.isArray(src.collectedFiles)
    ? [...new Set(src.collectedFiles.filter((f) => VALID_FILES.has(f)))]
    : [];

  const unlockedDoors = {};
  if (src.unlockedDoors && typeof src.unlockedDoors === 'object') {
    for (const [k, v] of Object.entries(src.unlockedDoors)) {
      if (v && VALID_DOORS.has(k)) unlockedDoors[k] = true;
    }
  }

  const deadEnemies = {};
  if (src.deadEnemies && typeof src.deadEnemies === 'object') {
    for (const [k, v] of Object.entries(src.deadEnemies)) {
      if (v && VALID_ENEMIES.has(k)) deadEnemies[k] = true;
    }
  }

  const seenCutscenes = {};
  if (src.seenCutscenes && typeof src.seenCutscenes === 'object') {
    for (const [k, v] of Object.entries(src.seenCutscenes)) {
      if (v && VALID_CUTSCENES.has(k)) seenCutscenes[k] = true;
    }
  }

  const flags = {
    shotgunUnlocked: !!src.flags?.shotgunUnlocked,
    generatorPower: !!src.flags?.generatorPower,
    bossDefeated: !!src.flags?.bossDefeated
  };

  const itemBox = sanitizeInventory(src.itemBox, 64);

  const bossProgress = {
    hp: validNum(src.bossProgress?.hp, 0, 2000, null),
    maxHp: validNum(src.bossProgress?.maxHp, 1, 2000, null),
    dead: !!src.bossProgress?.dead || !!deadEnemies['boss_t_liman']
  };

  return {
    visitedRooms,
    collectedItems,
    collectedFiles,
    unlockedDoors,
    deadEnemies,
    seenCutscenes,
    flags,
    itemBox,
    bossProgress
  };
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function lerpAngle(a, b, t) {
  return a + wrapAngle(b - a) * t;
}

export class CoopSession {
  constructor(link, opts = {}) {
    this.link = link;
    this.role = link.role; // 'host' | 'guest'
    this.isSplit = !!link.isSplit;
    this.connected = !!link.connected;
    this.closed = false;

    this.localName = sanitizeName(opts.name, this.role === 'host' ? 'Oyuncu 1' : 'Oyuncu 2');
    this.localCharId = VALID_CHARS.has(opts.charId) ? opts.charId : 'kerem';
    this.localRoom = 'R00_ATRIUM';
    this.localDown = false;

    // Test hook shape: { role, partner: { name, room, x, z, hp, down }, connected }
    this.partner = {
      name: this.role === 'host' ? 'Oyuncu 2' : 'Oyuncu 1',
      charId: 'elif',
      room: 'R00_ATRIUM',
      x: 0.6,
      z: 2.2,
      angle: Math.PI,
      hp: 100,
      maxHp: 100,
      down: false,
      downTimer: 0,
      animState: 'idle',
      weapon: 'pistol',
      aimPitch: 0,
      moveNorm: 0,
      muzzleTimer: 0,
      recoilTimer: 0,
      animTime: 0,
      idleTime: 0
    };

    // Interpolation buffer for ~120 ms smoothing
    this._partnerSamples = [];
    this._interpDelayMs = 120;

    // Room simulation authority map (roomId -> 'host' | 'guest')
    this.roomAuthority = {};
    this._hostRoom = 'R00_ATRIUM';
    this._guestRoom = 'R00_ATRIUM';
    this._roomFirst = { R00_ATRIUM: 'host' };

    // Pending reliable requests
    this._pendingPickups = new Set();
    this._pendingGive = null; // { reqId, slotIndex, itemId, qty, timer }
    this._giveSeq = 1;

    // Host copy of guest's latest inventory/state for co-op saves & checkpoints
    this.guestSnapshot = {
      charId: 'elif',
      hp: 100,
      roomId: 'R00_ATRIUM',
      playerPos: { x: 0.6, z: 2.2, angle: Math.PI },
      inventory: CHARACTERS.elif.startInventory.map((s) => ({ ...s })),
      equippedWeapon: CHARACTERS.elif.equippedWeapon
    };

    // Shared checkpoint data held by host
    this.lastCheckpointData = null;

    // Timers (send cadences & keep-alive)
    this._playerSendAccum = 0;
    this._enemySendAccum = 0;
    this._lastRecvAt = Date.now();
    this._waitingBanner = false;
    this._keepAliveTick = 0;
    this._started = false;
    this._bossAlerted = false;

    // Callbacks provided by main.js / CoopMenu.js (NO DOM inside CoopSession!)
    this.cb = opts.callbacks || {};

    this._unsubMsg = this.link.onMessage((msg) => this._onRawMessage(msg));
    this._unsubClose = this.link.onClose((info) => this._handleTransportClose(info));

    // Keep-alive & disconnect monitor via setInterval (survives background tab better than rAF)
    this._keepAliveInterval = setInterval(() => this._onKeepAliveTick(), 1000);
  }

  setCallbacks(callbacks) {
    this.cb = { ...this.cb, ...callbacks };
  }

  markConnected() {
    this.connected = true;
    this._lastRecvAt = Date.now();
    this.sendHello();
  }

  sendHello() {
    this.link.tell({
      t: 'hello',
      name: this.localName,
      charId: this.localCharId
    });
  }

  setLocalCharacter(charId) {
    if (!VALID_CHARS.has(charId)) return;
    this.localCharId = charId;
    this.link.tell({ t: 'char', charId });
  }

  // Host starts the game for both players
  hostStartGame(worldState, guestInit, isContinue = false) {
    if (this.role !== 'host') return;
    this._started = true;
    const cleanWorld = sanitizeWorldState(worldState);
    this._hostRoom = this.localRoom;
    this._guestRoom = guestInit?.roomId && VALID_ROOMS.has(guestInit.roomId) ? guestInit.roomId : 'R00_ATRIUM';
    this._roomFirst = {};
    this._roomFirst[this._hostRoom] = 'host';
    if (this._guestRoom !== this._hostRoom) this._roomFirst[this._guestRoom] = 'guest';
    this.roomAuthority[this._hostRoom] = 'host';
    this.roomAuthority[this._guestRoom] = this._guestRoom === this._hostRoom ? 'host' : 'guest';

    if (guestInit) {
      this.guestSnapshot = {
        charId: VALID_CHARS.has(guestInit.charId) ? guestInit.charId : this.partner.charId,
        hp: validNum(guestInit.hp, 1, 200, CHARACTERS[this.partner.charId]?.maxHp || 100),
        roomId: this._guestRoom,
        playerPos: guestInit.playerPos || { x: 0.7, z: 2.2, angle: Math.PI },
        inventory: sanitizeInventory(guestInit.inventory, 8),
        equippedWeapon: VALID_ITEMS.has(guestInit.equippedWeapon) ? guestInit.equippedWeapon : null
      };
    }

    this.link.tell({
      t: 'start',
      isContinue: !!isContinue,
      hostName: this.localName,
      hostChar: this.localCharId,
      world: cleanWorld,
      guestInit: this.guestSnapshot
    });
    this._broadcastAuthority(this._hostRoom);
    if (this._guestRoom !== this._hostRoom) this._broadcastAuthority(this._guestRoom);
  }

  isSimulatingRoom(roomId) {
    if (!this.connected || this.closed) return true;
    if (this.partner.room !== roomId) return true;
    const auth = this.roomAuthority[roomId];
    if (!auth) return this.role === 'host';
    return auth === this.role;
  }

  isPartnerInSameRoom(roomId) {
    return this.connected && !this.closed && this.partner.room === roomId;
  }

  getPartnerDistance(x, z, roomId) {
    if (!this.isPartnerInSameRoom(roomId)) return Infinity;
    const ip = this.getInterpolatedPartner(performance.now());
    return Math.hypot(ip.x - x, ip.z - z);
  }

  // Called every frame from game loop
  tick(dt, localState) {
    if (this.closed || !this.connected) return;

    if (this.partner.muzzleTimer > 0) this.partner.muzzleTimer = Math.max(0, this.partner.muzzleTimer - dt);
    if (this.partner.recoilTimer > 0) this.partner.recoilTimer = Math.max(0, this.partner.recoilTimer - dt);

    // 1. Player state 12x/s via unreliable fast `send`
    this._playerSendAccum += dt;
    if (this._playerSendAccum >= 1 / 12 && localState) {
      this._playerSendAccum = 0;
      const payload = {
        t: 'p',
        r: localState.roomId,
        x: Math.round(localState.x * 1000) / 1000,
        z: Math.round(localState.z * 1000) / 1000,
        a: Math.round(localState.angle * 1000) / 1000,
        st: localState.animState,
        w: localState.weapon || '',
        hp: Math.round(localState.hp * 10) / 10,
        maxHp: localState.maxHp,
        dn: localState.down ? 1 : 0,
        dt: Math.round((localState.downTimer || 0) * 10) / 10,
        ap: localState.aimPitch || 0,
        mv: Math.round((localState.moveNorm || 0) * 100) / 100
      };
      this.link.send(JSON.stringify(payload));
    }

    // 2. Enemy snapshots 10x/s when simulating a room that partner is ALSO in
    this._enemySendAccum += dt;
    if (this._enemySendAccum >= 0.1 && localState && this.isPartnerInSameRoom(localState.roomId) && this.isSimulatingRoom(localState.roomId)) {
      this._enemySendAccum = 0;
      const snap = this.cb.getEnemySnapshot?.();
      if (snap && snap.length > 0) {
        this.link.send(JSON.stringify({ t: 'en', r: localState.roomId, list: snap }));
      }
    }
  }

  getInterpolatedPartner(now = performance.now()) {
    const samples = this._partnerSamples;
    if (samples.length === 0) {
      return { x: this.partner.x, z: this.partner.z, angle: this.partner.angle };
    }
    const targetTime = now - this._interpDelayMs;
    // Drop samples older than needed
    while (samples.length > 2 && samples[1].time <= targetTime) {
      samples.shift();
    }
    if (samples.length === 1 || targetTime <= samples[0].time) {
      return { x: samples[0].x, z: samples[0].z, angle: samples[0].angle };
    }
    const a = samples[0];
    const b = samples[1];
    if (targetTime >= b.time) {
      const last = samples[samples.length - 1];
      return { x: last.x, z: last.z, angle: last.angle };
    }
    const span = Math.max(1, b.time - a.time);
    const t = Math.max(0, Math.min(1, (targetTime - a.time) / span));
    return {
      x: a.x + (b.x - a.x) * t,
      z: a.z + (b.z - a.z) * t,
      angle: lerpAngle(a.angle, b.angle, t)
    };
  }

  // ---- RELIABLE ACTIONS ----
  notifyLeavingRoom(oldRoomId, enemySnapshot) {
    if (this.closed || !this.connected) return;
    if (this.isPartnerInSameRoom(oldRoomId) && this.isSimulatingRoom(oldRoomId)) {
      this.link.tell({ t: 'leave_room', r: oldRoomId, list: enemySnapshot || [] });
    }
  }

  notifyEnteredRoom(newRoomId, prevRoomId, spawn) {
    this.localRoom = newRoomId;
    if (this.closed || !this.connected) return;

    if (this.role === 'host') {
      this._hostRoom = newRoomId;
      this._recomputeAuthorityOnMove('host', prevRoomId, newRoomId);
    }

    this.link.tell({
      t: 'room',
      r: newRoomId,
      prev: prevRoomId || '',
      x: spawn?.x ?? 0,
      z: spawn?.z ?? 0,
      a: spawn?.angle ?? Math.PI
    });

    // If entering a room where partner is ALREADY simulating, request current enemy state immediately
    if (this.partner.room === newRoomId && !this.isSimulatingRoom(newRoomId)) {
      this.link.tell({ t: 'en_req', r: newRoomId });
    }

    // Boss room alert: tell partner to come!
    if (newRoomId === 'R09_TERAS' && this.partner.room !== 'R09_TERAS') {
      this.link.tell({ t: 'boss_call' });
    }
  }

  sendShot(roomId, weaponId) {
    if (this.closed || !this.connected || !VALID_ITEMS.has(weaponId)) return;
    this.link.tell({ t: 'shot', r: roomId, w: weaponId });
  }

  requestPickup(roomId, pickupId) {
    if (this.closed || !this.connected) return false;
    if (this._pendingPickups.has(pickupId)) return false;
    this._pendingPickups.add(pickupId);
    this.link.tell({ t: 'al', r: roomId, id: pickupId });
    return true;
  }

  hostBroadcastPickupTaken(roomId, pickupId, itemId, qty) {
    if (this.closed || !this.connected || this.role !== 'host') return;
    this.link.tell({ t: 'al+', r: roomId, id: pickupId, itemId, qty, to: 'host' });
  }

  sendEnemyHit(roomId, enemyId, damage, isHeadshot, isHeavy, dirX, dirZ) {
    if (this.closed || !this.connected) return;
    this.link.tell({
      t: 'vur',
      r: roomId,
      id: enemyId,
      dmg: Math.round(damage * 10) / 10,
      hs: !!isHeadshot,
      kb: !!isHeavy,
      dx: Math.round((dirX || 0) * 1000) / 1000,
      dz: Math.round((dirZ || 0) * 1000) / 1000
    });
  }

  sendEnemyDead(roomId, enemyId, isHeadshot) {
    if (this.closed || !this.connected) return;
    this.link.tell({ t: 'en_dead', r: roomId, id: enemyId, hs: !!isHeadshot });
  }

  sendDamageToPartner(damage, attackerName) {
    if (this.closed || !this.connected) return;
    this.link.tell({
      t: 'hasar',
      dmg: Math.round(damage),
      by: String(attackerName || 'Zombi').slice(0, 32)
    });
  }

  sendDoorUnlocked(doorId) {
    if (this.closed || !this.connected || !VALID_DOORS.has(doorId)) return;
    this.link.tell({ t: 'door', id: doorId });
  }

  sendFlag(key, value = true) {
    if (this.closed || !this.connected || !VALID_FLAGS.has(key)) return;
    this.link.tell({ t: 'flag', k: key, v: !!value });
  }

  sendFileCollected(fileId) {
    if (this.closed || !this.connected || !VALID_FILES.has(fileId)) return;
    this.link.tell({ t: 'file', id: fileId });
  }

  sendCutsceneSeen(csId) {
    if (this.closed || !this.connected || !VALID_CUTSCENES.has(csId)) return;
    this.link.tell({ t: 'cs_seen', id: csId });
  }

  sendCutsceneSkip(csId) {
    if (this.closed || !this.connected) return;
    this.link.tell({ t: 'cs_skip', id: VALID_CUTSCENES.has(csId) ? csId : '' });
  }

  sendDownState(isDown, hp) {
    this.localDown = !!isDown;
    if (this.closed || !this.connected) return;
    this.link.tell({ t: 'down', dn: !!isDown, hp: Math.round(hp) });
  }

  sendRevivePartner(hpPct = 0.35) {
    if (this.closed || !this.connected) return;
    this.link.tell({ t: 'revive', hpPct });
  }

  sendHealPartner(amount, revive = false) {
    if (this.closed || !this.connected) return;
    this.link.tell({ t: 'heal_p', amount: Math.round(amount), revive: !!revive });
  }

  sendGameOver() {
    if (this.closed || !this.connected) return;
    this.link.tell({ t: 'gameover' });
  }

  sendEnding() {
    if (this.closed || !this.connected) return;
    this.link.tell({ t: 'ending' });
  }

  sendQuickPing(idx) {
    const clean = validInt(idx, 0, QUICK_PINGS.length - 1, null);
    if (clean === null) return false;
    if (this.connected && !this.closed) {
      this.link.tell({ t: 'ping', idx: clean });
    }
    return true;
  }

  // Reliable Give Item handshake (no duplication, no loss)
  requestGiveItem(slotIndex, itemId, qty) {
    if (this.closed || !this.connected) return false;
    if (this._pendingGive) return false;
    if (!VALID_ITEMS.has(itemId)) return false;
    const reqId = this._giveSeq++;
    this._pendingGive = { reqId, slotIndex, itemId, qty };
    this.link.tell({ t: 'ver', reqId, id: itemId, qty });
    return true;
  }

  isGivePending() {
    return !!this._pendingGive;
  }

  // Item Box sync (Host authoritative)
  sendBoxPut(itemId, qty) {
    if (this.closed || !this.connected) return;
    this.link.tell({ t: 'box_put', id: itemId, qty });
  }

  sendBoxTake(idx, itemId) {
    if (this.closed || !this.connected) return;
    this.link.tell({ t: 'box_take', idx, id: itemId });
  }

  hostBroadcastItemBox(itemBox) {
    if (this.closed || !this.connected || this.role !== 'host') return;
    this.link.tell({ t: 'box_sync', box: sanitizeInventory(itemBox, 64) });
  }

  // Guest keeps host informed of its inventory for co-op saves & checkpoints
  sendGuestInventorySync(state, pos) {
    if (this.closed || !this.connected || this.role !== 'guest') return;
    this.link.tell({
      t: 'inv_sync',
      charId: state.charId,
      hp: Math.round(state.hp),
      roomId: state.roomId,
      x: Math.round((pos?.x ?? state.playerPos?.x ?? 0) * 100) / 100,
      z: Math.round((pos?.z ?? state.playerPos?.z ?? 0) * 100) / 100,
      a: Math.round((pos?.angle ?? state.playerPos?.angle ?? Math.PI) * 100) / 100,
      inv: state.inventory.map((s) => ({ id: s.id, qty: s.qty })),
      eq: state.equippedWeapon || ''
    });
  }

  hostBroadcastCheckpointSaved() {
    if (this.closed || !this.connected || this.role !== 'host') return;
    this.link.tell({ t: 'cp_saved' });
  }

  hostBroadcastCheckpointRestore(worldState, guestInit) {
    if (this.closed || !this.connected || this.role !== 'host') return;
    this._hostRoom = this.localRoom;
    this._guestRoom = guestInit.roomId;
    this._roomFirst = {};
    this._roomFirst[this._hostRoom] = 'host';
    this.roomAuthority[this._hostRoom] = 'host';
    if (this._guestRoom !== this._hostRoom) {
      this._roomFirst[this._guestRoom] = 'guest';
      this.roomAuthority[this._guestRoom] = 'guest';
    }
    this.link.tell({
      t: 'cp_load',
      world: sanitizeWorldState(worldState),
      guestInit
    });
    this._broadcastAuthority(this._hostRoom);
  }

  // ---- HOST AUTHORITY MANAGEMENT ----
  _recomputeAuthorityOnMove(mover, prevRoom, newRoom) {
    if (this.role !== 'host') return;
    const other = mover === 'host' ? 'guest' : 'host';
    const otherRoom = mover === 'host' ? this._guestRoom : this._hostRoom;

    // If mover left prevRoom and other is still there, other gets authority of prevRoom
    if (prevRoom && VALID_ROOMS.has(prevRoom) && otherRoom === prevRoom) {
      this._roomFirst[prevRoom] = other;
      this.roomAuthority[prevRoom] = other;
      this._broadcastAuthority(prevRoom);
    }

    // Entering newRoom: if other is ALREADY there, keep other as authority; else mover is first
    if (VALID_ROOMS.has(newRoom)) {
      if (otherRoom === newRoom) {
        this._roomFirst[newRoom] = other;
        this.roomAuthority[newRoom] = other;
      } else {
        this._roomFirst[newRoom] = mover;
        this.roomAuthority[newRoom] = mover;
      }
      this._broadcastAuthority(newRoom);
    }
  }

  _broadcastAuthority(roomId) {
    if (this.role !== 'host' || !VALID_ROOMS.has(roomId)) return;
    const sim = this.roomAuthority[roomId] || 'host';
    this.link.tell({ t: 'yetki', r: roomId, sim });
  }

  // ---- KEEP-ALIVE & DISCONNECT ----
  _onKeepAliveTick() {
    if (this.closed) return;
    this._keepAliveTick++;
    if (this.connected && this._keepAliveTick % 2 === 0) {
      this.link.tell({ t: 'ka', ts: Date.now() });
    }
    if (this.connected && !this.isSplit) {
      const silence = Date.now() - this._lastRecvAt;
      if (silence >= 20000) {
        this._handleTransportClose({ wasUp: true, full: false, reason: 'Bağlantı 20 saniye boyunca yanıt vermedi.' });
        return;
      }
      if (silence >= 8000 && !this._waitingBanner) {
        this._waitingBanner = true;
        this.cb.onConnectionWarning?.(true);
      } else if (silence < 8000 && this._waitingBanner) {
        this._waitingBanner = false;
        this.cb.onConnectionWarning?.(false);
      }
      this.link.check?.(22000);
    }
  }

  _handleTransportClose(info) {
    if (this.closed) return;
    this.connected = false;
    this.closed = true;
    clearInterval(this._keepAliveInterval);
    this._waitingBanner = false;
    this.cb.onConnectionWarning?.(false);
    try { this.link.close(); } catch {}
    this.cb.onDisconnect?.(info?.reason || 'Bağlantı koptu.');
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    this.connected = false;
    clearInterval(this._keepAliveInterval);
    this._unsubMsg?.();
    this._unsubClose?.();
    try { this.link.close(); } catch {}
  }

  // ---- INCOMING MESSAGE DISPATCH & STRICT VALIDATION ----
  _onRawMessage(m) {
    if (this.closed) return;
    if (!m || typeof m !== 'object' || typeof m.t !== 'string') return;

    this._lastRecvAt = Date.now();
    if (this._waitingBanner) {
      this._waitingBanner = false;
      this.cb.onConnectionWarning?.(false);
    }

    switch (m.t) {
      case 'ka':
        return;

      case 'hello': {
        this.partner.name = sanitizeName(m.name, this.partner.name);
        if (VALID_CHARS.has(m.charId)) {
          this.partner.charId = m.charId;
          this.partner.maxHp = CHARACTERS[m.charId].maxHp;
          this.guestSnapshot.charId = m.charId;
        }
        this.cb.onLobbyUpdate?.({
          partnerName: this.partner.name,
          partnerChar: this.partner.charId
        });
        return;
      }

      case 'char': {
        if (!VALID_CHARS.has(m.charId)) return;
        this.partner.charId = m.charId;
        this.partner.maxHp = CHARACTERS[m.charId].maxHp;
        this.guestSnapshot.charId = m.charId;
        this.cb.onLobbyUpdate?.({
          partnerName: this.partner.name,
          partnerChar: this.partner.charId
        });
        return;
      }

      case 'start': {
        if (this.role !== 'guest') return;
        this._started = true;
        if (typeof m.hostName === 'string') this.partner.name = sanitizeName(m.hostName, 'Kurucu');
        if (VALID_CHARS.has(m.hostChar)) {
          this.partner.charId = m.hostChar;
          this.partner.maxHp = CHARACTERS[m.hostChar].maxHp;
        }
        const world = sanitizeWorldState(m.world);
        const gi = m.guestInit && typeof m.guestInit === 'object' ? m.guestInit : {};
        const guestChar = VALID_CHARS.has(gi.charId) ? gi.charId : this.localCharId;
        const guestRoom = VALID_ROOMS.has(gi.roomId) ? gi.roomId : 'R00_ATRIUM';
        const guestPos = {
          x: validNum(gi.playerPos?.x, -12, 12, 0.7),
          z: validNum(gi.playerPos?.z, -12, 12, 2.2),
          angle: validNum(gi.playerPos?.angle, -20, 20, Math.PI)
        };
        const guestInit = {
          charId: guestChar,
          hp: validNum(gi.hp, 1, 200, CHARACTERS[guestChar].maxHp),
          roomId: guestRoom,
          playerPos: guestPos,
          inventory: sanitizeInventory(gi.inventory, CHARACTERS[guestChar].slots),
          equippedWeapon: VALID_ITEMS.has(gi.equippedWeapon) ? gi.equippedWeapon : null
        };
        this.localCharId = guestChar;
        this.localRoom = guestRoom;
        this.cb.onGameStart?.({ world, guestInit, isContinue: !!m.isContinue });
        return;
      }

      case 'p': {
        if (!VALID_ROOMS.has(m.r)) return;
        const x = validNum(m.x, -15, 15, null);
        const z = validNum(m.z, -15, 15, null);
        const a = validNum(m.a, -100, 100, null);
        if (x === null || z === null || a === null) return;

        const prevRoom = this.partner.room;
        this.partner.room = m.r;
        this.partner.x = x;
        this.partner.z = z;
        this.partner.angle = a;
        if (VALID_ANIM_STATES.has(m.st)) this.partner.animState = m.st;
        this.partner.weapon = VALID_ITEMS.has(m.w) ? m.w : null;
        const hp = validNum(m.hp, 0, 300, null);
        if (hp !== null) this.partner.hp = hp;
        const maxHp = validNum(m.maxHp, 1, 300, null);
        if (maxHp !== null) this.partner.maxHp = maxHp;
        this.partner.down = !!m.dn;
        const dtVal = validNum(m.dt, 0, 60, 0);
        this.partner.downTimer = dtVal;
        const ap = validInt(m.ap, -1, 1, 0);
        this.partner.aimPitch = ap;
        const mv = validNum(m.mv, -2, 2, 0);
        this.partner.moveNorm = mv;

        const now = performance.now();
        if (prevRoom !== m.r) {
          this._partnerSamples = [{ time: now, x, z, angle: a }];
        } else {
          this._partnerSamples.push({ time: now, x, z, angle: a });
          if (this._partnerSamples.length > 16) this._partnerSamples.shift();
        }
        return;
      }

      case 'room': {
        if (!VALID_ROOMS.has(m.r)) return;
        const prevRoom = VALID_ROOMS.has(m.prev) ? m.prev : this.partner.room;
        const x = validNum(m.x, -15, 15, 0);
        const z = validNum(m.z, -15, 15, 0);
        const a = validNum(m.a, -100, 100, Math.PI);
        this.partner.room = m.r;
        this.partner.x = x;
        this.partner.z = z;
        this.partner.angle = a;
        this._partnerSamples = [{ time: performance.now(), x, z, angle: a }];

        if (this.role === 'host') {
          this._guestRoom = m.r;
          this.guestSnapshot.roomId = m.r;
          this.guestSnapshot.playerPos = { x, z, angle: a };
          this._recomputeAuthorityOnMove('guest', prevRoom, m.r);
          // If partner just entered host's current room and host simulates it, send immediate enemy state
          if (m.r === this.localRoom && this.isSimulatingRoom(m.r)) {
            const snap = this.cb.getEnemySnapshot?.();
            if (snap) this.link.tell({ t: 'en_sync', r: m.r, list: snap });
          }
        }
        this.cb.onPartnerEnteredRoom?.(m.r, prevRoom);
        return;
      }

      case 'leave_room': {
        if (!VALID_ROOMS.has(m.r)) return;
        if (Array.isArray(m.list) && m.r === this.localRoom) {
          const clean = this._sanitizeEnemyList(m.list);
          if (clean.length > 0) this.cb.onEnemySyncImmediate?.(m.r, clean);
        }
        return;
      }

      case 'yetki': {
        if (!VALID_ROOMS.has(m.r)) return;
        if (m.sim !== 'host' && m.sim !== 'guest') return;
        this.roomAuthority[m.r] = m.sim;
        this.cb.onAuthorityChanged?.(m.r, m.sim);
        return;
      }

      case 'en_req': {
        if (!VALID_ROOMS.has(m.r)) return;
        if (m.r === this.localRoom && this.isSimulatingRoom(m.r)) {
          const snap = this.cb.getEnemySnapshot?.();
          if (snap) this.link.tell({ t: 'en_sync', r: m.r, list: snap });
        }
        return;
      }

      case 'en':
      case 'en_sync': {
        if (!VALID_ROOMS.has(m.r) || !Array.isArray(m.list)) return;
        if (m.r !== this.localRoom) return;
        if (m.t === 'en' && this.isSimulatingRoom(m.r)) return;
        const clean = this._sanitizeEnemyList(m.list);
        if (m.t === 'en_sync') this.cb.onEnemySyncImmediate?.(m.r, clean);
        else this.cb.onEnemySnapshot?.(m.r, clean);
        return;
      }

      case 'vur': {
        if (!VALID_ROOMS.has(m.r) || !VALID_ENEMIES.has(m.id)) return;
        const dmg = validNum(m.dmg, 1, 500, null);
        const dx = validNum(m.dx, -2, 2, 0);
        const dz = validNum(m.dz, -2, 2, 0);
        if (dmg === null) return;
        this.cb.onRemoteEnemyHit?.({
          roomId: m.r,
          enemyId: m.id,
          damage: dmg,
          isHeadshot: !!m.hs,
          isHeavy: !!m.kb,
          dx,
          dz
        });
        return;
      }

      case 'en_dead': {
        if (!VALID_ENEMIES.has(m.id)) return;
        const r = VALID_ROOMS.has(m.r) ? m.r : '';
        this.cb.onRemoteEnemyDead?.({ roomId: r, enemyId: m.id, isHeadshot: !!m.hs });
        return;
      }

      case 'shot': {
        if (!VALID_ROOMS.has(m.r) || !VALID_ITEMS.has(m.w)) return;
        if (m.r === this.localRoom) {
          this.partner.muzzleTimer = m.w === 'knife' ? 0 : 0.09;
          this.partner.recoilTimer = m.w === 'magnum' ? 0.22 : m.w === 'shotgun' ? 0.18 : 0.11;
          this.cb.onPartnerShot?.(m.w);
        }
        return;
      }

      case 'hasar': {
        const dmg = validNum(m.dmg, 1, 200, null);
        if (dmg === null) return;
        const by = sanitizeName(typeof m.by === 'string' ? m.by.slice(0, 30) : 'Zombi', 'Zombi');
        this.cb.onRemotePlayerDamage?.(dmg, by);
        return;
      }

      case 'al': {
        if (this.role !== 'host') return;
        if (!VALID_ROOMS.has(m.r) || typeof m.id !== 'string') return;
        const pDef = VALID_PICKUPS_BY_ROOM.get(m.r)?.get(m.id);
        if (!pDef) {
          this.link.tell({ t: 'al-', id: m.id, r: m.r });
          return;
        }
        const granted = this.cb.onHostPickupRequest?.(m.r, pDef);
        if (granted) {
          this.link.tell({ t: 'al+', id: pDef.id, itemId: pDef.itemId, qty: pDef.qty, r: m.r, to: 'guest' });
        } else {
          this.link.tell({ t: 'al-', id: pDef.id, r: m.r });
        }
        return;
      }

      case 'al+': {
        if (typeof m.id !== 'string' || !VALID_ROOMS.has(m.r) || !VALID_ITEMS.has(m.itemId)) return;
        const qty = validInt(m.qty, 1, 99, 1);
        this._pendingPickups.delete(m.id);
        this.cb.onPickupGranted?.({
          roomId: m.r,
          pickupId: m.id,
          itemId: m.itemId,
          qty,
          forMe: m.to === this.role
        });
        return;
      }

      case 'al-': {
        if (typeof m.id === 'string') this._pendingPickups.delete(m.id);
        this.cb.onPickupRefused?.(m.id);
        return;
      }

      case 'door': {
        if (!VALID_DOORS.has(m.id)) return;
        this.cb.onRemoteDoorUnlock?.(m.id);
        if (this.role === 'host') {
          this.link.tell({ t: 'door_ok', id: m.id });
        }
        return;
      }

      case 'door_ok': {
        if (!VALID_DOORS.has(m.id)) return;
        this.cb.onRemoteDoorUnlock?.(m.id);
        return;
      }

      case 'flag': {
        if (!VALID_FLAGS.has(m.k)) return;
        this.cb.onRemoteFlag?.(m.k, !!m.v);
        if (this.role === 'host') {
          this.link.tell({ t: 'flag_ok', k: m.k, v: !!m.v });
        }
        return;
      }

      case 'flag_ok': {
        if (!VALID_FLAGS.has(m.k)) return;
        this.cb.onRemoteFlag?.(m.k, !!m.v);
        return;
      }

      case 'file': {
        if (!VALID_FILES.has(m.id)) return;
        this.cb.onRemoteFile?.(m.id);
        return;
      }

      case 'cs_seen': {
        if (!VALID_CUTSCENES.has(m.id)) return;
        this.cb.onRemoteCutsceneSeen?.(m.id);
        return;
      }

      case 'cs_skip': {
        this.cb.onRemoteCutsceneSkip?.(VALID_CUTSCENES.has(m.id) ? m.id : '');
        return;
      }

      case 'down': {
        this.partner.down = !!m.dn;
        const hp = validNum(m.hp, 0, 300, null);
        if (hp !== null) this.partner.hp = hp;
        this.cb.onPartnerDownChanged?.(this.partner.down);
        return;
      }

      case 'revive': {
        const hpPct = validNum(m.hpPct, 0.1, 1.0, 0.35);
        this.cb.onRevivedByPartner?.(hpPct);
        return;
      }

      case 'heal_p': {
        const amount = validNum(m.amount, 1, 300, 45);
        this.cb.onHealedByPartner?.(amount, !!m.revive);
        return;
      }

      case 'gameover': {
        this.cb.onRemoteGameOver?.();
        return;
      }

      case 'ending': {
        this.cb.onRemoteEnding?.();
        return;
      }

      case 'boss_call': {
        this.cb.onBossCall?.();
        return;
      }

      case 'ping': {
        const idx = validInt(m.idx, 0, QUICK_PINGS.length - 1, null);
        if (idx === null) return;
        this.cb.onPartnerPing?.(idx, QUICK_PINGS[idx], this.partner.name);
        return;
      }

      case 'ver': {
        const reqId = validInt(m.reqId, 1, 1e9, null);
        const qty = validInt(m.qty, 0, 999, null);
        if (reqId === null || qty === null || !VALID_ITEMS.has(m.id)) return;
        if (qty === 0 && ITEMS[m.id].type !== 'weapon') return;
        const ok = this.cb.onReceiveGiveItem?.(m.id, qty);
        this.link.tell({ t: ok ? 'ver+' : 'ver-', reqId });
        return;
      }

      case 'ver+': {
        if (!this._pendingGive || m.reqId !== this._pendingGive.reqId) return;
        const pg = this._pendingGive;
        this._pendingGive = null;
        this.cb.onGiveItemResult?.(true, pg);
        return;
      }

      case 'ver-': {
        if (!this._pendingGive || m.reqId !== this._pendingGive.reqId) return;
        const pg = this._pendingGive;
        this._pendingGive = null;
        this.cb.onGiveItemResult?.(false, pg);
        return;
      }

      case 'box_put': {
        if (this.role !== 'host') return;
        const qty = validInt(m.qty, 0, 999, null);
        if (qty === null || !VALID_ITEMS.has(m.id)) return;
        this.cb.onHostBoxPut?.(m.id, qty);
        return;
      }

      case 'box_take': {
        if (this.role !== 'host') return;
        const idx = validInt(m.idx, 0, 63, null);
        if (idx === null || !VALID_ITEMS.has(m.id)) return;
        const taken = this.cb.onHostBoxTake?.(idx, m.id);
        if (taken) {
          this.link.tell({ t: 'box_take+', id: taken.id, qty: taken.qty });
        }
        return;
      }

      case 'box_take+': {
        if (this.role !== 'guest') return;
        const qty = validInt(m.qty, 0, 999, null);
        if (qty === null || !VALID_ITEMS.has(m.id)) return;
        this.cb.onGuestBoxTakeGranted?.(m.id, qty);
        return;
      }

      case 'box_sync': {
        if (this.role !== 'guest') return;
        const box = sanitizeInventory(m.box, 64);
        this.cb.onRemoteBoxSync?.(box);
        return;
      }

      case 'inv_sync': {
        if (this.role !== 'host') return;
        const ch = VALID_CHARS.has(m.charId) ? m.charId : this.guestSnapshot.charId;
        const maxSlots = CHARACTERS[ch]?.slots || 8;
        this.guestSnapshot = {
          charId: ch,
          hp: validNum(m.hp, 0, 300, this.guestSnapshot.hp),
          roomId: VALID_ROOMS.has(m.roomId) ? m.roomId : this.guestSnapshot.roomId,
          playerPos: {
            x: validNum(m.x, -15, 15, this.guestSnapshot.playerPos.x),
            z: validNum(m.z, -15, 15, this.guestSnapshot.playerPos.z),
            angle: validNum(m.a, -100, 100, this.guestSnapshot.playerPos.angle)
          },
          inventory: sanitizeInventory(m.inv, maxSlots),
          equippedWeapon: VALID_ITEMS.has(m.eq) ? m.eq : null
        };
        return;
      }

      case 'cp_saved': {
        this.cb.onRemoteCheckpointSaved?.();
        return;
      }

      case 'cp_load': {
        if (this.role !== 'guest') return;
        const world = sanitizeWorldState(m.world);
        const gi = m.guestInit && typeof m.guestInit === 'object' ? m.guestInit : {};
        const guestChar = VALID_CHARS.has(gi.charId) ? gi.charId : this.localCharId;
        const guestRoom = VALID_ROOMS.has(gi.roomId) ? gi.roomId : 'R00_ATRIUM';
        const guestInit = {
          charId: guestChar,
          hp: validNum(gi.hp, 1, 200, CHARACTERS[guestChar].maxHp),
          roomId: guestRoom,
          playerPos: {
            x: validNum(gi.playerPos?.x, -12, 12, 0.7),
            z: validNum(gi.playerPos?.z, -12, 12, 2.2),
            angle: validNum(gi.playerPos?.angle, -20, 20, Math.PI)
          },
          inventory: sanitizeInventory(gi.inventory, CHARACTERS[guestChar].slots),
          equippedWeapon: VALID_ITEMS.has(gi.equippedWeapon) ? gi.equippedWeapon : null
        };
        this.cb.onRemoteCheckpointLoad?.({ world, guestInit });
        return;
      }
    }
  }

  _sanitizeEnemyList(rawList) {
    const out = [];
    for (const e of rawList) {
      if (out.length >= 24) break;
      if (!e || typeof e !== 'object' || !VALID_ENEMIES.has(e.id)) continue;
      const x = validNum(e.x, -15, 15, null);
      const z = validNum(e.z, -15, 15, null);
      const a = validNum(e.a, -100, 100, null);
      const hp = validNum(e.hp, 0, 2000, null);
      if (x === null || z === null || a === null || hp === null) continue;
      const st = VALID_ENEMY_STATES.has(e.st) ? e.st : ZOMBIE_STATE.IDLE;
      out.push({
        id: e.id,
        x,
        z,
        a,
        hp,
        maxHp: validNum(e.maxHp, 1, 2000, null),
        st,
        hd: !!e.hd
      });
    }
    return out;
  }
}
