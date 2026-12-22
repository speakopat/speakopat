'use strict';
const {onRequest}=require('firebase-functions/v2/https');
const {defineSecret}=require('firebase-functions/params');
const {initializeApp}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getFirestore}=require('firebase-admin/firestore');
const {validate,callProvider}=require('./translation');
initializeApp();
const deepl=defineSecret('DEEPL_API_KEY'),google=defineSecret('GOOGLE_TRANSLATE_API_KEY');
const origins=new Set(['https://speakopat.com','https://www.speakopat.com','https://speakopat.github.io','https://localhost','http://localhost']);
exports.translate=onRequest({region:'europe-west1',secrets:[deepl,google],maxInstances:3,timeoutSeconds:30},async(req,res)=>{
 const origin=req.get('Origin');if(!origins.has(origin))return res.status(403).end();
 res.set('Access-Control-Allow-Origin',origin);res.set('Vary','Origin');res.set('Access-Control-Allow-Headers','Authorization, Content-Type');res.set('Access-Control-Allow-Methods','POST, OPTIONS');
 if(req.method==='OPTIONS')return res.status(204).end();
 if(req.method!=='POST')return res.status(405).end();
 const auth=req.get('Authorization')||'';let uid;
 try{if(!auth.startsWith('Bearer '))throw Error();uid=(await getAuth().verifyIdToken(auth.slice(7))).uid;}catch{return res.status(401).json({error:'Sign in required'});}
 if(!validate(req.body))return res.status(400).json({error:'Invalid request'});
 const db=getFirestore();
 try{
  const [school,legacy]=await Promise.all([db.doc('schoolProfiles/'+uid).get(),db.doc('users/'+uid).get()]);
  if(school.data()?.approved!==true&&legacy.data()?.approved!==true)return res.status(403).json({error:'Approval required'});
  const now=Date.now(),day=new Date(now).toISOString().slice(0,10),minute=Math.floor(now/60000);
  const user=db.doc('translationUsage/'+day+'_'+uid),global=db.doc('translationUsage/'+day+'_global');
  const allowed=await db.runTransaction(async tx=>{
   const [u,g]=await Promise.all([tx.get(user),tx.get(global)]),a=u.data()||{},b=g.data()||{};
   const chars=req.body.text.length,count=a.minute===minute?(a.count||0):0;
   if(count>=12||(a.chars||0)+chars>20000||(b.chars||0)+chars>100000)return false;
   tx.set(user,{minute,count:count+1,chars:(a.chars||0)+chars});tx.set(global,{chars:(b.chars||0)+chars});return true;
  });
  if(!allowed)return res.status(429).json({error:'Daily or minute limit reached'});
  const translation=await callProvider(req.body,{deepl:deepl.value(),google:google.value()});
  return res.json({translation});
 }catch{return res.status(503).json({error:'Translation unavailable'});}
});