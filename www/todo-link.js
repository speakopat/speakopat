/* To-do list bağlantısı (#todo). Liste todo/index.html içinde, bir çerçevede çalışır; burası ona kimin giriş yaptığını,
   o kişinin kendi bulut belgesini ve her sayfada çalışan hatırlatıcıları verir.
   Her hesabın listesi ve hatırlatıcısı ayrıdır: yalnızca o an giriş yapmış kişininki çalışır. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKTODO=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const pad=n=>String(n).padStart(2,'0'),dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),hm=d=>pad(d.getHours())+':'+pad(d.getMinutes());
const HOUR=3600e3,LATE=6*HOUR,FIRST_ID=8001,MAX_IDS=48;
function dueTime(due){const [y,m,d]=due.date.split('-').map(Number),[h,n]=(due.time||'09:00').split(':').map(Number);return new Date(y,m-1,d,h,n).getTime();}
const remTime=(t,r)=>r.at?r.at:r.before!==undefined&&t.due?dueTime(t.due)-r.before*60000:null;
function when(due,now){if(!due)return 'Hatırlatma';const d=new Date(dueTime(due)),t=dkey(now),y=dkey(new Date(now.getFullYear(),now.getMonth(),now.getDate()+1));
 return (due.date===t?'Bugün':due.date===y?'Yarın':d.toLocaleDateString('tr-TR',{day:'numeric',month:'long'}))+(due.time?' '+due.time:'');}
/** Listenin tamamından yalnızca hatırlatma, ana sayfa ve pomodoro için gerekenleri çıkarır. */
function planFrom(s,now=new Date()){
 const n=now.getTime(),today=dkey(now),open=(s.tasks||[]).filter(t=>t&&!t.completed),list=[],st=s.settings||{};
 for(const t of open)for(const r of t.reminders||[]){const at=remTime(t,r);if(at&&at>n-LATE)list.push({key:t.id+'|'+r.id+'|'+at,id:t.id,at,title:String(t.content).slice(0,140),due:t.due?{date:t.due.date,time:t.due.time}:null});}
 list.sort((a,b)=>a.at-b.at);
 const rank=t=>(t.due&&t.due.date<=today?0:t.due?2:1)*10+t.priority,tasks=open.slice().sort((a,b)=>rank(a)-rank(b)||a.order-b.order).slice(0,40).map(t=>({id:t.id,text:String(t.content).slice(0,140),due:t.due?t.due.date:''}));
 return {v:Math.max(0,...Object.values(s.stamps||{}),...Object.values(s.tombs||{})),on:st.notificationsOn!==false,review:st.dailyReviewOn?st.dailyReviewTime||'20:00':'',list:list.slice(0,200),tasks,dates:open.filter(t=>t.due).map(t=>t.due.date).sort().slice(0,500)};
}
/** Şimdi gösterilecekler. fired = bu cihazda gösterilmiş olanlar */
const dueNow=(p,fired,now)=>p&&p.on?p.list.filter(r=>r.at<=now.getTime()&&r.at>now.getTime()-LATE&&!fired.includes(r.key)):[];
/** Android uygulamasında telefonun kendisine kurulacak bildirimler */
function nativePlan(p,now){
 if(!p||!p.on)return [];const out=p.list.filter(r=>r.at>now.getTime()).slice(0,MAX_IDS-7).map(r=>({title:'✅ '+r.title,body:when(r.due,now),at:new Date(r.at)}));
 if(p.review){const [h,m]=p.review.split(':').map(Number);for(let i=0;i<7;i++){const at=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,h,m);if(at>now)out.push({title:'✅ Günün özeti',body:'Bugünden kalan görevlerine bak.',at});}}
 return out.map((x,i)=>({id:FIRST_ID+i,title:x.title,body:x.body,schedule:{at:x.at,allowWhileIdle:true},extra:{hash:'todo'}}));
}
function create({store,esc,notify=()=>{},win=typeof window!=='undefined'?window:{},wait=6000}){
 let who=null,cloud=null,frame=null,nat=null,known,resolveWho,readAt=0;const ready=new Promise(ok=>{resolveWho=ok;}),GUEST={id:'guest',name:'',mail:''};
 const key=(k,o)=>'todo'+k+'.'+(o||who?.id||''),plan=o=>store.get(key('plan',o),null),isApp=()=>!!win.Capacitor?.isNativePlatform?.(),perm=()=>win.Notification?win.Notification.permission:'none';
 function settle(w){const changed=who&&who.id!==w.id;if(changed)win.document?.getElementById('todocards')?.remove?.();who=w;store.set('todowho',w.id);if(resolveWho){resolveWho(w);resolveWho=null;}if(changed||frame)frame?.who(w);schedule();tell();}
 /** Site hesabı belli olunca çağrılır. c = o kişinin bulut belgesi (oku, dinle, kaydet) */
 function account(u,c){known=true;cloud=u?c:null;settle(u?{id:u.uid,name:u.name||'',mail:u.mail||''}:GUEST);if(u)refresh();}
 /** Ana sayfadaki satır ve pomodoro, görevler gelince yenilensin */
 function tell(){try{if(win.CustomEvent)win.dispatchEvent?.(new win.CustomEvent('spk-todo'));}catch{}const e=win.document?.getElementById?.('todoline');if(e)e.innerHTML=homeLine();}
 function guess(){if(!who&&!known){const id=store.get('todowho','guest');settle(id==='guest'?GUEST:{id,name:'',mail:''});}} // bağlantı yokken son bilinen hesap
 /** Başka cihazda eklenen görevlerin hatırlatıcıları: liste açılmadan da güncellensin */
 async function refresh(){const c=cloud,o=who?.id;if(!c||frame)return;readAt=Date.now();try{const raw=await c.read();if(!raw||who?.id!==o)return;const p=planFrom(JSON.parse(raw)),old=plan(o);if(!old||p.v>old.v){store.set(key('plan',o),p);schedule();tell();}}catch(e){if(e?.code!=='unavailable'&&e?.code!=='permission-denied')console.warn('to-do',e);}}
 function sharePlan(o,s){const p=planFrom(s);store.set(key('plan',o),p);if(o===who?.id)schedule();}
 let timer=0;function schedule(){if(!nat)return;clearTimeout(timer);timer=setTimeout(async()=>{try{await nat.cancel({notifications:Array.from({length:MAX_IDS},(_,i)=>({id:FIRST_ID+i}))});const a=nativePlan(plan(),new Date());if(a.length)await nat.schedule({notifications:a});}catch(e){console.warn('to-do hatırlatma',e);}},800);}
 /** Sayfa açıkken hatırlatma kartı: kapatılana kadar durur */
 function card(r){const d=win.document;if(!d?.createElement||!d.body)return;let box=d.getElementById('todocards');if(!box){box=d.createElement('div');box.id='todocards';box.setAttribute('role','alert');d.body.appendChild(box);
   box.addEventListener('click',e=>{const b=e.target.closest('[data-todo]'),x=b?.closest('.todo-card');if(!b)return;const it=x._r;x.remove();if(it.o!==who?.id)return;
    if(b.dataset.todo==='done'){command({t:'done',id:it.id});notify('Görev tamamlandı ✓',true);}else if(b.dataset.todo==='later')store.set(key('later'),[...store.get(key('later'),[]),{...it,key:it.key+'+',at:Date.now()+10*60e3}].slice(-20));else if(b.dataset.todo==='open')win.location.hash='todo';});}
  const c=d.createElement('div');c.className='todo-card';c._r={...r,o:who?.id};c.innerHTML='<b>⏰ '+esc(r.title)+'</b><span>'+esc(when(r.due,new Date()))+'</span><div><button data-todo="done">✓ Bitti</button><button data-todo="later">10 dk sonra</button><button data-todo="open">Aç</button><button data-todo="x" aria-label="Kapat">✕</button></div>';box.appendChild(c);}
 async function show(title,body,tag,hash='todo',item=null){
  if(win.document?.visibilityState==='visible'){notify(title+(body?' · '+body:''));if(item)card(item);}
  if(isApp()||perm()!=='granted')return;
  const o={body,icon:'icon-192.png',badge:'icon-192.png',tag,data:{url:'./index.html#'+hash}},reg=await win.navigator?.serviceWorker?.getRegistration?.();
  if(reg)return reg.showNotification(title,o);const n=new win.Notification(title,o);n.onclick=()=>{win.focus();win.location.hash=hash;n.close();};}
 function tick(now=new Date()){
  if(!who)return 0;const p=plan();if(!p||!p.on)return 0;if(isApp()&&nat&&win.document?.visibilityState!=='visible')return 0;
  const fired=store.get(key('fired'),[]),wait=store.get(key('later'),[]),back=wait.filter(r=>r.at<=now.getTime()),l=[...dueNow(p,fired,now),...back];if(back.length)store.set(key('later'),wait.filter(r=>!back.includes(r)));
  if(l.length)store.set(key('fired'),[...l.map(r=>r.key),...fired].slice(0,400));
  l.slice(0,5).forEach(r=>show('⏰ '+r.title,when(r.due,now),'spk-todo-'+r.id,'todo',r).catch(e=>console.warn('to-do hatırlatma',e)));
  if(p.review&&hm(now)>=p.review&&store.get(key('review'),'')!==dkey(now)){store.set(key('review'),dkey(now));const left=p.dates.filter(d=>d<=dkey(now)).length;show('✅ Günün özeti',left?left+' görev kaldı.':'Bugünün görevleri bitti 🎉','spk-todo-review').catch(()=>{});}
  if(cloud&&Date.now()-readAt>15*60e3&&win.document?.visibilityState==='visible')refresh();
  return l.length;}
 async function ask(){if(isApp()){if(!nat)return false;const ok=(await nat.requestPermissions()).display==='granted';schedule();return ok;}if(!win.Notification)return false;return win.Notification.permission==='granted'||await win.Notification.requestPermission()==='granted';}
 /** Uygulamada pomodoro bitişini telefonun kendisi haber versin */
 async function pomo(x){if(!nat)return;try{await nat.cancel({notifications:[{id:8201}]});if(x&&x.at>Date.now())await nat.schedule({notifications:[{id:8201,title:x.title,body:x.body,schedule:{at:new Date(x.at),allowWhileIdle:true},extra:{hash:'pomodoro'}}]});}catch(e){console.warn('pomodoro',e);}}
 /** Pomodoro ve ana sayfa için: listeyi açmadan görev ekleme / bitirme */
 function command(c){const o=key('cmd');if(frame)frame.command(c);else store.set(o,[...store.get(o,[]),c].slice(-50));
  const p=plan();if(p&&c.t==='done'){const t=p.tasks.find(x=>x.id===c.id);p.tasks=p.tasks.filter(x=>x.id!==c.id);p.list=p.list.filter(x=>x.id!==c.id);store.set(key('later'),store.get(key('later'),[]).filter(x=>x.id!==c.id));if(t?.due)p.dates.splice(p.dates.indexOf(t.due),1);if(!frame)store.set(key('plan'),p);schedule();}}
 const link={who:()=>ready,online:()=>!!cloud,
  listen(ok,no){return cloud?cloud.listen(ok,no):(no(Object.assign(Error('offline'),{code:'unavailable'})),()=>{});},
  save(fn){return cloud?cloud.save(fn):Promise.reject(Object.assign(Error('offline'),{code:'unavailable'}));},
  plan:sharePlan,ask,
  open(f){frame=f;const o=key('cmd'),q=store.get(o,[]);if(q.length){store.set(o,[]);q.forEach(c=>f.command(c));}return()=>{if(frame===f)frame=null;};},
  dark:()=>{const t=win.document.documentElement.dataset.theme;return t?t==='dark':win.matchMedia('(prefers-color-scheme: dark)').matches;},
  go(h){win.location.hash=h;}};
 const view=()=>'<h1 class="sr-only">To-do list</h1><iframe class="todo-frame" id="todoframe" src="todo/index.html" title="To-do list" allow="microphone"></iframe>';
 function size(){const f=win.document?.getElementById('todoframe'),t=win.document?.getElementById('tabs');if(f)f.style.height=Math.max(440,win.innerHeight-f.getBoundingClientRect().top-win.scrollY-(t&&win.getComputedStyle(t).position==='fixed'?t.offsetHeight:14))+'px';}
 function route(app){if(win.location.hash!=='#todo'){return false;}if(win.document.getElementById('todoframe'))return true;app.innerHTML=view();win.document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='todo'));win.scrollTo(0,0);size();return true;}
 function homeLine(){const p=who?plan():null;if(!p)return '<a href="#todo">✅ To-do list ›</a>';const t=dkey(new Date()),n=p.dates.filter(d=>d<=t).length;return '<a href="#todo">✅ To-do: '+(n?'bugün '+n+' görev':p.tasks.length?p.tasks.length+' açık görev':'liste boş')+' ›</a>';}
 function forget(id){for(const k of ['plan','fired','review','cmd','later'])try{win.localStorage.removeItem('spk.'+key(k,id));}catch{}return new Promise(ok=>{try{const r=win.indexedDB.open('speakopat-todo',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onerror=()=>ok();r.onsuccess=()=>{const db=r.result,t=db.transaction('kv','readwrite');id?t.objectStore('kv').delete('state:'+id):t.objectStore('kv').clear();t.oncomplete=t.onerror=()=>{db.close();ok();};};}catch{ok();}});}
 function start(){
  if(isApp())import('./vendor/capacitor-core.js').then(c=>{nat=c.registerPlugin('LocalNotifications');schedule();}).catch(()=>{});
  setTimeout(guess,wait);win.setInterval?.(tick,15000);win.addEventListener?.('resize',size);
  win.document?.addEventListener?.('visibilitychange',()=>tick());
  if(win.MutationObserver)new win.MutationObserver(()=>frame?.theme()).observe(win.document.documentElement,{attributes:true,attributeFilter:['data-theme']});}
 return {link,account,tick,command,route,size,homeLine,forget,start,ask,show,pomo,tasks:()=>who?plan()?.tasks||[]:[],who:()=>who};
}
return {create,planFrom,dueNow,nativePlan,when,remTime,link:null};
});
