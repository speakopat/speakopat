/* Akademik Makale Yazımı kursu (İngiliz Edebiyatı). İçerik akademik-yazi.md dosyasındadır; ders eklemek için yalnızca o dosyayı düzenle.
   "## Bölüm N: ad" = bölüm, "### N.M ad" = ders, "? soru / - yanlış / + doğru / = açıklama" = pratik sorusu. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKAKADEMIK=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const TITLE='Akademik Makale Yazımı';
const CSS='.ayd table{border-collapse:collapse;width:100%;font-size:15px;line-height:1.45}.ayd .ayt{overflow-x:auto;margin:1em 0;border:2px solid var(--line);border-radius:14px}.ayd th,.ayd td{text-align:left;vertical-align:top;padding:9px 12px;border-bottom:1px solid var(--line);min-width:90px;overflow-wrap:normal}.ayd th{background:var(--soft)}.ayd tr:last-child td{border-bottom:0}.ayd blockquote{margin:1em 0;padding:4px 16px;border-left:5px solid var(--sun);background:var(--soft);border-radius:0 14px 14px 0}.ayd ul,.ayd ol{padding-left:1.4em}.ayd li{margin:.35em 0}.ayd ul.chk{list-style:none;padding-left:0}.ayd p,.ayd blockquote p{white-space:normal}.ayd code{background:var(--soft);padding:1px 6px;border-radius:6px;overflow-wrap:anywhere}.ayd pre{background:var(--soft);border:2px solid var(--line);border-radius:14px;padding:14px;overflow-x:auto;white-space:pre-wrap;line-height:1.5}.ayd pre code{padding:0;background:none}.aynote{width:100%;box-sizing:border-box;min-height:150px;padding:12px;border-radius:14px;border:2px solid var(--line);background:var(--bg);color:inherit;font:inherit}';
function parse(md){
 const lines=String(md||'').replace(/\r/g,'').split('\n'),units=[],lessons=[];let u=null,l=null,q=null,intro=[],code=false;
 for(const line of lines){
  if(/^```/.test(line))code=!code;
  let m;
  if(!code){
   if(m=line.match(/^## Bölüm (\d+): (.+)$/)){u={id:m[1],title:m[2],lessons:[]};units.push(u);l=q=null;continue;}
   if(m=line.match(/^### (\d+\.\d+) (.+)$/)){l={id:m[1],title:m[2],unit:u&&u.id,body:[],q:[]};lessons.push(l);if(u)u.lessons.push(l);q=null;continue;}
   if(/^# /.test(line)||/^#### Mini test/.test(line))continue;
   if(l&&(m=line.match(/^\? (.+)$/))){q={q:m[1],o:[],a:-1,e:''};l.q.push(q);continue;}
   if(q&&(m=line.match(/^([-+]) (.+)$/))){if(m[1]==='+')q.a=q.o.length;q.o.push(m[2]);continue;}
   if(q&&(m=line.match(/^= (.+)$/))){q.e=m[1];q=null;continue;}
  }
  if(q&&!line.trim())continue;
  if(l)l.body.push(line);else if(!u)intro.push(line);
 }
 return {intro:intro.join('\n').trim(),units,lessons:lessons.map(x=>({...x,body:x.body.join('\n').trim()}))};
}
function valid(c){return c.units.length>0&&c.lessons.length>0&&c.lessons.every(l=>l.unit&&l.body&&l.q.length&&l.q.every(q=>q.o.length>=2&&q.a>=0&&q.a<q.o.length));}
function inline(s,esc){
 const keep=[],hold=h=>{keep.push(h);return '\u0001'+(keep.length-1)+'\u0002';};
 let t=String(s).replace(/`([^`]+)`/g,(_,c)=>hold('<code>'+esc(c)+'</code>')).replace(/https?:\/\/[^\s<>)]+[^\s<>).,;]/g,u=>hold(/xxxx/.test(u)?esc(u):'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(u)+'</a>'));
 t=esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(?=\S)([^*]*?\S)\*/g,'<i>$1</i>');
 return t.replace(/\u0001(\d+)\u0002/g,(_,i)=>keep[+i]);
}
function render(md,esc){
 const L=String(md).split('\n'),x=s=>inline(s,esc);let h='',i=0;
 const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
 while(i<L.length){
  const s=L[i];let m;
  if(!s.trim()){i++;continue;}
  if(/^```/.test(s)){const b=[];i++;while(i<L.length&&!/^```/.test(L[i]))b.push(L[i++]);i++;h+='<pre><code>'+esc(b.join('\n'))+'</code></pre>';continue;}
  if(m=s.match(/^#### (.+)$/)){h+='<h2>'+x(m[1])+'</h2>';i++;continue;}
  if(/^\|/.test(s)){const r=[];while(i<L.length&&/^\|/.test(L[i]))r.push(L[i++]);const body=r.slice(/^\|[\s:|-]+\|?$/.test(r[1]||'')?2:1);
   h+='<div class="ayt" tabindex="0" role="region" aria-label="Tablo"><table><thead><tr>'+cells(r[0]).map(c=>'<th scope="col">'+x(c)+'</th>').join('')+'</tr></thead><tbody>'+body.map(b=>'<tr>'+cells(b).map(c=>'<td>'+x(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';continue;}
  if(/^>/.test(s)){const b=[];while(i<L.length&&/^>/.test(L[i]))b.push(L[i++].replace(/^> ?/,''));h+='<blockquote>'+b.join('\n').split(/\n\s*\n/).map(p=>'<p>'+p.split('\n').map(x).join('<br>')+'</p>').join('')+'</blockquote>';continue;}
  if(/^- \[ \] /.test(s)){h+='<ul class="chk">';while(i<L.length&&/^- \[ \] /.test(L[i]))h+='<li><label><input type="checkbox"> '+x(L[i++].slice(6))+'</label></li>';h+='</ul>';continue;}
  if(/^- /.test(s)){h+='<ul>';while(i<L.length&&/^- /.test(L[i]))h+='<li>'+x(L[i++].slice(2))+'</li>';h+='</ul>';continue;}
  if(m=s.match(/^(\d+)\. /)){h+='<ol start="'+m[1]+'">';while(i<L.length&&/^\d+\. /.test(L[i]))h+='<li>'+x(L[i++].replace(/^\d+\. /,''))+'</li>';h+='</ol>';continue;}
  const p=[];while(i<L.length&&L[i].trim()&&!/^(#### |\||>|- |\d+\. |```)/.test(L[i]))p.push(L[i++]);
  if(!p.length)p.push(L[i++]);
  h+='<p>'+p.map(x).join(' ')+'</p>';
 }
 return h;
}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function create({app,esc,store,refresh,addXP,startSound,questionSound,answerSound,doneSound}){
 let data=null,loading=null,error=false,run=null;const KEY='akademik-yazi-v1';
 const state=()=>{const s=store.get(KEY,{})||{};return {done:s.done||{},notes:s.notes||{}};};
 const link=(t,h,main)=>'<a class="btn '+(main?'':'alt')+'" href="#'+h+'">'+esc(t)+'</a>';
 const shell=(title,body,back='akademik',name=TITLE)=>'<a class="crumb" href="#'+back+'">‹ '+esc(name)+'</a><h1>'+esc(title)+'</h1>'+body;
 const unit=id=>data.units.find(u=>u.id===id),lesson=id=>data.lessons.find(l=>l.id===id),plain=s=>s.replace(/[*`]/g,'');
 const lost=()=>shell('Ders bulunamadı','<p>Bu bağlantı eski olabilir.</p>'+link('Kursu aç','akademik',true));
 function home(){
  const s=state(),n=data.lessons.filter(l=>s.done[l.id]).length,next=data.lessons.find(l=>!s.done[l.id]);
  return shell(TITLE,'<p class="muted">İngiliz Edebiyatı · Anlatım Türkçe, örnekler ve yazma görevleri İngilizce</p><div class="qcard"><b>'+n+' / '+data.lessons.length+' ders tamamlandı</b><div class="bar"><i style="width:'+Math.round(n/data.lessons.length*100)+'%"></i></div><div class="row">'+(next?link((n?'Devam et: ':'Başla: ')+next.id+' '+plain(next.title),'akademik-ders/'+next.id,true):'')+link('Karma pratik','akademik-pratik/karma')+(Object.values(s.notes).some(Boolean)?'<button class="btn alt" data-ay="copy">Bütün görevlerimi kopyala</button>':'')+'</div></div>'+
   '<div class="grid sec">'+data.units.map(u=>{const d=u.lessons.filter(l=>s.done[l.id]).length;return '<a class="card unit" href="#akademik-bolum/'+u.id+'"><span class="n">Bölüm '+u.id+'</span><h3>'+esc(u.title)+'</h3><p>'+d+' / '+u.lessons.length+' ders</p></a>';}).join('')+'</div><article class="bsd ayd">'+render(data.intro,esc)+'</article>','learn','Learn');
 }
 function unitView(u){const s=state();return shell(u.title,'<p class="muted">Bölüm '+u.id+'</p><div class="row">'+link('Bölüm pratiği','akademik-pratik/bolum/'+u.id,true)+'</div><div class="grid sec">'+u.lessons.map(l=>'<a class="card unit" href="#akademik-ders/'+l.id+'"><span class="n">Ders '+l.id+(s.done[l.id]?' · ✓':'')+'</span><h3>'+esc(plain(l.title))+'</h3><p>'+l.q.length+' pratik sorusu</p></a>').join('')+'</div>');}
 function lessonView(l){
  const u=unit(l.unit),i=data.lessons.indexOf(l),prev=data.lessons[i-1],next=data.lessons[i+1];
  return shell(plain(l.title),'<p class="muted">Ders '+l.id+' · '+(i+1)+' / '+data.lessons.length+'</p><article class="bsd ayd">'+render(l.body,esc)+'</article><section class="sec"><label for="aynote"><h2>Görev defterim</h2></label><p class="muted">Yazdıkların yalnızca bu cihazda saklanır.</p><textarea id="aynote" class="aynote" data-id="'+l.id+'" placeholder="Start writing here…">'+esc(state().notes[l.id]||'')+'</textarea></section>'+
   '<div class="row sec">'+link('Practice','akademik-pratik/ders/'+l.id,true)+(prev?link('‹ '+prev.id,'akademik-ders/'+prev.id):'')+(next?link('Sonraki ders: '+next.id,'akademik-ders/'+next.id):'')+'</div>','akademik-bolum/'+u.id,'Bölüm '+u.id+': '+u.title);
 }
 function practice(type,id){
  const l=type==='ders'?lesson(id):null,u=type==='bolum'?unit(id):null;if(type!=='karma'&&!l&&!u)return lost();
  const token=type+'/'+(id||''),name=l?l.id+' '+plain(l.title):u?u.title:'Karma';
  if(!run||run.token!==token){const pool=l?l.q:u?u.lessons.flatMap(x=>x.q):data.lessons.flatMap(x=>x.q);run={token,i:0,score:0,answer:null,saved:false,qs:shuffle(pool).slice(0,10).map(q=>{const o=shuffle(q.o.map((t,k)=>({t,ok:k===q.a})));return {q:q.q,e:q.e,o:o.map(z=>z.t),a:o.findIndex(z=>z.ok)};})};startSound?.();}
  const back=l?'akademik-ders/'+l.id:u?'akademik-bolum/'+u.id:'akademik',nx=l&&data.lessons[data.lessons.indexOf(l)+1];
  if(run.i>=run.qs.length)return shell('Pratik tamamlandı','<div class="qcard"><p role="status"><b>'+run.score+' / '+run.qs.length+' doğru</b></p><div class="row">'+(nx?link('Sonraki ders: '+nx.id,'akademik-ders/'+nx.id,true):'')+'<button class="btn alt" data-ay="again">Tekrar çöz</button>'+link(l?'Derse dön':u?'Bölüme dön':'Kursa dön',back)+'</div></div>',back,name);
  const q=run.qs[run.i],a=run.answer!==null;
  return shell('Pratik','<p class="muted">Soru '+(run.i+1)+' / '+run.qs.length+'</p><div class="qcard ayd"><h2>'+inline(q.q,esc)+'</h2><div class="opts">'+q.o.map((o,k)=>'<button class="opt'+(a?(k===q.a?' ok':k===run.answer?' no':''):'')+'" data-ay="pick" data-i="'+k+'" '+(a?'disabled':'')+'>'+inline(o,esc)+'</button>').join('')+'</div>'+(a?'<p role="status"><b>'+(run.answer===q.a?'Doğru.':'Yanlış. Doğru cevap yeşil işaretli.')+'</b> '+inline(q.e,esc)+'</p><button class="btn" data-ay="next">Devam</button>':'')+'</div>',back,name);
 }
 function route(){
  const h=decodeURIComponent(location.hash.slice(1));if(!/^akademik(?:$|-)/.test(h))return false;
  if(typeof document!=='undefined'){if(!document.getElementById('ayd-css')){const s=document.createElement('style');s.id='ayd-css';s.textContent=CSS;document.head.append(s);}document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));}
  if(!data){
   app.innerHTML=shell(TITLE,error?'<p>Dersler yüklenemedi.</p><button class="btn" data-ay="retry">Yeniden dene</button>':'<p>Dersler yükleniyor…</p>','learn','Learn');
   if(!loading&&!error)loading=fetch('akademik-yazi.md').then(r=>{if(!r.ok)throw Error();return r.text();}).then(t=>{const c=parse(t);if(!valid(c))throw Error();data=c;}).catch(()=>{error=true;}).finally(()=>{loading=null;if(/^#akademik(?:$|-)/.test(location.hash))refresh();});
   return true;
  }
  let m,html;
  if(h==='akademik')html=home();
  else if(m=h.match(/^akademik-bolum\/(\d+)$/))html=unit(m[1])?unitView(unit(m[1])):lost();
  else if(m=h.match(/^akademik-ders\/(\d+\.\d+)$/))html=lesson(m[1])?lessonView(lesson(m[1])):lost();
  else if(m=h.match(/^akademik-pratik\/(karma|bolum|ders)(?:\/([\d.]+))?$/))html=practice(m[1],m[2]);
  else html=lost();
  if(!/^akademik-pratik/.test(h))run=null;
  app.innerHTML=html;window.scrollTo(0,0);return true;
 }
 if(typeof document!=='undefined'){
  document.addEventListener('input',e=>{if(e.target.id!=='aynote')return;const s=state();s.notes[e.target.dataset.id]=e.target.value;store.set(KEY,s);});
  document.addEventListener('click',e=>{
   const b=e.target.closest('[data-ay]');if(!b)return;const a=b.dataset.ay;
   if(a==='retry'){error=false;refresh();return;}
   if(a==='copy'){const s=state(),t=data.lessons.filter(l=>(s.notes[l.id]||'').trim()).map(l=>l.id+' '+plain(l.title)+'\n'+s.notes[l.id].trim()).join('\n\n');Promise.resolve(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent='Kopyalandı ✓';},()=>{b.textContent='Kopyalanamadı';});return;}
   if(a==='again'){run=null;refresh();return;}
   if(!run)return;
   if(a==='pick'&&run.answer===null){run.answer=+b.dataset.i;const ok=run.answer===run.qs[run.i].a;if(ok)run.score++;answerSound?.(ok);}
   else if(a==='next'&&run.answer!==null){run.i++;run.answer=null;if(run.i>=run.qs.length){if(run.token.startsWith('ders/')){const s=state();s.done[run.token.slice(5)]=true;store.set(KEY,s);}if(run.score)addXP?.(run.score*2);doneSound?.();}else questionSound?.();}
   else return;
   refresh();
  });
 }
 return {route,button:'<a class="btn" href="#akademik">🎓 Akademik Makale Yazımı</a>'};
}
return {parse,valid,render,inline,create};
});
