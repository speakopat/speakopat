var SPK=window.SPK=window.SPK||{};
SPK.lang="de";
SPK.units=[
{id:"du1",n:1,title:"Die Grundlagen",tr:"Temel yapılar: artikeller (der/die/das), çoğul, sein/haben, cümle sırası",color:"#dd0000",topics:[
 {id:"d-artikel",lv:"A1",title:"Artikel und Genus: der, die, das",tr:"Belirli ve belirsiz artikeller: eril, dişil, nötr",
  rules:["Almancada her ismin üç cinsiyetten biri vardır: <b>der</b> (eril / maskulin), <b>die</b> (dişil / feminin), <b>das</b> (nötr / neutrum). Çoğulda hepsi <b>die</b> olur.","Tüm isimler Almancada <b>BÜYÜK harfle</b> yazılır: <i>der Tisch, die Schule, das Buch</i>.","Belirsiz artikel (\"bir\"): eril ve nötr <b>ein</b> (<i>ein Mann, ein Kind</i>), dişil <b>eine</b> (<i>eine Frau</i>). Olumsuz: <b>kein / keine</b>.","İpucu sonlar: <b>-ung, -heit, -keit, -schaft, -tion, -e</b> (çoğu) → <b>die</b>; <b>-chen, -lein, -ment, -um</b> → <b>das</b>; günler, aylar, mevsimler, <b>-er, -ling, -ismus</b> → <b>der</b>."],
  form:[["Eril (m.)","der / ein / kein","der Lehrer, ein Hund"],["Dişil (f.)","die / eine / keine","die Zeitung, eine Lampe"],["Nötr (n.)","das / ein / kein","das Mädchen, ein Auto"],["Çoğul (pl.)","die / — / keine","die Bücher, keine Kinder"]],
  ex:[["Der Kaffee ist heiß, aber die Milch ist kalt.","Kahve sıcak ama süt soğuk."],["Das Mädchen liest ein interessantes Buch.","Kız çocuğu ilginç bir kitap okuyor."],["Ich habe kein Auto, aber ein Fahrrad.","Arabam yok ama bir bisikletim var."]],
  q:[["mc","___ Zeitung liegt auf dem Tisch.",["Der","Die","Das","Ein"],1,"-ung ile biten isimler daima dişildir → die."],["mc","___ Mädchen spielt im Park.",["Der","Die","Das","Eine"],2,"-chen ile biten küçültme isimleri daima nötrdür → das."],["mc","Ich habe ___ Zeit. (no time)",["kein","keinen","keine","nicht"],2,"die Zeit (dişil) → keine Zeit."],["gap","___ Montag ist mein Lieblingstag.",["Der","der"],"Günler erildir → der."],["mc","Welcher Artikel passt? ___ Freiheit",["der","die","das","den"],1,"-heit ile biten isimler dişildir → die."],["gap","Das ist ___ (a) Haus.",["ein"],"das Haus (nötr) → ein."]],
  kw:"der · die · das · ein · eine · kein",tip:"Her yeni kelimeyi artikeli ve çoğuluyla birlikte ezberle: sadece \"Tisch\" değil, \"der Tisch, die Tische\".",mist:[["die Mädchen","das Mädchen"],["nicht Geld","kein Geld"]]},
 {id:"d-plural",lv:"A1",title:"Der Plural",tr:"İsimlerde çoğul ekleri",
  rules:["Almancada tek bir çoğul eki yoktur; 5 ana kalıp vardır: <b>-e</b> (der Tag → die Tage), <b>-er</b> (das Kind → die Kinder), <b>-(e)n</b> (die Frau → die Frauen), <b>-s</b> (das Auto → die Autos) ve <b>değişmeyen</b> (der Lehrer → die Lehrer).","Bazı isimlerde çoğulda ünlü incelir (<b>Umlaut</b>): <i>der Apfel → die Äpfel, das Haus → die Häuser, die Stadt → die Städte</i>.","Çoğul belirli artikel her zaman <b>die</b>'dir."],
  form:[["-e / ¨-e","der Tisch → die Tische","der Stuhl → die Stühle"],["-er / ¨-er","das Kind → die Kinder","das Buch → die Bücher"],["-(e)n","die Lampe → die Lampen","die Studentin → die Studentinnen"],["-s","das Foto → die Fotos","das Handy → die Handys"]],
  ex:[["Die Bücher liegen auf dem Regal.","Kitaplar rafta duruyor."],["Wir haben zwei Hunde und drei Katzen.","İki köpeğimiz ve üç kedimiz var."]],
  q:[["mc","Plural von «das Buch»:",["die Buche","die Buchs","die Bücher","die Buchen"],2,"das Buch → die Bücher (Umlaut + -er)."],["mc","Plural von «die Frau»:",["die Fraue","die Frauen","die Frauer","die Fraus"],1,"die Frau → die Frauen."],["mc","Plural von «das Auto»:",["die Autoe","die Auton","die Autos","die Äuter"],2,"Yabancı / -o ile bitenler → -s."],["gap","ein Apfel → zwei ___",["Äpfel"],"Umlaut ile çoğul: die Äpfel."],["mc","Plural von «das Kind»:",["die Kinde","die Kinder","die Kinden","die Kinds"],1,"das Kind → die Kinder."]],
  kw:"-e · -er · -(e)n · -s · Umlaut",tip:"Dişil -e ile biten neredeyse tüm isimler -n alır: die Lampe → die Lampen."},
 {id:"d-seinhaben",lv:"A1",title:"Sein, haben und Personalpronomen",tr:"Olmak (sein), sahip olmak (haben) ve şahıs zamirleri",
  rules:["Zamirler: <b>ich, du, er/sie/es, wir, ihr, sie</b> ve resmî <b>Sie</b> (büyük S!).","<b>sein</b> (olmak): ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.","<b>haben</b> (sahip olmak): ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.","Almancada özne zamiri (Türkçedeki gibi) <b>düşmez</b>: <i>Ich bin müde</i> (sadece \"Bin müde\" denmez)."],
  form:[["ich","bin","habe"],["du","bist","hast"],["er / sie / es","ist","hat"],["wir / sie / Sie","sind","haben"],["ihr","seid","habt"]],
  ex:[["Ich bin sechzehn Jahre alt und komme aus İzmir.","On altı yaşındayım ve İzmirliyim."],["Habt ihr heute viel Hausaufgaben?","Bugün çok ödeviniz var mı?"]],
  q:[["mc","Wir ___ aus der Türkei.",["bin","bist","sind","seid"],2,"wir → sind."],["mc","Er ___ eine Schwester.",["habe","hast","hat","haben"],2,"er → hat."],["gap","Wie alt ___ du? (sein)",["bist"],"du → bist."],["gap","Ihr ___ sehr nett! (sein)",["seid"],"ihr → seid."],["mc","Frau Müller, ___ Sie Zeit?",["hast","habt","hat","haben"],3,"Resmî Sie → haben."]],
  kw:"bin · bist · ist · habe · hast · hat",tip:"ihr seid (t ile değil d ile!) ve sie sind farkına dikkat et.",mist:[["ihr seit","ihr seid"],["Ich habe 16 Jahre","Ich bin 16 Jahre alt"]]},
 {id:"d-satzbau",lv:"A1",title:"Satzbau: V2-Regel und Fragen",tr:"Cümle dizilimi: fiil daima 2. sırada!",
  rules:["Düz cümlede çekimli fiil <b>daima 2. ögedir</b> (V2 kuralı): <i>Ich <b>lerne</b> heute Deutsch.</i> / <i>Heute <b>lerne</b> ich Deutsch.</i> (Zaman başa gelince özne fiilin arkasına geçer!)","<b>W-soruları</b> (wer, was, wo, wann, wie, warum): soru sözcüğü 1. sırada, fiil 2. sırada: <i>Wo <b>wohnst</b> du?</i>","<b>Evet/Hayır soruları</b>: fiil 1. sıraya geçer: <i><b>Sprichst</b> du Deutsch?</i>"],
  form:[["Düz cümle","Özne + FİİL + diğer","Ich gehe morgen ins Kino."],["Vurgulu başlangıç","Zaman/Yer + FİİL + Özne","Morgen gehe ich ins Kino."],["Evet/Hayır sorusu","FİİL + Özne + …?","Kommst du mit?"],["W-Sorusu","W-kelime + FİİL + Özne?","Wann beginnt der Film?"]],
  ex:[["Am Wochenende besuche ich meine Großeltern.","Hafta sonu büyükanne ve büyükbabamı ziyaret ediyorum."],["Wohnst du in Berlin oder in München?","Berlin'de mi yoksa Münih'te mi yaşıyorsun?"]],
  q:[["mc","Welche Wortstellung ist richtig?",["Heute ich gehe zur Schule.","Heute gehe ich zur Schule.","Gehe heute ich zur Schule.","Ich heute gehe zur Schule."],1,"Zaman 1. sırada, fiil 2. sırada (V2)."],["mc","___ wohnst du? — In Ankara.",["Wer","Was","Wo","Wann"],2,"Yer sorusu → Wo."],["gap","Morgen ___ (fahren) wir nach Hamburg.",["fahren"],"V2: Morgen + fahren + wir."],["mc","Ja/Nein-Frage: Welche ist richtig?",["Du sprichst Deutsch?","Sprichst du Deutsch?","Deutsch sprichst du?","Du Deutsch sprichst?"],1,"Evet/Hayır sorusunda fiil 1. sıradadır."]],
  kw:"V2-Regel · W-Fragen · Inversion",tip:"Cümlenin başına \"Heute\", \"Morgen\", \"In der Schule\" koyduğunda hemen ardından fiili getir!",mist:[["Morgen ich komme","Morgen komme ich"]]}
]},
{id:"du2",n:2,title:"Präsens & Modalverben",tr:"Şimdiki/geniş zaman, düzensiz ve ayrılabilir fiiller, kip fiilleri",color:"#e67e22",topics:[
 {id:"d-praesens",lv:"A1",title:"Präsens: regelmäßige Verben",tr:"Düzenli fiil çekimi (-e, -st, -t, -en, -t, -en)",
  rules:["Almanca Präsens hem şimdiki zamanı hem geniş zamanı hem de yakın geleceği karşılar.","Kök + ekler: ich <b>-e</b>, du <b>-st</b>, er/sie/es <b>-t</b>, wir <b>-en</b>, ihr <b>-t</b>, sie/Sie <b>-en</b>.","Kökü -t, -d ile biten fiillerde okunurluk için araya <b>-e-</b> girer: <i>arbeiten → du arbeit<b>e</b>st, er arbeit<b>e</b>t</i>."],
  form:[["ich","-e","ich lerne"],["du","-st","du lernst"],["er/sie/es","-t","sie lernt"],["wir / sie / Sie","-en","wir lernen"],["ihr","-t","ihr lernt"]],
  ex:[["Wir spielen jeden Samstag Fußball.","Her cumartesi futbol oynarız."],["Er arbeitet in einem Krankenhaus.","O bir hastanede çalışıyor."]],
  q:[["mc","Du ___ (lernen) sehr schnell.",["lerne","lernst","lernt","lernen"],1,"du → -st."],["mc","Sie (singular) ___ (arbeiten) heute.",["arbeitst","arbeitet","arbeiten","arbeite"],1,"Kök -t ile biter → arbeitet."],["gap","Wir ___ (wohnen) in einer großen Stadt.",["wohnen"],"wir → -en."],["gap","Ihr ___ (hören) gern Musik.",["hört"],"ihr → -t."]],
  kw:"-e · -st · -t · -en · -t · -en",tip:"\"ich\" ve \"wir/sie\" kolay; en çok \"du (-st)\" ve \"er/sie/es/ihr (-t)\" eklerine dikkat et."},
 {id:"d-starke",lv:"A1",title:"Starke Verben (Vokalwechsel)",tr:"Ünlü değişimi yapan güçlü fiiller (sprechen, lesen, fahren)",
  rules:["Bazı sık fiillerde sadece <b>du</b> ve <b>er/sie/es</b> şahıslarında kök ünlüsü değişir.","<b>e → i</b>: sprechen (du sprichst), essen (er isst), geben (sie gibt), helfen (du hilfst), nehmen (er nimmt).","<b>e → ie</b>: lesen (du liest), sehen (er sieht). <b>a → ä</b>: fahren (du fährst), schlafen (er schläft), laufen (sie läuft)."],
  form:[["sprechen (e→i)","du sprichst, er spricht","Wir sprechen Deutsch."],["lesen (e→ie)","du liest, er liest","Sie liest ein Buch."],["fahren (a→ä)","du fährst, er fährt","Er fährt mit dem Bus."],["nehmen (e→i)","du nimmst, er nimmt","Sie nimmt einen Tee."]],
  ex:[["Mein Bruder spricht drei Sprachen.","Erkek kardeşim üç dil konuşuyor."],["Fährst du morgen mit dem Zug?","Yarın trenle mi gidiyorsun?"]],
  q:[["mc","Er ___ (sprechen) sehr gut Deutsch.",["sprecht","spricht","spreche","sprichst"],1,"e → i: er spricht."],["mc","Du ___ (fahren) zu schnell!",["fahrst","fährst","fährt","fahren"],1,"a → ä: du fährst."],["gap","Sie ___ (lesen) gern Romane.",["liest"],"e → ie: sie liest."],["mc","Was ___ (nehmen) du zum Frühstück?",["nehmst","nimst","nimmst","nimmt"],2,"nehmen → du nimmst."]],
  kw:"e→i · e→ie · a→ä",tip:"Ünlü değişimi YALNIZCA du ve er/sie/es için olur; wir ve ihr daima düzenlidir!"},
 {id:"d-trennbar",lv:"A2",title:"Trennbare Verben",tr:"Ayrılabilir fiiller (aufstehen, einkaufen, mitkommen)",
  rules:["<b>ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-</b> gibi vurgulu ön ekli fiiller düz cümlede ayrılır.","Çekimli fiil 2. sırada kalır, <b>ön ek cümlenin EN SONUNA</b> gider: <i>Ich <b>stehe</b> um sieben Uhr <b>auf</b>.</i>","<b>be-, emp-, ent-, er-, ge-, ver-, zer-</b> ön ekleri AYRILMAZ: <i>Ich <b>verstehe</b> dich.</i>"],
  form:[["aufstehen","Ich stehe früh auf.","Sabah erken kalkarım."],["einkaufen","Wir kaufen im Supermarkt ein.","Süpermarkette alışveriş yaparız."],["anrufen","Rufst du mich heute Abend an?","Bu akşam beni arar mısın?"],["verstehen (ayrılmaz)","Ich verstehe die Frage.","Soruyu anlıyorum."]],
  ex:[["Der Zug kommt um 18:30 Uhr in Köln an.","Tren saat 18:30'da Köln'e varıyor."],["Mach bitte das Fenster auf!","Lütfen pencereyi aç!"]],
  q:[["mc","Ich ___ jeden Tag um 7 Uhr ___ (aufstehen).",["aufstehe … —","stehe … auf","stehe … an","auf … stehe"],1,"auf- ön eki cümle sonuna gider."],["mc","Welches Verb ist NICHT trennbar?",["aufmachen","einkaufen","verstehen","mitkommen"],2,"ver- ön eki asla ayrılmaz."],["gap","Wann ___ der Film ___? (anfangen → fängt … an)",["fängt ... an","fängt an"],"-an sona gider: Wann fängt der Film an?"],["mc","Sie ___ ihren Freund ___ (anrufen).",["ruft … an","anruft … —","ruft … auf","an … ruft"],0,"anrufen → ruft … an."]],
  kw:"aufstehen · einkaufen · Satzklammer",tip:"Almanca \"cümle kıskacı\" (Satzklammer): 2. sıradaki fiil ile cümle sonundaki ön ek cümleyi kucaklar!"},
 {id:"d-modal",lv:"A1",title:"Modalverben",tr:"Kip fiilleri: können, müssen, wollen, dürfen, sollen, mögen",
  rules:["Modal fiillerde <b>ich</b> ve <b>er/sie/es</b> biçimleri aynıdır ve <b>-e/-t eki almaz</b>: <i>ich kann / er kann, ich muss / er muss, ich will / er will</i>.","Cümlede modal fiil 2. sırada, <b>ana fiil mastar hâlinde cümlenin EN SONUNDA</b> yer alır: <i>Ich <b>kann</b> gut <b>schwimmen</b>.</i>","<b>möchten</b> (istemek, kibar): <i>Ich möchte einen Kaffee, bitte.</i>"],
  form:[["können (-ebilmek)","ich/er kann, du kannst","Ich kann Gitarre spielen."],["müssen (zorunda)","ich/er muss, du musst","Wir müssen lernen."],["wollen (istemek)","ich/er will, du willst","Er will Arzt werden."],["dürfen (izinli)","ich/er darf, du darfst","Hier darf man nicht rauchen."]],
  ex:[["Darf ich das Fenster öffnen?","Pencereyi açabilir miyim?"],["Wir müssen morgen früh aufstehen.","Yarın erken kalkmak zorundayız."]],
  q:[["mc","Ich ___ sehr gut schwimmen. (können)",["kanne","kann","könne","kannst"],1,"Modal fiilde ich = er: kann."],["mc","Hier ___ man nicht fotografieren. (not allowed)",["muss","will","darf","kannst"],2,"Yasak / izin → dürfen."],["gap","Sie ___ (wollen) nach Deutschland reisen.",["will"],"sie (tekil) → will."],["mc","Welche Wortstellung ist richtig?",["Ich muss lernen für die Prüfung.","Ich muss für die Prüfung lernen.","Ich für die Prüfung muss lernen.","Muss ich lernen für die Prüfung."],1,"Mastar cümlenin en sonuna gider."]],
  kw:"können · müssen · wollen · dürfen · sollen",tip:"Modal fiil + sonda mastar: tıpkı ayrılabilir fiiller gibi cümle kıskacı!"}
]},
{id:"du3",n:3,title:"Die vier Fälle (Kasus)",tr:"İsmin dört hâli: Nominativ, Akkusativ, Dativ, Genitiv",color:"#2980b9",topics:[
 {id:"d-akk",lv:"A1",title:"Nominativ und Akkusativ",tr:"Yalın hâl ve -i hâli (der → den!)",
  rules:["<b>Nominativ</b> = özne (Kim? Ne?). <b>Akkusativ</b> = doğrudan nesne (Kimi? Neyi?).","Harika haber: Akkusativ'de SADECE <b>eril (der)</b> değişir! <b>der → den</b>, <b>ein → einen</b>, <b>kein → keinen</b>. die, das ve çoğul die değişmez!","Akkusativ alan sık fiiller: <i>haben, sehen, kaufen, suchen, brauchen, lesen, essen, trinken, lieben, es gibt</i>."],
  form:[["Eril (der)","der → den","Ich sehe den Hund / einen Hund."],["Dişil (die)","die → die","Ich kaufe die Tasche."],["Nötr (das)","das → das","Er liest das Buch."],["Çoğul (die)","die → die","Wir essen die Äpfel."]],
  ex:[["Ich brauche einen neuen Laptop.","Yeni bir dizüstü bilgisayara ihtiyacım var."],["Hast du den Schlüssel gesehen?","Anahtarı gördün mü?"]],
  q:[["mc","Ich kaufe ___ Tisch. (der Tisch)",["der","den","dem","ein"],1,"Eril Akkusativ → den."],["mc","Sie hat ___ Bruder. (der Bruder)",["ein","eine","einen","einem"],2,"Eril belirsiz Akkusativ → einen."],["gap","Es gibt ___ (a) Park in der Nähe. (der Park)",["einen"],"es gibt + Akkusativ → einen."],["mc","Wir trinken ___ Kaffee. (der Kaffee)",["den","der","dem","des"],0,"trinken + Akkusativ → den."]],
  kw:"der → den · ein → einen",tip:"Akkusativ'de tek değişen eril (der → den, ein → einen)!"},
 {id:"d-dat",lv:"A2",title:"Dativ und Verben mit Dativ",tr:"-e hâli (dem/der/dem/den+n) ve Dativ alan fiiller",
  rules:["Dativ (Kime?): <b>der → dem</b>, <b>die → der</b>, <b>das → dem</b>, <b>die (pl.) → den + isim sonuna -n</b> (<i>den Kindern</i>).","Daima Dativ alan sık fiiller: <b>helfen, danken, gehören, gefallen, schmecken, antworten, gratulieren</b>.","Daima Dativ alan edatlar: <b>aus, bei, mit, nach, seit, von, zu</b> (kısaltma: <i>aus-bei-mit-nach-seit-von-zu</i>!)."],
  form:[["der / das","dem / einem","Ich helfe dem Mann."],["die (tekil)","der / einer","Das Buch gehört der Lehrerin."],["die (çoğul)","den (+ -n)","Sie spielt mit den Kindern."],["Kişi zamiri","mir, dir, ihm, ihr, uns, euch, ihnen","Kannst du mir helfen?"]],
  ex:[["Ich fahre jeden Tag mit dem Bus zur Schule.","Her gün okula otobüsle gidiyorum."],["Die Pizza schmeckt mir sehr gut!","Pizza bana çok lezzetli geliyor!"]],
  q:[["mc","Ich helfe ___ Freund. (der Freund)",["den","dem","der","des"],1,"helfen + Dativ; der → dem."],["mc","Sie kommt ___ der Türkei.",["von","aus","zu","bei"],1,"Ülkeden gelmek → aus + Dativ."],["gap","Ich fahre mit ___ (the) Zug. (der Zug)",["dem"],"mit + Dativ → dem."],["mc","Wie geht es ___? (you, informal)",["dich","du","dir","dein"],2,"gehen + Dativ → dir."]],
  kw:"dem · der · dem · den+n · aus bei mit nach seit von zu",tip:"Dativ edatlarını şarkı gibi ezberle: aus, bei, mit, nach, seit, von, zu!"},
 {id:"d-wechsel",lv:"A2",title:"Wechselpräpositionen",tr:"Çift yönlü edatlar: Wo? (Dativ) vs. Wohin? (Akkusativ)",
  rules:["9 edat hem Dativ hem Akkusativ alabilir: <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>.","<b>Wo?</b> (Nerede? — sabit konum) → <b>Dativ</b>: <i>Das Buch liegt <b>auf dem</b> Tisch.</i>","<b>Wohin?</b> (Nereye? — hareket/yön) → <b>Akkusativ</b>: <i>Ich lege das Buch <b>auf den</b> Tisch.</i>"],
  form:[["Wo? (Dativ)","liegen, stehen, sitzen, hängen, sein","Ich bin im (in dem) Kino."],["Wohin? (Akkusativ)","legen, stellen, setzen, hängen, gehen","Ich gehe ins (in das) Kino."]],
  ex:[["Die Katze schläft unter dem Stuhl.","Kedi sandalyenin altında uyuyor. (Wo? → Dativ)"],["Die Katze läuft unter den Stuhl.","Kedi sandalyenin altına koşuyor. (Wohin? → Akkusativ)"]],
  q:[["mc","Das Bild hängt an ___ Wand. (Wo? / die Wand)",["die","der","dem","den"],1,"Wo? → Dativ; die → der."],["mc","Ich hänge das Bild an ___ Wand. (Wohin? / die Wand)",["der","die","dem","den"],1,"Wohin? → Akkusativ; die → die."],["gap","Wir gehen heute ___ (in das → ins) Theater.",["ins","in das"],"Wohin? → Akkusativ: ins."],["mc","Das Handy liegt auf ___ Tisch. (der Tisch)",["den","der","dem","das"],2,"liegen = konum (Wo?) → Dativ: dem."]],
  kw:"Wo? (Dativ) · Wohin? (Akkusativ)",tip:"Kendine tek soru sor: Hareketle yön mü var (Wohin → Akk), yoksa sabit yer mi (Wo → Dat)?"},
 {id:"d-gen",lv:"B1",title:"Der Genitiv",tr:"-in hâli (sahiplik): des/der + -(e)s",
  rules:["<b>Genitiv</b> sahiplik bildirir (Kimin? — <i>Wessen?</i>): <b>der/das → des (+ isim sonuna -s/-es)</b>, <b>die (tekil/çoğul) → der</b>.","Örnek: <i>das Auto <b>des Vaters</b>, die Tasche <b>der Mutter</b>, die Farbe <b>des Hauses</b></i>.","Genitiv alan önemli edatlar: <b>wegen</b> (yüzünden), <b>trotz</b> (-e rağmen), <b>während</b> (sırasında), <b>statt</b> (yerine)."],
  form:[["der / das","des …-(e)s","das Zimmer des Bruders"],["die (tekil/çoğul)","der …","das Dach der Schule"],["Edatlar","wegen, trotz, während, statt","Wegen des Regens bleiben wir zu Hause."]],
  ex:[["Während des Unterrichts sind die Handys aus.","Ders sırasında telefonlar kapalıdır."],["Trotz des schlechten Wetters gehen wir spazieren.","Kötü havaya rağmen yürüyüşe çıkıyoruz."]],
  q:[["mc","Das ist das Buch ___ Lehrers. (der Lehrer)",["dem","den","des","der"],2,"Eril Genitiv → des."],["mc","___ des Regens nehmen wir ein Taxi.",["Wegen","Mit","Für","Durch"],0,"wegen + Genitiv = yağmur yüzünden."],["gap","Die Farbe ___ (the) Tasche gefällt mir. (die Tasche)",["der"],"Dişil Genitiv → der."]],
  kw:"des -(e)s · der · wegen · trotz · während",tip:"Tek heceli eril/nötr isimler Genitiv'de genellikle -es alır: das Haus → des Hauses."}
]},
{id:"du4",n:4,title:"Die Vergangenheit",tr:"Geçmiş zamanlar: Perfekt, Präteritum, Plusquamperfekt",color:"#8e44ad",topics:[
 {id:"d-perfekt",lv:"A2",title:"Das Perfekt (haben vs. sein)",tr:"Konuşma dilinde geçmiş zaman",
  rules:["Almancada günlük konuşmada geçmiş için neredeyse hep <b>Perfekt</b> kullanılır: <b>haben/sein (2. sırada) + Partizip II (en sonda)</b>.","Düzenli Partizip II: <b>ge- + kök + -t</b> (<i>machen → gemacht, lernen → gelernt</i>). <b>-ieren</b> ile bitenler ve ayrılmaz ön ekliler <b>ge- ALMAZ</b> (<i>studiert, verstanden</i>).","<b>sein</b> ile çekilenler: yer değişikliği (<i>gehen → ist gegangen, fahren → ist gefahren, fliegen</i>), durum değişikliği (<i>aufwachen, sterben</i>) ve <i>sein, bleiben, passieren</i>."],
  form:[["Düzenli (haben)","ge-…-t","Ich habe Musik gehört."],["Düzensiz (haben)","ge-…-en","Wir haben einen Film gesehen."],["Hareket (sein)","ist/sind + Partizip II","Sie ist nach Berlin gefahren."],["Ayrılabilir","ön ek + ge + kök","Er hat um 7 Uhr aufgestanden → ist aufgestanden!"]],
  ex:[["Gestern habe ich meine Freunde getroffen.","Dün arkadaşlarımı gördüm."],["Am Sonntag sind wir ans Meer gefahren.","Pazar günü denize gittik."]],
  q:[["mc","Gestern ___ ich nach München gefahren.",["habe","bin","hat","war"],1,"fahren (hareket) → sein → bin."],["mc","Wir haben Deutsch ___ (lernen).",["gelernen","gelernt","lernt","gelernet"],1,"Düzenli: ge + lern + t."],["gap","Er hat das Buch ___ (lesen).",["gelesen"],"Düzensiz: lesen → gelesen."],["mc","Sie hat Medizin ___ (studieren).",["gestudiert","studiert","studieren","gestudieren"],1,"-ieren fiilleri ge- almaz → studiert."]],
  kw:"haben/sein + Partizip II",tip:"Konuşurken geçmiş olaylarda Perfekt kullan; hareket varsa sein, yoksa haben!"},
 {id:"d-praeteritum",lv:"A2",title:"Das Präteritum",tr:"Yazı dili geçmiş zamanı ve sein/haben/Modalverben",
  rules:["<b>Präteritum</b> hikâye, roman ve haberlerde kullanılır; ancak <b>sein (war), haben (hatte), es gibt (es gab)</b> ve <b>modal fiiller (konnte, musste, wollte)</b> günlük konuşmada da Präteritum ile söylenir!","Düzenli ekler: kök + <b>-te, -test, -te, -ten, -tet, -ten</b> (<i>ich lernte, wir spielten</i>)."],
  form:[["sein","war, warst, war, waren","Gestern war ich müde."],["haben","hatte, hattest, hatte, hatten","Wir hatten keine Zeit."],["können / müssen","konnte / musste","Ich konnte nicht schlafen."],["düzenli","machte, spielte, kaufte","Es regnete den ganzen Tag."]],
  ex:[["Als Kind hatte ich einen kleinen Hund.","Çocukken küçük bir köpeğim vardı."],["Wir waren letzten Sommer in Antalya.","Geçen yaz Antalya'daydık."]],
  q:[["mc","Gestern ___ das Wetter wunderbar.",["ist","war","hatte","wurde"],1,"sein Präteritum → war."],["mc","Früher ___ ich nicht gut schwimmen. (können)",["kann","konnte","gekonnt","könnte"],1,"können Präteritum → konnte."],["gap","Letzte Woche ___ (haben) wir eine Prüfung.",["hatten"],"wir → hatten."]],
  kw:"war · hatte · konnte · musste",tip:"Konuşmada bile \"Ich bin gewesen\" yerine \"Ich war\" ve \"Ich habe gehabt\" yerine \"Ich hatte\" de!"},
 {id:"d-plusquam",lv:"B1",title:"Plusquamperfekt",tr:"Geçmişin geçmişi (-mişti): hatte/war + Partizip II",
  rules:["Geçmişteki bir olaydan <b>daha önce</b> gerçekleşmiş olayı anlatır.","Yapı: <b>hatte / war</b> + cümle sonunda <b>Partizip II</b>.","Genellikle <b>nachdem</b> (-den sonra) veya <b>bevor</b> (-den önce) ile kullanılır: <i>Nachdem ich gegessen <b>hatte</b>, ging ich ins Kino.</i>"],
  form:[["haben ile","hatte + Partizip II","Er hatte den Zug verpasst."],["sein ile","war + Partizip II","Sie war schon eingeschlafen."]],
  ex:[["Als ich ankam, war der Film schon angefangen → hatte schon begonnen.","Ben vardığımda film çoktan başlamıştı."]],
  q:[["mc","Nachdem sie die Hausaufgaben gemacht ___, sah sie fern.",["hat","hatte","war","ist"],1,"nachdem + Plusquamperfekt → hatte."],["gap","Als wir ankamen, ___ (sein) er schon gegangen.",["war"],"gehen → sein → war gegangen."]],
  kw:"hatte/war + Partizip II · nachdem",tip:"Önce olan olay Plusquamperfekt, sonra olan Präteritum/Perfekt olur."}
]},
{id:"du5",n:5,title:"Adjektive, Pronomen & Reflexive",tr:"Sıfat çekimi, karşılaştırma, dönüşlü fiiller, iyelik",color:"#16a085",topics:[
 {id:"d-komp",lv:"A2",title:"Komparativ und Superlativ",tr:"Karşılaştırma (-er, als, so… wie) ve en üstünlük (am -sten)",
  rules:["<b>Komparativ</b>: sıfat + <b>-er</b> + <b>als</b>: <i>Berlin ist größ<b>er als</b> München.</i> Eşitlik: <b>so … wie</b> (<i>so groß wie</i>).","<b>Superlativ</b>: <b>am …-sten</b>: <i>am schnellsten, am schönsten</i>.","Önemli düzensizler: <b>gut → besser → am besten</b>, <b>viel → mehr → am meisten</b>, <b>gern → lieber → am liebsten</b>, <b>hoch → höher → am höchsten</b>."],
  form:[["schnell","schneller","am schnellsten"],["gut","besser","am besten"],["viel","mehr","am meisten"],["gern","lieber","am liebsten"]],
  ex:[["Ich trinke lieber Tee als Kaffee.","Çayı kahveden daha çok severim."],["Der Frühling ist genauso schön wie der Herbst.","İlkbahar en az sonbahar kadar güzel."]],
  q:[["mc","Deutsch ist interessant, aber Musik ist noch ___.",["guter","besser","am besten","mehr gut"],1,"gut → besser."],["mc","Mein Bruder ist älter ___ ich.",["wie","als","denn","so"],1,"Karşılaştırmada daima als."],["gap","Ich esse ___ (gern, superlative) Pizza.",["am liebsten"],"gern → lieber → am liebsten."]],
  kw:"-er als · so… wie · am -sten · besser · lieber",tip:"Eşitlikte \"wie\", farkta \"als\" kullan!"},
 {id:"d-reflexiv",lv:"A2",title:"Reflexive Verben",tr:"Dönüşlü fiiller: sich freuen, sich treffen, sich interessieren",
  rules:["Dönüşlü zamirler: ich <b>mich</b>, du <b>dich</b>, er/sie/es/sie/Sie <b>sich</b>, wir <b>uns</b>, ihr <b>euch</b>.","Sık dönüşlü fiiller: <i>sich freuen (sevinmek), sich interessieren für (ilgilenmek), sich treffen (buluşmak), sich beeilen (acele etmek), sich entspannen (dinlenmek)</i>.","Başka bir Akkusativ nesne varsa zamir Dativ olur: <i>Ich wasche <b>mir</b> die Hände.</i>"],
  form:[["ich","mich / mir","Ich freue mich auf den Urlaub."],["du","dich / dir","Interessierst du dich für Sport?"],["er/sie/es","sich","Er beeilt sich."],["wir / ihr","uns / euch","Wir treffen uns um fünf."]],
  ex:[["Ich interessiere mich sehr für Musik und Geschichte.","Müzik ve tarihle çok ilgileniyorum."]],
  q:[["mc","Wir treffen ___ um 18 Uhr vor dem Kino.",["sich","euch","uns","mich"],2,"wir → uns."],["mc","Er freut ___ über das Geschenk.",["mich","dich","sich","ihn"],2,"er → sich."],["gap","Ich wasche ___ (mir/mich) die Hände.",["mir"],"\"die Hände\" Akkusativ olduğu için zamir Dativ (mir) olur."]],
  kw:"mich · dich · sich · uns · euch",tip:"sich freuen AUF = gelecek bir şeye sevinmek; sich freuen ÜBER = olmuş bir şeye sevinmek."},
 {id:"d-adjdek",lv:"B1",title:"Adjektivdeklination",tr:"İsimden önce sıfat çekimi (-e, -en, -er, -es)",
  rules:["Sıfat isimden <b>sonra</b> gelirse çekimlenmez: <i>Das Haus ist <b>groß</b>.</i> İsimden <b>önce</b> gelirse son ek alır: <i>das <b>große</b> Haus</i>.","Belirli artikel (der/die/das) sonrası: çoğunlukla <b>-e</b> (tekil Nominativ) veya <b>-en</b> (diğer neredeyse tüm durumlar, özellikle çoğul ve Dativ/Genitiv!).","Belirsiz artikel (ein/eine) sonrası: cinsiyet işareti sıfata geçer → <i>ein gut<b>er</b> Freund, eine gut<b>e</b> Freundin, ein gut<b>es</b> Buch</i>."],
  form:[["der / die / das (Nom.)","-e","der neue Film, die nette Frau, das alte Haus"],["ein / eine / ein (Nom.)","-er / -e / -es","ein neuer Film, eine nette Frau, ein altes Haus"],["Dativ / Genitiv / Çoğul","-en","mit dem neuen Auto, die jungen Leute"]],
  ex:[["Ich habe einen interessanten Film gesehen.","İlginç bir film izledim."],["Wir wohnen in einer ruhigen Straße.","Sakin bir sokakta yaşıyoruz."]],
  q:[["mc","Das ist ein ___ Buch. (gut)",["gute","guter","gutes","guten"],2,"das Buch + ein → ein gutes Buch."],["mc","Ich spreche mit dem ___ Lehrer. (neu)",["neue","neuer","neuen","neues"],2,"Dativ → her zaman -en."],["gap","Sie trägt eine ___ (rot) Jacke.",["rote"],"die Jacke + eine → rote."]],
  kw:"-e · -en · -er · -es",tip:"Dativ, Genitiv ve çoğulda neredeyse hep -en olduğunu bilmek işin %70'ini çözer!"}
]},
{id:"du6",n:6,title:"Nebensätze & Konnektoren",tr:"Yan cümleler (fiil en sonda!), bağlaçlar ve ilgi cümlecikleri",color:"#2c3e50",topics:[
 {id:"d-neben",lv:"A2",title:"Nebensätze: weil, dass, wenn, obwohl",tr:"Yan cümlelerde fiil EN SONA gider!",
  rules:["<b>weil</b> (çünkü), <b>dass</b> (-diğini), <b>wenn</b> (eğer / -diğinde), <b>obwohl</b> (-e rağmen), <b>ob</b> (-ip -mediği) bağlaçları yan cümle kurar.","Altın kural: Yan cümlede çekimli fiil <b>cümlenin EN SONUNA</b> gider! <i>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</i>","Ama <b>und, aber, oder, denn, sondern</b> (Position 0) sırayı DEĞİŞTİRMEZ: <i>Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.</i>"],
  form:[["weil (çünkü)","Fiil sonda","…, weil ich keine Zeit habe."],["dass (-diğini)","Fiil sonda","Ich hoffe, dass du kommst."],["obwohl (-e rağmen)","Fiil sonda","Obwohl es regnet, gehen wir raus."],["denn (çünkü)","Normal sıra","…, denn ich habe keine Zeit."]],
  ex:[["Ich lerne Deutsch, weil ich in Berlin studieren möchte.","Berlin'de okumak istediğim için Almanca öğreniyorum."],["Wenn ich Zeit habe, lese ich gern.","Vaktim olduğunda okumayı severim."]],
  q:[["mc","Ich komme nicht, weil ich krank ___.",["bin","ich bin","bin ich","sein"],0,"weil → çekimli fiil en sonda: bin."],["mc","Er geht spazieren, ___ es stark regnet.",["weil","obwohl","denn","dass"],1,"Zıtlık (-e rağmen) → obwohl."],["mc","Ich weiß nicht, ___ er heute kommt.",["dass","weil","ob","wenn"],2,"Belirsizlik (-ip -mediği) → ob."],["gap","Ich glaube, ___ (that) Deutsch logisch ist.",["dass"],"dass yan cümlesi."]],
  kw:"weil · dass · wenn · obwohl · ob",tip:"Yan cümle başa gelirse virgülden hemen sonra ana cümlenin FİİLİ gelir: \"Weil ich müde bin, schlafe ich.\""},
 {id:"d-relativ",lv:"B1",title:"Relativsätze",tr:"İlgi cümlecikleri (der, die, das, denen)",
  rules:["İlgi zamiri (who/which) önceki ismin cinsiyetini alır, ancak <b>hâli (Kasus)</b> yan cümledeki görevine göre belirlenir.","Yan cümle olduğu için fiil yine <b>en sondadır</b>: <i>Das ist der Film, <b>den</b> ich gestern gesehen <b>habe</b>.</i>"],
  form:[["Nominativ","der / die / das / die","Der Mann, der dort steht…"],["Akkusativ","den / die / das / die","Der Film, den ich mag…"],["Dativ","dem / der / dem / denen","Die Freundin, der ich helfe…"]],
  ex:[["Das ist die Stadt, in der ich geboren bin.","Doğduğum şehir burası."]],
  q:[["mc","Das ist der Lehrer, ___ uns Deutsch unterrichtet.",["den","der","dem","dessen"],1,"Özne (Nominativ, eril) → der."],["mc","Das ist das Buch, ___ ich dir empfohlen habe.",["der","die","das","dem"],2,"das Buch (Akkusativ, nötr) → das."],["mc","Die Freunde, ___ ich geholfen habe, danken mir.",["die","den","denen","deren"],2,"helfen + Dativ çoğul → denen."]],
  kw:"der · die · das · denen",tip:"Önce ismin cinsiyetini bul, sonra yan cümledeki fiilin hangi hâli (Nom/Akk/Dat) istediğini kontrol et!"}
]},
{id:"du7",n:7,title:"Futur, Passiv & Konjunktiv",tr:"Gelecek zaman, edilgen çatı ve dilek-şart kipi",color:"#c0392b",topics:[
 {id:"d-futur",lv:"B1",title:"Futur I (werden + Infinitiv)",tr:"Gelecek zaman ve tahmin",
  rules:["<b>Futur I</b> = <b>werden</b> (werde, wirst, wird, werden, werdet, werden) + sonda <b>mastar</b>.","Plan, söz ve tahmin için kullanılır: <i>Ich <b>werde</b> dich morgen <b>anrufen</b>.</i> / <i>Er <b>wird</b> wohl zu Hause <b>sein</b>.</i>"],
  form:[["ich werde","… lernen"],["du wirst","… sehen"],["er/sie/es wird","… kommen"],["wir/sie werden","… reisen"]],
  ex:[["Nächstes Jahr werde ich mein Abitur machen.","Gelecek yıl lise bitirme sınavına gireceğim."]],
  q:[["mc","Morgen ___ es wahrscheinlich regnen.",["werde","wirst","wird","werden"],2,"es → wird."],["gap","Wir ___ (werden) bald nach Wien fahren.",["werden"],"wir → werden."]],
  kw:"werden + Infinitiv",tip:"du wirst ve er wird biçimlerinde \"e\" düşer!"},
 {id:"d-passiv",lv:"B1",title:"Passiv (Vorgangspassiv)",tr:"Edilgen çatı: werden + Partizip II",
  rules:["<b>Vorgangspassiv</b> (eylem vurgusu): <b>werden + Partizip II</b>: <i>Das Haus <b>wird gebaut</b>.</i> (Ev inşa ediliyor.)","Geçmiş (Präteritum): <b>wurde + Partizip II</b>: <i>Das Buch <b>wurde</b> 1924 <b>geschrieben</b>.</i>","Eylemi yapan kişi <b>von + Dativ</b> ile verilir: <i>Der Brief wird <b>von</b> Anna geschrieben.</i>"],
  form:[["Präsens Passiv","wird + Partizip II","Hier wird Deutsch gesprochen."],["Präteritum Passiv","wurde + Partizip II","Die Brücke wurde 1990 gebaut."],["Modal + Passiv","kann + Part. II + werden","Das Problem kann gelöst werden."]],
  ex:[["In der Schweiz werden vier Sprachen gesprochen.","İsviçre'de dört dil konuşulur."]],
  q:[["mc","Hier ___ Englisch und Deutsch gesprochen.",["ist","wird","werden","hat"],2,"Çoğul özne (Englisch und Deutsch) → werden."],["mc","Das Schloss ___ im 18. Jahrhundert gebaut.",["wird","wurde","hatte","war"],1,"Geçmişte tamamlanmış → wurde."],["gap","Der Kuchen wird ___ (by) meiner Oma gebacken.",["von"],"Kişi ile → von."]],
  kw:"werden + Partizip II · von",tip:"\"wird + Infinitiv\" = Futur, \"wird + Partizip II\" = Passiv!"},
 {id:"d-konj2",lv:"B2",title:"Konjunktiv II",tr:"Dilek, kibar rica ve hayali durumlar (würde, hätte, wäre)",
  rules:["Kibar rica, tavsiye ve gerçek dışı varsayımlar için <b>Konjunktiv II</b> kullanılır.","En sık biçimler: <b>wäre</b> (olsa/olurdum), <b>hätte</b> (sahip olsa), <b>könnte</b> (yapabilse), <b>sollte</b> (-meli), ve diğer fiiller için <b>würde + mastar</b>.","<i>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich mehr <b>reisen</b>.</i>"],
  form:[["sein","wäre, wärst, wäre…","Wenn ich reich wäre…"],["haben","hätte, hättest, hätte…","Ich hätte gern einen Tee."],["können","könnte, könntest…","Könnten Sie mir helfen?"],["diğer fiiller","würde + Infinitiv","Ich würde gern in Wien leben."]],
  ex:[["An deiner Stelle würde ich mehr schlafen.","Senin yerinde olsam daha çok uyurdum."],["Könntest du bitte etwas langsamer sprechen?","Lütfen biraz daha yavaş konuşabilir misin?"]],
  q:[["mc","Wenn ich mehr Zeit ___, würde ich ein Buch schreiben.",["habe","hatte","hätte","hätten"],2,"Konjunktiv II → hätte."],["mc","___ Sie mir bitte den Weg zeigen?",["Können","Könnten","Wurden","Wären"],1,"Kibar rica → Könnten."],["gap","An deiner Stelle ___ (would) ich das nicht tun.",["würde"],"würde + Infinitiv."]],
  kw:"wäre · hätte · könnte · würde",tip:"Kibarlık için \"Ich will\" yerine \"Ich hätte gern\" veya \"Ich würde gern\" kullan!"}
]},
{id:"du8",n:8,title:"C1–C2 Feinschliff",tr:"İleri düzey: Konjunktiv I, Nominalisierung ve Nomen-Verb-Verbindungen",color:"#5b2c6f",topics:[
 {id:"d-konj1",lv:"C1",title:"Konjunktiv I (Indirekte Rede)",tr:"Haber ve akademik dilde dolaylı anlatım",
  rules:["Gazete, haber ve akademik yazılarda başkasının sözünü tarafsız aktarmak için <b>Konjunktiv I</b> kullanılır.","3. tekil şahısta kök + <b>-e</b>: <i>er sage, sie habe, es sei, er könne, sie komme</i>.","Konjunktiv I, Präsens ile aynıysa (ör. wir/sie) yerine <b>Konjunktiv II</b> (<i>hätten, wären, würden</i>) kullanılır."],
  form:[["sein","er sei","Sie sagte, sie sei krank."],["haben","er habe","Er betonte, er habe keine Zeit."],["sagen","er sage","Der Minister erklärte, das Projekt laufe gut."]],
  ex:[["Die Forscherin berichtete, die Ergebnisse seien eindeutig.","Araştırmacı sonuçların açık olduğunu bildirdi."]],
  q:[["mc","Er sagte, er ___ keine Zeit. (Konjunktiv I)",["hat","habe","hatte","hast"],1,"haben 3. tekil Konjunktiv I → habe."],["mc","Sie erklärte, das Projekt ___ erfolgreich. (sein)",["ist","sei","war","wird"],1,"sein Konjunktiv I → sei."]],
  kw:"er sei · er habe · Indirekte Rede",tip:"Haber okurken \"sei\" ve \"habe\" gördüğünde bunun aktarılan bir iddia olduğunu hemen anla."},
 {id:"d-nvv",lv:"C1",title:"Nomen-Verb-Verbindungen",tr:"İsim-fiil kalıpları (eine Entscheidung treffen, in Frage kommen)",
  rules:["Resmî ve akademik Almancada tek fiil yerine <b>isim + işlev fiili</b> sık kullanılır: <i>entscheiden → eine Entscheidung treffen</i>, <i>kritisieren → Kritik üben</i>, <i>helfen → Hilfe leisten</i>.","Bu kalıplar TestDaF, Goethe C1/C2 ve YDS Almanca sınavlarında çok sık çıkar."],
  form:[["eine Entscheidung treffen","karar vermek","Wir müssen eine Entscheidung treffen."],["in Frage kommen","söz konusu olmak","Das kommt nicht in Frage!"],["Rücksicht nehmen auf","dikkate almak","Nimm bitte Rücksicht auf andere."],["zur Verfügung stehen","hazır/mevcut olmak","Ich stehe Ihnen gern zur Verfügung."]],
  ex:[["Die Universität stellt den Studierenden viele Ressourcen zur Verfügung.","Üniversite öğrencilerin kullanımına birçok kaynak sunuyor."]],
  q:[["mc","Wir müssen heute eine wichtige Entscheidung ___.",["machen","treffen","nehmen","geben"],1,"eine Entscheidung treffen."],["mc","Das kommt überhaupt nicht in ___!",["Antwort","Frage","Sache","Wort"],1,"in Frage kommen."]],
  kw:"Entscheidung treffen · in Frage kommen · zur Verfügung stehen",tip:"Bu kalıpları tek tek kelimeler yerine bütün blok hâlinde ezberle."}
]}
];

