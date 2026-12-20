const test=require('node:test');
const assert=require('node:assert/strict');
const {translateOnDevice,googleTranslateUrl,scopes}=require('../www/word-tools.js');
test('Google Translate links preserve text and languages',()=>{
 const u=new URL(googleTranslateUrl('hello & goodbye','en','tr'));
 assert.equal(u.hostname,'translate.google.com');
 assert.equal(u.searchParams.get('text'),'hello & goodbye');
 assert.equal(u.searchParams.get('sl'),'en');assert.equal(u.searchParams.get('tl'),'tr');
});
test('device translation validates, chunks, caches and releases resources',async()=>{
 let calls=0,destroyed=0;
 globalThis.Translator={availability:async()=> 'available',create:async()=>({translate:async s=>{calls++;return s.toUpperCase();},destroy:()=>destroyed++})};
 try{
  const text='hello '.repeat(100).trim();
  const a=await translateOnDevice(text,'en','tr');
  assert.equal(a,text.toUpperCase());assert.ok(calls>1);const n=calls;
  assert.equal(await translateOnDevice(text,'en','tr'),a);assert.equal(calls,n);assert.equal(destroyed,1);
  await assert.rejects(translateOnDevice('hello','en','en'));
 }finally{delete globalThis.Translator;}
});
test('unsupported translation gives a usable fallback message',async()=>{
 await assert.rejects(translateOnDevice('unsupported sample','en','it'),/Google Translate/);
});
