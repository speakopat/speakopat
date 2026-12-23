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
 assert.ok(syntax.includes('se.launch()'));
 assert.ok(shots.includes('player.pow=Math.min(600'));
 assert.ok(clash.includes('player.en=Math.min(100'));
 assert.ok(relay.includes('p.sc=Math.min(1000'));
 assert.ok(content('decks.html').includes('window.V3.nativeQuestion(t.next())'));
 assert.ok(content('story.html').includes('Nd(target)'));
 assert.ok(content('reddertude.html').includes('sn.findIndex(character=>character.id==="redder")'));
});
