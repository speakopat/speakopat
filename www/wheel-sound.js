(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKWHEELSOUND=api;})(typeof window!=='undefined'?window:null,function(root){
'use strict';
const bez=(t,a,b)=>3*(1-t)*(1-t)*t*a+3*(1-t)*t*t*b+t*t*t;
function tickTimes(duration=4200,steps=72){
 const times=[];
 for(let i=1;i<=steps;i++){
  const y=i/steps;let lo=0,hi=1;
  for(let j=0;j<24;j++){const t=(lo+hi)/2;if(bez(t,.7,1)<y)lo=t;else hi=t;}
  times.push(duration*bez((lo+hi)/2,.12,.1));
 }
 return times;
}
let ctx=null,active=[];
function stop(){for(const o of active){try{o.stop();}catch{}}active=[];}
function play(){
 if(!root||root.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const Audio=root.AudioContext||root.webkitAudioContext;if(!Audio)return;
 try{
  stop();ctx=ctx||new Audio();if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  const start=ctx.currentTime+.01;let prev=-1;
  for(const ms of tickTimes()){
   if(ms-prev<38)continue;prev=ms;
   const o=ctx.createOscillator(),g=ctx.createGain(),t=start+ms/1000;
   o.type='triangle';o.frequency.setValueAtTime(900,t);o.frequency.exponentialRampToValueAtTime(450,t+.018);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.075,t+.002);g.gain.exponentialRampToValueAtTime(.0001,t+.023);
   o.connect(g);g.connect(ctx.destination);o.onended=()=>{o.disconnect();g.disconnect();active=active.filter(x=>x!==o);};active.push(o);o.start(t);o.stop(t+.025);
  }
 }catch{}
}
root?.addEventListener('hashchange',stop);
root?.document?.addEventListener('visibilitychange',()=>{if(root.document.hidden)stop();});
return {play,stop,tickTimes};
});
