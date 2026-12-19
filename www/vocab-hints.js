(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKVOCABHINTS=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const key=s=>String(s||'').normalize('NFKC').trim().toLowerCase();
const initial=s=>Array.from(key(s))[0]||'';
function shuffled(a,random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function index(words){const by=new Map(),known=new Set();for(const raw of words){const w=key(raw),c=initial(w);if(!w||known.has(w)||!/^\p{L}[\p{L}' -]*$/u.test(w))continue;known.add(w);if(!by.has(c))by.set(c,[]);by.get(c).push(w);}return {by,known};}
function choices(answer,idx,random=Math.random){const a=key(answer),bucket=idx.by.get(initial(a))||[],wrong=[];if(!a||!bucket.length)return null;
 const start=Math.floor(random()*bucket.length);for(let n=0;n<bucket.length&&wrong.length<3;n++){const w=bucket[(start+n)%bucket.length];if(w!==a)wrong.push(w);}
 return wrong.length<2?null:shuffled([a,...wrong],random);
}
function spelling(answer,idx,random=Math.random){const a=key(answer),chars=Array.from(a);if(chars.length<2)return null;const candidates=[];
 for(let i=1;i<chars.length;i++){if(!/\p{L}/u.test(chars[i]))continue;
  const dup=chars.slice();dup.splice(i,0,chars[i]);candidates.push(dup.join(''));
  if(chars.length>3){const del=chars.slice();del.splice(i,1);candidates.push(del.join(''));}
  if(i+1<chars.length&&/\p{L}/u.test(chars[i+1])){const swap=chars.slice();[swap[i],swap[i+1]]=[swap[i+1],swap[i]];candidates.push(swap.join(''));}
  if(/[aeiou]/.test(chars[i]))for(const v of 'aeiou')if(v!==chars[i]){const sub=chars.slice();sub[i]=v;candidates.push(sub.join(''));}
 }
 const wrong=[...new Set(shuffled(candidates,random))].filter(w=>w!==a&&initial(w)===initial(a)&&!idx.known.has(w)).slice(0,3);
 return wrong.length<2?null:shuffled([a,...wrong],random);
}
function hint(text,word,italian=false){const c=initial(word);return c?text+' ('+(italian?'Prima lettera: ':'First letter: ')+c+')':text;}
return {key,initial,index,choices,spelling,hint};
});