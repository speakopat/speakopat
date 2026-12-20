export function videoId(input){
 const s=String(input||'').trim();if(/^[A-Za-z0-9_-]{11}$/.test(s))return s;
 try{const u=new URL(s);if(!['https:','http:'].includes(u.protocol))return '';
  const h=u.hostname.toLowerCase();let id='';
  if(h==='youtu.be')id=u.pathname.split('/')[1];
  else if(['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com'].includes(h)){
   const p=u.pathname.split('/');id=p[1]==='watch'?u.searchParams.get('v'):['shorts','embed','live'].includes(p[1])?p[2]:'';
  }
  return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:'';
 }catch{return '';}
}
export async function transcribe(file,onStatus){
 if(!file)throw Error('Ses dosyası seçin.');
 if(file.size>100*1024*1024)throw Error('Ses dosyası 100 MB sınırını aşıyor.');
 const ctx=new AudioContext();let decoded;
 try{decoded=await ctx.decodeAudioData(await file.arrayBuffer());}finally{await ctx.close();}
 if(decoded.duration>900)throw Error('En fazla 15 dakikalık ses kullanın.');
 const offline=new OfflineAudioContext(1,Math.ceil(decoded.duration*16000),16000);
 const src=offline.createBufferSource();src.buffer=decoded;src.connect(offline.destination);src.start();
 const audio=(await offline.startRendering()).getChannelData(0).slice();
 onStatus('Model indiriliyor ve ses işleniyor. Bu işlem sürebilir.');
 return new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('./school-transcribe-worker.js',import.meta.url),{type:'module'});
  worker.onmessage=e=>{worker.terminate();e.data.error?reject(Error(e.data.error)):resolve(e.data.text);};
  worker.onerror=e=>{worker.terminate();reject(Error(e.message||'Döküm işlemi başarısız.'));};
  worker.postMessage({audio},[audio.buffer]);
 });
}