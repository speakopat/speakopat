/* ELT danışmanının bilgi bankası. Metinler özgündür.
   ACT: # kimlik|İngilizce ad|Türkçe ad|beceriler|düzey aralığı|dakika|etiketler   E adım > adım   T adım > adım   X örnek (İngilizce)
        beceriler: speaking listening reading writing vocabulary grammar pronunciation
        etiketler: warmup exit shy big noprep move quiet kids pairs online exam
   ELT: # kimlik|İngilizce başlık|Türkçe başlık|arama sözcükleri   E paragraf > madde > madde   T paragraf > madde > madde */
(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKADVDATA=a;})(typeof window!=='undefined'?window:null,function(){
const ACT=String.raw`
# twotruths|Two truths and a lie|İki doğru bir yalan|speaking,grammar|A2-C1|10|warmup,noprep,pairs
E Write three sentences about yourself; one is false. > Students ask you questions and guess the lie. > In groups of four, students do the same with their own sentences.
T Kendinle ilgili üç cümle yaz, biri yalan olsun. > Öğrenciler soru sorup yalanı bulur. > Dörtlü gruplarda herkes kendi cümleleriyle oynar.
X I have been to three countries. I can play the drums. I don't like chocolate.
# lineup|Silent line-up|Sessiz sıra|speaking,vocabulary|A1-B1|7|warmup,noprep,move,shy,big
E Students stand in a line by birthday, without speaking; they may only use gestures. > When the line is ready, each student says one sentence to check it. > Repeat with height, bedtime or alphabetical order.
T Öğrenciler konuşmadan, yalnız el işaretiyle doğum gününe göre sıralanır. > Sıra bitince herkes bir cümle söyler ve sıra denetlenir. > Boy, yatma saati ya da alfabe sırasıyla yinelenir.
X My birthday is on the 5th of May.
# thinkpair|Think – pair – share|Düşün, eşleş, paylaş|speaking|A1-C2|8|warmup,noprep,shy,big,pairs
E Write one question on the board and give one silent minute to make notes. > Pairs compare their notes for three minutes. > Ask a few students to report what their partner said, not what they said.
T Tahtaya bir soru yaz ve not almak için bir dakika sessizlik ver. > İkililer üç dakika notlarını karşılaştırır. > Birkaç öğrenci kendi söylediğini değil, arkadaşının söylediğini aktarır.
X What makes a good friend?
# chatcircle|Two circles|İç içe iki çember|speaking|A2-C1|12|move,big,noprep,pairs
E Half of the class makes an inner circle, the other half an outer circle, face to face. > Give a question; pairs talk for one minute. > The outer circle moves one step to the right and a new question starts.
T Sınıfın yarısı iç, yarısı dış çember olur ve yüz yüze durur. > Bir soru ver; ikililer bir dakika konuşur. > Dış çember bir adım sağa kayar, yeni soru başlar.
X What did you do last weekend? What would you change about our school?
# onesentence|One-sentence chain|Tek cümle zinciri|speaking,grammar|A1-B1|8|warmup,noprep,shy,kids
E Give a sentence starter that uses today's grammar. > Each student repeats the last sentence in the third person and adds one of their own. > After five students, start again with a new starter.
T Günün konusunu içeren bir cümle başı ver. > Her öğrenci önceki cümleyi üçüncü kişiyle yineler ve kendi cümlesini ekler. > Beş öğrenciden sonra yeni bir başlangıçla sürdür.
X Ada gets up at seven. I get up at half past seven.
# infogap|Information gap|Bilgi boşluğu|speaking,grammar|A2-B2|15|pairs,big
E Prepare two versions of the same table; each has different empty boxes. > Pairs sit back to back and ask questions to complete their own table. > They compare the two tables at the end.
T Aynı tablonun iki sürümünü hazırla; boş kutular farklı olsun. > İkililer sırt sırta oturur ve soru sorarak kendi tablosunu doldurur. > Sonunda iki tabloyu karşılaştırırlar.
X What time does the museum open? How much is a ticket?
# roleplay|Role cards|Rol kartları|speaking|A2-C1|15|pairs
E Give each student a card with a role and a secret problem. > Pairs plan for two minutes, then act for three. > They change roles and try to solve the problem in a new way.
T Her öğrenciye rolünü ve gizli bir sorunu yazan kart ver. > İkililer iki dakika hazırlanır, üç dakika canlandırır. > Rolleri değiştirip sorunu başka bir yolla çözerler.
X A: You bought a phone yesterday and it doesn't work. B: You are the shop assistant; you can't give money back.
# opinionline|Opinion line|Görüş çizgisi|speaking|A2-C1|12|move,noprep,big
E One wall is "I agree", the other is "I disagree". Read a statement. > Students stand where their opinion is and explain it to the nearest person. > Ask one person from each end to try to change the other's mind.
T Bir duvar "katılıyorum", öteki "katılmıyorum" olsun. Bir cümle oku. > Öğrenciler görüşüne göre bir yerde durur ve yanındakine nedenini söyler. > İki uçtan birer kişi ötekini ikna etmeye çalışır.
X Homework helps students learn better.
# balloon|Balloon debate|Balon tartışması|speaking|B1-C1|20|
E Five famous jobs or people are in a falling balloon; only two can stay. > Each student speaks for one minute to stay in the balloon. > The class asks one question each and then votes.
T Beş meslek ya da ünlü kişi düşen bir balondadır; yalnız ikisi kalabilir. > Her öğrenci balonda kalmak için bir dakika konuşur. > Sınıf birer soru sorar, sonra oylama yapar.
X You need me because without farmers nobody can eat.
# picturestory|Picture story in six frames|Altı karede öykü|writing,speaking|A2-B2|25|quiet,pairs
E Pairs draw six quick frames with stick people: place, person, problem, two tries, ending. > They write one or two sentences under each frame. > Pairs swap papers and tell the other story aloud.
T İkililer çöp adamlarla altı kare çizer: yer, kişi, sorun, iki deneme, son. > Her karenin altına bir iki cümle yazarlar. > Kâğıtlar değişir; herkes öteki öyküyü sesli anlatır.
X One rainy morning, Can was waiting for the bus when he heard a strange noise.
# runningdict|Running dictation|Koşan dikte|reading,writing,listening,speaking|A1-B2|15|move,kids,big
E Put a short text on the wall outside the desks. > In pairs, the runner reads, remembers and tells; the writer writes. They change roles halfway. > Pairs check their text with the original and count the mistakes.
T Kısa bir metni duvara as. > İkilide koşan okur, aklında tutar ve söyler; yazan yazar. Yarıda rol değişir. > Metni aslıyla karşılaştırıp hataları sayarlar.
X Use six to eight sentences with grammar your students already know.
# dictogloss|Dictogloss|Metni yeniden kurma|listening,writing,grammar|A2-C1|20|quiet,pairs
E Read a short text twice at normal speed; students only listen, then note key words. > In groups of three, they rebuild the text from their notes. > Compare the versions with the original and discuss the grammar differences.
T Kısa bir metni iki kez doğal hızla oku; önce yalnız dinler, sonra anahtar sözcük not alırlar. > Üçlü gruplar notlardan metni yeniden kurar. > Sürümler asıl metinle karşılaştırılır, dil bilgisi farkları konuşulur.
X Last night, while I was cooking, the lights suddenly went out.
# jigsaw|Jigsaw reading|Parçalı okuma|reading,speaking|A2-C1|25|big
E Cut a text into four parts; each group reads one part and becomes the expert. > Make new groups with one expert from each part. > Experts explain their part and the group answers questions about the whole text.
T Metni dört parçaya böl; her grup bir parçanın uzmanı olur. > Her parçadan bir uzmanın olduğu yeni gruplar kur. > Uzmanlar anlatır, grup bütün metinle ilgili soruları yanıtlar.
X Good for a text about four cities, four animals or four inventions.
# speedread|Three-speed reading|Üç hızda okuma|reading|A2-C1|15|quiet,exam,noprep
E Students read for one minute and mark where they stopped. > They start again from the beginning, twice, with one minute each time. > They compare the three marks and answer two questions about the main idea.
T Öğrenciler bir dakika okur ve kaldığı yeri işaretler. > Baştan başlayarak iki kez daha birer dakika okurlar. > Üç işareti karşılaştırıp ana fikirle ilgili iki soruyu yanıtlarlar.
X What is the text mainly about? Who would read it?
# headlines|Match the headline|Başlığı bul|reading|A2-C1|12|exam,pairs
E Give four short paragraphs and six headlines. > Students underline the words that prove their choice. > Pairs explain why the two extra headlines are wrong.
T Dört kısa paragraf ve altı başlık ver. > Öğrenciler seçimini kanıtlayan sözcüklerin altını çizer. > İkililer fazladan iki başlığın neden yanlış olduğunu açıklar.
X The headline "A long wait" fits paragraph B because of the words "for three hours".
# liarreader|Spot the changes|Değişen yerleri bul|reading,listening|A1-B2|10|noprep,kids,big
E Students have read a text. Now read it aloud with ten small changes. > They put up a hand or knock when they hear a change and correct it. > In pairs, one student does the same with another paragraph.
T Öğrencilerin okuduğu metni bu kez on küçük değişiklikle sesli oku. > Değişikliği duyan elini kaldırır ve düzeltir. > İkililerde bir öğrenci aynı şeyi başka bir paragrafla yapar.
X Original: "She has two brothers." You say: "She has three brothers."
# beforewhile|Predict, check, react|Tahmin et, denetle, tepki ver|reading|A2-C1|20|exam
E Show only the title and the picture; students write three guesses. > They read quickly to check the guesses, then slowly for details. > They write one sentence: what surprised them most.
T Yalnız başlığı ve görseli göster; öğrenciler üç tahmin yazar. > Tahminleri denetlemek için hızlı, ayrıntı için yavaş okurlar. > En çok neye şaşırdıklarını bir cümleyle yazarlar.
X I think the text is about a boy who lives on a boat.
# storydice|Four-word story|Dört sözcükten öykü|writing,vocabulary|A2-B2|15|quiet,noprep,pairs
E Write four unconnected words on the board. > Students write a short story that uses all of them in ten minutes. > In groups, they read their stories and choose the most surprising ending.
T Tahtaya birbiriyle ilgisiz dört sözcük yaz. > Öğrenciler on dakikada hepsini kullanan kısa bir öykü yazar. > Gruplarda öyküler okunur, en şaşırtıcı son seçilir.
X umbrella, piano, midnight, sandwich
# expand|Grow the sentence|Cümleyi büyüt|writing,grammar|A1-B2|8|noprep,quiet,big
E Write a two-word sentence on the board. > Each pair adds one piece of information: who, where, when, why or how. > The class compares the longest correct sentences.
T Tahtaya iki sözcüklük bir cümle yaz. > Her ikili bir bilgi ekler: kim, nerede, ne zaman, neden, nasıl. > Sınıf en uzun doğru cümleleri karşılaştırır.
X Birds sang. → On Sunday morning, two small birds sang loudly outside my window because it was sunny.
# peeredit|Two stars and a wish|İki yıldız bir dilek|writing|A2-C2|15|quiet,pairs
E Students swap paragraphs. > They write two things that work well and one thing to improve, with an example. > The writer changes at least one sentence and shows it to the partner.
T Öğrenciler paragraflarını değiştirir. > İki iyi yönü ve geliştirilecek bir yönü örnekle yazarlar. > Yazar en az bir cümleyi değiştirir ve arkadaşına gösterir.
X ★ Your first sentence is clear. ★ Good linking words. ☆ Add an example after "healthy food".
# modeltext|Model, map, write|Örnek, plan, yazma|writing|A2-C1|30|quiet,exam
E Students read a short model and label its parts: topic sentence, reasons, example, ending. > They make a plan with the same parts for a new topic. > They write for twelve minutes and tick the parts in their own text.
T Öğrenciler kısa bir örneği okuyup bölümlerini adlandırır: konu cümlesi, nedenler, örnek, bitiş. > Aynı bölümlerle yeni bir konu için plan yapar. > On iki dakika yazıp kendi metninde bölümleri işaretler.
X Model topic: "Why I love my town". New topic: "Why everyone needs a hobby".
# postcard|Mystery postcard|Gizemli kartpostal|writing,reading|A2-B1|20|quiet,kids
E Students write a postcard from a secret place without naming it. > Put the cards on the walls; everyone reads and writes a guess under each. > Writers tell the answer and the class chooses the best clue.
T Öğrenciler gizli bir yerden, adını söylemeden kartpostal yazar. > Kartlar duvara asılır; herkes okuyup altına tahminini yazar. > Yazanlar cevabı açıklar, sınıf en iyi ipucunu seçer.
X It is very cold here and I can see white bears from my window.
# wordmap|Word map race|Sözcük haritası yarışı|vocabulary|A1-B2|8|warmup,noprep,big
E Write a topic word in a circle on the board. > Groups have three minutes to add words in branches: things, actions, feelings, places. > Groups get a point for each word that no other group has.
T Konu sözcüğünü tahtada bir daireye yaz. > Gruplar üç dakikada dallara sözcük ekler: nesneler, eylemler, duygular, yerler. > Başka grupta olmayan her sözcük bir puandır.
X holiday → things: suitcase, map; actions: pack, book; feelings: excited; places: airport
# describedraw|Describe and draw|Anlat, çiz|vocabulary,speaking,listening|A1-B2|12|pairs,kids
E One student has a simple picture; the partner has an empty page. > The first student describes, the second draws and may ask questions. > They compare, then change roles with a new picture.
T Bir öğrencide basit bir resim, ötekinde boş kâğıt vardır. > Birincisi anlatır, ikincisi çizer ve soru sorabilir. > Karşılaştırıp yeni bir resimle rol değiştirirler.
X There is a small house on the left. In front of it there are two trees.
# hotseat|Back to the board|Tahtaya sırtı dönük|vocabulary,speaking|A2-C1|10|big,noprep,exit
E One student from each team sits with their back to the board. > Write a word; the team explains it without saying the word or its family. > The first correct answer gets a point; change players each round.
T Her takımdan biri sırtı tahtaya dönük oturur. > Bir sözcük yaz; takım sözcüğü ve akrabalarını söylemeden anlatır. > İlk doğru bilen puan alır; her turda oyuncu değişir.
X You use it when it rains. (umbrella)
# vocabbox|Vocabulary box|Sözcük kutusu|vocabulary|A1-C2|5|warmup,noprep,big
E Keep a box with cards: word on one side, example with a gap on the other. > Start each lesson with five random cards. > When the class knows a word three times, move it to the "strong words" box.
T Bir kutuda kartlar tut: bir yüzünde sözcük, ötekinde boşluklu örnek. > Her derse rastgele beş kartla başla. > Üç kez bilinen sözcüğü "güçlü sözcükler" kutusuna geçir.
X journey – It was a long ___ from Izmir to Van.
# collocdom|Collocation dominoes|Eşdizim dominosu|vocabulary|A2-C1|12|pairs,quiet
E Cut cards so that the end of one phrase meets the start of another. > Groups put the cards in one long line. > They choose four phrases and write a short dialogue with them.
T Kartları bir öbeğin sonu ötekinin başına gelecek biçimde kes. > Gruplar kartları tek sıra yapar. > Dört öbek seçip bunlarla kısa bir diyalog yazarlar.
X make / a decision – take / a photo – heavy / rain – strong / coffee
# riddle|Write a riddle|Bilmece yaz|writing,vocabulary|A1-B1|12|kids,noprep,exit
E Show one riddle as a model and solve it together. > Pairs choose an object and write three clues, from difficult to easy. > They read the clues one by one; the class guesses.
T Örnek bir bilmece göster, birlikte çöz. > İkililer bir nesne seçip zordan kolaya üç ipucu yazar. > İpuçları tek tek okunur, sınıf tahmin eder.
X I have a face and two hands, but I can't see or clap. You look at me when you are late. (clock)
# auction|Sentence auction|Cümle açık artırması|grammar|A2-C1|15|big
E Give a list of ten sentences; some are correct and some are not. > Teams have 1000 coins and buy only the sentences they think are correct. > Correct sentences double the money; teams must repair the wrong ones they bought.
T On cümlelik bir liste ver; bir kısmı doğru, bir kısmı yanlış olsun. > Takımlar 1000 altınla yalnız doğru sandığı cümleleri satın alır. > Doğru cümle parayı ikiye katlar; yanlışı alan takım düzeltir.
X She has been to Rome twice. / I am agree with you.
# findsomeone|Find someone who…|Birini bul|speaking,grammar|A1-B2|12|move,noprep,big
E Write eight prompts with the target grammar. > Students walk around, make the full question and write a name for each prompt. > They tell the class two interesting facts about others.
T Hedef yapıyla sekiz madde yaz. > Öğrenciler dolaşır, tam soruyu kurar ve her madde için bir ad yazar. > Sınıfa başkaları hakkında iki ilginç bilgi verirler.
X Find someone who has never eaten fish. → Have you ever eaten fish?
# guidedisc|Find the rule|Kuralı sen bul|grammar|A2-C1|15|quiet,pairs
E Give six example sentences in two groups; do not explain. > Pairs write what is different in form and in meaning. > Compare the ideas, complete the rule together and test it with two new sentences.
T İki gruba ayrılmış altı örnek cümle ver, açıklama yapma. > İkililer biçim ve anlam farkını yazar. > Fikirler karşılaştırılır, kural birlikte tamamlanır ve iki yeni cümleyle denenir.
X I've lost my key. / I lost my key yesterday.
# mingleerror|Mistake doctors|Hata doktorları|grammar,writing|A2-C1|12|move,exit,big
E Write ten anonymous mistakes from students' work on separate papers. > Pairs move around as "doctors" and write the treatment on each paper. > Finish with the three mistakes that most pairs found hardest.
T Öğrenci çalışmalarından adsız on hatayı ayrı kâğıtlara yaz. > İkililer "doktor" gibi dolaşıp her kâğıda tedaviyi yazar. > En çok zorlanılan üç hatayla bitir.
X Patient: He don't like tea. Treatment: he → doesn't.
# timeline|Living timeline|Canlı zaman çizgisi|grammar,speaking|A2-B2|10|move
E Put a rope or tape on the floor: past, now, future. > Read sentences; students stand at the correct place or walk along the line for duration. > Students say their own sentence from where they stand.
T Yere bir ip ya da bant koy: geçmiş, şimdi, gelecek. > Cümle oku; öğrenciler doğru yerde durur ya da süre için çizgi boyunca yürür. > Herkes durduğu yerden kendi cümlesini söyler.
X I've been living here since 2015. (start in 2015 and walk to now)
# listenstand|Listen and stand up|Duyunca kalk|listening,vocabulary|Pre-A1-B1|6|move,kids,big
E Give each student a word card from a song or a short story. > They stand up when they hear their word and sit down again. > Play or read again; this time students say the word too.
T Her öğrenciye bir şarkıdan ya da öyküden sözcük kartı ver. > Sözcüğünü duyan kalkar ve oturur. > Yeniden dinletirken bu kez sözcüğü de söylerler.
X Cards for a story about a farm: cow, gate, rain, basket.
# livelisten|Live interview|Canlı söyleşi|listening,writing|A2-C1|15|quiet
E Students write six questions for a guest, for example another teacher. > They listen to the answers and only take notes. > They write five sentences about the guest from the notes.
T Öğrenciler bir konuk, örneğin başka bir öğretmen için altı soru yazar. > Yanıtları dinleyip yalnız not alırlar. > Notlardan konukla ilgili beş cümle yazarlar.
X What did you want to be when you were a child?
# gistdetail|Listen three times|Üç kez dinle|listening|A2-C1|18|exam
E First listening: only one question about the main idea. > Second listening: four detail questions, answers compared in pairs. > Third listening with the text: students underline what they did not hear and why.
T Birinci dinleme: yalnız ana fikirle ilgili tek soru. > İkinci dinleme: dört ayrıntı sorusu, yanıtlar ikili karşılaştırılır. > Üçüncü dinleme metinle: duyamadıkları yeri ve nedenini işaretlerler.
X Main idea: Why is the woman calling? Detail: What time does she want to come?
# minimal|Same or different?|Aynı mı, farklı mı?|pronunciation,listening|A1-B2|7|warmup,noprep,kids,big
E Say two words; students show one finger for "same" and two for "different". > Put the two sounds on the left and right wall; students point to the sound they hear. > Pairs test each other with four words.
T İki sözcük söyle; öğrenciler "aynı" için bir, "farklı" için iki parmak gösterir. > İki sesi sol ve sağ duvara koy; duyulan sesi gösterirler. > İkililer dört sözcükle birbirini dener.
X ship / sheep, bad / bed, thin / tin
# twister|Tongue-twister relay|Tekerleme bayrak yarışı|pronunciation|A2-C1|6|warmup,noprep,kids
E Say a tongue twister slowly and mark the difficult sound. > Teams pass it along the line; everyone says it once. > Teams write their own four-word twister with the same sound.
T Bir tekerlemeyi yavaşça söyle ve zor sesi işaretle. > Takımlar sırayla söyler, herkes bir kez okur. > Aynı sesle dört sözcüklük kendi tekerlemelerini yazarlar.
X Three thin thinkers think things.
# shadow|Shadow reading|Gölge okuma|pronunciation,listening|A2-C1|10|quiet,online,exam
E Play or read a short dialogue once; students only listen to the music of the voice. > They read together with the voice, half a second later. > They record themselves and choose one line to improve.
T Kısa bir diyaloğu bir kez dinlet; yalnız sesin ezgisine odaklanırlar. > Yarım saniye arkadan sesle birlikte okurlar. > Kendilerini kaydedip geliştirecekleri bir satır seçerler.
X A: Are you coming tonight? B: I'd love to, but I can't.
# exitticket|Exit ticket|Çıkış bileti|writing,grammar|A1-C2|4|exit,noprep,shy,big,quiet
E Give each student a small paper before the end. > They write one new sentence, one new word and one question. > Read the papers after class and start the next lesson with the most common question.
T Ders bitmeden herkese küçük bir kâğıt ver. > Bir yeni cümle, bir yeni sözcük ve bir soru yazarlar. > Dersten sonra oku, sonraki derse en sık soruyla başla.
X I can say: "I've never seen snow." New word: journey. My question: when do we use "yet"?
# correctcorner|True for me|Benim için doğru|speaking,grammar|A1-B2|7|exit,noprep,shy,big
E Write five sentences with today's structure. > Students change them so that they are true for them. > They read two aloud; a partner asks one follow-up question.
T Günün yapısıyla beş cümle yaz. > Öğrenciler cümleleri kendileri için doğru olacak biçimde değiştirir. > İkisini okur; arkadaşı bir ek soru sorar.
X I'm going to clean my room tonight. → I'm not going to clean my room tonight.
# chatsim|Chat on paper|Kâğıtta mesajlaşma|writing,speaking|A2-B2|12|quiet,shy,pairs,noprep
E Pairs share one paper and "text" each other without speaking. > After five minutes, they give the paper to another pair. > The new pair reads the chat aloud with emotion and corrects two mistakes.
T İkililer tek kâğıtta konuşmadan "mesajlaşır". > Beş dakika sonra kâğıdı başka ikiliye verirler. > Yeni ikili sohbeti duyguyla okur ve iki hatayı düzeltir.
X Hey! Are you free on Saturday? – Maybe. Why?
# simon|Teacher says|Öğretmen diyor ki|listening,vocabulary|Pre-A1-A2|6|move,kids,noprep,warmup,big
E Give commands; students do them only if you say "Teacher says" first. > Make it faster and add adverbs: slowly, quietly. > A student becomes the teacher.
T Komut ver; yalnız başında "Teacher says" varsa yaparlar. > Hızlan ve zarf ekle: slowly, quietly. > Bir öğrenci öğretmen olur.
X Teacher says touch your left ear. Jump twice!
# fourcorners|Four corners|Dört köşe|vocabulary,listening,speaking|A1-B1|10|move,kids,noprep,big
E Name the corners: four seasons, jobs or adverbs. > Students choose a corner; describe one without naming it. > The corner you describe says a sentence about its word before the next round.
T Köşelere ad ver: dört mevsim, meslek ya da zarf. > Öğrenciler bir köşe seçer; sen birini adını söylemeden anlat. > Anlatılan köşe yeni turdan önce sözcüğüyle bir cümle söyler.
X In this season, leaves fall and it often rains.
# breakout|Online breakout challenge|Çevrim içi grup görevi|speaking,writing|A2-C1|15|online
E Put one shared page with a problem and three empty boxes. > Small groups have eight minutes: one writes, one speaks, one watches the time. > Back together, each group presents only the box that the others did not fill.
T Sorunun ve üç boş kutunun olduğu ortak bir sayfa aç. > Küçük gruplar sekiz dakika çalışır: biri yazar, biri konuşur, biri süreyi izler. > Dönüşte her grup yalnız ötekilerin doldurmadığı kutuyu anlatır.
X Problem: Your group has 500 lira to plan a class party.
# examwhy|Why not the others?|Ötekiler neden olmaz?|reading,grammar,vocabulary|A2-C1|15|exam,pairs,quiet
E Give five test questions with the correct answers already marked. > Pairs write why each wrong option is wrong: grammar, meaning or not in the text. > Groups make one new wrong option that could trick a friend.
T Doğru yanıtı işaretlenmiş beş test sorusu ver. > İkililer her yanlış seçeneğin nedenini yazar: dil bilgisi, anlam ya da metinde yok. > Gruplar arkadaşını yanıltabilecek yeni bir çeldirici yazar.
X Option B is wrong because "since" needs a starting point, not a period.
# interviewhero|Interview a character|Karakterle söyleşi|speaking,reading|A2-C1|18|pairs
E After reading a story, students write five questions for one character. > In pairs, one is the character and answers with information from the story and imagination. > They write a short news report about the interview.
T Öykü okunduktan sonra bir karakter için beş soru yazılır. > İkilide biri karakter olur; öyküden ve hayal gücünden yanıtlar. > Söyleşiyle ilgili kısa bir haber yazarlar.
X Why did you open the door when everyone told you not to?
`;
const ELT=String.raw`
# ccq|Concept checking questions|Kavram denetleme soruları|ccq,concept check,concept checking,kavram,anladılar mı,anladınız mı
E Don't ask "Do you understand?"; ask short questions that only a student who understands can answer. > Use yes/no or one-word questions. > Don't use the new structure inside the question. > Example for "I used to smoke": Did I smoke in the past? Do I smoke now?
T "Anladınız mı?" diye sorma; yalnız anlayanın yanıtlayabileceği kısa sorular sor. > Evet/hayır ya da tek sözcüklük sorular kullan. > Yeni yapıyı sorunun içinde kullanma. > "I used to smoke" için: Did I smoke in the past? Do I smoke now?
# instructions|Clear instructions|Açık yönerge verme|icq,instruction,instructions,yönerge,talimat,ne yapacaklarını anlamıyor
E Give instructions before you give the paper, in short steps, and show an example with one student. > One step, one sentence. > Say who works together, how long, and what they do when they finish. > Check with one question: Are you writing or speaking?
T Yönergeyi kâğıdı dağıtmadan önce, kısa adımlarla ver ve bir öğrenciyle örnek göster. > Her adım bir cümle olsun. > Kiminle, ne kadar süre ve bitince ne yapacaklarını söyle. > Tek soruyla denetle: Yazacak mısınız, konuşacak mısınız?
# ppp|PPP and other lesson shapes|PPP ve öteki ders biçimleri|ppp,presentation practice,sunuş alıştırma üretim,ders biçimi,ttt,test teach test,esa
E PPP presents the language, practises it in a controlled way and lets students use it freely. It is simple to plan, but don't let the first P eat the lesson. > Good for new, low-level structures. > For structures students partly know, use Test–Teach–Test: start with a task, teach only what they missed, then a new task. > Keep at least a third of the time for free use.
T PPP önce dili sunar, sonra denetimli alıştırma yaptırır, sonunda serbest kullandırır. Planlaması kolaydır; ama ilk P bütün dersi yemesin. > Yeni ve temel yapılarda iyi çalışır. > Kısmen bilinen yapılarda Test–Teach–Test kullan: görevle başla, yalnız eksik kalanı öğret, yeni görev ver. > Sürenin en az üçte birini serbest kullanıma ayır.
# tbl|Task-based learning|Görev temelli öğrenme|tbl,tblt,task based,görev temelli,görev tabanlı
E Students first complete a real task with the English they have; you look at language after the task. > Before: introduce the topic, not the grammar. > During: groups plan a trip, solve a problem or make a list, then report. > After: put useful and wrong sentences you heard on the board and practise them.
T Öğrenciler önce elindeki İngilizceyle gerçek bir görevi tamamlar; dile görevden sonra bakılır. > Önce: dil bilgisini değil konuyu tanıt. > Sırasında: gruplar gezi planlar, sorun çözer ya da liste yapar ve sunar. > Sonra: duyduğun yararlı ve hatalı cümleleri tahtaya yazıp çalış.
# shy|Shy or silent students|Utangaç ya da konuşmayan öğrenciler|shy,silent,quiet student,utangaç,çekingen,konuşmuyor,konuşmak istemiyor,konuşturmak
E Most silent students need time and a safe partner, not more pressure. > Give one minute to write before speaking. > Go from pairs to fours to the whole class. > Let them choose between two questions, and praise the idea before the grammar. > Don't correct in the middle of a sentence.
T Susan öğrencilerin çoğunun baskıya değil, zamana ve güvendiği bir eşe gereksinimi vardır. > Konuşmadan önce yazmak için bir dakika ver. > İkiliden dörtlüye, sonra sınıfa geç. > İki sorudan birini seçtir; önce fikri, sonra dili değerlendir. > Cümlenin ortasında düzeltme yapma.
# noisy|Noisy classes|Gürültülü sınıflar|noisy,noise,classroom management,discipline,gürültü,sınıf yönetimi,yaramaz,disiplin,söz dinlemiyor
E Noise from work is fine; noise without a task is the problem. Plan the change between activities. > Agree one stop signal and wait until everyone does it. > Give the early finishers a second, open task. > Move close to the noise instead of speaking louder. > Talk about behaviour privately, not in front of the class.
T Çalışmadan gelen ses sorun değildir; görevsiz kalan sınıf sorundur. Etkinlikler arasındaki geçişi planla. > Tek bir "dur" işareti belirle ve herkes uyana kadar bekle. > Erken bitirene açık uçlu ikinci bir görev ver. > Sesini yükseltmek yerine gürültünün yanına git. > Davranışı sınıfın önünde değil, özel konuş.
# mixed|Mixed-ability classes|Farklı düzeyde öğrenciler|mixed ability,mixed level,differentiation,farklı düzey,seviye farkı,farklılaştırma,karma seviye,karma sınıf
E Give one task with different support, not three different lessons. > Must – should – could: everyone does the first three questions, most do six, some write their own. > Give a word box or first letters to those who need it. > Sometimes pair similar levels, sometimes different ones. > Let strong students explain a rule or write the answer key.
T Üç ayrı ders değil, farklı destekli tek görev hazırla. > Zorunlu – beklenen – ek: herkes ilk üç soruyu, çoğu altı soruyu yapar, isteyen kendi sorusunu yazar. > Gereksinimi olana sözcük kutusu ya da ilk harfleri ver. > Bazen yakın, bazen farklı düzeyleri eşleştir. > Güçlü öğrenciye kuralı anlattır ya da cevap anahtarı yazdır.
# errors|Correcting mistakes|Hata düzeltme|error correction,correct mistakes,correction,feedback,hata düzeltme,hataları düzelt,nasıl düzelt,geri bildirim
E Decide first: is this activity for accuracy or for fluency? > Accuracy work: correct at once; show where the mistake is and let the student try again. > Fluency work: take notes and correct five sentences on the board at the end, without names. > In writing, use codes (T tense, SP spelling, WO word order) and mark only two or three types. > Always include two good sentences.
T Önce karar ver: bu etkinlik doğruluk için mi, akıcılık için mi? > Doğruluk çalışmasında hemen düzelt; hatanın yerini göster, öğrenci yeniden denesin. > Akıcılık çalışmasında not al, sonunda ad vermeden beş cümleyi tahtada düzelt. > Yazmada kod kullan (T zaman, SP yazım, WO söz dizimi) ve yalnız iki üç tür işaretle. > Mutlaka iki iyi cümle de göster.
# l1|Using Turkish in class|Derste Türkçe kullanmak|l1,mother tongue,turkish in class,türkçe kullan,anadil,sürekli türkçe konuş
E Turkish is a tool, not a crime; the problem is when it replaces the English that students can already say. > Useful: a quick check of an abstract word, a comparison of two structures, a serious talk. > Teach ten classroom phrases on the wall and expect them every day. > Give speaking tasks with a product, so there is a reason to use English.
T Türkçe bir araçtır; sorun, öğrencinin zaten söyleyebildiği İngilizcenin yerini almasıdır. > Yararlı olduğu yerler: soyut bir sözcüğü hızla denetlemek, iki yapıyı karşılaştırmak, ciddi bir konuşma. > Duvara on sınıf kalıbı as ve her gün kullanılmasını bekle. > Konuşma görevinin bir ürünü olsun ki İngilizce kullanmanın nedeni olsun.
# vocabteach|Teaching vocabulary|Sözcük öğretimi|teach vocabulary,teaching vocabulary,new words,kelime öğret,sözcük öğret,kelime nasıl,kelime ezber,kelimeleri unutuyor
E Teach fewer words and meet them more often. > Eight to ten new words in a lesson are enough. > Teach the word with a partner: "make a decision", not only "decision". > Meaning first, then sound, then spelling, then use. > Plan the next meetings: the next day, a week later, a month later.
T Daha az sözcük öğret, onlarla daha sık karşılaştır. > Bir derste sekiz on yeni sözcük yeter. > Sözcüğü eşiyle öğret: yalnız "decision" değil, "make a decision". > Önce anlam, sonra ses, sonra yazım, sonra kullanım. > Yinelemeyi planla: ertesi gün, bir hafta, bir ay sonra.
# readingteach|Teaching reading|Okuma öğretimi|teach reading,reading lesson,okuma dersi,okuma öğret,okuduğunu anlama,paragraf anlamıyor
E A reading lesson has three parts; reading aloud in turn is not one of them. > Before: title, picture and three predictions; teach only the words that block the text. > While: first a quick question about the main idea, then details; students show the line that proves the answer. > After: react, summarise in two sentences or change the ending.
T Okuma dersinin üç bölümü vardır; sırayla sesli okumak bunlardan biri değildir. > Önce: başlık, görsel ve üç tahmin; yalnız metni kilitleyen sözcükleri öğret. > Sırasında: önce ana fikir için hızlı soru, sonra ayrıntı; yanıtı kanıtlayan satırı gösterirler. > Sonra: tepki ver, iki cümleyle özetle ya da sonu değiştir.
# listeningteach|Teaching listening|Dinleme öğretimi|teach listening,listening lesson,dinleme dersi,dinleme öğret,duyduğunu anlamıyor
E Students need practice in hearing, not only a test of hearing. > Set the scene and the question before you play. > First main idea, then details; let pairs compare before you give answers. > Replay the difficult five seconds and write what is really said. > Notice weak forms: "gonna", "wanna", "kind of".
T Öğrencinin dinleme testine değil, duyma alıştırmasına gereksinimi vardır. > Dinletmeden önce durumu ve soruyu ver. > Önce ana fikir, sonra ayrıntı; yanıttan önce ikililer karşılaştırsın. > Zor beş saniyeyi yeniden dinlet ve gerçekten söyleneni yaz. > Zayıf söyleyişlere dikkat çek: "gonna", "wanna", "kind of".
# speakingteach|Teaching speaking|Konuşma öğretimi|teach speaking,speaking lesson,konuşma dersi,konuşma öğret,fluency,akıcı
E Good speaking tasks have a reason to listen, time to plan and a second try. > Give useful phrases before the task, not only the topic. > Plan one minute, speak three, change partners and speak again: the second time is always better. > Count minutes of student talk; in a 40-minute lesson aim for at least ten each in pairs.
T İyi bir konuşma görevinde dinlemek için neden, hazırlık süresi ve ikinci deneme vardır. > Yalnız konuyu değil, işe yarar kalıpları da önceden ver. > Bir dakika plan, üç dakika konuşma, eş değiştirip yeniden konuşma: ikinci deneme daha iyi olur. > Öğrencinin konuştuğu dakikayı say; 40 dakikada ikili çalışmayla kişi başı en az on dakika hedefle.
# writingteach|Teaching writing|Yazma öğretimi|teach writing,writing lesson,yazma dersi,yazma öğret,paragraf yaz,kompozisyon
E Don't give a topic and wait; teach the steps. > Read a model and find its parts. > Collect ideas together and make a short plan. > Write quickly, then improve one thing at a time: ideas, order, grammar, spelling. > Give the text a reader: a classmate, a wall, a class magazine.
T Konu verip bekleme; adımları öğret. > Bir örnek oku, bölümlerini bul. > Fikirleri birlikte topla, kısa plan yap. > Hızlı yaz, sonra her seferinde bir şeyi düzelt: fikir, sıra, dil bilgisi, yazım. > Metnin bir okuru olsun: sınıf arkadaşı, pano, sınıf dergisi.
# pronteach|Teaching pronunciation|Sesletim öğretimi|teach pronunciation,pronunciation teaching,telaffuz öğret,sesletim,telaffuz
E Two minutes in every lesson work better than one long lesson. > For Turkish speakers: /θ/ and /ð/ (think, this), /w/ and /v/ (west, vest), long and short vowels (sheep, ship), and extra vowels in "sport" or "film". > Teach word stress with every new word. > Aim for clear, not native.
T Her derste iki dakika, tek uzun dersten iyidir. > Türkçe konuşanlar için: /θ/ ve /ð/ (think, this), /w/ ve /v/ (west, vest), uzun-kısa ünlüler (sheep, ship), "sport" ve "film" gibi sözcüklere eklenen ünlü. > Her yeni sözcüğü vurgusuyla öğret. > Hedef "anlaşılır" olsun, anadili gibi değil.
# homework|Homework|Ödev|homework,ödev
E Short, clear and used in the next lesson is better than long and forgotten. > Ten to twenty minutes is enough for most ages. > Start it in class so everyone knows what to do. > Give a choice: write five sentences, record one minute or teach a word to someone at home. > Use it in the first five minutes of the next lesson.
T Kısa, açık ve sonraki derste kullanılan ödev, uzun ve unutulan ödevden iyidir. > Çoğu yaş için on yirmi dakika yeter. > Derste başlat ki herkes ne yapacağını bilsin. > Seçenek ver: beş cümle yaz, bir dakika ses kaydet ya da evde birine bir sözcük öğret. > Sonraki dersin ilk beş dakikasında kullan.
# motivation|Motivation|Motivasyon|motivation,motivate,bored students,motivasyon,ilgisiz,sıkılıyor,dersi sevmiyor,isteksiz
E Students work more when they see progress, have some choice and feel the topic is theirs. > Show a "can do" list and tick it together. > Let them choose the topic, the partner or the product. > Use their games, music and town in examples. > Keep tasks a little difficult, never impossible.
T Öğrenci ilerlediğini görünce, seçme hakkı olunca ve konu kendisine yakın olunca daha çok çalışır. > "Yapabiliyorum" listesi göster ve birlikte işaretle. > Konuyu, eşi ya da ürünü seçtir. > Örneklerde onların oyunlarını, müziğini, kasabasını kullan. > Görev biraz zor olsun, olanaksız olmasın.
# young|Young learners|Küçük yaş grubu|young learners,kids,children,primary,kindergarten,ilkokul,anaokulu,küçük çocuk,minik,2. sınıf,3. sınıf,4. sınıf
E Children learn by doing; change the activity every five to eight minutes. > Use the same start and end routine every lesson. > Say it, show it, do it: songs, actions, pictures, puppets. > No grammar rules; repeat short useful chunks. > Mix moving and quiet tasks.
T Çocuklar yaparak öğrenir; beş sekiz dakikada bir etkinliği değiştir. > Her dersin başı ve sonu aynı olsun. > Söyle, göster, yaptır: şarkı, hareket, resim, kukla. > Kural anlatma; kısa ve işe yarar kalıpları yinele. > Hareketli ve sakin görevleri sırayla ver.
# teens|Teenagers|Ergenler|teenager,teens,teenagers,ergen,ortaokul,lise öğrencileri
E Teenagers need respect, a real reason and no public embarrassment. > Ask for opinions, not only answers. > Give short tasks with a visible result. > Set two or three clear rules and be consistent. > Don't force personal topics; offer an alternative question.
T Ergenler saygı, gerçek bir neden ve sınıf önünde küçük düşmemek ister. > Yalnız yanıt değil, görüş sor. > Sonucu görünen kısa görevler ver. > İki üç açık kural koy ve tutarlı ol. > Kişisel konuya zorlama; seçenek soru sun.
# assessment|Assessment|Ölçme ve değerlendirme|assessment,testing,rubric,ölçme,değerlendirme,rubrik,puanlama,sınav hazırla
E Test what you taught, in the way you taught it. > Check every lesson: exit tickets, mini whiteboards, one question to each row. > For speaking and writing, use a simple rubric: task, language, clarity, effort (0–5 each). > Show the rubric before the task. > After a test, teach the two most common problems again.
T Öğrettiğini, öğrettiğin biçimde ölç. > Her derste denetle: çıkış bileti, küçük tahta, her sıraya bir soru. > Konuşma ve yazma için basit rubrik kullan: görev, dil, açıklık, çaba (her biri 0–5). > Rubriği görevden önce göster. > Sınavdan sonra en sık iki sorunu yeniden öğret.
# lgs|Preparing for LGS|LGS'ye hazırlık|lgs,8. sınıf,sekizinci sınıf
E LGS English checks vocabulary and understanding in short dialogues, notes and tables. > Study by unit vocabulary, always in sentences. > Practise "why are the other options wrong?". > Read the question first, then the text. > Two short timed sets a week are better than one long one.
T LGS İngilizcesi kısa diyalog, not ve tablolarda sözcük bilgisi ve anlama ölçer. > Ünite sözcüklerini hep cümle içinde çalış. > "Öteki seçenekler neden yanlış?" çalışması yap. > Önce soruyu, sonra metni oku. > Haftada iki kısa süreli deneme, tek uzun denemeden iyidir.
# ydt|Preparing for YDT and YDS|YDT ve YDS'ye hazırlık|ydt,yds,yökdil,dil bölümü
E These tests reward reading speed, vocabulary in context and knowledge of connectors. > Read one short academic text every day and underline connectors. > Learn words in groups: cause, contrast, increase, evidence. > In sentence completion, first check tense agreement and logic. > Keep a notebook of your own mistakes and test yourself weekly.
T Bu sınavlar okuma hızını, bağlamda sözcüğü ve bağlaç bilgisini ödüllendirir. > Her gün kısa bir akademik metin oku ve bağlaçların altını çiz. > Sözcükleri grupla öğren: neden, zıtlık, artış, kanıt. > Cümle tamamlamada önce zaman uyumuna ve mantığa bak. > Kendi hatalarının defterini tut ve her hafta kendini sına.
# selfstudy|Learning English alone|Kendi başına İngilizce öğrenmek|self study,learn english,improve my english,ingilizcemi geliştir,ingilizce nasıl öğren,evde ingilizce,kendi kendime
E Fifteen minutes every day beats two hours on Sunday. > Input: read or listen to something you enjoy and understand most of. > Output: say or write three sentences about it. > Review: old words first, new words later. > Once a week record yourself and compare with last month.
T Her gün on beş dakika, pazar günü iki saatten iyidir. > Girdi: çoğunu anladığın, sevdiğin bir şeyi oku ya da dinle. > Çıktı: onunla ilgili üç cümle söyle ya da yaz. > Yineleme: önce eski, sonra yeni sözcükler. > Haftada bir kendini kaydet ve geçen ayla karşılaştır.
# lessonplan|Planning a lesson|Ders planlama|lesson plan,plan a lesson,ders planı,ders planla,nasıl plan
E Start from the end: what will students be able to do when the bell rings? > Write one aim with a verb: "ask and answer about last weekend". > Choose the final task first, then what they need for it. > Plan times, and one activity you can drop. > Write the exact examples and instructions you will say.
T Sondan başla: zil çaldığında öğrenci ne yapabiliyor olacak? > Tek amaç yaz, fiille: "geçen hafta sonu hakkında soru sorup yanıtlamak". > Önce son görevi, sonra onun için gerekenleri seç. > Süreleri ve atabileceğin bir etkinliği planla. > Söyleyeceğin örnek ve yönergeleri aynen yaz.
# scaffolding|Scaffolding|Destekleyerek öğretme|scaffold,scaffolding,destekleyerek,iskele
E Give support so students can do today with help what they will do alone tomorrow, then take it away. > Sentence starters, word banks, a model answer, a half-finished text. > Work with the class, then in pairs, then alone. > Remove one support each time.
T Öğrencinin yarın tek başına yapacağını bugün yardımla yapmasını sağla, sonra desteği çek. > Cümle başları, sözcük kutusu, örnek yanıt, yarım metin. > Önce sınıfça, sonra ikili, sonra tek başına. > Her seferinde bir desteği kaldır.
# clil|CLIL|İçerik ve dil birlikte|clil,content and language,fen ingilizce,içerik ve dil
E Teach a subject and English together, with one content aim and one language aim. > Choose content students already know a little in Turkish. > Use diagrams, experiments and tables. > Give the language of the task: "It sinks because…", "The highest… is…".
T Bir dersi ve İngilizceyi birlikte öğret; bir içerik, bir dil amacı koy. > Öğrencinin Türkçesini az çok bildiği içerik seç. > Şema, deney ve tablo kullan. > Görevin dilini ver: "It sinks because…", "The highest… is…".
# bigclass|Large classes|Kalabalık sınıflar|large class,big class,crowded,kalabalık
E In a large class, pairs are your best friend. > Fix pairs and fours by seat, so moving takes ten seconds. > Give roles: speaker, writer, timekeeper, checker. > Check answers with fingers, cards or mini whiteboards. > Listen to one row each lesson and take notes.
T Kalabalık sınıfta en büyük yardımcın ikili çalışmadır. > Oturma düzenine göre sabit ikililer ve dörtlüler kur; geçiş on saniye sürsün. > Rol ver: konuşan, yazan, süre tutan, denetleyen. > Yanıtları parmak, kart ya da küçük tahtayla denetle. > Her derste bir sırayı dinle ve not al.
# tech|Technology and smartboards|Teknoloji ve akıllı tahta|smartboard,technology,phones,akıllı tahta,teknoloji,telefon kullan,tablet
E Use a tool because it does something paper can't: sound, time, instant answers, sharing. > On a smartboard, let students touch it; give the rest of the class a task at the same time. > One device for a group creates more talk than one for each student. > Always have a no-internet version.
T Bir aracı, kâğıdın yapamadığını yaptığı için kullan: ses, süre, anında yanıt, paylaşım. > Akıllı tahtaya öğrenci dokunsun; aynı anda sınıfın geri kalanına da görev ver. > Gruba tek cihaz, herkese bir cihazdan daha çok konuşturur. > İnternetsiz yedeğin hep olsun.
`;
return {ACT,ELT};
});
