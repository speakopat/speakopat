var SPK=window.SPK=window.SPK||{};
SPK.lang="es";
SPK.units=[
{id:"eu1",n:1,title:"Lo básico",tr:"Temel yapılar: cinsiyet, artikeller, ser/estar, hay",color:"#c60b1e",topics:[
 {id:"e-articulos",lv:"A1",title:"Género, número y artículos",tr:"İsimlerde cinsiyet, çoğul ve artikeller (el/la/los/las)",
  rules:["İspanyolcada isimler <b>eril (masculino)</b> veya <b>dişil (femenino)</b>dir.","Çoğunlukla <b>-o</b> ile bitenler eril (<i>el libro</i>), <b>-a</b> ile bitenler dişildir (<i>la casa</i>). İstisnalar: <i>el problema, el día, el mapa</i> (eril!), <i>la mano, la foto, la radio</i> (dişil!).","Belirli artikeller: <b>el, la, los, las</b>. Belirsiz artikeller: <b>un, una, unos, unas</b>.","Çoğul: ünlü ile bitenlere <b>-s</b> (<i>libro → libros</i>), ünsüz ile bitenlere <b>-es</b> (<i>ciudad → ciudades</i>), <b>-z → -ces</b> (<i>lápiz → lápices</i>)."],
  form:[["Eril tekil / çoğul","el / un → los / unos","el amigo → los amigos"],["Dişil tekil / çoğul","la / una → las / unas","la ciudad → las ciudades"],["-z → -ces","el lápiz → los lápices","la luz → las luces"]],
  ex:[["El libro nuevo está sobre la mesa.","Yeni kitap masanın üzerinde."],["Las ciudades de España son muy bonitas.","İspanya'nın şehirleri çok güzel."]],
  q:[["mc","___ problema es muy fácil.",["La","El","Las","Una"],1,"el problema: -a ile bitse de eril!"],["mc","Plural de «el lápiz»:",["los lápizs","los lápizes","los lápices","las lápices"],2,"-z → -ces."],["gap","Tengo ___ (a) casa grande.",["una"],"la casa → una."],["mc","___ flores son rojas.",["El","Los","Las","Un"],2,"la flor (dişil çoğul) → las flores."]],
  kw:"el · la · los · las · un · una",tip:"\"-ción, -sión, -dad, -tad\" ile biten isimler neredeyse her zaman dişildir: la canción, la ciudad.",mist:[["la problema","el problema"],["la día","el día"]]},
 {id:"e-ser-estar",lv:"A1",title:"Ser vs. Estar",tr:"İki \"olmak\" fiili: kimlik/kalıcı (ser) vs. durum/yer (estar)",
  rules:["<b>ser</b> (soy, eres, es, somos, sois, son): kimlik, meslek, milliyet, karakter, saat, tarih, malzeme (<b>DOCTOR</b>: Description, Occupation, Characteristic, Time, Origin, Relationship).","<b>estar</b> (estoy, estás, está, estamos, estáis, están): konum/yer, geçici duygu/durum, şimdiki zaman (-ando/-iendo) (<b>PLACE</b>: Position, Location, Action, Condition, Emotion).","Önemli: <i>Madrid <b>está</b> en España</i> (Konum kalıcı olsa bile HER ZAMAN <b>estar</b>!)."],
  form:[["ser (kimlik/köken/saat)","soy, eres, es, somos, sois, son","Soy turco. Son las tres."],["estar (yer/durum/duygu)","estoy, estás, está, estamos, estáis, están","Estoy cansado. El banco está aquí."]],
  ex:[["Mi hermana es médica y ahora está en Madrid.","Kız kardeşim doktor ve şu an Madrid'de."],["Hoy estoy muy feliz porque hace sol.","Bugün çok mutluyum çünkü hava güneşli."]],
  q:[["mc","¿Dónde ___ la estación de tren?",["es","está","son","están"],1,"Konum her zaman estar → está."],["mc","Nosotros ___ de Turquía.",["estamos","somos","son","están"],1,"Köken → ser → somos."],["gap","Hoy yo ___ (estar) muy cansado.",["estoy"],"Geçici durum → estoy."],["mc","___ las ocho de la mañana.",["Están","Es","Son","Está"],2,"Saat (çoğul) → Son las ocho."]],
  kw:"ser (DOCTOR) · estar (PLACE)",tip:"Konum = daima ESTAR! \"İstanbul Türkiye'dedir\" = Estambul ESTÁ en Turquía.",mist:[["Estambul es en Turquía","Estambul está en Turquía"]]},
 {id:"e-hay",lv:"A1",title:"Hay vs. Estar",tr:"Var/vardır (hay) vs. nerededir (está/están)",
  rules:["<b>hay</b> (haber fiilinden) hem tekil hem çoğul için \"var\" demektir ve değişmez: <i>Hay un parque. Hay muchos museos.</i>","<b>hay</b> belirsiz isimlerle (un, una, muchos, sayılar), <b>está/están</b> belirli isimlerle (el, la, mi, özel ad) kullanılır."],
  form:[["hay + belirsiz","Hay un café cerca.","Yakında bir kafe var."],["está/están + belirli","El café está en la esquina.","Kafe köşede."]],
  ex:[["En mi barrio hay dos parques y una biblioteca.","Mahallemde iki park ve bir kütüphane var."],["¿Dónde está la biblioteca?","Kütüphane nerede?"]],
  q:[["mc","En la mesa ___ tres libros.",["está","hay","es","son"],1,"Belirsiz sayı → hay."],["mc","¿Dónde ___ mis llaves?",["hay","es","están","está"],2,"Belirli (mis llaves) + çoğul → están."],["gap","No ___ (there is no) leche en la nevera.",["hay"],"Olumsuz: No hay."]],
  kw:"hay · está · están",tip:"\"Hay\" asla çoğul olmaz; 1 kitap için de 100 kitap için de hep \"hay\"!"}
]},
{id:"eu2",n:2,title:"El presente",tr:"Şimdiki/geniş zaman, düzensiz fiiller, dönüşlüler ve gustar",color:"#f1bf00",topics:[
 {id:"e-pres-reg",lv:"A1",title:"Presente: verbos regulares (-ar, -er, -ir)",tr:"Düzenli fiil çekimi",
  rules:["İspanyolca mastarlar <b>-ar, -er, -ir</b> ile biter.","<b>-ar</b> (hablar): habl<b>o</b>, habl<b>as</b>, habl<b>a</b>, habl<b>amos</b>, habl<b>áis</b>, habl<b>an</b>.","<b>-er</b> (comer): com<b>o</b>, com<b>es</b>, com<b>e</b>, com<b>emos</b>, com<b>éis</b>, com<b>en</b>.","<b>-ir</b> (vivir): viv<b>o</b>, viv<b>es</b>, viv<b>e</b>, viv<b>imos</b>, viv<b>ís</b>, viv<b>en</b>.","Özne zamiri genelde düşer çünkü fiil eki şahsı gösterir: <i>Hablo español.</i>"],
  form:[["-ar (hablar)","-o, -as, -a, -amos, -áis, -an","Hablamos español."],["-er (comer)","-o, -es, -e, -emos, -éis, -en","Comes muy rápido."],["-ir (vivir)","-o, -es, -e, -imos, -ís, -en","Viven en Valencia."]],
  ex:[["Estudio español todos los días.","Her gün İspanyolca çalışıyorum."],["¿Dónde vivís vosotros?","Siz nerede yaşıyorsunuz?"]],
  q:[["mc","Nosotros ___ (hablar) español en clase.",["hablo","hablas","hablamos","hablan"],2,"-ar, nosotros → -amos."],["mc","Ellos ___ (vivir) cerca del mar.",["viven","vivimos","vive","vives"],0,"-ir, ellos → -en."],["gap","Tú ___ (comer) mucha fruta.",["comes"],"-er, tú → -es."]],
  kw:"-ar · -er · -ir",tip:"-er ve -ir çekimleri sadece nosotros (-emos/-imos) ve vosotros (-éis/-ís) biçimlerinde farklıdır!"},
 {id:"e-pres-irr",lv:"A1",title:"Verbos irregulares y cambio vocálico",tr:"Ünlü değişimi (e→ie, o→ue, e→i) ve düzensiz fiiller (tener, ir, hacer)",
  rules:["<b>e → ie</b>: querer (quiero, quieres, quiere, queremos…), pensar, empezar, entender.","<b>o → ue</b>: poder (puedo, puedes, puede, podemos…), dormir, volver, encontrar.","<b>e → i</b>: pedir (pido, pides…), servir. (Not: nosotros ve vosotros'ta ünlü değişmez — \"çizme fiilleri\"!)","Çok sık düzensizler: <b>ir</b> (voy, vas, va, vamos, vais, van), <b>tener</b> (tengo, tienes, tiene…), <b>hacer</b> (hago, haces…), <b>venir</b> (vengo, vienes…)."],
  form:[["tener (sahip olmak)","tengo, tienes, tiene, tenemos, tenéis, tienen","Tengo 16 años."],["ir (gitmek)","voy, vas, va, vamos, vais, van","Voy al cine."],["querer (e→ie)","quiero, quieres, quiere, queremos…","Quiero aprender."],["poder (o→ue)","puedo, puedes, puede, podemos…","¿Puedes ayudarme?"]],
  ex:[["Tengo hambre y quiero comer tapas.","Acıktım ve tapas yemek istiyorum."],["Los domingos vamos al parque.","Pazarları parka gideriz."]],
  q:[["mc","Yo ___ (tener) dos hermanos.",["teno","tengo","tienes","tiene"],1,"tener, yo → tengo."],["mc","¿___ (poder, tú) repetir, por favor?",["Podes","Puedas","Puedes","Puede"],2,"o → ue: puedes."],["gap","Nosotros ___ (ir) a la playa mañana.",["vamos"],"ir, nosotros → vamos."],["mc","Ella ___ (querer) viajar a México.",["quere","quiero","quiere","queremos"],2,"e → ie: quiere."]],
  kw:"tengo · voy · quiero · puedo",tip:"Yaş, açlık, susuzluk için ser değil TENER kullanılır: Tengo 16 años, tengo hambre!"},
 {id:"e-gustar",lv:"A1",title:"Gustar y verbos similares",tr:"Sevmek / hoşuna gitmek: me gusta / me gustan",
  rules:["<b>gustar</b> Türkçedeki \"hoşuna gitmek\" gibidir: <b>me, te, le, nos, os, les</b> + <b>gusta</b> (tekil/mastar) veya <b>gustan</b> (çoğul).","<i><b>Me gusta</b> la música.</i> (Müzik hoşuma gider.) / <i><b>Me gustan</b> los gatos.</i> (Kediler hoşuma gider.)","Aynı yapıyla çalışanlar: <i>encantar (bayılmak), interesar (ilgisini çekmek), doler (ağrımak)</i>."],
  form:[["Tekil / Mastar","me/te/le/nos/os/les + gusta","Me gusta leer."],["Çoğul isim","me/te/le/nos/os/les + gustan","Nos gustan las películas."],["Vurgu","A mí me gusta… / A Juan le gusta…","A María le encanta viajar."]],
  ex:[["¿Te gustan los deportes? — Sí, me encanta el fútbol.","Sporları sever misin? — Evet, futbola bayılırım."]],
  q:[["mc","Me ___ mucho las novelas de misterio.",["gusta","gusto","gustan","gustas"],2,"Çoğul özne (las novelas) → gustan."],["mc","A Carlos ___ gusta tocar la guitarra.",["me","te","le","lo"],2,"A Carlos → dolaylı zamir le."],["gap","¿Te ___ (gustar) viajar?",["gusta"],"Mastar ile her zaman tekil: gusta."]],
  kw:"me gusta · me gustan · me encanta",tip:"\"Yo gusto\" deme! Sevdiğin şeyler için her zaman \"Me gusta / Me gustan\" kullan.",mist:[["Yo gusto el fútbol","Me gusta el fútbol"],["Me gusta los libros","Me gustan los libros"]]}
]},
{id:"eu3",n:3,title:"El pasado",tr:"Geçmiş zamanlar: pretérito perfecto, indefinido, imperfecto",color:"#d35400",topics:[
 {id:"e-perfecto",lv:"A2",title:"Pretérito perfecto (he comido)",tr:"Yakın geçmiş (bugün, bu hafta, hiç)",
  rules:["<b>haber</b> (he, has, ha, hemos, habéis, han) + <b>participio</b> (-ar → <b>-ado</b>, -er/-ir → <b>-ido</b>).","Bugünle bağlantılı geçmiş: <i>hoy, esta semana, este año, ya, todavía no, alguna vez, nunca</i>.","Önemli düzensiz ortaçlar: <b>hecho, dicho, visto, escrito, abierto, puesto, vuelto, roto</b>."],
  form:[["-ar → -ado","hablar → he hablado","Hoy he estudiado mucho."],["-er/-ir → -ido","comer → has comido","¿Has vivido en España?"],["Düzensiz","hacer→hecho, ver→visto, escribir→escrito","Nunca he visto la nieve."]],
  ex:[["Esta semana hemos leído dos cuentos.","Bu hafta iki hikâye okuduk."]],
  q:[["mc","Hoy yo ___ (comer) paella.",["he comido","he comado","soy comido","ha comido"],0,"haber (yo → he) + -ido."],["mc","¿Has ___ (ver) esa película?",["veído","vido","visto","viendo"],2,"ver → visto."],["gap","Ella ha ___ (escribir) una carta.",["escrito"],"escribir → escrito."]],
  kw:"he · has · ha · hemos · -ado/-ido",tip:"İspanya'da \"hoy, esta mañana, nunca\" ile Pretérito Perfecto çok sık kullanılır."},
 {id:"e-indefinido",lv:"A2",title:"Pretérito indefinido",tr:"Kesin tamamlanmış geçmiş (ayer, el año pasado, en 2020)",
  rules:["Bitmiş, kapalı geçmiş olaylar: <i>ayer, anoche, la semana pasada, hace dos días, en 2019</i>.","Düzenli <b>-ar</b>: -é, -aste, -ó, -amos, -asteis, -aron. <b>-er/-ir</b>: -í, -iste, -ió, -imos, -isteis, -ieron.","Sık düzensizler: <b>ir/ser</b> (fui, fuiste, fue, fuimos, fuisteis, fueron), <b>tener</b> (tuve), <b>hacer</b> (hice), <b>estar</b> (estuve), <b>decir</b> (dije)."],
  form:[["-ar (hablar)","hablé, hablaste, habló, hablamos, hablasteis, hablaron","Ayer hablé con Ana."],["-er/-ir (comer)","comí, comiste, comió, comimos, comisteis, comieron","Comimos tarde."],["ir / ser (aynı!)","fui, fuiste, fue, fuimos, fuisteis, fueron","El verano pasado fui a Sevilla."]],
  ex:[["Anoche vi una película muy buena.","Dün gece çok güzel bir film izledim."]],
  q:[["mc","Ayer nosotros ___ (ir) al museo.",["vamos","fuimos","íbamos","hemos ido"],1,"ir Indefinido → fuimos."],["mc","La semana pasada ella ___ (comprar) un libro.",["compra","compró","compraba","compraste"],1,"-ar, ella → -ó."],["gap","Ayer yo ___ (hacer) todos mis deberes.",["hice"],"hacer → hice."]],
  kw:"ayer · -é/-ó · fui · hice · tuve",tip:"ir (gitmek) ve ser (olmak) Indefinido'da tamamen aynıdır: fui, fuiste, fue! Bağlam anlamı verir."},
 {id:"e-imp-vs-ind",lv:"B1",title:"Indefinido vs. Imperfecto",tr:"Tek seferlik olay (indefinido) vs. alışkanlık/arka plan (imperfecto)",
  rules:["<b>Imperfecto</b>: geçmişte alışkanlık (-erdi), betimleme, yaş, saat, arka plan (-aba/-abas/-aba… ; -ía/-ías/-ía…). Düzensiz sadece 3 fiil: <b>ser (era), ir (iba), ver (veía)</b>!","<b>Kesilme kalıbı</b>: <i>Mientras <b>estudiaba</b> (imperf.), <b>sonó</b> (indef.) el teléfono.</i>"],
  form:[["Alışkanlık / Arka plan","Imperfecto (-aba / -ía)","De niño jugaba en la calle."],["Tamamlanmış olay","Indefinido","Ayer ganamos el partido."],["Kesilme","Mientras + Imp., Indef.","Cuando caminaba, empezó a llover."]],
  ex:[["Hacía mucho calor, así que fuimos a la playa.","Hava çok sıcaktı, bu yüzden plaja gittik."]],
  q:[["mc","De pequeño siempre ___ (jugar) con mis primos.",["jugué","jugaba","juego","jugaré"],1,"Geçmişte alışkanlık → imperfecto."],["mc","Mientras yo ___ (dormir), alguien llamó a la puerta.",["dormí","dormía","duermo","he dormido"],1,"Süren arka plan → imperfecto."],["gap","Cuando ___ (ser, yo) niño, vivía en un pueblo.",["era"],"ser imperfecto → era."]],
  kw:"-aba · -ía · era · iba · mientras",tip:"Imperfecto'da sadece 3 düzensiz fiil var (era, iba, veía) — ezberlemesi en kolay zaman!"}
]},
{id:"eu4",n:4,title:"Pronombres y preposiciones",tr:"Nesne zamirleri ve por vs. para",color:"#2980b9",topics:[
 {id:"e-por-para",lv:"B1",title:"Por vs. Para",tr:"İspanyolcanın en ünlü ikilisi: neden/süre/aracılık (por) vs. amaç/hedef (para)",
  rules:["<b>por</b>: neden/sebep (<i>gracias por</i>), süre (<i>por dos horas</i>), geçiş yolu (<i>por el parque</i>), fiyat/değiş-tokuş (<i>por diez euros</i>), iletişim/ulaşım aracı (<i>por teléfono</i>).","<b>para</b>: amaç (<i>para aprender</i>), alıcı (<i>un regalo para ti</i>), son tarih (<i>para el lunes</i>), gidilecek yön (<i>salimos para Madrid</i>), kişisel görüş (<i>para mí</i>)."],
  form:[["por (neden/süre/araç)","Gracias por tu ayuda. Hablamos por teléfono."],["para (amaç/alıcı/hedef)","Estudio para aprobar. Esto es para ti."]],
  ex:[["Estudio español para viajar por América Latina.","Latin Amerika boyunca seyahat etmek için İspanyolca çalışıyorum."]],
  q:[["mc","Muchas gracias ___ tu regalo.",["para","por","a","de"],1,"Teşekkür sebebi → por."],["mc","Este libro es ___ mi hermana.",["por","para","en","con"],1,"Alıcı → para."],["gap","Necesito el informe ___ (by/for) el viernes.",["para"],"Son tarih (deadline) → para."],["mc","Caminamos ___ el centro de la ciudad.",["para","por","hacia","sin"],1,"İçinden/boyunca geçmek → por."]],
  kw:"por (neden/süre/yol) · para (amaç/alıcı/hedef)",tip:"\"Neden?\" diyorsan POR; \"Ne için / kime?\" diyorsan PARA!"},
 {id:"e-pronombres",lv:"A2",title:"Pronombres de objeto directo e indirecto",tr:"Doğrudan (lo/la/los/las) ve dolaylı (me/te/le) zamirler",
  rules:["Doğrudan nesne (-i hâli): <b>me, te, lo, la, nos, os, los, las</b>. Çekimli fiilden önce gelir: <i>¿Ves la película? — Sí, <b>la</b> veo.</i>","Dolaylı nesne (-e hâli): <b>me, te, le, nos, os, les</b>. <i><b>Le</b> doy el libro a Ana.</i>","Birleşince <b>le/les + lo/la/los/las → se lo/la/los/las</b> olur (asla \"le lo\" denmez!): <i><b>Se lo</b> doy.</i>"],
  form:[["Doğrudan","lo, la, los, las","¿Compras el pan? — Sí, lo compro."],["Dolaylı","me, te, le, nos, os, les","Le escribo un mensaje."],["Birleşik","le + lo → se lo","¿Das el libro a Juan? — Sí, se lo doy."]],
  ex:[["¿Tienes las llaves? — Sí, las tengo aquí.","Anahtarlar sende mi? — Evet, bende."]],
  q:[["mc","¿Conoces a María? — Sí, ___ conozco bien.",["lo","la","le","los"],1,"María (dişil tekil doğrudan) → la."],["mc","¿Le das el libro a Pedro? — Sí, ___ doy ahora.",["le lo","se lo","lo le","te lo"],1,"le + lo → se lo!"]],
  kw:"lo/la · me/te/le · se lo",tip:"İspanyolcada \"le lo\" kulağı tırmalar; bu yüzden ilk \"le\" daima \"se\" olur: se lo!"}
]},
{id:"eu5",n:5,title:"Futuro, condicional e imperativo",tr:"Gelecek zaman, şart kipi ve emir kipi",color:"#16a085",topics:[
 {id:"e-futuro",lv:"A2",title:"Futuro simple e «ir a + infinitivo»",tr:"Gelecek zaman: hablaré ve voy a hablar",
  rules:["Yakın gelecek için konuşmada en sık <b>ir a + mastar</b> kullanılır: <i>Mañana <b>voy a estudiar</b>.</i>","<b>Futuro simple</b>: bütün mastar sonuna (-ar/-er/-ir fark etmez!) <b>-é, -ás, -á, -emos, -éis, -án</b> eklenir: <i>hablaré, comerás, viviremos</i>.","Düzensiz kökler: <i>tendr-, podr-, saldr-, vendr-, har-, dir-, sabr-, querr-</i>."],
  form:[["ir a + mastar","voy a / vas a / va a…","Esta noche vamos a cenar fuera."],["Futuro simple","mastar + -é, -ás, -á, -emos, -éis, -án","El año que viene viajaré a Perú."],["Düzensiz kök","tendré, podré, haré, diré","Tendremos mucho éxito."]],
  ex:[["Mañana hará buen tiempo.","Yarın hava güzel olacak."]],
  q:[["mc","El próximo verano nosotros ___ (viajar) a España.",["viajamos","viajaremos","viajarán","viajábamos"],1,"mastar + -emos → viajaremos."],["mc","Mañana yo ___ (tener) mucho trabajo.",["teneré","tendré","tengo","tuve"],1,"tener düzensiz kök → tendré."],["gap","Esta tarde ___ (ir, yo) a leer un libro.",["voy"],"ir a + infinitivo."]],
  kw:"voy a… · -é/-ás/-á · tendré · haré",tip:"Futuro ekleri üç fiil grubunda da aynıdır ve mastarın doğrudan sonuna eklenir!"},
 {id:"e-condicional",lv:"B1",title:"Condicional simple",tr:"Şart kipi (-erdim / isterdim): me gustaría, podría",
  rules:["Mastar sonuna <b>-ía, -ías, -ía, -íamos, -íais, -ían</b> eklenir. Düzensiz kökler Futuro ile birebir aynıdır (<i>tendría, podría, haría</i>).","Kibar rica ve dilek: <i><b>Me gustaría</b> un café. ¿<b>Podrías</b> ayudarme?</i>"],
  form:[["Düzenli","hablaría, comería, viviría","Yo viajaría por todo el mundo."],["Düzensiz","podría, tendría, haría, diría","¿Podría repetir, por favor?"]],
  ex:[["En tu lugar, aceptaría el trabajo.","Senin yerinde olsam işi kabul ederdim."]],
  q:[["mc","Me ___ visitar Barcelona algún día.",["gusta","gustaría","gustó","gustará"],1,"Dilek → me gustaría."],["gap","¿___ (poder, tú) abrir la ventana?",["Podrías","podrías"],"Kibar rica → podrías."]],
  kw:"-ía · me gustaría · podría",tip:"Futuro köklerini öğrendiysen Condicional köklerini de biliyorsun — birebir aynı!"}
]},
{id:"eu6",n:6,title:"El subjuntivo",tr:"İstek-dilek kipi (subjuntivo) ve si şart cümleleri",color:"#8e44ad",topics:[
 {id:"e-subj-pres",lv:"B1",title:"Presente de subjuntivo (WEIRDO)",tr:"İstek, tavsiye, duygu ve şüphe bildiren kip",
  rules:["İspanyolcada <b>Subjuntivo</b> çok canlıdır! Başka birinin ne yapmasını istediğimizde, duygu veya şüphe belirttiğimizde kullanılır (<b>WEIRDO</b>: Wishes, Emotions, Impersonal, Recommendations, Doubt, Ojalá).","Oluşum (ters ünlü!): <b>-ar → -e, -es, -e, -emos, -éis, -en</b> (<i>hable</i>); <b>-er/-ir → -a, -as, -a, -amos, -áis, -an</b> (<i>coma, viva</i>).","<i>Quiero que <b>vengas</b>.</i> (Gelmeni istiyorum.) / <i>Espero que <b>tengas</b> un buen día.</i>"],
  form:[["-ar → -e","hablar → hable, hables…","Espero que hables claro."],["-er/-ir → -a","comer → coma; vivir → viva","Es importante que comas bien."],["Düzensiz","sea, vaya, haya, sepa, tenga","Ojalá haga buen tiempo."]],
  ex:[["Te recomiendo que leas este libro.","Bu kitabı okumanı tavsiye ederim."],["No creo que llueva hoy.","Bugün yağmur yağacağını sanmıyorum."]],
  q:[["mc","Espero que tú ___ (tener) un buen viaje.",["tienes","tengas","tendrás","tenías"],1,"esperar que + Subjuntivo → tengas."],["mc","Es importante que nosotros ___ (estudiar) cada día.",["estudiamos","estudiemos","estudiaremos","estudiábamos"],1,"-ar ters ünlü → estudiemos."],["mc","Ojalá ___ (ser) verdad.",["es","sea","fue","será"],1,"ojalá + Subjuntivo → sea."]],
  kw:"WEIRDO · ters ünlü (-ar→e, -er/-ir→a) · ojalá",tip:"Özne aynıysa mastar (Quiero ir), özne değişiyorsa que + Subjuntivo (Quiero que VAYAS)!"},
 {id:"e-si-clauses",lv:"B2",title:"Imperfecto de subjuntivo y cláusulas con «si»",tr:"Hayali şart cümleleri: Si tuviera tiempo, viajaría",
  rules:["Gerçek olasılık: <i>Si <b>tengo</b> tiempo, <b>voy / iré</b>.</i>","Hayali / gerçek dışı şart: <b>Si + Imperfecto de subjuntivo (-ra/-se), Condicional</b>: <i>Si <b>tuviera</b> dinero, <b>compraría</b> una casa.</i>"],
  form:[["1. Tip (gerçek)","Si + Presente, Futuro/Presente","Si llueve, nos quedamos en casa."],["2. Tip (hayali)","Si + Imp. Subj. (-ra), Condicional","Si pudiera volar, iría a Japón."]],
  ex:[["Si fuera tú, aprendería tres idiomas.","Senin yerinde olsam üç dil öğrenirdim."]],
  q:[["mc","Si ___ (tener, yo) más tiempo, aprendería a tocar el piano.",["tengo","tuviera","tendré","tenía"],1,"Hayali şart → si + tuviera."],["mc","Si vivieras en Madrid, ¿qué ___ (hacer, tú)?",["haces","hiciste","harías","hagas"],2,"Ana cümle → Condicional (harías)."]],
  kw:"si + -ra · condicional",tip:"\"Si\"den sonra ASLA Condicional gelmez! \"Si tendría\" yanlış, \"Si tuviera\" doğru."}
]},
{id:"eu7",n:7,title:"Pasiva, estilo indirecto y perífrasis",tr:"Edilgen yapı (se), dolaylı anlatım ve fiil öbekleri",color:"#2c3e50",topics:[
 {id:"e-se-pasiva",lv:"B2",title:"Pasiva refleja con «se»",tr:"Türkçe -ilir/-ılır karşılığı: Se habla español",
  rules:["İspanyolcada edilgen anlatım için en doğal yol <b>se + 3. tekil veya 3. çoğul fiil</b>dir.","Tekil isimle: <i>Aquí <b>se vende</b> pan fresco.</i> Çoğul isimle: <i>Aquí <b>se venden</b> libros.</i>"],
  form:[["Tekil","se + 3. tekil","Se habla español."],["Çoğul","se + 3. çoğul","Se buscan profesores."]],
  ex:[["En España se cena bastante tarde.","İspanya'da akşam yemeği oldukça geç yenir."]],
  q:[["mc","En esta tienda se ___ frutas frescas.",["vende","venden","vendemos","vendo"],1,"frutas (çoğul) → se venden."],["mc","Aquí se ___ tres idiomas.",["habla","hablan","hablo","hablas"],1,"tres idiomas (çoğul) → se hablan."]],
  kw:"se habla · se venden",tip:"Mağaza tabelalarının neredeyse hepsi bu kalıpla yazılır: Se alquila, Se vende!"}
]},
{id:"eu8",n:8,title:"C1–C2 Perfeccionamiento",tr:"İleri bağlaçlar ve İspanya vs. Latin Amerika İspanyolcası",color:"#5b2c6f",topics:[
 {id:"e-conectores",lv:"C1",title:"Conectores avanzados y variedades del español",tr:"Sin embargo, no obstante, a pesar de ve bölgesel farklar",
  rules:["Zıtlık: <b>sin embargo, no obstante</b> (bununla birlikte), <b>a pesar de (que)</b> (-e rağmen). Sonuç: <b>por lo tanto, por consiguiente</b> (bu nedenle).","İspanyolca 21 ülkede ~500 milyon ana dil konuşucusuna sahiptir! <i>vosotros</i> İspanya'da, <i>ustedes</i> Latin Amerika'da kullanılır; bazı kelimeler değişir: <i>coche</i> (ES) = <i>carro/auto</i> (LATAM), <i>ordenador</i> (ES) = <i>computadora</i> (LATAM)."],
  form:[["sin embargo / no obstante","ancak / bununla birlikte"],["a pesar de + isim/mastar","-e rağmen"],["por lo tanto","bu nedenle / dolayısıyla"]],
  ex:[["A pesar de la lluvia, el concierto fue un éxito.","Yağmura rağmen konser büyük başarıydı."]],
  q:[["mc","Estudió muchísimo; ___, aprobó con sobresaliente.",["sin embargo","por lo tanto","a pesar de","aunque"],1,"Sonuç → por lo tanto."],["mc","___ estar cansado, terminó el proyecto.",["Aunque","A pesar de","Sin embargo","Por eso"],1,"Mastar önünde → A pesar de."]],
  kw:"sin embargo · a pesar de · por lo tanto",tip:"DELE B2–C1 ve YDS İspanyolcada bağlaçlar en yüksek puanı getirir."}
]}
];

