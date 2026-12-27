(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.SPKDICTIONDATA=api;
})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 return {
  en:{
   lang:'en',tts:'en-GB',title:'English Diction & Speech Lab',
   subtitle:'İngilizce diksiyon, nefes, boğumlama (artikülasyon), tonlama, tekerlemeler ve YouTube kaynakları.',
   youtube:[
    {title:'BBC Learning English – The Sounds of English',desc:'İngilizcenin tüm sesleri ve ağız pozisyonları (RP / British English).',q:'BBC Learning English Tims Pronunciation Workshop'},
    {title:'Rachel’s English – Mouth Position & Connected Speech',desc:'Amerikan İngilizcesinde dudak/dil konumu, bağlama ve ritim.',q:'Rachels English pronunciation diction exercises'},
    {title:'English with Lucy – Clear Pronunciation & Elocution',desc:'Net İngilizce diksiyon, sesli harfler ve vurgu teknikleri.',q:'English with Lucy pronunciation diction training'},
    {title:'Vocal Warm-Up & Articulation Exercises (Speech Therapy)',desc:'Konuşma öncesi 5 dakikalık çene, dudak ve dil ısınma egzersizi.',q:'5 minute vocal warmup articulation exercises English diction'}
   ],
   lessons:[
    {id:'en-breath',n:1,lv:'A1–C2',title:'Breathing, Posture & Vocal Warm-Up',tr:'Diyafram nefesi, duruş ve konuşma öncesi ses ısınma',
     goal:'Sesi boğazdan değil diyaframdan desteklemek, çene ve dudak gerginliğini çözmek.',
     steps:[
      '<b>4-4-6 Diyafram Nefesi:</b> Burnundan 4 saniye derin nefes al (omuzların yükselmesin, karnın genişlesin), 4 saniye tut, 6 saniyede ince bir "sssss" sesiyle ver.',
      '<b>Dudak Titretme (Lip Trill):</b> Dudakları gevşetip motor gibi "brrrrr" sesi çıkar; alçaktan yükseğe ve yüksekten alçağa 5 kez kay.',
      '<b>Çene & Dil Açma:</b> Ağzı abartılı açarak "Maaa – Meee – Miii – Mooo – Muuu" hecelerini net ve tok söyle.'
     ],
     drills:[
      {t:'Speak clearly, breathe deeply, and let every syllable shine.',tr:'Net konuş, derin nefes al ve her hecenin parlamasına izin ver.'},
      {t:'A calm breath gives a confident, steady voice.',tr:'Sakin bir nefes kendinden emin ve dengeli bir ses verir.'}
     ],
     twisters:[
      'Red lorry, yellow lorry, red lorry, yellow lorry.',
      'Unique New York, you know you need unique New York.'
     ],
     quiz:[['mc','Diyafram nefesi alırken hangisi hareket etmelidir?',['Sadece omuzlar yukarı kalkmalı','Karın ve kaburga kafesi genişlemeli','Çene sıkılmalı','Nefes ağızdan hızla çekilmeli'],1,'Diyafram nefesinde omuzlar sabit kalır, karın genişler.']]
    },
    {id:'en-traps',n:2,lv:'A1–B2',title:'Articulation & Key English Sound Traps',tr:'İngilizce diksiyon tuzakları: th, w/v, r, p/t/k patlaması ve schwa',
     goal:'Türkçe konuşurların İngilizcede en sık zorlandığı sesleri netleştirerek akıcı ve anlaşılır konuşmak.',
     steps:[
      '<b>/θ/ ve /ð/ (th):</b> Dil ucunu üst ve alt dişlerin arasına hafifçe yerleştir; "t/s/d/z" deme! <i>think – this – three – weather</i>.',
      '<b>/w/ vs. /v/:</b> /w/ için dudaklarını öpücük gibi yuvarla (diş değmez!): <i>west, wine, water</i>. /v/ için üst diş alt dudağa değer: <i>vest, vine, very</i>.',
      '<b>Patlamalı p, t, k (Aspiration):</b> Vurgulu hece başındaki p, t, k hafif hava patlamasıyla çıkar: <i>pen, time, coffee</i> (ağzının önünde kâğıt tut, kımıldamalı!).',
      '<b>Schwa /ə/:</b> Vurgusuz hecelerde ses gevşer: <i>about, banana, photograph, teacher</i>.'
     ],
     drills:[
      {t:'Thirty-three thousand thoughtful thinkers thought thoroughly.',tr:'/θ/ sesi için net dil ucu çalışması.'},
      {t:'We visited a very warm western village in winter.',tr:'/w/ ve /v/ ayrımı egzersizi.'},
      {t:'Peter packed a perfect pair of purple paper plates.',tr:'Patlamalı /p/ (aspiration) egzersizi.'}
     ],
     twisters:[
      'Whether the weather is cold, or whether the weather is hot, we will weather the weather.',
      'Which wristwatches are Swiss wristwatches?'
     ],
     quiz:[['mc','İngilizce /w/ sesi nasıl üretilir?',['Üst diş alt dudağa değer','Dudaklar yuvarlanır, dişler dudağa değmez','Dil damağa vurur','Burundan çıkar'],1,'/w/ yuvarlak dudakla, diş teması olmadan üretilir.']]
    },
    {id:'en-rhythm',n:3,lv:'A2–C1',title:'Stress, Rhythm & Connected Speech',tr:'Vurgu, ritim, bağlama (linking) ve doğal ezgi',
     goal:'İngilizcenin vurgu-zamanlı (stress-timed) ritmini ve cümle içi bağlamaları kavramak.',
     steps:[
      '<b>İçerik vs. İşlev Sözcükleri:</b> İsim, fiil, sıfat, zarf güçlü; <i>a, the, to, of, and, can</i> zayıf ve hızlı söylenir.',
      '<b>Ünsüz → Ünlü Bağlama:</b> <i>an apple</i> → "a-napple", <i>turn it off</i> → "tur-ni-toff", <i>check it out</i> → "che-ki-tout".',
      '<b>Tonlama (Intonation):</b> Evet/Hayır soruları sonda yükselir (↗), W-soruları ve düz cümleler sonda iner (↘).'
     ],
     drills:[
      {t:'Pick it up and put it on the table, please.',tr:'Bağlama: pi-ki-tup / pu-ti-ton.'},
      {t:'Are you coming tonight? ↗ — Where are you going? ↘',tr:'Soru türlerine göre yükselen ve alçalan ezgi.'}
     ],
     twisters:[
      'She sells seashells by the seashore.',
      'Betty Botter bought some butter, but she said the butter is bitter.'
     ],
     quiz:[['mc','İngilizce doğal konuşmada "turn it off" nasıl bağlanır?',['Her kelime ayrı durarak','tur-ni-toff şeklinde akıcı bağlanarak','off yutularak','turn sonundaki n atılarak'],1,'Ünsüzle biten sözcük sonraki ünlüyle birleşir.']]
    },
    {id:'en-twisters',n:4,lv:'A2–C2',title:'Tongue Twisters & Speed Ladder',tr:'İngilizce tekerlemeler ve 3 hızlı artikülasyon merdiveni',
     goal:'Önce 0.75× yavaş ve kusursuz, sonra 1.0× normal, ardından 1.2× hızlı okuyarak dil çevikliği kazanmak.',
     steps:[
      '<b>1. Tur (Yavaş – 0.75×):</b> Her ünsüzü abartılı ve net boğumla.',
      '<b>2. Tur (Normal – 1.0×):</b> Doğal ritim ve vurguyla tek nefeste oku.',
      '<b>3. Tur (Hızlı – 1.2×):</b> Hızlanırken sesleri yutmamaya odaklan.'
     ],
     drills:[
      {t:'Six sleek swans swam swiftly southwards.',tr:'/s/ ve /sw/ keskinliği.'},
      {t:'A proper copper coffee pot.',tr:'/p/ ve /k/ geçiş hızı.'}
     ],
     twisters:[
      'Peter Piper picked a peck of pickled peppers.',
      'How much wood would a woodchuck chuck if a woodchuck could chuck wood?',
      'Irish wristwatch, Swiss wristwatch.'
     ],
     quiz:[['mc','Tekerleme çalışmasında doğru yöntem hangisidir?',['İlk seferde olabildiğince hızlı okumak','Önce yavaş ve kusursuz boğumlayıp sonra kademeli hızlanmak','Nefesi tutarak fısıldamak','Sadece sessiz okumak'],1,'Kas hafızası önce yavaş ve doğru tekrarla oluşur.']]
    },
    {id:'en-stage',n:5,lv:'B1–C2',title:'Public Speaking & Expressive Reading',tr:'Topluluk önünde etkili İngilizce konuşma ve vurgu durakları',
     goal:'Sunum, münazara (MUN) ve mülakatlarda duraklama (pause) ve ses rengi kullanmak.',
     steps:[
      '<b>Güçlü Durak (Power Pause):</b> Önemli bir fikirden hemen önce ve sonra 1 saniye sus — dinleyiciyi odakla!',
      '<b>Göz Teması & Bitiş Enerjisi:</b> Cümlenin son kelimesinde sesin sönmesin; son heceye kadar nefesini koru.',
      '<b>Aşağıdaki metni önce dinle, sonra vurgu işaretli (BÜYÜK) kelimeleri belirginleştirerek oku:</b>'
     ],
     drills:[
      {t:'Good afternoon, everyone. // Today, I want to share ONE simple idea // that can change the way we LEARN.',tr:'// işaretlerinde 1 saniye durakla.'},
      {t:'Clarity is NOT about speaking fast; // it is about making every word MATTER.',tr:'Hız değil, netlik ve anlam vurgusu.'}
     ],
     twisters:[
      'Crisp crusts crackle and crunch cleanly.'
     ],
     quiz:[['mc','Etkili bir sunumda cümle sonlarında yapılan en yaygın diksiyon hatası nedir?',['Sesin cümle sonunda nefes biterek düşmesi ve yutulması','Duraklama yapmak','Göz teması kurmak','Yavaş başlamak'],0,'Nefes desteği son kelimeye kadar korunmalıdır.']]
    }
   ]
  },

  it:{
   lang:'it',tts:'it-IT',title:'Dizione Italiana & Laboratorio Vocale',
   subtitle:'İtalyanca diksiyon: çift ünsüzler (doppie), açık-kapalı e/o, gl/gn/sc, melodik vurgu, tekerlemeler ve YouTube kaynakları.',
   youtube:[
    {title:'LearnAmo – Pronuncia e Dizione Italiana',desc:'İtalyanca diksiyon kuralları, çift ünsüzler ve zor sesler.',q:'LearnAmo pronuncia dizione italiana'},
    {title:'Podcast Italiano – Come parlare con un accento chiaro',desc:'Doğal İtalyanca vurgu, ritim ve tonlama dersleri.',q:'Podcast Italiano pronuncia dizione accento'},
    {title:'Corso di Dizione Italiana – Esercizi di Articolazione',desc:'İtalyan tiyatro ve radyo diksiyon egzersizleri.',q:'corso di dizione italiana esercizi articolazione scioglilingua'}
   ],
   lessons:[
    {id:'it-breath',n:1,lv:'A1–C2',title:'Respirazione e Vocali Pure',tr:'Diyafram nefesi ve İtalyancanın berrak 7 ünlüsü',
     goal:'İtalyancanın müzikal netliğini sağlayan saf ünlüleri (a, è/é, i, ò/ó, u) bozmadan üretmek.',
     steps:[
      '<b>Diyafram Nefesi:</b> 4 saniye nefes al, 6 saniyede "A – E – I – O – U" ünlülerini tek nefeste kesintisiz ve berrak uzat.',
      '<b>Açık / Kapalı E ve O:</b> <i>pèsca</i> (şeftali, açık è) vs. <i>pésca</i> (balık tutma, kapalı é); <i>bòtte</i> (dayak) vs. <i>bótte</i> (fıçı).',
      '<b>Kayan Ünlü Yok:</b> İngilizcedeki gibi ünlüler kaymaz; her ünlü başladığı gibi temiz biter.'
     ],
     drills:[
      {t:'La casa bella è vicino al mare blu.',tr:'Saf ve net İtalyanca ünlüler.'},
      {t:'Vorrei una pesca fresca dopo la pesca.',tr:'Açık è (pèsca) ve kapalı é (pésca) farkı.'}
     ],
     twisters:[
      'Sopra la panca la capra campa, sotto la panca la capra crepa.',
      'Apelle figlio di Apollo fece una palla di pelle di pollo.'
     ],
     quiz:[['mc','İtalyancada «pèsca» (şeftali) ile «pésca» (balık tutma) arasındaki fark nedir?',['Ünlünün açık (è) veya kapalı (é) okunması','p harfinin okunmaması','c harfinin ş olması','Vurgunun son hecede olması'],0,'Açık/kapalı e diksiyonda anlamı değiştirir.']]
    },
    {id:'it-doppie',n:2,lv:'A1–B2',title:'Le Consonanti Doppie (Çift Ünsüzler)',tr:'İtalyanca diksiyonun kalbi: tek vs. çift ünsüz (pala/palla, nono/nonno)',
     goal:'Çift ünsüzleri iki kat uzun ve enerjik tutarak anlam karışıklığını önlemek.',
     steps:[
      '<b>Dur ve Patlat:</b> Çift ünsüzde (<i>pp, tt, cc, ll, nn, rr</i>) sesi mikro-saniye tutup güçlü bırak: <i>ca-sa</i> vs. <i>cas-sa</i>, <i>no-no</i> (dokuzuncu) vs. <i>non-no</i> (dede)!',
      '<b>Minimal Çiftleri Yan Yana Söyle:</b> <i>pala / palla, fato / fatto, caro / carro, note / notte, sete / sette</i>.'
     ],
     drills:[
      {t:'Il nonno mangia sette fette di pizza fatta in casa.',tr:'nn, tt, zz çift ünsüz çalışması.'},
      {t:'Caro amico, questo carro corre troppo!',tr:'Tek r vs. çift rr + pp.'}
     ],
     twisters:[
      'Trentatré trentini entrarono a Trento tutti e trentatré trotterellando.',
      'Sul tagliere gli agli taglia, non tagliare la tovaglia.'
     ],
     quiz:[['mc','«nonno» (dede) ile «nono» (dokuzuncu) nasıl ayırt edilir?',['Çift n (nn) belirgin şekilde daha uzun tutulur','o harfi u gibi okunur','Hiç fark yoktur','Sadece yazıda farklıdır'],0,'İtalyancada çift ünsüzler daima uzatılarak duyurulur.']]
    },
    {id:'it-speciali',n:3,lv:'A1–B2',title:'Suoni Speciali: GL, GN, SC, C/G',tr:'İtalyanca özel sesler: famiglia, gnocchi, pesce, cielo',
     goal:'gl (/ʎ/), gn (/ɲ/), sc+e/i (/ʃ/) ve c/g kurallarını hatasız boğumlamak.',
     steps:[
      '<b>GLI (/ʎ/):</b> Dilin ortasını damağa yasla ve yumuşak "ly" söyle: <i>famiglia, figlio, foglia, meglio</i>.',
      '<b>GN (/ɲ/):</b> Türkçe "ny" gibi: <i>gnocchi, bagno, sogno, montagna</i>.',
      '<b>SC + e/i = /ʃ/ (ş)</b> (<i>pesce, uscire</i>), ama <b>SC + a/o/u/h = sk</b> (<i>scuola, scherzo</i>).'
     ],
     drills:[
      {t:'La mia famiglia sogna una vacanza in montagna a luglio.',tr:'gl ve gn sesleri bir arada.'},
      {t:'Lo sceriffo sceglie il pesce fresco ogni giorno.',tr:'sc+e/i (/ʃ/) tekrarı.'}
     ],
     twisters:[
      'Guglielmo coglie gli agli e le foglie nel giardino.',
      'Scende la scimmia sciocca sullo scivolo scivoloso.'
     ],
     quiz:[['mc','«famiglia» kelimesindeki «gl» nasıl okunur?',['Sert g + l','Damağa yaslı yumuşak ly (/ʎ/)','sadece g','ş'],1,'gl + i → yumuşak /ʎ/.']]
    },
    {id:'it-twisters',n:4,lv:'A2–C2',title:'Scioglilingua & Ritmo Melodico',tr:'İtalyanca tekerlemeler ve melodik cümle ezgisi',
     goal:'İtalyancanın canlı hece ritmini ve hızlı artikülasyonunu geliştirmek.',
     steps:[
      '<b>Hece Eşitliği:</b> İtalyanca hece-zamanlıdır (syllable-timed); her hece net ve temiz çıkar.',
      '<b>3 Hız Merdiveni:</b> Yavaş (0.75×) → Normal (1.0×) → Hızlı (1.2×) tekerleme tekrarı yap.'
     ],
     drills:[
      {t:'Che bella giornata di sole oggi a Firenze!',tr:'Canlı vurgu ve melodik tonlama.'}
     ],
     twisters:[
      'Se l’arcivescovo di Costantinopoli si disarcivescoviscostantinopolizzasse…',
      'Ti ci porto o non ti ci porto a Portofino?',
      'Tre tigri contro tre tigri.'
     ],
     quiz:[['mc','İtalyanca tekerlemelere İtalyancada ne ad verilir?',['Scioglilingua','Passato','Congiuntivo','Proverbio'],0,'Scioglilingua = dili çözen (tekerleme).']]
    },
    {id:'it-stage',n:5,lv:'B1–C2',title:'Lettura Espressiva e Public Speaking',tr:'Etkili okuma, duraklama ve sahne diksiyonu',
     goal:'İtalyanca sunumlarda, şiir ve diyalog okumalarında doğru durak ve vurgu kullanmak.',
     steps:[
      '<b>Nokta ve Virgül Nefesi:</b> Her // işaretinde kısa nefes al, cümleyi canlı bitir.',
      '<b>Vurgu Farkı:</b> İtalyancada vurgu çoğu kelimede sondan bir önceki hecededir (<i>ca-SA → CA-sa, pa-RO-la</i>), ancak vurgulu son hecelere (<i>città, caffè, perché</i>) özellikle bas!'
     ],
     drills:[
      {t:'Buongiorno a tutti. // Oggi parliamo di un’idea semplice, // ma davvero importante per il nostro futuro.',tr:'Sunum açılışı ve duraklama.'}
     ],
     twisters:[
      'Sotto la panca la capra campa, sopra la panca la capra crepa.'
     ],
     quiz:[['mc','«città, caffè, perché» gibi kelimelerde vurgu hangi hecededir?',['İlk hecede','Son hecede (aksanlı ünlüde)','Ortada','Vurgusuzdur'],1,'Aksanlı son ünlü her zaman vurgulanır.']]
    }
   ]
  },

  de:{
   lang:'de',tts:'de-DE',title:'Deutsche Aussprache & Sprechtraining',
   subtitle:'Almanca diksiyon: ich/ach-Laut, Knacklaut (gırtlak duruşu), Umlaut (ä/ö/ü), Zungenbrecher (tekerlemeler) ve YouTube kaynakları.',
   youtube:[
    {title:'Easy German – German Pronunciation & Diction',desc:'Doğal Almanca telaffuz, ich/ach-Laut ve günlük konuşma ritmi.',q:'Easy German pronunciation exercises diction'},
    {title:'Deutsch mit Benjamin – Aussprachetraining',desc:'İleri düzey Almanca diksiyon, R sesi ve vurgu eğitimi.',q:'Deutsch mit Benjamin Aussprache Training'},
    {title:'Sprechtraining & Zungenbrecher Deutsch (Logopädie)',desc:'Alman spiker ve tiyatrocular için artikülasyon ve tekerleme egzersizleri.',q:'Sprechtraining Deutsch Zungenbrecher Artikulation Übungen'}
   ],
   lessons:[
    {id:'de-breath',n:1,lv:'A1–C2',title:'Atmung, Umlaute & Lange/Kurze Vokale',tr:'Nefes, Umlaut (ä, ö, ü) ve uzun/kısa ünlü diksiyonu',
     goal:'Almancada anlamı değiştiren uzun ve kısa ünlüleri (Staat/Stadt, bieten/bitten) net ayırmak.',
     steps:[
      '<b>Uzun vs. Kısa Ünlü:</b> Tek ünsüz veya "h" öncesi ünlü <b>uzun</b> (<i>Bahn, Sohn, Tür, schön</i>), çift ünsüz öncesi <b>kısa</b> (<i>Bann, Sonne, müssen, können</i>).',
      '<b>Umlaut Isınması:</b> Dudakları ileri uzatarak "i → ü", "e → ö" geçişlerini 5 kez tekrar et: <i>Tier – Tür, lesen – lösen, schon – schön</i>.'
     ],
     drills:[
      {t:'Der Staat baut eine neue Stadt mit schönen Straßen.',tr:'Uzun aː (Staat) vs. kısa a (Stadt) + öː.'},
      {t:'Wir können schon schöne Lieder hören und üben.',tr:'ö, o, ü geçiş çalışması.'}
     ],
     twisters:[
      'Fischers Fritz fischt frische Fische, frische Fische fischt Fischers Fritz.',
      'Blaukraut bleibt Blaukraut und Brautkleid bleibt Brautkleid.'
     ],
     quiz:[['mc','Almancada «Bahn» (uzun) ile «Bann» (kısa) arasındaki farkı ne gösterir?',['Çift ünsüz (nn) önceki ünlünün kısa okunacağını gösterir','h harfi yüksek sesle okunur','a harfi o olur','Hiç fark yoktur'],0,'Çift ünsüz → kısa ünlü; h veya tek ünsüz → uzun ünlü.']]
    },
    {id:'de-ch',n:2,lv:'A1–B2',title:'ich-Laut /ç/ vs. ach-Laut /x/ & Knacklaut',tr:'Almancanın imza sesleri: ich/nicht, Buch/Nacht ve ünlü başı duruşu',
     goal:'ich-Laut (/ç/) ile ş (/ʃ/) farkını kesinleştirmek ve Knacklaut (glottal stop) kullanmak.',
     steps:[
      '<b>ich-Laut (/ç/):</b> i, e, ä, ö, ü ve l, n, r sonrası "ch" — "y" der gibi dili damağa yaklaştır, sadece nefes ver: <i>ich, nicht, Milch, Mädchen, Kirche</i> (Kirsche = kiraz ile karıştırma!).',
      '<b>ach-Laut (/x/):</b> a, o, u, au sonrası "ch" — boğaz arkasından: <i>Buch, Nacht, lachen, auch</i>.',
      '<b>Knacklaut (/ʔ/):</b> Almancada ünlüyle başlayan her kelime/kök küçük bir duruşla ayrılır: <i>ein | Apfel, ver | achten</i> (İngilizcedeki gibi bağlanmaz!).'
     ],
     drills:[
      {t:'Ich möchte mich wirklich nicht beklagen, ich spreche täglich.',tr:'ich-Laut (/ç/) egzersizi.'},
      {t:'Am Nachmittag mache ich auch das Buch auf und lache.',tr:'ach-Laut (/x/) egzersizi.'}
     ],
     twisters:[
      'Acht alte Ameisen aßen am Abend Ananas.',
      'In der Kirche isst das Mädchen süße Kirschen.'
     ],
     quiz:[['mc','«Kirche» (kilise) ile «Kirsche» (kiraz) arasındaki diksiyon farkı nedir?',['Kirche /ç/ (ich-Laut), Kirsche /ʃ/ (ş) ile okunur','İkisi de aynı okunur','Kirche boğazdan /x/ okunur','Kirsche r harfini yutar'],0,'ich-Laut /ç/ ve sch /ʃ/ kesinlikle ayrı tutulmalıdır.']]
    },
    {id:'de-cons',n:3,lv:'A1–B2',title:'Z=/ts/, SP/ST, PF & Auslautverhärtung',tr:'Ünsüz netliği: z=ts, sp=şp, st=şt ve son ünsüz sertleşmesi',
     goal:'Almanca ünsüz kümelerini temiz ve enerjik söylemek.',
     steps:[
      '<b>z = ts:</b> <i>Zeit, Zug, zehn, Zimmer, Katze</i> — asla yumuşak z deme!',
      '<b>Kelime başı sp / st = şp / şt:</b> <i>sprechen, Sport, Stadt, Student</i>.',
      '<b>Son Ünsüz Sertleşmesi (Auslautverhärtung):</b> Kelime sonundaki b, d, g → p, t, k okunur: <i>Tag = Tak, Hund = Hunt, lieb = liep</i>!'
     ],
     drills:[
      {t:'Zehn zahme Ziegen zogen zehn Zentner Zucker zum Zoo.',tr:'z = /ts/ netlik çalışması.'},
      {t:'Der Student spricht beim Sport über die starke Stadt.',tr:'sp-/st- = şp/şt çalışması.'}
     ],
     twisters:[
      'Zwischen zwei Zwetschgenzweigen sitzen zwei zwitschernde Schwalben.',
      'Pfeffer, Pferde und Äpfel passen perfekt.'
     ],
     quiz:[['mc','Almancada «Tag» (gün) kelimesinin sonundaki «g» nasıl okunur?',['Yumuşak ğ gibi','Sert /k/ gibi (Tak)','Hiç okunmaz','/ʃ/ gibi'],1,'Auslautverhärtung kuralı: kelime sonu g → /k/.']]
    },
    {id:'de-twisters',n:4,lv:'A2–C2',title:'Zungenbrecher (Almanca Tekerlemeler)',tr:'Dil çevikliği için klasik Alman tekerlemeleri',
     goal:'Karmaşık Almanca ünsüz kümelerini 3 farklı hızda akıcı okumak.',
     steps:[
      '<b>Adım 1:</b> Önce 0.75× hızda dinle, her heceyi keskin boğumla.',
      '<b>Adım 2:</b> Normal hızda (1.0×) mikrofona söyle ve puanını gör.',
      '<b>Adım 3:</b> Hızlı (1.2×) tekrarda nefesini diyaframdan kontrol et.'
     ],
     drills:[
      {t:'Bierbrauer Bauer braut braunes Bier.',tr:'b / br / r çevikliği.'}
     ],
     twisters:[
      'Fischers Fritz fischt frische Fische.',
      'Der Cottbuser Postkutscher putzt den Cottbuser Postkutschkasten.',
      'Es klapperten die Klapperschlangen, bis ihre Klappern schlapper klangen.'
     ],
     quiz:[['mc','Almanca tekerlemelere ne ad verilir?',['Zungenbrecher','Wörterbuch','Nebensatz','Vokal'],0,'Zungenbrecher = dil kırıcı (tekerleme).']]
    },
    {id:'de-stage',n:5,lv:'B1–C2',title:'Präsentation & Deutliches Sprechen',tr:'Almanca sunum, vurgu ve profesyonel konuşma tekniği',
     goal:'Bileşik kelimelerde doğru vurguyu (genellikle ilk bileşende!) ve cümle tonlamasını yönetmek.',
     steps:[
      '<b>Bileşik Kelime Vurgusu:</b> Vurgu daima İLK kelimededir: <i><b>HAUS</b>tür, <b>SPRACH</b>schule, <b>BUCH</b>laden</i>.',
      '<b>Durak ve Vurgu:</b> // işaretlerinde nefes tazele ve anahtar kelimeyi hafifçe yükselt.'
     ],
     drills:[
      {t:'Guten Tag, meine Damen und Herren. // Heute möchte ich Ihnen ein wichtiges Thema vorstellen.',tr:'Resmî Almanca sunum açılışı.'}
     ],
     twisters:[
      'Kluge kleine Katzen kratzen keine Krokodile.'
     ],
     quiz:[['mc','«die Sprachschule» gibi bir Almanca bileşik kelimede ana vurgu nerededir?',['İlk bileşende (SPRACHschule)','Son hecede','Ortada','Vurgusuzdur'],0,'Bileşik isimlerde ana vurgu ilk bileşendedir.']]
    }
   ]
  },

  es:{
   lang:'es',tts:'es-ES',title:'Dicción Española & Laboratorio Vocal',
   subtitle:'İspanyolca diksiyon: rr yuvarlama, ñ, 5 berrak ünlü, seseo/ceceo, trabalenguas (tekerlemeler) ve YouTube kaynakları.',
   youtube:[
    {title:'Español con Juan – Pronunciación y Ritmo Natural',desc:'Doğal İspanyolca diksiyon, tonlama ve akıcılık.',q:'Espanol con Juan pronunciacion diccion'},
    {title:'Butterfly Spanish – Roll Your R & Spanish Sounds',desc:'İspanyolca RR yuvarlama, ñ, j ve b/v sesleri.',q:'Butterfly Spanish pronunciation roll your R'},
    {title:'Ejercicios de Dicción y Trabalenguas en Español',desc:'İspanyolca konuşmacılar ve sunucular için artikülasyon egzersizleri.',q:'ejercicios de diccion espanol trabalenguas articulacion'}
   ],
   lessons:[
    {id:'es-breath',n:1,lv:'A1–C2',title:'Respiración y las 5 Vocales Puras',tr:'Nefes kontrolü ve İspanyolcanın 5 berrak ünlüsü',
     goal:'A, E, I, O, U seslerini kısa, temiz ve enerjik üretmek.',
     steps:[
      '<b>5 Saf Ünlü:</b> İspanyolcada ünlüler asla belirsizleşmez. Tek nefeste "PA – PE – PI – PO – PU / TA – TE – TI – TO – TU" çalış.',
      '<b>Sinalefa (Ünlü Bağlama):</b> Bir kelime ünlüyle bitip diğeri ünlüyle başlıyorsa tek hece gibi akıcı birleşir: <i>mi amigo</i> → "mia-migo", <i>de España</i> → "des-paña".'
     ],
     drills:[
      {t:'Mi amigo Antonio estudia español en Andalucía.',tr:'Saf ünlüler ve akıcı bağlama (sinalefa).'}
     ],
     twisters:[
      'Como poco coco como, poco coco compro.',
      'Pablito clavó un clavito, ¿qué clavito clavó Pablito?'
     ],
     quiz:[['mc','İspanyolcada kaç temel ünlü sesi vardır?',['5 (a, e, i, o, u)','12','3','9'],0,'İspanyolca 5 berrak ünlü üzerine kuruludur.']]
    },
    {id:'es-rr',n:2,lv:'A1–B2',title:'La R Suave y la RR Fuerte (R Yuvarlama)',tr:'Tek r (pero) vs. yuvarlanan çift rr (perro) diksiyon tekniği',
     goal:'Dil ucunu gevşeterek güçlü İspanyolca rr sesini üretmek ve pero/perro farkını netleştirmek.',
     steps:[
      '<b>Dil Ucu Isınması:</b> "t-d-t-d-t-d" hızlıca söyle, sonra "prrr / trrr / drrr" ile nefes basıncını artır.',
      '<b>Kural:</b> Çift <b>rr</b> (<i>perro, carro</i>) ve kelime başı <b>r</b> (<i>rojo, rápido, rosa</i>) daima güçlü yuvarlanır!',
      '<b>Minimal Çiftler:</b> <i>pero / perro, caro / carro, cero / cerro</i>.'
     ],
     drills:[
      {t:'El perro rojo corre muy rápido por la carretera.',tr:'Güçlü rr ve kelime başı r çalışması.'},
      {t:'Pero quiero comprar un carro caro para viajar.',tr:'Tek r vs. çift rr geçişi.'}
     ],
     twisters:[
      'Erre con erre cigarro, erre con erre barril. Rápido corren los carros cargados de azúcar al ferrocarril.',
      'Tres tristes tigres tragaban trigo en un trigal.'
     ],
     quiz:[['mc','Hangi konumda tek «r» güçlü çift «rr» gibi yuvarlanır?',['Kelime başında (ör. rojo, rápido)','Kelime sonunda','İki ünlü arasında','Hiçbir zaman'],0,'Kelime başındaki r (ve l/n/s sonrası r) güçlü yuvarlanır.']]
    },
    {id:'es-special',n:3,lv:'A1–B2',title:'Ñ, J/G, C/Z y B/V',tr:'İspanyolcanın karakteristik ünsüzleri',
     goal:'ñ (/ɲ/), boğazdan j (/x/), b/v yumuşaması ve c/z okunuşunu ustalaştırmak.',
     steps:[
      '<b>Ñ (/ɲ/):</b> <i>mañana, niño, sueño, España</i> — yumuşak ny.',
      '<b>J ve G (+e/i) = /x/:</b> Güçlü h sesi: <i>joven, jugar, gente, girasol</i>.',
      '<b>B ve V aynıdır!</b> İspanyolcada b ve v aynı sesle okunur: kelime başında net /b/, ünlüler arasında iki dudak tam kapanmadan yumuşak /β/: <i>vaca, beber, vivir</i>.'
     ],
     drills:[
      {t:'El niño español sueña con viajar mañana a Málaga.',tr:'ñ ve j çalışması.'},
      {t:'Vivimos bien y bebemos agua fresca en verano.',tr:'b/v doğal İspanyolca diksiyonu.'}
     ],
     twisters:[
      'Juan tuvo un tubo, y el tubo que tuvo se le rompió.',
      'Pepe Peña pela papa, pica piña, pita un pito.'
     ],
     quiz:[['mc','İspanyolcada «b» ve «v» harflerinin telaffuzu nasıldır?',['Aynı sesle okunurlar (çift dudak b/β)','v her zaman f okunur','b hiç okunmaz','v İngilizce w gibi okunur'],0,'İspanyolcada b ve v aynı ses değerine sahiptir.']]
    },
    {id:'es-twisters',n:4,lv:'A2–C2',title:'Trabalenguas (İspanyolca Tekerlemeler)',tr:'Hız, netlik ve ritim için klasik trabalenguas',
     goal:'Ünlü-ünsüz netliğini koruyarak akıcı hız kazanmak.',
     steps:[
      '<b>3 Aşama:</b> Önce 0.75× yavaş ve net, sonra 1.0× normal, son olarak 1.2× hızlı dene!'
     ],
     drills:[
      {t:'El cielo está enladrillado, ¿quién lo desenladrillará?',tr:'l, d ve r geçişleri.'}
     ],
     twisters:[
      'Tres tristes tigres tragaban trigo en un trigal.',
      'Cuando cuentes cuentos, cuenta cuántos cuentos cuentas.',
      'Pancha plancha con cuatro planchas. ¿Con cuántas planchas plancha Pancha?'
     ],
     quiz:[['mc','İspanyolca tekerlemelere ne denir?',['Trabalenguas','Refranes','Acentos','Sílabas'],0,'Trabalenguas = dili dolayan (tekerleme).']]
    },
    {id:'es-stage',n:5,lv:'B1–C2',title:'Acento, Entonación y Oratoria',tr:'Vurgu kuralları (tilde) ve etkileyici İspanyolca konuşma',
     goal:'Yazılı vurgu işaretini (á, é, í, ó, ú) her zaman doğru heceye basarak okumak.',
     steps:[
      '<b>Vurgu Kuralı:</b> Ünlü, n veya s ile biten kelimeler sondan bir önceki hecede vurgulanır (<i>ca-sa, ha-blan</i>); diğer ünsüzlerde son hecede (<i>ha-blar, ciu-dad</i>). İstisna varsa üstünde <b>tilde</b> vardır (<i>música, canción, café</i>)!',
      '<b>Canlı Başlangıç:</b> Soru (¿…?) ve ünlem (¡…!) işaretleri baştan haber verir — sesini daha ilk heceden ona göre kur!'
     ],
     drills:[
      {t:'¡Buenos días a todos! // Hoy quiero compartir una historia // que os va a sorprender.',tr:'Enerjik açılış ve duraklama.'}
     ],
     twisters:[
      'El rey de Constantinopla se quiere desconstantinopolizar.'
     ],
     quiz:[['mc','İspanyolcada «canción» kelimesinde vurgu neden son hecededir?',['Üzerinde yazılı vurgu işareti (tilde ó) vardır','n ile bittiği için normaldir','Her zaman son hece vurgulanır','c harfi yüzünden'],0,'Tilde (´) her zaman ana vurguyu gösterir.']]
    }
   ]
  },

  tr:{
   lang:'tr',tts:'tr-TR',title:'Turkish Diction & Speech Lab (Diksiyon)',
   subtitle:'Clear Istanbul Turkish pronunciation & diction for learners (explained in English) + classic Turkish tekerlemeler & YouTube resources.',
   youtube:[
    {title:'Turkish Pronunciation & Diction for Beginners',desc:'Master ı, ö, ü, ğ, ç, ş and natural Istanbul Turkish rhythm.',q:'Turkish pronunciation diction lesson for foreigners'},
    {title:'TRT & Profesyonel Türkçe Diksiyon Dersleri',desc:'Native Turkish diction masters: breathing, articulation, and tekerlemeler.',q:'Türkçe diksiyon dersleri nefes artikülasyon tekerleme'},
    {title:'Easy Turkish – Natural Spoken Istanbul Turkish',desc:'Hear authentic everyday speech, intonation, and polite expressions.',q:'Easy Turkish natural pronunciation Istanbul'}
   ],
   lessons:[
    {id:'tr-breath',n:1,lv:'A1–C2',title:'Breathing, Posture & the 8 Turkish Vowels',tr:'Diaphragm breathing & crystal-clear Turkish vowel pairs (a/e, ı/i, o/ö, u/ü)',
     goal:'Support your voice from the diaphragm and cleanly separate all 8 Turkish vowels — especially ı, ö, and ü.',
     steps:[
      '<b>4-4-6 Diaphragm Breath:</b> Inhale deeply through the nose for 4 seconds (belly expands, shoulders stay relaxed), hold 4 seconds, exhale smoothly on "sssss" for 6 seconds.',
      '<b>Vowel Pair Drill:</b> Practice front vs. back pairs slowly in front of a mirror: <i>a – e, ı – i, o – ö, u – ü</i>.',
      '<b>Dotless «ı» Secret:</b> Say "oo" (u), then pull your lips back into a wide smile WITHOUT moving your tongue — that is Turkish <b>ı</b> (<i>ılık, kız, kapı</i>)!'
     ],
     drills:[
      {t:'Ilık su, üzüm ve süt çok güzel.',tr:'Practice ı, ü, ö, and u in one clean sentence.'},
      {t:'Dört gözle güzel günleri bekliyoruz.',tr:'Rounded front vowels ö and ü.'}
     ],
     twisters:[
      'Üç tunç tas has kayısı hoşafı.',
      'Bu yoğurdu sarımsaklasak da mı saklasak, sarımsaklamasak da mı saklasak?'
     ],
     quiz:[['mc','How do you produce Turkish dotless «ı» (/ɯ/)?',['Keep tongue back as for "u" and unround/spread the lips','Round lips tightly','Say English "eye"','Press tongue to upper teeth'],0,'Back tongue position + unrounded spread lips = ı.']]
    },
    {id:'tr-traps',n:2,lv:'A1–B2',title:'Yumuşak G (ğ), C/Ç/Ş & Clear Consonants',tr:'Mastering ğ vowel lengthening, c=/dʒ/, ç=/tʃ/, ş=/ʃ/ and light tapped r',
     goal:'Sound natural in Istanbul Turkish by handling ğ smoothly and keeping c, ç, ş, and r crisp.',
     steps:[
      '<b>ğ (Yumuşak G):</b> NEVER pronounce a hard English "g"! After a/ı/o/u, it lengthens the vowel: <i>dağ (/daː/), yağmur (/jaːmur/), öğretmen (/øːretmen/)</i>. Between front vowels, it glides softly like a light "y": <i>diğer</i>.',
      '<b>c vs. ç:</b> <b>c</b> = "j" in <i>jam</i> (<i>can, cam, cuma</i>); <b>ç</b> = "ch" in <i>chair</i> (<i>çay, çocuk, çiçek</i>).',
      '<b>Light Tapped R:</b> Tap the tongue tip once lightly (<i>merhaba, araba</i>), never the heavy English bunched R.'
     ],
     drills:[
      {t:'Yağmurlu bir günde dağdaki ağaçların altında çay içtik.',tr:'Smooth ğ lengthening + ç clarity.'},
      {t:'Cuma günü çocuklar bahçede çiçek topladı.',tr:'c (/dʒ/) vs. ç (/tʃ/) contrast.'}
     ],
     twisters:[
      'Şu köşe yaz köşesi, şu köşe kış köşesi, ortada su şişesi.',
      'Kartal kalkar, dal sarkar; dal sarkar, kartal kalkar.'
     ],
     quiz:[['mc','How is «dağ» (mountain) pronounced in standard Istanbul Turkish?',['With a long vowel /daː/ (silent ğ)','With a hard /g/ like "dag"','Like "daj"','With a rolled r'],0,'ğ lengthens the preceding vowel smoothly.']]
    },
    {id:'tr-stress',n:3,lv:'A2–C1',title:'Word Stress, Spoken Contractions & Intonation',tr:'Where Turkish stress falls & how Istanbul Turkish flows naturally',
     goal:'Place stress naturally on final syllables (and recognize key exceptions like place names and negative verbs!).',
     steps:[
      '<b>Default Final Stress:</b> Most Turkish words stress the LAST syllable, and stress shifts right as you add suffixes: <i>o-<b>KUL</b> → o-kul-<b>DA</b> → o-kul-da-<b>YIM</b></i>.',
      '<b>Key Exceptions:</b> Place names often stress earlier (<i><b>AN</b>-ka-ra, İs-<b>TAN</b>-bul, <b>İZ</b>-mir</i>), and negative <b>-me/-ma</b> pushes stress to the syllable BEFORE it (<i><b>GEL</b>-me-dim</i>)!',
      '<b>Written vs. Spoken Istanbul Diction:</b> In formal diction, pronounce every syllable clearly (<i>geliyorum, yapacağım</i>); in casual speech, you will hear <i>geliyom / yapıcam</i> — learn to understand both and speak cleanly!'
     ],
     drills:[
      {t:'Ankara’dan İstanbul’a sabah treniyle geliyorum.',tr:'Place-name stress + clear -iyorum.'},
      {t:'Anlamadım — lütfen biraz daha yavaş konuşur musunuz?',tr:'Polite rising intonation + negative stress.'}
     ],
     twisters:[
      'Dal sarkar kartal kalkar, kartal kalkar dal sarkar.',
      'Bir berber bir berbere: "Bre berber, gel beraber bir berber dükkânı açalım" demiş.'
     ],
     quiz:[['mc','In Turkish negative verbs like «gelmedim» (I didn’t come), where does the stress fall?',['On the syllable just BEFORE -me/-ma (GEL-me-dim)','Always on the very last syllable','There is no stress','On -dim'],0,'Negative -me/-ma is unstressable and throws stress onto the preceding syllable!']]
    },
    {id:'tr-twisters',n:4,lv:'A2–C2',title:'Turkish Tekerlemeler (Tongue Twister Gym)',tr:'Classic Turkish diction tekerlemeler at 3 speeds',
     goal:'Build jaw, lip, and tongue agility using Turkey’s most famous diction training twisters.',
     steps:[
      '<b>Round 1 (0.75× Slow):</b> Listen first, exaggerate every vowel and consonant cleanly.',
      '<b>Round 2 (1.0× Normal):</b> Speak into the microphone and check your clarity score.',
      '<b>Round 3 (1.2× Fast):</b> Keep rhythm steady without swallowing endings!'
     ],
     drills:[
      {t:'Al bu takatukaları takatukacıya takatukalatmaya götür.',tr:'Classic Turkish /t/ and /k/ agility drill.'}
     ],
     twisters:[
      'Şu köşe yaz köşesi, şu köşe kış köşesi, ortada su şişesi.',
      'Bir berber bir berbere gel beraber bir berber dükkânı açalım demiş.',
      'Adem madene gitmiş, Adem madende badem yemiş.'
     ],
     quiz:[['mc','What is the Turkish word for a diction tongue twister?',['Tekerleme','Atasözü','Deyim','Masal'],0,'Tekerleme = tongue twister (central tool of Turkish diction training!).']]
    },
    {id:'tr-stage',n:5,lv:'B1–C2',title:'Expressive Reading & Polite Turkish Delivery',tr:'Pausing, warmth, and cultural tone in Turkish speech',
     goal:'Deliver presentations, stories, and polite conversations in Turkish with natural warmth and crisp articulation.',
     steps:[
      '<b>Warmth & Politeness:</b> Turkish communication values warm opening/closing intonation — smile slightly as you say <i>Merhaba, Kolay gelsin, Hoş geldiniz, Elinize sağlık</i>!',
      '<b>Pause Control:</b> Pause 1 second at every // mark and keep vocal energy through the final verb (which comes at the END of Turkish sentences!).'
     ],
     drills:[
      {t:'Herkese merhaba! // Bugün sizinle Türkçe öğrenirken diksiyonun neden önemli olduğunu paylaşacağım.',tr:'Clear presentation opening — keep energy through the final verb!'}
     ],
     twisters:[
      'Pireli peyniri perhizli pireler tepelerse, pireli peynirler de pır pır pervaz ederler.'
     ],
     quiz:[['mc','Why is breath support especially important at the end of a Turkish sentence?',['Because the main verb (with tense and person!) comes at the very end','Because Turkish has no verbs','Because sentences have only one word','Because vowels are silent'],0,'Turkish is SOV — the verb at the end carries the core meaning, so never drop your voice before finishing it!']]
    }
   ]
  }
 };
});
