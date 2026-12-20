(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKCREATORUI=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
function create({app,esc,store,refresh,ideas,plays,generator,sources}){
 const types=['Classroom','Class reel','Personal reel','Pronunciation','Vlog','Challenge'];
 let page=0,savedOnly=false;const pageSize=24;
 const key='creator-v1';let state=store.get(key,{entries:[],handle:'speakopat',people:[]}),filter='all',query='',month=new Date().toISOString().slice(0,7),selectedBoard='';
 const save=()=>store.set(key,state);
 const monthNow=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');};
 month=monthNow();
 const clean=s=>String(s||'').trim().slice(0,60);
 const button=(label,action,extra='')=>'<button type="button" class="btn sm alt" data-cr="'+action+'" '+extra+'>'+label+'</button>';
 const link=(label,url)=>'<a class="btn sm alt" href="'+esc(url)+'">'+esc(label)+'</a>';
 function studio(){
 const list=(savedOnly?generator.saved():ideas.concat(sources.generated())).filter(x=>(filter==='all'||x.type===filter)&&[x.title,x.prompt,x.type].join(' ').toLowerCase().includes(query.toLowerCase()));
 const pages=Math.max(1,Math.ceil(list.length/pageSize));page=Math.min(page,pages-1);const visible=list.slice(page*pageSize,(page+1)*pageSize);
 const handle=/^[A-Za-z0-9._]{1,30}$/.test(state.handle)?state.handle:'speakopat';
 return '<a class="crumb" href="#">‹ Ana sayfa</a><h1>ESL Studio</h1><p class="muted">Sınıf oyunları, İngilizce vlog ve kısa video fikirleri. Her kartta uygulama adımları var.</p>'+
 '<div class="qcard"><div class="row">'+link('Instagram hesabı','https://www.instagram.com/'+handle+'/')+link('Instagram ESL fikirleri','https://www.instagram.com/explore/tags/learnenglish/')+link('TikTok ESL keşfet','https://www.tiktok.com/tag/learnenglish')+link('TikTok eğitim örnekleri','https://newsroom.tiktok.com/studytok-top-teachers-to-follow-this-exam-season?lang=en-IE')+link('Telaffuz etkinliği örnekleri','https://englishwithjennifer.wordpress.com/2025/03/28/tesol-2025-highlights-listening-and-pronunciation-on-instagram-and-beyond/')+'</div>'+
 '<form id="cr-handle" class="row"><label>Instagram kullanıcı adı <input class="namein" name="handle" maxlength="30" required value="'+esc(handle)+'"></label><button class="btn sm">Kaydet</button></form><p class="muted">Keşif bağlantıları güncel paylaşımları açar. Fikirlerin viral olacağı garanti edilmez.</p></div>'+
 '<div class="row sec">'+link('Kaynaklar ve toplu üretim','#esl-sources')+link('✨ Benzer fikir generatoru','#esl-generator')+button(savedOnly?'Tüm fikirler':'★ Kaydedilen fikirler','saved')+button('Ayın en iyi influencerı · puan tablosu','board')+
 '</div><div class="row sec"><label>Tür <select id="cr-filter"><option value="all">Tümü</option>'+types.map(t=>'<option '+(filter===t?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label><form id="cr-search" class="row"><input class="namein" name="q" placeholder="Fikir ara" value="'+esc(query)+'"><button class="btn sm">Ara</button></form></div>'+
 '<p class="muted">'+list.length+' fikir · '+(page+1)+' / '+pages+'</p><div class="grid">'+visible.map(x=>'<article class="card"><span class="chip">'+esc(x.type)+' · '+esc(x.level)+' · '+x.minutes+' dk</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.prompt)+'</p>'+(x.referenceUrl?link('Kaynağı aç',x.referenceUrl):'')+'<details><summary>Uygulama adımları</summary><ol>'+x.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol></details>'+generator.controls(x)+'</article>').join('')+'</div><div class="row sec">'+button('‹ Önceki','prev')+button('Sonraki ›','next')+'</div>'+
 '<p class="muted">Öğrenciler canlı sunum veya özel kayıtla da katılabilir. Paylaşım için okul kurallarını ve gerekli izinleri kontrol edin.</p>';
 }
 function leaderboard(){
 const boards=store.get('classopat-v1',null)?.boards||[];if(selectedBoard&&!boards.some(b=>b.id===selectedBoard))selectedBoard='';
 const board=boards.find(b=>b.id===selectedBoard);
 const entries=state.entries.filter(e=>e.month===month&&e.board===selectedBoard);
 const people=[...(board?.students||[]).map(s=>({id:s.id,name:s.name})),...state.people.filter(p=>p.board===selectedBoard)];
 const ranking=people.map(p=>({...p,points:entries.filter(e=>e.person===p.id).reduce((n,e)=>n+e.points,0)})).sort((a,b)=>b.points-a.points||a.name.localeCompare(b.name));
 return '<a class="crumb" href="#esl-studio">‹ ESL Studio</a><h1>Ayın en iyi influencerı</h1><p class="muted">İngilizce kullanımı, içerik ve sunum için öğretmen puan verir. Takipçi veya beğeni sayısı kullanılmaz. Kayıtlar bu cihazda saklanır.</p>'+
 '<div class="row"><label>Ay <input type="month" id="cr-month" value="'+esc(month)+'"></label><label>Sınıf <select id="cr-board"><option value="">Genel</option>'+boards.map(b=>'<option value="'+esc(b.id)+'" '+(b.id===selectedBoard?'selected':'')+'>'+esc(b.name)+'</option>').join('')+'</select></label></div>'+
 '<form id="cr-person" class="row sec"><input class="namein" name="name" maxlength="60" required placeholder="Öğrenci adı veya takma ad"><button class="btn sm">Katılımcı ekle</button></form>'+
 (people.length?'<form id="cr-award" class="qcard"><label>Katılımcı <select name="person" required>'+people.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('')+'</select></label>'+
 '<label>Ölçüt <select name="reason"><option>İngilizce kullanımı</option><option>İçerik ve yaratıcılık</option><option>Sunum ve anlaşılabilirlik</option><option>İş birliği</option></select></label>'+
 '<label>Puan <input type="number" name="points" min="-5" max="5" value="3" required></label><button class="btn">Puan kaydet</button></form>':'<p>Önce Classopat sınıfını seç veya katılımcı ekle.</p>')+
 '<h2>Ayın puan tablosu</h2><div class="scroll"><table><thead><tr><th>Sıra</th><th>Katılımcı</th><th>Puan</th></tr></thead><tbody>'+ranking.map((p,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(p.name)+'</td><td>'+p.points+'</td></tr>').join('')+'</tbody></table></div>'+
 (ranking[0]?.points>0?'<p class="qcard">🏆 Lider · '+esc(ranking.filter(p=>p.points===ranking[0].points).map(p=>p.name).join(', '))+'</p>':'')+
 '<h2>Puan geçmişi</h2>'+entries.map(e=>'<p>'+esc(people.find(p=>p.id===e.person)?.name||'Katılımcı')+' · '+esc(e.reason)+' · '+e.points+' '+button('Geri al','remove','data-id="'+esc(e.id)+'"')+'</p>').join('');
 }
 function full(hash){
 const parts=hash.split('/'),p=plays.find(x=>x.id===parts[1]);
 const nav='<a class="crumb" href="#drama">‹ Mevcut drama sahneleri</a>';
 if(!p)return nav+'<h1>Full Acts & Scripts</h1><p class="muted">Özgün oyunların bütün perdeleri ve sahneleri.</p><div class="row sec"><label>Tür <select id="full-kind"><option value="all">Tüm türler</option>'+[...new Set(plays.map(p=>p.kind))].map(k=>'<option value="'+esc(k)+'">'+esc(k)+'</option>').join('')+'</select></label><label>Seviye <select id="full-level"><option value="all">Tüm seviyeler</option>'+[...new Set(plays.map(p=>p.level))].sort().map(k=>'<option value="'+esc(k)+'">'+esc(k)+'</option>').join('')+'</select></label></div><div class="grid" id="full-list">'+plays.map(x=>'<a class="card" data-full-kind="'+esc(x.kind)+'" data-full-level="'+esc(x.level)+'" href="#full-drama/'+x.id+'"><span class="chip">'+esc(x.kind)+' · '+esc(x.level)+'</span><h3>'+esc(x.title)+'</h3><p>'+x.acts.length+' perde · '+x.roles.length+' rol</p></a>').join('')+'</div>';
 const ai=parts[2]==null?null:Number(parts[2]),si=parts[3]==null?null:Number(parts[3]);
 if(ai!==null&&(!Number.isInteger(ai)||!p.acts[ai]))return nav+'<p>Perde bulunamadı.</p>';
 const base='#full-drama/'+p.id, acts=ai===null?p.acts:[p.acts[ai]];
 if(si!==null&&(ai===null||!Number.isInteger(si)||!p.acts[ai].scenes[si]))return nav+'<p>Sahne bulunamadı.</p>';
 return nav+'<h1>'+esc(p.title)+'</h1><p class="muted">'+esc(p.kind)+' · '+esc(p.level)+' · '+esc(p.roles.join(', '))+'</p>'+
 '<div class="row sec">'+link('Tüm oyunlar','#full-drama')+link('Full script',base)+button('Seslendir','read')+button('Durdur','stop')+button('Yazdır','print')+'</div>'+
 '<div class="row">'+p.acts.map((a,i)=>link('Act '+(i+1)+' · '+a.title,base+'/'+i)).join('')+'</div>'+
 acts.map(a=>{const i=p.acts.indexOf(a);return '<section class="sec"><h2>Act '+(i+1)+' · '+esc(a.title)+'</h2><div class="row">'+a.scenes.map((s,j)=>link('Scene '+(j+1),base+'/'+i+'/'+j)).join('')+'</div>'+
 a.scenes.filter((s,j)=>si===null||j===si).map(s=>'<article class="qcard cr-script"><h3>Scene '+(a.scenes.indexOf(s)+1)+' · '+esc(s.title)+'</h3>'+(s.direction?'<p class="muted"><i>'+esc(s.direction)+'</i></p>':'')+s.lines.map(([r,t])=>'<p><b>'+esc(r)+'</b> — <span>'+esc(t)+'</span></p>').join('')+'</article>').join('')+'</section>';}).join('');
 }
 function route(){
 const h=location.hash.slice(1);
 if(sources.route()||generator.route())return true;
 if(h==='esl-studio')app.innerHTML=studio();
 else if(h==='creator-board')app.innerHTML=leaderboard();
 else if(h==='full-drama'||h.startsWith('full-drama/'))app.innerHTML=full(h);
 else return false;
 document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='studio'&&h!=='full-drama'&&!h.startsWith('full-drama/')));
 window.scrollTo(0,0);return true;
 }
 function enhance(){
 if(location.hash==='#drama'&&!app.querySelector('[data-cr-full]')){const h=app.querySelector('h1');if(h)h.insertAdjacentHTML('afterend','<div class="row sec" data-cr-full>'+link('Full Acts & Scripts','#full-drama')+'</div>');}
 }
 document.addEventListener('change',e=>{const t=e.target;if(t.id==='full-kind'||t.id==='full-level'){const k=document.getElementById('full-kind').value,l=document.getElementById('full-level').value;document.querySelectorAll('[data-full-kind]').forEach(c=>c.hidden=(k!=='all'&&c.dataset.fullKind!==k)||(l!=='all'&&c.dataset.fullLevel!==l));return;}if(t.id==='cr-filter'){filter=t.value;page=0;refresh();}if(t.id==='cr-month'){month=t.value||monthNow();refresh();}if(t.id==='cr-board'){selectedBoard=t.value;refresh();}});
 document.addEventListener('submit',e=>{const f=e.target;if(!['cr-handle','cr-search','cr-person','cr-award'].includes(f.id))return;e.preventDefault();const d=new FormData(f);
 if(f.id==='cr-handle'){const h=String(d.get('handle')).replace(/^@/,'');if(!/^[A-Za-z0-9._]{1,30}$/.test(h))return;state.handle=h;}
 if(f.id==='cr-search'){query=clean(d.get('q'));page=0;}
 if(f.id==='cr-person'){const name=clean(d.get('name'));if(!name)return;state.people.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2),name,board:selectedBoard});}
 if(f.id==='cr-award'){const points=Number(d.get('points'));if(!Number.isInteger(points)||!points||Math.abs(points)>5)return;state.entries.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2),person:String(d.get('person')),reason:clean(d.get('reason')),points,month,board:selectedBoard});}
 save();refresh();
 });
 document.addEventListener('click',e=>{const b=e.target.closest('[data-cr]');if(!b)return;const a=b.dataset.cr;if(a==='saved'){savedOnly=!savedOnly;page=0;refresh();return;}if(a==='prev'||a==='next'){const total=(savedOnly?generator.saved():ideas).filter(x=>(filter==='all'||x.type===filter)&&[x.title,x.prompt,x.type].join(' ').toLowerCase().includes(query.toLowerCase())).length;page=Math.max(0,Math.min(Math.max(0,Math.ceil(total/pageSize)-1),page+(a==='next'?1:-1)));refresh();return;}if(a==='board'){location.hash='creator-board';return;}if(a==='remove'){state.entries=state.entries.filter(x=>x.id!==b.dataset.id);save();refresh();return;}if(a==='print'){window.print();return;}
 if(a==='read'||a==='stop'){if(!window.speechSynthesis)return;speechSynthesis.cancel();if(a==='read'){const lines=[...app.querySelectorAll('.cr-script p span')].map(p=>p.textContent);if(lines.length){const u=new SpeechSynthesisUtterance(lines.join(' '));u.lang='en-GB';u.rate=.9;speechSynthesis.speak(u);}}}
 });
 return {route,enhance};
}
return {create};
});
