'use strict';
// Condensed regional geography, distances in game metres.
const sites={
 C:[48,-315,'Kapıdağ','Kapıdağ'],U:[144,171,'Düzler','Düzler'],I:[144,306,'Kyzikos','Kyzikos'],
 E:[325,306,'Edincik','Edincik'],F:[595,306,'Bandırma Meydanı','Bandırma Square'],Q:[692,258,'Bandırma Limanı','Bandırma Port'],
 G:[144,655,'Gönen','Gönen'],N:[595,655,'Manyas','Manyas'],V:[-8,4,'Kurbağalı','Kurbağalı'],S:[8,-135,'Seyitgazi','Seyitgazi']
};
for(let [k,[x,z,tr,eng]] of Object.entries(sites))points[k]=[x,z,tr+' yönüne git','Travel to '+eng];
const tracks=[
 [48,-377,48,-144],[0,72,0,108],[0,108,144,108],[48,72,48,108],[96,72,96,108],[144,72,144,720],
 [43,306,737,306],[595,253,595,720],[595,258,720,258],[692,258,692,306],[325,306,325,655],[90,655,704,655],[48,171,144,171],[48,108,48,171]
];
provinceRoads();
function onLand(x,z){if(countryside(x,z))return true;
 return (x>=-14.2&&x<=172&&z>=-406&&z<=225)||(x>=-14.2&&x<=805&&z>=224&&z<=780)
}
function onRoad(x,z){return x<150&&z<78&&z> -150||tracks.some(([a,b,c,d])=>x>=a-6&&x<=c+6&&z>=b-6&&z<=d+6)}
function district(x,z){
 let choice=null,d=99;
 for(let [u,v,tr,eng] of Object.values(sites)){let q=hypot(x-u,z-v);if(q<d){choice=en?eng:tr;d=q}}
 for(let [u,v,n] of villageData){let q=hypot(x-u,z-v);if(q<d){choice=n;d=q}}
 return choice||'Marmara'
}
let ext=group(scene),asphalt=surface('asphalt_02',2,24);
for(let [x,z,w,d] of [[79,-278,186,256],[159,-36,26,228],[79,151.5,186,147],[395.5,502.5,819,556]]){
 slab(surface('grass_path_2',w/10,d/10,0xdcd5b1),x,-.04,z,w,d);
}
for(let [a,b,c,d] of tracks){
 let w=c-a+11,l=d-b+11;
 let m=asphalt.clone();m.map=asphalt.map.clone();m.map.repeat.set(w/8,l/8);m.bumpMap=m.map;
 slab(m,(a+c)/2,-.014,(b+d)/2,w,l);
 for(let i=1;i<hypot(c-a,d-b)-2;i+=6){
  let x=a+(a===c?0:i),z=b+(b===d?0:i);
  box(ext,0xf3cc80,x,-.003,z,a===c?.12:2.9,.009,b===d?.12:2.9)
 }
}
function pine(x,z,h){
 cyl(ext,0x65413b,x,h*.22,z,.18,h*.44);
 for(let i=0;i<3;i++)mesh(ext,cone,i%2?0x27564c:0x24483e,x,h*(.4+i*.195),z,h*(.235-i*.043),h*.57,h*(.235-i*.043));
 wall(x,z,.37,.37,h)
}
for(let i=0;i<310;i++){
 let x=rnd()*784,z=250+rnd()*505;if(i<86){x=rnd()*152;z=-395+rnd()*228}
 if(!onRoad(x,z)&&Object.values(sites).every(([a,b])=>hypot(a-x,b-z)>36))pine(x,z,3+rnd()*6)
}
for(let [k,[x,z,n]] of Object.entries(sites)){
 if('VS'.includes(k))continue;
 let p=group(ext,x,0,z);
 sign(p,n,8,3,0,6,1.37,'#75f1de',0,'#112d43');for(let u of [6,10])cyl(p,dark,u,1.37,0,.06,2.7);
 if(k==='I'){
  for(let j=0;j<7;j++){
   let h=j===3?2:5.6;cyl(p,cream,-17,h/2,j*3-9,.51,h);cyl(p,cream,-17,h,j*3-9,.76,.52);wall(x-17,z+j*3-9,1,1,h)
  }
  box(p,cream,-17,6.18,-6,1.6,.86,8);box(p,cream,-17,6.18,6,1.6,.86,8)
 }else if(k==='Q'){
  for(let j=0;j<7;j++){let h=2+(j%3)*2;box(p,pick([0xff7843,0x418b90,0x8b4353]),j*5-14,h/2,-15,4.9,h,8);wall(x+j*5-14,z-15,4.9,8,h)}
  box(p,0xe59736,21,8,-17,2,16,2);box(p,0xe59736,11,16,-17,26,1,2);wall(x+21,z-17,2,2,16)
 }else if(k==='C'){
  for(let j=0;j<24;j++)pine(x+(j%2?1:-1)*(11+rnd()*6),z+j*4-48,8+rnd()*6)
 }else{
  for(let side of [-1,1])for(let j=-2;j<=2;j++){
   if(!j)continue;
   let u=side*19,v=j*16,h=k==='F'?12+rnd()*14:5+rnd()*6;
   box(p,pick([0xcc987b,0xf2bb83,0x8bbab1,0xba6765]),u,h/2,v,13,h,12);box(p,0x863c3c,u,h,v,13.7,.65,12.7);
   let facade=group(p,u,0,v);
   for(let face=0;face<4;face++){
    let g=group(facade);g.rotation.y=face*pi/2;
    let width=face%2?13:12,t=face%2?-6:-6.5;
    let detail=mesh(g,plane,panelMaterial((j+2+(side+1)+face)%4),t-.039,h/2,0,width,h);
    detail.rotation.y=-pi/2;
    box(g,0xaa775b,t-.28,h*.315,0,.61,.12,width-.45);
    box(g,cream,t-.24,h*.96,0,.58,.135,width)
   }
   if(j===1||j===-1){
    let rail=group(p,side*9.1,0,v);cyl(rail,dark,0,2.25,0,.058,4.5);ball(rail,gold,0,4.56,0,.188,.222,.188);
    glow(scene,x+side*9.1,4.56,z+v,0xffbf75,2);wall(x+side*9.1,z+v,.15,.15,4.8)
   }
   wall(x+u,z+v,13,12,h);blocks.push([x+u,z+v,13,12])
  }
 }
}
// A line of rocky slopes with olive groves and coastal road turnoffs.
for(let i=0;i<78;i++){
 let x=22+rnd()*121,z=253+rnd()*493,r=5+rnd()*12;
 if(onRoad(x,z)||tracks.some(([a,b,c,d])=>x>a-r-10&&x<c+r+10&&z>b-r-10&&z<d+r+10))continue;
 ball(ext,0x64714d,x,-1.4,z,r,r*.38,r*.93);wall(x,z,r*1.74,r*1.61,r*.32)
}
for(let j=0;j<12;j++){
 let x=678+j%4*9,z=241-floor(j/4)*8;
 box(ext,j%2?0x465b61:0x9d5047,x,1.36,z,7.4,2.8,3.85);wall(x,z,7.4,3.85,2.8);
 for(let u=-3;u<4;u+=.6)box(ext,0x552f3d,x+u,1.4,z+1.95,.05,2.6,.04)
}
for(let x of [168,262,420,568])for(let s of [-1,1])for(let j=0;j<8;j++){
 let z=435+s*(52+7*j);
 if(onRoad(x,z))continue;
 cyl(ext,0x63473d,x,1.22,z,.16,2.44);
 for(let k=0;k<4;k++)ball(ext,pick([0x435e45,0x687e50,0x778a5b]),x+cos(k*1.57),2.77+k*.18,z+sin(k*1.57),1.72,1.2,1.71);
 wall(x,z,.34,.34,3)
}
batch(ext);newProvince();
points.J=[-74,-51,'Zeytinli Ada’da fenerin önüne git','Reach the island lighthouse'];
for(let m of missions){
 if(m.story)continue;
 let kind=m.id%15-5,hereCode=['V','U','I','E','F','Q','G','N'][m.ci];
 if([0,2,4,6,8].includes(kind))m.route=hereCode+m.route;
 if(kind===7){m.route=['VST','UIM','IEU','EFQ','FQE','QFN','GNE','NGI'][m.ci];m.limit=180}
 if(kind===5&&m.ci===0){
   m.route='PJZ';m.tr='Fenerin gölgesi';m.en='Lighthouse shadow';
   m.desc=['İskeleyi, Zeytinli Ada’daki feneri ve kuzey rıhtımını fotoğrafla.','Photograph the pier, the island lighthouse and the north quay.']
 }
}
for(let [i,k] of ['U','U','I','E','F','Q','N','G'].entries())mainJobs[i*5+4].route=k+mainJobs[i*5+4].route;


