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
