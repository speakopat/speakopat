'use strict';
const analog={active:false,right:0,forward:0};
const coarse=matchMedia('(pointer: coarse)').matches;
const controlPrefs={};
for(const [key,initial,lo,hi] of [['aim',coarse?1:0,0,2],['gain',150,50,260],['size',54,48,62],['opacity',85,40,100]]){
 const n=saveData.controls?.[key];
 controlPrefs[key]=Number.isInteger(n)?clamp(n,lo,hi):initial
}
(()=>{
 let active=saveData.touch??coarse,drawer=false,mode='',stickId=null;
 const pad=document.createElement('aside'),holds=new Map();
 pad.id='pad';document.body.append(pad);
 const make=(tag,id,parent)=>{const el=document.createElement(tag);el.id=id;parent.append(el);return el};
 const stick=make('div','stick',pad),nub=make('i','nub',stick);
 stick.hidden=true;
 const lookZone=make('div','lookZone',pad);
 const cluster=make('div','cluster',pad),tray=make('div','tray',pad);
 const settings=make('div','padSettings',$('menu').querySelector('main'));
 $('instructions').before(settings);
 const auto=make('button','autoAim',settings);
 auto.onclick=()=>{controlPrefs.aim=(controlPrefs.aim+1)%3;save();labels()};
 const ranges=[];
 for(const [k,tr,eng,min,max] of [['gain','Dokunma hassasiyeti','Touch sensitivity',50,260],['size','Düğme boyutu','Button size',48,62],['opacity','Opaklık','Opacity',40,100]]){
  const label=make('label','pref'+k,settings),span=document.createElement('span'),input=document.createElement('input');
  label.append(span,input);input.type='range';input.min=min;input.max=max;input.value=controlPrefs[k];
  input.oninput=()=>{controlPrefs[k]=+input.value;labels()};input.onchange=save;
  ranges.push({k,tr,eng,span})
 }
 function labels(){
  auto.textContent=say('Otomatik nişan · ','Auto aim · ')+say(['Kapalı','Yardımlı','Tam'],['Off','Assisted','Full'])[controlPrefs.aim];
  for(const r of ranges)r.span.textContent=say(r.tr,r.eng)+' '+controlPrefs[r.k]+(r.k==='size'?' px':'%');
  pad.style.setProperty('--b',controlPrefs.size+'px');pad.style.opacity=controlPrefs.opacity/100;
  const state=v=>v?say('Açık','On'):say('Kapalı','Off');
  $('touch').textContent=say('Dokunmatik ','Touch ')+state(active);
  $('alerts').textContent=say('Bildirim sesi ','Alerts ')+state(soundAlerts)
 }
 function key(code,on){window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,cancelable:true}))}
 function release(id){
  const h=holds.get(id);if(!h)return;
  holds.delete(id);
  if(id===stickId){stickId=null;stick.hidden=true;analog.active=false;analog.right=analog.forward=0}
  if(h.code==='fire')onmouseup({button:0});
  else if(h.code)key(h.code,false);
  h.button?.classList.remove('held')
 }
 function clear(){
  for(const id of holds.keys())release(id);
  if(aiming)onmouseup({button:2});
  punchBuffer=false
 }
 function hold(e,code,look=false){
  e.preventDefault();
  if(code&&[...holds.values()].some(h=>h.code===code))return;
  const button=e.currentTarget===window?null:e.currentTarget;
  if(button)try{button.setPointerCapture?.(e.pointerId)}catch{}
  holds.set(e.pointerId,{code,look,x:e.clientX,y:e.clientY,button});
  button?.classList.add('held');
  if(code==='fire')onmousedown({button:0});else if(code)key(code,true)
 }
 const buttons={};
 function button(parent,id,tr,eng,code=id){
  const b=buttons[id]=make('button','pad-'+id,parent);
  b.dataset.key=code;b.textContent=tr;b.english=eng;b.turkish=tr;
  b.onpointerdown=e=>{
   e.preventDefault();
   if(id==='drawer'){clear();drawer=!drawer;drawPad();return}
   if(id==='aim'){(aiming?onmouseup:onmousedown)({button:2});drawPad();return}
   if(id==='cycle'){
    for(let j=1;j<=8;j++){let w=(weapon+j)%8;if(weaponUnlocked(w)&&(!ride||w)){changeGun(w);break}}
    return
   }
   hold(e,b.dataset.key,id==='fire')
  };
  if(parent===tray){b.onpointerdown=null;b.onclick=()=>{drawer=false;key(code,true);key(code,false);drawPad()}}
  return b
 }
 button(pad,'drawer','☰','☰');button(pad,'close','Kapat ×','Close ×','KeyM');button(pad,'Enter','İlerle ›','Next ›');
 for(const def of [['aim','Nişan','Aim'],['cycle','Silah','Gun'],['KeyR','Doldur','Reload'],['Space','Zıpla','Jump'],['fire','Ateş','Fire'],['context','Kullan','Use','KeyE'],['KeyW','Gaz','Gas'],['KeyS','Fren / Geri','Brake / Rev'],['KeyC','Alçal','Down']])button(cluster,...def);
 const trayButtons=[];
 for(const def of [['KeyM','Harita','Map'],['KeyB','Görevler','Jobs'],['Escape','Ayarlar','Settings']])trayButtons.push(button(tray,...def));
 const traySep=make('hr','tray-sep',tray);
 for(const def of [['KeyY','Tekrar','Retry'],['Tab','Karakter','Hero'],['KeyG','Görevi bırak','Abandon'],['KeyQ','Siper','Cover'],['KeyZ','Takla','Roll'],['KeyX','Yüz','Swim'],['KeyU','Tekne','Boat'],['KeyK','Kaydet','Save'],['KeyV','Kıyafet / Renk','Outfit / Color'],['KeyL','Çağır','Call'],['KeyT','Radyo','Radio'],['KeyH','Boya','Paint'],['KeyI','İkmal','Supply'],['KeyO','Otobüs','Bus'],['Delete','Rotayı sil','Clear route']])trayButtons.push(button(tray,...def));
 const crouch=button(tray,'crouch','Eğil','Crouch','KeyC');trayButtons.push(crouch);
 crouch.onclick=e=>{e.preventDefault();key('KeyC',!keys.KeyC);drawer=false;drawPad()};
 const isControl=el=>el===buttons.drawer||tray.contains(el)||cluster.contains(el)||!!el?.closest?.('button,input,textarea,a,label,#tray,#menu,#jobs,#tandem,#map');
 const stopGesture=e=>{
  if(!active||pad.hidden||!canLook()||drawer||isControl(e.target))return;
  if(e.cancelable)e.preventDefault()
 };
 for(const el of [playSurface,pad])for(const ev of ['touchstart','touchmove'])el.addEventListener?.(ev,stopGesture,{passive:false});
 addEventListener('pointerdown',e=>{
  if(!active||pad.hidden||!canLook())return;
  if(drawer){
   if(!tray.contains(e.target)&&e.target!==buttons.drawer){drawer=false;drawPad();e.preventDefault()}
   return
  }
  if(e.pointerType==='mouse'||isControl(e.target))return;
  if(stickId!==null||e.clientX>=innerWidth/2){hold(e,null,true);return}
  hold(e,null);stickId=e.pointerId;analog.active=true;
  stick.hidden=false;stick.style.left='clamp(calc(var(--l) + 50px),'+e.clientX+'px,min(calc(50vw - 50px),calc(100vw - var(--r) - 3 * var(--b) - 96px)))';stick.style.top='clamp(calc(var(--t) + 158px),'+e.clientY+'px,calc(100vh - var(--d) - 50px))';nub.style.transform=''
 });
 addEventListener('pointermove',e=>{
  const h=holds.get(e.pointerId);if(!h)return;
  let x=e.clientX-h.x,y=e.clientY-h.y;
  if(e.pointerId===stickId){
   const d=hypot(x,y),strength=clamp((d-4)/46,0,1)/(d||1);
   analog.right=x*strength;analog.forward=-y*strength;
   nub.style.transform='translate('+analog.right*34+'px,'+(-analog.forward*34)+'px)'
  }else if(h.look){
   const gain=controlPrefs.gain/100;
   turnView(x*gain,y*gain,true);h.x=e.clientX;h.y=e.clientY
  }
 });
 for(const type of ['pointerup','pointercancel'])addEventListener(type,e=>release(e.pointerId));
 addEventListener('lostpointercapture',e=>{if(holds.get(e.pointerId)?.button)release(e.pointerId)});
 addEventListener('blur',clear);
 $('touch').onclick=()=>{active=!active;save();drawPad()};
 $('alerts').onclick=()=>{soundAlerts=!soundAlerts;save();sfx('note');labels()};
 window.touchSetting=()=>active;
 function context(){
  if(ride)return ['KeyF','İn','Exit'];
  if(swim)return ['KeyX','Çık','Exit'];
  if(actor.position.x< -35&&abs(actor.position.z+63)<3.4&&!nearest())return ['KeyX','Yüz','Swim'];
  if(gunShopTip())return ['KeyE','Satın al','Buy'];
  if(promptForTask()&&!['boat','pilot','steal'].includes(missionKind()))return ['KeyE','Kullan','Use'];
  if(nearRoom()>=0)return room<0?['KeyE','Gir','Enter']:['KeyE','Çık','Exit'];
  if(prices[room]&&!titleDeeds.has(room))return ['KeyP','Satın al','Buy'];
  if(nearest())return ['KeyF','Bin','Ride'];
  const site=serviceHere();
  if(site)return ['Key'+site[4],'Kullan','Use'];
  if(room===0)return ['KeyK','Kaydet','Save'];
  return null
 }
 function drawerOptions(){
  const list=['Escape'],p=here(),site=serviceHere()?.[4],foot=!ride&&!swim&&!roll;
  if(room<0)list.push('KeyM');
  if(!job&&!swim&&!roll){
   list.push('KeyB');
   if(checkpoint&&!unavailable(checkpoint.mission.hero))list.push('KeyY');
   if([0,1,2].some(i=>i!==hero&&!unavailable(i)))list.push('Tab');
   if(waypoint)list.push('Delete');
   if(foot&&room<0&&!heat&&(dist(p,pos(-9,45))<84||['U','E','F','G','N'].some(k=>dist(p,pos(...sites[k]))<84)))list.push('KeyO')
  }else if(job)list.push('KeyG');
  if(ride){
   list.push('KeyT');
   if(!ride.kind&&site==='K'&&abs(ride.v)<=1.6){
    if(!heat)list.push('KeyK');
    if(funds>=150&&!(heat&&search.seen))list.push('KeyH')
   }
  }
  if(foot){
   list.push('crouch');
   if(room<0){
    list.push('KeyZ');
    if(cover||wallsNear(p.x,p.z).some(w=>w.h>.79&&hypot(max(0,abs(p.x-w.x)-w.w),max(0,abs(p.z-w.z)-w.d))<1.26))list.push('KeyQ');
    if(islandLand(p.x,p.z)||dist(p,pos(-26,-63))<=13)list.push('KeyU');
    if(site==='L'&&stash)list.push('KeyL')
   }
   if(room===0){list.push('KeyK');if(funds>=180)list.push('KeyI')}
   if(hero===0&&(room===0||room===3||site==='V'))list.push('KeyV')
  }
  return list
 }
 let lastEn,stamp='';
 // Suppress compatibility mouse events from touch buttons.
 pad.addEventListener('mousedown',e=>e.stopPropagation());
 function drawPad(){
  if(en!==lastEn){lastEn=en;labels();for(const b of Object.values(buttons))b.textContent=en?b.english:b.turkish}
  document.body.classList.toggle('pad',active);
  document.documentElement?.classList?.toggle('pad',active);
  const next=!active||paused||waitForClick||!$('jobs').hidden||!duoScreen.hidden||duo.guest||!$('load').hidden?'hidden':cinema>=0?'film':freeMap?'map':board?'board':ride?ride.kind||'car':swim?'water':'foot';
  const ctx=['hidden','film','map','board'].includes(next)?null:context();
  const options=drawer?drawerOptions():[];
  const state=[options.join(','),next,drawer,ctx?.[0],ctx?.[1],!!aiming,!!keys.KeyC,!!weapon,en,active].join('/');
  if(stamp===state)return;
  stamp=state;
  if(next!==mode){if(mode&&mode!=='hidden')clear();drawer=false;mode=next}
  pad.hidden=mode==='hidden'||mode==='board';if(pad.hidden)return;
  buttons.Enter.hidden=mode!=='film';buttons.close.hidden=mode!=='map';
  buttons.drawer.hidden=mode==='film'||mode==='map';tray.hidden=!drawer;
  lookZone.hidden=buttons.drawer.hidden;
  if(drawer){
   let primary=0,secondary=0;
   for(const b of trayButtons){
    const k=b.id.slice(4),vis=options.includes(k);b.hidden=!vis;
    if(vis){if(k==='KeyM'||k==='KeyB'||k==='Escape')primary++;else secondary++}
   }
   traySep.hidden=!primary||!secondary
  }
  cluster.hidden=buttons.drawer.hidden||drawer;if(cluster.hidden)return;
  const heli=mode==='heli',car=mode==='car';
  const show=ride?['KeyW','KeyS',...(heli?['KeyR','KeyC']:car?['cycle','fire','KeyR']:[])]:swim?['KeyC']:['aim','cycle','KeyR','Space','fire'];
  if(ctx){show.push('context');buttons.context.dataset.key=ctx[0];buttons.context.textContent=ctx[en?2:1]}
  for(const b of cluster.children)b.hidden=!show.includes(b.id.slice(4));
  cluster.className=car?'driving car':ride?'driving':'';
  buttons.Space.textContent=aiming||keys.KeyC?say('Takla','Roll'):say('Zıpla','Jump');
  buttons.KeyR.textContent=heli?say('Yüksel','Up'):say('Doldur','Reload');
  buttons.KeyC.textContent=swim?say('Dal','Dive'):say('Alçal','Down');
  buttons.fire.textContent=weapon?say('Ateş','Fire'):say('Vur','Hit');
  buttons.aim.classList.toggle('held',aiming)
 }
 labels();drawPad();setInterval(drawPad,100)
})();