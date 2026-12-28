// Koşu (www/doga-run/index.html) düzeltmeleri. Derlenmiş dosyaya uygulanır; her parça TAM BİR KEZ eşleşmezse hiçbir şey yazılmaz.
// Kullanım: node scripts/yama-kosu.mjs <girdi.html> <çıktı.html>
import fs from 'node:fs';
const [,, gir, cik] = process.argv; let h = fs.readFileSync(gir, 'utf8');
const d = (ad, a, b) => { const n = h.split(a).length - 1; if (n !== 1) throw Error(`${ad}: ${n} eşleşme (1 olmalı)`); h = h.replace(a, () => b); };

// 1) Mıknatıs: coin artık karakterle birlikte ilerler, geride asılı kalamaz; 0,6 sn içinde kesin toplanır
d('mıknatıs', 'let p=Math.min(1,e*14);d.x+=(this.x-d.x)*p,d.y+=(this.y+.8-d.y)*p,d.s+=(this.d+.3-d.s)*p}this.touch(d,.8)&&(',
  'd.pt=(d.pt||0)+e;let p=Math.min(1,e*(14+d.pt*30));d.s+=s,d.x+=(this.x-d.x)*p,d.y+=(this.y+.8-d.y)*p,d.s+=(this.d+.3-d.s)*p}(this.touch(d,.8)||d.pt>.6)&&(');
// 2) Coin yüzü: amblem iki yüzde de dik ve düz
d('coin yüzü', 'return i.rotateX(Math.PI/2),i.rotateZ(Math.PI),[i,[t,e,e]]',
  'i.rotateX(Math.PI/2);{let a=i.attributes.position,r=i.attributes.normal,s=i.attributes.uv;for(let o=0;o<a.count;o++){let l=r.getZ(o);Math.abs(l)>.5&&s.setXY(o,.5+Math.sign(l)*a.getX(o)/.8,.5+a.getY(o)/.8)}}return[i,[t,e,e]]');
// 3) Aynı sıradaki coinler birlikte döner
d('coin dönüşü', 'n*3.2+t.s*.03', 'n*3.2');
// 4) Üst üste binen coin konmaz
d('coin aralığı', 'coin(e,t,i=.8){', 'coin(e,t,i=.8){for(let a=this.coinList.length-1,r=0;a>=0&&r<24;a--,r++){let s=this.coinList[a];if(s.x===e*2.2&&Math.abs(s.s-t)<1.3&&Math.abs(s.y-i)<1.6)return}');
// 5) Şerit değiştirten dizilim: coinler şeritlerin ortasında düz durur
d('çapraz dizilim', 'for(let c=0;c<6;c++){let f1=c/5;this.coin(r[0]+(r[1]-r[0])*f1,e+2+f1*(sp-2),c===0?1.7:.6)}',
  'this.trail("low",r[0],e);for(let c=0;c<5;c++)this.coin(r[1],e+sp-1.2+c*1.6,.5);');

