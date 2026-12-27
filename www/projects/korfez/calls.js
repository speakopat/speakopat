'use strict';
// A call arrives as the first lead of each assignment changes hands.
const dispatchLines=[
 [1,'Direksiyona geç Seymen. İskeledeyim. Farları söndürme.','Get behind the wheel, Seymen. I am at the pier. Leave the lights on.'],
 [0,'Anahtar dönüyor usta. Ama biri kilidin dilini sökmüş.','The key turns. Somebody took out the latch.'],
 [2,'Beni buradan arama. Bordo arabanın içindeki kartı istiyorum.','No calls here. I want the card inside that red car.'],
 [2,'O zarfa bir el daha değerse anlaşma biter.','One more hand on that envelope and the deal is off.'],
 [1,'Fişi çevir. Arka yüzündeki numara Düzler’deki depoya ait.','Turn the receipt over. That number belongs to a warehouse in Düzler.'],
 [1,'Noter bizim çaycıyı şahit yazmış. Çarşıda bul onu.','Our tea vendor signed as a witness. Find him in the market.'],
 [0,'İskeleden iki adam geldi. Ellerinde de aynı anahtar var.','Two men from the pier have the same key.'],
 [2,'Alıcı mührü görmeden para vermiyor. Kuzey yoluna sap.','The buyer needs to see the seal. Turn north.'],
 [1,'Seymen, o gün baban benimleydi. Makbuzu o imzalamadı.','Your father was with me that day. He never signed.'],
 [0,'Balıkçı tekneyi tanımış. Adını söylemeye korkuyor.','The fisherman knows the boat. He is scared to say the name.'],
 [1,'Kablo kesilmemiş. Biri fişi içeriden çekmiş.','The cable is intact. Someone pulled the plug from inside.'],
 [0,'Usta, bandı geri sar. İlk seste vapurun düdüğü var.','Rewind it. Listen for the ferry horn at the start.'],
 [2,'Kaptan karaya çıkarsa borcunu herkes öğrenecek.','If the captain steps ashore his debt goes public.'],
 [1,'Gözcü her akşam aynı sokaktan geçiyor. Fazla yaklaşma.','The lookout walks the same street each night. Keep back.'],
 [0,'Teknenin adını kazımışlar. Pasın altında üç harf duruyor.','They scraped off the name. Three letters still show under the rust.'],
 [2,'Atölyenin arka kapısını kim açık bıraktı?','Who left the back door open?'],
 [1,'Kapının altından duman geliyordu. Sürgüyü dışarıdan çekmişler.','Smoke came under the door. They bolted it from outside.'],
 [2,'Eksperin elinde bir kopya daha var. Kuzey yolunda bekle.','The assessor has another copy. Wait on the north road.'],
 [0,'Bu benim evim. Kâğıdın köşesindeki işaret bizim pencere.','That is my house. The mark on the corner is our window.'],
 [1,'Edincik’teyim. Telefonu geri arama. Beni takip ediyorlar.','I am in Edincik. Do not call back. I am being followed.'],
 [0,'Cümle benim ama nefes arası yok. İki kaydı üst üste koymuşlar.','Those are my words, but I never breathe. Two recordings spliced together.'],
 [1,'Burada iki ayrı motor sesi var. Birisi yolda, biri denizde.','Two engines. One on the road, one at sea.'],
 [2,'Onlara kopyayı ver. Aslını isteyen olursa beni ara.','Give them the copy. Call if they insist on the original.'],
 [0,'Tanık yine o bordo arabaya bindi. Bu kez kaçırmayacağım.','The witness got in that red car again. I am staying with it.'],
 [1,'Anonsun sonunda peron üç diyor. Orası Bandırma.','The announcement ends with platform three. That is Bandırma.'],
 [1,'O kasada para kadar ağır bir şey daha vardı.','There was something else in the safe. Just as heavy as the money.'],
 [0,'Yükü indiren işçi vardiyayı kapatıyor. Yetiş ona.','The stevedore is clocking out. Catch him.'],
 [2,'Kasa boş, anahtarı pahalı. Teklifleri iki katına çıkar.','Empty safe, expensive key. Double the bid.'],
 [0,'Sustuğum geceyi hatırlıyor musun usta? Bu kez konuşacağım.','Remember the night I kept quiet? This time I will speak.'],
 [1,'Kayıtta dara var, yük yok. Kasayı boş taşımışlar.','The manifest shows tare weight only. The safe was empty.'],
 [2,'Listeyi değiştirin. Seymen bu gece denize açılıyor.','Change the list. Seymen sails tonight.'],
 [1,'İskeledeki bankı hatırladın mı? Orada seni bekleyeceğim.','Remember the bench by the pier? I will wait there.'],
 [2,'Vapur düdüğünü duyunca yola çık. Hepsi iskeleye bakacak.','Leave when the horn sounds. All eyes will be on the pier.'],
 [0,'Kaptan on dakika verecek. Daha fazlası için kanıt lazım.','The captain can spare ten minutes. He needs proof for more.'],
 [1,'Manyas çıkışında barikat var. Kasabadan ayrılmadan önce yolu aç.','There is a roadblock outside Manyas. Clear it before leaving.'],
 [0,'Ağacın ışıkları sönünce kırmızı çitin altına bak.','When the tree goes dark look under the red fence.'],
 [1,'Bu iskelede ikinize de aynı şeyi öğrettim. Borç unutulmaz.','I taught both of you the same lesson here. A debt is never forgotten.'],
 [2,'Denizde arayıp dursunlar. Ben çoktan karaya çıktım.','Let them search the water. I am already ashore.'],
 [0,'İmza Beşir’in. Kâğıt bizim, tarih sahte.','That is Beşir’s signature. Our paper, a false date.'],
 [1,'Son sayfa Gönen’de. Savcıya giderken kendi adını da silmeyeceksin.','The last page is in Gönen. Leave your own name on it for the prosecutor.']
];
function storyCall(){
 if(step!==1||!job?.story)return;
 let [id,tr,eng]=dispatchLines[mainJobs.indexOf(job)],line=say(tr,eng);
 notify(names[id]+'   /   '+line,5.6);speak(id,line)
}
