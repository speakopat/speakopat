'use strict';
// Procedural Web Audio soundscape, vehicle & footstep foley, combat SFX, and built-in FM car radio.
const audioFX={
 ready:false,ctx:null,master:null,ambBus:null,sfxBus:null,vehBus:null,radBus:null,
 pinkBuf:null,brownBuf:null,whiteBuf:null,
 // Ambient nodes
 seaGain:null,seaFilt:null,windGain:null,windFilt:null,
 roomGain:null,cricketGain:null,underGain:null,
 gullTimer:9,cricketPhase:0,
 // Vehicle nodes
 engOsc1:null,engOsc2:null,engSub:null,engFilt:null,engGain:null,
 tireGain:null,tireFilt:null,skidGain:null,skidFilt:null,
 wakeGain:null,wakeFilt:null,rotorGain:null,rotorFilt:null,rotorLfo:null,rotorLfoGain:null,
 sirenOsc:null,sirenGain:null,sirenPhase:0,
 bikeTickDist:0,
 // Footstep / motion state
 stepDist:0,stepFoot:0,wasAir:false,wasSwim:false,swimTick:0,prevSpeed:0,
 // FM Radio state
 stations:[
  {freq:'94.2',name:'Kordon FM',sub:'Gün Batımı Synth',bpm:106,scale:[220,261.63,293.66,329.63,392,440,523.25],chords:[[220,261.63,329.63],[174.61,220,261.63],[130.81,196,261.63],[196,246.94,293.66]],style:'synth'},
  {freq:'98.6',name:'Kapıdağ FM',sub:'Ege Akustik',bpm:96,scale:[220,233.08,277.18,293.66,329.63,349.23,440],chords:[[220,277.18,329.63],[233.08,293.66,349.23],[196,233.08,293.66],[220,277.18,329.63]],style:'ege'},
  {freq:'101.4',name:'Ada FM',sub:'Sahil Lounge',bpm:84,scale:[261.63,293.66,329.63,392,440,523.25,587.33],chords:[[174.61,220,261.63,329.63],[196,246.94,293.66,349.23],[164.81,196,246.94,293.66],[220,261.63,329.63,392]],style:'lofi'},
  {freq:'105.8',name:'Marmara FM',sub:'Gece Sürüşü',bpm:118,scale:[196,233.08,261.63,293.66,349.23,392,466.16],chords:[[196,233.08,293.66],[155.56,196,233.08],[174.61,220,261.63],[146.83,174.61,220]],style:'night'}
 ],
 radioIndex:0,radioUserOff:false,radioStep:0,radioAcc:0,lastRide:null
};

function makeNoiseBuffer(ctx,secs,kind){
 const len=Math.floor(ctx.sampleRate*secs),buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);
 if(kind==='white'){
  for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
 }else if(kind==='pink'){
  let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
  for(let i=0;i<len;i++){
   let w=Math.random()*2-1;
   b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.96900*b2+w*.1538520;
   b3=.86650*b3+w*.3104856;b4=.55000*b4+w*.5329522;b5=-.7616*b5-w*.0168980;
   d[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.05;b6=w*.115926;
  }
 }else{
  let last=0;
  for(let i=0;i<len;i++){
   let w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2;
  }
 }
 // Seamless loop crossfade over last 512 samples
 const fade=min(512,len>>2);
 for(let i=0;i<fade;i++){let t=i/fade;d[len-fade+i]=d[len-fade+i]*(1-t)+d[i]*t}
 return buf;
}

function loopNoise(ctx,buf,dest,type,freq,q,gainVal){
 const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;
 const filt=ctx.createBiquadFilter();filt.type=type;filt.frequency.value=freq;if(q)filt.Q.value=q;
 const g=ctx.createGain();g.gain.value=gainVal;
 src.connect(filt);filt.connect(g);g.connect(dest);src.start();
 return {src,filt,gain:g};
}

