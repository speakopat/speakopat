var SPK=window.SPK=window.SPK||{};
SPK.lang="tr";
SPK.units=[
{id:"tu1",n:1,title:"Turkish Foundations",tr:"Alphabet, vowel harmony, consonant mutation & 'to be'",color:"#e30a17",topics:[
 {id:"t-alphabet",lv:"A1",title:"The Turkish Alphabet (29 Letters)",tr:"Phonetic spelling: one letter, one sound!",
  rules:["Turkish uses a <b>29-letter Latin alphabet</b> and is remarkably phonetic: once you learn the letters, you can read any Turkish word accurately.","There is <b>no Q, W, or X</b>. Instead, Turkish has 6 special letters: <b>ç</b> (/tʃ/ as in <i>chair</i>), <b>ğ</b> (yumuşak g — silent, lengthens the preceding vowel), <b>ı</b> (dotless i — /ɯ/), <b>ö</b> (/ø/ like German ö), <b>ş</b> (/ʃ/ as in <i>shoe</i>), <b>ü</b> (/y/ like German ü).","Notice the crucial distinction between dotted <b>i / İ</b> and dotless <b>ı / I</b>: <i>İstanbul</i> (with a dot!) vs. <i>Irmak</i> (no dot!).","<b>c</b> is always pronounced /dʒ/ like <i>j</i> in <i>jam</i> (<i>can</i> = jan), never /k/ or /s/."],
  form:[["ç / ş","ch / sh","çay (tea), şeker (sugar)"],["c / j","j (jam) / zh (measure)","cam (glass), garaj (garage)"],["ı / i","dotless / dotted","ılık (warm), iyi (good)"],["ö / ü","rounded front vowels","göz (eye), gün (day)"],["ğ (yumuşak g)","lengthens vowel","dağ /daː/ (mountain)"]],
  ex:[["Merhaba! Benim adım Alex. Türkçe öğreniyorum.","Hello! My name is Alex. I am learning Turkish."],["Çay ve börek çok güzel.","Tea and pastry are very delicious."]],
  q:[["mc","How is the Turkish letter «c» pronounced?",["Like 'k' in cat","Like 'j' in jam","Like 's' in sun","Like 'ch' in chair"],1,"Turkish c is always /dʒ/ as in jam."],["mc","What does «ğ» (yumuşak g) do in modern Istanbul Turkish?",["It sounds like hard 'g'","It is silent and lengthens the preceding vowel","It sounds like 'k'","It sounds like 'r'"],1,"ğ lengthens the preceding vowel (dağ → /daː/)."],["mc","Which word means 'tea' and starts with /tʃ/?",["say","cay","çay","şay"],2,"çay = tea."],["gap","Capital letter of dotted 'i' in Turkish is ___ (as in ___stanbul).",["İ"],"Dotted i keeps its dot in uppercase: İ."],["mc","How is «ş» pronounced?",["Like 's' in sun","Like 'sh' in shoe","Like 'z' in zoo","Like 'ch' in chair"],1,"ş = /ʃ/ as in shoe."]],
  kw:"ç · ğ · ı · İ · ö · ş · ü",tip:"Never drop the dot on İ or add a dot to I — in Turkish, ı and i are two completely different letters!",mist:[["Istanbul","İstanbul"],["c = /k/","c = /dʒ/ (as in jam)"]]},
 {id:"t-harmony",lv:"A1",title:"Vowel Harmony (Ünlü Uyumu)",tr:"The musical rule behind every Turkish suffix",
  rules:["Turkish is an <b>agglutinative</b> language: instead of prepositions, you stack suffixes onto the end of a word — and their vowels harmonize with the <b>last vowel</b> of the root!","<b>2-Way Vowel Harmony (e / a)</b>: if the last vowel is <b>back (a, ı, o, u)</b> → suffix takes <b>a</b> (<i>-lar, -da, -dan</i>). If <b>front (e, i, ö, ü)</b> → suffix takes <b>e</b> (<i>-ler, -de, -den</i>).","<b>4-Way Vowel Harmony (i / ı / u / ü)</b>: a/ı → <b>ı</b>; e/i → <b>i</b>; o/u → <b>u</b>; ö/ü → <b>ü</b> (used in <i>-im, -iyor, -mi, -di</i>)."],
  form:[["2-Way: a, ı, o, u → a","araba → arabalar","okul → okulda"],["2-Way: e, i, ö, ü → e","ev → evler","göz → gözde"],["4-Way: a/ı → ı","kapı → kapım","masa → masası"],["4-Way: e/i → i","ev → evim","kedi → kedisi"],["4-Way: o/u → u","okul → okulum","yol → yolu"],["4-Way: ö/ü → ü","göz → gözüm","gün → günü"]],
  ex:[["Evler büyük, arabalar hızlı.","The houses are big, the cars are fast."],["Okulda mı, evde mi?","At school or at home?"]],
  q:[["mc","What is the plural of «kitap» (book)?",["kitapler","kitaplar","kitaplerim","kitaplor"],1,"Last vowel is 'a' (back) → -lar."],["mc","What is the plural of «köpek» (dog)?",["köpeklar","köpekler","köpeklär","köpeklir"],1,"Last vowel is 'e' (front) → -ler."],["mc","Choose the question particle: «Bu elma ___?» (Is this an apple?)",["mi","mı","mu","mü"],1,"Last vowel is 'a' → 4-way harmony gives mı."],["gap","Plural of «gün» (day): gün___",["ler","günler"],"ü is a front vowel → -ler."],["mc","Choose the 4-way question particle: «Bu otobüs ___?»",["mi","mı","mu","mü"],3,"Last vowel is 'ü' → mü."]],
  kw:"2-way (a/e) · 4-way (ı/i/u/ü)",tip:"Always look ONLY at the very last vowel of the word before adding a suffix!"},
 {id:"t-mutation",lv:"A1",title:"Consonant Mutation & Buffer Letters",tr:"k→ğ, p→b, ç→c, t→d and buffer y/s/n",
  rules:["<b>Consonant softening (Ketçap rule)</b>: when a vowel-initial suffix is added to a word ending in <b>p, ç, t, k</b>, it often softens: <b>p → b</b> (<i>kitap → kitabı</i>), <b>ç → c</b> (<i>ağaç → ağacı</i>), <b>t → d</b> (<i>kanat → kanadı</i>), <b>k → ğ</b> (<i>köpek → köpeği</i>).","<b>Consonant hardening (Fıstıkçı Şahap)</b>: after voiceless consonants (<b>f, s, t, k, ç, ş, h, p</b>), suffixes starting with d/c/g harden to t/ç/k: <i>park + da → park<b>ta</b></i>, <i>sınıf + dan → sınıf<b>tan</b></i>.","<b>Buffer letters</b>: Turkish avoids two vowels side by side, so it inserts <b>y</b> (most cases: <i>araba<b>y</b>ı</i>), <b>s</b> (3rd person possessive: <i>araba<b>s</b>ı</i>), or <b>n</b> (genitive: <i>araba<b>n</b>ın</i>)."],
  form:[["p/ç/t/k → b/c/d/ğ","kitap → kitabı","çocuk → çocuğu"],["Fıstıkçı Şahap (d→t)","mutfak + da → mutfakta","iş + de → işte"],["Buffer y / s / n","araba + y + a = arabaya","araba + s + ı = arabası"]],
  ex:[["Kitabım mutfakta, masanın üstünde.","My book is in the kitchen, on the table."]],
  q:[["mc","«mutfak» (kitchen) + «-da» (in) =",["mutfakda","mutfakta","mutfağda","mutfakte"],1,"k is in Fıstıkçı Şahap → d becomes t: mutfakta."],["mc","«kitap» (book) + «-ım» (my) =",["kitapım","kitabım","kitabim","kitapim"],1,"p softens to b before a vowel → kitabım."],["gap","«araba» (car) + «-a» (to) = araba___ (buffer y)",["ya","arabaya"],"Two vowels need buffer y → arabaya."],["mc","«ağaç» (tree) + «-ı» (the tree) =",["ağaçı","ağacı","ağaçi","ağaci"],1,"ç softens to c + back vowel ı → ağacı."],["mc","«köpek» (dog) + «-im» (my dog) =",["köpekim","köpeğim","köpekım","köpeğım"],1,"k softens to ğ → köpeğim."]],
  kw:"p/ç/t/k → b/c/d/ğ · Fıstıkçı Şahap · buffer y/s/n",tip:"Remember the famous Turkish mnemonic for voiceless consonants: FıSTıKÇı ŞaHaP!"},
 {id:"t-tobe",lv:"A1",title:"Pronouns & 'To Be' (Ek-fiil)",tr:"ben, sen, o, biz, siz, onlar and personal endings",
  rules:["Personal pronouns: <b>ben</b> (I), <b>sen</b> (you sg.), <b>o</b> (he/she/it — NO grammatical gender in Turkish!), <b>biz</b> (we), <b>siz</b> (you pl./formal), <b>onlar</b> (they).","In the present tense, 'to be' is a <b>suffix</b> attached to the noun or adjective: <i>Ben öğretmen<b>im</b></i> (I am a teacher), <i>Sen mutlu<b>sun</b></i> (You are happy), <i>O doktor</i> (3rd person takes no ending in everyday speech!).","Negative 'to be' uses <b>değil</b> + personal ending: <i>Ben yorgun <b>değilim</b></i> (I am not tired)."],
  form:[["ben","-(y)im / -(y)ım / -(y)um / -(y)üm","Ben öğrenciyim."],["sen","-sin / -sın / -sun / -sün","Sen nasılsın?"],["o","(none) or -dir","O çok nazik."],["biz","-(y)iz / -(y)ız / -(y)uz / -(y)üz","Biz hazırız."],["siz","-siniz / -sınız / -sunuz / -sünüz","Siz nerelisiniz?"],["onlar","(-ler / -lar)","Onlar arkadaşlarım."]],
  ex:[["Ben Londralıyım ama şimdi İstanbul'da yaşıyorum.","I am from London, but now I live in Istanbul."],["Yorgun değilim, çok mutluyum!","I am not tired, I am very happy!"]],
  q:[["mc","How do you say «I am a student» (öğrenci)?",["Ben öğrenciim","Ben öğrenciyim","Ben öğrencisin","Ben öğrenciz"],1,"Vowel ending + buffer y + -im → öğrenciyim."],["mc","«We are ready» (hazır):",["Biz hazırız","Biz hazıriz","Biz hazırsınız","Biz hazırlar"],0,"Last vowel ı → -(y)ız → hazırız."],["gap","«I am not tired» = Ben yorgun ___.",["değilim"],"Negative 'to be': değil + -im."],["mc","«Are you (formal) from Canada?» = Siz Kanadalı ___?",["mısın","mısınız","misiniz","musunuz"],1,"Last vowel ı + siz → mısınız."]],
  kw:"ben · sen · o · biz · siz · onlar · değil",tip:"Good news: Turkish has NO grammatical gender (no der/die/das, no he/she distinction — just 'o')!"}
]},
{id:"tu2",n:2,title:"Existence, Questions & Possession",tr:"plurals, mi/mı/mu/mü, var/yok, possessives & genitive",color:"#d35400",topics:[
 {id:"t-plural-q",lv:"A1",title:"Plurals (-ler/-lar) & Yes/No Questions (mi)",tr:"Making plurals (and why numbers stay singular!) + question particle",
  rules:["Plural suffix: <b>-ler</b> (after e, i, ö, ü) or <b>-lar</b> (after a, ı, o, u): <i>evler, kitaplar</i>.","<b>Crucial rule:</b> After numbers or quantity words (<i>iki, üç, çok, birkaç</i>), Turkish nouns stay <b>SINGULAR</b>! Say <i>üç kitap</i> (NOT 'üç kitaplar'!).","Yes/No questions use the separate particle <b>mi / mı / mu / mü</b> (4-way harmony!) right after the word you are questioning: <i>Bu çay <b>mı</b>?</i> (Is this tea?)"],
  form:[["Plural","-ler / -lar","kediler, arabalar"],["After a number","NO plural!","beş elma (five apples)"],["Yes/No question","mi / mı / mu / mü","Hazır mısın? / İyi misin?"]],
  ex:[["Masada üç fincan kahve var.","There are three cups of coffee on the table."],["Bugün hava güzel mi?","Is the weather nice today?"]],
  q:[["mc","How do you say «five books» in Turkish?",["beş kitaplar","beş kitap","beş kitapler","kitaplar beş"],1,"After a number, Turkish nouns NEVER take -lar/-ler!"],["mc","«Is this hot?» = Bu sıcak ___?",["mi","mı","mu","mü"],1,"Last vowel a → mı."],["mc","«Are you happy?» (sen) = Mutlu ___?",["misin","mısın","musun","müsün"],2,"Last vowel u → musun."],["gap","«two cats» = iki ___ (kedi)",["kedi"],"No plural after numbers → iki kedi."]],
  kw:"-ler/-lar · no plural after numbers · mi/mı/mu/mü",tip:"Never add -lar/-ler after a number: 'iki elma', 'on gün', 'yüz lira'!"},
 {id:"t-varyok",lv:"A1",title:"Var & Yok (There is / Have)",tr:"Expressing existence and possession",
  rules:["<b>var</b> = there is / there are. <b>yok</b> = there is not / there are not. They never change for plural!","<i>Odada bir masa <b>var</b>.</i> (There is a table in the room.) / <i>Vaktim <b>yok</b>.</i> (I have no time.)","Turkish has no verb 'to have'! Instead, you say <b>[my X] exists</b>: <i>Benim bir kedim <b>var</b></i> (Literally: My one cat exists = I have a cat)."],
  form:[["There is","Masada çay var.","There is tea on the table."],["There isn't","Dolapta süt yok.","There is no milk in the fridge."],["I have","Benim iki kardeşim var.","I have two siblings."],["Do you have?","Vaktin var mı?","Do you have time?"]],
  ex:[["İstanbul'da çok güzel müzeler var.","There are very beautiful museums in Istanbul."],["Arabam yok ama bisikletim var.","I don't have a car, but I have a bicycle."]],
  q:[["mc","«There is no coffee» = Kahve ___.",["var","değil","yok","hayır"],2,"Absence/non-existence → yok."],["mc","How do you say «I have a brother»?",["Ben bir erkek kardeş var.","Benim bir erkek kardeşim var.","Ben kardeş sahibim yok.","Var benim kardeş."],1,"Possessive + var: Benim bir erkek kardeşim var."],["gap","«Is there Wi-Fi here?» = Burada Wi-Fi ___ mı?",["var"],"Existence question → var mı?"],["mc","«Do you have time?» = Vaktin ___?",["var mı","değil mi","yok mu var","var mi"],0,"var mı?"]],
  kw:"var · yok · benim … var",tip:"Use «değil» to negate adjectives/nouns (Bu çay değil), and «yok» to negate existence/having (Çay yok)!"},
 {id:"t-possessive",lv:"A1",title:"Possessive Suffixes & Genitive",tr:"evim (my house), araban (your car), Ali'nin kitabı",
  rules:["Possessive suffixes attach directly to the noun: <b>-(i)m</b> (my), <b>-(i)n</b> (your), <b>-(s)i</b> (his/her/its), <b>-(i)miz</b> (our), <b>-(i)niz</b> (your pl.), <b>-leri/-ları</b> (their).","To say 'X's Y' (Genitive–Possessive): Owner takes <b>-(n)in/-(n)ın/-(n)un/-(n)ün</b> and Owned takes <b>-(s)i/-(s)ı/-(s)u/-(s)ü</b>: <i>Ali'<b>nin</b> kitab<b>ı</b></i> (Ali's book), <i>Türkiye'<b>nin</b> başkent<b>i</b></i> (Turkey's capital)."],
  form:[["my","evim, arabam","Benim adım Sara."],["your (sg.)","evin, araban","Senin telefonun nerede?"],["his/her/its","evi, arabası","Onun kedisi beyaz."],["our / your (pl.)","evimiz / eviniz","Evimiz denize yakın."],["X's Y","Ali'nin arabası","Odanın kapısı açık."]],
  ex:[["Arkadaşımın evi Kadıköy'de.","My friend's house is in Kadıköy."]],
  q:[["mc","«my house» (ev):",["evam","evim","evım","evum"],1,"Front vowel e → -im → evim."],["mc","«her car» (araba):",["arabai","arabası","arabasi","arabam"],1,"Vowel-ending + buffer s + back vowel ı → arabası."],["gap","«Ayşe's book» = Ayşe'nin kitab___.",["ı","kitabı"],"Genitive + 3rd person possessive (p→b) → kitabı."],["mc","«the door of the room» (oda + kapı):",["odanın kapısı","oda kapı","odanın kapı","odada kapısı"],0,"Both owner (-nın) and owned (-sı) take suffixes!"]],
  kw:"-im · -in · -(s)i · -(n)in … -(s)i",tip:"Remember the double lock of Turkish genitive: BOTH the owner (-in) AND the owned (-i) take a suffix!"}
]},
{id:"tu3",n:3,title:"Noun Cases (İsmin Hâlleri)",tr:"Locative (-de), Ablative (-den), Dative (-e), Accusative (-i), Instrumental (-le)",color:"#2980b9",topics:[
 {id:"t-loc-abl",lv:"A1",title:"Locative (-de) & Ablative (-den)",tr:"In/at/on (-de/-da/-te/-ta) and From (-den/-dan/-ten/-tan)",
  rules:["<b>Locative (-de/-da/-te/-ta)</b> = in, at, on: <i>ev<b>de</b></i> (at home), <i>okul<b>da</b></i> (at school), <i>park<b>ta</b></i> (in the park).","<b>Ablative (-den/-dan/-ten/-tan)</b> = from, out of, than: <i>ev<b>den</b></i> (from home), <i>İstanbul'<b>dan</b></i> (from Istanbul), <i>iş<b>ten</b></i> (from work).","Proper nouns take an <b>apostrophe</b> before case suffixes: <i>Ankara'da, İzmir'den</i>."],
  form:[["Locative (at/in/on)","-de / -da / -te / -ta","Kafede kahve içiyorum."],["Ablative (from/than)","-den / -dan / -ten / -tan","Okuldan eve gidiyorum."]],
  ex:[["Sabah evden sekizde çıkıyorum.","I leave home at eight in the morning."],["Bu kitap diğerinden daha ilginç.","This book is more interesting than the other one."]],
  q:[["mc","«at school» (okul):",["okulde","okulda","okulta","okultan"],1,"Back vowel u, voiced l → okulda."],["mc","«from work» (iş):",["işden","işdan","işten","iştan"],2,"Front vowel i + voiceless ş → işten."],["gap","«in Ankara» = Ankara'___",["da","Ankara'da"],"Back vowel a → 'da."],["mc","«at the restaurant» (restoran):",["restoranda","restoranta","restorande","restorandan"],0,"Back vowel a, voiced n → restoranda."]],
  kw:"-de/-da/-te/-ta · -den/-dan/-ten/-tan",tip:"Turkish uses suffixes where English uses prepositions: 'in the park' = parkta!"},
 {id:"t-dat-acc",lv:"A2",title:"Dative (-e/-a) & Accusative (-i/-ı/-u/-ü)",tr:"To/for (-e/-a) and Specific Direct Object (-i)",
  rules:["<b>Dative (-(y)e / -(y)a)</b> = to, toward, for: <i>ev<b>e</b> gidiyorum</i> (I'm going home), <i>sinema<b>ya</b></i> (to the cinema), <i>ban<b>a</b></i> (to me), <i>san<b>a</b></i> (to you).","<b>Accusative (-(y)i / -(y)ı / -(y)u / -(y)ü)</b> marks a <b>SPECIFIC/DEFINITE</b> direct object ('the', 'this', 'my', or a proper name)!","Compare: <i>Kitap okuyorum</i> (I'm reading a book — general, NO suffix) vs. <i>Bu kitab<b>ı</b> okuyorum</i> (I'm reading THIS book — specific, accusative -ı!)."],
  form:[["Dative (to)","-(y)e / -(y)a","Markete gidiyorum. Sana yazıyorum."],["Accusative (definite object)","-(y)i / -(y)ı / -(y)u / -(y)ü","Kahveyi içtim. Seni seviyorum."]],
  ex:[["Yarın İzmir'e gidiyoruz.","Tomorrow we are going to Izmir."],["Bu filmi çok beğendim!","I really liked this movie!"]],
  q:[["mc","«I am going to the cinema» (sinema):",["Sinemada gidiyorum.","Sinemaya gidiyorum.","Sinemayı gidiyorum.","Sinemadan gidiyorum."],1,"Direction 'to' + vowel ending → buffer y + -a: sinemaya."],["mc","«I love you» (sen + accusative):",["Sana seviyorum.","Sende seviyorum.","Seni seviyorum.","Senden seviyorum."],2,"sevmek takes Accusative → Seni seviyorum."],["gap","«I bought the book» = Kitab___ aldım.",["ı","kitabı"],"Definite object + p→b softening → kitabı."],["mc","«Give it to me» = ___ ver.",["Beni","Bana","Bende","Benden"],1,"ben + dative is irregular: bana (and sen → sana)!"]],
  kw:"-(y)e/-(y)a · -(y)i/-(y)ı/-(y)u/-(y)ü · bana/sana",tip:"Indefinite object = bare noun (Çay içiyorum). Specific object = accusative (Bu çayı içiyorum)!"},
 {id:"t-inst",lv:"A2",title:"Instrumental / Comitative (-le / -la / ile)",tr:"'With' and 'by (transport)'",
  rules:["<b>ile</b> means 'with' or 'by' (transport/tool). It is usually attached as a suffix: <b>-(y)le / -(y)la</b> (2-way harmony!).","<i>otobüs<b>le</b></i> (by bus), <i>vapur<b>la</b></i> (by ferry), <i>araba<b>yla</b></i> (by car), <i>arkadaşım<b>la</b></i> (with my friend).","With pronouns, use the genitive stem: <i>benim<b>le</b></i> (with me), <i>senin<b>le</b></i> (with you), <i>bizim<b>le</b></i> (with us)."],
  form:[["Transport","vapur + la = vapurla","Kadıköy'e vapurla gittim."],["Company","senin + le = seninle","Seninle gelmek istiyorum."],["Tool","kalem + le = kalemle","Tükenmez kalemle yaz."]],
  ex:[["Annemle pazara gittik ve otobüsle döndük.","I went to the market with my mom and we returned by bus."]],
  q:[["mc","«by train» (tren):",["trenla","trenle","trende","trenden"],1,"Front vowel e → -le: trenle."],["mc","«with me»:",["benle (formal)","benimle","banala","benile"],1,"Pronoun + ile takes genitive: benimle."],["gap","«by car» (araba) = araba___",["yla","arabayla"],"Vowel ending + buffer y + back vowel a → arabayla."]],
  kw:"-(y)le / -(y)la · benimle · seninle",tip:"When 'ile' attaches as a suffix, it always harmonizes (trenle, vapurla), unlike standalone 'ile'."}
]},
{id:"tu4",n:4,title:"Core Tenses",tr:"Present Continuous (-iyor), Definite Past (-di), Future (-ecek), Aorist (-r)",color:"#16a085",topics:[
 {id:"t-iyor",lv:"A1",title:"Present Continuous (-iyor)",tr:"Happening now & everyday habits",
  rules:["<b>-(i/ı/u/ü)yor</b> + personal ending (<i>-um, -sun, —, -uz, -sunuz, -lar</i>) is the most common Turkish tense — used both for right now AND daily routines!","Formula: verb stem + 4-way vowel + <b>yor</b> + personal ending: <i>gel-<b>iyor</b>-um</i> (I am coming), <i>oku-<b>yor</b>-sun</i> (you are reading).","If the stem ends in <b>a/e</b>, it narrows: <i>bekle → bekliyor, anla → anlıyor, ye → yiyor</i>. Negative: <b>-mıyor/-miyor/-muyor/-müyor</b> (<i>bil<b>mi</b>yorum</i>)."],
  form:[["ben","-iyorum","Türkçe öğreniyorum."],["sen","-iyorsun","Ne yapıyorsun?"],["o","-iyor","Yağmur yağıyor."],["biz / siz / onlar","-iyoruz / -iyorsunuz / -iyorlar","İstanbul'da yaşıyoruz."]],
  ex:[["Her sabah kahve içiyorum ama bugün çay içiyorum.","Every morning I drink coffee, but today I'm drinking tea."],["Anlamıyorum, lütfen yavaş konuşur musunuz?","I don't understand, could you please speak slowly?"]],
  q:[["mc","«I am learning» (öğrenmek):",["öğreniyorum","öğrenıyoruz","öğreniyorsun","öğrenyor"],0,"e → i + yor + um → öğreniyorum."],["mc","«I don't know» (bilmek):",["bilmiyorum","bilmiyor","bilmemiyor","bilimiyorum"],0,"Negative -mi + yor + um → bilmiyorum."],["gap","«What are you doing?» = Ne yap___? (sen)",["ıyorsun","yapıyorsun"],"a → ı + yor + sun → yapıyorsun."],["mc","«We are waiting» (beklemek):",["bekleyoruz","bekliyoruz","beklıyoruz","bekliyorum"],1,"Final -e narrows to -i → bekliyoruz."]],
  kw:"-iyor · -miyorum",tip:"-yor NEVER changes its own 'o', so the personal ending after -yor is ALWAYS back-rounded: -um, -sun, -uz, -sunuz!"},
 {id:"t-di",lv:"A1",title:"Definite Past (-di / -dı / -du / -dü)",tr:"Witnessed / known past events",
  rules:["Use <b>-di/-dı/-du/-dü</b> (or <b>-ti/-tı/-tu/-tü</b> after Fıstıkçı Şahap!) for past actions you personally experienced or know as solid fact.","Personal endings: <b>-m, -n, —, -k, -niz, -ler</b>: <i>gel<b>dim</b>, gel<b>din</b>, gel<b>di</b>, gel<b>dik</b>, gel<b>diniz</b>, gel<b>diler</b></i>.","Negative: <b>-medi / -madı</b>: <i>git<b>medim</b></i> (I didn't go)."],
  form:[["gelmek","geldim, geldin, geldi, geldik…","Dün eve geç geldim."],["gitmek (t→t!)","gittim, gittin, gitti, gittik…","Geçen yaz Bodrum'a gittik."],["olumsuz","-medim / -madım","O filmi izlemedim."]],
  ex:[["Dün arkadaşlarımla buluştum ve yemek yedik.","Yesterday I met my friends and we ate dinner."]],
  q:[["mc","«We went» (gitmek):",["gitdik","gittik","gittim","gidik"],1,"t is voiceless → d becomes t → gittik."],["mc","«She didn't come» (gelmek):",["gelmedi","gelmadı","gelmiyor","gelmemiş"],0,"Front vowel e → -medi."],["gap","«I saw» (görmek) = gör___.",["düm","gördüm"],"ö → ü → gördüm."],["mc","«Did you eat?» (sen, yemek):",["Yedin mi?","Yedi mi?","Yedik mi?","Yiyor musun?"],0,"ye + di + n + mi → Yedin mi?"]],
  kw:"-di/-dı/-du/-dü · -ti/-tı/-tu/-tü",tip:"Remember the 'biz' ending in past tense is -k (geldik, yaptık), not -iz!"},
 {id:"t-future",lv:"A2",title:"Future Tense (-(y)ecek / -(y)acak)",tr:"Plans and predictions",
  rules:["Stem + <b>-(y)ecek</b> (front vowels) or <b>-(y)acak</b> (back vowels) + personal ending.","Notice k→ğ softening before vowel endings (ben & biz): <i>gelece<b>ğ</b>im</i> (I will come — spoken like 'gelecem'!), <i>yapaca<b>ğ</b>ız</i> (we will do)."],
  form:[["ben","-(y)eceğim / -(y)acağım","Yarın erken kalkacağım."],["sen","-(y)eceksin / -(y)acaksın","Ne zaman geleceksin?"],["o / biz","-(y)ecek / -(y)eceğiz","Hava güzel olacak."]],
  ex:[["Gelecek ay Kapadokya'ya gideceğiz.","Next month we will go to Cappadocia."]],
  q:[["mc","«I will come» (gelmek):",["gelecekim","geleceğim","gelacağım","geleceksin"],1,"Front vowel + k→ğ softening → geleceğim."],["gap","«Tomorrow it will rain» = Yarın yağmur yağ___.",["acak","yağacak"],"Back vowel a → -acak."],["mc","«We will do it» (yapmak):",["yapacakız","yapacağız","yapağız","yapacağızlar"],1,"Back vowel + k→ğ softening → yapacağız."]],
  kw:"-ecek/-acak · k→ğ softening",tip:"In everyday spoken Istanbul Turkish, 'yapacağım' sounds like 'yapıcam' — write it formally, recognize it naturally!"},
 {id:"t-aorist",lv:"A2",title:"Simple Present / Aorist (-r / -ar / -er / -ir)",tr:"General truths, polite requests, habits",
  rules:["Used for timeless facts (<i>Su 100 derecede kaynar</i>), offers (<i>Bir çay alır mısınız?</i>), and polite requests (<i>Pencereyi açar mısınız?</i>).","Negative aorist is special: <b>-mem / -mam</b> (ben), <b>-mezsin / -mazsın</b> (sen), <b>-mez / -maz</b> (o), <b>-meyiz / -mayız</b> (biz)."],
  form:[["Polite request","Yardım eder misiniz?","Could you help?"],["General fact","Kediler süt sever.","Cats like milk."],["Negative","Ben kahve içmem.","I don't drink coffee."]],
  ex:[["Affedersiniz, buradan metroya nasıl giderim?","Excuse me, how do I get to the metro from here?"]],
  q:[["mc","Polite request: «Could you open the window?» = Pencereyi ___ misiniz?",["açıyor","açar","açtı","açacak"],1,"Polite requests use the Aorist → açar misiniz?"],["mc","«I don't eat meat» (et yemek):",["Et yemiyorum hiç","Et yemem","Et yemedim","Et yemez"],1,"Habit/general negative (ben) → yemem."],["mc","«Would you like a tea?» = Bir çay ___ mısınız?",["alır","alıyor","aldı","alacak"],0,"Polite offer → alır mısınız?"]],
  kw:"-r/-ar/-er · polite requests · -mem/-mez",tip:"Master «… misiniz?» with the Aorist — it is the golden key to polite Turkish!"}
]},
{id:"tu5",n:5,title:"Evidential Past & Modals",tr:"-miş (heard/realized!), -ebil (can), -meli (must), optative (-elim)",color:"#8e44ad",topics:[
 {id:"t-mis",lv:"A2",title:"Evidential / Reported Past (-miş)",tr:"One of Turkish's coolest features: heard, inferred, or surprised!",
  rules:["Turkish forces you to mark <b>how you know</b> a past fact! Use <b>-di</b> if you saw it yourself, and <b>-miş/-mış/-muş/-müş</b> if you <b>heard it from someone else</b>, read it, realized it later, or tell a fairy tale!","<i>Dün çok yağmur yağ<b>mış</b>.</i> (Apparently it rained a lot yesterday — I didn't see it, I see wet streets or someone told me.)","Also used for pleasant surprise: <i>Bu kek çok güzel ol<b>muş</b>!</i> (Wow, this cake turned out delicious!)"],
  form:[["Reported","Ali Ankara'ya gitmiş.","(I heard) Ali went to Ankara."],["Inferred","Kar yağmış!","Oh, it snowed! (looking outside)"],["Fairy tale","Bir varmış, bir yokmuş…","Once upon a time…"]],
  ex:[["Annem aramış ama duymadım.","Apparently my mom called, but I didn't hear it."]],
  q:[["mc","You wake up, look out the window, and see snow on the ground. You say:",["Gece kar yağdı.","Gece kar yağmış!","Gece kar yağıyor.","Gece kar yağacak."],1,"Inferred from evidence (not directly witnessed) → -mış!"],["mc","«Apparently she passed the exam» = Sınavı geç___.",["ti","miş","iyor","ecek"],1,"Reported past → geçmiş."],["mc","«Wow, this tea turned out great!» = Bu çay harika ol___!",["du","muş","uyor","acak"],1,"Pleasant realization → olmuş!"]],
  kw:"-miş/-mış/-muş/-müş · evidentiality",tip:"Think of -miş as adding 'apparently / I heard / oh look!' right inside the verb!"},
 {id:"t-ebil-meli",lv:"B1",title:"Ability (-ebil) & Obligation (-meli)",tr:"Can/may (-ebil/-abil), can't (-eme/-ama), must (-meli/-malı)",
  rules:["<b>Can / May</b>: stem + <b>-(y)ebil / -(y)abil</b> + tense: <i>Türkçe konuş<b>abil</b>iyorum</i> (I can speak Turkish), <i>Gire<b>bil</b>ir miyim?</i> (May I come in?).","<b>Cannot</b>: stem + <b>-(y)eme / -(y)ama</b> + tense (notice 'bil' disappears!): <i>Gel<b>eme</b>m</i> (I can't come), <i>Anla<b>yama</b>dım</i> (I couldn't understand).","<b>Must / Should</b>: stem + <b>-meli / -malı</b> (<i>Gitmeliyim</i>) or <b>lazım / zorunda</b> (<i>Gitmem lazım</i>)."],
  form:[["can","-(y)ebil / -(y)abil","Yüzebiliyorum."],["can't","-(y)eme / -(y)ama","Bugün gelemem."],["must","-(m)eli / -malı","Çok çalışmalıyız."]],
  ex:[["Bir soru sorabilir miyim?","May I ask a question?"],["Yarın erken kalkmam lazım.","I need to wake up early tomorrow."]],
  q:[["mc","«May I come in?» (girmek):",["Girebilir miyim?","Giriyorum mu?","Girmeli miyim?","Giremem mi?"],0,"-(y)ebil + aorist → Girebilir miyim?"],["mc","«I cannot come today» (gelmek):",["Gelmiyorum","Gelemem","Gelmem","Gelmeyebilirim"],1,"Inability: -(y)eme → Gelemem."],["mc","«We must study» (çalışmak):",["Çalışmalıyız","Çalışıyoruz","Çalıştık","Çalışmayız"],0,"Back vowel + -malı + -yız → Çalışmalıyız."]],
  kw:"-ebil/-abil · -eme/-ama · -meli/-malı",tip:"Watch the huge difference between 'gelmem' (I won't come / choose not to) and 'gelemem' (I CANNOT come)!"},
 {id:"t-optative",lv:"A2",title:"Imperative & Optative (-eyim / -elim)",tr:"Commands, 'Let's…' (-elim/-alım), and 'Shall I…?' (-eyim mi?)",
  rules:["<b>Informal command (sen)</b> = bare verb stem! <i>Gel!</i> (Come!), <i>Bak!</i> (Look!), <i>Otur!</i> (Sit down!). Negative: <b>-me/-ma</b> (<i>Gitme!</i>).","<b>Polite command (siz)</b> = stem + <b>-(y)in / -(y)iniz</b>: <i>Buyurun!</i> (Go ahead / Welcome!), <i>Bekleyin!</i> (Please wait!).","<b>Let's… (biz)</b> = stem + <b>-(y)elim / -(y)alım</b>: <i>Gidelim!</i> (Let's go!), <i>Çay içelim mi?</i> (Shall we drink tea?).","<b>Shall I…? (ben)</b> = stem + <b>-(y)eyim / -(y)ayım</b>: <i>Yardım edeyim mi?</i> (Shall I help?)"],
  form:[["sen command","Gel! / Gitme!","Come! / Don't go!"],["siz polite","Gelin! / Lütfen oturun.","Please come / sit."],["Let's…","Gidelim! / Bakalım!","Let's go! / Let's see!"],["Shall I…?","Açayım mı?","Shall I open it?"]],
  ex:[["Hadi Kadıköy'e gidelim ve sahilde yürüyelim!","Come on, let's go to Kadıköy and walk by the shore!"]],
  q:[["mc","«Let's go!» (gitmek):",["Gidiyoruz!","Gidelim!","Gittik!","Gideriz!"],1,"Optative biz (t→d) → Gidelim!"],["mc","«Shall I help?» = Yardım ___ mi?",["edeyim","ettim","ediyorum","eder"],0,"Optative ben → edeyim mi?"],["mc","«Don't worry!» (merak etmek, sen):",["Merak etme!","Merak etmiyor!","Merak etmedin!","Merak edelim!"],0,"Negative imperative → Merak etme!"]],
  kw:"Gel! · Gelin! · -elim/-alım · -eyim/-ayım",tip:"«Hadi …-elim!» (Come on, let's…!) is one of the friendliest expressions in daily Turkish."}
]},
{id:"tu6",n:6,title:"Comparisons & Postpositions",tr:"daha / en / kadar and essential postpositions (için, gibi, göre)",color:"#1a8a7a",topics:[
 {id:"t-comp",lv:"A2",title:"Comparatives & Superlatives (daha / en)",tr:"Comparing things with -den daha and superlative en",
  rules:["<b>More (-er)</b>: put <b>daha</b> before the adjective! Use <b>-den/-dan</b> ('than') on the compared item: <i>İstanbul Ankara'<b>dan daha</b> büyük.</i>","<b>Most (-est)</b>: put <b>en</b> before the adjective: <i><b>en</b> güzel şehir</i> (the most beautiful city).","<b>As … as</b>: <b>kadar</b>: <i>Senin <b>kadar</b> hızlı</i> (as fast as you)."],
  form:[["Comparative","X, Y'den daha + adj.","Çay kahveden daha ucuz."],["Superlative","en + adj.","Bu en sevdiğim şarkı."],["Equality","X, Y kadar + adj.","İzmir de İstanbul kadar güzel."]],
  ex:[["Türkçe düşündüğümden daha mantıklı!","Turkish is more logical than I thought!"]],
  q:[["mc","«The biggest city» = ___ büyük şehir",["daha","en","çok","kadar"],1,"Superlative → en."],["mc","«Tea is cheaper than coffee» = Çay kahve___ daha ucuz.",["de","den","ye","yi"],1,"'than' = ablative -den → kahveden."],["gap","«as warm as summer» = yaz ___ sıcak",["kadar"],"Equality → kadar."]],
  kw:"-den daha · en · kadar",tip:"No irregular comparatives in Turkish! Every adjective just takes 'daha' and 'en'."},
 {id:"t-postpos",lv:"A2",title:"Essential Postpositions (için, gibi, göre, önce, sonra)",tr:"Words that come AFTER the noun",
  rules:["English has <i>pre</i>positions (for you, like a cat). Turkish has <b>post</b>positions — they come <b>AFTER</b> the noun!","<b>için</b> (for / in order to): <i>senin için</i> (for you), <i>öğrenmek için</i> (in order to learn).","<b>gibi</b> (like): <i>bir kuş gibi</i> (like a bird). <b>-e göre</b> (according to): <i>bana göre</i> (in my opinion).","<b>-den önce / -den sonra</b> (before / after): <i>dersten önce</i> (before class), <i>yemekten sonra</i> (after dinner)."],
  form:[["için","for / to","Senin için bir hediye aldım."],["gibi","like / as","Hava yaz gibi sıcak."],["-e göre","according to","Bana göre bu fikir harika."],["-den önce / sonra","before / after","Saat sekizden sonra evdeyim."]],
  ex:[["Yemekten sonra yürüyüşe çıkalım mı?","Shall we go for a walk after dinner?"]],
  q:[["mc","«In my opinion» (according to me):",["Ben için","Bana göre","Beni gibi","Benden sonra"],1,"dative + göre → Bana göre."],["mc","«after class» (ders):",["ders sonra","derste sonra","dersten sonra","derse sonra"],2,"ablative + sonra → dersten sonra."],["mc","«I bought this for you» = Bunu ___ aldım.",["senin için","sana için","seni için","senden için"],0,"Pronoun + için takes genitive → senin için."]],
  kw:"için · gibi · -e göre · -den önce · -den sonra",tip:"Always remember: postpositions follow the noun and often require a specific case (-den önce, -e göre)!"}
]},
{id:"tu7",n:7,title:"Participles & Relative Clauses",tr:"Building 'who/which/that' clauses BEFORE the noun",color:"#2c3e50",topics:[
 {id:"t-participles",lv:"B1",title:"Subject (-en) & Object (-dik) Participles",tr:"In Turkish, relative clauses come BEFORE the noun!",
  rules:["English puts relative clauses AFTER the noun ('the book that I read'). Turkish puts them <b>BEFORE the noun</b> using a participle suffix!","<b>Subject participle (-(y)en / -(y)an)</b> = 'who/which does': <i>Türkçe konuş<b>an</b> öğrenci</i> (the student who speaks Turkish).","<b>Object participle (-dik/-dık/-duk/-dük + possessive)</b> = 'that I/you/he did': <i>Okudu<b>ğum</b> kitap</i> (the book that I read)."],
  form:[["-(y)en / -(y)an","gelen tren","the train that is coming"],["-dik + possessive","sevdiğim şarkı","the song that I love"],["-(y)ecek + possessive","gideceğimiz yer","the place we will go to"]],
  ex:[["Dün izlediğim film harikaydı.","The movie that I watched yesterday was wonderful."],["Burada çalışan herkes çok yardımsever.","Everyone who works here is very helpful."]],
  q:[["mc","«the friend who lives in Izmir»:",["İzmir'de yaşayan arkadaş","Arkadaş yaşayan İzmir'de","İzmir'de yaşadığı arkadaş","İzmir'de yaşar arkadaş"],0,"Subject participle -(y)an before the noun → İzmir'de yaşayan arkadaş."],["mc","«the book that I read» (okumak):",["okuyan kitap","okuduğum kitap","okumak kitap","okurum kitap"],1,"Object participle -duk + -um (k→ğ) → okuduğum kitap."],["mc","«the song that we love» (sevmek):",["seven şarkı","sevdiğimiz şarkı","sevecek şarkı","seviyoruz şarkı"],1,"-dik + -imiz (k→ğ) → sevdiğimiz şarkı."]],
  kw:"-(y)en/-(y)an · -diğim · before the noun",tip:"Flip English order backwards: 'the coffee [that I drank]' → '[içtiğim] kahve'!"},
 {id:"t-verbalnouns",lv:"B1",title:"Verbal Nouns (-mek, -me, -iş)",tr:"Turning verbs into nouns ('learning Turkish is fun')",
  rules:["<b>-mek / -mak</b> (infinitive): <i>Yüz<b>mek</b> sağlıklıdır</i> (Swimming is healthy). <i>Türkçe öğren<b>mek</b> istiyorum</i> (I want to learn Turkish).","<b>-me / -ma</b> (action noun — takes possessives & cases!): <i>Gel<b>men</b>e çok sevindim</i> (I'm so glad you came). <i>Yüz<b>me</b>yi seviyorum</i> (I love swimming)."],
  form:[["-mek / -mak","general infinitive","Kitap okumak güzel."],["-me / -ma + suffix","specific / with possessive","Gelmeni bekliyorum."]],
  ex:[["Her gün Türkçe dinlemek çok faydalı.","Listening to Turkish every day is very useful."]],
  q:[["mc","«I love swimming» (yüzmek + accusative):",["Yüzmek seviyorum.","Yüzmeyi seviyorum.","Yüzmeki seviyorum.","Yüzmede seviyorum."],1,"sevmek takes Accusative on the -me verbal noun → Yüzmeyi seviyorum."],["mc","«I want to learn Turkish»:",["Türkçe öğrenmek istiyorum.","Türkçe öğreniyorum istiyorum.","Türkçe öğrendim istiyorum.","Türkçe öğrenecek istiyorum."],0,"istemek takes -mek/-mak → öğrenmek istiyorum."]],
  kw:"-mek/-mak · -me/-ma",tip:"With 'istemek' use -mek (gitmek istiyorum); with 'sevmek' use -meyi (gitmeyi seviyorum)!"}
]},
{id:"tu8",n:8,title:"Conditionals & Voice",tr:"If-clauses (-se/-sa), Passive (-il/-in), Causative (-dir/-t)",color:"#1a5276",topics:[
 {id:"t-cond",lv:"B1",title:"Conditionals (-se / -sa)",tr:"Expressing real and hypothetical 'if'",
  rules:["<b>Real 'if'</b>: verb + tense (usually Aorist) + <b>-se / -sa</b> + personal ending: <i>Vaktim olur<b>sa</b> gelirim</i> (If I have time, I'll come).","<b>Hypothetical / Unreal 'if'</b>: bare verb stem + <b>-se / -sa</b> + personal ending: <i>Zengin ol<b>sa</b>m dünyayı gezerim</i> (If I were rich, I'd travel the world).","<b>'I wish' (Keşke)</b>: <i>Keşke daha çok vaktim ol<b>sa</b>!</i> (I wish I had more time!)"],
  form:[["Real conditional","Yağmur yağarsa evde kalırız.","If it rains, we'll stay home."],["Hypothetical","Senin yerinde olsam giderdim.","If I were you, I'd go."],["Wish (Keşke)","Keşke yarın tatil olsa!","I wish tomorrow were a holiday!"]],
  ex:[["Türkçe çalışırsan çok hızlı ilerlersin.","If you study Turkish, you will progress very fast."]],
  q:[["mc","«If it rains» (yağmur yağmak):",["Yağmur yağarsa","Yağmur yağdı","Yağmur yağmış","Yağmur yağacak"],0,"Aorist + -sa → yağarsa."],["mc","«If I were you» = Senin yerinde ___.",["olursam","olsam","oldum","olacağım"],1,"Hypothetical → olsam."],["gap","«If you come» (sen, gelmek, real) = Gelir___.",["sen","gelirsen"],"Aorist + -se + n → gelirsen."]],
  kw:"-se/-sa · keşke",tip:"Notice how compact Turkish is: a whole 'if you study' clause fits into ONE word: çalışırsan!"},
 {id:"t-voice",lv:"B2",title:"Passive (-il/-in/-n) & Causative (-dir/-t)",tr:"'Was built' (yapıldı) and 'made someone do' (yaptırdım)",
  rules:["<b>Passive</b>: add <b>-il/-ıl/-ul/-ül</b> (after consonants), <b>-n</b> (after vowels), or <b>-in</b> (after 'l'): <i>yap → yap<b>ıl</b>dı</i> (was made), <i>oku → oku<b>n</b>du</i> (was read), <i>al → al<b>ın</b>dı</i> (was taken).","<b>Causative</b> ('make/have someone do'): add <b>-dir/-t/-r</b>: <i>bilmek</i> (know) → <i>bil<b>dir</b>mek</i> (inform); <i>anlamak</i> (understand) → <i>anla<b>t</b>mak</i> (explain!)."],
  form:[["Passive","Bu bina 1930'da yapıldı.","This building was built in 1930."],["Passive (vowel)","Bu kitap çok okunuyor.","This book is widely read."],["Causative","Öğretmen konuyu anlattı.","The teacher explained the topic."]],
  ex:[["Burada sadece taze ürünler satılır.","Only fresh products are sold here."]],
  q:[["mc","«Turkish is spoken here» (konuşmak → passive):",["Burada Türkçe konuşur.","Burada Türkçe konuşulur.","Burada Türkçe konuştu.","Burada Türkçe konuşuyor."],1,"u → -ul + aorist → konuşulur."],["mc","«The door was opened» (açmak → passive past):",["Kapı açtı.","Kapı açıldı.","Kapı açıyor.","Kapı açacak."],1,"a → -ıl + past → açıldı."],["mc","«anlamak» (understand) → causative «to explain»:",["anlatmak","anlanmak","anlaşmak","anlamamak"],0,"Vowel-final stem takes -t → anlatmak!"]],
  kw:"-il/-in/-n · -dir/-t",tip:"Knowing causative -t immediately unlocks pairs like anlamak/anlatmak (understand/explain) and uyumak/uyutmak (sleep/put to sleep)!"}
]},
{id:"tu9",n:9,title:"Compound Tenses & Reported Speech",tr:"-iyordu (was doing), -mişti (had done), and -diğini söyledi (said that)",color:"#7d3c98",topics:[
 {id:"t-compound",lv:"B2",title:"Compound Tenses (-iyordu, -mişti, -erdi)",tr:"Past continuous, pluperfect, and 'used to'",
  rules:["Add past <b>-(y)di / -(y)dı</b> onto ANY tense to shift it into the past!","<b>-iyordu</b> = was doing (<i>Kitap oku<b>yordum</b></i> = I was reading).","<b>-mişti</b> = had done (<i>Tren çoktan kalk<b>mıştı</b></i> = The train had already left).","<b>-erdi / -ardı</b> = used to / would (<i>Çocukken her yaz köye gid<b>erdik</b></i> = As kids we used to go to the village every summer)."],
  form:[["-iyordu","was -ing","Telefon çaldığında uyuyordum."],["-mişti","had done","Ben vardığımda herkes gitmişti."],["-erdi","used to / would","Eskiden burada küçük bir kafe vardı."]],
  ex:[["Yağmur yağıyordu, o yüzden evde kaldık.","It was raining, so we stayed at home."]],
  q:[["mc","«I was reading» (okumak):",["okuyorum","okudum","okuyordum","okuyacağım"],2,"-iyor + -du + -m → okuyordum."],["mc","«The train had already left» = Tren çoktan kalk___.",["tı","mıştı","ıyor","acak"],1,"-mış + -tı → kalkmıştı."],["mc","«We used to play here» = Eskiden burada oyn___.",["ardık","uyoruz","acağız","adık"],0,"Aorist + -dı + -k → oynardık."]],
  kw:"-iyordu · -mişti · -erdi",tip:"Once you know the basic tenses, just attach -(y)di to unlock all compound past tenses!"},
 {id:"t-reported",lv:"B2",title:"Indirect Speech (-diğini / -eceğini söyledi)",tr:"Reporting what someone said without 'that'",
  rules:["To report a statement ('Ali said that he was tired'), turn the embedded verb into a <b>-dik + possessive + accusative</b> (present/past) or <b>-ecek + possessive + accusative</b> (future) noun!","<i>Ali yorgun ol<b>duğunu</b> söyledi.</i> (Ali said that he was tired.)","<i>Yarın gel<b>eceğini</b> söyledi.</i> (She said that she would come tomorrow.)"],
  form:[["Present/Past fact","-diğini / -dığını söyledi","Türkçe sevdiğini söyledi."],["Future plan","-eceğini / -acağını söyledi","Yarın arayacağını söyledi."]],
  ex:[["Arkadaşım İstanbul'u çok beğendiğini söyledi.","My friend said that he really liked Istanbul."]],
  q:[["mc","«She said she would come tomorrow» = Yarın ___ söyledi.",["geleceğini","geliyor","geldi","gelecek"],0,"Future reported clause → geleceğini."],["mc","«He said he was happy» = Mutlu ___ söyledi.",["olduğunu","oluyor","oldu","olacak"],0,"ol + duk + u + nu → olduğunu."]],
  kw:"-diğini söyledi · -eceğini söyledi",tip:"Notice Turkish has no 'that' word here — the -diğini/-eceğini suffix carries 'that' right inside the verb!"}
]},
{id:"tu10",n:10,title:"C1–C2 Fluency & Converbs",tr:"-ip, -erek, -ince, -dikçe, -meden and natural connectors",color:"#5b2c6f",topics:[
 {id:"t-converbs",lv:"B2",title:"Converbs: -ip, -erek, -ince, -meden",tr:"Connecting actions smoothly like a native speaker",
  rules:["Instead of repeating 'and / when / without', Turkish connects verbs with <b>converbs (zarf-fiiller)</b>!","<b>-(y)ip</b> = and then (<i>Eve gid<b>ip</b> dinlendim</i> = I went home and rested).","<b>-(y)erek</b> = by doing (<i>Dinley<b>erek</b> öğreniyorum</i> = I learn by listening).","<b>-(y)ince</b> = when/as soon as (<i>Eve var<b>ınca</b> ara</i> = Call when you arrive home).","<b>-meden</b> = without / before doing (<i>Düşün<b>meden</b> konuşma</i> = Don't speak without thinking)."],
  form:[["-(y)ip","and then","Kahve içip çıktım."],["-(y)erek","by -ing","Gülümseyerek cevap verdi."],["-(y)ince","when / upon","Güneş doğunca yola çıktık."],["-meden","without / before","Kahvaltı yapmadan çıkma."]],
  ex:[["Her gün biraz okuyarak ve dinleyerek Türkçeni hızla geliştirebilirsin.","By reading and listening a little every day, you can rapidly improve your Turkish."]],
  q:[["mc","«Call me when you arrive home» = Eve ___ beni ara.",["vararak","varınca","varmadan","varıp"],1,"when/as soon as → -(y)ınca → varınca."],["mc","«I learn by listening» = ___ öğreniyorum.",["Dinleyince","Dinlemeden","Dinleyerek","Dinleyip"],2,"by doing → -(y)erek → Dinleyerek."],["mc","«Don't leave without saying goodbye» = Vedalaş___ gitme.",["ınca","arak","madan","ıp"],2,"without doing → -madan."]],
  kw:"-ip · -erek · -ince · -meden",tip:"Using -ip, -erek, and -ince immediately makes your Turkish sound fluid and natural!"},
 {id:"t-connectors",lv:"C1",title:"Advanced Connectors & Formal Turkish",tr:"oysa, halbuki, üstelik, dolayısıyla, -e rağmen",
  rules:["Contrast: <b>oysa / halbuki</b> (whereas / yet), <b>bununla birlikte</b> (nevertheless), <b>-e rağmen</b> (despite).","Cause & Result: <b>dolayısıyla / bu nedenle</b> (therefore / consequently). Addition: <b>üstelik / ayrıca</b> (moreover / furthermore)."],
  form:[["oysa / halbuki","whereas / however","Yağmur bekliyorduk, oysa güneş açtı."],["dolayısıyla","therefore","Çok çalıştı; dolayısıyla başardı."],["-e rağmen","despite","Zor olmasına rağmen vazgeçmedi."]],
  ex:[["Türkçe başta farklı görünür; oysa kuralları son derece düzenlidir.","Turkish looks different at first; yet its rules are remarkably regular."]],
  q:[["mc","«He studied hard; therefore, he succeeded» = Çok çalıştı; ___ başardı.",["oysa","dolayısıyla","rağmen","halbuki"],1,"Result → dolayısıyla."],["mc","«Despite the rain, we went out» = Yağmura ___ dışarı çıktık.",["rağmen","dolayısıyla","oysa","üstelik"],0,"dative + rağmen = despite."]],
  kw:"oysa · halbuki · dolayısıyla · rağmen",tip:"Mastering these 5 connectors immediately elevates your TYS C1 essays and formal conversations!"}
]}
];

