const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const www=path.join(__dirname,'../www'),read=f=>fs.readFileSync(path.join(www,f),'utf8'),load=()=>import('../www/account-delete.js');
// Küçük sahte Firestore: belge yolu → veri
function fake(docs,denied=()=>false){const log=[],mk=p=>({p,id:p.split('/').pop()}),snap=p=>({id:mk(p).id,ref:mk(p),exists:()=>p in docs,data:()=>docs[p]});
 const rm=r=>{if(denied(r.p))throw Object.assign(Error('denied'),{code:'permission-denied'});log.push(r.p);delete docs[r.p];};
 return {docs,log,db:{p:''},doc:(b,...s)=>mk([b.p,...s].filter(Boolean).join('/')),collection:(b,...s)=>mk([b.p,...s].filter(Boolean).join('/')),
  where:(f,o,v)=>x=>o==='=='?x[f]===v:(x[f]||[]).includes(v),query:(c,w)=>({...c,w}),
  getDocsFromServer:async q=>({docs:Object.keys(docs).filter(k=>k.startsWith(q.p+'/')&&!k.slice(q.p.length+1).includes('/')&&(!q.w||q.w(docs[k]))).map(snap)}),getDocFromServer:async r=>snap(r.p),
  deleteDoc:async r=>rm(r),updateDoc:async(r,d)=>{log.push('update '+r.p);Object.assign(docs[r.p],d);},writeBatch:()=>{const q=[];return {delete:r=>q.push(r),commit:async()=>{assert.ok(q.length<=400);q.forEach(rm);}};}};}
const seed=()=>({'users/a':{approved:true,cls:'9A'},'users/b':{approved:true},'progress/a':{},'accountPrefs/a':{blocked:['b']},'todoLists/a':{data:'{}'},'todoLists/b':{data:'{}'},'accountPrefs/b':{blocked:['a']},'progress/b':{},'classes/9A/messages/1':{uid:'a'},'classes/9A/messages/2':{uid:'b'},'classes/10A/messages/3':{uid:'a'},
 'dms/a':{},'dms/a/messages/1':{uid:'T'},'dms/b/messages/1':{uid:'b'},'reports/1':{by:'a'},'reports/2':{by:'b'},'games/1':{classes:['9A'],phase:'end'},'games/1/players/a':{},'games/1/players/b':{},'games/1/answers/a_0':{uid:'a'},'games/1/answers/b_0':{uid:'b'},
 'raceScores/a':{},'raceDuels/a_b':{from:'a',to:'b'},'raceDuels/b_a':{from:'b',to:'a'},'raceDuels/b_c':{from:'b',to:'c'}});
const who=['9A','10A'];
test('hesap silme kişinin bütün kayıtlarını siler, başkasınınkine dokunmaz',async()=>{const {eraseAccount}=await load(),f=fake(seed());await eraseAccount(f,'a',who);
 assert.deepEqual(Object.keys(f.docs).sort(),['classes/9A/messages/2','dms/b/messages/1','games/1','games/1/answers/b_0','games/1/players/b','progress/b','raceDuels/b_c','reports/2','todoLists/b','users/b'].concat('accountPrefs/b').sort());
 assert.equal(f.log[0],'schoolEnrollments/a');assert.equal(f.log.at(-1),'users/a');assert.ok(f.log.indexOf('update users/a')<f.log.indexOf('classes/9A/messages/1'));});
test('kurallar yayınlanmadıysa hiçbir şey silinmez',async()=>{const {eraseAccount}=await load(),d=seed(),f=fake(d,p=>p.startsWith('schoolEnrollments'));await assert.rejects(eraseAccount(f,'a',who),{code:'permission-denied'});assert.deepEqual(d,seed());});
test('süren oyunda durur, yarıda kalan silme yeniden denenebilir',async()=>{const {eraseAccount}=await load();
 let d={...seed(),'games/2':{classes:['9A'],phase:'q',createdAt:{toMillis:()=>Date.now()}},'games/2/players/a':{}};await assert.rejects(eraseAccount(fake(d),'a',who),{code:'spk/playing'});assert.ok(d['users/a'].approved&&d['classes/9A/messages/1']);
 d=seed();let kir=true;await assert.rejects(eraseAccount(fake(d,p=>kir&&p==='raceScores/a'),'a',who));assert.equal(d['users/a'].approved,false);kir=false;await eraseAccount(fake(d),'a',who);assert.ok(!Object.keys(d).some(k=>/(^|\/)a(\/|_|$)/.test(k)));});
test('çok mesaj parçalara bölünür; öğretmenin davetleri ve videoları da silinir',async()=>{const {eraseAccount}=await load(),d={'users/a':{}};for(let i=0;i<950;i++)d['classes/9A/messages/'+i]={uid:'a'};
 Object.assign(d,{'schoolInvites/1':{teacherId:'a'},'schoolInvites/2':{teacherId:'b'},'schools/s/videos/1':{teacherId:'a'},'schools/s':{ownerId:'a'},'schoolProfiles/a':{schoolId:'s',role:'teacher'}});await eraseAccount(fake(d),'a',['9A']);assert.deepEqual(Object.keys(d).sort(),['schoolInvites/2','schools/s']);});
test('sayfa siteye bağlı, politika iki dilde ve silme bağlantısı var',()=>{const p=read('gizlilik.html'),c=read('cloud.js');for(const f of ['account-delete.js','gizlilik.html'])assert.ok(read('sw.js').includes("'"+f+"'"));
 assert.match(c,/ROUTES = \['hesapsil'/);assert.match(read('social-footer.js'),/gizlilik\.html/);for(const id of ['tr','en','silme','iletisim','deletion','contact'])assert.ok(p.includes('id="'+id+'"'));assert.ok(p.split('index.html#hesapsil').length>=4);assert.ok(!/Doğa/.test(p));assert.ok(!/data-doldur|\[[A-ZÇĞİÖŞÜ -]{4,}\]/.test(p));assert.equal(p.split('mailto:speakopat@gmail.com').length,3);});
