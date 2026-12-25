const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const base=path.resolve(__dirname,'..');
const dir=path.join(base,'www','grammar-verse-3d');
const content=name=>fs.readFileSync(path.join(dir,name),'utf8');
const modes=require('../www/grammar-verse-3d/lesson-data.js').modes;
test('the seven Arcade options ship actual compiled 3D engines and distinct storage',()=>{
 for(const [id,game] of Object.entries(modes)){
  const html=content(id+'.html');
  assert.ok(html.includes('createElementNS'),id+' creates its canvas at runtime');
  assert.ok(/WebGLRenderer|WebGL/.test(html),id+' includes renderer code');
  for(const name of ['Osman Efe Teacher','Voleybolcu Elis','Ecem','Mira'])assert.ok(html.includes(name),id+' includes '+name);
  assert.ok(html.includes(game.title+' · Grammar Verse'));
  assert.ok(html.includes('window.V3_MODE='+JSON.stringify(id)));
  assert.ok(!html.includes('window.parent.DOGA_NET'));
  const module=html.split('<script type="module">')[1].split('</script>')[0];
  execFileSync(process.execPath,['--check','--input-type=module'],{input:module});
 }
 assert.equal(Object.keys(modes).length,7);
 assert.match(content('lesson.js'),/grammar-verse-3d:\+|grammar-verse-3d:'\+mode/);
});
test('Grammar Verse bridge uses a separate school and mode namespace',()=>{
 const bridge=content('bridge.js');
 assert.match(bridge,/verse3dSchools/);
 assert.ok(bridge.includes("window.V3_MODE+'_'+pin"));
 assert.doesNotMatch(bridge,/f\.doc\(f\.db,'(?:raceRooms|raceScores|raceDuels|kafaRooms)'/);
 assert.doesNotMatch(bridge,/window\.DOGA_NET\s*=/);
 const rules=fs.readFileSync(path.join(base,'firestore.rules'),'utf8');
 assert.match(rules,/match \/verse3dSchools\/\{sid\}/);
 assert.match(rules,/verse3dPlayer\(id\) \{ return member\(id\)/);
});
test('the English tasks feed actual movement, match energy and native question handlers',()=>{
 const syntax=content('sprint.html'),shots=content('shots.html'),clash=content('clash.html'),relay=content('relay.html');
 assert.ok(syntax.includes('this.verseBoost>0'));
 assert.match(syntax,/verseBoost=5;[^;]*\.pow\.rocket<=0/);
 assert.ok(shots.includes('player.pow=Math.min(600'));
 assert.ok(clash.includes('player.en=Math.min(100'));
 assert.ok(relay.includes('p.sc=Math.min(1000'));
 assert.ok(content('decks.html').includes('window.V3.nativeQuestion(t.next())'));
 assert.match(content('story.html'),/if\(Rn\[target\]&&at\.r!==target\)\{\w+\(target\);return true\}/);
 assert.ok(content('reddertude.html').includes('sn.findIndex(character=>character.id==="redder")'));
});

test('the 3D frame sends Firebase write objects in the SDK realm and preserves timestamps',async()=>{
 const vm=require('node:vm');
 const writes=[];
 class ServerTime {}
 const doc=(f,...parts)=>({path:[f?.path,...parts].filter(Boolean).join('/')});
 const write=(ref,value)=>{
  assert.equal(Object.getPrototypeOf(value),Object.prototype);
  if(value.board){assert.equal(Object.getPrototypeOf(value.board),Array.prototype);assert.equal(Object.getPrototypeOf(value.board[0]),Object.prototype);}
  writes.push({ref,value});
 };
 const fb={
  db:{},doc,
  async getDoc(ref){return {exists:()=>ref.path.startsWith('schoolProfiles/'),data:()=>({approved:true,role:'teacher',schoolId:'school'})};},
  serverTimestamp:()=>new ServerTime(),
  writeBatch:()=>({set:write,update:write,commit:async()=>{}}),
 };
 const parent={Object,Array,DOGA_CTX:()=>({fb,me:{uid:'teacher'},authReady:true})};
 const window={V3_MODE:'sprint',V3:{attachCheckpointRoom(){}}};
 vm.runInNewContext(content('bridge.js'),{window,parent});
 window.VERSE_3D_NET.state();
 await Promise.resolve();await Promise.resolve();await Promise.resolve();
 assert.equal(window.VERSE_3D_NET.state(),'ok');
 await window.VERSE_3D_NET.transport().create('123456',{host:'teacher',board:[{score:5}]});
 assert.equal(writes.length,3);
 assert.equal(writes[0].ref.path,'verse3dSchools/school/raceRooms/sprint_123456');
 assert.ok(writes[0].value.createdAt instanceof ServerTime);
 assert.equal(writes[1].ref.path,'verse3dSchools/school/lessonRooms/sprint_123456');
});
