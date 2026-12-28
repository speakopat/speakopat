/**
 * AudioSystem.js — Full RE1–RE3 Multi-Track Procedural Music & SFX Engine
 * Composed horror music (Title, Mall Exploration, Safe Room, Underground, Boss, Ending)
 * + weapon SFX (9mm, M870 Shotgun, .44 Magnum, Knife), footsteps, dodge, reload, Hunter & Tyrant.
 */

export class AudioSystem {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.ambientNodes = [];
    this.musicTimer = null;
    this.currentMood = null;
    this.stepIdx = 0;
    this.musicMuted = false;
  }

  setMusicMuted(muted) {
    this.musicMuted = !!muted;
    if (this.musicMuted) {
      this.stopAmbient();
    }
    if (this.musicGain) {
      this.musicGain.gain.value = this.musicMuted ? 0 : 0.42;
    }
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.master = this.ctx.createGain();
    this.master.gain.value = 0.62;
    this.master.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.musicMuted ? 0 : 0.42;
    this.musicGain.connect(this.master);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.85;
    this.sfxGain.connect(this.master);
  }

  _noiseBuffer(duration = 0.35) {
    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * duration);
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  _playTone(freq, duration, type = 'sine', vol = 0.12, dest = null, attack = 0.04) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(dest || this.musicGain);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  stopAmbient() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    for (const node of this.ambientNodes) {
      try { node.stop?.(); } catch {}
      try { node.disconnect?.(); } catch {}
    }
    this.ambientNodes = [];
    this.currentMood = null;
  }

  setAmbient(mood) {
    if (this.musicMuted) return;
    if (!this.ctx || this.currentMood === mood) return;
    this.stopAmbient();
    this.currentMood = mood;
    this.stepIdx = 0;

    // 1. SAFE ROOM THEME (Classic RE1/RE3 warm melancholic A-minor arpeggio)
    if (mood === 'safe') {
      const melody = [220.0, 261.63, 329.63, 392.0, 329.63, 261.63, 246.94, 293.66, 329.63, 293.66, 261.63, 220.0];
      const bass = [110.0, 110.0, 87.31, 87.31, 98.0, 98.0, 110.0, 110.0];
      const tick = () => {
        if (!this.ctx || this.currentMood !== 'safe') return;
        const n = melody[this.stepIdx % melody.length];
        this._playTone(n, 1.5, 'sine', 0.14, this.musicGain, 0.06);
        this._playTone(n * 2, 1.1, 'triangle', 0.03, this.musicGain, 0.1);
        if (this.stepIdx % 3 === 0) {
          const b = bass[Math.floor(this.stepIdx / 3) % bass.length];
          this._playTone(b, 2.4, 'sine', 0.11, this.musicGain, 0.2);
        }
        this.stepIdx++;
      };
      tick();
      this.musicTimer = setInterval(tick, 760);
      return;
    }

    // 2. FINAL BOSS THEME (RE3 Nemesis / RE1 Tyrant driving minor ostinato + rain)
    if (mood === 'boss') {
      const ostinato = [110, 116.54, 110, 130.81, 110, 116.54, 146.83, 138.59];
      const lead = [440, 0, 466.16, 440, 0, 523.25, 493.88, 0];
      const tick = () => {
        if (!this.ctx || this.currentMood !== 'boss') return;
        const f = ostinato[this.stepIdx % ostinato.length];
        this._playTone(f, 0.24, 'sawtooth', 0.14, this.musicGain, 0.01);
        this._playTone(f * 0.5, 0.28, 'triangle', 0.16, this.musicGain, 0.01);
        const lf = lead[Math.floor(this.stepIdx / 2) % lead.length];
        if (lf > 0 && this.stepIdx % 2 === 0) {
          this._playTone(lf, 0.45, 'sawtooth', 0.07, this.musicGain, 0.03);
        }
        // Thunder rumble occasionally
        if (this.stepIdx % 28 === 14) this.playThunder();
        this.stepIdx++;
      };
      tick();
      this.musicTimer = setInterval(tick, 220);
      this._addRainNoise(0.11);
      return;
    }

    // 3. TITLE / INTRO / ENDING THEME
    if (mood === 'title' || mood === 'ending') {
      const notes = mood === 'ending'
        ? [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 293.66]
        : [146.83, 174.61, 220.0, 207.65, 174.61, 164.81, 146.83, 110.0];
      const tick = () => {
        if (!this.ctx || this.currentMood !== mood) return;
        const n = notes[this.stepIdx % notes.length];
        this._playTone(n, 2.2, 'triangle', 0.13, this.musicGain, 0.12);
        this._playTone(n * 0.5, 2.6, 'sine', 0.11, this.musicGain, 0.2);
        this.stepIdx++;
      };
      tick();
      this.musicTimer = setInterval(tick, 1150);
      return;
    }

    // 4. MALL EXPLORATION / UNDERGROUND / CINEMA (RE1 Mansion / RE3 Streets sparse horror piano + drone)
    const now = this.ctx.currentTime;
    const baseFreq = mood === 'generator' ? 60 : mood === 'parking' ? 41 : mood === 'cinema' ? 46 : 51;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc1.type = mood === 'generator' ? 'sawtooth' : 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(baseFreq, now);
    osc2.frequency.setValueAtTime(baseFreq * 1.414, now); // unsettling tritone
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(145, now);
    gain.gain.setValueAtTime(0.08, now);
    osc1.connect(filter); osc2.connect(filter); filter.connect(gain); gain.connect(this.musicGain);
    osc1.start(now); osc2.start(now);
    this.ambientNodes.push(osc1, osc2, filter, gain);

    // Sparse eerie piano/bell stabs
    const eerieScale = mood === 'cinema'
      ? [293.66, 311.13, 440, 0, 277.18, 0, 233.08, 0]
      : mood === 'parking'
      ? [130.81, 0, 138.59, 0, 110, 0, 123.47, 0]
      : [220, 0, 233.08, 0, 196, 0, 174.61, 164.81];

    const tick = () => {
      if (!this.ctx || this.currentMood !== mood) return;
      const n = eerieScale[this.stepIdx % eerieScale.length];
      if (n > 0) {
        this._playTone(n, 2.0, 'sine', 0.08, this.musicGain, 0.05);
      }
      this.stepIdx++;
    };
    this.musicTimer = setInterval(tick, 1350);
  }

  _addRainNoise(vol = 0.09) {
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(2.0);
    src.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 1150;
    const g = this.ctx.createGain();
    g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(this.musicGain);
    src.start(now);
    this.ambientNodes.push(src, f, g);
  }

  playThunder() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(1.6);
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(420, now);
    f.frequency.exponentialRampToValueAtTime(55, now + 1.5);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.55);
    src.connect(f); f.connect(g); g.connect(this.sfxGain);
    src.start(now);
  }

  playStinger() {
    this.init();
    this._playTone(110, 1.1, 'sawtooth', 0.22, this.sfxGain, 0.01);
    this._playTone(155.56, 1.1, 'sawtooth', 0.18, this.sfxGain, 0.01);
    this._playTone(622.25, 0.9, 'triangle', 0.12, this.sfxGain, 0.02);
  }

  playUI(type = 'tick') {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    if (type === 'tick') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(760, now);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain); gain.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.045);
    } else if (type === 'confirm') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.setValueAtTime(810, now + 0.05);
      gain.gain.setValueAtTime(0.13, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain); gain.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.16);
    } else if (type === 'cancel') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(115, now + 0.12);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain); gain.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.14);
    } else if (type === 'pickup') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(659.25, now + 0.07);
      osc.frequency.setValueAtTime(880, now + 0.14);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(gain); gain.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.36);
    } else if (type === 'reload') {
      for (let i = 0; i < 2; i++) {
        const t = now + i * 0.14;
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'square';
        o.frequency.setValueAtTime(i === 0 ? 480 : 920, t);
        g.gain.setValueAtTime(0.12, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        o.connect(g); g.connect(this.sfxGain);
        o.start(t); o.stop(t + 0.06);
      }
    } else if (type === 'dodge') {
      const src = this.ctx.createBufferSource();
      src.buffer = this._noiseBuffer(0.16);
      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass'; f.frequency.setValueAtTime(900, now); f.frequency.exponentialRampToValueAtTime(300, now + 0.15);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      src.connect(f); f.connect(g); g.connect(this.sfxGain);
      src.start(now);
    } else if (type === 'save') {
      const src = this.ctx.createBufferSource();
      src.buffer = this._noiseBuffer(0.06);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.22, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      src.connect(g); g.connect(this.sfxGain);
      src.start(now);
    }
  }

  playFootstep(surface = 'marble') {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.08);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value =
      surface === 'metal' ? 1450 :
      surface === 'carpet' ? 320 :
      surface === 'wet' ? 1900 :
      surface === 'concrete' ? 620 : 980;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(surface === 'carpet' ? 0.08 : 0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    src.connect(filter); filter.connect(gain); gain.connect(this.sfxGain);
    src.start(now);
  }

  playHeartbeat(intensity = 1.0) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const vol = Math.min(0.28, 0.16 * intensity);
    // Double thump: "lub-dub"
    for (const [offset, freq, mult] of [[0, 56, 1.0], [0.19, 46, 0.72]]) {
      const t = now + offset;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(28, t + 0.14);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol * mult, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.17);
    }
  }

  playWeapon(weaponId) {
    this.init();
    const now = this.ctx.currentTime;
    if (weaponId === 'empty') {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1250, now);
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      osc.connect(g); g.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.035);
      return;
    }

    if (weaponId === 'knife') {
      const src = this.ctx.createBufferSource();
      src.buffer = this._noiseBuffer(0.14);
      const f = this.ctx.createBiquadFilter();
      f.type = 'highpass'; f.frequency.value = 1650;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      src.connect(f); f.connect(g); g.connect(this.sfxGain);
      src.start(now);
      return;
    }

    const isMagnum = weaponId === 'magnum';
    const isShotgun = weaponId === 'shotgun';
    const dur = isMagnum ? 0.55 : isShotgun ? 0.44 : 0.22;

    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(dur);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isMagnum ? 2800 : isShotgun ? 1500 : 2200, now);
    filter.frequency.exponentialRampToValueAtTime(130, now + dur * 0.9);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(isMagnum ? 0.72 : isShotgun ? 0.58 : 0.38, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter); filter.connect(gain); gain.connect(this.sfxGain);
    src.start(now);

    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isMagnum ? 160 : isShotgun ? 140 : 210, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + (isMagnum ? 0.25 : 0.14));
    og.gain.setValueAtTime(isMagnum ? 0.6 : isShotgun ? 0.45 : 0.26, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + (isMagnum ? 0.26 : 0.15));
    osc.connect(og); og.connect(this.sfxGain);
    osc.start(now); osc.stop(now + 0.28);
  }

  playZombie(kind = 'groan') {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = kind === 'hunter' ? 880 : kind === 'boss' ? 170 : 340;

    if (kind === 'hunter') {
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.38);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(filter); filter.connect(gain); gain.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.42);
    } else if (kind === 'groan' || kind === 'boss') {
      const f0 = kind === 'boss' ? 72 : 112 + Math.random() * 26;
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.linearRampToValueAtTime(f0 * 0.7, now + 0.55);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(kind === 'boss' ? 0.26 : 0.13, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
      osc.connect(filter); filter.connect(gain); gain.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.65);
    } else if (kind === 'bite') {
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.22);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(filter); filter.connect(gain); gain.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.26);
    } else if (kind === 'die') {
      osc.frequency.setValueAtTime(135, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.72);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      osc.connect(filter); filter.connect(gain); gain.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.78);
    }
  }

  playDoor(type = 'open') {
    this.init();
    const now = this.ctx.currentTime;
    if (type === 'locked') {
      for (let i = 0; i < 2; i++) {
        const t = now + i * 0.11;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(185 - i * 35, t);
        g.gain.setValueAtTime(0.14, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
        osc.connect(g); g.connect(this.sfxGain);
        osc.start(t); osc.stop(t + 0.08);
      }
      return;
    }

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.linearRampToValueAtTime(215, now + 0.45);
    osc.frequency.linearRampToValueAtTime(105, now + 0.85);
    filter.type = 'bandpass';
    filter.frequency.value = 510;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    osc.connect(filter); filter.connect(gain); gain.connect(this.sfxGain);
    osc.start(now); osc.stop(now + 0.92);
  }
}