SPK.speaking=[
{u:"tu1",t:"Introducing Yourself",q:"Merhaba! Adın ne, nerelisin ve neden Türkçe öğreniyorsun?",lv:"A1",src:"sp"},
{u:"tu1",t:"Daily Greetings",q:"Bugün nasılsın? Nerede yaşıyorsun ve ne iş yapıyorsun?",lv:"A1",src:"sp"},
{u:"tu1",t:"My Family",q:"Ailende kaç kişi var? Kardeşin var mı, anlatır mısın?",lv:"A1",src:"sp"},
{u:"tu2",t:"My Home & City",q:"Şehrinde neler var? Evine yakın güzel bir park veya kafe var mı?",lv:"A1",src:"sp"},
{u:"tu2",t:"My Possessions",q:"Çantanda bugün neler var? En sevdiğin eşyan hangisi?",lv:"A1",src:"sp"},
{u:"tu3",t:"At the Café",q:"Bir kafede çay veya Türk kahvesi nasıl sipariş verirsin? Canlandır!",lv:"A1",src:"sp"},
{u:"tu3",t:"Getting Around",q:"İşe veya okula nasıl gidiyorsun? Otobüsle mi, metroyla mı, yürüyerek mi?",lv:"A2",src:"sp"},
{u:"tu3",t:"My Favorite Place",q:"Şehrinde en çok nerede vakit geçirmeyi seviyorsun? Neden?",lv:"A2",src:"sp"},
{u:"tu4",t:"My Typical Day",q:"Sabah kaçta kalkıyorsun ve gün içinde neler yapıyorsun?",lv:"A1",src:"sp"},
{u:"tu4",t:"Last Weekend",q:"Geçen hafta sonu ne yaptın? Nereye gittin, kimlerle buluştun?",lv:"A2",src:"sp"},
{u:"tu4",t:"Future Plans",q:"Gelecek yaz Türkiye'de hangi şehri gezmek isteyeceksin? Neden?",lv:"A2",src:"sp"},
{u:"tu4",t:"Polite Requests",q:"Bir restoranda veya otelde kibar ricalarda bulunurken hangi soruları sorarsın?",lv:"A2",src:"sp"},
{u:"tu5",t:"Surprising News (-miş)",q:"Son zamanlarda duyduğun ilginç bir haberi «-miş» kullanarak anlat.",lv:"B1",src:"sp"},
{u:"tu5",t:"Skills & Abilities",q:"Hangi dilleri konuşabiliyorsun ve bu yıl hangi yeni beceriyi öğrenmek istiyorsun?",lv:"A2",src:"sp"},
{u:"tu5",t:"Making Plans (-elim)",q:"Bir arkadaşınla pazar günü için plan yap: nereye gidelim, ne yiyelim?",lv:"A2",src:"sp"},
{u:"tu6",t:"Comparing Cities",q:"Yaşadığın şehri İstanbul veya sevdiğin başka bir şehirle karşılaştır.",lv:"B1",src:"sp"},
{u:"tu6",t:"My Opinions (Bana göre)",q:"Bana göre… diyerek dil öğrenmek hakkında üç öneri paylaş.",lv:"B1",src:"sp"},
{u:"tu7",t:"Favorites (-diğim)",q:"En sevdiğin Türk yemeği ve son izlediğin film hangisi? Anlat!",lv:"B1",src:"sp"},
{u:"tu7",t:"People I Admire (-en)",q:"Hayatında sana en çok ilham veren kişi kim? Onu anlat.",lv:"B1",src:"sp"},
{u:"tu8",t:"What If (-se/-sa)",q:"Bir yıl boyunca Türkiye'de yaşayabilsen hangi şehri seçerdin? Neden?",lv:"B2",src:"sp"},
{u:"tu8",t:"Traditions (Passive)",q:"Ülkende bayramlar ve özel günler nasıl kutlanır? Edilgen yapıyla anlat.",lv:"B2",src:"sp"},
{u:"tu9",t:"Childhood Memories (-erdi)",q:"Çocukken yaz tatillerinde neler yapardın? En sevdiğin oyun neydi?",lv:"B2",src:"sp"},
{u:"tu9",t:"A Turning Point",q:"Hayatında kararlarını değiştiren bir anıyı anlat.",lv:"B2",src:"sp"},
{u:"tu10",t:"Language & Culture",q:"Türkçede seni en çok şaşırtan kural veya kültürel ifade hangisi oldu?",lv:"C1",src:"sp"},
{u:"tu10",t:"Technology & Society",q:"Yapay zekâ ve dijital araçlar yabancı dil öğrenmeyi nasıl değiştiriyor?",lv:"C1",src:"sp"},
{u:"tu10",t:"Global Citizenship",q:"Farklı kültürleri anlamanın en etkili yolu dil öğrenmek midir? Tartış.",lv:"C2",src:"sp"}
];

