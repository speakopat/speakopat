/**
 * characters.js — Playable Protagonists
 * Main Hero uses the user's uploaded character sheet (1.92m, athletic, black denim jacket
 * over white T-shirt, sunglasses on collar, dark slim jeans, white sneakers, face texture).
 */

export const CHARACTERS = {
  kerem: {
    id: 'kerem',
    name: 'KEREM DEMİR',
    shortName: 'Kerem',
    role: 'Eski Özel Harekât / Bandırma Sivil Araştırmacı (1.92m)',
    portrait: './assets/characters/hero_face.jpg',
    fullBody: './assets/characters/hero_full.jpg',
    faceTexture: './assets/characters/hero_face_tex.jpg',
    maxHp: 120,
    slots: 6,
    walkSpeed: 2.4,
    runSpeed: 4.3,
    damageMult: 1.2,
    heightScale: 1.06, // 1.92m athletic stature
    jacketColor: 0x1b1d22, // Dark charcoal/black denim jacket
    shirtColor: 0xf2f4f7,  // Crisp white T-shirt underneath
    pantsColor: 0x1a1c21,  // Dark slim charcoal jeans
    shoeColor: 0xeceff2,   // White sneakers
    skinColor: 0xd9a787,
    hairColor: 0x241a14,
    startInventory: [
      { id: 'pistol', qty: 15 },
      { id: 'knife', qty: 1 },
      { id: 'green_herb', qty: 1 }
    ],
    equippedWeapon: 'pistol',
    endingText:
      'Kerem Demir, 29 Ekim 2026 gecesi Bandırma Liman AVM\'nin 2. Kat Dış Terası\'ndaki T-LİMAN mutantını alt ederek acil tahliye merdiveninden Atatürk Caddesi sahiline indi. Yanında kurtardığı "Proje B-17" belgeleri ve Güvenlik Kayıtları, İDO Limanı\'ndaki biyolojik sızıntının üstünü örtmeye çalışanların planını bozdu.'
  },
  elif: {
    id: 'elif',
    name: 'ELİF KAYA',
    shortName: 'Elif',
    role: 'Liman AVM Gece Güvenlik Uzmanı',
    portrait: null,
    fullBody: null,
    faceTexture: null,
    maxHp: 100,
    slots: 8,
    walkSpeed: 2.6,
    runSpeed: 4.6,
    damageMult: 1.0,
    heightScale: 0.96,
    jacketColor: 0x234669,
    shirtColor: 0x151b24,
    pantsColor: 0x171b22,
    shoeColor: 0x14161a,
    skinColor: 0xe3b89b,
    hairColor: 0x2b1b12,
    startInventory: [
      { id: 'pistol', qty: 15 },
      { id: 'lockpick', qty: 1 },
      { id: 'green_herb', qty: 1 }
    ],
    equippedWeapon: 'pistol',
    endingText:
      'Gece Güvenlik Uzmanı Elif Kaya, ezbere bildiği Bandırma Liman AVM\'nin beş katını, Migros depolarını ve Cineforza salonlarını aşarak Dış Teras\'taki kabustan sağ çıktı. Sahil Güvenlik projektörleri Marmara\'yı aydınlatırken kâbus geride kaldı.'
  }
};
