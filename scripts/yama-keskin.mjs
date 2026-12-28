// Oyunlardaki uyarlanabilir kalite tablosunu günceller: kısa takılmalarda önce gölge ve parçacıklar kısılır, çözünürlük en son düşürülür (pikselleşmeyi önler); eski kaydedilmiş seviye unutulur (cila1 -> cila2).
// Kullanım: node yama-keskin.mjs <www klasörü>. Tablo 1 kez ve "cila1" 2 kez eşleşmezse dosya yazılmaz; ikinci çalıştırmada "zaten var" der.
import fs from 'node:fs';
import path from 'node:path';

const kok = process.argv[2] || 'www';
const ESKI = '=[{px:1,g:1},{px:.85,g:.5},{px:.78,g:0},{px:.62,g:0,pa:.5},{px:.5,g:0,pa:.35}]';
const YENI = '=[{px:1,g:1},{px:1,g:.5},{px:1,g:0,pa:.7},{px:.85,g:0,pa:.5},{px:.62,g:0,pa:.35}]';
const ESKI_K = '"cila1"';
const YENI_K = '"cila2"';

let kotu = 0;
for (const g of fs.readdirSync(kok).sort()) {
  const f = path.join(kok, g, 'index.html');
  try { if (!fs.statSync(f).isFile()) continue; } catch { continue; }
  const h = fs.readFileSync(f, 'utf8');
  const nt = h.split(ESKI).length - 1;
  const ny = h.split(YENI).length - 1;
  if (nt === 0) {
    if (ny > 0) console.log(g, 'zaten var');
    continue;
  }
  const nk = h.split(ESKI_K).length - 1;
  if (nt !== 1 || nk !== 2 || ny !== 0) {
    console.log('HATA', g, `tablo=${nt} (1 olmalı), cila1=${nk} (2 olmalı)`);
    kotu++;
    continue;
  }
  const yeni = h.replaceAll(ESKI, () => YENI).replaceAll(ESKI_K, () => YENI_K);
  fs.writeFileSync(f, yeni, 'utf8');
  console.log(g, 'keskinlik yenilendi');
}
process.exit(kotu ? 1 : 0);
