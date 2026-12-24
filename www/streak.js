/* Seri (#streak): takvim, seri hedefi ("14 gün üst üste çalışacağım") ve hatırlatma bildirimi. Her şey bu cihazda saklanır; sunucuya gitmez. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKSTREAK=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const TARGETS=[[3,'Isınma'],[7,'Bir hafta'],[14,'İki hafta'],[30,'Bir ay'],[50,'Usta'],[100,'Efsane']],IDS=[7101,7102,7103,7104,7105,7106,7107];
const pad=n=>String(n).padStart(2,'0'),dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),date=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d);},plus=(k,n)=>{const d=date(k);return dkey(new Date(d.getFullYear(),d.getMonth(),d.getDate()+n));};
/** Seri hedefinin durumu. Bugün henüz tamamlanmadıysa seri bozulmuş sayılmaz. */
function pactState(p,met,today){
 if(!p)return null;let have=0,broken='';
 for(let k=p.start,i=0;k<=today&&i<400&&have<p.n;k=plus(k,1),i++){if(met(k))have++;else if(k!==today){broken=k;break;}}
 return {n:p.n,start:p.start,have,left:p.n-have,done:have>=p.n,broken:have>=p.n?'':broken};
}
function longest(days,met){let best=0,run=0,prev='';for(const k of days.slice().sort()){if(!met(k))continue;run=prev&&plus(prev,1)===k?run+1:1;prev=k;best=Math.max(best,run);}return best;}
/** Hatırlatma şimdi gösterilmeli mi? r={on,time}, sent=son gösterildiği gün */
const isDue=(r,met,sent,now)=>!!(r&&r.on&&!met&&sent!==dkey(now)&&pad(now.getHours())+':'+pad(now.getMinutes())>=r.time);
function message(s,left){return s>0?{title:'🔥 '+s+' günlük serin bugün de sürsün',body:left+' XP yeter. Birkaç soru çöz, serin devam etsin.'}:{title:'🔥 Bugün yeni bir seri başlat',body:left+' XP ile ilk günü tamamla.'};}
/** Uygulamada önümüzdeki 7 günün bildirimleri. Bugün hedef tamamlandıysa bugünkü kurulmaz. */
function plan(r,met,streak,left,goal,now){
 if(!r?.on)return [];const [h,m]=r.time.split(':').map(Number),out=[];
 for(let i=0;i<7;i++){const at=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,h,m);if(at<=now||(i===0&&met))continue;
  const x=i===0||(i===1&&met)?message(streak,i?goal:left):{title:'🔥 Speakopat seni bekliyor',body:'Bugünkü hedefin '+goal+' XP. Birkaç soruyla başla.'};out.push({id:IDS[i],title:x.title,body:x.body,schedule:{at,allowWhileIdle:true}});}
 return out;
}
/** Takvim dosyası: site kapalıyken de telefonun kendi takvimi haber verir. */
function ics(time,days,now){
 const [h,m]=time.split(':').map(Number);let s=new Date(now.getFullYear(),now.getMonth(),now.getDate(),h,m);if(s<=now)s=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,h,m);
 const f=d=>d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(d.getHours())+pad(d.getMinutes())+'00',u=now.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Speakopat//Streak//TR','BEGIN:VEVENT','UID:seri-'+now.getTime()+'@speakopat.com','DTSTAMP:'+u,'DTSTART:'+f(s),'DURATION:PT10M','RRULE:FREQ=DAILY;COUNT='+days,'SUMMARY:Speakopat: serini koru 🔥','DESCRIPTION:Bugünkü İngilizce hedefini tamamla: https://speakopat.com','URL:https://speakopat.com','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Speakopat: serini koru','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
}
function create({store,esc,daily,met,streak,today,flame,notify=()=>{},refresh=()=>{},put=()=>{},mistakes=()=>0,win=typeof window!=='undefined'?window:{}}){
 const goal=()=>daily().goal,xp=()=>daily().days[today()]||0,left=()=>Math.max(0,goal()-xp()),pact=()=>store.get('pact',null),state=()=>pactState(pact(),met,today()),kept=()=>store.get('pacts',[]),rem=()=>({on:false,time:'19:00',...store.get('remind',{})});
 const native=()=>isApp()?nat:null,isApp=()=>!!win.Capacitor?.isNativePlatform?.();
 const perm=()=>native()?store.get('remperm',''):win.Notification?win.Notification.permission:'none';
 let pick=0,msg='',nat=null;
 function commit(n){store.set('pact',{n,start:today()});pick=0;}
 /** Günlük hedef tamamlanınca çağrılır; seri hedefi de bittiyse kutlama metnini verir. */
 function reached(){const s=state();plug();if(!s?.done)return null;store.set('pacts',[{n:s.n,d:today()},...kept()].slice(0,50));store.set('pact',null);return {title:s.n+' günlük hedefini tamamladın! 🏅',sub:streak()+' günlük seri · Yeni bir hedef seçebilirsin'};}
 const settle=()=>{if(state()?.done)reached();}; // hedef XP ayarı düşürülerek tamamlandıysa
 function line(){settle();const s=state(),d=mistakes();
  return '<div class="seri-line">'+(s?s.broken?'<a href="#streak">🎯 '+s.n+' günlük hedefin yarım kaldı. Yeniden başla ›</a>':'<a href="#streak">🎯 Seri hedefi: '+s.have+'/'+s.n+' gün</a><div class="bar"><i style="width:'+Math.round(s.have/s.n*100)+'%"></i></div>':'<a href="#streak">🎯 Seri hedefi koy ›</a>')+(d?'<a href="#mistakes">📝 Yanlışlarım: '+d+' soru bekliyor ›</a>':'')+'</div>';}
 function calendar(){const t=today(),d=date(t),back=(d.getDay()+6)%7+28;let h='';for(let i=0;i<35;i++){const k=plus(t,i-back),x=daily().days[k]||0,ok=met(k),f=k>t;h+='<span class="'+(ok?'ok':x&&!f?'some':'')+(k===t?' now':'')+(f?' far':'')+'" title="'+date(k).getDate()+'.'+pad(date(k).getMonth()+1)+(f?'':' · '+x+' XP')+'"'+(ok?' aria-label="'+date(k).getDate()+': hedef tamam"':'')+'>'+(ok?'🔥':date(k).getDate())+'</span>';}
  return '<div class="seri-cal"><b>Pt</b><b>Sa</b><b>Ça</b><b>Pe</b><b>Cu</b><b>Ct</b><b>Pz</b>'+h+'</div>';}
 function pactCard(){settle();const s=state(),k=kept(),badges=k.length?'<p>Tamamladığın hedefler: '+k.slice(0,12).map(x=>'<span class="chip">🏅 '+x.n+' gün</span>').join(' ')+'</p>':'';
  if(s&&!s.broken&&!pick)return '<div class="qcard sec"><h2>🎯 '+s.n+' günlük hedef</h2><div class="bar seri-bar"><i style="width:'+Math.round(s.have/s.n*100)+'%"></i></div><p><b>'+s.have+' / '+s.n+' gün.</b> '+(met(today())?'Bugün tamam, yarın devam.':'Bugün '+left()+' XP kaldı.')+'</p>'+badges+'<button class="btn sm alt" data-seri="change">Hedefi değiştir</button></div>';
  return '<div class="qcard sec"><h2>🎯 Seri hedefi (Streak commitment)</h2><p>'+(s?.broken?'Son hedefinde '+s.have+' gün yaptın. Olur böyle; bugün yeniden başlayabilirsin.':'Kaç gün üst üste çalışacaksın? Her gün '+goal()+' XP yeter.')+'</p><div class="seri-pick">'+TARGETS.map(([n,l])=>'<button class="btn alt" data-seri="pact" data-n="'+n+'"><b>'+n+' gün</b><small>'+l+'</small></button>').join('')+'</div>'+(s&&!s.broken?'<div class="row" style="margin-top:10px"><button class="btn sm alt" data-seri="keep">Vazgeç, '+s.n+' günde kal</button></div>':'')+badges+'</div>';}
 function remCard(){const r=rem(),p=perm(),ok=p==='granted',on=r.on&&ok;
  return '<div class="qcard sec"><h2>🔔 Hatırlatma</h2><p class="muted">Seçtiğin saatte günlük hedefin bitmediyse haber veririz. Hedefini tamamladığın gün bildirim gelmez.</p><div class="row"><label for="remtime"><b>Saat</b></label><input type="time" id="remtime" value="'+esc(r.time)+'">'
   +(p==='none'||p==='denied'?'':'<button class="btn sm'+(on?' alt':'')+'" data-seri="'+(on?'off':'on')+'">'+(on?'Bildirimleri kapat':'Bildirimleri aç')+'</button>'+(on?'<button class="btn sm alt" data-seri="test">Deneme bildirimi</button>':''))
   +(isApp()?'':'<button class="btn sm alt" data-seri="ics">📅 Takvime ekle</button>')+'</div><p role="status" id="remmsg">'+(msg?esc(msg):on?'Açık: her gün '+esc(r.time):p==='denied'?'Bildirimler bu site için engelli. Tarayıcının site ayarlarından izin verebilirsin.':p==='none'?'Bu tarayıcı bildirimi desteklemiyor. Takvime ekleyerek hatırlatma alabilirsin.':'')+'</p>'
   +(isApp()?'':'<p class="muted">Bildirim, site açıkken ya da arka plandayken gelir. Site tamamen kapalıysa çoğu telefon göndermez; o zaman "Takvime ekle"yi kullan: telefonunun takvimi her gün o saatte haber verir.</p>')+'</div>';}
 function view(){const s=streak(),b=Math.max(longest(Object.keys(daily().days),met),s),n=mistakes(),h='<a class="crumb" href="#home">‹ Home</a><h1>My streak</h1><div class="qcard seri-top"><div class="seri-n"><span>'+flame+'</span><div><div class="stat">'+s+' gün</div><b>'+(met(today())?'Bugünkü hedef tamam':s?'Serini korumak için '+left()+' XP':'Bugün '+left()+' XP ile başla')+'</b><p class="muted" style="margin:4px 0 0">En uzun serin: '+b+' gün</p><div class="row" style="margin-top:10px">'+(met(today())?'':'<a class="btn sm" href="#q-random">Alıştırma çöz</a>')+'<a class="btn sm alt" href="#mistakes">Yanlışlarım'+(n?' ('+n+')':'')+'</a></div></div></div>'+calendar()+'</div>'+pactCard()+remCard()+'<p class="muted">Günlük hedefini <a href="#progress">My progress</a> sayfasından değiştirebilirsin.</p>';return h;}
 const say=t=>{msg=t;};
 /* Arka plandaki servis çalışanı ve Android uygulaması için güncel durum */
 function plug(){const r=rem(),m=met(today());
  try{Promise.resolve(put({on:r.on,time:r.time,goal:goal(),xp:xp(),met:m?today():'',day:today(),streak:streak(),sent:store.get('remsent','')})).catch(()=>{});}catch{}
  const L=native();if(L)(async()=>{try{await L.cancel({notifications:IDS.map(id=>({id}))});const a=plan(r,m,streak(),left(),goal(),new Date());if(a.length)await L.schedule({notifications:a});}catch(e){console.warn('hatırlatma',e);}})();}
 async function show(x){
  const L=native();if(L)return L.schedule({notifications:[{id:7100,title:x.title,body:x.body,schedule:{at:new Date(Date.now()+1500)}}]});
  const o={body:x.body,icon:'icon-192.png',badge:'icon-192.png',tag:'spk-streak',data:{url:'./index.html#streak'}},reg=await win.navigator?.serviceWorker?.getRegistration?.();
  if(reg)return reg.showNotification(x.title,o);const n=new win.Notification(x.title,o);n.onclick=()=>{win.focus();win.location.hash='streak';n.close();};}
 function tick(){if(isApp()||perm()!=='granted'||!isDue(rem(),met(today()),store.get('remsent',''),new Date()))return false;store.set('remsent',today());plug();const x=message(streak(),left());
  if(win.document?.visibilityState==='visible')notify(x.title+': '+x.body);else show(x).catch(e=>console.warn('hatırlatma',e));return true;} // sayfa açıkken sistem bildirimi yerine sayfa içi not
 async function enable(){
  let p='denied';const L=native();
  if(L){p=(await L.requestPermissions()).display;store.set('remperm',p);}else if(win.Notification)p=await win.Notification.requestPermission();
  if(p!=='granted'){say(p==='denied'?'':'İzin verilmedi. İstediğin zaman yeniden deneyebilirsin.');return refresh();}
  const r=rem(),n=new Date(),now=pad(n.getHours())+':'+pad(n.getMinutes());store.set('remind',{...r,on:true});if(now>=r.time)store.set('remsent',today()); // açar açmaz bildirim düşmesin
  say('Açık: her gün '+r.time+(now>=r.time?', yarından başlayarak.':'.'));
  try{const reg=await win.navigator.serviceWorker.ready;if(reg.periodicSync)await reg.periodicSync.register('spk-streak',{minInterval:4*3600e3});}catch{}
  plug();refresh();}
 function click(b){const a=b.dataset.seri;if(!a)return false;msg='';
  if(a==='pact'){commit(+b.dataset.n);notify('Hedefin hazır: '+b.dataset.n+' gün. Başarılar!');refresh();}
  else if(a==='change'){pick=1;refresh();}else if(a==='keep'){pick=0;refresh();}
  else if(a==='on')enable().catch(e=>{console.warn(e);say('Bildirim açılamadı.');refresh();});
  else if(a==='off'){store.set('remind',{...rem(),on:false});plug();say('Bildirimler kapatıldı.');refresh();}
  else if(a==='test')show(message(streak(),left()||goal())).catch(()=>{say('Bildirim gösterilemedi.');refresh();});
  else if(a==='ics'){const s=state(),n=s&&!s.broken?Math.max(1,s.left):30,url=win.URL.createObjectURL(new win.Blob([ics(rem().time,n,new Date())],{type:'text/calendar'})),l=win.document.createElement('a');l.href=url;l.download='speakopat-seri.ics';win.document.body.appendChild(l);l.click();l.remove();setTimeout(()=>win.URL.revokeObjectURL(url),4000);say('Takvim dosyası indi. Dosyayı açıp ekle. Saat '+rem().time+', '+n+' gün boyunca her gün.');refresh();}
  return true;}
 function change(t){if(t.id!=='remtime'||!/^\d\d:\d\d$/.test(t.value))return false;const n=new Date();store.set('remind',{...rem(),time:t.value});store.set('remsent',pad(n.getHours())+':'+pad(n.getMinutes())>=t.value&&rem().on?today():'');msg='';plug();refresh();return true;}
 function start(){plug();if(isApp()){import('./vendor/capacitor-core.js').then(c=>{nat=c.registerPlugin('LocalNotifications');plug();}).catch(()=>{});return;}tick();win.setInterval?.(tick,30000);win.document?.addEventListener?.('visibilitychange',tick);}
 return {view,line,reached,state,click,change,start,plug,tick,commit,leave(){pick=0;msg='';}};
}
return {create,pactState,longest,isDue,message,plan,ics,plus,TARGETS,IDS};
});
