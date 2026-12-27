'use strict';
let sequence=null,filmTime=0,filmLine=-1;
const opening=[
 [0,'İstanbul’dan son vapura yetiştim. Cebimde Ozan’ın anahtarı vardı.','I caught the last ferry out of Istanbul. Ozan’s key was in my pocket.'],
 [1,'Seymen, turkuaz araba sahilde. Kimseye adını söyleme.','Seymen, the turquoise car is on the coast. Don’t give anyone your name.'],
 [0,'Onunla Beşir’i aynı masada dinlerdik. İkimiz de ustanın gözdesiydik.','Beşir and I sat at the same table. We were both the old man’s favorites.'],
 [2,'Erdek küçük yer. Burada kimse benden saklanamaz.','Erdek is a small town. Nobody hides from me here.']
];
const ending=[
 [0,'Defteri teslim ettim. İçinde benim sustuğum gecenin de tarihi var.','I handed over the ledger. The night I kept quiet is in there, too.'],
 [1,'O yüzden sana bir daha güvenebilirim, Seymen.','That’s why I can trust you again, Seymen.'],
 [2,'Son sayfayı buldunuz. İlkini hiç merak etmediniz mi?','You found the last page. Didn’t you ever wonder about the first?'],
 [0,'Ozan telefonu denize attı. O sabah ilk defa eve yürüdük.','Ozan threw the phone into the sea. That morning, we finally walked home.']
];
const filmShots=[
 [[-56,12,6],[-37,7,-20],[-89,6,-50]],
 [[-9,1.05,41],[-6,1.28,39],[-4,.86,35]],
 [[-1,8,-52],[4,4,-59],[20,4,-63]],
 [[-19,3.1,-67],[-25,1.87,-67],[-32,1.47,-63]]
];
function cinemaStart(lines){
 sequence=lines;filmLine=-1;filmTime=0;cinema=0;fire=aiming=false;weapon=0;item.visible=false;freeMap=false;map.style.cssText='';resetTask();
 for(let k in keys)keys[k]=false;
 if(lines===ending){mentor.root.visible=true;actor.position.set(-30.4,0,-63);actor.rotation.y=pi/2;player.pose(0)}
 cinematicView(0)
}
function filmFinish(){
 if(!sequence)return;
 let finale=sequence===ending;sequence=null;cinema=-1;filmLine=-1;
 stopTalk();gate.hidden=true;waitForClick=false;$('talk').style.visibility='';
 if(finale){finish();camYaw=-pi/2;actor.rotation.y=camYaw}
 else if(job?.id===0)notify(say('F ile araca bin. Ozan iskelede.','Press F to get in. Ozan is at the pier.'),4)
}
function cinematicView(dt){
 if(waitForClick)dt=0;
 if(filmLine>=0&&filmTime+dt>=(filmLine+1)*4.8&&clipFallback>0&&!dialogue.ended&&dialogue.src){clipFallback-=dt;dt=0}
 filmTime+=dt;
 if(filmTime>=19.2){filmFinish();return}
 let i=floor(filmTime/4.8),k=(filmTime%4.8)/4.8;
 let [a,b,v]=filmShots[sequence===ending?[3,3,0,2][i]:i];
 let posA=new V(...a),posB=new V(...b);
 if(sequence===ending&&i===1){posA.set(-31.08,1.63,-61);posB.set(-31.06,1.72,-61.84);v=[-31.99,1.54,-63]}
 camera.position.copy(posA.lerp(posB,k));camera.lookAt(...v);camera.updateMatrixWorld();
 if(filmLine!==i){
  filmLine=i;let line=sequence[i],speaker=line[0];
  $('talk').innerHTML='<b>'+names[speaker]+'</b>'+line[en?2:1]+'<small>ENTER  ·  '+say('ATLA','SKIP')+'</small>';speak(speaker,line[en?2:1])
 }
}
$('intro').onclick=()=>{if(board||cinema>=0||room>=0||ride||swim||job&&job.id!==0){pause(false);notify(say('Önce dışarıda serbest dolaşıma geç.','Return to free roam outdoors first.'));return}pause(false);cinemaStart(opening)};