// 6) Su roketi: yuvarlak omuzlu pet şişe, içinde su, etiket, sivri burun, geriye yatık kanatçıklar. Su jeti ayrı parça: gerçekten canlanır
{ const a = h.indexOf('function Op(){'), b = h.indexOf('function zp(){', a); if (a < 0 || b < a || b - a > 2500) throw Error('roket gövdesi bulunamadı');
  h = h.slice(0, a) + `function Op(){let n=new ye,r=(s,o=-Math.PI/2)=>(s.rotation.x=o,s),pet=f(0xa9e4f7,{transparent:!0,opacity:.42}),su=f(0x2f9fe6,{emissive:0x0b3f73}),i=f(Mt.orange,{emissive:0x3a1500}),ak=f(0xfffdf4,{emissive:0x333333}),a=f(Mt.green),kr=f(Mt.red);
let hal=(m,L)=>{for(let q=1;q<L.length;q++){let[z0,r0]=L[q-1],[z1,r1]=L[q];r(k(n,r0,r1,z1-z0,m,0,0,(z0+z1)/2,24))}};
hal(su,[[-.12,.2],[.36,.2],[.46,.18],[.55,.13],[.62,.08]]);
hal(pet,[[-.46,.235],[.36,.235],[.45,.222],[.53,.185],[.6,.135],[.67,.088],[.74,.075]]);
hal(i,[[-1.02,.022],[-.97,.06],[-.88,.115],[-.76,.172],[-.62,.217],[-.46,.243]]);_(n,.034,kr,0,0,-1.03);
hal(ak,[[-.34,.243],[-.06,.243]]);hal(i,[[-.37,.247],[-.33,.247]]);hal(i,[[-.07,.247],[-.03,.247]]);
hal(kr,[[.72,.1],[.8,.1]]);hal(f(0x31404f),[[.8,.062],[.85,.07]]);
for(let s=0;s<4;s++){let o=new ye;o.rotation.z=s*Math.PI/2+Math.PI/4,n.add(o);let l=y(o,.028,.2,.36,a,0,.3,.42);l.rotation.x=-.42;let m=y(o,.03,.13,.27,i,0,.42,.56);m.rotation.x=-.42}
let g=Pt(n),j=new ye;j.name="jet",j.position.z=.84,j.visible=!1;let c=(r0,r1,L,m)=>{let q=k(j,r0,r1,L,m,0,0,L/2,14);q.rotation.x=-Math.PI/2;return q};
c(.045,.11,.75,f(0xf4fdff,{transparent:!0,opacity:.6,emissive:0x9fdcf5,depthWrite:!1}));c(.06,.2,1.15,f(0x59c8f2,{transparent:!0,opacity:.26,emissive:0x1d7fb0,depthWrite:!1}));g.add(j);return g}` + h.slice(b); }
d('jet canlandırma', 'kd._jt||(kd._jt=kd.getObjectByName("jet")),kd._jt&&kd._jt.scale.set(1+Math.sin(Hr*36)*.14,1+Math.cos(Hr*32)*.14,1+Math.sin(Hr*42)*.24)',
  'kd._jt||(kd._jt=kd.getObjectByName("jet")),kd._jt&&(kd._jt.visible=!0,kd._jt.scale.set(1+Math.sin(Hr*31)*.1,1+Math.cos(Hr*27)*.1,(.8+Math.sin(Hr*23)*.12+Math.sin(Hr*41)*.08)*Math.min(1,le.pow.rocket*1.6)))');
d('su damlaları', 'Ed(le.x,le.y+t.leg*2-.35,le.d-.85,km?[16777215,5884146]:[3858431,12249599],5,2.4,11)', 'Ed(le.x,le.y+t.leg*2-.2,le.d-1.15,km?[0xffffff,0x59c8f2]:[0xbfeeff,0x8fdcf8],3,1.5,9)');

