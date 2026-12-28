/**
 * CoopMenu.js — Co-op Title Menu, Lobby, In-Game Co-op HUD/Pings,
 * Split-Screen Host Page + Input Router, and Gamepad Controller.
 */
import { ROOMS } from '../data/rooms.js';
import { CHARACTERS } from '../data/characters.js';
import {
  createOnlineHostLink,
  createOnlineGuestLink,
  createSplitLinkPair,
  formatRtcError
} from '../net/CoopLink.js';
import {
  CoopSession,
  QUICK_PINGS,
  COOP_SAVE_KEY,
  COOP_CHECKPOINT_KEY,
  sanitizeName
} from '../net/CoopSession.js';

const COOP_NAME_KEY = 'bandirma_liman_coop_name';

// Split-screen keyboard maps -> canonical game key codes
const SPLIT_P1_KEYS = {
  KeyW: 'KeyW',
  KeyS: 'KeyS',
  KeyA: 'KeyA',
  KeyD: 'KeyD',
  ShiftLeft: 'ShiftLeft',
  KeyF: 'KeyX',
  KeyG: 'KeyC',
  KeyR: 'KeyR',
  KeyQ: 'KeyQ',
  KeyE: 'KeyE',
  Tab: 'KeyZ',
  Digit1: 'KeyM',
  Digit2: 'KeyV'
};

const SPLIT_P2_KEYS = {
  ArrowUp: 'KeyW',
  ArrowDown: 'KeyS',
  ArrowLeft: 'KeyA',
  ArrowRight: 'KeyD',
  ShiftRight: 'ShiftLeft',
  KeyK: 'KeyX',
  KeyL: 'KeyC',
  KeyO: 'KeyR',
  KeyP: 'KeyQ',
  KeyI: 'KeyE',
  KeyU: 'KeyZ',
  KeyM: 'KeyM',
  KeyN: 'KeyV'
};

export class CoopMenu {
  constructor(game, isSplitChild = false) {
    this.game = game;
    this.isSplitChild = !!isSplitChild;

    this.activeView = null; // null | 'home' | 'host' | 'join' | 'split'
    this.pendingLink = null;
    this.pendingSession = null;
    this._connectToken = 0;
    this.hostChar = 'kerem';
    this.guestChar = 'kerem';
    this.hostContinue = false;

    this.splitP1Char = 'kerem';
    this.splitP2Char = 'elif';
    this.splitContinue = false;
    this.splitActive = false;
    this.splitPaused = false;
    this.splitFrames = [];
    this.splitLinks = null;

    this.pingMenuOpen = false;
    this.pingFocusIdx = 0;
    this.pingToastTimer = 0;

    // Gamepad state tracking per pad index
    this._padPrevBtns = new Map();
    this._padHadStick = new Map();

    this._bindMenuDOM();
    this._bindPingDOM();
    this._bindSplitDOM();

    if (!this.isSplitChild) {
      this._startGamepadLoop();
    }
  }

  _hasCoopSave() {
    return !!(localStorage.getItem(COOP_CHECKPOINT_KEY) || localStorage.getItem(COOP_SAVE_KEY));
  }

  _getStoredName() {
    return sanitizeName(localStorage.getItem(COOP_NAME_KEY) || '', 'Oyuncu');
  }

  _saveStoredName(raw) {
    const clean = sanitizeName(raw, 'Oyuncu');
    try { localStorage.setItem(COOP_NAME_KEY, clean); } catch {}
    return clean;
  }

  _showError(msg) {
    const el = document.getElementById('coop-error');
    if (!el) return;
    if (!msg) {
      el.textContent = '';
      el.classList.add('hidden');
    } else {
      el.textContent = String(msg);
      el.classList.remove('hidden');
    }
  }

  _setView(view) {
    this.activeView = view;
    const screen = document.getElementById('coop-screen');
    const title = document.getElementById('title-screen');
    const panels = ['home', 'host', 'join', 'split'];
    panels.forEach((p) => {
      document.getElementById(`coop-panel-${p}`)?.classList.toggle('hidden', p !== view);
    });
    if (view) {
      title?.classList.add('hidden');
      screen?.classList.remove('hidden');
    } else {
      screen?.classList.add('hidden');
      if (!this.game.inGameplay && !this.splitActive) {
        title?.classList.remove('hidden');
      }
    }
  }