SPK.speaking=[
{u:"du1",t:"Sich vorstellen",q:"Wie heißt du, woher kommst du und welche Sprachen sprichst du?",lv:"A1",src:"sp"},
{u:"du1",t:"Familie & Freunde",q:"Erzähl kurz über deine Familie oder deinen besten Freund.",lv:"A1",src:"sp"},
{u:"du1",t:"Mein Zimmer",q:"Was gibt es in deinem Zimmer? Beschreibe es mit fünf Sätzen.",lv:"A1",src:"sp"},
{u:"du2",t:"Mein Alltag",q:"Was machst du normalerweise morgens, nachmittags und abends?",lv:"A1",src:"sp"},
{u:"du2",t:"Hobbys",q:"Was machst du gern in deiner Freizeit und was kannst du besonders gut?",lv:"A1",src:"sp"},
{u:"du2",t:"Wochenende",q:"Wann stehst du am Wochenende auf und was kaufst du gern ein?",lv:"A2",src:"sp"},
{u:"du3",t:"In der Stadt",q:"Wie kommst du zur Schule? Fährst du mit dem Bus oder gehst du zu Fuß?",lv:"A2",src:"sp"},
{u:"du3",t:"Mein Lieblingsort",q:"Wo entspannst du dich am liebsten? Beschreibe diesen Ort genau.",lv:"A2",src:"sp"},
{u:"du4",t:"Letztes Wochenende",q:"Was hast du letztes Wochenende gemacht? Wohin bist du gegangen?",lv:"A2",src:"sp"},
{u:"du4",t:"Kindheit",q:"Wie warst du als Kind? Was wolltest du damals werden?",lv:"B1",src:"sp"},
{u:"du4",t:"Eine Reise",q:"Erzähl von einer unvergesslichen Reise, die du gemacht hast.",lv:"B1",src:"sp"},
{u:"du5",t:"Vergleiche",q:"Lebst du lieber in einer Großstadt oder auf dem Land? Vergleiche beide.",lv:"B1",src:"sp"},
{u:"du5",t:"Interessen",q:"Wofür interessierst du dich besonders und worauf freust du dich dieses Jahr?",lv:"B1",src:"sp"},
{u:"du6",t:"Sprachen lernen",q:"Warum lernst du Deutsch? Welche Methoden helfen dir am meisten?",lv:"B1",src:"sp"},
{u:"du6",t:"Technologie",q:"Welche Vorteile und Nachteile haben Smartphones für Jugendliche?",lv:"B2",src:"sp"},
{u:"du7",t:"Zukunftspläne",q:"Wo wirst du in fünf Jahren sein und was wirst du wahrscheinlich machen?",lv:"B1",src:"sp"},
{u:"du7",t:"Träume (Konjunktiv II)",q:"Wenn du ein Jahr lang überall auf der Welt leben könntest, wohin würdest du gehen?",lv:"B2",src:"sp"},
{u:"du7",t:"Umwelt",q:"Was kann in deiner Stadt getan werden, um die Umwelt besser zu schützen?",lv:"B2",src:"sp"},
{u:"du8",t:"Bildung & Gesellschaft",q:"Inwieweit verändert künstliche Intelligenz die Art, wie wir lernen und arbeiten?",lv:"C1",src:"sp"},
{u:"du8",t:"Kultur & Medien",q:"Sollten Nachrichten vor allem informieren oder auch unterhalten? Begründe deine Position.",lv:"C2",src:"sp"}
];

