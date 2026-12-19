const {test}=require('node:test');
const assert=require('node:assert/strict');
const C=require('../www/classopat-core.js'),E=require('../www/game-studio.js'),A=require('../www/avatars.js'),D=require('../www/drama-originals.js'),F=require('../www/football-content.js');
test('Classopat points, undo, attendance and random selection',()=>{
 const b=C.board('9/A');b.students=['Ada','Ece','Mert'].map(n=>C.student(n));
 assert.ok(C.award(b,b.students[0].id,2,'Participation'));assert.equal(b.students[0].points,2);
 assert.ok(!C.award(b,b.students[0].id,101,'Invalid'));assert.ok(C.undo(b));assert.equal(b.students[0].points,0);
 b.attendance[C.today()]={[b.students[2].id]:'absent'};
 const a=C.draw(b,()=>0),e=C.draw(b,()=>0);assert.notEqual(a.id,e.id);
 assert.equal(C.draw(b,()=>0).id,a.id);
 b.avoid=[[a.id,e.id]];assert.equal(C.groups(b,3,()=>0),null);
 assert.match(C.report(b),/Attendance/);
});
test('life points and card effects respect zero, shields and maximum',()=>{
 assert.deepEqual(E.damage(500,1000,false),{lp:0,shield:false});
 assert.deepEqual(E.damage(2000,1000,true),{lp:2000,shield:false});
 const p={lp:1900,shield:false},t={lp:2000,shield:true};
 E.cardEffect('heal',p,t,2000);assert.equal(p.lp,2000);
 E.cardEffect('attack',p,t,2000);assert.equal(t.lp,2000);assert.equal(t.shield,false);
 E.cardEffect('shield',p,t,2000);assert.equal(p.shield,true);
 const cells=new Map();for(const w of E.crossword)for(let i=0;i<w.word.length;i++){
  const key=(w.r+(w.dir==='d'?i:0))+','+(w.c+(w.dir==='a'?i:0));
  assert.ok(!cells.has(key)||cells.get(key)===w.word[i]);cells.set(key,w.word[i]);
 }
 const grid=E.createGrid(['apple','river','garden']);assert.equal(grid.grid.length,12);assert.equal(grid.placed.length,3);
});
test('avatars reject unsafe content and render fallbacks',()=>{
 assert.ok(A.valid('preset:fox'));assert.ok(!A.valid('javascript:alert(1)'));assert.ok(!A.valid('data:image/svg+xml;base64,AAAA'));
 assert.match(A.html('preset:fox','<x>'),/🦊/);assert.doesNotMatch(A.html('','<script>'),/<script>/);
});
test('original scenes and football questions have unique IDs and answers',()=>{
 const d=D.create();assert.equal(d.length,36);assert.equal(new Set(d.map(x=>x.play)).size,12);
 assert.equal(new Set(d.map(x=>x.id)).size,36);for(const s of d){assert.ok(s.lines.length>=8);assert.ok(D.continuation(s).length>=8);}
 const f=F.create();assert.ok(f.length>=170);for(const [,a,w] of f)assert.equal(new Set([a,...w]).size,4);
});
