/* School Activities (#activities): her etkinliğin rehberi ve kendi generator'ı. Üretilen metin düzenlenebilir düz metindir:
   "# Başlık", "- madde", "1. sıra", "> okunacak söz", "| hücre | hücre", geri kalanı paragraf. Yapay zekâ servisi kullanılmaz; içerik activities-mun.js ve activities-data.js dosyalarından kurulur. */
(function(root,factory){const node=typeof module==='object'&&module.exports,api=factory(node?require('./activities-mun.js'):root.SPKACTMUN,node?require('./activities-data.js'):root.SPKACTDATA);if(node)module.exports=api;if(root)root.SPKACT=api;})(typeof window!=='undefined'?window:null,function(M,D){
'use strict';
const rows=(s,k)=>s.split('\n').map(l=>{const p=l.split('|');return Object.fromEntries(k.map((x,i)=>[x,p[i]]));});
const blocks=s=>s.split('\n@').map(b=>b.replace(/^@/,'').split('\n'));
const COUNTRIES=rows(M.COUNTRIES,['en','tr','cap','tag']);
const TOPICS=blocks(M.TOPICS).map(([h,...l])=>{const [en,tr,com]=h.split('|'),t={en,tr,com,b:'',q:[],s:[],x:{},w:''};for(const y of l){const k=y[0],v=y.slice(2);if(k==='B')t.b=v;else if(k==='Q')t.q.push(v);else if(k==='S')t.s.push(v);else if(k==='W')t.w=v;else if(k==='X'){const i=v.indexOf('|');t.x[v.slice(0,i)]=v.slice(i+1);}}return t;});
const MOTIONS=blocks(M.MOTIONS).map(([h,...l])=>{const [en,tr]=h.split('|'),g=c=>l.filter(x=>x[0]===c).map(x=>x.slice(1).split(' > '));return {en,tr,pro:g('+'),con:g('-')};});
const SPEECH=rows(D.SPEECH,['en','tr','pts','ex','act']).map(x=>({...x,pts:x.pts.split(';')})),SPELL=Object.fromEntries(Object.entries(D.SPELL).map(([k,v])=>[k,rows(v,['w','tr','ex'])]));
const QUIZ=blocks(D.QUIZ).map(([h,...l])=>{const [en,tr]=h.split('|');return {en,tr,q:l.map(x=>x.split('|'))};});
const CASES=blocks(D.CASES).map(([h,...l])=>{const [en,who,ch]=h.split('|'),c={en,who,ch,h:'',p:'',d:'',w:[],e:[],q:[]};for(const y of l){const k=y[0],v=y.slice(2);if(k==='W')c.w.push(v.split('|'));else if(k==='E')c.e.push(v);else if(k==='Q')c.q.push(v);else c[k.toLowerCase()]=v;}return c;});
const SCI=rows(D.SCIENCE,['en','tr','hyp','ind','dep','con','mat','steps','why']),HUNT=rows(D.HUNT,['en','tr','rid','task']),PITCH=rows(D.PITCH,['en','tr','prob','who','how','slo','pr','co']);
const NEWS=blocks(D.NEWS).map(([h,...l])=>{const [id,tr]=h.split('|'),n={id,tr,t:[],b:[],q:[]};for(const y of l){const k=y[0],v=y.slice(2);if(k==='T')n.t=v.split(';');else if(k==='Q')n.q=v.split(';');else if(k==='B')n.b.push(v);else n[k.toLowerCase()]=v;}return n;});
function random(seed){let a=2166136261;for(const c of String(seed))a=Math.imul(a^c.charCodeAt(0),16777619)>>>0;return ()=>{a=a+0x6D2B79F5>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const mix=(a,r)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const clean=(s,n)=>String(s||'').replace(/[<>{}|#\n\r]/g,' ').replace(/\s+/g,' ').trim().slice(0,n).trim();
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),low=s=>/^[A-Z][a-z]/.test(s)&&!/^(I|I'm|AI)\b/.test(s)?s.charAt(0).toLowerCase()+s.slice(1):s,dot=s=>/[.!?"]$/.test(s)?s:s+'.';
const names=(s,max)=>{const seen=new Set();return String(s||'').split(/[\n,;]+/).map(x=>clean(x,24)).filter(x=>{const k=x.toLocaleLowerCase('tr');return x&&!seen.has(k)&&seen.add(k);}).slice(0,max);};
const words=s=>s.split(';').map(x=>x.trim().split('=')).map(([a,b])=>'- *'+a+'* = '+b).join('\n');
const key=s=>String(s||'').trim().toLocaleLowerCase('tr'),find=(l,s)=>l.find(x=>key(x.en)===key(s)||key(x.tr)===key(s));
const tbl=(...r)=>r.map(x=>'| '+x.join(' | ')).join('\n');
const the=n=>/^(United|Netherlands|Philippines|Maldives)/.test(n)?'the '+n:n;
/* ---- etkinlikler: f alanları [ad, tür, etiket, seçenek/varsayılan, ipucu]; en:1 İngilizce olması gereken alan */
const LV={A2:'Kolay (A2)',B1:'Orta (B1-B2)'};
const topicF=(n,l,list,hint)=>({n,t:'text',l,list:list.map(x=>x.en),tr:list,d:list[0].en,h:hint||'Listeden seç ya da kendi konunu İngilizce yaz.',en:1,max:90});
const namesF=(l,h)=>({n:'names',t:'names',l,h:h||'Her satıra bir ad. Boş bırakırsan numara verilir.',d:''});
const pickF=(n,l,o,d)=>({n,t:'pick',l,o,d}),selF=(n,l,o,d,h)=>({n,t:'sel',l,o,d,h});
const ACT=[
{id:'mun',i:'🌍',en:'Model United Nations',tr:'Model Birleşmiş Milletler (MUN)',sum:'Bir ülkeyi temsil et, konuş, uzlaş, karar tasarısı yaz.',time:'2-4 ders saati',n:'8-40 öğrenci',
 oyun:['orman-mun','🌍 Orman MUN oyununu aç'],guide:`# MUN nedir?
Model United Nations, Birleşmiş Milletler toplantılarının okulda canlandırılmasıdır. Her öğrenci bir ülkenin delegesi olur. Kendi fikrini değil, temsil ettiği ülkenin bakışını savunur ve sonunda ortak bir karar tasarısı hazırlanır.
# Kim ne yapar?
| Rol | Görevi
| Delegate | Bir ülkeyi temsil eder, konuşur, pazarlık eder, oy verir.
| Chair (Dais) | Oturumu yönetir, söz verir, süreyi tutar, tarafsız kalır.
| Rapporteur | Yoklamayı, konuşmacı listesini ve oyları kaydeder.
| Admin staff | Delegeler arasında yazılı notları taşır.
# Hazırlık: beş adım
1. Ülkeni tanı: nerede, ekonomisi neye dayanıyor, komşuları kim?
1. Konuyu öğren: sorun ne, kimleri etkiliyor, şimdiye kadar ne yapıldı?
1. Ülkenin tutumunu bul. Dışişleri bakanlığının ve BM temsilciliğinin sayfaları en güvenilir kaynaktır.
1. Bir sayfalık *position paper* yaz: sorun, ülkenin tutumu, önerdiğin çözümler.
1. Bir dakikalık açılış konuşmanı hazırla ve sesli prova et.
# Oturum nasıl ilerler?
1. *Roll call:* Chair ülkeleri okur. "Present" ya da "Present and voting" dersin. İkincisini söyleyen, karar oylamasında çekimser kalamaz.
1. *Opening speeches:* Her ülke kısa bir konuşma yapar (General Speakers' List).
1. *Moderated caucus:* Tek bir alt konu, kısa konuşmalar. Sözü Chair verir.
1. *Unmoderated caucus:* Herkes ayağa kalkar, benzer düşünenler grup kurar ve metni yazar.
1. *Draft resolution:* Gruplar karar tasarısını sunar, sorulara cevap verir.
1. *Amendments:* Maddelere ekleme, çıkarma ya da değişiklik önerilir.
1. *Voting:* Önce değişiklikler, sonra tasarı oylanır. Oylama sırasında konuşulmaz.
# Points ve motions
| Söz | Ne zaman?
| Point of personal privilege | Duyamıyorsan ya da rahatsız eden bir durum varsa.
| Point of order | Kurallar yanlış uygulandıysa.
| Point of parliamentary inquiry | Kurallar hakkında soru sormak için.
| Motion for a moderated caucus | Bir alt konuyu konuşmak için. Toplam süreyi, konuşma süresini ve konuyu söyle.
| Motion for an unmoderated caucus | Serbest görüşme için. Süreyi söyle.
| Motion to move to voting | Artık oylamaya geçmek için.
# Karar tasarısı nasıl yazılır?
Tasarı tek bir uzun cümledir. *Preambulatory clauses* nedenleri anlatır ve virgülle biter: Recognising, Concerned by, Recalling. *Operative clauses* yapılacakları sıralar, numaralıdır ve noktalı virgülle biter: Encourages, Calls for, Recommends. Son maddenin sonuna nokta konur.
# Kullanışlı cümleler
> Honourable Chair, distinguished delegates, ...
> The delegate of Japan would like to speak about ...
> We agree with the delegate of Kenya, however, ...
> We would like to work with countries that ...
> Does the delegate accept a question?
# İpuçları
- Resmi MUN dilinde "I" yerine "we" ya da "the delegate of ..." denir.
- Fikirleri eleştir, ülkeleri ve kişileri değil.
- Kurallar konferansa göre biraz değişir. Bir konferansa katılıyorsan onun kural kitapçığını oku.`,
 f:[topicF('topic','Konu (agenda item)',TOPICS),selF('com','Komite',{auto:'Konuya göre otomatik',...Object.fromEntries(Object.entries(M.COMMITTEES).map(([k,v])=>[k,v[0]+' · '+v[1]]))},'auto'),selF('country','Dosyası hazırlanacak ülke',{auto:'Rastgele seç',...Object.fromEntries(COUNTRIES.map(c=>[c.en,c.tr+' · '+c.en]))},'auto','Açılış konuşması ve position paper bu ülke için yazılır.'),{n:'size',t:'num',l:'Delege sayısı',d:12,min:4,max:44},namesF('Öğrenci adları (isteğe bağlı)','Her satıra bir ad. Ülkeler adlara dağıtılır, delege sayısı da ona göre belirlenir.'),pickF('len','Süre',{1:'1 ders',2:'2 ders',4:'Yarım gün'},'2'),pickF('level','Dil düzeyi',LV,'B1')],
 make(v,r){
  const t=find(TOPICS,v.topic)||{en:v.topic,com:'GA',b:v.topic+' affects people in many countries. Governments, companies and citizens do not always agree on what to do. No country can solve it alone.',q:['Who is affected the most?','Who should pay for the solution?','What can young people do?'],s:['Encourages member states to share information and good examples','Supports education about this issue in schools','Suggests a small international fund for the countries that need it most','Calls for a yearly report on progress','Invites young people to take part in decisions'],x:{},w:'issue=sorun; member state=üye devlet; to support=desteklemek; solution=çözüm'};
  const cid=v.com==='auto'?t.com:v.com,[com,,about]=M.COMMITTEES[cid],easy=v.level==='A2',who=names(v.names,44),n=who.length||v.size,P5=COUNTRIES.filter(c=>c.tag.includes('P'));
  let list=mix(COUNTRIES,r);if(cid==='UNSC')list=[...P5,...list.filter(c=>!P5.includes(c))];const mine=v.country==='auto'?mix(list.slice(0,n),r)[0]:COUNTRIES.find(c=>c.en===v.country);list=list.slice(0,n);if(!list.includes(mine))list[list.length-1]=mine;const deal=mix(list,r);
  const own=mine.tag.split('').filter(k=>t.x[k]),view=mix(own,r).slice(0,2).map(k=>t.x[k]),facts=mix(mine.tag.split(''),r).slice(0,2).map(k=>M.TAGS[k]),sol=mix(t.s,r),nm=the(mine.en),Nm=cap(nm);
  const to=s=>low(s).replace(/^(\w+)s\b/,(m,a)=>a),plan={1:[['5 dk','Roll call ve kuralların hatırlatılması'],['10 dk','Opening speeches (kişi başı 30 saniye)'],['8 dk','Moderated caucus'],['10 dk','Unmoderated caucus ve kısa tasarı'],['7 dk','Sunum ve oylama']],2:[['10 dk','Roll call, kurallar, gündem'],['20 dk','Opening speeches (kişi başı 60 saniye)'],['15 dk','Moderated caucus: iki alt konu'],['20 dk','Unmoderated caucus: grup kurma ve tasarı yazma'],['10 dk','Tasarıların sunumu ve sorular'],['5 dk','Oylama ve kapanış']],4:[['15 dk','Açılış töreni, roll call, gündem'],['40 dk','Opening speeches (kişi başı 90 saniye)'],['30 dk','Moderated caucus: üç alt konu'],['15 dk','Ara'],['40 dk','Unmoderated caucus: tasarı yazma'],['20 dk','Tasarıların sunumu ve sorular'],['15 dk','Değişiklik önerileri'],['10 dk','Oylama, ödüller, kapanış']]}[v.len];
  return {title:'MUN: '+t.en,text:`# Session card
| Committee | ${com}
| Agenda item | ${t.en}
| Delegations | ${n}
| Majority needed | ${cid==='UNSC'&&n===15?'9 of 15 votes, and no "no" vote from a permanent member':Math.floor(n/2)+1+' votes, if everybody votes yes or no'}
${about}
# Countries
${tbl(['Delegate','Country','Capital'],...deal.map((c,i)=>[who[i]||'Delegate '+(i+1),c.en,c.cap]))}
# Background guide
${t.b}
*Questions to discuss*
${t.q.map(x=>'1. '+x).join('\n')}
# Country file: ${mine.en}
${facts.map(x=>'- '+Nm+' '+x+'.').join('\n')}
${view.map(x=>'- Possible view: '+x).join('\n')||'- Possible view: we want a solution that is fair for every country.'}
- Before the session, check the real position of ${nm} on its foreign ministry or UN mission website.
# Position paper draft: ${mine.en}
| Country | ${mine.en}
| Committee | ${com}
| Topic | ${t.en}
*1. The problem.* ${t.b}
*2. Our position.* ${Nm} ${facts[0]}. ${view.join(' ')||'We believe that every country must be part of the solution.'}
*3. Our solutions.* ${easy?'We have two ideas.':'The delegation proposes two steps.'} First, the committee should ${to(sol[0])}. Second, it should ${to(sol[1])}. ${easy?'We want to work with all countries.':'We are ready to cooperate with every delegation that shares these goals.'}
# Opening speech
> Honourable Chair, distinguished delegates,
> ${easy?'We are here to talk about '+low(t.en)+'. This is a big problem.':'We are here today because '+low(t.en)+' cannot wait any longer.'} ${t.b.split('. ')[0]}.
> ${Nm} ${facts[0]}. ${view[0]||'We want a solution that is fair for every country.'}
> ${easy?'We have an idea. Our committee should '+to(sol[0])+'.':'We therefore ask this committee to '+to(sol[0])+'. We also hope to '+to(sol[1])+'.'}
> ${easy?'Let\'s work together. Thank you, Chair.':'No country can do this alone, but together we can begin today. Thank you, Honourable Chair.'}
# Ideas for a moderated caucus
${t.q.map(q=>'> Motion for a moderated caucus of 6 minutes, with 45 seconds for each speaker, on the question: '+q).join('\n')}
# Draft resolution (example)
| Committee | ${com}
| Sponsors | ${deal.slice(0,2).map(c=>c.en).join(', ')}
| Signatories | ${deal.slice(2,Math.max(3,Math.min(6,n))).map(c=>c.en).join(', ')}
*The ${com.replace(/^UN /,'United Nations ')},*
*Recognising* that ${low(t.b.split('. ')[0])},
*Concerned by* the effects of this issue on young people and future generations,
*Convinced* that countries must work together,
${sol.slice(0,4).map((s,i,a)=>'1. *'+s.replace(/ .*/,'')+'*'+s.replace(/^\w+(?= on )|^\w+/,'')+(i===a.length-1?'.':';')).join('\n')}
# Oturum planı
${tbl(['Süre','Bölüm'],...plan)}
# Useful words
${words(t.w+'; draft resolution=karar tasarısı; to vote in favour=lehte oy vermek; to abstain=çekimser kalmak')}`};}},
{id:'debate',i:'⚖️',en:'Debate',tr:'Münazara',sum:'Önergeyi, tarafları, iddiaları ve cevapları hazırla.',time:'1-2 ders saati',n:'4-10 konuşmacı',oyun:['orman-munazara','🗣️ Münazara oyununu aç'],
 guide:`# Münazara nasıl yapılır?
İki takım bir önergeyi (motion) tartışır. *Proposition* önergeyi savunur, *Opposition* karşı çıkar. Tarafı kura belirler; amaç kendi fikrini söylemek değil, verilen tarafı iyi savunmaktır.
# Hazırlık
1. Generator'dan önergeyi ve tarafları al.
1. Her konuşmacı tek bir ana iddiayı üstlensin.
1. Her iddiayı PEEL ile kur: Point, Explanation, Example, Link.
1. Karşı takımın ne diyeceğini tahmin et ve cevabını yaz.
# Konuşma sırası
1. Birinci konuşmacılar önergeyi tanımlar ve ilk iddiayı söyler.
1. İkinci konuşmacılar karşı takıma cevap verir, sonra yeni bir iddia ekler.
1. Üçüncü konuşmacılar yeni iddia getirmez, karşı iddiaları çürütür.
1. Kapanış konuşmaları tartışmanın özetidir.
# Point of information
Karşı takım konuşurken ayağa kalkıp "Point of information!" diyebilirsin. Konuşmacı kabul ederse tek cümlelik bir soru sorarsın. İlk ve son 30 saniyede soru alınmaz.
# Kullanışlı cümleler
> We strongly believe that ...
> The other team said that ..., but this is not the whole picture.
> Let me give you an example.
> Even if that is true, ...
> For all these reasons, we are proud to propose / oppose this motion.
# İpuçları
- Kişiye değil, iddiaya cevap ver.
- Rakam kullanacaksan kaynağını söyle.
- Kâğıttan okumak yerine üç anahtar sözcüğe bakarak konuş.`,
 f:[topicF('topic','Önerge (motion)',MOTIONS,'Listeden seç ya da tam bir İngilizce cümle yaz: Schools should have a four-day week'),pickF('team','Takım başına konuşmacı',{2:'2',3:'3',4:'4'},'3'),namesF('Konuşmacı adları (isteğe bağlı)','Her satıra bir ad. Takımlara kurayla dağıtılır.'),pickF('min','Konuşma süresi',{1:'1 dakika',2:'2 dakika',3:'3 dakika'},'2'),pickF('level','Dil düzeyi',LV,'B1')],
 make(v,r){
  const own=[['It would make daily life better for many people.','The change may help some people and hurt others.'],['It is fair, because everyone would follow the same rule.','The same rule is not always fair for different people.'],['It prepares us for the future.','Nobody knows the future, and the cost is real today.']],opp=[['It takes away people\'s freedom to choose.','Some rules protect us, and we accept them every day.'],['It costs time and money that we need for other things.','Waiting may cost even more.'],['There are easier ways to solve the same problem.','Those ways have been tried and were not enough.']];
  const m=find(MOTIONS,v.topic)||{en:v.topic.replace(/[.!?]+$/,''),pro:own,con:opp},k=+v.team,who=mix(names(v.names,k*2),r),nm=i=>who[i]||'Speaker '+(i%k+1),easy=v.level==='A2',min=+v.min,A=mix(m.pro,r),B=mix(m.con,r),x=low(m.en);
  const side=(l,o,w,verb)=>`${l.map(([p,a],i)=>`*Argument ${i+1}.* ${dot(p)}
- Explain: This matters because ...
- Example: For instance, in our school / town ...
- They may answer: "${dot(a)}"
- You can reply: ${easy?'We understand, but our point is still true, because ...':'Even if that is partly true, it does not change our main point, because ...'}`).join('\n')}
*How to answer their first argument.* They will say: "${dot(o[0][0])}" You can say: ${dot(o[0][1])}
> ${easy?'Good morning. We '+verb+' this motion.':'Good morning, judges, teachers and friends. We are proud to '+verb+' the motion that '+x+'.'} ${dot(w)} ${dot(l[0][0])}
> ${easy?'Thank you for listening.':'For these reasons, we ask you to '+(verb==='propose'?'support':'reject')+' this motion. Thank you.'}`;
  const order=[];for(let i=0;i<k;i++){const j=i===0?'Tanım ve ilk iddia':i===k-1&&k>2?'Karşı iddiaları çürütme, yeni iddia yok':'Cevap ve yeni iddia';order.push(['Proposition '+(i+1),nm(i),j,min+' dk'],['Opposition '+(i+1),nm(k+i),j,min+' dk']);}order.push(['Hazırlık arası','Herkes','Kapanış için not alma','2 dk'],['Opposition closing',nm(k),'Özet','1 dk'],['Proposition closing',nm(0),'Özet','1 dk']);
  return {title:'Debate: '+m.en,text:`# The motion
> This house believes that ${x}.
# Teams and speaking order
${tbl(['Turn','Speaker','Görev','Süre'],...order)}
Toplam yaklaşık ${k*2*min+4} dakika.
# Proposition: arguments
${side(A,B,'We have three main reasons.','propose')}
# Opposition: arguments
${side(B,A,'We have three main reasons.','oppose')}
# Questions for the audience
- Did you change your mind? Which sentence changed it?
- Which side gave the clearest example?
- What is a middle way between the two sides?
# Judge sheet
${tbl(['Criterion','Proposition','Opposition'],['Clear arguments (10)','',''],['Answers to the other team (10)','',''],['Examples (5)','',''],['English and voice (5)','',''],['Teamwork and respect (5)','',''],['Total (35)','',''])}`};}},
{id:'speech',i:'🎤',en:'Public speaking',tr:'Topluluk önünde konuşma',sum:'Konu, plan, kart ve prova listesiyle kısa bir konuşma hazırla.',time:'1 ders saati',n:'1 konuşmacı ya da yarışma',
 guide:`# Nasıl yapılır?
Her öğrenci iki ile beş dakikalık bir İngilizce konuşma hazırlar. Sınıf dinler, jüri ya da izleyiciler puan kartını doldurur. Yarışma yapıyorsanız sırayı kurayla belirleyin.
# İyi konuşmanın planı
1. *Hook:* İlk cümle merak uyandırsın. Bir soru, kısa bir hikâye ya da şaşırtıcı bir cümle olabilir.
1. *Message:* Konuşmanın tek cümlelik özünü söyle.
1. *Three points:* Üç ana fikir, her birine bir örnek.
1. *Ending:* Başa dön, bir çağrı yap ve teşekkür et.
# Prova
1. Metni bir kez yüksek sesle oku ve süreyi ölç.
1. Metni bırak, yalnız anahtar sözcük kartlarıyla anlat.
1. Bir arkadaşına anlat ve en çok hangi cümleyi hatırladığını sor.
# Kullanışlı cümleler
> Have you ever wondered why ...?
> Today I want to share one simple idea.
> Let me tell you a short story.
> This brings me to my second point.
> If you remember only one thing, remember this: ...
# İpuçları
- Cümle bitince bir saniye dur. Sessizlik iyi bir araçtır.
- Üç farklı kişiye bak: solda, ortada, sağda.
- Heyecan normaldir. İlk cümleyi ezberle, gerisi gelir.`,
 f:[topicF('topic','Konu',SPEECH),pickF('kind','Konuşmanın amacı',{inspire:'İlham vermek',inform:'Bilgilendirmek',persuade:'İkna etmek'},'inspire'),pickF('min','Süre',{2:'2 dakika',3:'3 dakika',5:'5 dakika'},'3'),{n:'name',t:'plain',l:'Konuşmacının adı (isteğe bağlı)',d:'',h:'',max:30},pickF('level','Dil düzeyi',LV,'B1')],
 make(v,r){
  const t=find(SPEECH,v.topic)||{en:v.topic,pts:['It touches our daily life','Many people see it differently','We can do something about it'],ex:'Think of the last time you met this subject in your own life.',act:'Talk about this subject with one person today'},easy=v.level==='A2',x=low(t.en),m=+v.min;
  const hook=mix([`Raise your hand if you have ever thought about ${/^(why|how|what)\b/i.test(x)?'this':x}.`,'I want to begin with a question: what would you change if you were brave for one day?','Close your eyes for three seconds. Now open them. That is how quickly an idea can begin.','A year ago, I did not think about this at all. Today I cannot stop.'],r)[0];
  const msg={inspire:easy?'My message is simple: we can do more than we think.':'My message is simple: change begins with ordinary people on ordinary days.',inform:easy?'I want to tell you three things about it.':'In the next few minutes, I will explain three things that people often miss.',persuade:easy?'I want you to agree with me at the end.':'By the end of this speech, I hope you will see it the way I do.'}[v.kind],link=['First of all','My second point is this','Finally'];
  return {title:'Speech: '+t.en,text:`# Speech plan
| Speaker | ${v.name||'____________'}
| Topic | ${t.en}
| Time | ${m} minutes, about ${m*(easy?90:115)} words
# The speech
> ${hook}
> Good morning, everyone.${v.name?' My name is '+v.name+'.':''} Today I want to talk about ${/^(why|how)\b/i.test(x)?x:'this: '+x}. ${msg}
${t.pts.map((p,i)=>`> ${link[i]}: ${dot(low(p))} ${i===0?t.ex:i===1?(easy?'I see this every day at school and at home.':'Look around you, at school or at home, and you will find an example within minutes.'):(easy?'This is important for all of us.':'And this is the part that depends on us.')} [Add your own example here.]`).join('\n')}
> ${easy?'So, what can we do?':'So where do we go from here?'} ${dot(t.act)} ${easy?'It is a small step, but it is a start.':'It sounds small, but every big change was small once.'} Thank you.
# Cue cards
${tbl(['Card','Key words'],['1 Hook',hook.split(' ').slice(0,6).join(' ')+' ...'],...t.pts.map((p,i)=>[(i+2)+' Point '+(i+1),p]),['5 Ending',t.act])}
# Time plan
${tbl(['Part','Süre'],['Hook and message',Math.round(m*60*.2)+' sn'],['Three points',Math.round(m*60*.6)+' sn'],['Ending',Math.round(m*60*.2)+' sn'])}
# Questions from the audience
- Why did you choose this topic?
- What would you say to someone who disagrees?
- What will you do differently from today?
# Feedback card
${tbl(['Criterion','1-5'],['Strong beginning',''],['Clear ideas and examples',''],['Voice and pauses',''],['Eye contact',''],['English',''])}`};}},
{id:'spelling',i:'🐝',en:'Spelling bee',tr:'Spelling bee (heceleme yarışması)',sum:'Turlara ayrılmış sözcük listesi, örnek cümle ve hakem kartı.',time:'1 ders saati',n:'5-40 yarışmacı',
 guide:`# Nasıl yapılır?
Sunucu sözcüğü okur, yarışmacı harf harf söyler. Yanlış yapan oturur, son kalan kazanır. Sınıfta kimse uzun süre boşta kalmasın istiyorsanız takım puanıyla da oynayabilirsiniz.
# Kurallar
1. Sunucu sözcüğü söyler, örnek cümleyi okur, sözcüğü bir kez daha söyler.
1. Yarışmacı bir kez tekrar isteyebilir, anlamını ya da cümleyi sorabilir.
1. Yarışmacı sözcüğü söyler, harfleri söyler, sözcüğü yeniden söyler.
1. Baştan başlayabilir ama söylediği harfleri değiştiremez.
1. Turdaki herkes yanlış yaparsa kimse elenmez.
# Final
İki kişi kalınca biri yanlış yaparsa diğeri o sözcüğü ve bir sonrakini doğru hecelemelidir.
# Kullanışlı cümleler
> Could you repeat the word, please?
> Could you use it in a sentence, please?
> What does it mean?
> Double L, capital W, apostrophe
# İpuçları
- Karışan harfler: A /eɪ/, E /iː/, I /aɪ/, G /dʒiː/, J /dʒeɪ/, W "double u".
- Yarışmadan bir gün önce liste dağıtılırsa çekingen öğrenciler de katılır.`,
 f:[pickF('lev','Düzey',{easy:'Kolay',mid:'Orta',hard:'Zor',mixed:'Kolaydan zora'},'mixed'),{n:'count',t:'num',l:'Sözcük sayısı',d:24,min:6,max:60},namesF('Yarışmacı adları (isteğe bağlı)','Her satıra bir ad. Sıra kurayla belirlenir.')],
 make(v,r){
  const base=v.lev==='mixed'?['easy','mid','hard']:[v.lev],max=v.lev==='mixed'?90:30,n=Math.min(v.count,max),per=Math.ceil(n/base.length),who=mix(names(v.names,40),r);let left=n;const rounds=[];
  for(const k of base){const l=mix(SPELL[k],r).slice(0,Math.min(per,left));left-=l.length;if(v.lev==='mixed'){if(l.length)rounds.push([{easy:'Easy',mid:'Medium',hard:'Hard'}[k],l]);}else{const p=Math.ceil(l.length/3);for(let i=0;i<3;i++)if(l.slice(i*p,i*p+p).length)rounds.push([null,l.slice(i*p,i*p+p)]);}}
  const used=new Set(rounds.flatMap(x=>x[1].map(w=>w.w))),tie=mix(SPELL[v.lev==='easy'?'mid':'hard'].filter(w=>!used.has(w.w)),r).slice(0,3),tieL=tie.length?tie:mix(SPELL.mid,r).slice(0,3);
  const row=(w,i)=>[i+1,w.w,w.tr,w.ex.replace('___',w.w)];
  return {title:'Spelling bee: '+n+' words',text:`# Host script
> Welcome to our spelling bee! Listen to the word, ask your questions, and then spell it aloud. Good luck, everyone!
${who.length?'# Order of play\n'+who.map(x=>'1. '+x).join('\n')+'\n':''}${rounds.map(([l,w],i)=>`# Round ${i+1}${l?': '+l:''}\n${tbl(['No','Word','Anlamı','Sentence'],...w.map(row))}`).join('\n')}
# Tie-break words
${tbl(['No','Word','Anlamı','Sentence'],...tieL.map(row))}
# Score sheet
${tbl(['Speller',...rounds.map((_,i)=>'Round '+(i+1)),'Total'],...(who.length?who:['','','','','','']).map(x=>[x,...rounds.map(()=>''),'']))}
# Practice for everyone
${tbl(['Sentence','Your word'],...mix(rounds.flatMap(x=>x[1]),r).slice(0,8).map(w=>[w.ex.replace('___','______'),'']))}`};}},
{id:'quiz',i:'🧠',en:'Quiz night',tr:'Bilgi yarışması',sum:'Kategoriler, turlar, sorular, cevap anahtarı ve puan tablosu.',time:'1 ders saati',n:'2-8 takım',
 guide:`# Nasıl yapılır?
Sınıf üç ile beş kişilik takımlara ayrılır. Her turda tek kategori okunur. Takımlar cevabı kâğıda yazar, tur sonunda kâğıtlar değiştirilir ve birlikte kontrol edilir.
# Roller
| Rol | Görevi
| Quizmaster | Soruları iki kez okur, süreyi başlatır.
| Scorekeeper | Puanları tahtaya yazar.
| Captain | Takımın son cevabını yazar.
# Kurallar
1. Her soru için 30 saniye.
1. Her doğru cevap bir puan. Son turda iki puan.
1. Her takım bir tur için "joker" seçer, o turun puanı ikiye katlanır.
1. Yazım yanlışı puan düşürmez, cevap anlaşılsın yeter.
# Kullanışlı cümleler
> Question number one. I will read it twice.
> Time is up! Pens down, please.
> Swap your papers with another team.
# İpuçları
- Telefonlar bir kutuda beklesin.
- Takım adlarını İngilizce seçtirin, oyun daha eğlenceli başlar.`,
 f:[{n:'cats',t:'multi',l:'Kategoriler',o:Object.fromEntries(QUIZ.map((q,i)=>[i,q.tr])),d:['0','1','3','4']},pickF('per','Kategori başına soru',{4:'4',6:'6',8:'8',10:'10'},'6'),namesF('Takım adları (isteğe bağlı)','Her satıra bir takım. Boş bırakırsan dört takım hazırlanır.')],
 make(v,r){
  const teams=names(v.names,8),T=teams.length>1?teams:['Team A','Team B','Team C','Team D'],k=+v.per,R=v.cats.map(i=>QUIZ[+i]).map(c=>({...c,q:mix(c.q.map((x,i)=>[i,x]),r).slice(0,k).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}));
  return {title:'Quiz night: '+R.map(c=>c.en).join(', '),text:`# Host script
> Good evening and welcome to quiz night! We have ${R.length} round${R.length>1?'s':''} and ${R.length*k} questions. Every correct answer is one point, and in the last round it is two points. Teams, choose one round for your joker!
${R.map((c,i)=>`# Round ${i+1}: ${c.en}${i===R.length-1&&R.length>1?' (double points)':''}\n${c.q.map(q=>'1. '+q[0]).join('\n')}`).join('\n')}
# Answer key
${R.map((c,i)=>`*Round ${i+1}*\n${c.q.map(q=>'1. '+q[1]).join('\n')}`).join('\n')}
# Tie-break
> Closest number wins: How many days are there in four normal years and one leap year?
- Answer: 1,826
# Score sheet
${tbl(['Team',...R.map((_,i)=>'Round '+(i+1)),'Total'],...T.map(t=>[t,...R.map(()=>''),'']))}`};}},
{id:'trial',i:'👩‍⚖️',en:'Mock trial',tr:'Kurgusal mahkeme',sum:'Dava dosyası, tanık ifadeleri, deliller ve duruşma metni.',time:'2 ders saati',n:'9-30 öğrenci',
 guide:`# Nasıl yapılır?
Sınıf uydurma bir davayı canlandırır. Savcılık sanığın kusurlu olduğunu, savunma olmadığını göstermeye çalışır. Kararı jüri verir. Davalar kurgudur; gerçek kişiler hakkında dava kurmayın.
# Roller
| Rol | Görevi
| Judge | Duruşmayı yönetir, itirazlara karar verir.
| Prosecutors | Suçlamayı anlatır, tanıklarına soru sorar.
| Defence lawyers | Sanığı savunur.
| Defendant | Hakkında dava açılan kişi.
| Witnesses | Gördüklerini anlatır, ifadesine sadık kalır.
| Jury | Dinler, not alır, karar verir.
# Duruşma sırası
1. Judge duruşmayı açar, suçlamayı okur.
1. İki taraf açılış konuşması yapar.
1. Savcılığın tanıkları dinlenir, savunma çapraz sorgu yapar.
1. Savunmanın tanıkları dinlenir, savcılık çapraz sorgu yapar.
1. Kapanış konuşmaları yapılır.
1. Jüri görüşür ve kararı nedeniyle açıklar.
# Kullanışlı cümleler
> Do you promise to tell the truth?
> Where were you on that day?
> Objection, Your Honour! That is only an opinion.
> No further questions.
> We find the defendant guilty / not guilty, because ...
# İpuçları
- Jüri yalnız duruşmada duyduklarına göre karar verir.
- Kesin kanıt yoksa karar "not guilty" olur.`,
 f:[selF('case','Dava',{auto:'Rastgele seç',...Object.fromEntries(CASES.map((c,i)=>[i,c.en]))},'auto'),namesF('Öğrenci adları (isteğe bağlı)','Her satıra bir ad. Roller kurayla dağıtılır.')],
 make(v,r){
  const c=v.case==='auto'?mix(CASES,r)[0]:CASES[+v.case],who=mix(names(v.names,40),r),W=c.w,roles=['Judge','Prosecutor 1','Prosecutor 2','Defence lawyer 1','Defence lawyer 2','Defendant: '+c.who.split(',')[0],...W.map(w=>'Witness: '+low(w[1]).replace(/^(baby|mother|goldilocks|mrs|alex)/,m=>cap(m)))],jury=who.slice(roles.length);
  const wit=s=>W.filter(w=>w[0]===s).map(w=>`*${cap(w[1])}*\n> ${w[2]}`).join('\n');
  return {title:c.en,text:`# Case file
| Defendant | ${cap(c.who)}
| Charge | ${cap(c.ch)}
${c.h}
# Roles
${tbl(['Role','Student'],...roles.map((x,i)=>[x,who[i]||'']),['Jury',jury.join(', ')])}
# Evidence
${c.e.map(x=>'1. '+x).join('\n')}
# Prosecution witnesses
${wit('P')}
# Defence witnesses
${wit('D')}
# Trial script
*Judge*
> Good morning. The court is now open. Today's case is "${c.en}". The charge is ${c.ch}. How do you plead?
*Defendant*
> Not guilty, Your Honour.
*Prosecution opening*
> Members of the jury, listen to the facts. ${c.p} We will show you the evidence, and we will ask you for a verdict of guilty.
*Defence opening*
> Members of the jury, every story has two sides. ${c.d} We ask you to keep an open mind.
*Questions for witnesses*
- What exactly did you see or hear?
- How can you be sure?
${c.q.map(q=>'- '+q).join('\n')}
*Closing speeches*
> You have heard the witnesses and seen the evidence. The most important fact is ... Therefore, the defendant is guilty / not guilty.
# Jury sheet
${tbl(['Question','Notes'],['Which fact is certain?',''],['Which witness was the most believable?',''],['Is there any real doubt?',''],['Our verdict and reason',''],['If guilty, what is a fair result?',''])}`};}},
{id:'science',i:'🔬',en:'Science fair',tr:'Bilim fuarı',sum:'Araştırma sorusu, hipotez, değişkenler, poster ve sunum.',time:'1-3 hafta',n:'1-4 kişilik gruplar',
 guide:`# Nasıl yapılır?
Her grup tek bir soruyu deneyle araştırır, sonucu posterle ve kısa bir İngilizce sunumla anlatır. Ziyaretçiler masaları gezer ve soru sorar.
# Bilimsel yöntem
1. *Question:* Ölçülebilir bir soru sor.
1. *Hypothesis:* Ne olacağını tahmin et ve nedenini yaz.
1. *Variables:* Tek bir şeyi değiştir, bir şeyi ölç, gerisini sabit tut.
1. *Experiment:* En az üç kez tekrarla ve her sonucu yaz.
1. *Results:* Tablo ve grafik yap.
1. *Conclusion:* Hipotez doğru çıkmadıysa da yaz. Bu da bir sonuçtur.
# Kullanışlı cümleler
> We wanted to find out if ...
> We predicted that ..., because ...
> As you can see in this graph, ...
> Our results support / do not support our hypothesis.
# İpuçları
- Isı, kesici alet ya da kimyasal varsa yanınızda bir yetişkin olsun.
- Poster iki metre uzaktan okunmalı: az yazı, büyük grafik.`,
 f:[selF('q','Araştırma sorusu',{auto:'Rastgele seç',...Object.fromEntries(SCI.map((s,i)=>[i,s.tr]))},'auto'),namesF('Grup üyeleri (isteğe bağlı)'),pickF('weeks','Süre',{1:'1 hafta',2:'2 hafta',3:'3 hafta'},'2')],
 make(v,r){
  const s=v.q==='auto'?mix(SCI,r)[0]:SCI[+v.q],who=names(v.names,6),P=(who.length?who:['Student 1','Student 2','Student 3']),sp=x=>x.split(';').map(y=>y.trim()),w=+v.weeks,days=w*7;
  return {title:'Science fair: '+s.en,text:`# Project card
| Our question | ${s.en}
| Group | ${P.join(', ')}
| Time | ${w} week${w>1?'s':''}
# Hypothesis
> We think that ${s.hyp}.
# Variables
| What we change | ${cap(s.ind)}
| What we measure | ${cap(s.dep)}
| What stays the same | ${cap(sp(s.con).join(', '))}
# Materials
${sp(s.mat).map(x=>'- '+cap(x)).join('\n')}
# Method
${sp(s.steps).map(x=>'1. '+x).join('\n')}
- Safety: work with an adult when you use warm water, glass or sharp tools, and wash your hands at the end.
# Results table
${tbl(['Test','Try 1','Try 2','Try 3','Average'],['A','','','',''],['B','','','',''],['C','','','',''])}
# Science behind it
${s.why}
# Poster plan
${tbl(['Left','Middle','Right'],['Question and hypothesis','Big graph or photos','Results in two sentences'],['Materials','Method in five steps','What we would do next'])}
# Presentation script
${[`Hello, and welcome to our table. We are ${P.length>1?P.slice(0,-1).join(', ')+' and '+P[P.length-1]:P[0]}.`,`Our question was: ${s.en}`,`Our prediction was this: ${s.hyp}.`,`We changed ${s.ind} and measured ${s.dep}.`,'We repeated the test three times and found that [write your result].',`${s.why} Do you have any questions?`].map((x,i)=>'*'+P[i%P.length]+'*\n> '+x).join('\n')}
# Work plan
${tbl(['Gün','İş'],['1','Soruyu ve hipotezi yaz, malzemeleri topla'],[Math.max(2,Math.round(days*.25))+'','Deneyi başlat, ilk ölçüm'],[Math.round(days*.6)+'','Ölçümleri bitir, ortalamaları hesapla'],[Math.round(days*.8)+'','Grafik ve poster'],[days+'','Sunum provası ve fuar'])}`};}},
{id:'book',i:'📚',en:'Book club',tr:'Kitap kulübü',sum:'Okuma planı, görev dağılımı ve her buluşma için sorular.',time:'3-8 buluşma',n:'4-8 kişilik gruplar',
 guide:`# Nasıl yapılır?
Grup aynı kitabı okur ve belirli aralıklarla buluşur. Her buluşmada herkesin ayrı bir görevi vardır; görevler her hafta değişir.
# Roller
| Rol | Görevi
| Discussion leader | Üç soru hazırlar, herkese söz verir.
| Summariser | Bölümü beş cümleyle özetler.
| Word finder | Beş yeni sözcük bulur ve cümlede gösterir.
| Connector | Kitabı kendi yaşamımızla ya da bir filmle bağlar.
| Illustrator | Bir sahneyi çizer, arkadaşları hangi sahne olduğunu bulur.
| Quote hunter | Etkileyici bir cümle seçer ve nedenini söyler.
# Bir buluşma (40 dakika)
1. Özet: 5 dakika
1. Rollerin sunumu: 15 dakika
1. Tartışma: 15 dakika
1. Bir sonraki bölümün tahmini: 5 dakika
# Kullanışlı cümleler
> I agree with you, and I would add that ...
> I saw it differently, because ...
> On page ..., it says ...
> What do you think, Elif?
# İpuçları
- Bitirmeyen öğrenci de gelsin. Özet kısmı onu yetiştirir.
- Kitabın düzeyi, sayfada en çok beş bilinmeyen sözcük olacak kadar olmalı.`,
 f:[{n:'title',t:'plain',l:'Kitabın adı',d:'The Secret Garden',h:'Hangi kitabı okuyacaksanız onu yazın.',max:70,req:1},pickF('kind','Tür',{story:'Roman ya da hikâye',fact:'Bilgi kitabı'},'story'),{n:'pages',t:'num',l:'Sayfa sayısı',d:120,min:10,max:1500},pickF('meet','Buluşma sayısı',{3:'3',4:'4',6:'6',8:'8'},'4'),namesF('Üyeler (isteğe bağlı)')],
 make(v,r){
  const n=+v.meet,who=names(v.names,8),R=['Discussion leader','Summariser','Word finder','Connector','Illustrator','Quote hunter'],P=who.length?who:['Member 1','Member 2','Member 3','Member 4'],Q=mix(D.BOOKQ[v.kind],r),pg=i=>Math.round(v.pages*i/n);
  return {title:'Book club: '+v.title,text:`# Reading plan
| Book | ${v.title}
| Pages | ${v.pages}, about ${Math.ceil(v.pages/n/7)} page${Math.ceil(v.pages/n/7)>1?'s':''} a day if you meet once a week
*Meetings*
${tbl(['Meeting','Pages'],...Array.from({length:n},(_,i)=>[i+1,(pg(i)+1)+'-'+pg(i+1)]))}
# Roles
${tbl(['Member',...Array.from({length:n},(_,i)=>'Meeting '+(i+1))],...P.map((p,j)=>[p,...Array.from({length:n},(_,i)=>R[(j+i)%R.length])]))}
${Array.from({length:n},(_,i)=>`# Meeting ${i+1}: pages ${pg(i)+1}-${pg(i+1)}\n${[0,1,2].map(k=>'1. '+Q[(i*3+k)%Q.length]).join('\n')}\n- Before the next meeting: ${i===n-1?'choose the project you will finish':['write three sentences about your favourite part','learn five new words from this part','draw one scene without words','write a question for another member','guess the next chapter in two sentences'][i%5]}.`).join('\n')}
# Final project ideas
${mix(['Make a one-minute trailer for the book','Write a letter to the writer','Design a new cover and explain it','Act out one scene','Write a different ending','Interview a character or the writer','Make a quiz with ten questions'],r).slice(0,4).map(x=>'- '+x).join('\n')}
# Review card
${tbl(['Question','Your answer'],['Stars (1-5)',''],['The best part',''],['The part I would change',''],['I recommend this book to ...',''])}`};}},
{id:'news',i:'📰',en:'School newspaper',tr:'Okul gazetesi ve haber bülteni',sum:'Haber türü, başlık, röportaj soruları, taslak ve bülten metni.',time:'1-2 ders saati',n:'3-8 kişilik ekipler',
 guide:`# Nasıl yapılır?
Ekip okuldan bir haber seçer, röportaj yapar, yazar ve yayımlar. Aynı haber hem gazete sayfası hem de video bülten olabilir.
# Ekip
| Rol | Görevi
| Editor | Haberi seçer, yazıyı kontrol eder.
| Reporter | Soruları sorar, not alır.
| Photographer | İzin alarak fotoğraf çeker.
| Writer | Haberi yazar.
| Presenter | Bülteni sunar.
# Haberin iskeleti
1. *Headline:* Kısa ve geniş zamanda. "Students Plant 100 Trees"
1. *Lead:* Who, what, where, when, why sorularının cevabı tek cümlede.
1. *Body:* Ayrıntılar ve alıntılar, önemliden daha az önemliye.
1. *Ending:* Bundan sonra ne olacak?
# Kullanışlı cümleler
> Can I ask you a few questions for the school newspaper?
> Could you spell your name, please?
> Can I use this sentence in my article?
> This is Can, reporting from the school garden.
# İpuçları
- Alıntıyı değiştirme. Emin değilsen kişiye tekrar sor.
- Fotoğraf ve ad yayımlamadan önce izin al. Küçük yaştakiler için velinin izni gerekir.`,
 f:[pickF('kind','Haberin türü',Object.fromEntries(NEWS.map(n=>[n.id,n.tr])),'event'),{n:'topic',t:'text',l:'Haberin konusu',d:'the Spring Festival',list:['the Spring Festival','the book fair','the lunch queue','our new library','the volleyball final','our school caretaker'],h:'İngilizce yaz: the book fair, the lunch queue, our school caretaker',en:1,max:60},{n:'place',t:'text',l:'Yer',d:'our school',list:['our school','the school garden','the sports hall','the town library'],h:'İngilizce yaz.',en:1,max:40},{n:'paper',t:'plain',l:'Gazetenin adı',d:'The School Bell',h:'',max:40},namesF('Ekip üyeleri (isteğe bağlı)')],
 make(v,r){
  const n=NEWS.find(x=>x.id===v.kind),who=names(v.names,10),D2=mix(['Monday','Tuesday','Wednesday','Thursday','Friday'],r)[0],title=s=>s.replace(/(^|\s)(\w+)/g,(m,a,b)=>a+(/^(of|to|the|in|on|a|an|and|for|at)$/i.test(b)?b.toLowerCase():cap(b))),bare=v.topic.replace(/^the /i,''),fill=s=>s.replace(/\{T\}/g,title(bare)).replace(/\{P\}/g,title(v.place)).replace(/\{t\}/g,v.topic).replace(/\{p\}/g,v.place).replace(/\{d\}/g,D2),sent=s=>cap(fill(s.replace(/^\{T\}/,'{t}')));
  const heads=n.t.map(fill).map(cap),R=['Editor','Reporter','Photographer','Writer','Presenter'];
  return {title:v.paper+': '+heads[0],text:`# Front page plan
| Newspaper | ${v.paper||'The School Bell'}
| Story | ${cap(v.topic)}
| Place | ${cap(v.place)}
# Team
${tbl(['Role','Name'],...R.map((x,i)=>[x,who.filter((_,j)=>j%R.length===i).join(', ')]))}
# Headlines to choose from
${heads.map(x=>'- '+x).join('\n')}
# Interview questions
${n.q.map(x=>'1. '+x).join('\n')}
1. Is there anything you want to add?
# Article draft
*${heads[0]}*
${sent(n.l)}
${n.b.map(fill).join('\n')}
${fill(n.e)}
# TV news script
*Presenter*
> Good evening. You are watching ${v.paper||'The School Bell'} News. Our top story tonight: ${dot(heads[1])} Our reporter is at ${v.place}. ${who[1]||'Reporter'}, what can you tell us?
*Reporter*
> Thank you. ${sent(n.l)} I am here with someone who knows the story well. ${n.q[0]}
*Guest*
> [Answer in two or three sentences.]
*Reporter*
> And one more question. ${n.q[2]}
*Guest*
> [Answer.]
*Presenter*
> Thank you. That is all for tonight. Stay curious, and see you next week!
# Before you publish
- We checked every name and date.
- We have permission for every photo and quote.
- The headline tells the truth.
- Someone who was not in the team has read the text.`};}},
{id:'hunt',i:'🗺️',en:'Treasure hunt',tr:'Hazine avı',sum:'Okuldaki yerler için bilmeceler, görevler ve gizli sözcük.',time:'1 ders saati',n:'2-6 takım',
 guide:`# Nasıl yapılır?
Takımlar bilmeceyi çözer, doğru yere gider, oradaki görevi yapar ve bir harf kazanır. Bütün harfler toplanınca gizli sözcük çıkar ve hazine kutusunun şifresi olur.
# Hazırlık
1. Generator'da okulunuzda olan yerleri seçin.
1. İstasyon kartlarını yazdırıp kesin ve yerlerine yapıştırın.
1. Her takıma farklı bir başlangıç noktası verin, böylece kalabalık olmaz.
1. Hazine kutusuna küçük ödüller koyun.
# Kurallar
1. Koridorda koşmak yok. Koşan takım 30 saniye bekler.
1. Takım birlikte gezer ve İngilizce konuşur.
1. Görev bitmeden harf verilmez.
# Kullanışlı cümleler
> I think the answer is ...
> Let's go upstairs!
> We have finished the task. Can we have our letter?
> What word can we make with these letters?
# İpuçları
- Müdür odası ve öğretmenler odası için önceden haber verin.
- Küçük sınıflarda her takıma bir öğretmen eşlik etsin.`,
 f:[{n:'places',t:'multi',l:'Okulunuzdaki yerler (4-8 yer seçin)',o:Object.fromEntries(HUNT.map((h,i)=>[i,cap(h.tr)])),d:['0','1','2','4','5','8'],min:4,max:8},namesF('Takım adları (isteğe bağlı)')],
 make(v,r){
  const P=mix(v.places.map(i=>HUNT[+i]),r),n=P.length,word=mix(D.CODES[n],r)[0],L=mix(word.split(''),r),tn=names(v.names,6),T=tn.length>1?tn:['Team 1','Team 2','Team 3'];
  return {title:'Treasure hunt: '+n+' stations',text:`# Teacher's key
| Secret word | ${word}
*Letters*
${tbl(['Station','Place','Letter'],...P.map((p,i)=>[i+1,p.en+' ('+p.tr+')',L[i]]))}
# Routes
${tbl(['Team','Order of stations'],...T.map((t,j)=>[t,P.map((_,i)=>(i+Math.floor(j*n/T.length))%n+1).join(' → ')]))}
# Welcome speech
> Welcome, explorers! Somewhere in our school there is a treasure. Solve ${n} riddles, finish ${n} tasks and collect ${n} letters. Put the letters in the right order, and tell me the secret word. Ready? Go!
${P.map((p,i)=>`# Station ${i+1} card\n> Riddle: ${p.rid}\n- Task: ${p.task}\n- Your letter comes from the station keeper when the task is finished.`).join('\n')}
# Team sheet
${tbl(['Station','Place','Letter'],...P.map((_,i)=>[i+1,'','']),['Secret word','',''])}
# After the hunt
- Which riddle was the hardest?
- Write a riddle for another place in our school.
- Tell your route to a friend with first, then, after that and finally.`};}},
{id:'pitch',i:'💡',en:'Business pitch',tr:'Girişimcilik sunumu',sum:'Ürün fikri, slogan, basit bütçe ve jüri önünde sunum.',time:'2 ders saati',n:'3-5 kişilik gruplar',
 guide:`# Nasıl yapılır?
Gruplar bir sorunu çözen ürün ya da hizmet tasarlar ve üç dakikada jüriye anlatır. Jüri soru sorar ve sınıfın hayali parasını en beğendiği fikirlere dağıtır.
# Hazırlık
1. Sorunu tek cümleyle yaz. Sorun yoksa ürün de yoktur.
1. Ürünün kimin için olduğunu seç. "Herkes" cevap değildir.
1. Basit bir çizim ya da kartondan bir örnek yap.
1. Fiyatı ve maliyeti hesapla.
1. Slogan bul, sunumu paylaş, prova yap.
# Jüri ne sorar?
- Neden başka bir ürün değil de bu?
- İlk müşterilerini nasıl bulacaksın?
- En büyük riskin ne?
# Kullanışlı cümleler
> Have you ever had this problem?
> Our product is different, because ...
> It costs only ... credits.
> We are looking for ... credits to make the first hundred.
# İpuçları
- Rakamlar kurgudur, birim olarak "credit" kullanılır.
- Jüri olumlu bir şey söylemeden eleştiriye başlamasın.`,
 f:[{...topicF('topic','Ürün ya da hizmet',PITCH,'Listeden seç ya da İngilizce yaz: a pen that corrects spelling'),d:PITCH[0].en},{n:'brand',t:'plain',l:'Marka adı (isteğe bağlı)',d:'',h:'Boş bırakırsan bir ad önerilir.',max:24},{n:'units',t:'num',l:'İlk ay satılacak adet',d:100,min:10,max:5000},namesF('Grup üyeleri (isteğe bağlı)')],
 make(v,r){
  const f=find(PITCH,v.topic),p=f||{en:low(v.topic),prob:'[Write the problem in one sentence.]',who:'[your customers]',how:'[Explain how it works in one sentence.]',slo:mix(['Simple. Smart. Yours.','Make every day easier.','Small idea, big smile.'],r)[0],pr:20,co:12},pr=+p.pr,co=+p.co,u=v.units,brand=v.brand||mix(['Brightly','Nuvo','Zippi','Lumo','Tiko','Mavi Box','Kiko'],r)[0],who=names(v.names,6),P=who.length?who:['Speaker 1','Speaker 2','Speaker 3'],nf=x=>x.toLocaleString('en-US');
  const part=[`Good morning, judges. Let me start with a problem. ${p.prob}`,`We are ${brand}, and our answer is ${p.en}. ${p.how}`,`It is made for ${p.who}. Our slogan is: "${p.slo}"`,`One costs ${pr} credits. If we sell ${nf(u)} in the first month, we earn ${nf(u*(pr-co))} credits after the cost of production.`,`We need ${nf(u*co)} credits to begin. Join us, and let's make it real. Thank you. We are ready for your questions.`];
  return {title:'Pitch: '+brand,text:`# Idea card
| Brand | ${brand}
| Product | ${cap(p.en)}
| Slogan | ${p.slo}
| Customers | ${cap(p.who)}
# Problem and solution
| Problem | ${p.prob}
| Solution | ${p.how}
| Why us? | [Write one thing that other products do not have.]
# Budget (imaginary credits)
${tbl(['Item','Credits'],['Price of one',pr],['Cost of one',co],['Profit from one',pr-co],['Units in the first month',nf(u)],['Total income',nf(u*pr)],['Total cost',nf(u*co)],['Total profit',nf(u*(pr-co))])}
# Pitch script
${part.map((x,i)=>'*'+P[i%P.length]+'*\n> '+x).join('\n')}
# Questions from the judges
- Who else sells something similar?
- How will your first ten customers find you?
- What happens to the product when it breaks?
- How is your idea good for nature or for people?
- What will you do if you sell only half?
# Poster checklist
- One big picture of the product
- The name and the slogan
- The problem in five words
- The price
# Judge sheet
${tbl(['Criterion','1-10'],['Clear problem',''],['Creative idea',''],['Realistic numbers',''],['Teamwork and English',''],['Answers to questions',''])}`};}},
{id:'talent',i:'🌟',en:'Talent show',tr:'Yetenek gösterisi',sum:'Program sırası, sunucu metni ve jüri kartı.',time:'1-2 saat',n:'5-20 gösteri',
 guide:`# Nasıl yapılır?
Öğrenciler tek başına ya da grupla kısa bir gösteri sunar. İki sunucu programı İngilizce yönetir. Jüri puan verebilir ya da herkes için ayrı bir ödül adı bulunabilir.
# Ekip
| Rol | Görevi
| Hosts (MCs) | Gösterileri tanıtır, araları doldurur.
| Stage manager | Sırayı takip eder, sıradakini hazırlar.
| Sound and light | Müziği ve ışığı açar.
| Judges | Olumlu bir yorum ve bir öneri söyler.
# Hazırlık
1. Bir hafta önce kısa bir seçme ve ses denemesi yapın.
1. Her gösteri en çok üç ya da dört dakika sürsün.
1. Benzer gösterileri arka arkaya koymayın. Generator sırayı buna göre dizer.
1. Müzikleri tek bir bilgisayarda toplayın.
# Kullanışlı cümleler
> Please welcome to the stage ...
> Give them a big round of applause!
> We will be right back after a short break.
> What a performance!
# İpuçları
- Kalabalıktan çekinen öğrenciler sahne arkasında çok işe yarar.
- Şarkı sözlerinin ve kıyafetlerin okula uygun olduğunu önceden kontrol edin.`,
 f:[{n:'show',t:'plain',l:'Gösterinin adı',d:'Our Talent Night',h:'',max:40,req:1},{n:'acts',t:'acts',l:'Gösteriler',h:'Her satıra: Ad - tür. Türler: şarkı, dans, sihir, enstrüman, şiir, komedi, tiyatro, spor. Örnek: Elif - şarkı',d:'Elif - şarkı\nCan and Efe - komedi\nMina - dans\nAda - enstrüman\nKerem - sihir\nZeynep - şiir'},{n:'hosts',t:'plain',l:'Sunucular',d:'Deniz and Lena',h:'İki ad yaz: Deniz and Lena',max:50},{n:'min',t:'num',l:'Bir gösterinin süresi (dakika)',d:4,min:1,max:15},{n:'start',t:'time',l:'Başlangıç saati',d:'19:00'}],
 make(v,r){
  const left={};for(const a of mix(v.acts,r))(left[a.k]||=[]).push(a);const A=[];let last='';for(let i=0;i<v.acts.length;i++){const k=Object.keys(left).filter(x=>left[x].length).sort((a,b)=>(a===last)-(b===last)||left[b].length-left[a].length)[0];A.push(left[k].pop());last=k;}
  const H=v.hosts.split(/\s+(?:and|ve)\s+|,/).map(x=>x.trim()).filter(Boolean),h1=H[0]||'Host 1',h2=H[1]||'Host 2',half=A.length>7?Math.ceil(A.length/2):0;let [h,m]=v.start.split(':').map(Number),c=h*60+m;const at=d=>{const s=String(Math.floor(c/60)%24).padStart(2,'0')+':'+String(c%60).padStart(2,'0');c+=d;return s;},pr=[[at(5),'Opening',h1+' and '+h2]];
  A.forEach((a,i)=>{pr.push([at(v.min+2),a.k==='other'?'Special act':cap(a.k),a.n]);if(half&&i===half-1)pr.push([at(15),'Break','']);});pr.push([at(10),'Results and closing','Everyone']);const plural=n=>/ and | ve |,|&/.test(n);
  return {title:v.show,text:`# Programme
${tbl(['Time','Act','Who'],...pr)}
# Host script
*${h1}*
> Good evening, ladies and gentlemen, teachers, families and friends! Welcome to ${v.show}!
*${h2}*
> Tonight we have ${A.length} wonderful act${A.length>1?'s':''}. Please turn off the sound of your phones, and save your energy for clapping!
${A.map((a,i)=>`*${i%2?h2:h1}*\n> ${i===0?'Let\'s begin!':i===A.length-1?'And now, our last act of the night.':['Are you ready for more?','The next act is special.','Let\'s continue.','Now it is time for something different.'][i%4]} ${D.ACTS[a.k][1]}: please welcome ${a.n}!\n- After the act: "${D.ACTS[a.k][2]} Thank you, ${a.n}!"${half&&i===half-1?'\n> We will have a short break now. Please come back in fifteen minutes!':''}`).join('\n')}
*${h1} and ${h2}*
> That was our show! Thank you to our performers, our teachers and the team behind the stage. Good night, everybody!
# If something goes wrong
- Sound problem: "While our team fixes the music, let's hear some noise from the back row!"
- A performer is not ready: "Good things take time. Who can tell us a joke?"
- Someone forgets the words: "Let's help with a big round of applause!"
# Judge sheet
${tbl(['Act','Creativity','Performance','Energy','A kind comment'],...A.map(a=>[a.n,'','','','']))}
# Award ideas
- Brightest Smile, Best Team, Bravest Performer, Most Surprising Act, Audience Favourite`};}}
];
const ACTKEY=[['song',/şark|sark|song|sing|vokal/],['dance',/dans|dance|halk oyun|zeybek/],['magic',/sihir|magic|illüzyon/],['music',/enstr|çal|gitar|piyano|keman|guitar|piano|violin|davul|drum|müzik|music/],['poem',/şiir|siir|poem|poetry/],['comedy',/komedi|comedy|stand|taklit|fıkra/],['drama',/tiyatro|drama|oyun|skeç|theatre/],['sport',/spor|akrobasi|jimnastik|sport|gym|top/]];
const acts=s=>String(s||'').split('\n').map(l=>{const m=l.split(/\s+[-–:]\s+|:\s*/),n=clean(m[0],40),k=key(m.slice(1).join(' '));return n&&{n,k:(ACTKEY.find(x=>x[1].test(k))||['other'])[0]};}).filter(Boolean).slice(0,24);
const get=id=>ACT.find(a=>a.id===id);
const blank=a=>Object.fromEntries(a.f.map(f=>[f.n,Array.isArray(f.d)?f.d.slice():f.d]));
/** Formu denetler. {value} ya da {error,field} döndürür. */
function check(id,form){
 const v={};for(const f of get(id).f){let x=form[f.n];const err=t=>({error:t,field:f.n});
  if(f.t==='names')v[f.n]=names(x,60).join('\n');
  else if(f.t==='pick'||f.t==='sel')v[f.n]=f.o[x]!==undefined?String(x):String(f.d);
  else if(f.t==='multi'){v[f.n]=[].concat(x||[]).filter(k=>f.o[k]!==undefined).map(String);if(v[f.n].length<(f.min||1))return err(f.min?'En az '+f.min+' tane seç.':'En az bir kategori seç.');if(f.max&&v[f.n].length>f.max)return err('En çok '+f.max+' tane seçebilirsin.');}
  else if(f.t==='num'){const n=Math.round(+x);if(!Number.isFinite(n)||x===''||n<f.min||n>f.max)return err(f.l+' '+f.min+' ile '+f.max+' arasında olmalı.');v[f.n]=n;}
  else if(f.t==='time')v[f.n]=/^([01]\d|2[0-3]):[0-5]\d$/.test(x)?x:f.d;
  else if(f.t==='acts'){v[f.n]=acts(x);if(v[f.n].length<2)return err('En az iki gösteri yaz.');}
  else{let s=clean(x,f.max||60);if(f.tr){const k=find(f.tr,s);if(k)s=k.en;}if(!s&&(f.en||f.req))return err(f.l+' boş kalmasın.');if(f.en&&/[çğıöşüÇĞİÖŞÜ]/.test(s)&&!(f.tr&&find(f.tr,s)))return err(f.l+' İngilizce yazılmalı, çünkü metnin içinde kullanılıyor. Listeden de seçebilirsin.');v[f.n]=s;}
 }
 return {value:v};
}
/** Aynı veri ve seed her zaman aynı metni verir. */
const generate=(id,v,seed)=>{const x=get(id).make(v,random(seed+id));return {title:x.title.slice(0,140),text:x.text.replace(/[ \t]+$/gm,'').replace(/\n{2,}/g,'\n').trim()};};
/** İşaretli metni güvenli HTML'ye çevirir. */
function render(text,esc){
 const inl=s=>esc(s).replace(/\*([^*\n]+)\*/g,'<b>$1</b>'),out=[];let k='',buf=[];
 const flush=()=>{if(!k)return;if(k==='|'){const n=Math.max(...buf.map(r=>r.length)),head=n>2||/^(Role|Rol|Söz|Süre|Meeting|Card|Part|Question|Criterion|Team|Gün|Item|Sentence)$/.test(buf[0][0]);out.push('<div class="scroll"><table class="act-t'+(head?'':' kv')+'">'+buf.map((r,i)=>'<tr>'+Array.from({length:n},(_,j)=>{const h=head?i===0:j===0;return '<'+(h?'th':'td')+'>'+inl(r[j]||'')+'</'+(h?'th':'td')+'>';}).join('')+'</tr>').join('')+'</table></div>');}else if(k==='>')out.push('<blockquote class="act-q" lang="en">'+buf.map(x=>'<p>'+inl(x)+'</p>').join('')+'</blockquote>');else out.push((k==='1'?'<ol>':'<ul>')+buf.map(x=>'<li>'+inl(x)+'</li>').join('')+(k==='1'?'</ol>':'</ul>'));k='';buf=[];};
 const add=(t,x)=>{if(k!==t)flush();k=t;buf.push(x);};
 for(const raw of String(text||'').slice(0,60000).split(/\r?\n/)){const l=raw.trim();let m;if(!l){flush();continue;}
  if(l[0]==='#'){flush();out.push('<h2>'+inl(l.replace(/^#+\s*/,''))+'</h2>');}
  else if(l[0]==='|')add('|',l.slice(1).split('|').map(x=>x.trim()));
  else if(l[0]==='>')add('>',l.slice(1).trim());else if(/^- /.test(l))add('-',l.slice(2));else if(m=l.match(/^\d+\. (.*)$/))add('1',m[1]);
  else{flush();out.push('<p>'+inl(l)+'</p>');}}
 flush();return out.join('');
}
function create({app,esc,store,refresh}){
 const K='activities-v1',forms={};let edit=null,tm=null,tLeft=60,tSet=60;
 const list=()=>{const l=store.get(K,[]);return Array.isArray(l)?l.filter(x=>x&&x.id&&get(x.a)&&typeof x.text==='string'):[];},put=l=>store.set(K,l.slice(0,40)),byId=(a,id)=>list().find(x=>x.id===id&&x.a===a);
 const say=t=>{const m=document.getElementById('actmsg');if(m)m.textContent=t;},uid=()=>Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);
 const lab=(f,h)=>'<label class="dmf"><b>'+esc(f.l)+'</b>'+h+(f.h?'<span class="muted">'+esc(f.h)+'</span>':'')+'</label>';
 const field=(f,x)=>{const n='name="'+f.n+'"';
  if(f.t==='pick'||f.t==='multi')return '<fieldset class="exs"><legend>'+esc(f.l)+'</legend><div class="row">'+Object.entries(f.o).map(([k,l])=>'<label class="exo"><input type="'+(f.t==='pick'?'radio':'checkbox')+'" '+n+' value="'+esc(k)+'"'+((f.t==='pick'?String(x)===k:(x||[]).includes(k))?' checked':'')+'> '+esc(l)+'</label>').join('')+'</div></fieldset>';
  if(f.t==='sel')return lab(f,'<select '+n+'>'+Object.entries(f.o).sort((a,b)=>(b[0]==='auto')-(a[0]==='auto')).map(([k,l])=>'<option value="'+esc(k)+'"'+(k===String(x)?' selected':'')+'>'+esc(l)+'</option>').join('')+'</select>');
  if(f.t==='names'||f.t==='acts')return lab(f,'<textarea '+n+' rows="'+(f.t==='acts'?6:4)+'" class="act-n">'+esc(x)+'</textarea>');
  if(f.t==='num')return lab(f,'<input type="number" inputmode="numeric" '+n+' value="'+esc(String(x))+'" min="'+f.min+'" max="'+f.max+'">');
  if(f.t==='time')return lab(f,'<input type="time" '+n+' value="'+esc(x)+'">');
  return lab(f,'<input '+n+' value="'+esc(x)+'" maxlength="'+(f.max||60)+'" autocomplete="off"'+(f.list?' list="act-'+f.n+'"':'')+'>')+(f.list?'<datalist id="act-'+f.n+'">'+f.list.map((y,i)=>'<option value="'+esc(y)+'"'+(f.tr?' label="'+esc(f.tr[i].tr)+'"':'')+'>').join('')+'</datalist>':'');};
 const saved=a=>{const l=list().filter(x=>!a||x.a===a);return l.length?'<div class="sec"><h2>Hazırladıkların</h2><div class="grid">'+l.map(x=>'<a class="card unit" href="#activities/'+x.a+'/'+esc(x.id)+'"><span class="n">'+get(x.a).i+' '+esc(get(x.a).en)+'</span><h3>'+esc(x.title)+'</h3></a>').join('')+'</div></div>':'';};
 const home=()=>'<h1>School Activities</h1><p>Okulda İngilizce yapabileceğiniz etkinlikler. Her birinde nasıl yapıldığını anlatan bir rehber ve kendi generator\'ı var: bilgileri gir, yazdırmaya hazır dosyan çıksın.</p><div class="grid act-g">'+ACT.map(a=>'<a class="card unit" href="#activities/'+a.id+'"><span class="act-i" aria-hidden="true">'+a.i+'</span><h3>'+esc(a.en)+'</h3><p><b>'+esc(a.tr)+'</b></p><p>'+esc(a.sum)+'</p><span class="chip">'+esc(a.time)+'</span></a>').join('')+'<a class="card unit" href="#drama-maker"><span class="act-i" aria-hidden="true">🎭</span><h3>Drama club</h3><p><b>Drama kulübü</b></p><p>Konuyu ve karakterleri yaz, sahnelere ayrılmış bir oyun metni hazırlansın.</p><span class="chip">1-3 ders saati</span></a><a class="card unit" href="#worksheets"><span class="act-i" aria-hidden="true">🧩</span><h3>Worksheet generator</h3><p><b>Çalışma kâğıdı ve etkinlik</b></p><p>Gramer ya da kelime konusunu seç; alıştırma, bingo, konuşma kartı ve kutu oyunu hazırlansın.</p><span class="chip">1 ders saati</span></a></div>'+saved();
 const page=a=>{const x=forms[a.id]||=blank(a);return '<a class="crumb" href="#activities">‹ School Activities</a><h1>'+a.i+' '+esc(a.en)+'</h1><p><b>'+esc(a.tr)+'</b> · '+esc(a.time)+' · '+esc(a.n)+'</p><div class="row act-j"><a class="btn" href="#activities/'+a.id+'" data-act="goto">'+esc(a.en)+' generator</a>'+(a.oyun?'<a class="btn sec" href="#'+a.oyun[0]+'">'+esc(a.oyun[1])+'</a>':'')+'</div><section class="act-guide">'+render(a.guide,esc)+'</section><form id="actform" class="qcard" novalidate><h2>'+esc(a.en)+' generator</h2>'+a.f.map(f=>field(f,x[f.n])).join('')+'<button class="btn" style="margin-top:14px">Hazırla</button><p id="actmsg" role="status"></p></form>'+saved(a.id);};
 const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
 const timer=()=>'<div class="act-tm"><b id="acttm" role="timer">'+mmss(tLeft)+'</b><div class="row">'+[30,45,60,90,120,180].map(s=>'<button class="btn sm alt" data-act="set" data-v="'+s+'">'+mmss(s)+'</button>').join('')+'<button class="btn sm" data-act="run">'+(tm?'Durdur':'Başlat')+'</button></div></div>';
 const result=(a,x)=>'<div class="ex-ui"><a class="crumb" href="#activities/'+a.id+'">‹ '+esc(a.en)+'</a><h1>'+esc(x.title)+'</h1><div class="qcard"><div class="row"><button class="btn" data-act="print">Yazdır</button><button class="btn alt" data-act="edit">Metni düzenle</button><button class="btn alt" data-act="copy">Metni kopyala</button><button class="btn alt" data-act="again">Aynı bilgilerle yenisini hazırla</button><button class="btn alt" data-act="del">Sil</button></div><p id="actmsg" role="status"></p><p class="muted" style="margin:8px 0 4px">Konuşma süresi sayacı</p>'+timer()+'</div></div><section class="ex-paper dmp act-p"><h1>'+esc(x.title)+'</h1>'+render(x.text,esc)+'</section>';
 const editor=(a,x)=>'<a class="crumb" href="#activities/'+a.id+'/'+esc(x.id)+'" data-act="cancel">‹ Vazgeç</a><h1>Metni düzenle</h1><p><b># Başlık</b>, <b>- madde</b>, <b>1. sıra</b>, <b>&gt; okunacak söz</b>, <b>| tablo | hücresi</b>. Kalın yazı için sözcüğü *yıldız* arasına al.</p><div class="qcard"><label class="dmf"><b>Başlık</b><input id="acttitle" maxlength="140" value="'+esc(x.title)+'"></label><label class="dmf"><b>Metin</b><textarea id="acttext" rows="24">'+esc(x.text)+'</textarea></label><div class="row"><button class="btn" data-act="save">Kaydet</button><button class="btn alt" data-act="cancel">Vazgeç</button></div><p id="actmsg" role="status"></p></div>';
 const parse=()=>{const m=location.hash.slice(1).match(/^activities(?:\/([a-z]+)(?:\/([0-9a-z]+))?)?$/);return m&&{a:m[1]&&get(m[1]),id:m[2],bad:m[1]&&!get(m[1])};};
 const stop=()=>{clearInterval(tm);tm=null;};
 function route(){
  const p=parse();if(!p){stop();return false;}const x=p.a&&p.id&&byId(p.a.id,p.id);if(edit&&edit!==p.id)edit=null;if(!x)stop();
  app.innerHTML=!p.a?home():x?(edit===x.id?editor(p.a,x):result(p.a,x)):page(p.a);if(p.id&&!x)say('Bu dosya bu cihazda bulunamadı. Yenisini hazırlayabilirsin.');
  document.querySelectorAll('#tabs a').forEach(b=>b.classList.toggle('on',b.dataset.t==='activities'));window.scrollTo(0,0);return true;
 }
 function make(a,v){const id=uid(),g=generate(a.id,v,id);put([{id,a:a.id,v,...g},...list()]);location.hash='#activities/'+a.id+'/'+id;}
 function read(a){const e=document.getElementById('actform');if(!e)return;const d=new FormData(e),x={};for(const f of a.f)x[f.n]=f.t==='multi'?d.getAll(f.n):d.get(f.n)??'';forms[a.id]=x;return x;}
 const tick=()=>{const e=document.getElementById('acttm');if(!e)return stop();tLeft--;e.textContent=mmss(Math.max(0,tLeft));e.classList.toggle('low',tLeft<=10);if(tLeft<=0){stop();tLeft=tSet;e.textContent='Süre bitti!';const b=document.querySelector('[data-act=run]');if(b)b.textContent='Başlat';window.SPKAPP?.playDone?.();}};
 if(typeof document!=='undefined'){
  document.addEventListener('submit',e=>{if(e.target.id!=='actform')return;e.preventDefault();const p=parse();if(!p?.a)return;const c=check(p.a.id,read(p.a));if(c.error){say(c.error);const i=e.target.elements[c.field];(i?.focus?i:i?.[0])?.focus();return;}make(p.a,c.value);});
  document.addEventListener('change',e=>{if(e.target.closest?.('#actform')){const p=parse();if(p?.a)read(p.a);}});
  document.addEventListener('click',e=>{
   const b=e.target.closest?.('[data-act]'),p=b&&parse();if(!p||!p.a)return;const k=b.dataset.act,x=p.id&&byId(p.a.id,p.id);
   if(k==='goto'){e.preventDefault();document.getElementById('actform')?.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return;}
   if(!x)return;
   if(k==='print')window.print();
   else if(k==='edit'){edit=x.id;refresh();}
   else if(k==='cancel'){e.preventDefault();edit=null;refresh();}
   else if(k==='save'){const t=document.getElementById('acttext').value;if(!t.trim())return say('Metin boş kalmasın.');put(list().map(y=>y.id===x.id?{...y,title:clean(document.getElementById('acttitle').value,140)||y.title,text:t.slice(0,60000)}:y));edit=null;refresh();}
   else if(k==='copy')(navigator.clipboard?.writeText(x.title+'\n\n'+x.text)||Promise.reject()).then(()=>say('Metin kopyalandı.'),()=>say('Kopyalanamadı. "Metni düzenle" ekranından seçip kopyalayabilirsin.'));
   else if(k==='again')make(p.a,x.v);
   else if(k==='del'){if(b.dataset.sure){put(list().filter(y=>y.id!==x.id));location.hash='#activities/'+p.a.id;}else{b.dataset.sure='1';b.textContent='Silinsin mi? Evet, sil';}}
   else if(k==='set'){stop();tSet=tLeft=+b.dataset.v;const t=document.getElementById('acttm');t.textContent=mmss(tLeft);t.classList.remove('low');document.querySelector('[data-act=run]').textContent='Başlat';}
   else if(k==='run'){if(tm){stop();b.textContent='Başlat';}else{const t=document.getElementById('acttm');t.textContent=mmss(tLeft);t.classList.toggle('low',tLeft<=10);tm=setInterval(tick,1000);b.textContent='Durdur';}}
  });
 }
 return {route,button:'<a class="btn alt" href="#activities">🎓 School Activities</a>'};
}
return {ACT,COUNTRIES,TOPICS,MOTIONS,SPELL,QUIZ,CASES,get,blank,check,generate,render,create,names,acts};
});