function initSoundscape(ctx){
 if(audioFX.ready||!ctx)return;
 audioFX.ctx=ctx;
 const comp=ctx.createDynamicsCompressor();
 comp.threshold.value=-14;comp.knee.value=18;comp.ratio.value=4;comp.attack.value=.005;comp.release.value=.14;
 const master=ctx.createGain();master.gain.value=.85;
 master.connect(comp);comp.connect(ctx.destination);
 audioFX.master=master;

 const amb=ctx.createGain();amb.gain.value=.9;amb.connect(master);audioFX.ambBus=amb;
 const sfxB=ctx.createGain();sfxB.gain.value=.95;sfxB.connect(master);audioFX.sfxBus=sfxB;
 const veh=ctx.createGain();veh.gain.value=.9;veh.connect(master);audioFX.vehBus=veh;
 const rad=ctx.createGain();rad.gain.value=.28;rad.connect(master);audioFX.radBus=rad;

 audioFX.pinkBuf=makeNoiseBuffer(ctx,4,'pink');
 audioFX.brownBuf=makeNoiseBuffer(ctx,4,'brown');
 audioFX.whiteBuf=makeNoiseBuffer(ctx,1.5,'white');

 // 1. Ambient: Erdek sea waves (LFO-modulated lowpass pink noise)
 const sea=loopNoise(ctx,audioFX.pinkBuf,amb,'lowpass',420,.7,0);
 audioFX.seaGain=sea.gain;audioFX.seaFilt=sea.filt;
 const seaLfo=ctx.createOscillator(),seaLfoG=ctx.createGain();
 seaLfo.type='sine';seaLfo.frequency.value=.14;seaLfoG.gain.value=210;
 seaLfo.connect(seaLfoG);seaLfoG.connect(sea.filt.frequency);seaLfo.start();

 // 2. Ambient: Coastal breeze / town air
 const wind=loopNoise(ctx,audioFX.brownBuf,amb,'bandpass',220,.55,0);
 audioFX.windGain=wind.gain;audioFX.windFilt=wind.filt;

 // 3. Ambient: Quiet warm indoor room tone
 const rm=loopNoise(ctx,audioFX.brownBuf,amb,'lowpass',150,.5,0);
 audioFX.roomGain=rm.gain;

 // 4. Ambient: Underwater muffle rumble
 const uw=loopNoise(ctx,audioFX.brownBuf,amb,'lowpass',240,1.2,0);
 audioFX.underGain=uw.gain;

 // 5. Ambient: Summer night crickets (subtle AM-modulated high sine pair)
 const crOsc=ctx.createOscillator(),crFilt=ctx.createBiquadFilter(),crGain=ctx.createGain();
 crOsc.type='triangle';crOsc.frequency.value=4150;
 crFilt.type='bandpass';crFilt.frequency.value=4200;crFilt.Q.value=4;
 crGain.gain.value=0;
 crOsc.connect(crFilt);crFilt.connect(crGain);crGain.connect(amb);crOsc.start();
 audioFX.cricketGain=crGain;

 // 6. Vehicle engine: dual harmonic oscillators + sub + resonant lowpass
 const eFilt=ctx.createBiquadFilter();eFilt.type='lowpass';eFilt.frequency.value=260;eFilt.Q.value=1.4;
 const eGain=ctx.createGain();eGain.gain.value=0;
 const o1=ctx.createOscillator(),o2=ctx.createOscillator(),oSub=ctx.createOscillator();
 const g1=ctx.createGain(),g2=ctx.createGain(),gSub=ctx.createGain();
 o1.type='sawtooth';o2.type='triangle';oSub.type='sine';
 g1.gain.value=.38;g2.gain.value=.42;gSub.gain.value=.55;
 o1.connect(g1);g1.connect(eFilt);
 o2.connect(g2);g2.connect(eFilt);
 oSub.connect(gSub);gSub.connect(eFilt);
 eFilt.connect(eGain);eGain.connect(veh);
 o1.start();o2.start();oSub.start();
 audioFX.engOsc1=o1;audioFX.engOsc2=o2;audioFX.engSub=oSub;audioFX.engFilt=eFilt;audioFX.engGain=eGain;

 // 7. Vehicle tires / road hum & drift skid
 const tire=loopNoise(ctx,audioFX.pinkBuf,veh,'bandpass',320,.8,0);
 audioFX.tireGain=tire.gain;audioFX.tireFilt=tire.filt;
 const skid=loopNoise(ctx,audioFX.whiteBuf,veh,'bandpass',1350,6.5,0);
 audioFX.skidGain=skid.gain;audioFX.skidFilt=skid.filt;

 // 8. Boat water wake
 const wake=loopNoise(ctx,audioFX.pinkBuf,veh,'bandpass',620,.7,0);
 audioFX.wakeGain=wake.gain;audioFX.wakeFilt=wake.filt;

 // 9. Helicopter rotor thump (brown noise amplitude-modulated at ~12 Hz)
 const rot=loopNoise(ctx,audioFX.brownBuf,veh,'lowpass',190,1.2,0);
 const rotMod=ctx.createGain();rotMod.gain.value=.6;
 rot.gain.disconnect();rot.gain.connect(rotMod);rotMod.connect(veh);
 const rLfo=ctx.createOscillator(),rLfoG=ctx.createGain();
 rLfo.type='sine';rLfo.frequency.value=11.5;rLfoG.gain.value=.45;
 rLfo.connect(rLfoG);rLfoG.connect(rotMod.gain);rLfo.start();
 audioFX.rotorGain=rot.gain;audioFX.rotorFilt=rot.filt;audioFX.rotorLfo=rLfo;audioFX.rotorLfoGain=rLfoG;

 // 10. Distance-attenuated police patrol siren
 const sOsc=ctx.createOscillator(),sFilt=ctx.createBiquadFilter(),sGain=ctx.createGain();
 sOsc.type='triangle';sOsc.frequency.value=680;
 sFilt.type='bandpass';sFilt.frequency.value=920;sFilt.Q.value=1.8;
 sGain.gain.value=0;
 sOsc.connect(sFilt);sFilt.connect(sGain);sGain.connect(veh);sOsc.start();
 audioFX.sirenOsc=sOsc;audioFX.sirenGain=sGain;

 audioFX.ready=true;
}

