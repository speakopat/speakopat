'use strict';
const duo={active:false,mate:null,seat:false,input:0,held:0,angle:0,network:false,peer:null,channel:null,guest:false,local:false,hp:100,lastPacket:0};
const secondCamera=new T.PerspectiveCamera(61,1,.055,830);
const coHUD=document.createElement('div'),remote=document.createElement('video'),duoScreen=document.createElement('div');
coHUD.id='partner';remote.id='remote';duoScreen.id='tandem';coHUD.hidden=remote.hidden=duoScreen.hidden=true;
remote.autoplay=remote.muted=remote.playsInline=true;
document.body.append(coHUD,remote,duoScreen);
duoScreen.innerHTML='<main><small>KÖRFEZ  /  CO-OP</small><h2 id="pairTitle"></h2><div id="pairHelp"></div><button id="invite"></button><button id="accept"></button><button id="reply"></button><textarea id="incoming" maxlength="32768"></textarea><textarea id="outgoing" readonly></textarea><button id="copyPair"></button><p id="pairState" aria-live="polite"></p><button id="hidePair"></button><button id="endPair"></button></main>';
const hostCanvas=document.createElement('canvas');hostCanvas.width=960;hostCanvas.height=540;
const feed=hostCanvas.getContext('2d',{alpha:false});
function pairLabel(a,b){$('pairState').textContent=say(a,b)}
function partnerMenu(){
 if(waitForClick||cinema>=0||duo.guest)return;
 pause(true);$('menu').hidden=true;duoScreen.hidden=false;
 $('pairTitle').textContent=say('İkinci oyuncu','Second player');
 $('pairHelp').textContent=say('Davet oluştur ve alttaki kodu arkadaşına ver. Arkadaşın katil.html dosyasını açıp kodu üst kutuya yapıştırıp Katıl’a basar. Onun verdiği yanıtı üst kutuya yapıştırıp Bağlan’a bas. Kodları yalnızca güvendiğin biriyle paylaş. Doğrudan bağlantı ağ adresini karşı tarafa gösterebilir. Google STUN kullanılır. Yalnız oyunun ikinci kamerası ve tuşlar iletilir.','Create an invite and send the lower code to your friend. They open katil.html, paste it above and click Join. Paste their reply above and click Connect. Only share with a trusted player. Direct connection may reveal your network address. Uses Google STUN. Only second camera gameplay and controls are transmitted.');
 for(let [id,tr,eng] of [['invite','Davet oluştur','Create invite'],['accept','Katıl','Join'],['reply','Bağlan','Connect'],['copyPair','Kodu kopyala','Copy code'],['hidePair','Geri','Back'],['endPair','Oturumu kapat','Disconnect']])$(id).textContent=say(tr,eng);
 $('incoming').placeholder=say('Karşı taraftan gelen kod','Paste their code here');$('outgoing').placeholder=say('Göndereceğin kod burada çıkacak','Your code appears here');
}
function closePair(){duoScreen.hidden=true;pause(false)}
function respawnMate(){
 let a=duo.mate.root,p=here();duo.angle=camYaw;duo.seat=!!ride;
 let x=p.x,z=p.z;
 for(let i=0;i<20;i++){
  let r=i*.83,h=1.48+.13*i,xx=p.x+cos(r)*h,zz=p.z+sin(r)*h;
  if(canStand(xx,zz)){x=xx;z=zz;break}
 }
 a.position.set(x,0,z);a.rotation.y=duo.angle;duo.space=room;duo.hp=100
}
function partnerOn(local){
 if(!duo.mate){
  let m=person();dress(m,'male','crowd',0);duo.mate=m;
 }
 duo.active=true;duo.local=local;duo.input=duo.held=0;duo.mate.root.visible=true;respawnMate();
 document.body.classList.toggle('split',local);
 notify(say('Efe katıldı. İkinci oyuncu hazır.','Efe joined. Player two ready.'),3)
}
function partnerOff(){
 duo.active=duo.guest=duo.network=duo.local=duo.seat=false;duo.input=duo.held=0;
 if(duo.mate)duo.mate.root.visible=false;
 if(duo.peer){let p=duo.peer;duo.peer=null;p.close()}
 if(duo.stream)duo.stream.getTracks().forEach(t=>t.stop());
 duo.stream=duo.channel=null;remote.srcObject=null;remote.hidden=coHUD.hidden=true;
 document.body.classList.remove('split','guest');
 $('incoming').value=$('outgoing').value=$('pairState').textContent='';
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setScissorTest(false);renderer.setViewport(0,0,innerWidth,innerHeight)
}
function toggleLocal(){
 if(duo.guest||cinema>=0||waitForClick||!castReady)return;
 if(duo.network){duo.local=!duo.local;document.body.classList.toggle('split',duo.local)}
 else if(duo.active)partnerOff();else partnerOn(true);
 if(paused)closePair()
}
const localBinds={ArrowUp:1,ArrowDown:2,ArrowLeft:4,ArrowRight:8,ShiftRight:16,ControlRight:32,Enter:64,Backspace:128,Numpad0:32,Numpad1:64};
const guestBinds={...localBinds,KeyW:1,KeyS:2,KeyA:4,KeyD:8,ShiftLeft:16,Space:32,KeyF:64,KeyR:128};
function transmit(){
 if(duo.channel?.readyState==='open'&&duo.guest&&duo.channel.bufferedAmount<1024)duo.channel.send(String(duo.input))
}
function duoKey(e){
 if(e.target.matches?.('input,textarea')&&e.code!=='Escape'){e.stopImmediatePropagation();return}
 let press=e.type==='keydown',k=e.code;
 if(!duoScreen.hidden){if(press&&k==='Escape')closePair();e.stopImmediatePropagation();return}
 if(k==='F2'||k==='F3'){
  if(press&&!e.repeat)(k==='F2'?toggleLocal:partnerMenu)();
 }else if(duo.guest&&k==='Escape'){if(press){partnerOff();pause(false)}}else{
  const mask=duo.guest?guestBinds[k]:duo.local&&!duo.network&&cinema<0&&!paused?localBinds[k]:0;
  if(mask){duo.input=press?duo.input|mask:duo.input&~mask;transmit()}
  else if(!duo.guest)return
 }
 e.stopImmediatePropagation();e.preventDefault()
}
for(let event of ['keydown','keyup'])window.addEventListener(event,duoKey,true);
window.addEventListener('blur',()=>{duo.input=0;transmit()});
setInterval(transmit,240);
function teammate(){
 if(!duo.active||duo.seat||!duo.mate.root.visible)return null;
 return duo.mate.root.position
}
function partnerStep(dt){
 if(!duo.active)return;
 let m=duo.mate,g=m.root,p=g.position;
 if(duo.network&&performance.now()-duo.lastPacket>1200)duo.input=0;
 let k=duo.input,tap=k&~duo.held;duo.held=k;
 if(duo.space!==room||tap&128||dist(here(),p)>47||duo.hp<=0)respawnMate();
 if(duo.seat&&!ride){duo.seat=false;respawnMate()}
 if(tap&64&&ride&&abs(ride.v)<1.9){
  if(duo.seat){if(!ride.kind){let dest=doorPoint(ride,1);if(canStand(dest.x,dest.z)){p.copy(dest);duo.seat=false}}}
  else if(dist(p,here())<4.5)duo.seat=true
 }
 if(duo.seat){p.copy(here());g.visible=false;duo.angle=ride?.a||0;return}
 g.visible=true;let f=Number(!!(k&1))-Number(!!(k&2)),speed=(k&16?6.32:3.44)*f;
 duo.angle+=(Number(!!(k&4))-Number(!!(k&8)))*dt*2.62;
 let beforeX=p.x,beforeZ=p.z,x=p.x-sin(duo.angle)*speed*dt,z=p.z-cos(duo.angle)*speed*dt;
 if(canStand(x,p.z))p.x=x;if(canStand(p.x,z))p.z=z;
 g.rotation.y=duo.angle;footTravel(m,beforeX,beforeZ,dt,false);tickStrike(m,dt,h=>melee(m,duo.angle,h));
 if(k&32&&!m.fight)beginStrike(m,(m.combo=((m.combo||0)+1)%3))
}
function partnerView(){
 const p=duo.seat?here():duo.mate.root.position,h=duo.seat?1.62:1.32;
 const a=duo.angle,f=new V(p.x,p.y+h,p.z),v=new V(sin(a),.26,cos(a));
 let d=duo.seat?7:room<0?4.23:3;
 for(let i=.45;i<d;i+=.21)if(block(p.x+v.x*i,p.z+v.z*i,.12,false,p.y+h+.26*i)){d=i-.15;break}
 secondCamera.position.copy(f).addScaledVector(v,d);secondCamera.lookAt(f);
}
function renderWorld(){
 const split=duo.active&&duo.local&&cinema<0,w=innerWidth,h=innerHeight,l=split?floor(w*.5):w;
 coHUD.hidden=!split;
 document.body.classList.toggle('split',split);
 if(camera.aspect!==l/h){camera.aspect=l/h;camera.updateProjectionMatrix()}
 if(duo.active&&cinema<0){
  partnerView();
  let tip=duo.seat?say('Yolcu','Passenger'):duo.network?'ONLINE':say('Oklar • Sağ Ctrl yumruk • Enter yolcu','Arrows • Right Ctrl punch • Enter ride');
  coHUD.textContent='EFE  ♥ '+duo.hp+'    '+tip;
  if(duo.network){
   secondCamera.aspect=16/9;secondCamera.updateProjectionMatrix();
   renderer.setScissorTest(false);renderer.setViewport(0,0,w,h);renderer.render(scene,secondCamera);
   feed.drawImage(renderer.domElement,0,0,960,540);
   feed.font='bold 17px Segoe UI';feed.fillStyle='#130f26d0';feed.fillRect(14,14,610,66);feed.fillStyle='#ffdd8e';feed.fillText('EFE   ♥ '+duo.hp+'      WASD   /   SHIFT   /   SPACE   /   F   /   R',29,40);
   feed.fillStyle='white';feed.fillText($('goal').textContent,29,65)
  }
 }
 renderer.setScissorTest(!!split);renderer.setViewport(0,0,l,h);renderer.setScissor(0,0,l,h);renderer.render(scene,camera);
 if(split){
  renderer.setViewport(l,0,w-l,h);renderer.setScissor(l,0,w-l,h);
  secondCamera.aspect=(w-l)/h;secondCamera.updateProjectionMatrix();renderer.render(scene,secondCamera);
  renderer.setScissorTest(false);renderer.setViewport(0,0,w,h)
 }
 if(duo.network&&cinema>=0){feed.drawImage(renderer.domElement,0,0,960,540);feed.fillStyle='white';feed.font='bold 16px Segoe UI';feed.fillText($('talk').innerText.replaceAll('\n',' '),30,496,895)}
}


