/**
 * items.js — RE1–RE3 Weapons (9mm, M870 Shotgun, .44 Magnum, Knife), Ammo, Herbs, Keys & 8 Lore Files
 */

export const ITEMS = {
  // ---- WEAPONS ----
  pistol: {
    id: 'pistol',
    name: '9mm Beretta 92F',
    type: 'weapon',
    icon: '🔫',
    ammoType: 'ammo_9mm',
    maxClip: 15,
    damage: 28,
    range: 9.8,
    fireRate: 0.40,
    spread: 0.36,
    desc: 'Standart 9mm yarı otomatik tabanca. [X] ile nişan al, [W/S] ile yukarı/aşağı açı ver, [C/Space] ile ateş et, [R] ile şarjör değiştir.'
  },
  shotgun: {
    id: 'shotgun',
    name: 'M870 Pompalı Tüfek',
    type: 'weapon',
    icon: '💥',
    ammoType: 'ammo_shotgun',
    maxClip: 6,
    damage: 80,
    range: 6.8,
    fireRate: 0.92,
    spread: 0.68,
    knockback: true,
    desc: 'B1 Güvenlik Odası silah dolabından alınan 12 kalibre pompalı tüfek. Yakın mesafede zombileri geriye savurur; yukarı nişan alırsan kafa patlatma şansı yüksektir.'
  },
  magnum: {
    id: 'magnum',
    name: '.44 Bandırma Magnum',
    type: 'weapon',
    icon: '⭐',
    ammoType: 'ammo_magnum',
    maxClip: 6,
    damage: 165,
    range: 11.0,
    fireRate: 0.78,
    spread: 0.34,
    knockback: true,
    headshotGuaranteed: true,
    desc: 'Cineforza Salon 1\'de bulunan ağır kalibreli gümüş .44 Magnum revolver. İskele Avcısı (Hunter) ve T-LİMAN Boss\'una karşı en ölümcül silah.'
  },
  knife: {
    id: 'knife',
    name: 'Taktik Çakı',
    type: 'weapon',
    icon: '🔪',
    ammoType: null,
    maxClip: 0,
    damage: 18,
    range: 1.9,
    fireRate: 0.46,
    spread: 0.85,
    desc: 'Mermi tasarrufu veya son çare için yakın dövüş bıçağı.'
  },

  // ---- AMMO ----
  ammo_9mm: {
    id: 'ammo_9mm',
    name: '9mm Mermi Kutusu',
    type: 'ammo',
    icon: '🟨',
    forWeapon: 'pistol',
    desc: '9mm tabanca fişekleri. [R] tuşu ile veya envanterde birleştirerek doldurabilirsin.'
  },
  ammo_shotgun: {
    id: 'ammo_shotgun',
    name: '12 Cal. Pompalı Fişeği',
    type: 'ammo',
    icon: '🟥',
    forWeapon: 'shotgun',
    desc: 'M870 Pompalı Tüfek için güçlü saçma fişekleri.'
  },
  ammo_magnum: {
    id: 'ammo_magnum',
    name: '.44 Magnum Mermisi',
    type: 'ammo',
    icon: '🪙',
    forWeapon: 'magnum',
    desc: 'Nadir ve yıkıcı .44 Magnum mermileri. Boss ve Hunter savaşları için sakla.'
  },

  // ---- HEALING ----
  green_herb: {
    id: 'green_herb',
    name: 'Yeşil Şifalı Bitki',
    type: 'heal',
    icon: '🌿',
    healAmount: 45,
    desc: 'Sağlığı orta düzeyde yeniler. Başka bir Yeşil Bitki veya Kırmızı Bitki ile birleştirilerek etkisi güçlendirilebilir.'
  },
  red_herb: {
    id: 'red_herb',
    name: 'Kırmızı Bitki',
    type: 'material',
    icon: '🌺',
    desc: 'Tek başına kullanılamaz. Yeşil Bitki ile birleştirildiğinde tam iyileştirme sağlar.'
  },
  mixed_herb_gg: {
    id: 'mixed_herb_gg',
    name: 'Karışık Bitki (Y+Y)',
    type: 'heal',
    icon: '🍀',
    healAmount: 90,
    desc: 'İki Yeşil Bitkinin karışımı. Sağlığı yüksek düzeyde yeniler. Bir Yeşil Bitki daha eklenerek tam iyileştiren (Y+Y+Y) karışım yapılabilir.'
  },
  mixed_herb_ggg: {
    id: 'mixed_herb_ggg',
    name: 'Karışık Bitki (Y+Y+Y)',
    type: 'heal',
    icon: '💚',
    healAmount: 160,
    desc: 'Üç Yeşil Bitkinin güçlü karışımı. Sağlığı tamamen doldurur (FINE).'
  },
  mixed_herb: {
    id: 'mixed_herb',
    name: 'Karışık Bitki (Y+K)',
    type: 'heal',
    icon: '🧪',
    healAmount: 160,
    desc: 'Yeşil ve Kırmızı bitkilerin güçlü karışımı. Sağlığı tamamen doldurur (FINE).'
  },
  first_aid: {
    id: 'first_aid',
    name: 'İlk Yardım Spreyi',
    type: 'heal',
    icon: '🩹',
    healAmount: 160,
    desc: 'Acil durum tıbbi spreyi. Sağlığı tamamen yeniler.'
  },

  // ---- TOOLS & KEYS ----
  lockpick: {
    id: 'lockpick',
    name: 'Elektronik Kart Kırıcı',
    type: 'tool',
    icon: '🔓',
    desc: 'Elif\'in gece güvenlik kiti.'
  },
  ink_ribbon: {
    id: 'ink_ribbon',
    name: 'Kayıt Şeridi',
    type: 'save',
    icon: '📼',
    desc: 'Güvenli Odalardaki Kayıt Defterinde (B1 Güvenlik Odası & 1. Kat Tuff Gym Revir) manuel kayıt almak için kullanılır.'
  },
  key_security: {
    id: 'key_security',
    name: 'B1 Güvenlik Odası Anahtarı',
    type: 'key',
    icon: '🗝️',
    desc: '-1. Kat Kapalı Otopark\'taki Güvenlik Kontrol Odası (Güvenli Oda #1) kapısını açar.'
  },
  key_migros: {
    id: 'key_migros',
    name: 'Migros Mal Kabul Kartı',
    type: 'key',
    icon: '🟧',
    desc: '-1. Kat B1 Otopark\'tan Migros Hipermarket içine açılan personel kapısının kartı.'
  },
  key_management: {
    id: 'key_management',
    name: 'Mavi Yönetim Kartı',
    type: 'key',
    icon: '💳',
    desc: '1. Kat\'taki AVM Yönetim Ofisi & Sunucu Odası kapısını açar.'
  },
  key_gym: {
    id: 'key_gym',
    name: 'Tuff Gym & Revir Kartı',
    type: 'key',
    icon: '🏋️',
    desc: '1. Kat\'taki Tuff Gym Spor Salonu ve Revir\'e (Güvenli Oda #2) giriş kartı.'
  },
  key_cinema: {
    id: 'key_cinema',
    name: 'Cineforza Fuaye Anahtarı',
    type: 'key',
    icon: '🎬',
    desc: '2. Kat Yemek Katı\'ndan Cineforza Sinemaları Fuayesi\'ne açılan çift kapının anahtarı.'
  },
  key_salon1: {
    id: 'key_salon1',
    name: 'Salon 1 Projeksiyon Kartı',
    type: 'key',
    icon: '🎞️',
    desc: 'Cineforza Salon 1\'in içeriden kilitli projeksiyon girişini açar. İçeride tehlikeli bir mutasyon olduğu söyleniyor.'
  },
  key_technical: {
    id: 'key_technical',
    name: 'Sarı Teknik Oda Anahtarı',
    type: 'key',
    icon: '⚡',
    desc: 'Zemin Kat MediaMarkt koridorundaki kilitli Teknik & Jeneratör Odası\'nı açar.'
  },
  key_terrace: {
    id: 'key_terrace',
    name: 'Teras Acil Çıkış Anahtarı',
    type: 'key',
    icon: '🔑',
    desc: '2. Kat Dış Teras (Tensaform Asma Kanopi) tahliye kapısının mekanik anahtarı. Jeneratör gücü de gereklidir.'
  }
};

