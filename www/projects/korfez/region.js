'use strict';
for(let [k,[x,z,tr,eng]] of Object.entries(sites))points[k]=[x,z,tr+' yönüne git','Travel to '+eng];
let ext=group(scene);ext.userData.cell=240;
function pine(x,z,h){
 cyl(ext,0x65413b,x,h*.22,z,.18,h*.44);
 for(let i=0;i<3;i++)mesh(ext,cone,i%2?0x27564c:0x24483e,x,h*(.4+i*.195),z,h*(.235-i*.043),h*.57,h*(.235-i*.043));
 wall(x,z,.37,.37,h)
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
  for(let j=0;j<7;j++){let h=2+(j%3)*2;if(!roadFree(x+j*5-14,z-15,5))continue;
   box(p,pick([0xff7843,0x418b90,0x8b4353]),j*5-14,h/2,-15,4.9,h,8);wall(x+j*5-14,z-15,4.9,8,h)}
  box(p,0xe59736,21,8,-17,2,16,2);box(p,0xe59736,11,16,-17,26,1,2);wall(x+21,z-17,2,2,16)
 }else if(k==='C'){
  for(let j=0;j<24;j++){let u=x+(j%2?1:-1)*(11+rnd()*6);if(roadFree(u,z+j*4-48,1))pine(u,z+j*4-48,8+rnd()*6)}
 }else{
  for(let side of [-1,1])for(let j=-2;j<=2;j++){
   if(!j)continue;
   let u=side*19,v=j*16,h=k==='F'?12+rnd()*14:5+rnd()*6;
   if(!roadFree(x+u,z+v,10)||!roadFree(x+side*9.1,z+v,1))continue;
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
batch(ext);newProvince();
points.J=[-74,-51,'Zeytinli Ada’da fenerin önüne git','Reach the island lighthouse'];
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



