// "cap sync" sonrasında yalnızca mağaza paketinin içindeki kopyayı düzenler; www/ klasörü (site) değişmez.
const fs=require('node:fs'),path=require('node:path');
const AD=[[/SPEAKOBLOX/g,'SPEAKO BLOCKS'],[/Speakoblox/g,'Speako Blocks'],[/SPEAKO GUYS/g,'SPEAKO RUNNERS'],[/Speako Guys/g,'Speako Runners'],[/(SPEAKO<span[^>]*>)BLOX</g,'$1BLOCKS<'],[/(SPEAKO<span[^>]*>)GUYS</g,'$1RUNNERS<']]; // küçük harfli adresler (speakoblox/, speako-guys/) aynı kalır
const KOPRU='<script>try{if(!window.speechSynthesis&&parent!==window&&parent.speechSynthesis)for(const k of ["speechSynthesis","SpeechSynthesisUtterance"])Object.defineProperty(window,k,{value:parent[k],configurable:true})}catch(e){}</script>';
const metin=d=>fs.existsSync(d)?fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?metin(path.join(d,e.name)):/\.(js|html|css|json|webmanifest)$/.test(e.name)?[path.join(d,e.name)]:[]):[];
/** Google Play paketinde iki oyunun adını değiştirir. */
function adlar(dir){let n=0;for(const f of metin(dir)){const s=fs.readFileSync(f,'utf8'),y=AD.reduce((a,[r,b])=>a.replace(r,(m,g)=>(n++,b.replace('$1',g))),s);if(y!==s)fs.writeFileSync(f,y);}return n;}
/** Oyunlar çerçeve içinde açılır: telefonun okuma sesini üst sayfadan alırlar. */
function kopru(dir){let n=0;if(!fs.existsSync(dir))return n;for(const d of fs.readdirSync(dir)){const f=path.join(dir,d,'index.html');if(!fs.existsSync(f))continue;const s=fs.readFileSync(f,'utf8');if(!s.includes('SpeechSynthesisUtterance')||s.includes(KOPRU))continue;fs.writeFileSync(f,s.replace(/<head[^>]*>/i,m=>m+KOPRU));n++;}return n;}
/** Other Projects (18+ oyun) yalnızca sitede durur: mağaza paketinden klasörü ve menü satırı çıkarılır. */
function projeler(dir){fs.rmSync(path.join(dir,'projects'),{recursive:true,force:true});const f=path.join(dir,'index.html');if(!fs.existsSync(f))return 0;const s=fs.readFileSync(f,'utf8'),y=s.replace(/<a href="projects\/[^>]*>[^<]*<\/a>/g,'');if(y!==s)fs.writeFileSync(f,y);if(/href="projects\//.test(y))throw Error('Other Projects bağlantısı pakette kaldı');return s===y?0:1;}
module.exports={adlar,kopru,projeler,KOPRU};
if(require.main===module){
 const root=path.resolve(__dirname,'..'),AND='android/app/src/main/assets/public';
 for(const d of [AND,'ios/App/App/public'])fs.rmSync(path.join(root,d,'doga-run/Orman-10.5-Run.apk'),{force:true}),projeler(path.join(root,d)); // web'den indirilen APK mağaza uygulamasına girmesin
 if(fs.existsSync(path.join(root,AND))){const a=adlar(path.join(root,AND)),k=kopru(path.join(root,AND));if(!a||!k)throw Error('Paket düzenlenemedi: ad '+a+', ses '+k);console.log('Play paketi: '+a+' ad, '+k+' oyuna telefon sesi');}
}
