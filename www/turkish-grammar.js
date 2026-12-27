(function(root, factory) {
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKTRGRAM=api;
})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const rows={
  't-alphabet':[
   ['How is «c» pronounced in «cam» (glass)?','/dʒ/ (like j in jam)','/k/ (like c in cat)|/s/ (like s in sun)|/tʃ/ (like ch in chair)'],
   ['How is «ç» pronounced in «çay» (tea)?','/tʃ/ (like ch in chair)','/dʒ/ (like j in jam)|/ʃ/ (like sh in shoe)|/k/ (like k in kite)'],
   ['How is «ş» pronounced in «şeker» (sugar)?','/ʃ/ (like sh in shoe)','/s/ (like s in sun)|/tʃ/ (like ch in chair)|/z/ (like z in zoo)'],
   ['What does «ğ» do in «dağ» (mountain)?','Lengthens the preceding vowel (/daː/)','Sounds like hard g|Sounds like r|Sounds like k']
  ],
  't-harmony':[
   ['Plural of «araba» (car):','arabalar','arabeler|arabalır|arabaler'],
   ['Plural of «defter» (notebook):','defterler','defterlar|defterlır|defterlur'],
   ['Plural of «otobüs» (bus):','otobüsler','otobüslar|otobüslür|otobüslır'],
   ['Question particle: «Bu kahve ___?»','mi','mı|mu|mü'],
   ['Question particle: «Bu okul ___?»','mu','mi|mı|mü']
  ],
  't-mutation':[
   ['«kitap» + «-ı» (the book):','kitabı','kitapı|kitabi|kitapi'],
   ['«mutfak» + «-da» (in the kitchen):','mutfakta','mutfakda|mutfakte|mutfağda'],
   ['«sınıf» + «-dan» (from class):','sınıftan','sınıfdan|sınıften|sınıfden'],
   ['«ağaç» + «-ı» (the tree):','ağacı','ağaçı|ağaçi|ağaci'],
   ['«araba» + «-a» (to the car):','arabaya','arabaa|arabae|arabaye']
  ],
  't-tobe':[
   ['«I am happy» = Ben mutlu___.','yum','yim|yım|yüm'],
   ['«You (sg.) are a student» = Sen öğrenci___.','sin','sın|sun|sün'],
   ['«We are ready» = Biz hazır___.','ız','iz|uz|üz'],
   ['«I am not tired» = Ben yorgun ___.','değilim','yokum|değil|değilsin']
  ],
  't-plural-q':[
   ['«three books» in Turkish:','üç kitap','üç kitaplar|üç kitapler|kitaplar üç'],
   ['«two teas» in Turkish:','iki çay','iki çaylar|iki çayler|çaylar iki'],
   ['«Is it cold?» = Hava soğuk ___?','mu','mi|mı|mü'],
   ['«Is it hot?» = Hava sıcak ___?','mı','mi|mu|mü']
  ],
  't-varyok':[
   ['«There is a café here» = Burada bir kafe ___.','var','yok|değil|mi'],
   ['«There is no milk» = Süt ___.','yok','değil|var|hayır'],
   ['«I have a cat» = Benim bir kedim ___.','var','yok|varım|değil'],
   ['«Do you have time?» = Vaktin ___?','var mı','var mi|değil mi|yok mu var']
  ],
  't-possessive':[
   ['«my name» (ad):','adım','adim|adum|adüm'],
   ['«your house» (ev, sg.):','evin','evın|evun|evim'],
   ['«his/her car» (araba):','arabası','arabai|arabasi|arabam'],
   ['«Ali’s book» = Ali’nin ___.','kitabı','kitapı|kitabi|kitap']
  ],
  't-loc-abl':[
   ['«at home» (ev):','evde','evda|evte|evden'],
   ['«at school» (okul):','okulda','okulde|okulta|okuldan'],
   ['«in the park» (park):','parkta','parkda|parkte|parktan'],
   ['«from Istanbul» = İstanbul’___.','dan','den|tan|da']
  ],
  't-dat-acc':[
   ['«to home» = ___ gidiyorum.','Eve','Evde|Evden|Evi'],
   ['«to the cinema» = ___ gidiyorum.','Sinemaya','Sinemada|Sinemayı|Sinemadan'],
   ['«I love you» = ___ seviyorum.','Seni','Sana|Sende|Senden'],
   ['«I read this book» = Bu ___ okudum.','kitabı','kitap|kitaba|kitapta']
  ],
  't-inst':[
   ['«by ferry» (vapur):','vapurla','vapurle|vapurda|vapurdan'],
   ['«by train» (tren):','trenle','trenla|trende|trenden'],
   ['«with me»:','benimle','benle (informal)|banala|benile'],
   ['«by car» (araba):','arabayla','arabala|arabayle|arabada']
  ],
  't-iyor':[
   ['«I am coming» (gelmek):','geliyorum','geliyor|gelıyorsun|geliyorsun'],
   ['«We are learning» (öğrenmek):','öğreniyoruz','öğreniyorum|öğrenıyoruz|öğreniyor'],
   ['«I don’t know» (bilmek):','bilmiyorum','bilmiyor|bilmemiyor|bilimiyorum'],
   ['«What are you doing?» = Ne ___?','yapıyorsun','yapıyor|yapıyorum|yapıyorsunuz']
  ],
  't-di':[
   ['«I went» (gitmek):','gittim','gitdim|gittin|gidim'],
   ['«We saw» (görmek):','gördük','gördüm|gördün|gördüler'],
   ['«She didn’t come» (gelmek):','gelmedi','gelmadı|gelmiyor|gelmemiş'],
   ['«I bought» (almak):','aldım','aldim|altım|aldın']
  ],
  't-future':[
   ['«I will go» (gitmek):','gideceğim','gitceğim|gidecekim|gidacağım'],
   ['«We will do» (yapmak):','yapacağız','yapacakız|yapağız|yapacağım'],
   ['«It will rain» = Yağmur ___.','yağacak','yağecek|yağıyor|yağdı']
  ],
  't-aorist':[
   ['«Could you open?» = ___ mısınız?','Açar','Açıyor|Açtı|Açacak'],
   ['«I don’t drink coffee» = Kahve ___.','içmem','içmez|içmedim|içmiyorum'],
   ['«Would you like tea?» = Çay ___ mısınız?','alır','alıyor|aldı|alacak']
  ],
  't-mis':[
   ['«Apparently it snowed!» = Kar ___!','yağmış','yağdı|yağıyor|yağacak'],
   ['«I heard Ali went to Izmir» = Ali İzmir’e ___.','gitmiş','gitti|gidiyor|gidecek'],
   ['«Wow, it turned out delicious!» = Çok lezzetli ___!','olmuş','oldu|oluyor|olacak']
  ],
  't-ebil-meli':[
   ['«May I ask a question?» = Bir soru ___ miyim?','sorabilir','soruyor|sormalı|soramam'],
   ['«I cannot come today» = Bugün ___.','gelemem','gelmem|gelmiyorum|gelebilirim'],
   ['«We must study» = Çok ___.','çalışmalıyız','çalışıyoruz|çalıştık|çalışmayız']
  ],
  't-optative':[
   ['«Let’s go!» (gitmek):','Gidelim!','Gidiyoruz!|Gittik!|Gideriz!'],
   ['«Shall I help?» = Yardım ___ mi?','edeyim','ettim|ediyorum|eder'],
   ['«Don’t worry!» = Merak ___!','etme','etmiyor|etmedin|edelim']
  ],
  't-comp':[
   ['«the biggest» = ___ büyük','en','daha|çok|kadar'],
   ['«bigger than Ankara» = Ankara’___ daha büyük','dan','da|ya|ı'],
   ['«as warm as summer» = yaz ___ sıcak','kadar','daha|en|gibi']
  ],
  't-postpos':[
   ['«in my opinion» = ___ göre','Bana','Beni|Bende|Benim'],
   ['«after dinner» = yemek___ sonra','ten','te|e|i'],
   ['«for you» = ___ için','senin','sana|seni|senden']
  ],
  't-participles':[
   ['«the student who speaks Turkish» = Türkçe ___ öğrenci','konuşan','konuştuğu|konuşuyor|konuşur'],
   ['«the book that I read» = ___ kitap','okuduğum','okuyan|okumak|okurum'],
   ['«the place we will visit» = ___ yer','gideceğimiz','giden|gittik|gideriz']
  ],
  't-cond':[
   ['«If it rains» = Yağmur ___','yağarsa','yağdı|yağmış|yağacak'],
   ['«If I were you» = Senin yerinde ___','olsam','oldum|oluyorum|olacağım'],
   ['«If you study» = ___','çalışırsan','çalıştın|çalışıyor|çalışacaksın']
  ],
  't-voice':[
   ['«Turkish is spoken here» = Burada Türkçe ___.','konuşulur','konuşur|konuştu|konuşuyor'],
   ['«The door was opened» = Kapı ___.','açıldı','açtı|açıyor|açacak'],
   ['«to explain» (causative of anlamak):','anlatmak','anlanmak|anlaşmak|anlamamak']
  ],
  't-compound':[
   ['«I was sleeping» (uyumak):','uyuyordum','uyuyorum|uyudum|uyuyacağım'],
   ['«The bus had left» = Otobüs çoktan ___.','kalkmıştı','kalktı|kalkıyor|kalkacak'],
   ['«We used to swim here» = Eskiden burada ___.','yüzerdik','yüzüyoruz|yüzeceğiz|yüzdük']
  ],
  't-reported':[
   ['«She said she was happy» = Mutlu ___ söyledi.','olduğunu','oluyor|oldu|olacak'],
   ['«He said he would come» = ___ söyledi.','geleceğini','geliyor|geldi|gelecek']
  ],
  't-converbs':[
   ['«Call when you arrive» = Eve ___ ara.','varınca','vararak|varmadan|varıp'],
   ['«I learn by listening» = ___ öğreniyorum.','Dinleyerek','Dinleyince|Dinlemeden|Dinleyip'],
   ['«Don’t go without eating» = Yemek ___ gitme.','yemeden','yiyince|yiyerek|yiyip']
  ],
  't-connectors':[
   ['«therefore» = ___','dolayısıyla','oysa|rağmen|halbuki'],
   ['«despite the rain» = Yağmura ___','rağmen','dolayısıyla|oysa|üstelik']
  ]
 };
 const contexts=['In class','At a café in Istanbul','In a short message','During a dialogue','In a practice sentence','In a travel conversation','In a quiz','In a note'];
 function make(id){
  const items=rows[id]||[], out=[];
  for(const row of items)for(const ctx of contexts){
   const opts=[row[1],...row[2].split('|')];
   out.push(['mc',ctx+': '+row[0],opts,0,'Choose the correct Turkish form.']);
  }
  return out;
 }
 return {make};
});
