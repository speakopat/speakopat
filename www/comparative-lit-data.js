(function(root){
'use strict';

const MODULES=[
{
 id:'intro-bassnett',
 week:'Week 1',
 tag:'Theory & Method',
 title:'Introduction to Comparative Literature',
 trTitle:'Karşılaştırmalı Edebiyata Giriş (Susan Bassnett)',
 period:'19th–21st Century Literary Criticism',
 periodFeatures:[
  '19. yüzyıl ulus-devlet yükselişi ve karşılaştırmalı bilim yöntemlerinin (anatomi, dilbilim) edebiyata uyarlanması.',
  '20. yüzyıl ortasında Batı merkezli evrenselcilik krizi; Yapısalcılık, Feminizm, Postkolonyalizm ve Kültürel Çalışmaların yükselişi.',
  'Sömürgecilik sonrası dönemde (Asya, Afrika, Latin Amerika) kültürel özerklik ve yatay (eşit) karşılaştırma arayışı.',
  'Çeviri Çalışmalarının (Translation Studies) durağan kanondan dinamik kültürel sistemlere geçişi tetiklemesi.'
 ],
 overview:'Susan Bassnett’in "Comparative Literature: A Critical Introduction" (Giriş ve 1. Bölüm) eseri, karşılaştırmalı edebiyatın ulusal ve dilsel sınırları aşarak kültürler arası metin ilişkilerini, etkileşim, alımlama (reception) ve çeviri bağlamında nasıl incelediğini anlatır.',
 works:[
  {
   title:'Comparative Literature: A Critical Introduction (Intro & Ch. 1)',
   author:'Susan Bassnett',
   year:'1993',
   genre:'Literary Theory / Disciplinary History',
   summary:'Bassnett disiplinin 1816’daki ilk kullanımından ("Cours de littérature comparée") günümüze uzanan evrimini inceler. Philarète Chasles’in (1835) uluslar arası fikir alışverişi ve "etki" (influence) vizyonunu, Benedetto Croce’nin disiplini yalnızca edebiyat tarihi sayan eleştirisini ve Wellek & Warren’ın (1949) edebiyatı tek bir insanlık ifadesi gören yaklaşımını tartışır. 19. yüzyılda edebiyatın ulus-inşasında nasıl araçsallaştırıldığını (Çek uyanışı ve Josef Jungmann’ın çevirileri, Hanka’nın sahte elyazmaları, Lönnrot’un Kalevala’sı, Macpherson’ın 1760’lardaki sahte Gal destanı Ossian) gösterir. Ayrıca imparatorluğun edebiyatı kültürel tahakküm için nasıl kullandığını (Macaulay’nin 1835’te Doğu/Arap eserlerini küçümsemesi, Shakespeare’in İngiliz üstünlüğünün simgesi olarak ihracı) ve Nehru’nun "İki İngiltere" (Two Englands) vurgusuyla sömürgeci söylemin çelişkilerini ortaya koyar.',
   themes:['Cross-cultural intertextuality','Nationalism & canon formation','Eurocentrism & cultural imperialism','Decolonization & horizontal comparison','Translation as a dynamic cultural force (Even-Zohar, Toury)'],
   keyPoints:[
    '1816: "Cours de littérature comparée" teriminin ilk kullanımı.',
    '1835: Philarète Chasles — karşılıklı "etki" (influence) ve ulusal "ruh" (spirit); aynı yıl Macaulay’nin sömürgeci eğitim tutanağı.',
    'Sahte/inşa edilmiş ulusal miraslar: Ossian (Macpherson, 1760s), Kalevala (Lönnrot), Çek elyazmaları (Hanka).',
    'Batı’da kriz: Evrenselcilik çökerken Asya/Afrika/Latin Amerika’da (Majumdar, Devy) postkolonyal özerklik aracı olarak güçlenir.',
    'Çeviri Çalışmaları (Even-Zohar, Toury): Karşılaştırmalı edebiyatı durağan kanondan dinamik kültürel sistemlere taşır.'
   ]
  }
 ],
 compareCols:['Critical Lens','What to Look For in Comparative Texts','Key Question'],
 compareRows:[
  ['Postcolonial Theory','Colonial power dynamics, hybridity, resistance, "writing back"','Who speaks, and how is the "Other" represented?'],
  ['Feminist Theory','Gender roles, voice, patriarchy, female agency','How are women positioned (temptation, redemption, silence, resistance)?'],
  ['Psychoanalytic Theory','Desires, unconscious drives, trauma, identity formation','What is repressed, and how does it return?'],
  ['Marxist Theory','Class struggle, ideology, labor, material conditions','How do economic structures shape the character’s alienation?'],
  ['Structuralist / Poststructuralist','Language systems, binaries, instability of meaning','How do binary oppositions collapse or reverse?'],
  ['Cultural Studies','Power, race, history, popular culture, ideology','How do texts circulate and shape collective memory?']
 ],
 similarities:[
  'Karşılaştırmalı analiz iki metni yalnızca özetlemek değildir; yapı, tema, estetik tercih, ideoloji ve kültürel varsayımları kuram köprüsüyle karşılaştırır.',
  'Farklı kültürlerden aynı temayı işleyen, birbirini etkileyen (örn. Odyssey & Walcott’un Omeros’u) veya aynı tarihsel olaya (örn. sömürgecilik) yanıt veren metinler verimli karşılaştırma sunar.'
 ],
 differences:[
  '19. yüzyıl karşılaştırmalı edebiyatı Avrupa-merkezci ve hiyerarşik ("kim daha üstün?") iken, modern karşılaştırmalı edebiyat yatay, eşitlikçi, melezlik ve güç ilişkilerine odaklıdır.',
  'Wellek & Warren’ın evrensel insanlık vurgusu, postkolonyal ve feminist kuramların yerel/tarihsel özgüllük vurgusuyla çatışır.'
 ],
 studyNotes:[
  'Sınavda karşılaştırmalı kompozisyon yapısı: (1) Giriş: Karşılaştırmalı soru + kuramsal mercek, (2) Bağlam: Eserler ve dönemleri, (3) Kuramsal Çerçeve, (4) Tematik/Biçimsel Karşılaştırma (özet yapma, birbirini nasıl aydınlattığını göster!), (5) Sonuç: Karşılaştırma her iki kültür hakkında ne ortaya koydu?',
  'Temel tartışma sorusu: "Edebiyat gerçekten evrensel olabilir mi?" — Bassnett’e göre evrensellik iddiası çoğu zaman Avrupa-merkezci normları gizler.'
 ]
},

{
 id:'theory-translation',
 week:'Week 2',
 tag:'Theory & Translation',
 title:'Theory, Translation, and World Literature',
 trTitle:'Kuram, Çeviri ve Dünya Edebiyatı (Damrosch, Apter, Benjamin)',
 period:'20th–21st Century Translation & World Literature Theory',
 periodFeatures:[
  'Goethe’nin "Weltliteratur" (Dünya Edebiyatı) kavramının küreselleşme çağında yeniden tanımlanması.',
  'Çevirinin ikincil veya "kayıp" bir kopya değil, metne "sonraki yaşam" (afterlife) kazandıran yaratıcı ve politik bir alan olarak görülmesi.',
  'Küresel dolaşım ile dilsel/kültürel "çevrilemezlik" (untranslatability) arasındaki gerilim.'
 ],
 overview:'İkinci hafta üç temel kuramcıyı bir araya getirir: David Damrosch dünya edebiyatını bir dolaşım ve okuma biçimi olarak tanımlar; Walter Benjamin çevirmenin görevini "saf dil" ve metnin "sonraki yaşamı" üzerinden açıklar; Emily Apter ise çeviri kuşağı ve "çevrilemezlik" kavramlarıyla küresel homojenleşmeye karşı çıkar.',
 works:[
  {
   title:'What Is World Literature?',
   author:'David Damrosch',
   year:'2003',
   genre:'World Literature Theory',
   summary:'Damrosch dünya edebiyatının sonsuz bir "en iyi kitaplar kanonu" olmadığını savunur. Ona göre dünya edebiyatı bir dolaşım ve okuma biçimidir (mode of circulation and of reading). Bir eser kendi köken kültürünün ötesine geçip başka bir kültürde etkin biçimde okunduğunda dünya edebiyatına girer. Bu süreçte "eliptik kırılma" (elliptical refraction) yaşanır: metin hem kaynak kültürün hem de alıcı kültürün odakları arasında yeni anlamlar kazanır. Damrosch’un ünlü formülü: "Dünya edebiyatı, çeviride kazanan yazındır" (writing that gains in translation).',
   themes:['Mode of circulation and reading','Elliptical refraction of national literatures','Gains in translation','Canon vs. dynamic network'],
   keyPoints:[
    'Dünya edebiyatı sabit bir eser listesi değil, sınırları aşan bir dolaşım ve okuma pratiğidir.',
    'Eliptik kırılma: Kaynak kültür ve hedef kültür olmak üzere iki odak arasında şekillenen okuma.',
    'Çeviride kayıp değil kazanç: Çeviri yoluyla yeni bağlamlarda zenginleşen metinler.'
   ]
  },
  {
   title:'The Task of the Translator (Die Aufgabe des Übersetzers)',
   author:'Walter Benjamin',
   year:'1923',
   genre:'Philosophy of Language / Translation Theory',
   summary:'Benjamin’e göre çevirinin amacı yalnızca bilgi/mesaj aktarmak değildir; kötü çeviri önemsiz içeriğin yanlış aktarımıdır. Çeviri, özgün metnin "sonraki yaşamını" (Überleben / Fortleben — afterlife) sağlar. Tüm diller akrabadır ve tek tek dillerin birleşerek işaret ettiği "saf dil" (reine Sprache) vardır. Benjamin’in ünlü "kırık vazo" metaforunda çeviri, özgün metnin birebir kopyası değil, onunla kenarlarından birleşip daha büyük bir kabı tamamlayan bir parçadır. Sadakat (fidelity) ile özgürlük (freedom) arasındaki gerilimde kelimesi kelimesine sözdizimsel yakınlık, yüzeysel anlam aktarımı yerine dillerin özünü açığa çıkarır.',
   themes:['Afterlife (Überleben / Fortleben)','Pure language (reine Sprache)','Broken vessel metaphor','Fidelity vs. freedom','Aufgabe (task / surrender)'],
   keyPoints:[
    'Çeviri okur için değil, metnin tarihsel "sonraki yaşamı" (afterlife) içindir.',
    'Kırık vazo (broken vessel): Özgün metin ve çeviri, daha büyük bir "saf dil"in birbirini tamamlayan parçalarıdır.',
    'Almanca "Aufgabe" hem "görev" hem de "teslimiyet/vazgeçiş" anlamına gelir.'
   ]
  },
  {
   title:'The Translation Zone: A New Comparative Literature',
   author:'Emily Apter',
   year:'2006',
   genre:'Comparative Literature / Translation Theory',
   summary:'Apter, karşılaştırmalı edebiyatı ulus-merkezli modellerden kurtarıp "çeviri kuşağı" (translation zone) ekseninde yeniden kurar. Çeviri hem kültürler arası köprü hem de politik çatışma, savaş ve sansür alanıdır. Apter’ın temel paradoksu: "Hiçbir şey çevrilemez değildir / Her şey çevrilemezdir." Özellikle "çevrilemezlik" (untranslatability) kavramı, küresel İngilizcenin her kültürü kolayca tüketip tek tipleştirmesine karşı direnç noktasıdır.',
   themes:['Translation zone','Untranslatability','Linguistic borders & politics','Critique of global English homogenization'],
   keyPoints:[
    'Çeviri nötr bir köprü değil; politik, ideolojik ve estetik gerilimlerin yaşandığı bir "kuşak"tır (zone).',
    'Çevrilemezlik (untranslatability): Kültürel ve felsefi kavramların tek tipleşmeye karşı direnci.',
    'Damrosch’un kolay dolaşım iyimserliğine karşı dilsel sürtünme ve farkındalık vurgusu.'
   ]
  }
 ],
 compareCols:['Dimension','David Damrosch','Walter Benjamin','Emily Apter'],
 compareRows:[
  ['Core Concept','World Literature as circulation & elliptical refraction','Afterlife (Überleben) & Pure Language (reine Sprache)','Translation Zone & Untranslatability'],
  ['View of Translation','Writing that gains in translation','Completes original like shards of a broken vessel','Site of both connection and political/linguistic friction'],
  ['Main Concern','How texts travel and mean differently across cultures','Metaphysical kinship of languages beyond mere message','Resisting global cultural flattening & monolingualism']
 ],
 similarities:[
  'Üç kuramcı da çeviriyi ikincil veya mekanik bir aktarım olarak görmez; karşılaştırmalı edebiyatın merkezine yerleştirir.',
  'Üçü de tek bir ulusal edebiyat sınırının metinlerin anlamını açıklamakta yetersiz kaldığını vurgular.'
 ],
 differences:[
  'Damrosch çevirinin metni küresel dolaşımda nasıl zenginleştirdiğine odaklanırken, Apter çevirideki direnç, kopuş ve "çevrilemezlik" alanlarına dikkat çeker.',
  'Benjamin felsefi/mesiyanik bir dil kuramı ("saf dil") kurarken, Damrosch ve Apter modern karşılaştırmalı edebiyat ve küresel kültür siyaseti üzerinden konuşur.'
 ],
 studyNotes:[
  'Sınavda sık sorulan 3 kavramı mutlaka ayırt et: Damrosch = "elliptical refraction" & "gains in translation"; Benjamin = "afterlife (Überleben)" & "broken vessel / pure language"; Apter = "translation zone" & "untranslatability".',
  'Bu kuramları dersin eserlerine bağlayabilirsin: örn. Goethe’nin Hâfız’ı çeviri yoluyla okuyup "West-östlicher Divan"ı yazması (Damrosch’un eliptik kırılması) veya Césaire’in "A Tempest"te "Uhuru!" kelimesini çevirmeden bırakması (Apter’ın çevrilemezliği!).'
 ]
},

{
 id:'epics',
 week:'Week 3',
 tag:'Comparative Epics',
 title:'Classical Epics & The Epic Hero: The Odyssey, Beowulf, Paradise Lost',
 trTitle:'Klasik Epikler ve Epik Kahraman: Zaman ve Kültürler Ötesi Destan',
 period:'8th c. BCE (Ancient Greece) → c. 700–750 CE (Anglo-Saxon) → 1667/1674 (English Renaissance / Restoration)',
 periodFeatures:[
  'Antik Yunan (MÖ 8. yy): Sözlü ozanlık geleneği (aoidoi), çok tanrılı kozmos, daktilik heksametre, "nostos" (eve dönüş), "xenia" (konukseverlik) ve "metis" (kurnaz zekâ).',
  'Erken Orta Çağ / Anglo-Sakson (MS 700–750; elyazması ~1000): Cermen savaşçı kodu (comitatus: bey-savaşçı sadakati, armağan alışverişi, şöhret/wyrd) ile Hristiyan anlatıcı çerçevesinin katmanlı birleşimi; aliterasyonlu dize.',
  '17. Yüzyıl İngiltere (1667/1674): İngiliz İç Savaşı, I. Charles’ın idamı, Cumhuriyet ve Restorasyon; kör şair Milton’ın dikte ettirdiği, Homeros ve Vergilius’u Hristiyan kozmik tarihle dönüştüren bilinçli edebi destan (blank verse).'
 ],
 overview:'Yüzyıllar, diller, dinler ve kültürler ayrı olsa da bu üç eser "epik" (destan) türünün ortak uzlaşımlarını paylaşır ve dönüştürür: sözlü performanstan yazılı edebi taklide, savaşçı kahramandan topluluk koruyucusuna ve nihayet ahlaki/teolojik bir soruna (Şeytan) evrilen kahramanlık anlayışı.',
 works:[
  {
   title:'The Odyssey',
   author:'Homer (traditional attribution)',
   year:'c. late 8th / early 7th c. BCE',
   genre:'Oral-derived Heroic Epic (Dactylic Hexameter)',
   summary:'Truva Savaşı’ndan sonra İthaka’ya dönmeye çalışan Odysseus’un on yıllık yolculuğunu anlatır. Eser "in medias res" (olayların ortasında) başlar: (1) İthaka’da Telemakhos ve talipler, (2) Kalypso’nun adasında eve hasret Odysseus, (3) Phaiakialılara geçmiş maceralarını (Kiklop, Sirenler, Yeraltı) bizzat anlatması, (4) İthaka’ya dilenci kılığında dönüş, (5) Tanınma (recognition) ve "oikos"un (hane/aile düzeni) yeniden kurulması. Athena onu destekler, Poseidon engeller. Odysseus’un hedefi yeni bir imparatorluk kurmak değil, EVİNE (nostos) ve kimliğine kavuşmaktır.',
   themes:['Nostos (homecoming)','Metis (cunning intelligence vs. brute force)','Xenia (hospitality & its violation)','Oikos (household, family, inheritance)','Identity, disguise & storytelling'],
   keyPoints:[
    'Epithetler (kalıp sıfatlar): "resourceful Odysseus", "grey-eyed Athena", "rosy-fingered Dawn" — sözlü performans teknolojisidir.',
    'Akhilleus (savaş gücü ve şan) vs. Odysseus (zekâ, dayanıklılık, uyum sağlama).',
    'Epik benzetme (epic simile): Bireysel anı doğa, toplum veya savaşla genişleterek evrenselleştirir.'
   ]
  },
  {
   title:'Beowulf',
   author:'Anonymous (Cotton MS Vitellius A XV / Nowell Codex)',
   year:'c. 700–750 CE (MS c. 1000)',
   genre:'Old English Alliterative Epic',
   summary:'Üç büyük canavar karşılaşması etrafında şekillenen 3.000+ dizelik Eski İngilizce destan: (1) Genç Geat savaşçısı Beowulf, Danimarka’ya gidip Hrothgar’ın şölen salonu Heorot’a saldıran Grendel’i çıplak elle yener; (2) İntikam için saldıran Grendel’in Annesini bataklık gölünün dibinde öldürür; (3) Elli yıl sonra yaşlı kral Beowulf, halkını tehdit eden Ejderha ile dövüşür, onu öldürür ama ölümcül yara alır. Gençlik → Şöhret → Krallık → Ölüm → Bellek yayı çizilir. Canavarlar yalnızca fantezi değil, toplumsal düzene (Heorot = uygarlık, dayanışma, hikâye anlatımı, armağan ekonomisi) yönelik tehditlerdir.',
   themes:['Germanic heroic code (loyalty, gift-giving, fame)','Christian textual frame (Grendel as kin of Cain)','Social order (Heorot) vs. chaos (monsters)','Mortality, aging & fragility of community'],
   keyPoints:[
    'Geçiş dönemi destanı: Pagan Cermen savaşçı kültürü + Hristiyan anlatıcı bakışı.',
    'Grendel = topluluk salonuna saldırı; Grendel’in Annesi = kan davası/intikam döngüsü; Ejderha = krallığın güvenliği ve ölümlülük sınavı.',
    'Beowulf’un ölümü halkını savunmasız bırakır: Kahraman topluluktan büyüktür ama kahramanlığı topluluk ona muhtaç olduğu için anlamlıdır.'
   ]
  },
  {
   title:'Paradise Lost, Book I',
   author:'John Milton',
   year:'1667 (10 books) / 1674 (12 books)',
   genre:'Literary Christian Cosmic Epic (Blank Verse)',
   summary:'İngiliz dilinde Homeros ve Vergilius’la boy ölçüşecek büyük bir Hristiyan destanı yazmayı amaçlayan Milton, Cennet’teki isyanın hemen ardından ("in medias res") Cehennem’deki ateş gölünde uyanan Şeytan (Satan) ve düşmüş meleklerle başlar. Şeytan, Beelzebub’la yenilgiyi konuşur, boyun eğmeyi reddeder, düşmüş melekleri toplar (epik katalog), Pandemonium’u inşa eder ve gelecek strateji için meclis kurar. Milton klasik pagan İlham Perisi yerine "Göksel İlham Perisi"ni (Heavenly Muse) çağırır. Şeytan epik hitabet, cesaret ve liderlik gösterir; ama Tanrı’nın düşmanıdır — böylece Milton epik kahramanlığı ahlaki ve politik bir soruna dönüştürür.',
   themes:['Fall of humankind & divine providence','Liberty vs. rebellion & tyranny','Satan as problematic/antiheroic epic figure','Classical epic conventions Christianized'],
   keyPoints:[
    'Konu ulus değil tüm kozmostur: Cennet + Cehennem + Dünya + İnsanlık + Sonsuzluk.',
    'İngiliz İç Savaşı bağlamı: Otorite, itaat, özgürlük, isyan ve meşruiyet tartışmaları.',
    'Klasik epik retoriği (uzun nutuklar, düşmüş melekler kataloğu, epik benzetmeler) bir antagoniste (Şeytan) vererek kahramanlık dilini sorgulatır.'
   ]
  }
 ],
 compareCols:['Dimension','Odysseus (The Odyssey)','Beowulf (Beowulf)','Satan (Paradise Lost, Book I)'],
 compareRows:[
  ['World / Cosmos','Greek polytheistic','Germanic heroic + Christian frame','Christian monotheistic / cosmic'],
  ['Transmission & Verse','Oral-derived · Dactylic hexameter','Oral tradition in MS · Alliterative verse','Learned literary epic · Blank verse'],
  ['Main Quality','Cunning intelligence (metis) & endurance','Physical strength, courage, loyalty','Defiance & commanding rhetoric'],
  ['Main Goal','Return home (nostos) & restore oikos','Protect community & win lasting fame','Resist God & establish independence'],
  ['Relationship to Society','Restores place in Ithaca','Deeply tied to kingship & hall (Heorot)','Rejects established divine order'],
  ['Heroic Weakness','Pride, deception, curiosity','Pride & desire for glory','Excessive pride (hubris) & ambition'],
  ['Attitude to Death','Wants to survive and return home','Accepts death as price of heroic duty','Refuses submission; embraces eternal conflict'],
  ['Type of Heroism','Clever / adaptive hero','Warrior / protector hero','Rebellious / antiheroic antagonist']
 ],
 similarities:[
  'Üçü de yüce üslup (grand style), olağanüstü merkezi figür, doğaüstü güçler, resmî nutuklar ve bireysel eylemin toplumsal/kozmik sonuçlarını içerir.',
  'Üçü de "in medias res" veya katmanlı zaman kurgusu, epik benzetmeler, kataloglar/soy kütükleri ve kültürel bellek işlevi kullanır.'
 ],
 differences:[
  'Sözlü performanstan (Homeros) elyazması geçişine (Beowulf) ve tamamen bilinçli edebi taklide (Milton) doğru evrilir.',
  'Kahramanlık modeli "Savaşçı/Zeki Gezgin → Topluluk Koruyucusu → Ahlaki/Teolojik Sorun" hattında kökten dönüşür.',
  'Tanrısal yapı çok tanrılı müdahaleden (Athena/Poseidon) Cermen kader + Hristiyan çerçeveye, oradan tek tanrılı kozmik adalete (Milton) geçer.'
 ],
 studyNotes:[
  'Hocanın 10 Soruluk Epik Karşılaştırma Çerçevesini ezberle: (1) Kahraman kim? (2) Hangi topluluğu temsil eder? (3) Merkezi tehdit ne? (4) Doğaüstü otorite kim? (5) Nasıl aktarıldı? (6) Hangi şiir uzlaşımları var? (7) Hangi değerleri yüceltir? (8) Neden korkar? (9) Kahramana sonda ne olur? (10) Neyi öğretir veya sorgulatır?',
  'Kritik sınav sorusu: "Milton Şeytan’a neden bu kadar epik görkem verir?" — Okuru epik kahramanlık dilinin hem özgürleşme hem yıkıcı isyan için kullanılabileceğini sorgulamaya itmek için.'
 ]
},

{
 id:'metamorphosis',
 week:'Week 4',
 tag:'Myth to Modernity',
 title:'Metamorphosis and the Self: Ovid vs. Kafka',
 trTitle:'Dönüşüm ve Benlik: Mit’ten Moderniteye (Ovidius & Kafka)',
 period:'Augustan Rome (8 CE) vs. Early 20th-Century European Modernism (1915)',
 periodFeatures:[
  'Augustus Dönemi Roma (MS 8): Klasik mitoloji, kozmik düzen ve köken hikâyeleri (etiology), tanrıların aşk/öfke/ceza yoluyla doğayı şekillendirmesi, sürekli akış (mutabilitas).',
  'Erken 20. Yüzyıl Modernizmi (1915): Sanayi kapitalizmi, bürokratik yabancılaşma, aile içi ekonomik bağımlılık, Tanrı’nın ve anlamın yokluğu, absürt ve grotesk gerçekçilik.'
 ],
 overview:'Hem Ovidius’un "Metamorphoses" (1. Kitap) eseri hem de Franz Kafka’nın "The Metamorphosis" (Dönüşüm) novellası insan bedeninin başka bir biçime dönüşümünü merkezine alır; ancak Ovidius’ta dönüşüm kozmik ve mitsel bir açıklama iken, Kafka’da modern insanın kapitalizm ve aile baskısı altında yaşadığı ruhsal yabancılaşmanın somutlaşmış halidir.',
 works:[
  {
   title:'Metamorphoses (Book I)',
   author:'Ovid (Publius Ovidius Naso)',
   year:'8 CE',
   genre:'Classical Latin Mythological Narrative Poem (Hexameter)',
   summary:'"Ruhum beni yeni bedenlere dönüşen biçimleri anlatmaya itiyor" dizesiyle başlar. 1. Kitap Kaos’tan Kozmos’un yaratılışını, İnsanlığın Dört Çağını (Altın, Gümüş, Tunç, Demir), Lycaon’un kibri yüzünden kurda dönüştürülmesini, Büyük Tufan’ı, Deucalion ve Pyrrha’nın taşlardan insanlığı yeniden yaratmasını, Apollo’dan kaçan Daphne’nin defne ağacına dönüşümünü ve Zeus’un Io’yu ineğe çevirmesini anlatır. Dönüşüm (metamorphosis), evrenin değişmeyen yasasıdır: beden değişir ama öz/kimlik yeni bir doğa formunda sürer.',
   themes:['Cosmic order from Chaos','Divine power, desire & punishment','Etiology (explaining origins of nature)','Continuity of essence through physical change'],
   keyPoints:[
    'Dönüşümün nedeni dışsal ve tanrısaldır (ceza, merhamet, kaçış veya yaratılış).',
    'Daphne’nin defne ağacına dönüşmesi hem kurtuluş hem de sesin/insan bedeninin kaybıdır.',
    'Doğa ve insan arasında geçirgen, mitsel bir süreklilik vardır.'
   ]
  },
  {
   title:'The Metamorphosis (Die Verwandlung)',
   author:'Franz Kafka',
   year:'1915',
   genre:'Modernist Absurdist Novella',
   summary:'Gezgin satıcı Gregor Samsa bir sabah huzursuz düşlerden uyandığında kendini yatağında dev bir böceğe (Ungeziefer) dönüşmüş bulur. Kafka dönüşüme hiçbir mitsel, bilimsel ya da ahlaki açıklama getirmez. Gregor’un ilk kaygısı bedeni değil, treni kaçırmak ve ailesinin borçlarını ödeyememektir. Başlangıçta kız kardeşi Grete ona bakar, ancak zamanla aile Gregor’u ekonomik bir yük ve utanç kaynağı olarak görür. Babasının attığı elma sırtında iltihaplanır; sonunda Gregor odasında sessizce ölür ve ailesi rahatlayarak kıra gezmeye çıkar.',
   themes:['Capitalist & bureaucratic alienation','Loss of voice & dehumanization','Conditional family love / economic utility','Absurdity & unexplained existential crisis'],
   keyPoints:[
    'Açılış cümlesi dönüşümü sıradan bir gerçek gibi sunar (olağanüstü olanın sıradanlaştırılması).',
    'Gregor’un insan sesi kaybolur; konuşabildiğini sanır ama ailesi yalnızca böcek cızırtısı duyar — iletişimsizlik ve ötekileştirme.',
    'Dönüşüm aslında Gregor’un zaten "insanlık dışı" bir iş/aile sömürüsü içinde yaşadığının dışavurumudur.'
   ]
  }
 ],
 compareCols:['Dimension','Ovid: Metamorphoses (Book I)','Kafka: The Metamorphosis'],
 compareRows:[
  ['Era & Worldview','Classical Roman / Mythic cosmos','20th-c. Modernism / Secular absurdity'],
  ['Cause of Transformation','Divine intervention (wrath, desire, mercy, creation)','Unexplained, sudden, absurd — no gods, no reason'],
  ['Function of Change','Explains origins of natural world (etiology); cosmic continuity','Exposes inner alienation, economic exploitation & isolation'],
  ['Voice & Identity','Transformed figures become enduring symbols in nature (e.g. Daphne → laurel)','Gregor loses speech, human dignity, and family belonging'],
  ['Emotional Tone','Elevated, mythic, fluid, wondrous','Claustrophobic, bureaucratic, grotesque, tragicomic'],
  ['Ending / Resolution','Transformation integrates individual into natural/cosmic order','Gregor dies alone and discarded; family moves on relieved']
 ],
 similarities:[
  'Her iki metinde de bedensel dönüşüm, kimlik, benlik sınırları ve "insan olma" kavramını radikal biçimde sorgular.',
  'İkisinde de sesin kaybı (Daphne/Io’nun konuşamaması ve Gregor’un sesinin böcek cızırtısına dönüşmesi) öznelliğin kırılganlığını gösterir.'
 ],
 differences:[
  'Ovidius’ta dönüşüm evrenin büyülü ve anlamlı işleyişinin parçasıdır; Kafka’da ise anlamdan yoksun, soğuk modern dünyanın yabancılaşma metaforudur.',
  'Ovidius’un karakterleri doğaya açılarak sonsuzlaşırken, Kafka’nın Gregor’u dört duvar arasına (tek bir odaya) hapsolup silinir.'
 ],
 studyNotes:[
  'Kafka’nın "Ungeziefer" (haşarat/kurban edilmeye uygun olmayan kirli canlı) sözcüğü Gregor’un toplum dışına itilmişliğini vurgular.',
  'Önemli çapraz bağlantı: Kafka’nın Gregor Samsa’sı ile Camus’nün Meursault’su (The Stranger) arasındaki modernist yabancılaşma benzerliğini Modül 9’da ayrıntılı incele!'
 ]
},

{
 id:'faust',
 week:'Week 5',
 tag:'Renaissance vs. Romanticism',
 title:'The Afterlife and Allegory: Marlowe’s Doctor Faustus vs. Goethe’s Faust',
 trTitle:'Ölüm Sonrası ve Alegori: Marlowe’un Doctor Faustus’u vs. Goethe’nin Faust’u',
 period:'English Renaissance (c. 1592) vs. German Enlightenment & Romanticism (1808 / 1832)',
 periodFeatures:[
  'İngiliz Rönesansı / Elizabeth Dönemi (c. 1592): Hümanizm ile Protestan Hristiyan teolojisi arasındaki gerilim; Orta Çağ ahlak oyunlarının (morality play) alegorik yapısı (İyi/Kötü Melek, Yedi Ölümcül Günah); kibrin (hubris) kaçınılmaz cezası.',
  'Alman Aydınlanması & Romantizm (1808/1832): Akılcılığın sınırlarını aşan Romantik idealizm, panteist/evrenselci maneviyat, bireysel çaba (Streben) ve dinamik ahlaki düzen.'
 ],
 overview:'Her iki yazar da 16. yüzyıl Alman halk efsanesinden — tarihsel simyacı Johann Georg Faust (c. 1480–1540) ve 1587 tarihli Protestan uyarı kitabı "Historia von D. Johann Fausten" (Faustbuch) — beslenir. Ancak Marlowe bunu kibrin ve günahın trajedisine dönüştürürken, Goethe aynı miti insanın durmaksızın çabalamasıyla (Streben) kurtuluşa erdiği modern bir felsefi destana dönüştürür.',
 works:[
  {
   title:'The Tragical History of Doctor Faustus',
   author:'Christopher Marlowe',
   year:'c. 1592',
   genre:'Renaissance Tragic Morality Play (Blank Verse)',
   summary:'Tıp, hukuk, felsefe ve teoloji doktoru olan Faustus, insan bilgisinin sınırlarından tatmin olmaz ve büyüye (kara büyü) yönelir. Lucifer’in hizmetkârı Mephistophilis’i çağırır ve 24 yıllık sınırsız bilgi, güç ve haz karşılığında ruhunu kanıyla imzaladığı anlaşmayla şeytana satar. Ancak 24 yıl boyunca büyük bilgelikten çok kibirli gösteriler, şakalar ve duyusal zevklerle (Truvalı Helen’in hayali) oyalanır. Süre dolduğunda pişman olur ama çok geçtir; iblisler tarafından cehenneme sürüklenir.',
   themes:['Renaissance hubris (overreacher)','Sin, free will, late repentance & damnation','Humanism vs. Protestant theology','Knowledge as corrupting when tied to pride'],
   keyPoints:[
    'Faustus tipik bir Rönesans "overreacher"ıdır (insan sınırlarını aşmaya cüret eden figür).',
    'Mephistophilis acı çeken, trajik bir iblistir ("Why, this is hell, nor am I out of it").',
    'Kadın figürü (Truvalı Helen) duyusal yanılsama ve günaha çekici ayartma olarak sunulur.'
   ]
  },
  {
   title:'Faust (Part I & Part II)',
   author:'Johann Wolfgang von Goethe',
   year:'Part I: 1808 · Part II: 1832',
   genre:'Philosophical Drama / Romantic Epic Tragedy',
   summary:'"Gökte Öndeyiş"te Tanrı, Mephistopheles’in Faust’u sınamasına izin verir; çünkü insan çabaladıkça yanılır ama doğru yolu sezebilir. Kitabi bilgiden bunalan Faust, Mephistopheles’le bir bahse girer: eğer bir ana "Dur, ne güzelsin!" (Verweile doch, du bist so schön!) deyip çabalamaktan vazgeçerse ruhunu kaybedecektir. I. Bölümde Gretchen trajedisi yaşanır; II. Bölümde Faust tarih, sanat (Helen) ve toplumsal üretim (denizden toprak kazanma) deneyimler. Sonunda insanlık yararına çalışırken ölür; melekler ruhunu kurtarır: "Kim durmaksızın çabalarsa, onu kurtarabiliriz" (Wer immer strebend sich bemüht, den können wir erlösen).',
   themes:['Streben (ceaseless spiritual striving)','Salvation through effort & grace','Nature as "the living garment of God"','Das Ewig-Weibliche (The Eternal Feminine) as redemption'],
   keyPoints:[
    'Goethe’nin panteist/evrenselci bakışı: Tanrı doğada içkindir; kötülük bile Tanrı’nın insanı sınayan büyük planına hizmet eder.',
    'Mephistopheles alaycı, zeki, felsefi bir "inkâr ruhu"dur — "hep kötüyü isteyip hep iyiyi yaratan güç".',
    'Kadın figürleri (Gretchen ve Helen) ayartma değil, lütuf ve "Ebedî Dişil" (das Ewig-Weibliche) yoluyla yücelme/kurtuluş simgesidir.'
   ]
  }
 ],
 compareCols:['Element','Marlowe’s Doctor Faustus (1592)','Goethe’s Faust (1808/1832)'],
 compareRows:[
  ['Period & Worldview','English Renaissance · Medieval-Christian (sin → damnation)','Enlightenment & Romanticism · Romantic-humanist (error → striving → redemption)'],
  ['Genre & Form','Tragic morality play · direct blank verse','Philosophical epic drama · lyrical, symbolic, shifting styles'],
  ['Faust’s Motivation','Pride, power, forbidden knowledge, sensual pleasure','Existential striving (Streben) for total experience & meaning'],
  ['The Devil','Mephistophilis: tormented tempter & instrument of damnation','Mephistopheles: witty, ironic servant of God’s larger plan'],
  ['View of Knowledge','Corrupting when pursued for pride beyond divine limits','Incomplete alone; true wisdom comes via experience & striving'],
  ['Treatment of Women','Temptation & sensual illusion (Helen of Troy)','Redemption & spiritual ideal (Gretchen; das Ewig-Weibliche)'],
  ['Outcome / Moral','Damned to Hell — "Don’t overreach; pride leads to ruin."','Saved by angels — "To err is human; to strive onward is divine."']
 ],
 similarities:[
  'Ortak kaynak: Tarihsel Dr. Johann Georg Faust (1480–1540) ve 1587 tarihli Alman "Faustbuch" (Historia von D. Johann Fausten).',
  'Her iki kahraman da akademik bilginin sınırlılığından bunalan, mutlak deneyim ve bilgelik peşindeki "overreacher" arketipidir.'
 ],
 differences:[
  'Marlowe’da sabit bir ahlaki düzen vardır: günah ve kibir kesin lanetlenmeyle biter. Goethe’de dinamik bir ahlaki düzen vardır: hata yapmak insanidir, durmaksızın çabalamak kutsaldır.',
  'Marlowe’da anlaşma kesin bir 24 yıllık süredir; Goethe’de ise Faust’un "an’a teslim olup çabalamayı bırakması" şartına bağlı bir bahistir (wager).'
 ],
 studyNotes:[
  'Goethe’nin iki kilit alıntısını bil: (1) "Wer immer strebend sich bemüht, den können wir erlösen" ("Kim hep çabalayarak uğraşırsa, onu kurtarabiliriz"); (2) "Bilim ve sanata sahip olanın dini vardır; ikisine de sahip olmayan dine muhtaçtır."',
  'Kısa özet formülü: Marlowe = Rönesans Günah Trajedisi (Kibir → Cehennem); Goethe = Romantik Çaba Draması (Hata + Çaba → Kurtuluş).'
 ]
},

{
 id:'wordsworth-goethe',
 week:'Week 6',
 tag:'Romantic Poetry & Mysticism',
 title:'Longing & Transformation: Wordsworth’s "Tintern Abbey" vs. Goethe’s "The Holy Longing"',
 trTitle:'Özlem ve Dönüşüm: Wordsworth ve Goethe’de Romantik Maneviyat',
 period:'European Romanticism (1798 / 1819) & Cross-Cultural Mysticism (Sufism / Persian Poetry)',
 periodFeatures:[
  'İngiliz Romantizmi (1798, Lyrical Ballads): Neoklasik akılcılık ve yapay kurallara başkaldırı; sıradan yaşam, duygu, hayal gücü, çocukluk, bellek ve ahlaki/ruhsal öğretmen olarak Doğa.',
  'Alman Romantizmi / Weimar Klasisizmi & Doğu-Batı Etkileşimi (1819, West-östlicher Divan): Goethe’nin İranlı şair Hâfız’ı (1814 çevirisiyle) keşfi, Tasavvuf (Sufizm) motifleri (pervane ve mum, fenâ), "Sehnsucht" (kutsal özlem) ve "Stirb und werde!" (Öl ve ol!).'
 ],
 overview:'Her iki şiir de sıradan deneyimin ötesine geçip ruhsal dönüşüme ulaşmayı doğa imgeleri üzerinden işler. Ancak Wordsworth "Tintern Abbey"de doğa, bellek ve düşünme yoluyla kademeli, iyileştirici bir olgunlaşma sunarken; Goethe "Selige Sehnsucht"ta (Kutsal Özlem) alevin içine atılan kelebek/pervane simgesiyle eski benliğin sembolik ölümünü gerektiren radikal bir dönüşümü savunur.',
 works:[
  {
   title:'Lines Composed a Few Miles above Tintern Abbey',
   author:'William Wordsworth',
   year:'1798 (in Lyrical Ballads)',
   genre:'Meditative Romantic Lyric (Blank Verse)',
   summary:'Şair beş yıllık aranın ardından Galler’deki Wye Vadisi’ne kız kardeşi Dorothy ile döner. Başlıktaki yıkık manastır yerine doğal manzaranın zihin üzerindeki etkisine odaklanır. Şiir 5 aşamada ilerler: (1) Şimdiki manzara, (2) Şehir yaşamında doğa anılarının verdiği teselli, (3) Gençlikteki duyusal heyecandan olgun, düşünsel kavrayışa geçiş, (4) Doğa ve insan zihnini birbirine bağlayan yüce manevi varlığın (panteist sezgi) keşfi, (5) Dorothy’ye sesleniş ve doğanın onu da koruyacağına dair umut. Wordsworth’ün Preface to Lyrical Ballads ilkesi: Şiir "dinginlik içinde anımsanan güçlü duyguların kendiliğinden taşmasıdır" ("spontaneous overflow of powerful feelings... recollected in tranquillity").',
   themes:['Nature as moral guide & healer','Memory & reflection','Three stages of growth (childhood → youth → maturity)','Pantheistic spiritual unity','Continuity & address to Dorothy'],
   keyPoints:[
    '3 aşamalı gelişim: Duyusal/bedensel haz (çocukluk) → bellek ve teselli (gençlik) → "the still, sad music of humanity" ve ruhsal/ahlaki olgunluk.',
    'Ünlü dize: "A sense sublime / Of something far more deeply interfused... A motion and a spirit, that impels / All thinking things."',
    'Biçim: Uyaklı olmayan iambic pentameter (blank verse), konuşma diline yakın, meditatif ton.'
   ]
  },
  {
   title:'The Holy Longing (Selige Sehnsucht)',
   author:'Johann Wolfgang von Goethe',
   year:'1819 (in West-östlicher Divan)',
   genre:'Symbolic / Mystical Lyric (Regular Stanzas)',
   summary:'İranlı şair Hâfız’dan ve Tasavvuf geleneğinden (Rumi, Hallâc-ı Mansûr) esinlenen kısa, yoğun sembolik bir şiirdir. Şair yalnızca bilgelerin anlayabileceği bir sırrı söyler: "Yanarak ölmeyi arzulayan diri olanı överim." Karanlıkta yanan sessiz mum ışığına çekilen kelebek/pervane, mesafeden korkmaz, ışığa deli gibi uçar ve alevde yanıp yok olur. Şiir ünlü paradoksla biter: "Öl ve ol!" ("Stirb und werde!" / "to die and so to grow") deneyimini yaşamayan kişi, karanlık yeryüzünde yalnızca huzursuz bir misafirdir.',
   themes:['Sehnsucht (intense spiritual longing)','Stirb und werde! (Symbolic death & rebirth)','Butterfly/moth & flame symbolism','Sufi influence (Hafez, Rumi, fanāʾ)','Risk, sacrifice & self-transcendence'],
   keyPoints:[
    'Tasavvuf bağı: Fenâ (fanāʾ — egonun İlahi Aşk’ta yok olması), Hallâc-ı Mansûr ("Ana al-Haqq" — Ben Hakk’ım), Hâfız’ın mum ve pervane gazelleri.',
    'Kelebek (güzellik, metamorfoz, özgürlük) vs. Pervane/Güve (saplantı, karanlık, ölümcül çekim, hakikat özlemi).',
    'İkarus Miti ile fark: İkarus’un güneşe uçuşu kibir ve uyarıyı dinlememe yüzünden yıkımdır; Goethe’nin pervanesi ise yenilenmek için eski benliği bilinçli olarak feda eder.'
   ]
  }
 ],
 compareCols:['Dimension','Wordsworth: Tintern Abbey (1798)','Goethe: The Holy Longing (1819)'],
 compareRows:[
  ['Central Concern','Nature, memory, gradual moral & spiritual growth','Desire (Sehnsucht), self-surrender, radical transformation'],
  ['Role of Nature','Nurturing teacher, healer, emotional anchor (Wye Valley)','Concentrated mystical symbol (moth/butterfly & flame)'],
  ['Type of Transformation','Gradual, continuous (childhood → reflection → maturity)','Radical, paradoxical ("Die and become!" / Stirb und werde!)'],
  ['Memory vs. Longing','Memory preserves the past to comfort the present','Longing (Sehnsucht) propels the self beyond present limits'],
  ['Concept of Self','Deepened through reflection & harmony with nature','Must be symbolically annihilated/transcended for rebirth'],
  ['Risk & Tone','Reassuring, meditative, contemplative · Blank verse','Risky, intense, mystical, paradoxical · Short stanzas'],
  ['Philosophical Resonance','Romantic pantheism ("all is God" in nature)','Sufi mysticism (fanāʾ), Hafez, Rumi, Persian poetic tradition']
 ],
 similarities:[
  'İkisi de doğal imgeleri (Wye Vadisi vs. pervane ve alev) felsefi ve ruhsal hakikatleri ifade etmek için kullanır.',
  'İkisi de saf akılcılığı reddederek duygu, hayal gücü, içsel dönüşüm ve sıradan varoluşun ötesine geçme arzusunu yüceltir.'
 ],
 differences:[
  'Wordsworth süreklilik, uyum, bellek ve güven (healing) vurgular; Goethe ise kopuş, risk, fedakârlık ve sembolik ölümle yeniden doğuşu vurgular.',
  'Panteizm (Tanrı = evren, felsefi konum) ile Sufizm (İslam tasavvufu, egonun fenâ ile Hakk’a teslimi) birbirine benzese de aynı şey değildir.'
 ],
 studyNotes:[
  'Ders slaytındaki 4’lü mistik/romantik çizgiyi unutma: Hallâc-ı Mansûr (Ana al-Haqq) → Mevlânâ/Rumi (ilahi aşkta egonun erimesi) → Wordsworth (doğayla ruhsal birlik) → Goethe (alevde yanarak benliği aşma).',
  'İkarus Miti karşılaştırması sınavda harika bonus puan getirir: İkarus = aşırı hırsın cezası (cautionary tale); Goethe’nin pervanesi = ruhsal yenilenme için gerekli sembolik ölüm.'
 ]
},

{
 id:'empire-burden',
 week:'Week 7',
 tag:'Postcolonial Theory & Poetry',
 title:'Postcolonial Foundations & The Burden of Empire: McLeod, Kipling vs. Johnson',
 trTitle:'Postkolonyal Kuram ve İmparatorluğun Yükü: McLeod, Kipling vs. Johnson',
 period:'Late Victorian / US Imperialism (1899) & 20th-c. Postcolonial Theory (2000)',
 periodFeatures:[
  '1899 Filipinler-Amerika Savaşı ve Yüksek Emperyalizm: Batılı güçlerin sömürgeciliği "uygarlaştırma görevi" ve ahlaki fedakârlık olarak meşrulaştırması.',
  'Sömürge Karşıtı Direniş ve Karşı-Söylem (Counter-Discourse): Afrikalı Amerikalı aydınların dışarıdaki emperyalizm ile içerideki ırkçılık (Jim Crow yasaları) arasındaki bağı teşhir etmesi.',
  'Postkolonyal Kuram (Said, Fanon, Ashcroft/Griffiths/Tiffin, McLeod): "Commonwealth Edebiyatı"nın evrenselci varsayımlarından tarihsel, yerel ve söylemsel güç analizine geçiş.'
 ],
 overview:'Bu modül, John McLeod’un "Beginning Postcolonialism" (1. Bölüm) kuramsal çerçevesini Rudyard Kipling’in emperyalist şiiri "The White Man’s Burden" (Şubat 1899) ile Afrikalı Amerikalı papaz ve editör H. T. Johnson’ın sert yanıtı "The Black Man’s Burden" (Nisan 1899) üzerindeki somut karşılaştırmayla birleştirir.',
 works:[
  {
   title:'Beginning Postcolonialism — Chapter 1: From "Commonwealth" to "Postcolonial"',
   author:'John McLeod',
   year:'2000',
   genre:'Postcolonial Literary Theory',
   summary:'McLeod sömürgeciliği (colonialism) kapitalizm ve emperyalizmle birlikte açıklar: sömürgecilik yalnızca toprak değil; kaynak, ucuz emek ve pazar elde etmenin yerleşimci/yönetimsel biçimidir. "Postkolonyalizm" sadece "sömürgecilik sonrası dönem" değil; bağımsızlıktan sonra da süren maddi, ekonomik (neocolonialism) ve zihinsel ("colonising the mind") mirasları inceleyen eleştirel çerçevedir. McLeod 3 temel okuma stratejisi tanımlar: (1) Kanonik İngiliz metinlerini sömürgeci varsayımlar açısından yeniden okumak, (2) Sömürgeleştirilen öznelerin temsilini incelemek, (3) Merkeze geri yazmak ("writing back to the centre").',
   themes:['Colonialism, capitalism & imperialism','Commonwealth vs. Postcolonial literature','Colonial discourse & "colonising the mind"','Three postcolonial reading strategies','Neocolonialism & internal colonialism'],
   keyPoints:[
    'Temel kuramcılar: Edward Said (Orientalism — Batı’nın "Doğu"yu söylemsel inşası), Frantz Fanon (sömürgeciliğin psikolojik etkileri ve direniş), Ashcroft/Griffiths/Tiffin (The Empire Writes Back).',
    'Uyarı: "Post-" eki sömürgeciliğin tamamen bittiği yanılsamasını yaratabilir; yeni-sömürgecilik ve iç sömürgecilik sürer.'
   ]
  },
  {
   title:'The White Man’s Burden (The United States and the Philippine Islands)',
   author:'Rudyard Kipling',
   year:'February 1899',
   genre:'Imperialist Didactic Poem',
   summary:'İngiliz yazar Kipling, ABD’yi Filipinler’i ilhak ederek Britanya gibi imparatorluk "yükünü" üstlenmeye çağırır. Sömürgeciliği açlığı doyurma, hastalığı bitirme ve "barışın vahşi savaşları" (savage wars of peace) olarak kutsar; sömürgeleştirilen halkları ise "yarı şeytan, yarı çocuk" ("Half devil and half child") ve nankör ("sullen peoples") diye damgalar. Theodore Roosevelt şiiri "zayıf şiir ama yayılmacılık açısından iyi mantık" diye övmüştür.',
   themes:['Imperialism as moral duty / paternalism','Dehumanization ("half devil and half child")','Self-justifying colonial rhetoric','Masculinity & sacrifice of the colonizer'],
   keyPoints:[
    'Emperyalist tahakkümü çıkarcı sömürü değil, nankör halklara yapılan "ağır bir fedakârlık" gibi sunar.',
    'Sömürgeci söylemin (colonial discourse) ders kitabındaki en saf örneğidir.'
   ]
  },
  {
   title:'The Black Man’s Burden: A Response to Kipling',
   author:'H. T. Johnson',
   year:'April 1899',
   genre:'Anti-Imperialist Counter-Poem / Satire',
   summary:'Kipling’in şiirine iki ay sonra yazılan bu keskin yanıtta Johnson, emperyalizmin gerçek yükünü taşıyanın beyaz efendiler değil, ezilen siyahlar, yerliler ve esmer halklar olduğunu haykırır. ABD’nin Küba, Hawaii ve Filipinler’deki şiddetini kendi içindeki Jim Crow yasaları, gece yarısı linçleri ("fiendish midnight deed") ve Kızılderili katliamlarıyla ("sealed the Red Man’s problem") doğrudan bağlar. Şiir, ilahi adaletin savaş gemilerinden üstün olduğu uyarısıyla biter.',
   themes:['Counter-discourse / writing back','Linking overseas imperialism to domestic racism (Jim Crow)','Exposing colonial violence ("clubs and arrows" vs. "rifle’s smoke")','Moral & divine justice'],
   keyPoints:[
    'Kipling’in "Take up the White Man’s burden" nakaratını "Pile on the Black Man’s burden" diye tersine çevirir (parodic reversal).',
    'McLeod’un "internal colonialism" (iç sömürgecilik) ve "writing back" kavramlarının doğrudan örneğidir.'
   ]
  }
 ],
 compareCols:['Dimension','Kipling: The White Man’s Burden (Feb 1899)','Johnson: The Black Man’s Burden (Apr 1899)'],
 compareRows:[
  ['Speaker’s Position','British imperialist urging US empire','African-American clergyman exposing imperial hypocrisy'],
  ['Meaning of "Burden"','Noble, thankless civilizing mission of the colonizer','Crushing weight of violence, racism & oppression on the colonized'],
  ['Representation of Colonized','Infantilized & demonized ("half devil and half child")','Oppressed yet resilient ("His back is broad though sore")'],
  ['View of Military Force','"The savage wars of peace" (justified)','Asymmetric brutality (rifles & battleships vs. clubs & arrows)'],
  ['Moral Verdict','Peers will judge white manhood’s endurance','God Almighty’s fierce judgment will punish imperial crimes'],
  ['Postcolonial Strategy','Colonial discourse (Orientalist/paternalist binary)','Counter-discourse / "Writing back to the centre"']
 ],
 similarities:[
  'Her iki şiir de 1899 Filipinler-Amerika Savaşı bağlamında, aynı ritmik/nakarat yapısını kullanarak ABD’ye doğrudan seslenir.'
 ],
 differences:[
  'Kipling imparatorluğu ahlaki bir görev gibi maskeler; Johnson ise bu maskeyi düşürüp dış emperyalizm ile ABD içindeki Jim Crow ırkçılığını aynı şiddet sisteminin parçaları olarak teşhir eder.'
 ],
 studyNotes:[
  'McLeod’un 3 stratejisini ezberle: (1) Re-reading canonical texts, (2) Examining representation of colonized subjects, (3) Writing back to the centre.',
  'Johnson’ın şiirini hem "writing back" hem de "internal colonialism" (iç sömürgecilik: Kızılderililer + Jim Crow) örneği olarak kullan!'
 ]
},

{
 id:'tempest',
 week:'Weeks 9–10',
 tag:'Colonial Encounters',
 title:'Colonial Encounters: Shakespeare’s The Tempest vs. Aimé Césaire’s A Tempest',
 trTitle:'Kolonyal Karşılaşmalar: Shakespeare’in Fırtına’sı vs. Aimé Césaire’in Bir Fırtına’sı',
 period:'Jacobean England (1611) vs. Postcolonial Négritude / Decolonization Era (1969)',
 periodFeatures:[
  'Jacobean Dönemi (1611): Yeni Dünya keşifleri, Bermuda gemi kazası anlatıları, Avrupa’nın "uygarlık vs. vahşilik" (Montaigne’in "Of Cannibals" denemesi) tartışmaları, büyülü rönesans romansı.',
  '1969 Postkolonyal Dönem & Négritude: Martinikli şair-siyasetçi Aimé Césaire, 1960’lar ABD Siyah Özgürlük Hareketi (Malcolm X vs. Martin Luther King Jr. yankıları) ve Karayip dekolonizasyonu bağlamında kanona "geri yazma" (writing back).'
 ],
 overview:'Shakespeare’in "The Tempest" (1611) oyunu sürgündeki Milano Dükü Prospero’nun sihirli bir adada düzen kurma ve affetme hikâyesidir; Aimé Césaire’in "A Tempest" (Une Tempête, 1969) uyarlaması ise aynı oyunu "Siyah Tiyatro için uyarlama" alt başlığıyla tersyüz ederek sömürgeci efendi (Prospero), devrimci köle (Caliban) ve uzlaşmacı aydın (Ariel) arasındaki iktidar çatışmasına dönüştürür.',
 works:[
  {
   title:'The Tempest',
   author:'William Shakespeare',
   year:'c. 1611',
   genre:'Jacobean Romance / Tragicomedy',
   summary:'Kardeşi Antonio tarafından tahtından edilen Milano Dükü Prospero, kızı Miranda ile büyülü bir adada yaşar. Adanın önceki sahibi cadı Sycorax’ın oğlu Caliban’ı köleleştirmiş, hava ruhu Ariel’i ise özgürlük vaadiyle hizmetine almıştır. Prospero yarattığı fırtınayla düşmanlarının gemisini adaya düşürür; Miranda ile Prens Ferdinand âşık olur. Caliban’ın isyanı (Stephano ve Trinculo ile) komik biçimde bastırılır. Sonunda Prospero düşmanlarını affeder, büyüsünden vazgeçer, Ariel’i özgür bırakır, Caliban’ı "bu karanlık şey benimdir" diyerek kabul eder ve Milano’ya döner.',
   themes:['Magic, authority & sovereignty','Nature vs. nurture (civilization vs. savagery)','Language as gift vs. weapon of cursing','Forgiveness, restoration & colonial ambiguity'],
   keyPoints:[
    'Caliban’ın ünlü sözü: "You taught me language, and my profit on’t / Is I know how to curse."',
    'Ada hem ütopya hem sömürge toprağıdır; Caliban’ın "This island’s mine, by Sycorax my mother" itirazı sömürgeci mülkiyete erken bir meydan okumadır.'
   ]
  },
  {
   title:'A Tempest (Une Tempête)',
   author:'Aimé Césaire',
   year:'1969',
   genre:'Postcolonial Counter-Drama (Négritude)',
   summary:'Césaire oyunu "Bir Siyah Tiyatro için uyarlama" olarak kurar ve karakterleri açıkça ırksal/politik rollere yerleştirir: Prospero beyaz sömürgeci efendi, Caliban siyah köle, Ariel melez (mulatto) entelektüel köledir; ayrıca Yoruba hilebaz tanrısı Eshu oyuna dahil edilir. Caliban sahneye Svahili dilinde "Uhuru!" (Özgürlük!) diyerek girer, Prospero’nun ona verdiği "Caliban" (yamyam) adını reddedip kendisine "X" denmesini ister (Malcolm X göndermesi). Ariel şiddetsiz reformu, Caliban ise köklü kurtuluşu savunur. Finalde Prospero adadan ayrılamaz: sömürgeci, sömürgeleştirdiğine bağımlı kalarak yaşlanıp çökerken, uzaktan Caliban’ın özgürlük şarkısı duyulur.',
   themes:['Writing back to the Western canon','Language, naming & identity ("Uhuru!", "X")','Revolution (Caliban / Malcolm X) vs. reformism (Ariel / MLK)','Codependency & decay of the colonizer','African cosmology (Eshu) disrupting European order'],
   keyPoints:[
    'Prospero’nun büyüsü artık bilgelik değil, sömürgeci teknoloji ve psikolojik tahakkümdür.',
    'Finalin tersine çevrilmesi: Shakespeare’de Prospero zaferle Avrupa’ya döner; Césaire’de adada hapsolup deliliğe sürüklenir, Caliban özgürleşir.'
   ]
  }
 ],
 compareCols:['Element','Shakespeare: The Tempest (1611)','Césaire: A Tempest (1969)'],
 compareRows:[
  ['Prospero','Wise/stern exiled duke who forgives & renounces magic','Paranoid, authoritarian colonial master unable to leave'],
  ['Caliban','Deformed "savage" whose comic plot fails','Articulate black revolutionary claiming "Uhuru!" & "X"'],
  ['Ariel','Ethereal spirit obediently awaiting promised freedom','Mulatto intellectual advocating non-violent reform'],
  ['Language & Naming','Prospero/Miranda "teach" Caliban speech; he learns to curse','Caliban rejects colonial name "Caliban" for "X", speaks Swahili'],
  ['Supernatural Order','Classical masque (Iris, Ceres, Juno) under Prospero','African deity Eshu disrupts Prospero’s European masque'],
  ['Ending','Reconciliation; Prospero returns to Milan','No reconciliation; Prospero decays on island; Caliban sings freedom']
 ],
 similarities:[
  'Aynı olay örgüsü ve karakter kadrosu (Prospero, Caliban, Ariel, Miranda, Ferdinand) üzerinden iktidar, dil, toprak ve özgürlük sorularını işler.',
  'İkisinde de dil, sömürgeci tahakkümün hem aracı hem de direniş sahasıdır.'
 ],
 differences:[
  'Shakespeare’de odak Prospero’nun otoritesi, bağışlaması ve düzene dönüştür; Césaire’de odak Caliban’ın özneleşmesi, dekolonizasyon ve sömürgeci bağımlılığın ifşasıdır.',
  'Césaire, Ariel ile Caliban arasındaki gerilimi 1960’lar Siyah Özgürlük Hareketi’ndeki reformizm vs. devrim tartışmasına dönüştürür.'
 ],
 studyNotes:[
  'McLeod’un "writing back to the centre" stratejisinin dersteki en net tiyatro örneği: Césaire, İngiliz kanonunun merkezindeki Shakespeare’i doğrudan yeniden yazar.',
  'Caliban’ın "X" adını seçmesi (Malcolm X) ve "Uhuru!" (Svahili: özgürlük) kelimesini kullanması, Emily Apter’ın "çevrilemezlik" ve dilsel direniş fikriyle de mükemmel bağlanır.'
 ]
},

{
 id:'memory-trauma',
 week:'Weeks 11–12',
 tag:'Memory, Trauma & Power',
 title:'Memory and Trauma: Morrison’s Beloved vs. Márquez’s The Autumn of the Patriarch',
 trTitle:'Bellek ve Travma: Toni Morrison’ın Beloved’ı vs. Márquez’in Başkan Babamızın Sonbaharı',
 period:'Postmodern African-American Fiction (1987) & Latin American Boom / Magical Realism (1975)',
 periodFeatures:[
  'Afrikalı Amerikan Edebiyatı & Köle Anlatıları (Slave Narratives): Köleliğin tarihsel ve kuşaklararası travması, "rememory" (yeniden-bellek), hayalet/gotik öğelerin bastırılmış tarihi görünür kılması.',
  'Latin Amerika "Boom" & Büyülü Gerçekçilik (Magical Realism) & Diktatör Romanı: Olağanüstü/abartılı olayların sıradan gerçek gibi anlatılması, doğrusal olmayan döngüsel zaman, kolektif anlatıcı ("biz"), anti-emperyalizm ve mutlak iktidarın yalnızlığı.'
 ],
 overview:'Hem Toni Morrison’ın "Beloved"ı (1987) hem de Gabriel García Márquez’in "The Autumn of the Patriarch"ı (1975) şiddet ve tahakküm tarihinin (kölelik vs. diktatörlük) bireysel ve toplumsal belleği, zamanı ve dili nasıl parçaladığını doğaüstü/büyülü gerçekçi anlatı teknikleriyle gösterir.',
 works:[
  {
   title:'Beloved',
   author:'Toni Morrison',
   year:'1987',
   genre:'Postmodern Historical / Gothic Novel (Neo-Slave Narrative)',
   summary:'1873’te Cincinnati’deki 124 Bluestone Road evinde, kölelikten (Sweet Home çiftliğinden) kaçmış olan Sethe ve kızı Denver, öfkeli bir bebek hayaletiyle yaşar. Sethe, köle avcısı Schoolteacher onları yakalamaya geldiğinde çocuklarının yeniden köle olmasını engellemek için iki yaşındaki kızını ("Beloved") öldürmüştür. Eski Sweet Home kölesi Paul D’nin gelişiyle hayalet evden kovulur, ancak kısa süre sonra gizemli genç bir kadın ("Beloved") çıkagelir. Beloved, hem Sethe’nin ölen kızının hem de Atlantik köle ticaretinde (Middle Passage) ölen "altmış milyon ve daha fazlası"nın cisimleşmiş travmasıdır. Sethe’yi tüketirken, Denver topluluğa ulaşır ve mahalleli kadınlar kolektif sesleriyle Beloved’ı kovar; Paul D geri dönüp Sethe’ye "Sen kendi en iyi şeyinsin" ("You your best thing") der.',
   themes:['Rememory (past that physically persists)','Trauma of slavery & motherhood under oppression','Community healing vs. isolation','Fragmented non-linear memory & haunting'],
   keyPoints:[
    'Gerçek esin kaynağı: 1856’da kaçak köle Margaret Garner’ın hikâyesi.',
    '"Rememory": Sethe’ye göre geçmiş bitmez; bir yerde asılı kalır ve başka biri bile içine yürüyüp onu yeniden yaşayabilir.',
    'Finalin ikili uyarısı: "It was not a story to pass on" — hem "aktarılacak (acı) bir hikâye değil" hem de "görmezden gelip geçilecek bir hikâye değil".'
   ]
  },
  {
   title:'The Autumn of the Patriarch (El otoño del patriarca)',
   author:'Gabriel García Márquez',
   year:'1975',
   genre:'Dictator Novel / Magical Realism',
   summary:'Adsız bir Karayip ülkesini yüzlerce yıl yönetmiş, neredeyse ölümsüz görünen adsız bir diktatörün (Patriarch) yükselişini, mutlak iktidarını ve çürüyen sarayında yapayalnız ölümünü anlatır. Her bölüm diktatörün cesedinin bulunmasıyla başlar ve doğrusal olmayan, tek cümlelik dev paragraflar ve kayan bakış açılarıyla (çoğunlukla halkın kolektif "biz" sesiyle) geriye ve ileriye döner. Annesi Bendición Alvarado’yu zorla azize ilan ettirir; eşi Leticia Nazareno ve oğlu öldürülür; sadık generali Rodrigo de Aguilar’ı paranoyayla vahşice infaz ettirir; yabancı güçler (emperyalizm) çıkarları için onu destekler, hatta ülke denizini bile satarlar. Sonunda mutlak iktidar insanlığı yok eder ve diktatör yapayalnız ölür.',
   themes:['Absolute power, corruption & extreme loneliness','Cyclical non-linear time & repetition','Magical realism (exaggeration treated as normal)','Anti-imperialism & foreign exploitation','Collective memory ("we") under tyranny'],
   keyPoints:[
    'Kilit karakterler: The Patriarch (tüm Latin Amerika tiranlarının bileşimi), Bendición Alvarado (anne/meşruiyet arayışı), Leticia Nazareno & oğlu (normal hayat ve mirasın imkânsızlığı), Manuela Sánchez (ulaşılamaz arzu), General Rodrigo de Aguilar (paranoya), Sáenz de la Barra (dalkavuk bürokrasi), Halk ("biz"), Yabancı Güçler (emperyalizm).',
    'Biçim = içerik: Duraksız, noktasız uzun cümleler diktatörlüğün boğucu, bitmeyen zamanını hissettirir.'
   ]
  }
 ],
 compareCols:['Dimension','Morrison: Beloved (1987)','Márquez: The Autumn of the Patriarch (1975)'],
 compareRows:[
  ['Historical Violence','American chattel slavery & its aftermath','Latin American dictatorship & foreign imperialism'],
  ['Narrative Perspective','Intimate, polyphonic (Sethe, Denver, Paul D, Beloved)','Shifting collective voice ("we") + dictator’s monologue'],
  ['Time & Structure','Fragmented, circular — trauma breaks linear time ("rememory")','Non-linear, repetitive — each chapter restarts with dictator’s death'],
  ['Supernatural / Unreal','Ghost/embodiment of Beloved (Gothic / magical realism)','Mythic longevity, decaying palace, absurd miracles (Magical Realism)'],
  ['Role of Isolation','Sethe isolated from community by guilt & trauma','Patriarch totally isolated by absolute power & paranoia'],
  ['Role of Community','Black women’s community ultimately rescues Sethe','Citizens ("we") are fearful, silenced, yet outlive the tyrant'],
  ['Core Message','Trauma must be confronted & shared to reclaim selfhood','Absolute power destroys humanity; no tyrant escapes time or death']
 ],
 similarities:[
  'İki roman da tarihsel baskının (kölelik / diktatörlük) doğrusal zamanı parçaladığını, travma ve belleğin tekrar tekrar geri döndüğünü gösterir.',
  'İkisi de gerçekçiliğin sınırlarını aşan doğaüstü/büyülü öğeleri politik ve psikolojik hakikatleri görünür kılmak için kullanır.',
  'İkisinde de bastırılmış ya da çarpıtılmış tarih, topluluğun kolektif belleğiyle yüzleşmek zorundadır.'
 ],
 differences:[
  'Morrison travmayı kurbanların (köleleştirilmiş anneler ve topluluk) iç dünyasından ve şefkat/iyileşme arayışıyla anlatır; Márquez ise tahakkümü zalimin (diktatörün) grotesk yalnızlığı ve halkın dehşeti üzerinden hicveder.',
  'Beloved’da topluluk aktif bir dayanışmayla iyileşmenin kapısını açar; Patriarch’ta halk uzun süre korku içinde pasif kalır, ancak tiranın ölümüyle nefes alır.'
 ],
 studyNotes:[
  'Márquez slaytındaki 9 karakter/figürün simgesel rollerini mutlaka bil (Bendición Alvarado = dinin/hakikatin güçle çarpıtılması; Rodrigo de Aguilar = paranoya; Sáenz de la Barra = dalkavukluk; Yabancı Güçler = emperyalizm).',
  'Hocanın derste eklediği çapraz karşılaştırmalar: Beloved vs. The Remains of the Day (bastırılmış geçmiş ve bellek) ile Beloved vs. The Stranger (suçluluk, yargılanma ve toplumsal normlar) Modül 9’da!'
 ]
},

{
 id:'autonomy-camus-ishiguro',
 week:'Weeks 13–14',
 tag:'Autonomy & Existentialism',
 title:'The Quest for Personal Autonomy: Camus’s The Stranger vs. Ishiguro’s The Remains of the Day',
 trTitle:'Kişisel Özerklik Arayışı: Camus’nün Yabancı’sı vs. Ishiguro’nun Günden Kalanlar’ı',
 period:'French Existentialism / Absurdism (1942) vs. Postwar British Realism (1989)',
 periodFeatures:[
  'Varoluşçuluk ve Absürdizm (1942, II. Dünya Savaşı Fransa/Cezayir): Evrenin doğuştan bir anlamı yoktur (Absürt); birey sahte toplumsal rolleri reddedip kendi varoluşsal özgürlüğü ve dürüstlüğüyle yüzleşmelidir ("varoluş özden önce gelir").',
  'Savaş Sonrası Britanya & Güvenilmez Anlatıcı (1989): İmparatorluğun ve aristokratik sınıf düzeninin çöküşü; "saygınlık" (dignity) ve görev adına kendi özerkliğini feda etmenin sessiz trajedisi, bellek çarpıtması ve öz-aldatma.'
 ],
 overview:'Her iki roman da birinci tekil şahıs anlatıcı üzerinden "kişisel özerklik" (personal autonomy) ve duygusal mesafe sorununu inceler — ama taban tabana zıt iki uçtan! Camus’nün Meursault’su toplumsal ikiyüzlülüğü reddedip duygusal olarak kayıtsız kalarak özerkliğini korur; Ishiguro’nun uşağı Stevens ise toplumsal hiyerarşiye ve efendisine körü körüne itaat ederek kendi özerkliğini tamamen bastırır.',
 works:[
  {
   title:'The Stranger (L’Étranger)',
   author:'Albert Camus',
   year:'1942',
   genre:'Existentialist / Absurdist Novella',
   summary:'Cezayir’de yaşayan memur Meursault, annesinin cenazesinde ağlamaz, ertesi gün Marie ile yüzmeye ve komedi filmine gider, komşusu Raymond’la arkadaş olur. Bir gün yakıcı güneşin altında sahilde Raymond’ın husumetli olduğu bir Arap’ı beş kurşunla öldürür. İkinci bölümdeki mahkemede savcı onu cinayetten çok "annesinin cenazesinde ağlamayan ruhsuz bir canavar" olduğu için yargılar. Meursault toplumun beklediği sahte pişmanlığı oynamayı reddeder, idama mahkûm edilir. Hücresinde papaza patladıktan sonra evrenin "şefkatli kayıtsızlığına" (gentle indifference of the world) açılarak kendi absürt özgürlüğünde huzur bulur.',
   themes:['The Absurd & existential freedom','Refusal of social hypocrisy & authenticity','Emotional detachment & sensory immediacy','Society’s judgment of non-conformity'],
   keyPoints:[
    'Meursault yalan söylemeyi ve hissetmediği duyguları taklit etmeyi reddettiği için dışlanır.',
    'Güneş ve ısı, rasyonel nedenselliği bozan fiziksel/absürt baskının simgesidir.',
    'Ölüm karşısında gerçek özerklik: Yanılsamalardan arınıp anı ve varoluşu kabullenmek.'
   ]
  },
  {
   title:'The Remains of the Day',
   author:'Kazuo Ishiguro',
   year:'1989',
   genre:'Postwar British Psychological Novel (Unreliable Narrator)',
   summary:'1956’da yaşlı başuşak Stevens, yeni Amerikalı işvereni Mr. Farraday’ın izniyle İngiltere’nin batısına altı günlük bir araba yolculuğuna çıkar; amacı eski kâhya Miss Kenton’la buluşmaktır. Yol boyunca 1930’larda Darlington Hall’da hizmet ettiği Lord Darlington’ı ve "büyük bir uşak olmanın" anlamını ("dignity" — duyguları tamamen bastırmak) hatırlar. Anlattıklarının satır aralarından gerçek ortaya çıkar: Stevens babası ölürken bile misafirlere hizmet etmiş, Miss Kenton’a olan aşkını bastırmış ve Lord Darlington’ın Nazi yatıştırma politikasına (hatta Yahudi hizmetçileri kovmasına) "sorgulamadan itaat" etmiştir. Yolculuğun sonunda Miss Kenton’la konuşunca hayatını kendi seçimleri yerine yanlış bir efendiye adadığını acıyla fark eder, ama yine de "günden kalanların" tadını çıkarmaya karar verir.',
   themes:['Surrender of personal autonomy to duty & class','"Dignity" as emotional repression & self-deception','Unreliable narration & selective memory','Moral complicity through blind loyalty','Regret, aging & decline of British aristocracy'],
   keyPoints:[
    'Stevens’ın "saygınlık" (dignity) tanımı, duygularını ve ahlaki yargısını tamamen yok etmektir.',
    'Güvenilmez anlatıcı: Stevens sürekli kendini haklı çıkarır ("one must remember..."), ama okur onun acısını ve suç ortaklığını satır aralarından okur.',
    'Ahlaki ders: Kendi özerkliğini bir otoriteye devretmek, kişiyi sorumluluktan kurtarmaz.'
   ]
  }
 ],
 compareCols:['Dimension','Meursault (The Stranger, 1942)','Stevens (The Remains of the Day, 1989)'],
 compareRows:[
  ['Relation to Social Norms','Radically rejects social performance & hypocrisy','Completely internalizes class hierarchy & rigid etiquette'],
  ['Personal Autonomy','Preserves radical inner honesty despite execution','Surrenders autonomy to Lord Darlington & "dignity"'],
  ['Emotional Detachment','Natural, unforced, transparent sensory immediacy','Forced, repressed, hidden behind formal politeness'],
  ['Narration Style','Flat, direct, unadorned, radically honest','Polite, evasive, defensive, unreliable narrator'],
  ['Attitude to the Past','Lives in the immediate present; little nostalgia','Obsessively revisits and rationalizes the past'],
  ['Moral Crisis','Absurd murder + judged for emotional non-conformity','Silent complicity in Nazi appeasement & antisemitism'],
  ['Final Realization','Embraces the Absurd & dies authentic and free','Heartbreaking recognition of wasted love & autonomy']
 ],
 similarities:[
  'İkisi de birinci tekil şahıs anlatımıyla duygusal olarak mesafeli, içine kapalı erkek kahramanlar sunar.',
  'İkisi de bireysel özgürlük, toplumsal beklentiler ve "otantik yaşam" (authenticity) sorularını merkeze alır.'
 ],
 differences:[
  'Meursault’nun mesafesi toplumsal sahteliği reddetmesinden gelir; Stevens’ın mesafesi ise toplumsal role aşırı teslimiyetinden (öz-bastırma) gelir.',
  'Meursault sonunda özgür ve kendisiyle barışık ölür; Stevens ise ömrünün sonunda kendi hayatını hiç yaşamadığını fark eder.'
 ],
 studyNotes:[
  'Varoluşçuluk (Existentialism) anahtar kavramları: Absürt (anlam arayışı vs. sessiz evren), otantiklik (authenticity), kötü inanç / öz-aldatma (Sartre’ın "bad faith" / mauvaise foi kavramı — Stevens tam bir "bad faith" örneğidir!).',
  'Sınav için altın cümle: "Meursault refuses to play a role and is condemned by society; Stevens plays his role so perfectly that he condemns himself."'
 ]
},

{
 id:'extra-cross-pairings',
 week:'In-Class Focus',
 tag:'Exam Cross-Pairings',
 title:'Extra In-Class Cross-Comparisons (Professor’s Special Pairings)',
 trTitle:'Hocanın Derste Vurguladığı Çapraz Karşılaştırmalar',
 period:'Cross-Module Comparative Synthesis for Exams',
 periodFeatures:[
  'Derste hoca resmi izlence çiftlerine ek olarak eserler arası çapraz bağlantıları özellikle vurgulamıştır.',
  'Bu modül sınavda çıkabilecek en kritik 3 çapraz karşılaştırmayı hazır tez cümleleri, benzerlik/fark tabloları ve metinsel kanıtlarla birleştirir.'
 ],
 overview:'Sınavda yalnızca aynı haftanın iki eseri değil, farklı haftalardaki eserlerin çapraz karşılaştırması da sorulabilir! Ders notlarında özellikle vurgulanan üç çapraz eşleştirme: (1) The Stranger vs. The Metamorphosis, (2) Beloved vs. The Remains of the Day, (3) Beloved vs. The Stranger.',
 works:[
  {
   title:'Cross-Pairing 1: The Stranger (Camus) vs. The Metamorphosis (Kafka)',
   author:'Albert Camus (1942) ↔ Franz Kafka (1915)',
   year:'Modernist Alienation & The Absurd',
   summary:'Hocanın üzerinde özellikle durduğu bu eşleştirmede her iki kahraman da (Meursault ve Gregor Samsa) modern toplum içinde derin bir yabancılaşma (alienation) yaşar ve absürt bir olayla (nedensiz böceğe dönüşüm vs. güneş altında anlamsız cinayet) hayatları altüst olur. İkisi de olayları tuhaf bir soğukkanlılık ve pasif kabullenmeyle karşılar; ikisi de toplum/aile tarafından "insan dışı" veya "canavar" diye yargılanıp dışlanır. Temel fark: Gregor hâlâ ailesinin onayını ve sevgisini arzulayan, suçluluk duyan bir kurbandır; Meursault ise toplumsal onayı reddeder, suçluluk hissetmez ve ölüm karşısında varoluşsal özgürlüğe ulaşır.',
   themes:['Absurd opening / turning point','Alienation from family & bourgeois society','Flat, matter-of-fact narration of the shocking','Passive acceptance vs. existential defiance'],
   keyPoints:[
    'Benzerlik: Şok edici olayların (annenin ölümü / böceğe uyanış) duygusuz, düz bir dille açılması.',
    'Benzerlik: Toplumun/ailenin "normal" olmayana tahammülsüzlüğü ve dışlama.',
    'Fark: Gregor = içselleştirilmiş suçluluk & aileye bağımlılık; Meursault = kayıtsızlık, dürüstlük & özgürlük.'
   ]
  },
  {
   title:'Cross-Pairing 2: Beloved (Morrison) vs. The Remains of the Day (Ishiguro)',
   author:'Toni Morrison (1987) ↔ Kazuo Ishiguro (1989)',
   year:'Repressed Memory, Past & Self-Protection',
   summary:'Hocanın derste ayrıca vurguladığı bu karşılaştırma, iki 1980’ler başyapıtının "geçmişi bastırma" ve "belleğin geri dönüşü" temasını nasıl işlediğine odaklanır. Hem Sethe hem de Stevens acı verici bir geçmişi zihinlerinden uzak tutmaya çalışır: Sethe köleliğin dehşetini ve kızını öldürmesini "geçmişi geri püskürtmek" (beating back the past) için bastırır; Stevens ise babasının ölümünü, Miss Kenton’a sevgisini ve Lord Darlington’ın Nazi işbirliğini "saygınlık" (dignity) zırhı arkasına saklar. İkisinde de doğrusal olmayan, parçalı bellek anlatısı vardır. Ancak Sethe’nin travması bir hayalet (Beloved) olarak dışarıdan somutça geri döner ve toplulukla yüzleşerek iyileşme umudu doğar; Stevens’ın bastırdığı gerçek ise yalnızca kendi zihninde yavaşça sızar ve onu sessiz bir pişmanlıkla baş başa bırakır.',
   themes:['Repression of painful history','Fragmented, non-linear memory','Psychological armor (rememory vs. dignity)','Confronting the buried past too late vs. healing'],
   keyPoints:[
    'Benzerlik: İki kahraman da hayatta kalmak için geçmişle arasına duvar örer; ikisi de geçmişi hatırladıkça bugünkü kimliği sarsılır.',
    'Benzerlik: Bireysel bellek büyük tarihsel felaketlere (Amerikan köleliği vs. II. Dünya Savaşı / Faşizm) bağlıdır.',
    'Fark: Morrison = Gotik/büyülü gerçekçi yüzleşme & kolektif şifa; Ishiguro = psikolojik gerçekçilik, güvenilmez anlatıcı & bireysel pişmanlık.'
   ]
  },
  {
   title:'Cross-Pairing 3: Beloved (Morrison) vs. The Stranger (Camus)',
   author:'Toni Morrison (1987) ↔ Albert Camus (1942)',
   year:'Killing, Moral Judgment & Society’s Verdict',
   summary:'İki romanda da kahramanın gerçekleştirdiği bir öldürme eylemi ve toplumun buna verdiği yargı merkezdedir. Ancak ahlaki bağlamları tamamen zıttır: Sethe’nin eylemi aşırı sevginin ve köleliğe karşı umutsuz direnişin ürünüdür ("thick love"); Meursault’nun eylemi ise duygusuz, güneşin kör edici etkisi altındaki absürt bir kopuştur. İki kahraman da çevreleri/mahkeme tarafından soğuklukla yargılanır (Sethe’ye kasaba sırt çevirir; Meursault’yu mahkeme annesine ağlamadığı için idama gönderir).',
   themes:['Transgressive act & community/legal judgment','Excessive love/attachment (Sethe) vs. radical detachment (Meursault)','Trauma & memory vs. living only in the present'],
   keyPoints:[
    'Keskin zıtlık: Sethe geçmişin ve sevginin ağırlığı altında ezilirken, Meursault geçmişten ve toplumsal bağlardan tamamen kopuktur.',
    'Ortak nokta: Her iki metin de yüzeysel toplumsal yargının bireyin gerçek deneyimini anlamakta nasıl yetersiz kaldığını gösterir.'
   ]
  }
 ],
 compareCols:['Cross-Pairing','Core Shared Ground','Key Contrast','Best Theoretical Lens'],
 compareRows:[
  ['The Stranger ↔ The Metamorphosis','Modernist alienation, absurd crisis, flat narration, social exclusion','Gregor seeks family approval & feels guilt; Meursault rejects hypocrisy & finds freedom','Existentialism / Marxism / Modernism'],
  ['Beloved ↔ The Remains of the Day','Repressing a painful past tied to historical horror; fragmented memory','Sethe faces externalized haunting & community healing; Stevens stays in quiet regret','Psychoanalytic / Trauma / Narrative Theory'],
  ['Beloved ↔ The Stranger','An act of killing judged harshly by society/law; outsider protagonist','Sethe acts from "thick love" & trauma; Meursault acts from absurd detachment','Moral Philosophy / Postcolonial / Existentialism']
 ],
 similarities:[
  'Bu çapraz eşleştirmeler, karşılaştırmalı edebiyatın yalnızca aynı dönem veya aynı türdeki metinleri değil, ortak insanlık sorunlarını (yabancılaşma, bellek, suçluluk, özerklik) farklı kültürlerde incelediğini gösterir.'
 ],
 differences:[
  'Her yazarın tarihsel konumu (Sömürge Cezayir’i, Prag bürokrasisi, Kölelik sonrası ABD, Savaş sonrası İngiltere) aynı temaya bambaşka biçimsel çözümler (Absürdizm, Grotesk, Gotik, Güvenilmez Anlatıcı) kazandırır.'
 ],
 studyNotes:[
  'Sınavda sürpriz bir çapraz soru gelirse panik yapma: (1) Ortak tema köprüsü kur (örn. "repression of memory" veya "alienation"), (2) Tarihsel/kültürel bağlam farkını belirt, (3) Anlatı tekniğini karşılaştır (örn. güvenilmez anlatıcı vs. hayalet/büyülü gerçekçilik), (4) Sonuçta iki metnin birbirini nasıl aydınlattığını yaz!'
 ]
}
];

const QUIZZES=[
 // Week 1: Bassnett
 {m:'intro-bassnett',q:'According to Susan Bassnett, when and where was the term "littérature comparée" first used?',o:['1816 in France (Cours de littérature comparée)','1798 in England (Lyrical Ballads)','1835 in India (Macaulay’s Minute)','1949 in the USA (Wellek & Warren)'],a:0,e:'Bassnett notes that the term was first used in 1816 in "Cours de littérature comparée" and spread through French, German, and English scholarship.'},
 {m:'intro-bassnett',q:'Which 18th-century "forged" Gaelic epic became hugely popular across Europe as a symbol of national pride and myth-making?',o:['James Macpherson’s Ossian poems','Elias Lönnrot’s Kalevala','Josef Jungmann’s Czech translations','Homer’s Odyssey'],a:0,e:'James Macpherson’s "Ossian" poems (1760s) were forged Gaelic epics that reflected Romantic fascination with ancient national heritage.'},
 {m:'intro-bassnett',q:'How did 19th-century European imperial powers (like Macaulay in 1835) misuse comparative literature?',o:['To reinforce cultural hierarchies and claim European superiority over Oriental/Arabic works','To promote equal horizontal exchange between all languages','To abolish national canons altogether','To translate colonized texts faithfully into Latin'],a:0,e:'Macaulay (1835) dismissed Oriental and Arabic works while Shakespeare was exported as an emblem of English superiority.'},
 {m:'intro-bassnett',q:'Which theorists linked Comparative Literature closely to Translation Studies as dynamic cultural systems?',o:['Itamar Even-Zohar and Gideon Toury','Benedetto Croce and Philarète Chasles','William Wordsworth and Samuel Taylor Coleridge','Thomas Macaulay and James Macpherson'],a:0,e:'Bassnett highlights Even-Zohar and Toury for shifting the field from a static canon to dynamic cultural systems via Translation Studies.'},
 {m:'intro-bassnett',q:'In Comparative Literary Theory, what is the main mistake students must avoid when writing a comparative analysis?',o:['Simply summarizing both texts separately instead of comparing structures, themes, and ideologies','Using a theoretical framework as a bridge','Examining cultural and historical contexts','Looking at translation and reception'],a:0,e:'Comparative analysis should not merely summarize; it must show how one text sheds light on the other through thematic, formal, and ideological comparison.'},

 // Week 2: Damrosch, Benjamin, Apter
 {m:'theory-translation',q:'How does David Damrosch famously define World Literature?',o:['As a mode of circulation and reading — "writing that gains in translation"','As a fixed canon of the 100 greatest European masterpieces','As literature written exclusively in global English','As texts that cannot be translated into any other language'],a:0,e:'Damrosch argues World Literature is not an infinite canon, but a mode of circulation and reading characterized by elliptical refraction and gains in translation.'},
 {m:'theory-translation',q:'In Walter Benjamin’s "The Task of the Translator," what does the "broken vessel" metaphor illustrate?',o:['Original and translation are complementary fragments of a greater "pure language" (reine Sprache)','Translation always breaks and destroys the original work','A translator must paraphrase freely to please modern readers','Languages have nothing in common with one another'],a:0,e:'For Benjamin, translation does not copy the original’s surface meaning; like shards of a vessel, both fit together to point toward "pure language" and give the work an afterlife (Überleben).'},
 {m:'theory-translation',q:'Which concept is central to Emily Apter’s "The Translation Zone: A New Comparative Literature"?',o:['Untranslatability and translation as a politically charged "zone"','Universalism and the erasure of linguistic borders','Returning to 19th-century national canons','Purely biographical criticism'],a:0,e:'Apter emphasizes the "translation zone" and "untranslatability" as sites of linguistic friction that resist global cultural homogenization.'},
 {m:'theory-translation',q:'What does Walter Benjamin mean by the "afterlife" (Überleben / Fortleben) of a literary text?',o:['The continued historical life and transformation a work achieves through translation','The author’s religious belief in Heaven and Hell','The commercial bestseller status of a novel','The literal biography of the translator'],a:0,e:'Benjamin argues that translation marks a work’s stage of continued life (afterlife) in history, not merely a communication of information.'},

 // Week 3: Epics
 {m:'epics',q:'What is the primary Greek heroic quality that distinguishes Odysseus from Achilles in The Odyssey?',o:['Metis (cunning intelligence, adaptability, and disguise)','Unstoppable brute force and desire for early glory in battle','Blind obedience to Poseidon','Renouncing family to found a new empire'],a:0,e:'Unlike Achilles (martial glory), Odysseus embodies "metis" (cunning intelligence), endurance, and loyalty to his home (nostos / oikos).'},
 {m:'epics',q:'Why is Beowulf considered a "transitional epic"?',o:['It layers a pagan Germanic heroic code inside a Christian textual frame','It was written in both Ancient Greek and Modern English','It transitions from a comedy into a romantic novel','It has no supernatural monsters'],a:0,e:'Beowulf preserves Germanic warrior culture (lord-retainer loyalty, gift-giving, fame) while filtering it through a Christian narrator (e.g. Grendel as kin of Cain).'},
 {m:'epics',q:'In Beowulf, what does the mead-hall Heorot symbolize?',o:['Civilization, community, storytelling, gift-giving, and political order','Individual isolation from society','The Christian Heaven','An imperial trading port'],a:0,e:'Heorot represents social order and fellowship; Grendel’s attacks embody chaos threatening the community.'},
 {m:'epics',q:'How does John Milton transform the classical epic invocation in Paradise Lost, Book I?',o:['He replaces the pagan Muse with a Christian "Heavenly Muse" to justify God’s ways','He omits the invocation completely','He invokes Poseidon to calm the seas','He invokes King Charles II as his patron'],a:0,e:'Milton Christianizes classical epic convention by appealing to the Heavenly Muse to tell the cosmic story of the Fall and salvation.'},
 {m:'epics',q:'What major interpretive problem does Satan create in Paradise Lost, Book I?',o:['He displays recognizable epic-hero qualities (courage, rhetoric, leadership) while being the moral antagonist','He never speaks in Book I','He immediately repents and returns to Heaven','He is portrayed as a comic fool'],a:0,e:'Milton complicates the epic tradition by giving heroic rhetoric and grandeur to God’s enemy, making heroism a moral and political problem.'},
 {m:'epics',q:'Which verse forms correspond respectively to The Odyssey, Beowulf, and Paradise Lost?',o:['Dactylic hexameter · Alliterative verse · Blank verse','Blank verse · Heroic couplets · Free verse','Alliterative verse · Sonnets · Dactylic hexameter','Prose · Blank verse · Rhyme royal'],a:0,e:'Homer uses dactylic hexameter, Beowulf uses Old English alliterative verse, and Milton uses unrhymed iambic pentameter (blank verse).'},

 // Week 4: Ovid & Kafka
 {m:'metamorphosis',q:'What is the fundamental difference in the CAUSE of transformation between Ovid’s Metamorphoses and Kafka’s The Metamorphosis?',o:['Ovid’s transformations stem from divine/cosmic forces; Kafka’s is sudden, absurd, and completely unexplained','Kafka’s transformation is a punishment from Zeus; Ovid’s is caused by capitalism','Both are caused by scientific experiments','Neither involves a physical transformation'],a:0,e:'In Ovid, gods transform mortals to explain nature (etiology) or enact justice/desire; in Kafka, Gregor’s transformation has no divine or rational cause.'},
 {m:'metamorphosis',q:'What is Gregor Samsa’s immediate main worry after waking up as a giant insect in Kafka’s The Metamorphosis?',o:['Missing his train and failing to pay off his family’s debts','Finding a priest to bless him','Discovering which Greek god cursed him','Escaping to the forest to live freely'],a:0,e:'Gregor’s obsession with his job and family debt even after becoming a bug exposes his deep capitalist and familial alienation.'},
 {m:'metamorphosis',q:'What shared motif highlights the fragility of identity in both Ovid (e.g., Daphne/Io) and Kafka (Gregor)?',o:['The loss of human speech/voice while human consciousness remains','The discovery of magical wealth','A heroic sea voyage home','A formal courtroom trial'],a:0,e:'Both transformed figures lose the ability to communicate in human speech, deepening their isolation.'},

 // Week 5: Marlowe & Goethe (Faust)
 {m:'faust',q:'What shared 16th-century source inspired both Marlowe’s Doctor Faustus and Goethe’s Faust?',o:['The historical Dr. Johann Georg Faust and the 1587 German Faustbuch','Shakespeare’s The Tempest','Homer’s Iliad','Ovid’s Metamorphoses'],a:0,e:'Both drew on the real alchemist Johann Georg Faust (c. 1480–1540) and the 1587 Protestant warning book "Historia von D. Johann Fausten."'},
 {m:'faust',q:'How do the endings of Marlowe’s Doctor Faustus and Goethe’s Faust contrast?',o:['Marlowe’s Faustus repents too late and is damned to Hell; Goethe’s Faust is redeemed by angels for his ceaseless striving','Both end with Faust being dragged to Hell','Both end with Faust becoming King of Germany','Marlowe’s Faustus is saved while Goethe’s Faust is damned'],a:0,e:'Marlowe writes a Renaissance tragedy of sin and hubris; Goethe writes a Romantic drama where striving ("Wer immer strebend sich bemüht...") leads to redemption.'},
 {m:'faust',q:'How does the role of women differ between Marlowe’s Doctor Faustus and Goethe’s Faust?',o:['In Marlowe, Helen is sensual temptation/illusion; in Goethe, Gretchen and "das Ewig-Weibliche" lead toward grace and redemption','Women do not appear in either play','In both plays, women are portrayed strictly as witches','In Marlowe, Helen saves Faustus’s soul'],a:0,e:'Marlowe uses Helen of Troy as a symbol of sinful temptation, whereas Goethe elevates the "Eternal Feminine" (das Ewig-Weibliche) as a redemptive spiritual force.'},
 {m:'faust',q:'How does Goethe’s Mephistopheles differ from Marlowe’s Mephistophilis?',o:['Goethe’s Mephistopheles is an ironic, philosophical servant within God’s larger plan; Marlowe’s is a tormented tempter enforcing damnation','Goethe’s Mephistopheles is stronger than God','Marlowe’s Mephistophilis is a comic ally who saves Faustus','There is no devil figure in Goethe’s Faust'],a:0,e:'In Goethe’s "Prologue in Heaven," God permits Mephistopheles to test Faust so that human striving stays active.'},

 // Week 6: Wordsworth & Goethe
 {m:'wordsworth-goethe',q:'In Wordsworth’s "Tintern Abbey," how does the speaker’s relationship with nature develop over time?',o:['From youthful sensory pleasure → comforting memory → mature moral and spiritual unity','From hatred of nature → fear of the ocean → exile','From city wealth → sudden mystic annihilation in fire','It never changes across the five years'],a:0,e:'Wordsworth traces a gradual progression from "glad animal movements" of youth to reflective memory and a sublime spiritual presence.'},
 {m:'wordsworth-goethe',q:'What is the central paradox of Goethe’s "The Holy Longing" (Selige Sehnsucht)?',o:['"Die and become!" (Stirb und werde!) — one must symbolically surrender the old self to achieve renewal','One must avoid all risk and stay safely in darkness','Memory alone is enough to preserve youth forever','Nature is purely mechanical and lifeless'],a:0,e:'Using the butterfly/moth drawn to the candle flame, Goethe argues that genuine spiritual growth requires the courage to let the old self "die" to be reborn.'},
 {m:'wordsworth-goethe',q:'Which Persian poetic and Sufi traditions inspired Goethe’s West-östlicher Divan and "The Holy Longing"?',o:['Hafez (and the broader Sufi tradition of Rumi, fanāʾ, and the moth-and-flame motif)','Ancient Roman satire','Old English alliterative chronicles','Victorian industrial novels'],a:0,e:'Goethe read Hafez in translation in 1814 and adapted the Persian/Sufi motif of the moth longing for union with the candle flame (echoing fanāʾ, annihilation of the ego).'},
 {m:'wordsworth-goethe',q:'How does Goethe’s moth-and-flame image differ in meaning from the classical Myth of Icarus?',o:['Icarus’s fall warns against hubris and ignoring limits; Goethe’s moth celebrates willing self-transcendence for spiritual rebirth','Both are strict warnings against ambition','Icarus succeeds in reaching the sun while the moth fails','Neither involves flying toward light'],a:0,e:'The Myth of Icarus is traditionally a cautionary tale about excessive pride, whereas Goethe frames symbolic death in the flame as necessary for higher existence.'},
 {m:'wordsworth-goethe',q:'What is the key contrast in how transformation occurs in "Tintern Abbey" vs. "The Holy Longing"?',o:['Wordsworth portrays gradual growth through memory and harmony with nature; Goethe portrays radical transformation through longing (Sehnsucht) and symbolic death','Wordsworth focuses on fiery self-destruction; Goethe focuses on calm childhood memories','Both reject nature imagery completely','Wordsworth writes in short rhymed stanzas while Goethe uses blank verse'],a:0,e:'Wordsworth’s blank-verse meditation emphasizes continuity and healing; Goethe’s stanzas emphasize intense longing, risk, and rebirth.'},

 // Week 7: McLeod, Kipling & Johnson
 {m:'empire-burden',q:'In John McLeod’s "Beginning Postcolonialism" (Ch. 1), what are the three main postcolonial reading strategies?',o:['Re-reading canonical texts, examining representation of colonized subjects, and "writing back to the centre"','Ignoring history, praising universalism, and translating only into English','Memorizing dates, avoiding theory, and focusing only on meter','Comparing only European authors with each other'],a:0,e:'McLeod outlines these three core critical moves to expose colonial discourse and analyze postcolonial resistance.'},
 {m:'empire-burden',q:'How does H. T. Johnson’s "The Black Man’s Burden" (1899) subvert Rudyard Kipling’s "The White Man’s Burden"?',o:['It reverses the refrain to expose colonial brutality abroad (Cuba, Hawaii, Philippines) and Jim Crow racism at home','It agrees with Kipling that the US should colonize the Philippines','It praises British rule in India','It focuses purely on pastoral landscapes'],a:0,e:'Johnson turns Kipling’s paternalistic rhetoric upside down ("Pile on the Black Man’s burden"), linking overseas imperialism directly to domestic racial terror.'},
 {m:'empire-burden',q:'Why does McLeod warn against taking the prefix "post-" in "postcolonialism" too literally?',o:['Because economic, cultural, and discursive legacies of colonialism (neocolonialism) persist after formal independence','Because colonialism never actually happened','Because only 19th-century books can be studied','Because it means the exact same thing as "Commonwealth literature"'],a:0,e:'Postcolonialism is not a clean historical break; it critiques ongoing power structures, mental colonization, and neocolonialism.'},

 // Weeks 9-10: Tempest & A Tempest
 {m:'tempest',q:'How does Aimé Césaire radically change the ending of Shakespeare’s The Tempest in A Tempest (1969)?',o:['Prospero cannot leave the island and decays in colonial dependency, while Caliban’s song of freedom echoes','Prospero forgives everyone and sails triumphantly back to Milan','Caliban apologizes and begs to stay Prospero’s servant','Ariel kills Prospero and marries Miranda'],a:0,e:'Césaire rejects Shakespeare’s harmonious colonial closure: the colonizer is trapped by his own need to dominate, while Caliban claims freedom.'},
 {m:'tempest',q:'Why does Césaire’s Caliban reject the name "Caliban" and ask to be called "X"?',o:['To reject the colonial label ("cannibal") and evoke Malcolm X and stolen African identity','Because he cannot pronounce his own name','To disguise himself from Ferdinand','Because Prospero ordered him to change it'],a:0,e:'Choosing "X" rejects the colonizer’s naming power and aligns Caliban with the 1960s Black liberation movement (and "Uhuru!" — Swahili for freedom).'},
 {m:'tempest',q:'In Césaire’s A Tempest, what ideological tension do Ariel and Caliban represent?',o:['Non-violent reformist negotiation (Ariel) vs. uncompromising revolutionary liberation (Caliban)','Magic vs. science','Youth vs. old age','Monarchy vs. feudalism'],a:0,e:'Césaire recasts Ariel as a mulatto intellectual favoring peaceful reform and Caliban as a black revolutionary demanding immediate freedom.'},

 // Weeks 11-12: Beloved & Autumn of the Patriarch
 {m:'memory-trauma',q:'What does Toni Morrison’s concept of "rememory" mean in Beloved?',o:['A traumatic past that does not stay buried — it persists physically in space and can be re-encountered','Forgetting childhood memories completely','Writing an objective historical textbook','A magical spell cast by Paul D'],a:0,e:'Sethe explains that past events "never die"; the trauma of slavery lingers in places and minds until confronted.'},
 {m:'memory-trauma',q:'In Gabriel García Márquez’s The Autumn of the Patriarch, what does the Patriarch’s extreme longevity and decaying palace symbolize?',o:['The seemingly endless, mythical persistence of Latin American tyranny alongside its inner moral decay and loneliness','The triumph of democratic elections','The harmony between ruler and citizens','A realistic biography of one single president'],a:0,e:'The Patriarch is a composite of Latin American dictators; Magical Realism exaggerates his lifespan to show how absolute power breeds isolation and rot.'},
 {m:'memory-trauma',q:'How do the narrative structures of Beloved and The Autumn of the Patriarch both reflect historical trauma/oppression?',o:['Both abandon linear chronology for circular, fragmented, repetitive time and shifting voices','Both use strict chronological diary entries','Both are written as light comic dialogues','Both avoid any mention of collective community'],a:0,e:'Trauma in Beloved and tyranny in Autumn of the Patriarch fracture linear time; both novels use cyclical structure and collective voices.'},
 {m:'memory-trauma',q:'In The Autumn of the Patriarch, what does the dictator’s campaign to declare his mother Bendición Alvarado a saint symbolize?',o:['His desperate need for legitimacy and how absolute power distorts religion and truth','His genuine humility and religious devotion','The end of his dictatorship','The influence of foreign corporations'],a:0,e:'Forcing the Church to canonize his mother illustrates how tyranny bends truth and sacred institutions to its own ego.'},

 // Weeks 13-14: Camus & Ishiguro
 {m:'autonomy-camus-ishiguro',q:'Why is Meursault ultimately condemned to death in the second half of Camus’s The Stranger?',o:['Less for the shooting itself than for refusing to perform socially expected grief (not crying at his mother’s funeral)','Because he stole money from his employer','Because he plotted a political revolution','Because he confessed to hating the sun'],a:0,e:'The prosecutor turns Meursault’s emotional honesty and refusal of social hypocrisy into proof of a "monstrous" soul.'},
 {m:'autonomy-camus-ishiguro',q:'What does "dignity" mean to Stevens in Kazuo Ishiguro’s The Remains of the Day, and what is its tragic cost?',o:['Total emotional repression and blind devotion to his employer, costing him love (Miss Kenton) and moral autonomy','Standing up courageously against Lord Darlington’s Nazi sympathies','Leaving Darlington Hall to become a politician','Speaking openly about his feelings to everyone'],a:0,e:'Stevens’s rigid ideal of "dignity" makes him suppress his grief over his father, lose Miss Kenton, and blindly serve a Nazi sympathizer.'},
 {m:'autonomy-camus-ishiguro',q:'How do Meursault and Stevens represent opposite poles of "personal autonomy"?',o:['Meursault rejects social roles to remain authentic; Stevens surrenders his entire selfhood to his social role','Both enthusiastically obey social conventions','Both rebel violently against their employers','Neither character narrates his own story'],a:0,e:'Meursault refuses "bad faith" and dies free; Stevens lives in self-deception and realizes too late that he gave away his own life.'},

 // Extra In-Class Cross-Pairings
 {m:'extra-cross-pairings',q:'(In-Class Pairing) What is a major similarity between Camus’s The Stranger and Kafka’s The Metamorphosis?',o:['Both depict Modernist alienation and open with shocking/absurd events narrated in a flat, matter-of-fact tone','Both are set in 19th-century England','Both heroes achieve happy marriages','Both rely on Greek gods intervening in human life'],a:0,e:'Both Meursault and Gregor Samsa face an absurd rupture and social exclusion, narrated with eerie, restrained matter-of-factness.'},
 {m:'extra-cross-pairings',q:'(In-Class Pairing) How do Gregor Samsa (Kafka) and Meursault (Camus) differ in their attitude toward society and guilt?',o:['Gregor internalizes guilt and craves family approval; Meursault rejects social hypocrisy and feels no false guilt','Meursault desperately wants his neighbors to love him; Gregor hates his family','Both feel intense religious guilt','Neither is judged by those around them'],a:0,e:'Gregor’s tragedy is rooted in self-sacrificing guilt toward his family, whereas Meursault refuses society’s moral script.'},
 {m:'extra-cross-pairings',q:'(In-Class Pairing) What central psychological theme links Morrison’s Beloved and Ishiguro’s The Remains of the Day?',o:['Repressing a painful past tied to historical atrocity (slavery vs. Nazi appeasement) and the eventual return of buried truth','Both are set on a magical desert island','Both feature a pact with the devil','Both are written in Old English alliterative verse'],a:0,e:'Both Sethe ("beating back the past") and Stevens ("dignity" as armor) try to bury unbearable history, only for memory to break through.'},
 {m:'extra-cross-pairings',q:'(In-Class Pairing) How does the return of the past differ in Beloved vs. The Remains of the Day?',o:['In Beloved the past returns externally as a haunting ghost and is faced with community support; in Remains it surfaces quietly through Stevens’s unreliable memory into solitary regret','In Remains a ghost haunts Darlington Hall; in Beloved Sethe forgets everything','Neither protagonist ever confronts the past','Both end with a courtroom execution'],a:0,e:'Morrison externalizes trauma through Gothic/magical realism and communal healing, while Ishiguro works through subtle psychological realism and unreliable narration.'}
];

const MATCH_PAIRS=[
 {l:'Susan Bassnett',r:'Comparative Literature: A Critical Introduction (1816, nationalism, Translation Studies)',g:'Theory'},
 {l:'David Damrosch',r:'World Literature as circulation, elliptical refraction & "gains in translation"',g:'Theory'},
 {l:'Walter Benjamin',r:'"The Task of the Translator": afterlife (Überleben), pure language & broken vessel',g:'Theory'},
 {l:'Emily Apter',r:'The Translation Zone & "untranslatability" resisting cultural homogenization',g:'Theory'},
 {l:'John McLeod',r:'Beginning Postcolonialism: Commonwealth → Postcolonial & 3 reading strategies',g:'Theory'},
 {l:'Homer — The Odyssey',r:'Nostos (homecoming), metis (cunning intelligence), xenia & dactylic hexameter',g:'Works'},
 {l:'Anonymous — Beowulf',r:'Heorot, Germanic heroic code + Christian frame, 3 monsters & alliterative verse',g:'Works'},
 {l:'John Milton — Paradise Lost I',r:'Heavenly Muse, blank verse & Satan as rebellious/problematic epic figure',g:'Works'},
 {l:'Ovid — Metamorphoses I',r:'Divine/cosmic transformation explaining origins of nature (Daphne, Lycaon, Io)',g:'Works'},
 {l:'Franz Kafka — The Metamorphosis',r:'Unexplained absurd transformation exposing capitalist & familial alienation',g:'Works'},
 {l:'Marlowe — Doctor Faustus',r:'Renaissance tragedy of hubris & damnation; Helen as sensual temptation',g:'Works'},
 {l:'Goethe — Faust',r:'Romantic drama of ceaseless striving (Streben) & salvation via Eternal Feminine',g:'Works'},
 {l:'Wordsworth — Tintern Abbey',r:'Gradual spiritual growth via nature, memory & reflection in blank verse',g:'Works'},
 {l:'Goethe — The Holy Longing',r:'Butterfly/moth & flame, Sehnsucht, "Stirb und werde!" & Hafez/Sufi influence',g:'Works'},
 {l:'Kipling vs. H. T. Johnson (1899)',r:'"White Man’s Burden" (imperialism) vs. "Black Man’s Burden" (counter-discourse)',g:'Works'},
 {l:'Shakespeare vs. Césaire',r:'The Tempest (Prospero’s order) vs. A Tempest (Caliban’s "Uhuru!" & "X")',g:'Works'},
 {l:'Toni Morrison — Beloved',r:'"Rememory", haunting trauma of slavery & community healing at 124 Bluestone Rd',g:'Works'},
 {l:'G. García Márquez — Autumn of the Patriarch',r:'Dictator novel, Magical Realism, cyclical time & loneliness of absolute power',g:'Works'},
 {l:'Albert Camus — The Stranger',r:'Meursault, the Absurd, refusal of social hypocrisy & authentic freedom',g:'Works'},
 {l:'Kazuo Ishiguro — The Remains of the Day',r:'Stevens, unreliable narrator, "dignity" as repression & complicity with power',g:'Works'}
];

const FLASHCARDS=[
 {front:'Elliptical Refraction (Damrosch)',back:'Dünya edebiyatında bir metnin hem kaynak kültür hem alıcı kültür olmak üzere iki odak arasında yeni anlamlar kazanarak okunması.'},
 {front:'Überleben / Afterlife (Benjamin)',back:'Çevirinin özgün metne tarihte kazandırdığı "sonraki yaşam"; çeviri kopya değil, kırık vazonun tamamlayıcı parçasıdır.'},
 {front:'Untranslatability (Emily Apter)',back:'Bazı kültürel/felsefi kavramların tek tipleştirici küresel çeviriye direnmesi; karşılaştırmalı edebiyatta dilsel farkındalık noktası.'},
 {front:'Metis · Nostos · Xenia · Oikos (The Odyssey)',back:'Metis = kurnaz zekâ; Nostos = eve dönüş; Xenia = konukseverlik yasası; Oikos = hane/aile düzeni.'},
 {front:'Beowulf’un 3 Canavarı neyi simgeler?',back:'Grendel = topluluk salonuna (Heorot) saldırı; Grendel’in Annesi = kan davası/intikam; Ejderha = krallığın güvenliği ve ölümlülük.'},
 {front:'Marlowe’un Faustus’u vs. Goethe’nin Faust’u (Tek Cümle)',back:'Marlowe: Rönesans günah trajedisi (kibir → cehennem). Goethe: Romantik çaba draması (hata + Streben → kurtuluş).'},
 {front:'"Stirb und werde!" (Goethe — Selige Sehnsucht)',back:'"Öl ve ol!" — Eski benliği alevde sembolik olarak feda etmeden gerçek ruhsal yenilenme mümkün değildir (Hâfız & Tasavvuf / fenâ etkisi).'},
 {front:'Wordsworth’te Doğa vs. Goethe’de Doğa',back:'Wordsworth: İyileştiren, ahlaki öğretmen, bellek yoluyla kademeli gelişim. Goethe: Alev ve pervane simgesiyle riskli, radikal benlik aşımı.'},
 {front:'McLeod’un 3 Postkolonyal Okuma Stratejisi',back:'(1) Kanonik metinleri sömürgeci varsayımlar için yeniden okumak, (2) Sömürgeleştirilenin temsilini incelemek, (3) Merkeze geri yazmak (writing back).'},
 {front:'Kipling’in "Half devil and half child" ifadesine Johnson’ın yanıtı',back:'H. T. Johnson "Pile on the Black Man’s burden" diyerek dış emperyalizm (Filipinler, Küba, Hawaii) ile ABD içi Jim Crow ırkçılığını aynı şiddet olarak teşhir eder.'},
 {front:'Césaire’in "A Tempest"inde Caliban neden "X" ve "Uhuru!" der?',back:'"Caliban" (yamyam) sömürgeci adını reddeder; "X" Malcolm X’i ve çalınan Afrika kimliğini, Svahili "Uhuru!" ise özgürlüğü simgeler.'},
 {front:'"Rememory" (Toni Morrison — Beloved)',back:'Geçmişin bitmeyip mekânlarda ve bedenlerde yaşamaya devam etmesi; kölelik travmasının hem bireysel hem kolektif geri dönüşü.'},
 {front:'The Autumn of the Patriarch’ta Kolektif "Biz" Sesi',back:'Diktatörlük altında korku ve sessizlikle yaşayan halkın ortak tanıklığı; tiranın mutlak yalnızlığına karşı hayatta kalan topluluk.'},
 {front:'Meursault (Camus) vs. Stevens (Ishiguro)',back:'Meursault sahte toplumsal rolleri reddedip özerk ölür; Stevens "saygınlık" (dignity) adına özerkliğini ve aşkını feda edip pişman kalır.'},
 {front:'Çapraz Karşılaştırma: The Stranger vs. The Metamorphosis',back:'İkisi de modernist yabancılaşma ve absürt kırılma anlatır; ama Gregor aile onayı arayıp suçluluk duyar, Meursault toplumsal onayı reddeder.'},
 {front:'Çapraz Karşılaştırma: Beloved vs. The Remains of the Day',back:'İkisinde de tarihsel felaketle (kölelik / Nazizm) bağlı geçmiş bastırılır; Beloved’da travma hayalet olarak dışsallaşıp toplulukla çözülür, Remains’te içsel pişmanlığa döner.'}
];

const ESSAY_PROMPTS=[
 {
  title:'1. Epic Heroism Across Three Worlds (Odyssey · Beowulf · Paradise Lost)',
  prompt:'How does the definition of the "epic hero" evolve from Homer’s Odysseus to Beowulf and Milton’s Satan? Can an antagonist function as an epic hero?',
  thesis:'While Homer defines heroism through adaptive intelligence (metis) for homecoming and Beowulf through warrior strength for communal protection, Milton deliberately destabilizes epic heroism by granting grand rhetoric and defiance to Satan — forcing readers to separate heroic style from moral truth.',
  points:[
   'Odyssey: Polytheistic cosmos, oral formulaic style, survival & restoration of oikos/xenia.',
   'Beowulf: Germanic heroic code inside a Christian frame; monsters threaten Heorot (social order); hero’s death exposes community’s fragility.',
   'Paradise Lost Book I: Christian cosmic scale (blank verse), Heavenly Muse, Satan’s "freedom" rhetoric tests the boundary between liberation and destructive hubris.'
  ]
 },
 {
  title:'2. Renaissance Damnation vs. Romantic Redemption (Marlowe vs. Goethe)',
  prompt:'Both Marlowe’s Doctor Faustus and Goethe’s Faust draw on the 1587 Faustbuch, yet they reach opposite conclusions. Explain how historical worldview reshapes the Faust myth.',
  thesis:'Marlowe’s Elizabethan Protestant worldview frames Faustus’s quest as sinful hubris punished by eternal damnation, whereas Goethe’s Enlightenment-Romantic humanism transforms error and ceaseless striving (Streben) into the very engine of spiritual redemption.',
  points:[
   'Pact structure: Marlowe’s fixed 24-year contract vs. Goethe’s wager on complacency ("Verweile doch").',
   'Mephistophilis (tormented punisher) vs. Mephistopheles (ironic tester serving God’s creative order).',
   'Women: Helen as sensual illusion/damnation vs. Gretchen & das Ewig-Weibliche as grace.'
  ]
 },
 {
  title:'3. Two Paths Beyond the Self (Wordsworth vs. Goethe)',
  prompt:'Compare how Wordsworth’s "Tintern Abbey" and Goethe’s "The Holy Longing" use natural imagery to explore spiritual transformation.',
  thesis:'Both Romantic lyrics use nature to transcend ordinary rational existence, yet Wordsworth conceives spiritual growth as gradual healing through memory and communion with the Wye landscape, while Goethe demands a radical, Sufi-inflected symbolic death ("Stirb und werde!") represented by the moth plunging into the flame.',
  points:[
   'Form & Tone: Blank-verse meditative continuity vs. compact, paradoxical stanzas.',
   'Pantheistic unity ("a sense sublime") vs. Persian/Sufi fanāʾ (Hafez, Rumi, Hallaj) and contrast with the Myth of Icarus.',
   'Role of memory (preserving comfort) vs. Sehnsucht (risking the familiar self).'
  ]
 },
 {
  title:'4. Writing Back to Empire (Kipling vs. Johnson & Shakespeare vs. Césaire)',
  prompt:'Using John McLeod’s framework of "colonial discourse" and "writing back to the centre," analyze how H. T. Johnson and Aimé Césaire subvert canonical/imperial texts.',
  thesis:'Both Johnson ("The Black Man’s Burden") and Césaire ("A Tempest") appropriate the very forms and characters of imperial literature to expose its moral hypocrisy, turning paternalistic myths of "civilizing" into urgent demands for liberation.',
  points:[
   'Kipling’s "half devil and half child" & "savage wars of peace" reversed by Johnson’s exposure of Jim Crow, Cuba, Hawaii, and Native American dispossession.',
   'Shakespeare’s Prospero & Caliban inverted by Césaire: Caliban claims "Uhuru!" and "X", Eshu disrupts Prospero’s masque, and Prospero decays in colonial dependency.'
  ]
 },
 {
  title:'5. Trauma, Memory, and Power (Beloved vs. Autumn of the Patriarch / Remains of the Day)',
  prompt:'Compare how historical violence fractures time and memory in Toni Morrison’s Beloved and either Márquez’s The Autumn of the Patriarch or Ishiguro’s The Remains of the Day.',
  thesis:'Whether examining the aftermath of slavery, Latin American dictatorship, or complicity with fascism, these novels abandon linear chronology to show that repressed historical violence inevitably resurfaces to demand moral reckoning.',
  points:[
   'Beloved vs. Autumn: Both use circular time, collective voices, and magical realism/Gothic haunting; Morrison centers victims’ communal healing while Márquez satirizes the tyrant’s absolute loneliness.',
   'Beloved vs. Remains (in-class pairing): Both Sethe ("beating back the past") and Stevens ("dignity") construct psychological armor against unbearable history, contrasting externalized haunting with quiet unreliable self-deception.'
  ]
 },
 {
  title:'6. Personal Autonomy & Modernist Alienation (The Stranger vs. Remains of the Day / The Metamorphosis)',
  prompt:'Compare the quest for personal autonomy and alienation in Camus’s The Stranger alongside either Ishiguro’s The Remains of the Day or Kafka’s The Metamorphosis.',
  thesis:'While Meursault safeguards radical authenticity by refusing society’s emotional scripts, Stevens surrenders his autonomy to class "dignity" (bad faith) and Gregor Samsa internalizes familial and capitalist guilt — revealing three contrasting responses to modern alienation.',
  points:[
   'Stranger vs. Remains: Radical detachment & honesty (Meursault) vs. rigid self-repression & blind loyalty to Lord Darlington (Stevens).',
   'Stranger vs. Metamorphosis (in-class pairing): Flat narration of absurd ruptures and social exclusion, contrasted by Gregor’s desperate longing for family approval vs. Meursault’s existential freedom.'
  ]
 }
];

root.SPKCOMPLIT_DATA={MODULES,QUIZZES,MATCH_PAIRS,FLASHCARDS,ESSAY_PROMPTS};
})(typeof window!=='undefined'?window:globalThis);
