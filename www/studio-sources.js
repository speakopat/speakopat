(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKSTUDIOSOURCES=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const examples=`Alex,Adam,Aslı|Ankara,Athens,Amsterdam|ant,alpaca,alligator|apple tree,acacia,aloe|apron,armchair,album
Bora,Ben,Bella|Berlin,Brussels,Boston|bear,beaver,bison|bamboo,basil,birch|book,bottle,brush
Cem,Clara,Can|Cairo,Chicago,Copenhagen|cat,cow,crocodile|cactus,clover,cedar|cup,chair,camera
Deniz,Daniel,Dora|Dublin,Denver,Doha|dog,deer,dolphin|daisy,dandelion,dill|desk,door,drum
Ece,Emma,Eren|Edinburgh,Eskişehir,Eindhoven|eagle,elephant,emu|elder,echinacea,elm|eraser,envelope,earphones
Farah,Felix,Frank|Florence,Frankfurt,Faro|fox,falcon,frog|fern,fig,flax|fork,fan,frame
Gül,Grace,George|Geneva,Glasgow,Granada|goat,gecko,goose|geranium,ginger,grapevine|glass,glove,guitar
Hannah,Halil,Hugo|Hamburg,Helsinki,Havana|horse,hamster,hippo|hibiscus,heather,holly|hat,hammer,headphones
Ipek,Isaac,Ilia|Istanbul,Izmir,Innsbruck|ibis,iguana,impala|iris,ivy,indigo|iron,inkpot,ice tray
Jale,James,Julia|Jakarta,Jerusalem,Johannesburg|jaguar,jellyfish,jay|jasmine,juniper,jacaranda|jar,jacket,jigsaw
Kerem,Kate,Khalid|Kyoto,Kyiv,Karachi|kangaroo,koala,kiwi|kale,kelp,kumquat|key,kettle,kite
Leyla,Leo,Lina|London,Lisbon,Lyon|lion,lemur,leopard|lavender,lily,lemon tree|lamp,ladder,laptop
Mert,Maya,Max|Madrid,Manchester,Montreal|monkey,mouse,moose|mint,marigold,maple|mug,mirror,marker
Nina,Noah,Nur|Naples,Nairobi,Nice|newt,nightingale,narwhal|nettle,narcissus,nectarine tree|notebook,needle,napkin
Oscar,Oya,Olivia|Oslo,Ottawa,Oxford|owl,otter,octopus|oak,olive tree,orchid|oven,oil lamp,ornament
Pelin,Peter,Paula|Paris,Prague,Porto|panda,penguin,parrot|pine,petunia,parsley|pen,plate,pillow
Quinn,Quentin,Queenie|Quito,Quebec,Qingdao|quail,quokka,queen bee|quince,quinoa,quaking aspen|quilt,quill,quartz clock
Robin,Reyhan,Rosa|Rome,Riga,Rotterdam|rabbit,robin,raccoon|rose,rosemary,radish|radio,ruler,ring
Selin,Sam, Sofia|Seoul,Stockholm, Sydney|snake,seal,swan|sage,sunflower,spinach|spoon,soap,scissors
Tom,Tuna,Tara|Tokyo,Toronto,Tallinn|tiger,turtle,toucan|thyme,tulip,tomato|table,torch,teapot
Uma,Umut,Uri|Utrecht,Ulaanbaatar,Udine|urchin,urial,uakari|ulex,ugli fruit,umbrella plant|umbrella,uniform,ukulele
Vera,Violet,Victor|Vienna,Venice,Valencia|vulture,vicuna,vole|violet,verbena,viburnum|vase,violin,vest
Will,William,Wendy|Warsaw,Washington,Wellington|wolf,whale,walrus|willow,wheat,wisteria|watch,window,wallet
Xavier,Xenia,Xander|Xiamen,Xalapa,Xining|xerus,xenops,x-ray tetra|xylosma,xanthium,xeranthemum|xylophone,x-ray machine,xenon lamp
Yasmin,Yusuf,Yara|York,Yokohama,Yerevan|yak,yellowfin tuna,yabby|yarrow,yam,yew|yo-yo,yoga mat,yardstick
Zeynep,Zara,Zoe|Zurich,Zagreb,Zanzibar|zebra,zebu,zorilla|zinnia,zucchini,zamia|zipper,zither,zigzag ruler`;
const letters=Object.fromEntries(examples.split('\n').map((r,i)=>[String.fromCharCode(65+i),r.split('|').map(s=>s.split(',').map(x=>x.trim()))]));
function sample(letter,round=0){return (letters[String(letter).toUpperCase()]||[]).map(a=>a[((round%a.length)+a.length)%a.length]);}
function crossword(words,size=15,min=3,max=12){
 const pool=words.filter(w=>/^[a-z]+$/.test(w[0])&&w[0].length>=min&&w[0].length<=max).slice(0,80).sort((a,b)=>b[0].length-a[0].length);
 const grid=Array.from({length:size},()=>Array(size).fill('')),placed=[];
 function put(w,r,c,dir,clue){const dr=dir==='d'?1:0,dc=dir==='a'?1:0;for(let j=0;j<w.length;j++)grid[r+j*dr][c+j*dc]=w[j];placed.push({word:w.toUpperCase(),r,c,dir,clue});}
 if(!pool.length)return placed;
 const [first,...rest]=pool;put(first[0],Math.floor(size/2),Math.floor((size-first[0].length)/2),'a',first[1]);
 const used=new Set([first[0]]);
 for(let pass=0;pass<3&&placed.length<8;pass++)for(const [w,clue] of rest){if(used.has(w))continue;let done=false;
  for(let r=0;r<size&&!done;r++)for(let c=0;c<size&&!done;c++)if(grid[r][c]){
   for(const dir of ['a','d']){const dr=dir==='d'?1:0,dc=dir==='a'?1:0;
    for(let k=0;k<w.length;k++){const y=r-k*dr,x=c-k*dc,ey=y+(w.length-1)*dr,ex=x+(w.length-1)*dc;
     if(y<0||x<0||ey>=size||ex>=size||grid[r][c]!==w[k])continue;
     const cell=(a,b)=>grid[a]?.[b]||'';
     if(cell(y-dr,x-dc)||cell(ey+dr,ex+dc))continue;
     let ok=true,cross=0;for(let j=0;j<w.length;j++){const a=y+j*dr,b=x+j*dc,v=cell(a,b);if(v){if(v!==w[j]){ok=false;break;}cross++;}else if(cell(a+dc,b+dr)||cell(a-dc,b-dr)){ok=false;break;}}
     if(ok&&cross===1){put(w,y,x,dir,clue);used.add(w);done=true;break;}
    }if(done)break;
   }
  }
 }
 return placed;
}
function ladder(words,extra=[]){
 const uniq=a=>[...new Set(a.filter(w=>/^[a-z]{3,6}$/.test(w)))],ends=uniq(words.map(x=>x[0])),dict=uniq([...ends,...extra]);
 const distance=(a,b)=>a.length===b.length&&[...a].filter((c,i)=>c!==b[i]).length===1;
 for(const start of ends){const queue=[[start]],seen=new Set([start]);while(queue.length){const path=queue.shift(),last=path.at(-1);if(path.length>=3&&ends.includes(last))return path;
  if(path.length>=5)continue;for(const n of dict)if(!seen.has(n)&&distance(last,n)){seen.add(n);queue.push([...path,n]);}
 }}
 return [];
}
function create({vocab=[],speaking=[],makeQuestions,baseWords=[],trivia={groups:[],rows:[]},escape=s=>String(s),language='en'}){
 const cleanWord=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s*\(v\)$/,'').trim();
 const sets=vocab.flatMap(l=>(l.sets||[]).map(s=>({...s,level:l.lv,exam:l.exam})));
 const groups=new Map();for(const q of speaking){if(!q.q)continue;const k=String(q.u)+'~'+String(q.t);if(!groups.has(k))groups.set(k,{title:q.t,items:[]});groups.get(k).items.push(q);}
 const wordRows=s=>(s?.w||[]).map(w=>[cleanWord(String(w[0]).split('→').at(-1)),String(w[2]||w[1]||'')]).filter(w=>/^[a-z]{3,14}$/.test(w[0])).map(([w,example])=>[w,example.replace(new RegExp('\\b'+w+'\\b','i'),'___')]);
 function extraOptions(){const opt=(v,t)=>'<option value="'+escape(v)+'">'+escape(t)+'</option>';
 return '<optgroup label="Vocabulary topics">'+sets.map(s=>opt('w:'+s.id,s.level+' · '+s.title)).join('')+'</optgroup>'+
 '<optgroup label="Speaking topics">'+[...groups].map(([k,g])=>opt('s:'+k,g.title)).join('')+'</optgroup>'+ '<optgroup label="Trivia Talk">'+trivia.groups.map(g=>opt('tv:'+g.id,g.title)).join('')+'</optgroup>';}
 function questions(src){if(src.startsWith('w:')){
  const set=sets.find(s=>s.id===src.slice(2)),rows=wordRows(set),pool=rows.length>=4?rows:[...rows,...sets.flatMap(wordRows).slice(0,300)];
  return rows.map(([w,example],i)=>{const re=new RegExp('\\b'+w+'\\b','i'),m=example.includes('___');
   const choices=[...new Set(pool.map(x=>x[0]).filter(x=>x!==w))];const shift=i%Math.max(1,choices.length),wrong=choices.slice(shift).concat(choices.slice(0,shift)).slice(0,3);
   if(wrong.length<2)return null;const opts=[w,...wrong];return {text:m?example:'Which word matches this meaning: '+(set.w.find(v=>cleanWord(String(v[0]).split('→').at(-1))===w)?.[1]||example)+'?',opts,right:0};
  }).filter(Boolean);
 }
 if(src.startsWith('tv:')){const g=trivia.groups.find(g=>g.id===src.slice(3));return (g?.indexes||[]).map(i=>{const t=trivia.rows[i];return {text:t[2],opts:[t[3],...t[4]],right:0};});}
 if(src.startsWith('s:'))return (groups.get(src.slice(2))?.items||[]).map(q=>({text:q.q,manual:true}));
 if(src==='all')return [];
 return makeQuestions(src).map(q=>({text:q[1],opts:q[2],right:q[3]}));
 }
 function words(src){
 if(src==='all'){const seen=new Set();return [...baseWords,...sets.flatMap(wordRows)].filter(([w])=>{if(seen.has(w))return false;seen.add(w);return true;});}
 let rows=[];
 if(src.startsWith('w:'))rows=wordRows(sets.find(s=>s.id===src.slice(2)));
 else{const qs=questions(src);for(const q of qs){
  const answer=cleanWord(q.opts?.[q.right]);if(/^[a-z]{3,14}$/.test(answer)&&q.text.toLowerCase().includes('___'))rows.push([answer,q.text.replace(/___/g,'…')]);
  for(const w of String(q.text).match(/\b[a-zA-Z]{4,14}\b/g)||[]){const v=cleanWord(w);if(['what','when','where','which','would','could','should','their','there','this','that','with','from','have','does','your','they','were','will','been','into','than','then','complete','sentence','choose','correct'].includes(v))continue;
   rows.push([v,String(q.text).replace(new RegExp('\\b'+v+'\\b','i'),'___')]);}
 }}
 const seen=new Set();return rows.filter(([w])=>{if(seen.has(w))return false;seen.add(w);return true;});
 }
 return {extraOptions,questions,words};
}
return {sample,crossword,ladder,letters,create};
});
