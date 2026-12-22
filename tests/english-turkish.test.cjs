const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../www/dictionary-data');
function lookup(word){return JSON.parse(fs.readFileSync(path.join(dir,'en-tr-'+word[0]+'.json'),'utf8'))[word]||[];}
test('English-Turkish covers common words and retains local entries',()=>{
 for(const [word,meaning] of [['apple','elma'],['book','kitap'],['school','okul'],['run','koş'],['cat','kedi'],['water','su']]){
  assert.ok(lookup(word).some(r=>r.translation.toLocaleLowerCase('tr').includes(meaning)),word);
 }
 assert.ok(lookup('water').some(r=>r.source==='Yerel sözlük'));
 assert.ok(lookup('apple').some(r=>r.source==='FreeDict'));
});