SPK.speaking=[
{u:"eu1",t:"Presentarse",q:"¿Cómo te llamas, de dónde eres y qué te gusta hacer en tu tiempo libre?",lv:"A1",src:"sp"},
{u:"eu1",t:"Mi ciudad",q:"¿Cómo es tu ciudad? ¿Qué hay cerca de tu casa?",lv:"A1",src:"sp"},
{u:"eu2",t:"Rutina diaria",q:"¿A qué hora te levantas y qué haces normalmente después de clase?",lv:"A1",src:"sp"},
{u:"eu2",t:"Gustos",q:"¿Qué música, películas o deportes te gustan más? ¿Por qué?",lv:"A1",src:"sp"},
{u:"eu3",t:"El fin de semana pasado",q:"¿Qué hiciste el fin de semana pasado? ¿Con quién estuviste?",lv:"A2",src:"sp"},
{u:"eu3",t:"Mi infancia",q:"¿Cómo eras de pequeño/a? ¿A qué jugabas con tus amigos?",lv:"B1",src:"sp"},
{u:"eu4",t:"Viajes",q:"¿Para qué viajas? ¿Prefieres viajar por mar, por aire o en tren?",lv:"B1",src:"sp"},
{u:"eu5",t:"Planes de futuro",q:"¿Qué vas a hacer este verano y dónde te ves dentro de cinco años?",lv:"A2",src:"sp"},
{u:"eu5",t:"Sueños",q:"Si pudieras vivir un año en un país hispanohablante, ¿cuál elegirías?",lv:"B2",src:"sp"},
{u:"eu6",t:"Consejos",q:"¿Qué recomiendas que haga alguien que empieza a aprender español hoy?",lv:"B1",src:"sp"},
{u:"eu7",t:"Cultura",q:"¿Qué costumbres de tu país te parecen más interesantes para un extranjero?",lv:"B2",src:"sp"},
{u:"eu8",t:"Sociedad y tecnología",q:"¿Crees que las redes sociales acercan o alejan a las personas? Argumenta tu postura.",lv:"C1",src:"sp"}
];

