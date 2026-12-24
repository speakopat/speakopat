/* Worksheet generator (#worksheets): seçilen gramer konularından ve kelime listelerinden yazdırılabilir çalışma kâğıdı ve sınıf etkinliği üretir.
   Yapay zekâ servisi yoktur. Aynı kod her cihazda aynı kâğıdı verir: #worksheets/konular/bölümler/tohum. Ders içeriği worksheet-data.js dosyasındadır. */
(function(root,factory){const node=typeof module==='object'&&module.exports,api=factory(node?require('./worksheet-data.js'):root.SPKSHEETDATA);if(node)module.exports=api;if(root)root.SPKSHEET=api;})(typeof window!=='undefined'?window:null,function(D){
'use strict';
function random(seed){let a=2166136261;for(const c of String(seed))a=Math.imul(a^c.charCodeAt(0),16777619)>>>0;return ()=>{a=a+0x6D2B79F5>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const mix=(a,r)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;},pick=(a,r)=>a[Math.floor(r()*a.length)];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),norm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9'ğüşıöç]+/g,' ').trim();
const LEVELS=['A1','A2','B1','B2','C1'];
/* ---- içerik */
function parse(text,tense){return text.split('\n@').map(b=>{const [h,...l]=b.replace(/^@/,'').split('\n'),[id,lv,en,tr,site,box]=h.split('|'),t={id,lv,en,tr,site:(site||'').split(',').filter(Boolean),box:box||'',tense,R:[],S:[],Q:[],F:[],W:'',T:''};
 for(const x of l){const v=x.slice(2);if(x[0]==='R')t.R.push(v);else if(x[0]==='Q')t.Q=v.split('|');else if(x[0]==='F')t.F=v.split('|');else if(x[0]==='W')t.W=v;else if(x[0]==='T')t.T=v;else if(x[0]==='S'){const m=v.match(/^(.*?)\[([^\]]+)\](.*?)(?: \(([^()]+)\))?$/);const [a,...w]=m[2].split('|');t.S.push({pre:m[1],a:[a],w,post:m[3],hint:m[4]||''});}}
 return t;});}
const TOPICS=[...parse(D.TENSES,true),...parse(D.BANK,false)],get=id=>TOPICS.find(t=>t.id===id);
/* ---- zaman motoru: özne + fiil + zaman ifadesi */
const SUBJ=[['Elif','she'],['Mert','he'],['My sister','she'],['My brother','he'],['Our neighbour Suna','she'],['Mr Aslan','he'],['The students','they'],['My parents','they'],['Defne and Kaan','they'],['We','we'],['I','i'],['You','you'],['They','they'],['She','she'],['He','he'],['Our coach','he'],['My cousins','they'],['Zeynep','she'],['Baran','he'],['The twins','they']];
const POSS={she:'her',he:'his',they:'their',we:'our',i:'my',you:'your'};
// fiil|V2|V3|-ing|nesne|c: süren eylem, l: "for two hours" ile kullanılır, t: bitince sonucu olur, h: alışkanlık
const VERBS=`play|played|played|playing|basketball|clh
watch|watched|watched|watching|a documentary|clth
cook|cooked|cooked|cooking|dinner|clth
clean|cleaned|cleaned|cleaning|the kitchen|clth
do|did|done|doing|{p} homework|clth
write|wrote|written|writing|an email in English|cth
listen|listened|listened|listening|to the radio|clh
swim|swam|swum|swimming|in the pool|clh
practise|practised|practised|practising|the guitar|clh
wash|washed|washed|washing|the dishes|clth
draw|drew|drawn|drawing|a map of the town|clt
bake|baked|baked|baking|a cake|cth
ride|rode|ridden|riding|a horse|clh
run|ran|run|running|in the park|clh
sing|sang|sung|singing|in the choir|clh
read|read|read|reading|a comic|clth
work|worked|worked|working|in the garden|clh
study|studied|studied|studying|for the exam|cl
paint|painted|painted|painting|the fence|clt
make|made|made|making|sandwiches|cth
take|took|taken|taking|photos of birds|clh
feed|fed|fed|feeding|the cats|cth
buy|bought|bought|buying|fresh bread|cth
drive|drove|driven|driving|to the village|ch
fly|flew|flown|flying|a kite|clh
wear|wore|worn|wearing|a warm jacket|c
speak|spoke|spoken|speaking|to the head teacher|clt
sell|sold|sold|selling|old books|clh
grow|grew|grown|growing|tomatoes|lh
build|built|built|building|a model plane|clt
tidy|tidied|tidied|tidying|{p} room|cth
eat|ate|eaten|eating|soup for lunch|h
drink|drank|drunk|drinking|green tea|ch
help|helped|helped|helping|an old neighbour|clh
sleep|slept|slept|sleeping|on the sofa|clh
dance|danced|danced|dancing|with friends|clh
finish|finished|finished|finishing|the project|t
choose|chose|chosen|choosing|a new book|t
break|broke|broken|breaking|a window|t
find|found|found|finding|the missing key|t
send|sent|sent|sending|the invitations|t
fix|fixed|fixed|fixing|the bike|clt`.split('\n').map(l=>{const [b,v2,v3,ing,o,f]=l.split('|');return {b,v2,v3,ing,o,f,s:b==='do'?'does':/(s|sh|ch|x|o)$/.test(b)?b+'es':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+'s'};});
const third=p=>p==='she'||p==='he'||p==='it',BE=p=>p==='i'?'am':third(p)?'is':'are',WAS=p=>p==='i'||third(p)?'was':'were',HAVE=p=>third(p)?'has':'have';
// f: uygun fiil, m: cümle sonu zaman ifadeleri, y: olumsuz ve soruda, mid: araya giren zarf, k: olumlu biçim, w: kesin yanlış biçimler
const TN={
 ps:{f:'h',m:['every day','on Saturdays','every weekend','twice a week','after school on Fridays'],mid:['usually','often','always','sometimes'],aux:p=>third(p)?'does':'do',v:v=>v.b,k:(v,p)=>third(p)?v.s:v.b,w:(v,p)=>third(p)?[v.b,BE(p)+' '+v.b,v.ing]:[v.s,BE(p)+' '+v.b,v.ing]},
 pc:{f:'c',m:['now','at the moment','right now'],aux:BE,v:v=>v.ing,w:(v,p)=>[v.ing,BE(p)+' '+v.b,(third(p)?'are':'is')+' '+v.ing]},
 past:{f:'',m:['yesterday','last night','two days ago','last weekend'],aux:()=>'did',v:v=>v.b,k:v=>v.v2,w:(v,p)=>['did '+(v.v2===v.b?v.ing:v.v2),WAS(p)+' '+v.b,HAVE(p)+' '+v.ing]},
 pastc:{f:'c',m:['when the phone rang','at eight o\'clock last night','when I arrived','at this time yesterday'],aux:WAS,v:v=>v.ing,w:(v,p)=>[WAS(p)+' '+v.b,v.ing,p==='i'?'were '+v.ing:(third(p)?'were':'was')+' '+v.ing]},
 pp:{f:'t',m:['this week','twice this month'],y:['yet','this week'],mid:['just','already'],aux:HAVE,v:v=>v.v3,w:(v,p)=>[(third(p)?'have':'has')+' '+v.v3,HAVE(p)+' '+v.ing,HAVE(p)+' '+(v.v2!==v.v3?v.v2:v.s)]},
 ppc:{f:'l',m:['for two hours','since this morning','since lunch','for a long time'],aux:HAVE,v:v=>'been '+v.ing,w:(v,p)=>[HAVE(p)+' '+v.ing,HAVE(p)+' been '+v.b,(third(p)?'have':'has')+' been '+v.ing]},
 pastp:{f:'t',m:['before the guests arrived','by nine o\'clock last night','before the bus came','before it got dark'],aux:()=>'had',v:v=>v.v3,w:v=>['had '+v.ing,'had '+(v.v2!==v.v3?v.v2:v.s),'has '+v.v3]},
 pastpc:{f:'l',m:['for an hour when the lights went out','for hours before I called','for a long time when it started to rain'],aux:()=>'had',v:v=>'been '+v.ing,w:v=>['had '+v.ing,'had been '+v.b,'has being '+v.ing]},
 will:{f:'h',m:['tomorrow','next weekend','one day','next summer'],aux:()=>'will',v:v=>v.b,w:v=>['will '+v.s,'will to '+v.b,'will '+v.ing]},
 going:{f:'h',m:['this evening','tomorrow afternoon','next weekend','after school today'],aux:BE,v:v=>'going to '+v.b,w:(v,p)=>[BE(p)+' go to '+v.b,'going to '+v.b,BE(p)+' going to '+v.ing]},
 futc:{f:'c',m:['this time tomorrow','at nine o\'clock tonight','this time next Sunday'],aux:()=>'will',v:v=>'be '+v.ing,w:v=>['will '+v.ing,'will be '+v.b,'will being '+v.ing]},
 futp:{f:'t',m:['by ten o\'clock tonight','by the end of the day','by Friday evening'],aux:()=>'will',v:v=>'have '+v.v3,w:v=>['will '+v.v3,'will have '+v.ing,'will has '+v.v3]},
 futpc:{f:'l',m:['for two hours by noon','for three hours by the time you get home','for an hour by six o\'clock'],aux:()=>'will',v:v=>'have been '+v.ing,w:v=>['will have '+v.ing,'will been '+v.ing,'will have being '+v.ing]}};
const NEG={am:'am not',is:'isn\'t',are:'aren\'t',was:'wasn\'t',were:'weren\'t',have:'haven\'t',has:'hasn\'t',had:'hadn\'t',will:'won\'t',do:'don\'t',does:'doesn\'t',did:'didn\'t'};
// aynı cümlede ikisi de doğru olabilecek zamanlar: karışık kâğıtta parantezde zamanın adı da yazılır
const CLASH={pp:['ppc','past'],ppc:['pp'],past:['pastc','pastp'],pastc:['past'],pastp:['past','pastpc'],pastpc:['pastp','pastc'],will:['going','futc','pc'],going:['will','futc','pc'],futc:['will','going'],futp:['futpc','will'],futpc:['futp']};
const SHORT={ps:'Present Simple',pc:'Present Continuous',past:'Past Simple',pastc:'Past Continuous',pp:'Present Perfect',ppc:'Present Perfect Continuous',pastp:'Past Perfect',pastpc:'Past Perfect Continuous',will:'will',going:'be going to',futc:'Future Continuous',futp:'Future Perfect',futpc:'Future Perfect Continuous'};
/** Bir cümlenin bütün biçimleri. type: 'pos' | 'neg' | 'q' */
function build(id,r,type,used){
 const T=TN[id],pool=VERBS.filter(v=>v.f.includes(T.f));let v,s,n=0;do{v=pick(pool,r);s=pick(SUBJ,r);}while(((used&&used.has(id+v.b))||(type==='q'&&s[1]==='i'))&&++n<60);used?.add(id+v.b);
 const p=s[1],aux=T.aux(p),o=v.o.replace('{p}',POSS[p]),sub=s[0],low=/^(My|Our|The|We|You|They|She|He)\b/.test(sub)?sub.charAt(0).toLowerCase()+sub.slice(1):sub,main=T.v(v);
 const midOk=type==='pos'&&T.mid&&r()<.45,mid=midOk?pick(T.mid,r):'',tm=mid&&id!=='ps'?'':mid?(r()<.5?'at home':''):pick((type!=='pos'&&T.y)||(T.y?[T.m[0],T.m[0],/^(watch|do|write|clean|read|bake|fix|send|make)$/.test(v.b)&&v.b!=='send'?T.m[1]:T.m[0]]:T.m),r);
 const end=(' '+o+(tm&&!(tm==='at home'&&!/^(cook|bake|drink|listen|play|practise|make)$/.test(v.b))?' '+tm:'')),pos=T.k?T.k(v,p):aux+' '+main,x={id,t:type,s:sub,p,v,aux,end,mid};
 if(type==='pos'){const a=mid?(T.k?mid+' '+pos:aux+' '+mid+' '+main):pos;return {...x,pre:sub+' ',a:[a],w:T.w(v,p).map(k=>mid?(T.k?mid+' '+k:k.replace(/^(\S+) /,'$1 '+mid+' ')):k),post:end+'.',hint:(mid?mid+' / ':'')+v.b};}
 if(type==='neg'){const full=aux==='am'?'am not':aux==='will'?'will not':aux+' not',a=[NEG[aux]+' '+main,full+' '+main];return {...x,pre:sub+' ',a,w:T.k?['not '+T.k(v,p),aux+' no '+main,NEG[aux]+' '+(T.k(v,p)===v.b?v.ing:T.k(v,p))]:T.w(v,p).map(k=>{const [h,...l]=k.split(' ');return l.length&&NEG[h]?NEG[h]+' '+l.join(' '):'not '+k;}),post:end+'.',hint:'not / '+v.b};}
 return {...x,pre:'',a:[cap(aux)+' '+low+' '+main],w:[],post:end+'?',hint:low+' / '+v.b,low,main};
}
// özel adların büyük harfi kalır, öteki ilk sözcük küçülür (yoksa cümlenin başı belli olur)
const START=new Set("a an the my your his her its our their we they you he she it this that these those there here do does did don't is are was were am have has had will would can could may might must should shall what where when why who whose which how if unless although because despite never rarely not nobody everyone someone some any many much how two three children people please let's let yesterday today tomorrow every each".split(' ')),low1=w=>START.has(w.toLowerCase())?w.toLowerCase():w;
const full=x=>(x.pre+x.a[0]+x.post),withW=(x,w)=>{const s=x.pre+w+x.post;return cap(s);},gap=(x,b='________')=>x.pre+b+x.post;
/* ---- sitedeki soru bankasından ek cümleler: [tür, soru, cevaplar/şıklar, doğru] */
function fromSite(list){const out=[];for(const q of list||[]){if(!Array.isArray(q)||typeof q[1]!=='string')continue;let s=q[1].trim().replace(/ ([.?!])$/,'$1');if(/\n|→|:|“|\[|=|\.\.\./.test(s)||(s.match(/_{3,}/g)||[]).length!==1||!/[.?!]$/.test(s)||s.length>110||s.split(' ').length<4)continue;
  const hm=s.match(/_{3,}\s*\(([^()]{2,30})\)/),hint=hm?hm[1].trim():'';if(hm)s=s.replace(/(_{3,})\s*\([^()]*\)/,'$1');if(/[()]/.test(s))continue;const [pre,post]=s.split(/_{3,}/);
  if(q[0]==='mc'){const a=q[2]?.[q[3]],w=(q[2]||[]).filter((_,i)=>i!==q[3]);if(typeof a!=='string'||w.length<1||[a,...w].some(x=>/^[–—\-Ø]|both|all |none|\(|\//i.test(String(x))||String(x).length>34))continue;out.push({pre,a:[a],w:w.slice(0,3).map(String),post,hint,site:1});}
  else if(q[0]==='gap'&&hint&&q[2]?.length&&!/[\/(]/.test(q[2][0]))out.push({pre,a:q[2].map(String),w:[],post,hint,site:1});}
 return out;}
/* ---- bölümler */
const ACTS={
 rule:{tr:'Kısa kural kutusu',en:'Remember',g:'w',n:0},
 gap:{tr:'Boşluk doldurma',en:'Fill in the blanks',g:'w',n:8},
 mc:{tr:'Çoktan seçmeli',en:'Choose the best option',g:'w',n:8},
 error:{tr:'Yanlışı bul, düzelt',en:'Find and correct the mistake',g:'w',n:6},
 order:{tr:'Kelimeleri sırala',en:'Put the words in the correct order',g:'w',n:6},
 trans:{tr:'Olumsuz ve soru yap',en:'Make negative sentences and questions',g:'w',n:5},
 match:{tr:'Eşleştirme',en:'Match',g:'w',n:6},
 sort:{tr:'Konulara ayır',en:'Which structure is it?',g:'w',n:8},
 text:{tr:'Boşluklu metin',en:'Complete the text',g:'w',n:0},
 write:{tr:'Yazma görevi',en:'Writing',g:'w',n:0},
 search:{tr:'Kelime avı',en:'Word search',g:'w',n:10},
 scramble:{tr:'Karışık harfler',en:'Unscramble the words',g:'w',n:8},
 speak:{tr:'Konuşma kartları',en:'Speaking cards',g:'c',n:12},
 find:{tr:'Find someone who …',en:'Find someone who …',g:'c',n:9},
 bingo:{tr:'Bingo',en:'Bingo',g:'c',n:6,u:'kart'},
 board:{tr:'Kutu oyunu',en:'Board game',g:'c',n:0},
 ttt:{tr:'XOX',en:'Noughts and crosses',g:'c',n:0},
 auction:{tr:'Cümle müzayedesi',en:'Sentence auction',g:'c',n:10},
 act:{tr:'Sessiz sinema',en:'Mime cards',g:'c',n:12},
 dict:{tr:'Koşan dikte',en:'Running dictation',g:'c',n:6},
 cards:{tr:'Kesilecek kelime kartları',en:'Word cards',g:'c',n:12}};
const HOW={
 speak:'Kartları kesin. Çiftler sırayla kart çeker, soruyu sorar ve en az iki cümleyle cevap verir. Dinleyen kişi bir ek soru sorar.',
 find:'Öğrenciler ayağa kalkar, her cümleyi soruya çevirip arkadaşlarına sorar. "Yes" diyen kişinin adını yazar. Aynı isim iki kez yazılamaz.',
 bingo:'Her öğrenciye bir kart verin. Listeden bir sözcüğü okuyun; öğrenci kartında karşılığını bulursa işaretler. Dört kareyi yan yana, alt alta ya da çapraz dolduran "Bingo!" der.',
 board:'2-4 kişi, bir zar, birer taş. Geldiğin karedeki görevi yap. Doğru yaparsan kal, yapamazsan iki kare geri git. Finish karesine ilk ulaşan kazanır.',
 ttt:'İki takım. Kareyi almak için içindeki görevi doğru yap. Yan yana, alt alta ya da çapraz üç kare alan kazanır.',
 auction:'Her takımın 1000 lirası var. Cümleleri tek tek satışa çıkarın. Amaç doğru cümleleri satın almak; en çok doğru cümlesi olan takım kazanır.',
 act:'Bir öğrenci kartı çeker ve hareketi sessizce yapar. Sınıf tam cümleyle tahmin eder: "Are you …?", "You are …".',
 dict:'Cümleleri kesip duvara asın. Koşucu okur, aklında tutar, yazana söyler. Bütün cümleleri ilk ve doğru yazan çift kazanır.',
 cards:'Kartları kesin: hafıza oyunu, eşini bul ya da "kelimeyi anlat" için kullanabilirsiniz.'};
const isV=t=>!!t.words;
/** Bir konu listesi hangi bölümleri destekler? */
function allowed(ts){const tense=ts.filter(t=>t.tense),gram=ts.filter(t=>!isV(t)),voc=ts.filter(isV),ok=new Set(['gap','mc','bingo']);
 if(gram.length){for(const k of ['rule','error','order','write','speak','board','ttt','auction','dict'])ok.add(k);if(gram.some(t=>t.T))ok.add('text');if(gram.some(t=>t.F.length))ok.add('find');if(tense.length){ok.add('trans');ok.add('match');}if(gram.some(t=>t.id==='pc'||t.id==='pastc'))ok.add('act');if(gram.length>1)ok.add('sort');if(!gram.some(formsOf))ok.delete('bingo');}
 if(voc.length){for(const k of ['match','search','scramble','cards','order','dict'])ok.add(k);ok.add('bingo');}
 return Object.keys(ACTS).filter(k=>ok.has(k));}
const FORM={ps:['he / she form',v=>v.s],pc:['-ing form',v=>v.ing],pastc:['-ing form',v=>v.ing],ppc:['-ing form',v=>v.ing],past:['Past Simple form',v=>v.v2],pp:['past participle (V3)',v=>v.v3],pastp:['past participle (V3)',v=>v.v3],futp:['past participle (V3)',v=>v.v3]};
const ADJ='big,bigger,the biggest|small,smaller,the smallest|good,better,the best|bad,worse,the worst|happy,happier,the happiest|easy,easier,the easiest|heavy,heavier,the heaviest|hot,hotter,the hottest|thin,thinner,the thinnest|nice,nicer,the nicest|old,older,the oldest|cheap,cheaper,the cheapest|noisy,noisier,the noisiest|far,further,the furthest|late,later,the latest|fast,faster,the fastest|dry,drier,the driest|large,larger,the largest|funny,funnier,the funniest|early,earlier,the earliest'.split('|').map(x=>x.split(','));
const NOUN='box,boxes|child,children|tooth,teeth|knife,knives|woman,women|man,men|baby,babies|foot,feet|bus,buses|tomato,tomatoes|mouse,mice|dress,dresses|leaf,leaves|city,cities|person,people|watch,watches|wolf,wolves|sheep,sheep|story,stories|fish,fish'.split('|').map(x=>x.split(','));
function formsOf(t){if(isV(t))return null;const f=FORM[t.id];if(f)return [f[0],VERBS.map(v=>[v.b,f[1](v)])];if(t.id==='compar')return ['comparative form',ADJ.map(a=>[a[0],a[1]])];if(t.id==='superl')return ['superlative form',ADJ.map(a=>[a[0],a[2]])];if(t.id==='plurals')return ['plural form',NOUN];return null;}
const clean=s=>String(s).replace(/\s*\((v|n|adj|adv)\)$/,'').split('→').pop().trim();
/** Kelime listesi olan konu (sitedeki Words bölümünden). words: [[en, tr, örnek]] */
const wordTopic=(id,title,level,words)=>({id,lv:level||'',en:title,tr:'',site:[],box:'',tense:false,R:[],S:[],Q:[],F:[],W:'',T:'',words:words.map(w=>[clean(w[0]),String(w[1]),String(w[2]||'')]).filter(w=>w[0]&&w[1]&&!w[0].includes('/'))});
// birden çok cümle varsa yalnız boşluğun olduğu cümle
const one=x=>{const p=x.pre.split(/(?<=[.?!]) /).pop(),q=x.post.split(/(?<=[.?!]) /)[0];return cap(p+x.a[0]+q);};
/** Çalışma kâğıdı. topics: konu nesneleri, acts: [[bölüm, sayı]], extra(topic): sitedeki sorular */
function make(topics,acts,seed,extra){
 const r=random(seed),used=new Set(),taken=new Set(),ids=topics.map(t=>t.id),gram=topics.filter(t=>!isV(t)),voc=topics.filter(isV),stock={};
 const pool=t=>stock[t.id]||=(()=>{const own=mix(t.S,r),have=new Set(own.map(x=>norm(full(x)))),more=mix(fromSite(extra?extra(t):[]),r).filter(x=>{const k=norm(full(x));return !have.has(k)&&have.add(k);});return [...own,...more].map(x=>({...x,tp:t}));})();
 const sents=voc.length?mix(voc.flatMap(t=>t.words.map(w=>({t,w}))),r).map(({t,w})=>{const e=w[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),m=w[2].match(new RegExp('\\b'+e+'\\b','i'));if(!m||w[2].length>120)return null;const i=m.index;return {tp:t,pre:w[2].slice(0,i),a:[m[0]],w:mix(t.words.filter(x=>x!==w&&x[0].split(' ').length===w[0].split(' ').length),r).slice(0,3).map(x=>/^[A-ZÇĞİÖŞÜ]/.test(m[0])&&!/^[A-Z]/.test(w[0])?cap(x[0]):x[0]),post:w[2].slice(i+m[0].length),hint:'',word:w};}).filter(Boolean):[];
 let turn=0;
 /** Sıradaki cümle: konular sırayla, aynı cümle ikinci kez gelmez */
 function next(need,types,only){const list=only||topics;for(let k=0;k<list.length*3;k++){const t=list[turn++%list.length];
   if(isV(t)){const x=sents.find(y=>y.tp===t&&!taken.has(y)&&need(y));if(x){taken.add(x);return x;}continue;}
   if(t.tense){for(let i=0;i<30;i++){const x={tp:t,...build(t.id,r,pick(types,r),i<20?used:null)},key=norm(full(x));if(taken.has(key)||!need(x))continue;taken.add(key);return x;}continue;}
   const x=pool(t).find(y=>!taken.has(y)&&need(y));if(x){taken.add(x);return x;}}
  return null;}
 const many=(n,need,types=['pos'],only)=>{const o=[],list=only||topics;while(o.length<n){let x=next(need,types,only);if(!x){const seen=new Set(o.map(y=>norm(full(y)))),k=turn++;for(let i=0;i<list.length&&!x;i++){const t=list[(k+i)%list.length];x=(isV(t)?sents.filter(y=>y.tp===t):t.tense?[]:pool(t)).find(y=>need(y)&&!seen.has(norm(full(y))));}}if(!x)break;o.push(x);}return mix(o,r);}; // cümle biterse önceki bölümlerdekiler yeniden kullanılır
 const hintOf=x=>{const c=x.tp.tense&&(CLASH[x.tp.id]||[]).some(k=>ids.includes(k));return x.hint?x.hint+(c?' – '+SHORT[x.tp.id]:''):'';};
 const names=[...new Set(gram.map(t=>t.en))],secs=[];
 const MK={
  rule:()=>({box:gram.map(t=>[t.en,t.R])}),
  gap:n=>{const box=gram.filter(t=>t.box),items=many(n,x=>x.hint||x.tp.box||isV(x.tp),['pos','pos','neg','q']);const vw=items.filter(x=>isV(x.tp));
   return {how:vw.length===items.length?'Complete the sentences with the words in the box.':'Complete the sentences. '+(items.some(x=>x.hint)?'Use the correct form of the words in brackets.':'')+box.map(t=>t.box[0]==='~'?' '+t.box.slice(1):(items.some(x=>x.hint)?' For sentences without brackets, choose':' Choose')+' from: '+t.box+'.').join(''),bank:vw.length?mix(vw.map(x=>x.a[0].toLowerCase()===x.word[0].toLowerCase()?x.word[0]:x.a[0]),r):null,items:items.map(x=>({q:gap(x)+(x.hint?' ('+hintOf(x)+')':''),a:x.a,k:'gap'}))};},
  mc:n=>({how:'Circle the best answer.',items:many(n,x=>x.w.length>1||(x.w.length===1),['pos','pos','neg']).map(x=>{const o=mix([x.a[0],...[...new Set(x.w)].filter(w=>!x.a.includes(w)).slice(0,3)],r);return {q:gap(x),o,c:o.indexOf(x.a[0]),a:[x.a[0]],k:'mc'};})}),
  error:n=>({how:'There is one mistake in each sentence. Find it and write the correct sentence.',lines:1,items:many(n,x=>x.w.length&&!x.site&&!isV(x.tp)&&/^[A-Za-z' ]+$/.test(x.w[0]),['pos','neg'],gram).map(x=>({q:withW(x,pick(x.w.filter(w=>/^[A-Za-z' ]+$/.test(w)),r)),a:x.a.map(a=>cap(x.pre+a+x.post)),show:cap(full(x)),k:'line'}))}),
  order:n=>({how:'Write the sentences. In some sentences the time expression can also go first.',lines:1,items:many(n,x=>{const s=one(x),w=s.split(' ').length;return w>=3&&w<=11&&!/["“”;:–—]/.test(s);},['pos','neg','q']).map(x=>{const s=one(x),e=s.slice(-1),w=s.slice(0,-1).split(' ');w[0]=low1(w[0]);let m=mix(w,r);if(m.join(' ')===w.join(' '))m=[...w.slice(1),w[0]];return {q:m.join(' / ')+' / '+e,a:[s],show:s,k:'line'};})}),
  trans:n=>({how:'Write the negative form (–) and the question (?).',lines:2,items:Array.from({length:n},(_,i)=>{const T=gram.filter(t=>t.tense),t=T[i%T.length];let x,g=0;do x=build(t.id,r,'pos',g<20?used:null);while((x.mid||x.p==='i'||taken.has(norm(full(x))))&&++g<60);if(x.mid)return null;taken.add(norm(full(x)));const low=/^(My|Our|The|We|You|They|She|He)\b/.test(x.s)?x.s.charAt(0).toLowerCase()+x.s.slice(1):x.s,main=TN[t.id].v(x.v);return {q:full(x),a:[x.s+' '+NEG[x.aux]+' '+main+x.end+'.',cap(x.aux)+' '+low+' '+main+x.end+'?'],k:'show'};}).filter(Boolean)}),
  match:n=>{if(voc.length){const w=mix(voc.flatMap(t=>t.words),r).filter((x,i,a)=>a.findIndex(y=>y[0]===x[0]||y[1]===x[1])===i).slice(0,n);return pairs('Match the words with their meanings.',w.map(x=>[x[0],x[1]]));}
   const T=gram.filter(t=>t.tense),seen=new Set(),o=[];for(let i=0;i<200&&o.length<n;i++){const t=T[i%T.length],x=build(t.id,r,'q',null),p=x.p==='you'?'i':x.p==='i'?'you':x.p==='we'?'we':x.p,ax=x.p==='you'?({are:'am',were:'was'}[x.aux]||x.aux):x.p==='i'?({am:'are',was:'were'}[x.aux]||x.aux):x.aux,k=p+ax;if(x.p==='i'||x.p==='we'||seen.has(k))continue;seen.add(k);const yes=r()<.5,P=p==='i'?'I':p;o.push([full(x),(yes?'Yes, ':'No, ')+P+' '+(yes?ax:NEG[ax])+'.']);}
   return pairs('Match the questions with the short answers.',o);},
  sort:(n,gorulen=new Set())=>({how:'Write the name of the structure next to each sentence: '+names.join(' · ')+'.',tag:1,items:mix(gram.flatMap(t=>many(Math.ceil(n/gram.length)+2,()=>true,['pos','neg','q'],[t]).filter(x=>{const f=cap(full(x));return !gorulen.has(f)&&gorulen.add(f);}).slice(0,Math.ceil(n/gram.length))),r).slice(0,Math.max(n,gram.length)).map(x=>({q:cap(full(x)),a:[x.tp.en],o:names,c:names.indexOf(x.tp.en),k:'mc'}))}),
  text:()=>{const l=gram.filter(t=>t.T),t=l.length>2?mix(l,r).slice(0,2):l;return {how:'Read and complete the text'+(t.length>1?'s':'')+' with the correct form of the words in brackets.',texts:t.map(x=>{const a=[];return {h:names.length>1?x.en:'',p:x.T.replace(/\[([^|\]]+)\|([^\]]+)\]/g,(m,y,h)=>{a.push(y);return '('+a.length+') ____________ ('+h+')';}),a};})};},
  write:()=>({how:'',tasks:gram.filter(t=>t.W).slice(0,3).map(t=>t.W),space:8}),
  search:n=>{const w=mix([...new Set(voc.flatMap(t=>t.words.map(x=>x[0].toUpperCase())))].filter(x=>/^[A-Z]{3,11}$/.test(x)),r).slice(0,n);return {how:'Find the words in the grid. They go across, down and diagonally.',...grid(w,r)};},
  scramble:n=>({how:'Put the letters in the correct order.',items:mix(voc.flatMap(t=>t.words),r).filter(w=>/^[a-z]{4,12}$/.test(w[0])).slice(0,n).map(w=>{let s,g=0;do s=mix(w[0].split(''),r).join('');while(s===w[0]&&++g<9);return {q:s.toUpperCase().split('').join(' ')+'   ('+w[1]+')  ____________',a:[w[0]],k:'gap'};})}),
  speak:n=>({cards:deal(gram.map(t=>mix(t.Q,r)),n)}),
  find:n=>({table:deal(gram.filter(t=>t.F.length).map(t=>mix(t.F,r)),n)}),
  bingo:n=>{const fs=gram.map(formsOf).filter(Boolean).slice(0,1);let how,l;if(fs.length){how='Kartlarda: '+[...new Set(fs.map(f=>f[0]))].join(', ')+'. Siz fiilin ya da sözcüğün yalın halini okuyun.';l=fs.flatMap(f=>f[1]);}else{how='Kartlarda İngilizce sözcükler var. Siz Türkçesini okuyun.';l=voc.flatMap(t=>t.words).map(w=>[w[1],w[0]]);}
   l=mix(l,r).filter((x,i,a)=>x[1].length<=16&&a.findIndex(y=>y[1]===x[1]||y[0]===x[0])===i).slice(0,24);const c=l.length>=20?4:3;if(l.length<9)return null;return {note:how,size:c,bingo:Array.from({length:n},()=>mix(l,r).slice(0,c*c).map(x=>x[1])),call:mix(l,r)};},
  board:()=>{const q=mix(gram.flatMap(t=>t.Q),r),g=many(8,x=>x.w.length&&!x.site&&full(x).length<62&&!isV(x.tp),['pos'],gram),cells=[];for(let i=0;i<22;i++){const x=i%3===1&&g.length?g.shift():null;cells.push(x?{t:'Correct it: '+withW(x,x.w[0]),a:cap(full(x))}:i===7||i===16?{t:'Miss a turn'}:i===4||i===13?{t:'Go forward 2'}:q.length?{t:q.shift()}:{t:'Make a sentence with '+pick(names,r)});}return {board:cells};},
  ttt:()=>({ttt:many(9,x=>full(x).length<70&&(x.hint||x.w.length),['pos','neg'],gram).map(x=>({t:gap(x,'____')+' '+(x.hint?'('+hintOf(x)+')':'('+mix([x.a[0],...x.w.slice(0,2)],r).join(' / ')+')'),a:x.a[0]}))}),
  auction:n=>({items:many(n,x=>x.w.length&&!x.site&&!isV(x.tp)&&/^[A-Za-z' ]+$/.test(x.w[0]),['pos','neg'],gram).map((x,i)=>{const ok=i%2===0;return {q:ok?cap(full(x)):withW(x,x.w[0]),a:[ok?'Correct':'Wrong → '+cap(full(x))],k:'show'};}).sort(()=>r()-.5),money:1}),
  act:n=>({cards:mix(VERBS.filter(v=>v.f.includes('c')&&!/speak|wear|study/.test(v.b)),r).slice(0,n).map(v=>'You are '+v.ing+' '+v.o.replace('{p}','your')+'.')}),
  dict:n=>({cards:many(n,x=>full(x).length<90,['pos','neg']).map(x=>cap(full(x)))}),
  cards:n=>({cards:mix(voc.flatMap(t=>t.words),r).slice(0,n).flatMap(w=>[w[0],w[1]])})};
 function pairs(how,l){const b=mix(l.map((x,i)=>i),r);return {how,left:l.map(x=>x[0]),right:b.map(i=>l[i][1]),key:l.map((_,i)=>String.fromCharCode(97+b.indexOf(i)))};}
 function deal(ls,n){const o=[];for(let i=0;o.length<n&&ls.some(l=>l.length>i);i++)for(const l of ls)if(l[i]&&o.length<n&&!o.includes(l[i]))o.push(l[i]);return o;}
 const okd=allowed(topics);for(const [k,n] of acts){if(!okd.includes(k))continue;const s=MK[k](Math.max(1,Math.min(30,n||ACTS[k].n||1)));if(s&&(!('items' in s)||s.items.length))secs.push({k,...s});}
 return {title:topics.length>3?topics.slice(0,2).map(t=>t.en).join(', ')+' and more':topics.map(t=>t.en).join(' & '),secs,ids};
}
function grid(words,r){const n=Math.max(10,Math.min(14,Math.max(...words.map(w=>w.length),0)+2)),g=Array.from({length:n},()=>Array(n).fill('')),put=[],D=[[0,1],[1,0],[1,1]];
 for(const w of words.slice().sort((a,b)=>b.length-a.length))for(let i=0;i<300;i++){const [dy,dx]=pick(D,r),y=Math.floor(r()*(n-dy*(w.length-1))),x=Math.floor(r()*(n-dx*(w.length-1)));if([...w].every((c,j)=>!g[y+dy*j][x+dx*j]||g[y+dy*j][x+dx*j]===c)){[...w].forEach((c,j)=>g[y+dy*j][x+dx*j]=c);put.push({w,y,x,dy,dx});break;}}
 const hit=new Set(put.flatMap(p=>[...p.w].map((_,j)=>(p.y+p.dy*j)+','+(p.x+p.dx*j))));return {grid:g.map(l=>l.map(c=>c||pick([...'ABCDEFGHIKLMNOPRSTUVWY'],r))),hit,words:put.map(p=>p.w).sort()};}
/* ---- kod */
const makeCode=(ids,acts,seed)=>ids.join('+')+'/'+acts.map(([k,n])=>k+(n||'')).join(',')+'/'+seed;
function readCode(s,find=get){const m=String(s||'').match(/^([\w:+.-]{2,400})\/([a-z0-9,]{2,200})\/([0-9a-z]{3,12})$/);if(!m)return null;const ids=[...new Set(m[1].split('+'))].slice(0,8),topics=ids.map(find);if(topics.some(t=>!t))return null;
 const acts=m[2].split(',').map(x=>{const y=x.match(/^([a-z]+)(\d*)$/);return y&&ACTS[y[1]]&&[y[1],Math.min(30,+y[2]||ACTS[y[1]].n)];}).filter(Boolean);return acts.length?{ids,topics,acts,seed:m[3]}:null;}
/** Ekranda çözülen cevabı denetler */
const right=(it,v)=>it.a.some(a=>norm(a)===norm(v));
return {TOPICS,LEVELS,ACTS,HOW,VERBS,TN,NEG,get,build,full,gap,make,allowed,makeCode,readCode,right,random,mix,norm,wordTopic,fromSite,cap};
});
