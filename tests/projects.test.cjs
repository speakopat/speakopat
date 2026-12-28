const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const www=path.join(__dirname,'../www'),read=f=>fs.readFileSync(path.join(www,f),'utf8'),{projeler}=require('../scripts/strip-mobile.cjs');
test('Other Projects menüde ve bütün bağlantıları var',()=>{
 assert.equal(read('index.html').split('href="projects/index.html"').length-1,1);
 for(const f of ['projects/index.html','projects/kiyi-kanunu/index.html','projects/kayip-canin-yankisi/index.html','projects/kayip-canin-yankisi/oyun.html'])for(const [,u] of read(f).matchAll(/(?:href|src)="([^":#]+)"/g))assert.ok(fs.existsSync(path.join(www,path.dirname(f),u.split('?')[0])),f+' → '+u);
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
 const d='projects/kayip-canin-yankisi/',o=read(d+'oyun.js'),a=read(d+'akademi.js'),dosya=u=>assert.ok(fs.existsSync(path.join(www,d,u)),u);assert.doesNotMatch(o,/fetch\(|\bonline\b/);['ortak.js','dokun.js','dokun.css'].forEach(dosya);
 for(const [u] of (o+read(d+'oyun.css')+read(d+'yeni.css')).matchAll(/assets\/[\w-]+\.(?:webp|png|mp3)/g))dosya(u);['assets/kiyi.mp3','assets/cenk.mp3'].forEach(dosya);
 assert.doesNotMatch(a,/akademi\//);const l=[...a.slice(a.indexOf('const games')).matchAll(/\['([a-z0-9-]+)','/g)].map(m=>m[1]);assert.ok(l.length>20);for(const i of l)dosya('../../'+i+'/index.html');
});
test('ortak dünyada dışarıdan gelen veri arınır, konuk kahramanı sınırlarda kurulur',async()=>{
 const vm=require('node:vm'),d='projects/kayip-canin-yankisi/',w={console,setTimeout,clearTimeout,performance,URL,URLSearchParams,location:{search:'',href:'https://x/'},localStorage:{getItem:()=>null}};vm.createContext(w);vm.runInContext(read(d+'sorular.js')+';'+read(d+'meydan.js')+';'+read(d+'dunya.js')+';'+read(d+'ortak.js')+';this.M=Marmara;this.OR=Ortak;',w);const {M,OR}=w,J=x=>JSON.parse(JSON.stringify(x));
 const k=J(OR.ari(JSON.parse('{"a":"<img src=x onerror=alert(1)>","__proto__":{"b":1},"constructor":2,"n":[1,"\\"\'"],"u":true}')));assert.doesNotMatch(JSON.stringify(k.a),/[<>&']/);assert.deepEqual(Object.keys(k),['a','n','u']);assert.doesNotMatch(k.n[1],/["']/);
 assert.equal(OR.kahraman({id:'x'}),null);assert.equal(OR.kahraman({id:'p1<b>'}),null);const p=OR.kahraman({id:'p1700000000000',name:'<b>Ali</b>',c:9,lv:500,xp:1e12,gold:-5,zone:9,s:[9999,'a'],gear:[{tier:99,plus:'<i>'}],bag:Array(80).fill({slot:7,tier:-1,plus:40}),dress:'gelinlik',spouse:'<x>',study:{wrong:[1,-4,1e9,'z']}});
 assert.equal(p.lv,99);assert.equal(p.gold,0);assert.equal(p.c,3);assert.equal(p.bag.length,30);assert.deepEqual(J(p.gear[0]),{slot:0,tier:9,plus:0});assert.equal(p.dress,'');assert.equal(p.spouse,'');assert.deepEqual(J(p.study.wrong),[1]);assert.doesNotMatch(p.name,/[<>]/);
 const G=M.world(),a=G.connect(OR.kahraman({id:'p1700000000001',name:'Ece',lv:20})),e={},v=G.view(a,0),i=OR.paketle(v,e);assert.ok(i.m.length>40);const g=OR.ac(OR.bosGoruntu(J(i).p),J(i));assert.equal(g.zone.m.length,v.zone.m.length);G.tick(.05);const b=JSON.stringify(OR.paketle(G.view(a,v.last),e));assert.ok(b.length<JSON.stringify(i).length/4,b.length);
 assert.equal(OR.suz(['say','www.kotu.com'])[1],'***');assert.equal(OR.suz(['say','   ']),null);assert.deepEqual(J(OR.suz(['walk',1,0])),['walk',1,0]);
});
