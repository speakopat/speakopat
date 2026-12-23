// Gramer Labirenti: oyunun kuralları (çizim yok). Durum tek nesnede, saniyede 60 sabit adım.
(function(root){
 'use strict';
 const DIR=[[1,0],[0,1],[-1,0],[0,-1]],LV=[{n:2,sp:.03,see:4,err:.5,life:5},{n:3,sp:.042,see:5,err:.35,life:4},{n:4,sp:.054,see:7,err:.2,life:3}],PSP=.088,FREEZE=300;
 const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
 // Tek sayılı ızgara: önce ağaç, sonra çıkmazlar açılır; böylece her yerden kaçış vardır.
 function maze(W,H,r){
  const g=Array.from({length:H},()=>Array(W).fill(1)),st=[[1,1]];g[1][1]=0;
  while(st.length){const [x,y]=st[st.length-1],o=DIR.filter(([a,b])=>g[y+b*2]?.[x+a*2]===1);if(!o.length){st.pop();continue;}const [a,b]=o[Math.floor(r()*o.length)];g[y+b][x+a]=0;g[y+b*2][x+a*2]=0;st.push([x+a*2,y+b*2]);}
  for(let y=1;y<H;y+=2)for(let x=1;x<W;x+=2){const shut=DIR.filter(([a,b])=>g[y+b][x+a]===1);if(shut.length<3)continue;const o=shut.filter(([a,b])=>x+a>0&&y+b>0&&x+a<W-1&&y+b<H-1),[a,b]=o[Math.floor(r()*o.length)];g[y+b][x+a]=0;}
  for(let k=0;k<W*H/22;k++){const x=1+Math.floor(r()*(W-2)),y=1+Math.floor(r()*(H-2));if((x+y)%2&&g[y][x]===1)g[y][x]=0;}
  return g;}
 function dist(S,x,y){const d=Array.from({length:S.H},()=>Array(S.W).fill(-1)),q=[[x,y]];d[y][x]=0;for(let i=0;i<q.length;i++){const [a,b]=q[i];for(const [c,e] of DIR){const X=a+c,Y=b+e;if(S.g[Y]?.[X]===0&&d[Y][X]<0){d[Y][X]=d[b][a]+1;q.push([X,Y]);}}}return d;}
 const pos=e=>[e.x+e.dx*e.t,e.y+e.dy*e.t],inside=(S,x,y)=>x>0&&y>0&&x<S.W-1&&y<S.H-1;
 function create({W=21,H=13,level=1,questions,seed=1}){
  const r=rng(seed),S={W,H,lv:level,r,g:maze(W,H,r),qs:questions,qi:-1,doors:[],coins:[],chalk:null,score:0,streak:0,best:0,life:LV[level].life,right:0,log:[],frz:0,inv:0,t:0,ph:'wait',ev:[],p:{x:1,y:1,dx:0,dy:0,t:0,face:0},mon:[]};
  let cx=(W-1)/2,cy=(H-1)/2;if(!(cx%2))cx--;if(!(cy%2))cy--;S.home=[cx,cy];S.p.x=cx;S.p.y=cy;
  for(let i=0;i<LV[level].n;i++)S.mon.push({x:1,y:1,dx:0,dy:0,t:0,k:i,to:null});next(S);return S;}
 const cells=S=>{const o=[];for(let y=1;y<S.H-1;y++)for(let x=1;x<S.W-1;x++)if(S.g[y][x]===0)o.push([x,y]);return o;};
 function spread(S,all){const [x,y]=[S.p.x,S.p.y],d=dist(S,Math.max(1,Math.min(S.W-2,x)),Math.max(1,Math.min(S.H-2,y))),far=cells(S).sort((a,b)=>d[b[1]][b[0]]-d[a[1]][a[0]]);const used=[];
  for(const m of S.mon){if(!all&&d[m.y]?.[m.x]>7){used.push([m.x,m.y]);continue;}const c=far.find(c=>used.every(u=>Math.abs(u[0]-c[0])+Math.abs(u[1]-c[1])>5))||far[0];used.push(c);Object.assign(m,{x:c[0],y:c[1],dx:0,dy:0,t:0,to:null});}}
 function next(S){
  S.qi++;if(S.qi>=S.qs.length){S.ph='win';S.ev.push(['win']);return;}
  for(const d of S.doors)S.g[d.y][d.x]=1;S.doors=[];const r=S.r,q=S.qs[S.qi],p=S.p;
  if(!inside(S,p.x,p.y)){p.x=Math.max(1,Math.min(S.W-2,p.x));p.y=Math.max(1,Math.min(S.H-2,p.y));}Object.assign(p,{dx:0,dy:0,t:0});
  // kapılar dış duvarda: yanlışlıkla içinden geçilmez
  const side=[0,1,2,3].sort(()=>r()-.5),odd=n=>1+2*Math.floor(r()*((n-1)/2));q.options.forEach((_,i)=>{let x,y,k=0;do{const s=side[i%4];x=s===0?S.W-1:s===2?0:odd(S.W);y=s===1?S.H-1:s===3?0:odd(S.H);}while(k++<40&&(S.doors.some(d=>Math.abs(d.x-x)+Math.abs(d.y-y)<4)||Math.abs(p.x-x)+Math.abs(p.y-y)<4));S.doors.push({x,y,i,shut:false});S.g[y][x]=2;});
  const free=cells(S).filter(c=>Math.abs(c[0]-p.x)+Math.abs(c[1]-p.y)>2).sort(()=>r()-.5);S.coins=free.slice(0,6).map(c=>({x:c[0],y:c[1]}));S.chalk=S.qi%2===0?{x:free[7][0],y:free[7][1]}:null;
  spread(S,S.qi===0);S.miss=0;S.frz=0;S.ph='wait';S.ev.push(['q']);}
 function finish(S,ok){const q=S.qs[S.qi];S.log.push({q,ok:ok&&!S.miss,miss:S.miss});}
 function enter(S,d){const q=S.qs[S.qi];if(d.i===q.answer){const gain=S.miss?40:100+Math.min(S.streak,5)*20;if(!S.miss){S.right++;S.streak++;if(S.streak%4===0&&S.life<LV[S.lv].life+1){S.life++;S.ev.push(['life',d.x,d.y]);}S.best=Math.max(S.best,S.streak);}S.score+=gain;finish(S,true);S.ev.push(['ok',gain,d.x,d.y]);S.ph='show';S.pt=70;}
  else{d.shut=true;S.g[d.y][d.x]=1;S.miss++;S.streak=0;S.ev.push(['no',d.i,d.x,d.y]);hurt(S,'no',d);}}
 function hurt(S,why,d){S.life--;S.inv=150;if(d){const x=Math.max(1,Math.min(S.W-2,d.x)),y=Math.max(1,Math.min(S.H-2,d.y));Object.assign(S.p,{x,y,dx:0,dy:0,t:0});}if(S.life<=0){finish(S,false);S.ph='lose';S.ev.push(['lose']);}
  else if(why==='hit'){Object.assign(S.p,{x:S.home[0],y:S.home[1],dx:0,dy:0,t:0});spread(S,true);S.ph='wait';}}
 const open=(S,x,y,me)=>{const v=S.g[y]?.[x];return v===0||me&&v===2;};
 function think(S,m,pd){
  const L=LV[S.lv],p=S.p,near=pd[m.y][m.x],o=DIR.filter(([a,b])=>open(S,m.x+a,m.y+b)&&!(a===-m.dx&&b===-m.dy&&(m.dx||m.dy))),D=o.length?o:DIR.filter(([a,b])=>open(S,m.x+a,m.y+b));if(D.length===1)return D[0];
  const see=near>=0&&near<=L.see+(m.k===0?2:0);if(see&&S.r()>L.err&&S.inv<=0){let f=pd;if(m.k===1&&near>3){const X=p.x+p.dx*3,Y=p.y+p.dy*3;if(inside(S,X,Y)&&S.g[Y][X]===0)f=dist(S,X,Y);}return D.reduce((a,b)=>f[m.y+b[1]][m.x+b[0]]<f[m.y+a[1]][m.x+a[0]]?b:a);}
  if(!m.to||m.to[0]===m.x&&m.to[1]===m.y){const c=cells(S),near2=m.k===2&&S.doors.length?S.doors[Math.floor(S.r()*S.doors.length)]:null;m.to=near2?[Math.max(1,Math.min(S.W-2,near2.x)),Math.max(1,Math.min(S.H-2,near2.y))]:c[Math.floor(S.r()*c.length)];}
  const f=dist(S,m.to[0],m.to[1]);return D.reduce((a,b)=>f[m.y+b[1]][m.x+b[0]]<f[m.y+a[1]][m.x+a[0]]?b:a);}
 // want: 0 sağ, 1 aşağı, 2 sol, 3 yukarı, -1 yok
 function step(S,want){
  S.t++;const p=S.p;if(S.ph==='win'||S.ph==='lose')return;if(S.ph==='show'){if(--S.pt<=0)next(S);return;}
  if(S.ph==='wait'){if(want<0||!open(S,p.x+DIR[want][0],p.y+DIR[want][1],true))return;S.ph='play';}
  if(S.inv>0)S.inv--;if(S.frz>0)S.frz--;const w=want>=0?DIR[want]:null;
  if(p.t>0&&w&&w[0]===-p.dx&&w[1]===-p.dy){p.x+=p.dx;p.y+=p.dy;p.dx=w[0];p.dy=w[1];p.t=1-p.t;p.face=want;}
  if(p.t===0){if(w&&open(S,p.x+w[0],p.y+w[1],true)){p.dx=w[0];p.dy=w[1];p.face=want;}else if(!open(S,p.x+p.dx,p.y+p.dy,true)||S.g[p.y+p.dy][p.x+p.dx]===2)p.dx=p.dy=0;}
  if(p.dx||p.dy){p.t+=PSP;if(p.t>=1){p.t=0;p.x+=p.dx;p.y+=p.dy;const c=S.coins.findIndex(c=>c.x===p.x&&c.y===p.y);if(c>=0){S.coins.splice(c,1);S.score+=10;S.ev.push(['coin',p.x,p.y]);}
   if(S.chalk?.x===p.x&&S.chalk.y===p.y){S.chalk=null;S.frz=FREEZE;S.ev.push(['chalk',p.x,p.y]);}const d=S.doors.find(d=>!d.shut&&d.x===p.x&&d.y===p.y);if(d){enter(S,d);return;}}}
  if(S.frz<=0){let pd=null;const L=LV[S.lv],sp=L.sp*(1+Math.min(.18,S.qi*.012));for(const m of S.mon){if(m.t===0){pd=pd||dist(S,Math.max(1,Math.min(S.W-2,p.x)),Math.max(1,Math.min(S.H-2,p.y)));[m.dx,m.dy]=think(S,m,pd);}m.t+=sp;if(m.t>=1){m.t=0;m.x+=m.dx;m.y+=m.dy;}}}
  if(S.inv<=0&&S.frz<=0){const [x,y]=pos(p);for(const m of S.mon){const [a,b]=pos(m);if(Math.hypot(a-x,b-y)<.62){S.streak=0;S.ev.push(['hit',x,y]);hurt(S,'hit');break;}}}}
 // Site sorusunu oyunun biçimine çevirir; şıkları karıştırır.
 function question(q,r=Math.random){if(!Array.isArray(q)||q[0]!=='mc'||!Array.isArray(q[2])||q[2].length<2)return null;const right=String(q[2][q[3]]),seen=new Set([right]);let o=q[2].map(String).filter(x=>!seen.has(x)&&seen.add(x));if(!o.length)return null;o=o.sort(()=>r()-.5).slice(0,3).concat(right).sort(()=>r()-.5);return{text:String(q[1]),options:o,answer:o.indexOf(right),why:q[4]||''};}
 const api={create,step,question,pos,dist,maze,rng,DIR,LV,FREEZE};if(typeof module!=='undefined')module.exports=api;root.SPKMAZECORE=api;
})(typeof window!=='undefined'?window:globalThis);
