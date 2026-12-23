export function createSchoolLive({context,esc,units}) {
 let off=null, pin='', profile=null, busy=false, epoch=0;
 const root=()=>document.getElementById('slive-root');
 const ref=(f,...p)=>f.doc(f.db,...p);
 const stop=()=>{epoch++;off?.();off=null;pin='';};
 const msg=t=>{const el=root()?.querySelector('[data-msg]');if(el)el.textContent=t;};
 const button=(a,t)=>'<button type="button" class="btn" data-act="'+a+'">'+t+'</button>';
 const shell=s=>'<a class="crumb" href="#school">‹ School Tournament</a><h1>Live Game</h1>'+s+'<p data-msg role="status"></p>';
 const view=()=>'<div id="slive-root">Yükleniyor…</div>';
 async function bind(){
  stop();const v=epoch,el=root(),{fb:f,me}=context();if(!el)return;
  if(!f||!me){el.innerHTML=shell('<p>Öğrenci veya öğretmen hesabınla giriş yap.</p><a class="btn" href="#account">Hesap</a>');return;}
  try{
   const s=await f.getDoc(ref(f,'schoolProfiles',me.uid));if(v!==epoch||!el.isConnected)return;
   profile=s.data();
   if(!profile){el.innerHTML=shell('<p>Hesabını öğretmeninin sınıf koduyla bağla.</p><a class="btn" href="#account">Sınıfa katıl</a>');return;}
   if(!profile.approved){el.innerHTML=shell('<h2>Öğretmen onayı bekleniyor</h2><p>Öğretmenin School Tournament → Sınıf yönetimi bölümünden başvurunu onaylamalı.</p>'+button('refresh','Durumu yenile'));wire(el);return;}
   if(!['teacher','student'].includes(profile.role)){el.innerHTML=shell('<p>Öğrenci veya öğretmen hesabı gerekli.</p>');return;}
   let host='';
   if(profile.role==='teacher'){
    const c=await f.getDocs(f.collection(f.db,'schools',profile.schoolId,'classes'));
    if(v!==epoch||!el.isConnected)return;
    const own=c.docs.filter(d=>d.data().teacherId===me.uid);
    host='<form data-host class="qcard"><h2>Oyun oluştur</h2><p>En fazla 5 sınıf seç.</p>'+own.map(d=>'<label style="display:block"><input type="checkbox" name="cls" value="'+esc(d.id)+'"> '+esc(d.data().name)+'</label>').join('')+
     '<label>Ünite <select name="unit"><option value="-1">Tüm üniteler</option>'+units.map((u,i)=>'<option value="'+i+'">'+esc(u.title)+'</option>').join('')+'</select></label><label>Soru sayısı <select name="count"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label><button class="btn" '+(own.length?'':'disabled')+'>PIN oluştur</button></form>';
   }
   el.innerHTML=shell(host+'<form data-join class="qcard"><h2>PIN ile katıl</h2><input class="namein" name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required><button class="btn">Katıl</button></form>');wire(el);
  }catch(e){if(v===epoch){el.innerHTML=shell('<p>Okul hesabı açılamadı. Bağlantıyı kontrol edip yeniden dene.</p>'+button('refresh','Yeniden dene'));wire(el);}}
 }
 function wire(el){
  el.onsubmit=e=>{e.preventDefault();if(busy)return;const fd=new FormData(e.target);run(()=>e.target.matches('[data-host]')?create(fd):join(String(fd.get('pin'))));};
  el.onclick=e=>{const b=e.target.closest('[data-act]');if(!b||busy)return;const a=b.dataset.act;if(a==='refresh'||a==='exit')return bind();run(()=>act(a,b));};
 }
 async function run(fn){if(busy)return;busy=true;try{await fn();}catch(e){msg(e.code==='permission-denied'?'Bu PIN için erişim yok. Aynı okulda ve seçilen sınıfta olduğundan emin ol.':e.message||'İşlem başarısız.');}finally{busy=false;}}
 function pool(index){
  const us=index<0?units:[units[index]].filter(Boolean),rows=[];
  for(const u of us)for(const t of u.topics||[])for(const q of t.q||[]){
   if(q[0]!=='mc'||!Array.isArray(q[2])||q[2].length<2||!Number.isInteger(q[3])||!q[2][q[3]])continue;
   rows.push({q:String(q[1]),o:q[2].map(String),a:q[3]});
  }
  const seen=new Set();return rows.filter(r=>{if(seen.has(r.q))return false;seen.add(r.q);return true;});
 }
 function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 async function create(fd){
  const {fb:f,me}=context(),classes=fd.getAll('cls').map(String);if(!classes.length||classes.length>5)throw Error('1–5 sınıf seç.');
  const rows=shuffle(pool(+fd.get('unit'))).slice(0,+fd.get('count'));if(!rows.length)throw Error('Bu ünitede çoktan seçmeli soru yok.');
  const questions=rows.map(r=>{const right=r.o[r.a],o=shuffle(r.o);return {q:r.q,o,a:o.indexOf(right)};});
  for(let i=0;i<5;i++){const p=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
   try{await f.setDoc(ref(f,'schoolLiveGames',p),{schoolId:profile.schoolId,host:me.uid,classes,questions,phase:'lobby',round:0,createdAt:f.serverTimestamp()});watch(p);return;}catch(e){if(i===4)throw e;}}
 }
 async function join(p){if(!/^\d{6}$/.test(p))throw Error('Altı haneli PIN gir.');const {fb:f}=context();
  let s;try{s=await f.getDoc(ref(f,'schoolLiveGames',p));}catch(e){if(e.code==='permission-denied')throw Error('PIN bulunamadı veya bu sınıfa açık değil.');throw e;}
  if(!s.exists()||s.data().phase==='end')throw Error('Oyun bulunamadı veya bitti.');watch(p);
 }
 function watch(p){off?.();pin=p;const {fb:f}=context();off=f.onSnapshot(ref(f,'schoolLiveGames',p),s=>{if(s.exists()&&pin===p)render(s.data()).catch(e=>msg(e.message));},e=>msg(e.message));}
 async function render(g){
  const el=root(),{fb:f,me}=context(),p=pin;if(!el||!p)return;
  const host=g.host===me.uid,q=g.questions[g.round],mine=host?null:await f.getDoc(ref(f,'schoolLiveGames',p,'answers',me.uid+'_'+g.round));
  if(pin!==p||!el.isConnected)return;
  let s='<p><b>PIN '+esc(p)+'</b> · '+Math.min(g.round+1,g.questions.length)+' / '+g.questions.length+'</p>';
  if(g.phase==='lobby')s+='<div class="qcard">'+(host?button('start','Başlat'):'Öğretmen bekleniyor…')+'</div>';
  if(g.phase==='q'&&q)s+='<div class="qcard"><h2>'+esc(q.q)+'</h2>'+(host?button('reveal','Cevabı göster'):mine?.exists()?'Cevabın gönderildi.':q.o.map((o,i)=>'<button class="btn alt" data-act="answer" data-choice="'+i+'">'+esc(o)+'</button>').join(''))+'</div>';
  if(g.phase==='reveal'&&q)s+='<div class="qcard"><h2>Doğru cevap · '+esc(q.o[q.a])+'</h2>'+(host?button('next','Devam'):mine?.exists()?(mine.data().choice===q.a?'Doğru!':'Tekrar dene.'):'Cevap verilmedi.')+'</div>';
  if(g.phase==='end')s+='<div class="qcard"><h2>Oyun bitti</h2>'+button('exit','Çık')+'</div>';
  el.innerHTML=shell(s+(g.phase==='end'?'':button('exit','Oyundan çık')));wire(el);
 }
 async function act(a,b){
  const {fb:f,me}=context(),r=ref(f,'schoolLiveGames',pin),s=await f.getDoc(r),g=s.data();
  if(a==='answer'){const choice=Number(b.dataset.choice);await f.setDoc(ref(f,'schoolLiveGames',pin,'answers',me.uid+'_'+g.round),{uid:me.uid,round:g.round,choice});return;}
  if(g.host!==me.uid)throw Error('Yalnızca öğretmen yönetebilir.');
  if(a==='start'&&g.phase==='lobby')await f.updateDoc(r,{phase:'q'});
  if(a==='reveal'&&g.phase==='q')await f.updateDoc(r,{phase:'reveal'});
  if(a==='next'&&g.phase==='reveal')await f.updateDoc(r,g.round+1<g.questions.length?{phase:'q',round:g.round+1}:{phase:'end'});
 }
 return {view,bind,stop};
}