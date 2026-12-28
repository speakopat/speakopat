// Koşu'ya 2–4 kişilik bölünmüş ekran ekler. Ana sayfa, oyunun aynı tohumla koşan 2–4 kopyasını (iframe, #bol=…) yan yana açar.
// Kısma (gölge, efekt) yalnızca window.BOL varken, yani bölünmüş ekran kopyalarında olur; normal ve çevrim içi oyun aynı kalır.
// Kopyalar kayda (coin, rekor, görev, kalite) hiçbir şey yazmaz.
// Kullanım: node scripts/yama-bolunmus.mjs <www klasörü>
import fs from 'node:fs';
const kok = process.argv[2] || 'www', f = `${kok}/doga-run/index.html`;
let h = fs.readFileSync(f, 'utf8');
if (h.includes('window.BOL=')) { console.log('doga-run: zaten var'); process.exit(0); }
const parca = fs.readFileSync(new URL('./parca/kosu-bolunmus.html', import.meta.url), 'utf8').trim();
const bas = `<script>window.BOL=(()=>{let q=new URLSearchParams(location.hash.slice(1)),no=+q.get("bol");if(!no||parent===window)return null;let n=+q.get("n")||2;document.documentElement.classList.add("bolc");return{no,n,az:n>2?2:1,ayar:{who2:+q.get("who")||0,bas:q.get("map")||"",muted:q.get("ses")==="0"}}})()</script>
<style>.bolc #menu,.bolc #pauseBtn,.bolc .over{display:none!important}.bolc .top{justify-content:flex-end}.bolc #hud{zoom:.8}</style>
`;
const Y = [
  ['<script type="module">', bas + '<script type="module">'],
  ['cn={get:(n,e)=>{try{', 'cn={get:(n,e)=>{if(window.BOL&&n in BOL.ayar)return BOL.ayar[n];try{'],
  ['set:(n,e)=>{try{localStorage.setItem("d105_"', 'set:(n,e)=>{if(!window.BOL)try{localStorage.setItem("d105_"'],
  // kalite: kopyada tavan düşük, çözünürlük tam; kayıtlı normal kalite ayarına dokunulmaz
  ['get(){try{return JSON.parse(localStorage.getItem("cila1"))', 'get(){if(window.BOL)return null;try{return JSON.parse(localStorage.getItem("cila1"))'],
  ['set(I){try{localStorage.setItem("cila1"', 'set(I){if(!window.BOL)try{localStorage.setItem("cila1"'],
  ['(o.kol=Math.min(Bf.length-1,Math.max(0,h.kol|0))),', '(o.kol=Math.min(Bf.length-1,Math.max(0,h.kol|0))),window.BOL&&(o.kol=BOL.az),'],
  ['Math.min(devicePixelRatio||1,N)*I.px*', 'Math.min(devicePixelRatio||1,N)*(window.BOL&&o.kol<=BOL.az?1:I.px)*'],
  ['z>56&&o.kol&&A<3', 'z>56&&o.kol>(window.BOL?BOL.az:0)&&A<3'],
  // bölünmüş ekran açıkken ana sayfanın kalite ölçümü durur: normal mod kısılmasın
  ['if(T=I,document.hidden||N>.5){', 'if(T=I,document.hidden||N>.5||window.BOL_ACIK){'],
  // akış
  ['function Px(){', 'function Px(){if(window.BOL){Lt="end",BOL.bitti=!0;return}'],
  ['function cc(n){if(', 'function cc(n){if(window.BOL)return;if('],
  ['function Ji(n){', 'function Ji(n){window.BOL&&(BOL.no>1||!BOL.basladi)&&(n=!1);'],
  ['function mn(n){if(!bt||$0)return;', 'function mn(n){if(!bt||$0||window.BOL&&BOL.no>1&&n==="whistle")return;'],
  ['addEventListener("keydown",n=>{if(n.code==="Escape"||n.code==="KeyP")', 'addEventListener("keydown",n=>{if(window.BOL||window.BOL_ACIK)return;if(n.code==="Escape"||n.code==="KeyP")'],
  ['function m1(n){requestAnimationFrame(m1);', 'function m1(n){if(window.BOL)return;requestAnimationFrame(m1);if(window.BOL_KOLSUZ){Vs.size&&yl(new Set);return}'],
  ['window.__game={burada:', `window.BOL?Object.assign(BOL,{basla(s){BOL.basladi=!0,BOL.bitti=!1,iE("bol",s,3)},tus(k){Lt==="run"&&!le.over&&!(Aa>0||mr>0)&&(k==="board"?Om():iA[k]?.())},dur(){Lt==="run"&&(Lt="pause",Ji(!1))},devam(){Lt==="pause"&&(Rm(),Aa>0||Ji(!0))},durum:()=>({puan:Math.floor(le.score),mesafe:Math.floor(le.d),coin:le.coins,yandi:le.over,bitti:!!BOL.bitti}),kapat(){yr.setAnimationLoop(null),yr.dispose(),yr.forceContextLoss()},hazir:!0}):window.BOL_ANA={en:zn,sayi:Vo,kim:()=>dn,ad:n=>ul[n].lastElementChild.textContent,yuz:n=>(sE(),ul[n].firstChild),haritalar:Ds.map(n=>[n[0],n[2]]),harita:()=>ki,sessiz:()=>hl,uyut(){Ji(!1),yr.setAnimationLoop(null)},uyandir(){yr.setAnimationLoop(()=>aA(Math.min(.05,SE.getDelta()))),Ji(!0)}};window.__game={burada:`],
  // menü düğmesi
  ['<button class="up m2" id="raceBtn" hidden>', '<button class="up m2" id="bolBtn">🎮 Bölünmüş ekran</button><button class="up m2" id="raceBtn" hidden>'],
  ['</body></html>', parca + '\n</body></html>'],
];
for (const [a, b] of Y) {
  const n = h.split(a).length - 1;
  if (n !== 1) { console.error(`HATA: ${n} eşleşme: ${a.slice(0, 80)}`); process.exit(1); }
  h = h.split(a).join(b);
}
fs.writeFileSync(f, h); console.log('doga-run: bölünmüş ekran eklendi');
