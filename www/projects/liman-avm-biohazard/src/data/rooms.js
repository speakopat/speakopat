/**
 * rooms.js — Complete 2026 Bandırma Liman AVM RDT (5 Floors: -2, -1, 0, 1, 2 — 14 Rooms)
 * Includes: Ana Giriş & Atriyum, MediaMarkt/Starbucks Koridoru, Teknik & Jeneratör Odası,
 * B1 Otopark, B1 Güvenlik (Safe Room #1), Migros Hipermarket, B2 Derin Otopark,
 * 1. Kat Galeri (LCW/Koton/Watsons), Yönetim Ofisi, Tuff Gym & Revir (Safe Room #2),
 * 2. Kat Yemek Katı, Cineforza Fuaye, Cineforza Salon 1 (Hunter + .44 Magnum), 2. Kat Dış Teras (T-LİMAN Boss).
 */

export const ROOMS = {
  // =========================================================================
  // -2. KAT (FLOOR -2: B2 DERİN OTOPARK)
  // =========================================================================
  R12_OTOPARK_B2: {
    id: 'R12_OTOPARK_B2',
    name: 'B2 DERİN OTOPARK (SU BASKINI)',
    floor: -2,
    floorName: '-2. KAT',
    bg: './assets/backgrounds/r12_otopark_b2.jpg',
    ambient: 'parking',
    surface: 'wet',
    ambientColor: 0x222833,
    lights: [
      { pos: [-2.8, 1.8, 0.4], color: 0xeef5ff, intensity: 1.6 },
      { pos: [1.5, 3.4, -2.5], color: 0xff2233, intensity: 1.4 }
    ],
    cameras: [
      { eye: [0, 3.1, 6.3], lookAt: [0, 0.9, -1.5], fov: 46 },
      { eye: [2.3, 2.9, 5.0], lookAt: [-1.0, 0.9, -1.8], fov: 45 }
    ],
    camSwitchZones: [
      { from: 0, to: 1, minX: -4.2, maxX: 0.2, minZ: -3.6, maxZ: 2.2 },
      { from: 1, to: 0, minX: 0.8, maxX: 4.2, minZ: -3.6, maxZ: 3.2 }
    ],
    walkBounds: { minX: -4.1, maxX: 4.1, minZ: -3.5, maxZ: 3.1 },
    obstacles: [
      { minX: -4.1, maxX: -2.2, minZ: -1.8, maxZ: 0.7, label: 'Kargo Minibüsü' }
    ],
    mapRect: { x: 165, y: 110, w: 250, h: 120 },
    doors: [
      {
        id: 'd_b2_to_b1',
        label: '-1. Kat B1 Otopark Merdiveni',
        x: 3.9, z: -1.6, radius: 1.25,
        doorType: 'metal',
        targetRoom: 'R02_OTOPARK',
        spawn: { x: -0.4, z: -2.6, angle: 0 }
      }
    ],
    items: [
      { id: 'item_b2_key_migros', itemId: 'key_migros', qty: 1, x: -1.7, z: -2.3 },
      { id: 'item_b2_magnum_ammo', itemId: 'ammo_magnum', qty: 6, x: 2.5, z: 2.0 },
      { id: 'item_b2_herb', itemId: 'red_herb', qty: 1, x: -2.8, z: 2.1 }
    ],
    hotspots: [
      {
        id: 'hs_b2_manifesto',
        label: 'Kargo Minibüsü — İDO Manifestosu (Proje B-17)',
        x: -1.9, z: -0.4, radius: 1.25,
        type: 'file',
        fileId: 'file_b2',
        msg: 'Terk edilmiş beyaz kargo minibüsünün koltuğunda kanlı bir evrak buldun: "B2 Otopark — İDO Kargo Manifestosu".'
      }
    ],
    enemies: [
      { id: 'z_b2_1', type: 'security_zombie', x: 1.2, z: -1.8, angle: -2.4 },
      { id: 'z_b2_2', type: 'crawler', x: -0.6, z: 0.6, angle: 0.5 }
    ]
  },

  // =========================================================================
  // -1. KAT (FLOOR -1: B1 OTOPARK, GÜVENLİK ODASI, MİGROS HİPERMARKET)
  // =========================================================================
  R02_OTOPARK: {
    id: 'R02_OTOPARK',
    name: 'B1 KAPALI OTOPARK (A BLOK)',
    floor: -1,
    floorName: '-1. KAT',
    bg: './assets/backgrounds/r02_otopark.jpg',
    ambient: 'parking',
    surface: 'concrete',
    ambientColor: 0x2c3038,
    lights: [
      { pos: [-3, 2.2, 0.5], color: 0xffaa33, intensity: 1.5 },
      { pos: [3, 3.0, -2.0], color: 0x88aacc, intensity: 1.1 }
    ],
    cameras: [
      { eye: [0, 3.1, 6.2], lookAt: [0, 0.9, -1.4], fov: 46 },
      { eye: [-2.4, 2.9, 5.0], lookAt: [1.0, 0.8, -1.8], fov: 45 }
    ],
    camSwitchZones: [
      { from: 0, to: 1, minX: 1.2, maxX: 4.5, minZ: -3.8, maxZ: 2.5 },
      { from: 1, to: 0, minX: -4.5, maxX: 0.8, minZ: -3.8, maxZ: 3.2 }
    ],
    walkBounds: { minX: -4.1, maxX: 4.1, minZ: -3.5, maxZ: 3.1 },
    obstacles: [
      { minX: -4.1, maxX: -2.4, minZ: -2.0, maxZ: 0.4, label: 'Terk Edilmiş Araç' }
    ],
    mapRect: { x: 185, y: 115, w: 195, h: 115 },
    doors: [
      {
        id: 'd_otopark_to_corridor',
        label: 'Zemin Kat Merdiveni (AVM Girişi)',
        x: -3.9, z: 1.5, radius: 1.2,
        doorType: 'escalator',
        targetRoom: 'R01_ZEMIN_KORIDOR',
        spawn: { x: 3.0, z: 1.8, angle: -Math.PI / 2 }
      },
      {
        id: 'd_otopark_to_guvenlik',
        label: 'Güvenlik Kontrol Odası (Güvenli Oda #1)',
        x: 3.9, z: -1.1, radius: 1.25,
        doorType: 'metal',
        keyId: 'key_security',
        lockedMsg: 'Ağır güvenlik kapısı kilitli: "B1 GÜVENLİK KONTROL — ANAHTAR GEREKLİ".',
        unlockMsg: 'B1 Güvenlik Odası Anahtarı kilidi açtı! İçeriden güvenli bir ışık sızıyor.',
        targetRoom: 'R03_GUVENLIK_ODASI',
        spawn: { x: -2.5, z: 1.8, angle: Math.PI / 2 }
      },
      {
        id: 'd_otopark_to_b2',
        label: '-2. Kat B2 Derin Otopark Merdiveni',
        x: -0.4, z: -3.4, radius: 1.2,
        doorType: 'metal',
        targetRoom: 'R12_OTOPARK_B2',
        spawn: { x: 3.1, z: -1.6, angle: -Math.PI / 2 }
      },
      {
        id: 'd_otopark_to_migros',
        label: 'Migros Hipermarket Personel Girişi',
        x: -3.9, z: -2.2, radius: 1.25,
        doorType: 'shutter',
        keyId: 'key_migros',
        lockedMsg: 'Migros mal kabul kapısı kilitli! "MİGROS PERSONEL KARTI GEREKLİ" (B2 Otopark kargo minibüsünde olabilir).',
        unlockMsg: 'Migros Mal Kabul Kartı okutuldu! Kepenk gürültüyle yukarı kalktı.',
        targetRoom: 'R10_MIGROS',
        spawn: { x: 3.1, z: 1.8, angle: -Math.PI / 2 }
      }
    ],
    items: [
      { id: 'item_otopark_ammo', itemId: 'ammo_9mm', qty: 12, x: 0.7, z: -2.5 },
      { id: 'item_otopark_ribbon', itemId: 'ink_ribbon', qty: 3, x: -1.8, z: -2.2 }
    ],
    hotspots: [
      {
        id: 'hs_otopark_car',
        label: 'Dörtlüleri Yanan Otomobil',
        x: -2.1, z: -0.6, radius: 1.2,
        type: 'examine',
        msg: 'Bandırma plakalı terk edilmiş bir sedan. Dörtlü ikaz lambaları ıslak betona turuncu ışık saçıyor.'
      }
    ],
    enemies: [
      { id: 'z_park_1', type: 'crawler', x: 0.8, z: -1.0, angle: -1.5 },
      { id: 'z_park_2', type: 'zombie', x: 2.3, z: -2.4, angle: -2.2 }
    ]
  },

  R03_GUVENLIK_ODASI: {
    id: 'R03_GUVENLIK_ODASI',
    name: 'GÜVENLİK KONTROL ODASI (GÜVENLİ ODA #1)',
    floor: -1,
    floorName: '-1. KAT',
    bg: './assets/backgrounds/r03_guvenlik.jpg',
    ambient: 'safe',
    surface: 'carpet',
    isSafeRoom: true,
    ambientColor: 0x454e45,
    lights: [
      { pos: [0, 2.8, -1.5], color: 0x88ddaa, intensity: 1.4 },
      { pos: [2.2, 2.4, 0.5], color: 0xffd288, intensity: 1.2 }
    ],
    cameras: [
      { eye: [0, 3.0, 5.5], lookAt: [0, 0.9, -1.2], fov: 46 }
    ],
    camSwitchZones: [],
    walkBounds: { minX: -3.2, maxX: 3.2, minZ: -2.6, maxZ: 2.7 },
    obstacles: [
      { minX: -1.8, maxX: 1.4, minZ: -2.6, maxZ: -1.4, label: 'CCTV Masası' }
    ],
    mapRect: { x: 400, y: 115, w: 145, h: 115 },
    doors: [
      {
        id: 'd_guvenlik_to_otopark',
        label: 'B1 Kapalı Otopark',
        x: -3.1, z: 1.8, radius: 1.2,
        doorType: 'metal',
        targetRoom: 'R02_OTOPARK',
        spawn: { x: 3.1, z: -1.1, angle: -Math.PI / 2 }
      }
    ],
    items: [
      { id: 'item_key_management', itemId: 'key_management', qty: 1, x: -1.5, z: -0.9 },
      { id: 'item_guvenlik_spray', itemId: 'first_aid', qty: 1, x: -2.4, z: -1.5 },
      { id: 'item_guvenlik_ribbon', itemId: 'ink_ribbon', qty: 2, x: 0.4, z: -0.8 }
    ],
    hotspots: [
      {
        id: 'hs_save_desk',
        label: 'Güvenlik Kayıt Defteri (MANUEL KAYIT)',
        x: -0.2, z: -1.0, radius: 1.25,
        type: 'save_point'
      },
      {
        id: 'hs_item_box',
        label: 'Emanet Dolabı (ITEM BOX)',
        x: 2.6, z: -1.2, radius: 1.25,
        type: 'item_box'
      },
      {
        id: 'hs_gun_cabinet',
        label: 'Şifreli Silah Dolabı (M870 Pompalı)',
        x: 2.8, z: 0.7, radius: 1.25,
        type: 'puzzle_keypad'
      },
      {
        id: 'hs_guvenlik_note',
        label: 'Güvenlik Nöbet Defteri',
        x: 1.2, z: -1.0, radius: 1.1,
        type: 'file',
        fileId: 'file_guvenlik',
        msg: 'Masadaki nöbet defterini okudun: "B1 Güvenlik Nöbet Defteri" (Silah dolabı şifresi: 1029).'
      }
    ],
    enemies: []
  },

  R10_MIGROS: {
    id: 'R10_MIGROS',
    name: 'MİGROS HİPERMARKET (REYONLAR)',
    floor: -1,
    floorName: '-1. KAT',
    bg: './assets/backgrounds/r10_migros.jpg',
    ambient: 'parking',
    surface: 'marble',
    ambientColor: 0x33404f,
    lights: [
      { pos: [-3.2, 2.8, -1.0], color: 0xaaddff, intensity: 1.5 },
      { pos: [2.5, 2.8, -2.5], color: 0xff8833, intensity: 1.2 }
    ],
    cameras: [
      { eye: [0, 3.1, 6.2], lookAt: [0, 0.9, -1.5], fov: 46 },
      { eye: [-2.2, 2.9, 5.0], lookAt: [0.8, 0.9, -1.8], fov: 45 }
    ],
    camSwitchZones: [
      { from: 0, to: 1, minX: -4.2, maxX: 4.2, minZ: -3.6, maxZ: -1.0 },
      { from: 1, to: 0, minX: -4.2, maxX: 4.2, minZ: -0.3, maxZ: 3.2 }
    ],
    walkBounds: { minX: -3.9, maxX: 3.9, minZ: -3.5, maxZ: 3.0 },
    obstacles: [
      { minX: -2.2, maxX: -1.0, minZ: -1.4, maxZ: -0.4, label: 'Devrilmiş Market Arabası' }
    ],
    mapRect: { x: 25, y: 115, w: 140, h: 115 },
    doors: [
      {
        id: 'd_migros_to_b1',
        label: 'B1 Kapalı Otopark',
        x: 3.8, z: 1.8, radius: 1.2,
        doorType: 'shutter',
        targetRoom: 'R02_OTOPARK',
        spawn: { x: -3.1, z: -2.2, angle: Math.PI / 2 }
      }
    ],
    items: [
      { id: 'item_migros_key_gym', itemId: 'key_gym', qty: 1, x: -2.6, z: -2.6 },
      { id: 'item_migros_shells', itemId: 'ammo_shotgun', qty: 6, x: 2.5, z: -2.4 },
      { id: 'item_migros_herb', itemId: 'green_herb', qty: 1, x: -3.1, z: 1.9 }
    ],
    hotspots: [
      {
        id: 'hs_migros_note',
        label: 'Kasa Bandı — Gece Vardiyası Notu',
        x: 1.8, z: -2.9, radius: 1.2,
        type: 'file',
        fileId: 'file_migros',
        msg: 'Migros kasasında bir vardiya notu buldun: "Migros Gece Vardiyası Notu".'
      }
    ],
    enemies: [
      { id: 'z_mig_1', type: 'zombie', x: 0.4, z: -1.8, angle: -2.0 },
      { id: 'z_mig_2', type: 'zombie', x: -1.8, z: -2.2, angle: 0.8 },
      { id: 'z_mig_3', type: 'crawler', x: 1.6, z: 0.2, angle: -1.2 }
    ]
  },

  // =========================================================================
  // ZEMİN KAT (FLOOR 0: ATRİYUM, MEDIAMARKT/STARBUCKS KORİDORU, TEKNİK ODA)
  // =========================================================================
  R00_ATRIUM: {
    id: 'R00_ATRIUM',
    name: 'ANA GİRİŞ & ORTA ATRİYUM',
    floor: 0,
    floorName: 'ZEMİN KAT',
    bg: './assets/backgrounds/r00_atrium.jpg',
    ambient: 'atrium',
    surface: 'marble',
    ambientColor: 0x384858,
    lights: [
      { pos: [0, 5, 1], color: 0x99ccbb, intensity: 1.6 },
      { pos: [-4, 3, -3], color: 0x44aa77, intensity: 0.9 },
      { pos: [4, 3, -3], color: 0x6688aa, intensity: 0.8 }
    ],
    cameras: [
      { eye: [0, 3.3, 6.4], lookAt: [0, 0.9, -1.2], fov: 46 },
      { eye: [-2.6, 3.0, 5.2], lookAt: [0.8, 0.9, -1.5], fov: 44 }
    ],
    camSwitchZones: [
      { from: 0, to: 1, minX: 1.6, maxX: 5.0, minZ: -4.2, maxZ: 2.2 },
      { from: 1, to: 0, minX: -5.0, maxX: 1.0, minZ: -4.2, maxZ: 3.5 }
    ],
    walkBounds: { minX: -4.2, maxX: 4.2, minZ: -3.6, maxZ: 3.2 },
    obstacles: [
      { minX: -0.95, maxX: 0.95, minZ: -1.45, maxZ: -0.25, label: 'Danışma' }
    ],
    mapRect: { x: 65, y: 110, w: 170, h: 110 },
    doors: [
      {
        id: 'd_main_exit_sealed',
        label: 'Ana Giriş Kapısı (Atatürk Cad. — Zincirli)',
        x: 0, z: -3.5, radius: 1.15,
        doorType: 'shutter',
        unopenable: true,
        lockedMsg: 'Ana giriş kepenkleri indirilmiş ve dışarıdan ağır zincirle mühürlenmiş. 2. Kat Dış Teras\'tan acil tahliye yolunu açmalıyım.'
      },
      {
        id: 'd_atrium_to_corridor',
        label: 'Zemin Kat Koridoru (MediaMarkt / Starbucks)',
        x: 4.1, z: -0.4, radius: 1.15,
        doorType: 'glass',
        targetRoom: 'R01_ZEMIN_KORIDOR',
        spawn: { x: -3.3, z: 0.4, angle: Math.PI / 2 }
      },
      {
        id: 'd_atrium_to_f1',
        label: '1. Kat Yürüyen Merdiveni (Mağazalar)',
        x: -3.9, z: -2.2, radius: 1.2,
        doorType: 'escalator',
        targetRoom: 'R04_BIRINCI_KAT',
        spawn: { x: -3.2, z: 1.6, angle: Math.PI / 3 }
      }
    ],
    items: [
      { id: 'item_atrium_ammo', itemId: 'ammo_9mm', qty: 12, x: -2.4, z: 1.8 },
      { id: 'item_atrium_herb', itemId: 'green_herb', qty: 1, x: 2.8, z: 2.1 }
    ],
    hotspots: [
      {
        id: 'hs_danisma',
        label: 'Danışma Masası — Acil Rapor',
        x: 0, z: 0.25, radius: 1.25,
        type: 'file',
        fileId: 'file_danisma',
        msg: 'Danışma masasında kan lekeli bir klasör buldun: "Danışma Acil Durum Raporu (29.10.2026)".'
      }
    ],
    enemies: [
      { id: 'z_atrium_1', type: 'zombie', x: 2.4, z: -1.8, angle: -2.1 }
    ]
  },

  R01_ZEMIN_KORIDOR: {
    id: 'R01_ZEMIN_KORIDOR',
    name: 'ZEMİN KAT (MEDIAMARKT / STARBUCKS / ATM)',
    floor: 0,
    floorName: 'ZEMİN KAT',
    bg: './assets/backgrounds/r01_zemin_koridor.jpg',
    ambient: 'corridor',
    surface: 'marble',
    onEnterCutscene: 'first_zombie',
    ambientColor: 0x303c4f,
    lights: [
      { pos: [-3, 2.5, 0], color: 0x4488ff, intensity: 1.4 },
      { pos: [3, 2.5, -1], color: 0xffaa66, intensity: 1.0 },
      { pos: [0, 3.2, -3.5], color: 0xff3333, intensity: 0.9 }
    ],
    cameras: [
      { eye: [0, 3.0, 6.2], lookAt: [0, 0.9, -1.6], fov: 46 },
      { eye: [2.2, 2.8, 4.8], lookAt: [-0.8, 0.9, -2.0], fov: 45 }
    ],
    camSwitchZones: [
      { from: 0, to: 1, minX: -4.5, maxX: 4.5, minZ: -4.0, maxZ: -1.3 },
      { from: 1, to: 0, minX: -4.5, maxX: 4.5, minZ: -0.6, maxZ: 3.5 }
    ],
    walkBounds: { minX: -3.9, maxX: 3.9, minZ: -3.6, maxZ: 3.1 },
    obstacles: [],
    mapRect: { x: 255, y: 110, w: 185, h: 110 },
    doors: [
      {
        id: 'd_corridor_to_atrium',
        label: 'Ana Giriş & Atriyum',
        x: -3.8, z: 0.4, radius: 1.15,
        doorType: 'glass',
        targetRoom: 'R00_ATRIUM',
        spawn: { x: 3.2, z: -0.4, angle: -Math.PI / 2 }
      },
      {
        id: 'd_corridor_to_parking',
        label: '-1. Kat Otopark & Migros Merdiveni',
        x: 3.7, z: 1.8, radius: 1.2,
        doorType: 'escalator',
        targetRoom: 'R02_OTOPARK',
        spawn: { x: -3.2, z: 1.4, angle: Math.PI / 2 }
      },
      {
        id: 'd_corridor_to_teknik',
        label: 'Teknik & Jeneratör Odası',
        x: 0.4, z: -3.5, radius: 1.2,
        doorType: 'metal',
        keyId: 'key_technical',
        lockedMsg: 'Ağır çelik kapı kilitli. Üzerinde sarı şimşek sembolü var: "TEKNİK & JENERATÖR ODASI".',
        unlockMsg: 'Sarı Teknik Oda Anahtarı ile ağır çelik kapının kilidini açtın!',
        targetRoom: 'R08_TEKNIK_ODA',
        spawn: { x: 0, z: 2.5, angle: Math.PI }
      }
    ],
    items: [
      { id: 'item_key_security', itemId: 'key_security', qty: 1, x: -2.4, z: -1.6 },
      { id: 'item_corridor_ammo', itemId: 'ammo_9mm', qty: 12, x: 2.6, z: -1.2 }
    ],
    hotspots: [
      {
        id: 'hs_mediamarkt',
        label: 'MediaMarkt / Teknosa Kırık Vitrini',
        x: -3.5, z: -0.2, radius: 1.1,
        type: 'examine',
        msg: 'Elektronik mağazasının vitrini paramparça. Demo ekranlarda karıncalı görüntü ve "BANDIRMA LİMAN BÖLGESİ KARANTİNADA" uyarısı dönüyor.'
      },
      {
        id: 'hs_starbucks',
        label: 'Starbucks & Bankamatik Köşesi',
        x: 3.5, z: -0.6, radius: 1.1,
        type: 'examine',
        msg: 'Kahve bardakları ve sandalyeler panikle devrilmiş. Bankamatik ekranları elektrik kesintisi yüzünden kararmış.'
      }
    ],
    enemies: [
      { id: 'z_corr_1', type: 'zombie', x: 1.4, z: -2.0, angle: -2.5 },
      { id: 'z_corr_2', type: 'zombie', x: -1.1, z: -0.5, angle: 0.4 }
    ]
  },

  R08_TEKNIK_ODA: {
    id: 'R08_TEKNIK_ODA',
    name: 'TEKNİK & JENERATÖR ODASI',
    floor: 0,
    floorName: 'ZEMİN KAT',
    bg: './assets/backgrounds/r08_teknik.jpg',
    ambient: 'generator',
    surface: 'metal',
    ambientColor: 0x3b3326,
    lights: [
      { pos: [-2.5, 3.2, -1], color: 0xffbb55, intensity: 1.5 },
      { pos: [2.5, 2.8, -2.5], color: 0x55dd77, intensity: 1.0 }
    ],
    cameras: [
      { eye: [0, 3.2, 5.9], lookAt: [0, 0.9, -1.5], fov: 46 }
    ],
    camSwitchZones: [],
    walkBounds: { minX: -3.5, maxX: 3.5, minZ: -3.2, maxZ: 3.0 },
    obstacles: [
      { minX: -3.5, maxX: -1.6, minZ: -2.8, maxZ: 0.6, label: 'Jeneratör' }
    ],
    mapRect: { x: 460, y: 110, w: 100, h: 110 },
    doors: [
      {
        id: 'd_teknik_to_corridor',
        label: 'Zemin Kat Koridoru',
        x: 0, z: 2.9, radius: 1.15,
        doorType: 'metal',
        targetRoom: 'R01_ZEMIN_KORIDOR',
        spawn: { x: 0.4, z: -2.6, angle: 0 }
      }
    ],
    items: [
      { id: 'item_key_terrace', itemId: 'key_terrace', qty: 1, x: 2.4, z: -2.2 },
      { id: 'item_teknik_shells', itemId: 'ammo_shotgun', qty: 6, x: 2.7, z: 1.2 }
    ],
    hotspots: [
      {
        id: 'hs_generator_panel',
        label: 'Yedek Jeneratör Şalter Panosu',
        x: 0.2, z: -3.0, radius: 1.25,
        type: 'puzzle_generator'
      },
      {
        id: 'hs_teknik_note',
        label: 'Teknik Şef Hakan Usta\'nın Son Notu',
        x: -1.1, z: -1.8, radius: 1.15,
        type: 'file',
        fileId: 'file_teknik',
        msg: 'Jeneratör gövdesine bantlanmış bir teknik prosedür buldun: "Teknik Şef Hakan Usta\'nın Son Notu".'
      }
    ],
    enemies: [
      { id: 'z_teknik_1', type: 'security_zombie', x: 1.6, z: -0.4, angle: -1.8 }
    ]
  },

  // =========================================================================
  // 1. KAT (FLOOR 1: MAĞAZALAR, YÖNETİM OFİSİ, TUFF GYM & REVİR)
  // =========================================================================
  R04_BIRINCI_KAT: {
    id: 'R04_BIRINCI_KAT',
    name: '1. KAT GALERİ (LCW / KOTON / WATSONS)',
    floor: 1,
    floorName: '1. KAT',
    bg: './assets/backgrounds/r04_birinci_kat.jpg',
    ambient: 'corridor',
    surface: 'marble',
    ambientColor: 0x33445a,
    lights: [
      { pos: [-2.8, 3.2, 0], color: 0x77bbee, intensity: 1.4 },
      { pos: [3.2, 2.6, -1.5], color: 0xaaccdd, intensity: 1.0 }
    ],
    cameras: [
      { eye: [0, 3.1, 6.3], lookAt: [0, 0.9, -1.5], fov: 46 },
      { eye: [-2.2, 2.9, 5.0], lookAt: [1.2, 0.9, -1.8], fov: 45 }
    ],
    camSwitchZones: [
      { from: 0, to: 1, minX: -4.2, maxX: 4.2, minZ: -3.8, maxZ: -1.0 },
      { from: 1, to: 0, minX: -4.2, maxX: 4.2, minZ: -0.3, maxZ: 3.3 }
    ],
    walkBounds: { minX: -4.0, maxX: 4.0, minZ: -3.6, maxZ: 3.1 },
    obstacles: [],
    mapRect: { x: 195, y: 110, w: 190, h: 115 },
    doors: [
      {
        id: 'd_f1_to_atrium',
        label: 'Zemin Kat Yürüyen Merdiveni',
        x: -3.8, z: 1.7, radius: 1.2,
        doorType: 'escalator',
        targetRoom: 'R00_ATRIUM',
        spawn: { x: -3.1, z: -2.1, angle: Math.PI / 2 }
      },
      {
        id: 'd_f1_to_f2',
        label: '2. Kat Yürüyen Merdiveni (Yemek & Sinema)',
        x: -2.2, z: -3.4, radius: 1.2,
        doorType: 'escalator',
        targetRoom: 'R06_YEMEK_KATI',
        spawn: { x: -3.2, z: 1.6, angle: Math.PI / 3 }
      },
      {
        id: 'd_f1_to_yonetim',
        label: 'AVM Yönetim Ofisi',
        x: 3.8, z: -1.4, radius: 1.25,
        doorType: 'wood',
        keyId: 'key_management',
        lockedMsg: 'Kapı elektronik kart okuyucu ile kilitli: "YÖNETİM OFİSİ — MAVİ KART GEREKLİ".',
        unlockMsg: 'Mavi Yönetim Kartı onaylandı! Yeşil ışık yandı ve kilit açıldı.',
        targetRoom: 'R05_YONETIM_OFISI',
        spawn: { x: -2.7, z: 1.6, angle: Math.PI / 2 }
      },
      {
        id: 'd_f1_to_gym',
        label: 'Tuff Gym & Revir (Güvenli Oda #2)',
        x: 3.8, z: 1.9, radius: 1.25,
        doorType: 'glass',
        keyId: 'key_gym',
        lockedMsg: 'Tuff Gym & Revir kapısı kilitli: "TUFF GYM KARTI GEREKLİ" (Migros içinde düşürülmüş olabilir).',
        unlockMsg: 'Tuff Gym Kartı okutuldu! İçeride güvenli revir alanı seni bekliyor.',
        targetRoom: 'R13_TUFF_GYM',
        spawn: { x: -2.7, z: 1.5, angle: Math.PI / 2 }
      }
    ],
    items: [
      { id: 'item_f1_red_herb', itemId: 'red_herb', qty: 1, x: 2.2, z: 1.2 },
      { id: 'item_f1_ammo', itemId: 'ammo_9mm', qty: 10, x: 0.6, z: -2.5 }
    ],
    hotspots: [
      {
        id: 'hs_mannequins',
        label: 'Karanlık Mağaza Vitrinleri (LCW / Koton / Gratis)',
        x: 3.6, z: 0.2, radius: 1.1,
        type: 'examine',
        msg: 'Karanlık giyim vitrinlerindeki cansız mankenler ay ışığında ürkütücü gölgeler oluşturuyor.'
      }
    ],
    enemies: [
      { id: 'z_f1_1', type: 'zombie', x: 1.2, z: -1.2, angle: -2.4 },
      { id: 'z_f1_2', type: 'security_zombie', x: -0.9, z: -2.2, angle: 0.5 }
    ]
  },

  R05_YONETIM_OFISI: {
    id: 'R05_YONETIM_OFISI',
    name: 'AVM YÖNETİM OFİSİ & SUNUCU',
    floor: 1,
    floorName: '1. KAT',
    bg: './assets/backgrounds/r05_yonetim.jpg',
    ambient: 'office',
    surface: 'carpet',
    ambientColor: 0x44282c,
    lights: [
      { pos: [0, 2.8, -1.5], color: 0xff4444, intensity: 1.5 },
      { pos: [2.2, 2.4, 0.5], color: 0x88aadd, intensity: 0.9 }
    ],
    cameras: [
      { eye: [0, 3.0, 5.6], lookAt: [0, 0.9, -1.3], fov: 46 }
    ],
    camSwitchZones: [],
    walkBounds: { minX: -3.3, maxX: 3.3, minZ: -2.8, maxZ: 2.7 },
    obstacles: [
      { minX: -1.3, maxX: 1.3, minZ: -2.1, maxZ: -0.9, label: 'Müdür Masası' }
    ],
    mapRect: { x: 405, y: 65, w: 145, h: 100 },
    doors: [
      {
        id: 'd_yonetim_to_f1',
        label: '1. Kat Galeri Koridoru',
        x: -3.2, z: 1.6, radius: 1.2,
        doorType: 'wood',
        targetRoom: 'R04_BIRINCI_KAT',
        spawn: { x: 3.0, z: -1.4, angle: -Math.PI / 2 }
      }
    ],
    items: [
      { id: 'item_key_cinema', itemId: 'key_cinema', qty: 1, x: 1.9, z: -1.6 },
      { id: 'item_yonetim_herb', itemId: 'green_herb', qty: 1, x: 2.4, z: 1.8 },
      { id: 'item_yonetim_shells', itemId: 'ammo_shotgun', qty: 6, x: -2.2, z: -1.9 }
    ],
    hotspots: [
      {
        id: 'hs_mudur_desk',
        label: 'Müdürün Masası — Günlük & Monitör',
        x: 0, z: -0.5, radius: 1.25,
        type: 'file',
        fileId: 'file_mudur',
        msg: 'Kırmızı karantina uyarısı veren monitörün yanında bir günlük buldun: "AVM Müdürünün Günlüğü".'
      }
    ],
    enemies: [
      { id: 'z_yonetim_1', type: 'zombie', x: 1.8, z: 0.4, angle: -1.9 }
    ]
  },

  R13_TUFF_GYM: {
    id: 'R13_TUFF_GYM',
    name: 'TUFF GYM & REVİR (GÜVENLİ ODA #2)',
    floor: 1,
    floorName: '1. KAT',
    bg: './assets/backgrounds/r13_tuff_gym.jpg',
    ambient: 'safe',
    surface: 'carpet',
    isSafeRoom: true,
    ambientColor: 0x3b4d44,
    lights: [
      { pos: [0, 3.0, -1.2], color: 0x88eeaa, intensity: 1.4 },
      { pos: [2.5, 2.5, 0], color: 0x99ddff, intensity: 1.1 }
    ],
    cameras: [
      { eye: [0, 3.0, 5.6], lookAt: [0, 0.9, -1.2], fov: 46 }
    ],
    camSwitchZones: [],
    walkBounds: { minX: -3.3, maxX: 3.3, minZ: -2.7, maxZ: 2.7 },
    obstacles: [],
    mapRect: { x: 405, y: 180, w: 145, h: 95 },
    doors: [
      {
        id: 'd_gym_to_f1',
        label: '1. Kat Galeri Koridoru',
        x: -3.2, z: 1.5, radius: 1.2,
        doorType: 'glass',
        targetRoom: 'R04_BIRINCI_KAT',
        spawn: { x: 3.0, z: 1.9, angle: -Math.PI / 2 }
      }
    ],
    items: [
      { id: 'item_key_salon1', itemId: 'key_salon1', qty: 1, x: 2.2, z: -1.8 },
      { id: 'item_gym_spray', itemId: 'first_aid', qty: 1, x: -1.8, z: -2.1 },
      { id: 'item_gym_ribbon', itemId: 'ink_ribbon', qty: 2, x: 0.5, z: -1.9 }
    ],
    hotspots: [
      {
        id: 'hs_gym_save',
        label: 'Revir Kayıt Defteri (MANUEL KAYIT)',
        x: -0.4, z: -2.2, radius: 1.25,
        type: 'save_point'
      },
      {
        id: 'hs_gym_box',
        label: 'Emanet Dolabı (ITEM BOX)',
        x: 2.8, z: 0.6, radius: 1.25,
        type: 'item_box'
      },
      {
        id: 'hs_gym_note',
        label: 'Doktorun Tıbbi Gözlem Raporu',
        x: 1.4, z: -2.2, radius: 1.15,
        type: 'file',
        fileId: 'file_gym',
        msg: 'Revir dolabında önemli bir rapor buldun: "Tuff Gym Revir — Doktorun Raporu".'
      }
    ],
    enemies: []
  },

  // =========================================================================
  // 2. KAT (FLOOR 2: YEMEK KATI, CINEFORZA FUAYE, SALON 1, DIŞ TERAS)
  // =========================================================================
  R06_YEMEK_KATI: {
    id: 'R06_YEMEK_KATI',
    name: '2. KAT YEMEK KATI (FOOD-COURT)',
    floor: 2,
    floorName: '2. KAT',
    bg: './assets/backgrounds/r06_yemek_kati.jpg',
    ambient: 'food',
    surface: 'marble',
    ambientColor: 0x3b333c,
    lights: [
      { pos: [0, 3.2, -2.5], color: 0xff8855, intensity: 1.3 },
      { pos: [3.2, 2.8, -1.0], color: 0x55ee88, intensity: 1.1 }
    ],
    cameras: [
      { eye: [0, 3.2, 6.4], lookAt: [0, 0.9, -1.5], fov: 46 },
      { eye: [2.2, 3.0, 5.1], lookAt: [-1.0, 0.9, -1.8], fov: 45 }
    ],
    camSwitchZones: [
      { from: 0, to: 1, minX: -4.2, maxX: 0.0, minZ: -3.8, maxZ: 2.0 },
      { from: 1, to: 0, minX: 0.6, maxX: 4.2, minZ: -3.8, maxZ: 3.2 }
    ],
    walkBounds: { minX: -4.1, maxX: 4.1, minZ: -3.6, maxZ: 3.1 },
    obstacles: [],
    mapRect: { x: 40, y: 110, w: 145, h: 115 },
    doors: [
      {
        id: 'd_f2_to_f1',
        label: '1. Kat Yürüyen Merdiveni',
        x: -3.9, z: 1.7, radius: 1.2,
        doorType: 'escalator',
        targetRoom: 'R04_BIRINCI_KAT',
        spawn: { x: -2.2, z: -2.5, angle: 0 }
      },
      {
        id: 'd_f2_bowling_sealed',
        label: 'PinWorld Bowling Salonu',
        x: -3.8, z: -1.8, radius: 1.15,
        doorType: 'shutter',
        unopenable: true,
        lockedMsg: 'PinWorld Bowling kepengi eğilmiş ve içeriden masalarla barikatlanmış. Açılmıyor.'
      },
      {
        id: 'd_f2_to_cinefora',
        label: 'Cineforza Sinemaları Fuayesi',
        x: 0.2, z: -3.5, radius: 1.25,
        doorType: 'cinema',
        keyId: 'key_cinema',
        lockedMsg: 'Cineforza Sinemaları\'nın çift kanatlı kapısı kilitli. Üzerinde film şeridi simgesi var.',
        unlockMsg: 'Cineforza Fuaye Anahtarı ile sinema kapısını açtın!',
        targetRoom: 'R07_CINEFORZA',
        spawn: { x: 0, z: 2.5, angle: Math.PI }
      },
      {
        id: 'd_f2_to_teras',
        label: '2. Kat Dış Teras (Acil Tahliye)',
        x: 3.9, z: -1.5, radius: 1.25,
        doorType: 'glass',
        keyId: 'key_terrace',
        requiresFlag: 'generatorPower',
        noPowerMsg: 'Teras Acil Tahliye kapısının manyetik kilidi ölü! Önce Zemin Kat Teknik & Jeneratör Odası\'ndan elektrik verilmeli.',
        lockedMsg: 'Manyetik kilit enerjilendi ama mekanik sürgü için "Teras Acil Çıkış Anahtarı" gerekiyor!',
        unlockMsg: 'Elektrik kilidi açıldı ve Teras Anahtarı döndü! Dışarıdan fırtına ve yağmur sesi geliyor...',
        targetRoom: 'R09_TERAS',
        spawn: { x: -3.2, z: 1.6, angle: Math.PI / 2 }
      }
    ],
    items: [
      { id: 'item_f2_ammo', itemId: 'ammo_9mm', qty: 12, x: 2.2, z: 2.0 },
      { id: 'item_f2_herb', itemId: 'green_herb', qty: 1, x: -1.6, z: -2.6 }
    ],
    hotspots: [
      {
        id: 'hs_food_counters',
        label: 'Terk Edilmiş Fast-Food Tezgâhları',
        x: -0.8, z: -3.2, radius: 1.1,
        type: 'examine',
        msg: 'Burger King, Mado, Popeyes ve Baydöner tezgâhlarının ışıkları sönük; fırtına cam cepheye vuruyor.'
      }
    ],
    enemies: [
      { id: 'z_f2_1', type: 'zombie', x: 1.8, z: -1.5, angle: -2.2 },
      { id: 'z_f2_2', type: 'crawler', x: -0.8, z: 0.2, angle: 0.7 }
    ]
  },

  R07_CINEFORZA: {
    id: 'R07_CINEFORZA',
    name: 'CINEFORZA SİNEMALARI FUAYESİ',
    floor: 2,
    floorName: '2. KAT',
    bg: './assets/backgrounds/r07_cinefora.jpg',
    ambient: 'cinema',
    surface: 'carpet',
    ambientColor: 0x45222c,
    lights: [
      { pos: [-2.8, 2.8, -0.5], color: 0xff5566, intensity: 1.5 },
      { pos: [1.5, 3.0, -2.8], color: 0x44bbcc, intensity: 1.1 }
    ],
    cameras: [
      { eye: [0, 3.0, 6.0], lookAt: [0, 0.9, -1.6], fov: 46 }
    ],
    camSwitchZones: [],
    walkBounds: { minX: -3.6, maxX: 3.6, minZ: -3.4, maxZ: 3.0 },
    obstacles: [
      { minX: -3.6, maxX: -2.2, minZ: -2.2, maxZ: 0.4, label: 'Bilet Gişesi' }
    ],
    mapRect: { x: 205, y: 110, w: 120, h: 115 },
    doors: [
      {
        id: 'd_cinefora_to_f2',
        label: '2. Kat Yemek Katı',
        x: 0, z: 2.9, radius: 1.2,
        doorType: 'cinema',
        targetRoom: 'R06_YEMEK_KATI',
        spawn: { x: 0.2, z: -2.6, angle: 0 }
      },
      {
        id: 'd_cinefora_to_salon1',
        label: 'Cineforza SALON 1 (İçeri Gir)',
        x: 0.2, z: -3.3, radius: 1.2,
        doorType: 'cinema',
        keyId: 'key_salon1',
        lockedMsg: 'SALON 1 elektronik kartla mühürlü! İçeriden keskin tırmalama sesleri geliyor ("Salon 1 Projeksiyon Kartı" — 1. Kat Tuff Gym Revir\'de).',
        unlockMsg: 'Salon 1 Projeksiyon Kartı onaylandı! Karanlık sinema salonunun kapısı açılıyor...',
        targetRoom: 'R11_SALON1',
        spawn: { x: 0, z: 2.4, angle: Math.PI }
      }
    ],
    items: [
      { id: 'item_key_technical', itemId: 'key_technical', qty: 1, x: -1.7, z: -1.7 },
      { id: 'item_cine_shells', itemId: 'ammo_shotgun', qty: 8, x: 2.6, z: -2.2 },
      { id: 'item_cine_spray', itemId: 'first_aid', qty: 1, x: 2.7, z: 1.4 }
    ],
    hotspots: [
      {
        id: 'hs_cine_note',
        label: 'Bilet Gişesi — Projeksiyon Notu',
        x: -1.9, z: 0.1, radius: 1.2,
        type: 'file',
        fileId: 'file_cinefora',
        msg: 'Bilet gişesinin tezgâhında bir not buldun: "Cineforza Projeksiyon Notu".'
      }
    ],
    enemies: [
      { id: 'z_cine_1', type: 'security_zombie', x: 1.5, z: -1.2, angle: -2.5 },
      { id: 'z_cine_2', type: 'crawler', x: -0.5, z: -2.2, angle: 0.3 }
    ]
  },

  R11_SALON1: {
    id: 'R11_SALON1',
    name: 'CINEFORZA SALON 1 (İÇERİSİ)',
    floor: 2,
    floorName: '2. KAT',
    bg: './assets/backgrounds/r11_salon1.jpg',
    ambient: 'cinema',
    surface: 'carpet',
    onEnterCutscene: 'hunter_reveal',
    ambientColor: 0x2a1c28,
    lights: [
      { pos: [-3.2, 2.8, -1.5], color: 0xaad4ff, intensity: 1.6 },
      { pos: [2.2, 2.4, 0.5], color: 0xff3344, intensity: 1.1 }
    ],
    cameras: [
      { eye: [0, 3.0, 6.0], lookAt: [0, 0.9, -1.5], fov: 46 }
    ],
    camSwitchZones: [],
    walkBounds: { minX: -3.7, maxX: 3.7, minZ: -3.3, maxZ: 2.9 },
    obstacles: [],
    mapRect: { x: 340, y: 110, w: 100, h: 115 },
    doors: [
      {
        id: 'd_salon1_to_cinefora',
        label: 'Cineforza Fuayesi',
        x: 0, z: 2.8, radius: 1.2,
        doorType: 'cinema',
        targetRoom: 'R07_CINEFORZA',
        spawn: { x: 0.2, z: -2.4, angle: 0 }
      }
    ],
    items: [
      { id: 'item_salon1_magnum', itemId: 'magnum', qty: 6, x: -2.6, z: -2.2 },
      { id: 'item_salon1_mag_ammo', itemId: 'ammo_magnum', qty: 6, x: 2.5, z: -2.4 }
    ],
    hotspots: [
      {
        id: 'hs_salon1_screen',
        label: 'Titreyen Dev Sinema Perdesi',
        x: -3.4, z: -0.4, radius: 1.2,
        type: 'examine',
        msg: 'Projeksiyon ışığı perdede donmuş karıncalı bir görüntü yansıtıyor. Şefin gizli .44 Magnum\'u perde önündeki kutuda parlıyor!'
      }
    ],
    enemies: [
      { id: 'hunter_salon1', type: 'hunter', x: 1.6, z: -1.8, angle: -2.3 }
    ]
  },

  R09_TERAS: {
    id: 'R09_TERAS',
    name: '2. KAT DIŞ TERAS (ASMA KANOPİ & LİMAN)',
    floor: 2,
    floorName: '2. KAT',
    bg: './assets/backgrounds/r09_teras.jpg',
    ambient: 'boss',
    surface: 'wet',
    onEnterCutscene: 'boss_intro',
    ambientColor: 0x26384d,
    lights: [
      { pos: [0, 4.5, -1], color: 0xaad4ff, intensity: 1.7 },
      { pos: [-3, 2.8, -2.5], color: 0xff4444, intensity: 1.2 },
      { pos: [3, 3.0, 1.5], color: 0x6699cc, intensity: 1.0 }
    ],
    cameras: [
      { eye: [0, 3.2, 6.4], lookAt: [0, 1.0, -1.5], fov: 46 }
    ],
    camSwitchZones: [],
    walkBounds: { minX: -4.1, maxX: 4.1, minZ: -3.5, maxZ: 3.1 },
    obstacles: [],
    mapRect: { x: 455, y: 110, w: 105, h: 115 },
    doors: [
      {
        id: 'd_teras_to_f2',
        label: '2. Kat Yemek Katı',
        x: -3.9, z: 1.8, radius: 1.2,
        doorType: 'glass',
        targetRoom: 'R06_YEMEK_KATI',
        spawn: { x: 3.1, z: -1.5, angle: -Math.PI / 2 }
      }
    ],
    items: [
      { id: 'item_teras_shells', itemId: 'ammo_shotgun', qty: 6, x: 2.9, z: 2.1 },
      { id: 'item_teras_spray', itemId: 'first_aid', qty: 1, x: -2.6, z: -2.5 }
    ],
    hotspots: [
      {
        id: 'hs_escape_gate',
        label: 'ACİL TAHLİYE MERDİVENİ (BANDIRMA SAHİL)',
        x: -3.6, z: -1.4, radius: 1.35,
        type: 'escape_gate'
      }
    ],
    enemies: [
      { id: 'boss_t_liman', type: 'boss_tyrant', x: 1.8, z: -1.8, angle: -2.3 }
    ]
  }
};

export const FLOOR_ROOMS = {
  '-2': ['R12_OTOPARK_B2'],
  '-1': ['R10_MIGROS', 'R02_OTOPARK', 'R03_GUVENLIK_ODASI'],
  '0':  ['R00_ATRIUM', 'R01_ZEMIN_KORIDOR', 'R08_TEKNIK_ODA'],
  '1':  ['R04_BIRINCI_KAT', 'R05_YONETIM_OFISI', 'R13_TUFF_GYM'],
  '2':  ['R06_YEMEK_KATI', 'R07_CINEFORZA', 'R11_SALON1', 'R09_TERAS']
};
