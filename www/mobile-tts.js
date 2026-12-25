// Android uygulamasında tarayıcı sesi yoktur: aynı arayüzü (speechSynthesis) telefonun kendi okuma sesiyle kurar. Web'de hiçbir şey yapmaz.
(function(root){
'use strict';
if(root.speechSynthesis||!root.Capacitor?.isNativePlatform?.())return;
let plugin=null,sesler=[],sira=[],simdi=null,no=0;
class Soz{constructor(t=''){this.text=String(t);this.lang='';this.voice=null;this.rate=1;this.pitch=1;this.volume=1;this.onstart=this.onend=this.onerror=null;}}
const olay=(u,tur,ek)=>{try{u['on'+tur]?.({type:tur,utterance:u,...ek});}catch(e){console.error(e);}};
const al=()=>plugin||(plugin=(async()=>{const p=(await import('./vendor/capacitor-core.js')).registerPlugin('SpkTts');await p.addListener('tts',e=>{if(!simdi||e.id!==simdi.id)return;if(e.type==='start')return olay(simdi.u,'start');const u=simdi.u;simdi=null;e.type==='end'?olay(u,'end'):olay(u,'error',{error:'synthesis-failed'});ilerle();});return {p};})().catch(e=>{plugin=null;throw e;}));
function ilerle(){
 if(simdi||!sira.length)return;const u=sira.shift(),id='s'+(++no);simdi={u,id};
 al().then(({p})=>simdi?.id===id&&p.speak({id,text:u.text.slice(0,3900),lang:u.voice?.lang||u.lang||'en-GB',voice:u.voice?.voiceURI||'',rate:+u.rate||1,pitch:+u.pitch||1,volume:u.volume??1})).catch(()=>{if(simdi?.id!==id)return;simdi=null;olay(u,'error',{error:'synthesis-unavailable'});ilerle();});
}
const S={
 onvoiceschanged:null,dinle:[],get speaking(){return !!simdi;},get pending(){return sira.length>0;},paused:false,
 getVoices:()=>sesler.slice(),pause(){},resume(){},
 speak(u){sira.push(u);ilerle();},
 cancel(){const l=[...(simdi?[simdi.u]:[]),...sira],calan=!!simdi;simdi=null;sira=[];if(calan&&plugin)plugin.then(({p})=>simdi?0:p.stop()).catch(()=>{});for(const u of l)setTimeout(()=>olay(u,'error',{error:'canceled'}),0);},
 addEventListener(t,f){if(t==='voiceschanged')S.dinle.push(f);},removeEventListener(t,f){S.dinle=S.dinle.filter(x=>x!==f);}
};
Object.defineProperty(root,'speechSynthesis',{value:S,configurable:true});Object.defineProperty(root,'SpeechSynthesisUtterance',{value:Soz,configurable:true});
al().then(({p})=>p.voices()).then(r=>{sesler=(r.voices||[]).map(v=>({name:v.name,voiceURI:v.name,lang:v.lang,localService:!v.network,default:false}));const e={type:'voiceschanged'};S.onvoiceschanged?.(e);S.dinle.forEach(f=>f(e));}).catch(()=>{});
})(window);
