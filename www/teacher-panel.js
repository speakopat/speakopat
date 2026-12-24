// Öğretmen paneli: sınıf özeti, zorlanılan konular, öğrenci ayrıntısı. Üst bölüm saf hesaplardır; öğrenci cihazı da kaydını buradan üretir.
export const MAX_TOPICS=60,MAX_MISS=25,MIN_CLASS=5,MIN_STUDENT=3;
const DAY=864e5,cut=(s,n)=>{const t=String(s??'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n-1)+'…':t;},int=v=>Number.isFinite(+v)&&+v>0?Math.min(1e6,Math.floor(+v)):0;
/** Buluttan ya da eski sürümden gelen kaydı güvenli hâle getirir. */
export function cleanProgress(p){
 const arr=x=>Array.isArray(x)?x:[],topics=arr(p?.topics).filter(x=>x&&typeof x.t==='string'&&x.t&&int(x.n)).map(x=>({t:cut(x.t,70),n:int(x.n),ok:Math.min(int(x.n),int(x.ok)),at:int0(x.at)})).slice(0,MAX_TOPICS);
 return {topics,miss:arr(p?.miss).filter(x=>x&&typeof x.q==='string'&&x.q).map(x=>({t:cut(x.t,70),q:cut(x.q,160),r:cut(x.r,80),at:int0(x.at)})).slice(0,MAX_MISS)};
}
function int0(v){return Number.isFinite(+v)&&+v>0?Math.floor(+v):0;}
/** Bir cevabı kayda ekler. Doğru bilinen soru yanlışlar listesinden çıkar. */
export function addAnswer(p,{t,ok,q,r,at}){
 const c=cleanProgress(p),name=cut(t,70)||'Genel';let x=c.topics.find(k=>k.t===name);
 if(!x)x={t:name,n:0,ok:0,at:0};
 x.n++;if(ok)x.ok++;x.at=at;c.topics=[x,...c.topics.filter(k=>k!==x)].slice(0,MAX_TOPICS);
 const soru=cut(q,160);if(soru){c.miss=c.miss.filter(m=>m.q!==soru);if(!ok)c.miss=[{t:name,q:soru,r:cut(r,80),at},...c.miss].slice(0,MAX_MISS);}
 return c;
}
export const pct=(ok,n)=>n?Math.round(ok/n*100):null;
const ms=v=>v?.toMillis?.()??(v?.seconds?v.seconds*1000:int0(v));
/** Öğrenci satırları: kullanıcı belgesi + ilerleme belgesi. */
export function rows(users,progress,week,now){
 return users.map(u=>{const p=cleanProgress(progress[u.id]),n=p.topics.reduce((a,x)=>a+x.n,0),ok=p.topics.reduce((a,x)=>a+x.ok,0),seen=Math.max(ms(u.updatedAt),...p.topics.map(x=>x.at),0);
  const weak=p.topics.filter(x=>x.n>=MIN_STUDENT&&x.ok/x.n<.7).sort((a,b)=>a.ok/a.n-b.ok/b.n||b.n-a.n)[0]||null;
  return {id:u.id,name:String(u.name||''),username:String(u.username||''),muted:!!u.muted,week:u.weekId===week?int(u.weekXP):0,total:int(u.xpTotal),streak:int(u.streak),n,ok,pct:pct(ok,n),weak,seen,days:seen?Math.max(0,Math.floor((now-seen)/DAY)):null,p};
 });
}
export function summary(r){const n=r.reduce((a,x)=>a+x.n,0),ok=r.reduce((a,x)=>a+x.ok,0);return {count:r.length,active:r.filter(x=>x.days!==null&&x.days<7).length,week:r.reduce((a,x)=>a+x.week,0),pct:pct(ok,n),n};}
/** Sınıfın zorlandığı konular: en düşük doğru oranı önce. */
export function hardTopics(r,limit=8){
 const m=new Map();for(const s of r)for(const x of s.p.topics){const k=m.get(x.t)||{t:x.t,n:0,ok:0,who:[]};k.n+=x.n;k.ok+=x.ok;if(x.n>=MIN_STUDENT&&x.ok/x.n<.6)k.who.push(s.name);m.set(x.t,k);}
 return [...m.values()].filter(k=>k.n>=MIN_CLASS).map(k=>({...k,pct:pct(k.ok,k.n)})).filter(k=>k.pct<85).sort((a,b)=>a.pct-b.pct||b.n-a.n).slice(0,limit);
}
export function attention(r){
 return r.map(x=>{const why=[];if(x.days===null)why.push('henüz çalışmadı');else if(x.days>=7)why.push(x.days+' gündür girmedi');if(x.n>=20&&x.pct<50)why.push('doğru oranı %'+x.pct);return {...x,why};}).filter(x=>x.why.length).sort((a,b)=>(b.days??999)-(a.days??999));
}
export const SORTS={week:['Bu hafta',(a,b)=>b.week-a.week],name:['Ad',(a,b)=>a.name.localeCompare(b.name,'tr')],pct:['Doğru oranı (düşükten)',(a,b)=>(a.pct??101)-(b.pct??101)],seen:['Son giriş (eskiden)',(a,b)=>a.seen-b.seen],total:['Toplam XP',(a,b)=>b.total-a.total]};
/** Excel'de açılır tablo. Formül gibi başlayan adlar metin olarak yazılır. */
export function csv(r){
 const h=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 return '\ufeff'+[['Ad','Kullanıcı adı','Bu hafta XP','Toplam XP','Seri','Cevap','Doğru %','Zorlandığı konu','Son giriş (gün önce)'],...r.map(x=>[x.name,x.username,x.week,x.total,x.streak,x.n,x.pct??'',x.weak?.t||'',x.days??''])].map(l=>l.map(h).join(';')).join('\r\n');
}

const seenText=d=>d===null?'Henüz yok':d===0?'Bugün':d===1?'Dün':d+' gün önce';
export function createTeacherPanel({esc:E,store}){
 let users=null,progress={},state='wait',week='',open='',cls='',name='';
 const root=()=>document.getElementById('tpanel'),bar=(p,l)=>'<span class="tp-bar" role="img" aria-label="'+E(l)+'"><i class="'+(p<50?'lo':p<75?'mid':'')+'" style="width:'+Math.max(3,p)+'%"></i></span>';
 const view=()=>'<div class="sec" id="tpanel"><p class="muted">Sınıf durumu yükleniyor…</p></div>';
 const sort=()=>SORTS[store.get('tsort','week')]?store.get('tsort','week'):'week';
 const list=()=>rows(users||[],progress,week,Date.now()).sort(SORTS[sort()][1]);
 function detail(x){
  const t=x.p.topics.slice().sort((a,b)=>a.ok/a.n-b.ok/b.n||b.n-a.n),d=v=>v?new Date(v).toLocaleDateString('tr-TR',{day:'numeric',month:'short'}):'';
  return '<div class="qcard tp-det" id="tp-det" tabindex="-1"><div class="row" style="justify-content:space-between"><h2 style="margin:0">'+E(x.name)+'</h2><div class="row"><a class="btn sm" href="#dm-'+E(x.id)+'">Mesaj</a><button class="btn sm alt" data-mt="'+E(x.id)+':'+(x.muted?0:1)+'">'+(x.muted?'Sesini aç':'Sustur')+'</button><button class="btn sm alt" data-tpan="close">Kapat</button></div></div>'+
   '<p class="muted">Bu hafta '+x.week+' XP · Toplam '+x.total+' XP · Seri '+x.streak+' · Son giriş: '+seenText(x.days)+(x.n?' · '+x.n+' cevap, %'+x.pct+' doğru':'')+'</p>'+
   (t.length?'<div class="tp-two"><div><h3>Konular</h3>'+t.map(k=>{const p=pct(k.ok,k.n);return '<div class="tp-top"><b>'+E(k.t)+'</b><span>'+k.ok+'/'+k.n+'</span>'+bar(p,k.t+' yüzde '+p)+'</div>';}).join('')+'</div><div><h3>Son yanlışlar</h3>'+
    (x.p.miss.length?'<ul class="tp-miss">'+x.p.miss.map(m=>'<li><b>'+E(m.q)+'</b><span>✓ '+E(m.r)+'</span><small class="muted">'+E(m.t)+(m.at?' · '+d(m.at):'')+'</small></li>').join('')+'</ul>':'<p class="muted">Düzeltilmemiş yanlışı yok.</p>')+'</div></div>'
    :'<p>Bu öğrenciden henüz cevap kaydı gelmedi. Practice ve Journey sorularını çözdükçe burada görünecek.</p>')+'</div>';
 }
 function draw(){
  const el=root();if(!el||!users)return;const l=list(),s=summary(l),hard=hardTopics(l),att=attention(l),cur=l.find(x=>x.id===open);
  const kart=(v,t,k='')=>'<div class="qcard tp-kart"><b>'+v+'</b><span class="muted">'+t+'</span>'+k+'</div>';
  el.innerHTML='<h2>Class overview</h2>'+(state==='denied'?'<p class="qcard" role="status">Konu ve yanlış kayıtları henüz okunamıyor: Firestore kurallarının yeni sürümü yayınlanmalı. XP ve giriş bilgileri aşağıda çalışıyor.</p>':state==='fail'?'<p class="qcard" role="status">Konu kayıtları yüklenemedi. <button class="btn sm" data-tpan="reload">Yeniden dene</button></p>':'')+
   '<div class="tp-karts">'+kart(s.count,'öğrenci')+kart(s.active,'son 7 günde çalışan')+kart(s.week,'bu haftaki sınıf XP’si')+kart(s.pct===null?'–':'%'+s.pct,s.n?s.n+' cevapta doğru oranı':'doğru oranı, cevap bekleniyor')+'</div>'+
   '<div class="tp-two"><div class="qcard"><h3>Sınıfın zorlandığı konular</h3>'+(hard.length?hard.map(k=>'<div class="tp-top"><b>'+E(k.t)+'</b><span>%'+k.pct+' · '+k.n+' cevap</span>'+bar(k.pct,k.t+' yüzde '+k.pct)+(k.who.length?'<small class="muted">Zorlanan: '+E(k.who.slice(0,6).join(', '))+(k.who.length>6?' +'+(k.who.length-6):'')+'</small>':'')+'</div>').join(''):'<p class="muted">'+(s.n?'Şu an öne çıkan zor konu yok.':'Öğrenciler soru çözdükçe burada listelenecek.')+'</p>')+'</div>'+
   '<div class="qcard"><h3>İlgi bekleyenler</h3>'+(att.length?att.slice(0,12).map(x=>'<div class="tp-ilgi"><span><b>'+E(x.name)+'</b><small class="muted">'+E(x.why.join(' · '))+'</small></span><a class="btn sm alt" href="#dm-'+E(x.id)+'">Mesaj</a></div>').join('')+(att.length>12?'<p class="muted">ve '+(att.length-12)+' öğrenci daha</p>':''):'<p class="muted">'+(s.count?'Herkes düzenli çalışıyor.':'Bu sınıfta onaylı öğrenci yok.')+'</p>')+'</div></div>'+
   (cur?detail(cur):'')+
   '<div class="row" style="justify-content:space-between;margin-top:18px"><h2 style="margin:0">Students in '+E(name)+'</h2><div class="row"><label>Sırala <select class="namein" id="tp-sort" style="width:auto">'+Object.entries(SORTS).map(([k,[t]])=>'<option value="'+k+'"'+(k===sort()?' selected':'')+'>'+t+'</option>').join('')+'</select></label><button class="btn sm alt" data-tpan="csv"'+(l.length?'':' disabled')+'>Tabloyu indir (CSV)</button></div></div>'+
   (l.length?'<div class="scroll"><table class="stack"><thead><tr>'+['Ad','Bu hafta','Toplam','Seri','Doğru','Zorlandığı konu','Son giriş',''].map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+l.map(x=>'<tr><td><b>'+E(x.name)+'</b> <span class="muted">@'+E(x.username)+'</span></td><td data-l="Bu hafta">'+x.week+'</td><td data-l="Toplam">'+x.total+'</td><td data-l="Seri">'+x.streak+'</td><td data-l="Doğru">'+(x.pct===null?'–':'%'+x.pct)+'</td><td data-l="Zorlandığı konu">'+(x.weak?E(x.weak.t):'–')+'</td><td data-l="Son giriş">'+seenText(x.days)+'</td><td><button class="btn sm" data-tpan="open" data-id="'+E(x.id)+'">Ayrıntı</button> <a class="btn sm alt" href="#dm-'+E(x.id)+'">Mesaj</a></td></tr>').join('')+'</tbody></table></div>':'<p class="muted">Henüz öğrenci yok. Sınıf kodunu paylaş.</p>');
 }
 /** load: sınıfın ilerleme belgelerini {uid: belge} olarak getirir. */
 function bind({classId,className,weekId,load}){
  if(cls!==classId)open='';cls=classId;name=className;week=weekId;users=null;progress={};state='wait';
  const getir=()=>load().then(p=>{if(cls!==classId)return;progress=p;state='ok';draw();}).catch(e=>{if(cls!==classId)return;state=e?.code==='permission-denied'?'denied':'fail';draw();});getir();
  const el=root();if(!el)return;
  el.onchange=e=>{if(e.target.id==='tp-sort'){store.set('tsort',e.target.value);draw();document.getElementById('tp-sort')?.focus();}};
  el.onclick=e=>{const b=e.target.closest('[data-tpan]');if(!b)return;const k=b.dataset.tpan;
   if(k==='open'){open=b.dataset.id;draw();const d=document.getElementById('tp-det');d?.scrollIntoView({block:'start'});d?.focus({preventScroll:true});}
   if(k==='close'){const id=open;open='';draw();[...root().querySelectorAll('[data-tpan=open]')].find(x=>x.dataset.id===id)?.focus();}
   if(k==='reload')getir();
   if(k==='csv'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([csv(list())],{type:'text/csv;charset=utf-8'}));a.href=u;a.download='speakopat-'+name.replace(/[^\p{L}\p{N}]+/gu,'-')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);}
  };
 }
 return {view,bind,users(u){users=u;const a=document.activeElement;const k=a?.dataset?.tpan&&root()?.contains(a)?[a.dataset.tpan,a.dataset.id]:null;const f=a?.id==='tp-sort';draw();if(f)document.getElementById('tp-sort')?.focus({preventScroll:true});if(k)[...root().querySelectorAll('[data-tpan]')].find(x=>x.dataset.tpan===k[0]&&x.dataset.id===k[1])?.focus({preventScroll:true});}};
}
