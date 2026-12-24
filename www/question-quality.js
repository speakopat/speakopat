(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKQUESTIONQUALITY=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const norm=s=>String(s).trim().toLocaleLowerCase('tr-TR').replace(/\s+/g,' ');
function makeDetector(vocab=[],translations=[]){
 const tr=new Set(translations.filter(Boolean).map(norm)),en=new Set();
 for(const level of vocab)for(const set of level.sets||[])for(const w of set.w||[]){en.add(norm(String(w[0]).replace(/\s*\(v\)$/,'')));if(w[1])tr.add(norm(w[1]));}
 const memo=new Map(); // aynı şık binlerce kez sorulur
 return s=>{let r=memo.get(s);if(r===undefined)memo.set(s,r=detect(s));return r;};
 function detect(s){const v=norm(s);if(!v||en.has(v))return false;
  return /[çğıöşüİı]/i.test(String(s))||/(?:mak|mek)(?:ing|ed|s)?$/i.test(v)||tr.has(v);
 }
}
function normalize(q,isTurkish,irregular={}){
 if(!Array.isArray(q)||q[0]!=='mc'||!Array.isArray(q[2]))return q;
 const opts=q[2],right=opts[q[3]];if(right==null)return null;
 const match=String(q[1]).match(/(?:second form|past (?:simple|form)|v2|past participle|v3) of\s+[“"'‘]?([a-z]+)[”"'’]?/i);
 if(match&&irregular[match[1].toLowerCase()]){
  const base=match[1].toLowerCase(),forms=irregular[base],v3=/participle|v3/i.test(q[1]),answer=String(forms[v3?1:0]).split('/')[0].trim();
  const third=/(s|sh|ch|x|o)$/.test(base)?base+'es':/[^aeiou]y$/.test(base)?base.slice(0,-1)+'ies':base+'s';
  const choices=[...new Set([answer,base,String(forms[v3?0:1]).split('/')[0].trim(),third])];
  if(choices.length<3)return null;
  const shift=Math.abs(base.length)%choices.length,shuffled=choices.slice(shift).concat(choices.slice(0,shift));
  return ['mc',q[1],shuffled,shuffled.indexOf(answer),q[4]||base+' – '+forms.join(' – ')];
 }
 const flags=opts.map(isTurkish),count=flags.filter(Boolean).length;
 if(!count||count===opts.length)return q;
 // An English answer with Turkish distractors is ambiguous. Keep only usable English choices.
 if(flags[q[3]])return null;
 const kept=[...new Set(opts.filter((o,i)=>!flags[i]))];if(kept.length<2)return null;
 return ['mc',q[1],kept,kept.indexOf(right),q[4]];
}
return {makeDetector,normalize};
});
