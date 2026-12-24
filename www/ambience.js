/* Pomodoro arka plan sesleri. Hiçbiri kayıt değildir: her döngü tarayıcıda hesaplanır, internet ve telif gerektirmez.
   Döngüler AudioBuffer olarak çalar; sekme arkadayken de kesilmez. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKAMB=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const SR=24000,TAU=Math.PI*2;
const SESLER={fire:['🔥','Şömine',20],rain:['🌧️','Yağmur',18],forest:['🌲','Orman ve kuşlar',32],waves:['🌊','Deniz dalgaları',36],night:['🌙','Yaz gecesi',20],cafe:['☕','Kafe',28],calm:['🧘','Rahatlatıcı',48],jazz:['🎷','Jazz',48],brown:['🌫️','Düz uğultu',12]};
const rng=s=>()=>{s|=0;s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const lp=f=>{const a=1-Math.exp(-TAU*f/SR);let y=0;return x=>y+=a*(x-y);},hp=f=>{const l=lp(f);return x=>x-l(x);};
/** İki kutuplu bant süzgeci */
function bp(f,q){const w=TAU*f/SR,a=Math.sin(w)/(2*q),c=Math.cos(w),a0=1+a;let x1=0,x2=0,y1=0,y2=0;return x=>{const y=(a*x-a*x2+2*c*y1-(1-a)*y2)/a0;x2=x1;x1=x;y2=y1;y1=y;return y;};}
/** Sürekli sesi dikişsiz döngüye çevirir: sondaki parça başa eşit güçle karışır */
function dik(n,fn){const f=Math.round(SR*1.5),o=new Float32Array(n);for(let i=-4000;i<0;i++)fn(0);for(let i=0;i<n+f;i++){const v=fn(i);if(i<n)o[i]=i<f?v*Math.sin(i/f*Math.PI/2):v;else o[i-n]+=v*Math.cos((i-n)/f*Math.PI/2);}return o;}
/** Kısa olayı (çıtırtı, kuş, nota) döngüye ekler; sondan taşan kısım başa döner */
function koy(b,at,len,fn){const n=b.length,s=Math.floor(at*SR),m=Math.floor(len*SR);for(let i=0;i<m;i++)b[(s+i)%n]+=fn(i/SR,i/m);}
const cift=(n,f)=>[dik(n,f(0)),dik(n,f(1))],iki=(c,at,len,pan,fn)=>{const n=c[0].length,s=Math.floor(at*SR),m=Math.floor(len*SR),l=Math.cos(pan*Math.PI/2),r=Math.sin(pan*Math.PI/2);for(let i=0;i<m;i++){const v=fn(i/SR,i/m),k=(s+i)%n;c[0][k]+=v*l;c[1][k]+=v*r;}};
/** Küçük oda yankısı; döngü iki kez geçirilir ki kuyruk da başa bağlansın */
function yanki(c,mix){return c.map((b,k)=>{const n=b.length,cb=[1687,1811,1973,2131].map(d=>({b:new Float32Array(d+k*23),i:0,l:0})),ap=[347,113].map(d=>({b:new Float32Array(d+k*7),i:0})),o=new Float32Array(n);for(let p=0;p<2;p++)for(let i=0;i<n;i++){let w=0;for(const q of cb){const y=q.b[q.i];q.l+=.45*(y-q.l);q.b[q.i]=b[i]+q.l*.8;q.i=(q.i+1)%q.b.length;w+=y;}w*=.25;for(const q of ap){const y=q.b[q.i];q.b[q.i]=w+y*.5;w=y-w*.5;q.i=(q.i+1)%q.b.length;}if(p)o[i]=b[i]+w*mix;}return o;});}
const hz=m=>440*2**((m-69)/12);
const URET={
 brown(n,r){return cift(n,()=>{const a=lp(130),b=lp(420);return()=>{const w=r()*2-1;return a(w)*3.2+b(w)*.7;};});},
 fire(n,r){const c=cift(n,()=>{const a=lp(95),b=bp(420,.6),g=lp(1.6),h=hp(2600);return()=>{const w=r()*2-1,s=.75+g(r()*2-1)*38;return a(w)*2.6*s+b(w)*.22*s+h(w)*.012;};});
  for(let t=0;t<n/SR;t+=-Math.log(1-r())*.085){const big=r()<.07,f=big?700+r()*900:1500+r()*4200,q=bp(Math.min(f,9000),big?2:3.5),d=big?.03+r()*.05:.004+r()*.014,g=(big?1.5:.25+r()*r()*1.3);iki(c,t,d*6,.2+r()*.6,x=>q((r()*2-1)*Math.exp(-x/d))*g);}return c;},
 rain(n,r){const c=cift(n,()=>{const a=bp(1100,.45),b=hp(3200),d=lp(240),g=lp(.35);return()=>{const w=r()*2-1,s=1+g(r()*2-1)*14;return(a(w)*.42+b(w)*.1+d(w)*.5)*s;};});
  for(let t=0;t<n/SR;t+=-Math.log(1-r())*.045){const f=1400+r()*3600,g=.05+r()*r()*.24;iki(c,t,.045,r(),x=>Math.sin(TAU*f*x*(1+x*5))*Math.exp(-x*130)*g);}return c;},
 waves(n,r){const T=n/SR,k=4;return cift(n,ch=>{const a=lp(330),b=bp(900,.5),h=hp(2200),d=lp(90);return i=>{const w=r()*2-1,p=((i/SR+(ch?.35:0))*k/T)%1,p2=((i/SR)*k/T+.46)%1,e=x=>x<.32?(x/.32)**2.2:Math.exp(-(x-.32)*5.2),s=e(p),z=e(p2)*.45;return d(w)*1.3+a(w)*(.35+s*2.1+z)+b(w)*s*.62+h(w)*(s**2*.2+z*.05);};});},
 forest(n,r){const c=cift(n,()=>{const a=bp(520,.5),b=hp(3000),g=lp(.22);return()=>{const w=r()*2-1,s=Math.max(.15,1+g(r()*2-1)*24);return a(w)*.16*s+b(w)*.022*s;};}),T=n/SR;
  const tur=[[2900,900,.09,5,.12],[4300,-1500,.06,8,.075],[2100,350,.17,3,.24],[3500,1400,.045,11,.06]];for(let t=.6;t<T-.4;t+=.7+r()*2.1){const [f,s,d,k,ar]=tur[Math.floor(r()*4)],m=2+Math.floor(r()*k),pan=.1+r()*.8,g=.035+r()*.09,u=.94+r()*.12;for(let j=0;j<m;j++)iki(c,t+j*ar,d,pan,(x,q)=>Math.sin(TAU*(f*u*x+s*u*x*q*.5+Math.sin(TAU*28*x)*.5))*Math.sin(Math.PI*q)**1.4*g*(1-j/(m*1.7)));}return yanki(c,.5);},
 night(n,r){const c=cift(n,()=>{const a=lp(260),b=bp(700,.5);return()=>{const w=r()*2-1;return a(w)*.42+b(w)*.03;};}),T=n/SR;
  for(const [f,ar,g,pan] of [[4180,.8,.05,.25],[4620,1,.036,.8],[3850,1.25,.03,.5]])for(let j=0;j<Math.round(T/ar);j++){const t=j*T/Math.round(T/ar)+(r()-.5)*.05+.03;for(let k=0;k<3;k++)iki(c,t+k*.05,.042,pan,(x,q)=>Math.sin(TAU*f*x)*Math.sin(Math.PI*q)*g);}
  for(const t of [3.2,8.9,15.4])for(let k=0;k<2;k++)iki(c,t+k*.42,.3,.7,(x,q)=>Math.sin(TAU*(410-k*35)*x)*Math.sin(Math.PI*q)**2*.075);return yanki(c,.35);},
 cafe(n,r){const c=cift(n,()=>{const a=lp(180),b=bp(480,.7);return()=>{const w=r()*2-1;return a(w)*.5+b(w)*.1;};}),T=n/SR;
  for(let v=0;v<16;v++){const dusuk=v%2,f0=(dusuk?98:182)*(.9+r()*.25),pan=.08+r()*.84,uz=.22+r()*.5,yum=lp(900+r()*900);let t=r()*3,son=T-.5;while(t<son){const cum=3+Math.floor(r()*9),ton=f0*(.94+r()*.14);for(let j=0;j<cum&&t<son;j++){const d=.1+r()*.13,F1=[320,480,640,720][Math.floor(r()*4)],F2=[900,1250,1700,2050][Math.floor(r()*4)],p=ton*(1.08-j/cum*.2),a=bp(F1,5),b=bp(F2,7),ses=r()<.16;let ph=0;iki(c,t,d,pan,(x,q)=>{ph=(ph+p*(1+Math.sin(TAU*5*x)*.012)/SR)%1;const s=ses?(r()*2-1)*.5:1-2*ph;return yum(a(s)*1.1+b(s)*.55)*Math.sin(Math.PI*q)**.7*uz*.3;});t+=d*(.85+r()*.35);}t+=.35+r()*3.2;}}
  for(let t=.8;t<T;t+=1.2+r()*3.4){const f=2300+r()*2600,g=.018+r()*.05,pan=r(),m=1+Math.floor(r()*3);for(let j=0;j<m;j++)iki(c,t+j*(.09+r()*.07),.35,pan,x=>(Math.sin(TAU*f*x)+Math.sin(TAU*f*2.76*x)*.5+Math.sin(TAU*f*4.1*x)*.2)*Math.exp(-x*22)*g);}
  {const a=bp(3100,1),b=bp(1500,.8);iki(c,11,3.4,.75,(x,q)=>{const w=r()*2-1;return(a(w)*.13+b(w)*.07)*Math.min(1,x*5)*Math.min(1,(1-q)*6);});}return yanki(c,.45);},
 calm(n,r){const c=[new Float32Array(n),new Float32Array(n)],T=n/SR,ak=[[45,52,57,60,64,71],[41,48,57,60,64,67],[48,55,59,64,67,74],[43,50,59,62,66,69]],d=T/8;
  for(let j=0;j<8;j++){const l=ak[j%4];l.forEach((m,k)=>{for(const u of [-1,1]){const f=hz(m)*(1+u*.0016),g=.075/(1+k*.16),pan=.5+u*.32;iki(c,j*d,d*1.45,pan,(x,q)=>{const e=Math.sin(Math.PI*q)**1.3;return(Math.sin(TAU*f*x)+Math.sin(TAU*f*2*x+k)*.22+Math.sin(TAU*f*3*x)*.06)*e*g*(1+Math.sin(TAU*.13*x+k)*.18);});}});}
  const pen=[69,72,74,76,79,81,84];for(let t=1.4;t<T-1;t+=1.5*(1+Math.floor(r()*2))){const f=hz(pen[Math.floor(r()*7)]),pan=.2+r()*.6,g=.045+r()*.045;iki(c,t,4,pan,x=>(Math.sin(TAU*f*x)*Math.exp(-x*1.25)+Math.sin(TAU*f*2.01*x)*.35*Math.exp(-x*2.4)+Math.sin(TAU*f*3.98*x)*.1*Math.exp(-x*6))*Math.min(1,x*90)*g);}return yanki(c,1.1);},
 jazz(n,r){const c=[new Float32Array(n),new Float32Array(n)],T=n/SR,v=T/64,sw=.64,es=(b,h)=>(b+(h?sw:0))*v; // 16 ölçü, 80 vuruş/dk, özgün bir II-V-I dolaşımı
  // [bas kökü, akor sesleri]
  const Dm=[38,[60,64,65,69]],G=[43,[59,64,65,69]],C=[36,[59,62,64,67]],A=[45,[61,65,67,72]],F=[41,[57,60,64,67]],Fm=[41,[56,60,63,67]],E=[40,[59,62,66,67]],B=[35,[57,62,65,69]],Eb=[40,[56,62,65,71]],ol=[Dm,G,C,A,Dm,G,C,C,F,Fm,E,A,B,Eb,Dm,G];
  const ep=(t,m,len,g,pan)=>iki(c,t,len+.5,pan,x=>{const f=hz(m),e=Math.exp(-x*(1.5+(m-55)*.02))*Math.min(1,x*260)*(x>len?Math.exp(-(x-len)*13):1);return(Math.sin(TAU*f*x+Math.sin(TAU*f*x)*1.15*Math.exp(-x*4))+Math.sin(TAU*f*14*x)*.035*Math.exp(-x*32))*e*g;});
  const bas=(t,m,g)=>iki(c,t,v*1.02,.5,(x,q)=>{const f=hz(m);return(Math.sin(TAU*f*x)+Math.sin(TAU*f*2*x)*.42*Math.exp(-x*5)+Math.sin(TAU*f*3*x)*.16*Math.exp(-x*9))*Math.exp(-x*2.1)*Math.min(1,x*150)*Math.min(1,(1-q)*14)*g;});
  const firca=(t,len,g,f)=>{const a=bp(f,.7);iki(c,t,len,.62,(x,q)=>a(r()*2-1)*Math.sin(Math.PI*Math.min(1,q*1.6+.12))*Math.exp(-q*2.2)*g);},zil=(t,g)=>{const a=hp(5200);iki(c,t,.32,.34,x=>a(r()*2-1)*Math.exp(-x*(18+g*30))*g);};
  ol.forEach(([k,l],o)=>{const b=o*4,s=ol[(o+1)%16][0];
   const y=[k,k+(l.includes(k+24+3)||[1,4,10,12].includes(o)?3:4),k+7,s+(r()<.5?1:-1)];y.forEach((m,j)=>bas(es(b+j,0),m<34?m+12:m,.3+(j%2?.03:0)));
   const vur=[[[0,0,1.5],[1,1,.4]],[[1,1,.9],[3,0,.5]],[[0,0,.5],[2,1,1]],[[0,1,1.4],[3,1,.3]]][Math.floor(r()*4)];for(const [j,h,u] of vur)l.forEach((m,i)=>ep(es(b+j,h)+i*.006,m,u*v,.075+r()*.012,.28+i*.06));
   for(let j=0;j<4;j++){firca(es(b+j,0),v*.85,j%2?.2:.12,j%2?2600:1700);zil(es(b+j,0),j%2?.075:.055);if(j%2)zil(es(b+j,1),.045);}});
  // ezgi: akorun seslerinden ve aralarındaki basamaklardan kurulur, her cümlenin sonunda nefes verir
  let m=76;const dizi=[60,62,64,65,67,69,71,72,74,76,77,79,81,83,84];for(let o=0;o<16;o++){if(o%4===3)continue;const l=ol[o][1].flatMap(x=>[x+12,x+24]).filter(x=>x>66&&x<87),rit=[[[0,0],[0,1],[1,1],[2,1]],[[0,1],[1,0],[1,1],[3,0]],[[1,0],[1,1],[2,0],[2,1],[3,1]],[[0,0],[1,1],[3,1]]][Math.floor(r()*4)];rit.forEach(([j,h],i)=>{const hed=i%2?dizi:l;m=hed.filter(x=>Math.abs(x-m)<=5&&x!==m).sort(()=>r()-.5)[0]||l[0];ep(es(o*4+j,h),m,v*(i===rit.length-1?1.7:.55),.13+r()*.035,.6);});}
  return yanki(c,.42);}
};
/** Döngünün iki kanalını üretir; bütün sesler benzer yükseklikte olur. */
function uret(id,seed=7){const n=Math.round(SESLER[id][2]*SR),c=URET[id](n,rng(seed+id.length*31));let s=0;for(const b of c)for(let i=0;i<n;i+=3)s+=b[i]*b[i];const k=({fire:.075,cafe:.075,calm:.085,jazz:.09,forest:.045,night:.045}[id]||.07)/Math.sqrt(s/(n/3*2)||1);for(const b of c)for(let i=0;i<n;i++){const x=b[i]*k;b[i]=Math.abs(x)<.5?x:Math.sign(x)*(.5+.45*Math.tanh((Math.abs(x)-.5)/.45));}return c;}
const temiz=l=>[...new Set(Array.isArray(l)?l:[])].filter(k=>SESLER[k]).slice(0,3);
/** Hesap ayrı iş parçacığında yapılır, sayfa takılmaz. İşçi açılamazsa aynı hesap burada yapılır. */
function uzak(url){let w=null,bozuk=false;const bek={};return id=>new Promise(ok=>{const yerel=()=>setTimeout(()=>ok(uret(id)),30);if(bozuk||typeof Worker==='undefined')return yerel();(bek[id]??=[]).push({ok,yerel});if(bek[id].length>1)return;
 const dus=()=>{bozuk=true;w=null;for(const k of Object.keys(bek)){const l=bek[k];delete bek[k];l.forEach(x=>x.yerel());}};
 try{if(!w){w=new Worker(url);w.onmessage=e=>{const l=bek[e.data.id]||[];delete bek[e.data.id];l.forEach(x=>x.ok(e.data.c));};w.onerror=dus;}w.postMessage(id);}catch{dus();}});}