SPK.writing=[
{lv:"Pre-A1",ty:"Sentences",u:"gen",w:"3–5 sentences",p:"Introduce yourself in Turkish: name, country, city, and one thing you like.",h:"Merhaba! Benim adım … Ben …lıyım. … seviyorum."},
{lv:"A1",ty:"Message",u:"tu2",w:"30–40 words",p:"Write a short Turkish message inviting a friend for tea or coffee this weekend.",h:"Selam! Cumartesi vaktin var mı? Birlikte çay içelim mi?"},
{lv:"A1",ty:"Daily Routine",u:"tu4",w:"40–60 words",p:"Describe your weekday routine using Present Continuous (-iyor) and time expressions.",h:"Her sabah saat yedide kalkıyorum. Sonra…"},
{lv:"A2",ty:"Postcard",u:"tu4",w:"60–80 words",p:"Write a postcard in Turkish about a trip you took (use -di past tense and -de/-e cases).",h:"Geçen hafta … gittim. Hava çok güzeldi…"},
{lv:"A2",ty:"City Guide",u:"tu6",w:"60–80 words",p:"Recommend your hometown to a visitor: compare two places using daha, en, and için.",h:"Şehrimde en güzel yer… Mutlaka … için gitmelisiniz."},
{lv:"B1",ty:"Review",u:"tu7",w:"100–130 words",p:"Describe a book you read or a city you visited using Turkish participles (-en, -diğim).",h:"Geçen ay okuduğum kitap… Orada yaşayan insanlar…"},
{lv:"B1",ty:"Story (-miş)",u:"tu5",w:"100–130 words",p:"Retell a short folk tale or surprising news story using the evidential -miş past.",h:"Bir varmış, bir yokmuş… / Duyduğuma göre…"},
{lv:"B2",ty:"Opinion",u:"tu8",w:"140–180 words",p:"If you could change one thing about modern education, what would it be? (Use -se/-sa).",h:"Eğer değiştirebilsem… Bana göre…"},
{lv:"C1",ty:"Essay",u:"tu10",w:"200–250 words",p:"Discuss how learning a new language transforms cultural understanding (use -erek, -ince, oysa, dolayısıyla).",h:"Yeni bir dil öğrenerek… Oysa… Dolayısıyla…"}
];

