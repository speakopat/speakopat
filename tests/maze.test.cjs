const test=require('node:test'),assert=require('node:assert/strict'),M=require('../www/maze-core.js');
const qs=(n,k=4)=>Array.from({length:n},(_,i)=>({text:'Q'+i,options:Array.from({length:k},(_,j)=>'o'+j),answer:i%k,why:''}));
const go=(S,x,y,bad=[])=>{ // hedefe giden ilk yön; canavarların yakınından geçmez
 const block=new Set(bad),q=[[S.p.x,S.p.y,-1]],seen=new Set([S.p.x+','+S.p.y]);for(let i=0;i<q.length;i++){const [a,b,f]=q[i];if(a===x&&b===y)return f;M.DIR.forEach(([c,d],k)=>{const X=a+c,Y=b+d,key=X+','+Y;if(seen.has(key)||block.has(key))return;const v=S.g[Y]?.[X];if(v===0||(v===2&&X===x&&Y===y)){seen.add(key);q.push([X,Y,f<0?k:f]);}});}return -1;};
const play=(seed,level,smart)=>{const S=M.create({level,seed,questions:qs(10)});let want=-1;for(let i=0;i<60*120&&S.ph!=='win'&&S.ph!=='lose';i++){if(S.p.t===0&&S.doors.length){const d=S.doors.find(d=>d.i===S.qs[S.qi]?.answer);if(d){const bad=[];if(smart&&S.frz<=0)for(const m of S.mon)for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(Math.abs(x)+Math.abs(y)<=2)bad.push((m.x+m.dx+x)+','+(m.y+m.dy+y));want=go(S,d.x,d.y,bad);if(want<0&&smart&&S.frz<=0){const ds=S.mon.map(m=>M.dist(S,m.x,m.y)),safe=([a,b])=>{const X=S.p.x+a,Y=S.p.y+b;return S.g[Y]?.[X]===0?Math.min(...ds.map(q=>q[Y][X])):-1;};want=[0,1,2,3].reduce((x,y)=>safe(M.DIR[y])>safe(M.DIR[x])?y:x);if(S.ph==='wait')want=go(S,d.x,d.y);}else if(want<0)want=go(S,d.x,d.y);}}M.step(S,want);S.ev.length=0;}return S;};
test('every maze is fully connected, loops back and keeps doors on the outer wall',()=>{
 for(const [W,H] of [[21,13],[13,19]])for(let seed=1;seed<=40;seed++){const S=M.create({W,H,seed,questions:qs(3,2+seed%3)}),d=M.dist(S,S.p.x,S.p.y);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(S.g[y][x]===0){assert.ok(d[y][x]>=0);if(x%2&&y%2)assert.ok(M.DIR.filter(([a,b])=>S.g[y+b][x+a]!==1).length>=2,'çıkmaz '+seed);}
  assert.equal(S.doors.length,2+seed%3);assert.equal(new Set(S.doors.map(o=>o.x+','+o.y)).size,S.doors.length);
  for(const o of S.doors){assert.ok(o.x===0||o.y===0||o.x===W-1||o.y===H-1);assert.ok(M.DIR.some(([a,b])=>S.g[o.y+b]?.[o.x+a]===0));}for(const m of S.mon)assert.ok(d[m.y][m.x]>5,'canavar uzakta başlar');}
});
test('creatures wait until the player moves, so there is time to read',()=>{
 const S=M.create({seed:3,questions:qs(2)}),at=JSON.stringify(S.mon);for(let i=0;i<600;i++)M.step(S,-1);assert.equal(JSON.stringify(S.mon),at);assert.equal(S.ph,'wait');
});
test('right door scores, wrong door costs a life and closes',()=>{
 const S=M.create({seed:5,questions:qs(2)}),into=i=>{const d=S.doors.find(d=>d.i===i),n=M.DIR.findIndex(([a,b])=>S.g[d.y-b]?.[d.x-a]===0);Object.assign(S.p,{x:d.x-M.DIR[n][0],y:d.y-M.DIR[n][1],dx:0,dy:0,t:0});S.mon=[];for(let k=0;k<14;k++)M.step(S,n);return d;};
 const life=S.life,w=into(1);assert.equal(S.life,life-1);assert.equal(w.shut,true);assert.equal(S.g[w.y][w.x],1);assert.equal(S.qi,0);
 into(0);assert.equal(S.score,40);assert.equal(S.right,0);assert.equal(S.ph,'show');for(let i=0;i<80;i++)M.step(S,-1);assert.equal(S.qi,1);into(1);assert.equal(S.right,1);assert.equal(S.score,140);for(let i=0;i<80;i++)M.step(S,-1);assert.equal(S.ph,'win');assert.deepEqual(S.log.map(l=>l.ok),[false,true]);
});
test('levels get harder but a careful player survives',()=>{
 const lost=(lv,smart)=>{let n=0;for(let s=1;s<=30;s++)n+=play(s*7,lv,smart).ph==='lose';return n/30;};
 const care=[0,1,2].map(l=>lost(l,true)),rush=[0,1,2].map(l=>lost(l,false));assert.ok(care[0]<=.1&&care[1]<=.2&&care[2]<=.55,'dikkatli '+care);assert.ok(rush[0]<rush[1]&&rush[1]<=rush[2]&&rush[0]<=.5,'dikkatsiz '+rush);
});
test('site questions keep one correct option after shuffling',()=>{
 const q=['mc','She ___ tea.',['drink','drinks','drinking','drank','drunk'],1,'he/she/it → -s'];for(let i=0;i<50;i++){const o=M.question(q);assert.equal(o.options.length,4);assert.equal(o.options[o.answer],'drinks');}
 assert.equal(M.question(['gap','x',['a']]),null);assert.equal(M.question(['mc','x',['a','a'],0]),null);
});