SPK.writing=[
{lv:"Pre-A1",ty:"Sätze",u:"gen",w:"3–5 Sätze",p:"Stell dich vor: Name, Alter, Wohnort, Lieblingsfarbe und Hobby.",h:"Ich heiße … / Ich bin … Jahre alt / Ich wohne in …"},
{lv:"A1",ty:"Nachricht",u:"du1",w:"30–40 Wörter",p:"Schreib einer Freundin eine Nachricht: Lade sie am Samstag ins Café ein.",h:"Hallo …! Hast du am Samstag Zeit? Wir können …"},
{lv:"A1",ty:"Tagesablauf",u:"du2",w:"40–50 Wörter",p:"Beschreibe deinen normalen Schultag vom Aufstehen bis zum Schlafengehen.",h:"Ich stehe um … auf. Danach … Am Abend …"},
{lv:"A2",ty:"E-Mail",u:"du4",w:"60–80 Wörter",p:"Schreib eine E-Mail über dein letztes Wochenende (Perfekt mit haben und sein).",h:"Letztes Wochenende habe ich … Am Sonntag bin ich …"},
{lv:"A2",ty:"Beschreibung",u:"du3",w:"60–80 Wörter",p:"Beschreibe deine Heimatstadt: Was gibt es dort und was kann man machen?",h:"In meiner Stadt gibt es … Man kann …"},
{lv:"B1",ty:"Meinung",u:"du6",w:"100–130 Wörter",p:"Sollten Schüler weniger Hausaufgaben bekommen? Schreib deine Meinung mit weil und obwohl.",h:"Meiner Meinung nach … Erstens, weil … Obwohl …"},
{lv:"B1",ty:"Brief",u:"du7",w:"100–130 Wörter",p:"Schreib einen höflichen Brief an ein Sprachinstitut und frag nach einem Sommerkurs.",h:"Sehr geehrte Damen und Herren, ich würde gern …"},
{lv:"B2",ty:"Erörterung",u:"du7",w:"160–200 Wörter",p:"Homeoffice vs. Büro: Diskutiere die Vor- und Nachteile und ziehe ein Fazit.",h:"Einerseits … Andererseits … Zusammenfassend lässt sich sagen …"},
{lv:"C1",ty:"Essay",u:"du8",w:"220–260 Wörter",p:"Welche Rolle spielt Mehrsprachigkeit in einer globalisierten Welt? Argumentiere differenziert.",h:"Es steht außer Frage, dass … Darüber hinaus …"}
];

