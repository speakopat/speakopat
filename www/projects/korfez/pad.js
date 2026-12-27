'use strict';
(()=>{
 const pad=document.createElement('aside');
 pad.id='pad';document.body.append(pad);
 let active=saveData.touch??matchMedia('(pointer: coarse)').matches;
 const buttons={},holds=new Map();
 function input(code,on){
  if(code==='aim'||code==='fire'){
   (on?onmousedown:onmouseup)({button:code==='fire'?0:2});return
  }
  if(code==='cycle'){if(on)changeGun((weapon+1)%8);return}
  window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,cancelable:true}))
 }
 const stick=document.createElement('div');stick.id='stick';stick.innerHTML='<i></i>';pad.append(stick);
 const release=id=>{
  for(let k of holds.get(id)||[])input(k,false);
  holds.delete(id)
 };
 function clear(){for(let id of holds.keys())release(id);stick.firstChild.style.transform=''}
 function hold(e,list){
  let before=holds.get(e.pointerId)||[];
  for(let k of before)if(!list.includes(k))input(k,false);
  holds.set(e.pointerId,list);
  for(let k of list)if(!before.includes(k))input(k,true)
 }
 function move(e){
  if(!stick.hasPointerCapture(e.pointerId))return;
  const b=stick.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*2-1,y=(e.clientY-b.top)/b.height*2-1;
  const r=Math.hypot(x,y),s=b.width*.36/Math.max(1,r);
  stick.firstChild.style.transform='translate('+x*s+'px,'+y*s+'px)';
  let list=[];
  if(Math.abs(x)>.26)list.push(x<0?'KeyA':'KeyD');
  if(Math.abs(y)>.26)list.push(y<0?'KeyW':'KeyS');
  if(r>.84&&!ride)list.push('ShiftLeft');
  hold(e,list)
 }
 stick.onpointerdown=e=>{e.preventDefault();stick.setPointerCapture(e.pointerId);move(e)};
 stick.onpointermove=move;stick.onlostpointercapture=e=>{release(e.pointerId);stick.firstChild.style.transform=''};
 function row(className,defs){
  const row=document.createElement('div');row.className=className;pad.append(row);
  for(let pair of defs.split('|')){
   const [code,text]=pair.split('='),b=buttons[code]=document.createElement('button');
   row.append(b);b.textContent=text;b.dataset.key=code;
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);hold(e,[code])};
   b.onlostpointercapture=e=>release(e.pointerId)
  }
 }
 row('top','Escape=☰|KeyM=Harita|KeyB=Görev|Tab=Kişi|KeyG=Bırak|Enter=İlerle');
 row('right','KeyQ=Siper|KeyC=Eğil|KeyZ=Takla|KeyR=Doldur|cycle=Silah|aim=Nişan|KeyF=Bin|Space=Zıpla|fire=Vur|KeyE=Kullan|KeyT=Radyo|KeyH=Boya|KeyX=Yüz|KeyU=Tekne');
 row('bottom','KeyP=Satın al|KeyK=Kaydet|KeyV=Kıyafet|KeyL=Çağır');
 let lookId=null,lastX,lastY;
 addEventListener('pointerdown',e=>{
  if(active&&!pad.hidden&&e.pointerType!=='mouse'&&!freeMap&&cinema<0&&(e.target===renderer.domElement||e.target===document.body)){
   e.preventDefault();lookId=e.pointerId;lastX=e.clientX;lastY=e.clientY
  }
 });
 addEventListener('pointermove',e=>{
  if(e.pointerId!==lookId)return;
  turnView((e.clientX-lastX)*1.6,(e.clientY-lastY)*1.6,true);
  lastX=e.clientX;lastY=e.clientY
 });
 for(let event of ['pointerup','pointercancel'])addEventListener(event,e=>{if(e.pointerId===lookId)lookId=null;release(e.pointerId)});
 addEventListener('blur',clear);
 $('touch').onclick=()=>{active=!active;save();drawPad()};
 $('alerts').onclick=()=>{soundAlerts=!soundAlerts;save();sfx('note');drawPad()};
 window.touchSetting=()=>active;
 let lastState='';
 function drawPad(){
  let hide=!active||paused||waitForClick||!$('jobs').hidden||!duoScreen.hidden||duo.guest||!$('load').hidden;
  const stamp=[active,hide,soundAlerts,en,cinema>=0,freeMap,!!job,!!ride,room,swim,weapon].join('/');
  if(lastState===stamp)return;
  lastState=stamp;
  const state=v=>v?say('Açık','On'):say('Kapalı','Off');
  $('touch').textContent=say('Dokunmatik ','Touch ')+state(active);
  $('alerts').textContent=say('Bildirim sesi ','Alerts ')+state(soundAlerts);
  document.body.classList.toggle('pad',active);
  if(hide&&!pad.hidden)clear();
  pad.hidden=hide;if(hide)return;
  stick.hidden=cinema>=0||freeMap;
  const selection=cinema>=0?'Enter':freeMap?'KeyM Escape':'Escape KeyM KeyB KeyE KeyF Space '+(job?'KeyG ':'Tab ')+(ride?'KeyT KeyH KeyK KeyV KeyR KeyC '+(!ride.kind?'aim fire cycle ':''):'aim fire KeyR KeyQ KeyZ KeyC cycle KeyX KeyU KeyL KeyV '+(room>=0?'KeyK KeyP':''));
  const show=selection.split(' ');
  for(let k in buttons)buttons[k].hidden=!show.includes(k);
  buttons.KeyF.textContent=ride?'İn':'Bin';buttons.Space.textContent=ride?'Fren':'Zıpla';
  buttons.KeyR.textContent=ride?.kind==='heli'?'Yüksel':'Doldur';buttons.KeyC.textContent=ride||swim?'Dal':'Eğil';buttons.fire.textContent=weapon?'Ateş':'Vur';
  buttons.KeyV.textContent=ride?'Renk':'Kıyafet'
 }
 drawPad();setInterval(drawPad,140)
})();