SPK.vocab=[
{lv:"Pre-A1",exam:"First Turkish Words",tr:"Greetings, politeness, numbers & colours (EN–TR)",sets:[
 {id:"t-pa-greet",title:"Greetings & Politeness",tr:"Essential everyday expressions",w:[["merhaba","hello","Merhaba, nasılsın?"],["günaydın","good morning","Günaydın!"],["iyi akşamlar","good evening","İyi akşamlar herkese."],["iyi geceler","good night","İyi geceler!"],["hoşça kal","goodbye (staying)","Görüşürüz, hoşça kal!"],["güle güle","goodbye (leaving)","Güle güle, iyi yolculuklar!"],["teşekkür ederim","thank you","Çok teşekkür ederim!"],["rica ederim","you're welcome","Rica ederim."],["lütfen","please","Bir çay lütfen."],["affedersiniz","excuse me","Affedersiniz, metro nerede?"]]},
 {id:"t-pa-numcol",title:"Numbers & Colours",tr:"Counting and basic colours",w:[["bir","one","Bir kahve lütfen."],["iki","two","İki bilet istiyorum."],["beş","five","Beş dakika kaldı."],["on","ten","Saat on."],["kırmızı","red","Türk bayrağı kırmızı ve beyaz."],["mavi","blue","Deniz çok mavi."],["yeşil","green","Ağaçlar yeşil."],["sarı","yellow","Güneş sarı."],["siyah","black","Siyah bir kedim var."],["beyaz","white","Kar beyaz."]]}
]},
{lv:"A1",exam:"TÖMER A1",tr:"Food, family, home & daily life",sets:[
 {id:"t-a1-food",title:"Turkish Food & Drink",tr:"Ordering at a lokanta or café",w:[["çay","tea","Bir bardak çay lütfen."],["Türk kahvesi","Turkish coffee","Orta şekerli Türk kahvesi."],["su","water","Soğuk su var mı?"],["ekmek","bread","Taze ekmek çok güzel."],["peynir","cheese","Kahvaltıda peynir ve zeytin var."],["çorba","soup","Mercimek çorbası istiyorum."],["hesap","the bill","Hesap lütfen!"],["lezzetli","delicious","Yemek çok lezzetliydi!"],["simit","sesame bread ring","Sabah sıcak simit aldım."],["baklava","baklava pastry","Antep fıstıklı baklava harika."]]},
 {id:"t-a1-family",title:"Family & Home",tr:"People and rooms",w:[["anne","mother","Annem harika yemek yapar."],["baba","father","Babam İzmir'de yaşıyor."],["kardeş","sibling","İki kardeşim var."],["arkadaş","friend","En iyi arkadaşım burada."],["ev","house / home","Evimiz çok güneşli."],["oda","room","Odamda bir çalışma masası var."],["mutfak","kitchen","Mutfaktan güzel kokular geliyor."],["komşu","neighbor","Komşularımız çok sıcakkanlı."]]}
]},
{lv:"A2",exam:"TÖMER A2",tr:"Travel, city, directions & shopping",sets:[
 {id:"t-a2-city",title:"Around the City",tr:"Getting around in Turkey",w:[["vapur","ferry","Kadıköy'e vapurla geçtim."],["durak","bus/tram stop","Bir sonraki durakta ineceğim."],["sokak","street","Bu sokak çok sakin."],["meydan","square","Meydanda buluşalım."],["bilet","ticket","İki gidiş-dönüş bilet."],["pahalı","expensive","Bu çanta biraz pahalı."],["ucuz","cheap","Pazarda meyveler ucuz."],["yakın","near / close","Otel denize çok yakın."],["sağa dönmek","to turn right","Işıklardan sağa dönün."],["sola dönmek","to turn left","Bankadan sola dönün."]]},
 {id:"t-a2-health",title:"Health & Seasons",tr:"Doctor, weather and time",w:[["eczane","pharmacy","En yakın eczane nerede?"],["doktor","doctor","Yarın doktora gideceğim."],["hava","weather / air","Bugün hava güneşli."],["yağmur","rain","Şemsiyeni al, yağmur yağıyor."],["ilkbahar","spring","İlkbaharda ağaçlar çiçek açar."],["sonbahar","autumn","Sonbaharda hava serinler."],["erken","early","Sabah erken kalktım."],["geç","late","Tren beş dakika geç kaldı."]]}
]},
{lv:"B1",exam:"TÖMER B1",tr:"Work, education, opinions & feelings",sets:[
 {id:"t-b1-life",title:"Opinions & Daily Life",tr:"Expressing views clearly",w:[["deneyim","experience","Harika bir deneyimdi."],["karar","decision","Önemli bir karar verdim."],["alışkanlık","habit","Her gün okumak iyi bir alışkanlık."],["çevre","environment","Çevreyi korumalıyız."],["özgürlük","freedom","Özgürlük herkes için değerlidir."],["başarmak","to succeed / achieve","Düzenli çalışırsan başarırsın."],["karşılaştırmak","to compare","İki kültürü karşılaştırdık."],["desteklemek","to support","Arkadaşlarım beni destekliyor."],["geliştirmek","to improve / develop","Türkçemi her gün geliştiriyorum."],["paylaşmak","to share","Bilgiyi paylaşmak güzeldir."]]}
]},
{lv:"B2",exam:"TÖMER B2 / TYS",tr:"Culture, media, society & argument",sets:[
 {id:"t-b2-soc",title:"Society & Communication",tr:"Nuanced discussion words",w:[["bakış açısı","perspective / point of view","Farklı bir bakış açısı kazandım."],["önyargı","prejudice","Seyahat etmek önyargıları kırar."],["sorumluluk","responsibility","Herkesin sorumluluğu var."],["çözüm","solution","Ortak bir çözüm bulmalıyız."],["fırsat","opportunity","Bu harika bir fırsat."],["tartışmak","to discuss / debate","Konuyu sakin bir şekilde tartıştık."],["ikna etmek","to persuade","Örnekleri beni ikna etti."],["özen göstermek","to take care / pay attention","Diksiyona özen gösteriyor."]]}
]},
{lv:"C1",exam:"TYS / Yunus Emre C1",tr:"Academic & formal Turkish vocabulary",grp:"exam",sets:[
 {id:"t-c1-acad",title:"Academic & Formal Turkish",tr:"For TYS and university study in Turkey",w:[["bununla birlikte","nevertheless / however","Zordu; bununla birlikte başardık."],["dolayısıyla","therefore / consequently","Çok çalıştı; dolayısıyla kazandı."],["rağmen","despite / in spite of","Yağmura rağmen dışarı çıktık."],["sürdürülebilir","sustainable","Sürdürülebilir enerji önemli."],["etkileşim","interaction","Kültürlerarası etkileşim artıyor."],["varsayım","assumption / hypothesis","Bu varsayımı test edelim."],["kapsamlı","comprehensive","Kapsamlı bir araştırma yaptık."],["vurgulamak","to emphasize","Konuşmacı bu noktayı vurguladı."]]}
]}
];

