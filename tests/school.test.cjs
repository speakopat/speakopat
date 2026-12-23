const test=require('node:test'),assert=require('node:assert/strict');
test('Battle School question bank and scoring',async()=>{
 const b=await import('../www/school-battle.js');
 assert.equal(b.QUESTIONS.length,20);
 for(const [q,opts,right] of b.QUESTIONS){assert.ok(q);assert.equal(opts.length,4);assert.ok(right>=0&&right<4);}
 const ids=b.chooseQuestions(()=>0.5);assert.equal(ids.length,5);assert.equal(new Set(ids).size,5);
 const ranks=b.standings([{uid:'a',correct:true},{uid:'a',correct:false},{uid:'b',correct:true},{uid:'b',correct:true}]);
 assert.deepEqual(ranks.map(x=>[x.uid,x.points]),[['b',20],['a',10]]);
});
test('Class comparisons use approved students and averages',async()=>{
 const {classStandings}=await import('../www/school-battle.js');
 const r=classStandings([{id:'a',name:'A'},{id:'b',name:'B'},{id:'c',name:'C'}],[
 {classId:'a',role:'student',approved:true,points:20},{classId:'a',role:'student',approved:true,points:0},
 {classId:'b',role:'student',approved:true,points:15},{classId:'a',role:'student',approved:false,points:999}]);
 assert.deepEqual(r.map(x=>x.id),['b','a','c']);assert.equal(r[1].average,10);
});
test('Only valid YouTube URLs and IDs are accepted',async()=>{
 const {videoId}=await import('../www/school-transcript.js');
 assert.equal(videoId('https://youtu.be/dQw4w9WgXcQ'),'dQw4w9WgXcQ');
 assert.equal(videoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),'dQw4w9WgXcQ');
 assert.equal(videoId('https://youtube.com.evil.test/watch?v=dQw4w9WgXcQ'),'');
 assert.equal(videoId('javascript:alert(1)'),'');
});
test('School invitations normalize pasted codes and preserve role in links',async()=>{
 const {normalizeInvite,inviteError,inviteLink}=await import('../www/school-invite.js');
 assert.equal(normalizeInvite(' abcd-ef12 3456 '),'ABCDEF123456');
 assert.equal(inviteError('ABCDEF123456'),'');
 assert.match(inviteError('AB12'),'12');
 const u=new URL(inviteLink('https://speakopat.com/#school','abcdef123456','parent'));
 assert.equal(u.searchParams.get('role'),'parent');assert.equal(u.searchParams.get('invite'),'ABCDEF123456');
});
