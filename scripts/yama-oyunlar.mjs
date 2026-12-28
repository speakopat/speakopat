// Diğer oyunların derlenmiş dosyalarına düzeltmeler. Her parça TAM BİR KEZ eşleşmezse o dosya yazılmaz. İkinci kez çalıştırılırsa "zaten var" der.
// Kullanım: node scripts/yama-oyunlar.mjs <www klasörü>
import fs from 'node:fs';
const kok = process.argv[2] || 'www';
const YAMA = {
  // Kayarak müdahaleden sonra oyuncu ters dönmeden aynı yöne doğrulur; kaleci dalışın ortasında yön değiştirmez
  'bandirma-futbol': [
    ['if(c.sl>0)y="caught",g=1.12,M=.12;else if(c.st>0){y="jump";let T=Math.min(1,c.st/9);g=-1.3*T,M=.22*T}else if(c.dl>0){y="jump";let T=Math.sin(Math.min(1,(26-c.dl)/22)*Math.PI),_=Math.sign(-Math.cos(c.a)*c.vx+Math.sin(c.a)*c.vz)||1;',
     'if(c.sl>0?h.ks=1:c.st>0||(h.ks=0),c.dl>0||(h.dy=0),c.sl>0)y="caught",g=1.12,M=.12;else if(c.st>0){y=h.ks?"caught":"jump";let T=Math.min(1,c.st/9);g=(h.ks?1.12:-1.3)*T,M=(h.ks?.12:.22)*T}else if(c.dl>0){y="jump";let T=Math.sin(Math.min(1,(26-c.dl)/22)*Math.PI),_=h.dy||(h.dy=Math.sign(-Math.cos(c.a)*c.vx+Math.sin(c.a)*c.vz)||1);'],
  ],
};
let kotu = 0;
for (const [oyun, L] of Object.entries(YAMA)) {
  const f = `${kok}/${oyun}/index.html`; let h = fs.readFileSync(f, 'utf8'), n = 0, ok = true;
  for (const [a, b] of L) { if (h.includes(b)) continue; const k = h.split(a).length - 1; if (k !== 1) { console.log('HATA', oyun, k, 'eşleşme:', a.slice(0, 70)); ok = false; kotu++; break; } h = h.replace(a, () => b); n++; }
  if (ok) { if (n) fs.writeFileSync(f, h); console.log(oyun, n ? n + ' yama' : 'zaten var'); }
}
// Liman AVM haritaları: sahne değişkeninin adı (a/t) iç döngüdeki aynı adla eziliyordu, harita kurulurken oyun çöküyordu. Sahneye eşsiz ad verilir.
const govde = (h, i) => { let d = 0, q = ''; for (let k = i; k < h.length; k++) { const c = h[k]; if (q) { if (c === '\\') k++; else if (c === q) q = ''; } else if (c === '"' || c === "'" || c === '`') q = c; else if (c === '{') d++; else if (c === '}' && !--d) return h.slice(i, k + 1); } throw Error('gövde kapanmadı'); };
const sahneSay = (b, p) => (b.match(new RegExp(`(?<![\\w$.])[\\w$]+\\(${p}[,)]|(?<![\\w$.])${p}\\.add\\(`, 'g')) || []).length;
for (const oyun of ['bandirma-basketbol', 'bandirma-futbol', 'bandirma-masa-tenisi', 'bandirma-tenis', 'bandirma-voleybol', 'doga-kart', 'doga-renk', 'doga-rpg', 'grammar-striker', 'minute-90']) {
  const f = `${kok}/${oyun}/index.html`; let h = fs.readFileSync(f, 'utf8'), n = 0;
  for (const ad of ['avm', 'avm_bahce', 'avm_yemek', 'avm_sinema']) {
    const L = [...h.matchAll(new RegExp(`(?<=[,{])${ad}\\(([\\w$]+)\\)\\{`, 'g'))]; if (L.length !== 1) { console.log('HATA', oyun, ad, L.length, 'kurucu'); kotu++; continue; }
    const p = L[0][1]; if (p === '_sah') continue; const i = L[0].index, j = i + L[0][0].length - 1, b = govde(h, j);
    const y = b.replace(new RegExp(`(?<![\\w$.])([\\w$]+)\\(${p},(?=[-.\\d\\w])`, 'g'), '$1(_sah,').replace(new RegExp(`(?<![\\w$.])${p}\\.add\\(`, 'g'), '_sah.add(');
    h = h.slice(0, i) + `${ad}(_sah)` + y + h.slice(j + b.length); n++;
  }
  if (n) fs.writeFileSync(f, h); console.log(oyun, n ? `${n} AVM haritası düzeltildi` : 'AVM zaten düzgün');
}
process.exit(kotu ? 1 : 0);
