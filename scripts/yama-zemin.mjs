// Düz renk zemin ve denizlere desen: kart masasının çevresi, krallık ve liman denizi, parkur altı arazi. Tek doku, ek çizim çağrısı yok.
// Kullanım: node scripts/yama-zemin.mjs <www klasörü>. Kalıp TAM BİR KEZ eşleşmezse dosya yazılmaz; ikinci çalıştırmada "zaten var" der.
import fs from 'node:fs';
const kok = process.argv[2] || 'www';
// Dokular beyaza yakın çizilir, malzemenin kendi rengiyle çarpılır: haritanın rengi korunur. Kenardan taşan şekiller karşı kenara da çizilir, ek yeri görünmez.
const YARDIM = `function _zR(){let z=7331;return()=>(z=z*16807%2147483647)/2147483647}function _zD(c,w,x,y,r,f){for(let a of[-w,0,w])for(let b of[-w,0,w])if(x+a>-r&&x+a<w+r&&y+b>-r&&y+b<w+r)f(x+a,y+b)}
function _zB(c,w,R,n,k){for(let i=0;i<n;i++){let x=R()*w,y=R()*w,r=w*(.08+R()*.14);_zD(c,w,x,y,r,(X,Y)=>{let q=c.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,"rgba("+k+")");q.addColorStop(1,"rgba("+k.replace(/[^,]+$/,"0")+")");c.fillStyle=q;c.fillRect(X-r,Y-r,2*r,2*r)})}}
function _zemin(c,w,h,tur){let R=_zR();c.fillStyle="#fff";c.fillRect(0,0,w,w);if(tur==="deniz"){c.fillStyle="#e4eef4";c.fillRect(0,0,w,w);_zB(c,w,R,16,"70,120,165,.3");_zB(c,w,R,10,"255,255,255,.7");c.lineCap="round";for(let i=0;i<46;i++){let x=R()*w,y=R()*w,s=w*(.022+R()*.03);c.lineWidth=w*(.0035+R()*.003);c.strokeStyle="rgba(255,255,255,"+(.55+R()*.4)+")";_zD(c,w,x,y,s*2,(X,Y)=>{c.beginPath();c.arc(X-s*.8,Y,s,-2.5,-.64);c.stroke();c.beginPath();c.arc(X+s*.8,Y,s,-2.5,-.64);c.stroke()})}return}
if(tur==="tas"){let n=8,k=w/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){let v=Math.round(222+R()*33);c.fillStyle="rgb("+v+","+v+","+(v-4)+")";c.fillRect(i*k,j*k,k,k)}c.strokeStyle="rgba(70,60,50,.3)";c.lineWidth=w/170;for(let i=0;i<=n;i++){c.beginPath();c.moveTo(0,i*k);c.lineTo(w,i*k);c.moveTo(i*k,0);c.lineTo(i*k,w);c.stroke()}_zB(c,w,R,8,"90,80,70,.13");return}
if(tur==="ahsap"){let n=8,k=w/n;for(let i=0;i<n;i++){let v=Math.round(218+R()*37),o=R()*w;c.fillStyle="rgb("+v+","+(v-4)+","+(v-9)+")";c.fillRect(0,i*k,w,k);c.fillStyle="rgba(60,35,15,.32)";c.fillRect(0,i*k,w,w/200);c.fillRect(o,i*k,w/200,k)}return}
_zB(c,w,R,16,"40,60,40,.2");_zB(c,w,R,8,"255,255,235,.7");for(let i=0;i<260;i++){let x=R()*w,y=R()*w,s=w*.011;c.strokeStyle=i%3?"rgba(30,60,30,.22)":"rgba(255,255,255,.6)";c.lineWidth=w/300;c.beginPath();c.moveTo(x-s*.6,y-s);c.lineTo(x,y);c.lineTo(x+s*.6,y-s);c.stroke()}}
`;
const mod = [/<script type="module">/g, m => m + YARDIM];
const PARK = [[/u=new fe\(new ya\(420,420\),new jt\(\{color:h\}\)\)/g, () => 'u=new fe(new ya(420,420),new jt({color:h,map:_zT??=Ce(512,512,(c,w,H)=>_zemin(c,w,H,"cim"),14,14)}))'], [mod[0], m => m + YARDIM + 'var _zT;\n']];
const IS = {
  'doga-kart': [[/new Lt\(\{color:cA\[t\]\|\|13482904\}\)/g, () => 'new Lt({color:cA[t]||13482904,map:_zK(t)})'], [mod[0], m => m + YARDIM + `var _zM={},_zK=t=>{let q=cA[t]||13482904,r=q>>16,g=q>>8&255,k=g>r*1.04?"cim":/^(sinif|kapali|salon|iskele|ktedbir)$/.test(t)?"ahsap":"tas",n=k==="cim"?[7,5]:k==="ahsap"?[7,5]:[9,6];return _zM[k]??=ne(512,512,(c,w,h)=>_zemin(c,w,h,k),...n)};\n`]],
  'doga-krallik': [[/new ve\(new La\(140,140\),Qn\("#2f8fc6"\)\);/g, () => 'new ve(new La(140,140),St(ft(512,512,(c,w,h)=>_zemin(c,w,h,"deniz"),16,16),{color:"#3a9dd6"}));a.onBeforeRender=()=>{let o=a.material.map.offset,s=performance.now()/1e3;o.x=s*.008%1;o.y=Math.sin(s*.35)*.02};'], mod],
  'harbour-masters': [[/new ke\(new Ua\(160,160\),ja\("#2a93b5"\)\);/g, () => 'new ke(new Ua(160,160),St(yt(512,512,(c,w,h)=>_zemin(c,w,h,"deniz"),16,16),{color:"#34a3c6"}));a.onBeforeRender=()=>{let o=a.material.map.offset,s=performance.now()/1e3;o.x=s*.008%1;o.y=Math.sin(s*.35)*.02};'], mod],
  'speako-guys': PARK, speakoblox: PARK,
  // Kule Kapışması: sahanın dışındaki çimen
  'tower-tussle': [[/new fe\(new ya\(160,160\),f\(e\.dis\)\)/g, () => 'new fe(new ya(160,160),Tt(pt(512,512,(c,w,h)=>_zemin(c,w,h,"cim"),16,16),{color:e.dis}))'], mod],
  // Üç Koridor: çimende ot ve çiçek, yolda çakıl, duvar üstlerinde yaprak kümeleri (iki toplu çizim)
  'uc-koridor': [[/P\.globalAlpha=1,P\.lineCap=P\.lineJoin="round";let I=\(B,F,Y\)=>/g, m => m.replace('let I', '_ot(P,y);let I')], [/for\(let B=0;B<60;B\+\+\)for\(let F=0;F<60;F\+\+\)r\(F,B\)\|\|\(P\.fillStyle="#0000002e"/g, m => '_cakil(P,y);' + m],
    [/let w=e===1,D=\(P,I,H\)=>\{.{0,260}?a\.add\(B\),B\};/g, m => m + '{let Q=[[],[]];for(let P=0;P<60;P++)for(let I=0;I<60;I++)if(t.G[P*60+I]===1&&[[1,0],[-1,0],[0,1],[0,-1]].some(([F,Y])=>!r(I+F,P+Y))){let H=Ra(I*13+P*37);H<.62&&Q[H<.31?0:1].push([(I+.3+Ra(I+P*7)*.4)*1.5,m(I,P)-.12,(P+.3+Ra(I*5+P)*.4)*1.5,.75+H*.7])}Q.forEach((L,j)=>{let k=new Ke(i.ust).offsetHSL(0,.02,j?.07:.025);D(mo([[nr(.6,7,5),k,0,.05,0],[nr(.42,6,4),new Ke(k).offsetHSL(0,0,.035),.42,.1,.24]]),Yl,L)})}'],
    [mod[0], m => m + `function _ot(c,w){let z=99,R=()=>(z=z*16807%2147483647)/2147483647;for(let i=0;i<1500;i++){let x=R()*w,y=R()*w,s=5+R()*5;c.strokeStyle=i%3?"rgba(20,60,20,.2)":"rgba(255,255,255,.3)";c.lineWidth=2;c.beginPath();c.moveTo(x-s*.6,y-s);c.lineTo(x,y);c.lineTo(x+s*.6,y-s);c.stroke();if(i%9===0){c.fillStyle=["#fff","#ffe27a","#ffb3cf"][i/9%3|0];for(let k=0;k<4;k++){c.beginPath();c.arc(x+14+Math.cos(k*1.571)*3,y+Math.sin(k*1.571)*3,2.3,0,7);c.fill()}}}}function _cakil(c,w){let z=55,R=()=>(z=z*16807%2147483647)/2147483647;for(let i=0;i<1700;i++){c.fillStyle=i%2?"rgba(90,65,35,.13)":"rgba(255,255,255,.26)";c.beginPath();c.ellipse(R()*w,R()*w,2+R()*4,1.5+R()*2.5,R()*3,0,7);c.fill()}}\n`]],
};
let kotu = 0;
for (const [g, L] of Object.entries(IS)) {
  const f = `${kok}/${g}/index.html`; let h = fs.readFileSync(f, 'utf8'); if (/function _(zemin|ot)\(/.test(h)) { console.log(g, 'zaten var'); continue; }
  let ok = true; for (const [r, y] of L) { const n = [...h.matchAll(r)].length; if (n !== 1) { console.log('HATA', g, n, 'eşleşme', String(r).slice(0, 60)); ok = false; kotu++; break; } h = h.replace(r, y); }
  if (ok) { fs.writeFileSync(f, h); console.log(g, 'zemin yenilendi'); }
}
process.exit(kotu ? 1 : 0);