SPK.reading=[
{id:"r-tr-1",lv:"Pre-A1",title:"Merhaba! Benim Adım Maya",topic:"Greetings & Daily Life",
 text:"Merhaba! Benim adım Maya. Ben Kanadalıyım ama şimdi İstanbul'da yaşıyorum. Evim Kadıköy'de. Her sabah çay ve simit seviyorum.\n\nBen Türkçe öğreniyorum. Öğretmenim çok nazik. Sınıfımda altı öğrenci var. Biz her gün yeni kelimeler öğreniyoruz ve çok mutluyuz!",
 gl:[["yaşıyorum","I live"],["simit","sesame bread ring"],["nazik","kind / polite"],["öğrenci","student"]],
 talk:["Where are you from and why are you learning Turkish?","Do you prefer çay or Türk kahvesi?"],
 q:[["mc","Where is Maya from?",["Turkey","Canada","Italy","Spain"],1,"The text says: «Ben Kanadalıyım»."],["mc","Where is Maya's home?",["Ankara","İzmir","Kadıköy (İstanbul)","Antalya"],2,"Evim Kadıköy'de."],["mc","How many students are in her class?",["Three","Six","Ten","Two"],1,"Sınıfımda altı öğrenci var."]]},
{id:"r-tr-2",lv:"A1",title:"Kadıköy'den Eminönü'ne Vapur",topic:"City & Transport",
 text:"Cumartesi sabahı arkadaşım Emre ile Kadıköy iskelesinde buluştuk. Hava çok güneşliydi. Saat onda vapura bindik.\n\nVapurda iki bardak sıcak çay aldık ve martılara simit attık. Boğaz'ın manzarası harikaydı! Eminönü'ne inince Mısır Çarşısı'nı gezdik ve akşam eve çok mutlu döndük.",
 gl:[["iskele","pier / ferry dock"],["vapur","ferry"],["martı","seagull"],["manzara","view"]],
 talk:["Have you ever taken a ferry across the Bosphorus?"],
 q:[["mc","How did they travel from Kadıköy to Eminönü?",["By metro","By ferry (vapur)","By bus","By taxi"],1,"Saat onda vapura bindik."],["mc","What did they drink on the ferry?",["Coffee","Orange juice","Hot tea","Water"],2,"İki bardak sıcak çay aldık."],["mc","Which bazaar did they visit?",["Mısır Çarşısı (Spice Bazaar)","Kapalıçarşı","Pazar","Market"],0,"Mısır Çarşısı'nı gezdik."]]},
{id:"r-tr-3",lv:"A2",title:"Nasreddin Hoca ve Kazan",topic:"Turkish Folk Humor (-miş)",
 text:"Bir gün Nasreddin Hoca komşusundan büyük bir kazan ödünç almış. Bir hafta sonra kazanı geri götürmüş; ama büyük kazanın içinde küçük bir tencere varmış.\n\nKomşu şaşırmış: «Hoca, bu küçük tencere ne?» Hoca gülümsemiş: «Müjde komşu, senin kazan doğurdu!» Komşu çok sevinmiş.\n\nBir ay sonra Hoca kazanı tekrar istemiş. Bu sefer günler geçmiş, kazan dönmemiş. Komşu kapıya gelmiş: «Hoca, benim kazan nerede?» Hoca üzgün bir sesle cevap vermiş: «Başın sağ olsun komşu, senin kazan öldü!» Komşu kızmış: «Hiç kazan ölür mü?» Hoca gülümseyerek demiş ki: «Doğurduğuna inanıyorsun da öldüğüne niye inanmıyorsun?»",
 gl:[["kazan","cauldron / large pot"],["ödünç almak","to borrow"],["doğurmak","to give birth"],["başın sağ olsun","my condolences"]],
 talk:["Why did Nasreddin Hodja use -miş throughout the story?","What is the moral of this anecdote?"],
 q:[["mc","Why is this story told with the -miş suffix?",["Because it is a traditional folk tale / hearsay","Because it is in the future","Because it is a command","Because it is negative"],0,"Turkish folk tales always use the evidential -miş past!"],["mc","What did the Hodja put inside the big pot the first time?",["A small saucepan (tencere)","Gold coins","Soup","Bread"],0,"Küçük bir tencere."]]},
{id:"r-tr-4",lv:"B1",title:"Türk Misafirperverliği ve Çay Kültürü",topic:"Culture & Pragmatics",
 text:"Türkiye'de bir eve veya küçük bir dükkâna girdiğinizde duyacağınız ilk sözlerden biri neredeyse her zaman «Hoş geldiniz, bir çay içer misiniz?» olur. Çay, yalnızca sıcak bir içecek değil; sohbetin, dostluğun ve misafirperverliğin simgesidir.\n\nİnce belli bardakta sunulan çay, günün her saatinde içilir: kahvaltıda, iş molasında, akşam yemeğinden sonra… Birisi size çay ikram ettiğinde «Elinize sağlık» demek ve çalışan birine «Kolay gelsin» diye seslenmek, Türkçeyi sadece dilbilgisiyle değil, ruhuyla da konuştuğunuzu gösterir.",
 gl:[["misafirperverlik","hospitality"],["ince belli bardak","tulip-shaped tea glass"],["ikram etmek","to offer/treat a guest"],["simgesi","symbol of"]],
 talk:["Which Turkish cultural expression do you use most often?"],
 q:[["mc","What is tea described as a symbol of in the text?",["Conversation, friendship, and hospitality","Only winter weather","Business contracts","Sports"],0,"Sohbetin, dostluğun ve misafirperverliğin simgesi."],["mc","What is the polite phrase to say to someone who made tea or cooked for you?",["Elinize sağlık","Geçmiş olsun","Güle güle","Affedersiniz"],0,"Elinize sağlık!"]]},
{id:"r-tr-5",lv:"B2",title:"Sondan Eklemeli Bir Dilin Müziği",topic:"Linguistics & Language",
 text:"Yabancı öğrenciler Türkçeye ilk başladıklarında uzun kelimelerden biraz çekinebilirler. Oysa Türkçenin sondan eklemeli yapısı, adeta düzenli bir yapboz gibidir: her ek tek bir görev taşır ve ünlü uyumu sayesinde kulağa akıcı bir müzik gibi gelir.\n\nÖrneğin İngilizcede beş altı sözcükle kurulan «in our houses» ya da «if you had come» gibi ifadeler, Türkçede tek bir sözcüğe sığar: «evlerimizde», «gelseydin». Bu düzeni bir kez kavradığınızda, yeni kelimeler üretmek ve karmaşık düşünceleri sade bir biçimde anlatmak büyük bir keyfe dönüşür.",
 gl:[["sondan eklemeli","agglutinative"],["çekinmek","to hesitate / be shy of"],["yapboz","puzzle"],["kavramak","to grasp / master"]],
 talk:["What was your 'aha!' moment while learning Turkish suffixes?"],
 q:[["mc","What metaphor does the author use for Turkish's agglutinative structure?",["An orderly puzzle (düzenli bir yapboz)","A broken clock","A maze without exits","A silent movie"],0,"Adeta düzenli bir yapboz gibidir."],["mc","How does the text translate 'in our houses' into one Turkish word?",["evlerimizde","evlerden","evleriniz","evimiz"],0,"ev-ler-imiz-de."]]}
];