// No directory, accounts or persistent session IDs. Invitations are exchanged manually.
function readCode(type){
 let raw=$('incoming').value.trim();
 if(raw.length>32768||!raw.startsWith('KF1-'))throw Error('code');
 let d=JSON.parse(atob(raw.slice(4)));
 if(d.type!==type||typeof d.sdp!=='string'||!d.sdp.startsWith('v=0')||d.sdp.length>23000)throw Error('code');
 return {type,sdp:d.sdp}
}
function handleChannel(pc,ch,guest){
 if(ch.label!=='controls')return ch.close();
 duo.channel=ch;
 if(!guest)ch.onmessage=e=>{
  if(pc!==duo.peer||typeof e.data!=='string'||!/^\d{1,3}$/.test(e.data)||Number(e.data)>255)return;
  duo.lastPacket=performance.now();duo.input=Number(e.data)
 };
 const connected=()=>{
  if(pc!==duo.peer)return;
  duo.guest=guest;duo.network=true;duoScreen.hidden=true;
  if(guest){
   remote.hidden=false;document.body.classList.add('guest');remote.play().catch(()=>{});stopTalk()
  }else{pause(false);partnerOn(false)}
 };
 ch.onopen=connected;if(ch.readyState==='open')connected();
 ch.onclose=()=>{if(pc===duo.peer){partnerOff();pause(false);notify(say('Bağlantı kapandı','Disconnected'))}}
}
async function makeCode(guest){
 let invitation=guest?readCode('offer'):null;partnerOff();
 let pc=duo.peer=new RTCPeerConnection({iceServers:navigator.onLine?[{urls:'stun:stun.l.google.com:19302'}]:[]});
 pairLabel('Bağlantı hazırlanıyor…','Gathering connection details…');
 pc.onconnectionstatechange=()=>{if(pc===duo.peer&&pc.connectionState==='failed'){partnerOff();partnerMenu();pairLabel('Doğrudan bağlantı kurulamadı. Yeni bir davet veya farklı ağ dene.','Direct connection failed. Try a new invite or different network.')}};
 if(!guest){
  duo.stream=hostCanvas.captureStream(24);
  for(let t of duo.stream.getVideoTracks())pc.addTrack(t,duo.stream);
  handleChannel(pc,pc.createDataChannel('controls'),false);
  await pc.setLocalDescription(await pc.createOffer())
 }else{
  pc.ontrack=e=>{if(pc===duo.peer&&e.track.kind==='video')remote.srcObject=new MediaStream([e.track])};
  pc.ondatachannel=e=>handleChannel(pc,e.channel,true);
  await pc.setRemoteDescription(invitation);await pc.setLocalDescription(await pc.createAnswer())
 }
 await new Promise(resolve=>{if(pc.iceGatheringState==='complete')return resolve();pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')resolve()};setTimeout(resolve,6100)});
 if(pc!==duo.peer)return;
 $('outgoing').value='KF1-'+btoa(JSON.stringify(pc.localDescription));
 pairLabel(guest?'Yanıtı oturumu açan kişiye gönder.':'Daveti arkadaşına gönder.','Send your code to the other player.')
}
function pairAction(fn){return async()=>{try{await fn()}catch(e){pairLabel('Kod veya bağlantı geçersiz. İki tarafta da yeni davetle dene.','Invalid code or connection. Restart with a new invite.')}}}
$('invite').onclick=pairAction(()=>makeCode(false));$('accept').onclick=pairAction(()=>makeCode(true));
$('reply').onclick=pairAction(async()=>{await duo.peer.setRemoteDescription(readCode('answer'));pairLabel('Bağlanıyor…','Connecting…')});
$('copyPair').onclick=async()=>{let t=$('outgoing');t.select();try{await navigator.clipboard.writeText(t.value)}catch{document.execCommand('copy')}};
$('hidePair').onclick=closePair;$('endPair').onclick=()=>{partnerOff();closePair()};
$('localDuo').onclick=toggleLocal;$('onlineDuo').onclick=partnerMenu;

