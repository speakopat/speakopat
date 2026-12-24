/* Akademik yazma eğitimi (#writing-course) ve Writing bölümünün "Generate writing" örnekleri.
   Ders metni biçimi (writing-course-1/2/3.js):
   # seviye|başlık|açıklama        @ kimlik|Türkçe başlık|English title|hedef
   T: anlatım   - madde   N: dikkat notu   E: English = Türkçe
   M: örnek metnin adı, altında "Etiket| metin" satırları        X: yanlış => doğru | neden
   Q: soru| doğru| yanlış| yanlış || açıklama    O: yönerge| doğru sırayla parçalar
   F: yönerge| düzeltilecek cümle| kabul edilenler ( / ile ayrılır) || açıklama
   W: yazma görevi|en az-en çok|kurallar        C: kendini kontrol maddesi */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKWRITE=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const LINKS=['on the other hand','on the one hand','in the long term','as a result','as a consequence','for this reason','for these reasons','for example','for instance','in addition','first of all','to begin with','to sum up','in conclusion','to conclude','at the same time','even so','after that','in the end','such as','so that','even though','on balance','on the whole','by contrast','in contrast','in other words','as well as','because of','due to','although','however','nevertheless','nonetheless','therefore','moreover','furthermore','whereas','unless','provided that','admittedly','similarly','consequently','overall','finally','suddenly','secondly','firstly','instead','otherwise','meanwhile','because','while','since','despite','besides','also','then','first','but','yet','so','and'];
