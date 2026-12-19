// Run with FIRESTORE_EMULATOR_JAR pointing to the official emulator JAR and Java 21+.
const {spawn}=require('node:child_process'),net=require('node:net'),path=require('node:path'),assert=require('node:assert/strict');
const jar=process.env.FIRESTORE_EMULATOR_JAR;if(!jar)throw Error('Set FIRESTORE_EMULATOR_JAR');
const project='demo-spk',sleep=n=>new Promise(r=>setTimeout(r,n));
(async()=>{
 const port=await new Promise(r=>{const s=net.createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>r(p));});});
 const proc=spawn('java',['-jar',jar,'--host','127.0.0.1','--port',String(port),'--project_id',project,'--rules',path.resolve('firestore.rules')],{windowsHide:true,stdio:['ignore','pipe','pipe']});
 let logs='';for(const s of [proc.stdout,proc.stderr])s.on('data',d=>logs=(logs+d).slice(-12000));
 const base='http://127.0.0.1:'+port+'/v1/projects/'+project+'/databases/(default)/documents/';
 const token=uid=>{const now=Math.floor(Date.now()/1000),enc=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
  return enc({alg:'none',typ:'JWT'})+'.'+enc({iss:'https://securetoken.google.com/'+project,aud:project,sub:uid,user_id:uid,iat:now,exp:now+3600,auth_time:now,firebase:{sign_in_provider:'password',identities:{}}})+'.';};
 const val=v=>typeof v==='string'?{stringValue:v}:typeof v==='boolean'?{booleanValue:v}:typeof v==='number'?{integerValue:String(v)}:v===null?{nullValue:null}:Array.isArray(v)?{arrayValue:{values:v.map(val)}}:{mapValue:{fields:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,val(x)]))}};
 async function req(method,p,data,who='owner'){
  const headers={'Content-Type':'application/json'};if(who)headers.Authorization='Bearer '+(who==='owner'?'owner':token(who));
  const res=await fetch(base+p,{method,headers,...(data?{body:JSON.stringify({fields:Object.fromEntries(Object.entries(data).map(([k,v])=>[k,val(v)]))})}:{})});
  const body=await res.text();return {status:res.status,body};
 }
 const ok=async(m,p,d,u)=>{const r=await req(m,p,d,u);assert.ok(r.status>=200&&r.status<300,m+' '+p+' '+r.status+' '+r.body);};
 const no=async(m,p,d,u)=>{const r=await req(m,p,d,u);assert.equal(r.status,403,m+' '+p+' '+r.status+' '+r.body);};
 try{
  let ready=false;for(let i=0;i<180;i++){if(proc.exitCode!==null)throw Error(logs);try{await fetch(base+'classes/9A');ready=true;break;}catch{}await sleep(500);}
  if(!ready)throw Error('Emulator startup timed out '+logs);
  await ok('PATCH','admins/teacher',{});await ok('PATCH','classes/9A',{code:'ABC123'});await ok('PATCH','classes/C123456789ABC',{code:'NEW123'});
  const student={name:'Ada',cls:'9A',joinCode:'ABC123',role:'student',approved:false,muted:false,xpTotal:0,weekXP:0};
  await ok('PATCH','users/ada',student,'ada');
  await no('PATCH','users/ada',{...student,approved:true},'ada');
  await ok('PATCH','users/ada',{...student,approved:true},'teacher');
  await ok('PATCH','users/ada',{...student,approved:true,avatar:'preset:fox'},'ada');
  await no('PATCH','users/ada',{...student,approved:true,avatar:'data:image/svg+xml;base64,AAAA'},'ada');
  await ok('PATCH','users/new',{...student,name:'New',cls:'C123456789ABC',joinCode:'NEW123'},'new');
  await ok('PATCH','classDirectory/C123456789ABC',{name:'12/A'},'teacher');await ok('GET','classDirectory/C123456789ABC',null,null);
  await no('PATCH','classBoards/9A',{board:{}},'ada');
  await ok('PATCH','families/parent',{cls:'9A',studentId:'ada',studentName:'Ada'},'teacher');
  await ok('PATCH','familyReports/parent',{points:2},'teacher');await ok('GET','familyReports/parent',null,'parent');
  await no('GET','familyReports/parent',null,'ada');await no('PATCH','familyReports/parent',{points:900},'parent');
  await ok('PATCH','classStories/9A/posts/p1',{text:'Hello'},'teacher');await ok('GET','classStories/9A/posts/p1',null,'parent');
  await no('GET','classStories/other/posts/p1',null,'parent');
  await ok('PATCH','familyThreads/parent/messages/m1',{text:'Hello',teacher:false},'parent');
  await no('PATCH','familyThreads/parent/messages/m2',{text:'Hello',teacher:true},'parent');
  await ok('PATCH','games/123456',{classes:['9A'],phase:'q',qi:0},'teacher');
  await ok('PATCH','games/123456/players/ada',{name:'Ada',cls:'9A',score:0,avatar:'preset:fox'},'ada');
  await ok('PATCH','games/123456/answers/ada_0',{uid:'ada',qi:0,a:1,card:'attack'},'ada');
  await no('PATCH','games/123456/players/ada',{name:'Ada',cls:'9A',score:999},'ada');
  console.log('Firestore rules smoke passed');
 }finally{proc.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
