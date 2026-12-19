const test=require('node:test'),assert=require('node:assert/strict');
const M=require('../www/multi-sources.js');
test('multiple sources round trip and match selected categories',()=>{
 const ids=['u:one','g:mix','tv:space'];const value=M.pack(ids);
 assert.deepEqual(M.unpack(value),ids);assert.equal(M.includes(value,'tv:space'),true);
 assert.equal(M.includes(value,'u:other'),false);assert.equal(M.pack(['u:one']),'u:one');
 assert.deepEqual(M.unpack('multi:broken'),[]);
});
test('mixed pools include selected sources without duplicates',()=>{
 const pools={a:['a1','a2','shared'],b:['b1','b2','shared']};
 const rows=M.mixPools(['a','b'],x=>pools[x],5,()=>0.5);
 assert.equal(rows.length,5);assert.equal(new Set(rows).size,5);
 assert.ok(rows.some(x=>x.startsWith('a'))&&rows.some(x=>x.startsWith('b')));
 assert.deepEqual(M.mixPools([],()=>[],10),[]);
});
