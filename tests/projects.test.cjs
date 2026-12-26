const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const www=path.join(__dirname,'../www'),read=f=>fs.readFileSync(path.join(www,f),'utf8'),{projeler}=require('../scripts/strip-mobile.cjs');
test('Other Projects menüde ve bütün bağlantıları var',()=>{
 assert.equal(read('index.html').split('href="projects/index.html"').length-1,1);
 for(const f of ['projects/index.html','projects/kiyi-kanunu/index.html','projects/kayip-canin-yankisi/index.html','projects/kayip-canin-yankisi/oyun.html'])for(const [,u] of read(f).matchAll(/(?:href|src)="([^":#]+)"/g))assert.ok(fs.existsSync(path.join(www,path.dirname(f),u)),f+' → '+u);
});
test('18+ oyun onaysız açılmaz, aranmaz ve önbelleğe alınmaz',()=>{
 const o=read('projects/kiyi-kanunu/oyun.html').slice(0,900);assert.match(o,/kiyi18!=="1"\)location\.replace/);assert.match(o,/noindex/);
 assert.match(read('projects/kiyi-kanunu/index.html'),/id="oyna" disabled/);assert.match(read('sw.js'),/pathname\.includes\('\/projects\/'\)\)return/);
});
test('mağaza paketine girmez',()=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'spkproj'));try{
 fs.mkdirSync(path.join(d,'projects/kiyi-kanunu'),{recursive:true});fs.writeFileSync(path.join(d,'projects/kiyi-kanunu/oyun.html'),'x');fs.copyFileSync(path.join(www,'index.html'),path.join(d,'index.html'));
 assert.equal(projeler(d),1);assert.ok(!fs.existsSync(path.join(d,'projects')));assert.doesNotMatch(fs.readFileSync(path.join(d,'index.html'),'utf8'),/Other Projects/);assert.equal(projeler(d),0);
}finally{fs.rmSync(d,{recursive:true,force:true});}});
test('Kayıp Çanın Yankısı sitede sunucusuz açılır, bağlantıları gerçek sayfalara gider',()=>{
 const d='projects/kayip-canin-yankisi/',o=read(d+'oyun.js'),a=read(d+'akademi.js'),dosya=u=>assert.ok(fs.existsSync(path.join(www,d,u)),u);assert.match(o,/const online=false,/);
 for(const [u] of (o+read(d+'oyun.css')+read(d+'yeni.css')).matchAll(/assets\/[\w-]+\.(?:webp|png|mp3)/g))dosya(u);['assets/kiyi.mp3','assets/cenk.mp3'].forEach(dosya);
 assert.doesNotMatch(a,/akademi\//);const l=[...a.slice(a.indexOf('const games')).matchAll(/\['([a-z0-9-]+)','/g)].map(m=>m[1]);assert.ok(l.length>20);for(const i of l)dosya('../../'+i+'/index.html');
});