SPK.writing=[
{lv:"Pre-A1",ty:"Frases",u:"gen",w:"3–5 frases",p:"Preséntate: tu nombre, edad, ciudad, color favorito y comida favorita.",h:"Me llamo … / Tengo … años / Soy de …"},
{lv:"A1",ty:"Mensaje",u:"eu1",w:"30–40 palabras",p:"Escribe un mensaje a un amigo para invitarlo al cine el sábado.",h:"¡Hola! ¿Qué tal? ¿Quieres ir al cine…?"},
{lv:"A2",ty:"Postal",u:"eu3",w:"60–80 palabras",p:"Escribe una postal de tus últimas vacaciones usando pretérito indefinido e imperfecto.",h:"La semana pasada fui a … Hacía mucho sol …"},
{lv:"B1",ty:"Opinión",u:"eu6",w:"100–130 palabras",p:"¿Es mejor estudiar en grupo o solo? Usa expresiones con subjuntivo (es importante que…).",h:"En mi opinión … Es fundamental que …"},
{lv:"B2",ty:"Ensayo",u:"eu8",w:"160–200 palabras",p:"Ventajas y desafíos de aprender varios idiomas en el siglo XXI.",h:"Por un lado … Sin embargo … En conclusión …"}
];

SPK.vocab=[
{lv:"Pre-A1",exam:"Primeras palabras",tr:"İlk kelimeler: selamlaşma, sayılar, renkler",sets:[
 {id:"e-pa-saludos",title:"Saludos",tr:"Selamlaşma",w:[["hola","merhaba","¡Hola, amigo!"],["buenos días","günaydın","Buenos días, profesora."],["buenas tardes","iyi öğleden sonralar","Buenas tardes a todos."],["buenas noches","iyi akşamlar / iyi geceler","Buenas noches, hasta mañana."],["adiós","hoşça kal","¡Adiós!"],["gracias","teşekkürler","¡Muchas gracias!"],["de nada","rica ederim","Gracias. — De nada."],["por favor","lütfen","Un agua, por favor."],["perdón","affedersiniz / özür dilerim","Perdón, ¿dónde está el metro?"],["hasta luego","görüşürüz","¡Hasta luego!"]]},
 {id:"e-pa-colores",title:"Colores y números",tr:"Renkler ve sayılar",w:[["rojo","kırmızı","La manzana es roja."],["azul","mavi","El cielo es azul."],["verde","yeşil","Me gusta el té verde."],["amarillo","sarı","El sol es amarillo."],["negro","siyah","Tengo un gato negro."],["blanco","beyaz","La nieve es blanca."],["uno","bir","Uno, dos, tres."],["cinco","beş","Tengo cinco libros."],["diez","on","Son las diez."],["veinte","yirmi","Cuesta veinte euros."]]}
]},
{lv:"A1",exam:"DELE A1",tr:"Günlük yaşam: aile, yiyecek, okul",sets:[
 {id:"e-a1-familia",title:"Familia y escuela",tr:"Aile ve okul",w:[["la madre","anne","Mi madre es muy amable."],["el padre","baba","Mi padre cocina bien."],["la hermana","kız kardeş","Mi hermana estudia música."],["el hermano","erkek kardeş","Mi hermano juega al fútbol."],["el amigo","arkadaş","Es mi mejor amigo."],["la escuela","okul","La escuela empieza a las ocho."],["el libro","kitap","Leo un libro interesante."],["el agua","su","Bebo mucha agua."]]}
]},
{lv:"A2",exam:"DELE A2",tr:"Seyahat, şehir ve alışveriş",sets:[
 {id:"e-a2-viaje",title:"Viajes y ciudad",tr:"Seyahat ve şehir",w:[["el aeropuerto","havalimanı","Llegamos temprano al aeropuerto."],["el billete","bilet","Compré el billete de tren."],["la maleta","bavul","Mi maleta pesa mucho."],["la estación","istasyon","La estación está cerca del centro."],["la playa","plaj","En verano vamos a la playa."],["el museo","müze","El Museo del Prado está en Madrid."],["reservar","rezervasyon yapmak","Quiero reservar una habitación."],["recomendar","tavsiye etmek","¿Qué plato me recomienda?"]]}
]},
{lv:"B1",exam:"DELE B1",tr:"Kültür, medya, çevre ve çalışma",sets:[
 {id:"e-b1-soc",title:"Cultura y medio ambiente",tr:"Kültür ve çevre",w:[["el medio ambiente","çevre","Debemos proteger el medio ambiente."],["reciclar","geri dönüştürmek","En casa reciclamos papel y vidrio."],["la experiencia","deneyim","Fue una experiencia inolvidable."],["el consejo","tavsiye","Gracias por tu consejo."],["desarrollar","geliştirmek","Quiero desarrollar mis habilidades."],["aprovechar","faydalanmak","Aprovecha la oportunidad."],["acostumbrarse","alışmak","Me acostumbré al horario español."],["lograr","başarmak","Con esfuerzo lo vas a lograr."]]}
]},
{lv:"C1",exam:"DELE C1 / YDS İspanyolca",tr:"Akademik ve sınav kelimeleri",grp:"exam",sets:[
 {id:"e-c1-acad",title:"Vocabulario académico",tr:"Akademik ve YDS İspanyolca",w:[["sin embargo","ancak / buna rağmen","Llovió mucho; sin embargo, salimos."],["no obstante","bununla birlikte","Es difícil; no obstante, es posible."],["por lo tanto","bu nedenle","Estudió mucho; por lo tanto, aprobó."],["imprescindible","vazgeçilmez / zorunlu","La práctica diaria es imprescindible."],["abarcar","kapsamak","El curso abarca seis niveles."],["fomentar","teşvik etmek","Debemos fomentar la lectura."],["desempeñar","(rol/görev) üstlenmek","Desempeña un papel clave."],["cotidiano","gündelik","Es parte de la vida cotidiana."]]}
]}
];