SPK.vocab=[
{lv:"Pre-A1",exam:"Erste Wörter",tr:"İlk kelimeler: selamlaşma, sayılar, renkler",sets:[
 {id:"d-pa-gruss",title:"Begrüßung",tr:"Selamlaşma",w:[["hallo","merhaba","Hallo, wie geht's?"],["guten Morgen","günaydın","Guten Morgen, Frau Weber!"],["guten Tag","iyi günler","Guten Tag!"],["guten Abend","iyi akşamlar","Guten Abend zusammen!"],["gute Nacht","iyi geceler","Gute Nacht, schlaf gut!"],["tschüss","hoşça kal (samimi)","Tschüss, bis morgen!"],["auf Wiedersehen","hoşça kalın (resmî)","Danke und auf Wiedersehen!"],["danke","teşekkürler","Vielen Dank!"],["bitte","lütfen / rica ederim","Ein Wasser, bitte."],["entschuldigung","affedersiniz","Entschuldigung, wo ist der Bahnhof?"]]},
 {id:"d-pa-farben",title:"Farben & Zahlen",tr:"Renkler ve sayılar",w:[["rot","kırmızı","Der Apfel ist rot."],["blau","mavi","Der Himmel ist blau."],["grün","yeşil","Das Gras ist grün."],["gelb","sarı","Die Sonne ist gelb."],["schwarz","siyah","Die Katze ist schwarz."],["weiß","beyaz","Der Schnee ist weiß."],["eins","bir","Eins, zwei, drei!"],["fünf","beş","Ich habe fünf Bücher."],["zehn","on","Es ist zehn Uhr."],["zwanzig","yirmi","Das kostet zwanzig Euro."]]}
]},
{lv:"A1",exam:"Goethe-Zertifikat A1",tr:"Temel günlük kelimeler: aile, okul, yemek",sets:[
 {id:"d-a1-familie",title:"Familie & Menschen",tr:"Aile ve insanlar",w:[["die Mutter","anne","Meine Mutter arbeitet als Ärztin."],["der Vater","baba","Mein Vater kocht sehr gut."],["die Schwester","kız kardeş","Ich habe eine jüngere Schwester."],["der Bruder","erkek kardeş","Mein Bruder spielt Basketball."],["der Freund","erkek arkadaş / dost","Das ist mein bester Freund."],["die Schule","okul","Die Schule beginnt um acht."],["der Lehrer","öğretmen","Unser Lehrer erklärt alles klar."],["das Buch","kitap","Ich lese ein spannendes Buch."]]},
 {id:"d-a1-essen",title:"Essen & Trinken",tr:"Yeme ve içme",w:[["das Brot","ekmek","Frisches Brot riecht wunderbar."],["der Käse","peynir","Zum Frühstück esse ich Käse."],["das Wasser","su","Ich trinke viel Wasser."],["der Tee","çay","Möchtest du eine Tasse Tee?"],["der Kaffee","kahve","Morgens trinke ich Kaffee."],["der Apfel","elma","Ein Apfel pro Tag ist gesund."],["das Frühstück","kahvaltı","Wir essen zusammen Frühstück."],["lecker","lezzetli","Die Suppe ist sehr lecker!"]]}
]},
{lv:"A2",exam:"Goethe-Zertifikat A2",tr:"Seyahat, şehir, günlük yaşam ve sağlık",sets:[
 {id:"d-a2-reise",title:"Reisen & Verkehr",tr:"Seyahat ve ulaşım",w:[["der Bahnhof","tren garı","Der Zug fährt vom Bahnhof ab."],["die Fahrkarte","bilet","Hast du schon eine Fahrkarte gekauft?"],["der Flughafen","havalimanı","Wir müssen früh am Flughafen sein."],["der Koffer","bavul","Mein Koffer ist zu schwer."],["die Verspätung","gecikme","Der Zug hat zehn Minuten Verspätung."],["umsteigen","aktarma yapmak","In Frankfurt müssen wir umsteigen."],["die Sehenswürdigkeit","görülecek yer","Berlin hat viele Sehenswürdigkeiten."],["übernachten","gecelemek","Wir übernachten in einer Jugendherberge."]]}
]},
{lv:"B1",exam:"Goethe / Telc B1",tr:"İş, eğitim, medya ve çevre",sets:[
 {id:"d-b1-umwelt",title:"Umwelt & Gesellschaft",tr:"Çevre ve toplum",w:[["die Umwelt","çevre","Wir müssen die Umwelt schützen."],["der Klimawandel","iklim değişikliği","Der Klimawandel betrifft alle Länder."],["recyceln","geri dönüştürmek","In Deutschland recycelt man Papier und Glas."],["die Erfahrung","deneyim","Auslandsjahre bringen wertvolle Erfahrungen."],["die Entscheidung","karar","Das war eine schwere Entscheidung."],["vergleichen","karşılaştırmak","Vergleiche die beiden Angebote."],["beeinflussen","etkilemek","Soziale Medien beeinflussen Jugendliche stark."],["unterstützen","desteklemek","Meine Familie unterstützt meine Pläne."]]}
]},
{lv:"B2",exam:"Goethe B2 / TestDaF",tr:"Akademik tartışma ve soyut kavramlar",sets:[
 {id:"d-b2-arg",title:"Argumentation & Wissenschaft",tr:"Tartışma ve bilim",w:[["die Herausforderung","zorluk / meydan okuma","Das ist eine große Herausforderung."],["der Zusammenhang","bağlantı / ilişki","Gibt es einen Zusammenhang zwischen beiden?"],["berücksichtigen","dikkate almak","Man muss alle Faktoren berücksichtigen."],["überzeugen","ikna etmek","Sein Argument hat mich überzeugt."],["die Voraussetzung","ön koşul","Gute Sprachkenntnisse sind eine Voraussetzung."],["nachhaltig","sürdürülebilir","Wir brauchen nachhaltige Lösungen."],["entwickeln","geliştirmek","Die Firma entwickelt eine neue App."],["die Verantwortung","sorumluluk","Jeder trägt Verantwortung für die Zukunft."]]}
]},
{lv:"C1",exam:"TestDaF / YDS Almanca",tr:"İleri düzey akademik ve sınav sözcükleri",grp:"exam",sets:[
 {id:"d-c1-acad",title:"Akademischer Wortschatz",tr:"Akademik ve YDS Almanca",w:[["infolgedessen","bunun sonucunda","Es regnete stark; infolgedessen fiel das Spiel aus."],["dennoch","yine de / buna rağmen","Es war schwer, dennoch hat sie es geschafft."],["hingegen","buna karşılık","Im Norden regnet es, im Süden hingegen scheint die Sonne."],["gewährleisten","garanti etmek / sağlamak","Sicherheit muss gewährleistet werden."],["erörtern","ayrıntılı tartışmak","Im Aufsatz erörtern wir das Thema."],["die Auswirkung","etki / sonuç","Das Gesetz hat weitreichende Auswirkungen."],["belegen","kanıtlamak / belgelemek","Studien belegen diese These."],["maßgeblich","belirleyici / önemli ölçüde","Sie war maßgeblich am Erfolg beteiligt."]]}
]}
];

