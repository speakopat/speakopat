/* Dilbilgisi konularının kendi cümleleri. Satır: cümle | doğru | üç yanlış | açıklama. Her cümleden farklı görevler üretilir (question-expansion.js). */
(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKGRAMX=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const RAW=`
#comparatives
My new room is ___ than the old one.|bigger|more big/biggest/more bigger|Kısa sıfat + -er than.
This exercise is ___ than the last one.|more difficult|difficulter/most difficult/more difficulter|Uzun sıfat: more + sıfat.
Today the weather is ___ than yesterday.|worse|badder/worst/more bad|bad → worse.
A plane is ___ faster than a train.|much|very/more/too|Karşılaştırmayı much güçlendirir, very kullanılmaz.
The library is ___ from my house than the park.|further|farer/farrest/more far|far → further.
#superlatives
It was the ___ day of my life.|happiest|happier/most happy/happyest|-y → -iest.
She is the ___ player in the team.|best|goodest/better/most good|good → best.
This is ___ expensive watch in the shop.|the most|the more/most/more|the most + uzun sıfat.
Who is the ___ person in your family?|youngest|younger/most young/youngst|the + -est.
It’s the most interesting book I have ___ read.|ever|never/yet/already|Superlative + present perfect + ever.
#comparison
Which is ___, a cheetah or a lion?|faster|fastest/more fast/the fastest|İki varlık: comparative.
Of the four sisters, Ada is the ___.|tallest|taller/more tall/most tall|İkiden çok: superlative.
Gold is ___ than silver.|more expensive|the most expensive/expensiver/most expensive|than → comparative.
Ankara is the second ___ city in Turkey.|largest|larger/more large/most large|the second + superlative.
He is ___ of the two brothers.|the older|the most old/oldest/more old|the older of the two.
#nouncomp
I have ___ homework than you.|less|fewer/least/few|less + sayılamayan.
There are ___ cars on this road today than yesterday.|fewer|less/little/fewest|fewer + sayılabilir çoğul.
She has as ___ books as her brother.|many|much/more/most|as many + çoğul + as.
It is getting ___ every day.|colder and colder|cold and colder/more and more cold/coldest and coldest|Giderek: -er and -er.
English is becoming ___ important.|more and more|much and much/most and most/more and most|Uzun sıfat: more and more + sıfat.
#othercomp
The earlier we leave, ___ we will arrive.|the sooner|sooner/the soonest/soon|the + comparative, the + comparative.
He is not as ___ as his father.|tall|taller/tallest/more tall|as + yalın sıfat + as.
This phone is exactly the same ___ mine.|as|than/like/with|the same as.
Your bag is similar ___ mine.|to|as/than/with|similar to.
The new road is twice as ___ as the old one.|wide|wider/widest/width|twice as + sıfat + as.
#edingadj
The film was so ___ that I fell asleep.|boring|bored/bore/boredom|Etkiyi yapan: -ing.
I was ___ when I heard the news.|shocked|shocking/shock/shockingly|Hisseden kişi: -ed.
It was a very ___ journey; we all slept early.|tiring|tired/tire/tiredness|Yolculuk yoruyor: -ing.
Are you ___ in history?|interested|interesting/interest/interestingly|interested in.
The instructions were ___, so nobody understood them.|confusing|confused/confuse/confusion|Yönerge kafa karıştırıyor: -ing.
#adjposition
The baby is ___. Please be quiet.|asleep|sleeping deep/sleep/slept|be + asleep.
She looks ___ today.|happy|happily/happiness/happier than|look + sıfat.
The soup smells ___.|delicious|deliciously/deliciousness/delicious well|smell + sıfat.
We need ___ for the party.|something cold|cold something/coldly something/something coldly|something + sıfat.
It was a ___ baby.|sleeping|asleep/sleep/slept|asleep isimden önce gelmez.
#adjorder
She bought a ___ dress.|beautiful long red|red long beautiful/long beautiful red/red beautiful long|Görüş, boyut, renk.
We sat at a ___ table.|large round wooden|wooden round large/round wooden large/wooden large round|Boyut, şekil, malzeme.
He has a ___ car.|nice old German|German old nice/old German nice/German nice old|Görüş, yaş, köken.
It is a ___ holiday.|ten-day|ten-days/ten days/tens-day|Birleşik sıfatta isim tekil kalır.
A girl with brown eyes is a ___ girl.|brown-eyed|brown-eyes/brown-eye/browned-eye|brown-eyed.
#adverbs
She speaks French ___.|fluently|fluent/fluency/more fluent|Fiili zarf niteler.
He drives very ___.|fast|fastly/faster/quick car|fast zarf olarak da aynıdır.
I ___ ever eat fast food.|hardly|hard/hardest/harder|hardly ever = neredeyse hiç.
They ___ late for school.|are never|never are/be never/do never|be fiilinden sonra sıklık zarfı.
She ___ her room on Sundays.|usually cleans|cleans usually/usually clean/does usually cleans|Ana fiilden önce sıklık zarfı.
#advtypes
___, nobody was hurt in the accident.|Luckily|Lucky/Luck/Luckiest|Cümle zarfı virgülle başa gelir.
The room was small; ___, it was comfortable.|however|because/although/but that|Bağlayıcı zarf noktalı virgülden sonra.
He has ___ finished; he needs one more minute.|almost|hard/quick/later|almost = neredeyse.
We go swimming ___.|twice a week|a week twice/twice in week/two week|Sıklık ifadesi sonda.
She arrived ___ yesterday.|here|to here/in here at/at here|Yer zarfı edat almaz.
#goodwell
My mother cooks very ___.|well|good/goodly/best|Fiili well niteler.
This cake tastes ___.|good|well/goodly/better than|taste + sıfat.
He is a ___ swimmer.|good|well/goodly/best of|İsmi good niteler.
You did ___ in the exam.|well|good/goodness/nicely good|do well.
Your English is very ___.|good|well/goodly/better|be + good.
#prepositions
The museum is closed ___ Mondays.|on|in/at/to|on + gün.
We usually go on holiday ___ summer.|in|on/at/to|in + mevsim.
The film starts ___ half past seven.|at|in/on/to|at + saat.
There is a clock ___ the wall.|on|in/at/to|Yüzey: on.
He is waiting ___ the bus stop.|at|on/in/to|Nokta: at.
#preps2
The cat jumped ___ the table and ran away.|off|of/out/from to|off = üstünden aşağı.
We walked ___ the bridge to the other side.|across|between/into/among|across = karşıya.
The train went ___ a long tunnel.|through|along/on/across from|through = içinden.
She is married ___ a doctor.|to|with/by/from|married to.
What is the reason ___ the delay?|for|of/to/about|reason for.
#inonat
My birthday is ___ 5 May.|on|in/at/by the|on + tarih.
I never drink coffee ___ night.|at|in/on/by the|at night.
We met ___ the morning.|in|on/at/to|in the morning.
They live ___ the third floor.|on|in/at/to|on the third floor.
She is ___ hospital because she broke her leg.|in|on/into/to|in hospital = hasta olarak.
#tooenough
This bag is ___ heavy for me to carry.|too|enough/very much/such|too + sıfat + to.
Is there ___ milk for breakfast?|enough|too/too many/very|enough + isim.
She is clever ___ to solve it alone.|enough|too/very/so|sıfat + enough.
You are driving ___. Slow down!|too fast|fast enough/too much fast/enough fast|too + zarf.
There is ___ salt in this soup; I can’t eat it.|too much|too many/too/enough|too much + sayılamayan.
#defrel
The man ___ lives next door is a pilot.|who|which/whose/whom he|Kişi, özne: who.
This is the key ___ opens the back door.|which|who/whose/where|Nesne, özne: which.
I know a girl ___ father is an astronaut.|whose|who/which/who’s|İyelik: whose.
The cake ___ you made was wonderful.|that|who/whose/what|Nesne konumunda that ya da which.
Everything ___ he said was true.|that|what/which one/who|everything + that.
#nondefrel
My brother, ___ lives in Rome, is a chef.|who|that/which/whom|Virgüllü yapıda that olmaz.
Our car, ___ we bought last year, has broken down.|which|that/who/what|Virgüllü ek bilgi: which.
Mrs Aydın, ___ son is in my class, is a nurse.|whose|who/that/which|İyelik: whose.
We visited Bursa, ___ my father was born.|where|which/that/who|Yer: where.
He failed the exam, ___ surprised everyone.|which|what/that/who|Tüm cümleyi which karşılar.
#defining
The students ___ finished early went home.|who|which/whom/whose|Hangi öğrenciler? Virgülsüz.
My mother, ___ is a teacher, loves reading.|who|that/which/whose|Tek kişi: ek bilgi, that olmaz.
The phone ___ I want is too expensive.|that|who/what/whose|Belirten yapı: that olur.
Paris, ___ is the capital of France, is on the Seine.|which|that/who/where|Özel isim: virgül + which.
People ___ exercise often sleep better.|who|which/whom/whose|Kişi, özne.
#rel3
The chair on ___ you are sitting is very old.|which|that/who/where|Edattan sonra that gelmez.
The person to ___ I spoke was very helpful.|whom|who/that/which|Edat + whom.
I have three cousins, two of ___ live abroad.|whom|who/them/that|Niceleyici + of whom.
She has written ten books, most of ___ are for children.|which|them/that/whom|Nesne: of which.
This is the house in ___ I grew up.|which|that/where/whose|in which = where.
#reladv
That’s the café ___ we first met.|where|which/when/who|Yer: where.
I remember the day ___ we moved here.|when|where/which/who|Zaman: when.
Tell me the reason ___ you are late.|why|which/when/how|Neden: why.
Summer is the season ___ I feel best.|when|where/which/what|Zaman: when.
Is there a shop near here ___ I can buy stamps?|where|which/when/that it|Yer: where.
#reduction
The boy ___ the red cap is my cousin.|wearing|wears/worn/is wearing|who is wearing → wearing.
The bridge ___ in 1973 is still in use.|built|building/was built/which built|which was built → built.
People ___ in big cities often feel stressed.|living|live/lived in are/who living|who live → living.
She was the first person ___ the prize.|to win|winning it/won/win|the first + to V1.
The books ___ on the desk are mine.|lying|lie/laid are/which lying|which are lying → lying.
#advrel
The hotel ___ we stayed was near the beach.|where|which/when/that it|where = in which.
1923 is the year ___ the Republic was founded.|when|where/which/why|Zaman: when.
I don’t know the reason ___ she left.|why|which/where/how|Neden: why.
He came home late, ___ made his parents angry.|which|what/that/why|Tüm cümle: which.
The hotel ___ has a pool is more expensive.|which|where/when/why|Özne gerekiyor: which.
#cancould
I ___ swim when I was four.|could|can/was can/could to|Geçmiş yetenek: could.
___ you help me with this box, please?|Could|Are/Do/Must|Kibar rica: could.
She ___ speak three languages now.|can|can to/cans/is can|can + yalın fiil.
We ___ see the sea from our old house.|could|can/could to/coulds|Geçmişte algı: could.
He ___ play the piano, but he can play the guitar.|can’t|can/don’t can/isn’t can|Olumsuz: can’t.
#beable
I will ___ come tomorrow.|be able to|can/able to/be can|will + be able to.
She hasn’t ___ sleep all week.|been able to|be able to/could/been able|Present perfect: been able to.
The door was locked, but we ___ get out through the window.|were able to|could to/can/are able|Tek bir başarı: was/were able to.
I’d like to ___ cook well.|be able to|can/able/could|to + be able to.
He might not ___ finish today.|be able to|can/able to/could|might + be able to.
#ability
By the age of six, he ___ read well.|could|can/is able/could to|Geçmişte genel yetenek.
Nobody ___ answer the last question yesterday.|could|can/is able to/coulds|Geçmiş: could.
In the future, people will ___ live on Mars.|be able to|can/could/able to|will + be able to.
After a long search, they ___ find the child.|managed to|could to/can/managed|Zorlukla başarma: managed to.
A baby ___ walk when it is born.|can’t|couldn’t to/isn’t able/not can|Şimdiki yeteneksizlik.
#requests
Would you mind ___ the window?|opening|open/to open/opened|Would you mind + V-ing.
___ quiet, please. The baby is asleep.|Be|Are/Being/To be|Emir: yalın fiil.
___ open the door. It’s dangerous!|Don’t|Not/No/Doesn’t|Olumsuz emir: don’t.
Can you ___ me the salt, please?|pass|to pass/passing/passed|can + yalın fiil.
#permission
___ I borrow your pen, please?|May|Will/Would/Am|İzin isteme: may.
Would you like ___ us for dinner?|to join|join/joining/joined|would like + to V1.
___ I carry that bag for you?|Shall|Will/Do/Would|Teklif: shall I.
You ___ use my computer. I don’t need it.|can|can to/are can/must to|İzin verme: can.
Are we allowed ___ photos here?|to take|take/taking/took|allowed to + V1.
#musthave
You ___ wear a seat belt. It’s the law.|have to|has to/must to/having to|Kural: have to.
I ___ go to the dentist yesterday.|had to|must/have to/must to|Geçmiş zorunluluk: had to.
Does she ___ work on Saturdays?|have to|has to/must/had to|does + have to.
We ___ remember to buy bread.|must|must to/musts/are must|must + yalın fiil.
He ___ get up at five every day.|has to|have to/must to/having to|he + has to.
#mustnt
You ___ touch that wire. It’s dangerous.|mustn’t|don’t have to/needn’t/mustn’t to|Yasak: mustn’t.
You ___ come if you’re tired. It’s optional.|don’t have to|mustn’t/must/haven’t|Gerek yok: don’t have to.
Students ___ run in the corridors.|mustn’t|don’t have to/mustn’t to/needn’t to|Yasak.
Tomorrow is Sunday, so I ___ get up early.|don’t have to|mustn’t/must/not have to|Gerek yok.
She ___ pay; the museum is free.|doesn’t have to|mustn’t/hasn’t to/don’t have to|Gerek yok; she + doesn’t.
#needs
You ___ bring food; there will be plenty.|needn’t|needn’t to/mustn’t to/don’t need|needn’t + V1.
You ___ taken a taxi; I could have driven you.|needn’t have|didn’t need/needn’t/mustn’t|Yapıldı ama gereksizdi.
Do we ___ to book a table?|need|needs/needing/must|do + need to.
The plants need ___.|watering|water them/watered/to water|need + V-ing = edilgen anlam.
She ___ to finish this today.|needs|need/must/needing|she + needs to.
#obligation
Visitors ___ smoke inside the building.|mustn’t|don’t have to/needn’t/mustn’t to|Yasak.
You ___ finish it today; tomorrow is fine.|don’t have to|mustn’t/must/have not|Gerek yok.
When I was at school, we ___ wear a uniform.|had to|must/have to/must to|Geçmiş: had to.
All drivers ___ have a licence.|must|must to/needn’t/don’t have to|Zorunluluk.
Will I ___ wait long?|have to|must/has to/had to|will + have to.
#prohibition
You’re not ___ to park here.|allowed|allow/allowing/let|not allowed to.
You ___ use your phone during the exam.|can’t|don’t have to/needn’t/aren’t|Yasak: can’t.
Children under 12 ___ allowed to enter alone.|aren’t|don’t/can’t/mustn’t|be + not allowed.
Smoking is ___ on the plane.|forbidden|forbid/forbidding/not allow|is forbidden.
You ___ tell anyone. It’s a secret!|mustn’t|needn’t/don’t have to/mustn’t to|Yasak.
#should
You look tired. You ___ go to bed.|should|should to/shoulds/ought|Öneri: should + V1.
You ___ to apologise to her.|ought|should/had better/must|ought to + V1.
We’d ___ hurry, or we’ll miss the bus.|better|best/rather than/good|had better + V1.
You ___ eat so much sugar.|shouldn’t|should not to/don’t should/oughtn’t|shouldn’t + V1.
You had better ___ late again.|not be|not to be/don’t be/not being|had better not + V1.
#shouldhave
You ___ told me earlier. Now it’s too late.|should have|should/should had/must|Geçmişe eleştiri: should have + V3.
I shouldn’t have ___ so much. I feel sick.|eaten|ate/eat/eating|have + V3.
She should have ___ the instructions first.|read|reading/reads/to read|have + V3 (read).
They ___ have left without us. That was rude.|shouldn’t|mustn’t/needn’t to/don’t|Yapılması yanlıştı.
You ought to have ___ the police.|called|call/calling/calls|ought to have + V3.
#suggestion
Let’s ___ a film tonight.|watch|watching/to watch/watched|let’s + V1.
How about ___ a pizza?|ordering|order/to order/ordered|how about + V-ing.
Why don’t we ___ by train?|go|going/to go/went|why don’t we + V1.
___ we go for a walk?|Shall|Will/Would/Do|Öneri: shall we.
The bus ___ be here any minute now.|should|should to/shall to/ought|Beklenti: should.
#advice
If I ___ you, I would see a doctor.|were|am/be/will be|If I were you.
You shouldn’t have ___ at him.|shouted|shout/shouting/shouts|Geçmişe eleştiri: V3.
You’d better ___ your umbrella.|take|to take/taking/took|had better + V1.
Why don’t you ___ to your teacher?|talk|talking/to talk/talked|why don’t you + V1.
You could have ___ us that you’d be late!|told|tell/telling/tells|Sitem: could have + V3.
#possibility
Take a coat. It ___ be cold later.|might|might to/mights/is|Olasılık: might + V1.
She ___ be at home, but I’m not sure.|may|may to/mays/must to|Olasılık: may.
It is likely ___ this afternoon.|to rain|raining/rain/that rain|likely to + V1.
He may ___ know the answer.|not|don’t/doesn’t/isn’t|may not.
We might ___ late, so start without us.|be|are/being/to be|might + be.
#deducpres
The lights are on. They ___ be at home.|must|can’t/must to/mustn’t|Güçlü çıkarım: must be.
He ___ be hungry. He has just eaten.|can’t|must/mustn’t/can|Olanaksızlık: can’t be.
She isn’t answering. She ___ be busy.|might|might to/is/can’t to|Olasılık: might be.
You’ve walked 20 km. You ___ be tired!|must|can’t/must to/mustn’t|Güçlü çıkarım.
That ___ be Ali; he’s in Germany.|can’t|must/mustn’t to/can|Olanaksızlık.
#deducpast
The ground is wet. It ___ rained last night.|must have|must/can’t have/must had|Geçmiş çıkarım: must have + V3.
She can’t have ___ the exam; she studied so hard.|failed|fail/failing/fails|can’t have + V3.
He might have ___ the bus.|missed|miss/missing/misses|might have + V3.
They ___ have got lost; they know the area very well.|can’t|must/mustn’t to/can|Geçmişte olanaksız.
Someone must have ___ my bag. It’s gone!|taken|took/take/taking|must have + V3.
#deduction
It must be late. It ___ late when they arrived last night too.|must have been|must be/must being/must had been|Geçmiş: must have been.
He’s yawning. He must ___ tired.|be|have be/being/been|Şimdi: must be.
You ___ seen her yesterday. She was in Paris.|can’t have|can’t/mustn’t/can’t had|Geçmiş olanaksızlık.
They must ___ at the moment. I can hear music.|be dancing|have dance/dancing/be dance|Şu an süren: must be V-ing.
She may ___ left already.|have|has/had/be|may have + V3.
#criticism
You ___ be studying now, not playing.|should|should to/would to/ought|Şu anki eleştiri: should be V-ing.
You could have ___ yourself!|hurt|hurted/hurting/to hurt|could have + V3.
You might have ___ the door. It’s freezing!|closed|close/closing/closes|Sitem: might have + V3.
He shouldn’t be ___ so loudly at this hour.|talking|talk/talked/to talk|be + V-ing.
We could have ___ the match, but we were unlucky.|won|win/winning/wins|Gerçekleşmemiş olasılık.
#modalperfect
You needn’t have ___ me. I already knew.|told|tell/telling/tells|needn’t have + V3.
I would have ___ you if I had known.|helped|help/helping/helps|would have + V3.
He must have ___ in a hurry.|been|be/being/was|must have been.
She could have ___ a doctor, but she chose art.|become|became/becoming/becomes|could have + V3.
They should ___ by now.|have arrived|had arrived/arrived/have arrive|should have + V3.
#usedto
I ___ play football every day when I was ten.|used to|use to/am used to/used|Eski alışkanlık.
Did you ___ live in Izmir?|use to|used to/using to/uses to|did + use to.
She didn’t ___ like coffee, but now she does.|use to|used to/using/uses to|didn’t + use to.
Every summer, my grandpa ___ tell us stories.|would|will to/would to/used|Tekrarlanan eski eylem: would + V1.
There ___ be a cinema here.|used to|would to/use to/is used to|Eski durum: used to be.
#beusedto
I’m used to ___ early.|getting up|get up/got up/gets up|be used to + V-ing.
She is getting used to ___ alone.|living|live/lived/lives|get used to + V-ing.
We ___ to the cold weather. It’s fine for us.|are used|used/use/are using|be used to = alışkın olmak.
He wasn’t used to ___ on the left.|driving|drive/drove/drives|used to + V-ing.
You’ll soon ___ used to your new school.|get|getting/got/be get|will + get used to.
#prefer
I’d rather ___ at home tonight.|stay|to stay/staying/stayed|would rather + V1.
I prefer tea ___ coffee.|to|than/from/over than|prefer A to B.
I’d rather walk ___ take the bus.|than|to/from/or to|would rather … than.
I’d rather you ___ smoke here.|didn’t|don’t/won’t/not|would rather + özne + past.
She prefers ___ to running.|swimming|swim/to swim/swam|prefer V-ing to V-ing.
#habits
When we were kids, we ___ climb that tree.|used to|use to/are used to/were used|Eski alışkanlık.
I can’t sleep here. I’m not used to ___ noise.|so much|such many/so many/too many|used to + isim; noise sayılamaz.
Would you rather ___ out or stay in?|go|to go/going/went|would rather + V1.
Did there ___ be a park here?|use to|used to/using to/uses to|did + use to.
He’s used to ___ long hours.|working|work/worked/works|be used to + V-ing.
#havedone
I had my hair ___ yesterday.|cut|cutting/to cut/cutted|have + nesne + V3.
We’re having the house ___.|painted|paint/painting/to paint|have + nesne + V3.
Where did you ___ your car repaired?|have|had/has/having|did + have.
She got her phone ___ at the shop.|fixed|fix/fixing/to fix|get + nesne + V3.
You should have your eyes ___.|tested|test/testing/to test|have + nesne + V3.
#makelet
My parents ___ me stay up late on Fridays.|let|allow/get/permit|let + nesne + V1.
The teacher made us ___ the text again.|read|to read/reading/reads|make + nesne + V1.
I got my brother ___ me.|to help|help/helping/helped|get + kişi + to V1.
Don’t ___ me laugh!|make|do/let to/get|make + nesne + V1.
We were made ___ for an hour.|to wait|wait/waiting/waited|Edilgende make + to V1.
#causative
She ___ the mechanic check the brakes.|had|got/allowed/asked to|have + kişi + V1.
He got his son ___ the car.|to wash|wash/washing/washed|get + kişi + to V1.
I’ll have the letter ___ today.|sent|send/sending/to send|have + nesne + V3.
The sad film made everyone ___.|cry|to cry/crying/cried|make + kişi + V1.
We had our photo ___ by a professional.|taken|took/take/taking|have + nesne + V3.
#saidto
It is ___ that the castle is haunted.|said|say/saying/told|It is said that.
He is thought ___ in London now.|to live|live/living/that lives|is thought to + V1.
The thieves are believed ___ last night.|to have escaped|to escape/escaping/have escaped|Geçmiş: to have + V3.
She ___ to be the best surgeon in the city.|is said|says/is saying/said|is said to be.
It ___ that prices will rise.|is expected|expects/is expecting/expected is|It is expected that.
#coord
I was tired, ___ I went to bed early.|so|but/or/because of|Sonuç: so.
Would you like tea ___ coffee?|or|but/so/nor|Seçenek: or.
She doesn’t like meat, ___ does she eat fish.|nor|or/and/so|nor + devrik yapı.
The room is small ___ comfortable.|but|so/or/nor|Karşıtlık: but.
Hurry up, ___ you’ll miss the train.|or|so/but/nor|Uyarı: or.
#becauseof
We stayed at home ___ the rain.|because of|because/as/since|because of + isim.
___ it was late, we took a taxi.|As|Because of/Due to/So|as + cümle.
The flight was cancelled ___ bad weather.|due to|because/since/so|due to + isim.
She was happy ___ she had passed.|because|because of/due to/so that|because + cümle.
___ you’re here, let’s start.|Since|Because of/Due to/So|since = madem ki.
#sothat
It was ___ a good film that I watched it twice.|such|so/too/very|such a + sıfat + isim.
He was ___ tired that he fell asleep on the bus.|so|such/too/very|so + sıfat + that.
There were ___ many people that we couldn’t sit.|so|such/too/very|so many … that.
It was ___ cold weather that the lake froze.|such|so/too/such a|such + sıfat + sayılamayan.
She speaks ___ quickly that I can’t follow her.|so|such/too/very|so + zarf + that.
#transcause
It rained heavily; ___, the match was cancelled.|therefore|because/since/due to|Sonuç bildiren bağlayıcı.
He didn’t study. ___, he failed.|As a result|Because/Because of/Although|Sonuç.
The factory closed. ___, many people lost their jobs.|Consequently|Since/However/Due to|Sonuç.
___ the storm, the ferry was late.|As a result of|As a result/Therefore/Consequently|as a result of + isim.
Prices rose, ___ people bought less.|so|therefore of/because/due to|Sonuç bağlacı so.
#cause
The road was closed ___ an accident.|because of|because/so/therefore|because of + isim.
He was ill, ___ he didn’t come.|so|because/because of/due to|Neden, so sonuç.
___ she was the oldest, she looked after us.|Since|Because of/So/Therefore|Neden: since + cümle.
The noise was ___ loud that we left.|so|such/too/because|so + sıfat + that.
Sales fell; ___, the shop closed.|as a result|because/since/due to|Sonuç.
#place
Sit ___ you like.|wherever|whatever/whoever/whichever|Yer: wherever.
I’ll call you as soon as I ___ home.|get|will get/got/getting|Zaman cümlesinde will olmaz.
Don’t leave until I ___ back.|come|will come/came/coming|until + present.
___ you see him, give him this.|When|Until/While he/So|Zaman: when.
Put it ___ you found it.|where|when which/what/who|Yer: where.
#although
___ it was raining, we went out.|Although|Despite/However/Because of|although + cümle.
He bought the car ___ it was too expensive.|even though|despite/however/in spite of|even though + cümle.
The food was good. The service was slow, ___.|though|although/despite/even though|Cümle sonunda though.
___ she is only ten, she speaks four languages.|Although|Despite/In spite of/But|although + cümle.
I didn’t sleep well ___ I was very tired.|although|despite/in spite of/however|Karşıtlık.
#despite
___ the noise, the baby slept.|Despite|Although/Even though/However|despite + isim.
In spite of ___ ill, he went to work.|being|he was/be/was|in spite of + V-ing.
Despite ___ hard, she failed.|studying|she studied/study/to study|despite + V-ing.
We enjoyed the trip in spite ___ the rain.|of|to/for/from|in spite of.
___ the fact that he apologised, she left.|Despite|Although/However/Even|despite the fact that + cümle.
#concession
___ his age, he runs every day.|Despite|Although/However/Even though|despite + isim.
It was late. ___, nobody wanted to leave.|However|Although/Despite/Even though|Yeni cümle + virgül: however.
___ we were lost, we didn’t panic.|Although|Despite/However/In spite of|although + cümle.
The hotel was cheap; ___, it was clean.|nevertheless|although/despite/even though|Noktalı virgül + nevertheless.
She smiled in spite of ___ sad.|feeling|she felt/feel/felt|in spite of + V-ing.
#transcontrast
My sister is quiet, ___ I am talkative.|whereas|despite/however/nevertheless of|İki kişiyi karşılaştırma: whereas.
On the one hand it’s cheap; on the ___ hand, it’s far.|other|another/second/others|on the other hand.
The plan is risky. ___, we should try.|Nevertheless|Although/Whereas/Despite|Yine de.
Some people love winter, ___ others hate it.|while|despite/however of/in spite|Karşıtlık: while.
He isn’t lazy. ___, he works harder than anyone.|On the contrary|Although/Whereas/In spite of|Tam tersine.
#toinorder
I went to the shop ___ some milk.|to buy|for buy/buying/for buying|Amaç: to + V1.
She spoke quietly so as ___ the baby.|not to wake|to not waking/not wake/don’t wake|so as not to + V1.
We left early in order ___ the traffic.|to avoid|avoid/avoiding/for avoid|in order to + V1.
He is saving money ___ a bike.|for|to/so/so that|for + isim.
I opened the window ___ in some fresh air.|to let|for let/letting/so let|Amaç: to + V1.
#sothatpur
Write it down so that you ___ forget.|don’t|didn’t/not/aren’t|so that + present.
I gave him my number so that he ___ call me.|could|can to/calling/to|Geçmiş: so that + could.
She whispered ___ nobody would hear.|so that|in order to/so as to/for|so that + cümle.
Speak louder ___ everyone can hear you.|so that|in order to/to/for|so that + cümle.
They wore boots so that their feet ___ get wet.|wouldn’t|don’t/won’t to/not|Geçmiş: wouldn’t.
#purpose
He took a map ___ he wouldn’t get lost.|so that|in order to/to/for|Cümle geliyor: so that.
I’m learning English ___ abroad.|to study|for study/so that study/studying|Yalın amaç: to + V1.
We hid the present ___ she wouldn’t see it.|so that|in order to/for/so as to|so that + cümle.
She got up early ___ be late.|in order not to|so that not/to not/for not|in order not to + V1.
This knife is for ___ bread.|cutting|cut/to cut/cuts|İşlev: for + V-ing.
#condition
You can go out ___ you finish your homework.|as long as|unless/in case/otherwise|Koşul: as long as.
Take an umbrella ___ it rains.|in case|unless/otherwise/as long as|Önlem: in case.
We won’t win ___ we train harder.|unless|if/in case/provided|unless = if not.
Leave now; ___, you’ll be late.|otherwise|unless/in case/provided that|Yoksa: otherwise.
I’ll lend it to you ___ you return it tomorrow.|provided that|unless/otherwise/in case of|Şartıyla.
#nominal
There are many sports, ___ tennis and rugby.|such as|for example of/as such/so as|Örnek: such as + isim.
Everyone came ___ Can.|except|unless/besides that/expect|Dışında: except.
The flat is cheap. ___, it’s near the station.|In addition|In contrast/Except/Instead of|Ekleme.
___ English, she speaks German.|Besides|Moreover/In addition/Also|besides + isim.
___ of complaining, do something.|Instead|Apart/Except/Rather|instead of + V-ing.
#advlinkers
He is rich; ___, he isn’t happy.|however|although/despite/whereas of|Karşıtlık.
The book is long. ___, it is very interesting.|Nevertheless|Although/Despite/Because|Yine de.
She missed the bus; ___, she was late.|consequently|because/although/since|Sonuç.
You should exercise. ___, you should eat well.|Moreover|However/Otherwise of/Although|Ekleme.
He didn’t apologise. ___, he laughed.|Instead|Instead of/Although/Because|Bunun yerine.
#reducedadv
While ___ home, I saw an accident.|walking|walked/I walking/walk|while I was walking → while walking.
Before ___ the house, turn off the lights.|leaving|leave/left/to leave|before + V-ing.
___ in simple English, the book is easy to read.|Written|Writing/Wrote/Write|Edilgen anlam: V3.
Since ___ to Izmir, he has been happier.|moving|moved/move/he moving|since + V-ing.
When ___ about it, she said nothing.|asked|to ask/ask/was asked|when she was asked → when asked.
#participles
___ tired, she went to bed early.|Feeling|Felt/Feel/To felt|Neden bildiren V-ing.
___ by the dog, the cat climbed a tree.|Chased|Chasing/Chase/Having chase|Edilgen: V3.
___ finished his work, he went home.|Having|Have/Had/Being|Önce olan: having + V3.
Not ___ what to say, I kept quiet.|knowing|known/know/to know|not + V-ing.
She sat by the window, ___ a book.|reading|read/reads/was reading|Eşzamanlı eylem.
#partypes
___ from space, the Earth looks blue.|Seen|Seeing/Saw/Having see|Edilgen: V3.
Having ___ the film, I didn’t want to see it again.|seen|saw/see/seeing|having + V3.
___ warned about the storm, they stayed at home.|Having been|Having/Been having/Have been|Edilgen önceki eylem.
The man ___ at the door is my uncle.|standing|stood/stand/is standing|Etken: V-ing.
The window ___ by the ball was expensive.|broken|breaking/broke/break|Edilgen: V3.
#advparticiple
___ the bill, we left the restaurant.|Having paid|Having pay/Paid/Have paid|Önce ödeme: having + V3.
___ no money, he walked home.|Having|Had/Have/Has|Neden: having.
All things ___, it was a good year.|considered|considering/consider/to consider|Kalıp: all things considered.
Weather ___, we’ll have a picnic.|permitting|permitted/permits/permit|Kalıp: weather permitting.
___ carefully, this machine will last for years.|Used|Using/Use/Having use|Edilgen koşul: V3.
#nounclause
I don’t know ___ she lives.|where|where does/that where/what|soru sözcüğü + özne + fiil.
___ he said made me angry.|What|That/Which/If|what = söylediği şey.
I wonder ___ they will come.|if|that/what/do|Evet/hayır sorusu: if.
Tell me what time ___.|it is|is it/it does/does it|Düz cümle sırası.
The fact ___ he lied hurt me.|that|what/which one/if|the fact that.
#everwords
___ calls, tell them I’m busy.|Whoever|Whatever/Wherever/However|Kim ararsa: whoever.
___ hard I try, I can’t open it.|However|Whatever/Whenever/Whoever|however + sıfat/zarf.
Come ___ you want; I’m always here.|whenever|whoever/whichever/whatever|Ne zaman: whenever.
Take ___ of the two you prefer.|whichever|whoever/however/whenever|Belli seçenek: whichever.
I’ll follow you ___ you go.|wherever|whoever/whatever/however|Nereye: wherever.
#subjunctive
The doctor suggested that he ___ more water.|drink|drinks/drank to/drinking|suggest that + V1.
It is important that everyone ___ on time.|be|is being/are/being|important that + be.
She insisted that we ___ for dinner.|stay|to stay/staying/stays|insist that + V1.
I recommend that she ___ a lawyer.|see|sees/seeing/to see|recommend that + V1.
They demanded that the shop ___ closed.|be|being/to be/been|demand that + be.
#reported
"I’m tired." → He said he ___ tired.|was|is being/has/were being|am → was.
"I’ll call you." → She said she ___ call me.|would|will to/shall/would to|will → would.
"I have finished." → He said he ___ finished.|had|has had/have/was|have → had.
"We live here." → They said they lived ___.|there|here/that/where|here → there.
She ___ me that she was busy.|told|said/spoke/talked|tell + kişi.
#repchanges
"I’ll come tomorrow." → He said he would come ___.|the next day|tomorrow/yesterday/last day|tomorrow → the next day.
"I saw her yesterday." → She said she had seen her ___.|the day before|yesterday/the next day/tomorrow|yesterday → the day before.
"I must go." → He said he ___ go.|had to|must to/has to be/having to|must → had to.
"I can help." → She said she ___ help.|could|can to/could to/is able|can → could.
"This is my bag." → He said that was ___ bag.|his|my/him/your|my → his.
#reportverbs
He offered ___ me with my bags.|to help|helping/help/that help|offer + to V1.
She admitted ___ the window.|breaking|to break/break/broke|admit + V-ing.
They advised us ___ alone.|not to go|to not going/don’t go/not go|advise + kişi + (not) to V1.
He apologised ___ being late.|for|about to/of/to|apologise for + V-ing.
She accused him ___ lying.|of|for/about/with|accuse somebody of.
#repso
"Is it going to rain?" "I hope ___."|not|no/don’t/not so|hope not.
"Will she win?" "I think ___."|so|yes/it/that so|think so.
"Is he coming?" "I’m afraid ___."|not|no/don’t/not so|afraid not.
"Is the shop open?" "I don’t think ___."|so|not/it/yes|don’t think so.
"Do you need help?" "No, but if ___, I’ll call you."|so|yes/it/not so|if so = öyleyse.
#zerocond
If you heat ice, it ___.|melts|will melted/melt/would melt|Genel gerçek: present, present.
Plants die if they ___ water.|don’t get|won’t get/didn’t get/not get|If + present.
If I ___ too much coffee, I can’t sleep.|drink|will drink/drank/drinking|If + present.
Water boils if you ___ it to 100 °C.|heat|will heat/heated/heats|If + present.
When it ___, the streets get wet.|rains|will rain/rained/rain|Genel gerçek.
#firstcond
If it rains, we ___ at home.|will stay|stayed/would stayed/will staying|If + present, will.
If you ___ now, you’ll catch the bus.|leave|will leave/left/leaving|If + present.
I won’t go unless you ___ with me.|come|will come/don’t come/came|unless + present.
If she ___ hard, she’ll pass.|studies|will study/study/studied|she + studies.
What will you do if you ___ the exam?|fail|will fail/failed/failing|If + present.
#cond01
If you mix red and yellow, you ___ orange.|get|got/would get/getting|Genel gerçek: zero.
If I see her tomorrow, I ___ tell her.|will|would have/am/did|Gelecek olasılık: first.
Ice floats if you ___ it in water.|put|will put/puts/putting|Genel gerçek.
If we don’t hurry, we ___ late.|will be|are being/would been/were|Gelecek sonuç.
Babies cry if they ___ hungry.|are|will be/were being/be|Genel gerçek.
#secondcond
If I ___ rich, I would travel the world.|were|am/will be/would be|If + past; were.
What would you do if you ___ a ghost?|saw|see/will see/would see|If + past.
If he had more time, he ___ learn Spanish.|would|will/would have/did|would + V1.
I would help you if I ___ the answer.|knew|know/would know/known|If + past.
If we lived near the sea, we ___ swim every day.|could|can/will/could to|Varsayım: could.
#thirdcond
If you ___ me, I would have come.|had called|called me/have called/would call|If + past perfect.
If she had studied, she would have ___.|passed|pass/passing/passes|would have + V3.
We wouldn’t have got lost if we ___ a map.|had had|have had/had have/would have|If + past perfect: had had.
If it hadn’t rained, we ___ gone out.|would have|will have/would had/had|would have + V3.
I would have bought it if it ___ cheaper.|had been|has been/would be/have been|If + past perfect.
#cond23
If I ___ you, I’d accept the job. (now)|were|had been/am/would be|Şimdiki varsayım: second.
If they had left earlier, they ___ the train. (last night)|would have caught|would catch/will catch/had caught|Geçmiş: third.
If she ___ here now, she would know what to do.|were|had been/is/would be|Şimdi: second.
He would have won if he ___ so tired. (yesterday)|hadn’t been|weren’t being/isn’t/wouldn’t be|Geçmiş: third.
I would buy a boat if I ___ enough money. (now)|had|had had/have/would have|Şimdi: second.
#cond12
If it’s sunny tomorrow, we ___ to the beach.|will go|would gone/went/going|Gerçek olasılık: first.
If I had wings, I ___ fly.|would|will/am/did|Hayalî: second.
If you ___ that button, the alarm will ring.|press|pressed/will press/pressing|will var: If + present.
If dogs could talk, they ___ tell us a lot.|would|will/do/are|Hayalî: second.
She’ll be angry if you ___ late.|are|were/will be/be|will var: If + present.
#mixedcond
If I had slept well, I ___ so tired now.|wouldn’t be|won’t be/wouldn’t been/am not|Geçmiş neden, şimdiki sonuç.
If he ___ the bus, he would be here now.|hadn’t missed|didn’t missed/doesn’t miss/wouldn’t miss|If + past perfect.
___ I known, I would have told you.|Had|If/Have/Did|Devrik: Had I known.
___ you need help, call me.|Should|Would/Had/Were|Devrik: Should you need.
___ I you, I’d wait.|Were|Was/Am/Had|Devrik: Were I you.
#wish
I wish I ___ taller.|were|am/will be/would be|Şimdiki dilek: past.
I wish I ___ that yesterday.|hadn’t said|didn’t said/don’t say/haven’t said|Geçmiş pişmanlık: past perfect.
I wish it ___ stop raining.|would|will/did to/can|Rahatsızlık: would.
If only I ___ speak Japanese!|could|can/will/could to|Şimdiki dilek: could.
She wishes she ___ a sister.|had|has/have/would have had to|Şimdiki dilek: past.
#wishtypes
I wish you ___ make so much noise.|wouldn’t|won’t/don’t/not|Şikâyet: wouldn’t.
He wishes he ___ the match last night.|had watched|watches/has watched/would watch|Geçmiş: past perfect.
I wish today ___ Saturday.|were|is/will be/has been|Şimdi: past.
If only we ___ earlier! We missed it.|had left|left would/leave/have left|Geçmiş: past perfect.
I wish I ___ to do homework every day.|didn’t have|don’t have/haven’t/won’t have|Şimdi: past.
#cleft
It was my sister ___ found the keys.|who|which/what/whom|Kişi vurgusu.
What I ___ is a cup of tea.|need|needing/am need/needed to|What + özne + fiil.
It was yesterday ___ I met him.|that|which/what/who|Zaman vurgusu: that.
___ matters most is your health.|What|That/Which/It|What-cleft.
It ___ the noise that woke me up.|was|did/has/were|It was … that.
#inv-neg
Never ___ such a good meal.|have I eaten|I have eaten/I ate/have eaten I|never başta: devrik.
Rarely ___ late.|is she|she is/does she is/she does|rarely başta: devrik.
Not until midnight ___ home.|did he get|he got/he did get/got he|not until başta: devrik.
Under no circumstances ___ this door.|should you open|you should open/you open/should open you|Olumsuz ifade başta: devrik.
No sooner had we sat down ___ the bell rang.|than|when/that/then|no sooner … than.
#fronting
On the wall ___ an old clock.|hung|did hang/it hung/hanging|Yer ifadesi başta: fiil + özne.
So tired ___ that he fell asleep.|was he|he was/did he was/he did|so + sıfat başta: devrik.
Here ___ the bus!|comes|is come/does come/coming|Here comes + isim.
Only then ___ the truth.|did I learn|I learned/I did learn/learned I|only then başta: devrik.
Such ___ the storm that trees fell.|was|it was/did/were|such başta: devrik.
#demonst
___ shoes over there are nice.|Those|These/That/This|Uzak + çoğul: those.
Is ___ your pen here?|this|these/those/they|Yakın + tekil: this.
___ biscuits I’m eating are delicious.|These|This/That/It|Yakın + çoğul: these.
Look at ___ bird up in the sky!|that|this one/those/these|Uzak + tekil: that.
Hello, ___ is Ece speaking.|this|these/it’s/those|Telefonda: this is.
#indefinite
There is ___ at the door.|somebody|anybody/nobody not/everybody one|Olumlu cümle: somebody.
I didn’t buy ___.|anything|nothing/something not/none|Olumsuz: anything.
___ knows the answer. It’s a secret.|Nobody|Anybody/Somebody not/Nobody doesn’t|Olumsuz anlam: nobody.
Everybody ___ ready.|is|are/be/were being|everybody + tekil fiil.
Would you like ___ to drink?|something|nothing/anyone/somebody|Teklif: something.
#generic
___ should always tell the truth.|One|Ones/Any/Its|Genel kişi: one.
I like the red ones, but she likes the blue ___.|ones|one’s/one/them|Çoğul ismin yerine: ones.
___ say it will snow tomorrow.|They|He/One/It|Genel: they say.
My phone is old. I need a new ___.|one|ones/it/some|Tekil ismin yerine: one.
If you want to leave, you may do ___.|so|such/it so/that so|do so = öyle yapmak.
#other
I don’t like this shirt. Show me ___ one.|another|other/others/the others|another + tekil.
Some people like tea; ___ prefer coffee.|others|other/another/the other|others = diğer insanlar.
I have two cats. One is black and ___ is white.|the other|another/other/others|İkiden kalan: the other.
They looked at each ___ and laughed.|other|another/others/one|each other.
We need ___ ten minutes.|another|other/others/the others|another + sayı.
#ellipsis
"I love pizza." "___ do I."|So|Neither/Too/Also|Olumluya katılma: so do I.
"I can’t swim." "___ can I."|Neither|So/Either/Too|Olumsuza katılma: neither can I.
She doesn’t like fish, and I don’t ___.|either|neither/too/so|Olumsuz + either.
He has finished, but I ___.|haven’t|don’t/am not/hasn’t|Yardımcı fiil tekrar edilir.
"I’m hungry." "So ___ I."|am|do/have/is|am → so am I.
#subjobj
___ and my sister go to the same school.|She|Her/Hers/Him|Özne zamiri.
Can you help ___ with this?|us|we/our/ours|Nesne zamiri.
My parents love ___ very much.|me|I/my/myself|Nesne zamiri.
Between you and ___, he is wrong.|me|I/my/mine|Edattan sonra nesne zamiri.
___ is raining outside.|It|He/There/This|Hava: it.
#possess
Is this ___ coat or mine?|your|yours/you/you’re|İsimden önce: your.
Their house is big, but ___ is small.|ours|our/us/we|İsim yok: ours.
This is ___ bike. She bought it yesterday.|her|hers/she/his|İsimden önce: her.
The tree has lost ___ leaves.|its|it’s/their/it|its = onun.
That book is ___. Give it back to him.|his|him/he/he’s|İsim yok: his.
#reflexive
Be careful! You’ll cut ___.|yourself|you/your/yours|Özne ve nesne aynı.
The children enjoyed ___ at the party.|themselves|theirselves/them/their|enjoy oneself.
She lives by ___.|herself|her/hers/she|by herself = tek başına.
I made this cake ___.|myself|me/mine/my|Vurgu: kendim.
We introduced ___ to the new teacher.|ourselves|us/ourself/ours|we → ourselves.
#articles
My father is ___ engineer.|an|a/the a/some|Ünlü ses: an.
___ moon looks beautiful tonight.|The|A/An/Some|Tek olan: the.
She goes to school by ___.|bus|a bus/the bus/buses|by + araç, tanımlıksız.
I waited for half ___ hour.|an|a/the a/one of|hour ünlü sesle başlar.
He plays ___ guitar in a band.|the|a an/an/some of|Çalgı: the.
#theart
We had ___ at eight.|breakfast|the a breakfast/a breakfasts/an breakfast|Öğün adları tanımlıksız.
___ Black Sea is in the north.|The|A/An/Some|Denizler: the.
My sister is at ___ now. She is doing her homework.|home|the home/a home/homes|at home, tanımlıksız.
We sailed across ___ Atlantic Ocean.|the|a/an/some|Okyanuslar: the.
They live in ___ Netherlands.|the|a/an/some|Çoğul ülke adları: the.
#someany
There isn’t ___ bread left.|any|some/no/many|Olumsuz: any.
Can I have ___ water, please?|some|any of/many/a|Rica: some.
Have you got ___ brothers or sisters?|any|a/much/none|Soru: any.
There are ___ apples in the bag.|some|any/much/a|Olumlu: some.
He has ___ money. He can’t buy a ticket.|no|any/none/not|no + isim.
#manymuch
How ___ sugar do you want?|much|many/few/lots|Sayılamayan: much.
There are too ___ cars in the city.|many|much/lot/little|Sayılabilir: many.
She has ___ of friends.|a lot|a lots/many/much|a lot of.
How ___ people came?|many|much/lot/little|people çoğul: many.
We don’t have ___ time.|much|many/a few/lot|Sayılamayan: much.
#fewlittle
Hurry! We have very ___ time.|little|few/a few/many|Sayılamayan, az: little.
I have ___ friends here, so I’m not lonely.|a few|a little/few of/little|Birkaç: a few.
Add ___ salt; it needs some.|a little|a few/few/many|Biraz: a little.
___ people know this place. It’s a secret.|Few|Little/A little/Much|Az sayıda: few.
She speaks ___ French, enough for a holiday.|a little|a few/few/many|Biraz: a little.
#fewvsafew
The test was hard, so ___ students passed.|few|little/a little/much|Olumsuz anlam: few.
Don’t worry, there is ___ milk left.|a little|a few/few/many|Yeterince: a little.
I’ll be ready in ___ minutes.|a few|a little/little/much|Birkaç dakika.
There is ___ hope of finding him now.|little|few/a few/many|Neredeyse yok: little.
We stayed there for ___ days.|a few|a little/little/much|Birkaç gün.
#allboth
___ of my parents are teachers.|Both|All/Every/Each|İki kişi: both.
___ student has a locker.|Each|All/Both/Most of|each + tekil isim.
___ of the two answers is correct. Both are wrong.|Neither|Either/None/Both|İkisi de değil: neither.
I read the ___ book in one day.|whole|all/every/most|the whole + tekil isim.
___ of the cake was eaten; only a small piece was left.|Most|Every/Each/Both|Çoğu: most of.
#amounts
A large ___ of students were absent.|number|amount/deal/much|Sayılabilir: a large number of.
We have spent a great ___ of money.|deal|number/many/few|Sayılamayan: a great deal of.
Every seat ___ taken.|was|were/are/have|every + tekil fiil.
Half of the apples ___ bad.|are|is/was/be|half of + çoğul: çoğul fiil.
The number of tourists ___ rising.|is|are/were/be|the number of + tekil fiil.
#tags
You can drive, ___?|can’t you|can you/don’t you/couldn’t you|Olumlu cümle, olumsuz ek.
He hasn’t left, ___?|has he|hasn’t he/did he/is he|Olumsuz cümle, olumlu ek.
Let’s go, ___?|shall we|will we/don’t we/let we|Let’s → shall we.
I’m late, ___?|aren’t I|am I/amn’t I/don’t I|I’m → aren’t I.
Nobody called, ___?|did they|didn’t they/did he not/do they|nobody olumsuzdur.
#saytell
Don’t ___ lies.|tell|say/speak/talk|tell a lie.
What did he ___ to you?|say|tell/speak/talk|say to + kişi.
She ___ me a funny story.|told|said/spoke/talked|tell + kişi.
He didn’t ___ anything.|say|tell/speak/talk|say something/anything.
Can you ___ the difference between them?|tell|say/speak/talk|tell the difference.
#makedo
I need to ___ a phone call.|make|do/have/say|make a phone call.
Who ___ the shopping in your family?|does|makes/takes/has|do the shopping.
They ___ a lot of money last year.|made|did/took/had|make money.
Please ___ your best.|do|make/take/have|do your best.
We must ___ a decision today.|make|do/put/say|make a decision.
#sincefor
She has been ill ___ Monday.|since|for/ago/during|Başlangıç noktası: since.
We have known each other ___ years.|for|since/ago/from|Süre: for.
I haven’t eaten ___ this morning.|since|for/ago/yet|Başlangıç noktası.
They got married two years ___.|ago|since/for/before since|ago + past simple.
He has worked here ___ he left school.|since|for/ago/during|since + past simple.
#alreadyyet
Are you ___ here? I thought you’d left.|still|yet/already not/ago|Hâlâ: still.
She hasn’t called ___.|yet|already/still/just|Olumsuz sonda: yet.
I’ve ___ seen that film. Let’s choose another.|already|yet/still/ago|Çoktan: already.
The bus has ___ left. You missed it by a minute.|just|yet/still/ago|Az önce: just.
I ___ haven’t found my keys.|still|yet/already/just|haven’t’tan önce: still.
#thereis
There ___ a park near our house.|is|are/has/be|Tekil isim: there is.
There ___ three eggs in the fridge.|are|is/have/be|Çoğul isim: there are.
___ there a bank on this street?|Is|Are/Has/Does|Tekil soru: is there.
There ___ any chairs in the room.|aren’t|isn’t/don’t/haven’t|Çoğul olumsuz: there aren’t.
There ___ some milk in the glass.|is|are/have/be|Sayılamayan isim tekildir: there is.
How many students ___ in your class?|are there|there are/is there/have there|How many + çoğul + are there.
There ___ a big storm last night.|was|is being/were/had|Geçmiş, tekil: there was.
There ___ a pen and two books on the desk.|is|are being/have/be|İlk isim tekilse there is.
"Is there a lift?" "Yes, ___."|there is|there’s one it/it has/there are|Kısa cevap: Yes, there is.
There ___ many people at the concert yesterday.|were|was/are being/had|people çoğul, geçmiş: there were.
#plurals
I have two ___.|children|childs/childrens/child|child → children.
These ___ are very sharp.|knives|knifes/knife/knifeses|-fe → -ves.
There are three ___ at the bus stop.|women|womans/womens/woman|woman → women.
The dentist looked at my ___.|teeth|tooths/teeths/toothes|tooth → teeth.
She bought two ___ for the party.|dresses|dress/dresss/dressies|-s sonrası -es.
Many ___ visit Bandırma in summer.|families|familys/family/familyes|Ünsüz + y → -ies.
Can you give me some ___?|advice|advices/an advice/advise|advice sayılamaz.
The news ___ very good today.|is|are/were being/have|news tekil fiil alır.
I need a new pair of ___.|trousers|trouser/trouserses/a trouser|trousers hep çoğuldur.
We saw some ___ on the farm.|sheep|sheeps/sheepes/sheepies|sheep çoğulda değişmez.
#qwords
"___ is your birthday?" "In May."|When|Where/Who/Which|Zaman: when.
"___ do you go to school?" "By bus."|How|What/Who/Where|Yol, araç: how.
"___ bag is this?" "It’s Ada’s."|Whose|Who/Who’s/Whom|İyelik: whose.
Who ___ the window yesterday?|broke|did break/did broke/breaks|Özne sorusu: did kullanılmaz.
Who ___ to the party?|did you invite|you invited/invited you to/did you invited|Nesne sorusu: did + özne + V1.
"___ are you crying?" "Because I’m sad."|Why|How/What/When|Neden: why.
"How ___ is the film?" "Two hours."|long|much/many/often|Süre: how long.
"How ___ do you visit her?" "Once a week."|often|long/much/far|Sıklık: how often.
What ___ to you last night?|happened|did happen/did happened/happens|Özne sorusu: what happened.
"___ one do you want, the red or the blue?"|Which|Who/Where/Whose is|Sınırlı seçenek: which.
#havegot
She ___ got a new bike.|has|have/is/does|she + has got.
___ you got any brothers?|Have|Do/Has/Are|Soru: have you got.
We ___ got a garden.|haven’t|don’t/hasn’t/aren’t|Olumsuz: haven’t got.
He has ___ blue eyes.|got|get/getting/have|has got.
"Have you got a pen?" "Yes, I ___."|have|got/do/am|Kısa cevap: Yes, I have.
My parents ___ got two cars.|have|has/are/do|parents çoğul: have got.
Our school ___ got a swimming pool.|hasn’t|haven’t/doesn’t/isn’t|Tekil olumsuz: hasn’t got.
Has your sister ___ a phone?|got|get/gets/having|has + got.
"Has he got a cat?" "No, he ___."|hasn’t|haven’t/doesn’t/isn’t|Kısa cevap: No, he hasn’t.
I ___ got a headache today.|have|am/has/do|I + have got.
`;
const T={};let k='';
for(const l of RAW.trim().split('\n')){if(l[0]==='#'){k=l.slice(1);T[k]=T[k]||[];continue;}const [s,a,w,why]=l.split('|');T[k].push({s,a,w:w.split('/'),why});}
const cap=s=>s.replace(/^([“"]?)(\p{Ll})/u,(m,q,c)=>q+c.toUpperCase());
const start=a=>a.split(' ').length>1||a.length<3?'':' · starts with “'+a[0]+'”';
const tr_=x=>'“'+x.replace(/"([^"]*)"/g,'‘$1’')+'”';
/* Bir cümlenin bütün soru biçimleri */
function tasks(it,n){
 const fill=x=>cap(it.s.replace('___',x)),right=fill(it.a),why=it.why,rot=(l,i)=>l.slice(i%l.length).concat(l.slice(0,i%l.length)),mc=(q,o,ok)=>['mc',q,o,o.indexOf(ok),why],out=[];
 out.push(mc(it.s,rot([it.a,...it.w],n),it.a),mc('Which sentence is correct?\n('+tr_(it.s)+')',rot([it.a,...it.w].map(fill),n+1),right));
 if(it.a.split(' ').length<=4)out.push(['gap',it.s+'\n(Type the missing word/s'+start(it.a)+')',[it.a],why]);
 out.push(['mc','True or false? This sentence is correct:\n'+tr_(right)+'',['True','False'],0,'✔ '+right+' · '+why]);
 it.w.forEach((w,i)=>{if(i<2)out.push(['mc','True or false? This sentence is correct:\n'+tr_(fill(w))+'',['True','False'],1,'✔ '+right+' · '+why]);
  out.push(['gap','Find the mistake and write the correct word/s:\n'+tr_(fill(w))+'\n('+w+' → ?'+start(it.a)+')',[it.a],why]);});
 return out;
}
/* Eksik temel konular: [ünite, hangi konudan sonra, konu] */
const BASICS=[["u12","aan",{"id":"thereis","title":"There is & There are","tr":"Var / yok","lv":"A1","rules":["Bir şeyin <b>var olduğunu</b> söylerken <b>there is / there are</b> kullanılır.","<b>There is</b> + tekil ya da sayılamayan isim: <i>There is a cat. There is some water.</i>","<b>There are</b> + çoğul isim: <i>There are two cats.</i>","Geçmişte <b>there was / there were</b>. Soruda be başa gelir: <i>Is there…? Are there…?</i>"],"form":[["Positive","There is/are + noun + place","There is a book on the desk."],["Negative","There isn't/aren't + noun","There aren't any shops here."],["Question","Is/Are there + noun?","Are there any questions?"]],"ex":[["There is a letter for you.","Sana bir mektup var."],["There aren't any buses after midnight.","Gece yarısından sonra otobüs yok."],["Is there a pharmacy near here?","Yakında eczane var mı?"]],"mist":[["There are a problem.","There is a problem."],["It has a park near my house.","There is a park near my house."],["In my room has two beds.","There are two beds in my room."]],"tip":"Türkçedeki 'var' için have değil there is / there are düşün.","kw":"there is, there are, there was, there were","q":[["mc","___ a good film on TV tonight.",["There is","There are","It has"],0,"Tekil: there is."],["gap","There ___ two windows in the kitchen. (var)",["are"],"Çoğul: there are."],["mc","___ any sugar in this tea?",["Are there","Is there","Has there"],1,"Sayılamayan: is there."],["mc","There ___ a cinema here ten years ago.",["is","were","was"],2,"Geçmiş tekil: there was."],["gap","There ___ any tickets left; they are all sold. (yok)",["aren't","are not"],"Çoğul olumsuz."]]}],["u12","thereis",{"id":"plurals","title":"Plural, countable & uncountable nouns","tr":"Çoğul isimler, sayılabilen ve sayılamayan isimler","lv":"A1","rules":["Çoğu isim <b>-s</b> alır: <i>book → books</i>. <b>-s, -sh, -ch, -x</b> sonrası <b>-es</b>: <i>box → boxes</i>.","Ünsüz + y → <b>-ies</b>: <i>city → cities</i>. -f/-fe → <b>-ves</b>: <i>leaf → leaves</i>.","Düzensizler: <i>man → men, foot → feet, mouse → mice, person → people</i>.","Sayılamayan isimler çoğul olmaz ve a/an almaz: <i>water, advice, information, furniture, homework</i>. Miktar için <i>a piece of advice</i> denir."],"form":[["Regular","noun + -s / -es / -ies / -ves","two boxes, three cities, four leaves"],["Irregular","değişen biçim","one mouse, two mice"],["Uncountable","no plural, no a/an","some information"]],"ex":[["There are two mice in the garage.","Garajda iki fare var."],["The information is useful.","Bilgi yararlı."],["I bought two loaves of bread.","İki somun ekmek aldım."]],"mist":[["I have many homeworks.","I have a lot of homework."],["Two childs are playing.","Two children are playing."],["She gave me an advice.","She gave me some advice."]],"tip":"Türkçede 'bilgiler, tavsiyeler' deriz; İngilizcede information ve advice hep tekildir.","kw":"-s, -es, -ies, -ves, irregular plurals, uncountable nouns","q":[["mc","How many ___ are there in the box?",["mouse","mice","mouses"],1,"mouse → mice."],["gap","My ___ hurt after the long walk. (foot)",["feet"],"foot → feet."],["mc","The furniture ___ old.",["are","is","have"],1,"furniture sayılamaz: tekil fiil."],["mc","I need two ___ of paper.",["piece","pieces","papers"],1,"Sayılamayanı pieces ile sayarız."],["gap","Three ___ are waiting outside. (man)",["men"],"man → men."]]}],["u1","stative",{"id":"qwords","title":"Question words & subject questions","tr":"Soru sözcükleri; özne ve nesne soruları","lv":"A2","rules":["<b>Who</b> kişi, <b>what</b> şey, <b>where</b> yer, <b>when</b> zaman, <b>why</b> neden, <b>how</b> nasıl, <b>whose</b> kimin, <b>which</b> hangisi.","<b>How</b> + sıfat/zarf: <i>how old, how far, how often, how long, how much, how many</i>.","<b>Nesne sorusu</b>: soru sözcüğü + yardımcı fiil + özne + V1: <i>Who did you see?</i>","<b>Özne sorusu</b>: cevap öznenin kendisiyse do/does/did kullanılmaz: <i>Who saw you?</i>"],"form":[["Object question","Wh- + do/does/did + subject + V1","What did she say?"],["Subject question","Who/What + verb","Who called you?"]],"ex":[["Who lives next door?","Yanda kim oturuyor?"],["Who do you live with?","Kiminle yaşıyorsun?"],["How far is the station?","İstasyon ne kadar uzakta?"]],"mist":[["Who did call you?","Who called you?"],["What means this word?","What does this word mean?"],["How you go to school?","How do you go to school?"]],"tip":"Cevap cümlenin öznesiyse did gerekmez: Who won? Ada won.","kw":"who, what, where, when, why, how, which, whose","q":[["mc","Who ___ this picture?",["did paint","painted","did painted"],1,"Özne sorusu: did yok."],["mc","What ___ this word mean?",["does","is","do"],0,"Nesne sorusu: does."],["gap","How ___ is it to Bursa? About 100 km.",["far"],"Uzaklık: how far."],["mc","___ of these two jackets is yours?",["What","Who","Which"],2,"Sınırlı seçenek: which."],["gap","___ phone is ringing? Mine or yours?",["Whose"],"İyelik: whose."]]}],["u1","ps",{"id":"havegot","title":"have got & has got","tr":"Sahip olmak: have got","lv":"A1","rules":["<b>have got / has got</b> sahiplik bildirir; <i>I have got a dog = I have a dog</i>.","Olumsuz: <b>haven't got / hasn't got</b>. Soru: <b>Have you got…? Has she got…?</b>","Kısa cevapta got kullanılmaz: <i>Yes, I have. No, she hasn't.</i>","Have got yalnız şimdiki zamandadır; geçmişte <b>had</b> kullanılır."],"form":[["Positive","S + have/has got + noun","He's got a car."],["Negative","S + haven't/hasn't got + noun","I haven't got any money."],["Question","Have/Has + S + got + noun?","Have they got a garden?"]],"ex":[["I've got two sisters.","İki kız kardeşim var."],["She hasn't got a passport.","Pasaportu yok."],["Have you got a minute?","Bir dakikan var mı?"]],"mist":[["Do you have got a pen?","Have you got a pen?"],["She has got not a car.","She hasn't got a car."],["I had got a cold last week.","I had a cold last week."]],"tip":"have got sorusunda do/does kullanma; have sorusunda kullan: Do you have…? = Have you got…?","kw":"have got, has got, haven't got, hasn't got","q":[["mc","My brother ___ a motorbike.",["have got","has got","is got"],1,"he → has got."],["mc","___ your parents got a car?",["Do","Has","Have"],2,"parents çoğul: have."],["gap","I haven't ___ any time today.",["got"],"haven't got."],["mc","Have you got a ticket? — No, I ___.",["haven't","don't","haven't got it"],0,"Kısa cevap: haven't."],["gap","Last year we ___ a small flat. (sahiptik)",["had"],"Geçmişte had."]]}]];
function attach(units){for(const [uid,after,t] of BASICS){const u=units.find(x=>x.id===uid);if(!u||u.topics.some(x=>x.id===t.id))continue;const i=u.topics.findIndex(x=>x.id===after);u.topics.splice(i<0?u.topics.length:i+1,0,t);}}
return {attach,topics:T,make:id=>(T[id]||[]).flatMap(tasks)};
});