SPK.watch=[
{id:"w-e-bamba",type:"song",lv:"A1",title:"La Bamba",from:"Canción tradicional mexicana",artist:"Ritchie Valens",song:"La Bamba",q:"La Bamba lyrics letra español",focus:"Ritmo y vocabulario básico",vocab:[["bailar","dans etmek"],["un poco","biraz"],["gracia","zarafet"]],tasks:["Nakaratı ritimle birlikte yüksek sesle söyle."],mc:[["¿Qué necesitas para bailar La Bamba?",["Una poca de gracia","Un tren","Una maleta"],0]]},
{id:"w-e-dreaming",type:"clip",lv:"A1",title:"Dreaming Spanish – Superbeginner",from:"Dreaming Spanish",q:"Dreaming Spanish superbeginner story",focus:"Comprensión auditiva natural",vocab:[["escuchar","dinlemek"],["entender","anlamak"],["historia","hikâye"]],tasks:["Altyazısız izleyip 3 anahtar kelimeyi yaz."],mc:[["¿Para qué sirve escuchar historias simples?",["Mejorar la comprensión","Aprender matemáticas","Dormir"],0]]},
{id:"w-e-easy",type:"clip",lv:"B1",title:"Easy Spanish – Street Interviews",from:"Easy Spanish",q:"Easy Spanish street interviews subtitles",focus:"Español de España y Latinoamérica",vocab:[["vale","tamam (ES)"],["claro","tabii"],["genial","harika"]],tasks:["Konuşmacıların kullandığı 3 günlük ifadeyi not et."],mc:[["¿Qué significa «vale» en España?",["Tamam / Olur","Hayır","Belki"],0]]}
];

