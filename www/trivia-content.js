(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKTRIVIABANK=api;})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const special=[
  ['Video games','Videogiochi'],['Films','Cinema'],['TV series','Serie TV'],['Sports','Sport'],
  ['Football','Calcio'],['Literature','Letteratura'],['Teen trivia','Trivia per ragazzi'],
  ['Animation & anime','Animazione e anime'],['Fashion','Moda']
 ];
 const countries=`AD Andorra la Vella
AE Abu Dhabi
AF Kabul
AL Tirana
AM Yerevan
AO Luanda
AR Buenos Aires
AT Vienna
AU Canberra
AZ Baku
BA Sarajevo
BD Dhaka
BE Brussels
BG Sofia
BH Manama
BN Bandar Seri Begawan
BR Brasília
BT Thimphu
BW Gaborone
BY Minsk
CA Ottawa
CH Bern
CL Santiago
CN Beijing
CO Bogotá
CR San José
CU Havana
CY Nicosia
CZ Prague
DE Berlin
DK Copenhagen
DO Santo Domingo
DZ Algiers
EC Quito
EE Tallinn
EG Cairo
ES Madrid
ET Addis Ababa
FI Helsinki
FJ Suva
FR Paris
GB London
GE Tbilisi
GH Accra
GR Athens
GT Guatemala City
HN Tegucigalpa
HR Zagreb
HU Budapest
IE Dublin
IN New Delhi
IQ Baghdad
IR Tehran
IS Reykjavík
IT Rome
JM Kingston
JO Amman
JP Tokyo
KE Nairobi
KG Bishkek
KH Phnom Penh
KR Seoul
KW Kuwait City
KZ Astana
LA Vientiane
LB Beirut
LT Vilnius
LU Luxembourg
LV Riga
MA Rabat
MD Chișinău
ME Podgorica
MG Antananarivo
MK Skopje
MM Naypyidaw
MN Ulaanbaatar
MR Nouakchott
MT Valletta
MX Mexico City
MY Kuala Lumpur
NG Abuja
NI Managua
NO Oslo
NP Kathmandu
NZ Wellington
OM Muscat
PA Panama City
PE Lima
PH Manila
PK Islamabad
PL Warsaw
PT Lisbon
PY Asunción
QA Doha
RO Bucharest
RS Belgrade
RU Moscow
SA Riyadh
SE Stockholm
SG Singapore
SI Ljubljana
SK Bratislava
SN Dakar
TH Bangkok
TN Tunis
TR Ankara
UA Kyiv
US Washington, D.C.
UY Montevideo
UZ Tashkent
VE Caracas
VN Hanoi
`;
 // Countries with multiple capitals or disputed capital status are omitted.
 const elements=`H Hydrogen Idrogeno
He Helium Elio
Li Lithium Litio
Be Beryllium Berillio
B Boron Boro
C Carbon Carbonio
N Nitrogen Azoto
O Oxygen Ossigeno
F Fluorine Fluoro
Ne Neon Neon
Na Sodium Sodio
Mg Magnesium Magnesio
Al Aluminium Alluminio
Si Silicon Silicio
P Phosphorus Fosforo
S Sulfur Zolfo
Cl Chlorine Cloro
Ar Argon Argon
K Potassium Potassio
Ca Calcium Calcio
Sc Scandium Scandio
Ti Titanium Titanio
V Vanadium Vanadio
Cr Chromium Cromo
Mn Manganese Manganese
Fe Iron Ferro
Co Cobalt Cobalto
Ni Nickel Nichel
Cu Copper Rame
Zn Zinc Zinco
Ga Gallium Gallio
Ge Germanium Germanio
As Arsenic Arsenico
Se Selenium Selenio
Br Bromine Bromo
Kr Krypton Kripton
Rb Rubidium Rubidio
Sr Strontium Stronzio
Y Yttrium Ittrio
Zr Zirconium Zirconio
Nb Niobium Niobio
Mo Molybdenum Molibdeno
Ru Ruthenium Rutenio
Rh Rhodium Rodio
Pd Palladium Palladio
Ag Silver Argento
Cd Cadmium Cadmio
In Indium Indio
Sn Tin Stagno
Sb Antimony Antimonio
Te Tellurium Tellurio
I Iodine Iodio
Xe Xenon Xeno
Cs Caesium Cesio
Ba Barium Bario
W Tungsten Tungsteno
Pt Platinum Platino
Au Gold Oro
Hg Mercury Mercurio
Pb Lead Piombo
U Uranium Uranio`;
 const FIX={'Stars only':'Mushroom houses','Dragonoid only':'Skyress'};
 const THIRD={
  "What is the capital of Turkey?": "Bursa",
  "Which is the biggest ocean?": "The Arctic Ocean",
  "Which river flows through London?": "The Nile",
  "On which continent is Egypt?": "South America",
  "What is the highest mountain in Turkey?": "Mount Süphan",
  "Which country has the most people in the world (2020s)?": "Indonesia",
  "What is the smallest country in the world?": "San Marino",
  "Which desert is the largest hot desert?": "The Mojave",
  "Istanbul is on two continents. Which ones?": "Asia and Australia",
  "Which country has the most time zones (including territories)?": "Australia",
  "How many legs does a spider have?": "Twelve",
  "What do bees make?": "Butter",
  "Which planet is known as the Red Planet?": "Saturn",
  "What gas do plants take in from the air?": "Nitrogen",
  "What is the hardest natural material?": "Marble",
  "How long does light from the Sun take to reach Earth?": "About 8 days",
  "What is the largest organ of the human body?": "The heart",
  "Water boils at what temperature at sea level?": "80 °C",
  "Which scientist developed the theory of relativity?": "Galileo Galilei",
  "What is the closest star to Earth?": "Proxima Centauri",
  "Which Turkish scientist created a famous COVID-19 vaccine with her husband?": "Gazi Yaşargil",
  "Which Turkish scientist won the Nobel Prize in Chemistry in 2015?": "Feryal Özel",
  "Who founded the Republic of Turkey?": "Celal Bayar",
  "In which year did the Republic of Turkey begin?": "1950",
  "Which Ottoman sultan conquered Constantinople in 1453?": "Sultan Abdülhamid II",
  "Who was the first person to walk on the Moon?": "John Glenn",
  "Which ancient city in Turkey is famous for its wooden horse story?": "Hierapolis",
  "Which wall fell in 1989?": "The Wall of Constantinople",
  "Göbeklitepe is famous because it is...": "the largest Roman theatre",
  "Which document, signed in 1215 in England, limited the power of the king?": "The Domesday Book",
  "How many players are in a football team on the pitch?": "Twelve",
  "How often are the Summer Olympic Games held?": "Every five years",
  "In which sport do you hear \"love\" when the score is zero?": "Volleyball",
  "Turkey's national women's volleyball team is famously called...": "The Queens of the Court",
  "In which country did football as we know it (modern rules) start?": "Spain",
  "Which Turkish athlete became famous at the 2024 Olympics for shooting without special glasses?": "Mete Gazoz",
  "Who painted the Mona Lisa?": "Michelangelo",
  "Who wrote Romeo and Juliet?": "Jane Austen",
  "Which famous Dutch painter cut off part of his own ear?": "Vermeer",
  "Which Turkish writer won the Nobel Prize in Literature in 2006?": "Elif Şafak",
  "Who wrote the Harry Potter books?": "J.R.R. Tolkien",
  "Which composer continued to write music after he became deaf?": "Vivaldi",
  "Mimar Sinan is famous for designing...": "the Hagia Sophia",
  "What does \"www\" stand for?": "World Wide Wire",
  "Which company makes the iPhone?": "Nokia",
  "What does \"AI\" stand for?": "Applied Interaction",
  "What was the name of Turkey's first domestically produced car brand launched in 2023?": "Murat",
  "Who is often called the father of the World Wide Web?": "Alan Turing",
  "Which fruit is yellow and long?": "A plum",
  "Which country is pizza originally from?": "Greece",
  "Which drink do Turkish people drink most, by cups per person?": "Cola",
  "Baklava is made with thin layers of dough called...": "rice",
  "Which spice is the most expensive in the world by weight?": "Vanilla",
  "Which animal is the largest on Earth?": "The giraffe",
  "What do you call a baby cat?": "A foal",
  "How many hearts does an octopus have?": "Four",
  "Which bird can fly backwards?": "The owl",
  "The Van cat from Turkey is famous for...": "climbing tall trees",
  "Which animal sleeps standing up and can run soon after birth?": "The cat",
  "How many planets are in our solar system?": "Ten",
  "What is the name of Earth's natural satellite?": "Europa",
  "Who was Turkey's first astronaut to go to space (2024)?": "Ali Kuşçu",
  "How many letters are in the English alphabet?": "28",
  "Which language has the most native speakers?": "Arabic",
  "Turkish uses the Latin alphabet since which year?": "1938",
  "English belongs to which language family?": "Slavic",
  "Turkish is an \"agglutinative\" language. What does that mean?": "Every word has only one syllable",
  "Which band sang \"Yellow Submarine\"?": "The Rolling Stones",
  "Which Turkish singer is known as \"Megastar\"?": "Ajda Pekkan",
  "How many strings does a standard guitar have?": "Five",
  "Sezen Aksu is often called...": "the Star of the Bosphorus",
  "Which sea is in the north of Turkey?": "The Caspian Sea",
  "Cappadocia is famous for...": "sandy beaches",
  "Pamukkale is famous for its...": "black sand beaches",
  "Which Turkish city was the first capital of the Ottoman Empire after Söğüt?": "İznik",
  "How many days are in a leap year?": "360",
  "What is the main colour of a London bus?": "Green",
  "What is the most spoken language on the internet?": "German",
  "In which country is the Taj Mahal?": "Bangladesh",
  "What does a \"polyglot\" mean?": "A person who travels a lot",
  "What is the name of the effect where people think they are better at something than they are?": "The Domino effect",
  "What colour is the flag of Turkey?": "Yellow and blue",
  "What is the capital of the United Kingdom?": "Liverpool",
  "Which country has the shape of a boot?": "Norway",
  "What is the longest river in the world (by most measures)?": "The Mississippi",
  "How many continents are there?": "Eight",
  "What do we call a scientist who studies the stars and planets?": "A chemist",
  "What part of the plant makes food using sunlight?": "The stem",
  "Which blood type is called the \"universal donor\"?": "B positive",
  "What does DNA stand for?": "Dynamic nuclear acid",
  "Who invented the printing press in Europe around 1440?": "Galileo Galilei",
  "Which famous ship sank in 1912 after hitting an iceberg?": "The Santa Maria",
  "The Silk Road connected China with...": "Antarctica",
  "In basketball, how many points is a shot from behind the long line?": "One",
  "Which country has won the most FIFA World Cups?": "Argentina",
  "Which instrument has 88 keys?": "The trumpet",
  "Who wrote \"Don Quixote\"?": "William Shakespeare",
  "What do we call a small program you download on your phone?": "A cable",
  "What does \"USB\" stand for?": "Unified Signal Base",
  "Which country is famous for sushi?": "Mexico",
  "Which animal is known as the \"king of the jungle\"?": "The wolf",
  "Which city is famous for İskender kebab?": "Kayseri",
  "Ephesus (Efes) is near which modern city?": "Edirne",
  "What is the opposite of \"ancient\"?": "Tiny",
  "How many minutes are in an hour?": "Twenty-four",
  "Which organisation gives the Nobel Prizes?": "The Olympic Committee",
  "What colour is Pac-Man?": "Red",
  "What does Mario wear on his head?": "A straw hat",
  "What is the name of Mario's brother?": "Toad",
  "What colour is Sonic the Hedgehog?": "Green",
  "In Minecraft, what do you use to break blocks quickly?": "A hammer",
  "What animal is Yoshi?": "A lizard",
  "What do you collect in Super Mario games?": "Shells",
  "Which Pokémon is yellow and has red cheeks?": "Bulbasaur",
  "In Minecraft, what green creature explodes?": "A Spider",
  "What shape are the blocks in Tetris made of?": "Hexagons",
  "Which company makes the PlayStation?": "Sega",
  "Which company makes the Xbox?": "Nintendo",
  "Who is the princess that Mario usually rescues?": "Princess Rosalina",
  "What is the name of the hero in The Legend of Zelda games?": "Sheik",
  "Which country did Tetris come from?": "The UK",
  "In Among Us, what are the bad players called?": "Detectives",
  "In Fortnite, how many players start a normal Battle Royale match?": "50",
  "In Minecraft, which block do you need to make a Nether portal?": "Diamond",
  "What kind of animal is Crash Bandicoot?": "A kangaroo",
  "What is the name of the fox who flies with Sonic?": "Amy",
  "What do you build and decorate in Animal Crossing: New Horizons?": "A racing car",
  "In which game do you \"catch them all\"?": "Minecraft",
  "What is the best-selling video game of all time?": "The Sims",
  "Which company created Mario?": "Sony",
  "Who designed Super Mario and The Legend of Zelda?": "Hironobu Sakaguchi",
  "What was the first name of Mario when he appeared in Donkey Kong (1981)?": "Captain Red",
  "In which city is GTA V mainly set?": "San Fierro",
  "What is the name of the robot sidekick in Portal that turns out to be the villain?": "SHODAN",
  "Which game series features the character Master Chief?": "Half-Life",
  "What does \"NPC\" stand for?": "New personal code",
  "In Pokémon, what type is strong against Water-type?": "Bug",
  "What do players call a hidden message or secret in a game?": "A secret agent",
  "What is the name of the open world in The Legend of Zelda: Breath of the Wild?": "Skyrim",
  "In Minecraft, what is the name of the final boss in The End?": "The Elder Guardian",
  "Which game made \"Battle Royale\" hugely popular in 2017?": "Counter-Strike",
  "What does \"speedrunning\" mean?": "Talking quickly in an online game",
  "Which 1972 arcade game is often called the first commercially successful video game?": "Tetris",
  "Which Japanese company originally started by making playing cards in 1889?": "Bandai",
  "Who created the Metal Gear series?": "Satoru Iwata",
  "In The Last of Us, what causes the outbreak?": "A solar storm",
  "What is the name of the main character in the Witcher games?": "Vesemir",
  "Which game studio made Elden Ring?": "Capcom",
  "What does \"DLC\" stand for?": "Double-level challenge",
  "In Red Dead Redemption 2, who is the main character?": "Micah Bell",
  "What do people mean by \"pay-to-win\"?": "The game is free for everyone",
  "Which game's soundtrack was created by the composer known as C418?": "Celeste",
  "In what year did the Nintendo Entertainment System (Famicom) first launch in Japan?": "1985",
  "Which game is credited with popularising the \"Metroidvania\" label along with Metroid?": "Super Mario World",
  "What was the name of the 1983 crash that nearly destroyed the North American games market?": "The console war",
  "Which studio developed the Half-Life series?": "Bungie",
  "\"The cake is a lie\" is a famous line from which game?": "Half-Life",
  "In BioShock, which phrase reveals that the player has been controlled all along?": "\"All your base are belong to us\"",
  "Which 1980 game was designed by Toru Iwatani, partly inspired by a pizza with a slice missing?": "Space Invaders",
  "What is the term for the feeling of disconnect when gameplay contradicts a game's story?": "Pixelated memory",
  "In Finding Nemo, what kind of animal is Nemo?": "A crab",
  "What colour is Shrek?": "Purple",
  "In The Lion King, what is the name of the young lion?": "Scar",
  "What is the name of the snowman in Frozen?": "Hans",
  "In Toy Story, what is the name of the cowboy?": "Jessie",
  "Which superhero is also called \"the Web-Slinger\"?": "Wonder Woman",
  "In Harry Potter, what sport do students play on brooms?": "Basketball",
  "What does E.T. want to do in the film?": "Drive a car",
  "In which city does Batman protect people?": "Chicago",
  "What is the name of Harry Potter's owl?": "Fawkes",
  "In Toy Story, what does Buzz Lightyear say?": "\"May the Force be with you.\"",
  "In which film does a girl called Dorothy follow a yellow brick road?": "Peter Pan",
  "What is the name of the magic school in Harry Potter?": "Camelot",
  "What kind of creature is Gollum obsessed with? His…": "silver crown",
  "In Jurassic Park, what animals come back to life?": "Sharks",
  "Who is Luke Skywalker's father in Star Wars?": "Emperor Palpatine",
  "What is the name of the ship in Titanic?": "The Olympic",
  "Who directed Jurassic Park and E.T.?": "Ridley Scott",
  "Which film is the highest-grossing of all time (not adjusted for inflation)?": "Star Wars",
  "In The Matrix, which pill does Neo take?": "The yellow pill",
  "What is the name of the hobbit who carries the ring in The Lord of the Rings?": "Pippin Took",
  "In Back to the Future, what car is used as a time machine?": "A Mini Cooper",
  "Which Marvel hero carries a shield with a star on it?": "Hulk",
  "What is the name of Iron Man when he isn't wearing the suit?": "Clark Kent",
  "In Inside Out, which emotion is blue?": "Joy",
  "Which famous award is a golden statue called Oscar?": "The Emmy",
  "In Home Alone, where are Kevin's family going without him?": "Madrid",
  "Which film by Christopher Nolan is about entering people's dreams?": "Memento",
  "Which 2019 South Korean film won the Oscar for Best Picture?": "The Handmaiden",
  "Who composed the music for Star Wars, Jaws and Harry Potter?": "Howard Shore",
  "In The Shawshank Redemption, how does Andy escape from prison?": "Over the wall with a ladder",
  "Which actor played Jack in Titanic?": "Johnny Depp",
  "What is the name of the computer in 2001: A Space Odyssey?": "VIKI",
  "In which film does Tom Hanks say \"Life is like a box of chocolates\"?": "Apollo 13",
  "Which Turkish film by Nuri Bilge Ceylan won the Palme d'Or in 2014?": "Three Monkeys",
  "What is the \"MacGuffin\" in a film?": "A very expensive camera",
  "Which 1941 film is often called the greatest film ever made, and starts with the word \"Rosebud\"?": "Gone with the Wind",
  "Which director is known as \"the Master of Suspense\"?": "Billy Wilder",
  "What is a \"jump cut\"?": "A film shown at double speed",
  "What does the term \"auteur theory\" suggest?": "Music matters more than pictures",
  "Which 1927 German film directed by Fritz Lang shows a futuristic city and a robot?": "M",
  "In Friends, where do the friends often drink coffee?": "The Peach Pit",
  "What colour is SpongeBob SquarePants?": "Blue",
  "Where does SpongeBob live?": "In a sunken ship",
  "In Friends, how many main characters are there?": "Five",
  "What is the name of the paper company in The Office (US)?": "Prestige Worldwide",
  "In Brooklyn Nine-Nine, what is Jake Peralta's job?": "Lawyer",
  "In The Simpsons, what is the name of the father?": "Moe",
  "In Stranger Things, what is the name of the girl with powers?": "Robin",
  "In The Big Bang Theory, what is Sheldon's job?": "Chemist",
  "What do Sheldon and his friends love to play on Fridays?": "Cricket",
  "In which fictional town is Stranger Things set?": "Twin Peaks",
  "In Friends, which character says \"How you doin'?\"": "Monica",
  "In The Office (US), who is the regional manager?": "Andy Bernard",
  "In Parks and Recreation, which city does Leslie Knope work for?": "Eagleton",
  "In Community, what is the name of the college?": "City College",
  "In Brooklyn Nine-Nine, what is Captain Holt's dog called?": "Buddy",
  "In Doctor Who, what is the name of the Doctor's time machine?": "The Millennium Falcon",
  "Which British series is about a detective living at 221B Baker Street?": "Endeavour",
  "In 7th Heaven, what is the father's job?": "He is a doctor",
  "How many children do the Camdens have at the start of 7th Heaven?": "Two",
  "Which show follows a chemistry teacher who becomes a criminal?": "The Wire",
  "In The Crown, whose life does the series follow?": "Queen Mary",
  "What does \"binge-watching\" mean?": "Watching a show with friends once a week",
  "Which streaming series is about a deadly competition based on children's games in South Korea?": "All of Us Are Dead",
  "In The Office, which character often looks directly at the camera after strange moments?": "Oscar Martinez",
  "Which Turkish historical series about Ertuğrul Gazi became popular around the world?": "Payitaht: Abdülhamid",
  "What is a \"spin-off\"?": "The last episode of a show",
  "What is a \"cliffhanger\"?": "A character who climbs mountains",
  "The Office (US) is an adaptation of a British series created by whom?": "Matt Lucas and David Walliams",
  "What does it mean when a show \"jumps the shark\"?": "It wins an important award",
  "What colour is Pikachu?": "Green",
  "In Avatar: The Last Airbender, what is the name of the young Avatar?": "Iroh",
  "What is the name of Aang's flying bison?": "Hawky",
  "Who is Ash Ketchum's first Pokémon?": "Charmander",
  "In Pokémon, what does Ash want to become?": "A Gym Leader",
  "How many elements (bending types) are there in Avatar: The Last Airbender?": "Five",
  "Which nation is Prince Zuko from?": "The Air Nomads",
  "In The Legend of Korra, which city does Korra move to?": "Zaofu",
  "What is Korra's animal companion?": "Pabu, a fire ferret",
  "In Bakugan, what do the balls turn into when you throw them?": "Trees",
  "What do players shout to start a battle in Beyblade?": "\"Here we go!\"",
  "What is the name of the boy hero in Beyblade (the first series)?": "Kai",
  "In Pokémon, which Pokémon always follows Ash and refuses to go into its Poké Ball?": "Snorlax",
  "Which studio made Spirited Away and My Neighbor Totoro?": "Toei Animation",
  "In Yu-Gi-Oh!, what game do the characters play?": "A football tournament",
  "What is the name of Aang's teacher in firebending?": "Sokka",
  "Who is Toph Beifong?": "A teacher from the Earth Kingdom",
  "What drink does Uncle Iroh love?": "Cola",
  "In Bakugan Battle Brawlers, what is the name of Dan's Bakugan?": "Leonidas",
  "What are the \"4Kids\" dubs?": "Silent versions with music only",
  "Who directed Spirited Away?": "Mamoru Hosoda",
  "Which was the first full-length feature film made entirely with computer animation?": "The Lion King",
  "What is \"anime\"?": "A video game company",
  "What is a \"manga\"?": "A Japanese toy",
  "Which film won the first Oscar for Best Animated Feature in 2002?": "Ice Age",
  "Which anime film won the Oscar for Best Animated Feature in 2003?": "Howl's Moving Castle",
  "In The Legend of Korra, how many years after Aang's story is it set?": "About 20 years",
  "Which famous Japanese anime series is about giant humanoid creatures and walls around a city?": "One Piece",
  "In which anime does a boy want to become Hokage, the leader of his village?": "Dragon Ball",
  "What is the name of the pirate captain who wants to find the One Piece?": "Shanks",
  "What is \"rotoscoping\"?": "Adding colours to old photos",
  "What is \"stop-motion\" animation?": "Making films with shadows on a wall",
  "Avatar: The Last Airbender draws heavily on which cultures and martial arts?": "Ancient Egyptian legends",
  "Which 1988 anime film is often credited with bringing anime to Western adult audiences?": "Princess Mononoke"
  };
 function shuffle(a,random){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 const norm=s=>String(s).toLowerCase().replace(/\s+/g,' ').trim();
 function create(original,source,lang,open={},extra={}){
  const it=lang==='it',names=special.map(x=>x[it?1:0]),random=(()=>{let x=918273;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};})();
  const groups=[{id:'common',title:it?'Trivia generale':'Common Trivia',rows:[]}].concat(names.map((name,i)=>({id:['games','films','series','sports','football','literature','teen','anime','fashion'][i],title:name,rows:[]})));
  const specialIndex=new Map(names.map((n,i)=>[n,i+1]));
  const seen=new Set(),all=[];
  function add(group,row){
   const key=group.id+'|'+norm(row[2]);if(!row[2]||seen.has(key))return false;seen.add(key);group.rows.push(row);return true;
  }
  for(const row of original)add(groups[specialIndex.get(row[0])||0],row);
  function make(cat,q,a,answers){
   const wrong=shuffle([...new Set(answers.filter(v=>norm(v)!==norm(a)))],random).slice(0,3);
   return wrong.length===3?[cat,'B1',q,a,wrong,it?'Spiega la risposta al tuo compagno.':'Explain your answer to a partner.']:null;
  }
  for(const [key,rows] of Object.entries(source)){
   const name=special.find(x=>x[0]===key)?.[it?1:0], index=specialIndex.get(name);
   if(!index)continue;
   const answers=rows.map(r=>r[it?3:2]);
   for(const r of rows){const q=make(name,r[it?1:0],r[it?3:2],answers);if(q)add(groups[index],q);}
  }
  const pools=new Map(),push=(cat,q)=>{if(!q)return;if(!pools.has(cat))pools.set(cat,[]);pools.get(cat).push(q);};
  for(const [key,rows] of Object.entries(source)){
   if(special.some(x=>x[0]===key))continue;
   const answers=rows.map(r=>r[it?3:2]);
   for(const r of rows)push(key,make(groups[0].title,r[it?1:0],r[it?3:2],answers));
  }
  let display;try{display=new Intl.DisplayNames([it?'it':'en'],{type:'region'});}catch{}
  const capIt={'Rome':'Roma','London':'Londra','Paris':'Parigi','Vienna':'Vienna','Athens':'Atene','Brussels':'Bruxelles','Copenhagen':'Copenaghen','Prague':'Praga','Cairo':'Il Cairo','Beijing':'Pechino','Tokyo':'Tokyo','Moscow':'Mosca','Lisbon':'Lisbona','Warsaw':'Varsavia','Bucharest':'Bucarest','Belgrade':'Belgrado','Algiers':'Algeri','Mexico City':'Città del Messico','Havana':'L’Avana','Tehran':'Teheran','Washington, D.C.':'Washington','Hanoi':'Hanoi','Helsinki':'Helsinki'};
  const caps=countries.trim().split('\n').filter(Boolean).map(line=>{const [code,...rest]=line.split(' '),cap=rest.join(' ');return {country:display?display.of(code):code,cap:it?(capIt[cap]||cap):cap};});
  for(const r of caps)push('capitals',make(groups[0].title,it?'Qual è la capitale dello Stato «'+r.country+'»?':'What is the capital of '+r.country+'?',r.cap,caps.map(x=>x.cap)));
  const els=elements.split('\n').map(l=>{const [symbol,en,ita]=l.split(' ');return {symbol,name:it?ita:en};});
  for(const e of els){
   push('elements',make(groups[0].title,it?'Qual è il simbolo chimico di «'+e.name+'»?':'What is the chemical symbol for '+e.name+'?',e.symbol,els.map(x=>x.symbol)));
   push('elements',make(groups[0].title,it?'Quale elemento ha il simbolo '+e.symbol+'?':'Which element has the symbol '+e.symbol+'?',e.name,els.map(x=>x.name)));
  }
  for(let a=2;a<=20;a++)for(let b=2;b<=12;b++){
   if(b>a)continue;const answer=String(a*b),wrong=[String(a*b+a),String(a*b+b),String(a*b+1),String(a*b-1)].filter(x=>x!==answer);
   push('math',make(groups[0].title,it?'Quanto fa '+a+' × '+b+'?':'What is '+a+' × '+b+'?',answer,wrong));
  }
  // Round-robin selection keeps the common set mixed across subjects.
  const lists=[...pools.values()].map(p=>shuffle(p,random));let added=0;
  while(added<400&&lists.some(p=>p.length)){
   for(const p of lists){if(!p.length||added>=400)continue;if(add(groups[0],p.pop()))added++;}
  }
  // Open Trivia DB material is available in English. Keep the original wording and attribution.
  if(!it){
   const ids={'Video games':'games','Films':'films','TV series':'series','Sports':'sports','Literature':'literature','Animation & anime':'anime'};
   const addOpen=(id,entry)=>{
    const g=groups.find(x=>x.id===id);if(!g||g.rows.length>=400)return;
    const [q,a,wrong]=entry;if(!q||!a||!Array.isArray(wrong)||new Set([a,...wrong]).size!==4)return;
    add(g,[g.title,'B1',q,a,wrong,'Explain your answer to a partner.',entry[3]||'Open Trivia DB']);
   };
   const moreIds={...ids,'Football':'football','Teen trivia':'teen'};
   for(const [name,entries] of Object.entries(extra))for(const e of entries)addOpen(moreIds[name],e);
   for(const [name,entries] of Object.entries(open))for(const e of entries)addOpen(ids[name],e);
   const football=/\b(football|soccer|fifa|uefa|premier league|world cup|champions league|la liga|serie a|bundesliga)\b/i;
   for(const e of open['Sports']||[])if(football.test(e[0])&&!/american football|super bowl|nfl|quarterback/i.test(e[0]))addOpen('football',e);
   if(typeof SPKFOOTBALL!=='undefined')for(const e of SPKFOOTBALL.create())addOpen('football',e);
   const youth=shuffle([...(open['Video games']||[]),...(open['Films']||[]),...(open['TV series']||[]),...(open['Animation & anime']||[])],random);
   for(const e of youth)addOpen('teen',e);
  }
  // Retain the original questions and complete their shorter answer lists.
  // Özgün soruların üçüncü çeldiricisi elle yazıldı (THIRD); kalan boşluk aynı türden cevaplarla dolar.
  const fallback=['North','South','East','West','Monday','Tuesday','Wednesday','Thursday'];
  const plain=s=>String(s).replace(/ only$/,'');
  for(const g of groups){
   const answers=g.rows.map(r=>r[3]);
   g.rows=g.rows.map(r=>{
    const short=(r[4]||[]).length<3,own=(r[4]||[]).map(a=>FIX[a]||(short?plain(a):a)),wrong=[];
    for(const a of [...own,...(THIRD[r[2]]?[THIRD[r[2]]]:[]),...answers,...fallback]){
     if(norm(a)!==norm(r[3])&&!wrong.some(x=>norm(x)===norm(a)))wrong.push(a);
     if(wrong.length===3)break;
    }
    return [r[0],r[1],r[2],r[3],wrong,r[5],r[6]];
   });
  }
  const rows=[];for(const g of groups){g.indexes=[];for(const r of g.rows){g.indexes.push(rows.length);rows.push(r);}delete g.rows;}
  return {groups,rows,added};
 }
 return {create};
});