/** Çalar: ayarla(sesler, düzey) istenen karışımı yumuşakça açar ya da kapatır. */
function create({ctx,hesap=uzak('ambience.js'),durum=()=>{}}){
 const buf={},cal={},yuk={};let ana=null,ist=[],vol=.5;
 function hazir(c,id){if(buf[id])return Promise.resolve();return yuk[id]??=hesap(id).then(l=>{const b=c.createBuffer(2,l[0].length,SR);l.forEach((x,i)=>b.copyToChannel?b.copyToChannel(x,i):b.getChannelData(i).set(x));buf[id]=b;delete yuk[id];});}
 function kapat(c,id,s=.8){const q=cal[id];if(!q)return;delete cal[id];q.g.gain.cancelScheduledValues(c.currentTime);q.g.gain.setTargetAtTime(0,c.currentTime,s/4);q.s.stop(c.currentTime+s*1.6);}
 function ac(id){const c=ctx();if(!c||cal[id]||!buf[id]||!ist.includes(id))return;const s=c.createBufferSource(),g=c.createGain();s.buffer=buf[id];s.loop=true;g.gain.value=0;g.gain.setTargetAtTime(1,c.currentTime,.5);s.connect(g).connect(ana);s.start(0,Math.random()*2);cal[id]={s,g};durum();}
 function ayarla(l,v){ist=temiz(l);vol=v;if(!ist.length&&!Object.keys(cal).length)return;const c=ctx();if(!c)return;if(!ana){ana=c.createGain();ana.gain.value=0;ana.connect(c.destination);}ana.gain.setTargetAtTime(vol**1.6*1.5/Math.sqrt(Math.max(1,ist.length)),c.currentTime,.12);for(const id of Object.keys(cal))if(!ist.includes(id))kapat(c,id);for(const id of ist)if(!cal[id])hazir(c,id).then(()=>ac(id));durum();}
 return {ayarla,calan:()=>Object.keys(cal),istenen:()=>[...ist],yuklenen:()=>ist.filter(id=>yuk[id])};
}
if(typeof WorkerGlobalScope!=='undefined'&&typeof self!=='undefined'&&self instanceof WorkerGlobalScope)self.onmessage=e=>{const c=uret(e.data);self.postMessage({id:e.data,c},c.map(b=>b.buffer));};
return {SESLER,uret,temiz,create,SR};
});
