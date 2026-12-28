/**
 * CutsceneSystem.js — RE1–RE3 Cinematic Intro & In-Game Story Cutscenes
 * Features 2.35:1 letterbox framing, Ken Burns slow camera zoom/pan over artwork,
 * timestamp overlays, typewriter dialogue, thunder/stinger cues, and Space/Esc skip.
 */

export const CUTSCENES = {
  intro: {
    mood: 'title',
    slides: [
      {
        bg: './assets/backgrounds/intro_bandirma_2026.jpg',
        stamp: '29 EKİM 2026 — 21:40  |  BANDIRMA, BALIKESİR',
        speaker: 'ANLATICI',
        text: 'Marmara Denizi\'ni vuran şiddetli fırtına gecesinde, İDO Bandırma Feribot İskelesi\'ne yanaşan karantina dışı bir kargo gemisinden bilinmeyen bir biyolojik ajan sızdı.'
      },
      {
        bg: './assets/backgrounds/intro_bandirma_2026.jpg',
        stamp: '21:55  |  ATATÜRK CAD. — BANDIRMA LİMAN AVM',
        speaker: 'ACİL POLİS TELSİZİ',
        text: '"Tüm ekiplere! Liman AVM içinde çok sayıda saldırgan vaka bildirildi. Yönetim acil karantina kepenklerini indirdi — içeride mahsur kalanlar var!"'
      },
      {
        bg: './assets/backgrounds/r00_atrium.jpg',
        stamp: '22:05  |  LİMAN AVM — ZEMİN KAT ATRİYUM',
        speaker: 'GÖREV',
        text: 'Dış kapılar zincirlenmiş, elektrik şebekesi çökmüş durumda. Hayatta kal, katlar arasındaki kilitli kapıları aç, yedek jeneratörü çalıştır ve 2. Kat Dış Teras\'tan tahliye ol.'
      }
    ]
  },
  first_zombie: {
    stinger: true,
    slides: [
      {
        bg: './assets/backgrounds/r01_zemin_koridor.jpg',
        stamp: 'ZEMİN KAT — MEDIAMARKT & STARBUCKS KORİDORU',
        speaker: 'ARA SAHNE — İLK TEMAS',
        text: 'Kırık MediaMarkt vitrininin mavi ekran ışığında bir siluet yere eğilmiş... Ayak sesini duyduğu an ağır ağır başını sana doğru çeviriyor. Gözleri tamamen bembeyaz!'
      }
    ]
  },
  hunter_reveal: {
    stinger: true,
    slides: [
      {
        bg: './assets/backgrounds/r11_salon1.jpg',
        stamp: '2. KAT — CINEFORZA SALON 1',
        speaker: 'ARA SAHNE — İSKELE AVCISI',
        text: 'Projeksiyon makinesinin titreyen ışığı dev perdede kesiliyor! Kırmızı koltukların arasından keskin pençeli, mutasyona uğramış bir yaratık çığlık atarak koridora atılıyor!'
      }
    ]
  },
  generator_on: {
    slides: [
      {
        bg: './assets/backgrounds/r08_teknik.jpg',
        stamp: 'ZEMİN KAT — TEKNİK & JENERATÖR ODASI',
        speaker: 'ARA SAHNE — ACİL GÜÇ AKTİF',
        text: 'Devasa dizel jeneratör gürleyerek devreye giriyor! Bandırma Liman AVM\'nin acil durum lambaları yanıyor ve 2. Kat Dış Teras\'ın manyetik tahliye kilidi açılıyor.'
      }
    ]
  },
  boss_intro: {
    stinger: true,
    thunder: true,
    slides: [
      {
        bg: './assets/backgrounds/r09_teras.jpg',
        stamp: '2. KAT — DIŞ TERAS (ASMA KANOPİ)',
        speaker: 'ARA SAHNE — T-LİMAN',
        text: 'Sağanak yağmur altında beyaz asma germe kanopiler rüzgârla savruluyor. Karşıda Bandırma Limanı\'nın ışıkları görünürken dev bir gölge yolunu kesiyor: Mutasyona uğramış Güvenlik Şefi — T-LİMAN!'
      }
    ]
  }
};

export class CutsceneSystem {
  constructor(game) {
    this.game = game;
    this.active = false;
    this.current = null;
    this.currentId = null;
    this.slideIdx = 0;
    this.onDone = null;

    this.overlay = document.getElementById('cutscene-screen');
    this.imgEl = document.getElementById('cutscene-img');
    this.stampEl = document.getElementById('cutscene-stamp');
    this.speakerEl = document.getElementById('cutscene-speaker');
    this.textEl = document.getElementById('cutscene-text');

    document.getElementById('cutscene-next-btn').addEventListener('click', () => this.advance());
    document.getElementById('cutscene-skip-btn').addEventListener('click', () => this.finish());
  }

  play(cutsceneId, onDone) {
    const cs = CUTSCENES[cutsceneId];
    if (!cs) { onDone?.(); return; }

    this.active = true;
    this.current = cs;
    this.currentId = cutsceneId;
    this.slideIdx = 0;
    this.onDone = onDone;
    this.game.paused = true;

    if (cs.mood) this.game.audio.setAmbient(cs.mood);
    if (cs.stinger) this.game.audio.playStinger();
    if (cs.thunder) this.game.audio.playThunder();

    this.overlay.classList.remove('hidden');
    this._renderSlide();
  }

  _renderSlide() {
    const s = this.current.slides[this.slideIdx];
    this.imgEl.src = s.bg;
    this.imgEl.classList.remove('ken-burns');
    void this.imgEl.offsetWidth;
    this.imgEl.classList.add('ken-burns');
    this.stampEl.textContent = s.stamp;
    this.speakerEl.textContent = s.speaker;
    this.textEl.textContent = s.text;
  }

  advance() {
    if (!this.active) return;
    this.game.audio.playUI('tick');
    this.slideIdx++;
    if (this.slideIdx >= this.current.slides.length) {
      this.finish();
    } else {
      this._renderSlide();
    }
  }

  finish(fromRemote = false) {
    if (!this.active) return;
    const csId = this.currentId;
    this.active = false;
    this.currentId = null;
    this.overlay.classList.add('hidden');
    this.game.paused = false;
    if (!fromRemote) {
      this.game.coop?.sendCutsceneSkip(csId);
    }
    const cb = this.onDone;
    this.onDone = null;
    cb?.();
  }
}
