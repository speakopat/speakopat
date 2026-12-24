import {ACCEPT_TEXT} from './chat-safety.js';
import {normalizeInvite,inviteError,inviteLink} from './school-invite.js';
import {videoId,transcribe} from './school-transcript.js';
import {QUESTIONS,ROUNDS,chooseQuestions,standings,classStandings,displayOrder} from './school-battle.js';

export function createSchool(getContext) {
 const params=new URLSearchParams(location.search);let sharedInvite=normalizeInvite(params.get('invite')||''), sharedRole=['student','teacher','parent'].includes(params.get('role'))?params.get('role'):'student', lastInvite=null, useCurrent=false;
 let nativePlugin=null, enrolling=!!sharedInvite, changingClass=false, mode=sharedInvite?sharedRole:'login', tab='hub', activeCode='', timer=0, notice='', nearbyHandle=null, nearbyFound=new Map();
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const code=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
 const root=()=>document.getElementById('school-root');
 const button=(act,label,extra='')=>'<button type="button" class="btn sm" data-school-act="'+act+'" '+extra+'>'+label+'</button>';
 const field=(name,label,type='text',extra='')=>'<label>'+label+'<br><input class="namein" name="'+name+'" type="'+type+'" '+extra+'></label>';
 const msg=t=>{notice=t;const m=root()?.querySelector('[data-school-msg]');if(m)m.textContent=t;};
 const stopNearby=()=>{try{nearbyHandle?.remove?.();}catch{} nearbyHandle=null;nearbyFound.clear();try{nativePlugin?.stop()?.catch(()=>{});}catch{}};
 function view(){return '<div id="school-root"><p class="muted">School Tournament yükleniyor…</p></div>';}
 function bind(){const el=root();if(!el)return;clearTimeout(timer);el.onclick=onClick;el.onsubmit=onSubmit;el.onchange=null;draw();}
 function ctx(){return getContext();}
 const ref=(f,...p)=>f.doc(f.db,...p);
 const col=(f,...p)=>f.collection(f.db,...p);
 async function getProfile(f,u){const s=await f.getDoc(ref(f,'schoolProfiles',u.uid));return s.exists()?s.data():null;}
 async function list(f,...constraints){const s=await f.getDocs(f.query(col(f,'schoolProfiles'),...constraints));return s.docs.map(d=>({id:d.id,...d.data()}));}
 function accountHome(){
  return '<h1>Hesabım</h1><p>Hesabın hazır. Öğretmeninden aldığın kodla mevcut hesabını bir sınıfa bağlayabilirsin.</p>'+
   '<div class="row">'+button('enroll-student','Sınıf koduyla katıl')+button('enroll-parent','Ebeveyn koduyla bağlan')+button('enroll-teacher','Öğretmen hesabını bağla')+button('enroll','Yeni okul aç')+button('logout','Çıkış')+'</div><p data-school-msg role="status">'+esc(notice)+'</p>';
 }
 function loginHtml(){
  const modes=[['login','Giriş'],['user','Normal kullanıcı kaydı'],['teacher','Öğretmen kaydı'],['student','Öğrenci kaydı'],['parent','Ebeveyn kaydı']];
  return '<h1>Hesap ve School Tournament</h1><p>Normal hesap açabilir, öğrenci veya ebeveyn olarak davet koduyla katılabilirsin.</p><div class="row">'+modes.filter(([k])=>changingClass?k==='student':!enrolling||!['login','user'].includes(k)).map(([k,l])=>button('mode',l,'data-value="'+k+'" '+(mode===k?'aria-current="true"':''))).join('')+'</div><form class="qcard" style="max-width:560px;margin-top:16px">'+
   (mode==='login'?'':field('name','Görünen ad','text','required maxlength="24" placeholder="Adın" autocomplete="nickname" value="'+esc(ctx().me?.displayName||'')+'"'))+
   (mode==='teacher'?field('school','Yeni okul adı','text','maxlength="60" placeholder="Okul açacaksan yaz"')+field('invite','Mevcut okula öğretmen davet kodu','text','maxlength="12" placeholder="Yeni okul açıyorsan boş bırak"'):mode==='student'||mode==='parent'?field('invite','Öğretmeninden aldığın davet kodu','text','required maxlength="32" autocomplete="off" value="'+esc(sharedInvite)+'"'):'')+
   (ctx().me&&useCurrent?'<p class="muted">Mevcut oturum: '+esc(ctx().me.email||'')+'. Bu hesabı bağlıyorsun.</p>'+button('new-account','Yeni hesap aç'):field('email','E-posta','email','required autocomplete="email"')+field('password','Parola','password','required minlength="8" autocomplete="'+(mode==='login'?'current-password':'new-password')+'"')+(ctx().me?'<p>'+button('use-current','Mevcut hesabı bağla')+'</p>':''))+
   (mode==='student'?'<p class="muted">6–8 haneli eski sınıf kodları ve 12 haneli School Tournament kodları desteklenir. Yeni hesap için e-posta ve parola gerekir.</p>':'')+(mode==='login'?'':'<p><label><input type="checkbox" name="terms" required> '+ACCEPT_TEXT+'</label></p>')+'<div style="margin-top:12px"><button class="btn">'+(mode==='login'?'Giriş yap':ctx().me&&useCurrent?'Hesabı bağla':'Hesap oluştur')+'</button></div></form>'+(enrolling?button('cancel-enroll','Vazgeç'):'');
 }
 async function draw(){
  const el=root();if(!el)return;const {fb:f,me:u}=ctx();if(!f){el.innerHTML='<p>Firebase bağlantısı gerekli.</p>';return;}
  if(!u){el.innerHTML=loginHtml()+'<p data-school-msg role="status">'+esc(notice)+'</p>';return;}
  el.innerHTML='<p class="muted">Okul bilgileri yükleniyor…</p>';
  try{
   const p=await getProfile(f,u);if(root()!==el)return;
   if(enrolling&&(!p||(changingClass&&p.role==='student'))){el.innerHTML=loginHtml()+'<p data-school-msg role="status">'+esc(notice)+'</p>';return;} if(!p){el.innerHTML=accountHome();return;}
   const schoolSnap=await f.getDoc(ref(f,'schools',p.schoolId));const school=schoolSnap.data()||{};
   if(!p.approved){el.innerHTML='<h1>Onay bekleniyor</h1><p>Öğretmenin sınıf kaydını onayladığında okul hub’ı açılacak.</p>'+button('refresh','Yenile')+button('logout','Çıkış')+'<p data-school-msg>'+esc(notice)+'</p>';return;}
   const q=f.where;
   const [classes, members]=await Promise.all([
    f.getDocs(col(f,'schools',p.schoolId,'classes')),
    list(f,q('schoolId','==',p.schoolId),q('role','==','student'),q('approved','==',true))
   ]);
   let pending=[];
   if(p.role==='teacher')pending=await list(f,q('schoolId','==',p.schoolId),q('teacherId','==',u.uid),q('role','==','student'));
   const cls=classes.docs.map(d=>({id:d.id,...d.data()}));const ranked=classStandings(cls,members);
   const myClass=cls.find(c=>c.id===p.classId);const myChild=members.find(m=>m.id===p.childUid);
   if(root()!==el)return;
   const tabs=[['hub','Okul hub'],...(p.role==='parent'?[]:[['battle','School Tournament']]),...(p.role==='parent'?[]:[['videos','Video dökümleri']]),...(p.role==='teacher'?[['manage','Sınıf yönetimi']]:[])];
   let body='';
   if(tab==='hub'){
    body='<div class="qcard"><h2>Okul sıralaması</h2><p class="muted">Sınıflar, öğrenci başına ortalama öğretmen puanına göre sıralanır.</p>'+
      ranked.map((c,i)=>'<p><b>'+ (i+1)+'. '+esc(c.name)+'</b> · '+c.count+' öğrenci · '+c.average.toFixed(1)+' ortalama · '+c.points+' puan'+(c.id===p.classId?' · Senin sınıfın':'')+'</p>').join('')+'</div>'+
      '<div class="qcard"><h2>Öğrenci sıralaması</h2>'+members.slice().sort((a,b)=>b.points-a.points).map((m,i)=>'<p>'+ (i+1)+'. '+esc(m.name)+' · '+esc(cls.find(c=>c.id===m.classId)?.name||'')+' · <b>'+m.points+'</b></p>').join('')+'</div>';
    if(p.role==='parent')body='<p>Bağlı öğrenci: <b>'+esc(myChild?.name||'—')+'</b></p>'+body;
   }else if(tab==='manage'&&p.role==='teacher'){
    const own=cls.filter(c=>c.teacherId===u.uid);
    body='<p><a class="btn alt" href="#tresources">Teacher Resources</a></p><div class="qcard"><h2>Sınıf ekle</h2><form data-school-form="class">'+field('className','Sınıf adı','text','required maxlength="40" placeholder="9A"')+' <button class="btn">Sınıf oluştur</button></form>'+
    (school.ownerId===u.uid?'<p>'+button('teacher-invite','Öğretmen davet kodu oluştur')+'</p>':'')+'</div>'+
    own.map(c=>'<div class="qcard"><h2>'+esc(c.name)+'</h2>'+button('class-invite','Öğrenci davet kodu','data-id="'+esc(c.id)+'"')+
     pending.filter(m=>m.classId===c.id).map(m=>'<p><b>'+esc(m.name)+'</b> · '+m.points+' puan '+(m.approved?'':button('approve','Onayla','data-id="'+esc(m.id)+'"'))+' '+(m.approved?button('plus','+10','data-id="'+esc(m.id)+'"')+' '+button('minus','−10','data-id="'+esc(m.id)+'"')+' '+button('parent-invite','Ebeveyn kodu','data-id="'+esc(m.id)+'"'):'')+'</p>').join('')+'</div>').join('');
   }else if(tab==='videos'&&p.role!=='parent'){
    const videos=await f.getDocs(col(f,'schools',p.schoolId,'videos'));
    body=(p.role==='teacher'?'<div class="qcard"><h2>Video dökümü ekle</h2><form data-school-form="video">'+field('title','Başlık','text','required maxlength="80"')+field('url','YouTube bağlantısı','text','required')+
    '<p><label><input type="checkbox" name="rights" required> Ses dosyasını kullanma iznim var.</label></p><label>Ses dosyası (isteğe bağlı)<br><input type="file" accept="audio/*" data-audio></label><p>'+button('transcribe','Sesten otomatik döküm oluştur')+'</p><p data-trans-status role="status"></p><label>Döküm<textarea class="namein" name="text" rows="10" maxlength="20000" required></textarea></label><button class="btn">Kaydet</button></form><p class="muted">YouTube bağlantısından ses indirilmez. Kendi veya izinli ses dosyanı yükleyebilir ya da altyazıyı yapıştırabilirsin. Otomatik döküm cihazda işlenir, ilk kullanımda model indirilir.</p></div>':'')+
    videos.docs.map(d=>{const v=d.data();return '<div class="qcard"><h2>'+esc(v.title)+'</h2><a href="https://www.youtube.com/watch?v='+esc(v.videoId)+'" target="_blank" rel="noopener noreferrer">Videoyu aç</a><details><summary>Dökümü göster</summary><p style="white-space:pre-wrap">'+esc(v.text)+'</p></details></div>';}).join('');
   }else if(tab==='battle'&&p.role!=='parent'){
    const ans=await f.getDocs(f.query(col(f,'schoolBattleAnswers'),q('schoolId','==',p.schoolId),q('teacherId','==',p.teacherId)));
    const ranks=standings(ans.docs.map(d=>d.data()));
    body='<div class="qcard"><h2>Öğretmen grubu sıralaması</h2><p class="muted">Her doğru düello cevabı 10 puan.</p>'+
    ranks.map((r,i)=>'<p>'+(i+1)+'. '+esc(members.find(m=>m.id===r.uid)?.name||'Öğrenci')+' · '+r.points+' puan</p>').join('')+'</div>';
    if(p.role==='student'){
     body+='<div class="qcard"><h2>Yazılı düello</h2>'+button('create-battle','Düello oluştur')+
      '<form data-school-form="join" style="margin-top:12px">'+field('code','Düello kodu','text','required maxlength="12"')+' <button class="btn">Katıl</button></form>'+
      (window.Capacitor?.isNativePlatform?.()?'<p>'+button('nearby','Yakındaki cihazları bul')+'</p><div id="school-nearby"></div>':'<p class="muted">Yakın cihaz keşfi Android uygulamasında kullanılabilir.</p>')+'</div>'+
      (activeCode?'<div class="qcard" id="school-game"></div>':'');
    }
   }else{tab='hub';return draw();}
   el.innerHTML='<h1>School Tournament</h1><p><b>'+esc(school.name||'Okul')+'</b> · '+esc(myClass?.name|| (p.role==='teacher'?'Öğretmen':p.role==='parent'?'Ebeveyn':''))+' · '+esc(p.name)+'</p><div class="row">'+tabs.map(([k,l])=>button('tab',l,'data-value="'+k+'" '+(tab===k?'aria-current="true"':''))).join('')+(p.role==='student'?button('change-class','Başka sınıf kodu gir'):'')+button('logout','Çıkış')+(p.role!=='parent'?'<a class="btn" href="#slive">Live Game · PIN</a>':'')+'</div><p data-school-msg role="status">'+esc(notice)+'</p>'+invitePanel(p)+body;
   if(tab==='battle'&&activeCode&&p.role==='student')await drawGame(f,u,p,el);
  }catch(e){if(root()===el){el.innerHTML='<h1>School Tournament</h1><p role="alert">'+(e.code==='permission-denied'?'Firestore erişim izni reddedildi. Okul kurallarının Firebase’de yayımlandığını kontrol edin.':'Okul verileri açılamadı. Bağlantını kontrol edip yeniden dene.')+'</p>'+button('refresh','Yeniden dene')+button('logout','Çıkış');msg(e.code||e.message);}}
 }
 async function drawGame(f,u,p,el){
  const box=el.querySelector('#school-game');if(!box)return;
  const b=await f.getDoc(ref(f,'schools',p.schoolId,'battles',activeCode));
  if(!b.exists()){box.textContent='Düello bulunamadı.';return;}
  const game=b.data();if(game.host!==u.uid&&game.guest!==u.uid){box.textContent='Bu düelloya katılmadın.';return;}
  if(!game.guest){box.innerHTML='<h2>Düello kodu: '+esc(activeCode)+'</h2><p>Rakibinin katılması bekleniyor.</p>'+button('close-game','Ekranı kapat');}
  else{
   const a=await f.getDocs(f.query(col(f,'schoolBattleAnswers'),f.where('schoolId','==',p.schoolId),f.where('code','==',activeCode)));
   const answers=a.docs.map(d=>d.data()), mine=answers.filter(x=>x.uid===u.uid), round=mine.length;
   if(round>=ROUNDS){box.innerHTML='<h2>Düello tamamlandı</h2><p>Senin puanın '+(mine.filter(x=>x.correct).length*10)+'</p>'+button('close-game','Kapat');}
   else {const q=QUESTIONS[game.qids[round]];box.innerHTML='<h2>Soru '+(round+1)+' / '+ROUNDS+'</h2><p>'+esc(q[0])+'</p><div class="row">'+displayOrder(activeCode,round).map(i=>button('answer',esc(q[1][i]),'data-choice="'+i+'" data-round="'+round+'"')).join('')+'</div>';}
   box.innerHTML+='<p class="muted">Rakibin cevap sayısı '+answers.filter(x=>x.uid!==u.uid).length+' / '+ROUNDS+'</p>';
  }
  clearTimeout(timer);timer=setTimeout(()=>{if(root()===el&&tab==='battle'&&activeCode)drawGame(f,u,p,el).catch(()=>{});},3000);
 }
 function invitePanel(p){
  if(!lastInvite||p.role!=='teacher')return '';
  return '<div class="qcard"><h2>Son davet kodu</h2><p><b style="font-size:24px;user-select:all">'+esc(lastInvite.token)+'</b></p><div class="row">'+button('copy-code','Kodu kopyala')+button('copy-link','Kayıt bağlantısını kopyala')+'</div></div>';
 }
 async function invite(f,p,u,type,id=''){
  const token=code();let classId=type==='class'?id:'',childUid=type==='parent'?id:'';
  if(type==='parent'){const s=await f.getDoc(ref(f,'schoolProfiles',id));classId=s.data().classId;}
  await f.setDoc(ref(f,'schoolInvites',token),{type,schoolId:p.schoolId,teacherId:u.uid,classId,childUid,claimedBy:''});
  lastInvite={token,type};notice='Davet kodu oluşturuldu.';await draw();
 }
 async function onSubmit(e){
  const form=e.target.closest('form');if(!form)return;e.preventDefault();
  const {fb:f,me:u}=ctx();if(!f)return;const v=Object.fromEntries(new FormData(form));const submit=form.querySelector('button:not([type=button])');if(submit)submit.disabled=true;
  try{
   if(form.dataset.schoolForm==='class'){
    const p=await getProfile(f,u);const name=String(v.className||'').trim();if(!name)throw Error('Sınıf adı gerekli.');
    const r=f.doc(col(f,'schools',p.schoolId,'classes'));await f.setDoc(r,{name,teacherId:u.uid});notice='Sınıf oluşturuldu.';await draw();return;
   }
   if(form.dataset.schoolForm==='video'){
    const p=await getProfile(f,u), id=videoId(v.url);if(!id)throw Error('Geçerli YouTube bağlantısı girin.');
    await f.setDoc(ref(f,'schools',p.schoolId,'videos',u.uid+'_'+id),{teacherId:u.uid,videoId:id,title:String(v.title).trim(),text:String(v.text).trim()});
    notice='Video dökümü kaydedildi.';await draw();return;
   }
   if(form.dataset.schoolForm==='join'){await joinBattle(f,u,String(v.code).trim().toUpperCase());return;}
   if(mode==='login'){await f.signInWithEmailAndPassword(f.auth,v.email,v.password);notice='';await draw();return;}
   const selectedMode=mode, token=normalizeInvite(v.invite||'');
   if(selectedMode==='student'||selectedMode==='parent'||(selectedMode==='teacher'&&token)){
    const problem=selectedMode==='student'&&/^[A-Z0-9]{6,8}$/.test(token)?'':inviteError(token);
    if(problem)throw Error(problem);
   }
   if(selectedMode==='teacher'&&!token&&!String(v.school||'').trim())throw Error('Okul adı veya öğretmen davet kodu gerekli.');
   let user=useCurrent?u:null;
   if(!user){
    if(!v.email||!v.password)throw Error('E-posta ve parola gerekli.');
    try{const cred=await f.createUserWithEmailAndPassword(f.auth,v.email,v.password);user=cred.user;}
    catch(e){
     if(e.code!=='auth/email-already-in-use')throw e;
     const cred=await f.signInWithEmailAndPassword(f.auth,v.email,v.password);user=cred.user;
     if(await getProfile(f,user))throw Error('Bu hesabın okul profili zaten var. Hesabına giriş yapıldı.');
    }
   }
   if(!changingClass&&selectedMode!=='user'){
    const [schoolExisting,legacyExisting]=await Promise.all([getProfile(f,user),f.getDoc(ref(f,'users',user.uid))]);
    if(legacyExisting.exists())throw Error('Bu hesabın zaten bir sınıfa bağlı. Sınıf ekranını aç.');
    if(schoolExisting)throw Error('Bu hesabın okul profili zaten var. School Tournament ekranını aç.');
   }
   const previous=changingClass?await getProfile(f,user):null;
   const name=String(previous?.name||v.name||user.displayName||'').trim().slice(0,24);if(!name)throw Error('Görünen ad gerekli.');
   if(selectedMode==='user'){
    await f.updateProfile(user,{displayName:name});mode='login';enrolling=false;notice='Hesabın oluşturuldu.';await draw();return;
   }
   if(selectedMode==='student'&&/^[A-Z0-9]{6,8}$/.test(token)){
    const idx=await f.getDocFromServer(ref(f,'classJoinCodes',token));
    if(!idx.exists())throw Error('Eski sınıf kodu bulunamadı. Öğretmenin sınıf kodunu yenileyip tekrar paylaşmalı.');
    const cls=idx.data().classId;
    await f.setDoc(ref(f,'users',user.uid),{name,username:String(user.email||name).split('@')[0].slice(0,24),cls,joinCode:token,role:'student',approved:false,muted:false,xpTotal:0,weekXP:0,weekId:'',streak:0,todayXP:0,createdAt:f.serverTimestamp(),updatedAt:f.serverTimestamp()});
    if(!user.displayName)await f.updateProfile(user,{displayName:name}).catch(()=>{});
    enrolling=false;location.hash='class';location.reload();return;
   }
   let p={name,role:selectedMode,schoolId:'',teacherId:'',classId:'',childUid:'',approved:true,points:0};
   const batch=f.writeBatch(f.db);
   if(selectedMode==='teacher'&&!token){
    p.schoolId=user.uid;p.teacherId=user.uid;batch.set(ref(f,'schools',user.uid),{name:String(v.school).trim(),ownerId:user.uid});
   }else{
    const s=await f.getDocFromServer(ref(f,'schoolInvites',token));if(!s.exists())throw Error('Davet kodu bulunamadı. Öğretmeninden yeni kod veya kayıt bağlantısı iste.');
    const i=s.data(), expected=selectedMode==='student'?'class':selectedMode;
    if(i.type!==expected)throw Error('Bu kod seçilen hesap türüne ait değil.');
    if(i.claimedBy&&i.claimedBy!==user.uid)throw Error('Bu davet kodu daha önce kullanılmış.');
    batch.set(ref(f,'schoolEnrollments',user.uid),{code:token});if(selectedMode==='teacher'||selectedMode==='parent')batch.update(ref(f,'schoolInvites',token),{claimedBy:user.uid});p.schoolId=i.schoolId;p.teacherId=selectedMode==='teacher'?user.uid:i.teacherId;p.classId=i.classId;p.childUid=i.childUid;p.approved=selectedMode!=='student';
   }
   if(previous){if(previous.role!=='student'||selectedMode!=='student')throw Error('Bu hesap sınıf değiştiremez.');p.points=previous.schoolId===p.schoolId?previous.points:0;}
   batch.set(ref(f,'schoolProfiles',user.uid),p);await batch.commit();
   if(!user.displayName)await f.updateProfile(user,{displayName:name}).catch(()=>{});
   enrolling=false;changingClass=false;sharedInvite='';notice=selectedMode==='student'?'Sınıf başvurusu gönderildi. Öğretmen onayını bekle.':'Hesap bağlandı.';mode='login';tab='hub';await draw();
  }catch(err){
   const messages={'auth/admin-restricted-operation':'Firebase hesap açmayı reddetti. Mevcut hesabın varsa giriş yap; yeni hesap için öğretmenine bildir.','auth/wrong-password':'E-posta veya parola yanlış.','auth/invalid-credential':'E-posta veya parola yanlış.','permission-denied':'Sınıf kaydına izin verilmedi. Kodunu öğretmeninle kontrol et.','unavailable':'Bağlantı kurulamadı. Yeniden dene.'};
   notice=messages[err.code]||err.message||err.code;await draw();msg(notice);
  }finally{if(submit)submit.disabled=false;}
 }
 async function joinBattle(f,u,codeValue){
  if(!/^[A-F0-9]{12}$/.test(codeValue))throw Error('12 haneli düello kodunu girin.');
  const p=await getProfile(f,u), r=ref(f,'schools',p.schoolId,'battles',codeValue);
  await f.runTransaction(f.db,async t=>{const s=await t.get(r);if(!s.exists())throw Error('Düello bulunamadı.');const b=s.data();if(b.host===u.uid||b.guest)throw Error('Düello dolu veya sana ait.');t.update(r,{guest:u.uid});});
  activeCode=codeValue;notice='Düelloya katıldın.';await draw();
 }
 async function onClick(e){
  const b=e.target.closest('[data-school-act]');if(!b)return;
  const {fb:f,me:u}=ctx();if(!f)return;const a=b.dataset.schoolAct;
  if(a==='new-account'||a==='use-current'){useCurrent=a==='use-current';notice='';await draw();return;}
  if(a==='copy-code'||a==='copy-link'){
   if(!lastInvite)return;const value=a==='copy-code'?lastInvite.token:inviteLink(location.href,lastInvite.token,lastInvite.type==='class'?'student':lastInvite.type);
   try{await navigator.clipboard.writeText(value);msg('Kopyalandı.');}catch{msg('Kopyalanacak metin: '+value);}return;
  }
  if(a==='mode'){mode=b.dataset.value;useCurrent=false;enrolling=!['login','user'].includes(mode);notice='';draw();return;}
  if(a==='enroll'||a.startsWith('enroll-')){enrolling=true;changingClass=false;useCurrent=true;mode=a==='enroll'?'teacher':a.slice(7);notice='';draw();return;}
  if(a==='change-class'){enrolling=true;changingClass=true;useCurrent=true;mode='student';notice='';draw();return;}
  if(a==='tab'){stopNearby();tab=b.dataset.value;notice='';clearTimeout(timer);draw();return;}
  if(a==='refresh'){draw();return;}
  if(a==='cancel-enroll'){enrolling=false;changingClass=false;mode='login';notice='';draw();return;}
  if(a==='logout'){stopNearby();clearTimeout(timer);activeCode='';lastInvite=null;tab='hub';mode='login';enrolling=false;changingClass=false;useCurrent=false;notice='';await f.signOut(f.auth);draw();return;}
  b.disabled=true;
  try{
   const p=await getProfile(f,u);
   if(a==='class-invite'||a==='parent-invite'||a==='teacher-invite')await invite(f,p,u,a.split('-')[0],b.dataset.id||'');
   if(['approve','plus','minus'].includes(a)){
    const r=ref(f,'schoolProfiles',b.dataset.id);
    await f.runTransaction(f.db,async t=>{const s=await t.get(r),d=s.data();t.update(r,a==='approve'?{approved:true}:{points:Math.max(0,d.points+(a==='plus'?10:-10))});});
    notice='Öğrenci güncellendi.';await draw();
   }
   if(a==='create-battle'){const c=code();await f.setDoc(ref(f,'schools',p.schoolId,'battles',c),{host:u.uid,guest:'',qids:chooseQuestions(),createdAt:f.serverTimestamp()});activeCode=c;notice='Kodu rakibinle paylaş.';await draw();}
   if(a==='answer'){
    const round=Number(b.dataset.round),choice=Number(b.dataset.choice),s=await f.getDoc(ref(f,'schools',p.schoolId,'battles',activeCode)),qid=s.data().qids[round];
    const id=activeCode+'_'+u.uid+'_'+round;
    await f.setDoc(ref(f,'schoolBattleAnswers',id),{schoolId:p.schoolId,teacherId:p.teacherId,uid:u.uid,code:activeCode,round,choice,correct:choice===QUESTIONS[qid][2]});
    await draw();
   }
   if(a==='close-game'){activeCode='';clearTimeout(timer);draw();}
   if(a==='transcribe'){
    const form=b.closest('form'), status=form.querySelector('[data-trans-status]');
    if(!form.querySelector('[name=rights]').checked){status.textContent='Önce kullanım iznini onaylayın.';return;}
    if(!confirm('İlk kullanımda büyük bir konuşma modeli indirilebilir. Devam edilsin mi?'))return;
    try{const t=await transcribe(form.querySelector('[data-audio]').files[0],s=>status.textContent=s);
     form.querySelector('[name=text]').value=t.slice(0,20000);status.textContent='Döküm hazır. Kaydetmeden önce kontrol edin.';
    }catch(err){status.textContent=err.message;}
   }
   if(a==='nearby')await nearby(f,u,p);
  }catch(err){msg(err.message||err.code);}finally{b.disabled=false;}
 }
 async function nearby(f,u,p){
  const plugin=nativePlugin||(nativePlugin=(await import('./vendor/capacitor-core.js')).registerPlugin('NearbyBattle'));
  if(nearbyHandle){stopNearby();return;}
  const box=root().querySelector('#school-nearby');box.textContent='Yakındaki cihazlar aranıyor…';
  nearbyHandle=await plugin.addListener('battleEvent',async ev=>{
   if(!box.isConnected){stopNearby();return;}
   if(ev.type==='found'){nearbyFound.set(ev.id,ev.name);box.innerHTML=[...nearbyFound].map(([id,n])=>button('near-connect',esc(n),'data-id="'+esc(id)+'"')).join('');}
   if(ev.type==='lost'){nearbyFound.delete(ev.id);box.innerHTML=[...nearbyFound].map(([id,n])=>button('near-connect',esc(n),'data-id="'+esc(id)+'"')).join('');}
   if(ev.type==='init'){box.innerHTML='<p>Her iki cihazdaki doğrulama kodu aynı mı? <b>'+esc(ev.pin)+'</b></p>'+button('near-accept','Kabul et','data-id="'+esc(ev.id)+'"')+button('near-reject','Reddet','data-id="'+esc(ev.id)+'"');}
   if(ev.type==='connected'){box.textContent='Bağlandı. Düello kodunu paylaşmak için düello oluşturun.';if(activeCode)await plugin.send({id:ev.id,code:activeCode});}
   if(ev.type==='code'){try{await joinBattle(f,u,ev.code);stopNearby();}catch(err){msg(err.message);}}
   if(ev.type==='error'||ev.type==='disconnected')msg(ev.message||'Bağlantı kapandı.');
  });
  await plugin.start({name:p.name});
 }
 // Native connection actions are handled separately from the hub controls.
 const originalClick=onClick;
 async function nativeClick(e){
  const b=e.target.closest('[data-school-act]');if(!b)return;
  const plugin=nativePlugin;
  if(plugin&&['near-connect','near-accept','near-reject'].includes(b.dataset.schoolAct)){
   try{await plugin[({'near-connect':'connect','near-accept':'accept','near-reject':'reject'})[b.dataset.schoolAct]]({id:b.dataset.id});}catch(err){msg(err.message);}
   return;
  }
  return originalClick(e);
 }
 function attach(){const el=root();if(!el)return;bind();el.onclick=nativeClick;}
 window.addEventListener('hashchange',()=>{if(location.hash!=='#school'){stopNearby();clearTimeout(timer);}});
 return {view,bind:attach};
}
