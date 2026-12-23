const {test}=require('node:test');
const assert=require('node:assert/strict');
const R=require('../www/grammar-verse-realtime-core.js');
const {createState}=require('../www/grammar-verse-online-core.js');
const players=[{uid:'p1',name:'A',pilot:0,deck:'swift'},{uid:'p2',name:'B',pilot:1,deck:'swift'}];
const room=mode=>({mode,seed:14,state:createState(mode,players)});
const action=(uid,kind,value,at,question=-1)=>({uid,kind,value,at,question,slot:Math.floor(at/100)});
test('Sprint runs without submissions and only the answering runner gets a boost',()=>{
 const g=room('sprint'),q=R.deck('sprint',g.seed)[0];
 const solo=R.simulate(g,[],3000);
 const actions=[action('p1','lane',0,150),action('p1','answer',q.choices.indexOf(q.answer),300,0)];
 const result=R.simulate(g,actions,3000);
 assert.ok(solo.players.every(p=>p.meters>0));
 assert.ok(result.players[0].meters>result.players[1].meters);
 assert.equal(result.players[1].q,0);
 assert.equal(result.players[0].lane,0);
});
test('Word Cup shares one goal timeline and accepts shots without a question',()=>{
 const g=room('shots');
 const firstAt=300, secondAt=1400;
 const a=action('p1','shot',(R.keeper(g.seed,firstAt)+1)%3,firstAt);
 const b=action('p2','shot',(R.keeper(g.seed,secondAt)+1)%3,secondAt);
 const expected=R.simulate(g,[a,b],1700);
 assert.deepEqual(expected.totals,[1,1]);
 assert.deepEqual(R.simulate(g,[b,a],1700),expected);
 assert.equal(R.simulate(g,[a],R.duration).finish,true);
});
test('Combo Clash resolves two independent moves on a shared clock',()=>{
 const g=room('clash');
 const a=action('p1','attack',0,400), b=action('p2','attack',0,400);
 const duel=R.simulate(g,[a,b],600);
 assert.deepEqual(duel.players.map(p=>p.hp),[14,14]);
 const guard=R.simulate(g,[a,action('p2','attack',1,400)],600);
 assert.deepEqual(guard.players.map(p=>p.hp),[16,16]);
 assert.equal(R.simulate(g,[a],600).players[1].hp,14);
 assert.equal(R.simulate(g,[a,b],R.duration).finish,true);
});
test('sprint reaches a deterministic shared finish and returns stored scoreboard fields',()=>{
 const g=room('sprint');
 const move=action('p1','lane',1,100);
 const m=R.simulate(g,[move],R.duration);
 assert.equal(m.finish,true);
 const state=R.finalState(g,m);
 assert.deepEqual(state.winners,m.winners);
 assert.ok(state.players.every(p=>Number.isFinite(p.progress)));
});

