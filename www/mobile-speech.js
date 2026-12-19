(function(root){
'use strict';
let plugin;
function available(){return !!root.Capacitor?.isNativePlatform?.();}
async function getPlugin(){
 if(!plugin)plugin=import('./vendor/capacitor-core.js').then(c=>c.registerPlugin('SpeechRecognition')).catch(e=>{plugin=null;throw e;});
 return plugin;
}
async function listen(language){
 const p=await getPlugin(),a=await p.available();if(!a.available)throw 'unavailable';
 let permission=await p.checkPermissions();
 if(permission.speechRecognition!=='granted')permission=await p.requestPermissions();
 if(permission.speechRecognition!=='granted')throw 'not-allowed';
 let timer;
 try{
  const result=await Promise.race([p.start({language,maxResults:5,partialResults:false,popup:false}),new Promise((_,reject)=>{timer=setTimeout(()=>{p.stop().catch(()=>{});reject('timeout');},15000);})]);
  return (result.matches||[]).map(t=>({t:String(t).trim(),c:0}));
 }finally{clearTimeout(timer);}
}
root.SPKMOBILESPEECH={available,listen};
})(window);
