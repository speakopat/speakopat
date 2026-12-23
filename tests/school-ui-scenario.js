async function schoolUiScenario(){
 const {createSchool}=await import('/school.js');
 const docs=new Map([
  ['classJoinCodes/0VNIQM',{classId:'9A'}],
  ['schools/t1',{name:'Test school',ownerId:'t1'}],
  ['schools/t1/classes/c1',{name:'9A',teacherId:'t1'}],
  ['schools/t1/classes/c2',{name:'10B',teacherId:'t1'}],
  ['schoolInvites/ABCDEF123456',{type:'class',schoolId:'t1',teacherId:'t1',classId:'c1',childUid:'',claimedBy:''}],
  ['schoolInvites/ABCDEF123457',{type:'class',schoolId:'t1',teacherId:'t1',classId:'c2',childUid:'',claimedBy:''}]
 ]);
 let me=null,seq=0;const db={},snap=k=>({id:k.split('/').at(-1),exists:()=>docs.has(k),data:()=>docs.get(k)});
 const f={db,auth:{},doc:(_, ...p)=>p.join('/'),collection:(_, ...p)=>p.join('/'),
  serverTimestamp:()=>0,getDoc:async k=>snap(k),getDocFromServer:async k=>snap(k),setDoc:async(k,v)=>{docs.set(k,v);if(k.startsWith('users/'))throw Error('Test write captured');},where:(k,op,v)=>[k,v],query:(c,...w)=>({c,w}),
  getDocs:async q=>{const c=typeof q==='string'?q:q.c,w=q.w||[];return {docs:[...docs.keys()].filter(k=>k.startsWith(c+'/')&&!k.slice(c.length+1).includes('/')&&w.every(([a,v])=>docs.get(k)[a]===v)).map(snap)};},
  createUserWithEmailAndPassword:async(_,email)=>{me={uid:'student'+(++seq),email};return {user:me};},
  signInWithEmailAndPassword:async()=>({user:me}),updateProfile:async(u,p)=>Object.assign(u,p),signOut:async()=>{me=null;},
  writeBatch:()=>{const writes=[];return {set:(k,v)=>writes.push([k,v]),update:(k,v)=>writes.push([k,{...docs.get(k),...v}]),commit:async()=>writes.forEach(([k,v])=>docs.set(k,v))};}
 };
 const school=createSchool(()=>({fb:f,me})),host=document.createElement('section');host.innerHTML=school.view();document.body.appendChild(host);
 const wait=async predicate=>{for(let i=0;i<60;i++){if(predicate())return;await new Promise(r=>setTimeout(r,20));}throw Error('School UI timeout: '+host.innerText.slice(0,200));};
 const click=sel=>{const b=host.querySelector(sel);if(!b)throw Error('Missing '+sel);b.click();};
 const submit=values=>{const form=host.querySelector('form');for(const [k,v] of Object.entries(values))form.elements[k].value=v;form.requestSubmit();};
 try{
  school.bind();await wait(()=>host.querySelector('[data-value=user]'));click('[data-value=user]');
  submit({name:'Ada',email:'ada@example.test',password:'password123'});
  await wait(()=>host.querySelector('[data-school-act=enroll-student]'));
  click('[data-school-act=enroll-student]');await wait(()=>host.querySelector('[name=invite]'));
  submit({invite:'ABCDEF123456'});await wait(()=>host.innerText.includes('Onay bekleniyor'));
  if(docs.get('schoolProfiles/student1')?.classId!=='c1')throw Error('Enrollment failed');
  docs.get('schoolProfiles/student1').approved=true;school.bind();await wait(()=>host.querySelector('[data-school-act=change-class]'));
  click('[data-school-act=change-class]');await wait(()=>host.querySelector('[name=invite]'));
  submit({invite:'ABCDEF123457'});await wait(()=>host.innerText.includes('Onay bekleniyor'));
  if(docs.get('schoolProfiles/student1')?.classId!=='c2')throw Error('Class transfer failed');
  await f.signOut();school.bind();await wait(()=>host.querySelector('[data-value=student]'));
  click('[data-value=student]');await wait(()=>host.querySelector('[name=password]'));
  if(!host.querySelector('[name=email]'))throw Error('Email missing');
  // Legacy six-character code must also be accepted by the new form.
  submit({name:'Test',email:'test@example.test',password:'password123',invite:'0VNIQM'});
  await wait(()=>docs.has('users/student2'));
  if(docs.get('users/student2').cls!=='9A')throw Error('Legacy enrollment failed');

 }finally{host.remove();}
}
