(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKCLASSOPATCORE=a;})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const defaults=['9/A','10/A','11/A','11/B'];
 const skills=[['Participation',1],['Teamwork',1],['Helpful',1],['Excellent English',2],['Off task',-1],['Needs focus',-1]];
 const clean=(v,n=60)=>String(v||'').trim().replace(/\s+/g,' ').slice(0,n);
 const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
 const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
 function board(name){return {id:id(),name:clean(name),students:[],skills:skills.map(x=>x.slice()),history:[],attendance:{},posts:[],directions:[],avoid:[],drawn:[],teams:[],seats:[],seatCols:4,goal:50,todayText:'',prompt:'',cloudId:null};}
 function student(name,uid){return {id:uid||id(),name:clean(name),points:0,avatar:'',uid:uid||null};}
 function award(b,sid,amount,reason){
  const s=b.students.find(x=>x.id===sid);amount=Number(amount);
  if(!s||!Number.isInteger(amount)||!amount||Math.abs(amount)>100)return false;
  s.points=(Number(s.points)||0)+amount;b.history.unshift({id:id(),sid,amount,reason:clean(reason,80),at:new Date().toISOString()});b.history=b.history.slice(0,500);return true;
 }
 function undo(b){const h=b.history.shift();if(!h)return false;const s=b.students.find(x=>x.id===h.sid);if(s)s.points-=h.amount;return true;}
 function draw(b,random=Math.random){let pool=b.students.filter(s=>!b.drawn.includes(s.id)&&b.attendance[today()]?.[s.id]!=='absent');if(!pool.length){b.drawn=[];pool=b.students.filter(s=>b.attendance[today()]?.[s.id]!=='absent');}if(!pool.length)return null;const s=pool[Math.floor(random()*pool.length)];b.drawn.push(s.id);return s;}
 function groups(b,size,random=Math.random){
  const list=b.students.filter(s=>b.attendance[today()]?.[s.id]!=='absent');size=Math.max(2,Math.min(12,Number(size)||3));
  for(let attempt=0;attempt<100;attempt++){
   const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
   const g=[];for(let i=0;i<a.length;i+=size)g.push(a.slice(i,i+size));
   if(!(b.avoid||[]).some(pair=>g.some(x=>pair.every(id=>x.some(s=>s.id===id)))))return g;
  }return null;
 }
 function report(b){const quote=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
  return [['Student','Points','Attendance '+today()],...b.students.map(s=>[s.name,s.points,b.attendance[today()]?.[s.id]||'unmarked'])].map(r=>r.map(quote).join(',')).join('\r\n');
 }
 return {defaults,skills,clean,id,today,board,student,award,undo,draw,groups,report};
});
