const {test}=require('node:test'),assert=require('node:assert/strict');
const t=require('../www/translation-providers');
test('providers preserve local default and construct external links safely',async()=>{
 assert.equal(t.get(),'local');assert.equal(await t.run('hello','en','tr',()=> 'merhaba'),'merhaba');
 t.set('deepl');assert.match(t.webUrl('deepl','Hello & bye','en','tr'),/^https:\/\/www\.deepl\.com\/translator#/);
 assert.match(t.webUrl('google','Hello & bye','en','tr'),/translate\.google\.com/);
 await assert.rejects(t.run('hello','en','tr'),/henüz bağlanmadı/);
 t.set('local');await assert.rejects(t.run('hello','en','en'),/farklı dilleri/);
});
