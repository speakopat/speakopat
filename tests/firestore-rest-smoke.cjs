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
 const val=v=>v instanceof Uint8Array?{bytesValue:Buffer.from(v).toString('base64')}:typeof v==='string'?{stringValue:v}:typeof v==='boolean'?{booleanValue:v}:typeof v==='number'?{integerValue:String(v)}:v===null?{nullValue:null}:Array.isArray(v)?{arrayValue:{values:v.map(val)}}:{mapValue:{fields:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,val(x)]))}};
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
  // Yöneticinin PDF'leri: yalnızca kendi alanı
  const pdf={name:'a.pdf',size:3,parts:1,at:1,ready:false},pf='privateFiles/teacher/files/f1';
  await ok('PATCH',pf,pdf,'teacher');await ok('PATCH',pf+'/parts/0',{d:new Uint8Array([1,2,3])},'teacher');await ok('GET',pf+'/parts/0',null,'teacher');
  await no('GET',pf,null,'ada');await no('GET',pf+'/parts/0',null,'ada');await no('PATCH',pf+'/parts/0',{d:new Uint8Array([9])},'ada');await no('PATCH','privateFiles/ada/files/f1',pdf,'ada');await no('PATCH','privateFiles/other/files/f1',pdf,'teacher');
  await no('PATCH',pf+'/parts/1',{d:'metin'},'teacher');await no('PATCH',pf,{...pdf,size:900000000},'teacher');
  await ok('PATCH','classJoinCodes/ABC123',{classId:'9A'},'teacher');
  await ok('GET','classJoinCodes/ABC123',null,'ada');
  await no('GET','classJoinCodes/ABC123',null,null);
  await no('PATCH','classJoinCodes/ABC123',{classId:'other'},'ada');
  await no('PATCH','classJoinCodes/DEF123',{classId:'9A'},'teacher');
  await ok('PATCH','users/ada',student,'ada');
  await no('PATCH','users/ada',{...student,approved:true},'ada');
  await ok('PATCH','users/ada',{...student,approved:true},'teacher');
  await ok('PATCH','users/ada',{...student,approved:true,avatar:'preset:fox'},'ada');
  await no('PATCH','users/ada',{...student,approved:true,avatar:'data:image/svg+xml;base64,AAAA'},'ada');
  await ok('PATCH','users/new',{...student,name:'New',cls:'C123456789ABC',joinCode:'NEW123'},'new');
  await ok('PATCH','classDirectory/C123456789ABC',{name:'12/A'},'teacher');await ok('GET','classDirectory/C123456789ABC',null,null);
  await no('PATCH','classBoards/9A',{board:{}},'ada');
  const prg=(cls,n=1,x={})=>({cls,topics:Array.from({length:n},(_,i)=>'t'+i),miss:[],updatedAt:'__TIME__',...x});
  await commit('ada',[['progress/ada',prg('9A')]]);await commit('ada',[['progress/ada',prg('9A',61)]],false);await commit('ada',[['progress/ada',prg('10A')]],false);
  await commit('ada',[['progress/ada',prg('9A',1,{extra:1})]],false);await commit('ada',[['progress/other',prg('9A')]],false);
  await ok('GET','progress/ada',null,'ada');await ok('GET','progress/ada',null,'teacher');await no('GET','progress/ada',null,'new');await no('GET','progress/ada',null,null);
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

  async function commit(who,records,expect=true){
   const writes=records.map(([p,d])=>{
    const times=Object.entries(d).filter(([k,v])=>v==='__TIME__').map(([k])=>k);
    if(d.createdAt===true)times.push('createdAt');
    return {update:{name:'projects/'+project+'/databases/(default)/documents/'+p,fields:Object.fromEntries(Object.entries(d).filter(([k,v])=>!times.includes(k)).map(([k,v])=>[k,val(v)]))},...(times.length?{updateTransforms:times.map(fieldPath=>({fieldPath,setToServerValue:'REQUEST_TIME'}))}:{})};
   });
   const res=await fetch(base.replace('/documents/','/documents:commit'),{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token(who)},body:JSON.stringify({writes})});
   const body=await res.text();assert.equal(res.ok,expect,'commit '+who+' '+res.status+' '+body);
  }
  // Hesap silme: öğrenci sınıftayken mesajını gizleyemez, çıkınca yalnızca kendi kayıtlarını siler
  {const st={...student,name:'Sil',approved:true},del=(p,u)=>ok('DELETE',p,null,u),noDel=(p,u)=>no('DELETE',p,null,u);
   await ok('PATCH','users/sil',st);await ok('PATCH','users/baska',st);
   await ok('PATCH','classes/9A/messages/a',{uid:'sil',text:'x',hidden:false});await ok('PATCH','classes/9A/messages/b',{uid:'baska',text:'y',hidden:false});
   await ok('PATCH','dms/sil',{name:'Sil'});await ok('PATCH','dms/sil/messages/a',{uid:'teacher',text:'x'});await ok('PATCH','reports/r1',{by:'sil'});await ok('PATCH','reports/r2',{by:'baska'});
   await commit('teacher',[['games/200001',{classes:['9A'],phase:'q',qi:0,createdAt:true}]]);await ok('PATCH','games/200002',{classes:['9A'],phase:'end',qi:0});
   for(const g of ['200001','200002'])for(const u of ['sil','baska']){await ok('PATCH','games/'+g+'/players/'+u,{name:u});await ok('PATCH','games/'+g+'/answers/'+u+'_0',{uid:u,qi:0});}
   await noDel('games/200001/players/sil','sil');await noDel('games/200001/answers/sil_0','sil');await noDel('games/200002/players/baska','sil');await noDel('games/200002/answers/baska_0','sil');
   await del('games/200002/players/sil','sil');await del('games/200002/answers/sil_0','sil');
   await noDel('classes/9A/messages/a','sil');await noDel('dms/sil/messages/a','sil');await noDel('reports/r1','sil');
   const ap='users/sil?updateMask.fieldPaths=approved';await no('PATCH',ap,{approved:false},'baska');await ok('PATCH',ap,{approved:false},'sil');await no('PATCH',ap,{approved:true},'sil');
   await noDel('classes/9A/messages/b','sil');await noDel('reports/r2','sil');await noDel('dms/sil/messages/a','baska');await noDel('users/baska','sil');
   const pr={blocked:['baska'],terms:'2026-12-24'};await ok('PATCH','accountPrefs/sil',pr,'sil');await ok('GET','accountPrefs/sil',null,'sil');await no('GET','accountPrefs/sil',null,'baska');await no('GET','accountPrefs/sil',null,'teacher');await no('GET','accountPrefs',null,'sil');
   await no('PATCH','accountPrefs/sil',pr,'baska');await no('PATCH','accountPrefs/sil',{...pr,x:1},'sil');await no('PATCH','accountPrefs/sil',{...pr,blocked:Array(201).fill('u')},'sil');await noDel('accountPrefs/sil','baska');await del('accountPrefs/sil','sil');
   const td={data:'{"version":1}',updatedAt:'__TIME__'};await commit('sil',[['todoLists/sil',td]]);await ok('GET','todoLists/sil',null,'sil');for(const u of ['baska','teacher',null])await no('GET','todoLists/sil',null,u);await no('GET','todoLists',null,'sil');
   await commit('baska',[['todoLists/sil',td]],false);await commit('teacher',[['todoLists/sil',td]],false);await commit('sil',[['todoLists/sil',{...td,x:1}]],false);await commit('sil',[['todoLists/sil',{...td,data:'x'.repeat(950001)}]],false);await noDel('todoLists/sil','teacher');await del('todoLists/sil','sil');
   for(const p of ['classes/9A/messages/a','dms/sil/messages/a','dms/sil','reports/r1','progress/sil','schoolEnrollments/sil','users/sil'])await del(p,'sil');
   await ok('PATCH','families/evli',{cls:'9A'});await ok('PATCH','familyThreads/evli/messages/a',{text:'x',teacher:true});await ok('PATCH','familyReports/evli',{points:1});
   await noDel('familyThreads/evli/messages/a','evli');await noDel('families/evli','sil');await noDel('familyReports/evli','sil');
   await del('familyReports/evli','evli');await del('families/evli','evli');await noDel('familyThreads/evli/messages/a','sil');await del('familyThreads/evli/messages/a','evli');
   await ok('PATCH','schoolProfiles/og',{name:'Og',role:'teacher',schoolId:'og',teacherId:'og',classId:'',childUid:'',approved:true,points:0});
   await ok('PATCH','schools/og/videos/og_1',{teacherId:'og'});await ok('PATCH','schools/og/videos/o2_1',{teacherId:'o2'});await ok('PATCH','schoolInvites/AAAAAAAAAAA1',{teacherId:'og'});
   await noDel('schools/og/videos/o2_1','og');await noDel('schools/og/videos/og_1','sil');await noDel('schoolInvites/AAAAAAAAAAA1','sil');await no('GET','schoolInvites',null,'og');await noDel('schoolProfiles/og','sil');
   await del('schools/og/videos/og_1','og');await del('schoolInvites/AAAAAAAAAAA1','og');await del('schoolProfiles/og','og');}
  // Orman 10.5 Run canlı yarış odaları
  const rm={host:'racer1',seed:7,limit:120,phase:'lobby',t:0,board:[]},pl={name:'Ali',char:9,score:0,d:0,lane:0,over:false};
  await commit('racer1',[['raceRooms/654321',{...rm,createdAt:true}]]);
  await commit('racer2',[['raceRooms/654322',{...rm,createdAt:true}]],false);
  await commit('racer1',[['raceRooms/12',{...rm,createdAt:true}]],false);
  await ok('GET','raceRooms/654321',null,'racer2');await no('GET','raceRooms/654321',null,null);await no('GET','raceRooms',null,'racer2');
  await ok('PATCH','raceRooms/654321/players/racer2',pl,'racer2');await no('PATCH','raceRooms/654321/players/racer2',{...pl,score:99},'racer3');
  await no('PATCH','raceRooms/654321/players/racer3',{...pl,name:'x'.repeat(17)},'racer3');await no('PATCH','raceRooms/654321/players/racer3',{...pl,admin:true},'racer3');
  await ok('PATCH','raceRooms/654321/players/racer2',{...pl,score:50,lane:-1},'racer2');
  await ok('GET','raceRooms/654321/players',null,'racer1');await no('GET','raceRooms/654321/players',null,'racer2');
  await no('PATCH','raceRooms/654321?updateMask.fieldPaths=phase',{phase:'end'},'racer2');
  await ok('PATCH','raceRooms/654321?updateMask.fieldPaths=phase&updateMask.fieldPaths=t&updateMask.fieldPaths=board',{phase:'run',t:3,board:[{u:'racer2',n:'Ali',s:50}]},'racer1');
  await no('PATCH','raceRooms/654321?updateMask.fieldPaths=host',{host:'racer1x'},'racer1');
  await ok('PATCH','raceRooms/654321?updateMask.fieldPaths=phase',{phase:'end'},'racer1');await no('PATCH','raceRooms/654321/players/late',pl,'late');
  // Skor tablosu ve meydan okuma
  const sc=(name,best)=>({name,char:0,best,createdAt:true}),mask=(...f)=>'?'+f.map(x=>'updateMask.fieldPaths='+x).join('&');
  await commit('p1',[['raceScores/p1',sc('Ada',100)]]);await commit('p2',[['raceScores/p2',sc('Can',50)]]);await commit('p1',[['raceScores/p1',sc('Ada',900)]]);
  await commit('p1',[['raceScores/p1',sc('Ada',800)]],false);await commit('p2',[['raceScores/p1',sc('Ada',9999)]],false);await commit('p3',[['raceScores/p3',sc('Ada Yılmaz',1)]],false);await commit('p3',[['raceScores/p3',sc('Ece',30000000)]],false);await commit('p3',[['raceScores/p3',{...sc('Ece',3),mail:'x'}]],false);
  await ok('GET','raceScores?pageSize=100',null,'p2');await no('GET','raceScores?pageSize=100',null,null);
  const du={from:'p1',to:'p2',fromName:'Ada',toName:'Can',target:900,state:'open',score:0,createdAt:true};
  await commit('p1',[['raceDuels/p1_p2',{...du,target:901}]],false);await commit('p1',[['raceDuels/p1_p2',{...du,toName:'Salak'}]],false);await commit('p2',[['raceDuels/p1_p2',du]],false);
  await commit('p1',[['raceDuels/p1_p2',du]]);await commit('p1',[['raceDuels/p1_p2',du]],false);
  await ok('GET','raceDuels/p1_p2',null,'p2');await no('GET','raceDuels/p1_p2',null,'p3');await no('GET','raceDuels',null,'p3');
  await no('PATCH','raceDuels/p1_p2'+mask('state','score'),{state:'won',score:900},'p2');await no('PATCH','raceDuels/p1_p2'+mask('state','score'),{state:'won',score:950},'p1');
  await ok('PATCH','raceDuels/p1_p2'+mask('state','score'),{state:'won',score:950},'p2');await commit('p1',[['raceDuels/p1_p2',du]]);await no('DELETE','raceDuels/p1_p2',null,'p3');await ok('DELETE','raceDuels/p1_p2',null,'p2');
  // Kafa Topu el sıkışması
  const kr={host:'k1',hostName:'Ada',offer:'sdp',createdAt:true},an={guest:'k2',guestName:'Can',answer:'sdp'},am=mask('guest','guestName','answer');
  await commit('k2',[['kafaRooms/111222',kr]],false);await commit('k1',[['kafaRooms/12',kr]],false);await commit('k1',[['kafaRooms/111222',kr]]);
  await ok('GET','kafaRooms/111222',null,'k2');await no('GET','kafaRooms/111222',null,null);await no('GET','kafaRooms',null,'k2');
  await no('PATCH','kafaRooms/111222'+am,{...an,guest:'k1'},'k1');await no('PATCH','kafaRooms/111222'+am,{...an,guest:'k3'},'k2');await no('PATCH','kafaRooms/111222'+mask('offer'),{offer:'x'},'k2');
  await ok('PATCH','kafaRooms/111222'+am,an,'k2');await no('PATCH','kafaRooms/111222'+am,{...an,guest:'k3'},'k3');await no('DELETE','kafaRooms/111222',null,'k3');await ok('DELETE','kafaRooms/111222',null,'k1');
  // Takım odası
  // Oyun sohbeti şikâyetleri: sınırlı alanlar, kişi başına 20 yuva, yalnız öğretmen okur
  const gr={oyun:'kapidag-2',neden:'hakaret',kim:'Can',ben:'Ece',mesaj:['a','b'],by:'k2',t:'__TIME__'},grd=async(u,id,x,iyi)=>commit(u,[['gameReports/'+id,{...gr,by:u,...x}]],iyi);
  await grd('k2','k2_0',{});await grd('k2','k2_19',{oyun:'kayip-can',mesaj:[]});for(const [id,x] of [['k2_20',{}],['k3_1',{}],['k2_x',{}],['k2_1',{by:'k3'}],['k2_1',{neden:'x'}],['k2_1',{oyun:'x'}],['k2_1',{kim:''}],['k2_1',{kim:'x'.repeat(17)}],['k2_1',{mesaj:Array(6).fill('a')}],['k2_1',{mesaj:['x'.repeat(801)]}],['k2_1',{ek:1}],['k2_0',{}]])await grd('k2',id,x,false);
  await no('GET','gameReports/k2_0',null,'k3');await no('GET','gameReports',null,'k2');await ok('GET','gameReports',null,'teacher');await no('DELETE','gameReports/k2_0',null,'k3');await ok('DELETE','gameReports/k2_0',null,'teacher');await grd('k2','k2_0',{});
  await commit('k1',[['kafaRooms/333444',{...kr,offer:'team'}]]);const pr={name:'Can',offer:'sdp'},pp='kafaRooms/333444/peers/';
  await no('PATCH','kafaRooms/333444'+am,an,'k2');await ok('PATCH',pp+'k2',pr,'k2');await no('PATCH',pp+'k3',pr,'k2');await no('PATCH',pp+'k1',pr,'k1');await no('PATCH',pp+'k3',{...pr,answer:'x'},'k3');await no('PATCH',pp+'k3',{...pr,name:'x'.repeat(17)},'k3');
  await ok('GET','kafaRooms/333444/peers',null,'k1');await no('GET','kafaRooms/333444/peers',null,'k2');await no('GET',pp+'k2',null,'k3');await ok('GET',pp+'k2',null,'k2');
  await no('PATCH',pp+'k2'+mask('answer'),{answer:'x'},'k2');await no('PATCH',pp+'k2'+mask('offer'),{offer:'x'},'k1');await ok('PATCH',pp+'k2'+mask('answer'),{answer:'x'},'k1');await no('DELETE',pp+'k2',null,'k3');await ok('DELETE',pp+'k2',null,'k2');
  await no('PATCH','kafaRooms/999888/peers/k2',pr,'k2');await ok('DELETE','kafaRooms/333444',null,'k1');
  await no('DELETE','raceRooms/654321',null,'racer2');await ok('DELETE','raceRooms/654321/players/racer2',null,'racer1');await ok('DELETE','raceRooms/654321',null,'racer1');

  const t={name:'Teacher',role:'teacher',schoolId:'t1',teacherId:'t1',classId:'',childUid:'',approved:true,points:0};
  await commit('t1',[['schools/t1',{name:'School One',ownerId:'t1'}],['schoolProfiles/t1',t]]);
  await ok('PATCH','schools/t1/classes/c1',{name:'9A',teacherId:'t1'},'t1');
  const invite={type:'class',schoolId:'t1',teacherId:'t1',classId:'c1',childUid:'',claimedBy:''};
  await ok('PATCH','schoolInvites/ABCDEF123456',invite,'t1');
  const student2={name:'Ada',role:'student',schoolId:'t1',teacherId:'t1',classId:'c1',childUid:'',approved:false,points:0};
  await commit('s1',[['schoolEnrollments/s1',{code:'ABCDEF123456'}],['schoolProfiles/s1',student2]]);
  await no('PATCH','schoolProfiles/s1',{...student2,approved:true},'s1');
  await ok('PATCH','schoolProfiles/s1',{...student2,approved:true},'t1');
  const sl={schoolId:'t1',host:'t1',classes:['c1'],questions:[{q:'Choose',o:['A','B'],a:0}],phase:'lobby',round:0,createdAt:'__TIME__'};
  await commit('t1',[['schoolLiveGames/654321',sl]]);
  await ok('GET','schoolLiveGames/654321',null,'s1');
  await no('GET','schoolLiveGames/654321',null,'outsider');
  await no('PATCH','schoolLiveGames/654321',{...sl,phase:'q'},'s1');
  await ok('PATCH','schoolLiveGames/654321?updateMask.fieldPaths=phase',{phase:'q'},'t1');
  await ok('PATCH','schoolLiveGames/654321/answers/s1_0',{uid:'s1',round:0,choice:0},'s1');
  await no('PATCH','schoolLiveGames/654321/answers/s1_0',{uid:'s1',round:0,choice:1},'s1');
  await no('PATCH','schoolLiveGames/654321/answers/other_0',{uid:'s1',round:0,choice:0},'s1');
  await ok('PATCH','schoolLiveGames/654321?updateMask.fieldPaths=phase',{phase:'reveal'},'t1');
  await ok('PATCH','schoolLiveGames/654321?updateMask.fieldPaths=phase',{phase:'end'},'t1');
  await commit('t1',[['schoolLiveGames/654322',{...sl,classes:['missing']}]],false);
  const jgame={host:'t1',schoolId:'t1',lang:'en',phase:'lobby',round:0,total:5,question:'Hello',options:[],correct:-1,openedAt:null,board:[],seconds:20};
  await ok('PATCH','journeyGames/123456',jgame,'t1');
  await ok('GET','journeyGames/123456',null,'s1');
  await no('GET','journeyGames/123456',null,'outsider');
  await no('PATCH','journeyGames/123456',{...jgame,phase:'q'},'s1');
  const jq={...jgame,phase:'q',options:['Merhaba','Hoşça kal'],openedAt:'__TIME__'};
  await commit('t1',[['journeyGames/123456',jq]]);
  const ja={uid:'s1',name:'Ada',round:0,choice:0,submittedAt:'__TIME__'};
  await commit('s1',[['journeyGames/123456/answers/s1_0',ja]]);
  await commit('s1',[['journeyGames/123456/answers/s1_0',ja]],false);
  await commit('s1',[['journeyGames/123456/answers/other_0',ja]],false);
  await no('GET','journeyGames/123456/answers/s1_0',null,'outsider');
  await no('PATCH','schools/t1/classes/c2',{name:'Intrusion',teacherId:'s1'},'s1');
  await no('PATCH','schoolProfiles/s1',{...student2,approved:true,points:999},'outsider');
  await no('GET','schoolProfiles/s1',null,'outsider');
  await ok('GET','schools/t1/classes/c1',null,'s1');
  await ok('PATCH','schoolInvites/ABCD12345678',{...invite,type:'parent',childUid:'s1'},'t1');
  await commit('p1',[['schoolEnrollments/p1',{code:'ABCD12345678'}],['schoolInvites/ABCD12345678',{...invite,type:'parent',childUid:'s1',claimedBy:'p1'}],['schoolProfiles/p1',{name:'Parent',role:'parent',schoolId:'t1',teacherId:'t1',classId:'c1',childUid:'s1',approved:true,points:0}]]);
  await no('GET','schoolProfiles/p1',null,'s1');
  await no('PATCH','schoolInvites/ABCD12345678',{...invite,type:'parent',childUid:'s1',claimedBy:'p2'},'p2');

  await commit('s2',[['schoolEnrollments/s2',{code:'ABCDEF123456'}],['schoolProfiles/s2',{...student2,name:'Ben'}]]);
  await ok('PATCH','schoolProfiles/s2',{...student2,name:'Ben',approved:true},'t1');
  await commit('s1',[['schools/t1/battles/ABCDEF000001',{host:'s1',guest:'',qids:[0,1,2,3,4],createdAt:true}]]);
  await no('PATCH','schools/t1/battles/ABCDEF000001?updateMask.fieldPaths=guest',{guest:'s1'},'s1');
  await ok('PATCH','schools/t1/battles/ABCDEF000001?updateMask.fieldPaths=guest',{guest:'s2'},'s2');
  const answer={schoolId:'t1',teacherId:'t1',uid:'s1',code:'ABCDEF000001',round:0,choice:1,correct:true};
  await no('PATCH','schoolBattleAnswers/ABCDEF000001_s1_0',{...answer,correct:false},'s1');
  await no('PATCH','schoolBattleAnswers/ABCDEF000001_s1_0',{...answer,choice:0},'s1');
  await ok('PATCH','schoolBattleAnswers/ABCDEF000001_s1_0',answer,'s1');
  await no('PATCH','schoolBattleAnswers/ABCDEF000001_s1_0',answer,'s1');
  await no('PATCH','schoolBattleAnswers/ABCDEF000001_s2_0',{...answer,uid:'s2'},'s1');
  await ok('PATCH','schoolInvites/ABCDEFFF1234',{...invite,type:'teacher',classId:''},'t1');
  await commit('t2',[['schoolEnrollments/t2',{code:'ABCDEFFF1234'}],['schoolInvites/ABCDEFFF1234',{...invite,type:'teacher',classId:'',claimedBy:'t2'}],['schoolProfiles/t2',{...t,schoolId:'t1',teacherId:'t2'}]]);
  await no('PATCH','schools/t1/classes/c3',{name:'Other',teacherId:'t1'},'t2');
  await no('PATCH','schoolProfiles/s1',{...student2,approved:true,points:100},'t2');
  await ok('PATCH','schools/t1/classes/c2',{name:'10B',teacherId:'t1'},'t1');
  const transferInvite={...invite,classId:'c2'};
  await ok('PATCH','schoolInvites/ABCDEF123457',transferInvite,'t1');
  const moved={...student2,classId:'c2',approved:false};
  await commit('s1',[['schoolEnrollments/s1',{code:'ABCDEF123457'}],['schoolProfiles/s1',moved]]);
  await no('PATCH','schoolProfiles/s1',{...moved,approved:true},'s1');
  await commit('s1',[['schoolEnrollments/s1',{code:'ABCDEF123457'}],['schoolProfiles/s1',{...moved,points:999}]],false);
  await commit('s1',[['schoolEnrollments/s1',{code:'000000000000'}],['schoolProfiles/s1',{...moved,classId:'c1'}]],false);
  await no('PATCH','schoolProfiles/s1',{...moved,role:'teacher'},'s1');
  await ok('PATCH','schoolProfiles/s1',{...moved,approved:true},'t1');

  // Grammar Verse rooms, same-school access, write-once answers and locked reveals.
  const gv='grammarVerseRooms/222333';
  const gvBase={host:'t1',schoolId:'t1',total:4,seconds:15,life:4000,teams:2,round:0,phase:'lobby',board:[]};
  await commit('s1',[[gv,{...gvBase,host:'s1',createdAt:true}]],false);
  await commit('t1',[[gv,{...gvBase,createdAt:true}]]);
  await ok('GET',gv,null,'s1'); await no('GET',gv,null,'outsider'); await no('GET',gv,null,'p1');
  await no('GET','grammarVerseRooms',null,'s1');
  const gvMember={name:moved.name,classId:moved.classId};
  await no('PATCH',gv+'/members/s1',{...gvMember,name:'Impostor'},'s1');
  await ok('PATCH',gv+'/members/s1',gvMember,'s1');
  await no('PATCH',gv+'/members/s1',gvMember,'s1');
  const gvAnswer={uid:'s1',round:0,choice:1,submittedAt:'__TIME__'};
  await commit('s1',[[gv+'/answers/s1_0',gvAnswer]],false);
  await no('PATCH',gv+mask('phase'),{phase:'end'},'s1');
  // Seed the opening timestamp as a request-time transform while preserving createdAt.
  const gvRead=JSON.parse((await req('GET',gv,null,'t1')).body).fields;
  const openWrite={update:{name:'projects/'+project+'/databases/(default)/documents/'+gv,fields:Object.fromEntries(Object.entries({phase:'q',round:0,question:'I ___ ready.',options:['be','am','is','are'],correct:-1,explanation:''}).map(([k,x])=>[k,val(x)]))},
    updateMask:{fieldPaths:['phase','round','question','options','correct','explanation']},updateTransforms:[{fieldPath:'openedAt',setToServerValue:'REQUEST_TIME'}]};
  const verseCommit=async(who,write,expected)=>{const r=await fetch(base.replace('/documents/','/documents:commit'),{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token(who)},body:JSON.stringify({writes:[write]})});assert.equal(r.ok,expected,await r.text());};
  assert.ok(gvRead.createdAt.timestampValue);
  await verseCommit('s1',openWrite,false);
  await verseCommit('t1',openWrite,true);
  await commit('s1',[[gv+'/answers/s1_0',gvAnswer]]);
  await commit('s1',[[gv+'/answers/s1_0',gvAnswer]],false);
  await no('GET',gv+'/answers/s1_0',null,'s2');
  await ok('GET',gv+'/answers/s1_0',null,'s1');
  await no('PATCH',gv+mask('phase'),{phase:'reveal'},'t1');
  await ok('PATCH',gv+mask('phase'),{phase:'grading'},'t1');
  await commit('s2',[[gv+'/answers/s2_0',{...gvAnswer,uid:'s2'}]],false);
  await ok('PATCH',gv+mask('phase','correct','explanation','board'),{phase:'reveal',correct:1,explanation:'Use am with I.',board:[]},'t1');
  await ok('PATCH',gv+mask('phase'),{phase:'end'},'t1');
  await verseCommit('t1',openWrite,false);

  const leagueResult='schools/t1/grammarVerseResults/222333';
  await no('PATCH',leagueResult,{classes:[]},'s1');
  await commit('t1',[[leagueResult,{finishedAt:'__TIME__',classes:[{id:'c1',points:100}]}]],false);
  // Seed a final reveal, then atomically close the room and record its class summary.
  const closeWrite={update:{name:'projects/'+project+'/databases/(default)/documents/'+gv,fields:{phase:val('end')}},updateMask:{fieldPaths:['phase']}};
  const seed=await fetch(base.replace('/documents/','/documents:commit'),{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer owner'},body:JSON.stringify({writes:[{...closeWrite,update:{...closeWrite.update,fields:{phase:val('reveal'),round:val(3)}},updateMask:{fieldPaths:['phase','round']}}]})});
  assert.equal(seed.ok,true,await seed.text());
  const resultWrite={update:{name:'projects/'+project+'/databases/(default)/documents/'+leagueResult,fields:{classes:val([{id:'c1',points:100}])}},updateTransforms:[{fieldPath:'finishedAt',setToServerValue:'REQUEST_TIME'}]};
  const finish=await fetch(base.replace('/documents/','/documents:commit'),{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token('t1')},body:JSON.stringify({writes:[closeWrite,resultWrite]})});
  assert.equal(finish.ok,true,await finish.text());
  await ok('GET',leagueResult,null,'s1');await no('GET',leagueResult,null,'outsider');
  await no('PATCH',leagueResult,{classes:[]},'t1');

  const bracketPath='grammarVerseRooms/222334';
  await commit('t1',[[bracketPath,{...gvBase,teams:0,knockoutSize:2,createdAt:true}]]);
  await ok('PATCH',bracketPath+'/members/s1',gvMember,'s1');
  await ok('PATCH',bracketPath+mask('phase'),{phase:'seeding'},'t1');
  await no('PATCH',bracketPath+'/members/s2',{name:'Ben',classId:student2.classId},'s2');
  const bracketOpen={...openWrite,update:{...openWrite.update,name:openWrite.update.name.replace(gv,bracketPath)}};
  await verseCommit('t1',bracketOpen,false);
  const seededBracket={assignments:{s1:1,s2:2},active:[1,2],results:[]};
  await verseCommit('t1',{...bracketOpen,update:{...bracketOpen.update,fields:{...bracketOpen.update.fields,knockout:val(seededBracket)}},updateMask:{fieldPaths:[...bracketOpen.updateMask.fieldPaths,'knockout']}},true);
  await commit('s1',[[bracketPath+'/answers/s1_0',gvAnswer]]);
  await ok('PATCH',bracketPath+mask('phase'),{phase:'grading'},'t1');
  await no('PATCH',bracketPath+mask('phase','correct','explanation','board','knockout'),{phase:'reveal',correct:1,explanation:'Use am with I.',board:[],knockout:{...seededBracket,active:[3],results:[{matches:[]}]}},'t1');
  await ok('PATCH',bracketPath+mask('phase','correct','explanation','board','knockout'),{phase:'reveal',correct:1,explanation:'Use am with I.',board:[],knockout:{...seededBracket,active:[1],results:[{matches:[{a:1,b:2,winner:1}]}]}},'t1');


  const arcade='verseArcadeRooms/224466';
  const arcadeBase={host:'t1',schoolId:'t1',mode:'reddertude',seed:123,phase:'lobby',round:0};
  const arcadeMember={name:gvMember.name,pilot:0,deck:'swift',joinedAt:'__TIME__'};
  await commit('t1',[[arcade,{...arcadeBase,createdAt:true}],[arcade+'/members/t1',{name:t.name,pilot:1,deck:'tact',joinedAt:'__TIME__'}]]);
  await no('GET',arcade,null,'outsider');
  await no('GET','verseArcadeRooms',null,'s1');
  await ok('GET',arcade,null,'s1');
  await commit('s1',[[arcade+'/members/s1',{...arcadeMember,name:'Forged'}]],false);
  await commit('s1',[[arcade+'/members/s1',arcadeMember]]);
  await no('PATCH',arcade+mask('phase'),{phase:'seeding'},'s1');
  await ok('PATCH',arcade+mask('phase'),{phase:'seeding'},'t1');
  await commit('s2',[[arcade+'/members/s2',{...arcadeMember,name:'Ben'}]],false);
  function arcadeUpdate(fields,transform){
    return {update:{name:'projects/'+project+'/databases/(default)/documents/'+arcade,
      fields:Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,val(v)]))},
      updateMask:{fieldPaths:Object.keys(fields)},
      ...(transform?{updateTransforms:[{fieldPath:transform,setToServerValue:'REQUEST_TIME'}]}:{})};
  }
  const arena={players:[{uid:'t1'},{uid:'s1'}],node:'start'};
  await verseCommit('s1',arcadeUpdate({phase:'play',players:['t1','s1'],state:arena},'openedAt'),false);
  await verseCommit('t1',arcadeUpdate({phase:'play',players:['t1','s1'],state:arena},'openedAt'),true);
  const move={uid:'s1',round:0,answer:-1,move:1,spoken:false,submittedAt:'__TIME__'};
  await commit('s1',[[arcade+'/moves/s1_0',{...move,uid:'t1'}]],false);
  await commit('s1',[[arcade+'/moves/s1_0',move]]);
  await commit('s1',[[arcade+'/moves/s1_0',move]],false);
  await commit('s2',[[arcade+'/moves/s2_0',{...move,uid:'s2'}]],false);
  await no('GET',arcade+'/moves',null,'s1');
  await ok('GET',arcade+'/moves/s1_0',null,'s1');
  await ok('GET',arcade+'/moves',null,'t1');
  await no('GET',arcade+'/moves/s1_0',null,'s2');
  await ok('PATCH',arcade+mask('phase'),{phase:'grading'},'t1');
  await verseCommit('s1',arcadeUpdate({phase:'review',state:arena,result:{event:'route'}},'reviewedAt'),false);
  await verseCommit('t1',arcadeUpdate({phase:'review',state:{...arena,node:'rail'},result:{event:'route'}},'reviewedAt'),true);
  await verseCommit('t1',arcadeUpdate({phase:'play',round:2},'openedAt'),false);
  await verseCommit('t1',arcadeUpdate({phase:'play',round:1},'openedAt'),true);


  const real='verseArcadeRooms/224467';
  await commit('t1',[[real,{...arcadeBase,mode:'clash',createdAt:true}],[real+'/members/t1',{name:t.name,pilot:1,deck:'tact',joinedAt:'__TIME__'}]]);
  await commit('s1',[[real+'/members/s1',arcadeMember]]);
  await ok('PATCH',real+mask('phase'),{phase:'seeding'},'t1');
  const rtUpdate=(data,time)=>{const write=arcadeUpdate(data,time);write.update.name=write.update.name.replace(arcade,real);return write;};
  await verseCommit('t1',rtUpdate({phase:'running',players:['t1','s1'],state:arena},'openedAt'),true);
  const signal={uid:'s1',slot:2,kind:'attack',value:0,question:-1,submittedAt:'__TIME__'};
  await commit('s1',[[real+'/signals/s1_2',signal]]);
  await commit('s1',[[real+'/signals/s1_2',signal]],false);
  await commit('s1',[[real+'/signals/s1_3',{...signal,slot:3,kind:'shot'}]],false);
  await commit('s2',[[real+'/signals/s2_2',{...signal,uid:'s2'}]],false);
  await ok('GET',real+'/signals',null,'s1');
  await no('GET',real+'/signals',null,'outsider');
  await verseCommit('s1',rtUpdate({phase:'realtime-finish'},'closedAt'),false);
  await verseCommit('t1',rtUpdate({phase:'realtime-finish'},'closedAt'),true);
  await commit('s1',[[real+'/signals/s1_3',{...signal,slot:3}]],false);
  await verseCommit('t1',rtUpdate({phase:'end',state:arena,result:{event:'finished'}},'reviewedAt'),true);

  const separateRace='verse3dSchools/t1/raceRooms/sprint_226666';
  await commit('t1',[[separateRace,{host:'t1',seed:122,limit:120,phase:'lobby',t:0,board:[],createdAt:true}]]);
  await ok('GET',separateRace,null,'s1');
  await no('GET',separateRace,null,'outsider');
  await ok('PATCH',separateRace+'/players/s1',{name:'Ada',char:1,score:0,d:0,lane:0,over:false},'s1');
  assert.equal((await req('GET','raceRooms/226666',null,'t1')).status,404);
  const separateDuel='verse3dSchools/t1/kafaRooms/shots_226666';
  await commit('t1',[[separateDuel,{host:'t1',hostName:'Test',offer:'team',createdAt:true}]]);
  await ok('PATCH',separateDuel+'/peers/s1',{name:'Ada',offer:'test-offer'},'s1');
  await no('PATCH',separateDuel+'/peers/s2',{name:'Ada',offer:'test-offer'},'outsider');
  await no('GET',separateDuel,null,'outsider');
  assert.equal((await req('GET','kafaRooms/226666',null,'t1')).status,404);


  const v3Run='verse3dSchools/t1/raceRooms/sprint_334455';
  const v3Lesson='verse3dSchools/t1/lessonRooms/sprint_334455';
  await commit('t1',[
    [v3Run,{host:'t1',seed:122,limit:120,phase:'lobby',t:0,board:[],createdAt:true}],
    [v3Lesson,{host:'t1',phase:'ready',seq:0,gains:[],changedAt:'__TIME__'}],
    [v3Lesson+'/players/t1',{uid:'t1'}]
  ]);
  await no('GET',v3Lesson,null,'s1');
  await commit('s1',[[v3Lesson+'/players/s1',{uid:'s1'}]],false);
  await commit('s1',[[v3Run+'/players/s1',{name:'Ada',char:1,score:0,d:0,lane:0,over:false}],[v3Lesson+'/players/s1',{uid:'s1'}]]);
  await ok('GET',v3Lesson,null,'s1');
  await no('GET',v3Lesson,null,'outsider');
  const lessonWrite=(fields,clock=false)=>({update:{name:'projects/'+project+'/databases/(default)/documents/'+v3Lesson,fields:Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,val(v)]))},updateMask:{fieldPaths:Object.keys(fields)},...(clock?{updateTransforms:[{fieldPath:'changedAt',setToServerValue:'REQUEST_TIME'}]}:{})});
  await verseCommit('s1',lessonWrite({phase:'question',seq:1},true),false);
  await verseCommit('t1',lessonWrite({phase:'question',seq:1},true),true);
  const v3Answer={uid:'s1',seq:1,pick:2,slot:0,speaking:false};
  await commit('s1',[[v3Lesson+'/answers/s1_1',v3Answer]]);
  await commit('s1',[[v3Lesson+'/answers/s1_1',v3Answer]],false);
  await commit('s2',[[v3Lesson+'/answers/s2_1',{...v3Answer,uid:'s2'}]],false);
  await no('GET',v3Lesson+'/answers/s1_1',null,'s1');
  await ok('GET',v3Lesson+'/answers/s1_1',null,'t1');
  await verseCommit('t1',lessonWrite({phase:'ready',gains:[{uid:'s1',slot:0,speaking:false,streak:1}]},true),true);

  console.log('Firestore rules smoke passed');
 }finally{proc.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
