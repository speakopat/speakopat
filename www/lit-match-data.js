/* Eser-yazar eşleştirme ve karşılaştırmalı edebiyat verisi. Sitedeki eser listelerine (data.js: gen.el.authors, gen.tl.works) ek satırlar,
   dönem sırası ve iki edebiyattan benzer eser çiftleri. Açıklamalar bu site için yazıldı. */
(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKLITDATA=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const rows=t=>t.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
/* id | ad | yıllar | tek cümle */
const EN=rows(`oe|Old English|c. 450–1066|Heroic poems, elegies and Christian verse, mostly by unknown poets, built on alliteration.
me|Middle English|1066–c. 1500|Romances, allegories, mystery and morality plays; English returns as a literary language after the Norman Conquest.
ren|Renaissance|c. 1500–1603|Humanism, the sonnet and the great age of the public theatre under Elizabeth I.
c17|Jacobean, Caroline and Commonwealth|1603–1660|Dark tragedy, metaphysical poetry and the Civil War years.
neo|Restoration and 18th century|1660–1785|Satire, comedy of manners, reason and order, and the rise of the novel.
rom|Romantic|c. 1785–1832|Nature, imagination, strong feeling and the individual; the Gothic novel grows beside it.
vic|Victorian|1837–1901|The great age of the novel: industry, class, faith, doubt and duty.
edw|Edwardian and First World War|1901–1918|Empire questioned, class observed, and the war poets.
mod|Modernist|c. 1910–1940|Stream of consciousness, broken forms and a world that no longer feels whole.
mid|Mid-20th century|c. 1930–1960|Dystopia, fantasy, allegory and the Theatre of the Absurd.
post|Postmodern and contemporary|1960–today|Metafiction, retelling, many voices and unreliable narrators.
am|American literature|19th–20th century|Works written in English in the United States.
wor|Other literatures in English|19th century–today|Voices from Canada, Australia, New Zealand, Africa, India and the Caribbean.`);
const TR=rows(`io|İslamiyet öncesi|8. yüzyıl ve öncesi|Sözlü destanlar ve taşa yazılmış ilk metinler.
gec|Geçiş dönemi (Karahanlı)|11.–12. yüzyıl|İslam kültürüyle yazılan ilk Türkçe eserler.
tek|Tekke ve tasavvuf edebiyatı|13. yüzyıldan 19. yüzyıla|Allah sevgisini ve ahlakı anlatan, halka seslenen eserler.
asi|Âşık ve halk edebiyatı|16. yüzyıldan 20. yüzyıla|Sazla söylenen, hece ölçülü sözlü gelenek.
div|Divan edebiyatı|13.–19. yüzyıl|Aruz ölçüsü, beyit düzeni ve ortak mazmunlar.
tan1|Tanzimat 1. dönem|1860–1876|Toplum için sanat; Batı'dan gelen ilk türler.
tan2|Tanzimat 2. dönem|1876–1896|Sanat için sanat, bireysel duygular ve gerçekçiliğin ilk adımları.
sf|Servet-i Fünun|1896–1901|Batılı teknik, ağır dil, hayal ile gerçeğin çatışması.
fa|Fecr-i Âti|1909–1912|"Sanat şahsi ve muhteremdir" diyen kısa ömürlü topluluk.
bag|Bağımsızlar|20. yüzyıl başı|Hiçbir topluluğa katılmadan halkı ve İstanbul'u anlatanlar.
mil|Milli Edebiyat|1911–1923|Sade dil, hece ölçüsü, Anadolu ve milli konular.
hec|Beş Hececiler|1917 sonrası|Heceyi yaygınlaştıran, memleketi anlatan beş şair.
yed|Yedi Meşaleciler|1928|"Samimilik, canlılık ve devamlı yenilik" isteyen yedi genç.
gar|Garip (Birinci Yeni)|1940–1950|Ölçüyü, uyağı ve şairaneliği bırakıp günlük dile dönen şiir.
iki|İkinci Yeni|1950'ler sonrası|Kapalı anlam, alışılmadık imge ve bozulan söz dizimi.
csi|Cumhuriyet dönemi şiiri|1923 sonrası|Öz şiir, toplumcu şiir ve bağımsız sesler.
cro|Cumhuriyet dönemi roman ve hikâyesi|1923 sonrası|Köyden kente, toplumdan bireyin iç dünyasına anlatı.
cti|Cumhuriyet dönemi tiyatro, deneme ve düzyazısı|1923 sonrası|Sahne eserleri, denemeler, anılar ve söylevler.`);
/* Listelerdeki dönem adları → buradaki dönem */
const MAP={'Old English':'oe','Middle English':'me','Renaissance':'ren','17th century':'c17','Restoration':'neo','Neoclassical':'neo','18th century':'neo','Romantic':'rom','Victorian':'vic','Victorian / Edwardian':'vic','Edwardian':'edw','First World War':'edw','Modernism':'mod','20th century':'mid','Contemporary':'post','American 19th c.':'am','American realism':'am','American Romanticism':'am','Jazz Age / Modernism':'am','Southern Gothic / Modernism':'am','Irish Revival':'mod','Modern drama':'edw','Theatre of the Absurd':'mid','Canadian':'wor','Australian':'wor','Other English-language':'wor',
'İslamiyet öncesi':'io','Geçiş dönemi':'gec','Tekke edebiyatı':'tek','Divan edebiyatı':'div','Tanzimat 1. dönem':'tan1','Tanzimat 2. dönem':'tan2','Servet-i Fünun':'sf','Bağımsızlar':'bag','Fecr-i Âti':'fa','Milli Edebiyat':'mil','Beş Hececiler':'hec','Cumhuriyet':'cro'};
/* Dönem adı tek başına yetmeyen eserler */
const OZEL={'Volpone':'c17','Macbeth':'c17','King Lear':'c17','Othello':'c17','The Tempest':'c17','The Duchess of Malfi':'c17','Sonnets':'c17','Paradise Lost':'neo',"The Pilgrim's Progress":'neo','The Old Man and the Sea':'am','Of Mice and Men':'am','The Grapes of Wrath':'am','To Kill a Mockingbird':'am','Death of a Salesman':'am','The Crucible':'am','A Streetcar Named Desire':'am','The Catcher in the Rye':'am','Beloved':'am','Saint Joan':'mod','Goodbye to All That':'mod','The Garden Party':'wor','The Lake Isle of Innisfree':'vic','The Playboy of the Western World':'edw',"Midnight's Children":'post',
'Garip':'gar','Perçemli Sokak':'iki','Kolları Bağlı Odysseus':'csi','Üvercinka':'iki','Yerçekimli Karanfil':'iki','Göğe Bakma Durağı':'iki','Galile Denizi':'iki','Kınar Hanımın Denizleri':'iki','Monna Roza':'csi','Sebil ve Güvercinler':'yed','Uzun İnce Bir Yoldayım':'asi','Kaldırımlar':'csi','Bir Adam Yaratmak':'cti','Beş Şehir':'cti','Otuz Beş Yaş':'csi','Fahriye Abla':'csi','Orda Bir Köy Var Uzakta':'csi','Bingöl Çobanları':'csi','835 Satır':'csi','Kuvâyi Milliye':'csi','Memleketimden İnsan Manzaraları':'csi','Hasretinden Prangalar Eskittim':'csi','Sisler Bulvarı':'csi','Çocuk ve Allah':'csi','Evler':'csi','Keşanlı Ali Destanı':'cti','Paydos':'cti','Kurban':'cti','IV. Murat':'cti','Günce':'cti','Mavi ve Kara':'cti','Bu Ülke':'cti','Nutuk':'cti'};
/* dönem | yazar | eser | yıl | tür */
const EK_EN=rows(`oe|Cynewulf|Elene|c. 9th c.|religious poem
oe|King Alfred|The Old English version of Boethius' Consolation of Philosophy|late 9th c.|translation
oe|Ælfric of Eynsham|Lives of Saints|late 10th c.|prose lives
oe|Wulfstan|Sermo Lupi ad Anglos (Sermon of the Wolf to the English)|c. 1014|sermon
me|John Gower|Confessio Amantis|c. 1390|frame poem
me|Layamon|Brut|c. 1200|verse chronicle
me|John Lydgate|Troy Book|1412–1420|narrative poem
me|Robert Henryson|The Testament of Cresseid|late 15th c.|narrative poem
ren|Thomas Wyatt|Whoso List to Hunt|c. 1530s|sonnet
ren|John Lyly|Euphues|1578|prose romance
ren|Francis Bacon|Essays (first edition)|1597|essays
c17|Francis Beaumont and John Fletcher|Philaster|c. 1609|tragicomedy
c17|John Ford|'Tis Pity She's a Whore|c. 1633|tragedy
c17|Robert Herrick|Hesperides|1648|poems
c17|Robert Burton|The Anatomy of Melancholy|1621|prose study
c17|Thomas Hobbes|Leviathan|1651|political philosophy
neo|Samuel Pepys|Diary|written 1660–1669|diary
neo|William Wycherley|The Country Wife|1675|comedy of manners
neo|John Gay|The Beggar's Opera|1728|ballad opera
neo|Thomas Gray|Elegy Written in a Country Churchyard|1751|elegy
vic|William Makepeace Thackeray|Vanity Fair|1847–1848|novel
vic|Elizabeth Gaskell|North and South|1854–1855|novel
vic|Wilkie Collins|The Moonstone|1868|detective novel
vic|Matthew Arnold|Dover Beach|1867|poem
vic|Christina Rossetti|Goblin Market|1862|narrative poem
vic|Gerard Manley Hopkins|The Windhover|written 1877|sonnet
vic|H. G. Wells|The Time Machine|1895|science fiction
edw|Joseph Conrad|Heart of Darkness|1899/1902|novella
edw|J. M. Barrie|Peter Pan|1904 (play)|play
edw|Arthur Conan Doyle|The Hound of the Baskervilles|1901–1902|detective novel
edw|G. K. Chesterton|The Man Who Was Thursday|1908|novel
mod|Ford Madox Ford|The Good Soldier|1915|novel
mod|Dorothy Richardson|Pointed Roofs|1915|novel
mid|Graham Greene|The Power and the Glory|1940|novel
mid|Dylan Thomas|Under Milk Wood|1954|play for voices
mid|John Osborne|Look Back in Anger|1956|play
mid|Kingsley Amis|Lucky Jim|1954|campus novel
post|Anthony Burgess|A Clockwork Orange|1962|dystopian novel
post|Jean Rhys|Wide Sargasso Sea|1966|retelling
post|Tom Stoppard|Rosencrantz and Guildenstern Are Dead|1966|play
post|John Fowles|The French Lieutenant's Woman|1969|metafiction
post|Angela Carter|The Bloody Chamber|1979|retold tales
post|Julian Barnes|Flaubert's Parrot|1984|novel
post|A. S. Byatt|Possession|1990|novel
post|Philip Larkin|The Whitsun Weddings|1964|poems
post|Harold Pinter|The Homecoming|1965|play
wor|Wole Soyinka|Death and the King's Horseman|1975|play
wor|Arundhati Roy|The God of Small Things|1997|novel`);
const EK_TR=rows(`io|Sakalar (sözlü destan)|Alp Er Tunga Destanı||destan
io|Hunlar (sözlü destan)|Oğuz Kağan Destanı||destan
io|Göktürkler (sözlü destan)|Ergenekon Destanı||destan
io|Uygurlar (sözlü destan)|Göç Destanı||destan
io|Kırgızlar (sözlü destan)|Manas Destanı||destan
tek|Mevlânâ Celâleddîn-i Rûmî|Mesnevi (Farsça)|13. yy|mesnevi
tek|Hacı Bektaş Veli|Makalat|13. yy|öğretici düzyazı
tek|Âşık Paşa|Garibname|1330|mesnevi
tek|Kaygusuz Abdal|Budalaname|15. yy|öğretici düzyazı
tek|Eşrefoğlu Rumi|Müzekki'n-Nüfus|1448|öğretici düzyazı
tek|Pir Sultan Abdal|"Ötme bülbül ötme, şen değil bağım"|16. yy|nefes
asi|Köroğlu|"Benden selam olsun Bolu Beyi'ne"|16. yy|koçaklama
asi|Karacaoğlan|"İncecikten bir kar yağar"|17. yy|koşma
asi|Kayıkçı Kul Mustafa|Genç Osman Destanı|17. yy|destan
asi|Âşık Ömer|Şairname|17. yy|manzum eser
asi|Dadaloğlu|"Kalktı göç eyledi Avşar elleri"|19. yy|koçaklama
asi|Bayburtlu Zihni|Sergüzeştname|19. yy|manzum eser
div|Şeyhi|Harname|15. yy|mesnevi (hiciv)
div|Taşlıcalı Yahya|Şehzade Mustafa Mersiyesi|1553|mersiye
div|Babür Şah|Babürname|16. yy|anı
div|Nedim|İstanbul Kasidesi|18. yy|kaside
div|Yirmisekiz Mehmed Çelebi|Paris Sefaretnamesi|1721|sefaretname
bag|Hüseyin Rahmi Gürpınar|Kuyruklu Yıldız Altında Bir İzdivaç|1912|roman
bag|Ahmet Rasim|Eşkâl-i Zaman|1918|fıkra
bag|Mehmet Âkif Ersoy|İstiklal Marşı|1921|şiir
fa|Emin Bülent Serdaroğlu|Kin|1910'lar|şiir
fa|Tahsin Nahit|Ruh-ı Bikayd|1910|şiir
fa|Celâl Sahir Erozan|Beyaz Gölgeler|1909|şiir
hec|Yusuf Ziya Ortaç|Bizim Yokuş|1966|anı
hec|Halit Fahri Ozansoy|Baykuş|1916|manzum oyun
yed|Yaşar Nabi Nayır|Kahramanlar|1929|şiir
yed|Sabri Esat Siyavuşgil|Odalar ve Sofalar|1933|şiir
yed|Vasfi Mahir Kocatürk|Tunç Sesleri|1935|şiir
yed|Cevdet Kudret|Birinci Perde|1929|şiir
yed|Kenan Hulusi Koray|Bir Yudum Su|1929|hikâye
gar|Orhan Veli Kanık|"İstanbul'u Dinliyorum"|1947|şiir
gar|Orhan Veli Kanık|Destan Gibi|1946|şiir
gar|Orhan Veli Kanık|Karşı|1949|şiir
gar|Oktay Rifat|Güzelleme|1945|şiir
gar|Melih Cevdet Anday|Telgrafhane|1952|şiir
gar|Oktay Rifat|Yaşayıp Ölmek, Aşk ve Avarelik Üstüne Şiirler|1945|şiir
gar|Melih Cevdet Anday|Rahatı Kaçan Ağaç|1946|şiir
iki|Cemal Süreya|Göçebe|1965|şiir
iki|Edip Cansever|Ben Ruhi Bey Nasılım|1976|şiir`);
/* Eşleştirmede yan yana gelince iki doğru cevap çıkaran satırlar listeden alınmaz */
const ATLA=['Garip'];
/* Türler ve biçimler: iki edebiyattaki karşılıklar */
const TURLER=rows(`Epic|Destan|İkisi de bir topluluğun kahramanını yüceltir ve sözlü gelenekten gelir.|İngilizcede tek uzun metin (Beowulf) öne çıkar; Türk destanları birçok kola ayrılır.
Sonnet|Gazel|İkisi de kısa, kuralı katı ve çoğunlukla aşkı anlatan şiirlerdir.|Sonnet 14 dizedir ve bir düşünceyi geliştirir; gazelde her beyit kendi başına da anlamlıdır.
Ode|Kaside|İkisi de yüksek sesle, övgüyle ve törensel bir dille seslenir.|Kasidenin sabit bölümleri vardır (nesib, methiye, fahriye, dua); ode biçimce daha serbesttir.
Elegy|Mersiye, sagu, ağıt|Üçü de bir ölümün ardından söylenir.|Gelenek dönemle ad değiştirir: sagu İslamiyet öncesinde, ağıt halk şiirinde, mersiye divan şiirindedir.
Ballad|Türkü, halk hikâyesi|Halkın dilinde bir olayı anlatır, ezgiyle söylenir, sahibi çoğu zaman bilinmez.|Halk hikâyesi düzyazı ile şiiri karıştırır; ballad baştan sona dizelidir.
Metrical romance|Mesnevi|Aşkı ve macerayı uzun uzun, uyaklı dizelerle anlatır.|Mesnevi beyit beyit uyaklanır; romance'ın dize düzeni metne göre değişir.
Heroic couplet|Beyit|İki dize birlikte bir düşünceyi tamamlar.|Couplet beş vurgulu hece ölçüsüyle, beyit aruzla kurulur.
Satire|Hicviye (divan), taşlama (halk), yergi|Kişileri ve düzeni gülünç göstererek eleştirir.|Türk geleneğinde ad, eserin yazıldığı edebiyata göre değişir.
Riddle|Bilmece|Bir nesneyi adını söylemeden anlatır; ikisi de sözlü kültürün parçasıdır.|Eski İngilizce bilmeceler Exeter Book'ta yazılı ve uzundur; Türk bilmeceleri kısa ve anonimdir.
Morality play|Karagöz, orta oyunu|Kişiler birer tiptir, belli bir özelliği temsil eder.|Morality play din ve ahlak öğretir; Karagöz ve orta oyunu güldürür ve doğaçlamadır.
Blank verse|Serbest müstezat|İkisi de katı uyak düzeninden uzaklaşıp anlatımı rahatlatır.|Blank verse ölçülü ama uyaksızdır; serbest müstezat aruzu korur, dize boyunu değiştirir.
Fable|Fabl|Hayvanlar konuşur, sonunda insana bir ders kalır.|Şeyhi'nin Harname'si ve Şinasi'nin fablları Türk edebiyatının ilk örneklerindendir.`);
/* id | benzerlik türleri | İng. eser | yazar | yıl | Türk eser | yazar | yıl | ortak nokta (TR) | ayrıldıkları yer (TR) | English summary */
const CIFT=rows(`beowulf|tür,hikâye|Beowulf|Anonymous|c. 8th–11th c.|Dede Korkut: Basat'ın Tepegöz'ü Öldürdüğü Boy|Anonim|15.–16. yy'da yazıya geçti|Bir topluluğu tüketen canavarı (Grendel, Tepegöz) tek bir yiğit durdurur. İkisi de sözlü gelenekten yazıya geçmiştir.|Beowulf baştan sona aliterasyonlu şiirdir; Dede Korkut düzyazı ile şiiri karıştırır.|A lone hero saves his people from a monster in a story that began as oral tradition.
canterbury|biçim,anlatı|The Canterbury Tales|Geoffrey Chaucer|c. 1387–1400|Müsameretname|Emin Nihat|1870'ler|Çerçeve hikâye: bir araya gelen kişiler sırayla hikâye anlatır.|Chaucer'ın hacıları yoldadır ve çoğunlukla şiirle anlatır; Emin Nihat'ın dostları kış gecelerinde düzyazıyla anlatır.|Both use a frame: a group of people take turns telling stories.
utopia|tür,konu|Utopia|Thomas More|1516|Kutadgu Bilig|Yusuf Has Hacib|1069–1070|İyi yönetimin nasıl olacağını konuşan kişiler üzerinden anlatır.|Utopia hayalî bir adayı düzyazıyla betimler; Kutadgu Bilig hükümdara öğüt veren bir mesnevidir ve kişileri adalet, mutluluk, akıl ve akıbeti temsil eder.|Both imagine good government through conversation between characters.
romeo|hikâye,konu|Romeo and Juliet|William Shakespeare|c. 1595|Leyla vü Mecnun|Fuzuli|1535–1536|Aileler yüzünden kavuşamayan iki sevgili, sonunda ölüm.|Romeo and Juliet dünyevi bir aşk tragedyasıdır; Mecnun'un aşkı Leyla'dan geçip ilahi aşka varır.|Two lovers are kept apart by their families, and both stories end in death.
pilgrim|tür,biçim,hikâye|The Pilgrim's Progress|John Bunyan|1678|Hüsn ü Aşk|Şeyh Galip|1783|Alegorik yolculuk: kişilerin adı bir kavramdır ve yol, insanın iç yolculuğudur.|Bunyan'da Christian Göksel Şehir'e yürür ve metin düzyazıdır; Galip'te Aşk, Kalp ülkesine gider ve metin mesnevidir.|An allegorical journey in which the characters are named after ideas.
harname|tür,anlatı,konu|Animal Farm|George Orwell|1945|Harname|Şeyhi|15. yy|Hayvanlar üzerinden toplumdaki eşitsizliği eleştiren hiciv.|Harname öküzlere özenip kulağından ve kuyruğundan olan bir eşeği anlatan kısa bir mesnevidir; Orwell bir devrimin bozulmasını romanla anlatır.|Animals stand for people in a satire about inequality.
macflecknoe|tür,anlatı|Mac Flecknoe|John Dryden|1682|Zafername|Ziya Paşa|1868|Över gibi yaparak yerer: abartılı övgünün kendisi hicivdir.|Dryden rakip bir şairi, Ziya Paşa ise Sadrazam Âli Paşa'yı hedef alır.|Mock praise: the poem laughs at its target by praising him too much.
gulliver|tür,anlatı|Gulliver's Travels|Jonathan Swift|1726|Seyahatname|Evliya Çelebi|17. yy|Birinci ağızdan gezi anlatımı ve bol abartı.|Evliya gerçekten gezdiği yerleri süsleyerek anlatır; Gulliver'ın gezileri baştan sona kurmacadır ve İngiliz toplumunu yerer.|A first-person traveller tells us about strange places with plenty of exaggeration.
dictionary|tür,biçim|A Dictionary of the English Language|Samuel Johnson|1755|Divanü Lügati't-Türk|Kaşgarlı Mahmud|1072–1074|Kelimeleri şiirlerden ve sözlerden alınan örneklerle açıklayan büyük sözlük.|Johnson İngilizceyi İngilizce ile açıklar; Kaşgarlı Türkçeyi Araplara öğretmek için Arapça yazar ve sözlü edebiyat ürünlerini de saklar.|A great dictionary that explains words with quotations from literature.
stoops|tür,konu|She Stoops to Conquer|Oliver Goldsmith|1773|Şair Evlenmesi|Şinasi|yazılışı 1859|Evlilik düzenleri ve yanlış anlamalar üzerine kurulu, gelenekleri güldürerek eleştiren komedi.|Şair Evlenmesi tek perdeliktir, görücü usulünü eleştirir ve orta oyunundan izler taşır; Goldsmith'in oyunu beş perdedir.|A comedy of tricks and misunderstandings about marriage customs.
shandy|anlatı,biçim|Tristram Shandy|Laurence Sterne|1759–1767|Müşahedat|Ahmet Mithat Efendi|1891|Romanın yazılışı romanın konusu olur; anlatıcı okurla konuşur ve kurguyu açık eder.|Sterne anlatıyı durmadan böler; Ahmet Mithat romana kendi adıyla girer ve kişilerle birlikte yazar.|Early metafiction: the book talks about how it is being written.
udolpho|tür,anlatı|The Mysteries of Udolpho|Ann Radcliffe|1794|Gulyabani|Hüseyin Rahmi Gürpınar|1913|Korkutucu bir ev, doğaüstü görünen olaylar ve sonunda akla uygun bir açıklama.|Radcliffe gerilim ve duygu arar; Hüseyin Rahmi batıl inancı güldürerek eleştirir.|The supernatural is explained in the end.
dracula|hikâye,tür|Dracula|Bram Stoker|1897|Kazıklı Voyvoda|Ali Rıza Seyfi|1928|Bu bir benzerlikten fazlası: Kazıklı Voyvoda, Dracula'nın Türkçeye serbest uyarlamasıdır.|Olay İstanbul'a taşınır, kahramanlar Türk olur ve metne Kurtuluş Savaşı sonrası milli duygular eklenir.|The Turkish novel is a free adaptation of Stoker's, moved to Istanbul.
northanger|konu,anlatı|Northanger Abbey|Jane Austen|1817|Araba Sevdası|Recaizade Mahmut Ekrem|1896|Okuduğu romanları gerçek sanan kahraman; yazar onunla ince ince alay eder.|Catherine korku romanlarına, Bihruz Fransız aşk romanlarına kapılır. Bihruz üzerinden yanlış Batılılaşma da eleştirilir.|A hero who reads too many novels misreads real life.
oroonoko|konu,hikâye|Oroonoko|Aphra Behn|1688|Sergüzeşt|Samipaşazade Sezai|1888|Kölelik ve köleliğin yok ettiği bir aşk.|Oroonoko köleleştirilen bir prenstir ve isyan eder; Dilber küçük yaşta satılan bir kızdır, Nil'e atlayarak ölür.|Slavery destroys a love story.
manifesto|biçim,anlatı|Lyrical Ballads|William Wordsworth and Samuel Taylor Coleridge|1798 (preface 1800)|Garip|Orhan Veli Kanık, Oktay Rifat, Melih Cevdet Anday|1941|Ortak kitap ve şiiri değiştiren bir ön söz: süslü şiir dili yerine sıradan insanın konuşması.|Wordsworth ve Coleridge ölçüyü bırakmaz; Garipçiler ölçüyü ve uyağı da atar.|A joint book with a preface that asks for the language of ordinary people.
memoriam|tür,konu|In Memoriam A.H.H.|Alfred, Lord Tennyson|1850|Makber|Abdülhak Hamit Tarhan|1885|Sevilen birinin ölümüyle yazılmış, ölümü ve inancı sorgulayan uzun ağıt.|Tennyson arkadaşı Arthur Hallam'a, Hamit eşi Fatma Hanım'a yazar.|A book-length elegy that questions death and faith.
autumn|konu,biçim|To Autumn|John Keats|1819|Elhan-ı Şita|Cenap Şahabettin|1897|Bir mevsimi sesin ve görüntünün müziğiyle anlatan şiir.|Keats sonbaharın bolluğunu, Cenap yağan karın sesini ve hareketini verir.|A season painted with sound and image.
heights|hikâye,konu|Wuthering Heights|Emily Brontë|1847|Kuyucaklı Yusuf|Sabahattin Ali|1937|Bir aileye alınan yabancı çocuk, evin kızına âşık olur ve çevresine hiç uyamaz.|Heathcliff intikam peşindedir; Yusuf dürüsttür, onu ezen kasabanın adaletsiz düzenidir.|An adopted outsider loves the daughter of the house and never fits in.
expectations|konu,hikâye|Great Expectations|Charles Dickens|1860–1861|Mai ve Siyah|Halit Ziya Uşaklıgil|1897|Büyük hayalleri olan gencin hayal kırıklığıyla olgunlaşması.|Pip hatalarından ders alıp dönebilir; Ahmet Cemil'in mavi hayalleri siyah bir gecede biter.|A young man's great hopes turn into disappointment.
hardtimes|konu|Hard Times|Charles Dickens|1854|Bereketli Topraklar Üzerinde|Orhan Kemal|1954|Fabrikada ve tarlada ezilen işçiler, insanı makine sayan düzen.|Dickens hayalî bir sanayi şehrini, Orhan Kemal Çukurova'ya çalışmaya giden üç köylüyü anlatır.|Workers are crushed by a system that treats people like machines.
moonstone|anlatı,biçim|The Moonstone|Wilkie Collins|1868|Benim Adım Kırmızı|Orhan Pamuk|1998|Bir suçu, sırayla konuşan birçok birinci ağız anlatıcı çözer.|Collins'in anlatıcıları tanıktır; Pamuk'ta ölü bir adam, bir ağaç ve bir renk de konuşur.|A crime is told by many first-person narrators in turn.
soldier|konu|The Soldier|Rupert Brooke|1914|Çanakkale Şehitlerine|Mehmet Âkif Ersoy|1924 (Âsım)|Birinci Dünya Savaşı'nda vatan için ölmeyi yücelten şiir.|Brooke savaşın başında bir sonnet yazar; Âkif aruzla, savaşın şiddetini de gösteren uzun bir bölüm yazar.|A First World War poem that honours dying for one's country.
beggar|tür,konu,biçim|The Beggar's Opera|John Gay|1728|Keşanlı Ali Destanı|Haldun Taner|1964|Şarkılı oyun: bir suçlu kahraman sayılır, asıl suçlanan toplumdur.|Gay'in eseri Brecht'in Üç Kuruşluk Opera'sına kaynak oldu; Taner de epik tiyatroyu Türk geleneğiyle birleştirdi.|A play with songs in which a criminal becomes a hero and society is the real target.
robin|hikâye,konu|A Gest of Robyn Hode|Anonymous|c. 1500|İnce Memed|Yaşar Kemal|1955|Zalime karşı dağa ya da ormana çıkan, yoksulun yanında duran soylu eşkıya.|Robin Hood balladlarda yaşar; İnce Memed modern bir romandır ama Köroğlu geleneğinden beslenir.|The noble outlaw who stands with the poor.
passage|konu|A Passage to India|E. M. Forster|1924|Yaban|Yakup Kadri Karaosmanoğlu|1932|Aynı toprakta yaşayan iki dünyanın birbirini anlayamaması.|Forster'da uçurum sömürgeci ile Hindistan halkı, Yaban'da aydın ile köylü arasındadır.|Two worlds share one land but cannot understand each other.
dalloway|anlatı,biçim|Mrs Dalloway|Virginia Woolf|1925|Ölmeye Yatmak|Adalet Ağaoğlu|1973|Kısacık bir sürede geçen olay, bilinç akışıyla bütün bir hayatı ve toplumu açar.|Clarissa'nın bir günü, Aysel'in ise bir otel odasında geçirdiği bir buçuk saate yakın süre anlatılır.|A very short time opens a whole life through stream of consciousness.
ulysses|anlatı,biçim|Ulysses|James Joyce|1922|Tutunamayanlar|Oğuz Atay|1971–1972|Bilinç akışı, noktalamasız bölüm, parodi ve bir romanda birçok metin türü.|Joyce Dublin'de tek bir günü Odysseia'ya yaslar; Atay, Selim'in ölümünü araştıran Turgut üzerinden aydının yalnızlığını anlatır.|Stream of consciousness, parody and many text types in one novel.
rye|konu,anlatı|The Catcher in the Rye|J. D. Salinger (American)|1951|Aylak Adam|Yusuf Atılgan|1959|Şehirde dolaşan, çevresini sahte bulan yalnız kahraman.|Holden on altı yaşındadır ve kendi anlatır; C. yetişkindir, parası vardır ve onu çoğunlukla dışarıdan bir anlatıcı izler.|A lonely man walks the city and finds everyone false.`);
const BENZER={tür:'Tür',hikâye:'Hikâye',biçim:'Biçim',anlatı:'Anlatı',konu:'Konu'};
return {EN,TR,MAP,OZEL,EK_EN,EK_TR,ATLA,TURLER,CIFT,BENZER};
});