const CONTR=/\b(?:\w+n['’]t|(?:i|you|he|she|it|we|they|that|there|what|who|let)['’](?:m|re|ve|ll|d|s))\b/gi;
const INFORMAL=['a lot of','lots of','loads of','stuff','things','kids','gonna','wanna','gotta','awesome','super','kinda','ok','okay','guys'];
const words=t=>(String(t).match(/\S+/g)||[]).length;
const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const wordRx=(s,f='gi')=>new RegExp((/^\w/.test(s)?'(?<![\\w’\'-])':'')+rx(s)+(/\w$/.test(s)?'(?![\\w-])':''),f);
const linksIn=t=>{let rest=String(t);const out=[];for(const l of LINKS){const r=wordRx(l);if(r.test(rest)){out.push(l);rest=rest.replace(wordRx(l),' ');}}return out;};
// ---------- ders metni
function parse(text){
 const levels=[];let L=null,l=null,model=false;
 text.split('\n').forEach((raw,n)=>{
  const s=raw.trim();if(!s){return;}
  const cut=x=>x.split('|').map(y=>y.trim()),fail=()=>{throw Error('Yazma dersi, satır '+(n+1)+': '+s.slice(0,80));};
  if(s.startsWith('# ')){const [id,title,desc]=cut(s.slice(2));L={id,slug:id.toLowerCase(),title,desc,lessons:[]};levels.push(L);l=null;return;}
  if(s.startsWith('@ ')){const [id,tr,en,goal]=cut(s.slice(2));if(!L||!goal)fail();l={id,tr,en,goal,level:L.id,body:[],model:null,wrong:[],ex:[],task:null,check:[]};L.lessons.push(l);model=false;return;}
  if(!l)fail();
  const m=s.match(/^([TNEMXQOFWC]): (.*)$/);
  if(!m){if(s.startsWith('- ')&&!model){l.body.push({t:'li',x:s.slice(2)});return;}
   if(model&&s.includes('|')){const i=s.indexOf('|');l.model.parts.push([s.slice(0,i).trim(),s.slice(i+1).trim()]);return;}fail();}
  const k=m[1],x=m[2];model=k==='M';
  if(k==='T')l.body.push({t:'p',x});else if(k==='N')l.body.push({t:'note',x});
  else if(k==='E'){const i=x.lastIndexOf(' = ');if(i<0)fail();l.body.push({t:'ex',en:x.slice(0,i),tr:x.slice(i+3)});}
  else if(k==='M')l.model={title:x,parts:[]};
  else if(k==='X'){const i=x.indexOf(' => '),j=x.lastIndexOf(' | ');if(i<0||j<i)fail();l.wrong.push([x.slice(0,i),x.slice(i+4,j),x.slice(j+3)]);}
  else if(k==='C')l.check.push(x);
  else if(k==='W'){const [q,range,rules]=cut(x),r=range.split('-').map(Number);l.task={q,min:r[0],max:r[1],rules:rules.split(',').filter(Boolean)};if(!(r[0]<r[1]))fail();}
  else{const [main,why]=x.split('||'),p=cut(main);if(k==='O'){if(p.length<3)fail();l.ex.push({k,q:p[0],items:p.slice(1)});}
   else if(k==='Q'){if(p.length<3||!why)fail();l.ex.push({k,q:p[0],opts:p.slice(1),why:why.trim()});}
   else{if(p.length!==3||!why)fail();l.ex.push({k,q:p[0],given:p[1],ok:p[2].split(' / ').map(y=>y.trim()),why:why.trim()});}}
 });
 return levels;
}
// ---------- yazı kontrolü: yalnızca kurala bağlanabilen şeyler; anlamı ölçmez
const ABBR=/(?:\b(?:mr|mrs|ms|dr|st|vs|etc|e\.g|i\.e|al|p|pp|a\.m|p\.m|no)\.|\.\.\.|…)["'”’)]*$/i;
function sentences(t){
 const out=[];for(const line of String(t).split(/\n+/)){let cur='';for(const w of line.trim().split(/\s+/)){if(!w)continue;cur+=(cur?' ':'')+w;if(/[.!?]["'”’)]*$/.test(w)&&!ABBR.test(w)){out.push(cur);cur='';}}if(cur)out.push(cur);}
 return out;
}
function check(text,task){
 const t=String(text||'').trim(),n=words(t),res=[],add=(ok,msg)=>res.push({ok,msg}),ss=sentences(t),count=s=>(t.match(s==='?'?/\?/g:wordRx(s))||[]).length;
 add(n>=task.min&&n<=Math.ceil(task.max*1.15),n<task.min?`${n} sözcük yazdın, en az ${task.min} gerekiyor.`:n>Math.ceil(task.max*1.15)?`${n} sözcük yazdın, sınır ${task.max}. Neyi silebilirsin?`:`Uzunluk uygun: ${n} sözcük.`);
 if(!n)return res;
 for(const rule of task.rules){
  const [k,...v]=rule.split(':'),val=v.join(':'),num=+val;
  if(k==='cap'){const bad=ss.find(s=>/^["'“‘(]*[a-zçğıöşü]/.test(s)),i=/(^|[\s"'“‘(])i(?=[\s,.!?'’]|$)/.test(t);add(!bad&&!i,bad?`Küçük harfle başlayan cümle var: "${bad.slice(0,45)}${bad.length>45?'…':''}"`:i?'"I" her yerde büyük yazılır.':'Cümleler büyük harfle başlıyor.');}
  else if(k==='end'){const paras=t.split(/\n+/).map(x=>x.trim()).filter(Boolean),bad=paras.find((x,j)=>!/[.!?…:]["'”’)]*$/.test(x)&&!(words(x)<=5&&paras.length>1));add(!bad,bad?`Sonunda işaret olmayan bölüm var: "…${bad.slice(-40)}"`:'Cümle sonu işaretleri yerinde.');}
  else if(k==='link'){const f=linksIn(t);add(f.length>=num,f.length>=num?`Bağlaç çeşidi yeterli: ${f.slice(0,6).join(', ')}.`:`${f.length} farklı bağlaç var, en az ${num} dene.`);}
  else if(k==='sent')add(ss.length>=num,ss.length>=num?`${ss.length} cümle yazdın.`:`${ss.length} cümle var, en az ${num} cümle yaz.`);
  else if(k==='para'){const p=t.split(/\n\s*\n|\n/).filter(x=>x.trim()).length;add(p>=num,p>=num?`${p} paragraf var.`:`${p} paragraf var, en az ${num} olmalı. Paragrafları Enter ile ayır.`);}
  else if(k==='comma'){const c=(t.match(/,/g)||[]).length;add(c>=num,c>=num?'Listende virgül var.':`En az ${num} virgül kullan: a pen, a book and a bag`);}
  else if(k==='formal'){const c=[...new Set((t.match(CONTR)||[]).map(x=>x.toLowerCase()))],w=INFORMAL.filter(x=>wordRx(x).test(t)),all=[...c,...w];add(!all.length,all.length?`Resmî yazıya uymayan ifadeler: ${all.slice(0,6).join(', ')}`:'Kısaltma ve günlük dil yok.');}
  else if(k==='vary'){const ls=ss.map(words),ok=ls.some(x=>x<=7)&&ls.some(x=>x>=18);add(ok,ok?'Kısa ve uzun cümleler bir arada.':'Cümle uzunlukların birbirine yakın. En az bir kısa (7 sözcükten az) ve bir uzun (18 sözcükten çok) cümle dene.');}
  else{const m=k.match(/^need(\d?)$/);if(!m)throw Error('Bilinmeyen kural '+rule);const min=+m[1]||1,alts=val.split('/'),c=alts.reduce((a,x)=>a+count(x),0),seen=new Set(alts.map(x=>x.toLowerCase())),name=alts.filter(x=>{const y=x.toLowerCase();return seen.delete(y);}).slice(0,6).join(' / ');
   add(c>=min,c>=min?`Kullandın: ${name}`:min>1?`En az ${min} kez kullan: ${name}`:`Şunu kullanmayı dene: ${name}`);}
 }
 const dup=t.match(/\b([a-z]+)\s+\1\b/i);if(dup&&!/^(that|had|very)$/i.test(dup[1]))add(false,`Aynı sözcük art arda: "${dup[0]}"`);
 if(/\s[,.!?;:](?=\s|$)/.test(t))add(false,'Noktalama işaretinden önce boşluk bırakma.');
 const long=ss.find(s=>words(s)>45);if(long)add(false,`Çok uzun bir cümle var (${words(long)} sözcük). Bölmeyi dene.`);
 return res;
}
const plain=s=>s.trim().replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ');
function grade(ex,v){ // 'ok' | 'near' (yalnız büyük harf ya da noktalama) | 'no'
 const a=plain(v),loose=s=>plain(s).toLowerCase().replace(/[^\p{L}\p{N}' ]/gu,'').replace(/\s+/g,' ');
 return ex.ok.some(x=>plain(x)===a)?'ok':ex.ok.some(x=>loose(x)===loose(a))?'near':'no';
}
// ---------- örnek yazı üretici
const TAIL={ // question-expansion.js'nin konu sonuna eklediği görevlerin kısa karşılıkları: [A2'ye kadar, B1 ve üstü]
'Give one example.':['For example, my friend and I talked about this yesterday.','One example comes from my own class, where a friend had almost exactly the same experience last year.'],
'Explain your answer in two sentences.':['I say this because it is true for me. My family thinks the same.','I say this for two simple reasons. It matches my own experience, and nobody has shown me a better answer yet.'],
'Ask your partner the same question and compare answers.':['What about you? Is your answer the same or different?','What would you say? I would like to know where our answers are different.'],
'Describe a time when this happened.':['It happened last week. I was with my sister and we were very happy.','I remember one particular day last spring, when I was with my cousin. It seemed like a small thing at the time, but we still talk about it.'],
'Say what you would recommend and why.':['Try it too, because it is fun!','I would recommend trying it for yourself, because you only understand it fully from the inside.'],
'Give a reason for your answer.':['I think so because it makes me happy.','My main reason is simple: this is what I have seen with my own eyes.'],
'Describe the opposite situation.':['My cousin is different. For him, it is the opposite!','For some people the situation is exactly the opposite, and I understand why they would tell a different story.'],
'What might change in the future?':['Next year it can be different, but I hope it stays the same.','Some of this may change in the future, as I grow older and see more of the world.'],
'Give an example from your community.':['Many people in my town think the same.','In my own town, for example, I can think of several people who would tell you the same.'],
'Describe the advantages and disadvantages.':['The good thing is that it is fun. The bad thing is that it takes time.','The main advantage is what I have described above. The disadvantage is that it takes time, and nobody ever has enough of that.'],
'What would you tell a younger student?':["I want to say this to younger students: try it and don't be shy!",'To a younger student I would say: start early, ask questions and do not be afraid of mistakes.'],
'Compare your answer with an alternative.':["My friend's answer is different, but I like my answer more.",'Another answer is possible, of course, but this one fits my own experience better.'],
'Tell a short story connected to your answer.':['One day my little sister asked me about this. I told her everything and she laughed.','My little sister once asked me about this. I talked for ten minutes, and when I finally stopped, she said, "You could have said that in one sentence."'],
'What is the most important detail?':['The most important thing is to enjoy it.','If you remember only one detail, remember this: small things often matter most.'],
'Describe a possible misunderstanding.':["Please don't get me wrong: I am not sad, I am happy!",'Please do not misunderstand me: I am not saying that everyone must feel the same way.'],
'Explain how your answer might differ in another country.':['In another country, the answer can be different.','In another country my answer might be quite different, because habits, weather and even school hours are not the same everywhere.'],
'Give a practical suggestion.':['Here is my idea: write about it in your notebook today.','Here is a practical suggestion: take ten minutes this week and talk about it with someone older than you.'],
'What question would you ask an expert?':['I have a question for an expert: how can I learn more?','If I could ask an expert one question, it would be this: what do most people get wrong about it?'],
'Describe a challenge and a way to solve it.':['Sometimes it is difficult, but my friends help me.','There is one challenge, namely finding enough time, and the best solution I know is to plan it in advance.'],
'Summarize your view in one sentence.':['In one sentence: I like it!','To put it in one sentence: it is worth the effort.']};
const CLOSE=/^(Bitiş|Kapanış|İmza)$/;
const hash=s=>{let x=2166136261;for(const c of String(s)){x^=c.codePointAt(0);x=Math.imul(x,16777619);}return x>>>0;};
const cap=s=>s.replace(/^["'“]?\p{L}/u,c=>c.toUpperCase());
function sampler(fixed,packs){
 const parts=ls=>ls.map(s=>{const i=s.indexOf('|');return [s.slice(0,i).trim(),s.slice(i+1).trim()];});
 const blocks=(t,mark)=>t.trim().split(new RegExp('^'+mark+' ','m')).slice(1).map(b=>{const [h,...r]=b.trim().split('\n');return {head:h.trim(),parts:parts(r)};});
 const D=Object.assign({},...packs.map(p=>p.D)),FX=blocks(fixed,'='),TP=packs.flatMap(p=>blocks(p.T,'~')).map(b=>{
  const slots=[];const r=new RegExp(b.head.split(/(\{\w+\})/).map(x=>{const m=x.match(/^\{(\w+)\}$/);if(!m)return rx(x);const k=m[1].toLowerCase();slots.push(k);return '('+Object.keys(D[k]).sort((a,c)=>c.length-a.length).map(rx).join('|')+')';}).join(''),'i');return {...b,r,slots};});
 function data(k,v){
  const row={...D[k][v],v};
  if(k==='thing'){const pl=row.be==='are';Object.assign(row,{do:pl?'do':'does',have:pl?'have':'has',them:pl?'them':'it',they:pl?'they':'it',were:pl?'were':'was',title:v.replace(/\b[a-z]/g,c=>c.toUpperCase())});}
  if(k==='rule')row.v=v.replace(/\byour\b/g,'their');
  if(k==='media')row.a=(v==='series'?'a ':/^[aeiou]/.test(v)?'an ':'a ')+v;
  return row;
 }
 function find(p){
  const f=FX.find(x=>p.includes(x.head));if(f)return {parts:f.parts,vals:{},head:f.head};
  p=p.replace(/ an app\b/g,' a app').replace(/ does more harm/g,' do more harm').replace(/ has taught/g,' have taught'); // konu cümlelerinin düzeltilmiş hâli de kalıba uysun
  for(const t of TP){const m=p.match(t.r);if(m){const vals={};t.slots.forEach((k,i)=>{vals[k]=data(k,Object.keys(D[k]).find(x=>x.toLowerCase()===m[i+1].toLowerCase()));});return {parts:t.parts,vals,head:m[0]};}}
  return null;
 }
 function make(w,n=0){
  const f=w&&w.p?find(w.p):null;if(!f)return null;
  const seed=hash(f.head);
  const fill=s=>{
   s=s.replace(/\[(\w+)(?:\.(\w+))?\]/g,(m,k,a)=>{const key=k.toLowerCase(),row=f.vals[key];if(!row)throw Error('Boşluk yok: '+m);const c=a||k,v=row[a?a[0].toLowerCase()+a.slice(1):'v']??row[a];if(v===undefined)throw Error('Alan yok: '+m);return /^\p{Lu}/u.test(c)?cap(v):v;});
   for(let i=0;i<4&&/\{[^{}]*\|/.test(s);i++)s=s.replace(/\{([^{}]*)\}/g,(m,x)=>{const o=x.split('|');return o[(seed+hash(x)+n)%o.length];});
   return s.replace(/([.!?]["”]?)\.(?=\s|$)/g,'$1').replace(/([.!?]\s+)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase());
  };
  const out=f.parts.map(([l,t])=>[l,cap(fill(t))]).filter(x=>x[1]);
  const tail=Object.keys(TAIL).find(k=>w.p.trim().endsWith(k)&&!f.head.endsWith(k));
  if(tail){let i=out.length;while(i>1&&CLOSE.test(out[i-1][0]))i--;out.splice(i,0,['Ek görev',TAIL[tail][/^(Pre-A1|A1|A2)$/.test(w.lv)?0:1]]);}
  const text=out.map(x=>x[1]).join('\n\n');
  return {parts:out,text,words:words(text),links:linksIn(text).filter(x=>!['and','but','so','then','first','also','yet','since','while'].includes(x))};
 }
 return {make,find};
}
const LESSON={Sentences:{x:'p5'},Postcard:{x:'a5'},Message:{x:'a5'},'Short message':{x:'a5'},Description:{A1:'a3',x:'c4'},Paragraph:{A1:'a3',A2:'b1',x:'c4'},Email:{x:'b4'},Letter:{C2:'c7',x:'b4'},Diary:{x:'b3'},Story:{x:'b3'},Review:{A2:'b6',B2:'b6',x:'f4'},'Review / essay':{x:'f4'},'Opinion essay':{x:'c6'},Essay:{B2:'d3',C1:'e7',x:'f5'},Article:{B1:'c3',x:'f6'},Report:{x:'d6'},Proposal:{x:'d6'},'For & against':{x:'d2'},'For and against':{x:'d2'},'Formal letter':{x:'c7'}};
// ---------- ekranlar
function create({app,esc,store,refresh,sayBtn,addXP,notify,startSound,answerSound,doneSound,texts,fixed,packs,prompts}){
 let levels=null,sam=null,S=null;
 const load=()=>levels||(levels=parse(texts.join('\n')));
 const all=()=>load().flatMap(x=>x.lessons),les=id=>all().find(x=>x.id===id);
 const K='writing-course-v1',KD='writing-course-drafts',prog=()=>store.get(K,{})||{},done=(p,l)=>((p[l.id]?.e!=null)+(p[l.id]?.w?1:0))/2;
 const save=(id,o)=>{const p=prog();p[id]={...p[id],...o};store.set(K,p);};
 const lv=x=>'<span class="lv lv-'+x.replace('-','')+'">'+x+'</span>';
 const pct=(p,ls)=>Math.round(ls.reduce((a,l)=>a+done(p,l),0)/ls.length*100);
 const shuffle=(a,keep)=>{const b=a.slice();for(let t=0;t<9;t++){for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}if(!keep||b.some((x,i)=>x!==a[i]))break;}return b;};
 const mark=t=>{let h=esc(t);const names=linksIn(t).filter(x=>x.length>3);for(const l of names)h=h.replace(new RegExp('(?<![\\w<>/])'+(/^(then|first)$/.test(l)?cap(l):rx(l))+'(?![\\w>])',/^(then|first)$/.test(l)?'g':'gi'),m=>'<mark>'+m+'</mark>');return h.replace(/<mark>([^<]*)<mark>([^<]*)<\/mark>([^<]*)<\/mark>/g,'<mark>$1$2$3</mark>');};
 const modelHtml=parts=>'<div class="wmodel">'+parts.map(([l,t])=>'<div><b>'+esc(l)+'</b><p>'+mark(t)+'</p></div>').join('')+'</div>';
 function home(){
  const p=prog(),ls=all(),next=ls.find(l=>done(p,l)<1);
  return '<a class="crumb" href="#learn">‹ Learn</a><h1>Academic Writing</h1><p>Sıfırdan C2\'ye yazma eğitimi: ilk cümleden araştırma yazısına. Her derste kısa anlatım, örnek metin, sık yapılan hatalar, alıştırma ve bir yazma görevi var.</p>'+
   '<div class="qcard"><b>'+ls.filter(l=>done(p,l)===1).length+' / '+ls.length+' ders tamamlandı</b><div class="bar"><i style="width:'+pct(p,ls)+'%"></i></div>'+(next?'<div class="row" style="margin-top:12px"><a class="btn" href="#writing-lesson/'+next.id+'">'+(pct(p,ls)?'Devam et':'Baştan başla')+': '+esc(next.tr)+'</a></div>':'<p>Bütün dersleri bitirdin.</p>')+'</div>'+
   '<div class="grid sec">'+load().map(L=>'<a class="card unit" href="#writing-level/'+L.slug+'"><span class="n">'+lv(L.id)+' · '+L.lessons.length+' ders</span><h3>'+esc(L.title)+'</h3><p>'+esc(L.desc)+'</p><div class="bar"><i style="width:'+pct(p,L.lessons)+'%"></i></div></a>').join('')+'</div>'+
   '<p class="muted">Hangi seviyeden başlayacağını bilmiyorsan: kısa cümle kurabiliyorsan A1, paragraf yazabiliyorsan B1, kompozisyon yazabiliyorsan B2 ile başla.</p>';
 }
 function level(L){
  const p=prog();
  return '<a class="crumb" href="#writing-course">‹ Academic Writing</a><h1>'+esc(L.title)+' '+lv(L.id)+'</h1><p>'+esc(L.desc)+'</p><div class="grid sec">'+L.lessons.map((l,i)=>{const d=p[l.id]||{};return '<a class="card unit" href="#writing-lesson/'+l.id+'"><span class="n">Ders '+(i+1)+(done(p,l)===1?' · ✓ tamamlandı':d.e!=null?' · alıştırma bitti':d.w?' · yazı bitti':'')+'</span><h3>'+esc(l.tr)+'</h3><p lang="en">'+esc(l.en)+'</p></a>';}).join('')+'</div>';
 }
 function exHtml(i){
  const l=S.l,e=l.ex[i],a=S.a[i],n='<p class="n">Alıştırma '+(i+1)+' / '+l.ex.length+'</p>',fb=(ok,t)=>'<p class="fb '+(ok?'ok':'no')+'" role="status">'+t+'</p>';let h='';
  if(e.k==='Q')h='<h3>'+esc(e.q)+'</h3><div class="opts">'+a.opts.map(o=>'<button class="opt'+(a.v!=null&&o===0?' ok':a.v===o?' no':'')+'" data-wc="pick" data-i="'+i+'" data-v="'+o+'" '+(a.v!=null?'disabled':'')+'>'+esc(e.opts[o])+'</button>').join('')+'</div>'+(a.v!=null?fb(a.v===0,(a.v===0?'Doğru. ':'Doğru cevap: '+esc(e.opts[0])+'. ')+esc(e.why)):'');
  else if(e.k==='O'){
   const chip=(x,act)=>'<button class="wchip" data-wc="'+act+'" data-i="'+i+'" data-v="'+x+'" '+(a.end?'disabled':'')+'>'+esc(e.items[x])+'</button>',long=e.items.some(x=>x.length>24)?' long':'';
   h='<h3>'+esc(e.q)+'</h3><div class="wline'+long+'" aria-label="Cevabın">'+(a.sel.length?a.sel.map(x=>chip(x,'back')).join(''):'<span class="muted">Parçalara doğru sırayla dokun. Geri almak için buradan dokun.</span>')+'</div><div class="wpool'+long+'">'+a.pool.filter(x=>!a.sel.includes(x)).map(x=>chip(x,'put')).join('')+'</div>'+
    (a.end?fb(a.good,a.good?'Doğru sıra.':'Doğru sıra: '+esc(e.items.join(' '))):(a.sel.length===e.items.length?'<button class="btn sm" data-wc="order" data-i="'+i+'">Kontrol et</button>':'')+(a.tries?fb(false,'Henüz değil. Sırayı değiştirip yeniden dene.')+'<button class="btn sm alt" data-wc="show" data-i="'+i+'">Cevabı göster</button>':''));
  }else h='<h3>'+esc(e.q)+'</h3><p class="wgiven" lang="en">'+esc(e.given)+'</p>'+(a.end?'<p class="wmine" lang="en">'+esc(a.v)+'</p>'+fb(a.good,(a.good?'Doğru. ':'Doğru cevap: '+esc(e.ok[0])+' ')+esc(e.why)):
    '<form data-wcf="'+i+'"><input class="gapin" lang="en" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Düzeltilmiş cümle" value="'+esc(a.v)+'"><div class="row" style="margin-top:10px"><button class="btn sm">Kontrol et</button>'+(a.tries?'<button type="button" class="btn sm alt" data-wc="show" data-i="'+i+'">Cevabı göster</button>':'')+'</div></form>'+(a.msg?fb(false,a.msg):''));
  return '<div class="qcard wex" id="wex'+i+'">'+n+h+'</div>';
 }
 const finished=a=>a.v!=null&&a.k==='Q'||a.end;
 function score(){const d=S.a.filter(finished).length,g=S.a.filter(a=>a.good).length;return d<S.a.length?'<p class="muted">'+d+' / '+S.a.length+' alıştırma yapıldı.</p>':'<p role="status"><b>Alıştırmalar bitti: '+g+' / '+S.a.length+' doğru.</b> <button class="btn sm alt" data-wc="again">Yeniden çöz</button></p>';}
 function body(l){
  let h='',open='';const close=()=>{if(open){h+=open;open='';}};
  for(const b of l.body){
   if(b.t==='li'){if(open!=='</ul>'){close();h+='<ul class="bsl">';open='</ul>';}h+='<li class="dot"><span>'+esc(b.x)+'</span></li>';}
   else if(b.t==='ex'){if(open!=='</ul> '){close();h+='<ul class="ex">';open='</ul> ';}h+='<li>'+sayBtn(b.en)+'<div><span lang="en">'+esc(b.en)+'</span><span class="tr">'+esc(b.tr)+'</span></div></li>';}
   else{close();h+='<p'+(b.t==='note'?' class="bnote"><b>Dikkat:</b> ':'>')+esc(b.x)+'</p>';}
  }
  close();return h;
 }
 function lesson(l){
  const ls=all(),next=ls[ls.indexOf(l)+1],L=load().find(x=>x.id===l.level),d=(store.get(KD,{})||{})[l.id]||'',p=prog()[l.id]||{};
  if(!S||S.l!==l){S={l,a:l.ex.map(e=>e.k==='Q'?{k:'Q',opts:shuffle(e.opts.map((_,i)=>i)),v:null}:e.k==='O'?{k:'O',pool:shuffle(e.items.map((_,i)=>i),true),sel:[],tries:0}:{k:'F',v:'',tries:0})};startSound?.();}
  return '<a class="crumb" href="#writing-level/'+L.slug+'">‹ '+esc(L.title)+'</a><h1>'+esc(l.tr)+' '+lv(l.level)+'</h1><p class="muted" lang="en">'+esc(l.en)+'</p><p><b>Bu derste:</b> '+esc(l.goal)+'</p>'+
   '<article class="bsd">'+body(l)+'<h2>Örnek metin</h2><h3 lang="en">'+esc(l.model.title)+'</h3>'+modelHtml(l.model.parts)+'<div class="row">'+sayBtn(l.model.parts.map(x=>x[1]).join(' '))+'<span class="muted">Metni dinle. Sarı sözcükler cümleleri bağlıyor.</span></div>'+
   '<h2>Sık yapılan hatalar</h2><div class="wwrong">'+l.wrong.map(([b,g,w])=>'<div><p class="b"><span aria-label="Yanlış">✗</span> '+esc(b)+'</p><p class="g"><span aria-label="Doğru">✓</span> '+esc(g)+'</p><p class="muted">'+esc(w)+'</p></div>').join('')+'</div></article>'+
   '<div class="sec"><h2>Alıştırma</h2><div class="wexs">'+l.ex.map((_,i)=>exHtml(i)).join('')+'</div><div id="wcscore">'+score()+'</div></div>'+
   '<div class="sec"><h2>Şimdi sen yaz</h2><p class="wtask" lang="en">'+esc(l.task.q)+'</p><p class="muted">'+l.task.min+' - '+l.task.max+' sözcük. Yazdıkların bu cihazda kendiliğinden saklanır.</p>'+
   '<textarea id="wctext" lang="en" spellcheck="true" aria-label="Yazın" placeholder="Start writing here…">'+esc(d)+'</textarea><div class="row"><span id="wccount" class="muted">'+words(d)+' sözcük</span><button class="btn sm" data-wc="check">Yazımı kontrol et</button><button class="btn sm alt" data-wc="finish">'+(p.w?'✓ Yazı tamamlandı':'Yazıyı bitirdim')+'</button></div><div id="wcres"></div>'+
   '<h3 style="margin-top:20px">Kendini kontrol et</h3><ul class="check">'+l.check.map(c=>'<li><label><input type="checkbox"> '+esc(c)+'</label></li>').join('')+'</ul></div>'+
   '<div class="row sec">'+(next?'<a class="btn" href="#writing-lesson/'+next.id+'">Sonraki ders: '+esc(next.tr)+'</a>':'')+'<a class="btn alt" href="#write">Writing çarkında konu seç</a></div>';
 }
 function route(){
  const h=location.hash.slice(1);if(!/^writing-(course|level|lesson)/.test(h))return false;
  const m=h.match(/^writing-(level|lesson)\/([a-z0-9-]+)$/),x=!m?null:m[1]==='level'?load().find(L=>L.slug===m[2]):les(m[2]);
  if(!m||m[1]==='level'||!x)S=null;
  app.innerHTML=x?(m[1]==='level'?level(x):lesson(x)):home();document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));window.scrollTo(0,0);return true;
 }
 const $=id=>document.getElementById(id);
 function redraw(i){const el=$('wex'+i);if(el)el.outerHTML=exHtml(i);const s=$('wcscore');if(s)s.innerHTML=score();
  if(S.a.every(finished)&&!S.saved){S.saved=true;const first=prog()[S.l.id]?.e==null;save(S.l.id,{e:S.a.filter(a=>a.good).length});doneSound?.();if(first){addXP(20);notify('Alıştırmalar bitti (+20 XP)');}}}
 function showCheck(){const t=$('wctext')?.value||'',r=check(t,S.l.task),box=$('wcres');box.innerHTML='<div class="qcard wres" role="status"><ul>'+r.map(x=>'<li class="'+(x.ok?'ok':'no')+'"><b aria-label="'+(x.ok?'Tamam':'Bak')+'">'+(x.ok?'✓':'!')+'</b><span>'+esc(x.msg)+'</span></li>').join('')+'</ul><p class="muted">Bu kontrol yalnızca biçimsel noktalara bakar. Anlamı ve bütün dilbilgisini ölçemez; yazını öğretmenine de göster.</p></div>';return r;}
 // ---------- Writing çarkı: örnek yazı
 const smp=()=>sam||(sam=sampler(fixed,packs));let cur=null;
 const cardButton=w=>'<div class="wgen"><button class="btn" data-wc="gen" data-v="'+prompts.indexOf(w)+'">✨ Generate writing</button><span class="muted">İstersen bu konuda örnek bir yazı oku.</span></div>';
 function sampleHtml(){
  const {w,n}=cur,s=smp().make(w,n);if(!s)return '<div class="qcard"><p>Bu konu için örnek yazı yok.</p></div>';
  const id=(LESSON[w.ty]||{})[w.lv]||(LESSON[w.ty]||{}).x,l=id&&les(id);
  return '<section class="qcard wsm" aria-label="Örnek yazı"><div class="row"><h2>Sample writing</h2><span class="chip">'+esc(w.lv)+' · '+esc(w.ty)+' · '+s.words+' words</span></div><p class="muted">Önce oku ve nasıl kurulduğuna bak. Sonra örneği gizle ve kendi yazını yaz.</p>'+modelHtml(s.parts)+
   (s.links.length?'<p><b>Bağlayan sözcükler:</b> '+s.links.slice(0,10).map(x=>'<span class="chip" lang="en">'+esc(x)+'</span>').join(' ')+'</p>':'')+
   '<div class="row">'+sayBtn(s.text)+'<button class="btn sm" data-wc="other">Another version</button><button class="btn sm alt" data-wc="hide">Hide sample</button>'+(l?'<a class="btn sm alt" href="#writing-lesson/'+l.id+'">Dersi aç: '+esc(l.tr)+'</a>':'')+'</div></section>';
 }
 if(typeof document!=='undefined'){
  document.addEventListener('click',e=>{
   if(e.target.closest('#spinb')&&$('wsample')){$('wsample').innerHTML='';cur=null;return;}
   const b=e.target.closest('[data-wc]');if(!b)return;const k=b.dataset.wc,i=+b.dataset.i,v=+b.dataset.v,box=$('wsample');
   if(k==='gen'||k==='other'){if(k==='gen')cur={w:prompts[v],n:0};else if(cur)cur.n++;if(!cur?.w||!box)return;box.innerHTML=sampleHtml();if(k==='gen')box.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});return;}
   if(k==='hide'){if(box)box.innerHTML='';cur=null;$('wta')?.focus();return;}
   if(!S)return;
   if(k==='again'){S=null;refresh();return;}
   if(k==='check'){showCheck();return;}
   if(k==='finish'){const r=showCheck();if(!r[0].ok&&words($('wctext').value)<S.l.task.min)return;const first=!prog()[S.l.id]?.w;save(S.l.id,{w:1});b.textContent='✓ Yazı tamamlandı';if(first){addXP(30);notify('Yazma görevi tamamlandı (+30 XP)');}return;}
   const a=S.a[i],ex=S.l.ex[i];if(!a||finished(a))return;
   if(k==='pick'){a.v=v;a.good=v===0;answerSound?.(a.good);}
   else if(k==='put'){a.sel.push(v);a.msg='';}
   else if(k==='back')a.sel=a.sel.filter(x=>x!==v);
   else if(k==='order'){const ok=a.sel.every((x,j)=>ex.items[x]===ex.items[j]);answerSound?.(ok);if(ok){a.end=true;a.good=!a.tries;}else a.tries++;}
   else if(k==='show'){a.end=true;a.good=false;if(a.k==='F')a.v=a.v||'';}
   redraw(i);
  });
  document.addEventListener('submit',e=>{
   const f=e.target.closest('[data-wcf]');if(!f)return;e.preventDefault();const i=+f.dataset.wcf,a=S?.a[i];if(!a||a.end)return;
   a.v=f.querySelector('input').value;if(!a.v.trim())return;const g=grade(S.l.ex[i],a.v);
   if(g==='ok'){a.end=true;a.good=!a.tries;}else{a.tries++;a.msg=g==='near'?'Sözcükler doğru. Büyük harflere ve noktalamaya bak.':'Henüz değil. Yeniden dene.';}
   answerSound?.(g==='ok');redraw(i);if(g!=='ok')document.querySelector('#wex'+i+' input')?.focus();
  });
  document.addEventListener('input',e=>{if(e.target.id!=='wctext'||!S)return;const d=store.get(KD,{})||{};d[S.l.id]=e.target.value;store.set(KD,d);$('wccount').textContent=words(e.target.value)+' sözcük';});
 }
 return {route,cardButton,sample:(w,n)=>smp().make(w,n),levels:load,button:'<a class="btn" href="#writing-course">✍️ Academic Writing · Pre-A1 → C2</a>'};
}
return {parse,check,grade,sentences,linksIn,sampler,create,TAIL,LESSON};
});
