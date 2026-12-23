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
// ---- ders metnini başlık, liste, örnek ve nota çevirir. PDF'lerdeki madde işaretleri özel yazı tipi karakteridir, tarayıcıda boş görünür.
const FIX={'Ŷ':'n','ď':'b','Đ':'c','ŵ':'m','Ϳ':')','\u037e':'(','\uf04a':'🙂','\uf04c':'🙁','\r':'','ǀ':'v','ǁ':'w','Ϭ':'0','ϭ':'1','Ϯ':'2','ϯ':'3','ϰ':'4','ϱ':'5','\u035e':'“','\u035f':'”'},DOT='\uf076\uf0d8\uf071\uf0a7\uf075\uf097\uf0b7•▪●',TICK='\uf0fc✓✔',CROSS='\uf0fb✘✗';
function quotes(line){ // ‘’söz’’ → “söz”: çift sayıdaysa sırayla, tekse çevresine bakarak
 let k=0;const r=/‘’|’’|‘‘|''/g,even=(line.match(r)||[]).length%2===0;
 return line.replace(r,(m,i)=>even?(k++%2?'”':'“'):/[\s([{:,;/=>-]|^$/.test(line[i-1]||'')&&/\S/.test(line[i+2]||'')?'“':'”');
}
function clean(text){
 return String(text||'').replace(/[ŶďĐŵͿǀǁϬϭϮϯϰϱ\u035e\u035f\u037e\uf04a\uf04c\r]/g,c=>FIX[c]).replace(/[\u035a\u035b]{2}/g,'’’').replace(/[\u035a\u035b]/g,'’').split('\n').map(quotes).join('\n')
  .replace(/ ?>{2,3} ?/g,' → ').replace(new RegExp('(\\S[^\\n]*?)[ \\t]+(?=['+DOT+TICK+'] ?\\S)','g'),'$1\n').replace(/[\uf0fc]\s*$/gm,'✓').replace(/[ \t]+$/gm,'');
}
function blocks(text,wrap){ // → [{t:'h'|'s'|'li'|'p'|'ex'|'note', ...}]
 const out=[],lines=clean(text).split('\n');let fresh=true,main=false,last='',raw=0;
 const add=b=>{out.push(b);fresh=false;return b;};
 lines.forEach((line,n)=>{
  const s=line.trim(),prev=out[out.length-1];if(!s){fresh=true;raw=0;return;}
  let m=s.match(new RegExp('^(['+DOT+TICK+CROSS+']|[-–](?=\\s)|[oO](?=\\s+[^\\s=]))\\s*(.*)$')),long=raw;raw=line.length;
  if(m&&/^[oO]$/.test(m[1])&&!/^o\s+[A-ZÇĞİÖŞÜ0-9(“"‘]/.test(s))m=null;
  if(m){if(!m[2])return;const c=m[1],k=TICK.includes(c)?'ok':CROSS.includes(c)?'no':'dot',top=k!=='dot'||DOT.includes(c);if(top)main=true;add({t:'li',k,l:!top&&main?2:1,x:m[2]});return;}
  m=s.match(/^(\d{1,2})\s?[.)-]\s+(\S.*)$/)||s.match(/^([a-hA-H])\)\s*(\S.*)$/);
  if(m&&!(/^\d/.test(m[1])&&/^Bölüm\b/i.test(m[2]))){main=true;add({t:'li',k:'num',n:m[1],l:1,x:m[2]});return;}
  // PDF satır sonunda bölünmüş cümle: önceki satır uzunsa ya da küçük harfle sürüyorsa birleştir
  if(wrap&&prev&&!fresh&&prev.t!=='s'&&!/^https?:/.test(s)&&(long>=78&&!/[.?!:;…”)]$/.test(prev.x)||long>=34&&/^[a-zçğıöşü]/.test(s)&&!/^[^:]{2,40}:/.test(s)&&!/[.?!:]$/.test(prev.x))){prev.x+=' '+s;return;}
  if(prev&&prev.t==='h'&&prev.open&&wrap&&!fresh&&s.length<60&&prev.x.length<90&&!/[:→]/.test(s)&&long>=16&&!/[.:?!]$/.test(prev.x)&&!/^(not|e\.?g|örn)/i.test(s)){prev.x+=' '+s;last=prev.x;return;}
  if(prev)prev.open=false;
  const next=(lines[n+1]||'').trim();
  if(fresh&&s.length<=80&&!/[.;,…]$/.test(s)&&!/^https?:/.test(s)&&(next||out.length===0)&&!/^(e\.?g|örn|not)\b/i.test(s)){main=false;if(s===last){fresh=false;return;}last=s;add({t:'h',x:s,open:true});return;}
  if(s===last&&(fresh||!next))return;
  if(/^(e\.?g\.?|örn(ek)?(ler)?|example)\s*[.:;]/i.test(s)){add({t:'ex',x:s.replace(/^[^:.;]*(?:\.g)?\.?\s*[:.;]\s*/i,'')});return;}
  if(/^\**\s*(not|dikkat|önemli|note|ayrıca)\s*:/i.test(s)){add({t:'note',x:s.replace(/^\*+\s*/,'')});return;}
  if(s.length<=70&&/:$/.test(s)){main=false;add({t:'s',x:s.replace(/\s*:$/,'')});return;}
  if(prev&&prev.t==='p'&&!fresh){prev.x+='\n'+s;return;}add({t:'p',x:s});
 });
 return out.filter(b=>b.x);
}
function format(text,esc,wrap=true){
 const tx=x=>esc(x).replace(/\bhttps?:\/\/[^\s<]+/g,u=>{const tail=(u.match(/(?:&quot;|&#39;|[).,;])+$/)||[''])[0],a=u.slice(0,u.length-tail.length);return '<a href="'+a+'" target="_blank" rel="noopener noreferrer">'+a+'</a>'+tail;});
 let html='',open=false;
 for(const b of blocks(text,wrap)){
  if((b.t==='li')!==open){html+=open?'</ul>':'<ul class="bsl">';open=!open;}
  if(b.t==='li')html+='<li class="'+b.k+(b.l>1?' alt':'')+'">'+(b.k==='num'?'<b class="no">'+esc(b.n)+'</b>':b.k==='ok'?'<b class="no" aria-hidden="true">✓</b>':b.k==='no'?'<b class="no" aria-label="Yanlış">✗</b>':'')+'<span>'+tx(b.x)+'</span></li>';
  else if(b.t==='h')html+='<h2>'+tx(b.x)+'</h2>';else if(b.t==='s')html+='<h3>'+tx(b.x)+'</h3>';
  else html+='<p'+(b.t==='ex'?' class="bex"><b>Örnek</b> ':b.t==='note'?' class="bnote">':'>')+tx(b.x)+'</p>';
 }
 return html+(open?'</ul>':'');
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
  return shell(l.title,'<p class="muted">'+esc(g.title)+' · '+esc(l.type.toUpperCase())+' · '+esc(l.source)+'</p><article class="bsd">'+format(l.text,esc,l.type==='pdf')+'</article>'+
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
return {clean,blocks,format,ordered,valid,matchingTopics,rows,create};
});