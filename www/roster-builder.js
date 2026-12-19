(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKROSTER=api;
})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const clean=s=>String(s||'').trim().replace(/\s+/g,' ');
 const key=s=>clean(s).toLocaleLowerCase();
 const split=s=>String(s||'').split(/[,;\n\r]+/).map(clean).filter(Boolean);
 function parse(text,teams){
  const lines=String(text||'').split(/\n/).map(clean).filter(Boolean);
  return teams?lines.map(line=>{const [name,...rest]=line.split('|');return {name:clean(name),members:split(rest.join('|'))};}):
   lines.flatMap(split).map(name=>({name,members:[name]}));
 }
 function validate(entries,teams){
  if(entries.length<2||entries.length>(teams?6:16))return 'count';
  if(entries.some(x=>!clean(x.name)||!x.members.length))return 'empty';
  if(new Set(entries.map(x=>key(x.name))).size!==entries.length)return 'names';
  const members=entries.flatMap(x=>x.members.map(key));
  if(new Set(members).size!==members.length)return 'members';
  return null;
 }
 return {clean,key,split,parse,validate};
});
