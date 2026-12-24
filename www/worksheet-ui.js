/* Worksheet generator ekranı. Kâğıdın kendisi worksheet-maker.js içinde üretilir. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./worksheet-maker.js'):root.SPKSHEET);if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKSHEETUI=api;})(typeof window!=='undefined'?window:null,function(W){
'use strict';
const {TOPICS,LEVELS,ACTS,HOW}=W,MAX=6;
const PRE={kisa:['Tek sayfa alıştırma',{gap:8,mc:6,order:5}],ders:['Ders kâğıdı',{rule:0,gap:8,mc:8,error:6,trans:5,order:6,match:6,write:0}],sinav:['Quiz',{gap:10,mc:10,error:5}],sinif:['Sınıf etkinliği',{speak:12,find:9,board:0,act:12}],kelime:['Kelime kâğıdı',{match:8,gap:8,search:10,scramble:8}]};
const seed=()=>Math.floor(Math.random()*36**5).toString(36).padStart(5,'0');
/** Kâğıdın öğrenciye verilen yüzü ve cevap anahtarı (güvenli HTML) */
function paper(s,esc,opt={}){
 const L=i=>String.fromCharCode(97+i),blank=t=>esc(t).replace(/_{4,}/g,m=>'<span class="ws-b" style="min-width:'+(m.length>9?8:6.5)+'em"></span>'),lines=n=>'<span class="ws-l"></span>'.repeat(n),head=(x,i)=>'<h2>'+(x.k==='rule'?'':'<b class="ws-n">'+opt.abc(i)+'</b> ')+esc(ACTS[x.k].en)+'</h2>'+(x.how?'<p class="ws-how">'+esc(x.how)+'</p>':'');
 opt.abc=i=>String.fromCharCode(65+s.secs.slice(0,i).filter(x=>x.k!=='rule').length);
 const cards=(l,c='')=>'<div class="ws-cards '+c+'">'+l.map(t=>'<div>'+esc(t)+'</div>').join('')+'</div>',T=k=>HOW[k]?'<p class="ws-t"><b>Öğretmene:</b> '+esc(HOW[k])+'</p>':'';
 const body=x=>{
  if(x.box)return '<div class="ws-box">'+x.box.map(([h,r])=>'<p><b>'+esc(h)+'.</b> '+esc(r[0])+(r[1]?'<br><i>'+esc(r[1])+'</i>':'')+'</p>').join('')+'</div>';
  if(x.k==='mc')return '<ol class="ws-q">'+x.items.map(i=>'<li>'+blank(i.q)+'<div class="ws-o">'+i.o.map((o,j)=>'<span><b>'+L(j)+')</b> '+esc(o)+'</span>').join('')+'</div></li>').join('')+'</ol>';
  if(x.k==='auction')return T(x.k)+'<table class="ws-tab"><tr><th></th><th>Sentence</th><th>My bid</th></tr>'+x.items.map((i,n)=>'<tr><td>'+(n+1)+'</td><td>'+esc(i.q)+'</td><td></td></tr>').join('')+'</table>';
  if(x.left)return '<div class="ws-m"><ol>'+x.left.map(t=>'<li>'+esc(t)+' <span class="ws-b" style="min-width:2em"></span></li>').join('')+'</ol><ol type="a">'+x.right.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol></div>';
  if(x.texts)return x.texts.map(t=>(t.h?'<h3>'+esc(t.h)+'</h3>':'')+'<p class="ws-text">'+blank(t.p)+'</p>').join('');
  if(x.tasks)return '<ul class="ws-task">'+x.tasks.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+lines(x.space);
  if(x.grid)return '<div class="ws-gridw"><table class="ws-grid"><caption class="sr-only">Harf tablosu</caption>'+x.grid.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table><p class="ws-words">'+x.words.map(w=>'<span>'+esc(w)+'</span>').join('')+'</p></div>';
  if(x.bingo)return T(x.k)+'<p class="ws-t">'+esc(x.note)+'</p><div class="ws-bingos">'+x.bingo.map((b,n)=>'<table class="ws-bingo"><caption>Bingo '+(n+1)+'</caption>'+Array.from({length:x.size},(_,i)=>'<tr>'+b.slice(i*x.size,(i+1)*x.size).map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</table>').join('')+'</div>';
  if(x.board){const c=[{t:'START'},...x.board,{t:'FINISH'}],rows=[];for(let i=0;i<c.length;i+=4){const r=c.slice(i,i+4).map((y,j)=>({...y,n:i+j}));rows.push((i/4)%2?r.reverse():r);}return T(x.k)+'<table class="ws-board">'+rows.map(r=>'<tr>'+r.map(y=>'<td class="'+(/START|FINISH|turn|forward/.test(y.t)?'sp':'')+'">'+(y.n&&y.n<c.length-1?'<b>'+y.n+'</b> ':'')+esc(y.t)+'</td>').join('')+'</tr>').join('')+'</table>';}
  if(x.ttt)return T(x.k)+'<table class="ws-ttt">'+[0,1,2].map(i=>'<tr>'+x.ttt.slice(i*3,i*3+3).map(y=>'<td>'+blank(y.t)+'</td>').join('')+'</tr>').join('')+'</table>';
  if(x.table)return T(x.k)+'<table class="ws-tab"><tr><th>Find someone who …</th><th>Name</th><th>One more detail</th></tr>'+x.table.map(t=>'<tr><td>… '+esc(t)+'.</td><td></td><td></td></tr>').join('')+'</table>';
  if(x.cards)return T(x.k)+cards(x.cards,x.k==='cards'?'c4':x.k==='dict'?'c1':'');
  return (x.bank?'<p class="ws-words box">'+x.bank.map(w=>'<span>'+esc(w)+'</span>').join('')+'</p>':'')+'<ol class="ws-q">'+x.items.map(i=>'<li>'+blank(i.q)+(x.tag?' <span class="ws-b" style="min-width:9em"></span>':'')+(x.lines===2?'<span class="ws-l s">–</span><span class="ws-l s">?</span>':x.lines?lines(1):'')+'</li>').join('')+'</ol>';};
 const key=x=>{
  if(x.k==='mc')return x.items.map((i,n)=>'<span><b>'+(n+1)+'</b> '+L(i.c)+') '+esc(i.a[0])+'</span>').join('');
  if(x.left)return x.key.map((k,n)=>'<span><b>'+(n+1)+'</b> '+k+'</span>').join('');
  if(x.texts)return x.texts.map(t=>(t.h?'<i>'+esc(t.h)+':</i> ':'')+t.a.map((a,n)=>'<span><b>'+(n+1)+'</b> '+esc(a)+'</span>').join('')).join('<br>');
  if(x.grid)return '<table class="ws-grid key">'+x.grid.map((r,i)=>'<tr>'+r.map((c,j)=>'<td>'+(x.hit.has(i+','+j)?'<b>'+c+'</b>':'·')+'</td>').join('')+'</tr>').join('')+'</table>';
  if(x.bingo)return 'Okuma listesi: '+x.call.map(c=>'<span>'+esc(c[0])+' → '+esc(c[1])+'</span>').join('');
  if(x.board)return x.board.map((y,n)=>y.a?'<span><b>'+(n+1)+'</b> '+esc(y.a)+'</span>':'').join('');
  if(x.ttt)return x.ttt.map((y,n)=>'<span><b>'+(n+1)+'</b> '+esc(y.a)+'</span>').join('');
  if(x.items)return x.items.map((i,n)=>'<span><b>'+(n+1)+'</b> '+esc(x.k==='gap'||x.k==='sort'||x.k==='scramble'?i.a.join(' / '):x.k==='trans'?i.a.join(' '):i.show||i.a[0])+'</span>').join('');
  return '';};
 const keys=s.secs.map((x,i)=>[x,key(x),i]).filter(k=>k[1]);
 return '<div class="ws-h"><h1>'+esc(opt.title||s.title)+'</h1><p>Name: <span class="ws-b" style="min-width:12em"></span> Class: <span class="ws-b" style="min-width:4em"></span> Date: <span class="ws-b" style="min-width:6em"></span></p></div>'+s.secs.map((x,i)=>'<section class="ws-s k-'+x.k+(ACTS[x.k].g==='c'?' cls':'')+'">'+head(x,i)+body(x)+'</section>').join('')+(keys.length?'<section class="ws-key" id="wskey"><h2>Answer key</h2>'+keys.map(([x,h,i])=>'<div class="ws-k k-'+x.k+'"><b class="ws-n">'+opt.abc(i)+'</b> '+h+'</div>').join('')+'</section>':'');
}
function create({app,esc,store,notify=()=>{},addXP=()=>{},siteTopic=()=>null,vocab=()=>[],answerSound,doneSound}){
 const K='worksheets-v1',mem=()=>{const m=store.get(K,{});return {list:Array.isArray(m?.list)?m.list:[],form:m?.form||null,paid:Array.isArray(m?.paid)?m.paid:[]};},save=m=>store.set(K,m);
 let words=null;const voc=()=>words||=vocab().map(v=>W.wordTopic('v.'+v.id,v.title,v.level,v.words)).filter(t=>t.words.length>=6),find=id=>W.get(id)||voc().find(t=>t.id===id),extra=t=>t.site.flatMap(id=>siteTopic(id)?.q||[]);
 let form=null,lv='',tab='g',q='',last='',sheet=null;
 const blankForm=()=>({ids:['ps','pc'],acts:{gap:8,mc:8,error:6,order:6},title:''}),F=()=>form||=(()=>{const f=mem().form;return f&&Array.isArray(f.ids)&&f.acts&&f.ids.every(find)?f:blankForm();})();
 const keep=()=>{const m=mem();m.form=F();save(m);},say=t=>{const m=document.getElementById('wsmsg');if(m)m.textContent=t;};
 const topicsOf=()=>F().ids.map(find).filter(Boolean),okActs=()=>F().ids.length?W.allowed(topicsOf()):[];
 function chips(){const s=q.toLocaleLowerCase('tr').trim(),hit=t=>(!lv||t.lv.startsWith(lv)||(lv==='A1'&&/Pre/.test(t.lv)))&&(!s||(t.en+' '+t.tr).toLocaleLowerCase('tr').includes(s)),chip=t=>'<label class="ws-c"><input type="checkbox" data-ws-t="'+esc(t.id)+'"'+(F().ids.includes(t.id)?' checked':'')+'><span>'+esc(t.en)+(t.tr&&t.tr!==t.en?' <small>'+esc(t.tr)+'</small>':'')+'<i>'+esc(t.lv)+'</i></span></label>',grp=(h,l)=>{const x=l.filter(hit);return x.length?'<h3>'+h+'</h3><div class="ws-cs">'+x.map(chip).join('')+'</div>':'';};
  return (tab==='g'?grp('Zamanlar',TOPICS.filter(t=>t.tense))+grp('Öteki gramer konuları',TOPICS.filter(t=>!t.tense)):grp('Kelime listeleri',voc()))||'<p class="muted">Bu aramaya uygun konu yok.</p>';}
 const picked=()=>{const l=topicsOf();return l.length?l.map(t=>'<button class="btn sm alt" data-ws="un" data-v="'+esc(t.id)+'" aria-label="'+esc(t.en)+' konusunu çıkar">'+esc(t.en)+' ✕</button>').join(''):'<span class="muted">Henüz konu seçmedin.</span>';};
 const actsView=()=>{const ok=okActs();return [['w','Çalışma kâğıdı'],['c','Sınıf etkinlikleri']].map(([g,h])=>{const l=ok.filter(k=>ACTS[k].g===g);return l.length?'<h3>'+h+'</h3><div class="ws-as">'+l.map(k=>{const a=ACTS[k],on=k in F().acts;return '<div class="ws-a"><label class="exo"><input type="checkbox" data-ws-a="'+k+'"'+(on?' checked':'')+'> '+esc(a.tr)+'</label>'+(a.n?'<input type="number" inputmode="numeric" min="1" max="30" value="'+(F().acts[k]||a.n)+'" data-ws-n="'+k+'" aria-label="'+esc(a.tr)+': kaç '+(a.u||'soru')+'">':'')+'</div>';}).join('')+'</div>':'';}).join('')||'<p class="muted">Önce konu seç.</p>';};
 const recent=()=>{const l=mem().list;return l.length?'<div class="sec"><h2>Hazırladıkların</h2><div class="grid">'+l.map(x=>'<a class="card unit" href="#worksheets/'+esc(x.c)+'"><span class="n">'+esc(x.a)+'</span><h3>'+esc(x.t)+'</h3></a>').join('')+'</div></div>':'';};
 const home=()=>'<h1>Worksheet generator</h1><p>Konuları seç, bölümleri işaretle; yazdırmaya hazır çalışma kâğıdı ya da sınıf etkinliği çıksın. İki konuyu birlikte seçersen sorular karışık gelir.</p><form id="wsform" novalidate>'+
  '<section class="qcard"><h2>1. Konular</h2><div class="row" id="wspick">'+picked()+'</div><div class="row ws-f"><div class="seg" role="group" aria-label="Konu türü"><button type="button" data-ws="tab" data-v="g" class="'+(tab==='g'?'on':'')+'" aria-pressed="'+(tab==='g')+'">Gramer</button><button type="button" data-ws="tab" data-v="v" class="'+(tab==='v'?'on':'')+'" aria-pressed="'+(tab==='v')+'">Kelime</button></div><select id="wslv" aria-label="Seviye"><option value="">Bütün seviyeler</option>'+LEVELS.map(l=>'<option'+(l===lv?' selected':'')+'>'+l+'</option>').join('')+'</select><input type="search" id="wsq" placeholder="Konu ara" aria-label="Konu ara" value="'+esc(q)+'" autocomplete="off"></div><div id="wstop">'+chips()+'</div></section>'+
  '<section class="qcard"><h2>2. Bölümler</h2><div class="row">'+Object.entries(PRE).map(([k,p])=>'<button type="button" class="btn sm alt" data-ws="pre" data-v="'+k+'">'+esc(p[0])+'</button>').join('')+'</div><div id="wsacts">'+actsView()+'</div></section>'+
  '<section class="qcard"><h2>3. Başlık</h2><label class="dmf"><b>Kâğıdın başlığı (isteğe bağlı)</b><input id="wstitle" maxlength="80" value="'+esc(F().title||'')+'" placeholder="Örneğin: 9-A Unit 3 revision" autocomplete="off"></label><button class="btn" style="margin-top:12px">Hazırla</button><p id="wsmsg" role="status"></p></section></form>'+recent();
 function result(c,code){
  sheet=W.make(c.topics,c.acts,c.seed,extra);const old=mem().list.find(x=>x.c===code),title=old?.t||sheet.title,ex=sheet.secs.some(x=>solvable(x));
  return '<div class="ex-ui"><a class="crumb" href="#worksheets">‹ Worksheet generator</a><div class="qcard"><div class="row"><button class="btn" data-ws="print">Yazdır / PDF</button>'+(ex?'<a class="btn alt" href="#worksheets-solve/'+esc(code)+'">Ekranda çöz</a><button class="btn alt" data-ws="copy" data-v="'+esc(code)+'">Öğrenci bağlantısını kopyala</button>':'')+'<button class="btn alt" data-ws="again">Başka sorularla yenile</button><button class="btn alt" data-ws="edit" aria-pressed="false">Metni düzenle</button><button class="btn alt" data-ws="form">Ayarları değiştir</button></div><div class="row"><label class="exo"><input type="checkbox" id="wsk" checked> Cevap anahtarı</label><label class="exo"><input type="checkbox" id="wst" checked> Öğretmen notları</label></div><p id="wsmsg" role="status"></p></div></div><section class="ex-paper ws" id="wspaper" lang="en">'+paper(sheet,esc,{title})+'</section>';}
 /* ---- ekranda çözme */
 const solvable=x=>x.items&&['gap','mc','sort','error','order','scramble'].includes(x.k)||x.left||x.texts;
 function solve(c,code){sheet=W.make(c.topics,c.acts,c.seed,extra);const secs=sheet.secs.filter(solvable);let n=0;const inp=(a,w='')=>{const id=n++;return '<input class="ws-in '+w+'" data-ws-i="'+id+'" data-a="'+esc(JSON.stringify(a))+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Cevap '+(id+1)+'"><span class="ws-r" data-ws-r="'+id+'"></span>';};
  const sel=(o,a)=>{const id=n++;return '<select class="ws-in" data-ws-i="'+id+'" data-a="'+esc(JSON.stringify([a]))+'" aria-label="Cevap '+(id+1)+'"><option value="">…</option>'+o.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select><span class="ws-r" data-ws-r="'+id+'"></span>';};
  const body=x=>x.left?'<div class="ws-m"><ol>'+x.left.map((t,i)=>'<li>'+esc(t)+' '+sel(x.right.map((_,j)=>String.fromCharCode(97+j)),x.key[i])+'</li>').join('')+'</ol><ol type="a">'+x.right.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol></div>':
   x.texts?x.texts.map(t=>{let i=0;return '<p class="ws-text">'+esc(t.p).replace(/\((\d+)\) _+/g,()=>inp([t.a[i++]]))+'</p>';}).join(''):
   (x.bank?'<p class="ws-words box">'+x.bank.map(w=>'<span>'+esc(w)+'</span>').join('')+'</p>':'')+'<ol class="ws-q">'+x.items.map(i=>'<li>'+(x.k==='mc'?esc(i.q).replace(/_{4,}/,()=>sel(i.o,i.a[0])):x.k==='sort'?esc(i.q)+' '+sel(i.o,i.a[0]):x.k==='gap'||x.k==='scramble'?esc(i.q).replace(/_{4,}/,()=>inp(i.a)):esc(i.q)+'<br>'+inp(i.a,'long'))+'</li>').join('')+'</ol>';
  return '<a class="crumb" href="#worksheets/'+esc(code)+'">‹ Çalışma kâğıdı</a><h1>'+esc(sheet.title)+'</h1><form id="wssolve" class="ws solve" data-c="'+esc(code)+'" novalidate>'+secs.map(x=>'<section class="qcard"><h2>'+esc(ACTS[x.k].en)+'</h2>'+(x.how?'<p class="ws-how">'+esc(x.how)+'</p>':'')+'<div lang="en">'+body(x)+'</div></section>').join('')+'<div class="row"><button class="btn">Cevapları kontrol et</button><button type="button" class="btn alt" data-ws="clear">Temizle</button></div><p id="wsmsg" role="status" class="ws-score"></p></form>';}
 function check(f){const l=[...f.querySelectorAll('[data-ws-i]')];let ok=0,empty=0;for(const e of l){const a=JSON.parse(e.dataset.a),v=e.value.trim(),good=!!v&&W.right({a},v),r=f.querySelector('[data-ws-r="'+e.dataset.wsI+'"]');if(!v)empty++;if(good)ok++;e.classList.toggle('ok',good);e.classList.toggle('no',!good&&!!v);r.textContent=!v?'':good?'✓':'✗ '+a[0];}
  const m=mem(),code=f.dataset.c,first=!m.paid.includes(code)&&!empty;say(ok+' / '+l.length+' doğru.'+(empty?' '+empty+' boş var.':''));if(first){m.paid=[code,...m.paid].slice(0,60);save(m);if(ok)addXP(Math.min(40,ok*2));}
  (ok===l.length?doneSound:()=>answerSound?.(ok>=l.length/2))?.();}
 function route(){
  const m=location.hash.slice(1).match(/^worksheets(-solve)?(?:\/(.+))?$/);if(!m)return false;let raw='';try{raw=decodeURIComponent(m[2]||'');}catch{}
  if(m[2]&&!raw.includes('/')&&find(raw)){F().ids=[raw];keep();}
  const c=raw.includes('/')?W.readCode(raw,find):null;app.innerHTML=c?(m[1]?solve(c,raw):result(c,raw)):home();
  if(raw.includes('/')&&!c)say('Bu bağlantı geçersiz. Yeni bir kâğıt hazırlayabilirsin.');
  document.querySelectorAll('#tabs a').forEach(b=>b.classList.toggle('on',b.dataset.t==='worksheets'));window.scrollTo(0,0);last=raw;return true;}
 const part=(id,h)=>{const e=document.getElementById(id);if(e)e.innerHTML=h;};
 function sync(){keep();part('wspick',picked());part('wsacts',actsView());}
 function go(ids,acts,title){const code=W.makeCode(ids,acts,seed()),m=mem(),t=title||W.make(ids.map(find),[],'x').title;m.list=[{c:code,t,a:acts.map(a=>ACTS[a[0]].tr).slice(0,3).join(', ')+(acts.length>3?' …':'')},...m.list].slice(0,24);m.form=F();save(m);location.hash='#worksheets/'+code;}
 if(typeof document!=='undefined'){
  document.addEventListener('submit',e=>{if(e.target.id==='wssolve'){e.preventDefault();return check(e.target);}if(e.target.id!=='wsform')return;e.preventDefault();const f=F(),ok=okActs(),acts=Object.keys(ACTS).filter(k=>k in f.acts&&ok.includes(k)).map(k=>[k,f.acts[k]]);if(!f.ids.length)return say('En az bir konu seç.');if(!acts.length)return say('En az bir bölüm seç.');go(f.ids,acts,f.title);});
  document.addEventListener('change',e=>{const d=e.target.dataset||{},f=F();
   if(d.wsT){if(e.target.checked){if(f.ids.length>=MAX){e.target.checked=false;return say('En çok '+MAX+' konu seçebilirsin.');}f.ids.push(d.wsT);}else f.ids=f.ids.filter(x=>x!==d.wsT);say('');sync();}
   else if(d.wsA){if(e.target.checked)f.acts[d.wsA]=ACTS[d.wsA].n;else delete f.acts[d.wsA];keep();}
   else if(d.wsN){const n=Math.max(1,Math.min(30,Math.round(+e.target.value)||ACTS[d.wsN].n));e.target.value=n;f.acts[d.wsN]=n;const c=document.querySelector('[data-ws-a="'+d.wsN+'"]');if(c)c.checked=true;keep();}
   else if(e.target.id==='wslv'){lv=e.target.value;part('wstop',chips());}
   else if(e.target.id==='wsk'||e.target.id==='wst')document.getElementById('wspaper')?.classList.toggle(e.target.id==='wsk'?'nokey':'nonote',!e.target.checked);});
  document.addEventListener('input',e=>{if(e.target.id==='wsq'){q=e.target.value;part('wstop',chips());}else if(e.target.id==='wstitle'){F().title=e.target.value.slice(0,80);keep();}});
  document.addEventListener('click',e=>{const b=e.target.closest?.('[data-ws]');if(!b)return;const k=b.dataset.ws,v=b.dataset.v,f=F();
   if(k==='un'){e.preventDefault();f.ids=f.ids.filter(x=>x!==v);sync();part('wstop',chips());}
   else if(k==='tab'){tab=v;document.querySelectorAll('[data-ws=tab]').forEach(x=>{const on=x.dataset.v===v;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});part('wstop',chips());}
   else if(k==='pre'){f.acts={...PRE[v][1]};const ok=okActs();if(!Object.keys(f.acts).some(x=>ok.includes(x)))say(v==='kelime'?'Bu düzen için "Kelime" bölümünden bir liste seç.':'Bu düzen seçtiğin konuya uymuyor.');else say('');sync();}
   else if(k==='print')window.print();
   else if(k==='again'){const c=W.readCode(last,find);if(c)go(c.ids,c.acts,mem().list.find(x=>x.c===last)?.t);}
   else if(k==='form'){const c=W.readCode(last,find);if(c){form={ids:c.ids,acts:Object.fromEntries(c.acts),title:mem().list.find(x=>x.c===last)?.t||''};if(form.title===W.make(c.topics,[],'x').title)form.title='';keep();}location.hash='#worksheets';}
   else if(k==='edit'){const p=document.getElementById('wspaper'),on=p.contentEditable!=='true';p.contentEditable=on?'true':'false';b.setAttribute('aria-pressed',on);b.textContent=on?'Düzenlemeyi bitir':'Metni düzenle';say(on?'Kâğıdın üstüne tıklayıp yazıyı değiştir, sonra yazdır. Değişiklikler sayfadan çıkınca silinir.':'');if(on)p.focus();}
   else if(k==='clear'){const s=document.getElementById('wssolve');s.reset();s.querySelectorAll('.ok,.no').forEach(x=>x.classList.remove('ok','no'));s.querySelectorAll('.ws-r').forEach(x=>x.textContent='');say('');}
   else if(k==='copy'){const u=location.origin+location.pathname+'#worksheets-solve/'+v;(navigator.clipboard?.writeText(u)||Promise.reject()).then(()=>say('Bağlantı kopyalandı. Açan herkes aynı soruları ekranda çözer.'),()=>say('Bağlantı: '+u));}});
 }
 return {route,button:'<a class="btn alt" href="#worksheets">🧩 Worksheet generator</a>'};
}
return {create,paper,PRE};
});