SPK.watch=[
{id:"w-d-hallo",type:"song",lv:"Pre-A1",title:"Hallo, hallo, schön dass du da bist",from:"Kinderlieder",artist:"Kinderlieder",song:"Hallo hallo schön dass du da bist",q:"Hallo hallo schön dass du da bist Deutsch Lied",focus:"Begrüßung & Rhythmus",vocab:[["schön","güzel"],["da sein","burada olmak"],["zusammen","birlikte"]],tasks:["Şarkıdaki selamlaşma kalıplarını yüksek sesle tekrar et."],mc:[["Worum geht es in dem Lied?",["Begrüßung","Wetter","Einkaufen"],0]]},
{id:"w-d-nicos",type:"clip",lv:"A1",title:"Nicos Weg – A1 Film",from:"Deutsche Welle",q:"Deutsche Welle Nicos Weg A1 ganzer Film",focus:"Alltag in Deutschland",vocab:[["der Flughafen","havalimanı"],["die Tasche","çanta"],["helfen","yardım etmek"]],tasks:["İlk 5 dakikada geçen 5 soruyu not al.","Nico'nun kendini nasıl tanıttığını dinle."],mc:[["Woher kommt Nico?",["Spanien","Frankreich","Polen"],0]]},
{id:"w-d-easy",type:"clip",lv:"B1",title:"Easy German – Street Interviews",from:"Easy German",q:"Easy German street interviews slow German subtitles",focus:"Gesprochenes Deutsch",vocab:[["eigentlich","aslında"],["genau","tam olarak"],["auf jeden Fall","kesinlikle"]],tasks:["Konuşmacıların kullandığı 3 dolgu sözcüğünü yakala."],mc:[["Was bedeutet «auf jeden Fall»?",["Kesinlikle","Asla","Belki"],0]]},
{id:"w-d-kurz",type:"clip",lv:"B2",title:"Kurzgesagt – Dinge Erklärt",from:"Kurzgesagt DE",q:"Kurzgesagt Dinge Erklärt Deutsch",focus:"Wissenschaft & Wortschatz",vocab:[["das Universum","evren"],["die Forschung","araştırma"],["entstehen","ortaya çıkmak"]],tasks:["Videodaki 3 bilimsel terimi Almanca açıkla."],mc:[["Was bedeutet «entstehen»?",["ortaya çıkmak","yok olmak","beklemek"],0]]}
];

