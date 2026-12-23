(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKBASTAN=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
function ordered(data){return data.groups.flatMap(g=>g.lessons.map(id=>data.lessons.find(l=>l.id===id)).filter(Boolean));}
function valid(data){return !!data&&Array.isArray(data.groups)&&Array.isArray(data.lessons)&&ordered(data).length===data.lessons.length;}
function matchingTopics(group,lesson,units){
 const all=units.flatMap(u=>u.topics||[]), candidates=group.topics.map(id=>all.find(t=>t.id===id)).filter(Boolean);
 if(!lesson)return candidates;
 const words=norm(lesson.title+' '+lesson.source).split(/[^a-z0-9]+/).filter(w=>w.length>3&&!['odev','konu','anlatimi','ders','pdf','part','alisma','exercises','gorev'].includes(w));
 const scored=candidates.map(t=>({t,score:words.filter(w=>norm(t.title+' '+t.id).includes(w)).length}));
 const max=Math.max(0,...scored.map(x=>x.score));
 return max?scored.filter(x=>x.score===max).map(x=>x.t):candidates;
}
function rows(data,group,lesson,units,basics){
 const groups=group?[group]:data.groups, out=[];
 for(const g of groups){
  const ts=matchingTopics(g,lesson,units);
  for(const t of ts)for(const q of t.q||[])if(q[0]==='mc'&&Array.isArray(q[2])&&q[2].length>=2&&Number.isInteger(q[3])&&q[3]>=0&&q[3]<q[2].length)out.push(q);
  for(const r of basics.rows(g.id))out.push(r.q);
 }
 const seen=new Set();return out.filter(q=>{const k=norm(q[1]);if(seen.has(k))return false;seen.add(k);return true;});
}
function create({app,esc,units,store,refresh,startSound,questionSound,answerSound,doneSound}){
 let data=null,loading=null,error=false,run=null;
 const key='bastan-sona-progress-v1';
 const link=(label,hash,primary=false)=>'<a class="btn '+(primary?'':'alt')+'" href="#'+hash+'">'+esc(label)+'</a>';
 const progress=()=>store.get(key,{})||{};
 const shell=(title,body,back='bastan-sona')=>'<a class="crumb" href="#'+back+'">‹ '+(back==='learn'?'Learn':'Baştan Sona İngilizce')+'</a><h1>'+esc(title)+'</h1>'+body;
 const grp=id=>data.groups.find(g=>g.id===+id);
 const les=id=>data.lessons.find(l=>l.id===+id);
 const lessonLink=l=>'bastan-sona-lesson/'+l.id;
 const practiceLink=(type,id)=>'bastan-sona-practice/'+type+(id===undefined?'':'/'+id);
 function home(){
  const p=progress(),n=data.lessons.filter(l=>p[l.id]).length;
  return shell('Baştan Sona İngilizce','<p>Özel ders notları, konu anlatımları ve konu sonu alıştırmaları.</p><div class="qcard"><b>'+n+' / '+data.lessons.length+' ders tamamlandı</b><div class="bar"><i style="width:'+Math.round(n/data.lessons.length*100)+'%"></i></div><div class="row">'+link('Karma pratik',practiceLink('all'),true)+'</div></div>'+
   '<div class="grid sec">'+data.groups.map(g=>'<a class="card unit" href="#bastan-sona-unit/'+g.id+'"><span class="n">Bölüm '+(g.id+1)+' · '+esc(g.level)+'</span><h3>'+esc(g.title)+'</h3><p>'+g.lessons.length+' ders</p></a>').join('')+'</div>','learn');
 }
 function unit(g){
  const ls=g.lessons.map(les).filter(Boolean),p=progress();
  return shell(g.title,'<p class="muted">Bölüm '+(g.id+1)+' · '+esc(g.level)+'</p><div class="row">'+link('Bölüm pratiği',practiceLink('unit',g.id),true)+'</div><div class="grid sec">'+ls.map(l=>'<a class="card unit" href="#'+lessonLink(l)+'"><span class="n">Ders '+(ls.indexOf(l)+1)+(p[l.id]?' · ✓':'')+'</span><h3>'+esc(l.title)+'</h3></a>').join('')+'</div>');
 }
 function lesson(l){
  const g=grp(l.group),all=ordered(data),next=all[all.indexOf(l)+1];
  return shell(l.title,'<p class="muted">'+esc(g.title)+' · '+esc(l.type.toUpperCase())+' · '+esc(l.source)+'</p><article class="qcard"><div style="white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.65">'+esc(l.text)+'</div></article>'+
   (l.duplicateOf!==undefined?'<p class="muted">Bu belgenin aynı içerikli bir kopyası da bulunuyor.</p>':'')+
   '<div class="row sec">'+link('Ders pratiği',practiceLink('lesson',l.id),true)+link('Bölüme dön','bastan-sona-unit/'+g.id)+(next?link('Sonraki ders',lessonLink(next)):'')+'</div>');
 }
 function practice(type,id){
  const l=type==='lesson'?les(id):null,g=l?grp(l.group):type==='unit'?grp(id):null;
  if(type!=='all'&&!g)return shell('Ders bulunamadı','');
  const label=l?l.title:g?g.title:'Karma pratik',token=type+'/'+(id??'');
  if(!run||run.token!==token){
   const pool=rows(data,g,l,units,window.SPKBASICS);
   const selected=[...pool];for(let i=selected.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[selected[i],selected[j]]=[selected[j],selected[i]];}
   run={token,i:0,score:0,answer:null,qs:selected.slice(0,10).map(q=>window.SPKLIB.shuffleQuestion(q))};startSound?.();
  }
  if(!run.qs.length)return shell('Pratik bulunamadı','<p>Bu bölüm için henüz çoktan seçmeli soru yok.</p>');
  if(run.i>=run.qs.length)return shell('Pratik tamamlandı','<p>'+run.score+' / '+run.qs.length+' doğru</p><button class="btn" data-bs="restart">Tekrar çöz</button> '+(l?link('Derse dön',lessonLink(l)):link('Kursu aç','bastan-sona')));
  const q=run.qs[run.i],answered=run.answer!==null;
  return shell('Pratik · '+label,'<p class="muted">Soru '+(run.i+1)+' / '+run.qs.length+'</p><div class="qcard"><h2>'+esc(q[1])+'</h2><div class="opts">'+q[2].map((o,i)=>'<button class="opt" data-bs="answer" data-index="'+i+'" '+(answered?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+
   (answered?'<p role="status">'+(run.answer===q[3]?'Doğru. ':'Doğru cevap: '+esc(q[2][q[3]])+'. ')+esc(q[4]||'')+'</p><button class="btn" data-bs="next">Devam</button>':'')+'</div>');
 }
 function route(){
  const h=location.hash.slice(1);if(!/^bastan-sona(?:$|-)/.test(h))return false;
  if(!data){
   app.innerHTML=shell('Baştan Sona İngilizce',error?'<p>Dersler yüklenemedi.</p><button class="btn" data-bs="retry">Yeniden dene</button>':'<p>Dersler yükleniyor…</p>','learn');
   if(!loading&&!error)loading=fetch('bastan-sona-data.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(d=>{if(!valid(d))throw Error();data=d;}).catch(()=>{error=true;}).finally(()=>{loading=null;refresh();});
   return true;
  }
  let html;const m=h.match(/^bastan-sona-(unit|lesson)\/(\d+)$/),p=h.match(/^bastan-sona-practice\/(all|unit|lesson)(?:\/(\d+))?$/);
  if(h==='bastan-sona'){run=null;html=home();}
  else if(m){run=null;const item=m[1]==='unit'?grp(m[2]):les(m[2]);html=item?(m[1]==='unit'?unit(item):lesson(item)):shell('Ders bulunamadı','');}
  else if(p)html=practice(p[1],p[2]);else return false;
  app.innerHTML=html;window.scrollTo(0,0);return true;
 }
 if(typeof document!=='undefined')document.addEventListener('click',e=>{
  const b=e.target.closest('[data-bs]');if(!b)return;const a=b.dataset.bs;
  if(a==='retry'){error=false;refresh();return;}
  if(a==='restart'){run=null;refresh();return;}
  if(!run)return;
  if(a==='answer'&&run.answer===null){run.answer=+b.dataset.index;const ok=run.answer===run.qs[run.i][3];if(ok)run.score++;answerSound?.(ok);}
  else if(a==='next'&&run.answer!==null){run.i++;run.answer=null;if(run.i===run.qs.length){if(run.token.startsWith('lesson/')){const p=progress();p[run.token.split('/')[1]]=true;store.set(key,p);}doneSound?.();}else questionSound?.();}
  else return;
  refresh();
 });
 return {route};
}
return {ordered,valid,matchingTopics,rows,create};
});