  open() {
    this._showError('');
    const nameInput = document.getElementById('coop-name-input');
    if (nameInput) nameInput.value = this._getStoredName();
    this._refreshCoopSaveButtons();
    this._setView('home');
  }

  _refreshCoopSaveButtons() {
    const hasSave = this._hasCoopSave();
    const contBtn = document.getElementById('coop-mode-cont');
    const newBtn = document.getElementById('coop-mode-new');
    if (contBtn) {
      contBtn.disabled = !hasSave;
      if (!hasSave) {
        this.hostContinue = false;
        contBtn.classList.remove('active');
        newBtn?.classList.add('active');
      }
    }
    const sCont = document.getElementById('coop-split-cont');
    const sNew = document.getElementById('coop-split-new');
    if (sCont) {
      sCont.disabled = !hasSave;
      if (!hasSave) {
        this.splitContinue = false;
        sCont.classList.remove('active');
        sNew?.classList.add('active');
      }
    }
  }

  _cancelPendingLink() {
    this._connectToken++;
    if (this.pendingSession) {
      this.pendingSession.close();
      this.pendingSession = null;
    }
    if (this.pendingLink) {
      this.pendingLink.close();
      this.pendingLink = null;
    }
  }

  handleEscape() {
    if (this.splitActive) {
      this._setSplitPaused(!this.splitPaused);
      return true;
    }
    if (!this.activeView) return false;
    this.game.audio.playUI('cancel');
    if (this.activeView === 'home') {
      this._cancelPendingLink();
      this._showError('');
      this._setView(null);
    } else {
      this._cancelPendingLink();
      this._showError('');
      this._setView('home');
    }
    return true;
  }