SPK.ling=[
{id:"dlg",n:"L",ling:1,color:"#00695c",title:"Die deutsche Sprache",tr:"Almancanın tarihi, DACH ülkeleri, lehçeler ve bileşik kelimeler",topics:[
 {id:"dl-dach",lv:"B1",title:"DACH: Deutschland, Österreich, Schweiz",tr:"Almanca konuşulan ülkeler ve farkları",
  rules:["Almanca, Avrupa Birliği'nde en çok ana dil olarak konuşulan dildir (~100 milyon konuşucu).","<b>DACH</b> ülkeleri: <b>D</b>eutschland, <b>A</b>ustria (Österreich), <b>CH</b> (Confoederatio Helvetica = Schweiz).","Günlük kelimeler bölgeden bölgeye değişebilir: <i>Brötchen</i> (DE) = <i>Semmel</i> (AT) = <i>Brötli</i> (CH); <i>Guten Tag</i> = <i>Grüß Gott</i> (Bavyera/AT) = <i>Grüezi</i> (CH)."],
  form:[["Almanya (DE)","Guten Tag / Brötchen / Fahrrad"],["Avusturya (AT)","Grüß Gott / Semmel / Rad"],["İsviçre (CH)","Grüezi / Brötli / Velo"]],
  ex:[["In Wien sagt man oft «Servus» oder «Grüß Gott».","Viyana'da sık sık «Servus» veya «Grüß Gott» denir."]],
  q:[["mc","Wofür steht «CH» in DACH?",["China","Schweiz","Chile","Tschechien"],1,"Confoederatio Helvetica = İsviçre."],["mc","Wie sagt man «Brötchen» oft in Österreich?",["Semmel","Baguette","Croissant","Kuchen"],0,"Avusturya'da Semmel."]],
  kw:"DACH · Hochdeutsch · Dialekte",tip:"Standart Almanca (Hochdeutsch) üç ülkede de tamamen anlaşılır."},
 {id:"dl-komposita",lv:"B1",title:"Komposita (Bileşik Kelimeler)",tr:"Almancanın efsanevi uzun kelimeleri nasıl kurulur?",
  rules:["Almancada iki veya daha fazla isim birleşerek tek kelime olur: <i>Haus + Tür = <b>die Haustür</b></i>.","<b>Altın kural</b>: Bileşik kelimenin artikeli HER ZAMAN <b>EN SONDAKİ</b> kelimenin artikelidir! <i>das Buch + der Laden = <b>der Buchladen</b></i>."],
  form:[["der Tisch + die Lampe","die Tischlampe"],["das Haus + der Schlüssel","der Hausschlüssel"],["die Sprache + die Schule","die Sprachschule"]],
  ex:[["Der Handschuh (el + ayakkabı) bedeutet «eldiven»!","Handschuh (el + ayakkabı) eldiven demektir!"]],
  q:[["mc","Welchen Artikel hat «das Kinder + das Zimmer → Kinderzimmer»?",["der","die","das","den"],2,"Son kelime das Zimmer → das."],["mc","Welchen Artikel hat «die Schule + der Bus → Schulbus»?",["der","die","das","die (pl.)"],0,"Son kelime der Bus → der."]],
  kw:"Komposita · letztes Wort bestimmt den Artikel",tip:"Uzun bir Almanca kelime görünce sondan başa doğru parçalara ayır!"}
]},
{id:"dli",n:"E",ling:1,lit:1,color:"#7b2d8e",title:"Deutsche Literatur",tr:"Goethe'den Kafka'ya Alman edebiyatı",topics:[
 {id:"dl-klassik",lv:"B2",title:"Goethe, Schiller & die Klassik",tr:"Weimar Klasisizmi ve Faust",
  rules:["<b>Johann Wolfgang von Goethe</b> (1749–1832) Alman edebiyatının zirvesidir: <i>Die Leiden des jungen Werthers</i> ve <i>Faust</i>.","<b>Friedrich Schiller</b> (1759–1805) özgürlük temalı oyunlarıyla tanınır: <i>Die Räuber, Wilhelm Tell</i> ve Beethoven'ın 9. Senfonisi'ndeki <i>An die Freude</i> şiiri."],
  form:[["Goethe","Faust, Werther","Weimarer Klassik"],["Schiller","Wilhelm Tell, An die Freude","Sturm und Drang / Klassik"]],
  ex:[["«Zwei Seelen wohnen, ach! in meiner Brust.» (Goethe, Faust)","Göğsümde ah iki ruh yaşıyor."]],
  q:[["mc","Wer schrieb «Faust»?",["Franz Kafka","Johann Wolfgang von Goethe","Bertolt Brecht","Hermann Hesse"],1,"Goethe."],["mc","Welches Gedicht von Schiller vertonte Beethoven?",["Erlkönig","An die Freude","Loreley","Die Glocke"],1,"An die Freude (Neşeye Övgü)."]],
  kw:"Goethe · Schiller · Faust",tip:"Goethe-Institut adını Johann Wolfgang von Goethe'den alır."},
 {id:"dl-moderne",lv:"B2",title:"Kafka, Mann, Hesse & Brecht",tr:"20. yüzyıl Alman dili edebiyatı",
  rules:["<b>Franz Kafka</b> (Prag, 1883–1924): <i>Die Verwandlung</i> (Dönüşüm) ve <i>Der Prozess</i> — bürokrasi ve yabancılaşma (\"kafkaesk\").","<b>Thomas Mann</b> (1929 Nobel): <i>Buddenbrooks, Der Zauberberg</i>. <b>Hermann Hesse</b> (1946 Nobel): <i>Siddhartha, Steppenwolf</i>.","<b>Bertolt Brecht</b>: epik tiyatro (<i>Die Dreigroschenoper, Mutter Courage</i>)."],
  form:[["Kafka","Die Verwandlung","Moderne / Existenzialismus"],["Hesse","Siddhartha, Demian","Nobelpreis 1946"],["Brecht","Mutter Courage","Episches Theater"]],
  ex:[["Gregor Samsa wacht eines Morgens als riesiges Insekt auf.","Gregor Samsa bir sabah dev bir böcek olarak uyanır."]],
  q:[["mc","Wer ist die Hauptfigur in Kafkas «Die Verwandlung»?",["Hans Castorp","Gregor Samsa","Harry Haller","Wilhelm Tell"],1,"Gregor Samsa."],["mc","Welcher Autor begründete das epische Theater?",["Goethe","Hesse","Bertolt Brecht","Schiller"],2,"Bertolt Brecht."]],
  kw:"Kafka · Thomas Mann · Hesse · Brecht",tip:"\"Die Verwandlung\" B1–B2 okuma için harika kısa bir başlangıçtır."}
]},
{id:"dlc",n:"K",ling:1,lit:1,color:"#0d6e6e",title:"Vergleichende Literatur TR–DE",tr:"Türk ve Alman edebiyatı etkileşimleri",topics:[
 {id:"dl-trde",lv:"B2",title:"Sabahattin Ali, Nazım Hikmet & Deutsch-Türkische Literatur",tr:"Berlin'de Sabahattin Ali'den günümüz Türk-Alman yazarlarına",
  rules:["<b>Sabahattin Ali</b> 1928–1930 arasında Potsdam ve Berlin'de eğitim gördü; <i>Kürk Mantolu Madonna</i> (1943) romanının kalbi 1920'ler Berlin'inde atar!","1960'lardan sonra Almanya'da doğan <b>Deutsch-Türkische Literatur</b> (Emine Sevgi Özdamar — Georg-Büchner-Preis 2022, Feridun Zaimoğlu, Fatma Aydemir) modern Alman edebiyatının güçlü bir damarıdır."],
  form:[["Sabahattin Ali","Kürk Mantolu Madonna","Berlin & Raif Efendi"],["Emine Sevgi Özdamar","Das Leben ist eine Karawanserei","Georg-Büchner-Preis 2022"]],
  ex:[["In «Die Madonna im Pelzmantel» begegnet Raif Efendi Maria Puder in Berlin.","Kürk Mantolu Madonna'da Raif Efendi Berlin'de Maria Puder ile karşılaşır."]],
  q:[["mc","In welcher deutschen Stadt spielt ein großer Teil von «Kürk Mantolu Madonna»?",["München","Berlin","Hamburg","Köln"],1,"Berlin."],["mc","Welche türkisch-deutsche Autorin gewann 2022 den Georg-Büchner-Preis?",["Emine Sevgi Özdamar","Elif Shafak","Orhan Pamuk","Ayşe Kulin"],0,"Emine Sevgi Özdamar."]],
  kw:"Kürk Mantolu Madonna · Emine Sevgi Özdamar",tip:"Kürk Mantolu Madonna'nın Almancası «Die Madonna im Pelzmantel» B2 okuma için şahane!"}
]},
{id:"dex",n:"S",ling:1,exam:1,color:"#a93226",title:"Deutschprüfungen",tr:"Goethe-Zertifikat, TestDaF, Telc ve YDS Almanca",topics:[
 {id:"dex-goethe",lv:"B1",title:"Goethe-Zertifikat & Telc",tr:"A1–C2 dört beceri sınav formatı",
  rules:["<b>Goethe-Zertifikat</b> ve <b>Telc</b> dört bölümden oluşur: <i>Lesen, Hören, Schreiben, Sprechen</i>.","<b>B1</b> Almanya'da oturum/vatandaşlık ve birçok lise programı için, <b>TestDaF / C1 Hochschule</b> ise Alman üniversitelerine kabul için geçerlidir."],
  form:[["Lesen","Metin anlama & eşleştirme"],["Hören","Günlük diyalog & radyo"],["Schreiben","E-posta, forum yorumu, mektup"],["Sprechen","Plan yapma & sunum"]],
  ex:[["Bei der mündlichen Prüfung plant man oft gemeinsam ein Event.","Sözlü sınavda çoğu zaman birlikte bir etkinlik planlanır."]],
  q:[["mc","Welches Modul gehört NICHT zum Goethe-Zertifikat?",["Lesen","Hören","Rechnen","Sprechen"],2,"Rechnen (matematik) yoktur."],["mc","Welche Prüfung ist speziell für ein Studium in Deutschland bekannt?",["TestDaF","IELTS","DELE","CILS"],0,"TestDaF."]],
  kw:"Goethe · Telc · TestDaF",tip:"Sprechen bölümünde «Ich schlage vor, dass…» ve «Was hältst du davon?» kalıplarını hazır tut."},
 {id:"dex-yds",lv:"C1",title:"YDS Almanca Stratejileri",tr:"Kelime, bağlaç, cümle tamamlama ve çeviri",
  rules:["YDS Almancada en çok puan getiren alanlar: <b>bağlaçlar</b> (<i>obwohl, dennoch, infolgedessen, während, sodass</i>), <b>edatlı fiiller</b> (<i>abhängen von, bestehen aus, sich beziehen auf</i>) ve <b>Pasif / Konjunktiv I</b>.","Cümle tamamlamada özne-fiil uyumu ve zaman/anlam tutarlılığını önce ele!"],
  form:[["abhängen von + Dat.","-e bağlı olmak"],["bestehen aus + Dat.","-den oluşmak"],["sich beziehen auf + Akk.","-e atıfta bulunmak"],["obwohl / dennoch","zıtlık bağlaçları"]],
  ex:[["Der Erfolg hängt stark von der Vorbereitung ab.","Başarı büyük ölçüde hazırlığa bağlıdır."]],
  q:[["mc","Das Ergebnis hängt ___ vielen Faktoren ab.",["auf","von","mit","über"],1,"abhängen von + Dativ."],["mc","Die Prüfung besteht ___ vier Teilen.",["aus","von","in","an"],0,"bestehen aus + Dativ."],["mc","Es war sehr kalt, ___ gingen wir spazieren.",["weil","dennoch","obwohl","dass"],1,"Ana cümle sırası (V2) + zıtlık → dennoch."]],
  kw:"YDS Almanca · abhängen von · bestehen aus",tip:"Bağlaç sorularında fiilin yerine bak: fiil sondaysa yan cümle bağlacı (obwohl/weil), 2. sıradaysa zarf bağlaç (dennoch/deshalb)!"}
]}
];

