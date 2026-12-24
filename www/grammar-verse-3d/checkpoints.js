(function(){
  'use strict';
  const V=window.V3;
  const mode=window.V3_MODE;
  const automatic=['sprint','shots','clash','relay'].includes(mode);
  const first=5000,between=20000,questionMs=22000;
  let active=false,online=false,activeSince=0,lastFrame=0,opened=null,localSeq=0,next=first;
  let room=null,stops=[],peers=[],responses=[],current=null,inFlight=false,ended=-1,lastReward=0,pausedMs=0,pauseStamp=0;
  let mounted=false;
  const ms=stamp=>stamp?.toMillis?.()||0;
  const serverNow=()=>Date.now();
  const enabled=()=>active&&performance.now()-lastFrame<450;
  function closeDisplay(){
    if(!opened)return;
    opened=null;
    V.hideCheckpoint();
  }
  function resetLocal(){
    activeSince=0;next=first;closeDisplay();
  }
  function startDisplay(seq,deadline,submit){
    opened={seq,deadline};
    V.showCheckpoint(seq,deadline,submit);
  }
  function localQuestion(){
    if(opened||!enabled())return;
    const seq=++localSeq;
    startDisplay(seq,serverNow()+questionMs,result=>{
      if(opened?.seq!==seq)return;
      if(result.correct)V.reward?.(result);
      closeDisplay();activeSince=performance.now();next=between;
    });
  }
  function resetRoom(){
    for(const stop of stops)stop?.();
    stops=[];room=null;peers=[];responses=[];current=null;ended=-1;lastReward=0;pausedMs=0;pauseStamp=0;inFlight=false;
    closeDisplay();
  }
  function watchRoom(f,doc,uid,host){
    if(!automatic)return;
    if(room?.path===doc.path)return;
    resetRoom();
    const ref=room={path:doc.path,f,doc,uid,host,openedFor:null};
    stops.push(f.onSnapshot(doc,{includeMetadataChanges:true},snapshot=>{
      if(ref!==room||snapshot.metadata.hasPendingWrites||!snapshot.exists())return;
      current=snapshot.data();readRemote();
    }));
    if(host===uid)stops.push(f.onSnapshot(f.collection(doc,'players'),snap=>{
      if(ref===room)peers=snap.docs.map(d=>d.id);
    }));
  }
  function readRemote(){
    const ref=room,record=current;
    if(!ref||!record)return;
    if(record.phase==='question'){
      const start=ms(record.changedAt);
      if(!start)return;
      if(serverNow()>=start+questionMs){if(opened){ended=opened.seq;closeDisplay();}return;}
      if(pauseStamp!==start)pauseStamp=start;
      if(ref.host===ref.uid&&ref.openedFor!==record.seq){
        ref.responseOff?.();ref.openedFor=record.seq;responses=[];
        ref.responseOff=ref.f.onSnapshot(ref.f.query(ref.f.collection(ref.doc,'answers'),ref.f.where('seq','==',record.seq)),snap=>{
          if(ref===room)responses=snap.docs.map(d=>({uid:d.id.split('_').slice(0,-1).join('_'),...d.data()}));
        });
        stops.push(ref.responseOff);
      }
      if(online&&enabled()&&ended!==record.seq&&opened?.seq!==record.seq){
        const seq=record.seq;
        startDisplay(seq,start+questionMs,async result=>{
          if(room!==ref||current?.seq!==seq||current?.phase!=='question')return;
          const slot=V.playerSlot?.()??0;
          try{
            await ref.f.setDoc(ref.f.doc(ref.doc,'answers',ref.uid+'_'+seq),{
              uid:ref.uid,seq,pick:result.choice,slot,speaking:result.speaking===true
            });
            V.waitCheckpoint();
          }catch{V.waitCheckpoint('Cevap gönderilemedi. Süre dolunca maç devam edecek.');}
        });
      }
    }else{
      if(pauseStamp){
        pausedMs+=Math.max(0,Math.min(questionMs,ms(record.changedAt)-pauseStamp));
        pauseStamp=0;
      }
      if(opened)ended=opened.seq;
      closeDisplay();
      if(record.seq>lastReward&&Array.isArray(record.gains)){
        lastReward=record.seq;
        const own=record.gains.find(gain=>gain.uid===ref.uid);
        if(mode==='sprint'&&own)V.reward?.({streak:own.streak,speaking:own.speaking});
        else if(ref.host===ref.uid&&mode!=='sprint')for(const gain of record.gains)V.reward?.(gain);
      }
    }
  }
  async function change(op){
    const ref=room;
    if(!ref||inFlight)return;
    inFlight=true;
    try{await op(ref);}
    catch{}
    finally{if(ref===room)inFlight=false;}
  }
  function openRemote(){
    return change(async ref=>{
      const seq=(current?.seq||0)+1;
      await ref.f.updateDoc(ref.doc,{phase:'question',seq,changedAt:ref.f.serverTimestamp()});
    });
  }
  function finishRemote(){
    return change(async ref=>{
      const seq=current.seq;
      const rewarded=new Set();
      const gains=responses.filter(x=>x.seq===seq&&peers.includes(x.uid)).filter(x=>{
        if(!Number.isInteger(x.slot)||x.slot<0||x.slot>23)return false;
        const team=mode==='relay'?(V.teamForSlot?.(x.slot)??-1):0;
        if(team<0||x.pick!==V.checkpointQuestion(seq,team).slot)return false;
        const key=mode==='relay'?team:x.slot;
        if(rewarded.has(key))return false;
        rewarded.add(key);return true;
      }).map(x=>({uid:x.uid,slot:x.slot,speaking:x.speaking===true,streak:1+(current.gains?.find(gain=>gain.uid===x.uid)?.streak||0)}));
      await ref.f.updateDoc(ref.doc,{phase:'ready',changedAt:ref.f.serverTimestamp(),gains});
    });
  }
  function refresh(){
    if(!automatic)return;
    const now=performance.now();
    if(online&&room&&current){
      readRemote();
      if(room.host!==room.uid)return;
      if(current.phase==='question'){
        if(serverNow()>=ms(current.changedAt)+questionMs||peers.length>=2&&peers.every(uid=>responses.some(x=>x.uid===uid)))finishRemote();
      }else if(enabled()&&peers.length>=2&&activeSince&&now-activeSince>=(current.seq?between:first)){
        const since=ms(current.changedAt);
        if(!current.seq||serverNow()-since>=between)openRemote();
      }
      return;
    }
    if(online)return;
    if(opened&&serverNow()>=opened.deadline){closeDisplay();activeSince=now;next=between;return;}
    if(enabled()&&!opened&&activeSince&&now-activeSince>=next)localQuestion();
  }
  V.attachCheckpointRoom=watchRoom;
  V.frame=(playing,isOnline)=>{
    if(!automatic)return false;
    online=isOnline;
    lastFrame=performance.now();
    if(!playing){
      if(active){active=false;resetLocal();}
      return false;
    }
    if(!active){active=true;activeSince=lastFrame;}
    if(online){
      const stamp=ms(current?.changedAt);
      return current?.phase==='question'&&stamp>0&&serverNow()<stamp+questionMs+4500;
    }
    return Boolean(opened);
  };
  V.raceClock=now=>online?now-pausedMs-(pauseStamp?Math.max(0,Math.min(questionMs,serverNow()-pauseStamp)):0):now;
  V.openCheckpoint=()=>{if(!online&&enabled()){localQuestion();return true;}return false;};
  function start(){if(!mounted){mounted=true;setInterval(refresh,200);}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