SPK.roles=[
{id:"rl-tr-cafe",cat:"Food & Drink",lv:"A1",title:"At a Café in Kadıköy",tr:"Ordering tea, coffee, and simit politely in Turkish",
 a:{r:"Garson (Waiter)",g:"Welcome the guest, take their order for {drink} and {snack}, and give the bill ({price} TL)."},
 b:{r:"Misafir (Guest)",g:"Order {drink} and {snack} politely, ask how much it costs, and thank the waiter."},
 pa:["Hoş geldiniz! Ne alırdınız?","Tabii, hemen getiriyorum.","Başka bir şey ister misiniz?","Afiyet olsun!"],
 pb:["Hoş bulduk! Bir çay alabilir miyim?","Orta şekerli Türk kahvesi lütfen.","Hesap lütfen!","Elinize sağlık, teşekkür ederim!"],
 vars:{drink:["çay","Türk kahvesi","taze portakal suyu"],snack:["simit","börek","baklava"],price:["120","180","250"]},
 tw:["The café is out of simit — suggest börek instead!","The guest wants to pay by card, not cash."],
 tips:["Always reply 'Hoş bulduk!' when you hear 'Hoş geldiniz!'","Use '… alabilir miyim?' for polite ordering."],
 model:[["A","Hoş geldiniz! Ne alırdınız?"],["B","Hoş bulduk! Bir {drink} ve bir {snack} alabilir miyim?"],["A","Tabii, hemen getiriyorum. Başka bir şey ister misiniz?"],["B","Hayır, teşekkürler. Hesap ne kadar?"],["A","Toplam {price} lira. Afiyet olsun!"]]},
{id:"rl-tr-bazaar",cat:"Shopping",lv:"A2",title:"At the Spice Bazaar",tr:"Asking prices and shopping politely in Istanbul",
 a:{r:"Satıcı (Seller)",g:"Greet the visitor, offer a taste of {item}, and state the price ({price} TL)."},
 b:{r:"Alıcı (Customer)",g:"Say 'Kolay gelsin', ask the price of {item}, and buy half a kilo by card."},
 pa:["Hoş geldiniz! Buyurun, tadına bakın.","Kilosu {price} lira, çok taze.","Kartla mı ödeyeceksiniz?","İyi günler!"],
 pb:["Merhaba, kolay gelsin!","Bu ne kadar?","Yarım kilo alabilir miyim?","Kartla lütfen. Teşekkür ederim!"],
 vars:{item:["Türk lokumu","fıstıklı baklava","bitki çayı"],price:["400","500","300"]},
 tw:["The seller offers a free sample of Turkish tea!","You want a gift box for your family back home."],
 tips:["Start with 'Kolay gelsin!' — shopkeepers love it!"],
 model:[["B","Merhaba, kolay gelsin! Bu {item} ne kadar?"],["A","Hoş geldiniz! Kilosu {price} lira. Tadına bakmak ister misiniz?"],["B","Çok lezzetli! Yarım kilo alabilir miyim?"],["A","Elbette, hemen hazırlıyorum. Kartla mı ödeyeceksiniz?"],["B","Evet, kartla lütfen. Çok teşekkürler!"]]},
{id:"rl-tr-ferry",cat:"Travel & City",lv:"A2",title:"Asking Directions to the Ferry",tr:"Navigating Istanbul with polite requests",
 a:{r:"Ziyaretçi (Visitor)",g:"Politely ask how to get to the {pier} ferry pier and how long it takes on foot."},
 b:{r:"İstanbullu (Local)",g:"Give clear directions to {pier} (straight ahead, turn right) and say it takes {mins} minutes."},
 pa:["Affedersiniz, bir şey sorabilir miyim?","… iskelesine nasıl giderim?","Yürüyerek kaç dakika sürer?","Çok teşekkür ederim!"],
 pb:["Tabii, buyurun!","Dümdüz yürüyün, ışıklardan sağa dönün.","Sadece {mins} dakika sürer.","Rica ederim, iyi yolculuklar!"],
 vars:{pier:["Beşiktaş","Kadıköy","Üsküdar"],mins:["beş","on","yedi"]},
 tw:["It starts raining — recommend taking the tram for one stop instead!"],
 tips:["Use 'Affedersiniz' to politely catch someone's attention."],
 model:[["A","Affedersiniz, {pier} vapur iskelesine nasıl giderim?"],["B","Dümdüz yürüyün, ışıklardan sağa dönün. İskele hemen karşınızda."],["A","Yürüyerek kaç dakika sürer?"],["B","Sadece {mins} dakika! Çok yakın."],["A","Çok teşekkür ederim, iyi günler!"]]}
];

