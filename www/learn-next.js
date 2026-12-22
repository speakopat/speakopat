(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.SPKLEARNNEXT=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
 function next(units,library,id){
  const all=units.concat(library), owner=all.find(u=>u.topics.some(t=>t.id===id));
  if(!owner)return null;
  let course;
  if(units.includes(owner)){
   course=owner.track?units.filter(u=>u.track===owner.track):units.filter(u=>!u.track).slice().sort((a,b)=>Number(a.n)-Number(b.n));
  }else{
   const prefix=(owner.id.match(/^([a-z]+)\d+$/i)||[])[1];
   course=prefix?library.filter(u=>new RegExp('^'+prefix+'\\d+$','i').test(u.id)): [owner];
  }
  const topics=course.flatMap(unit=>unit.topics.filter(t=>!t.test).map(topic=>({unit,topic})));
  const i=topics.findIndex(x=>x.topic.id===id);
  return i>=0&&i+1<topics.length?topics[i+1]:null;
 }
 return {next};
});
