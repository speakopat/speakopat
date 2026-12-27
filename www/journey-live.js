export function journeySound(previous,pin,game,host,choice){
 const key=pin+'|'+game.phase+'|'+game.round;
 if(key===previous)return {key,effect:null};
 let effect=null;
 if(game.phase==='q')effect=game.round===0?'playStartQ':'playNewQ';
 else if(game.phase==='reveal')effect=!host&&choice!==undefined?(choice===game.correct?'playPoints':'playFail'):(host&&game.board?.some(p=>p.score>0)?'playPoints':'playNotif');
 else if(game.phase==='end')effect='playDone';
 return {key,effect};
}
export function createJourneyLive({context,esc:E,store}){
 let pin='',plan=null,profile=null,off=null,timer=null,epoch=0,lastSound='',choices=new Map();
 const root=()=>document.getElementById('jlive-root'),ctx=()=>context(),sec=()=>window.SPKJOURNEYSECTIONS||[],lang=()=>['it','tr'].includes(window.SPKLANG)?window.SPKLANG:'en';
 const key=()=> 'jlive-plan-'+ctx().me.uid;
 const game=(f,p)=>f.doc(f.db,'journeyGames',p),ans=(f,p,id)=>f.doc(f.db,'journeyGames',p,'answers',id);
 function stop(){epoch++;off?.();off=null;clearInterval(timer);lastSound='';choices.clear();}
 function shell(s){return '<div class="j-wrap"><a class="btn alt" href="#journey">‹ Journey</a><h1>Journey · Live Code</h1>'+s+'<p data-msg role="status"></p></div>';}
 function msg(t){const e=root()?.querySelector('[data-msg]');if(e)e.textContent=t;}
 function view(){return '<div id="jlive-root">Yükleniyor…</div>';}
 function current(){const p=store.get('journey-v2-'+lang(),{}),s=p.focus||0;let u=0;
  for(let i=0;i<(sec()[s]?.units.length||0);i++){if(![0,1,2,3,4].every(l=>(p.done||[]).includes([s,i,l].join('/')))){u=i;break;}}return [s,u];}
 function units(s,u=-1){const el=root()?.querySelector('[name=unit]');if(!el)return;
  el.innerHTML='<option value="-1">Tüm bölüm</option>'+sec()[s].units.map((v,i)=>'<option value="'+i+'">'+(i+1)+' · '+E(v.title[lang()])+'</option>').join('');el.value=String(u);}
 function setup(){const [s,u]=current();
  const join='<form data-join class="qcard"><h2>Koda katıl</h2><input name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required><button class="btn">Katıl</button></form>';
  const form=profile.role==='teacher'?'<form data-create class="qcard"><h2>Sınıf oyunu oluştur</h2><label>Bölüm <select name="section">'+sec().map((v,i)=>'<option value="'+i+'" '+(i===s?'selected':'')+'>'+E(v.level)+' · '+(v.part+1)+'</option>').join('')+'</select></label><label>Ünite <select name="unit"></select></label><button type="button" class="btn alt" data-current>Şu anki ünite</button><label>Soru sayısı <select name="count"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label><button class="btn">Kod oluştur</button></form>':'';
  return shell(form+join);}
 async function bind(){stop();pin='';plan=null;profile=null;const el=root(),{fb:f,me}=ctx(),v=epoch;if(!el)return;
  if(!f||!me){el.innerHTML=shell('<p>Okul hesabınla giriş yap.</p><a class="btn" href="#account">Hesap</a>');return;}
  try{const d=await f.getDoc(f.doc(f.db,'schoolProfiles',me.uid));if(v!==epoch||!el.isConnected)return;profile=d.data();
   if(!profile?.approved||!['teacher','student'].includes(profile.role)){el.innerHTML=shell('<p>Onaylı öğretmen veya öğrenci hesabı gerekiyor.</p><a href="#account">Hesap</a>');return;}
   el.innerHTML=setup();const sel=el.querySelector('[name=section]');if(sel){units(+sel.value);sel.onchange=()=>units(+sel.value);}
   el.onclick=e=>{if(e.target.closest('[data-current]')){const [s,u]=current();sel.value=s;units(s,u);}
    const b=e.target.closest('[data-action]');if(b)act(b.dataset.action,+b.dataset.choice).catch(e=>msg(e.message));};
   el.onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);(e.target.matches('[data-create]')?create(fd):join(String(fd.get('pin')))).catch(e=>msg(e.message||'İşlem başarısız.'));};
  }catch(e){if(v===epoch)el.innerHTML=shell('<p>Hesap bilgisi alınamadı.</p>');}}
 async function create(fd){const {fb:f,me}=ctx();plan=window.SPKJDUO.rounds(sec(),lang(),+fd.get('section'),+fd.get('unit'),+fd.get('count'));
  if(!plan.length)throw Error('Yeterli seçenek yok.');
  for(let i=0;i<5;i++){const p=String(100000+(crypto.getRandomValues(new Uint32Array(1))[0]%900000));
   try{await f.setDoc(game(f,p),{host:me.uid,schoolId:profile.schoolId,lang:lang(),phase:'lobby',round:0,total:plan.length,question:'',options:[],correct:-1,openedAt:null,board:[],seconds:20});
    pin=p;store.set(key(),{pin,plan});watch();return;}catch(e){if(i===4)throw e;}}}
 async function join(p){if(!/^\d{6}$/.test(p))throw Error('Altı haneli kod girin.');const {fb:f,me}=ctx(),d=await f.getDoc(game(f,p));
  if(!d.exists()||d.data().phase==='end')throw Error('Oyun bulunamadı.');pin=p;const saved=store.get(key(),null);if(saved?.pin===p)plan=saved.plan;watch();}
 function watch(){off?.();const {fb:f}=ctx();off=f.onSnapshot(game(f,pin),s=>{if(s.exists())render(s.data()).catch(e=>msg(e.message));},e=>msg(e.message));}
 async function render(g){const el=root();if(!el||!pin)return;const {fb:f,me}=ctx(),p=pin,host=g.host===me.uid;
  const mine=host?null:await f.getDoc(ans(f,p,me.uid+'_'+g.round)).catch(()=>null);if(p!==pin||!el.isConnected)return;
  const choice=choices.get(g.round)??(mine?.exists()?mine.data().choice:undefined);
  const sound=journeySound(lastSound,p,g,host,choice);lastSound=sound.key;
  if(sound.effect)window.SPKAPP?.[sound.effect]?.();
  const btn=(a,t)=>'<button class="btn" data-action="'+a+'">'+t+'</button>';
  let s='<p class="j-summary"><b>Kod '+E(p)+'</b> · '+E(g.phase)+' · '+Math.min(g.round+1,g.total)+' / '+g.total+'</p>';
  if(g.phase==='lobby')s+='<div class="qcard">'+(host?btn('next','Oyunu başlat'):'Öğretmen bekleniyor…')+'</div>';
  if(['q','reveal'].includes(g.phase)){s+='<div class="qcard"><h2>'+E(g.question)+'</h2><p data-clock></p>'+
   (!host&&g.phase==='q'&&mine?.exists()?'<p>Cevabın gönderildi.</p>':'<div class="opts">'+g.options.map((v,i)=>'<button class="btn alt" data-action="answer" data-choice="'+i+'" '+(host||g.phase!=='q'?'disabled':'')+'>'+E(v)+'</button>').join('')+'</div>')+
   (g.phase==='reveal'?'<p>Doğru cevap: '+E(g.options[g.correct]||'')+'</p>':'')+(host?btn(g.phase==='q'?'reveal':'next',g.phase==='q'?'Cevapları göster':'Sonraki soru'):'')+'</div>';}
  if(['reveal','end'].includes(g.phase))s+='<div class="qcard"><h2>Sıralama</h2>'+g.board.map((v,i)=>'<p>'+(i+1)+'. '+E(v.name)+' · '+v.score+'</p>').join('')+'</div>';
  if(host&&g.phase!=='end')s+=btn('end','Oyunu bitir');s+=btn('leave','Çık');el.innerHTML=shell(s);clearInterval(timer);
  if(g.phase==='q'){const tick=()=>{const x=el.querySelector('[data-clock]');if(x)x.textContent='Kalan süre '+Math.max(0,Math.ceil(((g.openedAt?.toMillis?.()||Date.now())+20000-Date.now())/1000))+' sn';};tick();timer=setInterval(tick,250);}
 }
 async function act(a,i){const {fb:f,me}=ctx(),p=pin;if(!p)return;const ref=game(f,p),g=(await f.getDoc(ref)).data();
  if(a==='leave'){stop();return bind();}
  if(a==='answer'){await f.setDoc(ans(f,p,me.uid+'_'+g.round),{uid:me.uid,name:profile.name,round:g.round,choice:i,submittedAt:f.serverTimestamp()});choices.set(g.round,i);return render(g);}
  if(g.host!==me.uid)throw Error('Yalnızca öğretmen yönetebilir.');
  if(a==='end')return f.updateDoc(ref,{phase:'end'});
  if(!plan){const saved=store.get(key(),null);if(saved?.pin===p)plan=saved.plan;}if(!plan)throw Error('Soru planı bu cihazda yok.');
  if(a==='next'){const r=g.phase==='lobby'?0:g.round+1;if(r>=plan.length)return f.updateDoc(ref,{phase:'end'});
   const q=plan[r];return f.updateDoc(ref,{phase:'q',round:r,question:q.target,options:q.options,correct:-1,openedAt:f.serverTimestamp()});}
  if(a==='reveal'){const q=plan[g.round],docs=await f.getDocs(f.collection(ref,'answers')),start=g.openedAt.toMillis();
   const rows=docs.docs.map(d=>d.data()).filter(x=>x.round===g.round).sort((a,b)=>a.submittedAt.toMillis()-b.submittedAt.toMillis());
   const board=new Map(g.board.map(x=>[x.uid,{...x}]));let first=true;
   for(const x of rows){const ok=x.choice===q.correct,gain=window.SPKJDUO.points(ok,x.submittedAt.toMillis()-start)+(ok&&first?25:0);if(ok)first=false;
    const v=board.get(x.uid)||{uid:x.uid,name:x.name,score:0};v.score+=gain;board.set(x.uid,v);}
   return f.updateDoc(ref,{phase:'reveal',correct:q.correct,board:[...board.values()].sort((a,b)=>b.score-a.score).slice(0,100)});}
 }
 window.addEventListener('hashchange',()=>{if(location.hash!=='#jlive'){stop();pin='';}});
 return {view,bind};
}
