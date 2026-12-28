/**
 * InventoryUI.js — Classic RE1 Inventory, Animated ECG, Multi-Floor Liman AVM Map,
 * Document/File Reader, Emanet Dolabı (Item Box), and Interactive Puzzles.
 */
import { ITEMS, FILES } from '../data/items.js';
import { ROOMS, FLOOR_ROOMS } from '../data/rooms.js';

export class InventoryUI {
  constructor(game) {
    this.game = game;
    this.selectedIndex = -1;
    this.combineSourceIndex = -1;
    this.activeTab = 'items';
    this.mapFloor = 0;
    this.ecgPhase = 0;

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
    this.selectedIndex = -1;
    this.combineSourceIndex = -1;
    this.mapFloor = this.game.currentRoom.floor;
    this.screen.classList.remove('hidden');
    this.game.audio.playUI('confirm');
    this.setTab(tab);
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
    if (this.combineSourceIndex !== -1 && this.combineSourceIndex !== index) {
      this.tryCombine(this.combineSourceIndex, index);
      this.combineSourceIndex = -1;
      this.selectedIndex = -1;
      this.renderItems();
      return;
    }
    this.combineSourceIndex = -1;
    this.selectedIndex = index;
    this.renderItems();
  }

  renderSelectionDetails() {
    const slot = this.game.state.inventory[this.selectedIndex];
    this.actionsEl.innerHTML = '';
    if (!slot) {
      this.titleEl.textContent = 'EŞYA SEÇİN';
      this.descEl.textContent = 'İncelemek, kuşanmak, kullanmak veya birleştirmek için bir slota tıklayın.';
      return;
    }

    const def = ITEMS[slot.id];
    this.titleEl.textContent = `${def.icon} ${def.name}`;
    this.descEl.textContent =
      this.combineSourceIndex === this.selectedIndex
        ? 'Birleştirmek istediğin diğer eşyaya tıkla...'
        : def.desc;

    if (def.type === 'weapon') {
      const btn = document.createElement('button');
      btn.className = 'item-act-btn';
      btn.textContent = 'KUŞAN';
      btn.onclick = () => {
        this.game.state.equippedWeapon = slot.id;
        this.game.syncWeaponVisual();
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
        this.game.audio.playUI('pickup');
        this.selectedIndex = -1;
        this.renderItems();
      };
      this.actionsEl.appendChild(btn);
    }

    if (def.type === 'ammo' || def.type === 'weapon' || def.id === 'green_herb' || def.id === 'red_herb') {
      const btn = document.createElement('button');
      btn.className = 'item-act-btn';
      btn.textContent = def.type === 'ammo' ? 'DOLDUR / BİRLEŞTİR' : 'BİRLEŞTİR';
      btn.onclick = () => {
        this.combineSourceIndex = this.selectedIndex;
        this.game.audio.playUI('tick');
        this.renderSelectionDetails();
      };
      this.actionsEl.appendChild(btn);
    }
  }

  tryCombine(iA, iB) {
    const inv = this.game.state.inventory;
    const a = inv[iA];
    const b = inv[iB];
    if (!a || !b) return;

    // Herb combination: Green + Red -> Mixed Herb
    if ((a.id === 'green_herb' && b.id === 'red_herb') || (a.id === 'red_herb' && b.id === 'green_herb')) {
      a.id = 'mixed_herb';
      a.qty = 1;
      inv.splice(iB, 1);
      this.game.audio.playUI('pickup');
      return;
    }

    // Weapon + Ammo reload
    const tryReload = (wIdx, aIdx) => {
      const wSlot = inv[wIdx];
      const aSlot = inv[aIdx];
      const wDef = ITEMS[wSlot.id];
      const aDef = ITEMS[aSlot.id];
      if (wDef.type === 'weapon' && aDef.type === 'ammo' && wDef.ammoType === aSlot.id) {
        const space = wDef.maxClip - wSlot.qty;
        if (space > 0) {
          const load = Math.min(space, aSlot.qty);
          wSlot.qty += load;
          aSlot.qty -= load;
          if (aSlot.qty <= 0) inv.splice(aIdx, 1);
          this.game.audio.playUI('confirm');
          return true;
        }
      }
      return false;
    };

    if (!tryReload(iA, iB)) {
      if (!tryReload(iB, iA)) {
        this.game.audio.playUI('cancel');
      }
    }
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
    this.game.audio.playUI('confirm');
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
      row.className = 'box-row';
      row.innerHTML = `<span>${def.icon} ${def.name}</span><span>x${slot.qty}</span>`;
      row.onclick = () => {
        if (this.game.state.equippedWeapon === slot.id) this.game.state.equippedWeapon = null;
        this.game.state.itemBox.push(slot);
        this.game.state.inventory.splice(idx, 1);
        this.game.audio.playUI('tick');
        this.renderItemBox();
      };
      pList.appendChild(row);
    });

    this.game.state.itemBox.forEach((slot, idx) => {
      const def = ITEMS[slot.id];
      const row = document.createElement('div');
      row.className = 'box-row';
      row.innerHTML = `<span>${def.icon} ${def.name}</span><span>x${slot.qty}</span>`;
      row.onclick = () => {
        if (this.game.state.inventory.length >= this.game.charDef.slots) {
          this.game.audio.playUI('cancel');
          return;
        }
        this.game.state.inventory.push(slot);
        this.game.state.itemBox.splice(idx, 1);
        this.game.audio.playUI('confirm');
        this.renderItemBox();
      };
      sList.appendChild(row);
    });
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
            const added = this.game.addItem('shotgun', 6);
            this.game.saveCheckpoint();
            if (!added) {
              this.game.state.itemBox.push({ id: 'shotgun', qty: 6 });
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
