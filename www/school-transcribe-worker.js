self.onmessage=async e=>{
 try {
  const {pipeline}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
  const asr=await pipeline('automatic-speech-recognition','Xenova/whisper-tiny.en',{device:'wasm',dtype:'q8'});
  const result=await asr(e.data.audio,{chunk_length_s:30,stride_length_s:5});
  self.postMessage({text:result.text});
 }catch(err){self.postMessage({error:String(err.message||err)});}
};