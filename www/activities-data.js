/* School Activities içeriği 2: konuşma, spelling bee, bilgi yarışması, dava, bilim fuarı, kitap kulübü, gazete, hazine avı, girişim, yetenek gösterisi. */
(function(root){
/* konu|tr|üç ana fikir|gerçek yaşamdan örnek|çağrı */
const SPEECH=`The power of small habits|Küçük alışkanlıkların gücü|Small steps are easy to start;Small steps grow over time;Habits save our energy for difficult things|Reading two pages every night is easy, but after a year it is a pile of books.|Choose one small habit tonight
Why we should talk to strangers|Neden yeni insanlarla konuşmalıyız|Every person knows something we do not;A short talk can make someone's day better;Speaking to new people builds confidence|A friend at school was a stranger once.|Say hello to one new person this week, in a safe place like school
Screen time and real time|Ekran süresi ve gerçek zaman|Screens are useful tools;Screens can quietly take our sleep and attention;We can decide the rules|Put a phone in another room and a book suddenly becomes easier to finish.|Try one evening without a screen
Making mistakes|Hata yapmak|Everyone makes mistakes;A mistake shows us where to practise;Laughing at mistakes stops people from trying|Nobody learned to ride a bicycle without falling.|Make one brave mistake in English today
Protecting our town|Kentimizi korumak|Our town is our second home;Rubbish always goes somewhere;Young people can start the change|One clean corner of a park makes people think twice before they drop something.|Bring a bag on your next walk and leave the place cleaner
Music and the mind|Müzik ve zihin|Music changes our mood;Music connects people who speak different languages;Playing together teaches listening|A whole stadium can sing one song without knowing each other.|Listen to one song in a language you do not know
The best teacher I ever had|Hayatımdaki en iyi öğretmen|Good teachers believe in us;They make difficult things clear;Their words stay for years|One sentence like "try again, I am waiting" can stay with a student for years.|Thank a teacher this week
Sleep is not lazy|Uyku tembellik değildir|Sleep helps memory;Tired people make more mistakes;Good sleep starts with a routine|The night before an exam, sleep often helps more than one more hour of notes.|Go to bed half an hour earlier tonight
Learning a second language|İkinci bir dil öğrenmek|A language opens doors to people and places;It makes us better listeners;It shows us new ways of thinking|Some words cannot be translated, and that is exactly why they are interesting.|Learn three new words today and use them
Kindness costs nothing|İyilik bedavadır|Kindness is easy to give;It spreads from person to person;It changes the giver, too|Someone holds the door for you, and you hold it for the next person.|Do one kind thing today and tell nobody
Dreams and plans|Hayaller ve planlar|A dream gives direction;A plan makes it real;Friends help us to continue|A dream with a date and a first step becomes a plan.|Write one dream and its first step on paper
Animals in the street|Sokaktaki hayvanlar|Street animals share our town;They need water, food and respect;Small actions save lives|A bowl of water in summer is a small thing for us and a big thing for a cat.|Put out a bowl of water today`;
/* sözcük|tr|örnek (boşluk ___) */
const SPELL={easy:`because|çünkü|I stayed at home ___ it was raining.
friend|arkadaş|My best ___ lives next door.
beautiful|güzel|The garden is ___ in spring.
Wednesday|çarşamba|We have music on ___.
kitchen|mutfak|My father is cooking in the ___.
breakfast|kahvaltı|I eat eggs for ___.
February|şubat|My birthday is in ___.
people|insanlar|Many ___ live in this city.
school|okul|We go to ___ five days a week.
answer|cevap|Do you know the ___?
orange|portakal|I drink ___ juice every morning.
daughter|kız evlat|They have one son and one ___.
eight|sekiz|A spider has ___ legs.
library|kütüphane|You must be quiet in the ___.
weather|hava durumu|The ___ is cold today.
mountain|dağ|There is snow on the ___.
language|dil|English is an international ___.
favourite|en sevilen|Blue is my ___ colour.
umbrella|şemsiye|Take an ___, it is raining.
tomorrow|yarın|We have an exam ___.
bicycle|bisiklet|She goes to school by ___.
listen|dinlemek|Please ___ to your teacher.
tired|yorgun|I am ___ after the match.
island|ada|We went to a small ___ by boat.
Saturday|cumartesi|There is no school on ___.
picture|resim|There is a ___ on the wall.
money|para|He saves ___ for a new bike.
cousin|kuzen|My ___ is my uncle's son.
knife|bıçak|Cut the bread with a ___.
quiet|sessiz|The street is very ___ at night.`,mid:`necessary|gerekli|It is ___ to wear a helmet.
restaurant|lokanta|We had dinner at a small ___.
environment|çevre|We must protect the ___.
government|hükümet|The ___ built a new hospital.
receive|almak|Did you ___ my message?
believe|inanmak|I ___ you are telling the truth.
different|farklı|The twins are very ___ from each other.
knowledge|bilgi|Reading increases your ___.
vegetable|sebze|A carrot is a ___.
temperature|sıcaklık|The ___ fell below zero last night.
neighbour|komşu|Our new ___ plays the piano.
exercise|egzersiz|Doctors recommend regular ___.
surprise|sürpriz|The party was a big ___.
separate|ayrı|Keep the paper and the plastic ___.
science|fen|We did an experiment in the ___ lesson.
disappear|kaybolmak|The magician made the coin ___.
business|iş|Her family has a small ___.
interesting|ilginç|That was a very ___ story.
thought|düşündüm|I ___ about your idea all day.
dangerous|tehlikeli|It is ___ to swim here.
calendar|takvim|Write the date on the ___.
experience|deneyim|Travelling is a great ___.
throughout|boyunca|It rained ___ the night.
advertisement|reklam|I saw an ___ for a new game.
foreign|yabancı|She speaks two ___ languages.
success|başarı|Hard work is the key to ___.
beginning|başlangıç|The ___ of the film was slow.
opposite|karşıt|Hot is the ___ of cold.
healthy|sağlıklı|Fruit is part of a ___ diet.
journey|yolculuk|The ___ took six hours by train.`,hard:`accommodation|konaklama|The price includes flights and ___.
embarrassed|utanmış|He was ___ when he forgot her name.
conscience|vicdan|My ___ told me to return the wallet.
rhythm|ritim|Everyone danced to the ___ of the drums.
occasionally|ara sıra|We ___ eat out, but usually cook at home.
questionnaire|anket|Please fill in this short ___.
pronunciation|telaffuz|Her French ___ is excellent.
maintenance|bakım|The lift is closed for ___.
psychology|psikoloji|He studies ___ at university.
entrepreneur|girişimci|The young ___ started her own company.
mischievous|yaramaz|The ___ puppy hid my shoe.
privilege|ayrıcalık|It is a ___ to speak to you today.
guarantee|garanti|I cannot ___ that we will win.
parliament|parlamento|The new law was discussed in ___.
schedule|program|We have a very busy ___ this week.
committee|komite|The ___ will meet on Monday.
restaurateur|lokanta işletmecisi|The ___ opened a third place in the city.
millennium|binyıl|People celebrated the new ___ with fireworks.
architecture|mimari|The old town is famous for its ___.
colleague|iş arkadaşı|I had lunch with a ___ from work.
exaggerate|abartmak|Do not ___; it was not that big.
independent|bağımsız|She is a very ___ person.
recommend|tavsiye etmek|Which book do you ___?
vacuum|elektrik süpürgesi; vakum|There is no air in a ___.
bureaucracy|bürokrasi|We lost weeks because of ___.
harass|rahatsız etmek|Nobody should ___ other people online.
chaos|kargaşa|The kitchen was in complete ___.
lieutenant|teğmen|The ___ gave the order to stop.
threshold|eşik|She stopped at the ___ of the door.
surveillance|gözetim|The building is under ___ day and night.`};
/* @kategori|tr ; soru|cevap, kolaydan zora */
const QUIZ=`@Geography|Coğrafya
What is the capital of Japan?|Tokyo
Which ocean is the largest?|The Pacific Ocean
Which continent is Egypt in?|Africa
What is the longest river in South America?|The Amazon
Which city stands on two continents, Europe and Asia?|İstanbul
What is the highest mountain above sea level?|Mount Everest
Which is the largest country by area?|Russia
What is the capital of Australia?|Canberra
Which sea is so salty that people float easily?|The Dead Sea
Which country has the city of Marrakech?|Morocco
@Science and nature|Bilim ve doğa
Which planet is called the Red Planet?|Mars
How many legs does an insect have?|Six
What do bees make?|Honey
What gas do plants take in to make food?|Carbon dioxide
What is the largest animal in the world?|The blue whale
Which part of the body pumps blood?|The heart
What is H2O?|Water
What force pulls things to the ground?|Gravity
Which planet is the largest in our solar system?|Jupiter
What is the hardest natural material?|Diamond
@History and inventions|Tarih ve buluşlar
Which people built the pyramids at Giza?|The ancient Egyptians
In which year was the Republic of Türkiye founded?|1923
Who painted the Mona Lisa?|Leonardo da Vinci
In which year did people first walk on the Moon?|1969
Which ancient city is in the story of the wooden horse?|Troy
Which wall in Germany came down in 1989?|The Berlin Wall
What did Johannes Gutenberg bring to Europe?|The printing press with movable type
Which ancient empire used Latin?|The Roman Empire
Who won Nobel Prizes in both physics and chemistry?|Marie Curie
Which ship sank in April 1912 on its first voyage?|The Titanic
@English language|İngiliz dili
What is the plural of "child"?|Children
What is the opposite of "ancient"?|Modern
How many letters are there in the English alphabet?|Twenty-six
What is the past form of "bring"?|Brought
Which word is wrong: "He don't know"?|Don't (He doesn't know)
What do we call a word that means the same as another word?|A synonym
What is the plural of "mouse", the animal?|Mice
Which silent letter does "knife" begin with?|K
What does the idiom "a piece of cake" mean?|Something very easy
What do we call a baby sheep?|A lamb
@Sport|Spor
How many players from one team are on a football pitch at the start?|Eleven
In which sport do you use a racket and a shuttlecock?|Badminton
How many rings are on the Olympic flag?|Five
How many players from one team are on a volleyball court?|Six
How long is a marathon, in full kilometres?|42 (42.195)
How many points is a shot from behind the long line in basketball?|Three
Which sport uses a bow and arrows?|Archery
How often are the Summer Olympic Games normally held?|Every four years
In which country did judo begin?|Japan
In which sport can you score a "hole in one"?|Golf
@Books and stories|Kitaplar ve hikâyeler
Who wrote Romeo and Juliet?|William Shakespeare
Which girl falls down a rabbit hole?|Alice
What does Cinderella lose at the ball?|A shoe (a glass slipper)
Which detective lives at 221B Baker Street?|Sherlock Holmes
What happens to Pinocchio's nose when he lies?|It grows
How many days does the trip in Jules Verne's famous novel take?|Eighty
Which whale does Captain Ahab hunt?|Moby Dick
Who wrote The Little Prince?|Antoine de Saint-Exupéry
In the fable, who wins the race: the hare or the tortoise?|The tortoise
Who wrote the novel Frankenstein?|Mary Shelley`;
/* @ad|sanık|suçlama ; H hikâye ; W taraf(P/D)|tanık|ifade ; E kanıt ; P/D: açılış cümlesi ; Q çapraz sorgu */
const CASES=`@The Case of the Missing Trophy|Alex, the captain of the volleyball team|taking the school trophy without permission
H:The school trophy disappeared on Friday afternoon. On Monday it was found, clean and shining, in Alex's locker. Alex says it is all a misunderstanding.
P:The trophy belonged to the whole school, and it was found in one person's locker.
D:Alex did not steal anything. Alex cleaned the trophy and wanted to bring it back on Monday.
W:P|The caretaker|I saw Alex near the trophy cabinet at four o'clock. The bag was large and heavy.
W:P|The team's rival|Alex always said the trophy looked better in a team room than in a cabinet.
W:D|The art teacher|Alex asked me on Thursday how to clean old metal.
W:D|Alex's best friend|Alex sent me a message on Friday: "It will be a surprise for Monday."
E:A photo of the empty cabinet, taken on Friday at 16.20
E:A box of metal polish with a receipt from Thursday
E:The locker key, which two people have
Q:Why did nobody ask for permission?
Q:Who else could open the locker?
@Goldilocks and the Three Bears|Goldilocks|entering a home without permission and breaking a chair
H:The Bear family went for a walk while their porridge was cooling. When they came back, one bowl was empty, one chair was broken and a girl was asleep in the smallest bed.
P:The door was closed, the house was not hers, and a small bear has no chair now.
D:Goldilocks was lost, hungry and frightened. She looked for help, not for trouble.
W:P|Baby Bear|My chair was fine in the morning. When I came home, it was in pieces.
W:P|Mother Bear|We never leave the door open. I remember closing it.
W:D|A woodcutter|It is easy to get lost in that forest. I found two lost children there last year.
W:D|Goldilocks's grandmother|She always knocks. She told me she knocked three times.
E:One broken chair with an old crack in the leg
E:An empty bowl and a spoon
E:A map of the forest with no signs near the house
Q:Did Goldilocks try to fix the chair or leave a note?
Q:Was the chair already weak?
@The Wolf and the Straw House|Mr Wolf|destroying a house on purpose
H:A straw house fell down on a windy morning. The owner, a young pig, says the wolf blew it down. The wolf says he had a cold and only wanted to borrow some sugar.
P:Mr Wolf visited two houses that week, and both houses fell down.
D:A strong wind, a weak house and a bad cold are not a crime.
W:P|The first pig|He said, "I will huff and I will puff!" I heard it clearly.
W:P|The second pig|He came to my house the next day, and it fell down, too.
W:D|The doctor|Mr Wolf visited me that week. He was sneezing all the time.
W:D|The weather reporter|There were very strong winds in the area that morning.
E:A cup with the words "Sugar, please" on a small note
E:A bill that shows the house was built in one day
E:A weather report for the week
Q:Why did Mr Wolf visit so early in the morning?
Q:Did the builder warn the pig about the wind?
@The Robot That Did the Homework|Sam, a student|using a robot to do homework and saying it was original work
H:Ten students gave the teacher the same essay with the same three mistakes. All of them know Sam, who has a homework robot called Bolt.
P:Sam gave the robot to other students and never told the teacher.
D:Sam built the robot to explain homework, not to write it. The others used it in the wrong way.
W:P|The English teacher|Ten essays had the same strange sentence: "I am a happy human."
W:P|A classmate|Sam told me, "Bolt can finish it in one minute."
W:D|The computer teacher|The robot's first screen says: "Use me to learn, not to copy."
W:D|Bolt, the robot|My records show that Sam's own essay took two hours.
E:Ten essays with the same mistakes
E:A photo of the robot's warning screen
E:Bolt's record of who used it and when
Q:Did Sam know what the others were doing?
Q:Is a warning on a screen enough?
@The Noisy Neighbour|Mrs Melody, a music teacher|making too much noise late at night
H:For two weeks, people in Rose Street could not sleep. Loud trumpet music came from number seven every night at eleven. Mrs Melody lives there with a clever parrot.
P:The music came from her house, on her trumpet, every single night.
D:Mrs Melody goes to bed at ten. Someone else in the house has learned the song.
W:P|The baker|I start work at four in the morning. I did not sleep for two weeks!
W:P|A student from next door|I saw a light in her window and heard the same song again and again.
W:D|The animal doctor|Some parrots can copy sounds very well, even music.
W:D|Mrs Melody's sister|I called her at eleven one night. She was sleeping, but I heard a trumpet.
E:A video with sound but no picture of the player
E:A page from a diary: "Taught the parrot a new song today"
E:A list of eleven complaints from neighbours
Q:Who is responsible for a pet that makes noise?
Q:Why did nobody ring the doorbell?`;
/* soru|tr|hipotez|değiştirilen|ölçülen|sabit tutulan;|malzeme;|adım;|neden */
const SCIENCE=`Which paper towel holds the most water?|Hangi kâğıt havlu en çok su çeker?|the thickest towel will hold the most water|the brand of paper towel|the amount of water in the towel (ml)|size of the towel;amount of water in the bowl;time in the water|three brands of paper towel;a measuring cup;a bowl;water;a timer|Cut the towels to the same size;Put 100 ml of water in the bowl;Put one towel in for 20 seconds;Take it out and measure the water that is left;Repeat three times for each brand|The small spaces between the paper fibres pull water in.
Does the colour of light change how plants grow?|Işığın rengi bitki büyümesini etkiler mi?|plants under clear plastic will grow taller than plants under green plastic|the colour of the plastic cover|the height of the plant (cm)|type of seed;amount of water;amount of soil;place|bean seeds;small pots;soil;clear, red, blue and green plastic sheets;a ruler|Plant two seeds in each pot;Cover each pot with a different colour;Put all pots by the same window;Give the same amount of water every two days;Measure the plants for three weeks|Leaves use some colours of light better than others.
How does the temperature of water change how fast sugar dissolves?|Su sıcaklığı şekerin çözünme hızını nasıl etkiler?|sugar will dissolve faster in warm water|the temperature of the water|the time until the sugar disappears (seconds)|amount of water;amount of sugar;speed of stirring|sugar cubes;three glasses;cold, room-temperature and warm water;a thermometer;a timer|Fill three glasses with the same amount of water;Measure the temperature of each glass;Drop one sugar cube in and start the timer;Stir gently in the same way;Write the time and repeat three times|Warm water particles move faster and hit the sugar more often.
Which shape makes the strongest paper bridge?|Hangi şekil en sağlam kâğıt köprüyü yapar?|a folded bridge will carry more coins than a flat one|the shape of the paper|the number of coins the bridge holds|type of paper;distance between the books;place of the coins|A4 paper;books;coins;a ruler|Put two stacks of books 20 cm apart;Make a flat, a curved and a folded bridge;Add coins one by one in the middle;Stop when the bridge falls;Repeat three times and find the average|Folds share the weight and stop the paper from bending.
Does the length of a string change how a pendulum swings?|İpin uzunluğu sarkacın salınımını değiştirir mi?|a longer string will make the pendulum swing more slowly|the length of the string|the time for ten swings (seconds)|weight at the end;angle at the start;number of swings|string;a small weight;tape;a ruler;a timer|Tie the weight to a 20 cm string;Fix the string to the edge of a table;Pull it to a small angle and let it go;Time ten swings;Repeat with 40 cm and 60 cm|The weight has a longer way to travel when the string is long.
Which material keeps a drink warm the longest?|Hangi malzeme içeceği en uzun süre sıcak tutar?|wool will keep the water warm longer than paper|the material around the cup|the temperature after 30 minutes (°C)|amount of water;type of cup;starting temperature|four equal cups;wool, paper, foil and plastic wrap;warm water;a thermometer;a timer|Cover three cups with different materials and leave one plain;Ask an adult to pour the same warm water into each cup;Measure the temperature at the start;Measure again every ten minutes;Compare the results in a line graph|Air trapped in some materials slows down the loss of heat.
Does music help us remember words?|Müzik kelime hatırlamaya yardım eder mi?|students will remember more words in silence than with loud music|the sound in the room|the number of words remembered|number of words;time to study;difficulty of the lists|three lists of 15 English words;a music player;a timer;paper|Ask classmates to join and explain the test;Give one minute to study a list in silence;Ask them to write the words they remember;Repeat with quiet music and then with loud music;Use a different list each time and find the average|Our attention is limited, and some sounds take a part of it.
What makes bread go mouldy faster?|Ekmek hangi koşulda daha hızlı küflenir?|bread in a warm and wet place will get mould first|the place where the bread is kept|the number of days until mould appears|type of bread;size of the piece;type of bag|slices of the same bread;clear bags that stay closed;labels;a little water;gloves|Put one slice in each bag and close it with tape;Keep one dry, one wet, one warm and one in the fridge;Write the date on each bag;Take a photo every day without opening the bags;Throw the closed bags away at the end|Mould is a living thing, and it needs water and warmth.
How does the surface change how far a toy car goes?|Yüzey, oyuncak arabanın gittiği mesafeyi nasıl etkiler?|the car will go furthest on a smooth floor|the surface|the distance the car travels (cm)|height of the ramp;the car;starting point|a toy car;a board for a ramp;a carpet, a towel and a smooth floor;a measuring tape|Build a ramp with two books;Let the car go without pushing it;Measure how far it goes on the smooth floor;Repeat on the carpet and the towel;Do each test three times|Rough surfaces create more friction and slow the car down.
Can we clean dirty water with simple materials?|Basit malzemelerle kirli su temizlenir mi?|a filter with more layers will make the water clearer|the number of layers in the filter|how clear the water looks (1 to 5)|amount of dirty water;size of the bottle;speed of pouring|plastic bottles;sand;small stones;cotton;coffee filters;water with soil|Cut the bottles with an adult and turn the top part upside down;Fill the first filter with cotton only;Add sand and stones to the second one;Pour the same dirty water slowly;Compare the colour, and never drink the water|Each layer catches pieces of a different size.
Do we react faster to sound or to light?|Sese mi ışığa mı daha hızlı tepki veririz?|people will catch the ruler faster when they hear a sound|the type of signal|where the ruler is caught (cm)|the ruler;the hand;height of the ruler|a 30 cm ruler;a chair;a notebook|Hold the ruler above your friend's open fingers;Drop it without a word and let your friend catch it by sight;Write the number where it is caught;Repeat with closed eyes and say "now" when you drop it;Do each test five times|The signal travels from the eye or ear to the brain and then to the hand.
Which soil holds water best?|Hangi toprak suyu en iyi tutar?|soil with dead leaves will hold more water than sand|the type of soil|the water that comes out (ml)|amount of soil;amount of water;waiting time|sand, garden soil and soil with leaves;plastic cups with small holes;a measuring cup;water|Put the same amount of soil in each cup;Hold the cup above a measuring cup;Pour in 100 ml of water;Wait five minutes and measure the water that came out;Repeat three times|Small spaces and dead leaves act like a sponge.`;
const BOOKQ={story:['Which moment in this part surprised you the most?','Which character would you like as a friend? Why?','What does the main character want, and what stops them?','Would you make the same decision as the main character?','How does the place change the mood of the story?','What do you think will happen next? Find a clue.','Which sentence would you put on a poster?','If you could change one event, what would it be?','What does this story say about friendship, fear or freedom?','Is the ending fair? Does it need to be?','Which character changes the most?','What question would you ask the writer?'],
fact:['Which fact surprised you the most?','What did you already know about this subject?','Do you agree with the writer? Why or why not?','Which example explained the idea best?','What information is missing?','How could you check one fact from this part?','Who should read this book?','What will you do differently after reading it?','Which chapter would you teach to a younger student?','What question would you ask the writer?','Which picture, table or story helped you most?','What is the most important idea in one sentence?']};
/* @tür|tr ; başlıklar ; röportaj soruları ; ilk cümle ; gövde ; bitiş   {t} konu {p} yer {d} gün */
const NEWS=`@event|Etkinlik haberi
T:{T} Brings the School Together;Big Day for {T};Students Smile at {T}
L:Students, teachers and families came together for {t} at {p} on {d}.
B:The day began with a short welcome speech. After that, everyone took part in different activities. "[Write what a student said]," said [name], a student from class [class].
B:The organisers worked for [number] weeks to prepare the event. They thanked all the volunteers for their help.
E:The next event will be in [month]. Everyone who wants to help can speak to [name].
Q:How did you prepare for this day?;What was the most difficult part?;Which moment will you remember?;What would you change next time?;How did you feel at the end?
@problem|Sorun ve çözüm haberi
T:Students Look for Answers to {T};{T}: What Can We Do?;A New Plan for {T}
L:{T} has become an important question at {p}, and students decided on {d} to look for a solution.
B:"[Write what a student said about the problem]," said [name]. Many students agree that something must change.
B:A small group has made a plan with three steps: [step one], [step two] and [step three]. The school office said it will read the plan.
E:The group will share its results in [month]. New ideas are welcome.
Q:When did you first notice the problem?;Who does it affect the most?;What have you tried so far?;What do you need from the school?;How will you know that the plan works?
@person|Portre ve röportaj
T:Meet the Person Behind {T};{T}: A Story of Hard Work;Five Minutes with {T}
L:Everyone at {p} knows {t}, but few people know the whole story. On {d}, our reporters asked some questions.
B:It all started when [write how it began]. "[Write a sentence from the interview]," our guest told us with a smile.
B:A normal day begins at [time] and is full of [activities]. The best part, we learned, is [best part].
E:Our guest has one piece of advice for students: "[advice]."
Q:How did it all begin?;What does a normal day look like?;What is the best part of what you do?;Was there a time when you wanted to stop?;What advice do you have for students?
@sport|Spor haberi
T:Great Match at {P};{T}: Hearts, Goals and Team Spirit;Nobody Sat Down During {T}
L:The players gave everything they had in {t} at {p} on {d}.
B:The first half was [fast / quiet / close]. After the break, [team] played with more energy and the score changed to [score].
B:"[Write what the captain said]," said the captain after the match. Supporters sang until the last minute.
E:The team will play again on [date]. Training continues every [day].
Q:How did you feel before the match?;What was the turning point?;Which player surprised you?;What will you practise this week?;What do you want to say to your supporters?`;
/* yer|tr|bilmece|görev */
const HUNT=`the library|kütüphane|I am full of stories, but I never speak. Be quiet when you visit me.|Find a book with a colour in its title and write the title.
the canteen|kantin|Hungry people run to me when the bell rings.|Write five foods or drinks you can see, in English.
the school garden|okul bahçesi|I have no roof, but I have fresh air and running feet.|Describe the weather in three sentences.
the science lab|fen laboratuvarı|Glass, water and big questions live here.|Name four objects in this room in English.
the main door|ana kapı|I say hello in the morning and goodbye in the afternoon.|Count the steps from here to the nearest window.
the gym|spor salonu|Balls fly here and shoes sing on the floor.|Do ten jumps and count aloud in English.
the music room|müzik odası|I have keys, but they do not open doors.|Sing one line of an English song together.
the art room|resim atölyesi|Colours sleep here until someone wakes them up.|Draw an animal in one minute. Your friends guess it.
the notice board|ilan panosu|Everybody reads me, but I am not a book.|Find a date on the board and say it in English.
the stairs|merdiven|I go up and down, but I never move.|Say one adjective on every step, up to ten.
the teachers' room|öğretmenler odası|Tea, exams and secrets are behind this door. Always knock!|Ask a teacher: "What was your favourite subject?" Write the answer.
the computer room|bilgisayar odası|I have many mice, but no cat visits me.|Spell KEYBOARD without looking.
the head teacher's office|müdür odası|The captain of the ship works here.|Write one polite question for the head teacher.
the water fountain|su sebili|I am always running, but I never get tired. Drink me!|Finish the sentence in three ways: "We need water because..."`;
const CODES={4:['BOOK','STAR','TEAM','IDEA'],5:['SMILE','DREAM','LIGHT','BRAVE'],6:['FRIEND','SCHOOL','WINNER','SUMMER'],7:['ENGLISH','JOURNEY','FREEDOM','CULTURE'],8:['TREASURE','TOGETHER','LANGUAGE','CREATIVE']};
/* ürün|tr|sorun|kime|nasıl çalışır|slogan|fiyat|maliyet (kurgusal kredi) */
const PITCH=`a bag that charges your phone|telefon şarj eden çanta|Our phones die in the middle of the day.|students and travellers|A small solar panel on the bag fills a battery inside.|Carry your power.|60|35
a homework planner app|ödev planlama uygulaması|Students forget homework or start too late.|secondary school students|You add a task, and the app divides it into small daily steps.|Small steps, no stress.|5|2
a lunch box that tells the time|saati gösteren beslenme kutusu|Children do not finish their lunch, because they talk and play.|parents of young children|Soft lights show how much lunch time is left.|Eat, smile, play.|25|14
a plant that asks for water|su isteyen saksı|People forget to water their plants.|busy families and offices|A sensor in the pot shows a sad or a happy face.|Listen to your plant.|30|17
a second-hand uniform shop|ikinci el forma dükkânı|Uniforms are expensive, and children grow quickly.|families at our school|Families bring clean uniforms and get points for another size.|Grow, swap, go.|10|4
a quiet corner tent for schools|okullar için sessiz köşe çadırı|Schools are noisy, and some students need a calm place.|schools and libraries|A light tent blocks part of the noise and opens in one minute.|One minute of quiet.|80|50
a reusable food wrap|tekrar kullanılabilir gıda örtüsü|We throw away too much plastic and foil.|people who take lunch to work or school|A washable cloth with natural wax keeps food fresh.|Wrap it again.|12|5
a language exchange club card|dil değişim kulübü kartı|Students want to speak English but have no partner.|language learners in our town|The card shows your level and hobbies and finds you a partner.|Speak more, fear less.|8|3
a bicycle light that never gets lost|kaybolmayan bisiklet lambası|Bicycle lights are easy to lose or forget.|cyclists of all ages|The light is inside the handlebar and turns on in the dark.|Be seen. Be safe.|22|12
a story box for grandparents|büyükanneler için hikâye kutusu|Family stories are lost, because nobody records them.|families who live far from each other|One big button records a story and sends it to the family.|Every family is a book.|45|28`;
const ACTS={song:['Şarkı','Here comes a voice you will remember','Wasn\'t that beautiful?'],dance:['Dans','Clear the floor, because it is time to dance','I am tired just from watching!'],magic:['Sihir','Watch closely, because nothing is what it seems','I still do not know how that worked.'],music:['Enstrüman','Close your eyes and listen','What a wonderful sound!'],poem:['Şiir','Sometimes a few words are enough','Let those words stay with you for a moment.'],comedy:['Komedi','Get ready to laugh','My face hurts from smiling!'],drama:['Kısa oyun','The stage is now a different world','Give them another round of applause!'],sport:['Akrobasi ve spor','Please do not try this at home','That was amazing!'],other:['Diğer','Here is something you have never seen before','Only at our school!']};
const api={SPEECH,SPELL,QUIZ,CASES,SCIENCE,BOOKQ,NEWS,HUNT,CODES,PITCH,ACTS};if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKACTDATA=api;
})(typeof window!=='undefined'?window:null);