SPK.ling=[
{id:"elg",n:"L",ling:1,color:"#00695c",title:"La lengua española",tr:"İspanyolcanın tarihi, 21 ülke ve bölgesel çeşitlilik",topics:[
 {id:"el-mundo",lv:"B1",title:"El español en el mundo",tr:"Dünyada İspanyolca: İspanya'dan Latin Amerika'ya",
  rules:["İspanyolca (<i>español</i> veya <i>castellano</i>) dünyada ana dil konuşucu sayısında 2. sıradadır (~500 milyon kişi, 21 ülke).","İspanyolcada 4.000'den fazla <b>Arapça kökenli</b> kelime vardır (özellikle <i>al-</i> ile başlayanlar): <i>almohada, alfombra, azúcar, ojalá (inşallah!)</i>."],
  form:[["ojalá","inşallah (Arapça kökenli!)"],["seseo","Latin Amerika & Endülüs: c/z = s"],["voseo","Arjantin/Uruguay: tú yerine vos"]],
  ex:[["¡Ojalá nos veamos pronto en Madrid o Buenos Aires!","İnşallah yakında Madrid veya Buenos Aires'te görüşürüz!"]],
  q:[["mc","¿De qué lengua viene la palabra «ojalá»?",["Griego","Árabe","Alemán","Japonés"],1,"Arapça «in sha' Allah» ifadesinden gelir."],["mc","¿En cuántos países aproximadamente es oficial el español?",["5","21","50","2"],1,"21 ülke."]],
  kw:"castellano · seseo · ojalá",tip:"Türkçedeki birçok Arapça kökenli kelime İspanyolcada da tanıdık çıkacaktır: camisa/gömlek, aceite/zeytinyağı, azúcar/şeker!"}
]},
{id:"eli",n:"E",ling:1,lit:1,color:"#7b2d8e",title:"Literatura hispánica",tr:"Cervantes'ten Lorca, Borges ve García Márquez'e",topics:[
 {id:"el-quijote",lv:"B2",title:"Cervantes y Don Quijote",tr:"Modern romanın doğuşu (1605)",
  rules:["<b>Miguel de Cervantes</b>'in <i>Don Quijote de la Mancha</i> (1605/1615) eseri dünya edebiyatının ilk modern romanı kabul edilir.","Don Quijote (hayalperest idealizm) ile Sancho Panza (gerçekçi halk bilgeliği) edebiyatın en ünlü ikilisidir."],
  form:[["Miguel de Cervantes","Don Quijote (1605)","Siglo de Oro"],["Federico García Lorca","Romancero Gitano, Bodas de Sangre","Generación del 27"]],
  ex:[["«En un lugar de la Mancha, de cuyo nombre no quiero acordarme…»","La Mancha'nın adını anmak istemediğim bir yerinde…"]],
  q:[["mc","¿Quién escribió «Don Quijote de la Mancha»?",["Lorca","Miguel de Cervantes","Borges","Neruda"],1,"Cervantes."],["mc","¿Cómo se llama el fiel acompañante de Don Quijote?",["Sancho Panza","Buendía","Rocinante","Lazarillo"],0,"Sancho Panza."]],
  kw:"Cervantes · Don Quijote · Lorca",tip:"Instituto Cervantes adını Miguel de Cervantes'ten alır."},
 {id:"el-boom",lv:"B2",title:"El Boom latinoamericano y el realismo mágico",tr:"García Márquez, Borges ve Pablo Neruda",
  rules:["<b>Gabriel García Márquez</b> (Kolombiya, 1982 Nobel): <i>Cien años de soledad</i> — büyülü gerçekçilik (<i>realismo mágico</i>).","<b>Jorge Luis Borges</b> (Arjantin): labirentler, aynalar ve sonsuz kütüphaneler (<i>Ficciones</i>). <b>Pablo Neruda</b> (Şili, 1971 Nobel): aşk ve doğa şiirleri."],
  form:[["García Márquez","Cien años de soledad","Realismo mágico"],["Borges","Ficciones, El Aleph","Laberintos y filosofía"],["Neruda","Veinte poemas de amor","Poesía (Nobel 1971)"]],
  ex:[["Macondo es el pueblo ficticio creado por Gabriel García Márquez.","Macondo, García Márquez'in yarattığı kurgusal kasabadır."]],
  q:[["mc","¿Qué movimiento literario se asocia con «Cien años de soledad»?",["Romanticismo","Realismo mágico","Neoclasicismo","Barroco"],1,"Büyülü gerçekçilik."],["mc","¿Qué poeta chileno ganó el Premio Nobel en 1971?",["Borges","Pablo Neruda","Cervantes","Cortázar"],1,"Pablo Neruda."]],
  kw:"García Márquez · Borges · Neruda",tip:"Borges'in kısa öyküleri B2–C1 seviyesinde zihin açıcı bir okumadır."}
]},
{id:"elc",n:"K",ling:1,lit:1,color:"#0d6e6e",title:"Literatura comparada TR–ES",tr:"Türk ve İspanyolca edebiyat dünyalarının kesişimi",topics:[
 {id:"el-tres",lv:"B2",title:"Yaşar Kemal, Lorca y el realismo poético",tr:"Anadolu ve Endülüs sözlü geleneği",
  rules:["Hem <b>Yaşar Kemal</b> (Çukurova destanları) hem <b>Federico García Lorca</b> (Endülüs baladları) halk müziği, doğa imgeleri ve sözlü anlatı geleneğini modern edebiyata taşır.","Ayrıca 1492'den sonra Osmanlı topraklarına yerleşen Sefarad topluluğunun dili <b>Ladino (Judeo-Español)</b>, 15. yüzyıl İspanyolcasının İstanbul ve İzmir'deki canlı mirasıdır!"],
  form:[["Yaşar Kemal & Lorca","Halk destanı ve doğa imgeleri"],["Ladino (Judeo-Español)","İstanbul & İzmir'de 500 yıllık İspanyolca mirası"]],
  ex:[["El ladino conserva muchas palabras del español del siglo XV.","Ladino, 15. yüzyıl İspanyolcasının pek çok sözcüğünü korur."]],
  q:[["mc","¿Cómo se llama la variedad histórica del español hablada por los sefardíes en Estambul e Esmirna?",["Catalán","Ladino (Judeo-Español)","Vasco","Gallego"],1,"Ladino."]],
  kw:"Yaşar Kemal · Lorca · Ladino",tip:"İstanbul'daki Ladino deyişlerini duymak İspanyolcanın tarihini canlı görmek gibidir!"}
]},
{id:"eex",n:"S",ling:1,exam:1,color:"#a93226",title:"Exámenes de español",tr:"DELE, SIELE ve YDS İspanyolca",topics:[
 {id:"eex-dele",lv:"B1",title:"DELE, SIELE y YDS İspanyolca",tr:"Sınav formatları ve stratejiler",
  rules:["<b>DELE</b> (Instituto Cervantes) ömür boyu geçerli, A1'den C2'ye dört beceri sınavıdır. <b>SIELE</b> dijital, puan bazlı uluslararası sınavdır.","<b>YDS İspanyolca</b>da en kritik noktalar: <i>por/para, ser/estar, subjuntivo tetikleyicileri, bağlaçlar (sin embargo, aunque, a pesar de)</i>."],
  form:[["DELE","A1–C2 ömür boyu geçerli"],["SIELE","Dijital, 0–1000 puan"],["YDS İspanyolca","80 soru: kelime, gramer, okuma, çeviri"]],
  ex:[["En el DELE B1 hay cuatro pruebas: lectura, audición, escritura y expresión oral.","DELE B1'de dört bölüm vardır: okuma, dinleme, yazma ve konuşma."]],
  q:[["mc","¿Qué institución otorga oficialmente los diplomas DELE?",["Goethe-Institut","Instituto Cervantes","British Council","Alliance Française"],1,"Instituto Cervantes."],["mc","Completa: «___ llueva mucho, saldremos a caminar.»",["Porque","Aunque","Sin embargo","Por lo tanto"],1,"Subjuntivo ile zıtlık → Aunque."]],
  kw:"DELE · SIELE · YDS İspanyolca",tip:"Subjuntivo tetikleyicilerini (aunque, para que, antes de que, ojalá) tek bir kartta topla!"}
]}
];

