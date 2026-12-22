'use strict';
const languages=new Set(['en','it','tr']),providers=new Set(['google','deepl']);
function validate(body){return !!body&&providers.has(body.provider)&&typeof body.text==='string'&&body.text.trim().length>0&&body.text.length<=2000&&languages.has(body.from)&&languages.has(body.to)&&body.from!==body.to;}
async function callProvider({provider,text,from,to},keys,fetcher=fetch){
 let url,headers,body;
 if(provider==='deepl'){
  if(!keys.deepl)throw Error('Provider unavailable');
  url=(keys.deepl.endsWith(':fx')?'https://api-free.deepl.com':'https://api.deepl.com')+'/v2/translate';
  headers={'Content-Type':'application/json',Authorization:'DeepL-Auth-Key '+keys.deepl};
  body={text:[text],source_lang:from.toUpperCase(),target_lang:to.toUpperCase()};
 }else{
  if(!keys.google)throw Error('Provider unavailable');
  url='https://translation.googleapis.com/language/translate/v2';
  headers={'Content-Type':'application/json','X-Goog-Api-Key':keys.google};
  body={q:text,source:from,target:to,format:'text'};
 }
 const res=await fetcher(url,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw Error('Provider request failed');
 const data=await res.json();
 const result=provider==='deepl'?data.translations?.[0]?.text:data.data?.translations?.[0]?.translatedText;
 if(typeof result!=='string'||!result.trim())throw Error('Invalid provider response');
 return provider==='google'?result.replace(/&quot;/g,'"').replace(/&#39;|&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'):result;
}
module.exports={validate,callProvider};