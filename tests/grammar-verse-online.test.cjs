const {test}=require('node:test');
const assert=require('node:assert/strict');
const G=require('../www/grammar-verse-online-core.js');
const roster=[{uid:'u1',name:'A',pilot:0,deck:'guard'},{uid:'u2',name:'B',pilot:1,deck:'tact'}];
const setup=mode=>({mode,seed:17,round:0,state:G.createState(mode,roster)});
function good(game,p,index=0){
 const q=G.question(game), choices=G.choices(game,p);
 return {answer:q?q.choices.indexOf(q.answer):-1,move:choices.length?Math.min(index,choices.length-1):-1,spoken:true};
}
test('every online game has valid deterministic inputs and reaches a shared result',()=>{
 assert.equal(G.modes.length,10);
 for(const mode of G.modes){
  const g=setup(mode);
  let done=false;
  for(let i=0;i<G.limit[mode];i++){
   const actions=new Map(g.state.players.filter(p=>G.expected(g,p)).map(p=>[p.uid,good(g,p,1)]));
   for(const p of g.state.players.filter(p=>G.expected(g,p)))assert.ok(G.validMove(g,p,actions.get(p.uid)),mode);
   const result=G.resolve(g,actions);
   assert.deepEqual(result,G.resolve(g,actions),mode);
   assert.doesNotThrow(()=>JSON.stringify(result));
   g.state=result.state;g.round++;
   if(result.done){done=true;break;}
  }
  assert.ok(done,mode+' ends');
 }
});
test('two devices can choose independent lanes and get different race distances',()=>{
 const g=setup('sprint');
 const result=G.resolve(g,new Map([['u1',good(g,g.state.players[0],0)],['u2',{answer:(good(g,g.state.players[1]).answer+1)%4,move:0}]]));
 assert.deepEqual(result.state.players.map(p=>p.progress),[16,7]);
 assert.equal(g.state.players[0].progress,0);
});
test('only the active relay team submits and a directional vote moves Reddertude',()=>{
 const relay=setup('relay');
 assert.equal(G.validMove(relay,relay.state.players[1],{answer:-1,move:1}),false);
 const first=G.resolve(relay,new Map([['u1',{answer:-1,move:1}]]));
 assert.equal(first.state.shared,1);
 assert.equal(first.state.activeTeam,1);
 const story=setup('reddertude');
 const route=G.resolve(story,new Map(roster.map(p=>[p.uid,{answer:-1,move:1}])));
 assert.equal(route.state.node,'rail');
 assert.equal(route.done,false);
});
test('Word Cup can score through the keeper with a correct spoken challenge',()=>{
 const g=setup('shots'),keeper=g.seed%3;
 const ok=good(g,g.state.players[0],keeper);
 const result=G.resolve(g,new Map([['u1',ok],['u2',{...ok,spoken:false}]]));
 assert.deepEqual(result.state.players.map(p=>p.score),[1,0]);
});
test('selected decks change the actions a phone may play',()=>{
 const g=setup('decks');
 assert.match(G.choices(g,g.state.players[0])[0],/Barrier/);
 assert.match(G.choices(g,g.state.players[1])[0],/Focus/);
});