SPK.fun={
funny:[
 ["A1","¿Si fueras un animal, qué animal serías y por qué?"],
 ["A1","¿Prefieres comer solo tacos para siempre o solo pizza para siempre?"],
 ["A2","¿Qué harías si fueras invisible durante un día entero?"],
 ["B1","Si los gatos pudieran hablar, ¿qué opinarían de los humanos?"]
],
twists:["Responde en exactamente tres frases.","Usa la palabra «bueno» dos veces.","Habla como un comentarista de fútbol.","Incluye un número en cada frase."],
trivia:[
 ["Geografía","A1","¿Cuál es la capital de España?","Madrid",["Barcelona","Sevilla","Valencia"],"¿Te gustaría visitar Madrid?"],
 ["Geografía","A1","¿Cuál es la capital de México?","Ciudad de México",["Cancún","Guadalajara","Monterrey"],"¿Qué sabes sobre México?"],
 ["Cultura","A2","¿Qué baile tradicional es famoso en Andalucía (España)?","El flamenco",["El tango","La salsa","La samba"],"¿Te gusta bailar?"],
 ["Arte","B1","¿Qué arquitecto diseñó la Sagrada Familia en Barcelona?","Antoni Gaudí",["Pablo Picasso","Salvador Dalí","Diego Velázquez"],"¿Qué edificio famoso te gustaría ver?"]
],
facts:[
 ["El español es el segundo idioma con más hablantes nativos del mundo.","¿Qué lugar ocupa el español por hablantes nativos?","El segundo",["El primero","El quinto","El décimo"]],
 ["En español se usan signos de interrogación y exclamación al principio y al final: ¿? y ¡!.","¿Qué tiene de especial la puntuación en español?","Signos de apertura (¿ ¡) al inicio",["No usa puntos","No usa mayúsculas","Solo usa comas"]]
]
};

