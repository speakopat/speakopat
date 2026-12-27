const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const course=require('../www/akademik-yazi.js'),www=path.join(__dirname,'../www'),read=f=>fs.readFileSync(path.join(www,f),'utf8');
const data=course.parse(read('akademik-yazi.md')),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
test('every lesson is parsed with body and valid practice',()=>{
 assert.equal(course.valid(data),true);assert.equal(data.units.length,10);assert.equal(data.lessons.length,50);
 assert.equal(new Set(data.lessons.map(l=>l.id)).size,50);
 for(const l of data.lessons){assert.ok(l.q.length>=3,l.id);assert.doesNotMatch(l.body,/^[?=] /m,l.id);for(const q of l.q){assert.equal(q.o.length,4,q.q);assert.equal(new Set(q.o).size,4,q.q);assert.ok(q.e,q.q);}}
});
test('markdown renders balanced and escaped html',()=>{
 for(const l of data.lessons){const h=course.render(l.body,esc);for(const t of ['ul','ol','table','blockquote','pre'])assert.equal((h.match(new RegExp('<'+t+'[ >]','g'))||[]).length,(h.match(new RegExp('</'+t+'>','g'))||[]).length,l.id+' '+t);}
 assert.doesNotMatch(course.render('<img src=x onerror=1>',esc),/<img/);
});
test('course is wired into page, router, Learn and offline cache',()=>{
 const app=read('app.js');assert.match(read('index.html'),/akademik-yazi\.js/);assert.match(app,/SPKAKADEMIK\?\.create/);assert.match(app,/akademik\?\.route\(\)/);assert.match(app,/akademik\?\.button/);assert.match(read('sw.js'),/'akademik-yazi\.js','akademik-yazi\.md'/);
});
