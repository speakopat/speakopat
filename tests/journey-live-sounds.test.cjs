const {test}=require('node:test'),assert=require('node:assert/strict');
test('live Journey sounds fire once per phase and reflect the learner answer',async()=>{
 const {journeySound}=await import('../www/journey-live.js');
 let last='';
 const step=(phase,round,host=false,choice)=>{const r=journeySound(last,'123456',{phase,round,correct:1},host,choice);last=r.key;return r.effect;};
 assert.equal(step('lobby',0),null);
 assert.equal(step('q',0),'playStartQ');assert.equal(step('q',0),null);
 assert.equal(step('reveal',0,false,1),'playPoints');assert.equal(step('reveal',0,false,1),null);
 assert.equal(step('q',1),'playNewQ');assert.equal(step('reveal',1,false,0),'playFail');
 assert.equal(step('q',2),'playNewQ');assert.equal(step('reveal',2,true),'playNotif');
 assert.equal(journeySound('', '123456', {phase:'reveal',round:3,board:[{score:100}]},true).effect,'playPoints');
 assert.equal(step('end',2),'playDone');assert.equal(step('end',2),null);
});