SPK.idioms=[
["g","A1","Kolay gelsin","¡Buen trabajo! / ¡Ánimo!","\"İyi çalışma! / Cesaret!\"","Çalışan birine destek için söylenir.","«Tengo mucho que estudiar.» — «¡Ánimo!»"],
["g","A1","Afiyet olsun","¡Buen provecho!","\"İyi fayda!\"","Yemekten önce söylenir.","«¡Buen provecho!» — «¡Gracias!»"],
["g","A1","Geçmiş olsun","¡Que te mejores!","\"Umarım iyileşirsin!\"","Hasta olan birine söylenir.","«Tengo gripe.» — «¡Que te mejores pronto!»"],
["g","A2","Çok kolay (çocuk oyuncağı)","Ser pan comido","\"Yenmiş ekmek olmak\"","Çok kolay bir iş için kullanılır.","«El examen fue pan comido.»"],
["g","B1","Çok şanslı olmak / her şey yolunda","Tener mucha suerte / ¡Qué suerte!","\"Çok şansa sahip olmak\"","İyi şans ifadesi.","«¡Qué suerte tienes!»"],
["g","B1","Kafası karışmak / uykusuz kalmak","No pegar ojo","\"Göz yapıştırmamak\"","Hiç uyuyamamak.","«Anoche no pegué ojo por el ruido.»"],
["g","B1","Birini özlemek","Echar de menos","\"Eksik hissetmek\"","Özlemek (Latin Amerika: extrañar).","«Te echo mucho de menos.»"],
["g","B2","Doğrudan konuya girmek","Ir al grano","\"Taneye gitmek\"","Lafı uzatmadan sadede gelmek.","«No tenemos tiempo, vamos al grano.»"]
];

