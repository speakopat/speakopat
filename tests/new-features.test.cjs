const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const sources=require('../www/studio-sources.js'),creator=require('../www/creator-sources-ui.js');
test('category examples, long crossword and word ladders',()=>{
 for(const l of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')for(let i=0;i<3;i++){const row=sources.sample(l,i);assert.equal(row.length,5);for(const w of row)assert.equal(w[0].toUpperCase(),l);}
 const words=['information','translating','educational','interaction','celebration','orientation','generation'].map(w=>[w,'A clue']);
 const cross=sources.crossword(words,15,9,12);assert.ok(cross.length>=2);assert.ok(cross.every(w=>w.word.length>=9&&w.r<15&&w.c<15));
 const path=sources.ladder(['cold','cord','card','warm','ward'].map(w=>[w]));assert.ok(path.length>=3);
 for(let i=1;i<path.length;i++)assert.equal([...path[i]].filter((c,j)=>c!==path[i-1][j]).length,1);
});
test('Todoist CSV import preserves descriptions and safe links',()=>{
 const rows=creator.parse('TYPE,CONTENT,DESCRIPTION,SECTION\r\nsection,İncelenecek Sayfalar,,\r\ntask,"Interview, ideas","A caption\nhttps://example.com/page",\r\nsection,Other,,\r\ntask,Skip,,');
 assert.equal(rows.length,1);assert.equal(rows[0].title,'Interview, ideas');assert.equal(rows[0].url,'https://example.com/page');assert.match(rows[0].description,/caption/);
 assert.equal(creator.url('javascript:alert(1)'),'');
 assert.equal(creator.parse('One idea\nAnother idea').length,2);
});
test('foundation and separate exam learning tracks',()=>{
 const f=require('../www/verb-to-be.js').unit(),a=require('../www/advanced-exams.js'),q=require('../www/advanced-questions.js');
 assert.equal(f.topics.length,7);assert.ok(f.topics.every(t=>t.q.length>=150));
 for(const t of f.topics)for(const q of t.q)assert.doesNotMatch(q[1],/^(We|They|My friends|The \w+s|Anna and Ben|Our team members) .*\ban? (teacher|student|writer|doctor|artist|actor)\b|train.*(table|shelf|desk)/,t.id);
 for(const e of ['ydt','yds']){const u=a.unit(e,q);assert.equal(u.track,e);assert.ok(u.topics.length>=18);
 for(const t of u.topics)for(const r of t.q)assert.ok(r[2][r[3]]!=null,t.id);}
});
test('every Speak Trivia Talk category has a corresponding live source',()=>{
 const {boot}=require('./features-harness.cjs'),{features:f,ctx}=boot('en');
 const cloud=fs.readFileSync(require.resolve('../www/cloud.js'),'utf8');
 const raw=cloud.slice(cloud.indexOf('function rawFrom('),cloud.indexOf('/* Turn raw items'));
 const env={window:ctx,U:f.U,PK:ctx.SPK.packs,shuffle:a=>a.slice()};vm.createContext(env);vm.runInContext(raw,env);
 for(const g of f.triviaBank.groups){const rows=env.rawFrom('x:trivia:'+g.id,['Pre-A1','A1','A2','B1','B2','C1','C2']);
 const expected=g.indexes.filter(i=>!f.triviaBank.rows[i][1]||['Pre-A1','A1','A2','B1','B2','C1','C2'].includes(f.triviaBank.rows[i][1]));
 assert.equal(rows.length,expected.length,g.id);assert.ok(rows.every(r=>r[0]==='mc'&&r[2][r[3]]!=null),g.id);
 }
});