// Helper: short filtered noise burst
function playNoiseBurst(dur,type,freq,q,vol,endFreq){
 if(!audioFX.ready)return;
 const ctx=audioFX.ctx,t=ctx.currentTime;
 const src=ctx.createBufferSource();src.buffer=audioFX.whiteBuf;
 src.playbackRate.value=.85+Math.random()*.3;
 const f=ctx.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(freq,t);
 if(endFreq)f.frequency.exponentialRampToValueAtTime(max(30,endFreq),t+dur);
 if(q)f.Q.value=q;
 const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);
 g.gain.linearRampToValueAtTime(vol,t+min(.012,dur*.2));
 g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 src.connect(f);f.connect(g);g.connect(audioFX.sfxBus);
 src.start(t,Math.random()*.5,dur+.02);
}

// Helper: pitched tone envelope
function playTone(type,f0,f1,dur,vol,dest){
 if(!audioFX.ready)return;
 const ctx=audioFX.ctx,t=ctx.currentTime;
 const o=ctx.createOscillator(),g=ctx.createGain();
 o.type=type;o.frequency.setValueAtTime(f0,t);
 if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(max(20,f1),t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+min(.01,dur*.18));
 g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g);g.connect(dest||audioFX.sfxBus);o.start(t);o.stop(t+dur+.02);
}

