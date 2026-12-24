/* Worksheet generator cümle bankası (özgün). @id|seviye|ad|Türkçe|sitedeki konu kimlikleri|kutu
   R kural · S cümle: [doğru|yanlış|yanlış] ve sonda isteğe bağlı (ipucu) · Q konuşma sorusu · F "find someone who" · W yazma görevi · T boşluklu metin: [cevap|ipucu] */
(function(root){
const TENSES=`@ps|A1|Present Simple|Geniş zaman|ps
R We use the Present Simple for habits, routines and facts. Add -s or -es after he, she and it.
R I play. She plays. / I don't play. She doesn't play. / Do you play? Does she play?
Q What do you usually do after school?|What time does your family have dinner?|Who does the shopping in your home?|What do you never eat?|How often do you read a book?|What does your best friend like doing?|Which subject do you enjoy most, and why?|How do you get to school?
F gets up before seven|drinks milk every day|walks to school|plays an instrument|speaks three languages|has a pet|goes to bed after midnight|likes spicy food
W Write about a normal school day. Use at least six verbs in the Present Simple.
T My cousin Selin [lives|live] in a small village. She [gets|get] up at six o'clock and [feeds|feed] the chickens before school. Her parents [work|work] on a farm, so they [don't have|not / have] much free time. In the evening Selin [does|do] her homework in the kitchen. She [doesn't watch|not / watch] much television because she [prefers|prefer] books.
@pc|A1|Present Continuous|Şimdiki zaman|pc
R We use the Present Continuous for things that are happening now or around now: am / is / are + verb-ing.
R I am reading. He is reading. They are reading. / She isn't reading. / Are you reading?
Q What are you wearing today?|What is your teacher doing now?|What are you learning in maths this month?|Is anyone in your family travelling this week?|Which series are you watching these days?|What is happening outside the classroom?|What are you looking forward to?|Who is sitting next to you, and what are they doing?
F is wearing something blue|is reading a good book these days|is learning a new skill|is saving money for something|is sitting next to a window|is thinking about lunch|is watching a series at the moment|is trying to sleep earlier
W You are on a video call from a busy square. Describe what people are doing around you.
T It is a sunny Saturday and the park is full. Two boys [are flying|fly] a red kite. An old man [is sitting|sit] on a bench and he [is feeding|feed] the birds. My sister [isn't playing|not / play] with us, because she [is talking|talk] to a friend. I [am writing|write] this message under a tree, and my dog [is sleeping|sleep] next to me.
@past|A2|Past Simple|Geçmiş zaman (V2)|past
R We use the Past Simple for finished actions in the past. Regular verbs take -ed. Irregular verbs have their own form.
R I visited. She went. / We didn't go. / Did they go?
Q What did you do last weekend?|Where did you go on your last holiday?|What was the last film you watched, and did you like it?|Who taught you to ride a bike?|What did you eat for breakfast this morning?|What made you laugh yesterday?|What did you want to be when you were six?|When did you last help somebody?
F went to bed late last night|ate fruit yesterday|visited another city last summer|lost something last month|saw a film last week|helped at home yesterday|forgot something this morning|met a new person last week
W Write a short story that begins: "Last Friday I found a small key in the garden."
T Last summer we [went|go] to a lake in the mountains. The journey [took|take] five hours and my brother [slept|sleep] all the way. When we [arrived|arrive], it [was|be] already dark. We [didn't have|not / have] a torch, so my father [turned|turn] on the car lights and we [put|put] up the tent. The next morning I [saw|see] a deer near the water.
@pastc|A2|Past Continuous|Geçmişte süren eylem|pastc
R We use the Past Continuous for actions that were in progress at a time in the past: was / were + verb-ing.
R I was cooking when the phone rang. / They weren't sleeping. / Was she working?
Q What were you doing at eight o'clock last night?|What was your family doing when you came home yesterday?|What were you thinking about on the way to school?|Where were you living five years ago?|What was the weather like this morning?|What were your friends talking about at break?
F was sleeping at ten last night|was doing homework at seven yesterday|was travelling this time last week|was listening to music this morning|was talking on the phone an hour ago|was having dinner at eight last night
W There was a power cut at nine o'clock last night. Say what the people in one building were doing.
T At nine o'clock last night the lights went out in our building. I [was studying|study] for an exam and my parents [were watching|watch] the news. Upstairs, the twins [were having|have] a bath. Mr Kaya [was making|make] soup, and his wife [was painting|paint] a chair. Nobody [was sleeping|sleep], so we all met on the stairs with candles.
@pp|B1|Present Perfect|Present Perfect (have/has + V3)|pp
R We use the Present Perfect for past actions with a result or experience now. We do not say when they happened.
R I have finished. She has already left. / We haven't eaten yet. / Have you ever been to Ankara?
Q Have you ever broken a bone?|What is the best meal you have ever had?|How many cities have you visited?|What have you learned this week?|Have you ever met a famous person?|What haven't you done yet today?|How long have you known your best friend?|Which book have you read more than once?
F has been to another country|has never eaten sushi|has already done today's homework|has lost a phone|has won a competition|has seen snow this year|has known a friend for ten years|has slept in a tent
W Write about five things you have done and five things you have never done.
T Dear Aunt Leyla, I'm writing from our new flat. We [have been|be] here for two weeks. Dad [has painted|paint] the living room, but we [haven't unpacked|not / unpack] all the boxes yet. I [have already made|already / make] two friends in the building. Our cat [has disappeared|disappear] twice, but the neighbours [have found|find] her both times. [Have you ever seen|you / ever / see] a cat on a lift?
@ppc|B1|Present Perfect Continuous|have/has been + V-ing|ppc
R We use the Present Perfect Continuous for actions that started in the past and are still going on, or have just stopped: have / has been + verb-ing.
R I have been waiting for an hour. / It hasn't been raining long. / How long have you been learning English?
Q How long have you been learning English?|What have you been doing this week?|Have you been sleeping well lately?|How long have you been living in your home?|What have you been thinking about today?|Which series have you been watching recently?
F has been learning English for more than five years|has been feeling tired this week|has been playing the same game for months|has been waiting for a message|has been living in the same street for years|has been working hard for an exam
W A friend asks: "You look tired! What have you been doing?" Answer in a short message.
T I'm sorry about my muddy shoes. I [have been working|work] in the garden since breakfast. It [has been raining|rain] for days, so the ground is very soft. My grandmother [has been telling|tell] me what to do from the window, and my little brothers [have been jumping|jump] in the puddles. What [have you been doing|you / do] this morning?
@pastp|B1|Past Perfect|Geçmişte önce olan (had + V3)|pastperfs
R We use the Past Perfect for the action that happened first, before another action in the past: had + V3.
R When we arrived, the film had started. / I hadn't eaten. / Had she left?
Q What had you done before you came to school today?|What had you already learned before you started primary school?|Can you remember a time when you arrived and everyone had left?|What had you never tried before last year?|Had you ever spoken English before you had lessons?
F had finished breakfast before eight today|had learned to read before primary school|had visited this town before moving here|had never cooked before last year|had met their best friend before secondary school|had already packed their bag before bed last night
W Write about a day when you arrived too late. What had already happened?
T When I got to the station, the train [had left|leave]. I [had forgotten|forget] to set my alarm, and nobody [had woken|wake] me up. I looked in my bag and saw that I [had left|leave] my wallet at home. Luckily, my neighbour was there too. She [had missed|miss] the same train, but she [had bought|buy] two coffees.
@pastpc|B2|Past Perfect Continuous|had been + V-ing|pastperfc
R We use the Past Perfect Continuous for an action that was going on up to a time in the past: had been + verb-ing.
R They had been walking for hours when they saw the lake.
Q What had you been doing before you went to bed last night?|How long had you been learning English when you had your first conversation?|How long had you been waiting the last time you were angry in a queue?|What had you been hoping for on your last birthday?
F had been studying for hours before the last exam|had been waiting for a bus this morning|had been using the same phone for years before a new one|had been playing outside before dinner yesterday
W A rescue team found two hikers. Explain what the hikers had been doing before that.
T By the time the bus came, we [had been standing|stand] in the snow for an hour. My hands were frozen because I [had been holding|hold] the skis. The driver was angry: he [had been looking|look] for our stop since noon, and people on the bus [had been complaining|complain] all the way.
@will|A2|Future: will|Gelecek: will|will
R We use will for predictions, promises, offers and decisions that we make now: will + verb.
R I will help you. / It won't rain. / Will you come?
Q What will you be like in twenty years?|What will schools look like in 2050?|What will you do if it rains this weekend?|Which jobs will disappear in the future?|Will people live on the Moon one day?|What will you never forget about this class?
F thinks it will rain tomorrow|will probably study abroad|will cook dinner this week|believes robots will be teachers one day|will have a birthday soon|will probably go to bed early tonight
W Write five predictions about your town in the year 2075.
T Don't worry about the party. I [will bring|bring] the music and Deniz [will make|make] the sandwiches. I think about twenty people [will come|come]. If it rains, we [will move|move] everything into the garage. My brother [won't be|not / be] at home, so we [will use|use] his big table too.
@going|A2|Future: be going to|Gelecek: be going to|goingto
R We use be going to for plans, and for things we can see are about to happen: am / is / are going to + verb.
R I am going to study law. / Look at the sky! It is going to rain.
Q What are you going to do after school today?|What are you going to study at university?|Who are you going to see this weekend?|What are you going to eat tonight?|Is your family going to travel this summer?|What are you going to change next year?
F is going to do some sport this week|is going to visit a relative soon|is going to buy new shoes|is going to watch a match this weekend|is going to help at home tonight|is going to start a new hobby
W You have a free week and enough money. Write your plan with be going to.
T This year I [am going to change|change] a few things. I [am going to join|join] the chess club, and my friend Bora [is going to teach|teach] me some openings. My parents [are going to buy|buy] me a real board. We [aren't going to spend|not / spend] much money, because my uncle [is going to sell|sell] us his old one.
@futc|B2|Future Continuous|will be + V-ing|futcont
R We use the Future Continuous for actions that will be in progress at a time in the future: will be + verb-ing.
R This time tomorrow we will be flying over the sea.
Q What will you be doing at nine o'clock tonight?|What will you be doing this time next year?|Where will you be living in ten years?|What will your family be doing on Sunday morning?|What will people be wearing in 2100?
F will be sleeping at eleven tonight|will be travelling this time next week|will be studying at eight this evening|will be working in ten years|will be having dinner at seven tonight
W Imagine this time next summer. Where will you be, and what will everyone be doing?
T Please don't call me tomorrow evening, because I [will be flying|fly] to Izmir. At eight o'clock my parents [will be waiting|wait] for me at the airport, and my little sister [will be holding|hold] a big sign. On Sunday we [will be celebrating|celebrate] my grandfather's birthday, so I [won't be checking|not / check] my messages.
@futp|B2|Future Perfect|will have + V3|futperfs
R We use the Future Perfect for actions that will be finished before a time in the future: will have + V3.
R By June I will have finished this book.
Q What will you have done by ten o'clock tonight?|What will you have learned by the end of this year?|What will scientists have discovered by 2100?|How many books will you have read by the summer?|What will have changed in your life by the time you are thirty?
F will have finished homework by nine tonight|will have read ten books by the summer|will have eaten three meals by tonight|will have left home by seven tomorrow|will have saved some money by the holidays
W Write about your life in fifteen years. What will you have done by then?
T By the end of the week our class [will have planted|plant] fifty trees. The older students [will have dug|dig] the holes by Wednesday, and the gardener [will have brought|bring] the young trees by Thursday morning. I'm afraid we [won't have finished|not / finish] the fence by then, but everyone [will have learned|learn] something useful.
@futpc|C1|Future Perfect Continuous|will have been + V-ing|futperfc
R We use the Future Perfect Continuous to say how long something will have been going on at a time in the future: will have been + verb-ing.
R Next month she will have been teaching here for ten years.
Q How long will you have been learning English by the end of this year?|How long will you have been sitting here by the end of the lesson?|How long will your parents have been living in their home by next year?|How long will you have been using your phone by next summer?
F will have been learning English for ten years by next year|will have been living here for five years by the summer|will have been studying for hours by tonight|will have been awake and working for ten hours by evening
W Choose three people you know. Say how long they will have been doing something by next year.
T Next Friday will be a special day for our baker. He [will have been working|work] in the same shop for forty years. His wife [will have been making|make] the famous walnut cake for thirty years, and I [will have been buying|buy] it for ten. By then the volunteers [will have been preparing|prepare] the surprise party for weeks.`;
const BANK=`@be|A1|Verb to be|To be (am, is, are)|be-0,be-1,be-2|
R Use am with I, is with he, she and it, and are with you, we and they.
S My name [is|are|am] Deniz. (be)
S I [am|is|are] fifteen years old. (be)
S My parents [are|is|am] at work now. (be)
S The books [are|is|be] on the desk. (be)
S Our classroom [is|are|am] very big. (be)
S [Are|Is|Am] you ready for the quiz? (be)
S [Is|Are|Be] your brother a student? (be)
S We [aren't|isn't|not are] hungry. (not / be)
S It [isn't|aren't|not is] cold today. (not / be)
S Emre and I [are|am|is] good friends. (be)
S I'm [not|isn't|no] tired. (not)
S Where [are|is|am] my glasses? (be)
S The weather [is|are|be] lovely this morning. (be)
S These shoes [are|is|am] too small for me. (be)
Q Where are you from?|What is your favourite place in this town?|Who is the funniest person in your family?|Are you a morning person or a night person?|What are you afraid of?|How old is your best friend?
F is an only child|is afraid of spiders|is good at maths|is hungry now|is never late|is from another city
W Introduce yourself in eight sentences. Use am, is and are.
@there|A1|There is / There are|Var, yok||
R Use there is with one thing and with uncountable nouns. Use there are with two or more things.
S [There is|There are|It is] a park near my house. (there / be)
S [There are|There is|They are] two windows in this room. (there / be)
S [There isn't|There aren't|There not is] any milk in the fridge. (there / not / be)
S [There aren't|There isn't|There not are] any buses on Sunday. (there / not / be)
S [Is there|Are there|There is] a pharmacy in this street? (there / be)
S [Are there|Is there|There are] any eggs in the box? (there / be)
S [There is|There are|They are] some water on the floor. (there / be)
S [There are|There is|It is] thirty students in our class. (there / be)
S How many chairs [are there|is there|there are] in the garden? (there / be)
S [There is|There are|It has] a spider in the bath! (there / be)
S [There are|There is|It is] a lot of people at the bus stop. (there / be)
S [There isn't|There aren't|It isn't] a cinema in our village. (there / not / be)
Q What is there in your school bag?|How many rooms are there in your home?|Is there a good place to eat near your school?|What is there in your perfect bedroom?|Are there any animals in your street?|What isn't there in your town?
F has a room where there is a plant|lives in a street where there are trees|has a bag where there is a snack|lives in a building where there is a lift
W Describe your street. What is there? What isn't there?
@havegot|A1|Have got / Has got|Sahip olmak||
R Use have got with I, you, we and they. Use has got with he, she and it.
S I [have got|has got|am got] two cousins. (have got)
S My aunt [has got|have got|is got] a red car. (have got)
S We [haven't got|hasn't got|don't got] any homework today. (not / have got)
S Mert [hasn't got|haven't got|doesn't got] a brother. (not / have got)
S [Have you got|Has you got|Do you got] a spare pen? (you / have got)
S [Has your sister got|Have your sister got|Does your sister got] long hair? (your sister / have got)
S Spiders [have got|has got|are got] eight legs. (have got)
S Our school [has got|have got|is got] a new library. (have got)
S They [have got|has got|are got] a small house by the sea. (have got)
S I [haven't got|hasn't got|not have got] my phone with me. (not / have got)
S The cat [has got|have got|got has] green eyes. (have got)
S What [have you got|has you got|you have got] in your bag? (you / have got)
Q What have you got in your pockets?|Who has got the longest hair in your family?|Have you got a hidden talent?|What has your room got that you love?|What haven't you got but really want?
F has got a pet|has got more than two siblings or cousins|has got a bike|has got a coin in a pocket|has got something green
W Compare two people in your family. What have they got? What haven't they got?
@articles|A1|Articles: a, an, the, –|Tanımlıklar|aan,theart,articles|a / an / the / –
R Use a or an for one thing we mention first: a before a consonant sound, an before a vowel sound. Use the when we know which one. Use no article for things in general.
S I saw [an|a|–] owl in the garden last night.
S She is [a|an|–] university student.
S Can you close [the|a|–] door, please?
S We waited for [an|a|–] hour.
S [The|A|–] sun rises in the east.
S I have [a|an|the] headache.
S He plays [the|a|an] violin in our school orchestra.
S My father is [an|a|the] engineer.
S I bought a jacket and a hat. [The|A|An] hat was very cheap.
S We usually have [–|a|the] lunch at one o'clock.
S Mount Ağrı is [the|a|–] highest mountain in Turkey.
S She goes to work by [–|a|the] bus.
S There is [a|an|–] European map on the wall.
S He speaks [–|the|a] Spanish very well.
Q Describe an object in your room. Can the class guess it?|What is the most useful thing in your home?|What is a good present for a teacher?|Would you like to be an astronaut or an artist?|What is the best place in your town?
W Tell the story of a lost umbrella. Underline every a, an and the.
@plurals|A1|Plural nouns|Çoğul adlar||
R Most nouns take -s. Nouns that end in -s, -sh, -ch and -x take -es. Some plurals are irregular.
S There are three [boxes|boxs|box] on the table. (box)
S The [children|childs|childrens] are in the garden. (child)
S I brush my [teeth|tooths|teeths] twice a day. (tooth)
S We need four [knives|knifes|knive] for dinner. (knife)
S Those [women|womans|womens] work at the hospital. (woman)
S She has two [babies|babys|babyes]. (baby)
S My [feet|foots|feets] hurt after the walk. (foot)
S There are five [buses|buss|busies] in the car park. (bus)
S We picked some [tomatoes|tomatos|tomato] this morning. (tomato)
S How many [people|persons|peoples] live here? (person)
S Two [mice|mouses|mices] ran across the kitchen. (mouse)
S I packed three [dresses|dress|dresss] for the trip. (dress)
S The [leaves|leafs|leaf] are yellow in autumn. (leaf)
S We visited two [cities|citys|cityes] in one day. (city)
Q What are three things you always carry?|How many classes do you have in a week?|Which animals live near your home?|What are the best toys for children?
W You are packing for a week on an island. List fifteen things and say why you need them.
@someany|A2|Some / any / no|Biraz, hiç|someany|some / any / no
R Use some in positive sentences, offers and requests. Use any in negative sentences and most questions. No means "not any".
S There is [some|any|a] cheese in the fridge.
S We don't have [any|some|no] bread.
S Have you got [any|a|no] brothers or sisters?
S Would you like [some|no|a] tea?
S I met [some|any|a] interesting people at the festival.
S There aren't [any|some|no] tickets left.
S Can I have [some|no|a] water, please?
S She made a cake without [any|no|some] sugar.
S He put [some|any|a] flowers on the table.
S There was [no|any|a] milk, so I drank my coffee black.
S I didn't see [any|no|some] mistakes in your essay.
S We need [some|any|a] rice for this recipe.
Q What is there in your fridge? Name some things.|Do you have any plans for the weekend?|Have you read any good books this year?|What food is there no space for in your diet?
F has some money in a pocket|doesn't have any homework tonight|has some family in another country|doesn't eat any meat
W Open your fridge in your imagination. Write what there is and what there isn't, then plan a meal.
@quant|A2|Much, many, a few, a little|Miktar sözcükleri|manymuch,fewlittle,quantifiers|much / many / a few / a little / few / little
R Use many and a few with countable nouns. Use much and a little with uncountable nouns.
S How [many|much|little] friends came to your party?
S How [much|many|few] water do you drink every day?
S There isn't [much|many|a few] time before the exam.
S I have [a few|a little|much] coins in my bag.
S Can you add [a little|a few|many] salt to the soup?
S There weren't [many|much|a little] people on the beach.
S She speaks [a little|a few|many] Japanese, so she can order food.
S We stayed in Bursa for [a few|a little|much] days.
S He has very [few|little|much] friends here, so he feels lonely.
S We have very [little|few|many] money, so we can't take a taxi.
S I don't eat [much|many|few] sugar.
S You have made too [many|much|little] mistakes in this paragraph.
Q How much sleep do you get?|How many messages do you send every day?|How much time do you spend outside?|How many countries can you name in one minute?|What do you do with a little free time?
F drinks a lot of water|has a few coins in a pocket|doesn't spend much time online|has many cousins|speaks a little German
W Write advice for a healthy life. Use much, many, a little and a few.
@possess|A1|Possessives|İyelik|possess|
R Use my, your, his, her, its, our and their before a noun. Use mine, yours, his, hers, ours and theirs without a noun.
S This is my sister. [Her|His|She] name is Ece. (she)
S I like my school, and my friends like [their|they|them] school too. (they)
S That bag isn't [mine|my|me]. (I)
S Is this umbrella [yours|your|you]? (you)
S We painted [our|us|ours] room last weekend. (we)
S Mr Aksoy is washing [his|her|he] car. (he)
S The dog is looking for [its|it's|it] ball. (it)
S Our flat is small, but [theirs|their|them] is huge. (they)
S My [brother's|brothers|brother] bike is new. (brother)
S The [teachers'|teacher's|teachers] room is upstairs; twenty teachers use it. (teachers)
S This isn't my coat. It's [hers|her|she]. (she)
S [Whose|Who's|Who] pencil is this?
Q What is your most important object, and why?|Whose handwriting is the best in your family?|What is your best friend's dream?|Which country's food do you like?|Is your room tidier than your friend's?
W Draw a family tree. Write ten sentences about it with possessives.
@objpro|A1|Object pronouns|Nesne zamirleri|subjobj|
R After a verb or a preposition we use me, you, him, her, it, us and them.
S I can't find my keys. Can you see [them|they|it]? (they)
S This is Mr Demir. I work with [him|he|his]. (he)
S My sister is in hospital. I'm going to visit [her|she|hers]. (she)
S We are lost. Can you help [us|we|our]? (we)
S I like this song. Turn [it|him|them] up, please. (it)
S Please call [me|I|my] after eight. (I)
S Those biscuits look good. Can I try one of [them|they|their]? (they)
S My uncle lives in Rize. We visit [him|he|his] every year. (he)
S Ela and [I|me|my] are in the same team. (I)
S The present is for you and [me|I|mine]. (I)
S Where is the cat? I can hear [it|its|them]. (it)
S Our teacher gave [us|we|ours] a week for the project. (we)
Q Who do you call when you have a problem? What do you tell them?|Think of a famous person. What do you like about him or her?|What does your family always tell you?
W Write a note to a neighbour who will look after your pet and your plants.
@demons|A1|This, that, these, those|İşaret sözcükleri|demonst|this / that / these / those
R Use this and these for things near us. Use that and those for things far from us.
S Come here and look at [this|these|those] photo.
S [These|This|That] shoes on my feet are very comfortable.
S Can you see [that|these|those] star over there?
S [Those|That|This] mountains in the distance are beautiful.
S [This|These|Those] is my friend Kerem. Kerem, meet Lara.
S Who are [those|that|this] people across the road?
S I can't eat [these|this|that] biscuits. They are too hard.
S [That|Those|These] was a great film last night!
S Take [this|these|those] umbrella here with you.
S [These|This|That] are my new neighbours, Ali and Suna.
Q Point to three things near you and three things far from you. What are they?|What is this in English? Ask about five things in the room.
W You are a guide in a museum. Show visitors six objects, near and far.
@preptime|A1|Prepositions of time: in, on, at|Zaman edatları|inonat|in / on / at / –
R Use at with clock times, on with days and dates, and in with months, seasons and years.
S My birthday is [in|on|at] March.
S The lesson starts [at|in|on] half past nine.
S We have a match [on|in|at] Saturday.
S She was born [in|on|at] 2011.
S I'll see you [on|in|at] 23 April.
S I like walking [in|on|at] the morning.
S Our neighbours are noisy [at|in|on] night.
S It snows a lot here [in|on|at] winter.
S The shop is closed [on|in|at] Sunday mornings.
S What are you doing [–|on|in] next Friday?
S Let's meet [at|in|on] lunchtime.
S They got married [in|on|at] the nineties.
Q What do you do on Sunday evenings?|What happens in your town in summer?|What do you usually do at midnight on New Year's Eve?|When were you born? Say the year, month and day.
F was born in winter|has a lesson on Friday afternoon|gets up at six|goes on holiday in August|does sport on Sundays
W Write about your year: a month, a day and a time that you love.
@prepplace|A1|Prepositions of place|Yer edatları|prepositions|in / on / at / under / between / next to / behind / in front of / above / opposite
R Common prepositions of place: in, on, under, between, behind, next to, in front of, opposite, above.
S The keys are [in|on|between] my pocket.
S There is a clock [on|in|between] the wall.
S The cat is sleeping [under|between|among] the table.
S The bank is [between|among|next] the café and the bookshop.
S I sit [next to|next|near of] Aylin in maths.
S He was hiding [behind|between|opposite of] the door.
S We live [on|in|at] the third floor.
S There is a bus stop [in front of|in front|front of] our school.
S I met her [at|on|over] the bus stop.
S The lamp hangs [above|between|on] the table, about a metre higher.
S They live [in|on|at] a small town near Bolu.
S The post office is [opposite|opposite of|between] the library, across the road.
Q What is there on, under and next to your desk?|Who sits behind you in class?|Where do you keep your most important things?|Describe the way from your home to school.
W Describe your room so that a friend can draw it.
@freq|A1|Adverbs of frequency|Sıklık zarfları||
R Put always, usually, often, sometimes and never before the main verb, but after the verb be.
S I [always have|have always|always having] breakfast at home. (always / have)
S She [is never|never is|never] late for school. (never / be)
S We [sometimes go|go sometimes|sometimes goes] to the theatre. (sometimes / go)
S They [don't often eat|not often eat|don't often eats] fast food. (not / often / eat)
S My brother [usually plays|plays usually|usually play] in the garden. (usually / play)
S The bus [is often|often is|be often] full in the morning. (often / be)
S [Do you ever cook|Ever do you cook|Do you cook ever] for your family? (you / ever / cook)
S He [never drinks|drinks never|doesn't never drink] coffee. (never / drink)
S How [often do you|do you often|often you do] visit your grandparents? (often / you)
S We [are always|always are|always be] happy to see you. (always / be)
Q What do you always do before you go to bed?|What do you never do on a Monday?|How often do you help at home?|What does your teacher often say?|What do you hardly ever eat?
F always makes the bed in the morning|never drinks fizzy drinks|often forgets things|sometimes sings in the shower|is usually early|hardly ever watches the news
W Write ten sentences about your habits. Two of them must be false. Can your partner find them?
@qwords|A1|Question words|Soru sözcükleri||who / what / where / when / why / how / whose / which / how old / how far / how long / how often / what time
R Who asks about people, what about things, where about places, when about time, why about reasons and how about the way.
S [Where|Who|When] do you live? In a village near the sea.
S [Who|What|When] is that man? He's our new teacher.
S [When|Where|Who] is the exam? On Tuesday.
S [Why|How|What] are you laughing? Because the film is funny.
S [How|What|Who] do you go to work? By train.
S [How old|How many|How much] is your grandmother? She's seventy.
S [How far|How long|How often] is the station? About two kilometres.
S [Whose|Who|Which] book is this? It's Barış's.
S [How long|How far|How many] is the film? Two hours.
S [How often|How long|How much] do you play tennis? Twice a week.
S [Which|Who|Whose] colour do you prefer, red or blue?
S [What time|How often|How long] does the museum open? At ten.
Q Interview your partner with six different question words.|Which question do people ask you too often?|What would you ask your favourite writer?
W Write ten questions for an interview with an astronaut.
@can|A1|Can / could: ability|Yetenek|cancould,ability,beable|
R Use can for ability now and could for general ability in the past. The verb after them never changes.
S My sister can [swim|swims|to swim] very well. (swim)
S I [can't|don't can|not can] open this jar. (not / can)
S [Can you|Do you can|You can] play chess? (you / can)
S When I was four, I [could|can|am able] ride a bike. (can)
S We couldn't [hear|heard|to hear] the teacher at the back. (hear)
S Penguins [can't|don't can|can't to] fly. (not / can)
S My grandfather [could|can|is able to] speak three languages when he was young. (can)
S Will you be [able to|can|able] come tomorrow? (can)
S He can [run|runs|running] ten kilometres. (run)
S [Could you|Can you|Did you could] read before you started school? (you / can)
Q What can you do now that you couldn't do five years ago?|What can you cook?|Which animal can do something amazing?|What can't you do, but would like to learn?|Could you swim when you were six?
F can whistle|can stand on one leg for a minute|could read at five|can say hello in four languages|can't swim|can play an instrument
W Write about a superhero that you invent. What can they do? What can't they do?
@must|A2|Must, have to, mustn't, don't have to|Zorunluluk ve yasak|musthave,mustnt,obligation,prohibition|
R Must and have to mean it is necessary. Mustn't means it is not allowed. Don't have to means it is not necessary.
S You [mustn't|don't have to|must] use your phone in the exam. It isn't allowed.
S Tomorrow is a holiday, so we [don't have to|mustn't|must to] get up early.
S She [has to|have to|must to] wear a uniform at work. (have to)
S You [must|must to|has to] stop at a red light. (must)
S [Do you have to|Have you to|Must you to] work on Saturdays? (you / have to)
S I [had to|must|have to] take a taxi last night because there was no bus. (have to)
S You [mustn't|don't have to|haven't to] feed the animals. It is dangerous.
S You [don't have to|mustn't|must] pay. The museum is free.
S He [doesn't have to|don't have to|hasn't to] cook tonight. (not / have to)
S We must [finish|to finish|finishing] this project by Friday. (finish)
S Did you [have to|had to|must] wait long? (have to)
S Visitors [must|must to|musts] show their tickets at the gate. (must)
Q What do you have to do at home?|What mustn't you do in your school?|What don't you have to do at the weekend?|What did you have to do yesterday?|If you were head teacher, which rule would you change?
F has to get up before seven|doesn't have to take a bus to school|had to help at home yesterday|has to look after a brother or sister|doesn't have to do homework tonight
W Write the rules for a swimming pool, a library or a spaceship.
@should|A2|Should / ought to|Tavsiye|should,advice,suggestion|
R Use should and ought to for advice. Should has + verb after it; ought has to + verb.
S You look tired. You [should go|should to go|should going] to bed. (go)
S You [shouldn't|don't should|not should] eat so much sugar. (not / should)
S [Should I|Do I should|I should] call the doctor? (I / should)
S He ought [to say|say|saying] sorry. (say)
S We [should have left|should left|should have leave] earlier. Now we've missed the train. (leave)
S You'd [better|best to|rather to] take an umbrella. It's going to rain.
S What do you think I [should|ought|must to] wear to the wedding?
S She should [be|is|being] more careful on her bike. (be)
S You [shouldn't have told|shouldn't told|shouldn't have tell] her the secret yesterday. (not / tell)
S They ought [to be|be|being] here by now. (be)
Q What should a good friend do?|What should new students know about this school?|What shouldn't people post online?|What should you do more often?|What advice would you give to your younger self?
W A friend can't sleep before exams. Write a letter with six pieces of advice.
@might|B1|May, might, could: possibility|Olasılık|possibility|
R Use may, might and could when something is possible but not certain. Use can't when it is impossible.
S Take a coat. It [might snow|might to snow|might snows] tonight. (snow)
S I'm not sure, but Deniz [may be|maybe|may is] at the library. (be)
S She [might not|mightn't to|doesn't might] come to the party. (not / might)
S That [can't be|mustn't be|can't is] the answer. It's impossible! (be)
S He isn't answering. He [could be|could is|can to be] in a meeting. (be)
S We may [have|has|to have] a test on Friday. (have)
S You [must be|must to be|must are] hungry. You haven't eaten all day. (be)
S [Maybe|May be|Might] we'll go camping this summer.
S They might [have missed|have miss|missed] the bus. That's why they aren't here. (miss)
S It [may not|not may|doesn't may] be easy, but it's possible. (not / may)
Q What might you do this summer?|What could happen in this classroom in the next ten minutes?|What may be different in your town in 2050?|Where might your lost sock be?
F might study in another city|may watch a film tonight|might get a pet one day|could be late tomorrow
W You find an empty boat on the beach. Write six possible explanations.
@deduct|B2|Past deduction: must have, can't have|Geçmişe yönelik çıkarım|deducpast,deduction,modalperfect|
R Use must have + V3 when you are almost sure about the past, can't have + V3 when it is impossible, and might have + V3 when it is possible.
S The street is wet. It [must have rained|must rained|must have rain] in the night. (must / rain)
S She [can't have seen|can't have saw|mustn't have saw] us. Her eyes were closed. (can't / see)
S I can't find my key. I [might have left|might have leave|might left] it at school. (might / leave)
S He got full marks. He [must have studied|must have study|must studied] hard. (must / study)
S They [can't have finished|can't have finish|can't finished] already. They started a minute ago! (can't / finish)
S The light is on. Someone [must have forgotten|must have forgot to|must forgotten] to turn it off. (must / forget)
S You [could have hurt|could have hurted|could hurted] yourself! Be careful next time. (could / hurt)
S She isn't here yet. She [may have missed|may have miss|may missed] the train. (may / miss)
S You [needn't have bought|needn't have buy|needn't bought] flowers, but thank you! (needn't / buy)
S We [should have taken|should have took|should taken] a map. Now we're lost. (should / take)
Q Your friend arrives with muddy shoes and a smile. What must have happened?|How might people have built the pyramids?|Think of a mistake you made. What should you have done?
W The school trophy has disappeared. Write a detective's notes with must have, might have and can't have.
@compar|A2|Comparatives|Karşılaştırma|comparatives|
R Short adjectives take -er + than. Long adjectives take more ... than. Good becomes better and bad becomes worse.
S My bag is [heavier|more heavy|heavyer] than yours. (heavy)
S This exercise is [easier|more easy|easyer] than the last one. (easy)
S Trains are [more comfortable|comfortabler|most comfortable] than buses. (comfortable)
S Her English is [better|gooder|more good] than mine. (good)
S Today the weather is [worse|badder|more bad] than yesterday. (bad)
S A cheetah is [faster|more fast|fastest] than a lion. (fast)
S Mountains are [more dangerous|dangerouser|dangerous] than hills. (dangerous)
S My brother is taller [than|then|that] my father.
S It's getting [hotter and hotter|hot and hot|more hot and hot] every day. (hot)
S The [more|most|much] you practise, the better you play. (much)
S This phone is [much|very|more] cheaper than that one.
S Izmir is [bigger|biger|more big] than Bandırma. (big)
S The new sofa is [less|fewer|least] comfortable than the old one. (little)
S We live [further|farer|more far] from school than you do. (far)
Q Which is more useful, a phone or a computer?|Is life in a village better than life in a city?|Are cats smarter than dogs?|How are you different from your best friend?|Was life easier for your grandparents?
F is taller than you|gets up earlier than you|has longer hair than you|has a bigger family than you|is a faster runner than you|is more patient than you
W Compare two places that you know well. Write ten sentences.
@adjord|B1|Adjective order|Sıfat sırası|adjorder|
R The usual order is: opinion, size, age, shape, colour, origin, material, purpose + noun.
S I bought a [lovely small leather|small leather lovely|lovely leather small] bag in Florence. (leather / lovely / small)
S My grandmother has a [beautiful old French|French old beautiful|French beautiful old] clock. (French / beautiful / old)
S They live in a [charming little white|little charming white|white little charming] house by the sea. (white / little / charming)
S We ate at a [long brown wooden|wooden long brown|long wooden brown] table. (brown / long / wooden)
S He gave her a [gorgeous blue Indian|blue Indian gorgeous|Indian gorgeous blue] ring. (Indian / blue / gorgeous)
S There is a [large round metal|round large metal|round metal large] mirror in the hall. (large / metal / round)
S I found a [tiny ancient Roman|Roman ancient tiny|Roman tiny ancient] coin on the beach. (Roman / ancient / tiny)
S He drives a [noisy old yellow|yellow old noisy|noisy yellow old] van. (yellow / old / noisy)
S We watched a [brilliant new Korean|new brilliant Korean|Korean new brilliant] film last night. (Korean / brilliant / new)
S My uncle sold his [huge modern Italian|Italian huge modern|modern huge Italian] boat. (Italian / huge / modern)
S She keeps her keys in a [square black plastic|black square plastic|plastic square black] box. (black / plastic / square)
S The museum has a [priceless Chinese glass|priceless glass Chinese|Chinese glass priceless] vase. (Chinese / glass / priceless)
S Dad is wearing his [comfortable red running|running red comfortable|comfortable running red] shoes. (running / red / comfortable)
S We need a [strong grey sleeping|sleeping grey strong|grey strong sleeping] bag for the trip. (grey / sleeping / strong)
Q Can you describe your favourite jacket with three adjectives?|What is the most beautiful old building in your town?|What does your bag look like?|Which would you buy: a small new phone or a big old computer?|Can you describe a strange object that you have at home?
F has a big black bag|lives in a small modern flat|has a lovely old photo at home|is wearing comfortable white shoes|has a tall young cousin
W Write an advert for five things that you want to sell. Use two or three adjectives for each one.
@superl|A2|Superlatives|En üstünlük|superlatives|
R Short adjectives take the ... -est. Long adjectives take the most .... Good becomes the best and bad becomes the worst.
S This is [the oldest|the most old|older] building in the city. (old)
S What is [the most expensive|the expensivest|the more expensive] thing you own? (expensive)
S She is [the best|the goodest|the most good] player in the team. (good)
S That was [the worst|the baddest|the most bad] film of the year. (bad)
S Who is [the funniest|the most funny|the funnyest] person in your class? (funny)
S The Pacific is [the largest|the most large|larger] ocean in the world. (large)
S It was [the happiest|the most happy|the happyest] day of my life. (happy)
S Everest is the highest mountain [in|of|on] the world.
S This is the [least|less|little] interesting page in the book. (little)
S It's the most beautiful beach I have [ever|never|always] seen.
S Winter is [the coldest|the most cold|colder] season. (cold)
S He chose [the easiest|the most easy|easier] question on the list. (easy)
Q What is the best film you have ever seen?|Who is the most patient person you know?|What is the hardest thing about English?|What was the happiest day of your year?|What is the strangest food you have eaten?
F has the smallest pet|lives the furthest from school|has the oldest phone|knows the longest English word|had the earliest breakfast today
W Write a page for a record book about your class: the tallest, the funniest, the most helpful ...
@asas|B1|As ... as, too, enough|Kadar, fazla, yeterince|othercomp,tooenough|
R Use as + adjective + as when two things are equal. Too means more than we want. Enough goes after adjectives and before nouns.
S My room is as [big|bigger|biggest] as yours. (big)
S This soup is [too|enough|too much] hot to eat.
S He isn't [old enough|enough old|too old] to drive. (old)
S We don't have [enough chairs|chairs enough|too chairs] for everybody. (chairs)
S She isn't as patient [as|than|like] her mother.
S The box was too heavy [for me to lift|for me lift|that I lift] on my own. (I / lift)
S There are too [many|much|enough] people in this lift.
S I drank too [much|many|enough] coffee, so I couldn't sleep.
S The water isn't [warm enough|enough warm|too warm] to swim in. (warm)
S Your bag costs twice as [much|more|many] as mine. (much)
S It's [such|so|too] a beautiful day!
S The film was [so|such|too] boring that we left.
Q What are you too old for now?|Do you have enough free time?|Is anything in your life too expensive?|Who is as funny as you?|What do people do too much today?
W Write a funny review of a hotel where everything is too small, too loud or not clean enough.
@adverbs|A2|Adverbs of manner|Hal zarfları|adverbs,goodwell|
R Adjectives describe nouns. Adverbs describe verbs, and most of them end in -ly. Good becomes well; fast and hard do not change.
S She sings [beautifully|beautiful|beauty]. (beautiful)
S He drives too [fast|fastly|faster than]. (fast)
S They played [well|good|goodly] and won the match. (good)
S Please speak [quietly|quiet|quieter than]. The baby is asleep. (quiet)
S My brother works very [hard|hardly|harder than]. (hard)
S She closed the door [angrily|angry|angryly]. (angry)
S He is a [careful|carefully|care] driver. (careful)
S The children waited [patiently|patient|patience]. (patient)
S This cake tastes [good|well|goodly]. (good)
S I [easily|easy|easier] found the house with your map. (easy)
S You look [happy|happily|happiness] today. (happy)
S The old man walked [slowly|slow|slowness] up the hill. (slow)
Q What do you do well?|What do you do slowly in the morning?|Who speaks very loudly in your family?|What can you do easily that others find hard?
F writes neatly|runs fast|speaks quietly|eats slowly|cooks well|learns songs quickly
W Describe a football match or a concert. Use at least eight adverbs.
@usedto|B1|Used to|Eskiden yapardım|usedto,beusedto,habits|
R Use used to + verb for past habits that are finished. Use be used to + -ing for things that are normal for you now.
S I [used to have|use to have|used to having] a teddy bear. (used to / have)
S We didn't [use to|used to|use] have the internet at home. (used to)
S Did you [use to|used to|using to] play in this street? (used to)
S My grandmother [used to walk|used to walking|use to walk] five kilometres to school. (used to / walk)
S There [used to be|use to be|used to being] a cinema on this corner. (used to / be)
S I'm used to [getting|get|got] up early. It isn't a problem. (get)
S She isn't used to [driving|drive|drove] on the left. (drive)
S He [used to be|is used to be|used be] shy, but now he loves speaking. (used to / be)
S You'll soon get used to [living|live|lived] here. (live)
S They [never used to|never use to|didn't never use to] argue. (never / used to)
Q What games did you use to play when you were little?|What did you use to be afraid of?|What did people use to do before phones?|What are you used to now that was hard at first?
F used to have a different hairstyle|used to collect something|didn't use to like vegetables|used to live in another place|is used to getting up early
W Interview an older person or imagine one. Write about life in the past with used to.
@gerinf|B1|Gerund or infinitive|Fiilimsi: -ing mi, to mu?|gerinf,gerund,infinitive|
R After enjoy, finish, avoid, mind and prepositions use -ing. After want, decide, hope, promise and would like use to + verb.
S I enjoy [cooking|to cook|cook] for my friends. (cook)
S She decided [to learn|learning|learn] Korean. (learn)
S Would you mind [opening|to open|open] the window? (open)
S We hope [to see|seeing|see] you soon. (see)
S He is good at [drawing|to draw|draw]. (draw)
S They promised [to help|helping|help] us. (help)
S I can't stand [waiting|wait|to waiting] in long queues. (wait)
S My parents want me [to become|becoming|become] a vet. (become)
S Have you finished [reading|to read|read] that book? (read)
S He left without [saying|to say|say] goodbye. (say)
S I went to the market [to buy|for buy|buying to] some fruit. (buy)
S You should avoid [eating|to eat|eat] late at night. (eat)
S She made me [laugh|to laugh|laughing]. (laugh)
S It's no use [crying|to cry|cry] now. (cry)
Q What do you enjoy doing on rainy days?|What would you like to learn?|What do you hate doing at home?|What have you decided to change?|What are you good at doing?|What did your parents teach you to do?
F enjoys cooking|wants to travel alone|is good at drawing|hates getting up early|hopes to live by the sea|would like to change school lunch
W Write a profile for a new friend site: what you enjoy, avoid, hope and plan.
@cond01|A2|Zero and first conditional|Koşul: tip 0 ve 1|zerocond,firstcond,cond01|
R Zero: if + present, present (facts). First: if + present, will + verb (real future). Never use will after if.
S If you [heat|will heat|heated] ice, it melts. (heat)
S If it [rains|will rain|rained] tomorrow, we will stay at home. (rain)
S If I see her, I [will tell|told|would tell] her the news. (tell)
S Plants die if they [don't get|won't get|didn't get] water. (not / get)
S You won't pass if you [don't study|won't study|didn't study]. (not / study)
S If we [leave|will leave|left] now, we will catch the bus. (leave)
S What will you do if you [miss|will miss|missed] the last train? (miss)
S If you mix blue and yellow, you [get|got|would get] green. (get)
S I [won't go|don't went|wouldn't gone] to the party unless you come with me. (not / go)
S Unless you [hurry|don't hurry|will hurry], we'll be late. (hurry)
S If she calls, [tell|telling|told] her I'm in the garden. (tell)
S When the sun [sets|will set|set to], it gets cold here. (set)
Q What will you do if it rains on Saturday?|What happens if you don't sleep enough?|What will you say if a friend forgets your birthday?|If you finish early today, what will you do?
F will be happy if there is no homework|gets a headache if it is noisy|will be angry if you take their pen|can't study if music is playing
W Write ten house rules for a guest: "If you ..., ...".
@cond2|B1|Second conditional|Koşul: tip 2|secondcond|
R We use the second conditional for unreal situations now or in the future: if + past, would + verb.
S If I [had|have|would have] a million liras, I would travel. (have)
S If she [knew|knows|would know] the answer, she would tell us. (know)
S What would you do if you [found|find|would find] a wallet? (find)
S If I [were|am|would be] you, I would apologise. (be)
S We [would buy|will buy|bought] a bigger house if we had the money. (buy)
S If he didn't work so much, he [would feel|will feel|felt] better. (feel)
S I [wouldn't do|won't do|didn't do] that if I were you. (not / do)
S If animals [could|can|would can] talk, what would they say? (can)
S She would be happier if she [lived|lives|would live] near the sea. (live)
S If you [weren't|aren't|wouldn't be] so tired, we could go out. (not / be)
S If there [were|are|would be] no phones, people would talk more. (be)
S Where [would you live|will you live|did you live] if you could choose any country? (you / live)
Q What would you do if you were invisible for a day?|Which animal would you be if you could choose?|What would you change if you were the mayor?|Who would you call if you won a prize?|What would the world be like if nobody slept?
F would eat an insect if it was free|would live on Mars if they could|would change their name if it was easy|would give half if they found a treasure|would be a cat if they could choose
W "If I were the head teacher for a week ..." Write a paragraph.
@cond3|B2|Third conditional|Koşul: tip 3|thirdcond,cond23|
R We use the third conditional for unreal situations in the past: if + had + V3, would have + V3.
S If I [had known|knew|would have known] you were ill, I would have visited you. (know)
S If they had left earlier, they [would have caught|would catch|had caught] the plane. (catch)
S She [wouldn't have fallen|wouldn't fall|hadn't fallen] if she had looked down. (not / fall)
S If you [had asked|asked to|would have asked] me, I would have helped. (ask)
S What [would you have done|would you done|had you done] if the car had broken down? (you / do)
S If it [hadn't rained|didn't rained|wouldn't have rained], we would have had a picnic. (not / rain)
S We [would have won|would won|had won] if our captain had played. (win)
S If he hadn't told me, I [would never have found|would never found|had never found] out. (never / find)
S He might [have passed|passed|had passed] if he had worked harder. (pass)
S [Had I|If had I|Would I had] known, I would have come at once. (I / have)
Q What would have been different if you had grown up in another country?|Think of a lucky moment. What would have happened without it?|If you had been born a hundred years ago, what would your life have been like?
W Choose a moment in history. What would have happened if one thing had been different?
@wish|B1|Wish / if only|Keşke|wish,wishtypes,wishvswouldrather|
R Wish + past: I want the present to be different. Wish + past perfect: I regret the past. Wish + would: I want someone to change.
S I wish I [had|have|would have] more free time. (have)
S I wish I [could|can|will] fly. (can)
S She wishes she [were|is|will be] taller. (be)
S I wish I [hadn't eaten|didn't eat|haven't eaten] so much last night. (not / eat)
S If only we [had taken|took|have taken] a photo yesterday! (take)
S I wish you [would stop|will stop|stop] making that noise. (stop)
S He wishes he [had studied|studies|has studied] harder for last week's exam. (study)
S I wish it [weren't|isn't|won't be] so cold today. (not / be)
S If only I [knew|know|will know] the answer! (know)
S They wish they [lived|live|will live] nearer to school. (live)
Q What do you wish you could do?|What do you wish you had learned earlier?|What do you wish people would stop doing?|If you had three wishes for the world, what would they be?
F wishes they had a pet|wishes they could sing better|wishes it were Friday|wishes they had slept more last night
W Write three wishes about today, three about the past and three about other people.
@passive|B1|Passive: present and past|Edilgen: şimdi ve geçmiş|passive,passiveby|
R We use the passive when the action is more important than the person: be + V3.
S Tea [is grown|are grown|is grew] in Rize. (grow)
S This bridge [was built|built|was build] in 1973. (build)
S English [is spoken|is spoke|speaks] all over the world. (speak)
S The windows [are cleaned|cleaned|are clean] every month. (clean)
S My bike [was stolen|stole|was stole] last night. (steal)
S The letters [weren't delivered|didn't deliver|wasn't delivered] yesterday. (not / deliver)
S Where [are these shoes made|do these shoes made|are made these shoes]? (these shoes / make)
S When [was the telephone invented|did the telephone invented|the telephone was invented]? (the telephone / invent)
S The song was written [by|from|with] a teenager.
S Lunch [is served|serves|is serve] at noon every day. (serve)
S Two people [were hurt|was hurt|were hurted] in the accident. (hurt)
S Glass [is made|makes|is making] from sand. (make)
Q What is produced in your region?|When was your school built?|What was the last thing that was given to you?|Which languages are spoken in your family?|What is recycled in your home?
F has something that was made in Italy|was named after a relative|was driven to school today|has a phone that was bought this year
W Choose a product (chocolate, paper, honey). Explain how it is made in eight steps.
@passive2|B2|Passive: all forms|Edilgen: öteki yapılar|passive,passgerinf,saidto|
R The passive exists in every tense and with modals: is being done, has been done, will be done, can be done.
S The road [is being repaired|is repairing|is been repaired] at the moment. (repair)
S The winner [will be announced|will announce|will be announce] tomorrow. (announce)
S All the tickets [have been sold|have sold|have been sell]. (sell)
S This form must [be signed|sign|be sign] in blue ink. (sign)
S The painting [had been hidden|had hidden|had been hid by] for years before they found it. (hide)
S Children should [be taught|teach|be teached] how to swim. (teach)
S When I arrived, the room [was being cleaned|was cleaning|was been cleaned]. (clean)
S He is said [to be|being|that he is] very rich. (be)
S Nobody likes [being laughed|laughing|to laugh] at. (laugh)
S The project [has just been finished|has just finished to|just has been finish]. (just / finish)
S It [is believed|believes|is believing] that the castle is haunted. (believe)
S The meeting may [be cancelled|cancel|be cancel]. (cancel)
Q What is being built in your town?|What should be changed in schools?|What will be done by robots in the future?|What has been invented in your lifetime?
W Write a news report about a storm. Use at least eight passive forms.
@reported|B1|Reported statements|Aktarılan cümleler|reported,repchanges|
R When we report later, the tense moves one step back. Pronouns and time words change too.
S "I am tired." She said she [was|is|has been being] tired. (be)
S "I live in Van." He said he [lived|lives to|has live] in Van. (live)
S "I will call you." She said she [would|will|wills] call me. (will)
S "We have finished." They said they [had finished|have finish|finished have]. (finish)
S "I can swim." He said he [could|can to|was can] swim. (can)
S "I bought it yesterday." She said she had bought it [the day before|the day after|tomorrow]. (yesterday)
S My mother [told|said|told to] me that dinner was ready. (say or tell)
S He [said|told|spoke] that he was busy. (say or tell)
S "I'm leaving tomorrow." She said she was leaving [the next day|the day before|yesterday]. (tomorrow)
S "I must go." He said he [had to|musted|have to] go. (must)
S "I am working here." She said she was working [there|here where|that]. (here)
S "I don't like fish." He said he [didn't like|don't like|not liked] fish. (not / like)
Q What did your teacher say at the start of this lesson?|What is the best advice someone has told you?|What did your friend tell you yesterday?|What did your parents always say when you were small?
W Listen to a short conversation at home or in a film. Report it in ten sentences.
@repq|B2|Reported questions and commands|Aktarılan soru ve emirler|repquestions,reportverbs|
R In reported questions the word order is normal and there is no question mark. For commands use tell or ask + person + to + verb.
S "Where do you live?" He asked me where [I lived|did I live|I live did]. (I / live)
S "Are you hungry?" She asked me [if|that|what] I was hungry.
S "Open your books." The teacher told us [to open|open|opening] our books. (open)
S "Don't run!" He told the boys [not to run|to not running|don't run]. (not / run)
S "What time is it?" She asked what time [it was|was it|is it]. (it / be)
S "Can you help me?" She asked me [to help|help|helping] her. (help)
S "Did you see Ali?" He asked me whether [I had seen|had I seen|I have saw] Ali. (I / see)
S "Let's go out." She suggested [going|to go|go] out. (go)
S "I broke the vase." He admitted [breaking|to break|break] the vase. (break)
S "I'll pay you back." She promised [to pay|paying|pay] me back. (pay)
S "You stole my pen!" He accused me [of stealing|to steal|for steal] his pen. (steal)
S "Why are you late?" The teacher asked me why [I was|was I|am I] late. (I / be)
Q What was the last question somebody asked you?|What do your parents tell you not to do?|What has a friend promised to do?|What do tourists ask in your town?
W You had a strange phone call. Report the questions and your answers.
@relative|B1|Relative clauses|İlgi cümlecikleri|defrel,nondefrel,defining,rel3|who / which / that / whose / where / when
R Use who for people, which for things, that for both, whose for possession, where for places and when for times.
S The woman [who|which|whose] lives next door is a pilot.
S This is the book [which|who|where] changed my life.
S That's the café [where|which|who] we first met.
S I know a boy [whose|who|which] father is a magician.
S Do you remember the day [when|which|where] we got lost?
S The film, [which|that|who] won three prizes, is on TV tonight.
S My uncle, [who|that|which] lives in Mardin, is a chef.
S The people [who|which|whose] work here are friendly.
S That's the girl [whose|who|who's] dog bit me.
S The hotel [where|which|when] we stayed was very quiet.
S Summer is the season [when|where|which] I feel happiest.
S He passed the exam, [which|that|what] made everyone happy.
Q Describe a person who has helped you.|Tell us about a place where you feel relaxed.|What is a thing that you can't live without?|Do you know anyone whose job is unusual?|Describe a day when everything went wrong.
F has a friend who lives abroad|knows someone whose name starts with Z|has a place where they can be alone|owns something that is older than they are
W Write definitions for ten things or jobs. Your partner guesses them.
@tags|B1|Question tags|Onay soruları|tags|~Write the question tag.
R After a positive sentence use a negative tag. After a negative sentence use a positive tag. Repeat the auxiliary.
S You're from Edirne, [aren't you|are you|don't you]?
S She can drive, [can't she|can she|doesn't she]?
S They didn't call, [did they|didn't they|do they]?
S He plays the drums, [doesn't he|isn't he|does he]?
S We've met before, [haven't we|have we|didn't we]?
S It isn't raining, [is it|isn't it|does it]?
S Let's have a break, [shall we|don't we|will we]?
S You won't forget, [will you|won't you|do you]?
S I'm late, [aren't I|am I|isn't I]?
S There are some eggs, [aren't there|aren't they|are there]?
S Nobody called, [did they|didn't they|did nobody]?
S Your brother went to Italy, [didn't he|doesn't he|wasn't he]?
Q Check five facts about your partner with question tags.|What do you think you know about your teacher? Check it with tags.
W Write a conversation between two old friends who meet by chance. Use eight question tags.
@so|B1|So do I / neither do I|Ben de|repso|~Write the missing auxiliary verb (do, am, can …) or "neither".
R Use so + auxiliary + subject to agree with a positive sentence. Use neither + auxiliary + subject to agree with a negative sentence.
S I like jazz. So [do|am|does] I.
S I can't swim. Neither [can|can't|do] I.
S She is tired. So [am|do|is] I.
S We went out last night. So [did|do|were] we.
S He doesn't eat meat. Neither [does|do|doesn't] his sister.
S I have finished. So [have|has|do] they.
S They weren't late. Neither [were|weren't|did] we.
S My phone is broken. So [is|does|are] mine.
S I'd like some soup. So [would|do|had] I.
S Ali won't come. [Neither|So|Either] will Ayşe.
Q Tell your partner six facts about yourself. Your partner answers with "So ... I", "Neither ... I" or "Really? I ...".
W Write a short dialogue: two strangers on a train find out that they have a lot in common.
@linkers|A2|Because, so, but, although|Bağlaçlar|although,despite,becauseof,concession|because / so / but / although / despite / because of
R Because and because of give a reason, so gives a result, but, although and despite show a contrast. Despite and because of go before a noun or -ing.
S I stayed at home [because|so|but] I was ill.
S It was late, [so|because|although] we took a taxi.
S She is rich, [but|so|because] she isn't happy.
S [Although|Because|Despite] it was cold, we swam in the sea.
S [Despite|Although|Because] the rain, the match continued.
S The flight was cancelled [because of|because|although] the storm.
S He passed [although|because|despite] he didn't study at all.
S The café was full, [so|although|because] we ate outside.
S I love this coat, [but|so|because] it is too expensive.
S [Because of|Because|Although] the traffic, we missed the start.
S They went for a walk [despite|although|because] feeling tired.
S I turned on the light [because|so|but] it was dark.
Q Why do you study English? Give three reasons.|What do you like although it is unhealthy?|What did you do last week because you had to?|What is cheap but good in your town?
W Write about a day with bad luck and a good ending. Use all six linking words.
@edadj|A2|Adjectives: -ed or -ing|Sıfatlar: -ed, -ing|edingadj|
R Use -ed for how people feel. Use -ing for the thing that causes the feeling.
S The film was so [boring|bored|bore] that I fell asleep. (bore)
S I'm [interested|interesting|interest] in space. (interest)
S We were [surprised|surprising|surprise] by the news. (surprise)
S It was a [tiring|tired|tire] journey. (tire)
S The children are [excited|exciting|excite] about the trip. (excite)
S That noise is really [annoying|annoyed|annoy]. (annoy)
S She was [disappointed|disappointing|disappoint] with her mark. (disappoint)
S The instructions are [confusing|confused|confuse]. Nobody understands them. (confuse)
S I was [embarrassed|embarrassing|embarrass] when I forgot his name. (embarrass)
S What an [amazing|amazed|amaze] view! (amaze)
S He looked [frightened|frightening|frighten] when he saw the bear. (frighten)
S Swimming is very [relaxing|relaxed|relax]. (relax)
Q When were you last really bored?|What is the most exciting thing you have done?|What are you interested in?|Which sound do you find annoying?|What makes you feel relaxed?
F is interested in history|was embarrassed last week|finds maths relaxing|is frightened of heights|has read a surprising fact today
W Describe a journey that went wrong. Use at least eight -ed and -ing adjectives.
@causative|B2|Causative: have / get something done|Ettirgen|havedone,makelet,causative|
R Use have or get + object + V3 when somebody else does the job for you.
S I [had my hair cut|had cut my hair by|had my hair cutted] yesterday. (have / my hair / cut)
S We are having the kitchen [painted|paint|painting] this week. (paint)
S She got her brother [to fix|fix|fixed] her laptop. (fix)
S He had the mechanic [check|to check|checked] the brakes. (check)
S You should get your eyes [tested|test|to test]. (test)
S My parents made me [tidy|to tidy|tidied] my room. (tidy)
S They let us [use|to use|using] their garden. (use)
S I need to have my bike [repaired|repair|repairing]. (repair)
S Where did you have that suit [made|make|making]? (make)
S We had our passports [stolen|stole|steal] on holiday. (steal)
Q What do people have done at a hairdresser's?|What can you do yourself and what do you get done by others?|What do your parents make you do?|What does your teacher let you do?
W You have won a week of free services for your home. What will you have done?
@inversion|C1|Inversion|Devrik yapı|inv-neg,inv-cond,inversion|
R After never, rarely, not only, no sooner and only then at the beginning of a sentence, the auxiliary comes before the subject.
S Never [have I seen|I have seen|I saw have] such a strange building. (I / see)
S Rarely [does he arrive|he arrives|he does arrive] on time. (he / arrive)
S Not only [did she win|she won|she did win], but she also broke the record. (she / win)
S No sooner had we sat down [than|when|that] the phone rang.
S Hardly had I closed my eyes [when|than|then] someone knocked.
S Only then [did I understand|I understood|I did understand] the problem. (I / understand)
S Under no circumstances [should you open|you should open|should open you] this door. (you / should / open)
S Little [did they know|they knew|they did know] about the danger. (they / know)
S [Should you|If should you|Should you to] need help, call this number. (you / should)
S [Were I|Was I to|If were I] you, I would accept the offer. (I / be)
S Not until midnight [did the rain stop|the rain stopped|the rain did stop]. (the rain / stop)
S So tired [was he|he was|did he] that he slept in his coat. (he / be)
Q What have you never seen? Begin with "Never have I seen ...".|What should students do under no circumstances?|What did you understand only years later?
W Write the opening of a mystery novel. Use at least five inversions.
@mixcond|C1|Mixed conditionals|Karışık koşul cümleleri|mixed,mixedcond|
R Past condition, present result: if + had + V3, would + verb. Present condition, past result: if + past, would have + V3.
S If I [had studied|studied|would study] medicine, I would be a doctor now. (study)
S If she weren't so shy, she [would have spoken|would speak|had spoken] to him at the party last night. (speak)
S If they hadn't missed the flight, they [would be|would have been being|had been] in Rome now. (be)
S If he [were|is|would be] more careful, he wouldn't have lost his keys yesterday. (be)
S We [wouldn't be|wouldn't have be|weren't be] lost now if you had brought the map. (not / be)
S If I [had saved|saved|have saved] some money last year, I could buy it today. (save)
S If you spoke French, you [would have understood|would understand|had understood] the film last night. (understand)
S I would feel better now if I [had gone|went|have gone] to bed earlier last night. (go)
Q How would your life be different now if you had been born in another country?|What would you have done differently last year if you were braver?
W Choose one decision from your past. How would your life be now if you had decided differently?`;
const api={TENSES,BANK};if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKSHEETDATA=api;
})(typeof window!=='undefined'?window:null);