SPK.watch=[
{id:"w-t-manco",type:"song",lv:"A1",title:"Arkadaşım Eşek",from:"Barış Manço",artist:"Barış Manço",song:"Arkadaşım Eşek",q:"Barış Manço Arkadaşım Eşek lyrics",focus:"Clear Turkish pronunciation & nature words",vocab:[["arkadaş","friend"],["köy","village"],["özlemek","to miss"]],tasks:["Sing along with the chorus and notice the clear vowel harmony!"],mc:[["What does «arkadaşım» mean?",["my friend","my house","my school"],0]]},
{id:"w-t-sezen",type:"song",lv:"B1",title:"Gülümse",from:"Sezen Aksu",artist:"Sezen Aksu",song:"Gülümse",q:"Sezen Aksu Gülümse lyrics",focus:"Poetic Turkish & imperatives",vocab:[["gülümse","smile!"],["bulut","cloud"],["umut","hope"]],tasks:["Spot three imperative verbs in the lyrics."],mc:[["What does «gülümse» mean?",["Smile!","Run!","Sleep!"],0]]},
{id:"w-t-easy",type:"clip",lv:"A2",title:"Easy Turkish – Street Interviews in Istanbul",from:"Easy Turkish",q:"Easy Turkish street interviews Istanbul subtitles",focus:"Real spoken Istanbul Turkish",vocab:[["yani","I mean / so"],["aynen","exactly"],["vallahi","honestly"]],tasks:["Notice how speakers shorten -iyorum in fast speech."],mc:[["What does «aynen» mean in everyday Turkish?",["Exactly / Totally","Never","Maybe"],0]]},
{id:"w-t-tarkan",type:"song",lv:"A2",title:"Şımarık / Kuzu Kuzu",from:"Tarkan",artist:"Tarkan",song:"Kuzu Kuzu",q:"Tarkan Kuzu Kuzu lyrics Turkish English",focus:"Rhythm, repetition & colloquial Turkish",vocab:[["geldim","I came"],["bak","look!"],["kalp","heart"]],tasks:["Catch every past tense (-di) verb in the chorus."],mc:[["What tense is «geldim»?",["Definite past (-di)","Future (-ecek)","Present continuous (-iyor)"],0]]},
{id:"w-t-yee",type:"clip",lv:"A1",title:"Yunus Emre Enstitüsü – Turkish A1 Dialogues",from:"Yunus Emre Enstitüsü",q:"Yunus Emre Enstitusu Learn Turkish A1 dialogues",focus:"Structured beginner dialogues",vocab:[["tanışmak","to meet"],["nerelisiniz","where are you from?"],["memnun oldum","nice to meet you"]],tasks:["Repeat each greeting aloud right after the speaker."],mc:[["What does «Memnun oldum» mean?",["Nice to meet you","Excuse me","See you later"],0]]}
];

SPK.ling=[
{id:"tlg",n:"L",ling:1,color:"#00695c",title:"The Turkish Language",tr:"Agglutination, Turkic language family & the 1928 Alphabet Reform",topics:[
 {id:"tl-family",lv:"B1",title:"Agglutination & the Turkic Family",tr:"How one Turkish word can carry a whole sentence",
  rules:["Turkish belongs to the <b>Turkic language family</b> (alongside Azerbaijani, Uzbek, Kazakh, Kyrgyz, Turkmen) with over 200 million speakers across Eurasia.","Because Turkish is <b>agglutinative</b>, suffixes stack cleanly like Lego bricks without changing the root: <i>ev</i> (house) → <i>ev<b>ler</b></i> (houses) → <i>evler<b>imiz</b></i> (our houses) → <i>evlerimiz<b>de</b></i> (in our houses)!","In 1928, Mustafa Kemal Atatürk led the <b>Turkish Alphabet Reform</b>, creating one of the most phonetic Latin-based scripts in the world."],
  form:[["ev","house"],["ev-ler-imiz-de","in our houses"],["Çekoslovakyalılaştıramadıklarımızdan mısınız?","Famous tongue-twister word showing suffix stacking!"]],
  ex:[["Evlerimizde misafir ağırlamayı çok severiz.","We love hosting guests in our homes."]],
  q:[["mc","What type of language is Turkish?",["Isolating","Agglutinative","Tonal","Logographic"],1,"Agglutinative (suffix-stacking)."],["mc","In what year did the Turkish Alphabet Reform take place?",["1919","1923","1928","1938"],2,"1928."]],
  kw:"agglutination · Turkic family · 1928 reform",tip:"When you see a long Turkish word, don't panic — peel the suffixes off from right to left!"}
]},
{id:"tli",n:"E",ling:1,lit:1,color:"#7b2d8e",title:"Turkish Literature",tr:"From Yunus Emre to Nazım Hikmet, Yaşar Kemal & Orhan Pamuk",topics:[
 {id:"tl-classics",lv:"B2",title:"Yunus Emre, Nazım Hikmet & Modern Turkish Authors",tr:"Key voices of Anatolian and modern Turkish literature",
  rules:["<b>Yunus Emre</b> (13th–14th c.) wrote humanist mystical poetry in pure, accessible Turkish: <i>«Gelin tanış olalım, işi kolay kılalım»</i>.","<b>Nazım Hikmet</b> revolutionized modern Turkish free verse. <b>Sabahattin Ali</b> (<i>Kürk Mantolu Madonna</i>) and <b>Yaşar Kemal</b> (<i>İnce Memed</i>) are beloved classics.","<b>Orhan Pamuk</b> won the 2006 Nobel Prize in Literature (<i>My Name is Red, Snow, Istanbul</i>)."],
  form:[["Yunus Emre","Humanist folk poetry","13th–14th c."],["Sabahattin Ali","Kürk Mantolu Madonna","1943"],["Yaşar Kemal","İnce Memed","1955"],["Orhan Pamuk","Benim Adım Kırmızı","Nobel Prize 2006"]],
  ex:[["«Sevelim, sevilelim; dünya kimseye kalmaz.» (Yunus Emre)","Let us love and be loved; the world belongs to no one forever."]],
  q:[["mc","Who won the 2006 Nobel Prize in Literature?",["Yaşar Kemal","Orhan Pamuk","Sabahattin Ali","Nazım Hikmet"],1,"Orhan Pamuk."],["mc","Who wrote the famous novel «İnce Memed»?",["Yaşar Kemal","Yunus Emre","Orhan Veli","Sait Faik"],0,"Yaşar Kemal."]],
  kw:"Yunus Emre · Nazım Hikmet · Yaşar Kemal · Orhan Pamuk",tip:"Sait Faik Abasıyanık's short stories about Istanbul islands are wonderful B2 Turkish reading!"}
]},
{id:"tlc",n:"K",ling:1,lit:1,color:"#0d6e6e",title:"World–Turkish Comparative Literature",tr:"East meets West in Istanbul and Anatolia",topics:[
 {id:"tl-comp",lv:"B2",title:"Istanbul in World Literature",tr:"How Turkish and international writers portray Turkey",
  rules:["From <b>Ahmet Hamdi Tanpınar</b> (<i>Huzur / A Mind at Peace</i>) to <b>Orhan Pamuk</b>, Istanbul serves as a literary bridge between memory, modernity, Europe, and Asia.","Turkish folk satire — especially <b>Nasreddin Hodja</b> stories — is one of the best and funniest ways for foreigners to learn Turkish logic and humor!"],
  form:[["Nasreddin Hodja","Short witty folk stories","Perfect for A2–B1 learners!"],["Tanpınar","Huzur (A Mind at Peace)","Classic Istanbul novel"]],
  ex:[["Nasreddin Hoca fıkraları hem kısa hem de çok öğreticidir.","Nasreddin Hodja anecdotes are both short and very instructive."]],
  q:[["mc","Which traditional Turkish figure is famous for short, witty folk stories?",["Nasreddin Hodja","Don Quixote","Faust","Dante"],0,"Nasreddin Hodja."]],
  kw:"Nasreddin Hodja · Tanpınar · Istanbul",tip:"Read one short Nasreddin Hodja story a week to master -miş and everyday idioms!"}
]},
{id:"tex",n:"S",ling:1,exam:1,color:"#a93226",title:"Turkish Proficiency Exams",tr:"TÖMER & TYS (Yunus Emre Enstitüsü)",topics:[
 {id:"tex-tys",lv:"B1",title:"TYS (Türkçe Yeterlik Sınavı) & TÖMER",tr:"Official Turkish exams for foreigners",
  rules:["<b>TYS (Türkçe Yeterlik Sınavı)</b> by the Yunus Emre Institute tests B2/C1/C2 proficiency in Reading, Listening, Writing, and Speaking — accepted by Turkish universities.","<b>TÖMER</b> (Ankara University and other universities) offers A1–C1 certificates widely used for residence, work, and study in Turkey."],
  form:[["TYS","Yunus Emre Enstitüsü (B2–C2)","4 skills: Okuma, Dinleme, Yazma, Konuşma"],["TÖMER","University Turkish centers (A1–C1)","Modular level exams"]],
  ex:[["TYS belgesi ile Türkiye'deki üniversitelerde Türkçe hazırlık sınıfından muaf olabilirsiniz.","With a TYS certificate, you can be exempt from the Turkish prep year at Turkish universities."]],
  q:[["mc","Which institute administers the international TYS (Türkçe Yeterlik Sınavı)?",["Goethe-Institut","Yunus Emre Enstitüsü","Instituto Cervantes","British Council"],1,"Yunus Emre Enstitüsü."]],
  kw:"TYS · TÖMER · Yunus Emre Enstitüsü",tip:"For TYS Speaking, practice giving 2-minute structured answers with «Öncelikle…, Ayrıca…, Sonuç olarak…»!"}
]}
];

SPK.fun={
funny:[
 ["A1","Bir hayvan olsaydın hangisi olurdun? Neden? (If you were an animal, which one?)"],
 ["A1","Sonsuza kadar sadece baklava mı yoksa sadece börek mi yerdin?"],
 ["A2","Bir günlüğüne görünmez olsaydın İstanbul'da ne yapardın?"],
 ["B1","Kediler konuşabilseydi insanlar hakkında ne derdi?"],
 ["A2","Kışın Antalya'da mı yoksa yazın Kapadokya'da mı olmak isterdin?"],
 ["B1","İstanbul'da kendi kafeni açsan adını ne koyardın ve neler servis ederdin?"]
],
twists:["Answer in exactly three Turkish sentences.","Use «çok» or «gerçekten» twice.","Speak like a Turkish TV news anchor.","Include a number in every sentence.","End with «Teşekkür ederim!»"],
trivia:[
 ["Geography","A1","Türkiye'nin başkenti neresidir? (Capital of Turkey)","Ankara",["İstanbul","İzmir","Antalya"],"Have you ever visited Ankara?"],
 ["Geography","A1","İstanbul hangi iki kıtayı birbirine bağlar? (Which two continents?)","Avrupa ve Asya",["Asya ve Afrika","Avrupa ve Amerika","Afrika ve Avrupa"],"Would you like to take a ferry across the Bosphorus?"],
 ["Geography","A2","Peri bacaları (fairy chimneys) ile ünlü bölge hangisidir?","Kapadokya",["Karadeniz","Trakya","Ege"],"Would you ride a hot-air balloon in Cappadocia?"],
 ["Geography","A2","Türkiye'nin en yüksek dağı hangisidir?","Ağrı Dağı",["Uludağ","Erciyes","Toroslar"],"Do you prefer mountains or beaches?"],
 ["Culture","A2","Türkiye'de misafirlere en çok ikram edilen geleneksel sıcak içecek nedir?","Çay",["Limonata","Kola","Soğuk süt"],"Do you prefer Turkish tea or Turkish coffee?"],
 ["Culture","A2","İnce belli bardakta ne içilir?","Türk çayı",["Çorba","Ayran","Salep"],"Have you tried Turkish tea in a tulip glass?"],
 ["Language","B1","Türk alfabesinde kaç harf vardır? (How many letters?)","29",["26","31","24"],"Which Turkish letter is your favorite?"],
 ["Language","B1","Türkçede 'o' zamiri İngilizcede hangi üç zamiri karşılar?","he, she, it",["I, you, we","we, you, they","this, that, these"],"Do you like that Turkish has no grammatical gender?"],
 ["History","B1","Türkiye Cumhuriyeti hangi yılda kuruldu?","1923",["1919","1928","1938"],"What do you know about modern Turkish history?"],
 ["Food","A1","Kahvaltıda sık yenilen susamlı halka ekmeğin adı nedir?","Simit",["Mantı","Baklava","Pide"],"Have you ever eaten fresh warm simit?"]
],
facts:[
 ["Turkish has no grammatical gender: the single pronoun 'o' means he, she, and it.","How many third-person singular pronouns does Turkish have?","One (o)",["Two","Three","Four"]],
 ["Istanbul is the only major metropolis in the world spanning both Europe and Asia.","Which strait divides Istanbul between Europe and Asia?","The Bosphorus (Boğaziçi)",["The Dardanelles","The Suez Canal","Gibraltar"]],
 ["In Turkish, nouns stay singular after numbers: 'beş kitap' (five book), never 'beş kitaplar'.","Which is grammatically correct in Turkish?","üç elma",["üç elmalar","üç elmeler","elmalar üç"]],
 ["Turkish is an agglutinative language: 'evlerimizde' literally stacks ev + ler + imiz + de = 'in our houses'.","What does 'evlerimizde' mean?","In our houses",["From my house","To their house","A big house"]]
]
};

