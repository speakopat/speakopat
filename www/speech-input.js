(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKSPEECHINPUT=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
function listen(SR,language,native,env=globalThis){
 if(native?.available?.())return native.listen(language);
 if(typeof SR!=='function')return Promise.reject('unavailable');
 return new Promise((resolve,reject)=>{
  let r,done=false,timer,partial=[],final=[];
  const finish=(error)=>{if(done)return;done=true;clearTimeout(timer);
   if(r){r.onresult=r.onerror=r.onend=null;try{r.abort();}catch(e){}}
   const result=final.length?final:partial;
   if(result.length)resolve(result);else if(error)reject(error);else resolve([]);
  };
  try{
   r=new SR();r.lang=language;r.maxAlternatives=5;r.interimResults=true;r.continuous=false;
   r.onresult=e=>{
    const results=Array.from(e.results||[]),last=results[results.length-1];if(!last)return;
    const alternatives=Array.from(last).map(x=>({t:String(x.transcript||'').trim(),c:Number(x.confidence)||0})).filter(x=>x.t);
    if(last.isFinal)final=alternatives;else partial=alternatives;
   };
   r.onerror=e=>finish(e.error||'error');r.onend=()=>finish();
   timer=setTimeout(()=>{try{r.stop();}catch(e){}finish('timeout');},15000);
   r.start();
  }catch(e){finish(e?.name==='NotAllowedError'?'not-allowed':'unavailable');}
 });
}
function message(error){
 const code=String(error?.error||error||'');
 if(['not-allowed','service-not-allowed','NotAllowedError'].includes(code))return 'Mikrofon iznini tarayıcı veya uygulama ayarlarından aç. Atla seçeneğini de kullanabilirsin.';
 if(code==='audio-capture')return 'Mikrofon bulunamadı. Cihaz girişini ve mikrofon bağlantısını kontrol et.';
 if(code==='network')return 'Ses tanıma hizmetine bağlanılamadı. İnternet bağlantını kontrol edip tekrar dene.';
 if(code==='no-speech'||code==='timeout')return 'Ses algılanmadı. Mikrofonu kontrol edip tekrar dene veya atla.';
 return 'Ses tanıma kullanılamadı. Desteklenen tarayıcıyı, cihaz ayarlarını ve ses tanıma hizmetini kontrol et.';
}
return {listen,message};
});
