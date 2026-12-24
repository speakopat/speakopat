(function(){
 'use strict';
 const roomKey=pin=>window.V3_MODE+'_'+pin;
 // The SDK lives in the parent realm and requires objects with that realm's prototype.
 // Keep SDK sentinel values (timestamps, references) intact.
 function sdkValue(value){
   if(Array.isArray(value))return parent.Array.from(value,sdkValue);
   if(!value||typeof value!=='object')return value;
   const proto=Object.getPrototypeOf(value);
   if(proto!==Object.prototype&&proto!==parent.Object.prototype&&proto!==null)return value;
   return parent.Object.fromEntries(Object.entries(value).map(([key,entry])=>[key,sdkValue(entry)]));
 }
 const wrapped=new WeakMap();
 function networkSdk(fb){
   if(!fb)return fb;
   if(wrapped.has(fb))return wrapped.get(fb);
   const result={...fb,
     setDoc:(reference,value,...rest)=>fb.setDoc(reference,sdkValue(value),...rest),
     updateDoc:(reference,value,...rest)=>fb.updateDoc(reference,sdkValue(value),...rest),
     writeBatch(db){
       const native=fb.writeBatch(db);
       return {
         set:(reference,value,...rest)=>native.set(reference,sdkValue(value),...rest),
         update:(reference,value,...rest)=>native.update(reference,sdkValue(value),...rest),
         delete:reference=>native.delete(reference),
         commit:()=>native.commit()
       };
     }
   };
   wrapped.set(fb,result);
   return result;
 }

 let checkedUid='',profile=null,checked=false,epoch=0;
 function ctx(){
   if(parent===window)return {};
   let context;try{context=parent.DOGA_CTX?.()||{};}catch{return {};}
   const uid=context.me?.uid||'';
   if(uid!==checkedUid){
     checkedUid=uid;profile=null;checked=false;
     const token=++epoch;
     if(uid&&context.fb){
       const f=context.fb;
       f.getDoc(f.doc(f.db,'schoolProfiles',uid)).then(snapshot=>{
         if(token!==epoch)return;
         const data=snapshot.data();profile=data?.approved&&['teacher','student'].includes(data.role)?data:null;
       }).catch(()=>{}).finally(()=>{if(token===epoch)checked=true;});
     }
   }
   return {...context,fb:networkSdk(context.fb),checked,sid:profile?.schoolId,name:profile?.name||context.name};
 }

 const checkpointMode=()=>['sprint','shots','clash','relay'].includes(window.V3_MODE);
 const enrollment=new Set();
 const lessonRef=(f,sid,p)=>f.doc(f.db,'verse3dSchools',sid,'lessonRooms',roomKey(p));
 const identity=(ref,uid)=>ref.path+'|'+uid;
 async function createMatch(f,me,sid,p,native,data){
  if(!checkpointMode()){await f.setDoc(native,data);return;}
  const ref=lessonRef(f,sid,p),batch=f.writeBatch(f.db);
  batch.set(native,data);
  batch.set(ref,{host:me.uid,phase:'ready',seq:0,gains:[],changedAt:f.serverTimestamp()});
  batch.set(f.doc(ref,'players',me.uid),{uid:me.uid});
  await batch.commit();
  enrollment.add(identity(ref,me.uid));
  window.V3.attachCheckpointRoom(f,ref,me.uid,me.uid);
 }
 async function joinMatch(f,me,sid,p,native,memberWrite){
  if(!checkpointMode())return memberWrite(null);
  const ref=lessonRef(f,sid,p),key=identity(ref,me.uid);
  if(enrollment.has(key))return memberWrite(null);
  const snapshot=await f.getDoc(native);
  if(!snapshot.exists())throw Error('Oda bulunamadı.');
  const host=snapshot.data().host;
  const batch=f.writeBatch(f.db);
  memberWrite(batch);
  batch.set(f.doc(ref,'players',me.uid),{uid:me.uid});
  await batch.commit();
  enrollment.add(key);
  window.V3.attachCheckpointRoom(f,ref,me.uid,host);
 }
 function transport(){
  const {fb:f,me,sid}=ctx();if(!f||!me||!sid)throw Error('Önce giriş yap.');
  const own=x=>JSON.parse(JSON.stringify(x)); // iframe'in nesnelerini Firestore kabul etmez, burada kopyalanır
  const room=p=>f.doc(f.db,'verse3dSchools',sid,'raceRooms',roomKey(p)),player=(p,u)=>f.doc(f.db,'verse3dSchools',sid,'raceRooms',roomKey(p),'players',u);
  return {
   uid:me.uid,
   async create(p,r){if((await f.getDoc(room(p))).exists())throw Object.assign(Error('taken'),{code:'taken'});await createMatch(f,me,sid,p,room(p),{...own(r),createdAt:f.serverTimestamp()});},
   async get(p){const s=await f.getDoc(room(p));return s.exists()?s.data():null;},
   patch:(p,x)=>f.updateDoc(room(p),own(x)),
   watchRoom:(p,cb,err)=>f.onSnapshot(room(p),s=>{if(s.exists())cb(s.data());else if(!s.metadata.fromCache)cb(null);},err),
   setPlayer:(p,u,x)=>joinMatch(f,me,sid,p,room(p),batch=>batch?batch.set(player(p,u),own(x)):f.setDoc(player(p,u),own(x))),
   watchPlayers:(p,cb,err)=>f.onSnapshot(f.collection(f.db,'verse3dSchools',sid,'raceRooms',roomKey(p),'players'),s=>cb(s.docs.map(d=>({uid:d.id,...d.data()}))),err),
   removePlayer:(p,u)=>f.deleteDoc(player(p,u)),
   async close(p,ids){await Promise.all(own(ids).map(u=>f.deleteDoc(player(p,u))));await f.deleteDoc(room(p));}
  };
 }
 function board(){
  const {fb:f,me,sid}=ctx();if(!f||!me||!sid)throw Error('Önce giriş yap.');
  const own=x=>JSON.parse(JSON.stringify(x)),row=u=>f.doc(f.db,'verse3dSchools',sid,'raceScores',u),duel=i=>f.doc(f.db,'verse3dSchools',sid,'raceDuels',i),col=n=>f.collection(f.db,'verse3dSchools',sid,n);
  const rows=(s,k)=>s.docs.map(d=>({...d.data(),createdAt:null,[k]:d.id}));
  return {
   uid:me.uid,
   async mine(){const s=await f.getDoc(row(me.uid));if(!s.exists())return null;const d=s.data();return {name:d.name,char:d.char,best:d.best};},
   save:r=>f.setDoc(row(me.uid),{...own(r),createdAt:f.serverTimestamp()}),
   top:async()=>rows(await f.getDocs(f.query(col('raceScores'),f.orderBy('best','desc'),f.limit(100))),'uid'),
   duels:async()=>(await Promise.all(['to','from'].map(k=>f.getDocs(f.query(col('raceDuels'),f.where(k,'==',me.uid)))))).flatMap(s=>rows(s,'id')),
   send:(i,d)=>f.setDoc(duel(i),{...own(d),createdAt:f.serverTimestamp()}),
   win:(i,score)=>f.updateDoc(duel(i),{state:'won',score}),
   drop:i=>f.deleteDoc(duel(i))
  };
 }
 // Kafa Topu: iki cihaz birbirini buradan bulur, maç doğrudan aralarında oynanır.
 function signal(){
  const {fb:f,me,sid}=ctx();if(!f||!me||!sid)throw Error('Önce giriş yap.');
  const own=x=>JSON.parse(JSON.stringify(x)),room=p=>f.doc(f.db,'verse3dSchools',sid,'kafaRooms',roomKey(p)),peer=(p,u)=>f.doc(f.db,'verse3dSchools',sid,'kafaRooms',roomKey(p),'peers',u),taken=()=>Object.assign(Error('taken'),{code:'taken'});
  return {
   uid:me.uid,
   async create(p,r){let s;try{s=await f.getDoc(room(p));}catch(e){throw e.code==='permission-denied'?taken():e;}if(s.exists())throw taken();await createMatch(f,me,sid,p,room(p),{...own(r),host:me.uid,createdAt:f.serverTimestamp()});},
   async get(p){try{const s=await f.getDoc(room(p));return s.exists()?s.data():null;}catch(e){if(e.code==='permission-denied')return null;throw e;}},
   answer:(p,r)=>joinMatch(f,me,sid,p,room(p),batch=>{const data={...own(r),guest:me.uid};return batch?batch.update(room(p),data):f.updateDoc(room(p),data);}),
   watch:(p,cb)=>f.onSnapshot(room(p),s=>cb(s.exists()?s.data():null),()=>{}),
   remove:p=>f.deleteDoc(room(p)),
   // takım maçı: her misafirin ayrı el sıkışma belgesi
   peers:{
    join:(p,d)=>joinMatch(f,me,sid,p,room(p),batch=>batch?batch.set(peer(p,me.uid),own(d)):f.setDoc(peer(p,me.uid),own(d))),
    answer:(p,u,answer)=>f.updateDoc(peer(p,u),{answer}),
    drop:(p,u)=>f.deleteDoc(peer(p,u)),
    mine:(p,cb)=>f.onSnapshot(peer(p,me.uid),s=>cb(s.exists()?s.data():null),()=>{}),
    watch:(p,cb)=>f.onSnapshot(f.collection(f.db,'verse3dSchools',sid,'kafaRooms',roomKey(p),'peers'),s=>cb(s.docs.map(d=>({uid:d.id,...d.data()}))),()=>{})
   }
  };
 }
 window.VERSE_3D_NET={
  state:()=>{const c=ctx();return c.me&&c.fb&&c.sid?'ok':c.authReady&&(!c.me||c.checked)?'login':'wait';},
  name:()=>ctx().name||'',login:()=>{if(parent!==window)parent.location.hash='account';},transport,board,signal
 };
})();
