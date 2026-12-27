/* ELT danışmanı (#advisor): öğretmen ve öğrencinin sorusunu sitenin kendi dersleri, etkinlikleri ve soru bankasıyla yanıtlar.
   İndirme ve sunucu yoktur; yazılanlar cihazdan çıkmaz. Bilmediğini açıkça söyler, uydurmaz.
   answer(soru, durum) → {lang, blocks, chips, state}. Blok türleri: p, h, ul, ol, form, ex, bad, links */
(function(root,factory){const node=typeof module==='object'&&module.exports,api=factory(node?require('./advisor-data.js'):root.SPKADVDATA);if(node)module.exports=api;if(root)root.SPKADVISOR=api;})(typeof window!=='undefined'?window:null,function(DATA){
'use strict';
const LV=['Pre-A1','A1','A2','B1','B2','C1','C2'];
const norm=s=>' '+String(s).toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’`]/g,'').replace(/[^a-z0-9]+/g,' ').trim()+' ';
const steps=s=>s.split(' > ').map(x=>x.trim()).filter(Boolean);
function read(text){return text.trim().split(/\n(?=# )/).map(b=>{const [h,...l]=b.split('\n'),o={h:h.slice(2).split('|')};for(const x of l)o[x[0]]=x.slice(2);return o;});}
const ACT=read(DATA.ACT).map(o=>{const [id,en,tr,sk,lv,min,tags]=o.h,[a,b]=lv.match(/^(Pre-A1|[ABC]\d)-(.+)$/).slice(1);return {id,en,tr,skills:sk.split(','),from:LV.indexOf(a),to:LV.indexOf(b),lv,min:+min,tags:(tags||'').split(',').filter(Boolean),E:steps(o.E),T:steps(o.T),x:o.X};});
const ELT=read(DATA.ELT).map(o=>{const [id,en,tr,kw]=o.h;return {id,en,tr,kw:kw.split(',').map(k=>norm(k).trim()),E:steps(o.E),T:steps(o.T)};});

/* ---- Soruyu çözümleme ---- */
const TRW=new Set('icin nasil nedir ne neden bir ve ile mi mu misin oner onerir ogret ogretirim ogretebilirim ogretmek anlat anlatirim anlatabilirim sinif sinifi sinifa siniflar ders dersi etkinlik etkinligi oyun soru sorular sorusu sorulari ver hazirla yap hakkinda konusunda konu dogru yanlis cumle bu su arasindaki arasinda fark farki kelime kelimeler ogrenci ogrenciler ogrencilerim ogrencim konusma okuma yazma dinleme dakika dakikalik dk baska daha kolay zor merhaba selam tesekkurler yardim olur musun bana benim nerede hangi kac var yok gibi plani calisma kagidi isinma gramer nerde ornek kisa'.split(' '));
const ENW=new Set('the a an is are how what why when can could i me my for to of in with do does should teach teaching activity activities students student class lesson about give suggest difference between explain correct sentence please hello hi thanks thank warm up game games questions question words more another easier harder shorter plan minute minutes level grade and or this that you'.split(' '));
function language(raw,last){const t=norm(raw.replace(/["“”«»][^"“”«»]*["“”«»]/g,' ')).trim().split(' ');let a=/[çğışöüİ]/i.test(raw.replace(/["“”][^"“”]*["“”]/g,''))&&/[çğışöüİ]/.test(raw)?2:0,b=0;for(const w of t){if(TRW.has(w))a++;if(ENW.has(w))b++;}return a===b?last||'tr':a>b?'tr':'en';}
const GRADE={1:0,2:0,3:0,4:1,5:1,6:1,7:2,8:2,9:2,10:3,11:3,12:4};
function levelOf(t){let m=t.match(/ (pre a1|[abc][12]) /);if(m)return LV.findIndex(x=>norm(x).trim()===m[1]);m=t.match(/ (\d{1,2}) (?:inci |nci |uncu |th |st |nd |rd )?(?:sinif|grade|graders)/)||t.match(/ grade (\d{1,2}) /);if(m&&GRADE[m[1]]!=null)return GRADE[m[1]];
 if(/ (beginner|beginners|baslangic|yeni baslayan)/.test(t))return 1;if(/ (elementary|temel seviye)/.test(t))return 2;if(/ upper intermediate/.test(t))return 4;if(/ (intermediate|orta seviye|orta duzey)/.test(t))return 3;if(/ (advanced|ileri seviye|ileri duzey)/.test(t))return 5;return null;}
const SK={speaking:/ (konus\w*|speak\w*|talk\w*)/,listening:/ (dinle\w*|listen\w*)/,reading:/ (okuma\w*|reading|read|metin\w*)/,writing:/ (yazma\w*|yazdir\w*|writing|write|paragraf\w*|paragraph\w*)/,vocabulary:/ (kelime\w*|sozcuk\w*|vocab\w*|words)/,grammar:/ (dil bilgisi|gramer\w*|grammar)/,pronunciation:/ (telaffuz\w*|pronunciation|sesletim)/};
const TG={warmup:/ (warm\w*|isin\w*|derse basla\w*|ders basi|ice ?break\w*|icebreaker\w*|starter\w*|tanisma)/,exit:/ (exit|cikis|ders sonu\w*|bitis|cooler|end of (the )?lesson|son bes|son 5)/,shy:/ (shy|utangac\w*|cekingen\w*|konusmayan|sessiz ogrenci\w*|silent student\w*)/,big:/ (kalabalik|large class\w*|big class\w*|crowded)/,noprep:/ (no prep|hazirliksiz|without prep\w*|malzemesiz|hazirlik gerektirmeyen)/,move:/ (hareket\w*|move|moving|active|ayakta)/,quiet:/ (quiet|calm|sakin|sessiz)/,kids:/ (kid|kids|children|cocuk\w*|ilkokul|anaokul\w*|young learner\w*|minik\w*)/,pairs:/ (pairs?|ikili\w*)/,online:/ (online|cevrim ici|zoom|uzaktan)/,exam:/ (sinav\w*|exam\w*|lgs|yds|ydt|yokdil)/};
const minutes=t=>{const m=t.match(/ (\d{1,3}) ?(?:min|mins|minute|minutes|dk|dakika\w*) /);return m?Math.min(180,Math.max(2,+m[1])):null;};
const size=t=>{const m=t.match(/ (\d{1,3}) (?:kisi\w*|ogrenci\w*|students|people|learners|shy|noisy)/);return m?+m[1]:null;};

/* ---- Dil bilgisi konusu bulma ---- */
const ALIAS={ps:'genis zaman,simple present',pc:'simdiki zaman,present progressive',pasts:'gecmis zaman,simple past,di li gecmis',ppres:'present perfect tense,yakin gecmis',pastperfs:'mis li gecmis,past perfect tense',future:'gelecek zaman,future tense,future tenses,gelecek zamanlar',will:'future simple,simple future',goingto:'going to,be going to',tensechart:'zamanlar,tenses,tense chart,all tenses,tum zamanlar',passive:'edilgen,passive,pasif',reported:'dolayli anlatim,reported speech,indirect speech',
 cond01:'first conditional and zero,type 0 and 1',firstcond:'type 1,birinci tip,if clause type 1',secondcond:'type 2,ikinci tip',thirdcond:'type 3,ucuncu tip',cond12:'conditionals,if clauses,if clause,kosul cumleleri,sart cumleleri',defrel:'relative clauses,relative clause,sifat cumlecikleri,sifat cumlecigi',comparison:'comparatives and superlatives,comparative and superlative,karsilastirma,kiyaslama',comparatives:'comparative,comparatives',superlatives:'superlative,superlatives',adjorder:'adjective order,sifat sirasi,sifatlarin sirasi,order of adjectives',articles:'articles,article,a an the,tanimliklar',aan:'a an,a or an',prepositions:'prepositions,edatlar,edat',inonat:'in on at,in on and at,prepositions of time,prepositions of place',someany:'some any,some and any,some or any',manymuch:'much many,much and many,many and much,much or many',fewvsafew:'few a few,a few and few,few and little',usedto:'used to',beusedto:'be used to,get used to',wish:'wish,wish clauses,if only,dilek cumleleri',
 gerinf:'gerund or infinitive,gerund infinitive,gerunds and infinitives,gerund and infinitive',gerund:'gerund,gerunds',infinitive:'infinitive,infinitives',obligation:'must have to,must and have to,must or have to,zorunluluk',musthave:'have to,must',mustnt:'mustnt,dont have to',should:'should,ought to,tavsiye',cancould:'can,could,can could',ability:'modals,modal verbs,kipler,modal',possibility:'may might,might,may',deduction:'must have been,cant have,deduction',tags:'question tags,tag questions,soru ekleri',havegot:'have got,has got',thereis:'there is there are,there is,there are,there is and there are',saytell:'say tell,say and tell,say or tell',makedo:'make do,make and do,make or do',sincefor:'since for,since and for,for and since,for or since',alreadyyet:'already yet,yet and already,already and yet,just already yet',tooenough:'too enough,too and enough',goodwell:'good well,good and well',adverbs:'adverbs,zarflar,zarf,adverb',plurals:'plural nouns,plurals,cogul isimler,countable and uncountable,countable uncountable,sayilabilen sayilamayan',subjobj:'pronouns,zamirler,object pronouns',possess:'possessive adjectives,possessive pronouns,iyelik',qwords:'wh questions,question words,soru kelimeleri,soru sozcukleri','be-0':'verb to be,to be,am is are',participles:'participles,ortaclar',nounclause:'noun clauses,isim cumlecikleri',havedone:'causative,causatives,ettirgen,have something done',inversion:'inversion,devrik yapi',advcleft:'cleft sentences,cleft sentence',linkers:'linking words,linkers,baglaclar,connectors',although:'although',despite:'despite,in spite of',edingadj:'ed ing adjectives,ed and ing adjectives,bored boring',agreement:'subject verb agreement,ozne fiil uyumu',exclaim:'exclamations',irregular:'irregular verbs,duzensiz fiiller',stative:'stative verbs,state verbs,durum fiilleri',wordorder:'word order,soz dizimi,cumle dizimi',sodoi:'so do i,neither do i',quantifiers:'quantifiers',requests:'imperatives,emir cumleleri,rica',demonst:'this that these those',reflexive:'reflexive pronouns,donuslu zamirler',subjunctive:'subjunctive',ellipsis:'ellipsis',futperfs:'future perfect',futcont:'future continuous',correlative:'either or,neither nor,both and'};
const TOOSHORT=new Set('can could must may might should will would one who which that you they place time cause purpose manner condition all most none each every both some any no many much few little too enough very good well quick quickly say tell speak talk make do let get whole half since ago yet still just already as like for to so prefer advice yetenek yasak tercih tavsiye olasilik amac zarflar edatlar dilek sicaklik suggestion requests permission habits criticism'.split(' '));
function index(units){const out=[],seen=new Set();for(const u of units){if(u.track)continue;for(const t of u.topics){if(t.test||seen.has(t.id))continue;seen.add(t.id);const ph=new Set((ALIAS[t.id]||'').split(',').filter(Boolean).map(x=>norm(x).trim()));for(const s of [t.title,t.tr||'']){const full=norm(s).trim();if(full)ph.add(full);const head=norm(s.split(/[:(]/)[0]).trim();if(head.length>3&&!TOOSHORT.has(head)&&/ /.test(head))ph.add(head);}out.push({u,t,ph:[...ph].filter(p=>p.length>1)});}}return out;}
const bare=s=>s.replace(/ (?:and|or|ve|ile|veya|ya da|vs|versus) (?=\S)/g,' ');
function findTopics(ix,text){for(const s of [bare(text)])for(const {t,u,p} of ix.flatMap(x=>x.ph.map(p=>({...x,p:bare(' '+p+' ').trim(),o:p}))).filter(x=>x.p!==x.o&&/ /.test(x.p)&&!/^(either|neither|both) /.test(x.o)).sort((a,b)=>b.p.length-a.p.length))if(s.includes(' '+p+' '))return [{t,u,p,i:0}];
 let s=text;const hits=[];const all=ix.flatMap(x=>x.ph.map(p=>({x,p}))).sort((a,b)=>b.p.length-a.p.length||(ALIAS[b.x.t.id]?1:0)-(ALIAS[a.x.t.id]?1:0));for(const {x,p} of all){const i=s.indexOf(' '+p+' ');if(i<0)continue;const j=s.indexOf(' '+p+' ',i);if(TOOSHORT.has(p)&&!/ (vs|difference|fark\w*|arasindaki|grammar|modal|nasil kullan\w*|use|explain|anlat\w*|teach\w*|ogret\w*|konusu\w*) /.test(text))continue;hits.push({t:x.t,u:x.u,p,i:j});s=s.slice(0,j+1)+'#'.repeat(p.length)+s.slice(j+1+p.length);if(hits.length>3)break;}return hits.sort((a,b)=>a.i-b.i);}

/* ---- Cümle denetimi: Türkçe konuşanların sık yaptığı hatalar ---- */
const V2='went|saw|did|came|ate|took|bought|made|said|got|had|wrote|gave|found|knew|thought|told|left|met|ran|spoke|slept|drank|broke|brought|began|forgot|lost|paid|sold|sent|sat|won|wanted|liked|played|worked|watched|visited|studied|finished|called|asked|needed|lived|talked|walked|helped|opened|started|cooked|cleaned|stayed|arrived';
const AGO='yesterday|ago|last (?:week|month|year|night|summer|winter|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|in (?:19|20)\\d\\d';
const C=[
 [/\b(suggest(?:s|ed)?|recommend(?:s|ed)?) (me|him|her|us|them|you) to (\w+)/i,m=>m.replace(/\b(suggest\w*|recommend\w*) (me|him|her|us|them|you) to/i,(_,v,p)=>v+' that '+({me:'I',him:'he',her:'she',us:'we',them:'they',you:'you'})[p.toLowerCase()]),'"Suggest" kişi + to almaz: suggest that I go / suggest going.','"Suggest" doesn\'t take person + to: suggest that I go / suggest going.','reportverbs'],
 [/\b(am|is|are|was|were) agree\b/i,m=>m.replace(/\b(?:am|are) agree/i,'agree').replace(/\bis agree/i,'agrees').replace(/\b(?:was|were) agree/i,'agreed'),'"Agree" fiildir, önüne be almaz.','"Agree" is a verb; don\'t use be before it.','stative'],
 [/\b(he|she|it) don'?t\b/i,m=>m.replace(/don'?t/i,"doesn't"),'He / she / it ile doesn\'t kullanılır.','Use doesn\'t with he / she / it.','ps'],
 [/\b(he|she|it) (go|like|want|work|play|live|need|know|think|have|eat|drink|get|watch|study|speak|read|write|make|take|come|love|hate)\b(?! to be)/i,m=>m.replace(/\b(he|she|it) (\w+)/i,(_,p,v)=>p+' '+third(v)),'Geniş zamanda he / she / it ile fiil -s alır.','In the Present Simple, the verb takes -s with he / she / it.','ps',/\b(does|did|do|can|could|will|would|should|must|may|might|let|make|makes|made|suggest\w*|recommend\w*|insist\w*|demand\w*|if only|(?:essential|important|vital|necessary) that)\b|\b(?:is|was|were|are) (?:he or she|he|she|it) like\b/i],
 [new RegExp("\\b(didn'?t|did not) ("+V2+')\\b','i'),null,'didn\'t sonrasında fiil yalın (V1) olur: didn\'t go.','After didn\'t use the base form: didn\'t go.','pasts',/\b(had|did)\b.*\b(had|did)\b/i],
 [new RegExp("\\b(did) (I|you|he|she|it|we|they) ("+V2.replace('did|','')+')\\b','i'),null,'Did ile kurulan soruda fiil yalın (V1) olur: Did you go?','In a question with did, use the base form: Did you go?','pasts'],
 [/\b(can|could|must|should|may|might|will|would) to (\w+)/i,m=>m.replace(/\b(can|could|must|should|may|might|will|would) to /i,'$1 '),'Modal fiilden sonra to gelmez.','Don\'t use to after a modal verb.','cancould'],
 [/\bdiscuss(es|ed|ing)? about\b/i,m=>m.replace(/ about/i,''),'"Discuss" doğrudan nesne alır; about gerekmez.','"Discuss" takes a direct object; no about.','prepositions'],
 [/\bexplain(s|ed)? (me|him|her|us|them) (?!to\b)/i,null,'"Explain" kişiyle to alır: explain it to me.','"Explain" needs to before a person: explain it to me.','prepositions'],
 [/\bsa(?:y|ys|id) (me|him|her|us|them)\b/i,m=>m.replace(/\bsaid (me|him|her|us|them)/i,'told $1').replace(/\bsays (me|him|her|us|them)/i,'tells $1').replace(/\bsay (me|him|her|us|them)/i,'tell $1'),'Kişi söylenince tell kullanılır: told me.','Use tell with a person: told me.','saytell'],
 [/\bmarried with\b/i,m=>m.replace(/married with/i,'married to'),'married to denir.','We say married to.','prepositions'],
 [/\bdepend(s|ed)? (of|to|from)\b/i,m=>m.replace(/(depend\w*) (?:of|to|from)/i,'$1 on'),'depend on denir.','We say depend on.','prepositions'],
 [/\binterested (?:about|for|with|on)\b/i,m=>m.replace(/interested \w+/i,'interested in'),'interested in denir.','We say interested in.','edingadj'],
 [/\bgood in (?=\w+ing\b|english|math|maths|football|sport)/i,m=>m.replace(/good in/i,'good at'),'good at denir.','We say good at.','prepositions'],
 [/\blisten(s|ed|ing)? (?!to\b|carefully|again|and|,|\.|!|\?|for\b|closely|when|while|in\b)(\w+)/i,m=>m.replace(/\b(listen(?:s|ed|ing)?) /i,'$1 to '),'"Listen" nesneden önce to alır.','"Listen" needs to before an object.','prepositions'],
 [/\b(go|goes|went|going|come|came|get|got) to home\b/i,m=>m.replace(/ to home/i,' home'),'home yön bildirirken to almaz.','Don\'t use to before home.','preps2'],
 [/\bmore (better|worse|easier|bigger|faster|cheaper|taller|older|younger|happier|smaller|stronger|nicer|colder|hotter)\b/i,m=>m.replace(/more (\w+(?:er|worse))/i,'$1').replace(/more worse/i,'worse'),'Karşılaştırma bir kez yapılır: better, easier.','Use only one comparative form: better, easier.','comparatives'],
 [/\b(informations|advices|homeworks|furnitures|equipments|luggages|knowledges|breads)\b/i,m=>/\b(many|few|two|three|an?)\b/i.test(m)?m:m.replace(/\b(informations|advices|homeworks|furnitures|equipments|luggages|knowledges|breads)\b/i,x=>x.slice(0,-1)),'Bu isim sayılamaz, çoğul eki almaz.','This noun is uncountable; it has no plural -s.','plurals'],
 [/\bpeople is\b/i,m=>m.replace(/people is/i,'people are'),'people çoğuldur.','People is plural.','agreement'],
 [/\b(everybody|everyone|somebody|someone|nobody|anybody) (are|were|have)\b/i,m=>m.replace(/(\w+body|\w+one) (are|were|have)/i,(_,a,b)=>a+' '+({are:'is',were:'was',have:'has'})[b.toLowerCase()]),'Everybody / someone gibi sözcükler tekil fiil alır.','Words like everybody and someone take a singular verb.','agreement',/\b(do|did|does|can|could|will|would|should|must|may|might|let) (?:every|some|no|any)(?:body|one)\b/i],
 [new RegExp("\\b(have|has|'ve|'s) (?:never |ever |just |already )?(?:been|gone|seen|visited|bought|done|finished|met|eaten|made|lost|taken|written|started|played|watched|left|come|arrived)\\b[^.?!]*\\b("+AGO+')\\b','i'),null,'Bitmiş zaman (yesterday, ago, last…) ile Past Simple kullanılır, Present Perfect kullanılmaz.','With a finished time (yesterday, ago, last…) use the Past Simple, not the Present Perfect.','pp',/\b(since|should|would|could|might|must|may|will|can'?t|\w+n't|had|to have|having)\b/i],
 [/\bwhen have (you|they|we|i)\b|\bwhen has (he|she|it)\b/i,null,'When ile Past Simple sorulur: When did you…?','Ask with the Past Simple after when: When did you…?','pp',/\bsince when\b/i],
 [/\bsince (one|two|three|four|five|six|seven|eight|nine|ten|\d{1,2}|a|many|several) (minutes?|hours?|days?|weeks?|months?|years?)\b(?! ago)/i,m=>m.replace(/\bsince /i,'for '),'Süre için for, başlangıç noktası için since kullanılır.','Use for with a period and since with a starting point.','sincefor'],
 [/\bif (i|you|he|she|it|we|they) will\b/i,m=>m.replace(/\b(if) (\w+) will (\w+)/i,(_,i,p,v)=>i+' '+p+' '+(/^(he|she|it)$/i.test(p)?v==='be'?'is':third(v):v==='be'?(/^i$/i.test(p)?'am':'are'):v)),'If cümleciğinde will yerine geniş zaman kullanılır.','Use the Present Simple, not will, in the if-clause.','firstcond'],
 [/\bif (i|you|he|she|it|we|they) would\b(?! like| rather)/i,null,'If cümleciğinde would yerine Past Simple kullanılır: If I had…','Use the Past Simple, not would, in the if-clause: If I had…','secondcond'],
 [/\b(enjoy|enjoys|enjoyed|finish|finished|avoid|avoids|avoided|mind|minds|keep|keeps|kept) to (\w+)/i,m=>m.replace(/ to (\w+)/i,(_,v)=>' '+ing(v)),'Bu fiilden sonra V-ing gelir.','This verb is followed by V-ing.','gerund',/\bkept? to the\b/i],
 [/\b(want|wants|wanted|decide|decided|hope|hopes|plan|plans|promise|promised) (?!during|evening|morning|something|nothing|anything|everything|king|string|wedding|building)(\w+ing)\b/i,null,'Bu fiilden sonra to + V1 gelir.','This verb is followed by to + base verb.','infinitive'],
 [/\blooking? forward to (?!\w+ing\b|the\b|a\b|my\b|your\b|our\b|his\b|her\b|their\b|it\b|this\b|that\b|seeing)(meet|see|hear|go|visit|come|work|be|have|get|start|read|play)\b/i,m=>m.replace(/forward to (\w+)/i,(_,v)=>'forward to '+ing(v)),'look forward to sonrasında V-ing gelir.','Use V-ing after look forward to.','gerforms'],
 [/\b(i|he|she|it|we|you|they) (am|is|are) (go|come|work|play|live|eat|watch|study|read|write|like|want|need|know|sleep|speak|cook|do)\b/i,null,'be + V1 olmaz: ya geniş zaman (I go) ya da şimdiki zaman (I am going).','Don\'t use be + base verb: I go or I am going.','pc'],
 [/\b(i|we|you|they|he|she) (go|goes|come|work|works|eat|eats|sleep|play|plays|watch|run|study|read|write) (now|at the moment|right now)\b/i,null,'Şu anda olan eylem için şimdiki zaman kullanılır: I am working now.','For an action happening now use the Present Continuous: I am working now.','present'],
 [/\b(i|we|you|they|he|she|it) (go|goes|come|comes|see|sees|eat|eats|buy|buys|play|plays|watch|watches|work|works|meet|meets|visit|visits|make|makes|take|takes|have|has|am|is|are)\b(?! (?:been|gone|to)\b)[^.?!,]*\b(?:yesterday|ago|last (?:week|month|year|night|summer|winter))\b/i,null,'Bitmiş zaman ifadesiyle Past Simple kullanılır: I went home yesterday.','Use the Past Simple with a finished time: I went home yesterday.','pasts',/\b(since|who|which|that|did|should|could|would|if|when|told|said|have \w+ed|has \w+ed|ago when)\b/i],
 [/\b(i|we|you|they|he|she) (?:go|goes|come|comes) (?:to )?(?:\w+ )?(?:yesterday|last (?:week|month|year|night))\b/i,null,'Bitmiş zaman ifadesiyle Past Simple kullanılır: I went home yesterday.','Use the Past Simple with a finished time: I went home yesterday.','pasts',/\bdid\b/i],
 [/\bthere is (many|several|two|three|four|five|a lot of \w+s|some \w+s)\b/i,m=>m.replace(/there is/i,'there are'),'Çoğul isimle there are kullanılır.','Use there are with a plural noun.','thereis'],
 [/\bone of (the|my|your|his|her|our|their) (?:(?:best|most \w+|biggest|worst|oldest|favourite|favorite|good|close) )?(friend|teacher|student|city|book|film|movie|game|player|country|reason|problem|thing|place|song|person|day)\b/i,null,'one of the… sonrasında çoğul isim gelir: one of my friends.','Use a plural noun after one of the…: one of my friends.','allboth'],
 [/\b(make|makes|made|making) (?:my |his |her |our |your |their |the )?homework\b/i,m=>m.replace(/\b(makes|made|making|make)/i,x=>({make:'do',makes:'does',made:'did',making:'doing'})[x.toLowerCase()]),'do homework denir.','We say do homework.','makedo'],
 [/\b(do|did|doing) (?:a )?(mistake|mistakes|decision|phone call|noise)\b/i,m=>m.replace(/\b(doing|did|do)\b/i,x=>({do:'make',did:'made',doing:'making'})[x.toLowerCase()]),'make a mistake / decision denir.','We say make a mistake / decision.','makedo'],
 [/\bi born\b|\b(he|she) born\b/i,m=>m.replace(/\b(i|he|she) born/i,'$1 was born'),'was born denir.','We say was born.','passive'],
 [/\ba (apple|orange|egg|umbrella|hour|idea|elephant|animal|engineer|actor|old|easy|interesting|english|important|honest|ice|island|uncle|aunt|artist|exam)\b/i,m=>m.replace(/\ba (apple|orange|egg|umbrella|hour|idea|elephant|animal|engineer|actor|old|easy|interesting|english|important|honest|ice|island|uncle|aunt|artist|exam)\b/i,(x,w)=>(x[0]==='A'?'An ':'an ')+w),'Ünlü sesle başlayan sözcükten önce an kullanılır.','Use an before a vowel sound.','aan'],
 [/\ban (university|uniform|european|useful|user|book|car|dog|cat|house|one|teacher|doctor|student|friend)\b/i,m=>m.replace(/\ban /i,'a '),'Ünsüz sesle başlayan sözcükten önce a kullanılır (university = /ju/).','Use a before a consonant sound (university = /ju/).','aan'],
 [/\b(?:am|is|are) (boring|tiring|exciting|interesting) (?:in|of|about|with)\b/i,null,'Kişinin duygusu için -ed: I am bored / interested.','Use -ed for how a person feels: I am bored / interested.','edingadj'],
 [/\b(although|though|even though)\b[^.?!]*, but\b/i,m=>m.replace(/, but\b/i,','),'Although ile but aynı cümlede kullanılmaz.','Don\'t use although and but together.','although'],
 [/\bdespite of\b/i,m=>m.replace(/despite of/i,'despite'),'despite, of almaz; in spite of denir.','Say despite or in spite of, never despite of.','despite'],
 [/\bwould like (?!to\b|a\b|an\b|the\b|some\b|my\b|you\b|it\b|this\b|that\b)(go|see|have|eat|drink|visit|learn|be|buy|know|\w+ing)\b/i,null,'would like sonrasında to + V1 gelir.','Use to + base verb after would like.','infinitive'],
 [/\b(very) (delicious|enormous|excellent|perfect|terrible|amazing|freezing|exhausted)\b/i,m=>m.replace(/very/i,'really'),'Bu sıfat zaten çok güçlüdür; very yerine really / absolutely kullan.','This adjective is already strong; use really / absolutely.','tooenough'],
 [/\b(better|bigger|older|younger|taller|faster|easier|cheaper|worse|smaller) from\b|\bmore \w+ from\b/i,m=>m.replace(/ from\b/i,' than'),'Karşılaştırmada than kullanılır.','Use than in comparisons.','comparatives',/\bfrom (?:here|there|home)\b/i]
];
const third=v=>v==='have'?'has':/(?:ch|sh|s|x|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s';
function ing(v){const w=v.toLowerCase();if(/ie$/.test(w))return w.slice(0,-2)+'ying';if(/[^eo]e$/.test(w)&&w!=='be')return w.slice(0,-1)+'ing';if(/^(get|run|swim|sit|stop|put|shop|plan|cut|win|chat|begin)$/.test(w))return w+w.slice(-1)+'ing';return w+'ing';}
const base={went:'go',saw:'see',did:'do',came:'come',ate:'eat',took:'take',bought:'buy',made:'make',said:'say',got:'get',had:'have',wrote:'write',gave:'give',found:'find',knew:'know',thought:'think',told:'tell',left:'leave',met:'meet',ran:'run',spoke:'speak',slept:'sleep',drank:'drink',broke:'break',brought:'bring',began:'begin',forgot:'forget',lost:'lose',paid:'pay',sold:'sell',sent:'send',sat:'sit',won:'win',liked:'like',lived:'live',studied:'study',arrived:'arrive'};
const toBase=v=>base[v.toLowerCase()]||v.toLowerCase().replace(/ed$/,'');
/** Cümledeki bilinen hatalar: [{why:[tr,en],topic}] ve düzeltilmiş hâli (emin olunursa) */
function check(sentence,ix=[]){
 const s=sentence.replace(/[’`]/g,"'").trim(),found=[];let fixed=s,sure=true;
 for(const [re,fix,tr,en,topic,not] of C){if(!re.test(s)||(not&&not.test(s)))continue;found.push({why:{tr,en},topic});const b=re.source.startsWith("\\b(didn'?t")?x=>x.replace(re,(m,a,v)=>a+' '+toBase(v)):re.source.startsWith('\\b(did) ')?x=>x.replace(re,(m,a,p,v)=>a+' '+p+' '+toBase(v)):fix;if(b)fixed=b(fixed);else sure=false;}
 const key=norm(s);let known=null;for(const {t} of ix){for(const [w,r] of t.mist||[])if(norm(w.replace(/\([^)]*\)/g,''))===key){known={r,t};break;}if(known)break;}
 const good=!known&&!found.length&&ix.some(({t})=>(t.ex||[]).some(([e])=>e.split(/ — |(?<=[.?!]) /).some(x=>norm(x)===key)));
 return {found,fixed:found.length&&sure&&fixed!==s?fixed:null,known,good};
}
const quoted=raw=>{const m=raw.match(/["“”«»]([^"“”«»]{4,300})["“”«»]/)||raw.match(/(?:^|\s)'([^']{6,}(?:'\w[^']*)*)'(?=\s|$|[.?!])/);return m?m[1].trim():null;};

/* ---- Konu sözcükleri (Türkçe istek, İngilizce soru bankası) ---- */
const THEME={travel:'tatil,seyahat,gezi,holiday,holidays,travel,travelling,vacation',food:'yemek,yiyecek,yiyecekler,food,cooking,mutfak,restaurant,restoran',school:'okul,school,education,egitim',family:'aile,family',friend:'arkadas,arkadaslik,friend,friends,friendship',weather:'hava,hava durumu,weather,seasons,mevsimler',animal:'hayvan,hayvanlar,animals,pets,evcil hayvan',sport:'spor,sports,sport,football,futbol',music:'muzik,music,songs',film:'film,filmler,sinema,movies,films,cinema',technology:'teknoloji,technology,internet,phones,telefon,telefonlar,social media,sosyal medya',health:'saglik,health,healthy life,hastalik',job:'is,meslek,meslekler,jobs,job,work,career',environment:'cevre,environment,nature,doga,climate,iklim',shopping:'alisveris,shopping,clothes,kiyafet,kiyafetler,giysiler',hobby:'hobi,hobiler,hobbies,hobby,free time,bos zaman',house:'ev,evim,home,house,rooms',money:'para,money',book:'kitap,kitaplar,books',dream:'ruya,ruyalar,hayal,hayaller,dreams,future plans,gelecek planlari',city:'sehir,sehirler,city,cities,town',feeling:'duygu,duygular,feelings,emotions',daily:'gunluk rutin,daily routine,daily routines,gunluk yasam',culture:'kultur,culture,festival,bayram,traditions',space:'uzay,space',birthday:'dogum gunu,birthday,birthdays,party',transport:'ulasim,transport,araclar,vehicles',body:'vucut,body',colour:'renk,renkler,colours,colors',number:'sayilar,numbers'};
const WORD={travel:/travel|holiday|\btrips?\b|tourist|hotel|airport/i,food:/\bfood|\beat|\bcook|\bmeal|restaurant|breakfast|dinner/i,school:/school|lesson|teacher|classroom|homework/i,family:/famil|mother|father|parent|brother|sister|grand/i,friend:/friend/i,weather:/weather|rain|snow|sunny|season|winter|summer/i,animal:/animal|pet\b|pets\b|dog|cat\b/i,sport:/sport|football|team|exercise|play tennis/i,music:/music|song|concert/i,film:/film|movie|cinema|actor/i,technology:/technolog|phone|internet|online|app\b|computer|social media/i,health:/health|doctor|ill\b|sleep|stress/i,job:/\bjobs?\b|\bwork\b|career|boss/i,environment:/environment|nature|climate|pollution|recycl|planet/i,shopping:/shop|clothes|wear|buy/i,hobby:/hobb|free time|weekend/i,house:/\bhome\b|house|room\b/i,money:/money|expensive|spend|save/i,book:/\bbooks?\b|novel|library|story/i,dream:/dream|future|goal/i,city:/\bcit(y|ies)\b|\btown\b|street/i,feeling:/feel|happy|sad\b|angry|afraid/i,daily:/morning|every day|usually|get up|routine/i,culture:/cultur|festival|tradition|celebrat/i,space:/space|planet|moon|star/i,birthday:/birthday|party|gift|present for/i,transport:/transport|\bbus\b|\bcar\b|train|bike/i,body:/\bbody\b|head|hand|hair|eyes/i,colour:/colou?r/i,number:/number|how many|how old/i};
const themeOf=t=>{let best=null,n=0;for(const [k,v] of Object.entries(THEME))for(const w of v.split(','))for(const e of ['','lar','ler','la','le','da','de','i','u'])if(t.includes(' '+w+e+' ')&&w.length>n&&(w.length>3||/^(ev|is)$/.test(w)&&/ (hakkinda|konulu|konusunda|konusu) /.test(t))){best=k;n=w.length;}return best;};
const themeName=(k,tr)=>tr?THEME[k].split(',')[0]:k==='job'?'jobs':k==='daily'?'daily routines':k==='feeling'?'feelings':k;

const THEMED=new Set(['chatcircle','thinkpair','opinionline','roleplay','findsomeone','infogap','wordmap','describedraw','hotseat','postcard','picturestory','riddle','breakout','jigsaw']);

/* ---- Yanıtlar ---- */
function create(lib){
 const ix=index(lib.units),topic=id=>ix.find(x=>x.t.id===id)?.t,sheetFor=t=>(lib.sheets?.TOPICS||[]).find(x=>(x.site||[]).includes(t.id))||(lib.sheets?.TOPICS||[]).find(x=>x.id===t.id&&x.S)||null;
 const L=(tr,en)=>q=>q.lang==='tr'?tr:en,lvName=i=>LV[i];
 const sheetLink=(t,q)=>{const s=sheetFor(t);if(!s||!lib.sheets)return null;return [q.lang==='tr'?'🧩 Çalışma kâğıdı':'🧩 Worksheet','#worksheets/'+lib.sheets.makeCode([s.id],[['rule'],['gap',8],['mc',6],['order',5],['speak',8]],q.seed||'00001')];};
 const links=(t,q)=>({k:'links',l:[[q.lang==='tr'?'📖 Dersin tamamı':'📖 Full lesson','#t-'+t.id],[q.lang==='tr'?'🎯 Alıştırma':'🎯 Practice','#q-bank:'+t.id],sheetLink(t,q)].filter(Boolean)});
 const steps3=(a,q)=>q.lang==='tr'?a.T:a.E,aName=(a,q)=>q.lang==='tr'?a.tr+' ('+a.en+')':a.en;
 const cards=(a,q,n)=>[{k:'h',t:(n?n+'. ':'')+aName(a,q)+' · '+a.min+(q.lang==='tr'?' dk · ':' min · ')+a.lv},{k:'ol',l:steps3(a,q)},{k:'ex',l:[[a.x]]}];
 function pick(q,want,n,opt={}){
  const lv=q.level??(want.tags?.includes('kids')?1:null),used=opt.used||[];return ACT.map((a,i)=>{let s=0;if(used.includes(a.id))s-=50;if(lv!=null)s+=lv>=a.from&&lv<=a.to?4:-8*Math.min(Math.abs(lv-a.from),Math.abs(lv-a.to));for(const k of want.skills||[])s+=a.skills[0]===k?6:a.skills.includes(k)?4:-3;for(const g of want.tags||[])s+=a.tags.includes(g)?5:-4;if(q.theme)s+=THEMED.has(a.id)?3:0;if(want.tags?.includes(a.tags[1])||want.tags?.includes(a.tags[0]))s+=1;if(q.min&&opt.fit!==false)s+=a.min<=q.min?1-Math.abs(q.min-a.min)/30:-6;return [s-i/1000,a];}).sort((x,y)=>y[0]-x[0]).slice(0,n).map(x=>x[1]);}
 function explain(t,q,short){
  const s=sheetFor(t),b=[{k:'h',t:q.lang==='tr'?t.title+(t.tr&&t.tr!==t.title?' – '+t.tr:''):t.title}];
  if(q.lang==='tr')b.push({k:'ul',l:(t.rules||[]).slice(0,short?3:5),html:true});else if(s?.R)b.push({k:'ul',l:s.R.slice(0,3)});else if(!(t.form||[]).length)b.push({k:'p',t:'The rules in this lesson are written in Turkish; here are the key examples.'});
  if((t.form||[]).length)b.push({k:'form',l:t.form.slice(0,short?2:4)});
  b.push({k:'ex',l:(t.ex||[]).slice(0,short?2:4).map(e=>q.lang==='tr'?e:[e[0]])});
  if((t.mist||[]).length)b.push({k:'bad',l:t.mist.slice(0,short?2:3)});return b;}
 const A={
  hello:q=>({b:[{k:'p',t:L('Merhaba! Ben sitenin ELT danışmanıyım. Dil bilgisi, etkinlik, ders planı, konuşma soruları, sınıf yönetimi ve cümle denetimi konusunda yardımcı olurum.','Hello! I am the ELT advisor of this site. I can help with grammar, activities, lesson plans, speaking questions, classroom management and checking sentences.')(q)}],c:START[q.lang]}),
  thanks:q=>({b:[{k:'p',t:L('Rica ederim. Başka bir sorun olursa yaz.','You are welcome. Ask me anything else.')(q)}]}),
  check(q){const s=q.sentence,r=check(s,ix),tr=q.lang==='tr',b=[];
   if(r.known){b.push({k:'p',t:tr?'Bu cümle yanlış.':'This sentence is not correct.'},{k:'bad',l:[[s,r.known.r]]});b.push(links(r.known.t,q));}
   else if(r.found.length){b.push({k:'p',t:tr?'Bu cümlede hata var.':'There is a mistake in this sentence.'});if(r.fixed)b.push({k:'bad',l:[[s,r.fixed]]});b.push({k:'ul',l:r.found.map(f=>f.why[q.lang])});const t=topic(r.found[0].topic);if(t)b.push(links(t,q));}
   else if(r.good)b.push({k:'p',t:tr?'Evet, doğru. Bu cümle sitedeki derslerin örneklerinden biri.':'Yes, it is correct. This sentence is one of the examples in our lessons.'});
   else b.push({k:'p',t:tr?'Bildiğim sık hatalardan birini bulamadım. Bu, cümlenin kesin doğru olduğu anlamına gelmez; yalnız sık yapılan hataları tanırım.':'I could not find any of the common mistakes I know. That does not prove the sentence is correct; I only recognise frequent mistakes.'},{k:'ul',l:tr?['Özne ile fiil uyuyor mu? (she goes, they go)','Zaman ifadesi fiille uyuyor mu? (yesterday → went)','Fiilden sonra doğru yapı var mı? (enjoy doing, want to do)','Edat doğru mu? (depend on, interested in)']:['Do the subject and verb agree? (she goes, they go)','Does the tense match the time word? (yesterday → went)','Is the pattern after the verb right? (enjoy doing, want to do)','Is the preposition right? (depend on, interested in)']});
   return {b};},
  explain(q){const [t]=q.topics,b=[...explain(t,q),links(t,q)];return {b,c:q.lang==='tr'?['Bunu nasıl öğretirim?','Bu konu için etkinlik öner','Bu konu için 40 dakikalık ders planı']:['How do I teach this?','Suggest an activity for this topic','40-minute lesson plan for this topic']};},
  compare(q){const [x,y]=q.topics,all=ix.filter(z=>{const n=norm(z.t.title);return / vs /.test(n)&&n.includes(norm(x.title.split(/[:(]/)[0]))&&n.includes(norm(y.title.split(/[:(]/)[0]));});all.sort((a,b)=>a.t.title.length-b.t.title.length);
   if(all.length){const t=all[0].t;return {...A.explain({...q,topics:[t]}),topics:[t.id]};}return {b:[...explain(x,q,true),...explain(y,q,true),{k:'links',l:[[x.title,'#t-'+x.id],[y.title,'#t-'+y.id]]}]};},
  teach(q){const t=q.topics[0],tr=q.lang==='tr',ex=(t.ex||[]).map(e=>e[0]),free=pick(q,{skills:['grammar','speaking']},1,{used:['guidedisc'],fit:false})[0],m=(t.mist||[])[0];
   return {b:[{k:'h',t:(tr?'Nasıl öğretirim? ':'How to teach: ')+t.title},{k:'ol',l:[tr?'Kuralı söylemeden iki örnek yaz ve farkı sor: '+ex.slice(0,2).join(' / '):'Write two examples without the rule and ask what they notice: '+ex.slice(0,2).join(' / '),tr?'Anlamı kısa sorularla denetle; "Anladınız mı?" diye sorma.':'Check the meaning with short questions; don\'t ask "Do you understand?".',(tr?'Kalıbı tahtaya yaz: ':'Put the form on the board: ')+((t.form||[])[0]?t.form[0].slice(0,2).join(' = '):t.title),m?(tr?'Sık hatayı önceden göster: ':'Show the typical mistake early: ')+'✗ '+m[0]+' → ✓ '+m[1]:tr?'Örnekleri öğrencilerin kendi yaşamına çevir.':'Turn the examples into sentences about the students.',tr?'Önce yönlendirilmiş alıştırma (sitedeki alıştırma ya da çalışma kâğıdı), sonra serbest konuşma.':'First controlled practice (the site quiz or a worksheet), then free speaking.']},...cards(free,q),links(t,q)],used:[free.id],c:tr?['Bu konu için 40 dakikalık ders planı','Başka etkinlik']:['40-minute lesson plan for this topic','Another activity']};},
  activity(q){const tr=q.lang==='tr',t=q.topics[0],want={skills:q.skills.length?q.skills:t?['grammar']:q.theme?['speaking']:[],tags:q.tags},named=!q.more&&ACT.find(a=>q.text.includes(norm(a.en))||q.text.includes(norm(a.tr))),n=named?1:q.one?1:2;
   const l=named?[named]:pick(q,want,n,{used:q.used}),b=[];const head=[q.level!=null&&lvName(q.level),q.min&&q.min+(tr?' dk':' min'),t&&t.title,q.theme&&themeName(q.theme,tr)].filter(Boolean).join(' · ');if(head)b.push({k:'p',t:head});l.forEach((a,i)=>b.push(...cards(a,q,l.length>1?i+1:0)));
   if(t&&(t.ex||[]).length)b.push({k:'h',t:tr?'Bu konuyla kullanabileceğin cümleler':'Sentences you can use for this topic'},{k:'ex',l:t.ex.slice(0,3).map(e=>[e[0]])});
   if(q.theme){const qs=questions(q,4);if(qs.length)b.push({k:'h',t:tr?'Bu konuyla kullanabileceğin sorular':'Questions you can use for this topic'},{k:'ul',l:qs});}
   if(q.size>=25&&!q.tags.includes('big'))b.push({k:'p',t:tr?'Kalabalık sınıfta sabit ikililer kur ve yanıtları parmakla ya da kartla topla.':'In a large class, use fixed pairs and collect answers with fingers or cards.'});
   return {b,used:l.map(a=>a.id),c:tr?['Başka etkinlik',...(t?['Bu konu için 40 dakikalık ders planı']:['Sessiz bir etkinlik öner','Hareketli bir etkinlik öner'])]:['Another activity',...(t?['40-minute lesson plan for this topic']:['Suggest a quiet activity','Suggest an activity with movement'])]};},
  questions(q){const l=questions(q,10),tr=q.lang==='tr',t=q.topics[0];if(!l.length)return A.unknown(q);return {b:[{k:'h',t:(tr?'Konuşma soruları':'Speaking questions')+[t?.title,q.theme&&themeName(q.theme,tr),q.level!=null&&lvName(q.level)].filter(Boolean).map(x=>' · '+x).join('')},{k:'ol',l},{k:'links',l:[[tr?'🎤 Speak bölümü':'🎤 Speak section','#speak']]}],asked:l,c:tr?['Başka sorular','Bunlarla bir etkinlik öner']:['More questions','Suggest an activity with these']};},
  words(q){const tr=q.lang==='tr',re=WORD[q.theme],lv=q.level;const s=(lib.vocab||[]).filter(x=>re.test(x.title)).sort((a,b)=>lv==null?0:Math.abs(LV.indexOf(a.level)-lv)-Math.abs(LV.indexOf(b.level)-lv))[0];if(!s)return A.unknown(q);const w=s.words.slice(0,14);return {b:[{k:'h',t:s.title+' · '+s.level},{k:'ex',l:w.map(x=>[x[0],x[1]])},{k:'links',l:[[tr?'📚 Kelime bölümü':'📚 Vocabulary','#vocab']]}],c:tr?['Kelime etkinliği öner','Kelimeleri nasıl öğretirim?']:['Suggest a vocabulary activity','How do I teach vocabulary?']};},
  elt(q){const e=q.elt,l=q.lang==='tr'?e.T:e.E,b=[{k:'h',t:q.lang==='tr'?e.tr:e.en},{k:'p',t:l[0]},{k:'ul',l:l.slice(1)}],tag={shy:'shy',bigclass:'big',young:'kids',lgs:'exam',ydt:'exam'}[e.id],sk={vocabteach:'vocabulary',readingteach:'reading',listeningteach:'listening',speakingteach:'speaking',writingteach:'writing',pronteach:'pronunciation',tbl:'speaking'}[e.id];let used;
   if(tag||sk){const a=pick(q,{skills:sk?[sk]:[],tags:tag?[tag]:[]},1,{used:q.used,fit:false})[0];b.push(...cards(a,q));used=[a.id];}
   if(e.id==='lgs')b.push({k:'links',l:[['LGS','#lgs']]});return {b,used,c:used?(q.lang==='tr'?['Başka etkinlik']:['Another activity']):[]};},
  plan(q){const tr=q.lang==='tr',t=q.topics[0],min=Math.max(20,q.min||40),used=[...q.used],take=(w,max)=>{const a=pick({...q,min:max},w,1,{used})[0];used.push(a.id);return a;},p=x=>Math.max(3,min<40?Math.round(min*x):Math.round(min*x/5)*5);
   const skill=q.skills[0]||(t?'grammar':'speaking'),W=p(.15),I=p(.25),X=p(.2),E=Math.min(5,p(.1)),F=min-W-I-X-E;
   const warm=take({skills:t||q.theme?['speaking']:[],tags:['warmup']},Math.max(W,8)),free=take({skills:skill==='grammar'?['speaking','grammar']:[skill]},F),bye=take({tags:['exit','noprep']},Math.max(5,E));
   const name=t?t.title:q.theme?themeName(q.theme,tr):({speaking:tr?'konuşma':'speaking',reading:tr?'okuma':'reading',writing:tr?'yazma':'writing',listening:tr?'dinleme':'listening',vocabulary:tr?'sözcük':'vocabulary',grammar:tr?'dil bilgisi':'grammar',pronunciation:tr?'sesletim':'pronunciation'})[skill];
   const u=tr?' dk':' min',b=[{k:'h',t:(tr?min+' dakikalık ders planı: ':min+'-minute lesson plan: ')+name+(q.level!=null?' · '+lvName(q.level):'')}];
   b.push({k:'p',t:tr?'Amaç: Öğrenciler ders sonunda '+(t?t.title+' yapısıyla kendileri hakkında en az üç doğru cümle kurar.':name+' konusunda iki dakika konuşur ya da beş cümle yazar.'):'Aim: By the end, students can '+(t?'make at least three correct sentences about themselves with '+t.title+'.':'talk for two minutes or write five sentences about '+name+'.')});
   b.push({k:'h',t:'1. '+(tr?'Isınma':'Warm-up')+' · '+W+u+' · '+aName(warm,q)},{k:'ol',l:steps3(warm,q)});
   b.push({k:'h',t:'2. '+(tr?'Sunuş':'Input')+' · '+I+u});
   if(t)b.push({k:'p',t:tr?'Örnekleri tahtaya yaz, farkı ve kuralı öğrencilere buldur.':'Write the examples on the board and let students find the rule.'},{k:'ex',l:t.ex.slice(0,3).map(e=>[e[0]])},...(t.form?.length?[{k:'form',l:t.form.slice(0,2)}]:[]),...(t.mist?.length?[{k:'bad',l:t.mist.slice(0,1)}]:[]));
   else b.push({k:'ul',l:tr?['Konuyu bir görsel ya da kısa metinle tanıt.','Altı sekiz yararlı sözcük ve üç kalıbı örnek cümleyle ver.','Bir öğrenciyle örnek bir konuşma göster.']:['Introduce the topic with a picture or a short text.','Give six to eight useful words and three phrases in example sentences.','Show a model with one student.']});
   b.push({k:'h',t:'3. '+(tr?'Yönlendirilmiş alıştırma':'Controlled practice')+' · '+X+u},{k:'p',t:t?(tr?'Çalışma kâğıdı ya da sitedeki alıştırma; yanıtlar önce ikili, sonra sınıfça.':'Worksheet or the quiz on this site; check in pairs, then together.'):(tr?'İkililer yeni sözcüklerle dört cümlelik kısa bir diyalog kurar, sonra eş değiştirir.':'Pairs make a four-line dialogue with the new words, then change partners.')});
   b.push({k:'h',t:'4. '+(tr?'Serbest kullanım':'Free use')+' · '+F+u+' · '+aName(free,q)},{k:'ol',l:steps3(free,q)});
   if(q.theme||!t){const qs=questions(q,4);if(qs.length)b.push({k:'ul',l:qs});}
   b.push({k:'h',t:'5. '+(tr?'Kapanış':'Closing')+' · '+E+u+' · '+aName(bye,q)},{k:'ol',l:steps3(bye,q)});
   b.push({k:'p',t:tr?'Süre yetmezse 3. bölümü kısalt, 4. bölümü koru. Erken bitirene: arkadaşı için üç soru yazsın.':'If you run out of time, shorten part 3 and keep part 4. Early finishers write three questions for a friend.'});if(t)b.push(links(t,q));
   return {b,used:[warm.id,free.id,bye.id],c:tr?['Başka plan','Daha kısa bir plan']:['Another plan','A shorter plan']};},
  word(q){const tr=q.lang==='tr',n=norm(q.word),e=(lib.vocab||[]).flatMap(s=>s.words.map(w=>[w,s])).find(([w])=>norm(w[0])===n);return {b:[...(e?[{k:'ex',l:[[e[0][0],e[0][1]]]},{k:'p',t:(tr?'Kelime listesi: ':'Word list: ')+e[1].title+' · '+e[1].level}]:[{k:'p',t:tr?'Bu sözcüğe sözlükten bakabilirsin.':'You can look this word up in the dictionary.'}]),{k:'links',l:[[tr?'📖 Sözlük':'📖 Dictionary','#dictionary']]}]};},
  sheet(q){const tr=q.lang==='tr',t=q.topics[0];return {b:t?[{k:'p',t:tr?t.title+' için hazır kâğıt aşağıda. Açınca bölümleri ve soru sayısını değiştirebilir, yazdırabilirsin.':'Here is a ready worksheet for '+t.title+'. You can change the parts and the number of questions, then print it.'},links(t,q)]:[{k:'p',t:tr?'Hangi konu için? Konuyu yaz ya da oluşturucuyu aç.':'For which topic? Write the topic or open the generator.'},{k:'links',l:[['🧩 Worksheet generator','#worksheets']]}]};},
  level(q){const tr=q.lang==='tr',name=lvName(q.level),ts=ix.filter(x=>x.t.lv===name).slice(0,8);return {b:[{k:'h',t:(tr?'Düzey: ':'Level: ')+name},{k:'links',l:ts.map(x=>[x.t.title,'#t-'+x.t.id])}],c:tr?[name+' için etkinlik öner',name+' konuşma soruları ver']:['Suggest an activity for '+name,'Give me '+name+' speaking questions']};},
  unknown(q){const tr=q.lang==='tr',w=q.text.trim().split(' ').filter(x=>x.length>3&&!TRW.has(x)&&!ENW.has(x)&&!/^(zaman\w*|time|mean|demek|sonra|once|after|before|where|there)$/.test(x)),near=ix.map(x=>{const n=norm(x.t.title+' '+(x.t.tr||'')+' '+(typeof x.t.kw==='string'?x.t.kw:''));return [w.filter(y=>n.includes(' '+y)).length,x.t];}).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,4);
   const b=[{k:'p',t:tr?'Bunu yanıtlayacak bilgim yok, uydurmak istemem. Konuyu, düzeyi ya da süreyi yazarsan daha iyi yardımcı olurum.':'I don\'t have a reliable answer to this, and I don\'t want to make one up. Add a topic, a level or a time and I can help better.'}];if(near.length)b.push({k:'p',t:tr?'Şu dersler ilgili olabilir:':'These lessons may help:'},{k:'links',l:near.map(([,t])=>[t.title,'#t-'+t.id])});return {b,c:START[q.lang],miss:true};}
 };
 function questions(q,n){const t=q.topics[0],s=t&&sheetFor(t),lv=q.level,asked=new Set(q.asked);let l=[];
  if(s?.Q)l=s.Q.filter(x=>!asked.has(x));if(l.length<n&&!t){const re=q.theme&&WORD[q.theme],p=(lib.speaking||[]).filter(x=>(lv==null?x.lv==='A2'||x.lv==='B1':x.lv===LV[lv])&&!asked.has(x.q)&&(!re||re.test(x.t+' '+x.q))),step=Math.max(1,Math.floor(p.length/n));for(let i=0;i<p.length&&l.length<n;i+=step)if(!l.includes(p[i].q))l.push(p[i].q);}
  return l.slice(0,n);}
 const START={tr:['Utangaç bir A2 sınıfı için 10 dakikalık ısınma öner','Present Perfect ile Past Simple farkı nedir?','"She suggested me to go." doğru mu?','9. sınıf için 40 dakikalık konuşma dersi planla','Tatil konusunda B1 konuşma soruları ver','Kalabalık sınıfı nasıl yönetirim?'],en:['Suggest a 10-minute warm-up for a shy A2 class','What is the difference between Present Perfect and Past Simple?','Is "She suggested me to go." correct?','Plan a 40-minute speaking lesson for grade 9','Give me B1 speaking questions about travel','How do I correct mistakes?']};
 /** state: {lang,intent,topics:[id],level,min,skills,tags,theme,used:[],asked:[]} */
 function answer(raw,state={}){
  const lang=language(raw,state.lang),sentence=quoted(raw),text=norm(sentence?raw.replace(sentence,' '):raw),q={raw,text,lang,sentence,level:levelOf(text),min:minutes(text),size:size(text),skills:Object.keys(SK).filter(k=>SK[k].test(text)),tags:Object.keys(TG).filter(k=>TG[k].test(text)),topics:findTopics(ix,text).map(h=>h.t),theme:themeOf(text),used:state.used||[],asked:state.asked||[],seed:'0000'+(1+(state.n||0)%9)};
  if(q.size>=25)q.tags.push('big');q.tags=[...new Set(q.tags)];const has=re=>re.test(text);let intent=null;
  const again=has(/^ (baska\w*|another|more|bir tane daha|daha|next|sonraki|devam|a shorter|shorter|daha kisa|easier|harder)( |$)/)||has(/ (another one|one more|bir daha oner)/),refers=has(/ (bu konu\w*|bunu\w*|bunun|bunlarla|this topic|this|these|it) /);
  if((again||refers)&&!q.topics.length&&!sentence)q.topics=(state.topics||[]).map(topic).filter(Boolean);
  if((again||refers)&&state.intent){q.level??=state.level??null;q.min??=state.min??null;q.theme??=state.theme??null;if(!q.skills.length)q.skills=state.skills||[];if(!q.tags.length&&again)q.tags=state.tags||[];}
  const askAct=has(/ (etkinli\w*|aktivite\w*|activit\w*|oyun\w*|games?|warm\w*|isinma\w*|icebreaker\w*|exit ticket\w*|ideas?|fikir\w*|speaking task|task)( |$)/);
  if(!sentence&&has(/ (dogru mu|yanlis mi|hata var mi|is this correct|correct or|is it correct)( |$)/)){const m=raw.match(/^\s*(?:is (?:this|it) correct\s*[:?-]\s*)?([A-Z][^?]*?[.?!]?)\s*(?:doğru mu|dogru mu|yanlış mı|hata var mı|is this correct|correct or)/i)||raw.match(/correct\s*[:?-]\s*(.{5,})$/i);if(m&&m[1].trim().split(/\s+/).length>2)q.sentence=m[1].trim();}
  const elt=ELT.map(e=>[Math.max(0,...e.kw.filter(k=>text.includes(' '+k)).map(k=>k.length)),e]).sort((a,b)=>b[0]-a[0])[0];
  const wm=raw.match(/what does ['"“‘]?([a-z][a-z' -]*?)['"”’]? mean/i)||raw.match(/^\s*['"“‘]?([a-zçğışöü][a-zçğışöü' -]*?)['"”’]? (?:ne demek|kelimesinin anlamı|ne anlama gel)/i);
  if(wm&&!q.topics.length&&wm[1].split(' ').length<4){q.word=wm[1];q.sentence=null;intent='word';}
  else if(q.sentence&&(has(/ (dogru|yanlis|correct|wrong|right|hata|mistake|check|denetle|kontrol|duzelt)/)||text.trim()===''))intent='check';
  else if(has(/^ (merhaba|selam|hello|hi|hey|gunaydin|iyi gunler|good morning)( \w+){0,2} $/)||has(/ (neler yapabilirsin|ne yapabilirsin|what can you do|who are you|sen kimsin) /))intent='hello';
  else if(has(/^ (tesekkur\w*|sag ?ol\w*|thanks|thank you)/))intent='thanks';
  else if(has(/ (ders plani\w*|dersi? planla\w*|lesson plan\w*|plan a|plan my|plan hazirla\w*|bir plan)( |$)/)||has(/ plan/)&&(again||q.min)||again&&state.intent==='plan')intent='plan';
  else if(has(/ (worksheet\w*|calisma kagi\w*|alistirma kagi\w*|yaprak test\w*)/))intent='sheet';
  else if(again&&has(/ (soru\w*|questions?) /)||(q.theme||q.skills.includes('speaking')||q.level!=null||has(/ (tartisma|discussion|sohbet|conversation) /))&&has(/ (soru|sorular\w*|sorusu|questions?) /)&&!askAct||q.topics.length&&has(/ (konusma sorular\w*|speaking questions|discussion questions) /))intent='questions';
  else if(again&&has(/ (etkinli\w*|activit\w*) /)||askAct)intent='activity';
  else if(q.theme&&q.skills.includes('vocabulary')&&!has(/ (nasil|how|teach) /))intent='words';
  else if(again&&state.intent&&A[state.intent]&&!['hello','thanks','check','word'].includes(state.intent))intent=state.intent;
  else if(q.topics.length&&has(/ (ogret\w*|teach\w*|anlatirim|anlatabilirim|anlatmaliyim|anlatayim|anlatsam|explain to)/)&&(q.topics.length<2||refers))intent='teach';
  else if(q.topics.length>1&&has(/ (fark\w*|difference\w*|vs|arasinda\w*|compare|between|karsilastir\w*|or|ve|ile|and|mi|mu)( |$)/))intent='compare';
  else if(q.topics.length)intent='explain';
  else if(elt[0]){intent='elt';}
  else if(ACT.some(a=>text.includes(norm(a.en))||text.includes(norm(a.tr))))intent='activity';
  else if(q.tags.length||q.min&&q.skills.length||has(/ (oner\w*|suggest\w*|recommend\w*) /)&&(q.skills.length||q.level!=null||q.theme))intent='activity';
  else if(q.skills.length)intent='elt';
  else if(q.theme)intent='questions';
  else if(q.level!=null)intent='level';
  else intent='unknown';
  if(intent==='elt'){q.elt=elt[0]?elt[1]:ELT.find(e=>e.id===({vocabulary:'vocabteach',grammar:'ppp',pronunciation:'pronteach'}[q.skills[0]]||q.skills[0]+'teach'));}
  if(has(/ (daha kisa|shorter) /)&&state.min)q.min=Math.max(5,Math.round(state.min*.6/5)*5);if(has(/ (daha kolay|easier) /)&&q.level!=null)q.level=Math.max(0,q.level-1);if(has(/ (daha zor|harder) /)&&q.level!=null)q.level=Math.min(6,q.level+1);
  q.more=again;q.one=has(/ (bir|a|an|tek|one) (\w+ ){0,3}(etkinlik|aktivite|activity|oyun|game|warm)/);
  if(!again&&!refers)q.used=[];if(intent==='plan'&&!q.min&&!state.min)q.min=40;
  const r=A[intent](q);
  const keep=['hello','thanks','unknown','check','word'].includes(r.miss?'unknown':intent)?{...state,lang}:{intent,lang,topics:r.topics||q.topics.map(t=>t.id),level:q.level,min:q.min,skills:q.skills,tags:q.tags,theme:q.theme,used:[...q.used,...(r.used||[])].slice(-24),asked:[...q.asked,...(r.asked||[])].slice(-60)};
  keep.n=(state.n||0)+1;return {lang,intent:r.miss?'unknown':intent,blocks:r.b,chips:(r.c||[]).slice(0,6),state:keep};
 }
 return {answer,start:START,index:ix};
}

/* ---- Ekran ---- */
const safe=(s,esc)=>esc(s).replace(/&lt;(\/?)(b|i)&gt;/g,'<$1$2>');
function render(blocks,esc,say=()=>''){return blocks.map(b=>{
 if(b.k==='p')return '<p>'+esc(b.t)+'</p>';if(b.k==='h')return '<h3>'+esc(b.t)+'</h3>';
 if(b.k==='ul'||b.k==='ol')return '<'+b.k+'>'+b.l.map(x=>'<li>'+(b.html?safe(x,esc):esc(x))+'</li>').join('')+'</'+b.k+'>';
 if(b.k==='form')return '<div class="elt-f">'+b.l.map(f=>'<p><b>'+safe(f[0]||'',esc)+'</b><code>'+safe(f[1]||'',esc)+'</code>'+(f[2]?'<i lang="en">'+safe(f[2],esc)+'</i>':'')+'</p>').join('')+'</div>';
 if(b.k==='ex')return '<ul class="elt-x">'+b.l.map(e=>'<li><span lang="en">'+esc(e[0])+'</span>'+(e[1]?'<small>'+esc(e[1])+'</small>':'')+'</li>').join('')+'</ul>';
 if(b.k==='bad')return '<ul class="elt-m">'+b.l.map(e=>'<li><s lang="en">✗ '+esc(e[0])+'</s><b lang="en">✓ '+esc(e[1])+'</b></li>').join('')+'</ul>';
 if(b.k==='links')return '<div class="row elt-l">'+b.l.map(([t,h])=>'<a class="btn alt" href="'+esc(h)+'">'+esc(t)+'</a>').join('')+'</div>';return '';}).join('');}
const plain=blocks=>blocks.map(b=>b.k==='links'?'':b.k==='ol'?b.l.map((x,i)=>(i+1)+'. '+x).join('\n'):b.k==='ul'?b.l.map(x=>'- '+x.replace(/<\/?[bi]>/g,'')).join('\n'):b.k==='ex'?b.l.map(x=>'• '+x.filter(Boolean).join(' – ')).join('\n'):b.k==='bad'?b.l.map(x=>'✗ '+x[0]+'\n✓ '+x[1]).join('\n'):b.k==='form'?b.l.map(x=>x.filter(Boolean).join(' | ').replace(/<\/?[bi]>/g,'')).join('\n'):b.t).filter(Boolean).join('\n\n');
function mount({app,esc,store,lib,win=window}){
 const AI_URL='https://speakopat-elt-ai.ozankarabacak97.workers.dev';
 const doc=win.document,K='advisor-v2',MAX=12;let bot=null,log=[],state={},busy=false;
 function mdToBlocks(text){
  const blocks=[];let ul=[],ol=[];
  const flush=()=>{if(ul.length){blocks.push({k:'ul',l:ul});ul=[];}if(ol.length){blocks.push({k:'ol',l:ol});ol=[];}};
  for(const raw of String(text||'').replace(/\r/g,'').split('\n')){
   const line=raw.trim();
   if(!line){flush();continue;}
   const h=line.match(/^#{1,3}\s+(.+)/);if(h){flush();blocks.push({k:'h',t:h[1].replace(/\*\*/g,'')});continue;}
   const u=line.match(/^[-*•]\s+(.+)/);if(u){if(ol.length)flush();ul.push(u[1].replace(/\*\*/g,''));continue;}
   const o=line.match(/^\d+[.)]\s+(.+)/);if(o){if(ul.length)flush();ol.push(o[1].replace(/\*\*/g,''));continue;}
   flush();blocks.push({k:'p',t:line.replace(/\*\*/g,'')});
  }
  flush();return blocks.length?blocks:[{k:'p',t:text}];
 }
 function save(){store.set(K,log.slice(-MAX).map(({t,r})=>({t,r:{lang:r.lang,ai:!!r.ai,blocks:r.blocks,chips:r.chips}})));}
 function load(){
  bot=create(lib());state={};
  const s=store.get(K,[]);
  log=Array.isArray(s)?s.filter(x=>x&&typeof x.t==='string'&&x.r&&Array.isArray(x.r.blocks)).slice(-MAX):[];
 }
 const bubble=(x,i)=>'<div class="elt-q">'+esc(x.t)+'</div><div class="elt-a" lang="'+(x.r.lang||'tr')+'">'+(x.r.ai?'<p style="font-size:12px;opacity:.7;margin:0 0 6px;font-weight:800">✨ Gemini AI</p>':'')+render(x.r.blocks,esc)+(x.loading?'':'<button type="button" class="elt-c" data-elt="copy" data-i="'+i+'">'+(x.r.lang==='tr'?'Kopyala':'Copy')+'</button>')+'</div>';
 const chips=()=>{const l=log.length&&log.at(-1).r.chips?.length?log.at(-1).r.chips:bot.start.tr.slice(0,4).concat(bot.start.en.slice(0,2));return l.map(c=>'<button type="button" class="chip" data-elt="chip">'+esc(c)+'</button>').join('');};
 function draw(){
  const el=doc.getElementById('eltlog');if(!el)return;
  el.innerHTML=log.length?log.map(bubble).join(''):'<div class="elt-a"><p>Merhaba! Dil bilgisi, etkinlik, ders planı, konuşma soruları ve sınıf yönetimi hakkında Türkçe ya da İngilizce sorabilirsin.</p><p lang="en">You can also ask in English.</p></div>';
  doc.getElementById('eltchips').innerHTML=chips();
  doc.getElementById('eltclear').hidden=!log.length;
 }
 async function send(t){
  t=t.trim().slice(0,400);if(!t||busy)return;
  busy=true;
  const local=bot.answer(t,state);state=local.state;
  const history=log.slice(-6).flatMap(x=>[{role:'user',text:x.t},{role:'model',text:plain(x.r.blocks)}]);
  const entry={t,loading:true,r:{lang:local.lang,blocks:[{k:'p',t:local.lang==='tr'?'Düşünüyor…':'Thinking…'}],chips:local.chips}};
  log.push(entry);if(log.length>MAX)log=log.slice(-MAX);
  draw();
  const a=doc.querySelectorAll('.elt-q');a[a.length-1]?.scrollIntoView({block:'start',behavior:win.matchMedia?.('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  try{
   const res=await fetch(AI_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:t,history})});
   const data=res.ok?await res.json():null;
   if(data?.reply){
    const siteLinks=local.blocks.filter(b=>b.k==='links');
    entry.r={lang:local.lang,ai:true,blocks:[...mdToBlocks(data.reply),...siteLinks],chips:local.chips};
   }else{
    console.warn('ELT AI fallback: status',res.status);
    entry.r={...local,blocks:[{k:'p',t:'⚠️ AI yanıt veremedi (HTTP '+res.status+'), yerel danışman yanıtı:'},...local.blocks]};
   }
  }catch(err){
   console.warn('ELT AI fallback:',err);
   entry.r={...local,blocks:[{k:'p',t:'⚠️ AI bağlantısı engellendi ('+(err?.message||'ağ/eklenti')+'), yerel danışman yanıtı:'},...local.blocks]};
  }finally{
   entry.loading=false;busy=false;save();draw();
  }
 }
 function route(){if(win.location.hash!=='#advisor')return false;load();
  app.innerHTML='<div class="elt-wrap"><div class="elt-top"><h1>💬 ELT Danışmanı</h1><button type="button" class="btn alt" id="eltclear" data-elt="clear">Sohbeti sil</button></div><p class="sub">Yapay zeka destekli ELT danışmanı + Speakopat ders ve etkinlik önerileri.</p><div id="eltlog" role="log" aria-live="polite"></div><div class="elt-bar"><div id="eltchips" class="elt-chips"></div><form id="eltform"><label class="sr" for="eltin">Sorun</label><textarea id="eltin" rows="1" maxlength="400" placeholder="Sorunu yaz…" autocomplete="off"></textarea><button class="btn" type="submit">Sor</button></form></div></div>';
  draw();doc.querySelectorAll('#tabs a').forEach(b=>b.classList.toggle('on',b.dataset.t==='advisor'));if(!log.length)win.scrollTo(0,0);else{const a=doc.querySelectorAll('.elt-q');a[a.length-1].scrollIntoView({block:'start'});}
  const f=doc.getElementById('eltform'),i=doc.getElementById('eltin');f.addEventListener('submit',e=>{e.preventDefault();const v=i.value;i.value='';send(v);});i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();f.requestSubmit();}});
  app.querySelector('.elt-wrap').addEventListener('click',e=>{const b=e.target.closest('[data-elt]');if(!b)return;const k=b.dataset.elt;if(k==='chip')send(b.textContent);else if(k==='clear'){log=[];state={};store.set(K,[]);draw();i.focus();}else if(k==='copy'){const x=log[+b.dataset.i];(win.navigator.clipboard?.writeText(plain(x.r.blocks))||Promise.reject()).then(()=>{b.textContent=x.r.lang==='tr'?'Kopyalandı':'Copied';},()=>{b.textContent=x.r.lang==='tr'?'Kopyalanamadı':'Could not copy';});}});
  return true;}
 return {route,button:'<a class="btn alt" href="#advisor">💬 ELT Danışmanı</a>'};
}
return {create,mount,check,render,plain,ACT,ELT,LV};
});