SPK.fun={
funny:[
 ["A1","Wenn du ein Tier wärst, welches Tier wärst du und warum?"],
 ["A1","Lieber für immer nur Döner oder für immer nur Pizza essen?"],
 ["A2","Was würdest du tun, wenn du einen Tag lang unsichtbar wärst?"],
 ["B1","Wenn Katzen sprechen könnten, was würden sie über Menschen sagen?"],
 ["B1","Welche seltsame Superkraft hättest du gern (z. B. immer grüne Ampeln)?"],
 ["B2","Erfinde ein neues deutsches Kompositum (langes Wort) und erkläre es!"]
],
twists:["Antworte in genau drei Sätzen.","Benutze das Wort «eigentlich» mindestens zweimal.","Sprich wie ein Nachrichtensprecher.","Gib ein lustiges Beispiel.","Baue eine Zahl in jeden Satz ein."],
trivia:[
 ["Geografie","A1","Was ist die Hauptstadt von Deutschland?","Berlin",["München","Hamburg","Frankfurt"],"Warst du schon einmal in Berlin?"],
 ["Geografie","A1","Was ist die Hauptstadt von Österreich?","Wien",["Salzburg","Graz","Innsbruck"],"Was weißt du über Wien?"],
 ["Geografie","A2","Durch welche deutsche Stadt fließt die Elbe?","Hamburg",["München","Köln","Stuttgart"],"Kennst du andere Flüsse in Deutschland?"],
 ["Kultur","A2","Wer komponierte die 9. Sinfonie («Ode an die Freude»)?","Ludwig van Beethoven",["Wolfgang Amadeus Mozart","Johann Sebastian Bach","Richard Wagner"],"Hörst du gern klassische Musik?"],
 ["Sprache","B1","Wie viele grammatische Fälle (Kasus) hat die deutsche Sprache?","Vier",["Drei","Fünf","Sechs"],"Welcher Kasus ist für dich am schwersten?"],
 ["Wissenschaft","B1","Welcher deutsche Physiker entwickelte die Relativitätstheorie?","Albert Einstein",["Max Planck","Werner Heisenberg","Johannes Kepler"],"Welches Schulfach magst du am liebsten?"]
],
facts:[
 ["Im Deutschen werden alle Substantive (Nomen) großgeschrieben.","Welche Wortart wird im Deutschen immer großgeschrieben?","Substantive (Nomen)",["Adjektive","Verben","Präpositionen"]],
 ["Deutschland hat 16 Bundesländer; das größte nach Fläche ist Bayern.","Wie viele Bundesländer hat Deutschland?","16",["12","20","14"]],
 ["Die Brüder Grimm sammelten berühmte Märchen wie Hänsel und Gretel und Schneewittchen.","Wer sammelte die berühmten deutschen Märchen?","Die Brüder Grimm",["Goethe und Schiller","Mozart und Beethoven","Kafka und Mann"]]
]
};

SPK.idioms=[
["g","A1","Kolay gelsin","Frohes Schaffen! / Viel Erfolg!","\"Neşeli çalışma!\"","Çalışan birine iyi dilek olarak kullanılır.","Ein Kollege arbeitet hart: «Frohes Schaffen!»"],
["g","A1","Afiyet olsun","Guten Appetit!","\"İyi iştah!\"","Yemekten önce herkese söylenir.","«Guten Appetit!» — «Danke, gleichfalls!»"],
["g","A1","Geçmiş olsun","Gute Besserung!","\"İyi iyileşme!\"","Hasta birine söylenir.","«Ich habe eine Erkältung.» — «Oh, gute Besserung!»"],
["g","A1","Çok yaşa (hapşırınca)","Gesundheit!","\"Sağlık!\"","Biri hapşırdığında söylenir.","*Hatschi!* — «Gesundheit!»"],
["g","A2","İyi eğlenceler","Viel Spaß!","\"Çok eğlence!\"","Sinemaya, konsere veya tatile gidene denir.","«Wir gehen ins Kino.» — «Viel Spaß!»"],
["g","A2","Eline sağlık / Çok güzel olmuş","Das hast du toll gemacht!","\"Bunu harika yaptın!\"","Yemek veya iş için övgü.","«Die Suppe ist lecker, das hast du toll gemacht!»"],
["g","B1","Sadece bir kelime bile anlamıyorum","Ich verstehe nur Bahnhof!","\"Sadece tren garı anlıyorum!\"","Hiçbir şey anlamadığını anlatan meşhur Alman deyimi.","«Kannst du das nochmal erklären? Ich verstehe nur Bahnhof!»"],
["g","B1","Şans dilemek (parmak basmak)","Ich drücke dir die Daumen!","\"Senin için başparmaklarımı sıkıyorum!\"","İngilizcedeki fingers crossed karşılığı.","«Morgen habe ich eine Prüfung.» — «Ich drücke dir die Daumen!»"],
["g","B1","Hiç umurumda değil","Das ist mir Wurst!","\"Benim için sosis!\"","Günlük dilde \"fark etmez / umurumda değil\".","«Pizza oder Pasta?» — «Mir ist das Wurst!»"],
["g","B2","Meseleyi tam isabetle özetlemek","Den Nagel auf den Kopf treffen","\"Çiviyi kafasından vurmak\"","Tam isabet etmek, haklı olmak.","«Mit diesem Argument hast du den Nagel auf den Kopf getroffen.»"],
["g","B2","Gözden kaçırmak / görmezden gelmek","Ein Auge zudrücken","\"Bir gözü kapatmak\"","Küçük bir hatayı hoş görmek.","«Der Lehrer hat diesmal ein Auge zugedrückt.»"],
["g","B2","Sabırlı olmak","Abwarten und Tee trinken","\"Beklemek ve çay içmek\"","Acele etmeden beklemek.","«Wir wissen es noch nicht — abwarten und Tee trinken.»"]
];

