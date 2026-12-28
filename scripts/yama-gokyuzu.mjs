// Oyunların düz renk gökyüzünü boyanmış gökyüzüyle değiştirir: bulut, güneş ışığı, uzak tepeler, gece yıldız ve ay. Tek doku; her karede ek yük yok.
// Kullanım: node scripts/yama-gokyuzu.mjs <www klasörü>. Kalıp TAM BİR KEZ eşleşmezse dosya yazılmaz; ikinci çalıştırmada "zaten var" der.
import fs from 'node:fs';
const kok = process.argv[2] || 'www';
// Kapalı mekânlar düz kalır
const IC = '/^(koridor|kantin|yemekhane|merdiven|robotik|sinif|salon|giris|giriskat|kapali|avm|avm_yemek|avm_sinema)$/';
const YARDIM = `var _gL=[],_gT=t=>{let u=()=>{let A=Math.min(1,innerWidth/innerHeight/2);t.repeat.x=A,t.offset.x=(1-A)/2};u(),_gL.push(u),_gL.length>40&&_gL.shift(),_gL.b||(_gL.b=1,addEventListener("resize",()=>_gL.forEach(f=>f())));return t};
function _gok(c,w,h,a,b,id){let G=(y0,y1,L)=>{let q=c.createLinearGradient(0,y0,0,y1);for(let[k,r]of L)q.addColorStop(k,r);return q};c.fillStyle=G(0,h,[[0,a],[.62,b],[1,b]]);c.fillRect(0,0,w,h);if(${IC}.test(id))return;
let hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),kar=(p,q,k)=>{let x=hx(p),y=hx(q);return x.map((v,i)=>Math.round(v+(y[i]-v)*k))},ren=(v,o)=>"rgba("+v.join()+","+o+")",A=hx(a),gece=A[0]*.3+A[1]*.6+A[2]*.1<62,z=7;for(let i=0;i<id.length;i++)z=(z*31+id.charCodeAt(i))%2147483646;z++;let R=()=>(z=z*16807%2147483647)/2147483647;for(let i=0;i<4;i++)R();
let isik=(x,y,r,k,o)=>{let q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,ren(k,o));q.addColorStop(.3,ren(k,o*.42));q.addColorStop(1,ren(k,0));c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)},gx=w*(.36+R()*.28),gy=h*(.15+R()*.07);
if(/^(sahil|seyitgazi)$/.test(id)){}else if(gece){for(let i=0;i<150;i++){let y=R()*h*.5,s=R()<.12?2:1.1;c.fillStyle="rgba(255,255,255,"+(.25+R()*.65)*(1-y/h/.55)+")";c.beginPath();c.arc(R()*w,y,s,0,7);c.fill()}isik(gx,gy,h*.3,[205,216,255],.5);c.fillStyle="#f3f1dc";c.beginPath();c.arc(gx,gy,h*.04,0,7);c.fill()}
else{isik(gx,gy,h*.62,[255,244,205],.8);c.fillStyle="rgba(255,253,238,.96)";c.beginPath();c.arc(gx,gy,h*.038,0,7);c.fill()}
let bk=gece?kar(a,"#ffffff",.17):kar(b,"#ffffff",.8),bg=gece?kar(a,"#ffffff",.08):kar(a,"#ffffff",.45);for(let n=0;n<9;n++){let x=w*((n+.5)/9+(R()-.5)*.07),y=h*(.1+((n*5)%9)/9*.27),s=h*(.05+R()*.05)*(.65+y/h),o=1;let z0=z;for(let p=0;p<2;p++){z=z0;for(let i=0;i<13;i++){let u=i/12,k=Math.sin(u*Math.PI),r=s*(.24+k*(.3+R()*.34)),X=x+(u-.5)*s*4.2,Y=y-k*s*(.1+R()*.6)+(p?-s*.04:s*.09),q=c.createRadialGradient(X,Y,r*.2,X,Y,r),v=p?bk:bg;q.addColorStop(0,ren(v,o));q.addColorStop(.84,ren(v,o*.94));q.addColorStop(1,ren(v,0));c.fillStyle=q;c.fillRect(X-r,Y-r,r*2,r*2)}}}
for(let n=0;n<3;n++){let f=R()*9,yy=h*(.47+n*.055),am=h*(.085-n*.015),v=kar(b,gece?"#1a2246":n>1?"#5d8f74":"#6f93b8",.2+n*.15);c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=5){let t=x/w*6.283;c.lineTo(x,yy-am*(.55*Math.sin(t*(1.5+n)+f)+.3*Math.sin(t*(4+n)+f*2)+.12*Math.sin(t*11+f*3)))}c.lineTo(w,h);c.closePath();c.fillStyle=G(yy-am,h*.86,[[0,ren(v,1)],[1,ren(kar(b,"#ffffff",.1),1)]]);c.fill()}}
`;
const ID = '[\\w$]+';
const ORTAK = new RegExp(`var (${ID})=(${ID})=>\\{let\\[(${ID}),(${ID})\\]=(${ID})\\[\\2\\];return (${ID})\\(4,256,\\((${ID}),(${ID}),(${ID})\\)=>\\{let (${ID})=\\7\\.createLinearGradient\\(0,0,0,\\9\\);\\10\\.addColorStop\\(0,\\3\\),\\10\\.addColorStop\\(\\.75,\\4\\),\\7\\.fillStyle=\\10,\\7\\.fillRect\\(0,0,\\8,\\9\\)\\}\\)\\};`, 'g');
const PARK = new RegExp(`function (${ID})\\((${ID})\\)\\{let\\[(${ID}),(${ID})\\]=(${ID})\\[\\2\\];return (${ID})\\(8,256,(${ID})=>\\{let (${ID})=\\7\\.createLinearGradient\\(0,0,0,256\\);.{0,220}?\\(\\7\\.fillStyle="#fff"\\)\\}\\)\\}`, 'g');
const BOYA = /let p=ke\(8,256,x=>\{let y=x\.createLinearGradient\(0,0,0,256\);y\.addColorStop\(0,t\.gok\[0\]\),y\.addColorStop\(\.8,t\.gok\[1\]\),x\.fillStyle=y,x\.fillRect\(0,0,8,256\)\}\)/g;
const ortak = (_, f, id, a, b, T, tex) => `${YARDIM}var ${f}=${id}=>{let[${a},${b}]=${T}[${id}];return _gT(${tex}(2048,1024,(c,w,h)=>_gok(c,w,h,${a},${b},${id})))};`;
const park = (_, f, id, a, b, T, tex) => `${YARDIM}function ${f}(${id}){let[${a},${b}]=${T}[${id}];return _gT(${tex}(2048,1024,(c,w,h)=>_gok(c,w,h,${a},${b},${id})))}`;
const IS = {};
for (const g of ['bandirma-basketbol', 'bandirma-futbol', 'bandirma-masa-tenisi', 'bandirma-tenis', 'bandirma-voleybol', 'doga-fighter', 'doga-kart', 'doga-renk', 'doga-rpg', 'doga-tabu', 'grammar-striker', 'minute-90']) IS[g] = [[ORTAK, ortak]];
for (const g of ['speako-guys', 'speakoblox']) IS[g] = [[PARK, park]];
IS['boya-baskini'] = [[BOYA, 'let p=_gT(ke(2048,1024,(c,w,h)=>_gok(c,w,h,t.gok[0],t.gok[1],"boya")))'], [/<script type="module">/g, m => m + YARDIM]];
IS['doga-kafa'] = [[/kn\.background\.set\(Fy\[n\]\?\?5988196\)/g, `kn.background=_kf[n]??=Fy[n]==null||${IC}.test(n)?new tt(Fy[n]??5988196):_gT(ie(2048,1024,(c,w,h)=>{let u="#"+new tt(Fy[n]).getHexString();_gok(c,w,h,u,"#"+new tt(Fy[n]).lerp(new tt(0xfff4e0),.72).getHexString(),n)}))`], [/<script type="module">/g, m => m + YARDIM + 'var _kf={};\n']];
let kotu = 0;
for (const [g, L] of Object.entries(IS)) {
  const f = `${kok}/${g}/index.html`; let h = fs.readFileSync(f, 'utf8'); if (h.includes('function _gok(')) { console.log(g, 'zaten var'); continue; }
  let ok = true; for (const [r, y] of L) { const n = [...h.matchAll(r)].length; if (n !== 1) { console.log('HATA', g, n, 'eşleşme', String(r).slice(0, 50)); ok = false; kotu++; break; } h = h.replace(r, typeof y === 'string' ? () => y : y); }
  if (ok) { fs.writeFileSync(f, h); console.log(g, 'gökyüzü yenilendi'); }
}
process.exit(kotu ? 1 : 0);
