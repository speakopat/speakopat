(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKREADMORE=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const source={
en: String.raw`@Pre-A1|The Red Cup|Home|cup=fincan;table=masa
This is my cup. It is red. The cup is on the table. My dad has a blue cup. His cup is next to mine. We drink tea in the morning.
?What colour is my cup?|Red|Blue|Green
?Where is the cup?|On the table|In the bag|Under the bed
?Who has a blue cup?|Dad|My sister|I
!We drink tea in the morning.|true|The last sentence says so.
>What colour is your cup?
@Pre-A1|Two Little Birds|Animals|bird=kuş;tree=ağaç
There are two birds in the tree. One bird is yellow. The other bird is brown. The yellow bird can sing. The brown bird can fly. Now both birds are in the sky.
?How many birds are there?|Two|One|Three
?Which bird can sing?|The yellow bird|The brown bird|Neither bird
?Where are the birds now?|In the sky|In the house|On a chair
!Both birds are brown.|false|One bird is yellow.
>Can you see birds near your home?
@Pre-A1|At the Shop|Shopping|shop=mağaza;bread=ekmek
Mina goes to the shop. She has ten lira. She buys bread. The bread is five lira. She buys an apple for three lira. She has two lira now. She goes home.
?What does Mina buy first?|Bread|An apple|Milk
?How much is the apple?|Three lira|Five lira|Ten lira
?How much money does she have now?|Two lira|Three lira|Five lira
!Mina buys milk.|false|She buys bread and an apple.
>What do you buy at the shop?
@Pre-A1|Ben Is Cold|Weather|cold=soğuk;coat=manto
It is cold today. Ben is outside. He has a green coat. His hands are cold. He goes inside. His mum gives him a warm drink. Ben is happy now.
?What is the weather like?|Cold|Hot|Sunny and hot
?What colour is Ben's coat?|Green|Red|Black
?Who gives Ben a drink?|His mum|His dad|His friend
!Ben stays outside at the end.|false|He goes inside.
>What do you wear when it is cold?
@Pre-A1|The Bus Stop|Transport|bus=otobüs;wait=beklemek
Lina and Ali wait for the bus. Lina has a yellow bag. Ali has a white bag. The bus is here. It is big and green. They get on the bus. They sit by the window.
?Who has a white bag?|Ali|Lina|The driver
?What colour is the bus?|Green|Yellow|White
?Where do they sit?|By the window|By the door|At home
!Lina and Ali get on the bus.|true|They get on when it arrives.
>How do you go to school?
@A1|A Library Card|School|borrow=ödünç almak;return=iade etmek
On Tuesday, Ece visits the town library with her brother. She wants to borrow a book about space. The librarian asks for her name and gives her a blue library card. Ece can keep a book for two weeks. Her brother chooses a book about animals. They return home by bus.
?When does Ece visit the library?|Tuesday|Monday|Friday
?What is her book about?|Space|Animals|Food
?How long can she keep a book?|Two weeks|One day|One month
!Her brother chooses a space book.|false|His book is about animals.
>What book would you borrow?
@A1|The Picnic Basket|Food|basket=sepet;share=paylaşmak
Our class has a picnic on Saturday. I bring cheese sandwiches and water. My friend Ada brings strawberries. We sit under a big tree. At noon, we share our food. Then we play a game with a soft ball. We go home at four because it starts to rain.
?What does Ada bring?|Strawberries|Sandwiches|A ball
?Where do they sit?|Under a tree|In a café|On a bus
?Why do they go home?|It starts to rain|They have no food|The tree falls
!The picnic is on Saturday.|true|The first sentence gives the day.
>What food would you bring to a picnic?
@A1|The Dance Lesson|Hobbies|lesson=ders;floor=zemin
Mert has a dance lesson every Thursday at six. The room is above a small café. He walks there with his cousin. Their teacher plays slow music first. Then the students dance in pairs. After the lesson, Mert drinks orange juice at the café. He gets home at eight.
?When is the lesson?|Thursday at six|Friday at eight|Tuesday at noon
?What music does the teacher play first?|Slow music|Fast music|No music
?Who walks with Mert?|His cousin|His teacher|His brother
!The lesson room is above a café.|true|The room is above a small café.
>What hobby would you like to try?
@A1|A Note for Dad|Family|note=not;key=anahtar
Sena comes home at three. Her dad is at work. She cannot find her house key, so she calls her aunt who lives next door. Her aunt opens the door with a spare key. Sena leaves a note on the kitchen table: “Dad, I am at Aunt Deniz's house. Please call me.” She takes her school bag next door.
?Who opens the door?|Her aunt|Her dad|Her teacher
?Where does Sena leave the note?|On the kitchen table|At school|In her bag
?Where does Sena go next?|To her aunt's house|To the shop|To work
!Her dad is at home when she arrives.|false|He is at work.
>What note would you leave for your family?
@A1|The Green Team|Sport|team=takım;practice=alıştırma
The Green Team plays basketball on Mondays and Wednesdays. Their coach is Mr Lee. Today they practise passing the ball. At the end of practice, they play a short match. The score is twelve to ten. Both teams shake hands. Next week, they have a match at another school.
?Who is the coach?|Mr Lee|The head teacher|A student's father
?What do they practise today?|Passing|Running only|Singing
?Where is next week's match?|At another school|At home|At the café
!Both teams shake hands.|true|They shake hands after the match.
>Which sport do you enjoy playing?
@A2|The Repair Café|Community|repair=onarmak;volunteer=gönüllü
Every first Saturday of the month, volunteers open a repair café in the community centre. Visitors bring broken lamps, toys and small household items. The volunteers show them how to make simple repairs. There is no fixed fee, but visitors can leave a donation for tools.
Last month, Arda brought a lamp that belonged to his grandmother. The switch was loose. With a volunteer's help, he fixed it in twenty minutes. He said he would return with a broken radio.
?When does the café open?|The first Saturday of each month|Every Sunday|Every weekday
?What was wrong with Arda's lamp?|The switch was loose|The glass was broken|The battery was missing
?What is the donation used for?|Tools|Bus tickets|Food
!Arda fixed the lamp alone.|false|A volunteer helped him.
>What would you repair instead of replacing it?
@A2|The Missing Poster|School|notice=duyuru;discover=keşfetmek
The school art club made a large poster for the spring fair. On Thursday afternoon, it disappeared from the hall. Nisa checked the art room, while Leo asked the caretaker. Neither found it. Then they noticed a corner of the poster behind the noticeboard. Someone had moved the board to make space for a new display. The poster was safe, but one corner was bent. The club repaired it before Friday's fair.
?Why was the poster behind the board?|The board had been moved|Someone threw it away|The club hid it
?Who asked the caretaker?|Leo|Nisa|The teacher
?When was the fair?|Friday|Thursday|Saturday
!The poster was destroyed.|false|Only one corner was bent.
>Describe a time you lost something.
@A2|A Different Route|Travel|route=güzergâh;delay=gecikme
Zeynep usually takes the metro to her language course. One evening, the station was closed because of a water leak. A sign told passengers to use a replacement bus. She followed the crowd but got on a bus going in the opposite direction. After two stops, she asked the driver for help. He explained where to change buses. She arrived twenty minutes late and emailed her teacher during the journey.
?Why was the station closed?|A water leak|A strike|A broken train
?When did she ask the driver?|After two stops|Before leaving home|At the course
?How did she contact her teacher?|By email|By letter|Through the driver
!She arrived on time.|false|She arrived twenty minutes late.
>What would you do if your usual route closed?
@A2|The Seed Exchange|Nature|seed=tohum;exchange=değiş tokuş
A neighbourhood garden organised a seed exchange in April. Each visitor brought seeds in a labelled paper envelope. The organisers put a long table outside, but rain began just before the event. They moved the table into the greenhouse. Visitors traded tomato, basil and sunflower seeds and wrote planting advice on cards. Mel bought no seeds; she swapped a packet of beans for a packet of basil. She plans to grow it on her balcony.
?Why did they move the table?|It started raining|It was too heavy|The garden closed
?What did Mel receive?|Basil seeds|Bean seeds|Tomatoes
?Where will she grow it?|On her balcony|In a field|At school
!Visitors wrote planting advice.|true|They wrote advice on cards.
>Which plant would you grow at home?
@A2|The Quiet Hour|Health and habits|habit=alışkanlık;notice=fark etmek
For one week, Deniz tried spending the last hour before bed without his phone. He left it in the kitchen and read a comic or prepared his school bag instead. On the first two nights, he kept thinking about messages. By Friday, he found it easier to relax. He cannot be sure the change was only because of the phone rule, but he wants to continue the habit on school nights.
?Where did Deniz leave his phone?|In the kitchen|Under his pillow|At school
?What did he do instead?|Read or prepare his bag|Play online games|Watch videos
?What does he plan to do?|Continue on school nights|Stop reading comics|Use his phone all night
!He knows the phone rule was the only cause.|false|He says he cannot be sure.
>What helps you relax before bed?
@B1|The Community Radio Interview|Media|broadcast=yayın;edit=düzenlemek
When a community radio station invited students to make a short broadcast, Lale expected to read a prepared speech. Instead, the producer asked the group to interview the owner of a bookshop that had survived several changes in the neighbourhood. They drafted questions about rent, regular customers and the future of printed books.
During the interview, the owner mentioned a reading group that met in the shop after closing. The students followed up rather than sticking to their list. Back at school, they had forty minutes of audio for a five-minute segment. They agreed to keep the owner's explanation of the group and remove a long discussion about the shop's opening hours. The producer reminded them to ask permission before using any recording.
?What surprised Lale?|She was asked to interview someone|The shop had closed|The broadcast was cancelled
?Why did they ask an extra question?|The owner mentioned a reading group|They forgot the shop's name|The producer interrupted
?Why did they remove the opening-hours discussion?|They needed a short segment|It was never recorded|The owner had left
!The final broadcast could use recordings without permission.|false|The producer reminded them to ask permission.
>What follow-up question would you ask the owner?
@B1|A Fair Test for a Bike Route|Transport|compare=karşılaştırmak;record=kaydetmek
A cycling club wanted to find the quickest route between the station and the sports centre. Omar believed the riverside path was faster, while his sister preferred the main road. They decided to test both routes on three weekday afternoons.
They started at the same time and recorded their arrival times. On the first day, roadworks slowed the main road. On the second, a strong wind made the riverside path difficult. The third day was calm. The main road was slightly faster on average, but the riverside path had fewer crossings. The club decided to publish both routes, with notes about traffic and wind, so riders could choose according to their needs.
?How did they compare the routes?|They timed both on three afternoons|They asked one rider only|They measured road width
?What slowed the riverside path on day two?|Strong wind|Roadworks|Traffic lights
?Why publish both routes?|They have different advantages|Neither was usable|The station moved
!The main road was faster on every day.|false|Roadworks slowed it on the first day.
>Which route would you choose and why?
@B1|The School Exchange Dinner|Culture|host=ağırlamak;adjust=uyum sağlamak
When a visiting school arrived, the host families planned a dinner in the sports hall. The organisers asked everyone about dietary needs before choosing the menu. They prepared several clearly labelled dishes and left space for guests to add their own food.
At first, the students sat with people they already knew. A teacher suggested moving the tables into smaller mixed groups. The conversation became easier when each group discussed a photograph of its local town. By the end of the evening, several students had exchanged ideas for a joint video. The organisers learned that a simple shared task could help strangers start talking.
?What did organisers ask about first?|Dietary needs|Video equipment|Travel tickets
?What helped the conversation?|Mixed groups discussing photographs|A longer speech|A silent game
?What project did students suggest?|A joint video|A sports stadium|A new menu
!Everyone sat in mixed groups from the start.|false|At first they sat with familiar people.
>How would you welcome a visiting class?
@B1|The Book Swap Rule|Community|rule=kural;condition=durum
The town's youth centre ran a monthly book swap. At first, each visitor could take one book for every book they brought. The rule seemed fair, but it left out people who had no books to donate. Volunteers noticed that several younger visitors came to look and went away empty-handed.
The next month, the centre changed the rule. Everyone could take one book, and anyone who brought books could take up to three more. A small donation shelf supplied the first event under the new system. Attendance grew, although the volunteers still had to check books for damage before placing them on the tables.
?What was the problem with the first rule?|It excluded people without books to donate|It allowed too many free books|It required a membership fee
?How many books could anyone take under the new rule?|One|Two|Four
?What did volunteers check?|Books for damage|Visitors' ages|Book prices
!The new rule allowed no donations.|false|Donors could take up to three additional books.
>Suggest another fair rule for a book swap.
@B1|The Poster Presentation|Study skills|feedback=geri bildirim;revise=gözden geçirmek
Maya's group presented a project on urban gardens. Their poster included a map, photographs and a detailed table. The teacher liked the research but said the labels were too small to read from the back of the room. Several classmates also wanted to know how the gardens had been selected.
The group revised the poster before the school exhibition. They enlarged the map, reduced the table to three key figures and added a short note about their selection method. Maya practised explaining the main finding in under a minute. At the exhibition, visitors asked more questions about the gardens and fewer about the meaning of the numbers.
?What did the teacher criticise?|Small labels|The research topic|The map's colours
?What did the group reduce?|The table to three figures|The number of gardens|The presentation to one photo
?Why add a note?|To explain the selection method|To list the teachers|To advertise a shop
!The revised poster had a larger map.|true|They enlarged the map.
>What feedback would improve your own presentation?
@B2|The Price of Convenience|Economics|convenience=kolaylık;externality=dışsallık
When the city introduced a same-day delivery zone, local shops welcomed the prospect of reaching customers beyond walking distance. Yet the extra vans also occupied loading bays, forcing buses and cyclists to navigate around them. The council's first evaluation counted orders and employment but paid little attention to delays experienced by other road users.
A transport researcher suggested measuring the cost of those delays alongside the gains to retailers. She did not argue that delivery should be banned. Instead, she proposed shared collection points near transit stations and a booking system for loading bays. The council agreed to test both ideas in two neighbourhoods before deciding whether to expand them. The trial would compare delivery times, shop revenue and bus punctuality over the same weeks.
?What did the first evaluation overlook?|Delays for other road users|The number of orders|Retail employment
?What did the researcher recommend?|A limited trial of shared points and bay bookings|An immediate delivery ban|Closing transit stations
?Why measure several outcomes during the trial?|To compare benefits and costs across groups|To guarantee higher shop revenue|To prove buses are unnecessary
!The researcher wanted all deliveries banned.|false|She proposed changes to how deliveries were organised.
>Which outcome would matter most to you as a resident?
@B2|A Museum Without Labels|Arts|curator=küratör;interpretation=yorum
A small gallery removed the labels from one room of its sculpture exhibition for a month. The curator hoped visitors would spend longer looking at the objects before reading an explanation. Instead, some visitors welcomed the freedom to interpret the works, while others felt excluded because they lacked the vocabulary to discuss them.
In response, the gallery placed a set of optional cards at the entrance. Each card offered a question about material, shape or context, with the artist's name on the reverse. Staff observed that visitors often compared cards in pairs. The curator cautioned that the experiment had not measured learning directly. Longer visits could indicate curiosity, confusion or simply a quieter day.
?Why did the curator remove the labels?|To encourage looking before reading|To hide the artists' identities permanently|To reduce the number of sculptures
?Why were the cards optional?|Visitors wanted different kinds of support|The artists refused to be named|The room had no entrance
?What limitation did the curator identify?|Visit length alone does not measure learning|No visitors used the cards|The sculptures were moved
!The gallery directly measured what visitors learned.|false|The curator said learning had not been measured directly.
>Would you prefer labels, optional cards or neither?
@B2|The Four-Day Schedule|Work|trial=deneme;workload=iş yükü
A design agency tested a four-day working week without reducing salaries. Managers agreed to evaluate completed projects and client satisfaction rather than the number of hours spent at desks. Staff shortened meetings and introduced two afternoons each week without internal calls.
After twelve weeks, the agency reported that deadlines were met at a similar rate. However, the support team found it difficult to cover requests on the fifth day. Rather than making the new schedule permanent for everyone, the agency offered staggered days off and extended the trial for that team. An employee representative also asked managers to monitor workload, arguing that a shorter week would be of little benefit if staff routinely worked late.
?What did the agency use to evaluate the trial?|Project completion and client satisfaction|Desk attendance alone|The number of office meetings
?Why did the support team need a different arrangement?|Requests continued on the fifth day|Its clients stopped contacting it|It had no staff
?What concern did the representative raise?|Work could spill into evenings|Salaries would automatically double|Projects would become shorter
!The trial was made permanent for every team immediately.|false|The support team's trial was extended.
>How would you evaluate a similar school timetable?
@B2|Reading the River Map|Environment|tributary=yan kol;survey=inceleme
A volunteer group mapped the streams feeding a river that runs through the city. Their first map was based on current street plans, but several waterways seemed to end abruptly beneath roads. Older maps revealed that these streams had been covered during earlier construction projects.
The group invited residents to annotate the map with memories of flooding. These accounts helped identify places worth surveying, although the organisers stressed that memories were not measurements. Engineers then checked drainage records and visited the sites. The final map distinguished confirmed underground channels from locations where the evidence remained incomplete. It was published with a note explaining how residents could submit corrections.
?Why did streams appear to end at roads?|Some had been covered|They all dried up|The map used the wrong scale
?How were residents' memories used?|To identify sites for further checking|As exact measurements|To replace engineering surveys
?What did the final map distinguish?|Confirmed channels and uncertain locations|Old and new residents|Roads and railway stations
!Every marked location was confirmed.|false|Some locations remained uncertain.
>What other evidence could help map a hidden stream?
@B2|The Subtitle Debate|Media|subtitle=altyazı;register=dil düzeyi
A film society screened a comedy with two sets of English subtitles. One followed the original wording closely; the other adapted jokes and references for viewers unfamiliar with the setting. After the screening, members compared scenes in which a literal translation preserved the words but lost the joke.
The discussion exposed a trade-off. Adaptation could make a punchline understandable, yet it might also erase clues about a character's background. The translators explained that they had kept a local festival's name and added a short contextual phrase, while replacing a pun that would otherwise have been difficult to follow. Members concluded that the best choice depended on the scene's purpose and the time available to read the screen.
?What differed between the subtitle versions?|Their treatment of wording and cultural references|The length of the film|The actors' voices
?What risk came with adaptation?|Losing clues about a character's background|Making the film silent|Changing the order of scenes
?What did translators do with the festival name?|Kept it and added context|Removed the entire scene|Replaced it with a person's name
!The translators replaced every local reference.|false|They kept the festival name.
>How would you translate a joke from your own language?
@C1|The Archive's Missing Voices|History|provenance=kaydın kökeni;corroborate=başka kanıtla doğrulamak
A municipal archive digitised decades of residents' letters, presenting the collection as a window onto the city's changing identity. The project attracted praise until a historian observed that the letters came almost entirely from households whose property had been subject to formal registration. Tenants, informal workers and recent arrivals were scarcely represented.
The archivists responded by publishing a description of the collection's provenance and inviting community groups to contribute oral histories. They resisted treating these interviews as straightforward substitutes for letters. An interview conducted today reflects both the event remembered and the circumstances of recollection. Where possible, the team sought to corroborate accounts with contemporary records, while retaining uncertainty when sources disagreed.
The revised exhibition thus made the archive's gaps visible. Its organisers argued that transparency about what survives can be as informative as the surviving material itself.
?What prompted the archive to revise its presentation?|The collection's uneven social coverage|A failure to digitise letters|A dispute over spelling
?Why were interviews not treated as direct substitutes?|Memory is shaped by the present context|Interviews cannot be recorded|Letters always contain accurate facts
?What is the central argument?|A collection's omissions can inform interpretation|Oral histories should replace written records|All sources are equally reliable
!The team discarded accounts that could not be corroborated.|false|They retained uncertainty when sources disagreed.
>How might an exhibition represent people absent from official records?
@C1|The Replication Workshop|Research|replication=tekrarlama;robust=sağlam
At a research workshop, three teams attempted to reproduce a published finding about attention during reading. Each used the original instructions, but their participants came from different age groups and their sessions took place in different settings. Two teams found a smaller effect than the original study; the third found no clear effect.
The organisers warned against interpreting the outcome as a simple verdict on the original researchers. Small samples, differences in testing conditions and uncertainty in the original estimate could all contribute to the discrepancy. They recommended registering future analyses in advance and coordinating a larger study with a shared protocol. They also distinguished direct replication from conceptual replication, which tests the same idea using a different method.
The workshop's report made the uncertainty explicit and provided materials so that other teams could investigate the finding.
?Why was a simple verdict discouraged?|Several differences could explain the results|The teams had not collected data|The original study had no method
?What distinguishes conceptual replication?|It tests the idea using a different method|It copies every procedure exactly|It avoids testing an idea
?What did the organisers recommend?|A larger coordinated study with a shared protocol|Keeping methods private|Ignoring differences in samples
!All three teams found no effect.|false|Two found a smaller effect and one found no clear effect.
>What information would help you interpret the disagreement?
@C1|Designing for Uncertainty|Technology|contingency=beklenmedik durum;redundancy=yedeklilik
An engineering team was asked to design a digital booking system for public sports facilities. The brief specified high availability, but the team discovered that staff often handled walk-in visitors when the network failed. A system optimised solely for continuous connectivity would leave those staff without a reliable way to resolve conflicting reservations.
The team proposed a limited offline mode. Each facility would retain a recent local schedule, record provisional bookings and reconcile them when the connection returned. The proposal introduced a new risk: two locations might reserve the same court. To make this visible, the design flagged conflicts for staff review rather than silently overwriting one entry.
During a pilot, staff rehearsed outages and documented the decisions they needed to make. The team used these observations to refine the interface and clarify which bookings were confirmed. The exercise showed how a contingency plan can expose assumptions hidden in a seemingly straightforward specification.
?What assumption did the original design risk making?|The network would always be available|Staff never used computers|Courts could not be booked
?How were conflicting bookings handled?|Flagged for staff review|Silently overwritten|Automatically charged twice
?What did the pilot contribute?|Evidence about staff decisions during outages|Proof that outages cannot occur|A replacement for all staff
!Offline bookings were always immediately confirmed.|false|The system recorded provisional bookings.
>What trade-off would you accept during an outage?
@C1|The Language of Expertise|Language|register=dil düzeyi;accessible=erişilebilir
A public health museum invited specialists to rewrite an exhibition about how cities monitor air quality. The first drafts were accurate but dense with abbreviations and qualifications. Visitors could repeat several terms after reading them yet struggled to explain what a measurement could and could not tell them.
An editor suggested organising each panel around a practical question. One panel asked why two sensors on the same street might disagree. The revised text explained differences in placement, timing and calibration, then linked to a technical note for readers who wanted more detail. Specialists reviewed the revisions to ensure that simplification had not removed important limitations.
The museum later asked visitors to interpret two sample readings. More visitors identified the relevance of sensor placement than before. The evaluation was modest, but it suggested that accessible explanations could preserve uncertainty while making it easier to reason with evidence.
?What difficulty did visitors have with the first drafts?|They could not explain the measurements' limits|They refused to read any terms|They could not see the panels
?How did the editor organise the panels?|Around practical questions|By alphabetical order only|Around the specialists' names
?Why did specialists review the revisions?|To preserve important limitations|To remove every qualification|To increase the number of abbreviations
!The evaluation proved the approach works everywhere.|false|The museum described its evaluation as modest.
>How would you explain a technical term to a younger learner?
@C1|The Quiet Negotiation|Society|compromise=uzlaşma;mandate=yetki
A neighbourhood association had authority to recommend changes to a public square but could not approve construction. Members initially divided over whether to prioritise a play area or space for an outdoor market. Each side interpreted the other's proposal as an attempt to exclude its own users.
A facilitator asked participants to describe when they used the square and what prevented them from returning. The resulting timetable showed that the market occupied weekend mornings, while families most often visited after school. The group drafted a proposal for movable stalls and a permanent shaded seating area. It also recorded unresolved concerns about storage and cleaning.
The association submitted the proposal to the council with a request for a temporary trial. Its members agreed that a compromise should be judged by how it worked for users, including those who had not attended the meetings.
?What authority did the association have?|It could recommend changes|It could approve construction|It owned the square
?What revealed an opportunity for compromise?|Different patterns of use across the week|A vote to ban markets|A larger construction budget
?Why request a temporary trial?|To evaluate the arrangement in practice|To avoid council approval|To end all consultation
!All concerns were resolved before submission.|false|Storage and cleaning remained open.
>Whose perspective might still be missing?
@C2|The Metric That Changed the Work|Economics|proxy=dolaylı ölçüt;incentive=teşvik
A language centre began tracking the number of feedback comments teachers left on student essays. The measure was intended as a rough proxy for the attention devoted to each learner. Within a term, the average number of comments rose sharply, while students reported little change in the usefulness of the feedback.
A closer review revealed that some teachers had divided a single substantive observation into several short remarks. Others had moved away from end-of-essay summaries because the dashboard counted only comments attached to individual passages. Neither practice necessarily reflected a decline in effort. The metric had altered which forms of work were visible to managers.
The centre replaced the target with periodic reviews of anonymised essays and student revisions. It retained comment counts as a diagnostic signal, interpreted alongside interviews rather than as a performance ranking. The director described the change as a reminder that a measure can become an incentive, thereby changing the process it was designed to observe.
?Why did the comment count increase?|Teachers changed how feedback was recorded|Every essay became longer|Students stopped revising
?Why did the centre retain the counts?|They could still serve as a diagnostic signal|They perfectly measured teaching quality|They were required for ranking
?What is the passage's main distinction?|A proxy can reshape the behaviour it measures|More comments always mean better teaching|Qualitative review cannot be useful
!The centre concluded that teachers had necessarily reduced their effort.|false|The review did not establish a decline in effort.
>When might a useful measure become a misleading target?
@C2|A Translation of Silence|Literature|ambiguity=belirsizlik;ellipsis=eksilti
In a comparative literature seminar, students examined three translations of a fictional exchange in which a daughter asks her father whether he intends to return. His answer consists of a reference to the weather followed by an unfinished sentence. The first translator supplied an explicit refusal, the second preserved the interruption, and the third rearranged the dialogue so that the silence fell at the end of the scene.
The seminar considered what each choice allowed the reader to infer. An explicit refusal clarified the plot but narrowed the range of possible motives. Preserving the interruption retained ambiguity while risking confusion in a language where the construction sounded unnatural. Moving the silence shifted emphasis from the father's hesitation to the daughter's response.
Rather than ranking the versions in isolation, the students asked how each translation worked within the larger narrative. A choice that appeared excessive in one paragraph might be supported by patterns established elsewhere. The exercise illustrated the difficulty of preserving the relationship between language, rhythm and inference across a whole work.
?What did the explicit refusal change?|It narrowed the possible motives|It made the father ask a question|It removed the weather reference in every version
?What did moving the silence emphasise?|The daughter's response|The weather forecast|The translator's biography
?Why consider the whole narrative?|Earlier patterns can support a local choice|Individual sentences have no meaning|All translations become identical
!The seminar ranked the versions solely by literal accuracy.|false|Students considered each version in its narrative context.
>How can a pause carry meaning in conversation?
@C2|The Limits of a Counterfactual|Research|counterfactual=karşıolgusal durum;confounder=karıştırıcı etken
A policy analyst evaluating a library's extended opening hours faced an apparently simple question: did the change increase membership? Membership rose after the new hours began, but the library had simultaneously introduced an online registration service and a local school had closed its own reading room. A before-and-after comparison could not isolate the effect of longer hours.
The analyst looked for comparable libraries that had changed neither their hours nor registration process. Even then, the comparison depended on an assumption that membership trends would have evolved similarly without the intervention. Historical trends offered some support, although differences in neighbourhood growth remained a potential confounder.
The final report presented a range of estimates under alternative assumptions. It also documented a result less dependent on the comparison: evening visitors frequently used the building after the former closing time. The report distinguished evidence that the service was used from evidence that it caused the membership increase.
?Why was the before-and-after comparison insufficient?|Other changes occurred at the same time|Membership did not increase|The library kept no records
?What assumption underlay the comparison?|Trends would have been similar without the change|Both libraries had identical buildings|Every visitor became a member
?Which finding required fewer causal assumptions?|Evening visitors used the library after its old closing time|Longer hours caused all membership growth|Online registration had no effect
!The report claimed a single certain causal estimate.|false|It presented a range under alternative assumptions.
>What comparison would you seek for a similar evaluation?
@C2|The City as Palimpsest|Urban studies|palimpsest=katmanlı izler bütünü;erasure=silme
An urban historian described the city as a palimpsest: successive generations inscribed their plans upon streets that retained traces of earlier uses. A warehouse became a theatre, its loading doors surviving behind a new facade. A road followed the curve of a canal that had long since been filled in. Such traces were legible to some residents and invisible to others.
The historian warned that the metaphor could romanticise displacement. A surviving facade might celebrate industrial heritage while obscuring the workers whose homes were demolished during redevelopment. Preservation, therefore, involved choices about which histories were made publicly visible.
At a planning meeting, residents proposed recording oral accounts alongside architectural surveys. The resulting map marked both surviving structures and places that had disappeared. Its creators treated disagreements over memory as part of the record, acknowledging that no single account could exhaust the city's past.
?What does the palimpsest metaphor convey?|New uses retain traces of earlier ones|Every old building remains unchanged|Cities develop without planning
?What risk did the historian identify?|Heritage can obscure displacement|Oral accounts cannot be collected|Old roads are always unsafe
?What did the residents add to the map?|Oral accounts and vanished places|Only property prices|A list of new shops
!The map included only surviving buildings.|false|It also marked places that had disappeared.
>Which local history might be overlooked in a heritage map?
@Pre-A1|The Blue Kite|Play|kite=uçurtma;wind=rüzgâr
I have a blue kite. It is a big kite. My sister has a small red kite. We go to the hill. The wind is strong. Our kites are in the sky.
?What colour is my kite?|Blue|Red|Yellow
?Who has a red kite?|My sister|My brother|My friend
?Where do they go?|To the hill|To the shop|To school
!Both kites are in the sky.|true|The last sentence says so.
>What colour is your kite?
@Pre-A1|Lunch at Home|Food|soup=çorba;spoon=kaşık
It is one o'clock. We have lunch at home. There is soup on the table. I have a spoon. My brother has bread. We eat together.
?What food is on the table?|Soup|Pizza|Rice
?What does the speaker have?|A spoon|A fork|A cup
?Who has bread?|The brother|The sister|The speaker
!They eat at home.|true|They have lunch at home.
>What do you have for lunch?
@Pre-A1|The Yellow Bike|Transport|bike=bisiklet;fast=hızlı
This is my bike. It is yellow. My friend has a black bike. We ride in the park. My friend rides fast. I ride slowly. We stop by a tree.
?What colour is the bike?|Yellow|Black|Blue
?Where do they ride?|In the park|At school|On the beach
?Where do they stop?|By a tree|At a shop|By a bus
!The speaker rides faster than the friend.|false|The speaker rides slowly.
>Can you ride a bike?
@A1|A Message from the Pool|Messages|pool=havuz;bring=getirmek
Hi Ada, the swimming pool opens at ten tomorrow. Let's meet at the front door at ten fifteen. Bring a towel and a bottle of water. You can buy a ticket at the desk. I have an extra swimming cap if you need one. See you, Ece.
?When does the pool open?|At ten|At ten fifteen|At nine
?What should Ada bring?|A towel and water|A ticket and a book|A cap and shoes
?Where will they meet?|At the front door|At the bus stop|At Ece's house
!Ece has an extra swimming cap.|true|She offers to bring one.
>What would you bring to the pool?
@A1|The Sunday Market|Shopping|market=pazar;stall=tezgâh
On Sunday morning, my family goes to the market. Mum buys tomatoes at the first stall. Dad buys apples at the next stall. I choose a small pot of honey. We carry everything in two cloth bags. We have breakfast at home after shopping.
?What does Mum buy?|Tomatoes|Apples|Honey
?How many bags do they use?|Two|One|Three
?When do they have breakfast?|After shopping|Before shopping|At the market
!The speaker chooses honey.|true|The speaker chooses a small pot of honey.
>What food do you buy at a market?
@A1|Our Class Calendar|School|calendar=takvim;trip=gezi
Our teacher puts a calendar on the wall. On Tuesday we have a music lesson. On Thursday we visit the science museum. We need to be at school at eight on Thursday. We come back at three. I write the dates in my notebook.
?When is the music lesson?|Tuesday|Thursday|Friday
?Where does the class visit?|The science museum|The library|The sports centre
?When must students be at school on Thursday?|At eight|At three|At ten
!The class returns at three.|true|They come back at three.
>What is on your class calendar?
@A2|The Lunch Ticket|Fiction|ticket=bilet;canteen=yemekhane
At the school canteen, Mert found a lunch ticket on the floor. It had a name on the back: Sofia. He remembered a new student called Sofia in the music club. He took the ticket to the club room, but the door was locked. A teacher told him the club met on Friday, not Thursday. Mert left the ticket at reception with a note about where he found it. The next day, Sofia thanked him.
?Where did Mert find the ticket?|In the canteen|In the club room|At reception
?When does the club meet?|Friday|Thursday|Monday
?Where did he leave the ticket?|At reception|On the floor|In his bag
!Mert gave the ticket directly to Sofia that day.|false|He left it at reception.
>What would you do with a lost ticket?
@A2|A Library Email|Email|renew=uzatmak;due=son teslim zamanı
Dear Ms Green,
I borrowed two books on Monday. They are due next week, but I will be away for a school trip. Can I renew them online? I have already returned the magazine. If I need to visit the library, I can come on Friday afternoon.
Thank you,
Nora
?Why does Nora ask to renew the books?|She will be away|She lost the books|She needs a magazine
?What has she returned?|The magazine|Both books|Nothing
?When can she visit if necessary?|Friday afternoon|Monday morning|Sunday evening
!Nora asks whether she can renew online.|true|Her first question asks about online renewal.
>Write a short reply from the librarian.
@A2|The Museum Notice|Notice|entrance=giriş;closed=kapalı
The town museum will close its main entrance on Wednesday for painting. Visitors should use the garden entrance between ten and four. The café will stay open, but the museum shop will close at three. School groups should phone before arriving so that a member of staff can meet them.
?Why is the main entrance closed?|For painting|For a concert|For a school trip
?When does the shop close?|At three|At four|At ten
?What should school groups do?|Phone before arriving|Enter through the café|Arrive after four
!The café will stay open.|true|The notice says the café will stay open.
>Where would you enter on Wednesday?
@B1|The Film Club Vote|Culture|vote=oy vermek;screening=gösterim
The film club wanted to choose a film for its next Friday screening. Members suggested a comedy, a documentary and a mystery. The organiser asked each person to explain their choice before voting. Several students wanted subtitles because they were learning English.
The documentary won by two votes. However, the organiser checked whether an English subtitle file was available before confirming the choice. When the club discovered that the file was incomplete, it contacted the distributor and postponed the screening by a week. Members agreed that the extra time was worth it.
?What did several students want?|English subtitles|A shorter film only|A different meeting room
?Why was the screening postponed?|The subtitle file was incomplete|The documentary lost the vote|The room was closed
?Who won the vote?|The documentary|The comedy|The mystery
!The club confirmed the screening before checking subtitles.|false|It checked before confirming.
>How would you choose a film for your class?
@B1|The Unused Ticket|Fiction|refund=geri ödeme;exchange=değiştirmek
Elif had bought two tickets for a weekend concert, but her friend became ill. At the venue, a sign explained that refunds were only available if the event was cancelled. The staff offered to exchange one ticket for a later concert, provided a seat was available.
Elif called her friend, who preferred to keep the original ticket and let someone else use it. They checked the venue's rules and found that a transfer was allowed. Elif offered the spare ticket to a neighbour, who agreed to pay its original price. They arranged to meet outside the entrance.
?When were refunds available?|If the event was cancelled|Whenever a visitor was ill|Only after the concert
?What did Elif's friend prefer?|Let someone else use the ticket|Cancel the concert|Change the venue
?What did the neighbour agree to do?|Pay the original price|Buy two tickets|Meet at another venue
!The venue allowed ticket transfers.|true|They checked the rules and found that transfers were allowed.
>What could Elif do if transfers were not allowed?
@B2|The Borrowing Shelf|Community|inventory=envanter;availability=bulunabilirlik
A community centre introduced a shelf of tools that residents could borrow for small home projects. The first version of its online inventory showed which items were in stock, but it did not indicate when borrowed items were due back. Residents often travelled to the centre to request tools that were unavailable.
The centre added expected return dates and a waiting list. Staff warned that the dates were estimates because borrowers could request extensions. After six weeks, unnecessary trips had declined, although the team could not tell whether the new display or a change in opening hours had contributed more. They planned to collect feedback before expanding the service.
?What information was missing initially?|Expected return dates|Tool names|The centre's address
?Why were return dates estimates?|Borrowers could request extensions|Staff never recorded loans|The centre had no tools
?What remained uncertain?|Which change reduced unnecessary trips most|Whether any tools existed|Whether residents used the centre
!The team established that the display alone caused the decline.|false|Opening hours changed too.
>How could the centre evaluate the waiting list?
@B2|A Caption for the Photograph|Arts|caption=altyazı;context=bağlam
A photography exhibition included an image of a crowded railway platform taken during a festival. The first caption described the crowd as commuters on their way to work. A visitor recognised the location and pointed out that the photograph had been taken on a public holiday.
The curator contacted the photographer, who confirmed the date but could not identify every person in the image. The revised caption described the festival and the location while leaving individual motives open. The curator also added a note explaining the correction. Visitors could see how a small change in context had altered the interpretation of the same photograph.
?What was wrong with the first caption?|It assumed why people were there|It named the wrong station|It gave no description
?What could the photographer confirm?|The date|Every person's motive|The visitors' jobs
?Why include a correction note?|To make the change transparent|To remove the photograph|To identify every person
!The revised caption claimed everyone was commuting.|false|It left individual motives open.
>How might captions influence your reading of a photograph?
@B2|The Practice Room Survey|Education|respondent=katılımcı;representative=temsil edici
A language department asked students whether it should keep its practice room open during lunch. Most respondents supported the idea, and the department initially planned to extend the hours. A teacher noticed that the survey link had been shared only in the room's existing booking system.
The department sent a second invitation to all language students, including those who had never booked the room. Some new respondents wanted lunchtime access, while others preferred an evening session. The department tested one lunchtime and one evening opening each week. It planned to compare attendance and ask users which times they could realistically attend.
?Why was the first survey limited?|It reached existing users of the booking system|It had too many responses|It included students from every department
?What did some new respondents prefer?|Evening access|A larger booking fee|A different language
?What did the department decide to test?|Lunchtime and evening openings|Only a permanent lunchtime change|Closing the room
!The first survey represented all students equally.|false|It reached only the existing booking system's users.
>How would you reach students who never use the room?
@C1|The Curator's Footnote|History|annotation=not;attribution=eser sahipliği atfı
A regional museum displayed a manuscript long attributed to a single translator. A researcher noticed that the marginal annotations were written in several hands and that some proposed alternative renderings of the same passages. The discovery did not establish who wrote each note, but it complicated the exhibition's account of solitary authorship.
The curator revised the display to distinguish the attribution of the main text from the uncertain history of its annotations. A digital image allowed visitors to compare the handwriting without handling the manuscript. The museum invited further research while declining to assign names to contributors for whom it had no documentary evidence.
?What did the annotations suggest?|The manuscript may reflect multiple contributors|The main text was certainly forged|Every contributor was identified
?What distinction did the curator make?|Main-text attribution and annotation history|Paper quality and display lighting|The date and location of the museum
?Why avoid naming the annotators?|There was insufficient evidence|The museum had no images|The notes were identical
!The researcher established the identity of every annotator.|false|The discovery did not establish who wrote each note.
>How should a museum present uncertain authorship?
@C1|The Platform's Default|Technology|default=varsayılan;salience=belirginlik
A learning platform displayed a recommended sequence of lessons when students opened a course. Designers intended the sequence as guidance, but interviews suggested that some students interpreted it as a compulsory order. Others skipped useful revision because the recommendation system gave newly released lessons greater prominence.
The team tested a revised interface that labelled recommendations explicitly and offered a visible route to earlier material. Students could still follow the suggested sequence. The evaluation combined usage records with interviews, since clicks alone could not reveal whether a learner understood the options. The team postponed a permanent rollout until it had examined differences across levels.
?How did some students interpret the sequence?|As compulsory|As a list of optional resources only|As a record of completed work
?Why combine interviews with usage records?|Clicks cannot show whether options were understood|Interviews provide exact click counts|Usage records never contain useful information
?What remained open?|Whether effects differed by level|Whether students could open the course|Whether the interface had labels
!The team immediately made the revision permanent.|false|It postponed rollout pending further evaluation.
>What other defaults might be mistaken for rules?
@C1|A Disputed Translation|Literature|register=dil düzeyi;nuance=anlam inceliği
A theatre group translated a scene in which a younger character addresses an older neighbour with a formal pronoun. In the original language, a sudden switch to an informal form signals that their relationship has changed. English offered no direct equivalent in ordinary contemporary dialogue.
The translators experimented with a change in titles, a shorter sentence and a shift in rhythm. During rehearsal, one version sounded sarcastic, although the original scene was affectionate. The actors suggested retaining the title until the final line, where a first name could mark the change. The group chose this version after discussing how the earlier scenes had established the relationship.
?What was difficult to transfer directly?|The pronoun shift marking intimacy|The location of the scene|The number of characters
?What problem emerged in rehearsal?|One version sounded sarcastic|The actors forgot every line|The original was unavailable
?How did the group mark the change?|By using a first name in the final line|By removing the neighbour|By adding a narrator throughout
!The final choice was made without considering earlier scenes.|false|The group considered the relationship established earlier.
>What other cues can express a change in formality?
@C2|The Weight of an Exception|Philosophy|exception=istisna;precedent=emsal
A committee administering a small grant programme allowed applicants to submit supporting documents after the deadline when circumstances beyond their control had prevented timely submission. The rule was intended to preserve access without making the deadline meaningless. Yet the committee rarely recorded why an exception had been granted, making it difficult to explain apparently similar decisions.
A reviewer proposed publishing anonymised examples of decisions and the reasons behind them. The committee accepted the proposal but resisted turning the examples into an exhaustive list of permissible circumstances. An unforeseen case might merit consideration even if it resembled no published example. The revised guidance therefore described the considerations used in reaching decisions and retained a route for review.
?What made the earlier decisions hard to explain?|Reasons for exceptions were rarely recorded|Every applicant submitted on time|The programme had no deadline
?Why avoid an exhaustive list?|Unexpected cases might still deserve consideration|The committee wanted no guidance|Examples could never be anonymised
?What did the revised guidance retain?|A route for review|An automatic ban on late documents|A guarantee of every grant
!The committee made every published example binding in all cases.|false|It retained discretion for unforeseen cases.
>How could the committee balance consistency and discretion?
@C2|The Boundary of a Dataset|Research|selection bias=seçim yanlılığı;inference=çıkarım
An urban research team analysed reports submitted through a city cycling app to identify difficult junctions. The reports clustered around the central business district, where app use was especially common. The team initially considered ranking junctions by report count, then recognised that the denominator was unknown: it could not estimate how many cyclists passed each location.
The researchers combined the reports with manual counts at a sample of junctions and interviews with riders who did not use the app. The additional evidence suggested several underreported problems on the outskirts. The final map distinguished observed reporting density from independently assessed difficulty. Its authors cautioned that neither measure captured every rider's experience.
?Why was report count alone misleading?|The number of riders at each location was unknown|The app had no reports|All junctions had identical traffic
?What did interviews add?|Evidence from riders outside the app sample|Exact counts for every junction|Proof that central junctions were easy
?What did the final map distinguish?|Reporting density and assessed difficulty|New and old phones|Cyclists and pedestrians only
!The team claimed to capture every rider's experience.|false|The authors explicitly cautioned against that claim.
>What denominator would you need to compare report rates?
@C2|A History in the Conditional|Literature|counterfactual=karşıolgusal;contingency=olumsallık
A literary historian examined a set of letters in which a novelist described several endings she had considered for an unfinished manuscript. Later commentators treated one letter as evidence that the novel would inevitably have ended in reconciliation. Yet the letter presented reconciliation as one possibility among several and linked it to a revision of the opening chapter that was never completed.
The historian argued that drafts reveal a field of possibilities rather than a transparent record of intention. Reading them as a sequence of settled decisions can impose retrospective coherence on a process marked by uncertainty. The exhibition placed the letters alongside competing outlines and dated each item where possible. Visitors were invited to distinguish what the documents established from what remained conjectural.
?Why was the claim of an inevitable ending disputed?|The letter presented a conditional possibility|The novel had been published in full|The letter contained no ending
?What did the historian say drafts reveal?|A range of possibilities|A single fixed intention|The readers' future reactions
?What was placed alongside the letters?|Competing outlines|Only reviews of the published novel|A complete final manuscript
!The proposed revision of the opening chapter was completed.|false|The letter referred to a revision never completed.
>How can later knowledge distort the reading of an unfinished work?`,
it: String.raw`@Pre-A1|La borsa verde|Scuola|borsa=çanta;verde=yeşil
La mia borsa è verde. È sulla sedia. Nella borsa ho due libri e una penna. La penna è nera.
?Di che colore è la borsa?|Verde|Rossa|Blu
?Dove è la borsa?|Sulla sedia|Sul tavolo|A casa
?Quanti libri ci sono?|Due|Tre|Uno
!La penna è nera.|true|La penna è nera.
>Di che colore è la tua borsa?
@Pre-A1|Al parco|Natura|parco=park;albero=ağaç
Sono al parco con Luca. C'è un grande albero. Sotto l'albero c'è un cane. Il cane è bianco. Luca ha una palla.
?Con chi sono al parco?|Con Luca|Con Anna|Con mia madre
?Di che colore è il cane?|Bianco|Nero|Marrone
?Che cosa ha Luca?|Una palla|Un libro|Una bici
!Il cane è sotto l'albero.|true|Il testo lo dice.
>Che cosa fai al parco?
@A1|La colazione di Marta|Cibo|colazione=kahvaltı;latte=süt
Marta si alza alle sette. Fa colazione in cucina con suo fratello. Mangia pane e marmellata e beve latte. Suo fratello beve tè. Alle otto vanno a scuola a piedi. Oggi piove, quindi portano due ombrelli.
?Che cosa beve Marta?|Latte|Tè|Acqua
?Come vanno a scuola?|A piedi|In autobus|In macchina
?Perché portano gli ombrelli?|Perché piove|Perché fa caldo|Perché nevica
!Il fratello beve tè.|true|Il fratello beve tè.
>Che cosa mangi a colazione?
@A1|Il negozio di Paolo|Shopping|negozio=mağaza;chiuso=kapalı
Paolo lavora in un piccolo negozio di libri. Il negozio apre alle nove e chiude alle sei. Il lunedì è chiuso. Oggi è sabato. Una ragazza cerca un libro sugli animali. Paolo le mostra due libri. Lei compra quello sui gatti.
?Quando è chiuso il negozio?|Il lunedì|Il sabato|Il venerdì
?Che cosa cerca la ragazza?|Un libro sugli animali|Un quaderno|Una penna
?Quale libro compra?|Quello sui gatti|Quello sui cani|Nessuno
!Oggi è lunedì.|false|Oggi è sabato.
>Che cosa cerchi in una libreria?
@A2|Il treno in ritardo|Viaggi|ritardo=gecikme;binario=peron
Giulia doveva prendere il treno delle undici per visitare sua zia. Alla stazione ha letto che il treno aveva trenta minuti di ritardo. Ha telefonato alla zia e poi ha comprato un panino. Quando il treno è arrivato, il binario era diverso da quello indicato sul biglietto. Giulia ha seguito i cartelli ed è salita in tempo.
?Perché Giulia ha aspettato?|Il treno era in ritardo|La zia era in ritardo|La stazione era chiusa
?Che cosa ha comprato?|Un panino|Un biglietto|Un ombrello
?Che cosa era diverso?|Il binario|Il prezzo|La destinazione
!Giulia ha perso il treno.|false|È salita in tempo.
>Che cosa fai quando un treno è in ritardo?
@A2|La festa sul balcone|Famiglia|balcone=balkon;preparare=hazırlamak
Sabato scorso Amir ha invitato quattro amici a casa per il suo compleanno. Voleva mangiare sul balcone, ma nel pomeriggio ha cominciato a piovere. Gli amici hanno aiutato a spostare il tavolo in salotto. Hanno preparato la pizza insieme e hanno ascoltato musica. Alla fine della serata la pioggia è finita e hanno fatto una foto sul balcone.
?Quanti amici ha invitato?|Quattro|Tre|Cinque
?Dove hanno mangiato?|In salotto|Sul balcone|Al ristorante
?Quando hanno fatto la foto?|Quando è finita la pioggia|Prima della festa|A scuola
!Hanno preparato la pizza insieme.|true|La preparazione è stata un'attività di gruppo.
>Come organizzeresti una festa con la pioggia?
@B1|La biblioteca di quartiere|Comunità|prestito=ödünç verme;volontario=gönüllü
La biblioteca di quartiere ha chiesto ai residenti come migliorare il servizio. Molti genitori desideravano un orario più lungo il sabato, mentre gli studenti chiedevano più posti tranquilli per studiare. Il personale non poteva assumere nuovi dipendenti subito.
Un gruppo di volontari ha proposto un'apertura sperimentale di due ore il sabato mattina. Il personale avrebbe continuato a gestire i prestiti, mentre i volontari avrebbero aiutato i visitatori a trovare i libri. Dopo un mese, la biblioteca avrebbe raccolto opinioni prima di decidere se continuare.
?Che cosa chiedevano gli studenti?|Più posti tranquilli|Meno libri|Un nuovo edificio
?Quanto sarebbe durata l'apertura aggiuntiva?|Due ore|Un giorno|Un mese
?Chi avrebbe gestito i prestiti?|Il personale|Solo i volontari|I genitori
!La decisione definitiva era già stata presa.|false|La biblioteca avrebbe raccolto opinioni.
>Quale servizio aggiungeresti alla biblioteca?
@B1|Il giornale scolastico|Media|intervista=röportaj;pubblicare=yayımlamak
Gli studenti del giornale scolastico hanno intervistato la cuoca della mensa per un articolo sullo spreco alimentare. Avevano preparato domande sui piatti più popolari, ma durante l'intervista hanno scoperto che la mensa registrava ogni giorno il cibo avanzato. Hanno chiesto di vedere i dati senza pubblicare i nomi degli studenti.
L'articolo ha confrontato due settimane e ha suggerito di offrire porzioni di dimensioni diverse. Prima di pubblicarlo, il gruppo ha controllato con la cuoca che i dati fossero stati interpretati correttamente.
?Che cosa registrava la mensa?|Il cibo avanzato|I nomi dei giornalisti|Le assenze
?Che cosa ha suggerito l'articolo?|Porzioni di dimensioni diverse|Chiudere la mensa|Aumentare i prezzi
?Con chi hanno controllato i dati?|Con la cuoca|Con il preside soltanto|Con i genitori
!Hanno pubblicato i nomi degli studenti.|false|Hanno evitato di pubblicarli.
>Quale domanda faresti alla cuoca?
@B2|Una città a misura di pedone|Urbanistica|pedone=yaya;consultazione=danışma
Il comune ha proposto di trasformare una strada centrale in un'area pedonale durante il fine settimana. I commercianti speravano in un aumento delle visite, ma alcuni temevano difficoltà per le consegne. Durante la consultazione, i residenti hanno chiesto anche come sarebbero stati garantiti gli accessi per le persone con mobilità ridotta.
Il progetto pilota ha previsto una fascia mattutina per le consegne e percorsi accessibili segnalati. Il comune ha deciso di misurare sia il passaggio dei pedoni sia i tempi di consegna. I risultati sarebbero stati pubblicati prima di qualsiasi decisione permanente.
?Quale problema segnalavano alcuni commercianti?|Le consegne|La mancanza di negozi|Il prezzo dei biglietti
?Che cosa prevedeva il progetto pilota?|Una fascia per le consegne e percorsi accessibili|Una chiusura permanente immediata|Il divieto di accesso ai residenti
?Perché misurare i tempi di consegna?|Per valutare gli effetti sui negozi|Per eliminare il traffico dei pedoni|Per contare i turisti
!La decisione permanente era già stata presa.|false|Il comune avrebbe prima pubblicato i risultati.
>Quali altri dati raccoglieresti?
@B2|Il valore delle recensioni|Economia|recensione=değerlendirme;campione=örneklem
Una piattaforma di prestito di attrezzature mostrava una media delle recensioni accanto a ogni oggetto. Gli utenti notavano che una valutazione di cinque stelle basata su due giudizi appariva più alta di una valutazione di 4,8 basata su cento giudizi.
Il gruppo di progettazione ha aggiunto il numero delle recensioni e una breve spiegazione della loro distribuzione. Ha poi osservato come nuovi utenti sceglievano tra oggetti simili. Alcuni hanno iniziato a leggere i commenti sulle condizioni degli oggetti, mentre altri hanno continuato a basarsi sulla media. Il gruppo ha deciso di mantenere entrambe le informazioni visibili.
?Qual era il limite della media da sola?|Nascondeva il numero di giudizi|Mostrava troppi commenti|Non usava stelle
?Che cosa ha aggiunto il gruppo?|Il numero e la distribuzione delle recensioni|Una nuova tariffa|Un elenco di utenti
?Come hanno reagito gli utenti?|In modi diversi|Tutti hanno ignorato i commenti|Tutti hanno scelto cinque stelle
!Tutti gli utenti hanno cambiato comportamento.|false|Alcuni hanno continuato a usare la media.
>Come sceglieresti tra due oggetti con medie diverse?
@C1|Le voci dell'archivio|Storia|provenienza=kaynak kökeni;testimonianza=tanıklık
Un archivio cittadino ha digitalizzato lettere private per documentare la trasformazione di un quartiere. Una ricercatrice ha osservato che quasi tutte provenivano da famiglie proprietarie di immobili. Le esperienze degli affittuari risultavano quindi scarsamente rappresentate.
Gli archivisti hanno pubblicato informazioni sulla provenienza dei documenti e invitato i residenti a offrire testimonianze orali. Hanno precisato che un ricordo raccolto oggi risente del contesto presente. Quando possibile, hanno confrontato le testimonianze con documenti dell'epoca, lasciando esplicite le divergenze. La nuova mostra rendeva visibili anche le lacune della raccolta.
?Quale limite ha rilevato la ricercatrice?|La scarsa presenza degli affittuari|La mancanza di lettere digitali|L'assenza di proprietari
?Perché confrontare le testimonianze con documenti coevi?|Per valutare le divergenze e il contesto|Per eliminare ogni ricordo|Per dimostrare che le lettere sono infallibili
?Che cosa mostrava la nuova mostra?|Anche le lacune della raccolta|Solo documenti recenti|Una storia senza divergenze
!Gli archivisti hanno nascosto le divergenze.|false|Le hanno lasciate esplicite.
>Come rappresenteresti le persone assenti dall'archivio?
@C2|La misura e il comportamento|Ricerca|indicatore=gösterge;incentivo=teşvik
Un centro linguistico ha iniziato a contare i commenti lasciati dai docenti sui saggi. L'indicatore avrebbe dovuto approssimare l'attenzione dedicata a ogni studente. Il numero dei commenti è aumentato rapidamente, ma gli studenti non hanno segnalato un miglioramento altrettanto evidente.
Una verifica ha mostrato che alcuni docenti dividevano osservazioni articolate in più commenti brevi. Altri evitavano i riepiloghi finali, che il sistema non conteggiava. Il centro ha sostituito l'obiettivo numerico con una revisione periodica dei lavori e delle successive riscritture. Ha conservato il conteggio come segnale da interpretare insieme alle interviste, riconoscendo che una misura può modificare il processo che intende osservare.
?Perché il conteggio è aumentato?|È cambiato il modo di registrare il feedback|Ogni saggio è diventato più lungo|Gli studenti hanno smesso di scrivere
?Perché il centro ha conservato il conteggio?|Come segnale da interpretare nel contesto|Come misura perfetta della qualità|Per classificare automaticamente i docenti
?Qual è la tesi centrale?|Un indicatore può modificare il comportamento osservato|Ogni aumento numerico prova un miglioramento|Le interviste sono sempre inutili
!Il centro ha dimostrato che i docenti lavoravano meno.|false|La verifica non dimostrava una riduzione dell'impegno.
>Quando un indicatore rischia di diventare fuorviante?`
};
function build(lang){
 const out=[];let r=null;
 for(const line of (source[lang]||'').trim().split('\n')){
  if(line[0]==='@'){
   const [lv,title,topic,gl]=line.slice(1).split('|');
   const id='extra-r-'+lang+'-'+title.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
   r={id,lv,title,topic,fictional:true,pre:'',text:'',gl:gl.split(';').map(x=>x.split('=')),q:[],talk:[]};out.push(r);
  }else if(line[0]==='?'){
   const [q,a,b,c]=line.slice(1).split('|');r.q.push(['mc',q,[a,b,c],0,'']);
  }else if(line[0]==='!'){
   const [q,truth,why]=line.slice(1).split('|');r.q.push(['tf',q,truth==='true',why,0]);
  }else if(line[0]==='>')r.talk.push(line.slice(1));
  else if(line&&r)r.text+=(r.text?'\n':'')+line;
 }
 return out;
}
return {build};
});
