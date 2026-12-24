/* School Activities içeriği 1: MUN ve münazara. Biçim school-activities.js içinde okunur. Metinler özgündür, ülke bilgileri yalnız genel coğrafya ve ekonomi özellikleridir. */
(function(root){
const COUNTRIES=`Türkiye|Türkiye|Ankara|CFTH
United States|Amerika Birleşik Devletleri|Washington, D.C.|CRKFP
United Kingdom|Birleşik Krallık|London|IRKP
France|Fransa|Paris|CRTFP
China|Çin|Beijing|CKFP
Russia|Rusya|Moscow|CEGFP
Germany|Almanya|Berlin|CRKH
Italy|İtalya|Rome|CRT
Spain|İspanya|Madrid|CRTW
Netherlands|Hollanda|Amsterdam|CRF
Greece|Yunanistan|Athens|CRT
Norway|Norveç|Oslo|CRE
Sweden|İsveç|Stockholm|CRGK
Finland|Finlandiya|Helsinki|CRGK
Poland|Polonya|Warsaw|CRF
Switzerland|İsviçre|Bern|LRTK
Iceland|İzlanda|Reykjavik|IRT
Japan|Japonya|Tokyo|IRK
South Korea|Güney Kore|Seoul|CRK
India|Hindistan|New Delhi|CDFYK
Pakistan|Pakistan|Islamabad|CDFYHW
Bangladesh|Bangladeş|Dhaka|CDFYH
Nepal|Nepal|Kathmandu|LDFT
Indonesia|Endonezya|Jakarta|IDGY
Philippines|Filipinler|Manila|IDTY
Vietnam|Vietnam|Hanoi|CDFT
Kazakhstan|Kazakistan|Astana|LEF
Australia|Avustralya|Canberra|CRFW
New Zealand|Yeni Zelanda|Wellington|IRFT
Fiji|Fiji|Suva|IDT
Maldives|Maldivler|Malé|IDT
Canada|Kanada|Ottawa|CRGE
Mexico|Meksika|Mexico City|CDTF
Jamaica|Jamaika|Kingston|IDT
Brazil|Brezilya|Brasília|CDGF
Argentina|Arjantin|Buenos Aires|CDF
Colombia|Kolombiya|Bogotá|CDGH
Chile|Şili|Santiago|CRW
Egypt|Mısır|Cairo|CDTWY
Jordan|Ürdün|Amman|DWHY
Saudi Arabia|Suudi Arabistan|Riyadh|CREW
United Arab Emirates|Birleşik Arap Emirlikleri|Abu Dhabi|CREWK
Nigeria|Nijerya|Abuja|CDEY
Ghana|Gana|Accra|CDFY
Kenya|Kenya|Nairobi|CDTFYH
Ethiopia|Etiyopya|Addis Ababa|LDFYH
Rwanda|Ruanda|Kigali|LDFY
South Africa|Güney Afrika|Pretoria|CDTW`;
const TAGS={C:'has a coast, so the sea is part of its economy',I:'is an island country, so it depends on the sea for food, trade and travel',L:'has no coast, so it depends on good relations with its neighbours for trade',R:'has a high-income economy and can share money and experience',D:'has a developing economy and needs fair support, not only rules',E:'sells oil or gas to other countries, so energy decisions affect many jobs',F:'has many farmers, so land, water and food prices matter',T:'welcomes many tourists every year',W:'has very dry areas, so every drop of water counts',G:'is home to very large forests',K:'has a strong technology industry',Y:'has a very young population',H:'has welcomed large numbers of refugees',P:'is a permanent member of the Security Council'};
const COMMITTEES={
GA:['General Assembly','Genel Kurul','Every member state has one vote. It discusses any world issue and makes recommendations.'],
UNSC:['Security Council','Güvenlik Konseyi','It has 15 members and works for international peace and security. A decision needs nine votes, and none of the five permanent members may vote against it.'],
UNEP:['UN Environment Programme (UNEP)','BM Çevre Programı','It helps countries protect nature and use resources wisely.'],
UNICEF:['UN Children\'s Fund (UNICEF)','BM Çocuklara Yardım Fonu','It protects the rights and health of children everywhere.'],
UNESCO:['UN Educational, Scientific and Cultural Organization (UNESCO)','BM Eğitim, Bilim ve Kültür Örgütü','It brings countries together through education, science and culture.'],
WHO:['World Health Organization (WHO)','Dünya Sağlık Örgütü','It guides countries on health and helps them prepare for emergencies.'],
UNHCR:['UN Refugee Agency (UNHCR)','BM Mülteci Örgütü','It protects people who had to leave their country.'],
FAO:['Food and Agriculture Organization (FAO)','Gıda ve Tarım Örgütü','It works to end hunger and improve farming.'],
HRC:['Human Rights Council','İnsan Hakları Konseyi','It protects and promotes human rights around the world.']};
/* @en|tr|komite|bağlam(tür) ; B: arka plan ; Q: soru ; S: çözüm (karar maddesi, geniş zaman fiille başlar) ; X etiket: ülkeye özel ipucu ; W: sözcükler */
const TOPICS=`@Plastic pollution in the oceans|Okyanuslarda plastik kirliliği|UNEP
B:Millions of tonnes of plastic enter the sea every year. It harms fish, birds and turtles, and tiny pieces can reach our food. Much of it is used only once and then thrown away.
Q:Who should pay for cleaning the oceans?
Q:Should single-use plastics be banned everywhere?
Q:How can countries without modern recycling get help?
S:Encourages member states to reduce single-use plastic bags, cups and straws step by step
S:Suggests a shared fund for recycling centres in developing countries
S:Calls for yearly beach and river clean-up days in schools
S:Invites companies to design packages that can be used again
S:Recommends clear rules for ships about waste at sea
X:I|Plastic from far away arrives on our beaches, although we did not throw it there.
X:T|Dirty beaches keep visitors away and cost us jobs.
X:R|We can share recycling technology with other countries.
X:D|We need affordable alternatives before a full ban.
X:L|We have no coast, but our rivers carry waste to the sea, so we share the responsibility.
W:single-use=tek kullanımlık; waste=atık; to ban=yasaklamak; marine life=deniz canlıları
@Access to clean water|Temiz suya erişim|GA
B:Many people still do not have safe water at home. Dirty water causes illness, and in some places children walk for hours to collect water instead of going to school. Rivers often cross borders, so countries must share them.
Q:Is clean water a human right or a product?
Q:How should countries share a river?
Q:What can be done in very dry regions?
S:Supports low-cost wells, filters and rainwater collection in villages
S:Encourages neighbouring countries to share information about common rivers
S:Asks cities to repair old pipes that lose water
S:Recommends modern irrigation that uses less water on farms
S:Calls for safe water and clean toilets in every school
X:W|Water is already limited here, so saving it is a national priority.
X:F|Our farmers need water, so we want smarter irrigation, not less food.
X:R|We are ready to share engineers and technology.
X:D|We need fair funding for pipes, wells and training.
X:Y|Children should be in class, not carrying water.
W:well=kuyu; irrigation=sulama; shortage=kıtlık; to share=paylaşmak
@Climate change and small island states|İklim değişikliği ve küçük ada devletleri|UNEP
B:The planet is getting warmer and sea levels are rising. Low islands may lose homes, farms and drinking water. These countries produce very little pollution but face some of the biggest risks.
Q:Who is responsible for helping the islands?
Q:Should people who lose their homes to the sea have special rights?
Q:How can countries cut emissions without losing jobs?
S:Encourages faster use of solar and wind energy
S:Supports early warning systems for storms and floods
S:Suggests a fund that helps islands protect their coasts
S:Calls for the protection of mangroves, forests and coral reefs
S:Recommends climate education in every school
X:I|For us this is not a future problem. The sea is at our door.
X:E|We support change, but workers in our energy sector need time and new jobs.
X:R|Richer economies should lead and share clean technology.
X:G|Our forests store carbon, and protecting them needs international support.
X:F|Droughts and floods already make harvests difficult to plan.
W:sea level=deniz seviyesi; emissions=salımlar; flood=sel; coral reef=mercan resifi
@Quality education for every child|Her çocuk için nitelikli eğitim|UNESCO
B:Education opens the door to work, health and equality. However, many children are still out of school because of poverty, distance, conflict or discrimination. Some go to school but do not learn to read well.
Q:Why do children leave school early?
Q:How can we train and keep good teachers?
Q:Can technology replace a missing school?
S:Encourages free school meals so that children can learn
S:Supports teacher training and fair salaries
S:Suggests mobile classrooms and radio lessons for remote areas
S:Calls for safe transport and toilets, especially for girls
S:Recommends exchange programmes between schools in different countries
X:Y|More than anything, our young people need classrooms and teachers.
X:R|We can open our universities and online courses to more students.
X:H|Children who arrive from other countries need language classes and a place in school.
X:K|Good software can help teachers, but it cannot replace them.
X:D|New schools need long-term funding, not one-time gifts.
W:equality=eşitlik; poverty=yoksulluk; remote=uzak, ıssız; to drop out=okulu bırakmak
@Child labour|Çocuk işçiliği|UNICEF
B:Child labour means work that harms children or keeps them out of school. It is often hidden on farms, in small workshops or in homes. Poverty is one of the main reasons.
Q:What is the difference between helping your family and child labour?
Q:Should companies be punished if children make their products?
Q:How can families live without a child's income?
S:Encourages cash support for families who keep their children in school
S:Calls for regular checks in factories, workshops and farms
S:Suggests a label for products made without child labour
S:Supports evening and catch-up classes for working children
S:Recommends a free and safe phone line where children can ask for help
X:F|Families on small farms need fair prices so that children can study.
X:R|Our shops and companies must know where their products come from.
X:D|Laws are important, but families also need income.
X:Y|Every child in school today is a skilled worker tomorrow.
X:K|Digital records can help companies check where products are made.
W:income=gelir; workshop=atölye; law=yasa; to protect=korumak
@Artificial intelligence in education|Eğitimde yapay zekâ|UNESCO
B:AI tools can explain a lesson, translate a text or give quick feedback. They can also make mistakes, collect personal data and make it easy to skip real learning. Not every school has the same access.
Q:When does help from AI become cheating?
Q:Who should own students' data?
Q:How can we stop the gap between rich and poor schools from growing?
S:Recommends clear school rules about when AI may be used
S:Calls for strong protection of students' personal data
S:Encourages training for teachers before new tools arrive
S:Supports free and safe tools for schools with small budgets
S:Suggests lessons on how to check AI answers
X:K|Our companies build these tools, so we also have a duty to make them safe.
X:D|Without internet and devices, our students will be left behind.
X:R|We can fund research and share good examples.
X:Y|Our young population can learn new skills quickly if it has access.
W:data=veri; privacy=gizlilik; access=erişim; feedback=geri bildirim
@Online safety and cyberbullying|Çevrim içi güvenlik ve siber zorbalık|UNICEF
B:Young people learn, play and meet friends online. At the same time, cruel messages, fake accounts and shared photos can hurt someone day and night. Many victims never tell an adult.
Q:Who is responsible: users, parents, schools or companies?
Q:Should there be a minimum age for social media?
Q:How can we protect children without reading their messages?
S:Calls for simple report buttons and quick answers from platforms
S:Encourages lessons about respect and privacy online
S:Supports free help lines for young people
S:Recommends safer settings for accounts of children
S:Suggests an international group that shares good practice
X:K|Technology companies must build safety into their products.
X:Y|A large part of our population is young and online, so this is urgent.
X:R|We can support help lines and research.
X:D|New internet users need training as well as phones.
W:victim=mağdur; to report=bildirmek; account=hesap; harmful=zararlı
@Food waste and hunger|Gıda israfı ve açlık|FAO
B:The world produces enough food for everyone, but many people go to bed hungry. A large share of food is lost on the way from the farm or thrown away in shops and homes.
Q:Why does food become waste in rich and poor countries?
Q:Should supermarkets be allowed to throw away good food?
Q:How can small farmers reach markets faster?
S:Encourages supermarkets to give safe unsold food to charities
S:Supports better storage and roads for small farmers
S:Recommends clearer dates on food packages
S:Calls for school gardens and lessons about food
S:Suggests a shared food store for emergencies
X:F|Our farmers work hard, and lost harvests mean lost lives and income.
X:R|Most of our waste happens in homes and shops, so our habits must change.
X:D|Cold storage and roads would save a large part of our harvest.
X:I|We import much of our food, so prices and ships decide what we eat.
X:T|Hotels and restaurants can waste less and give more.
W:hunger=açlık; harvest=hasat; storage=depolama; charity=yardım kuruluşu
@Education for refugee children|Mülteci çocukların eğitimi|UNHCR
B:Refugee children may lose years of school when they leave home. A new language, missing documents and money problems make it hard to start again. School gives them friends, safety and hope.
Q:How can countries that welcome many refugees share the cost?
Q:Should lessons be in the new language, the home language or both?
Q:What should schools do when documents are missing?
S:Calls for fair sharing of costs between countries
S:Supports language classes and extra teachers
S:Recommends accepting children in school even without documents
S:Encourages friendship and sports programmes for all students
S:Suggests psychological support in schools
X:H|We have opened our schools, and we ask other countries to share this responsibility.
X:R|We can offer funding, places in school and scholarships.
X:D|Our own schools are already full, so help must reach the local community too.
X:Y|All children in our country, local or new, need more classrooms.
W:refugee=mülteci; document=belge; scholarship=burs; to share the cost=maliyeti paylaşmak
@Preparing for the next pandemic|Bir sonraki salgına hazırlık|WHO
B:Diseases cross borders in hours. When countries share information late, everyone is in danger. Vaccines, masks and medicine often reach rich countries first.
Q:How can countries warn each other faster?
Q:How should vaccines be shared?
Q:How can schools stay open in a health crisis?
S:Calls for quick and honest sharing of health information
S:Supports a common store of masks, medicine and vaccines
S:Encourages the training of local nurses and doctors
S:Recommends emergency plans for schools and online lessons
S:Suggests lessons on how to check health news
X:R|We can produce medicine, and we should share it early and fairly.
X:D|We must not be the last in line for vaccines again.
X:T|Closed borders stop tourism, so early warning protects our jobs too.
X:K|Good data systems can find an outbreak early.
X:I|Our hospitals are small, so we depend on fast deliveries.
W:outbreak=salgın başlangıcı; vaccine=aşı; border=sınır; crisis=kriz
@Protecting endangered species|Nesli tükenen türleri korumak|UNEP
B:Many animals and plants are disappearing because of lost habitats, illegal hunting and trade, and climate change. When one species is lost, the whole food chain feels it.
Q:How can we stop illegal wildlife trade?
Q:Can people and wild animals share the same land?
Q:Are zoos part of the solution?
S:Encourages larger protected areas on land and at sea
S:Calls for stronger border checks against illegal wildlife trade
S:Supports jobs in nature tourism for local people
S:Recommends research and shared lists of species at risk
S:Suggests adopt-an-animal projects in schools
X:G|Our forests are home to species that live nowhere else.
X:T|Visitors come to see our nature, so protecting it protects jobs.
X:F|Farmers need fair support when wild animals damage their fields.
X:I|Island species are easy to lose, because they have nowhere else to go.
X:R|We must stop buying products made from endangered animals.
W:habitat=yaşam alanı; species=tür; illegal=yasa dışı; endangered=nesli tehlikede
@Clean energy for everyone|Herkes için temiz enerji|GA
B:Energy lights our homes and moves our cars, but burning coal, oil and gas warms the planet. Some families still have no electricity at all. Solar and wind power are growing fast, but not everywhere.
Q:How fast should countries leave fossil fuels?
Q:Who should pay for the change?
Q:What happens to workers in coal, oil and gas?
S:Encourages solar panels on schools and hospitals
S:Supports training for workers who need new jobs
S:Calls for cheaper loans for clean energy in developing countries
S:Recommends better public transport in cities
S:Suggests sharing electricity between neighbouring countries
X:E|Our economy depends on oil or gas, so the change must be planned and fair.
X:R|We can invest first and make clean technology cheaper for all.
X:D|We need energy to grow, and clean energy must be affordable.
X:K|Our engineers can help to build better batteries and networks.
X:I|Sun, wind and waves can free us from expensive imported fuel.
W:fossil fuel=fosil yakıt; loan=kredi; affordable=uygun fiyatlı; to invest=yatırım yapmak
@Protecting schools during armed conflict|Silahlı çatışmalarda okulları korumak|UNSC
B:Schools should be safe places, even in war. When they are attacked or used by soldiers, children lose their safety and their future. Many students cannot go back for years.
Q:How can schools be kept out of a conflict?
Q:Who should check what happens on the ground?
Q:How can lessons continue in an emergency?
S:Calls on all sides to keep schools free from any military use
S:Supports independent reports about attacks on schools
S:Encourages safe learning spaces and emergency lessons
S:Requests support for children who have seen violence
S:Recommends rebuilding schools first after a conflict
X:P|As a permanent member, we have a special duty to look for agreement.
X:H|Children who fled from war study in our schools, and they tell us why this matters.
X:R|We are ready to support emergency lessons and rebuilding.
X:Y|Young people must inherit peace, not conflict.
W:conflict=çatışma; attack=saldırı; to rebuild=yeniden inşa etmek; ceasefire=ateşkes
@Mental health of young people|Gençlerin ruh sağlığı|WHO
B:Many young people feel stressed, lonely or anxious. Exams, family problems and life online can add pressure. A lot of them are afraid to ask for help because of what others may think.
Q:Why is it hard to talk about mental health?
Q:How many exams are too many?
Q:What should every school offer?
S:Encourages at least one trained counsellor in every school
S:Supports sport, art and music clubs for all students
S:Calls for free and private help lines
S:Recommends training teachers to notice warning signs
S:Suggests a world week for talking openly about feelings
X:R|We have specialists, and we can help to train more.
X:D|Many regions have no counsellor at all, so training is the first step.
X:Y|A healthy young generation is our greatest strength.
X:H|Children who lost their homes need extra care.
X:K|Safe apps can help, but they cannot replace a person who listens.
W:counsellor=rehber öğretmen; anxious=kaygılı; pressure=baskı; lonely=yalnız`;
/* @önerge|tr ; + lehte iddia > karşı tarafın yanıtı ; - aleyhte iddia > karşı tarafın yanıtı */
const MOTIONS=`@Homework should be abolished|Ev ödevi kaldırılmalıdır
+Students need free time for family, sport and sleep. > Good homework takes only a short time and teaches students to plan.
+Homework is unfair, because not every student has a quiet room or help at home. > Schools can open study rooms instead of ending homework.
+Too much homework makes students dislike learning. > The problem is the amount, not homework itself.
-Homework gives students practice, and practice builds memory. > Practice can happen in class, where a teacher can help.
-Homework teaches responsibility. > Clubs, chores and projects teach responsibility too.
-Parents can see what their children are learning. > Parents can see this on a class page or at a meeting.
@Mobile phones should be banned at school|Okulda cep telefonu yasaklanmalıdır
+Phones take attention away from the lesson. > Teachers can use phones for learning with clear rules.
+Without phones, students talk to each other at break. > Many students use phones to talk and play together.
+A ban reduces cyberbullying during the day. > Bullying needs education, not only a ban.
-Students may need to call their families in an emergency. > The school office has a phone for emergencies.
-Phones are useful tools for dictionaries, maps and photos. > Schools can offer tablets that the teacher controls.
-Students must learn to use phones responsibly. > They can learn this at home and in special lessons.
@School uniforms should be compulsory|Okul forması zorunlu olmalıdır
+Uniforms make all students look equal. > Students still notice shoes, bags and phones.
+Families do not have to buy new clothes for school every month. > Uniforms are expensive and used only at school.
+It is easy to see who belongs to the school, so it is safer. > Student cards do the same job.
-Clothes are a way to show who we are. > We can show who we are with ideas and talents.
-Uniforms can be uncomfortable in hot or cold weather. > A modern uniform can be simple and comfortable.
-Good behaviour does not come from clothes. > Clothes can still help students feel part of a team.
@Zoos should be closed|Hayvanat bahçeleri kapatılmalıdır
+Wild animals need space that zoos cannot give. > Modern zoos have large areas and expert care.
+Animals should not be used for entertainment. > Zoos also teach visitors to care about nature.
+Money for zoos could protect animals in the wild. > Many zoos already pay for projects in the wild.
-Zoos protect species that are almost lost. > This can be done in special centres without visitors.
-Children learn to love animals when they see them. > Films and nature trips teach more natural behaviour.
-Animals born in zoos may not survive in the wild. > Then we should stop breeding them for zoos and care for the last ones.
@Artificial intelligence does more good than harm|Yapay zekânın yararı zararından fazladır
+AI helps doctors find illnesses earlier. > Doctors must still check, because AI makes mistakes.
+AI can translate and explain, so more people can learn. > Easy answers can make people stop thinking.
+AI does boring or dangerous jobs for us. > Many workers may lose their jobs too quickly.
-AI can spread false pictures and news. > People can learn to check, and AI can help to find fakes.
-AI collects a lot of personal data. > Good laws can protect our data.
-People may depend on machines for everything. > We said the same about calculators, and we still learn maths.
@Everyone should learn to cook at school|Herkes okulda yemek yapmayı öğrenmelidir
+Cooking is a skill for the whole of life. > Families can teach cooking at home.
+Students who cook usually eat healthier food. > Healthy eating can be taught in science lessons.
+Cooking uses maths, science and teamwork. > It also needs expensive kitchens and extra staff.
-School days are already full. > One lesson a week for one term is enough.
-Kitchens can be dangerous for big classes. > Small groups and safe tools solve this.
-Not all schools have the same budget. > Many simple recipes need no oven at all.
@Social media should be allowed only after the age of 16|Sosyal medya 16 yaşından sonra serbest olmalıdır
+Younger children are hurt more easily by cruel comments. > They need support and safe settings, not a wall.
+Children would sleep and move more. > They may simply change to games or videos.
+Companies collect data from children. > Then we should control the companies, not the children.
-Young people use social media to learn and stay in touch. > There are safer ways, such as class groups.
-An age rule is easy to break. > A rule that is not perfect can still help many families.
-Some teenagers find help and friends online. > Help lines and clubs can give this support more safely.
@School should start later in the morning|Okul sabah daha geç başlamalıdır
+Teenagers need more sleep to learn well. > They could also go to bed earlier.
+Fewer students would be late. > People who are late at eight may be late at nine too.
+Travelling in daylight is safer in winter. > The way home would then be dark.
-Parents start work early and need the same hours. > Schools can open early for students who need it.
-Clubs and sport would finish too late. > Some clubs can move to the lunch break.
-Early mornings prepare us for working life. > Many jobs have flexible hours now.
@Exams are the best way to measure success|Sınavlar başarıyı ölçmenin en iyi yoludur
+Exams give every student the same questions and the same time. > The same test is not fair if students have different support.
+Exams make students review the whole subject. > Many students forget everything a week later.
+Results are clear and easy to compare. > A number cannot show creativity or teamwork.
-Stress can hide what a student really knows. > Learning to manage stress is useful.
-Projects show real skills. > Others can help with a project, but not with an exam.
-One bad day can change a student's future. > Schools can offer more than one exam.
@Tourism does more harm than good|Turizmin zararı yararından fazladır
+Too many visitors damage nature and old buildings. > Tickets and limits can protect them, and visitors pay for repairs.
+Prices rise, and local people cannot afford homes. > Good city rules can control prices.
+Flights and cruise ships pollute the air and sea. > Cleaner travel is growing every year.
-Tourism creates many jobs. > Many of these jobs are only for one season.
-Travellers learn about other cultures. > Many visitors see only the hotel and the beach.
-Money from tourism keeps traditions alive. > Traditions can become a show for photos.
@Every student should do volunteer work|Her öğrenci gönüllü çalışmalıdır
+Volunteering teaches kindness and teamwork. > Kindness cannot be forced.
+Students learn real skills for future jobs. > Students can learn skills in clubs they choose.
+Communities get help with important problems. > Untrained students may need more help than they give.
-If it is compulsory, it is not volunteering. > We can call it service, and the good result is the same.
-Students already have too much to do. > A few hours each term is possible for everyone.
-Some students must help their families. > Helping the family can count as service.
@Robots will be better teachers than humans|Robotlar insanlardan daha iyi öğretmen olacak
+A robot never gets tired and can repeat a lesson many times. > A human teacher knows when to stop and change the plan.
+Every student can learn at their own speed. > Students also need to learn together.
+Robots can teach where there are no teachers. > Those places often have no electricity or internet either.
-Teachers understand feelings. > Robots can help with exercises, so teachers have more time for students.
-Students need role models. > Families and coaches can be role models too.
-Machines break and make mistakes. > Humans make mistakes too, and machines improve quickly.`;
const api={COUNTRIES,TAGS,COMMITTEES,TOPICS,MOTIONS};if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKACTMUN=api;
})(typeof window!=='undefined'?window:null);