SPK.phon={
sounds:[
 {n:1,s:"aː",k:"v",ex:"Tag",tr:"/taːk/",also:["Name","fahren","Staat"],d:"uzun açık a",sp:"a, ah, aa",tip:"Türkçe \"a\" gibi ama uzun söylenir.",pairs:[["Staat","Stadt"],["Bahn","Bann"]],how:["Ağzını rahat aç.","Sesi iki kat uzun tut."],sent:["Guten Tag, wie ist Ihr Name?"]},
 {n:2,s:"ɛː",k:"v",ex:"Käse",tr:"/ˈkɛːzə/",also:["Mädchen","spät","wählen"],d:"uzun açık ä",sp:"ä, äh",tip:"Türkçe açık \"e\" gibi ama uzun.",pairs:[["Käse","Kasse"]],how:["Ağzı e için aç, hafifçe yayvan tut."],sent:["Das Mädchen isst spät Käse."]},
 {n:3,s:"øː",k:"v",ex:"schön",tr:"/ʃøːn/",also:["hören","können","Öl"],d:"uzun yuvarlak ö",sp:"ö, öh",tip:"Türkçe \"ö\" ile çok yakın; uzun ve kısa biçimleri vardır.",pairs:[["schön","schon"],["hören","Horen"]],how:["Dudakları yuvarla, Türkçe ö gibi söyle."],sent:["Wir hören schöne Musik."]},
 {n:4,s:"yː",k:"v",ex:"Tür",tr:"/tyːɐ̯/",also:["Bücher","München","üben"],d:"uzun yuvarlak ü",sp:"ü, üh",tip:"Türkçe \"ü\" ile aynı; uzun ve kısa biçimleri vardır.",pairs:[["Tür","Tour"],["fünf","Fund"]],how:["Dudakları ileri büz, dil önde."],sent:["Ich übe fünf Minuten."]},
 {n:5,s:"ə",k:"v",ex:"bitte",tr:"/ˈbɪtə/",also:["Lampe","kommen","gesagt"],d:"zayıf schwa (e)",sp:"vurgusuz -e",tip:"Kelime sonundaki \"-e\" vurgusuz ve çok kısa söylenir.",pairs:[["bitte","bitten"]],how:["Ağzı gevşek bırak, kısa bir ığ/e arası ses çıkar."],sent:["Bitte komme heute mit."]},
 {n:6,s:"aɪ̯",k:"d",ex:"mein",tr:"/maɪ̯n/",also:["ein","Zeit","heißen","Mai"],d:"ei / ai ikili ünlüsü",sp:"ei, ai",tip:"Yazılışı \"ei\" ama okunuşu daima \"ay\"dır!",pairs:[["mein","Mann"],["sein","Sohn"]],how:["a'dan i'ye hızlıca kay: ay."],sent:["Mein Freund hat keine Zeit."]},
 {n:7,s:"aʊ̯",k:"d",ex:"Haus",tr:"/haʊ̯s/",also:["Auto","blau","kaufen"],d:"au ikili ünlüsü",sp:"au",tip:"\"av\" değil, a'dan u'ya kayan akıcı \"au\" sesi.",pairs:[["Haus","Hass"]],how:["a'dan yuvarlak u'ya kay."],sent:["Das blaue Auto steht vor dem Haus."]},
 {n:8,s:"ɔʏ̯",k:"d",ex:"neu",tr:"/nɔʏ̯/",also:["Deutsch","heute","Häuser"],d:"eu / äu ikili ünlüsü",sp:"eu, äu",tip:"\"eu\" ve \"äu\" daima \"oy\" diye okunur!",pairs:[["neu","nein"],["heute","Hütte"]],how:["o'dan ü/i'ye kay: oy."],sent:["Heute lernen wir neues Deutsch."]},
 {n:9,s:"ç",k:"c",ex:"ich",tr:"/ɪç/",also:["nicht","Milch","Mädchen","sprechen"],d:"ich-Laut (yumuşak h/ş arası)",sp:"i, e, ä, ö, ü + ch",tip:"Türkçe \"ş\" değil! Dili \"y\" der gibi damağa yaklaştırıp hava üfle.",pairs:[["ich","isch"],["Kirche","Kirsche"]],how:["\"y\" derken ses tellerini kapat, sadece nefes ver."],sent:["Ich spreche nicht schlecht Deutsch."]},
 {n:10,s:"x",k:"c",ex:"Buch",tr:"/buːx/",also:["Nacht","machen","auch","doch"],d:"ach-Laut (boğazdan h)",sp:"a, o, u, au + ch",tip:"a, o, u, au sonrasında \"ch\" boğazın gerisinden hırıltılı çıkar.",pairs:[["Buch","Bus"],["Nacht","nass"]],how:["Dil arkasını yumuşak damağa yaklaştır ve hava üfle."],sent:["Ich mache das Buch am Abend auf."]},
 {n:11,s:"ʃ",k:"c",ex:"Schule",tr:"/ˈʃuːlə/",also:["schön","sprechen","Stadt"],d:"ş sesi",sp:"sch, sp-/st- başta",tip:"\"sch\" her zaman ş'dir; kelime başında \"sp-\" = şp, \"st-\" = şt okunur!",pairs:[["Schule","Stuhl"],["Sport","Start"]],how:["Dudakları hafif yuvarla ve Türkçe ş söyle."],sent:["Der Student spricht in der Schule."]},
 {n:12,s:"ts",k:"c",ex:"Zeit",tr:"/tsaɪ̯t/",also:["zehn","Zug","Katze","Zimmer"],d:"ts sesi (z = ts!)",sp:"z, tz",tip:"Almancada \"z\" ASLA Türkçe z gibi okunmaz; daima \"ts\" okunur!",pairs:[["Zeit","seit"],["Zug","Tag"]],how:["t ve s seslerini tek bir hızlı patlamada birleştir."],sent:["Um zehn Uhr fährt der Zug."]},
 {n:13,s:"z",k:"c",ex:"Sonne",tr:"/ˈzɔnə/",also:["sein","Musik","reisen"],d:"yumuşak z (s ünlü önünde)",sp:"s + ünlü",tip:"Ünlü harften önce gelen tek \"s\" Türkçe \"z\" gibi okunur: Sonne = zonne.",pairs:[["sein","Schein"],["reisen","reißen"]],how:["Ses tellerini titreterek z söyle."],sent:["Die Sonne scheint im Sommer."]},
 {n:14,s:"v",k:"c",ex:"Wasser",tr:"/ˈvasɐ/",also:["wir","wohnen","Welt"],d:"v sesi (w = v!)",sp:"w",tip:"Almancada \"w\" Türkçe \"v\" gibi okunur; \"v\" ise çoğu zaman \"f\" okunur (Vater = fater)!",pairs:[["wir","vier"],["Welt","Feld"]],how:["Üst dişleri alt dudağa hafifçe değdir ve v söyle."],sent:["Wir wohnen nah am Wasser."]},
 {n:15,s:"ʁ",k:"c",ex:"rot",tr:"/ʁoːt/",also:["Reise","fragen","Brot"],d:"küçük dil r'si",sp:"r",tip:"Standart Almancada r genizden/küçük dilden yumuşak söylenir; kelime sonunda \"-er\" kısa bir \"a\" gibi duyulur (Vater = Fata).",pairs:[["rot","Boot"],["Brot","Boot"]],how:["Boğazın arkasından hafif sürtünmeli r çıkar."],sent:["Der rote Zug fährt nach Rom."]},
 {n:16,s:"pf",k:"c",ex:"Apfel",tr:"/ˈapfl̩/",also:["Pferd","Kopf","Pflanze"],d:"pf bileşik ünsüzü",sp:"pf",tip:"p ve f seslerini ara vermeden tek hamlede söyle.",pairs:[["Pferd","Fahrt"],["Kopf","Topf"]],how:["Dudakları p için kapat, hemen f ile aç."],sent:["Das Pferd frisst einen Apfel."]}
],
words:[["hallo","haˈloː"],["danke","ˈdaŋkə"],["bitte","ˈbɪtə"],["ich","ɪç"],["nicht","nɪçt"],["Buch","buːx"],["Nacht","naxt"],["Schule","ˈʃuːlə"],["sprechen","ˈʃpʁɛçn̩"],["Stadt","ʃtat"],["Zeit","tsaɪ̯t"],["Zug","tsuːk"],["Sonne","ˈzɔnə"],["Wasser","ˈvasɐ"],["Vater","ˈfaːtɐ"],["Mutter","ˈmʊtɐ"],["schön","ʃøːn"],["Tür","tyːɐ̯"],["Deutsch","dɔʏ̯tʃ"],["heute","ˈhɔʏ̯tə"],["Haus","haʊ̯s"],["mein","maɪ̯n"],["Apfel","ˈapfl̩"],["Pferd","pfeːɐ̯t"],["Käse","ˈkɛːzə"],["Freund","fʁɔʏ̯nt"],["Mädchen","ˈmɛːtçən"],["Straße","ˈʃtʁaːsə"],["Musik","muˈziːk"],["Kaffee","ˈkafe"]]
};

SPK.gen={
lang:"de",
lit:[
 ["Johann Wolfgang von Goethe","Faust","Drama","Weimarer Klassik"],
 ["Friedrich Schiller","Wilhelm Tell","Drama","Weimarer Klassik"],
 ["Franz Kafka","Die Verwandlung","Erzählung","Moderne"],
 ["Thomas Mann","Der Zauberberg","Roman","Moderne"],
 ["Hermann Hesse","Siddhartha","Roman","20. Jahrhundert"],
 ["Bertolt Brecht","Mutter Courage","Drama","Episches Theater"],
 ["Heinrich Heine","Buch der Lieder","Lyrik","Romantik / Vormärz"],
 ["Emine Sevgi Özdamar","Das Leben ist eine Karawanserei","Roman","Gegenwartsliteratur"]
],
trivia:[
 ["Geografie","A1","Was ist die Hauptstadt von Deutschland?","Berlin",["München","Köln","Hamburg"],"Möchtest du Berlin besuchen?"],
 ["Geografie","A1","Was ist die Hauptstadt von Österreich?","Wien",["Graz","Linz","Salzburg"],"Was weißt du über Wien?"],
 ["Geografie","A2","Was ist die Bundesstadt (Hauptstadt) der Schweiz?","Bern",["Zürich","Genf","Basel"],"Welche Sprachen spricht man in der Schweiz?"],
 ["Kultur","A2","Wer schrieb das Märchen «Hänsel und Gretel»?","Die Brüder Grimm",["Goethe","Kafka","Brecht"],"Welches Märchen kennst du aus deiner Kindheit?"]
],
slots:{
 food:["Pizza","Döner","Apfelkuchen","Käsebrot","Schokolade"],
 place:["Berlin","Wien","im Park","in der Bibliothek","am Meer"],
 person:["dein bester Freund","deine Lehrerin","dein Bruder","deine Nachbarin"]
},
spk:[["du1","Sich vorstellen","Pre-A1","Magst du {food}?"],["du2","Alltag","A1","Was machst du gern {place}?"]],
wr:[["A1","Nachricht","30–40 Wörter","Schreib eine Nachricht an {person}: Lade ihn/sie {place} ein.","Hallo! Hast du Zeit?"]],
wyr:[["immer 10 Minuten zu spät kommen","immer 20 Minuten zu früh ankommen"],["ein Jahr ohne Handy leben","ein Jahr ohne Musik leben"]],
whatif:["Was wäre, wenn alle Menschen dieselbe Sprache sprechen würden?","Was wäre, wenn die Schule erst um Mittag beginnen würde?"],
roles:[["ein Kellner","ein sehr wählerischer Gast"],["ein verlorener Tourist","ein freundlicher Berliner"]],
twists:["Benutze mindestens zwei neue Wörter aus der heutigen Lektion.","Sprich besonders langsam und deutlich."]
};