export const FILES = {
  file_danisma: {
    id: 'file_danisma',
    title: '01. Danışma Acil Durum Raporu (29.10.2026)',
    body: `BANDIRMA LİMAN AVM — 2026 DANIŞMA GÜNLÜĞÜ
Adres: 17 Eylül Mah. Atatürk Cad. No:2, Bandırma
Tarih: 29 Ekim 2026 — Saat 21:40

Saat 21:15'te İDO Bandırma Feribot İskelesi yönünden koşarak gelen 6 yolcu, yüksek ateş ve kontrolsüz saldırganlıkla ana girişten içeri daldı.

Güvenlik Şefi derhal "KARANTİNA-1" protokolünü başlattı. Ana giriş kepenkleri indirildi ve dışarıdan zincirlendi.
B1 Otopark'taki Güvenlik Kontrol Odası'nın anahtarı panik sırasında MediaMarkt & Starbucks koridoruna düştü.

— Danışma Görevlisi Merve`
  },
  file_guvenlik: {
    id: 'file_guvenlik',
    title: '02. B1 Güvenlik Nöbet Defteri',
    body: `B1 GÜVENLİK KONTROL ODASI — NÖBET NOTU

Silah dolabının şifresi hâlâ aynı:
Bandırma Liman AVM'nin ilk kez kapılarını açtığı Cumhuriyet Bayramı tarihinin AY ve GÜNÜ (4 hane: AA GG).
[ŞİFRE: 1029]

Yönetim Ofisi (1. Kat) Mavi Kartı masada.
Ayrıca B1'den Migros'a ve B2 Derin Otopark'a inen kapılar açıldı. B2'de sular yükseliyor ve çok tehlikeli enfekteler var!`
  },
  file_b2: {
    id: 'file_b2',
    title: '03. B2 Otopark — İDO Kargo Manifestosu',
    body: `GİZLİ KARGO MANİFESTOSU — PROJE B-17 (MARMARA-T)
Gemi: MV KUZEY YILDIZI — Varış: Bandırma Limanı Rıhtım 4

Taşınan Numune: 4 adet kriyojenik biyolojik kapsül.
Saat 20:50'de fırtına nedeniyle 2 numaralı kapsül rıhtımda çatladı. Sızıntıya maruz kalan 3 liman işçisi 15 dakika içinde bilincini yitirip saldırganlaştı.

Şirket temsilcisi AVM Müdürü Selim K.'yi arayarak Liman AVM'nin B2 otoparkında buluşmayı istedi... Ancak numune çoktan içeri sızmıştı.`
  },
  file_migros: {
    id: 'file_migros',
    title: '04. Migros Gece Vardiyası Notu',
    body: `MİGROS HİPERMARKET — DEPO & REYON NOTU

Elektrik kesilince soğuk hava dolapları durdu. Personel kapısından içeri giren enfekteler süt ve içecek reyonlarında dolaşıyor.

1. Kat'taki Tuff Gym & Revir alanının giriş kartını kasa yanına bıraktım. Orası güvenli bölge, içinde ilk yardım malzemesi ve ikinci bir Kayıt Defteri var.

— Vardiya Amiri Murat`
  },
  file_gym: {
    id: 'file_gym',
    title: '05. Tuff Gym Revir — Doktorun Raporu',
    body: `TUFF GYM REVİR — TIBBİ GÖZLEM
Dr. Deniz A. (Ziyaretçi Hekim)

Marmara-T patojeni sinir sistemini dakikalar içinde yeniden yapılandırıyor. Standart enfekteler yavaş hareket ediyor ancak iki istisna gördüm:
1) "İskele Avcısı" (Hunter): Hızlı, zıplayarak saldıran yeşilimsi mutasyon. Cineforza Salon 1'e kilitledik!
2) Güvenlik Şefi: Doğrudan yüksek doz virüse maruz kaldı; kas kütlesi korkunç boyutta büyüdü ve 2. Kat Dış Teras'a çıktı.

Salon 1'in projeksiyon kartı burada — içeride şefin sakladığı .44 Magnum bulunuyor.`
  },
  file_mudur: {
    id: 'file_mudur',
    title: '06. AVM Müdürünün Günlüğü',
    body: `MÜDÜRİYET — GİZLİ NOT
Selim K. — Bandırma Liman AVM Genel Müdürü

B-17 kargo temsilcisini B2 otoparka davet etmek hayatımın en büyük hatasıydı. Şimdi tüm AVM kilit altında.

2. Kat Yemek Katı'ndan Dış Teras'a (Tensaform kanopi altı) açılan Acil Tahliye kapısı elektrikli kilit sistemine bağlı; hem Zemin Kat Jeneratör Odası'ndan güç verilmeli hem de Teras Anahtarı kullanılmalı.

Teknik Oda'nın sarı anahtarı Cineforza Fuayesi'nde. Cineforza'nın anahtarını masamda bırakıyorum.`
  },
  file_cinefora: {
    id: 'file_cinefora',
    title: '07. Cineforza Projeksiyon Notu',
    body: `CINEFORZA SİNEMALARI — FUAYE & SALON 1

21:30 seansı sırasında Salon 1'den insanüstü çığlıklar yükseldi. Kapıyı elektronik kartla mühürledik.
Eğer Tuff Gym Revir'den Salon 1 Kartı'nı bulduysan içerideki .44 Bandırma Magnum'u alabilirsin — ama içerideki yaratığa (İskele Avcısı) karşı hazır ol!

Zemin kattaki Teknik & Jeneratör Odası'nın sarı anahtarını bilet gişesinin yanına bıraktım.`
  },
  file_teknik: {
    id: 'file_teknik',
    title: '08. Teknik Şef Hakan Usta\'nın Son Notu',
    body: `TEKNİK & JENERATÖR ODASI — ACİL PROSEDÜR

Yedek Dizel Jeneratör Devreye Alma:
Panodaki 4 şalterden yalnızca ACİL TAHLİYE hattını besleyen 1, 3 ve 4 numaralı şalterler AÇIK, 2 numaralı (Kısa Devre Yapan Yürüyen Merdiven) şalteri KAPALI olmalıdır!

Güç geldikten sonra Teras Anahtarı ile 2. Kat Dış Teras'a çık. Yağmurun altında Güvenlik Şefi (T-LİMAN) seni bekliyor olacak. Pompalı veya .44 Magnum olmadan oraya çıkma!`
  }
};