// Every principal mission opens with a line in the current protagonist's voice.
const beats=[
 ['İstanbul’dan kaçarken cebimde tek bir anahtar vardı. Ozan’ınki.','I fled Istanbul with one key in my pocket. Ozan’s.'],
 ['Oğlanın eli titriyordu. Ona vermeden önce anahtarı bir kez daha deneyeyim.','His hands were shaking. I should test that spare key before he takes it.'],
 ['Ustanın telefonuna iki kere çaldır. Meydanda adamımız var.','Let it ring twice. We have a man in the square.'],
 ['Kırmızı zarfı ağacın altına bırakmışlar. Peşimde iki adam var.','They left a red envelope under the tree. Two men are on my tail.'],
 ['Fiş Düzler yolundaki depodan. Ozan’ın mührünü tanırım.','That receipt came from the warehouse. I know Ozan’s seal.'],
 ['Tapuda benim imzam var. O gün İstanbul’da bile değildim.','My signature is on the deed. I wasn’t even in Istanbul that day.'],
 ['İki öğrencim, iki anahtarım vardı. Biri hâlâ iskelede olmalı.','Two students, two keys. One should still be at the pier.'],
 ['Mührü kuzeydeki alıcıya verin. Sonra peşimizden geleni atlatırız.','Give the seal to our buyer up north. Then we lose the tail.'],
 ['Makbuzdaki tarih babamın öldüğü gün. Bunu Beşir’den başka kim bilebilir?','The receipt is dated the day my father died. Who else could know?'],
 ['Düzler’deki balıkçı teknenin yanaştığını görmüş.','A fisherman in Düzler saw the boat dock.'],
 ['İskele kamerasından on bir dakika silinmiş.','Eleven minutes were erased from the pier camera.'],
 ['Güney yolundaki dükkânda eski bir kayıt cihazı var.','The shop on the south road has an old tape deck.'],
 ['Kaptan borcunu ödemek istiyorsa susmayı öğrenecek.','The captain can settle his debt by keeping quiet.'],
 ['Gözcünün bıraktığı numara bir tekneye ait.','The lookout left a boat registration number.'],
 ['Kyzikos taşlarının arasındaki levhada aynı isim yazıyor.','The name matches the plate buried among the ruins.'],
 ['Atölyeyi yakmışlar. Telefonum çalıyor ama karşıda kimse yok.','The workshop burned. My phone keeps ringing. Silence every time.'],
 ['Beni öldü sanıyorlar. Bırak birkaç saat daha öyle sansınlar.','They think I’m dead. Let them have a few more hours.'],
 ['Sigorta dosyasını kuzeye götürün. Ozan’ın imzası yetmez artık.','Take the insurance file north. Ozan’s signature won’t be enough now.'],
 ['Beşir’in odasındaki defterde bizim evin adresi var.','Our address is in the ledger in Beşir’s room.'],
 ['Edincik’ten gelen mesaj tek kelime. Yaşıyorum.','One word from Edincik. Alive.'],
 ['Kasette Beşir’le konuşan benim. O konuşmayı hiç yapmadım.','I can hear myself talking to Beşir. I never said those words.'],
 ['Bant kesilmiş. Ek yerini ışığa tutunca görebiliyorum.','The tape was cut. I can see the splice in the light.'],
 ['Kopyayı teslim edin. Aslı bende kalacak.','Deliver the copy. I’m keeping the original.'],
 ['Meydandaki tanık benden önce ofise girmiş.','The witness from the square got to the office before me.'],
 ['Bandırma anonsu duyuluyor. Kaset Erdek’te kaydedilmemiş.','That announcement is from Bandırma. The tape was made elsewhere.'],
 ['Ozan bize kasayı emanet ettiğinde kaç para vardı, hatırlıyorum.','I remember how much we were guarding for Ozan.'],
 ['O parayı yıllar önce limanda kazandım. Her kuruşunu.','I earned every coin of that money at the port.'],
 ['En yüksek teklifi veren masadan kalkmadan beni arayın.','Call before the highest bidder leaves the table.'],
 ['Ben de suçluyum usta. Beşir ilk kez çaldığında sustum.','I’m guilty too. I said nothing the first time he stole from us.'],
 ['Liman kaydında kasanın ağırlığı sıfır. İçini önceden boşaltmışlar.','The port lists an empty safe. The money was already gone.'],
 ['Son vapurda benim adıma bilet var. Ben almadım.','There’s a ticket in my name on the last ferry. I didn’t buy it.'],
 ['İskelede buluşalım. Bu defa konuşmayı ben kaydedeceğim.','Meet me at the pier. I’ll record us this time.'],
 ['Seymen bileti bulduysa polis de bulur.','If Seymen found the ticket, the police will too.'],
 ['Vapuru bekletmek için kaptana gerçeği söylemeliyim.','I have to tell the captain the truth to delay the ferry.'],
 ['Manyas yolunu tutmuşlar. Eve başka yoldan döneceğim.','They’ve blocked the Manyas road. I need another way home.'],
 ['Defterin son kopyasını meydanda sakladım.','I hid the last copy of the ledger in the square.'],
 ['Erdek benim memleketim. Giderken bile bu iskeleden vazgeçemedim.','Erdek is my home. Even when I left, I kept coming back to this pier.'],
 ['Yolcu listesinde adım yok. Beni denizde arayacaklar.','My name isn’t on the list. They’ll be searching the sea.'],
 ['Üçüncü imza Beşir’in. Artık elimizde kanıt var.','That third signature is Beşir’s. Now we have proof.'],
 ['Gönen’deki son sayfayı alıp Ozan’a götüreceğim. Sonra doğru savcılığa.','One final page in Gönen. I’ll take it to Ozan, then to the prosecutor.']
];
mainJobs.forEach((m,i)=>m.desc=beats[i]);