// Surface-aware footsteps (walk, run, crouch, land)
function playFootstep(speed,crouching,landing=false){
 if(!audioFX.ready)return;
 const p=actor.position;
 const indoor=room>=0;
 const pier=!indoor&&p.x< -13&&abs(p.z+63)<4;
 const road=!indoor&&!pier&&onRoad(p.x,p.z);
 const run=speed>4.5;
 const v=(landing?.22:crouching?.05:run?.16:.10)*(0.9+Math.random()*.2);
 const alt=audioFX.stepFoot++%2?1.06:.94;
 if(indoor||pier){
  // Hollow wooden floor / pier plank
  playTone('triangle',(indoor?115:98)*alt,52,.075,v*.9);
  playNoiseBurst(.055,'bandpass',(indoor?680:540)*alt,1.4,v*.55);
 }else if(road){
  // Crisp asphalt / cobblestone
  playTone('sine',125*alt,58,.055,v*.65);
  playNoiseBurst(run?.07:.055,'bandpass',(run?1450:1150)*alt,1.2,v*.85,520);
 }else{
  // Coastal sand / earth / grass
  playTone('sine',95*alt,48,.06,v*.45);
  playNoiseBurst(run?.095:.08,'bandpass',860*alt,.75,v*.9,420);
 }
 if(run||landing){
  // Subtle stride cloth/sole weight
  playNoiseBurst(.07,'lowpass',340,.7,v*.45);
 }
}

function playJump(){
 if(!audioFX.ready)return;
 playNoiseBurst(.11,'bandpass',520,.9,.08,820);
 playTone('sine',110,165,.09,.05);
}

function playRoll(){
 if(!audioFX.ready)return;
 playNoiseBurst(.22,'bandpass',460,.8,.11,220);
 playTone('triangle',105,55,.16,.07);
}

function playSplash(heavy=false){
 if(!audioFX.ready)return;
 playNoiseBurst(heavy?.42:.22,'bandpass',heavy?750:980,.7,heavy?.22:.09,320);
 if(heavy)playTone('sine',130,52,.22,.1);
}

function playCarDoor(closing=false){
 if(!audioFX.ready)return;
 const ctx=audioFX.ctx,t=ctx.currentTime;
 if(closing){
  playTone('triangle',135,44,.14,.18);
  playNoiseBurst(.09,'lowpass',480,.9,.16,140);
  setTimeout(()=>playNoiseBurst(.035,'bandpass',1900,2.5,.06),35);
 }else{
  playNoiseBurst(.04,'bandpass',2100,2.2,.08);
  setTimeout(()=>playTone('triangle',155,78,.09,.1),40);
 }
}

function playBuildingDoor(){
 if(!audioFX.ready)return;
 playNoiseBurst(.05,'bandpass',1650,2,.08);
 setTimeout(()=>{playTone('triangle',150,62,.14,.14);playNoiseBurst(.11,'lowpass',420,.8,.11)},55);
}

function playGunshot(kind){
 if(!audioFX.ready)return;
 if(kind===1){
  // Pistol: sharp crack + punch
  playTone('triangle',210,48,.11,.26);
  playNoiseBurst(.16,'bandpass',1400,.6,.32,380);
  playNoiseBurst(.05,'highpass',2600,.7,.16);
 }else if(kind===2){
  // Carbine: tight rapid punch
  playTone('sawtooth',175,52,.085,.22);
  playNoiseBurst(.12,'bandpass',1650,.8,.28,460);
  playNoiseBurst(.035,'highpass',3000,.8,.14);
 }else if(kind===3){
  // Shotgun: heavy boom + wide tail + pump rack
  playTone('triangle',135,34,.22,.36);
  playNoiseBurst(.34,'lowpass',1150,.6,.38,240);
  playNoiseBurst(.18,'bandpass',1800,.5,.22,520);
  setTimeout(()=>{if(audioFX.ready&&!paused){playNoiseBurst(.06,'bandpass',1900,2.4,.08);setTimeout(()=>playNoiseBurst(.06,'bandpass',1350,2.2,.09),90)}},230);
 }
}

function playReload(done=false){
 if(!audioFX.ready)return;
 if(!done){
  playNoiseBurst(.045,'bandpass',2200,3,.09);
  setTimeout(()=>playNoiseBurst(.05,'bandpass',1400,2.5,.07),90);
 }else{
  playNoiseBurst(.05,'bandpass',1800,2.6,.1);
  setTimeout(()=>playNoiseBurst(.055,'bandpass',2600,3,.11),80);
 }
}