// 7) Gökyüzü: renk geçişli kubbe, parlayan güneş/ay, yumuşak bulutlar, uzakta iki sıra tepe (hepsi mekânın rengine uyar)
{ const a = h.indexOf('{let _sm=new Jn({color:16775370'), z = 'On.add(_skyG)}', b = h.indexOf(z, a); if (a < 0 || b < 0 || b - a > 1500) throw Error('gökyüzü bulunamadı');
  h = h.slice(0, a) + `{var _sky=(()=>{let R=236,g=new Hn(R,20,24),P=g.attributes.position,C=new Float32Array(P.count*3);g.setAttribute("color",new En(C,3));
let kub=new ue(g,new Jn({vertexColors:!0,side:1,fog:!1,depthWrite:!1}));kub.renderOrder=10;kub.frustumCulled=!1;_skyG.add(kub);
let duz=(w,hh,tx,x,y0,z0,o,ro)=>{let m=new Jn({map:tx,transparent:!0,opacity:o,fog:!1,depthWrite:!1}),q=fe(_skyG,w,hh,m,x,y0,z0);q.renderOrder=ro;q.castShadow=q.receiveShadow=!1;return q};
let isi=ne(256,256,(c,w)=>{let r=c.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,"rgba(255,255,255,1)");r.addColorStop(.17,"rgba(255,253,240,1)");r.addColorStop(.21,"rgba(255,246,210,.55)");r.addColorStop(.5,"rgba(255,238,180,.16)");r.addColorStop(1,"rgba(255,235,170,0)");c.fillStyle=r;c.fillRect(0,0,w,w)});
let gunes=duz(78,78,isi,-46,46,-205,1,-9);
let bul=[1,2,3].map(t=>ne(1024,512,(c,w,hh)=>{for(let p=0;p<2;p++){let z=t*97,rr=()=>(z=(z*16807)%2147483647)/2147483647;for(let i=0;i<17;i++){let u=i/16,x=150+u*724,k=Math.sin(u*Math.PI),r=46+k*(52+rr()*62),y0=352-k*(24+rr()*122)+(p?-9:15),v=p?"255,255,255":"178,199,228",q=c.createRadialGradient(x,y0,r*.2,x,y0,r);q.addColorStop(0,"rgba("+v+",1)");q.addColorStop(.86,"rgba("+v+",.96)");q.addColorStop(1,"rgba("+v+",0)");c.fillStyle=q;c.fillRect(x-r,y0-r,r*2,r*2)}}c.globalCompositeOperation="source-atop";let q=c.createLinearGradient(0,210,0,430);q.addColorStop(0,"rgba(255,255,255,0)");q.addColorStop(1,"rgba(158,184,220,.6)");c.fillStyle=q;c.fillRect(0,0,w,hh)}));
let bl=[];for(let i=0;i<6;i++){let b=1+i*7%5*.2,q=duz(62*b,31*b,bul[i%3],0,40+i*13%31,-150-i*17%48,.92,-7);q.userData={bx:(i*67)%380-190,sp:.7+i%3*.35};bl.push(q)}
let tepe=(t,am)=>ne(2048,256,(c,w,hh)=>{let y=x=>hh-34-am*(.5+.26*Math.sin(x/w*6.283*2+t)+.16*Math.sin(x/w*6.283*5+t*2.3)+.08*Math.sin(x/w*6.283*11+t*4.1));c.beginPath();c.moveTo(0,hh);for(let x=0;x<=w;x+=6)c.lineTo(x,y(x));c.lineTo(w,hh);c.closePath();let q=c.createLinearGradient(0,hh-am,0,hh);q.addColorStop(0,"rgba(255,255,255,1)");q.addColorStop(1,"rgba(255,255,255,.12)");c.fillStyle=q;c.fill()});
let t1=duz(560,56,tepe(1.2,190),0,19,-214,.55,-8.5),t2=duz(520,38,tepe(4.4,170),0,11,-208,.75,-8);
let ust=new et(0x4a9fe6),hed=new et,uf=new et,son="",T=new et,beyaz=new et(0xffffff);
return(n,b,ufuk)=>{let r=tm[b];hed.set(r?r[0]:"#4a9fe6");let gece=b==="yilbasi"||b==="avm_sinema";ust.lerp(hed,Math.min(1,n*1.8));let an=ust.getHexString()+ufuk.getHexString();
if(an!==son){son=an;for(let i=0;i<P.count;i++){let e=Math.max(0,P.getY(i)/R),k=Math.min(1,e/.42);k=k*k*(3-2*k)*.55+k*.45;T.copy(ufuk).lerp(ust,k);C[i*3]=T.r;C[i*3+1]=T.g;C[i*3+2]=T.b}g.attributes.color.needsUpdate=!0;
uf.copy(ufuk);t1.material.color.copy(uf).lerp(T.set(gece?0x20284a:0x5f86ad),.5);t2.material.color.copy(uf).lerp(T.set(gece?0x1a2440:0x4d7f63),.55);for(let q of bl)q.material.color.copy(uf).lerp(beyaz,gece?.12:.72)}
let bat=b==="sahil"||b==="gar"||b==="kfinal"||b==="seyitgazi";gunes.position.y+=((bat?26:gece?52:46)-gunes.position.y)*Math.min(1,n);gunes.material.color.set(gece?0xcdd8ff:bat?0xffc27a:0xffffff);
for(let q of bl){q.position.x=((q.userData.bx+Hr*q.userData.sp+190)%380)-190;q.material.opacity=gece?.35:.92}}})();` + h.slice(b); }
d('gökyüzü güncelleme', '_skyG.visible&&_clds.forEach(cl=>{cl.position.x=((cl.userData.bx+Hr*cl.userData.sp+75)%150)-75});', '_skyG.visible&&_sky(n,b,On.background);');
d('yakın düzlem', 'Ga=new Zn(62,1,.1,260)', 'Ga=new Zn(62,1,.35,300)'); // uzaktaki yüzeylerin titremesini azaltır
// 8) Koşu yolu: açık hava mekânlarının ortasında, mekâna uygun kaplama + bordür + şerit çizgileri
d('koşu yolu', 'if(li>0&&li<sec[1]-1){let acc=_getAcc();', 'if(pr[a]&&!_avmIn[a]&&a!=="kfinal")s.push(Td(_yol(a)));if(li>0&&li<sec[1]-1){let acc=_getAcc();');
d('koşu yolu modeli', 'function Zk(n){let e=Math.floor((n-10)/He)', `var _yolM={},_yol=a=>_yolM[a]??=(()=>{let S={tas:["#c9a27e","#b98d68","#8d6a4f","tas"],ahsap:["#c79a63","#b58850","#7d5a34","ahsap"],toprak:["#c8a878","#b99665","#8a7350","toprak"],pist:["#c65a40","#b94f37","#f4efe4","pist"],kum:["#e6cb98","#dcbd86","#b99a66","toprak"],gri:["#aeb2b8","#9fa4ab","#6f757d","tas"],gece:["#7c84a6","#6f7799","#e9eefc","tas"],hali:["#a3202c","#8f1a25","#e2b23c","hali"],lila:["#cfaee4","#c19bd9","#8f62b3","tas"]};
let tur=/^(sahil|iskele|erdek|kurbagali|zeytinliada)$/.test(a)?"ahsap":/^(kus|kapidag|edincik|seyitgazi|kbahce|ktek)$/.test(a)?"toprak":a==="duzler"?"kum":a==="gar"||a==="kingiliz"?"gri":a==="ktedbir"?"hali":a==="kistek"?"lila":a==="yilbasi"?"gece":a==="kakay"?"pist":"tas",[r1,r2,r3,ds0]=S[tur];
let tx=ne(512,512,(c,w,hh)=>{c.fillStyle=r1;c.fillRect(0,0,w,hh);let z=7919,R=()=>(z=(z*16807)%2147483647)/2147483647;
if(ds0==="tas"){for(let y0=0;y0<16;y0++)for(let x=-1;x<8;x++){c.globalAlpha=.25+R()*.6;c.fillStyle=R()<.5?r2:r1;c.fillRect(x*64+y0%2*32+1.5,y0*32+1.5,61,29)}c.globalAlpha=1}
else if(ds0==="ahsap")for(let y0=0;y0<12;y0++){c.globalAlpha=.3+R()*.6;c.fillStyle=R()<.5?r2:"#d3a870";c.fillRect(0,y0*42.67,w,40);c.globalAlpha=.5;c.fillStyle="#6b4a2a";c.fillRect(0,y0*42.67+40,w,2.6)}
else{for(let i=0;i<900;i++){c.globalAlpha=.12+R()*.25;c.fillStyle=R()<.5?r2:R()<.5?"#fff":"#5b4630";let q=ds0==="pist"?2:1.5+R()*4;c.fillRect(R()*w,R()*hh,q,q)}}
if(ds0==="hali"){c.globalAlpha=1;c.fillStyle="#e2b23c";c.fillRect(16,0,7,hh);c.fillRect(w-23,0,7,hh)}c.globalAlpha=ds0==="toprak"?.16:ds0==="hali"?.28:ds0==="pist"?.95:.5;c.fillStyle="#fff";for(let x of[w*.345,w*.655])ds0==="pist"?c.fillRect(x-4,0,8,hh):c.fillRect(x-4,60,8,190),ds0!=="pist"&&c.fillRect(x-4,316,8,190);c.globalAlpha=1},1,He/7);
let g=new ye,m=se(tx,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});fe(g,7,He,m,0,.022,-He/2,0,-Math.PI/2);for(let q of[-1,1])y(g,.2,.1,He,f(parseInt(r3.slice(1),16)),q*3.6,.05,-He/2);return Pt(g)})();function Zk(n){let e=Math.floor((n-10)/He)`);
d('eski güneş (sahil)', 'e.position.set(7,4.2,-37.5),n.add(e);', ''); d('eski güneş (seyitgazi)', 'e.position.set(-7,4.6,-51),n.add(e);', ''); // gökyüzünde zaten güneş var
d('karakter gölgesi', 'Jk=new Jn({color:0,transparent:!0,opacity:.28,depthWrite:!1})', 'Jk=new Jn({color:0,transparent:!0,opacity:.28,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6})'); // yolun üstünde kalsın
fs.writeFileSync(cik, h); console.log('tamam', cik);
