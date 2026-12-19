(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKSTUDIO=a;})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const words=[
  ['apple','A round fruit that can be red or green.','elma'],['bridge','A structure that carries a road over a river.','köprü'],
  ['cloud','A visible mass of tiny water drops in the sky.','bulut'],['forest','A large area covered with trees.','orman'],
  ['garden','A place where people grow flowers or vegetables.','bahçe'],['harbour','A sheltered place for ships.','liman'],
  ['island','Land surrounded by water.','ada'],['jacket','A short coat.','ceket'],['kettle','A container used to boil water.','çaydanlık'],
  ['ladder','A set of steps used for climbing.','merdiven'],['mirror','A surface that reflects your face.','ayna'],
  ['notebook','A book of blank pages for writing.','defter'],['ocean','A very large body of salt water.','okyanus'],
  ['pencil','A writing tool with a graphite core.','kurşun kalem'],['quiet','Making very little noise.','sessiz'],
  ['river','A natural flow of water across land.','nehir'],['silver','A shiny grey metal.','gümüş'],
  ['ticket','A document that lets you enter or travel.','bilet'],['umbrella','An object used to keep rain off you.','şemsiye'],
  ['village','A small settlement, usually smaller than a town.','köy'],['window','An opening in a wall fitted with glass.','pencere'],
  ['yellow','The colour of a ripe banana.','sarı'],['zebra','An African animal with black and white stripes.','zebra'],
  ['bread','Food made by baking a dough.','ekmek'],['chair','A seat for one person.','sandalye'],
  ['dream','Images and experiences during sleep.','rüya'],['earth','The planet on which we live.','Dünya'],
  ['flame','The bright part of a fire.','alev'],['globe','A spherical model of Earth.','küre'],
  ['horse','A large animal that people can ride.','at'],['light','Something that makes things visible.','ışık'],
  ['planet','A large object that orbits a star.','gezegen'],['puzzle','A problem or game to solve.','bulmaca'],
  ['school','A place where children learn.','okul'],['table','A piece of furniture with a flat top.','masa'],
  ['travel','To go from one place to another.','seyahat etmek'],['water','A clear liquid essential for life.','su'],
  ['winter','The coldest season in many places.','kış'],['music','Sounds organised into rhythm and melody.','müzik'],
  ['camera','A device for taking photographs.','kamera'],['camera lens','The part of a camera that focuses light.','objektif'],
  ['library','A place where you can borrow books.','kütüphane'],['sunset','The time when the sun goes below the horizon.','gün batımı'],
  ['teacher','A person who helps students learn.','öğretmen'],['student','A person who is learning at a school.','öğrenci']
 ];
 const categories=['lp','grammar-cards','skills-cards','speaking-cards','categories','hangman','crossword','word-chain','word-ladder','bingo','scramble','word-search','memory','word-builder','charades','tic-tac-toe','quiz-bowl'];
 const ladders=[['cold','cord','card','ward','warm'],['head','heal','teal','tell','tall'],['book','boot','soot','shot','shop'],['ship','shop','chop','chip']];
 const crossword=[
  {word:'CAT',r:0,c:0,dir:'a',clue:'A small animal that says meow.'},
  {word:'CAR',r:0,c:0,dir:'d',clue:'A vehicle with four wheels.'},
  {word:'RIP',r:2,c:0,dir:'a',clue:'To tear something.'},
  {word:'TOP',r:0,c:2,dir:'d',clue:'The highest part.'}
 ];
 const norm=s=>String(s||'').trim().toLowerCase().replace(/[^a-z ]/g,'').replace(/\s+/g,' ');
 function damage(lp,loss,shield){return {lp:Math.max(0,lp-(shield?0:loss)),shield:false};}
 function cardEffect(type,player,target,max){
  if(type==='shield')player.shield=true;
  if(type==='heal')player.lp=Math.min(max,player.lp+500);
  if(type==='attack'){const d=damage(target.lp,1000,target.shield);target.lp=d.lp;target.shield=d.shield;}
 }
 function createGrid(list,random=Math.random){
  const size=12,grid=Array.from({length:size},()=>Array(size).fill('')),placed=[];
  for(const w of list){
   const word=w.toUpperCase();let ok=false;
   for(let tries=0;tries<250&&!ok;tries++){
    const r=Math.floor(random()*size),c=Math.floor(random()*size),dir=[[0,1],[1,0],[1,1]][Math.floor(random()*3)];
    const cells=[...word].map((ch,i)=>[r+dir[0]*i,c+dir[1]*i,ch]);
    if(cells.every(([y,x,ch])=>y<size&&x<size&&(!grid[y][x]||grid[y][x]===ch))){
     cells.forEach(([y,x,ch])=>grid[y][x]=ch);placed.push({word,cells:cells.map(([y,x])=>y*size+x)});ok=true;
    }
   }
  }
  for(const row of grid)for(let i=0;i<size;i++)if(!row[i])row[i]=String.fromCharCode(65+Math.floor(random()*26));
  return {size,grid,placed};
 }
 return {words,categories,ladders,crossword,norm,damage,cardEffect,createGrid};
});
