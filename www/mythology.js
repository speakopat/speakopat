/* Mitoloji (#mythology, #myth/<dünya>, #myth/<dünya>/<hikâye>): tanrılar, kahramanlar, yaratıklar, hikâyeler ve testler. Metin mythology-data.js içinde. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKMYTH=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const KINDS=[['god','✨ Gods and spirits','Tanrılar ve ruhlar'],['hero','🛡️ Heroes','Kahramanlar'],['creature','🐉 Creatures and symbols','Yaratıklar ve simgeler']];
function parse(text){
 const worlds=[],compare=[];let w=null,s=null;
 text.split('\n').forEach((raw,n)=>{
  const r=raw.trim();if(!r)return;const fail=()=>{throw Error('Mitoloji, satır '+(n+1)+': '+r.slice(0,80));},f=r.slice(3).split('|').map(x=>x.trim());
  if(r.startsWith('# ')){const [id,en,tr,color,icon]=r.slice(2).split('|');if(!icon)fail();w={id,en,tr,color,icon,intro:['',''],beings:[],stories:[],words:[]};worlds.push(w);s=null;return;}
  if(!w)fail();const k=r.slice(0,2);
  if(k==='I:')w.intro=f;
  else if(k==='B:'){if(f.length!==6||!KINDS.some(x=>x[0]===f[0]))fail();w.beings.push({kind:f[0],en:f[1],tr:f[2],role:f[3],roleTr:f[4],fact:f[5]});}
  else if(k==='S:'){if(f.length!==5)fail();s={id:f[0],lv:f[1],title:f[2],tr:f[3],pre:f[4],text:'',gl:[],q:[],talk:[]};w.stories.push(s);}
  else if(k==='E:'){if(f.length!==3)fail();w.words.push(f);}
  else if(k==='C:'){if(f.length!==6)fail();compare.push(f);}
  else if(!s)fail();
  else if(k==='T:')s.text+=(s.text?'\n\n':'')+r.slice(3).trim();
  else if(k==='G:')s.gl=r.slice(3).split(';').map(x=>x.split('=').map(y=>y.trim()));
  else if(k==='D:')s.talk.push(r.slice(3).trim());
  else if(k==='Q:'){if(f[0]==='mc'){const why=f.at(-1).startsWith('~')?f.pop().slice(1):'';if(f.length!==6)fail();s.q.push(['mc',f[1],f.slice(2),0,why]);}else if(f[0]==='tf')s.q.push(['tf',f[1],f[2]==='1',f[3]||'']);else if(f[0]==='gap'){if(!f[1].includes('___'))fail();s.q.push(['gap',f[1],[f[2]],f[3]||'']);}else fail();}
  else fail();
 });
 return {worlds,compare};
}
const mix=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
/** Hikâyeler sitenin okuma bölümüne de girer; soruları #q-rd:<kimlik> ile açılır */
const readings=data=>data.worlds.flatMap(w=>w.stories.map(s=>({id:'myth-'+w.id+'-'+s.id,lv:s.lv,title:s.title,topic:'Mythology',pre:s.pre,text:s.text,gl:s.gl,q:s.q,talk:s.talk})));
/** Kim kimdir soruları: addan göreve, görevden ada, ünlü sözler */
function whoIs(data,id,n=12,r=Math.random){
 const ws=id==='mix'?data.worlds:data.worlds.filter(w=>w.id===id),out=[];
 for(const w of ws){for(const b of w.beings){const same=mix(w.beings.filter(x=>x!==b&&x.kind===b.kind),r),l=same.length>2?same.slice(0,3):[...same,...mix(w.beings.filter(x=>x!==b&&x.kind!==b.kind),r)].slice(0,3),names=mix([b,...l],r),why=b.en+': '+b.role+'. '+b.fact;
   out.push(r()<.5?['mc',w.en+': Who or what is this?\n“'+b.role+'”',names.map(x=>x.en),names.indexOf(b),why]:['mc',w.en+': Who or what is '+b.en.replace(/^The /,'the ')+'?',names.map(x=>x.role),names.indexOf(b),why]);}
  for(const e of w.words){const o=mix([e,...mix(w.words.filter(x=>x!==e),r).slice(0,3)],r);out.push(['mc','What does “'+e[0]+'” mean or come from?',o.map(x=>x[1]),o.indexOf(e),e[0]+': '+e[2]]);}}
 return mix(out,r).slice(0,n);
}
function create(o){
 const {app,esc,sayBtn,lvB,scores,bind}=o,data=parse(o.text),R=readings(data),W=data.worlds,badge=k=>{const p=scores()[k];return p?` · <b>${p}%</b>`:'';};
 const tabs=id=>`<nav class="my-tabs" aria-label="Mythologies">${W.map(w=>`<a class="btn sm ${w.id===id?'':'alt'}" href="#myth/${w.id}"${w.id===id?' aria-current="page"':''}>${w.icon} ${esc(w.en.replace(' Mythology',''))}</a>`).join('')}</nav>`;
 const storyCard=(w,s)=>`<a class="card unit" style="--c:${w.color}" href="#myth/${w.id}/${s.id}"><h3>${esc(s.title)}</h3><p>${esc(s.tr)}<br>${lvB(s.lv)} · ${s.text.split(/\s+/).length} words · ${s.q.length} questions${badge('rd:myth-'+w.id+'-'+s.id)}</p></a>`;
 const home=()=>`<a class="crumb" href="#learn">‹ Learn</a><h1>🏺 Mythology</h1><p class="muted">Yunan, Türk, Mısır ve İskandinav mitolojisini İngilizce öğren: önce kim kimdir, sonra hikâyeler, en sonda testler. Bunlar eski halkların inanç ve anlatılarıdır; aynı hikâyenin birden çok biçimi vardır.</p>
 <div class="grid">${W.map(w=>`<a class="card unit my-w" style="--c:${w.color}" href="#myth/${w.id}"><span class="my-i" aria-hidden="true">${w.icon}</span><h3>${esc(w.en)}</h3><p>${esc(w.tr)} · ${w.beings.length} karakter · ${w.stories.length} hikâye${badge('myth:'+w.id)}</p></a>`).join('')}</div>
 <div class="row sec"><a class="btn" href="#q-myth:mix">🎯 Mixed quiz: all four worlds</a></div>
 <div class="sec"><h2>Same idea, four worlds</h2><p class="muted">Birbirinden uzak halklar benzer şeyleri hayal etmiş. Karşılaştırıp İngilizce anlat: “Both… and…”, “while”, “In contrast…”.</p><div class="my-c">${data.compare.map(([en,tr,...x])=>`<section class="card"><h3>${esc(en)}</h3><p class="muted">${esc(tr.replace(/^\S+\s/,''))}</p><dl>${W.map((w,i)=>`<div style="--c:${w.color}"><dt>${w.icon} ${esc(w.en.replace(' Mythology',''))}</dt><dd>${esc(x[i])}</dd></div>`).join('')}</dl></section>`).join('')}</div></div>`;
 const world=w=>`<a class="crumb" href="#mythology">‹ Mythology</a>${tabs(w.id)}<h1>${w.icon} ${esc(w.en)}</h1><p class="my-in">${sayBtn(w.intro[0])}<span>${esc(w.intro[0])}</span></p><p class="muted">${esc(w.intro[1])}</p>
 <div class="row"><a class="btn" href="#q-myth:${w.id}">🎯 Who is who? quiz</a></div>
 <div class="sec"><h2>📖 Stories</h2><div class="grid">${w.stories.map(s=>storyCard(w,s)).join('')}</div></div>
 ${KINDS.map(([k,en,tr])=>{const l=w.beings.filter(b=>b.kind===k);return `<div class="sec"><h2>${en}</h2><p class="muted">${tr}</p><ul class="my-b">${l.map(b=>`<li style="--c:${w.color}">${sayBtn(b.en+': '+b.role+'. '+b.fact)}<div><h3>${esc(b.en)}${b.tr!==b.en?` <small>${esc(b.tr)}</small>`:''}</h3><p><b>${esc(b.role[0].toUpperCase()+b.role.slice(1))}</b></p><p class="muted">${esc(b.roleTr)}</p><p>${esc(b.fact)}</p></div></li>`).join('')}</ul></div>`;}).join('')}
 <div class="sec card"><h2 style="margin-top:0">💬 Still alive in English</h2><ul class="ex">${w.words.map(([a,b,c])=>`<li>${sayBtn(a)}<span><b>${esc(a)}</b>: ${esc(b)}<br><span class="muted">${esc(c)}</span></span></li>`).join('')}</ul></div>`;
 const story=(w,s)=>{const i=w.stories.indexOf(s),n=w.stories[i+1];return `<a class="crumb" href="#myth/${w.id}">‹ ${esc(w.en)}</a><h1>${esc(s.title)} ${lvB(s.lv)}</h1><p class="muted">${esc(s.tr)} · ${s.text.split(/\s+/).length} words</p><div class="card sec"><b>Before you read:</b> ${esc(s.pre)}</div>
 <p class="muted">Bir kelimeye dokun ya da paragrafı dinle.</p><div class="my-t" style="--c:${w.color}">${s.text.split('\n\n').map(p=>`<div class="my-p">${sayBtn(p)}<p class="psg">${esc(p)}</p></div>`).join('')}</div>
 <div class="sec card"><h3 style="margin-top:0">📖 Key words</h3><ul class="ex">${s.gl.map(([a,b])=>`<li>${sayBtn(a)}<span><b>${esc(a)}</b> = ${esc(b)}</span></li>`).join('')}</ul></div>
 <div class="row sec"><a class="btn" href="#q-rd:myth-${w.id}-${s.id}">Answer the questions (${s.q.length})</a>${n?`<a class="btn alt" href="#myth/${w.id}/${n.id}">Next story: ${esc(n.title)} →</a>`:''}</div>
 <div class="sec card"><h3 style="margin-top:0">💬 Talk or write</h3><ul class="ex">${s.talk.map(q=>`<li>${sayBtn(q)}<span>${esc(q)}</span></li>`).join('')}</ul></div>`;};
 function route(h){
  if(h==='mythology')return home();if(!h.startsWith('myth/'))return null;const [,a,b]=h.split('/'),w=W.find(x=>x.id===a);if(!w)return home();const s=b&&w.stories.find(x=>x.id===b);return s?story(w,s):world(w);
 }
 return {data,readings:R,button:'<a class="btn" href="#mythology">🏺 Mythology</a>',view:route,pool(key){if(!key||!key.startsWith('myth:'))return null;const id=key.slice(5),w=W.find(x=>x.id===id);return {title:w?w.icon+' '+w.en+': who is who?':'🏺 Mythology: mixed quiz',pool:whoIs(data,w?id:'mix',w?12:16).map(q=>({q,tid:key}))};}};
}
return {parse,readings,whoIs,create};
});
