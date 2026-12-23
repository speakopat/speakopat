const {test}=require('node:test');
const assert=require('node:assert/strict');
const C=require('../www/grammar-verse-core.js');

test('all original questions have unique choices and balanced answer positions',()=>{
  const all=C.questions([]);
  assert.equal(all.length,24);
  const balance=[0,0,0,0];
  for(const question of all){
    assert.equal(new Set(question.choices).size,4);
    const position=question.choices.indexOf(question.answer);
    assert.ok(position>=0);
    balance[position]++;
    assert.ok(question.explanation);
  }
  assert.deepEqual(balance,[6,6,6,6]);
  assert.ok(C.questions(['tense','modal']).every(q=>['tense','modal'].includes(q.topic)));
});
test('boss combo advances once and awards the win after viewing feedback',()=>{
  const round=C.createRound('boss',C.questions([]));
  for(let i=0;i<3;i++){
    const question=round.deck[i];
    assert.equal(C.answer(round,question.answer),true);
    assert.equal(C.answer(round,question.answer),false);
    assert.equal(C.advance(round),true);
  }
  assert.equal(round.hp,0);assert.equal(round.outcome,'win');
  assert.equal(C.advance(round),false);assert.equal(round.log.length,3);
});
test('incorrect answers reset a boss combo and depleted health ends the match',()=>{
  const round=C.createRound('boss',C.questions([]),{hp:4,life:1});
  C.answer(round,round.deck[0].answer);C.advance(round);
  assert.equal(C.answer(round,'bad input'),false);
  C.answer(round,null);C.advance(round);
  assert.equal(round.chain,0);assert.equal(round.life,0);assert.equal(round.outcome,'loss');
});
test('practice advances without health loss and local league ranks completed wins first',()=>{
  const round=C.createRound('practice',C.questions(['tense']).slice(0,1));
  C.answer(round,null);C.advance(round);
  assert.equal(round.life,round.boss.life);
  assert.equal(round.outcome,'complete');
  assert.deepEqual(C.standings(['A','B'],[[{name:'A',points:2,won:true},{name:'B',points:1,won:false}]]).map(x=>x.wins),[1,0]);
});
test('weekly and daily runs use the local calendar',()=>{
  assert.equal(C.week(new Date(2026,11,27,23)), '2026-12-21');
  assert.equal(C.day(new Date(2026,11,27,23)), '2026-12-27');
});

test('online knockout seeds balanced teams and advances eight teams to one champion',()=>{
  const ids=Array.from({length:17},(_,i)=>'user'+i);
  let state=C.createKnockout(ids,8);
  assert.throws(()=>C.createKnockout(ids.slice(0,7),8),/öğrenci/);
  assert.deepEqual(Array.from({length:4},(_,i)=>C.knockoutStage(i,4,8)),[0,0,1,2]);
  const membership=Object.values(state.assignments);
  const counts=state.active.map(team=>membership.filter(x=>x===team).length);
  assert.equal(Math.max(...counts)-Math.min(...counts),1);
  for(let stage=0;stage<3;stage++){
    const board=ids.map(uid=>({uid,stage,stageScore:state.assignments[uid]%2===0?100:0,stageTime:50}));
    state=C.knockoutRound(state,board,stage);
    assert.equal(state.active.length,4>>stage);
  }
  assert.equal(state.results.length,3);
  assert.equal(state.active[0],2);
});
test('online knockout ties compare answer time before the stable seed',()=>{
  const state=C.createKnockout(['first','second'],2);
  const rows=[{uid:'first',stage:0,stageScore:100,stageTime:101},{uid:'second',stage:0,stageScore:100,stageTime:100}];
  assert.deepEqual(C.knockoutRound(state,rows,0).active,[2]);
  assert.deepEqual(C.knockoutRound(state,[],0).active,[1]);
});
