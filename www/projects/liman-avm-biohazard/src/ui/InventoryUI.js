/**
 * InventoryUI.js — Classic RE1 Inventory, Animated ECG, Multi-Floor Liman AVM Map,
 * Document/File Reader, Emanet Dolabı (Item Box), and Interactive Puzzles.
 */
import { ITEMS, FILES } from '../data/items.js';
import { ROOMS, FLOOR_ROOMS } from '../data/rooms.js';

// Symmetric herb combination table: [ingredientA, ingredientB, resultId]
const HERB_COMBINE_RECIPES = [
  ['green_herb', 'green_herb', 'mixed_herb_gg'],
  ['mixed_herb_gg', 'green_herb', 'mixed_herb_ggg'],
  ['green_herb', 'red_herb', 'mixed_herb']
];

function findHerbRecipe(idA, idB) {
  for (const [a, b, result] of HERB_COMBINE_RECIPES) {
    if ((a === idA && b === idB) || (a === idB && b === idA)) {
      return result;
    }
  }
  return null;
}

function hasHerbRecipe(id) {
  return HERB_COMBINE_RECIPES.some(([a, b]) => a === id || b === id);
}

export class InventoryUI {
  constructor(game) {
    this.game = game;
    this.selectedIndex = -1;
    this.combineSourceIndex = -1;
    this.combineMessage = '';
    this.combineMessageKind = '';
    this.activeTab = 'items';
    this.mapFloor = 0;
    this.ecgPhase = 0;

    // Keyboard navigation state (for split screen, gamepad, & keyboard-only play)
    this.kbdFocusZone = 'grid'; // 'grid' | 'actions'
    this.kbdActionIdx = 0;
    this.kbdBoxCol = 0; // 0 = player, 1 = storage
    this.kbdBoxRow = 0;
    this.kbdPuzzleIdx = 0;
    this._coopNoPauseNoted = false;

    this._bindDOM();
  }