SPK.phon={
sounds:[
 {n:1,s:"a",k:"v",ex:"casa",tr:"/ˈka.sa/",also:["agua","amigo","hablar"],d:"açık net a",sp:"a",tip:"Türkçe \"a\" ile aynıdır; İspanyolcada 5 ünlü her zaman kısa ve net okunur!",pairs:[["casa","cosa"],["pala","pelo"]],how:["Ağzını rahat aç, Türkçe a söyle."],sent:["La casa blanca está cerca."]},
 {n:2,s:"e",k:"v",ex:"mesa",tr:"/ˈme.sa/",also:["leche","verde","comer"],d:"net orta e",sp:"e",tip:"Türkçe \"e\" gibi net söylenir; asla İngilizcedeki gibi yutulmaz.",pairs:[["mesa","misa"]],how:["Dudakları hafif yanlara aç, net e söyle."],sent:["Este café es excelente."]},
 {n:3,s:"i",k:"v",ex:"libro",tr:"/ˈli.βɾo/",also:["cine","vivir","sí"],d:"net i",sp:"i, y",tip:"Türkçe \"i\" ile aynı.",pairs:[["piso","peso"]],how:["Net ve kısa i söyle."],sent:["Mi amigo vive allí."]},
 {n:4,s:"o",k:"v",ex:"sol",tr:"/sol/",also:["rojo","amigo","hola"],d:"net o",sp:"o",tip:"Türkçe \"o\" gibi; sonunda u'ya kaymaz.",pairs:[["como","cama"]],how:["Dudakları yuvarla, net o söyle."],sent:["El sol rojo brilla hoy."]},
 {n:5,s:"u",k:"v",ex:"luna",tr:"/ˈlu.na/",also:["azul","uno","música"],d:"net u",sp:"u",tip:"Türkçe \"u\" gibi. Not: que/qui ve gue/gui içinde u okunmaz!",pairs:[["luna","lona"]],how:["Dudakları büz, net u söyle."],sent:["La luna ilumina la música."]},
 {n:6,s:"ɲ",k:"d",ex:"España",tr:"/esˈpa.ɲa/",also:["niño","año","mañana","sueño"],d:"ñ sesi (ny)",sp:"ñ",tip:"Türkçe \"ny\" birleşimi gibi: España = Espanya, mañana = manyana.",pairs:[["año","ano"],["niño","nino"]],how:["Dilin ortasını sert damağa bastırıp ny söyle."],sent:["Mañana es un nuevo año en España."]},
 {n:7,s:"r",k:"d",ex:"perro",tr:"/ˈpe.ro/",also:["carro","rojo","arriba","correo"],d:"güçlü yuvarlanan rr",sp:"rr, kelime başı r",tip:"Tek r (pero = ama) ile çift rr (perro = köpek) anlamı değiştirir!",pairs:[["pero","perro"],["caro","carro"]],how:["Dil ucunu üst diş etine yaklaştırıp nefesle 2–3 kez titret."],sent:["El perro corre rápido por la carretera."]},
 {n:8,s:"ɾ",k:"c",ex:"pero",tr:"/ˈpe.ɾo/",also:["caro","hora","para"],d:"tek dokunuşlu r",sp:"iki ünlü arası tek r",tip:"Dil ucu damağa tek bir kez hafifçe dokunur.",pairs:[["pero","perro"],["para","parra"]],how:["Dil ucunu tek kez hızlıca vur."],sent:["Pero quiero comprar flores para María."]},
 {n:9,s:"x",k:"d",ex:"joven",tr:"/ˈxo.βen/",also:["jamón","gente","reloj","ojo"],d:"boğazdan h (j / ge / gi)",sp:"j, ge, gi",tip:"İspanyolcada \"j\" (ve e/i önünde g) sert bir \"h\" gibi okunur: Juan = Huan!",pairs:[["ojo","oso"],["gente","mente"]],how:["Dil arkasını yükseltip güçlü bir h üfle."],sent:["Juan juega con la gente joven."]},
 {n:10,s:"θ",k:"d",ex:"zapato",tr:"/θaˈpa.to/",also:["cine","azul","gracias","cielo"],d:"peltek s (İspanya) / s (Latin Amerika)",sp:"z, ce, ci",tip:"İspanya'da İngilizce \"th\" gibi, Latin Amerika'da normal \"s\" gibi okunur — ikisi de %100 doğrudur!",pairs:[["casa","caza"]],how:["İspanya: dil ucunu dişler arasına koy (th). Latin Amerika: net s."],sent:["Gracias por los zapatos azules."]},
 {n:11,s:"tʃ",k:"c",ex:"chico",tr:"/ˈtʃi.ko/",also:["noche","leche","mucho"],d:"ç sesi",sp:"ch",tip:"Türkçe \"ç\" ile birebir aynıdır!",pairs:[["mucho","mudo"]],how:["Türkçe ç söyle."],sent:["Mucho chocolate por la noche."]},
 {n:12,s:"ʝ",k:"c",ex:"lluvia",tr:"/ˈʝu.βja/",also:["calle","llamar","playa","yo"],d:"ll / y sesi (yeísmo)",sp:"ll, y",tip:"Çoğu bölgede yumuşak \"y\" veya hafif \"cy\" gibi okunur: calle = kaye.",pairs:[["calla","cala"]],how:["Türkçe y gibi ama biraz daha sürtünmeli söyle."],sent:["Yo me llamo Yolanda y vivo en esta calle."]}
],
words:[["hola","ˈo.la"],["gracias","ˈɡɾa.θjas"],["español","es.paˈɲol"],["mañana","maˈɲa.na"],["niño","ˈni.ɲo"],["perro","ˈpe.ro"],["pero","ˈpe.ɾo"],["casa","ˈka.sa"],["agua","ˈa.ɣwa"],["amigo","aˈmi.ɣo"],["libro","ˈli.βɾo"],["ciudad","θjuˈðað"],["calle","ˈka.ʝe"],["lluvia","ˈʝu.βja"],["noche","ˈno.tʃe"],["leche","ˈle.tʃe"],["joven","ˈxo.βen"],["gente","ˈxen.te"],["zapato","θaˈpa.to"],["azul","aˈθul"],["tiempo","ˈtjem.po"],["corazón","ko.ɾaˈθon"],["música","ˈmu.si.ka"],["escuela","esˈkwe.la"]]
};

SPK.gen={
lang:"es",
lit:[
 ["Miguel de Cervantes","Don Quijote de la Mancha","novela","Siglo de Oro"],
 ["Federico García Lorca","Bodas de Sangre","teatro","Generación del 27"],
 ["Gabriel García Márquez","Cien años de soledad","novela","Realismo mágico"],
 ["Jorge Luis Borges","Ficciones","cuentos","Siglo XX"],
 ["Pablo Neruda","Veinte poemas de amor","poesía","Siglo XX"],
 ["Isabel Allende","La casa de los espíritus","novela","Siglo XX"]
],
trivia:[
 ["Geografía","A1","¿Cuál es la capital de España?","Madrid",["Barcelona","Sevilla","Bilbao"],"¿Qué te gustaría ver en Madrid?"],
 ["Geografía","A1","¿Cuál es la capital de Argentina?","Buenos Aires",["Córdoba","Mendoza","Lima"],"¿Conoces el tango argentino?"],
 ["Geografía","A2","¿En qué país está Machu Picchu?","Perú",["Chile","Colombia","Ecuador"],"¿Te gustaría visitar Machu Picchu?"]
],
slots:{
 food:["paella","tacos","tapas","churros","tortilla"],
 place:["Madrid","Barcelona","la playa","el parque","la biblioteca"],
 person:["tu mejor amigo","tu profesora","tu hermano","tu vecina"]
},
spk:[["eu1","Presentarse","Pre-A1","¿Te gusta {food}?"],["eu2","Rutina","A1","¿Qué haces normalmente en {place}?"]],
wr:[["A1","Mensaje","30–40 palabras","Escribe un mensaje a {person} para quedar en {place}.","¡Hola! ¿Quedamos en…?"]],
wyr:[["vivir un año en Madrid","vivir un año en Ciudad de México"],["comer solo paella","comer solo tacos"]],
whatif:["¿Qué pasaría si todos habláramos el mismo idioma?","¿Qué harías si pudieras viajar en el tiempo?"],
roles:[["un camarero","un turista que pide en español por primera vez"],["un guía turístico","un viajero curioso"]],
twists:["Usa al menos dos palabras nuevas de la lección de hoy.","Habla con mucha emoción y energía."]
};