SPK.idioms=[
["g","A1","May it come easy (to someone working)","Kolay gelsin!","\"May it come easy!\"","One of Turkey's warmest everyday phrases — say it to shopkeepers, drivers, teachers, or friends working.","Entering a bakery: «Günaydın, kolay gelsin!»"],
["g","A1","Bless your hands (after a meal or craft)","Elinize sağlık!","\"Health to your hand!\"","Always say this to whoever cooked a meal or made tea for you.","After dinner: «Yemek harikaydı, elinize sağlık!»"],
["g","A1","Enjoy your meal","Afiyet olsun!","\"May it be wellness!\"","Said before, during, or after someone eats or drinks.","«Afiyet olsun!» — «Teşekkür ederim!»"],
["g","A1","Get well soon / May it pass","Geçmiş olsun!","\"May it be in the past!\"","Used for illness, accidents, or any bad experience.","«Üşüttüm.» — «Çok geçmiş olsun!»"],
["g","A1","Welcome! / We found it welcoming!","Hoş geldiniz! — Hoş bulduk!","\"You came well — We found it well\"","When someone says 'Hoş geldiniz', ALWAYS reply 'Hoş bulduk!'","Host: «Hoş geldiniz!» — Guest: «Hoş bulduk!»"],
["g","A2","Thank you (informal/warm)","Eyvallah / Sağ ol","\"Be healthy!\"","Friendly everyday way to say thanks.","«Yardımın için çok sağ ol!»"],
["g","A2","Bless you (when someone sneezes)","Çok yaşa! — Sen de gör!","\"Live long! — May you see it too!\"","Standard polite exchange after a sneeze.","*Hapşu!* — «Çok yaşa!» — «Sen de gör!»"],
["g","A2","Enjoy your new item / Wear it well","Güle güle kullan!","\"Use it smilingly!\"","Said whenever someone buys something new (clothes, phone, car).","«Yeni telefonun hayırlı olsun, güle güle kullan!»"],
["g","B1","Good news / Congratulations on happy news","Gözün aydın!","\"May your eye be bright!\"","Said when someone receives happy news or a loved one returns.","«Kardeşin dönmüş, gözün aydın!»"],
["g","B1","To be very happy (literally: skirts ringing)","Etekleri zil çalmak","\"One's skirts ringing bells\"","Feeling overjoyed about great news.","«Sınavı geçince etekleri zil çaldı.»"],
["g","B1","To wait eagerly","Dört gözle beklemek","\"To wait with four eyes\"","Looking forward to something with great excitement.","«Yaz tatilini dört gözle bekliyorum!»"],
["g","B2","To get along very well","Kafa dengi olmak","\"To be head-balanced\"","Being on the exact same wavelength with someone.","«Onunla çok kafa dengiyiz.»"],
["g","B2","Not a big deal / Don't worry about it","Canın sağ olsun","\"May your soul be healthy\"","Said generously when something breaks or goes wrong.","«Bardağı kırdım!» — «Önemli değil, canın sağ olsun.»"],
["g","B2","Don't mention it / It's nothing","Lafı bile olmaz","\"There isn't even talk of it\"","Warm way to say 'you're very welcome / my pleasure'.","«Yardımın için çok sağ ol.» — «Lafı bile olmaz!»"]
];

SPK.phon={
sounds:[
 {n:1,s:"ɯ",k:"v",ex:"ılık",tr:"/ɯˈɫɯk/",also:["kız","kapı","sıcak","altın"],d:"dotless ı (back unrounded)",sp:"ı",tip:"Say 'oo' (u) with your tongue back, then UNROUND your lips into a smile without moving your tongue!",pairs:[["kız","kiz"],["kalın","kalin"]],how:["Keep lips spread (like smiling), pull tongue back as for 'u'."],sent:["Ilık su içmek sağlıklıdır."]},
 {n:2,s:"ø",k:"v",ex:"göz",tr:"/ɟøz/",also:["dört","öğrenci","köy","söz"],d:"ö (front rounded)",sp:"ö",tip:"Say 'e' (as in bed), then round your lips tightly into a small circle!",pairs:[["göz","gez"],["dört","dert"]],how:["Keep tongue forward for 'e', round lips like 'o'."],sent:["Dört öğrenci köye gitti."]},
 {n:3,s:"y",k:"v",ex:"gün",tr:"/ɟyn/",also:["gül","Türkçe","üç","büyük"],d:"ü (front rounded)",sp:"ü",tip:"Say 'ee' (i), then push and round your lips as if whistling!",pairs:[["gün","gin"],["üç","uç"]],how:["Keep tongue high and forward for 'i', pucker lips tightly."],sent:["Üç büyük gül çok güzel."]},
 {n:4,s:"a",k:"v",ex:"araba",tr:"/aɾaˈba/",also:["masa","anne","kalem"],d:"open a",sp:"a",tip:"Clear, open 'a' as in 'father', never reduced to schwa.",pairs:[["at","et"]],how:["Open mouth comfortably and say clear 'a'."],sent:["Araba kapının önünde."]},
 {n:5,s:"e",k:"v",ex:"ev",tr:"/ev/",also:["ekmek","ders","deniz"],d:"clear e",sp:"e",tip:"Clear 'e' as in 'bed'.",pairs:[["ev","av"]],how:["Relax lips slightly wide and say crisp 'e'."],sent:["Evde taze ekmek var."]},
 {n:6,s:"i",k:"v",ex:"iyi",tr:"/iˈji/",also:["iki","deniz","kitap"],d:"dotted i",sp:"i",tip:"Always sounds like 'ee' in 'see', never like 'eye'!",pairs:[["bir","bır"]],how:["Spread lips, tongue high and front."],sent:["İki iyi arkadaş sinemaya gitti."]},
 {n:7,s:"o",k:"v",ex:"okul",tr:"/oˈkuɫ/",also:["oda","doktor","yol"],d:"pure o",sp:"o",tip:"Pure short 'o' — do NOT glide into 'ow' like English!",pairs:[["ol","öl"]],how:["Round lips and hold a steady pure 'o'."],sent:["Okulun yolu çok uzun."]},
 {n:8,s:"u",k:"v",ex:"uzun",tr:"/uˈzun/",also:["su","bulut","mutlu"],d:"pure u",sp:"u",tip:"Pure 'oo' as in 'moon', steady without gliding.",pairs:[["su","sü"]],how:["Round lips tightly, tongue back."],sent:["Uzun bulutlar çok güzel."]},
 {n:9,s:"tʃ",k:"c",ex:"çay",tr:"/tʃaj/",also:["çocuk","çok","çiçek"],d:"ç (ch in chair)",sp:"ç",tip:"Exact match for English 'ch' in 'chair'.",pairs:[["çay","say"]],how:["Press tongue tip behind upper teeth and release cleanly."],sent:["Çocuklar çok çiçek topladı."]},
 {n:10,s:"ʃ",k:"c",ex:"şeker",tr:"/ʃeˈceɾ/",also:["şehir","şarkı","akşam"],d:"ş (sh in shoe)",sp:"ş",tip:"Exact match for English 'sh' in 'shoe'.",pairs:[["şiş","sis"]],how:["Round lips slightly and hiss softly."],sent:["Akşam şehirde güzel bir şarkı dinledik."]},
 {n:11,s:"dʒ",k:"c",ex:"cam",tr:"/dʒam/",also:["can","cuma","cevap"],d:"c (j in jam)",sp:"c",tip:"Turkish 'c' is ALWAYS pronounced like English 'j' in 'jam'!",pairs:[["cam","çam"]],how:["Voiced counterpart of ç — exactly like 'j' in 'jump'."],sent:["Cuma günü canım arkadaşım geldi."]},
 {n:12,s:"ʒ",k:"c",ex:"garaj",tr:"/ɡaˈɾaʒ/",also:["jilet","plaj","mesaj"],d:"j (s in measure)",sp:"j",tip:"Soft French 'j' as in 'treasure' or 'beige'.",pairs:[["plaj","plaç"]],how:["Voiced counterpart of ş."],sent:["Plajdan sana bir mesaj gönderdim."]},
 {n:13,s:"ː",k:"d",ex:"dağ",tr:"/daː/",also:["yağmur","öğretmen","sağlık","ağaç"],d:"ğ (yumuşak g — vowel lengthening)",sp:"ğ",tip:"In modern Istanbul Turkish, ğ is NOT pronounced as a hard 'g' — it smoothly lengthens the vowel before it (or glides like soft 'y' between front vowels: diğer).",pairs:[["dağ","da"]],how:["Simply hold the preceding vowel slightly longer and smoothly."],sent:["Yağmur yağarken ağaçların altında durduk."]},
 {n:14,s:"ɾ",k:"c",ex:"merhaba",tr:"/meɾhaˈba/",also:["araba","bir","para"],d:"tapped Turkish r",sp:"r",tip:"Light tongue-tip tap (never English bunched 'r'); at the end of a word (bir) it has a slight airy whisper.",pairs:[["var","kar"]],how:["Tap tongue tip once lightly against the alveolar ridge."],sent:["Merhaba, bir bardak su alabilir miyim?"]}
],
words:[["merhaba","meɾhaˈba"],["teşekkür","teʃecˈcyɾ"],["Türkçe","ˈtyɾctʃe"],["İstanbul","isˈtanbuɫ"],["çay","tʃaj"],["kahve","kahˈve"],["günaydın","ɟynajˈdɯn"],["öğrenci","øːɾenˈdʒi"],["yağmur","jaːˈmuɾ"],["dağ","daː"],["göz","ɟøz"],["gün","ɟyn"],["ılık","ɯˈɫɯk"],["şeker","ʃeˈceɾ"],["çocuk","tʃoˈdʒuk"],["kitap","ciˈtap"],["araba","aɾaˈba"],["güzel","ɟyˈzel"],["mutlu","mutˈɫu"],["arkadaş","aɾkaˈdaʃ"],["vapur","vaˈpuɾ"],["simit","siˈmit"],["misafir","misaːˈfiɾ"],["lezzetli","lezːetˈli"],["kolay","koˈɫaj"],["sağlık","saːˈɫɯk"],["plaj","pɫaʒ"],["mesaj","meˈsaʒ"],["bahçe","bahˈtʃe"],["deniz","deˈniz"]]
};

SPK.gen={
lang:"tr",
lit:[
 ["Yunus Emre","Divan","poetry","13th–14th c."],
 ["Sabahattin Ali","Kürk Mantolu Madonna","novel","1943"],
 ["Yaşar Kemal","İnce Memed","novel","1955"],
 ["Orhan Pamuk","Benim Adım Kırmızı (My Name is Red)","novel","1998"],
 ["Ahmet Hamdi Tanpınar","Huzur (A Mind at Peace)","novel","1949"],
 ["Nazım Hikmet","Memleketimden İnsan Manzaraları","poetry","20th c."],
 ["Sait Faik Abasıyanık","Semaver","short stories","20th c."],
 ["Halide Edib Adıvar","Sinekli Bakkal","novel","1936"]
],
trivia:[
 ["Geography","A1","Türkiye'nin başkenti neresidir?","Ankara",["İstanbul","İzmir","Bursa"],"Have you visited Ankara?"],
 ["Geography","A1","Which Turkish city spans Europe and Asia?","İstanbul",["Ankara","Antalya","Konya"],"Would you like to visit Istanbul?"],
 ["Culture","A2","What does «Elinize sağlık» literally mean?","Health to your hand",["Good morning","Welcome","See you soon"],"When do Turkish people say this?"],
 ["Culture","A2","What is the traditional response to «Hoş geldiniz!»?","Hoş bulduk!",["Güle güle!","Afiyet olsun!","Geçmiş olsun!"],"Practice this exchange aloud!"]
],
slots:{
 food:["baklava","börek","simit","menemen","mantı","çay"],
 place:["İstanbul","İzmir","Kapadokya","Antalya","Kadıköy"],
 person:["arkadaşın","öğretmenin","komşun","kardeşin"]
},
spk:[["tu1","Greetings","Pre-A1","{food} sever misin? (Do you like {food}?)"],["tu2","Places","A1","{place} hakkında ne biliyorsun?"]],
wr:[["A1","Message","30–40 words","Write a short Turkish message to {person} about visiting {place}.","Merhaba! {place}'a gidelim mi?"]],
wyr:[["İstanbul'da bir yıl yaşamak","Kapadokya'da bir yıl yaşamak"],["her gün çay içmek","her gün Türk kahvesi içmek"]],
whatif:["Bir günlüğüne Türkiye'de istediğin şehre ışınlanabilsen nereye giderdin?","Tüm dünya tek bir dil konuşsaydı ne olurdu?"],
roles:[["a Turkish çaycı (tea vendor)","a polite traveler ordering in Turkish"],["a friendly Istanbul local","a visitor asking for directions to the ferry"]],
twists:["Use at least two Turkish suffixes you learned today.","Include «Kolay gelsin» or «Teşekkür ederim» naturally."]
};