function playCrash(intensity=.5){
 if(!audioFX.ready)return;
 const v=clamp(intensity,.2,1);
 playTone('sawtooth',115,34,.24,v*.26);
 playNoiseBurst(.28,'bandpass',620,.7,v*.32,180);
 playNoiseBurst(.14,'highpass',1800,1.2,v*.14);
}

function playSpray(){
 if(!audioFX.ready)return;
 playNoiseBurst(.85,'bandpass',3200,1.1,.13,2400);
}

function playShutter(){
 if(!audioFX.ready)return;
 playNoiseBurst(.035,'highpass',2800,1.4,.14);
 setTimeout(()=>playNoiseBurst(.04,'bandpass',1800,2,.11),55);
}

function playSeagull(){
 if(!audioFX.ready)return;
 const ctx=audioFX.ctx,t=ctx.currentTime;
 const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();
 o.type='sine';f.type='bandpass';f.frequency.value=1650;f.Q.value=2.5;
 const base=1450+Math.random()*380;
 o.frequency.setValueAtTime(base,t);
 o.frequency.exponentialRampToValueAtTime(base*1.28,t+.16);
 o.frequency.exponentialRampToValueAtTime(base*.76,t+.52);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.018,t+.09);
 g.gain.exponentialRampToValueAtTime(.0001,t+.56);
 o.connect(f);f.connect(g);g.connect(audioFX.ambBus);o.start(t);o.stop(t+.58);
}

function playRadioStatic(){
 if(!audioFX.ready)return;
 playNoiseBurst(.13,'bandpass',2400,1.6,.11,1600);
}

// Built-in FM Radio procedural music step (16th-note groove)
function stepRadioMusic(dt){
 if(!audioFX.ready||!ride||paused||cinema>=0)return;
 // If playing local MP3 file, skip synth radio
 if(typeof channel!=='undefined'&&channel>=0)return;
 const st=audioFX.stations[audioFX.radioIndex];
 if(!st||audioFX.radioUserOff)return;

 const stepDur=60/(st.bpm*4);
 audioFX.radioAcc+=dt;
 if(audioFX.radioAcc<stepDur)return;
 audioFX.radioAcc-=stepDur;

 const s=audioFX.radioStep++;
 const bar=Math.floor(s/16)%st.chords.length;
 const beat=s%16;
 const chord=st.chords[bar];
 const scale=st.scale;
 const ctx=audioFX.ctx,t=ctx.currentTime,bus=audioFX.radBus;

 // Soft kick on beats 0, 8 (and 10/14 depending on style)
 if(beat===0||beat===8||(st.style==='night'&&beat===4)||(st.style==='night'&&beat===12)||(st.style==='synth'&&beat===10)){
  playTone('sine',112,38,.14,.32,bus);
 }
 // Snare / rim on 4 and 12
 if(beat===4||beat===12){
  const src=ctx.createBufferSource();src.buffer=audioFX.whiteBuf;
  const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=st.style==='lofi'?1400:1900;f.Q.value=1.2;
  const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(st.style==='lofi'?.1:.16,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.11);
  src.connect(f);f.connect(g);g.connect(bus);src.start(t,Math.random()*.4,.13);
 }
 // Soft hi-hat pulse
 if(beat%2===0||(st.style==='night'&&beat%2===1)){
  const src=ctx.createBufferSource();src.buffer=audioFX.whiteBuf;
  const f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=6500;
  const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(beat%4===2?.06:.03,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+.04);
  src.connect(f);f.connect(g);g.connect(bus);src.start(t,Math.random()*.4,.05);
 }
 // Warm bassline
 if(beat===0||beat===3||beat===6||beat===8||beat===11||(st.style==='night'&&beat%2===0)){
  const root=chord[0]*.5;
  const freq=(beat===6||beat===11)?root*1.25:root;
  playTone(st.style==='night'?'sawtooth':'triangle',freq,freq,.22,.22,bus);
 }
 // Warm chord pad on beat 0 (and 8 for lofi/synth)
 if(beat===0||(beat===8&&(st.style==='lofi'||st.style==='synth'))){
  for(let note of chord){
   const o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();
   o.type=st.style==='ege'?'triangle':'sine';o.frequency.value=note;
   f.type='lowpass';f.frequency.value=st.style==='lofi'?900:1400;
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.075,t+.06);
   g.gain.exponentialRampToValueAtTime(.0001,t+stepDur*7.5);
   o.connect(f);f.connect(g);g.connect(bus);o.start(t);o.stop(t+stepDur*7.8);
  }
 }
 // Melodic motif (deterministic pleasant phrase per bar)
 const melIdx=[0,2,4,3,5,4,2,1, 2,4,6,5,4,3,2,0][((bar*5+beat)%16)];
 const playMel=(st.style==='ege'&&(beat%3===0||beat===14))||(st.style==='synth'&&(beat===2||beat===6||beat===10||beat===14))||(st.style==='lofi'&&(beat===3||beat===10||beat===15))||(st.style==='night'&&(beat%4===2));
 if(playMel){
  const n=scale[melIdx%scale.length]*(st.style==='ege'?1:2);
  playTone(st.style==='ege'?'triangle':'sine',n,n,stepDur*(st.style==='lofi'?3.2:2.1),.095,bus);
 }
}