  _bindMenuDOM() {
    const nameInput = document.getElementById('coop-name-input');
    nameInput?.addEventListener('input', () => {
      if (nameInput.value.length > 16) nameInput.value = nameInput.value.slice(0, 16);
      this._saveStoredName(nameInput.value);
    });

    document.getElementById('coop-home-back')?.addEventListener('click', () => {
      this.game.audio.playUI('cancel');
      this._cancelPendingLink();
      this._showError('');
      this._setView(null);
    });

    // ---- HOST ----
    document.getElementById('coop-host-btn')?.addEventListener('click', async () => {
      this.game.audio.init();
      this.game.audio.playUI('confirm');
      this._showError('');
      this._cancelPendingLink();

      const myName = this._saveStoredName(nameInput?.value || 'Oyuncu 1');
      this.hostChar = 'kerem';
      this.hostContinue = false;
      this._refreshCoopSaveButtons();

      const codeEl = document.getElementById('coop-code');
      const statusEl = document.getElementById('coop-host-status');
      const waitEl = document.getElementById('coop-host-wait');
      const lobbyEl = document.getElementById('coop-host-lobby');
      if (codeEl) codeEl.textContent = '......';
      if (statusEl) statusEl.textContent = 'Oda oluşturuluyor…';
      waitEl?.classList.remove('hidden');
      lobbyEl?.classList.add('hidden');
      this._setView('host');

      const token = ++this._connectToken;
      try {
        let session = null;
        const link = await createOnlineHostLink(myName, {
          onJoin: (_uid, lnk) => {
            if (this._connectToken !== token) return;
            this.game.audio.playUI('pickup');
            if (!session) {
              session = new CoopSession(lnk, {
                name: myName,
                charId: this.hostChar,
                callbacks: {
                  onLobbyUpdate: () => this._updateHostLobbyText(session),
                  onDisconnect: (reason) => {
                    if (this.activeView === 'host') {
                      this._showError(reason || 'Arkadaşının bağlantısı koptu.');
                      this._cancelPendingLink();
                      this._setView('home');
                    }
                  }
                }
              });
              this.pendingSession = session;
            }
            session.markConnected();
            waitEl?.classList.add('hidden');
            lobbyEl?.classList.remove('hidden');
            this._updateHostLobbyText(session);
          }
        });
        if (this._connectToken !== token || this.activeView !== 'host') {
          link.close();
          return;
        }
        this.pendingLink = link;
        if (codeEl) codeEl.textContent = link.pin;
        if (statusEl) statusEl.textContent = 'Arkadaşın bekleniyor…';
      } catch (err) {
        if (this._connectToken !== token) return;
        this._showError(formatRtcError(err));
        this._setView('home');
      }
    });

    document.getElementById('coop-copy-btn')?.addEventListener('click', () => {
      const code = document.getElementById('coop-code')?.textContent || '';
      if (/^\d{6}$/.test(code)) {
        navigator.clipboard?.writeText(code).catch(() => {});
        this.game.audio.playUI('tick');
        const btn = document.getElementById('coop-copy-btn');
        if (btn) {
          btn.textContent = 'KOPYALANDI';
          setTimeout(() => { btn.textContent = 'KOPYALA'; }, 1400);
        }
      }
    });

    document.getElementById('coop-host-cancel')?.addEventListener('click', () => {
      this.game.audio.playUI('cancel');
      this._cancelPendingLink();
      this._showError('');
      this._setView('home');
    });

    // Host character choice
    document.querySelectorAll('#coop-panel-host [data-coop-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.game.audio.playUI('tick');
        this.hostChar = btn.dataset.coopChar;
        document.querySelectorAll('#coop-panel-host [data-coop-char]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        this.pendingSession?.setLocalCharacter(this.hostChar);
      });
    });

    document.getElementById('coop-mode-new')?.addEventListener('click', () => {
      this.hostContinue = false;
      document.getElementById('coop-mode-new')?.classList.add('active');
      document.getElementById('coop-mode-cont')?.classList.remove('active');
      this.game.audio.playUI('tick');
    });
    document.getElementById('coop-mode-cont')?.addEventListener('click', () => {
      if (!this._hasCoopSave()) return;
      this.hostContinue = true;
      document.getElementById('coop-mode-cont')?.classList.add('active');
      document.getElementById('coop-mode-new')?.classList.remove('active');
      this.game.audio.playUI('tick');
    });

    document.getElementById('coop-start-btn')?.addEventListener('click', () => {
      if (!this.pendingSession || !this.pendingSession.connected) {
        this._showError('Henüz bir arkadaş bağlanmadı.');
        return;
      }
      this.game.audio.init();
      this.game.audio.playUI('confirm');
      const session = this.pendingSession;
      this.pendingSession = null;
      this.pendingLink = null;
      this._showError('');
      this._setView(null);
      this.game.startCoopAsHost(session, this.hostChar, this.hostContinue);
    });

    // ---- JOIN ----
    document.getElementById('coop-join-btn')?.addEventListener('click', () => {
      this.game.audio.init();
      this.game.audio.playUI('confirm');
      this._showError('');
      this._cancelPendingLink();
      const input = document.getElementById('coop-code-input');
      if (input) input.value = '';
      const status = document.getElementById('coop-join-status');
      if (status) status.textContent = '';
      document.getElementById('coop-join-form')?.classList.remove('hidden');
      document.getElementById('coop-join-lobby')?.classList.add('hidden');
      this._setView('join');
      input?.focus();
    });

    const codeInput = document.getElementById('coop-code-input');
    codeInput?.addEventListener('input', () => {
      codeInput.value = codeInput.value.replace(/\D/g, '').slice(0, 6);
    });
    codeInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('coop-join-go')?.click();
      }
    });

    document.getElementById('coop-join-go')?.addEventListener('click', async () => {
      this.game.audio.init();
      this.game.audio.playUI('confirm');
      this._showError('');
      this._cancelPendingLink();

      const pin = (codeInput?.value || '').trim();
      if (!/^\d{6}$/.test(pin)) {
        this._showError('6 haneli oda kodunu yaz.');
        return;
      }

      const myName = this._saveStoredName(nameInput?.value || 'Oyuncu 2');
      this.guestChar = 'elif';
      document.querySelectorAll('#coop-panel-join [data-coop-char]').forEach((b) =>
        b.classList.toggle('active', b.dataset.coopChar === this.guestChar)
      );

      const status = document.getElementById('coop-join-status');
      const goBtn = document.getElementById('coop-join-go');
      if (status) status.textContent = 'Odaya bağlanılıyor…';
      if (goBtn) goBtn.disabled = true;

      const token = ++this._connectToken;
      try {
        let session = null;
        const link = await createOnlineGuestLink(pin, myName, {
          onOpen: (lnk) => {
            if (this._connectToken !== token) return;
            this.game.audio.playUI('pickup');
            if (!session) {
              session = new CoopSession(lnk, {
                name: myName,
                charId: this.guestChar,
                callbacks: {
                  onLobbyUpdate: () => this._updateGuestLobbyText(session),
                  onGameStart: (payload) => {
                    if (this.pendingSession !== session) return;
                    this.pendingSession = null;
                    this.pendingLink = null;
                    this._showError('');
                    this._setView(null);
                    this.game.startCoopAsGuest(session, payload);
                  },
                  onDisconnect: (reason) => {
                    if (this.activeView === 'join') {
                      this._showError(reason || 'Bağlantı koptu.');
                      this._cancelPendingLink();
                      document.getElementById('coop-join-form')?.classList.remove('hidden');
                      document.getElementById('coop-join-lobby')?.classList.add('hidden');
                      if (status) status.textContent = '';
                      if (goBtn) goBtn.disabled = false;
                    }
                  }
                }
              });
              this.pendingSession = session;
            }
            session.markConnected();
            document.getElementById('coop-join-form')?.classList.add('hidden');
            document.getElementById('coop-join-lobby')?.classList.remove('hidden');
            this._updateGuestLobbyText(session);
            if (goBtn) goBtn.disabled = false;
          }
        });
        if (this._connectToken !== token || this.activeView !== 'join') {
          link.close();
          if (goBtn) goBtn.disabled = false;
          return;
        }
        this.pendingLink = link;
        link.onClose((info) => {
          if (this._connectToken === token && !session) {
            this._showError(info?.reason || 'Odaya bağlanılamadı.');
            this.pendingLink = null;
            if (status) status.textContent = '';
            if (goBtn) goBtn.disabled = false;
          }
        });
      } catch (err) {
        if (this._connectToken !== token) return;
        this._showError(formatRtcError(err));
        if (status) status.textContent = '';
        if (goBtn) goBtn.disabled = false;
      }
    });

    document.querySelectorAll('#coop-panel-join [data-coop-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.game.audio.playUI('tick');
        this.guestChar = btn.dataset.coopChar;
        document.querySelectorAll('#coop-panel-join [data-coop-char]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        this.pendingSession?.setLocalCharacter(this.guestChar);
      });
    });

    document.getElementById('coop-join-cancel')?.addEventListener('click', () => {
      this.game.audio.playUI('cancel');
      this._cancelPendingLink();
      this._showError('');
      const goBtn = document.getElementById('coop-join-go');
      if (goBtn) goBtn.disabled = false;
      this._setView('home');
    });

    // ---- SPLIT SCREEN ----
    document.getElementById('coop-split-btn')?.addEventListener('click', () => {
      this.game.audio.init();
      this.game.audio.playUI('confirm');
      this._showError('');
      this._cancelPendingLink();
      this.splitContinue = false;
      this._refreshCoopSaveButtons();
      this._setView('split');
    });

    document.querySelectorAll('[data-split-p]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = Number(btn.dataset.splitP);
        const ch = btn.dataset.splitChar;
        this.game.audio.playUI('tick');
        if (p === 1) this.splitP1Char = ch;
        else this.splitP2Char = ch;
        document.querySelectorAll(`[data-split-p="${p}"]`).forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
      });
    });

    document.getElementById('coop-split-new')?.addEventListener('click', () => {
      this.splitContinue = false;
      document.getElementById('coop-split-new')?.classList.add('active');
      document.getElementById('coop-split-cont')?.classList.remove('active');
      this.game.audio.playUI('tick');
    });
    document.getElementById('coop-split-cont')?.addEventListener('click', () => {
      if (!this._hasCoopSave()) return;
      this.splitContinue = true;
      document.getElementById('coop-split-cont')?.classList.add('active');
      document.getElementById('coop-split-new')?.classList.remove('active');
      this.game.audio.playUI('tick');
    });

    document.getElementById('coop-split-start')?.addEventListener('click', () => {
      this.game.audio.init();
      this.game.audio.playUI('confirm');
      const baseName = this._saveStoredName(nameInput?.value || 'Oyuncu');
      this._setView(null);
      this.launchSplitScreen({
        p1Char: this.splitP1Char,
        p2Char: this.splitP2Char,
        p1Name: baseName === 'Oyuncu' ? 'Oyuncu 1' : baseName,
        p2Name: 'Oyuncu 2',
        isContinue: this.splitContinue
      });
    });

    document.getElementById('coop-split-cancel')?.addEventListener('click', () => {
      this.game.audio.playUI('cancel');
      this._showError('');
      this._setView('home');
    });
  }

  _updateHostLobbyText(session) {
    const el = document.getElementById('coop-host-partner-info');
    if (!el || !session) return;
    const chName = CHARACTERS[session.partner.charId]?.shortName || 'Kerem';
    el.textContent = `Bağlandı: ${session.partner.name} (${chName})`;
  }

  _updateGuestLobbyText(session) {
    const el = document.getElementById('coop-join-partner-info');
    if (!el || !session) return;
    const chName = CHARACTERS[session.partner.charId]?.shortName || 'Kerem';
    el.textContent = `Kurucu: ${session.partner.name} (${chName})`;
  }

  // ==================== IN-GAME CO-OP HUD & QUICK PINGS ====================
  _bindPingDOM() {
    document.querySelectorAll('#coop-ping-menu .ping-opt').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const idx = Number(btn.dataset.ping);
        this.sendPing(idx);
      });
    });

    document.getElementById('tc-ping-btn')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.game.audio.init();
      this.togglePingMenu();
    });
  }

  syncPingLabels(hints) {
    const showNumbers = !!(hints && hints.isDefault);
    document.querySelectorAll('#coop-ping-menu .ping-opt').forEach((btn, i) => {
      const text = QUICK_PINGS[i] || '';
      btn.textContent = showNumbers ? `${i + 1} · ${text}` : text;
      btn.classList.toggle('kbd-focus', this.pingMenuOpen && i === this.pingFocusIdx);
    });
  }

  movePingFocus(delta) {
    if (!this.pingMenuOpen) return;
    this.pingFocusIdx = (this.pingFocusIdx + delta + QUICK_PINGS.length) % QUICK_PINGS.length;
    this.game.audio.playUI('tick');
    this.syncPingLabels(this.game.getKeyHints?.());
  }

  confirmPingFocus() {
    if (!this.pingMenuOpen) return;
    this.sendPing(this.pingFocusIdx);
  }

  togglePingMenu(force = null) {
    if (!this.game.coop) {
      this.pingMenuOpen = false;
      document.getElementById('coop-ping-menu')?.classList.add('hidden');
      return;
    }
    this.pingMenuOpen = force === null ? !this.pingMenuOpen : !!force;
    if (this.pingMenuOpen) {
      this.pingFocusIdx = 0;
      this.syncPingLabels(this.game.getKeyHints?.());
    }
    document.getElementById('coop-ping-menu')?.classList.toggle('hidden', !this.pingMenuOpen);
    this.game.audio.playUI('tick');
  }

  sendPing(idx) {
    if (!this.game.coop) return;
    if (idx < 0 || idx >= QUICK_PINGS.length) return;
    this.game.coop.sendQuickPing(idx);
    this.showPingToast(this.game.coop.localName, QUICK_PINGS[idx]);
    this.togglePingMenu(false);
  }

  showPingToast(speakerName, text) {
    const el = document.getElementById('coop-ping-toast');
    if (!el) return;
    el.textContent = `💬 ${speakerName}: "${text}"`;
    el.classList.remove('hidden');
    this.pingToastTimer = 3.5;
    this.game.audio.playUI('tick');
  }

  tickHUD(dt) {
    if (this.pingToastTimer > 0) {
      this.pingToastTimer -= dt;
      if (this.pingToastTimer <= 0) {
        document.getElementById('coop-ping-toast')?.classList.add('hidden');
      }
    }
  }

  updatePartnerHUD(coop, localRoomId) {
    const hud = document.getElementById('coop-partner-hud');
    const tcPing = document.getElementById('tc-ping-btn');
    if (!hud) return;

    if (!coop || !this.game.inGameplay) {
      hud.classList.add('hidden');
      tcPing?.classList.add('hidden');
      return;
    }

    hud.classList.remove('hidden');
    tcPing?.classList.remove('hidden');

    const p = coop.partner;
    const nameEl = document.getElementById('cp-name');
    const statusEl = document.getElementById('cp-status');
    const fillEl = document.getElementById('cp-hp-fill');
    const roomEl = document.getElementById('cp-room');

    if (nameEl) nameEl.textContent = p.name || 'ARKADAŞ';
    const maxHp = Math.max(1, p.maxHp || 100);
    const pct = Math.max(0, Math.min(1, (p.hp || 0) / maxHp));
    if (fillEl) {
      fillEl.style.width = `${Math.round(pct * 100)}%`;
      fillEl.style.background = p.down ? '#e84545' : pct > 0.6 ? '#4de074' : pct > 0.3 ? '#e8c547' : '#e84545';
    }
    if (statusEl) {
      if (p.down) {
        statusEl.textContent = `YARALI (${Math.ceil(p.downTimer || 0)}s)`;
        statusEl.className = 'status-danger';
      } else if (pct > 0.6) {
        statusEl.textContent = `İYİ (${Math.ceil(p.hp)})`;
        statusEl.className = 'status-fine';
      } else if (pct > 0.3) {
        statusEl.textContent = `DİKKAT (${Math.ceil(p.hp)})`;
        statusEl.className = 'status-caution';
      } else {
        statusEl.textContent = `TEHLİKE (${Math.ceil(p.hp)})`;
        statusEl.className = 'status-danger';
      }
    }
    if (roomEl) {
      if (p.room === localRoomId) {
        roomEl.textContent = '● AYNI ODADA';
      } else {
        const rm = ROOMS[p.room];
        roomEl.textContent = rm ? `${rm.floorName} — ${rm.name}` : p.room;
      }
    }
  }

  setConnectionWarning(show) {
    document.getElementById('coop-conn-banner')?.classList.toggle('hidden', !show);
  }

  updateDownHUD(isDown, downTimer, reviveProgress) {
    const downEl = document.getElementById('coop-down-banner');
    const timerEl = document.getElementById('coop-down-timer');
    if (downEl) {
      downEl.classList.toggle('hidden', !isDown);
      if (isDown && timerEl) {
        timerEl.textContent = `${Math.max(0, Math.ceil(downTimer))} sn`;
      }
    }
    const revEl = document.getElementById('coop-revive-bar');
    const revFill = document.getElementById('coop-revive-fill');
    if (revEl && revFill) {
      const showRev = reviveProgress > 0.01;
      revEl.classList.toggle('hidden', !showRev);
      if (showRev) revFill.style.width = `${Math.min(100, Math.round(reviveProgress * 100))}%`;
    }
  }

  hideAllGameHUD() {
    document.getElementById('coop-partner-hud')?.classList.add('hidden');
    document.getElementById('coop-conn-banner')?.classList.add('hidden');
    document.getElementById('coop-down-banner')?.classList.add('hidden');
    document.getElementById('coop-revive-bar')?.classList.add('hidden');
    document.getElementById('coop-ping-menu')?.classList.add('hidden');
    document.getElementById('coop-ping-toast')?.classList.add('hidden');
    document.getElementById('tc-ping-btn')?.classList.add('hidden');
    this.pingMenuOpen = false;
  }

  // ==================== SPLIT SCREEN HOST & INPUT ROUTING ====================
  _bindSplitDOM() {
    if (this.isSplitChild) return;

    document.getElementById('split-resume-btn')?.addEventListener('click', () => {
      this._setSplitPaused(false);
    });
    document.getElementById('split-title-btn')?.addEventListener('click', () => {
      this.closeSplitScreen();
    });

    window.addEventListener('resize', () => this._updateSplitLayout());

    window.addEventListener('touchstart', () => {
      if (this.splitActive) {
        document.getElementById('split-host-screen')?.classList.add('touch-enabled');
      }
    }, { passive: true });

    const onKey = (e, down) => {
      if (!this.splitActive) return;
      const code = e.code;

      if (code === 'Escape') {
        if (down && !e.repeat) {
          e.preventDefault();
          this._setSplitPaused(!this.splitPaused);
        }
        return;
      }

      if (this.splitPaused) {
        if (down && (code === 'Enter' || code === 'Space')) {
          e.preventDefault();
          this._setSplitPaused(false);
        }
        return;
      }

      const p1Code = SPLIT_P1_KEYS[code];
      if (p1Code) {
        e.preventDefault();
        this._sendToFrame(0, 'key', p1Code, down);
        return;
      }

      const p2Code = SPLIT_P2_KEYS[code];
      if (p2Code) {
        e.preventDefault();
        this._sendToFrame(1, 'key', p2Code, down);
      }
    };

    window.addEventListener('keydown', (e) => onKey(e, true));
    window.addEventListener('keyup', (e) => onKey(e, false));
    window.addEventListener('blur', () => {
      if (!this.splitActive) return;
      for (const mapped of Object.values(SPLIT_P1_KEYS)) this._sendToFrame(0, 'key', mapped, false);
      for (const mapped of Object.values(SPLIT_P2_KEYS)) this._sendToFrame(1, 'key', mapped, false);
      this._sendToFrame(0, 'stick', 0, 0);
      this._sendToFrame(1, 'stick', 0, 0);
    });
  }

  _sendToFrame(idx, method, ...args) {
    const f = this.splitFrames[idx];
    if (!f) return;
    try {
      const api = f.contentWindow?.__LIMAN_COOP__;
      if (api && api.ready && typeof api[method] === 'function') {
        api[method](...args);
      }
    } catch {}
  }

  _updateSplitLayout() {
    if (!this.splitActive) return;
    const panes = document.getElementById('split-panes');
    if (!panes) return;
    const stacked = window.innerHeight > window.innerWidth;
    panes.classList.toggle('stacked', stacked);

    // Size each iframe strictly to the largest possible 4:3 rectangle inside its pane
    for (const paneId of ['split-pane-1', 'split-pane-2']) {
      const pane = document.getElementById(paneId);
      const iframe = pane?.querySelector('iframe');
      if (!pane || !iframe) continue;
      const pw = pane.clientWidth || 1;
      const ph = pane.clientHeight || 1;
      let w = pw;
      let h = (w * 3) / 4;
      if (h > ph) {
        h = ph;
        w = (h * 4) / 3;
      }
      iframe.style.width = `${Math.floor(w)}px`;
      iframe.style.height = `${Math.floor(h)}px`;
    }
  }

  _setSplitPaused(paused) {
    this.splitPaused = !!paused;
    document.getElementById('split-pause-overlay')?.classList.toggle('hidden', !this.splitPaused);
    this._sendToFrame(0, 'pause', this.splitPaused);
    this._sendToFrame(1, 'pause', this.splitPaused);
  }

  launchSplitScreen({ p1Char, p2Char, p1Name, p2Name, isContinue }) {
    this.closeSplitScreen(false);
    this.game.audio.stopAmbient();
    this.splitActive = true;
    this.splitPaused = false;

    const pair = createSplitLinkPair();
    this.splitLinks = pair;

    window.__LIMAN_SPLIT_HOST__ = {
      getLink: (no) => (no === 1 ? pair.hostLink : pair.guestLink),
      exitSplit: () => this.closeSplitScreen()
    };

    const hostEl = document.getElementById('split-host-screen');
    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    hostEl?.classList.toggle('touch-enabled', isTouch);
    hostEl?.classList.remove('hidden');
    document.getElementById('split-pause-overlay')?.classList.add('hidden');
    document.getElementById('viewport-outer')?.classList.add('hidden');

    const p1Pane = document.getElementById('split-pane-1');
    const p2Pane = document.getElementById('split-pane-2');
    if (p1Pane) p1Pane.innerHTML = '';
    if (p2Pane) p2Pane.innerHTML = '';

    const base = window.location.pathname;
    const mkUrl = (no, ch, nm, cont) => {
      const q = new URLSearchParams();
      q.set('bol', '1');
      q.set('no', String(no));
      q.set('char', ch);
      q.set('name', nm);
      if (cont) q.set('cont', '1');
      return `${base}?${q.toString()}`;
    };

    const f1 = document.createElement('iframe');
    f1.src = mkUrl(1, p1Char, p1Name, isContinue);
    f1.allow = 'autoplay';
    const f2 = document.createElement('iframe');
    f2.src = mkUrl(2, p2Char, p2Name, false);
    f2.allow = 'autoplay';

    p1Pane?.appendChild(f1);
    p2Pane?.appendChild(f2);
    this.splitFrames = [f1, f2];

    requestAnimationFrame(() => this._updateSplitLayout());
    setTimeout(() => this._updateSplitLayout(), 120);
    window.focus();
  }

  closeSplitScreen(showTitle = true) {
    if (this.splitLinks) {
      try { this.splitLinks.hostLink.close(); } catch {}
      try { this.splitLinks.guestLink.close(); } catch {}
      this.splitLinks = null;
    }
    this.splitFrames = [];
    this.splitActive = false;
    this.splitPaused = false;
    if (window.__LIMAN_SPLIT_HOST__) delete window.__LIMAN_SPLIT_HOST__;

    const p1Pane = document.getElementById('split-pane-1');
    const p2Pane = document.getElementById('split-pane-2');
    if (p1Pane) p1Pane.innerHTML = '';
    if (p2Pane) p2Pane.innerHTML = '';

    document.getElementById('split-host-screen')?.classList.add('hidden');
    document.getElementById('split-pause-overlay')?.classList.add('hidden');
    document.getElementById('viewport-outer')?.classList.remove('hidden');
    if (showTitle) {
      this.game.returnToTitle();
    }
  }

  // ==================== GAMEPAD POLLING (SINGLE-PLAYER + ONLINE + SPLIT SCREEN) ====================
  _startGamepadLoop() {
    const poll = () => {
      this._pollGamepads();
      requestAnimationFrame(poll);
    };
    requestAnimationFrame(poll);
  }

  _pollGamepads() {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return;
    const raw = navigator.getGamepads();
    if (!raw) return;

    const pads = [];
    for (let i = 0; i < raw.length; i++) {
      if (raw[i] && raw[i].connected) pads.push(raw[i]);
    }
    if (pads.length === 0) return;

    if (this.splitActive) {
      // Split screen rule: 1 pad = P2; 2+ pads: pad 0 = P1, pad 1 = P2
      if (pads.length === 1) {
        this._applyGamepad(pads[0], 'split_p2', (code, down) => {
          if (code === 'Escape') {
            if (down) this._setSplitPaused(!this.splitPaused);
          } else if (!this.splitPaused) {
            this._sendToFrame(1, 'key', code, down);
          }
        }, (sx, sy) => {
          if (!this.splitPaused) this._sendToFrame(1, 'stick', sx, sy);
        });
      } else {
        this._applyGamepad(pads[0], 'split_p1', (code, down) => {
          if (code === 'Escape') {
            if (down) this._setSplitPaused(!this.splitPaused);
          } else if (!this.splitPaused) {
            this._sendToFrame(0, 'key', code, down);
          }
        }, (sx, sy) => {
          if (!this.splitPaused) this._sendToFrame(0, 'stick', sx, sy);
        });
        this._applyGamepad(pads[1], 'split_p2', (code, down) => {
          if (code === 'Escape') {
            if (down) this._setSplitPaused(!this.splitPaused);
          } else if (!this.splitPaused) {
            this._sendToFrame(1, 'key', code, down);
          }
        }, (sx, sy) => {
          if (!this.splitPaused) this._sendToFrame(1, 'stick', sx, sy);
        });
      }
      return;
    }

    // Single-player / Online co-op: pad 0 plays local player!
    if (this.game.inGameplay || this.game.cutscene?.active) {
      this._applyGamepad(pads[0], 'local_p1', (code, down) => {
        this.game.injectKey(code, down);
      }, (sx, sy) => {
        this.game.setExternalStick(sx, sy);
      });
    }
  }

  _applyGamepad(pad, slotKey, sendKey, sendStick) {
    const btns = pad.buttons || [];
    const pressed = (idx) => {
      const b = btns[idx];
      if (!b) return false;
      return !!(b.pressed || b.value > 0.35);
    };

    const cur = {
      KeyC: pressed(7) || pressed(0), // RT or A: fire / interact
      KeyX: pressed(6),               // LT: aim
      KeyE: pressed(1),               // B: dodge
      KeyR: pressed(2),               // X: reload
      KeyZ: pressed(3),               // Y: inventory
      ShiftLeft: pressed(5),          // RB: run
      KeyQ: pressed(4),               // LB: 180°
      Escape: pressed(9),             // Start: pause
      KeyW: pressed(12),              // D-pad up (menus/inventory)
      KeyS: pressed(13),              // D-pad down
      KeyA: pressed(14),              // D-pad left
      KeyD: pressed(15)               // D-pad right
    };

    const prev = this._padPrevBtns.get(slotKey) || {};
    for (const [code, isDown] of Object.entries(cur)) {
      if (!!prev[code] !== isDown) {
        sendKey(code, isDown);
      }
    }
    this._padPrevBtns.set(slotKey, cur);

    // Left stick: screen-relative move (push up = axes[1] < 0 -> +sy)
    const ax = Number.isFinite(pad.axes?.[0]) ? pad.axes[0] : 0;
    const ay = Number.isFinite(pad.axes?.[1]) ? -pad.axes[1] : 0;
    const mag = Math.hypot(ax, ay);
    if (mag > 0.05) {
      this._padHadStick.set(slotKey, true);
      sendStick(ax, ay);
    } else if (this._padHadStick.get(slotKey)) {
      this._padHadStick.set(slotKey, false);
      sendStick(0, 0);
    }
  }
}
