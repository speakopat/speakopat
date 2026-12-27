'use strict';
const names=['Seymen','Ozan','Beşir'];
// M: square, P: pier, D: drive to quay, H/W/B: interiors, R: lose patrol, A: turquoise car.
const chapters=[
['Son vapur','Last ferry',
 'İstanbul’dan kaçarken cebimde tek bir anahtar vardı. Ozan’ınki.','I fled Istanbul with one key in my pocket. Ozan’s.',
 ['Kıyıya dönüş','Back ashore','ADP'],['Ustanın payı','The mentor’s share','WH'],['Arayan numara','Caller ID','BM'],['Kırmızı zarf','Red envelope','MPH'],['Kayıp makbuz','Missing receipt','WH']],
['Çift defter','Double books',
 'Beşir ikimize de aynı dükkânı satmış. Tapulardan biri sahte.','Beşir sold us both the same shop. One deed is fake.',
 ['İki imza','Two signatures','HMW'],['İkinci anahtar','Spare key','WP'],['Sahte mühür','False seal','BXR'],['Kasa fişi','The receipt','XW'],['Dalgakıran','Breakwater','PDH']],
['Kör nokta','Blind spot',
 'İskeledeki kamera on bir dakika kararmış. O sırada bir tekne yanaşmış.','The pier camera went dark for eleven minutes. A boat docked in that gap.',
 ['On bir dakika','Eleven minutes','PXW'],['Bozuk kayıt','Damaged tape','WYP'],['Kaptanın borcu','Captain’s debt','PBR'],['Gözcü','Lookout','YMH'],['Tekne adı','Name on the hull','PWH']],
['Yangın','Fire',
 'Atölyeyi yaktılar. Ozan’dan ses yok. Külün içinde bir oda numarası buldum.','The workshop burned. Ozan went silent. I found a room number in the ashes.',
 ['İs kokusu','Soot','WH'],['Arka çıkış','Back door','YRW'],['Sigorta','Insurance','BXB'],['Üçüncü kat','Third floor','BHR'],['Kıyıda iz','On the strand','MDP']],
['Kaset','The tape',
 'Ozan’ın kasetinde Beşir’in sesi var. Arkada da benim sesim.','Beşir is on Ozan’s tape. My voice is in the background.',
 ['Tanıdık ses','Familiar voice','WPH'],['Kesik bant','Cut tape','WXM'],['Montaj','Splice','BYR'],['Yanlış tanık','False witness','MHB'],['Dip gürültüsü','Static','YWP']],
['İki öğrenci','Two students',
 'Ozan bize bir kasa emanet etmişti. Beşir içindekileri, ben susmayı seçtim.','Ozan trusted us with a safe. Beşir took the money. I kept quiet.',
 ['Yemin','The oath','HWM'],['Eski hesap','Old debt','WPX'],['Açık artırma','Auction','BMR'],['İtiraf','Confession','MPH'],['Boş kasa','Empty safe','BWR']],
['Kapan','The trap',
 'Beşir son vapur için bilet almış. Bilet benim adıma.','Beşir bought a ticket for the last ferry. It’s in my name.',
 ['Yolcu listesi','Passenger list','PMB'],['Karşı kıyı','Opposite shore','YHP'],['Yem','Bait','BDR'],['Gecikme','Delay','MXW'],['Abluka','Blockade','YRH']],
['Sabah olmadan','Before dawn',
 'Asıl defter meydanda. Birimiz onu alacak, diğer ikimiz hesabını verecek.','The real ledger is in the square. One of us will take it. Two will answer for it.',
 ['Son kopya','Last copy','HMW'],['Veda','Farewell','WYP'],['Kaçış bileti','Escape ticket','BPR'],['Üçüncü imza','Third signature','XBM'],['Körfez','The gulf','MWP']]
];
const points={D:[-3.8,-63,'İskelenin önünde dur','Stop by the pier'],P:[-32,-63,'İskelenin ucuna yürü','Walk to the end of the pier'],M:[14,-63,'Meydandaki kırmızı çite git','Go to the red fence in the square'],X:[86,-97,'Kuzey kavşağına git','Reach the north junction'],Y:[102,65,'Güney yoluna git','Reach the south road'],Z:[-9,-127,'Kuzey rıhtımına ulaş','Reach the north quay'],K:[42,24,'Çarşıya git','Head to the shops'],L:[138,-37,'Doğu yoluna ulaş','Reach the east road'],T:[-10,67,'Güneydeki banka git','Reach the southern bench']};
const sideKinds=[
 ['Kurye','Courier',0,'paketi teslim et','deliver the parcel','KX'],
 ['Kayıp eşya','Lost property',0,'emaneti geri götür','return the lost item','MP'],
 ['Gece servisi','Night shift',1,'yedek parçayı al','collect the spare part','YW'],
 ['Sahil turu','Coast run',0,'süre dolmadan var','beat the clock','TZD'],
 ['Kaçak yük','Contraband',2,'devriyeyi atlat','lose the patrol','XR'],
 ['Fotoğraf izi','Photo trail',0,'konumları bul','find the viewpoints','PLM'],
 ['Tamirci','Mechanic',1,'teslimatı tamamla','finish the delivery','KYW'],
 ['Hız denemesi','Time trial',0,'kontrol noktalarını geç','pass the checkpoints','DXK'],
 ['Gece nöbeti','Night watch',0,'mahalleyi dolaş','patrol the district','MLZ'],
 ['Son durak','Last stop',0,'eve dön','return home','PH']
];
const extraChapters=[
['Savcılık dosyası','The prosecutor’s file',
 'Defter savcılığa ulaştı ama kopyalardan biri liman müdürünün kasasından çıktı.','The ledger reached the prosecutor, yet another copy turned up in the harbor master’s safe.',
 ['Müdürün kasası','Harbor safe','HMW'],['İkinci tanık','Second witness','WPX'],['Liman kaydı','Port manifest','BXR'],['Kayıp dosya','Missing dossier','MPH'],['Duruşma öncesi','Before trial','YWH']],
['Kapıdağ hattı','The Kapıdağ line',
 'Beşir’in eski ağı yarımada köylerinde yeniden hareketlendi.','Beşir’s old network is moving again across the peninsula villages.',
 ['Ocaklar yolu','Ocaklar road','UXW'],['Narlı feneri','Narlı beacon','WYP'],['Turan deposu','Turan depot','BMR'],['Orman geçidi','Forest pass','XMH'],['Kıyı nöbeti','Coast watch','PWH']],
['Karanlık rıhtım','Dark quay',
 'Gece yarısı Bandırma rıhtımına kayıtsız konteyner indirildi.','An unregistered container landed at Bandırma quay after midnight.',
 ['Gece yükü','Night cargo','FXW'],['Gümrük mührü','Customs seal','WMP'],['Rıhtım pususu','Quay ambush','BDR'],['Kayıt defteri','Logbook','YHB'],['Sabah seferi','Morning run','MDP']],
['Eski ortaklar','Old partners',
 'İstanbul’dan gelen iki eski ortak Ozan’ın atölyesinin peşinde.','Two old partners from Istanbul are hunting for Ozan’s workshop.',
 ['İstanbullu misafir','Istanbul visitor','HMW'],['Eski borç','Old score','WXM'],['Arka sokak','Back alley','BYR'],['Kırık saat','Broken watch','MPH'],['İskele buluşması','Pier meeting','BWR']],
['Kırmızı hat','Red line',
 'Gönen ile Manyas arasındaki sevkiyat hattını kesmemiz gerekiyor.','We have to cut the supply route between Gönen and Manyas.',
 ['Gönen köprüsü','Gönen bridge','GMW'],['Manyas çıkışı','Manyas exit','NWP'],['Kör kavşak','Blind junction','BXR'],['Sıcak takip','Hot pursuit','YMH'],['Son sevkiyat','Last shipment','PWH']],
['Büyük hesaplaşma','Final reckoning',
 'Beşir’in adamları tüm ilçelerde izimizi sürüyor. Sıra bizde.','Beşir’s crew is tracking us across every district. Now it’s our turn.',
 ['Kuzey ablukası','North blockade','PMB'],['Ada sığınağı','Island hideout','JHP'],['Çift taraflı','Double agent','BDR'],['Son konvoy','Last convoy','MXW'],['Kordon gecesi','Promenade night','YRH']],
['Yeni şafak','New dawn',
 'Körfezde defterler kapanıyor. Son imzayla her şey bitecek.','The books are closing over the gulf. One final signature ends it all.',
 ['Son tanıklık','Final testimony','HMW'],['Adalet günü','Day of reckoning','WYP'],['Açık deniz','Open sea','BPR'],['Büyük yüzleşme','The confrontation','XBM'],['Yeni gün','New day','MWP']]
];
const missions=[];
chapters.forEach((ch,ci)=>{
 for(let j=0;j<5;j++){
  let [tr,en,route]=ch[4+j];missions.push({id:missions.length,ci,hero:[0,1,2,0,0][j],tr,en,route,story:true,desc:[ch[2],ch[3]]})
 }
 sideKinds.forEach(([tr,en,hero,a,b,base],k)=>{
  const list='XYZKLTM',route=list[(ci*3+k)%7]+(ci>3?list[(ci+k+4)%7]:'')+base;
  missions.push({id:missions.length,ci,hero,tr:tr+' · '+ch[0],en:en+' · '+ch[1],route:route.replace(/(.)\1+/g,'$1'),limit:[3,7].includes(k)?110:0,desc:[a,b]})
 })
});
extraChapters.forEach((ch,idx)=>{
 const ci=8+idx;
 for(let j=0;j<5;j++){
  let [tr,en,route]=ch[4+j];missions.push({id:missions.length,ci,hero:[0,1,2,0,0][j],tr,en,route,story:true,desc:[ch[2],ch[3]]})
 }
});
const mainJobs=missions.filter(m=>m.story);
function lockedReason(id,n,en){
 if(id===0)return '';
 if(n<id)return en?'Story locked':'Henüz açılmadı';
 if(id===1&&[15,23,24,30].includes(n))return en?'In hiding':'Saklanıyor';
 if(id===2&&[5,6,13,14,25,26,38,39].includes(n))return en?'On the run':'Kaçak';
 return ''
}
const introLines=[
 [1,'İstanbul’dan tek parça gelmişsin. Defter nerede, Seymen?','You made it out of Istanbul. Where’s the ledger, Seymen?'],
 [0,'Beşir aldı. Kasayı da boşaltmış. İkimizin imzasını atmış, Ozan.','Beşir took it. He emptied the safe and signed both our names, Ozan.'],
 [1,'O imzayı ona ben öğrettim. Yedek anahtarı al. Atölyede buluşuruz.','I taught him that signature. Take the spare key. Meet me at the workshop.'],
 [2,'Vapurdan indiği saati bile biliyorum, usta.','I even know when he stepped off the ferry, old man.']
];