function radioBanner(){
 const st=audioFX.stations[audioFX.radioIndex];
 return '📻 '+st.freq+' '+st.name+'   •   '+st.sub;
}

function soundUpdate(dt){
 if(!audioFX.ready)return;
 const ctx=audioFX.ctx,t=ctx.currentTime,smooth=.08;
 const muted=paused||document.hidden;
 const talking=typeof dialogue!=='undefined'&&!dialogue.paused&&!dialogue.ended&&dialogue.src;

 // Master & dialogue ducking
 audioFX.master.gain.setTargetAtTime(muted?0:.85,t,.06);
 audioFX.ambBus.gain.setTargetAtTime(talking?.42:.92,t,.12);
 audioFX.radBus.gain.setTargetAtTime(talking?.08:ride&&!audioFX.radioUserOff&&(typeof channel==='undefined'||channel<0)?.30:0,t,.1);
 if(muted)return;

 const p=here();
 const indoor=room>=0;
 const diving=swim&&p.y<-2.0;
 const nightVal=typeof nightU!=='undefined'?nightU.value:0;

 // 1. Sea waves louder near Erdek coast, pier, island, or on boat/swimming
 const coastNear=indoor?0:swim||ride?.kind==='boat'?1:clamp(1-(p.x+10)/95,.12,1);
 audioFX.seaGain.gain.setTargetAtTime(diving?.02:indoor?.018:coastNear*.14,t,.18);

 // 2. Coastal wind (rises with vehicle speed & helicopter altitude)
 const spd=ride?abs(ride.v):0;
 const altWind=ride?.kind==='heli'?clamp(p.y/40,0,1)*.12:0;
 const speedWind=clamp(spd/36,0,1)*.11;
 audioFX.windGain.gain.setTargetAtTime(diving?0:indoor?0:.04+speedWind+altWind,t,.15);
 audioFX.windFilt.frequency.setTargetAtTime(190+spd*14+(ride?.kind==='heli'?p.y*6:0),t,.15);

 // 3. Indoor quiet room tone & underwater rumble
 audioFX.roomGain.gain.setTargetAtTime(indoor?.045:0,t,.15);
 audioFX.underGain.gain.setTargetAtTime(diving?.18:0,t,.12);

 // 4. Night crickets outdoors
 if(!indoor&&!swim&&nightVal>.42){
  audioFX.cricketPhase=(audioFX.cricketPhase+dt*8.5)%TAU;
  const pulse=sin(audioFX.cricketPhase)>0&&sin(audioFX.cricketPhase*4)>0?1:0;
  audioFX.cricketGain.gain.setTargetAtTime(pulse*(nightVal-.42)*.024,t,.03);
 }else{
  audioFX.cricketGain.gain.setTargetAtTime(0,t,.08);
 }

 // 5. Occasional daytime coastal seagulls
 if(!indoor&&!swim&&nightVal<.42&&p.x<45){
  audioFX.gullTimer-=dt;
  if(audioFX.gullTimer<=0){
   audioFX.gullTimer=16+Math.random()*22;
   playSeagull();
  }
 }

 // 6. Auto-enable car radio on vehicle entry (unless user turned it off)
 if(ride&&!audioFX.lastRide){
  if(!audioFX.radioUserOff&&(typeof channel==='undefined'||channel<0)&&ride.kind!=='bike'){
   playRadioStatic();
   if(cinema<0)notify(radioBanner()+'   •   T '+say('değiştir','tune'),2.6);
  }
 }
 audioFX.lastRide=ride;

 // 7. Vehicle engine, tires, skid, wake, helicopter rotor
 const inCar=ride&&!ride.kind;
 const inMoto=ride?.kind==='moto';
 const inBike=ride?.kind==='bike';
 const inBoat=ride?.kind==='boat';
 const inHeli=ride?.kind==='heli';

 if(inCar||inMoto||inBoat){
  const throttle=!!keys.KeyW||!!keys.KeyS;
  const maxV=inMoto?32:inBoat?19:34;
  const norm=clamp(spd/maxV,0,1);
  // Simulated 4-gear RPM curve for cars/motos
  const gear=inBoat?1:norm<.24?1:norm<.52?2:norm<.78?3:4;
  const gearMin=[0,0,.20,.46,.72][gear],gearMax=[1,.28,.56,.82,1.05][gear];
  const rpm=inBoat?norm:clamp((norm-gearMin)/(gearMax-gearMin),0,1);
  const baseHz=inMoto?52+rpm*78+(throttle?10:0):inBoat?34+norm*38+(throttle?6:0):38+rpm*58+gear*5+(throttle?8:0);

  audioFX.engOsc1.frequency.setTargetAtTime(baseHz,t,smooth);
  audioFX.engOsc2.frequency.setTargetAtTime(baseHz*(inMoto?2.02:1.5),t,smooth);
  audioFX.engSub.frequency.setTargetAtTime(baseHz*.5,t,smooth);
  audioFX.engFilt.frequency.setTargetAtTime((inMoto?340:inBoat?210:250)+rpm*(inMoto?950:620)+(throttle?180:0),t,smooth);
  audioFX.engGain.gain.setTargetAtTime((inMoto?.11:inBoat?.13:.12)+(throttle?.04:0)+norm*.04,t,smooth);
 }else if(inHeli){
  // Turbine whine
  const lift=keys.KeyR?1:keys.KeyC?-.4:0;
  audioFX.engOsc1.frequency.setTargetAtTime(210+spd*2.2+lift*35,t,.12);
  audioFX.engOsc2.frequency.setTargetAtTime(420+spd*4.4+lift*70,t,.12);
  audioFX.engSub.frequency.setTargetAtTime(105,t,.12);
  audioFX.engFilt.frequency.setTargetAtTime(900,t,.12);
  audioFX.engGain.gain.setTargetAtTime(.06,t,.15);
 }else{
  audioFX.engGain.gain.setTargetAtTime(0,t,.09);
 }

 // Tire roll + drift/brake screech
 if(inCar||inMoto){
  const road=onRoad(p.x,p.z);
  audioFX.tireGain.gain.setTargetAtTime(clamp(spd/28,0,1)*(road?.075:.115),t,.08);
  audioFX.tireFilt.frequency.setTargetAtTime(road?280+spd*18:190+spd*12,t,.08);
  const skidding=inCar&&(keys.Space||abs(ride.yawSpeed||0)>1.15)&&spd>5.5;
  audioFX.skidGain.gain.setTargetAtTime(skidding?clamp((spd-5)/16,.05,.16):0,t,.05);
  audioFX.skidFilt.frequency.setTargetAtTime(1250+clamp(spd*18,0,500),t,.05);
 }else if(inBike){
  audioFX.tireGain.gain.setTargetAtTime(clamp(spd/10,0,1)*.045,t,.08);
  audioFX.tireFilt.frequency.setTargetAtTime(520+spd*35,t,.08);
  audioFX.skidGain.gain.setTargetAtTime(0,t,.05);
  // Bicycle freewheel ticks when coasting
  if(spd>.8&&!keys.KeyW){
   audioFX.bikeTickDist+=spd*dt;
   if(audioFX.bikeTickDist>.42){audioFX.bikeTickDist=0;playNoiseBurst(.018,'highpass',3400,2,.035)}
  }
 }else{
  audioFX.tireGain.gain.setTargetAtTime(0,t,.08);
  audioFX.skidGain.gain.setTargetAtTime(0,t,.05);
 }

 // Boat water wake
 if(inBoat){
  audioFX.wakeGain.gain.setTargetAtTime(.03+clamp(spd/16,0,1)*.16,t,.1);
  audioFX.wakeFilt.frequency.setTargetAtTime(420+spd*48,t,.1);
 }else{
  audioFX.wakeGain.gain.setTargetAtTime(0,t,.1);
 }

 // Helicopter rotor blades
 if(inHeli){
  const lift=keys.KeyR?1.8:keys.KeyC?-1:0;
  audioFX.rotorLfo.frequency.setTargetAtTime(11.5+spd*.08+lift,t,.12);
  audioFX.rotorGain.gain.setTargetAtTime(.24,t,.15);
 }else{
  audioFX.rotorGain.gain.setTargetAtTime(0,t,.12);
 }

 // 8. Footsteps, jumping/landing, and swimming foley
 if(!ride&&!board&&cinema<0){
  if(swim){
   if(!audioFX.wasSwim)playSplash(true);
   const movingWater=!!(keys.KeyW||keys.KeyS||keys.KeyA||keys.KeyD);
   audioFX.swimTick+=dt*(movingWater?1.8:.45);
   if(audioFX.swimTick>=1){audioFX.swimTick=0;playSplash(false)}
  }else if(roll<=0){
   const inAir=actor.position.y>.04;
   if(audioFX.wasAir&&!inAir)playFootstep(walkSpeed,duck>.5,true);
   audioFX.wasAir=inAir;
   if(!inAir&&walkSpeed>.35){
    audioFX.stepDist+=walkSpeed*dt;
    const stride=duck>.5?.85:walkSpeed>4.5?1.62:1.24;
    if(audioFX.stepDist>=stride){
     audioFX.stepDist=0;
     playFootstep(walkSpeed,duck>.5,false);
    }
   }else if(!inAir){
    audioFX.stepDist=0;
   }
  }
  audioFX.wasSwim=swim;
 }else{
  audioFX.wasAir=false;audioFX.wasSwim=false;audioFX.stepDist=0;
 }

 // 9. Distance-attenuated police patrol siren
 if(typeof heat!=='undefined'&&heat>0&&room<0&&typeof patrol!=='undefined'&&patrol.root.visible){
  const pd=dist(p,patrol.root.position);
  const prox=clamp(1-pd/72,0,1);
  audioFX.sirenPhase=(audioFX.sirenPhase+dt*2.4)%TAU;
  const wail=640+280*(.5+.5*sin(audioFX.sirenPhase));
  audioFX.sirenOsc.frequency.setTargetAtTime(wail,t,.04);
  audioFX.sirenGain.gain.setTargetAtTime(prox*prox*.075,t,.08);
 }else if(audioFX.sirenGain){
  audioFX.sirenGain.gain.setTargetAtTime(0,t,.1);
 }

 // 10. Built-in FM Radio music sequencer
 stepRadioMusic(dt);
}
addEventListener('pointerdown',()=>{if(typeof audioOn==='function')audioOn()},{passive:true});