  _bindDOM() {
    this.screen = document.getElementById('inventory-screen');
    this.gridEl = document.getElementById('inventory-grid');
    this.titleEl = document.getElementById('selected-item-title');
    this.descEl = document.getElementById('selected-item-desc');
    this.actionsEl = document.getElementById('item-actions');
    this.eqBox = document.getElementById('equipped-weapon-box');
    this.ecgCanvas = document.getElementById('ecg-canvas');
    this.ecgCtx = this.ecgCanvas.getContext('2d');
    this.ecgText = document.getElementById('ecg-status-text');
    this.mapCanvas = document.getElementById('map-canvas');
    this.mapCtx = this.mapCanvas.getContext('2d');

    document.getElementById('inv-close-btn').addEventListener('click', () => this.close());

    document.querySelectorAll('.inv-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.game.audio.playUI('tick');
        this.setTab(btn.dataset.tab);
      });
    });

    document.querySelectorAll('.floor-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.game.audio.playUI('tick');
        this.mapFloor = Number(btn.dataset.floor);
        this.renderMap();
      });
    });

    // Item Box
    document.getElementById('itembox-close-btn').addEventListener('click', () => {
      this.game.audio.playUI('cancel');
      document.getElementById('itembox-screen').classList.add('hidden');
      this.game.paused = false;
    });

    // Puzzle modal close
    document.getElementById('puzzle-close-btn').addEventListener('click', () => {
      this.game.audio.playUI('cancel');
      document.getElementById('puzzle-screen').classList.add('hidden');
      this.game.paused = false;
    });
  }

  open(tab = 'items') {
    this.game.paused = true;
    this.selectedIndex = this.game.state.inventory.length > 0 ? 0 : -1;
    this.kbdFocusZone = 'grid';
    this.kbdActionIdx = 0;
    this.combineSourceIndex = -1;
    this.combineMessage = '';
    this.combineMessageKind = '';
    this.mapFloor = this.game.currentRoom.floor;
    this.screen.classList.remove('hidden');
    this.game._syncKeyHintDOM?.();
    this.game.audio.playUI('confirm');
    this.setTab(tab);

    if (this.game.coop && !this._coopNoPauseNoted) {
      this._coopNoPauseNoted = true;
      this.game.showRadio('Not: Co-op modunda envanter ve harita açıkken dünya ve zombiler durmaz!');
    }
  }

  close() {
    this.screen.classList.add('hidden');
    this.game.audio.playUI('cancel');
    this.game.paused = false;
  }

  isOpen() {
    return !this.screen.classList.contains('hidden');
  }

  setTab(tab) {
    this.activeTab = tab;
    document.querySelectorAll('.inv-tab').forEach((b) =>
      b.classList.toggle('active', b.dataset.tab === tab)
    );
    document.getElementById('inv-tab-items').classList.toggle('hidden', tab !== 'items');
    document.getElementById('inv-tab-map').classList.toggle('hidden', tab !== 'map');
    document.getElementById('inv-tab-files').classList.toggle('hidden', tab !== 'files');

    document.getElementById('inv-char-name').textContent = this.game.charDef.name;
    document.getElementById('inv-location').textContent =
      `${this.game.currentRoom.floorName} — ${this.game.currentRoom.name}`;
    document.getElementById('files-count').textContent = this.game.state.collectedFiles.length;
    const portEl = document.getElementById('inv-portrait');
    if (portEl) {
      if (this.game.charDef.portrait) {
        portEl.src = this.game.charDef.portrait;
        portEl.classList.remove('hidden');
      } else {
        portEl.classList.add('hidden');
      }
    }

    if (tab === 'items') this.renderItems();
    if (tab === 'map') this.renderMap();
    if (tab === 'files') this.renderFiles();
  }

  renderItems() {
    const st = this.game.state;
    const eqSlot = st.inventory.find((s) => s.id === st.equippedWeapon);
    const eqDef = ITEMS[st.equippedWeapon];
    this.eqBox.textContent = eqDef
      ? `${eqDef.icon} ${eqDef.name}${eqDef.ammoType ? ` (${eqSlot ? eqSlot.qty : 0})` : ''}`
      : 'SİLAH YOK';

    // Update ECG status text
    const pct = st.hp / this.game.charDef.maxHp;
    if (pct > 0.6) {
      this.ecgText.textContent = `FINE — İYİ (${Math.ceil(st.hp)} HP)`;
      this.ecgText.className = 'status-fine';
    } else if (pct > 0.3) {
      this.ecgText.textContent = `CAUTION — DİKKAT (${Math.ceil(st.hp)} HP)`;
      this.ecgText.className = 'status-caution';
    } else {
      this.ecgText.textContent = `DANGER — TEHLİKE (${Math.ceil(st.hp)} HP)`;
      this.ecgText.className = 'status-danger';
    }

    this.gridEl.innerHTML = '';
    const maxSlots = this.game.charDef.slots;
    for (let i = 0; i < maxSlots; i++) {
      const slot = st.inventory[i];
      const el = document.createElement('div');
      el.className = 'inv-slot' + (slot ? '' : ' empty') + (i === this.selectedIndex ? ' selected' : '');

      if (slot) {
        const def = ITEMS[slot.id];
        el.innerHTML = `
          <div class="inv-slot-icon">${def.icon}</div>
          <div class="inv-slot-name">${def.name}</div>
          ${slot.qty > 1 || def.ammoType || def.type === 'ammo' || def.type === 'save' ? `<div class="inv-slot-qty">${slot.qty}</div>` : ''}
          ${st.equippedWeapon === slot.id ? `<div class="inv-slot-eq">KUŞANILI</div>` : ''}
        `;
        el.addEventListener('click', () => this.onSlotClick(i));
      } else {
        el.innerHTML = `<div class="inv-slot-name" style="color:#4d5c73">BOŞ SLOT</div>`;
      }
      this.gridEl.appendChild(el);
    }

    this.renderSelectionDetails();
  }

  onSlotClick(index) {
    this.game.audio.playUI('tick');
    if (this.combineSourceIndex !== -1) {
      const srcIdx = this.combineSourceIndex;
      this.combineSourceIndex = -1;
      if (srcIdx === index) {
        const slot = this.game.state.inventory[index];
        if (slot && slot.qty >= 2 && findHerbRecipe(slot.id, slot.id)) {
          this.tryCombine(index, index);
        } else {
          this.selectedIndex = index;
        }
      } else {
        this.tryCombine(srcIdx, index);
      }
      this.renderItems();
      return;
    }
    this.combineMessage = '';
    this.combineMessageKind = '';
    this.selectedIndex = index;
    this.renderItems();
  }

  _setCombineFeedback(msg, kind = 'info') {
    this.combineMessage = msg;
    this.combineMessageKind = kind;
    if (this.descEl) {
      this.descEl.textContent = msg;
      this.descEl.dataset.feedbackKind = kind;
    }
  }

  _hasOtherCombinePartner(index) {
    const inv = this.game.state.inventory;
    const src = inv[index];
    if (!src) return false;
    const srcDef = ITEMS[src.id];
    for (let i = 0; i < inv.length; i++) {
      if (i === index) continue;
      const other = inv[i];
      if (!other) continue;
      if (findHerbRecipe(src.id, other.id)) return true;
      const otherDef = ITEMS[other.id];
      if (srcDef?.type === 'weapon' && otherDef?.type === 'ammo' && srcDef.ammoType === other.id) return true;
      if (otherDef?.type === 'weapon' && srcDef?.type === 'ammo' && otherDef.ammoType === src.id) return true;
    }
    return false;
  }

  renderSelectionDetails() {
    const slot = this.game.state.inventory[this.selectedIndex];
    this.actionsEl.innerHTML = '';
    const feedbackPrefix = this.combineMessage
      ? `[${this.combineMessageKind === 'ok' ? '✓' : '!'}] ${this.combineMessage}`
      : '';

    if (!slot) {
      this.titleEl.textContent = this.combineMessageKind === 'ok' ? 'BİRLEŞTİRME BAŞARILI' : 'EŞYA SEÇİN';
      this.descEl.textContent = feedbackPrefix || 'İncelemek, kuşanmak, kullanmak veya birleştirmek için bir slota tıklayın.';
      this.descEl.dataset.feedbackKind = this.combineMessageKind || '';
      return;
    }

    const def = ITEMS[slot.id];
    const descText = this.game.formatKeyHints ? this.game.formatKeyHints(def.desc) : def.desc;
    const canSelfCombine = slot.qty >= 2 && !!findHerbRecipe(slot.id, slot.id);
    this.titleEl.textContent = `${def.icon} ${def.name}`;
    if (this.combineSourceIndex === this.selectedIndex) {
      this.descEl.textContent = canSelfCombine
        ? 'Birleştirmek istediğin diğer eşyaya tıkla (veya bu yığından 2 adet birleştirmek için aynı slota tekrar tıkla)...'
        : 'Birleştirmek istediğin diğer eşyaya tıkla...';
    } else {
      this.descEl.textContent = feedbackPrefix ? `${feedbackPrefix}\n${descText}` : descText;
    }
    this.descEl.dataset.feedbackKind = this.combineMessageKind || '';

    if (def.type === 'weapon') {
      const btn = document.createElement('button');
      btn.className = 'item-act-btn';
      btn.textContent = 'KUŞAN';
      btn.onclick = () => {
        this.game.state.equippedWeapon = slot.id;
        this.game.syncWeaponVisual();
        this.game.syncCoopInventory?.();
        this.game.audio.playUI('confirm');
        this.renderItems();
      };
      this.actionsEl.appendChild(btn);
    }

    if (def.type === 'heal') {
      const btn = document.createElement('button');
      btn.className = 'item-act-btn';
      btn.textContent = 'KULLAN (İYİLEŞ)';
      btn.onclick = () => {
        this.game.state.hp = Math.min(this.game.charDef.maxHp, this.game.state.hp + def.healAmount);
        this.game.consumeSlot(this.selectedIndex, 1);
        this.game.syncCoopInventory?.();
        this.game.audio.playUI('pickup');
        this.combineMessage = '';
        this.combineMessageKind = '';
        this.selectedIndex = -1;
        this.kbdFocusZone = 'grid';
        this.renderItems();
      };
      this.actionsEl.appendChild(btn);

      // Co-op: heal or revive nearby partner (within 2.5 m)
      if (this.game.isPartnerWithin?.(2.5)) {
        const pBtn = document.createElement('button');
        pBtn.className = 'item-act-btn';
        pBtn.textContent = this.game.coop?.partner?.down ? 'ARKADAŞINI KALDIR' : 'ARKADAŞINI İYİLEŞTİR';
        pBtn.onclick = () => {
          const ok = this.game.healPartnerWithSlot?.(this.selectedIndex);
          if (ok) {
            this.selectedIndex = -1;
            this.kbdFocusZone = 'grid';
            this.renderItems();
          }
        };
        this.actionsEl.appendChild(pBtn);
      }
    }

    if (def.type === 'ammo' || def.type === 'weapon' || hasHerbRecipe(def.id)) {
      const btn = document.createElement('button');
      btn.className = 'item-act-btn';
      btn.textContent = def.type === 'ammo' ? 'DOLDUR / BİRLEŞTİR' : 'BİRLEŞTİR';
      btn.onclick = () => {
        if (canSelfCombine && !this._hasOtherCombinePartner(this.selectedIndex)) {
          this.combineSourceIndex = -1;
          this.tryCombine(this.selectedIndex, this.selectedIndex);
          this.game.syncCoopInventory?.();
          this.renderItems();
          return;
        }
        this.combineSourceIndex = this.selectedIndex;
        this.combineMessage = '';
        this.combineMessageKind = '';
        this.kbdFocusZone = 'grid';
        this.game.audio.playUI('tick');
        this.renderSelectionDetails();
      };
      this.actionsEl.appendChild(btn);
    }

    // Co-op: Give item to partner when within 2.5 m
    if (this.game.isPartnerWithin?.(2.5)) {
      const gBtn = document.createElement('button');
      gBtn.className = 'item-act-btn';
      gBtn.textContent = 'ARKADAŞINA VER';
      gBtn.disabled = !!this.game.coop?.isGivePending?.();
      gBtn.onclick = () => {
        this.game.giveItemToPartner?.(this.selectedIndex);
        this.renderSelectionDetails();
      };
      this.actionsEl.appendChild(gBtn);
    }

    // Highlight focused action button for keyboard/gamepad navigation
    const btns = Array.from(this.actionsEl.querySelectorAll('.item-act-btn'));
    if (this.kbdFocusZone === 'actions' && btns.length > 0) {
      this.kbdActionIdx = Math.max(0, Math.min(this.kbdActionIdx, btns.length - 1));
      btns[this.kbdActionIdx].classList.add('kbd-focus');
    } else if (btns.length === 0) {
      this.kbdFocusZone = 'grid';
    }
  }

  tryCombine(iA, iB) {
    const inv = this.game.state.inventory;
    const a = inv[iA];
    const b = inv[iB];
    if (!a || !b) return false;

    // Single-slot self-combine (e.g. stack of 2+ green herbs in one slot)
    if (iA === iB) {
      const resultId = findHerbRecipe(a.id, a.id);
      if (!resultId || a.qty < 2) {
        this.game.audio.playUI('cancel');
        this._setCombineFeedback('Bu ikisi birleşmez.', 'err');
        return false;
      }
      if (a.qty === 2) {
        a.id = resultId;
        a.qty = 1;
        this.selectedIndex = iA;
      } else {
        if (inv.length >= this.game.charDef.slots) {
          this.game.audio.playUI('cancel');
          this._setCombineFeedback('Envanterde yer yok! Karışım için boş slot gerekli.', 'err');
          return false;
        }
        a.qty -= 2;
        inv.push({ id: resultId, qty: 1 });
        this.selectedIndex = inv.length - 1;
      }
      const resDef = ITEMS[resultId];
      this.game.audio.playUI('pickup');
      this.game.syncCoopInventory?.();
      this._setCombineFeedback(`${resDef.name} oluşturuldu.`, 'ok');
      return true;
    }

    // Two-slot herb combination via symmetric recipe table
    const herbResultId = findHerbRecipe(a.id, b.id);
    if (herbResultId) {
      let resultIdx = iA;
      if (a.qty === 1 && b.qty === 1) {
        a.id = herbResultId;
        a.qty = 1;
        inv.splice(iB, 1);
        resultIdx = iB < iA ? iA - 1 : iA;
      } else if (a.qty === 1 && b.qty > 1) {
        a.id = herbResultId;
        a.qty = 1;
        b.qty -= 1;
        resultIdx = iA;
      } else if (a.qty > 1 && b.qty === 1) {
        a.qty -= 1;
        b.id = herbResultId;
        b.qty = 1;
        resultIdx = iB;
      } else {
        if (inv.length >= this.game.charDef.slots) {
          this.game.audio.playUI('cancel');
          this._setCombineFeedback('Envanterde yer yok! Karışım için boş slot gerekli.', 'err');
          return false;
        }
        a.qty -= 1;
        b.qty -= 1;
        inv.push({ id: herbResultId, qty: 1 });
        resultIdx = inv.length - 1;
      }
      this.selectedIndex = resultIdx;
      const resDef = ITEMS[herbResultId];
      this.game.audio.playUI('pickup');
      this.game.syncCoopInventory?.();
      this._setCombineFeedback(`${resDef.name} oluşturuldu.`, 'ok');
      return true;
    }

    // Weapon + Ammo reload
    const tryReload = (wIdx, aIdx) => {
      const wSlot = inv[wIdx];
      const aSlot = inv[aIdx];
      const wDef = ITEMS[wSlot.id];
      const aDef = ITEMS[aSlot.id];
      if (wDef.type === 'weapon' && aDef.type === 'ammo' && wDef.ammoType === aSlot.id) {
        const space = wDef.maxClip - wSlot.qty;
        if (space <= 0) {
          this.game.audio.playUI('cancel');
          this._setCombineFeedback(`${wDef.name} şarjörü zaten dolu.`, 'err');
          return 'full';
        }
        const load = Math.min(space, aSlot.qty);
        wSlot.qty += load;
        aSlot.qty -= load;
        let nextSel = wIdx;
        if (aSlot.qty <= 0) {
          inv.splice(aIdx, 1);
          if (aIdx < wIdx) nextSel = wIdx - 1;
        }
        this.selectedIndex = nextSel;
        this.game.audio.playUI('confirm');
        this.game.syncCoopInventory?.();
        this._setCombineFeedback(`${wDef.name} dolduruldu (+${load} mermi).`, 'ok');
        return 'ok';
      }
      return null;
    };

    const r1 = tryReload(iA, iB);
    if (r1 === 'ok') return true;
    if (r1 === 'full') return false;
    const r2 = tryReload(iB, iA);
    if (r2 === 'ok') return true;
    if (r2 === 'full') return false;

    this.game.audio.playUI('cancel');
    this._setCombineFeedback('Bu ikisi birleşmez.', 'err');
    this.selectedIndex = -1;
    return false;
  }

  updateECG(dt) {
    if (!this.isOpen() || this.activeTab !== 'items') return;
    const pct = this.game.state.hp / this.game.charDef.maxHp;
    const speed = pct > 0.6 ? 1.5 : pct > 0.3 ? 2.4 : 3.6;
    this.ecgPhase = (this.ecgPhase + dt * speed) % 1;

    const ctx = this.ecgCtx;
    const W = this.ecgCanvas.width;
    const H = this.ecgCanvas.height;
    ctx.fillStyle = '#050a08';
    ctx.fillRect(0, 0, W, H);

    // Grid lines
    ctx.strokeStyle = 'rgba(40, 90, 65, 0.25)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 18) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    const col = pct > 0.6 ? '#4de074' : pct > 0.3 ? '#e8c547' : '#e84545';
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x < W; x++) {
      const t = ((x / W) + this.ecgPhase) % 1;
      let y = H / 2;
      if (t > 0.42 && t < 0.46) y -= 8;
      else if (t >= 0.46 && t < 0.49) y += 10;
      else if (t >= 0.49 && t < 0.53) y -= 24;
      else if (t >= 0.53 && t < 0.57) y += 16;
      else if (t >= 0.60 && t < 0.66) y -= 7;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  renderMap() {
    document.querySelectorAll('.floor-btn').forEach((b) =>
      b.classList.toggle('active', Number(b.dataset.floor) === this.mapFloor)
    );

    const ctx = this.mapCtx;
    const W = this.mapCanvas.width;
    const H = this.mapCanvas.height;
    ctx.fillStyle = '#070d14';
    ctx.fillRect(0, 0, W, H);

    // Subtle blueprint grid
    ctx.strokeStyle = 'rgba(65, 110, 155, 0.16)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    const floorTitle =
      this.mapFloor === -2 ? '-2. KAT — B2 DERİN OTOPARK (SU BASKINI)' :
      this.mapFloor === -1 ? '-1. KAT — B1 OTOPARK, MİGROS & GÜVENLİK' :
      this.mapFloor === 0 ? 'ZEMİN KAT — ANA GİRİŞ, MEDIAMARKT/STARBUCKS & TEKNİK ODA' :
      this.mapFloor === 1 ? '1. KAT — MAĞAZALAR (LCW, KOTON), YÖNETİM & TUFF GYM' :
      '2. KAT — YEMEK KATI, CINEFORZA FUAYE, SALON 1 & DIŞ TERAS';

    ctx.fillStyle = '#8fa9c9';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText(`BANDIRMA LİMAN AVM  |  ${floorTitle}`, 16, 24);

    const roomIds = FLOOR_ROOMS[String(this.mapFloor)] || [];
    for (const rId of roomIds) {
      const r = ROOMS[rId];
      const visited = this.game.state.visitedRooms.includes(rId);
      const isCurrent = this.game.currentRoom.id === rId;
      const { x, y, w, h } = r.mapRect;

      ctx.fillStyle = isCurrent
        ? 'rgba(61, 217, 115, 0.35)'
        : r.isSafeRoom && visited
        ? 'rgba(44, 150, 120, 0.35)'
        : visited
        ? 'rgba(59, 110, 168, 0.35)'
        : 'rgba(30, 40, 55, 0.25)';
      ctx.strokeStyle = isCurrent ? '#5ef293' : visited ? '#6aa0dc' : '#35455c';
      ctx.lineWidth = isCurrent ? 3 : 1.5;

      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);

      ctx.fillStyle = visited || isCurrent ? '#eef4fc' : '#586982';
      ctx.font = 'bold 10px Consolas, monospace';
      const label = visited || isCurrent ? r.name.slice(0, 22) : '???';
      ctx.fillText(label, x + 8, y + h / 2 - 4);

      if (isCurrent) {
        ctx.fillStyle = '#5ef293';
        ctx.fillText('● BURADASIN', x + 8, y + h / 2 + 14);
      }

      // Show co-op partner location on the map
      if (this.game.coop?.connected && this.game.coop.partner?.room === rId) {
        ctx.fillStyle = '#6ec6ff';
        ctx.fillText('◆ ARKADAŞ', x + 8, y + h / 2 + (isCurrent ? 28 : 14));
      }

      // Draw door lock markers
      if (visited || isCurrent) {
        r.doors.forEach((d, idx) => {
          const isLocked = (d.keyId && !this.game.state.unlockedDoors[d.id]) || d.unopenable;
          if (isLocked) {
            ctx.fillStyle = '#e0424a';
            ctx.fillRect(x + 8 + idx * 14, y + h - 14, 8, 8);
          }
        });
      }
    }
  }

  renderFiles() {
    const listEl = document.getElementById('files-list');
    const titleEl = document.getElementById('file-reader-title');
    const bodyEl = document.getElementById('file-reader-body');
    listEl.innerHTML = '';

    const collected = this.game.state.collectedFiles;
    if (collected.length === 0) {
      listEl.innerHTML = '<div style="font-size:11px;color:#7888a0">Henüz dosya bulunmadı.</div>';
      titleEl.textContent = 'Dosya Yok';
      bodyEl.textContent = 'AVM masalarında ve panolarında bulduğun notlar burada görünür.';
      return;
    }

    collected.forEach((fId, i) => {
      const f = FILES[fId];
      if (!f) return;
      const btn = document.createElement('button');
      btn.className = 'file-item-btn' + (i === 0 ? ' active' : '');
      btn.textContent = f.title;
      btn.onclick = () => {
        this.game.audio.playUI('tick');
        listEl.querySelectorAll('.file-item-btn').forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
        titleEl.textContent = f.title;
        bodyEl.textContent = f.body;
      };
      listEl.appendChild(btn);
      if (i === 0) {
        titleEl.textContent = f.title;
        bodyEl.textContent = f.body;
      }
    });
  }

  // ==================== ITEM BOX (EMANET DOLABI) ====================
  openItemBox() {
    this.game.paused = true;
    this.kbdBoxCol = 0;
    this.kbdBoxRow = 0;
    this.game.audio.playUI('confirm');
    this.game._syncKeyHintDOM?.();
    document.getElementById('itembox-screen').classList.remove('hidden');
    this.renderItemBox();
  }

  renderItemBox() {
    const pList = document.getElementById('box-player-list');
    const sList = document.getElementById('box-storage-list');
    pList.innerHTML = '';
    sList.innerHTML = '';

    this.game.state.inventory.forEach((slot, idx) => {
      const def = ITEMS[slot.id];
      const row = document.createElement('div');
      row.className = 'box-row' + (this.kbdBoxCol === 0 && this.kbdBoxRow === idx ? ' kbd-focus' : '');
      row.innerHTML = `<span>${def.icon} ${def.name}</span><span>x${slot.qty}</span>`;
      row.onclick = () => {
        if (this.game.state.equippedWeapon === slot.id) {
          this.game.state.equippedWeapon = null;
          this.game.syncWeaponVisual();
        }
        const removed = this.game.state.inventory.splice(idx, 1)[0];
        if (this.game.coop?.role === 'guest') {
          this.game.coop.sendBoxPut(removed.id, removed.qty);
        } else {
          this.game.state.itemBox.push(removed);
          this.game.coop?.hostBroadcastItemBox?.(this.game.state.itemBox);
        }
        this.game.syncCoopInventory?.();
        this.game.audio.playUI('tick');
        this.renderItemBox();
      };
      pList.appendChild(row);
    });

    this.game.state.itemBox.forEach((slot, idx) => {
      const def = ITEMS[slot.id];
      const row = document.createElement('div');
      row.className = 'box-row' + (this.kbdBoxCol === 1 && this.kbdBoxRow === idx ? ' kbd-focus' : '');
      row.innerHTML = `<span>${def.icon} ${def.name}</span><span>x${slot.qty}</span>`;
      row.onclick = () => {
        if (this.game.state.inventory.length >= this.game.charDef.slots) {
          this.game.audio.playUI('cancel');
          return;
        }
        if (this.game.coop?.role === 'guest') {
          this.game.coop.sendBoxTake(idx, slot.id);
          this.game.audio.playUI('tick');
        } else {
          this.game.state.inventory.push(slot);
          this.game.state.itemBox.splice(idx, 1);
          this.game.coop?.hostBroadcastItemBox?.(this.game.state.itemBox);
          this.game.audio.playUI('confirm');
          this.renderItemBox();
        }
      };
      sList.appendChild(row);
    });
  }

  // ==================== KEYBOARD / GAMEPAD NAVIGATION ====================
  handleKey(code) {
    // 1. Item Box navigation
    const boxEl = document.getElementById('itembox-screen');
    if (boxEl && !boxEl.classList.contains('hidden')) {
      const pLen = this.game.state.inventory.length;
      const sLen = this.game.state.itemBox.length;
      if (code === 'KeyA' || code === 'ArrowLeft') {
        this.kbdBoxCol = 0;
        this.kbdBoxRow = Math.max(0, Math.min(this.kbdBoxRow, Math.max(0, pLen - 1)));
        this.game.audio.playUI('tick');
        this.renderItemBox();
        return true;
      }
      if (code === 'KeyD' || code === 'ArrowRight') {
        this.kbdBoxCol = 1;
        this.kbdBoxRow = Math.max(0, Math.min(this.kbdBoxRow, Math.max(0, sLen - 1)));
        this.game.audio.playUI('tick');
        this.renderItemBox();
        return true;
      }
      if (code === 'KeyW' || code === 'ArrowUp') {
        const len = this.kbdBoxCol === 0 ? pLen : sLen;
        if (len > 0) this.kbdBoxRow = (this.kbdBoxRow - 1 + len) % len;
        this.game.audio.playUI('tick');
        this.renderItemBox();
        return true;
      }
      if (code === 'KeyS' || code === 'ArrowDown') {
        const len = this.kbdBoxCol === 0 ? pLen : sLen;
        if (len > 0) this.kbdBoxRow = (this.kbdBoxRow + 1) % len;
        this.game.audio.playUI('tick');
        this.renderItemBox();
        return true;
      }
      if (code === 'KeyC' || code === 'Space' || code === 'Enter') {
        const listId = this.kbdBoxCol === 0 ? 'box-player-list' : 'box-storage-list';
        const rows = document.querySelectorAll(`#${listId} .box-row`);
        rows[this.kbdBoxRow]?.click();
        return true;
      }
      if (code === 'KeyZ' || code === 'KeyE' || code === 'Escape') {
        document.getElementById('itembox-close-btn')?.click();
        return true;
      }
      return true;
    }

    // 2. Puzzle modal navigation
    const puzEl = document.getElementById('puzzle-screen');
    if (puzEl && !puzEl.classList.contains('hidden')) {
      const btns = Array.from(puzEl.querySelectorAll('.keypad-btn, .breaker-btn, #brk-apply, #puzzle-close-btn'));
      if (btns.length === 0) return false;
      this.kbdPuzzleIdx = Math.max(0, Math.min(this.kbdPuzzleIdx, btns.length - 1));
      const isKeypad = !!puzEl.querySelector('.keypad-grid');
      if (code === 'KeyD' || code === 'ArrowRight') {
        this.kbdPuzzleIdx = (this.kbdPuzzleIdx + 1) % btns.length;
      } else if (code === 'KeyA' || code === 'ArrowLeft') {
        this.kbdPuzzleIdx = (this.kbdPuzzleIdx - 1 + btns.length) % btns.length;
      } else if (code === 'KeyS' || code === 'ArrowDown') {
        this.kbdPuzzleIdx = (this.kbdPuzzleIdx + (isKeypad ? 3 : 1)) % btns.length;
      } else if (code === 'KeyW' || code === 'ArrowUp') {
        this.kbdPuzzleIdx = (this.kbdPuzzleIdx - (isKeypad ? 3 : 1) + btns.length) % btns.length;
      } else if (code === 'KeyC' || code === 'Space' || code === 'Enter') {
        btns[this.kbdPuzzleIdx]?.click();
        return true;
      } else if (code === 'KeyZ' || code === 'KeyE' || code === 'Escape') {
        document.getElementById('puzzle-close-btn')?.click();
        return true;
      } else {
        return false;
      }
      this.game.audio.playUI('tick');
      btns.forEach((b, i) => b.classList.toggle('kbd-focus', i === this.kbdPuzzleIdx));
      return true;
    }

    // 3. Inventory screen navigation
    if (!this.isOpen()) return false;

    const tabs = ['items', 'map', 'files'];
    if (code === 'KeyQ') {
      const next = tabs[(tabs.indexOf(this.activeTab) + 1) % tabs.length];
      this.game.audio.playUI('tick');
      this.setTab(next);
      return true;
    }

    if (this.activeTab === 'map') {
      const floors = [-2, -1, 0, 1, 2];
      const idx = floors.indexOf(this.mapFloor);
      if (code === 'KeyW' || code === 'ArrowUp' || code === 'KeyD' || code === 'ArrowRight') {
        this.mapFloor = floors[Math.min(floors.length - 1, idx + 1)];
        this.game.audio.playUI('tick');
        this.renderMap();
        return true;
      }
      if (code === 'KeyS' || code === 'ArrowDown' || code === 'KeyA' || code === 'ArrowLeft') {
        this.mapFloor = floors[Math.max(0, idx - 1)];
        this.game.audio.playUI('tick');
        this.renderMap();
        return true;
      }
      if (code === 'KeyC' || code === 'KeyZ' || code === 'KeyM' || code === 'Escape') {
        this.close();
        return true;
      }
      return true;
    }

    if (this.activeTab === 'files') {
      const btns = Array.from(document.querySelectorAll('#files-list .file-item-btn'));
      if (btns.length > 0 && (code === 'KeyW' || code === 'ArrowUp' || code === 'KeyS' || code === 'ArrowDown')) {
        const cur = Math.max(0, btns.findIndex((b) => b.classList.contains('active')));
        const dir = (code === 'KeyW' || code === 'ArrowUp') ? -1 : 1;
        btns[(cur + dir + btns.length) % btns.length]?.click();
        return true;
      }
      if (code === 'KeyZ' || code === 'Escape') {
        this.close();
        return true;
      }
      return true;
    }

    // Items tab
    const invLen = this.game.state.inventory.length;
    const actionBtns = Array.from(this.actionsEl.querySelectorAll('.item-act-btn'));

    if (this.kbdFocusZone === 'actions' && actionBtns.length > 0) {
      if (code === 'KeyA' || code === 'ArrowLeft' || code === 'KeyW' || code === 'ArrowUp') {
        this.kbdActionIdx = (this.kbdActionIdx - 1 + actionBtns.length) % actionBtns.length;
        this.game.audio.playUI('tick');
        this.renderSelectionDetails();
        return true;
      }
      if (code === 'KeyD' || code === 'ArrowRight' || code === 'KeyS' || code === 'ArrowDown') {
        this.kbdActionIdx = (this.kbdActionIdx + 1) % actionBtns.length;
        this.game.audio.playUI('tick');
        this.renderSelectionDetails();
        return true;
      }
      if (code === 'KeyC' || code === 'Space' || code === 'Enter') {
        actionBtns[this.kbdActionIdx]?.click();
        return true;
      }
      if (code === 'KeyX' || code === 'KeyE') {
        this.kbdFocusZone = 'grid';
        this.game.audio.playUI('tick');
        this.renderSelectionDetails();
        return true;
      }
      return true;
    }

    // Grid navigation (2 columns)
    if (invLen > 0) {
      if (this.selectedIndex < 0 || this.selectedIndex >= invLen) this.selectedIndex = 0;
      if (code === 'KeyD' || code === 'ArrowRight') {
        this.selectedIndex = (this.selectedIndex + 1) % invLen;
        this.game.audio.playUI('tick');
        this.renderItems();
        return true;
      }
      if (code === 'KeyA' || code === 'ArrowLeft') {
        this.selectedIndex = (this.selectedIndex - 1 + invLen) % invLen;
        this.game.audio.playUI('tick');
        this.renderItems();
        return true;
      }
      if (code === 'KeyS' || code === 'ArrowDown') {
        this.selectedIndex = (this.selectedIndex + 2 < invLen) ? this.selectedIndex + 2 : this.selectedIndex % 2;
        this.game.audio.playUI('tick');
        this.renderItems();
        return true;
      }
      if (code === 'KeyW' || code === 'ArrowUp') {
        this.selectedIndex = (this.selectedIndex - 2 >= 0) ? this.selectedIndex - 2 : Math.min(invLen - 1, this.selectedIndex + Math.floor((invLen - 1) / 2) * 2);
        this.game.audio.playUI('tick');
        this.renderItems();
        return true;
      }
      if (code === 'KeyC' || code === 'Space' || code === 'Enter') {
        if (this.combineSourceIndex !== -1) {
          this.onSlotClick(this.selectedIndex);
        } else if (actionBtns.length > 0) {
          this.kbdFocusZone = 'actions';
          this.kbdActionIdx = 0;
          this.game.audio.playUI('tick');
          this.renderSelectionDetails();
        }
        return true;
      }
    }
    if (code === 'KeyE' || code === 'KeyX') {
      if (this.combineSourceIndex !== -1) {
        this.combineSourceIndex = -1;
        this.game.audio.playUI('cancel');
        this.renderSelectionDetails();
        return true;
      }
    }
    return false;
  }

  // ==================== PUZZLES ====================
  openKeypadPuzzle() {
    if (this.game.state.flags.shotgunUnlocked) {
      this.game.showMessage('Silah dolabı zaten açıldı ve M870 Pompalı Tüfek alındı.');
      return;
    }
    this.game.paused = true;
    const screen = document.getElementById('puzzle-screen');
    const title = document.getElementById('puzzle-title');
    const body = document.getElementById('puzzle-body');
    title.textContent = 'GÜVENLİK SİLAH DOLABI — 4 HANELİ ŞİFRE';
    screen.classList.remove('hidden');

    let code = '';
    body.innerHTML = `
      <div style="font-size:12px;color:#b8c7dc;text-align:center;margin-bottom:8px;">
        İpucu: Bandırma Liman AVM'nin açılış tarihi (Cumhuriyet Bayramı — AA GG)
      </div>
      <div class="keypad-display" id="kp-disp">----</div>
      <div class="keypad-grid" id="kp-grid"></div>
    `;
    const disp = document.getElementById('kp-disp');
    const grid = document.getElementById('kp-grid');
    const keys = ['1','2','3','4','5','6','7','8','9','SIL','0','OK'];

    const updateDisp = () => {
      disp.textContent = code.padEnd(4, '-');
    };

    keys.forEach((k) => {
      const btn = document.createElement('button');
      btn.className = 'keypad-btn';
      btn.textContent = k;
      btn.onclick = () => {
        if (k === 'SIL') {
          code = '';
          this.game.audio.playUI('cancel');
          updateDisp();
        } else if (k === 'OK') {
          if (code === '1029') {
            this.game.audio.playUI('pickup');
            screen.classList.add('hidden');
            this.game.paused = false;
            this.game.state.flags.shotgunUnlocked = true;
            this.game.coop?.sendFlag?.('shotgunUnlocked', true);
            const added = this.game.addItem('shotgun', 6);
            this.game.syncCoopInventory?.();
            this.game.saveCheckpoint();
            if (!added) {
              if (this.game.coop?.role === 'guest') {
                this.game.coop.sendBoxPut('shotgun', 6);
              } else {
                this.game.state.itemBox.push({ id: 'shotgun', qty: 6 });
                this.game.coop?.hostBroadcastItemBox?.(this.game.state.itemBox);
              }
              this.game.showMessage('Şifre 1029 doğru! M870 Pompalı Tüfek açıldı, envanterin dolu olduğu için Emanet Dolabı\'na konuldu.');
            } else {
              this.game.showMessage('Şifre 1029 doğru! Kilit açıldı ve "M870 Pompalı Tüfek" (6 fişek) aldın!');
            }
          } else {
            this.game.audio.playUI('cancel');
            code = '';
            disp.textContent = 'HATA';
            setTimeout(updateDisp, 650);
          }
        } else if (code.length < 4) {
          code += k;
          this.game.audio.playUI('tick');
          updateDisp();
        }
      };
      grid.appendChild(btn);
    });
  }

  openGeneratorPuzzle() {
    if (this.game.state.flags.generatorPower) {
      this.game.showMessage('Yedek Dizel Jeneratör çalışıyor. 2. Kat Teras Acil Tahliye kapısına elektrik verildi!');
      return;
    }
    this.game.paused = true;
    const screen = document.getElementById('puzzle-screen');
    const title = document.getElementById('puzzle-title');
    const body = document.getElementById('puzzle-body');
    title.textContent = 'YEDEK JENERATÖR ŞALTER PANOSU';
    screen.classList.remove('hidden');

    const states = [false, true, false, false];
    const render = () => {
      body.innerHTML = `
        <div style="font-size:12px;color:#b8c7dc;text-align:center;">
          2. Kat Acil Tahliye hattına güç vermek için doğru şalter kombinasyonunu ayarla.<br/>
          (Hakan Usta'nın Notu: 1, 3, 4 AÇIK — 2 KAPALI)
        </div>
        <div class="breaker-row" id="brk-row"></div>
        <div style="text-align:center;">
          <button class="re-action-btn" id="brk-apply">JENERATÖRÜ ATEŞLE</button>
        </div>
      `;
      const row = document.getElementById('brk-row');
      states.forEach((on, idx) => {
        const b = document.createElement('button');
        b.className = 'breaker-btn' + (on ? ' on' : '');
        b.innerHTML = `<strong>#${idx + 1}</strong><span>${on ? 'AÇIK' : 'KAPALI'}</span>`;
        b.onclick = () => {
          states[idx] = !states[idx];
          this.game.audio.playUI('tick');
          render();
        };
        row.appendChild(b);
      });
      document.getElementById('brk-apply').onclick = () => {
        if (states[0] && !states[1] && states[2] && states[3]) {
          this.game.audio.playUI('pickup');
          this.game.state.flags.generatorPower = true;
          this.game.coop?.sendFlag?.('generatorPower', true);
          screen.classList.add('hidden');
          this.game.paused = false;
          this.game.saveCheckpoint();
          this.game.cutscene.play('generator_on', () => {
            this.game.audio.setAmbient(this.game.currentRoom.ambient);
            this.game.showRadio('Jeneratör aktif! 2. Kat Yemek Katı\'ndan Dış Teras\'a çıkıp tahliye merdivenine ulaş!');
          });
        } else {
          this.game.audio.playUI('cancel');
          this.game.showMessage('Kısa devre uyarısı! Şalter kombinasyonu yanlış.');
        }
      };
    };
    render();
  }
}
