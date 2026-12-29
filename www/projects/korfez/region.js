'use strict';
for(let [k,[x,z,tr,eng]] of Object.entries(sites))points[k]=[x,z,tr+' yönüne git','Travel to '+eng];
async function buildRegionSites(sync=false){
 let ext=group(scene),t0=performance.now();ext.userData.cell=240;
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
  if(!sync&&performance.now()-t0>4){
   batch(ext);flushStaticGlows();indexWalls();if(typeof freezeNewBatches==='function')freezeNewBatches();
   await yieldFrame();t0=performance.now();
   ext=group(scene);ext.userData.cell=240
  }
 }
 batch(ext);flushStaticGlows();indexWalls();if(typeof freezeNewBatches==='function')freezeNewBatches()
}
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
 ['Gönen’deki son sayfayı alıp Ozan’a götüreceğim. Sonra doğru savcılığa.','One final page in Gönen. I’ll take it to Ozan, then to the prosecutor.'],
 ['Savcılıktaki dosya açıldı ama liman müdürünün kasasında ikinci bir nüsha varmış.','The prosecutor opened the file, but a second copy is locked in the harbor master’s safe.'],
 ['İskelede konuşmaya hazır bir tanık daha var. Önce adamları uzaklaştırmalıyım.','Another witness at the pier is ready to talk. I need to clear the men watching him.'],
 ['Liman kayıtlarını değiştirmişler. Eski mührü bulup kuzey yolundan çıkacağız.','They altered the port logs. Grab the old seal and get out via the north road.'],
 ['Kayıp klasör meydandaki bordo araçta. Peşini bırakmayacağım.','The missing folder is inside that red car in the square. I won’t let it slip.'],
 ['Duruşma yarın sabah. Atölyeyi koruyup evrakları sağ salim teslim etmeliyiz.','The hearing is tomorrow morning. Hold the workshop and deliver the papers safely.'],
 ['Beşir’in eski adamları Düzler ve Kapıdağ yolunda yeniden toplanmış.','Beşir’s old crew has regrouped along the Düzler and Kapıdağ roads.'],
 ['Narlı fenerine gece sinyal veriliyor. Güney yolundan gidip izini süreceğim.','Someone is signaling from Narlı beacon at night. I’ll follow the trail south.'],
 ['Kyzikos yakınındaki depoda silah sandıkları saklıyorlar.','They are stashing weapon crates in a depot near Kyzikos.'],
 ['Orman geçidinde pusu kurmuşlar. Temizlemeden köylere inemeyiz.','They set an ambush in the forest pass. We can’t reach the villages until it’s clear.'],
 ['İskelede kıyı nöbeti başladı. Fotoğrafları çekip Ozan’a götüreceğim.','The coast watch is active at the pier. I’ll get the photos and bring them to Ozan.'],
 ['Bandırma rıhtımına gece yarısı kayıtsız bir konteyner indi.','An unregistered container arrived at Bandırma quay after midnight.'],
 ['Gümrük memuru konuşmak istiyor ama limanda gözleri üzerinde.','The customs clerk wants to talk, but eyes are on him at the port.'],
 ['Rıhtımda pusuya düştük. Aracı yakalayıp devriyeyi atlatmalıyız.','We walked into an ambush on the quay. Intercept the car and shake the patrol.'],
 ['Kayıt defterinin sayfalarını güneydeki garajda saklıyorlar.','They hid the logbook pages in a garage along the south road.'],
 ['Sabah seferi kalkmadan tüm kanıtları meydandan geçirip eve ulaştıracağım.','Before the morning ferry leaves, I’ll bring all the proof back home.'],
 ['İstanbul’dan iki eski ortak geldi. Doğrudan Ozan’ın atölyesini soruyorlar.','Two old partners arrived from Istanbul asking straight for Ozan’s workshop.'],
 ['Yıllar önceki borcu kapatmak için çarşıdaki ekiple yüzleşmeliyim.','To settle that old debt, I have to confront their crew in the market.'],
 ['Arka sokaklarda yeni bir anlaşma yapıyorlar. Bizi görmeden araya gireceğiz.','They’re cutting a new deal in the back alleys. We’ll step in before they notice.'],
 ['Kırık saatin içindeki not bizi bordo arabadaki kuryeye götürüyor.','The note inside the broken watch leads straight to the courier in the red car.'],
 ['İskelede son bir buluşma ayarladılar. Bu işin arkasında kimin olduğunu öğreneceğiz.','They set one last meeting at the pier. We’ll find out who is really behind this.'],
 ['Gönen köprüsünden geçen sevkiyatı durdurursak nefesleri kesilir.','If we stop the shipment crossing Gönen bridge, their operation collapses.'],
 ['Manyas çıkışındaki gözcüyü takip edip yeni depolarını bulacağım.','I’ll tail the lookout outside Manyas and locate their new stash house.'],
 ['Kuzey kavşağındaki kör noktada mühürlü kutular bekliyor.','Sealed boxes are waiting at the blind junction up north.'],
 ['Kurye kaçmaya çalışıyor. Aracı durdurup belgeleri alacağım.','The courier is making a run for it. I’ll disable his car and take the documents.'],
 ['Son sevkiyat Bandırma üzerinden çıkacak. Hattı tamamen kapatıyoruz.','The final shipment leaves through Bandırma. We’re shutting the line down for good.'],
 ['Tüm ilçelerde izimizi sürüyorlar. Meydanı savunup karşı hamleye geçiyoruz.','They’re hunting us in every district. Hold the square and strike back.'],
 ['İskele ve atölye arasındaki bağlantıyı onarıp kanıtları toplayacağım.','I’ll repair the link between pier and workshop and gather the evidence.'],
 ['Çift taraflı çalışan muhbir kaçıyor. Kıyı yolunda önünü keseceğiz.','The double agent is bolting. Cut him off along the coast road.'],
 ['Son konvoy şehirden ayrılmadan liderlerini etkisiz hâle getirmeliyiz.','Before the last convoy leaves town, we have to take down its leader.'],
 ['Kordon gecesinde ışıklar sönüyor. Bu gece kimse kaçamayacak.','Lights are going out along the promenade. Nobody slips away tonight.'],
 ['Son tanık ifadeyi imzaladı. Güvenli şekilde adliyeye ulaştırıyoruz.','The last witness signed his statement. We’re getting it safely to the courthouse.'],
 ['Kyzikos ve Düzler’deki son kalıntıları temizleyip belgeyi fotoğraflayacağım.','I’ll clear the remaining crew at Kyzikos and Düzler and photograph the proof.'],
 ['Bandırma limanındaki son kaçış aracını durdurup defteri kapatıyoruz.','Stop the final getaway car at Bandırma port and close the book.'],
 ['Büyük yüzleşme meydanda. Artık saklanacak kimse kalmadı.','The final confrontation is in the square. Nobody left to hide behind.'],
 ['Körfezde yeni bir gün başlıyor. Son sayfayı Ozan’a ve iskeleye götürüyorum.','A new day is breaking over the gulf. Taking the final page to Ozan and the pier.']
];
mainJobs.forEach((m,i)=>m.desc=beats[i]);



