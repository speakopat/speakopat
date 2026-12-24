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
Your bag is ___ than mine.|heavier|heavyer/more heavier/heaviest|heavy → heavier.
This book is ___ interesting than that one.|more|most/much/the more|Uzun sıfat: more.
My cooking is bad, but his is ___.|worse|badder/more bad/worst|bad → worse.
A lion is ___ than a cat.|bigger|biger/more big/biggest|big → bigger.
Trains are ___ expensive than planes.|less|least/fewer/little|Daha az: less.
It's a ___ colder today than yesterday.|bit|very/more/most|a bit + comparative.
She is two years older ___ me.|than|that/then/from|comparative + than.
#superlatives
It was the ___ day of my life.|happiest|happier/most happy/happyest|-y → -iest.
She is the ___ player in the team.|best|goodest/better/most good|good → best.
This is ___ expensive watch in the shop.|the most|the more/most/more|the most + uzun sıfat.
Who is the ___ person in your family?|youngest|younger/most young/youngst|the + -est.
It’s the most interesting book I have ___ read.|ever|never/yet/already|Superlative + present perfect + ever.
This is the ___ mountain in the country.|highest|higher/most high/more high|high → the highest.
What's the ___ film you've ever seen?|worst|worse/baddest/most bad|bad → the worst.
It's one of the oldest ___ in Europe.|cities|city/citys/city's|one of the + superlative + çoğul.
She's ___ intelligent girl I know.|the most|most/the more/more|the most + uzun sıfat.
He is ___ best friend.|my|the my/a my/mine|İyelik varsa the yok.
February is the shortest month ___ the year.|of|than/from/at|superlative + of.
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
This road has ___ traffic than the other one.|less|fewer/least/little|Sayılamayan: less.
We need ___ chairs than last time.|fewer|less/least/little|Sayılabilen: fewer.
The more you practise, ___ you become.|the better|better/the best/more better|the + comp, the + comp.
Who has the ___ books in the class?|most|more/much/many|En çok: the most.
I don't have as ___ time as you.|much|many/more/most|as much + sayılamayan.
The days are getting ___.|longer and longer|long and long/more and long/longest|Gittikçe: -er and -er.
He made the ___ mistakes; only one!|fewest|less/fewer/least of|En az, sayılabilen.
#othercomp
The earlier we leave, ___ we will arrive.|the sooner|sooner/the soonest/soon|the + comparative, the + comparative.
He is not as ___ as his father.|tall|taller/tallest/more tall|as + yalın sıfat + as.
This phone is exactly the same ___ mine.|as|than/like/with|the same as.
Your bag is similar ___ mine.|to|as/than/with|similar to.
The new road is twice as ___ as the old one.|wide|wider/widest/width|twice as + sıfat + as.
She runs as ___ as her brother.|fast|faster/fastest/more fast|as + zarf + as.
Your phone is different ___ mine.|from|as/of/like|different from.
It's not as cold ___ yesterday.|as|than/like/so|as … as.
The older he gets, the ___ he looks.|happier|happy/happiest/more happier|the + comp, the + comp.
This hill is ___ steeper than that one.|much|very/more/most|much + comparative.
She swims ___ a fish.|like|as/such/so|like + isim.
#edingadj
The film was so ___ that I fell asleep.|boring|bored/bore/boredom|Etkiyi yapan: -ing.
I was ___ when I heard the news.|shocked|shocking/shock/shockingly|Hisseden kişi: -ed.
It was a very ___ journey; we all slept early.|tiring|tired/tire/tiredness|Yolculuk yoruyor: -ing.
Are you ___ in history?|interested|interesting/interest/interestingly|interested in.
The instructions were ___, so nobody understood them.|confusing|confused/confuse/confusion|Yönerge kafa karıştırıyor: -ing.
#adjposition
The soup is ___.|too hot|too much hot/hot too/hotly|be + sıfat.
Is there ___ in the news today?|anything interesting|interesting anything/anything interestingly/any interesting thing of|anything + sıfat.
The ___ is always crowded in summer.|old town|town old/oldly town/town of old|Sıfat isimden önce gelir.
The milk has gone ___.|sour|sourly/sourness/to sour|go + sıfat = -leşmek.
His mother is ___, so she can’t work today.|ill|illness/illy/an ill|be + ill.
Keep the window ___, please.|open|openly/opening it/to opened|keep + nesne + sıfat.
Both sisters are ___, but they don’t look alike.|tall|talls/tallness/tally|Sıfat çoğul eki almaz.
The government helps ___.|the poor|the poors/poors/poor the|the + sıfat = o gruptaki insanlar.
The baby is ___. Please be quiet.|asleep|sleeping deep/sleep/slept|be + asleep.
She looks ___ today.|happy|happily/happiness/happier than|look + sıfat.
The soup smells ___.|delicious|deliciously/deliciousness/delicious well|smell + sıfat.
We need ___ for the party.|something cold|cold something/coldly something/something coldly|something + sıfat.
It was a ___ baby.|sleeping|asleep/sleep/slept|asleep isimden önce gelmez.
#adjorder
She bought a ___ dress.|beautiful long red|red long beautiful/long beautiful red/red beautiful long|Görüş, boyut, renk.
We sat at a ___ table.|large round wooden|wooden round large/round wooden large/wooden large round|Boyut, şekil, malzeme.
He has a ___ car.|nice old German|German old nice/old German nice/German nice old|Görüş, yaş, köken.
I bought a ___ bag in Florence.|lovely small leather|small leather lovely/lovely leather small/leather lovely small|Görüş (lovely) + boyut (small) + malzeme (leather).
My grandmother has a ___ clock.|beautiful old French|French old beautiful/French beautiful old/beautiful French old|Görüş (beautiful) + yaş (old) + köken (French).
They live in a ___ house by the sea.|charming little white|little charming white/white little charming/white charming little|Görüş (charming) + boyut (little) + renk (white).
We ate at a ___ table.|long brown wooden|wooden long brown/long wooden brown/brown wooden long|Boyut (long) + renk (brown) + malzeme (wooden).
He gave her a ___ ring.|gorgeous blue Indian|blue Indian gorgeous/Indian gorgeous blue/blue gorgeous Indian|Görüş (gorgeous) + renk (blue) + köken (Indian).
There is a ___ mirror in the hall.|large round metal|round large metal/round metal large/metal round large|Boyut (large) + şekil (round) + malzeme (metal).
I found a ___ coin on the beach.|tiny ancient Roman|Roman ancient tiny/Roman tiny ancient/tiny Roman ancient|Boyut (tiny) + yaş (ancient) + köken (Roman).
He drives a ___ van.|noisy old yellow|yellow old noisy/noisy yellow old/yellow noisy old|Görüş (noisy) + yaş (old) + renk (yellow).
We watched a ___ film last night.|brilliant new Korean|new brilliant Korean/Korean new brilliant/Korean brilliant new|Görüş (brilliant) + yaş (new) + köken (Korean).
My uncle sold his ___ boat.|huge modern Italian|Italian huge modern/modern huge Italian/Italian modern huge|Boyut (huge) + yaş (modern) + köken (Italian).
She keeps her keys in a ___ box.|square black plastic|black square plastic/plastic square black/black plastic square|Şekil (square) + renk (black) + malzeme (plastic).
The museum has a ___ vase.|priceless Chinese glass|priceless glass Chinese/Chinese glass priceless/Chinese priceless glass|Görüş (priceless) + köken (Chinese) + malzeme (glass).
Dad is wearing his ___ shoes.|comfortable red running|running red comfortable/comfortable running red/red comfortable running|Görüş (comfortable) + renk (red) + amaç (running).
We need a ___ bag for the trip.|strong grey sleeping|sleeping grey strong/grey strong sleeping/sleeping strong grey|Görüş (strong) + renk (grey) + amaç (sleeping).
The cat sleeps on a ___ blanket.|soft pink woollen|soft woollen pink/pink soft woollen/woollen pink soft|Görüş (soft) + renk (pink) + malzeme (woollen).
He plays a ___ guitar.|wonderful old Spanish|Spanish wonderful old/wonderful Spanish old/Spanish old wonderful|Görüş (wonderful) + yaş (old) + köken (Spanish).
A ___ man opened the door.|friendly tall young|young friendly tall/tall young friendly/tall friendly young|Görüş (friendly) + boyut (tall) + yaş (young).
They stayed in a ___ hotel.|cheap small modern|small modern cheap/modern cheap small/cheap modern small|Görüş (cheap) + boyut (small) + yaş (modern).
I’d like a ___ jacket for spring.|nice light-blue cotton|nice cotton light-blue/cotton nice light-blue/light-blue nice cotton|Görüş (nice) + renk (light-blue) + malzeme (cotton).
She put the soup in a ___ bowl.|pretty round orange|pretty orange round/round orange pretty/round pretty orange|Görüş (pretty) + şekil (round) + renk (orange).
There was a ___ dog in the garden.|scary big black|black big scary/scary black big/big black scary|Görüş (scary) + boyut (big) + renk (black).
We bought four ___ chairs.|elegant Swedish wooden|Swedish elegant wooden/elegant wooden Swedish/Swedish wooden elegant|Görüş (elegant) + köken (Swedish) + malzeme (wooden).
He carries a ___ knife when he goes camping.|short steel hunting|hunting short steel/steel hunting short/steel short hunting|Boyut (short) + malzeme (steel) + amaç (hunting).
#agreement
The box of old photos ___ under my bed.|is|are/were/have been|Baş isim box: tekil.
One of my cousins ___ in Rome.|lives|live/living/are living|one of … tekil fiil alır.
Everybody in our class ___ this song.|knows|know/are knowing/have known|everybody tekil.
The police ___ questioning two men.|are|is/was/has|police çoğul fiil alır.
Maths ___ easier than physics.|is|are/were/be|Ders adı tekildir.
The news on TV ___ very sad last night.|was|were/are/have been|news tekildir.
Twenty euros ___ too much for a sandwich.|is|are/were/have|Para tek miktar sayılır.
Each of the rooms ___ its own bathroom.|has|have/having/are|each of tekil fiil alır.
People ___ always kind to us in that village.|are|is/was/be|people çoğuldur.
My brother, together with his friends, ___ a band.|has|have/are having/having|Özne my brother.
Neither the teacher nor the students ___ ready.|were|was/is/has been|Fiil yakındaki özneye uyar.
There ___ a pen and two books on the desk.|is|are/were/have|Yakındaki isim tekil: a pen.
The students in the front row ___ asleep.|are|is/was/has been|Baş isim students: çoğul.
#wordorder
We ___ last weekend.|played tennis in the park|in the park played tennis/played in the park tennis/tennis played in the park|Fiil + nesne + yer + zaman.
She ___ very well.|speaks English|English speaks/speaks the English in/does English speak|Fiil + nesne + zarf.
He ___ late for work.|is never|never is/is not never/never does|be + sıklık zarfı.
I ___ my homework before dinner.|usually do|do usually/am usually do/usually am doing|Sıklık zarfı + ana fiil.
My aunt gave ___ for my birthday.|me a watch|a watch me/to me a watch/me to a watch|Kişi + şey.
Can you send this photo ___ my email?|to|for/at/with|Şey + to + yer/kişi.
Dad made a sandwich ___ me.|for|to/at/of|make … for.
They ___ every summer.|go to the seaside|to the seaside go/go the seaside to/the seaside go to|Fiil + yer + zaman.
I like ___ very much.|this game|very this game/much this game/game this|very much nesneden sonra gelir.
He has ___ a camel.|never ridden|ridden never/never rode/not never ridden|have + never + V3.
Do you ___ to school?|always walk|walk always/always walking/are always walk|Yardımcı fiil + özne + zarf + V1.
We ___ yesterday.|saw a film at school|at school a film saw/saw at school a film/a film saw at school|Fiil + nesne + yer + zaman.
#sodoi
I love summer. – So ___ I.|do|am/have/did|Present Simple: do.
I was at home last night. – So ___ I.|was|did/am/were|was yinelenir.
I can't whistle. – ___ can I.|Neither|So/Too/Either|Olumsuz: neither.
We went by bus. – So ___ they.|did|went/were/do|Past Simple: did.
Can has finished, and so ___ Ece.|has|does/is/did|has yinelenir.
I won't be late. – Neither ___ I.|will|won't/do/am|neither + will.
My sister works here, and so ___ my uncle.|does|do/works/is|Tekil özne: does.
I'm not hungry. – Neither ___ I.|am|do/aren't/have|be yinelenir.
I don't like onions. – Me ___.|neither|too/so/either|Olumsuza katılma: me neither.
I'd like some water. – So ___ I.|would|do/had/like|'d like = would like.
I didn't see the goal. – ___ did we.|Nor|So/Also/Either|Olumsuz: nor / neither.
I hate Mondays. – ___ do I.|So|Neither/Nor/Too|Olumlu cümle: so.
#exclaim
What ___ lovely garden!|a|an/the/some|Tekil isim: what a.
___ clever you are!|How|What/What a/Such|Yalnız sıfat: how.
What ___ old castle!|an|a/the/one|Ünlü sesi: an.
___ beautiful eyes she has!|What|What a/How/How a|Çoğul isim: what.
___ terrible weather!|What|What a/How/Such a|weather sayılamaz.
How fast ___!|he runs|does he run/runs he/he run|Ünlemde düz sıra.
What a long nose ___!|it has|has it/does it have/it have|Ünlemde düz sıra.
___ a pity you can't come!|What|How/So/Such|What a pity!
It was ___ a boring film!|such|so/how/very|such a + sıfat + isim.
The kitten is ___ small!|so|such/what/such a|so + sıfat.
___ kind of you!|How|What/What a/So a|How kind of you!
What ___ people they are!|friendly|a friendly/friendlily/the friendly|Çoğul isimde a yok.
#futperfc
By June, I ___ here for ten years.|will have been working|will be work/am working/have been working|by June + for ten years.
By six o'clock, they ___ for five hours.|will have been driving|will been driving/have driving/are driving|will have been + V-ing.
How long ___ by the end of the course?|will you have been studying|you will have been studying/will you been studying/have you will study|Soru: will + özne + have been + V-ing.
By the time he retires, he ___ for forty years.|will have been teaching|will being teach/has teaching/will have been teach|by the time … for forty years.
Next month, she will have been ___ the piano for a year.|playing|played/play/plays|have been + V-ing.
By midnight, we will have ___ waiting for six hours.|been|be/being/was|will have been.
By tomorrow morning, it will have been snowing ___ two days.|for|since/by/ago|for + süre.
They ___ long when we arrive; they'll have just started.|won't have been waiting|won't been waiting/don't have waiting/won't have be waiting|Olumsuz: won't have been + V-ing.
___ 2030, I'll have been living in Izmir for twenty years.|By|Since/For/While|by + zaman.
By the time you ___, I'll have been cooking for hours.|arrive|will arrive/arrived/will have arrived|by the time + Present Simple.
In May, we'll have been ___ this house for a year.|renting|rent/rented/to rent|have been + V-ing.
By noon, the baby ___ for three hours.|will have been sleeping|will have been sleep/will been sleeping/have been sleep|will have been + V-ing.
#futperf
By Friday, I ___ all five books.|will have read|will have reading/will have been read/will read have|Sayı var: Future Perfect.
By Friday, I ___ for a week.|will have been reading|will have been read/will been reading/have reading|Süre var: Continuous.
I ___ dinner by the time you get home.|will have cooked|will have cook/have will cooked/will be cooked|by the time: bitmiş olacak.
By 2050, scientists ___ a cure.|will have found|will have find/will has found/will found|will have + V3.
She'll be tired because she ___ all day.|will have been travelling|will have been travel/will been travelling/will has travelled|Yorgunluğun nedeni süren eylem.
At eight, we'll be eating; by nine, we ___.|will have finished|will be finish/will have finish/have will finished|by nine: bitmiş.
___ you have finished your homework by five?|Will|Do/Are/Have|Soru: will … have V3.
By next week, he ___ his driving test.|will have taken|will have took/will has taken/will have take|take–took–taken.
The shop ___ by ten; let's go tomorrow.|will have closed|will have close/will closing/will be close|by ten.
By the end of the day, I ___ a hundred emails.|will have written|will have wrote/will have been write/will wrote|Sayı var: V3.
By then, they will have known each other ___ years.|for|since/by/during|know durum fiili: Future Perfect Simple.
We ___ the film by the time you call.|won't have finished|won't have finish/don't have finished/won't finished|Olumsuz: won't have + V3.
#pastperftime
When I arrived, the bus ___.|had already left|has already left/already leaves/had already leave|Önce olan: had + V3.
After she ___ her homework, she went out.|had finished|has finished/finishes/had finish|after + Past Perfect.
The film had started before we ___ our seats.|found|find/had find/have found|before + Past Simple.
As soon as he ___ the letter, he called me.|had read|has read/reads/had reads|Önce okudu.
By the time the police came, the thief ___.|had escaped|has escaped/had escape/escapes|by the time + geçmiş: had V3.
We waited until everyone ___.|had arrived|has arrived/arrives/had arrive|until + tamamlanan olay.
Hardly had I sat down ___ the phone rang.|when|than/that/then|hardly … when.
No sooner had we left ___ it started to snow.|than|when/then/that|no sooner … than.
He had never flown ___ he was thirty.|until|since/by/while|until: o zamana kadar.
Once they ___ the rules, they began to play.|had learnt|have learnt/learn/had learn|once + Past Perfect.
I recognised her because I ___ her before.|had met|have met/meet/had meet|Daha önceki olay.
She was nervous because she ___ on stage before.|had never sung|has never sung/never sings/had never sang|O güne kadar hiç.
#repquestions
"Are you hungry?" → He asked me ___ I was hungry.|if|that/do/what|Evet/hayır sorusu: if / whether.
"Where do you live?" → She asked me where ___.|I lived|did I live/do I live/lived I|Düz cümle sırası.
"Sit down." → The teacher told us ___ down.|to sit|sitting/sat/that sit|Emir: told + to V1.
"Don't be late." → Mum told me ___ late.|not to be|don't be/to not being/not being|Olumsuz emir: not to V1.
"Can you help me?" → He asked me ___ him.|to help|help/helping/that I help|Rica: asked + to V1.
"What time is it?" → She asked what time ___.|it was|was it/is it/did it be|Soru sırası bozulur.
"Did you see Can?" → He asked whether I ___ Can.|had seen|did see/have saw/have seen|did see → had seen.
"Will you come?" → They asked if I ___ come.|would|will/did/do|will → would.
"Why are you crying?" → I asked her why she ___.|was crying|is crying/did cry/was she crying|are crying → was crying.
"Please open the window." → She asked me ___ the window.|to open|open/opening/that open|asked + kişi + to V1.
"Who broke it?" → He wanted to know who ___ it.|had broken|did break/has broke/had broke|broke → had broken.
"Have you finished?" → She asked me ___ I had finished.|whether|that/what/did|Evet/hayır sorusu: whether.
"Don't touch the wires!" → He warned us ___ the wires.|not to touch|don't touch/to not touching/not touching|warn + kişi + not to V1.
#unlessif
You'll fail ___ you study.|unless|if/in case/as long as|unless = if … not.
Take a coat ___ it gets cold.|in case|if not/otherwise/unless|Önlem: in case.
I'll come ___ I have time.|if|in case of/otherwise/unless|Koşul: if.
We won't start ___ everybody is here.|unless|in case/if not/otherwise|Herkes burada değilse başlamayız.
I'll write it down ___ I forget.|in case|in case of/otherwise/unless|Unuturum diye önlem.
___ you hurry, you'll miss the bus.|Unless|In case of/Otherwise/As long as|Acele etmezsen.
You can borrow my bike ___ you bring it back.|as long as|otherwise/in case of/unless|Şart: as long as.
Don't call me ___ it's urgent.|unless|in case of/if not/otherwise|Acil değilse arama.
She won't come unless you ___ her.|ask|don't ask/won't ask/will ask|unless + olumlu, Present Simple.
Bring some water ___ you get thirsty.|in case|otherwise/in case of/unless|Susarsın diye.
Call this number ___ there is a problem.|if|in case of/otherwise/unless|Sorun olursa ara.
In case ___ fire, use the stairs.|of|it/that/for|in case of + isim.
#inv-cond
___ I known, I would have helped.|Had|If/Have/Should|Had I known = If I had known.
___ you need anything, call me.|Should|Had/Were/Do|Should you need = If you need.
___ I you, I would say sorry.|Were|Was/Had/If|Were I you = If I were you.
Had she studied, she ___ passed.|would have|will have/would/had|Type 3 sonucu.
Had it ___ rained, we would have gone out.|not|n't/no/none|Had it not rained.
So cold ___ that the lake froze.|was it|it was/did it/it is|So + sıfat + be + özne.
Such ___ her fear that she couldn't speak.|was|did/had/has been she|Such + be + isim + that.
I don't eat meat, and ___ does my sister.|neither|so/either/too|Olumsuza katılma: neither.
I can't drive, ___ can my brother.|nor|or/either/so|nor + yardımcı fiil + özne.
She loves music, and ___ do I.|so|neither/nor/either|Olumluya katılma: so.
Were the bus ___ late, we would miss the train.|to be|be/being/been|Were + özne + to V1.
Should the weather ___, we'll go sailing.|improve|improves/improved/will improve|Should + özne + V1.
#inversion
___ you see Can, give him this.|Should|Had/Were/Would|Type 1: Should + özne + V1.
Had we left earlier, we ___ the plane.|would have caught|will catch/would caught/had caught|Type 3 sonucu.
___ I rich, I would buy an island.|Were|Had/Should/Was if|Type 2: Were I rich.
___ they asked me, I would have said yes.|Had|Have/Should/If|Type 3: Had they asked.
Should you ___ any help, press the button.|need|needs/needed/will need|Should + özne + V1.
Had I not ___ it, I wouldn't have believed it.|seen|saw/see/seeing|Had + özne + not + V3.
Were she ___, she would explain it.|here|is here/been here/to here|Were she here = If she were here.
Were it not ___ the rain, we would go out.|for|of/to/from|Were it not for …
Should he call, ___ him I'm out.|tell|tells/told/telling|Sonuçta emir olabilir.
Had it not been ___ you, we would have lost.|for|of/with/from|Had it not been for …
Were I in your place, I ___ wait.|would|will/had/am|Type 2 sonucu.
Had he ___ harder, he would have won.|tried|try/tries/trying|Had + özne + V3.
#mixed
If I had eaten breakfast, I ___ hungry now.|wouldn't be|won't be/wouldn't have be/am not|Geçmiş koşul, şimdiki sonuç.
If she ___ the job, she would be in Paris now.|had taken|has taken/would take/had took|Geçmiş koşul: had V3.
If he weren't so shy, he ___ to her yesterday.|would have talked|will talk/would have talk/had talked|Şimdiki koşul, geçmiş sonuç.
If you had listened, you ___ what to do now.|would know|will know/would have know/knew|now: would + V1.
If I ___ better at maths, I would have passed.|were|am/would be/will be|Sürekli durum: were.
If we ___ the map, we wouldn't be lost now.|had brought|have brought/would bring/had bring|Geçmiş koşul.
If it ___ last night, the roads wouldn't be wet now.|hadn't rained|didn't rains/hasn't rained/wouldn't rain|last night: had V3.
If I spoke Spanish, I ___ for you yesterday.|would have translated|will translate/would have translate/translate|Geçmiş sonuç.
If they had won, they ___ happy today.|would be|will be/would been/had been|today: would be.
If he ___ so lazy, he would have finished by now.|weren't|isn't/wouldn't be/won't be|Sürekli durum.
If you had gone to bed early, you wouldn't ___ sleepy now.|be|have been be/being/are|wouldn't + V1.
If I hadn't met her, I ___ here now.|wouldn't live|won't live/wouldn't have live/don't lived|Geçmiş koşul, şimdiki sonuç.
#relprep
The woman to ___ I spoke was kind.|whom|who/that/which|Edat + kişi: whom.
The house in ___ I grew up is still there.|which|that/where/whom|Edat + yer/şey: which.
I have two sisters, both of ___ are nurses.|whom|them/who/which|both of whom.
She read three books, none of ___ she liked.|which|them/whom/that|none of which.
The topic ___ which he talked was boring.|about|for/at/to|talk about.
He has many friends, most of ___ live abroad.|whom|them/who/that|most of whom.
This is the pen with ___ she wrote the book.|which|that/whom/whose|with which.
The people ___ I work with are funny.|who|which/whose/whom with|Gündelik: edat sonda.
We tried four cafés, all of ___ were full.|which|them/that/whom|all of which.
The chair ___ which he was sitting broke.|on|at/to/of|sit on.
The man for ___ I work is Italian.|whom|who/that/which|for whom.
They have three cats, one of ___ is white.|which|them/whom/that|one of which.
#detposs
I don't like this one. Show me ___ one.|another|other/others/the others|another + tekil.
I have two pens. One is red; ___ is blue.|the other|another/others/other|İkinin öteki: the other.
Some people like cats; ___ like dogs.|others|another/other/the another|others = diğerleri.
___ shoes over there are my dad's.|Those|That/This/These here|Uzak, çoğul: those.
They love each ___.|other|another/others/one|each other.
The ___ room is upstairs.|children's|childrens'/childrens/children|Düzensiz çoğul + 's.
The ___ toilets are on the left.|girls'|girl's of/girls's/girlses|-s ile biten çoğul + '.
Are there any ___ questions?|other|others/another/the others|other + çoğul.
Two students are here. Where are ___?|the others|others/another/the another|Kalanların hepsi: the others.
She is a friend of ___.|mine|me/my/I|a friend of mine.
___ bag is this? – It's Ela's.|Whose|Who's/Who/Whom|İyelik: whose.
We'll be back in ___ two weeks.|another|other/others/the others|another + sayı.
#advreport
She refused ___ us the truth.|to tell|telling/tell/that tell|refuse + to V1.
He denied ___ the money.|taking|to take/take/took|deny + V-ing.
They accused him ___ cheating.|of|for/on/from|accuse sb of.
The doctor advised me ___ more water.|to drink|drinking/drink/that drink|advise + kişi + to V1.
He suggested ___ early.|leaving|to leave/me to leave/leave us|suggest + V-ing.
She insisted ___ paying.|on|for/of/to|insist on.
We congratulated her ___ winning.|on|for to/of/at|congratulate sb on.
He threatened ___ the police.|to call|calling/call/that call|threaten + to V1.
They blamed me ___ the mistake.|for|of/on/about|blame sb for.
She admitted ___ the vase.|breaking|to break/break/me breaking|admit + V-ing.
He persuaded us ___ the film.|to watch|watching/watch/that watch|persuade + kişi + to V1.
The guide warned us ___ near the edge.|not to go|don't go/not going/to not going|warn + not to V1.
#passiveby
Hamlet was written ___ Shakespeare.|by|from/with/of|Yapan: by.
The letter was written ___ a pencil.|with|by/from/of|Araç: with.
She ___ a prize last night.|was given|gave/has given/is give|İki nesneli fiil: kişi özne.
A prize was given ___ her.|to|for/at/by to|given to + kişi.
The bridge was built ___.|in 1973|by 1973 people/since 1973/at 1973|Zaman sonda: in + yıl.
We ___ the way by a kind old man.|were shown|showed/were show/have showed|were + V3.
The rules were explained ___ us.|to|for/by to/at|explain to.
I ___ the truth.|wasn't told|didn't told/wasn't tell/not told was|wasn't + V3.
The room was filled ___ smoke.|with|by/of/from|filled with.
The children are taught French ___ a native speaker.|by|with/from/of|Yapan: by.
He ___ a new job last week.|was offered|offered was/is offer/was offer|was + V3.
This song was sung ___ my aunt.|by|with/from/of|Yapan: by.
#stativepass
I'm not interested ___ cars.|in|at/on/with|interested in.
The ring is made ___ gold.|of|by/with/in|made of + malzeme.
The top of the mountain is covered ___ snow.|with|by/of/at|covered with.
She got ___ in 2019.|married|marry/marrying/marries|get married.
We ___ lost in the forest.|got|had/did/went|get lost.
He is married ___ a singer.|to|with/by/of|married to.
Our school is located ___ the city centre.|in|on/to/of|located in.
Don't worry; nobody got ___.|hurt|hurted/hurting/hurts|hurt–hurt–hurt.
The shop is ___ on Sundays.|closed|close/closing/closes|Durum: be + V3.
Gaziantep is known ___ its food.|for|by/of/with|known for.
Mum is worried ___ the exam.|about|for/of/from|worried about.
I got ___ quickly and ran out.|dressed|dress/dressing/dresses|get dressed.
#passgerinf
I don't like being ___.|laughed at|laughing at/laugh at/to laugh at|being + V3.
She wants to ___ to the party.|be invited|invited/being invited/be invite|to be + V3.
This work must ___ today.|be finished|finished/be finish/finish be|must be + V3.
He is afraid of ___.|being forgotten|forgotten be/be forgotten/to be forgotten|Edat + being + V3.
The windows need ___.|cleaning|be cleaned/clean/to cleaned|need + V-ing = edilgen.
The letter should have ___ yesterday.|been sent|be sent/sent been/being sent|should have been + V3.
He seems to have ___ the wrong address.|been given|be given/being given/been give|to have been + V3.
Nobody enjoys ___ to wait.|being told|to be tell/be told/being tell|enjoy + being V3.
She hopes to ___ for the team.|be chosen|being chosen/be chose/chosen|hope + to be V3.
The box can't ___ without a key.|be opened|opened/be open it/being opened|can't be + V3.
He denied ___ by the police.|having been stopped|have been stopped/having stopped by/to be stopped|deny + having been V3.
The car has to ___ before the trip.|be checked|checked/being checked/be check|has to be + V3.
#gerforms
___ is good for your heart.|Swimming|Swim/To swimming/Swam|Özne: V-ing.
She left without ___ goodbye.|saying|to say/say/said|Edat + V-ing.
He admitted ___ the window.|having broken|to have broken/have broken/having broke|admit + having V3.
I'm looking forward to ___ you.|meeting|meet/met/be meeting|look forward to + V-ing.
I hate ___ what to do.|being told|be told/to being told/being tell|Edilgen: being + V3.
Thank you for ___.|coming|come/to come/came|for + V-ing.
My favourite hobby is ___ old coins.|collecting|collect/collected/to collecting|Tümleç: V-ing.
She is proud of ___ first prize.|having won|have won/to have won/having win|of + having V3.
___ English every day helps a lot.|Speaking|Speak/Spoke/To speaking|Özne: V-ing.
He is tired of ___ late every night.|working|work/to work/worked|tired of + V-ing.
I'm sorry for not ___ you.|calling|call/to call/called|for not + V-ing.
Instead of ___, let's do something.|complaining|complain/to complain/complained|instead of + V-ing.
#gerund
I enjoy ___ to music.|listening|to listen/listen/listened|enjoy + V-ing.
She's good at ___ people laugh.|making|make/to make/made|at + V-ing.
Would you mind ___ the door?|closing|to close/close/closed|mind + V-ing.
He finished ___ the fence at noon.|painting|to paint/paint/painted|finish + V-ing.
___ too much sugar is bad for you.|Eating|Eat/Ate/To eating|Özne: V-ing.
We go ___ every summer.|camping|to camping/camp/camped|go + V-ing.
Avoid ___ late at night.|eating|to eat/eat/ate|avoid + V-ing.
This book is worth ___.|reading|to read/read it/be read|worth + V-ing.
I can't stand ___ in queues.|waiting|wait/waited/for wait|can't stand + V-ing.
She suggested ___ a taxi.|taking|to take/take/took|suggest + V-ing.
He gave up ___ years ago.|smoking|to smoke/smoke/smoked|give up + V-ing.
They spent the day ___ the house.|cleaning|to clean/clean/cleaned|spend time + V-ing.
#infinitive
I want ___ a pilot.|to be|being/be/that I am|want + to V1.
She decided ___ at home.|to stay|staying/stay/stayed|decide + to V1.
He promised not ___ late.|to be|being/be/to being|promise not to V1.
My parents want me ___ harder.|to study|studying/study/that study|want + kişi + to V1.
It's easy ___ this game.|to play|play/played/for play|sıfat + to V1.
The box is too heavy ___.|to lift|lifting/for lift/lift it|too + sıfat + to V1.
He's old enough ___ a car.|to drive|driving/drive/for drive|enough + to V1.
I don't know what ___.|to say|say/saying/to saying|soru sözcüğü + to V1.
We can't afford ___ a new sofa.|to buy|buying/buy/bought|afford + to V1.
She managed ___ the door.|to open|opening/open/opened|manage + to V1.
I'm happy ___ you again.|to see|seeing to/see/saw|sıfat + to V1.
They offered ___ us home.|to drive|driving/drive/drove|offer + to V1.
#infforms
He made me ___ again.|laugh|to laugh/laughing/laughed|make + nesne + V1.
I heard her ___ the door.|close|to close/closes/to closing|hear + nesne + V1.
She was the first person ___.|to arrive|arrive/arrived to/to arriving|the first … to V1.
You had better ___ now.|go|to go/going/went|had better + V1.
He seems ___ his keys.|to have lost|to lost/have lost/to have lose|to have + V3.
They were made ___ the room.|to clean|clean/cleaning/cleaned|Edilgende to geri gelir.
Let me ___ you with that.|help|to help/helping/helped|let + nesne + V1.
The baby seems to be ___.|sleeping|sleep/slept/sleeps|to be + V-ing.
I have a lot of work ___.|to do|do/doing/done it|isim + to V1.
It's kind ___ you to help.|of|for/to/from|kind of you.
It was difficult ___ me to understand.|for|of/to/from|difficult for me.
I'd rather ___ than drive.|walk|to walk/walking/walked|would rather + V1.
#advcleft
What she did ___ call the police.|was|did/is that/has|What-cleft: was.
___ I want is some peace.|All|That/Which/Everything what|All I want is …
It was in Bursa ___ they met.|that|which/where that/what|It was … that.
What ___ me was his voice.|surprised|surprising/did surprise/was surprised|What özne: V2.
It was Ela ___ found the cat.|who|which/whom/what|Kişi: who.
I ___ lock the door; I remember it clearly.|did|do have/was/had|Vurgu: did + V1.
The reason ___ I called is simple.|why|which/because/how|the reason why.
The thing ___ I like most is the garden.|that|what/who/where|the thing that.
It wasn't until Monday ___ I heard the news.|that|when that/which/than|It wasn't until … that.
A long rest is ___ you need.|what|that/which/who|Ters wh-cleft.
All he ever does ___ complain.|is|are/does be/has|All + cümle + is.
___ matters is your health.|What|That/Which/It|What özne cümleciği.
#linkers
I like fruit, ___ as apples and pears.|such|for example/like as/so|such as.
She sings ___ well as dancing.|as|so/such/too|as well as.
Everyone passed ___ from Ali.|apart|except/besides/but|apart from.
In other ___, we have no money.|words|word/saying/ways of|in other words.
___ general, cats are clean animals.|In|At/On/For|in general.
It's far; ___, it's expensive.|moreover|such as/except/apart from|Ekleme.
He looks angry, but ___ fact he's just tired.|in|on/at/by|in fact.
#advpassive
He is thought ___ in Spain now.|to be living|live/living/to living|Şimdi süren: to be V-ing.
The work should have ___ last week.|been finished|be finished/finished been/being finished|should have been + V3.
She doesn't like ___ at.|being shouted|be shouted/shouting/been shouted|being + V3.
It is ___ that the king was ill.|believed|believe/believing/belief|It is + V3 + that.
Two people got ___ in the accident.|injured|injure/injuring/to injure|get + V3.
#pasttime
___ I got home, I took off my shoes.|When|During/Until/By|when + kısa olay.
The phone rang while I ___ a shower.|was having|am having/have/was have|while + Past Continuous.
I finished my homework before I ___ to bed.|went|was went/go/going|before + Past Simple.
___ the film, we ate popcorn.|During|While/When/Until|during + isim.
I fell asleep ___ I was reading.|while|during/until/by|while + süren eylem.
It started to rain ___ the match.|during|while/when/as soon|during + isim.
As ___ as the film ended, we left.|soon|fast/quick/long|as soon as.
We waited ___ the rain stopped.|until|by/while/during|-e kadar.
#pptime
This is the first time I ___ sushi.|have eaten|am eating/ate/have ate|the first time + present perfect.
I haven't seen her ___ last summer.|since|for/ago/yet|since + başlangıç.
I've lived here ___ I was born.|since|for/from/ago|since + başlangıç.
Has the train arrived ___?|yet|already not/still/ago|Soru sonunda: yet.
We've ___ been to Italy. It's our first time.|never|ever/yet/already not|never + V3.
She has ___ gone out; you missed her.|just|yet/ago/still|just = az önce.
#correlative
She is not ___ clever but also hard-working.|only|just only/alone/yet|not only … but also.
I'll go ___ you come or not.|whether|either/both/neither|whether … or not.
He speaks both English ___ Arabic.|and|or/nor/but|both … and.
___ Ada and Ece like jazz.|Both|Either/Neither/Not only|both … and.
You can have either soup ___ salad.|or|and/nor/but|either … or.
Not only is he rich ___ he is also kind.|but|and/or/so|not only … but also.
Neither the cat nor the dogs ___ hungry.|are|is/was/be|Yakındaki özneye uyar.
#wishvswouldrather
You'd better ___ before it rains.|leave|to leave/leaving/left|had better + V1.
I'd rather you ___ here tonight.|stayed|stay/to stay/will stay|would rather + özne + V2.
I wish I ___ more time.|had|have/will have/having|Şimdi: wish + V2.
I'd rather ___ water than cola.|drink|to drink/drinking/drank|would rather + V1.
#stative
I ___ the answer now.|know|am knowing/knowing/knows|know durum fiili.
This bag ___ to my sister.|belongs|is belonging/belong/belonging|belong durum fiili.
She ___ a red car.|has|is having/have/having|Sahiplik: Simple.
We ___ lunch at the moment.|are having|have had/having/are have|Yemek yemek: eylem.
He ___ to be tired.|seems|is seeming/seem/seeming|seem durum fiili.
I ___ you are right.|think|am thinking/thinks/thinking|Fikir: Simple.
Quiet! I'm ___ about the problem.|thinking|think/thinks/thought|Düşünme eylemi: -ing.
This soup ___ delicious.|tastes|is tasting/taste/tasting|Tat: durum.
The chef is ___ the soup.|tasting|tastes/taste/tasted|Tadına bakmak: eylem.
I ___ what you mean now.|understand|am understanding/understands/understanding|understand durum fiili.
How much ___ this shirt cost?|does|is/do/are|cost durum fiili: does.
They ___ a bigger house now.|need|are needing/needs/needing|need durum fiili.
I ___ my dentist this afternoon.|am seeing|seeing/am see/sees|see = görüşmek: eylem.
#manner
She sings ___ a bird.|like|as if/such/as though|like + isim: gibi.
My aunt works ___ a nurse in Bursa.|as|like as/such/how|Meslek, görev: as.
He talks as if he ___ everything.|knew|know/knowing/to know|Gerçek dışı: as if + V2.
You look ___ you haven't slept.|as though|like as/such as/similarly|as though + cümle.
Do it ___ I showed you.|the way|the way how/such/similar|the way + cümle.
She is behaving as if nothing ___.|had happened|has happen/happen/had happen|Geçmiş, gerçek dışı: as if + had V3.
It looks ___ rain. Take an umbrella.|like|as/as if/such|look like + isim.
Ali loves maths. ___, his sister enjoys physics.|Similarly|Like/As if/Just|Yeni cümle: similarly.
Just ___ you need sleep, you need water.|as|like as/so that/such|just as + cümle.
He ran as though a bear ___ behind him.|were|be/is being/been|Hayalî: as though + were.
In the ___ way, dogs need exercise.|same|like/similar as/as|in the same way.
The clouds look as if ___ going to rain.|it's|its/is/there|as if + özne + fiil.
#compadj
It is a ___ holiday.|ten-day|ten-days/ten days/tens-day|Bileşik sıfatta isim tekil kalır.
A girl with brown eyes is a ___ girl.|brown-eyed|brown-eyes/brown-eye/browned-eye|Sıfat + isim + -ed.
My sister is a ___ girl.|six-year-old|six-years-old/six years old/six-year-olds|İsimden önce year tekil kalır.
My brother is ___.|six years old|six-year-old/six-years-old/six year old|be fiilinden sonra tiresiz ve çoğul: six years old.
We had a ___ break between lessons.|fifteen-minute|fifteen-minutes/fifteen minutes/fifteenth-minute|Sayı + tekil isim.
He wrote a ___ essay.|500-word|500-words/500 words/500-worded of|Sayı + tekil isim.
She is a ___ actress; everybody knows her.|well-known|good-known/well-know/well-knowing|well + V3.
He is very ___; he always helps people.|kind-hearted|kind-heart/kindly-hearted/kind-hearts|Sıfat + isim + -ed.
I’m ___, so I write with my left hand.|left-handed|left-hand/left-handing/lefts-handed|Sıfat + isim + -ed.
It was a ___ journey, but the views were great.|long-distance|long-distances/longly-distance/distance-long|Sıfat + isim.
They live in a ___ building.|twelve-storey|twelve-storeys/twelve storeys/twelfth-storeys|Sayı + tekil isim.
Turkey exports a lot of ___ carpets.|hand-made|hand-making/hands-made/made-hand|İsim + V3.
We are looking for a ___ solution.|long-lasting|long-lasted/long-last/longs-lasting|Sıfat/zarf + V-ing.
She bought a ___ car to save money.|second-hand|two-hand/second-hands/second-handing|Kalıp: second-hand.
#adverbs
She speaks French ___.|fluently|fluent/fluency/more fluent|Fiili zarf niteler.
He drives very ___.|fast|fastly/faster/quick car|fast zarf olarak da aynıdır.
I ___ ever eat fast food.|hardly|hard/hardest/harder|hardly ever = neredeyse hiç.
They ___ late for school.|are never|never are/be never/do never|be fiilinden sonra sıklık zarfı.
She ___ her room on Sundays.|usually cleans|cleans usually/usually clean/does usually cleans|Ana fiilden önce sıklık zarfı.
She looks ___ today.|happy|happily/happiness/happier than|look + sıfat.
He works very ___; he's always busy.|hard|hardly/harder than/hardy|hard = sıkı.
I ___ know him; we met once.|hardly|hard/harder/nearly not|hardly = neredeyse hiç.
Please speak ___; the baby is asleep.|quietly|quiet/quiets/more quiet|fiil + zarf.
Have you been to the cinema ___?|lately|late/later/latest|lately = son zamanlarda.
We ___ eat out.|rarely|rare/are rarely/rarely do|Sıklık zarfı + ana fiil.
#advtypes
___, nobody was hurt in the accident.|Luckily|Lucky/Luck/Luckiest|Cümle zarfı virgülle başa gelir.
The room was small; ___, it was comfortable.|however|because/although/but that|Bağlayıcı zarf noktalı virgülden sonra.
He has ___ finished; he needs one more minute.|almost|hard/quick/later|almost = neredeyse.
We go swimming ___.|twice a week|a week twice/twice in week/two week|Sıklık ifadesi sonda.
She arrived ___ yesterday.|here|to here/in here at/at here|Yer zarfı edat almaz.
She plays the piano ___.|beautifully|beautiful/beauty/very beautiful|Tarz zarfı.
I ___ forgot my wallet. I had to go back.|nearly|near/nearby/nearest|nearly = az kalsın.
He was ill; ___, he came to work.|however|although/despite/because|Bağlayıcı zarf.
___, the fire didn't hurt anyone.|Fortunately|Fortunate/Fortune/In fortune|Cümle zarfı.
It's ___ cold in here. Turn on the heating!|extremely|extreme/extremes/very much|Derece zarfı + sıfat.
Is the coffee hot ___?|enough|very/too/so|sıfat + enough.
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
He isn't tall ___ to reach the shelf.|enough|too/very/so|sıfat + enough.
The tea is ___ hot to drink.|too|enough/very much/so that|too + sıfat + to V1.
There are too ___ people here.|many|much/lot/more|too many + çoğul.
We've got enough ___ for everyone.|chairs|chair/of chairs/chairs too|enough + isim.
She was ___ tired to cook.|too|enough/very/such|too … to V1.
#defrel
The man ___ lives next door is a pilot.|who|which/whose/whom he|Kişi, özne: who.
This is the key ___ opens the back door.|which|who/whose/where|Nesne, özne: which.
I know a girl ___ father is an astronaut.|whose|who/which/who’s|İyelik: whose.
The cake ___ you made was wonderful.|that|who/whose/what|Nesne konumunda that ya da which.
Everything ___ he said was true.|that|what/which one/who|everything + that.
The bus ___ goes to the airport is late.|that|who/whose/it|Şey: that/which.
A dentist is a person ___ looks after your teeth.|who|which/whose/whom|Kişi, özne: who.
The boy ___ bike was stolen is upset.|whose|who/who's/which|Sahiplik: whose.
The film ___ about was very old.|we talked|we talked it/talked we/that talked|Zamir atılabilir.
All ___ I need is water.|that|what/who/which it|all that.
The people ___ live upstairs are noisy.|who|which/whose/they|Kişi: who.
This is the best book ___ I've ever read.|that|who/what/whose|Superlative + that.
#nondefrel
My brother, ___ lives in Rome, is a chef.|who|that/which/whom|Virgüllü yapıda that olmaz.
Our car, ___ we bought last year, has broken down.|which|that/who/what|Virgüllü ek bilgi: which.
Mrs Aydın, ___ son is in my class, is a nurse.|whose|who/that/which|İyelik: whose.
We visited Bursa, ___ my father was born.|where|which/that/who|Yer: where.
He failed the exam, ___ surprised everyone.|which|what/that/who|Tüm cümleyi which karşılar.
Istanbul, ___ is Turkey's largest city, is very old.|which|that/who/where|Virgüllü: which.
My aunt, ___ is a pilot, travels a lot.|who|that/which/she|Virgüllü, kişi: who.
Mr Kaya, ___ daughter is my friend, is a vet.|whose|who/who's/that|Sahiplik: whose.
Izmir, ___ I was born, is by the sea.|where|which/that/who|Yer: where.
In 2015, ___ we moved here, I was three.|when|which/that/where|Zaman: when.
Our teacher, ___ everybody loves, is leaving.|whom|that/which/whose|Kişi, nesne: who(m).
My bike, ___ is red, is outside.|which|that/who/it|Virgüllü: which.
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
The man ___ at the bus stop is my boss.|waiting|waits/waited/who waiting|who is waiting → waiting.
The song ___ by Ada was lovely.|sung|sang/singing/which sung|which was sung → sung.
He was the only student ___ the answer.|to know|know/knew to/to knowing|the only … to V1.
The road ___ to the village is narrow.|leading|leads/led/which leading|which leads → leading.
Cars ___ here will be taken away.|parked|parking them/park/which parked|which are parked → parked.
The girl ___ red shoes is Ece.|with|has/who/having the with|with + isim.
#advrel
The hotel ___ we stayed was near the beach.|where|which/when/that it|where = in which.
1923 is the year ___ the Republic was founded.|when|where/which/why|Zaman: when.
I don’t know the reason ___ she left.|why|which/where/how|Neden: why.
He came home late, ___ made his parents angry.|which|what/that/why|Tüm cümle: which.
The hotel ___ has a pool is more expensive.|which|where/when/why|Özne gerekiyor: which.
He may be late, in ___ case we'll start.|which|that/what/whose|in which case.
They have a system ___ students choose the topics.|whereby|which/whose/what|whereby = by which.
She has five cats, two of ___ are black.|which|them/whom/that|two of which.
The speed at ___ he works is amazing.|which|that/what/where|at which.
I have many cousins, some of ___ I've never met.|whom|them/who/which|some of whom.
The extent to ___ it helps is not clear.|which|that/what/how|to which.
We arrived at ten, by ___ time they had left.|which|that/what/whose|by which time.
#cancould
I ___ swim when I was four.|could|can/was can/could to|Geçmiş yetenek: could.
___ you help me with this box, please?|Could|Are/Do/Must|Kibar rica: could.
She ___ speak three languages now.|can|can to/cans/is can|can + yalın fiil.
We ___ see the sea from our old house.|could|can/could to/coulds|Geçmişte algı: could.
He ___ play the piano, but he can play the guitar.|can’t|can/don’t can/isn’t can|Olumsuz: can’t.
___ you swim when you were five?|Could|Can/Did/Were|Geçmiş yetenek.
I ___ see the board. Can I sit in front?|can't|don't can/can't to/couldn't to|Şimdi: can't.
She can ___ three instruments.|play|to play/plays/playing|can + V1.
He ___ find his shoes this morning.|couldn't|can't to/didn't could/wasn't|Geçmiş: couldn't.
It ___ get very cold here in winter.|can|can to/cans/is can|Genel olasılık.
___ I have a glass of water, please?|Could|Do/Am/Would|Rica.
#beable
I will ___ come tomorrow.|be able to|can/able to/be can|will + be able to.
She hasn’t ___ sleep all week.|been able to|be able to/could/been able|Present perfect: been able to.
The door was locked, but we ___ get out through the window.|were able to|could to/can/are able|Tek bir başarı: was/were able to.
I’d like to ___ cook well.|be able to|can/able/could|to + be able to.
He might not ___ finish today.|be able to|can/able to/could|might + be able to.
I might not ___ to come on Friday.|be able|can/able/being able|might + be able to.
Have you ___ able to fix it?|been|be/being/was|have been able to.
She'd love to ___ able to fly.|be|been/being/is|to be able to.
Will you ___ help me tomorrow?|be able to|can/able to/could|will + be able to.
He ___ able to walk after the accident.|wasn't|didn't/hasn't/couldn't|wasn't able to.
I ___ been able to find my glasses.|haven't|wasn't/didn't/am not|haven't been able to.
You should ___ to see the stars tonight.|be able|can/able/are able|should + be able to.
#ability
By the age of six, he ___ read well.|could|can/is able/could to|Geçmişte genel yetenek.
Nobody ___ answer the last question yesterday.|could|can/is able to/coulds|Geçmiş: could.
In the future, people will ___ live on Mars.|be able to|can/could/able to|will + be able to.
After a long search, they ___ find the child.|managed to|could to/can/managed|Zorlukla başarma: managed to.
A baby ___ walk when it is born.|can’t|couldn’t to/isn’t able/not can|Şimdiki yeteneksizlik.
I ran fast and ___ catch the bus.|was able to|could to/can/am able to|Tek seferlik başarı: was able to.
My grandmother ___ swim when she was young.|could|can/was able/could to|Genel geçmiş yetenek.
He hasn't ___ to sleep this week.|been able|could/be able/been can|Present perfect: been able to.
I ___ hear music from upstairs last night.|could|can/could to/am able|Duyu fiili: could.
She hopes to ___ speak Spanish soon.|be able to|can/could/being able to|to'dan sonra be able to.
Fish ___ live out of water.|can't|couldn't to/don't can/aren't able|Genel gerçek: can't.
The driver ___ to stop just in time.|managed|could/was able/can|manage to V1.
#requests
Would you mind ___ the window?|opening|open/to open/opened|Would you mind + V-ing.
___ quiet, please. The baby is asleep.|Be|Are/Being/To be|Emir: yalın fiil.
___ open the door. It’s dangerous!|Don’t|Not/No/Doesn’t|Olumsuz emir: don’t.
Can you ___ me the salt, please?|pass|to pass/passing/passed|can + yalın fiil.
___ you mind waiting here?|Would|Could/Can/Will|Would you mind + V-ing.
Could you ___ me your pen, please?|lend|to lend/lending/lent|could you + V1.
___ forget your keys!|Don't|Not/No/Doesn't|Olumsuz emir: don't.
Please ___ your names here.|write|to write/writing/writes|Emir: V1.
Would you mind not ___ in here?|shouting|to shout/shout/shouted|mind not + V-ing.
I was wondering if you ___ help me.|could|can to/are/do|Çok kibar rica.
___ careful! The floor is wet.|Be|Are/Is/Do|Emir: be.
Let's ___ wait any longer.|not|don't to/no/doesn't|Let's not + V1.
#permission
___ I borrow your pen, please?|May|Will/Would/Am|İzin isteme: may.
Would you like ___ us for dinner?|to join|join/joining/joined|would like + to V1.
___ I carry that bag for you?|Shall|Will/Do/Would|Teklif: shall I.
You ___ use my computer. I don’t need it.|can|can to/are can/must to|İzin verme: can.
Are we allowed ___ photos here?|to take|take/taking/took|allowed to + V1.
___ I use your laptop, please?|Can|Do/Am/Would|İzin isteme: can I.
Would you like ___ a film with us?|to watch|watch/watching/watched|would like + to V1.
My dad lets me ___ up late on Saturdays.|stay|to stay/staying/stayed|let + V1.
We were ___ to leave early yesterday.|allowed|let/allow/allowing|be allowed to.
Would you like ___ juice?|some|a/many/any of|Teklif: some.
Shall ___ the door for you?|I open|I opening/I to open/open I|Teklif: Shall I + V1.
They don't allow us ___ here.|to eat|eat/eating to/ate|allow + kişi + to V1.
#musthave
You ___ wear a seat belt. It’s the law.|have to|has to/must to/having to|Kural: have to.
I ___ go to the dentist yesterday.|had to|must/have to/must to|Geçmiş zorunluluk: had to.
Does she ___ work on Saturdays?|have to|has to/must/had to|does + have to.
We ___ remember to buy bread.|must|must to/musts/are must|must + yalın fiil.
He ___ get up at five every day.|has to|have to/must to/having to|he + has to.
You ___ stop at a red light.|must|have/has to/must to|Kural.
My dad ___ to wear a uniform at work.|has|must/have/is|he → has to.
___ we have to bring our own lunch?|Do|Must/Are/Have|Soru: do … have to.
I ___ have to go to school tomorrow. It's Sunday.|don't|mustn't/haven't/am not|Gerek yok.
We'll ___ to leave early.|have|must/had/has|will have to.
You ___ see this film! It's great.|must|must to/have/has to|Güçlü öneri.
#mustnt
You ___ touch that wire. It’s dangerous.|mustn’t|don’t have to/needn’t/mustn’t to|Yasak: mustn’t.
You ___ come if you’re tired. It’s optional.|don’t have to|mustn’t/must/haven’t|Gerek yok: don’t have to.
Students ___ run in the corridors.|mustn’t|don’t have to/mustn’t to/needn’t to|Yasak.
Tomorrow is Sunday, so I ___ get up early.|don’t have to|mustn’t/must/not have to|Gerek yok.
She ___ pay; the museum is free.|doesn’t have to|mustn’t/hasn’t to/don’t have to|Gerek yok; she + doesn’t.
You ___ feed the monkeys. It's against the rules.|mustn't|don't have to/needn't/haven't to|Yasak.
We ___ hurry; we have lots of time.|don't have to|mustn't/must/haven't|Gerek yok.
He ___ to wear a tie; it's an informal party.|doesn't have|mustn't/don't have/hasn't|Gerek yok: doesn't have to.
You mustn't ___ this button.|press|to press/pressing/pressed|mustn't + V1.
It's a secret. You ___ tell anybody.|mustn't|don't have to/needn't/haven't to|Yasak.
I ___ have to cook yesterday; Dad did it.|didn't|mustn't/don't/wasn't|Geçmiş: didn't have to.
You ___ pay now; you can pay later.|don't have to|mustn't/must not to/haven't|Gerek yok.
#needs
You ___ bring food; there will be plenty.|needn’t|needn’t to/mustn’t to/don’t need|needn’t + V1.
You ___ taken a taxi; I could have driven you.|needn’t have|didn’t need/needn’t/mustn’t|Yapıldı ama gereksizdi.
Do we ___ to book a table?|need|needs/needing/must|do + need to.
The plants need ___.|watering|water them/watered/to water|need + V-ing = edilgen anlam.
She ___ to finish this today.|needs|need/must/needing|she + needs to.
Your hair needs ___.|cutting|cut/to cut/be cut|need + V-ing.
I've ___ to go now; it's late.|got|have/get/had|have got to.
You ___ need to shout. I can hear you.|don't|needn't/aren't/haven't|don't need to.
She ___ worry; everything is fine.|needn't|needn't to/don't need/isn't need|needn't + V1.
___ he need to sign this form?|Does|Is/Has/Need|Soru: does … need to.
You needn't have ___ it; it was a gift.|paid for|pay for/paying for/to pay for|needn't have + V3.
The walls need to be ___.|painted|painting/paint/paints|need to be + V3.
#obligation
Visitors ___ smoke inside the building.|mustn’t|don’t have to/needn’t/mustn’t to|Yasak.
You ___ finish it today; tomorrow is fine.|don’t have to|mustn’t/must/have not|Gerek yok.
When I was at school, we ___ wear a uniform.|had to|must/have to/must to|Geçmiş: had to.
All drivers ___ have a licence.|must|must to/needn’t/don’t have to|Zorunluluk.
Will I ___ wait long?|have to|must/has to/had to|will + have to.
You ___ drive without a licence. It's illegal.|mustn't|don't have to/needn't/haven't to|Yasak.
I ___ to work late last night.|had|must/have/has|Geçmiş: had to.
It's free, so you ___ have to pay.|don't|mustn't/aren't/haven't|Gerek yok.
Do nurses ___ to wear a uniform?|have|must/has/having|Soru: do … have to.
Everybody ___ show a passport at the border.|must|have to/musts/must to|Kural: must + V1.
We ___ have to wait long; the bus came at once.|didn't|mustn't/hadn't/weren't|Geçmiş: didn't have to.
#prohibition
You’re not ___ to park here.|allowed|allow/allowing/let|not allowed to.
You ___ use your phone during the exam.|can’t|don’t have to/needn’t/aren’t|Yasak: can’t.
Children under 12 ___ allowed to enter alone.|aren’t|don’t/can’t/mustn’t|be + not allowed.
Smoking is ___ on the plane.|forbidden|forbid/forbidding/not allow|is forbidden.
You ___ tell anyone. It’s a secret!|mustn’t|needn’t/don’t have to/mustn’t to|Yasak.
You ___ enter this area. It's private.|must not|don't have to/needn't/may to|Yasak: must not.
Swimming is ___ here because of the waves.|prohibited|prohibit/prohibiting/prohibits|be + V3.
We ___ allowed to use calculators in the last exam.|weren't|didn't/don't/haven't|Geçmiş: weren't allowed to.
Dogs are not ___ in the restaurant.|permitted|permit/permitting/to permit|be not permitted.
No ___ in the corridor!|running|run/to run/ran|Tabela dili: No + V-ing.
It is forbidden ___ the animals.|to feed|feed/fed/for feed|forbidden + to V1.
You ___ park here between eight and six.|can't|don't can/needn't to/aren't can|can't + V1.
Passengers must not ___ to the driver.|talk|to talk/talking/talks|must not + V1.
#should
You look tired. You ___ go to bed.|should|should to/shoulds/ought|Öneri: should + V1.
You ___ to apologise to her.|ought|should/had better/must|ought to + V1.
We’d ___ hurry, or we’ll miss the bus.|better|best/rather than/good|had better + V1.
You ___ eat so much sugar.|shouldn’t|should not to/don’t should/oughtn’t|shouldn’t + V1.
You had better ___ late again.|not be|not to be/don’t be/not being|had better not + V1.
She has a fever. She ___ see a doctor.|should|should to/ought/has|Öğüt: should + V1.
You ___ better take a map.|had|have/should/would|had better.
What ___ I do now?|should|ought/had better/should to|Soru: should I.
We ought ___ our grandparents.|to visit|visit/visiting/visited|ought to + V1.
You'd better ___ to him now.|not talk|not to talk/don't talk/not talking|had better not + V1.
People ___ drop litter.|shouldn't|shouldn't to/ought not/don't should|shouldn't + V1.
#shouldhave
You ___ told me earlier. Now it’s too late.|should have|should/should had/must|Geçmişe eleştiri: should have + V3.
I shouldn’t have ___ so much. I feel sick.|eaten|ate/eat/eating|have + V3.
She should have ___ the instructions first.|read|reading/reads/to read|have + V3 (read).
They ___ have left without us. That was rude.|shouldn’t|mustn’t/needn’t to/don’t|Yapılması yanlıştı.
You ought to have ___ the police.|called|call/calling/calls|ought to have + V3.
I failed. I should ___ harder.|have studied|studied/have study/had studied|should have + V3.
You ___ have shouted at the baby.|shouldn't|mustn't/didn't/don't|Eleştiri: shouldn't have.
We ought ___ have booked a table.|to|-ing/for/that|ought to have + V3.
She should have ___ a coat; now she's cold.|worn|wore/wear/wearing|wear–wore–worn.
Should I ___ him before I left?|have told|told/had told/have tell|Soru: should … have V3.
He shouldn't have ___ all the cake.|eaten|ate/eat/eating|eat–ate–eaten.
#suggestion
Let’s ___ a film tonight.|watch|watching/to watch/watched|let’s + V1.
How about ___ a pizza?|ordering|order/to order/ordered|how about + V-ing.
Why don’t we ___ by train?|go|going/to go/went|why don’t we + V1.
___ we go for a walk?|Shall|Will/Would/Do|Öneri: shall we.
The bus ___ be here any minute now.|should|should to/shall to/ought|Beklenti: should.
___ don't you ask your brother?|Why|What/How/Shall|Why don't you …?
What ___ playing chess?|about|do/shall/if|What about + V-ing.
I suggest ___ a break.|taking|to take/take us/us to take|suggest + V-ing.
Shall ___ to the park?|we go|we to go/we going/go we|Shall we + V1.
You're ___ to be at school now!|supposed|suppose/supposing/should|be supposed to.
Let's not ___ about it.|worry|to worry/worrying/worried|Let's not + V1.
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
She ___ be at the library, but I'm not sure.|might|must to/is/can to|Belirsiz: might.
___ they went home.|Maybe|May be/Might/Perhaps be|Cümle başı: maybe.
It ___ rain, so close the windows.|may|maybe/may to/mays|may + V1.
He is unlikely ___ the race.|to win|winning/win/that wins|unlikely + to V1.
There ___ be life on other planets.|could|could to/is/coulds|could be: olabilir.
I may not ___ time to call you.|have|to have/has/having|may not + V1.
It's possible ___ she forgot.|that|to/for/of|It's possible that + cümle.
#deducpres
The lights are on. They ___ be at home.|must|can’t/must to/mustn’t|Güçlü çıkarım: must be.
He ___ be hungry. He has just eaten.|can’t|must/mustn’t/can|Olanaksızlık: can’t be.
She isn’t answering. She ___ be busy.|might|might to/is/can’t to|Olasılık: might be.
You’ve walked 20 km. You ___ be tired!|must|can’t/must to/mustn’t|Güçlü çıkarım.
That ___ be Ali; he’s in Germany.|can’t|must/mustn’t to/can|Olanaksızlık.
She drives a very expensive car. She ___ be rich.|must|has/must to/can't|Güçlü olumlu tahmin.
He's only ten. He ___ be a doctor!|can't|mustn't/can't to/must|Olanaksız: can't.
The phone is ringing. It ___ be Grandma; I'm not sure.|could|must to/mustn't/can't|Olasılık: could.
You haven't slept for two days. You must be ___.|exhausted|exhaust/exhausting/to exhaust|must be + sıfat.
They must be ___ dinner; I can smell food.|cooking|cook/cooked/to cook|must be + V-ing.
That ___ be true. It's impossible.|can't|mustn't/can't to/must|Olanaksız.
His coat is here, so he must ___ in the building.|be|is/being/to be|must + V1.
Ask Ece. She ___ know the answer; I'm not certain.|might|must to/can't/mustn't|Belirsiz olasılık.
#deducpast
The ground is wet. It ___ rained last night.|must have|must/can’t have/must had|Geçmiş çıkarım: must have + V3.
She can’t have ___ the exam; she studied so hard.|failed|fail/failing/fails|can’t have + V3.
He might have ___ the bus.|missed|miss/missing/misses|might have + V3.
They ___ have got lost; they know the area very well.|can’t|must/mustn’t to/can|Geçmişte olanaksız.
Someone must have ___ my bag. It’s gone!|taken|took/take/taking|must have + V3.
He passed easily. He must have ___ a lot.|studied|study/studying/studies|must have + V3.
She ___ have seen us; her eyes were closed.|can't|mustn't/can't to/must|Olanaksız: can't have.
Where is Can? – He may ___ home.|have gone|has gone/had gone/have went|may have + V3.
They must have been ___ when we knocked.|sleeping|sleep/slept/to sleep|must have been + V-ing.
I can't find my key. I ___ have dropped it.|might|should to/mustn't/can|Olasılık.
It can't ___ easy to climb that mountain.|have been|has been/had been/have be|can't have + V3.
#deduction
It must be late. It ___ late when they arrived last night too.|must have been|must be/must being/must had been|Geçmiş: must have been.
He’s yawning. He must ___ tired.|be|have be/being/been|Şimdi: must be.
You ___ seen her yesterday. She was in Paris.|can’t have|can’t/mustn’t/can’t had|Geçmiş olanaksızlık.
They must ___ at the moment. I can hear music.|be dancing|have dance/dancing/be dance|Şu an süren: must be V-ing.
She may ___ left already.|have|has/had/be|may have + V3.
She speaks perfect Italian. She ___ be from Italy.|must|must to/mustn't/can't|Güçlü çıkarım, şimdi.
There's nobody here. Everyone must have ___.|left|leave/leaving/leaves|Geçmiş çıkarım: V3.
He ___ be at school; it's Sunday.|can't|mustn't/might to/must|Olanaksız.
They might ___ on holiday now; the car isn't there.|be|have been be/are/been|Şimdi: might + V1.
Your hands are dirty. You must have ___ in the garden.|been working|be working/been worked/working|must have been + V-ing.
She ___ have been angry; she was smiling.|can't|mustn't/can't to/must|Olanaksız, geçmiş.
#criticism
You ___ be studying now, not playing.|should|should to/would to/ought|Şu anki eleştiri: should be V-ing.
You could have ___ yourself!|hurt|hurted/hurting/to hurt|could have + V3.
You might have ___ the door. It’s freezing!|closed|close/closing/closes|Sitem: might have + V3.
He shouldn’t be ___ so loudly at this hour.|talking|talk/talked/to talk|be + V-ing.
We could have ___ the match, but we were unlucky.|won|win/winning/wins|Gerçekleşmemiş olasılık.
It's nine. You ___ be sleeping by now.|should|must to/would/can|Olması gereken: should be V-ing.
You ___ have told me you were late!|could|can/must/may to|Sitem: could have + V3.
You shouldn't be ___ on your phone in class.|playing|play/played/to play|should be + V-ing.
I couldn't ___ smiling when I saw it.|help|stop to/helped/helping|can't help + V-ing.
Why should I ___ sorry? It was your fault!|say|to say/saying/said|should + V1.
They might at least have ___ us.|warned|warn/warning/to warn|might have + V3.
#modalperfect
You needn’t have ___ me. I already knew.|told|tell/telling/tells|needn’t have + V3.
I would have ___ you if I had known.|helped|help/helping/helps|would have + V3.
He must have ___ in a hurry.|been|be/being/was|must have been.
She could have ___ a doctor, but she chose art.|become|became/becoming/becomes|could have + V3.
They should ___ by now.|have arrived|had arrived/arrived/have arrive|should have + V3.
He isn't here. He ___ have gone home.|must|mustn't/should to/can|Güçlü çıkarım.
You ___ have lied to her. She's very sad.|shouldn't|mustn't/can't to/don't|Eleştiri: shouldn't have.
I ___ need to cook because we ate out.|didn't|wasn't/hadn't/needn't|Gerek yoktu: didn't need to.
She can't ___ said that. She's too polite.|have|has/had/be|can't have + V3.
We could have ___ the bus, but we walked.|taken|took/take/taking|could have + V3.
They must have been ___; they didn't hear the bell.|sleeping|sleep/slept/sleeps|must have been + V-ing.
You needn't have ___ so early; the shop opens at ten.|come|came/coming/to come|needn't have + V3.
#usedto
I ___ play football every day when I was ten.|used to|use to/am used to/used|Eski alışkanlık.
Did you ___ live in Izmir?|use to|used to/using to/uses to|did + use to.
She didn’t ___ like coffee, but now she does.|use to|used to/using/uses to|didn’t + use to.
Every summer, my grandpa ___ tell us stories.|would|will to/would to/used|Tekrarlanan eski eylem: would + V1.
There ___ be a cinema here.|used to|would to/use to/is used to|Eski durum: used to be.
She ___ have long hair, but she cut it.|used to|use to/is used to/was used to|Eskiden: used to.
We ___ live here; we lived in Ankara.|didn't use to|didn't used to/don't used to/weren't use to|Olumsuz: didn't use to.
___ you use to play outside?|Did|Do/Were/Have|Soru: Did … use to.
I used ___ a bike to school.|to ride|riding/ride/rode|used to + V1.
On Sundays, Grandma ___ bake bread for us.|would|will/was/is used|Geçmiş alışkanlık: would.
He ___ be very shy as a child.|used to|would to/use to/was use to|Durum fiili: used to.
#beusedto
I’m used to ___ early.|getting up|get up/got up/gets up|be used to + V-ing.
She is getting used to ___ alone.|living|live/lived/lives|get used to + V-ing.
We ___ to the cold weather. It’s fine for us.|are used|used/use/are using|be used to = alışkın olmak.
He wasn’t used to ___ on the left.|driving|drive/drove/drives|used to + V-ing.
You’ll soon ___ used to your new school.|get|getting/got/be get|will + get used to.
I ___ used to the noise now.|am|do/have/was be|be used to.
She isn't used to ___ spicy food.|eating|eat/eats/ate|used to + V-ing.
It took me a year to ___ used to the city.|get|be get/got/getting|get used to: alışmak.
Are you used ___ getting up at five?|to|for/with/at|be used to.
We're slowly ___ used to the new house.|getting|get/got/being get|are getting used to.
He ___ get used to the cold weather.|couldn't|wasn't/isn't/hasn't|couldn't + V1.
#prefer
I’d rather ___ at home tonight.|stay|to stay/staying/stayed|would rather + V1.
I prefer tea ___ coffee.|to|than/from/over than|prefer A to B.
I’d rather walk ___ take the bus.|than|to/from/or to|would rather … than.
I’d rather you ___ smoke here.|didn’t|don’t/won’t/not|would rather + özne + past.
She prefers ___ to running.|swimming|swim/to swim/swam|prefer V-ing to V-ing.
I'd rather ___ than cook.|eat out|to eat out/eating out/ate out|would rather + V1.
I'd rather ___ tell you.|not|don't/to not/didn't to|would rather not + V1.
She'd rather we ___ quiet.|were|are/be/will be|would rather + özne + V2.
We prefer ___ by train.|travelling|travel/travelled/to travelling|prefer + V-ing.
He'd prefer ___ at home.|to stay|stay/staying to/stayed|would prefer + to V1.
Which would you ___, tea or coffee?|prefer|rather/better/preferring|would you prefer.
I prefer walking ___ driving.|to|than/from/over than|prefer … to.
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
I must have my car ___ before the trip.|checked|check/checking/to check|have + nesne + V3.
She ___ her bag stolen on the bus.|had|was/did/made|Başa gelen olay: had + nesne + V3.
Did you have your eyes ___?|tested|test/testing/to test|have + nesne + V3.
We're going to ___ a new kitchen fitted.|have|be/make/do|have + nesne + V3.
How often do you ___ your hair cut?|have|has/having/do|do you have … V3.
He got his bike ___ at the shop.|repaired|repair/repairing/to repair|get + nesne + V3.
#makelet
My parents ___ me stay up late on Fridays.|let|allow/get/permit|let + nesne + V1.
The teacher made us ___ the text again.|read|to read/reading/reads|make + nesne + V1.
I got my brother ___ me.|to help|help/helping/helped|get + kişi + to V1.
Don’t ___ me laugh!|make|do/let to/get|make + nesne + V1.
We were made ___ for an hour.|to wait|wait/waiting/waited|Edilgende make + to V1.
Mum doesn't let me ___ my phone at dinner.|use|to use/using/used|let + kişi + V1.
What made you ___ your mind?|change|to change/changing/changed|make + kişi + V1.
She got her brother ___ the bags.|to carry|carry/carrying/carried|get + kişi + to V1.
I'll have the porter ___ your suitcase up.|bring|to bring/brought/bringing|have + kişi + V1.
We aren't ___ to eat in class.|allowed|let/made/allow|let'in edilgeni: be allowed to.
He helped me ___ the car.|push|pushing/pushed/for push|help + kişi + V1.
They were made ___ their shoes off.|to take|take/taking/took|be made to V1.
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
I called him, ___ he didn't answer.|but|nor/or/so that|Zıtlık: but.
She plays both the piano ___ the violin.|and|or/but/nor|both … and.
Take a bus ___ walk; it's up to you.|or|nor/so/but|Seçenek: or.
It was late, ___ we went home.|so|nor/or/because of|Sonuç: so.
He was tired, ___ he kept working.|yet|nor/or/so that|Zıtlık: yet.
Neither my mum ___ my dad smokes.|nor|or/and/but|neither … nor.
#becauseof
We stayed at home ___ the rain.|because of|because/as/since|because of + isim.
___ it was late, we took a taxi.|As|Because of/Due to/So|as + cümle.
The flight was cancelled ___ bad weather.|due to|because/since/so|due to + isim.
She was happy ___ she had passed.|because|because of/due to/so that|because + cümle.
___ you’re here, let’s start.|Since|Because of/Due to/So|since = madem ki.
He couldn't sleep ___ the heat.|because of|because/since/as|because of + isim.
We were late ___ we missed the bus.|because|because of/due to/owing to|because + cümle.
___ to the snow, schools are closed.|Owing|Because/Since/As|owing to + isim.
___ I was hungry, I made a sandwich.|As|Because of/Due to/Owing to|as + cümle.
The delay was due ___ a technical problem.|to|of/for/from|due to.
She got the job thanks ___ her English.|to|of/for/from|thanks to.
___ nobody was at home, I left a note.|Since|Due to/Because of/Owing to|since + cümle.
#sothat
It was ___ a good film that I watched it twice.|such|so/too/very|such a + sıfat + isim.
He was ___ tired that he fell asleep on the bus.|so|such/too/very|so + sıfat + that.
There were ___ many people that we couldn’t sit.|so|such/too/very|so many … that.
It was ___ cold weather that the lake froze.|such|so/too/such a|such + sıfat + sayılamayan.
She speaks ___ quickly that I can’t follow her.|so|such/too/very|so + zarf + that.
It was ___ hot that we couldn't sleep.|so|such/such a/too|so + sıfat + that.
She has ___ a lovely voice.|such|so/very/too|such + a + sıfat + isim.
He ate so ___ cake that he felt ill.|much|many/lot/few|so much + sayılamayan.
They are ___ nice people that everyone likes them.|such|so/such a/very|such + çoğul isim.
The box was so heavy ___ I couldn't lift it.|that|as/than/for|so … that.
There were so ___ seats that some people had to stand.|few|little/less/a few|so few + çoğul.
#transcause
It rained heavily; ___, the match was cancelled.|therefore|because/since/due to|Sonuç bildiren bağlayıcı.
He didn’t study. ___, he failed.|As a result|Because/Because of/Although|Sonuç.
The factory closed. ___, many people lost their jobs.|Consequently|Since/However/Due to|Sonuç.
___ the storm, the ferry was late.|As a result of|As a result/Therefore/Consequently|as a result of + isim.
Prices rose, ___ people bought less.|so|therefore of/because/due to|Sonuç bağlacı so.
He overslept; ___, he missed the exam.|consequently|because/due to/so that|Sonuç: consequently.
The roads were icy. ___ this reason, we stayed at home.|For|Because/With/By|for this reason.
Thanks ___ the internet, we can talk every day.|to|of/for/with|thanks to.
It was raining, ___ we took a taxi.|so|therefore/as a result/because of|Virgülle: so.
___ of the noise, I couldn't sleep.|Because|Due/Owing/As|because of.
The water was dirty; ___, nobody could drink it.|therefore|because/since/so that|Zarf: therefore.
She trained hard and, as ___ result, she won.|a|the/an/one of|as a result.
#cause
The road was closed ___ an accident.|because of|because/so/therefore|because of + isim.
He was ill, ___ he didn’t come.|so|because/because of/due to|Neden, so sonuç.
___ she was the oldest, she looked after us.|Since|Because of/So/Therefore|Neden: since + cümle.
The noise was ___ loud that we left.|so|such/too/because|so + sıfat + that.
Sales fell; ___, the shop closed.|as a result|because/since/due to|Sonuç.
___ of the storm, the lights went out.|Because|Since/As/Due|because of + isim.
It was ___ a hot day that we stayed inside.|such|so/very/too|such + a + sıfat + isim.
We were late ___ the traffic.|due to|because/since/as|due to + isim.
He spoke so ___ that nobody heard him.|quietly|quiet voice/quieter/quietest|so + zarf + that.
I had no money, ___ I walked home.|so|because/due to/such|Sonuç: so.
___ it was a holiday, the shops were shut.|As|Because of/Due to/Owing to|as + cümle.
She was ill. ___, she didn't go to work.|Therefore|Because/Since/So that|Yeni cümle: therefore.
#place
Sit ___ you like.|wherever|whatever/whoever/whichever|Yer: wherever.
I’ll call you as soon as I ___ home.|get|will get/got/getting|Zaman cümlesinde will olmaz.
Don’t leave until I ___ back.|come|will come/came/coming|until + present.
___ you see him, give him this.|When|Until/While he/So|Zaman: when.
Put it ___ you found it.|where|when which/what/who|Yer: where.
I've known him ___ we were five.|since|for/until/by|since + başlangıç.
___ you go, I'll go with you.|Wherever|Whoever/Whatever/Whichever|Nereye gidersen.
Turn off the lights before you ___.|leave|will leave/left/leaving|before + Present Simple.
___ the time we got there, it was dark.|By|At/On/In|by the time.
Wait here ___ I get back.|until|by/since/while|-e kadar: until.
___ I was cooking, the lights went out.|While|During/Until/By|while + süren eylem.
Once you ___ it, you'll love it.|try|will try/tried/trying|once + Present Simple.
#although
___ it was raining, we went out.|Although|Despite/However/Because of|although + cümle.
He bought the car ___ it was too expensive.|even though|despite/however/in spite of|even though + cümle.
The food was good. The service was slow, ___.|though|although/despite/even though|Cümle sonunda though.
___ she is only ten, she speaks four languages.|Although|Despite/In spite of/But|although + cümle.
I didn’t sleep well ___ I was very tired.|although|despite/in spite of/however|Karşıtlık.
___ he studied, he didn't pass.|Although|Despite/But/However|although + cümle.
___ though it was cold, she wore a T-shirt.|Even|Although/In spite/Despite|even though.
It's a small house. I love it, ___.|though|although/even though/despite|Sonda: though.
Although she was tired, ___ dancing.|she kept|but she kept/kept/despite she kept|but kullanılmaz.
We went out although it ___ raining.|was|being/be/were|although + cümle.
Even though I ___ him, I said nothing.|saw|seeing/to see/seen|even though + cümle.
___ the soup was cold, it was tasty.|Though|Despite/In spite of/But|though + cümle.
#despite
___ the noise, the baby slept.|Despite|Although/Even though/However|despite + isim.
In spite of ___ ill, he went to work.|being|he was/be/was|in spite of + V-ing.
Despite ___ hard, she failed.|studying|she studied/study/to study|despite + V-ing.
We enjoyed the trip in spite ___ the rain.|of|to/for/from|in spite of.
___ the fact that he apologised, she left.|Despite|Although/However/Even|despite the fact that + cümle.
___ of the cold, we went swimming.|In spite|Despite/Although/Because|in spite of.
Despite ___ tired, she kept running.|being|be/was/she was|despite + V-ing.
___ his injury, he finished the race.|Despite|Although/In spite/Even though|despite + isim.
We had fun in spite of ___ lost.|getting|get/got/to get|in spite of + V-ing.
Despite the fact ___ it was late, we stayed.|that|of/which/when|despite the fact that + cümle.
In spite of ___ no money, he was happy.|having|have/had/he had|in spite of + V-ing.
___ having a map, they got lost.|Despite|Although/In spite/Even|despite + V-ing.
#concession
___ his age, he runs every day.|Despite|Although/However/Even though|despite + isim.
It was late. ___, nobody wanted to leave.|However|Although/Despite/Even though|Yeni cümle + virgül: however.
___ we were lost, we didn’t panic.|Although|Despite/However/In spite of|although + cümle.
The hotel was cheap; ___, it was clean.|nevertheless|although/despite/even though|Noktalı virgül + nevertheless.
She smiled in spite of ___ sad.|feeling|she felt/feel/felt|in spite of + V-ing.
___ if you hate it, try some.|Even|Although/In spite/However|even if.
In ___ of the noise, she fell asleep.|spite|despite/although/even|in spite of.
I like tea, ___ he likes coffee.|whereas|despite/however/in spite of|Karşılaştırma: whereas.
___ hard he tried, he couldn't win.|However|Although/Despite/Even|However + zarf.
Although ___ poor, they were happy.|they were|being they/were they/despite|although + özne + fiil.
Despite the fact ___ he was ill, he came.|that|of/which/when|despite the fact that.
#transcontrast
My sister is quiet, ___ I am talkative.|whereas|despite/however/nevertheless of|İki kişiyi karşılaştırma: whereas.
On the one hand it’s cheap; on the ___ hand, it’s far.|other|another/second/others|on the other hand.
The plan is risky. ___, we should try.|Nevertheless|Although/Whereas/Despite|Yine de.
Some people love winter, ___ others hate it.|while|despite/however of/in spite|Karşıtlık: while.
He isn’t lazy. ___, he works harder than anyone.|On the contrary|Although/Whereas/In spite of|Tam tersine.
___ his sister, he hates sport.|Unlike|Whereas/However/While|unlike + isim.
I like coffee, ___ my wife likes tea.|whereas|however/nevertheless/unlike|İki cümleyi bağlar.
It rained all day. ___, we had fun.|Nevertheless|Whereas/Although/Unlike|Yeni cümle: nevertheless.
___ of buying a car, he bought a bike.|Instead|Rather/Unlike/In contrast|instead of.
He is rich. ___, he is not happy.|However|Whereas/Although/Despite|However + virgül.
In contrast ___ Ankara, Izmir is warm in winter.|to|of/from/than|in contrast to.
I'd walk ___ than wait.|rather|instead/whereas/unlike|rather than.
#toinorder
I went to the shop ___ some milk.|to buy|for buy/buying/for buying|Amaç: to + V1.
She spoke quietly so as ___ the baby.|not to wake|to not waking/not wake/don’t wake|so as not to + V1.
We left early in order ___ the traffic.|to avoid|avoid/avoiding/for avoid|in order to + V1.
He is saving money ___ a bike.|for|to/so/so that|for + isim.
I opened the window ___ in some fresh air.|to let|for let/letting/so let|Amaç: to + V1.
I'm calling ___ about the job.|to ask|for ask/for asking/asking|Amaç: to V1.
In order ___ miss the bus, we ran.|not to|to not/don't/not|in order not to.
She took a taxi so as ___ on time.|to be|be/being/for be|so as to + V1.
Why did you stop? – ___ a photo.|To take|For take/Taking to/Take|Why? – To + V1.
He uses his phone ___ English words.|to learn|for learn/learn/learnt|Amaç: to V1.
They spoke quietly so as ___ the baby.|not to wake|to not waking/don't wake/not wake|so as not to.
#sothatpur
Write it down so that you ___ forget.|don’t|didn’t/not/aren’t|so that + present.
I gave him my number so that he ___ call me.|could|can to/calling/to|Geçmiş: so that + could.
She whispered ___ nobody would hear.|so that|in order to/so as to/for|so that + cümle.
Speak louder ___ everyone can hear you.|so that|in order to/to/for|so that + cümle.
They wore boots so that their feet ___ get wet.|wouldn’t|don’t/won’t to/not|Geçmiş: wouldn’t.
I'll turn on the light so that you ___ see.|can|could have/are/did|Şimdi/gelecek: can.
He left early so that he ___ miss the bus.|wouldn't|isn't/not/don't|Geçmiş: wouldn't.
She set an alarm ___ that she would wake up.|so|such/in order to/for|so that.
Keep the milk in the fridge so that it ___ go bad.|doesn't|didn't/wouldn't have/isn't|Şimdi: doesn't.
They spoke slowly so that we ___ understand.|could|can/will/are able|Geçmiş: could.
I'll send you a map so that you ___ get lost.|won't|didn't/wouldn't have/aren't|Gelecek: won't.
He stood on a chair so ___ he could reach the shelf.|that|as/to/for|so that + cümle.
#purpose
He took a map ___ he wouldn’t get lost.|so that|in order to/to/for|Cümle geliyor: so that.
I’m learning English ___ abroad.|to study|for study/so that study/studying|Yalın amaç: to + V1.
We hid the present ___ she wouldn’t see it.|so that|in order to/for/so as to|so that + cümle.
She got up early ___ be late.|in order not to|so that not/to not/for not|in order not to + V1.
This knife is for ___ bread.|cutting|cut/to cut/cuts|İşlev: for + V-ing.
I went to the bank ___ some money.|to get|for get/for getting/getting|to + V1.
He wore gloves ___ his hands would stay warm.|so that|so as to/in order to/for|so that + cümle.
She left quietly so as ___ us.|not to wake|to not waking/don't wake/not wake|so as not to V1.
Let's stop ___ a drink.|for|to/so/in order|for + isim.
A thermometer is used for ___ temperature.|measuring|measure/to measure/measured|for + V-ing: işlev.
In order ___ the exam, you must study.|to pass|for pass/passing/that pass|in order to + V1.
Speak clearly so that everyone ___ understand.|can|could have/is/to|so that + can.
#condition
You can go out ___ you finish your homework.|as long as|unless/in case/otherwise|Koşul: as long as.
Take an umbrella ___ it rains.|in case|unless/otherwise/as long as|Önlem: in case.
We won’t win ___ we train harder.|unless|if/in case/provided|unless = if not.
Leave now; ___, you’ll be late.|otherwise|unless/in case/provided that|Yoksa: otherwise.
I’ll lend it to you ___ you return it tomorrow.|provided that|unless/otherwise/in case of|Şartıyla.
I'll help you ___ long as you try.|as|so/if/such|as long as.
Hurry up, ___ else we'll be late.|or|and/if/but|or else.
Even ___ it rains, we'll play.|if|though if/when/unless|even if.
You can stay ___ condition that you're quiet.|on|in/with/at|on condition that.
___ you apologise, she won't forgive you.|Unless|In case/As long as/Provided|unless = if not.
Take some money in case you ___ it.|need|will need/needed/needing|in case + Present.
Whether you like it or ___, you must go.|not|no/don't/never|whether … or not.
#nominal
There are many sports, ___ tennis and rugby.|such as|for example of/as such/so as|Örnek: such as + isim.
Everyone came ___ Can.|except|unless/besides that/expect|Dışında: except.
The flat is cheap. ___, it’s near the station.|In addition|In contrast/Except/Instead of|Ekleme.
___ English, she speaks German.|Besides|Moreover/In addition/Also|besides + isim.
___ of complaining, do something.|Instead|Apart/Except/Rather|instead of + V-ing.
There has been an increase ___ prices.|in|of/at/to|an increase in.
Her ___ to leave surprised us.|decision|decide/decisive/deciding|decide → decision.
The ___ of the city was very fast.|growth|grow/grew/grown|grow → growth.
There is no ___ that it works.|evidence|evident/evidently/evidences|evident → evidence.
It is widely ___ that sport is healthy.|believed|believe/believing/belief|It is + V3 + that.
The results appear ___ this idea.|to support|supporting/support/supported|appear + to V1.
We discussed the ___ of clean water.|importance|important/importantly/importation of|important → importance.
#advlinkers
He is rich; ___, he isn’t happy.|however|although/despite/whereas of|Karşıtlık.
The book is long. ___, it is very interesting.|Nevertheless|Although/Despite/Because|Yine de.
She missed the bus; ___, she was late.|consequently|because/although/since|Sonuç.
You should exercise. ___, you should eat well.|Moreover|However/Otherwise of/Although|Ekleme.
He didn’t apologise. ___, he laughed.|Instead|Instead of/Although/Because|Bunun yerine.
The method is useful, ___ slow.|albeit|although it/despite/however|albeit + sıfat.
Prices fell, ___ increasing sales.|thereby|therefore/hence it/so|thereby + V-ing.
___ to bad weather, the match was cancelled.|Owing|Because/Since/Due|owing to.
It was cold; ___, they went swimming.|nonetheless|whereas/albeit/despite|Zarf: nonetheless.
Cats sleep a lot, ___ dogs need exercise.|whereas|however/despite/nevertheless|İki cümleyi bağlar: whereas.
The flat is small. ___, it is expensive.|Furthermore|Whereas/Although/Such as|Ekleme.
He was ill and ___ could not travel.|hence|albeit/whereas/despite|hence = bu yüzden.
#reducedadv
While ___ home, I saw an accident.|walking|walked/I walking/walk|while I was walking → while walking.
Before ___ the house, turn off the lights.|leaving|leave/left/to leave|before + V-ing.
___ in simple English, the book is easy to read.|Written|Writing/Wrote/Write|Edilgen anlam: V3.
Since ___ to Izmir, he has been happier.|moving|moved/move/he moving|since + V-ing.
When ___ about it, she said nothing.|asked|to ask/ask/was asked|when she was asked → when asked.
After ___ dinner, we played cards.|having|have/had/we having|after + V-ing.
When ___ a road, look both ways.|crossing|cross/crossed/you crossing|when + V-ing.
___ tired, she went to bed.|Being|Be/Been/Was|Sebep: being.
If ___ in water, the powder dissolves.|put|putting/puts/it put|if + V3.
Having ___ the film, he left the room.|seen|saw/see/seeing|having + V3.
___ by the noise, the birds flew away.|Frightened|Frightening/Frighten/Being frighten|Edilgen: V3.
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
___ you do, don't open that box.|Whatever|Whoever/However/Whenever|Ne yaparsan yap.
You can come ___ you like; I'm free all day.|whenever|whatever/whoever/whichever|Ne zaman istersen.
___ told you that was wrong.|Whoever|Whatever/Whenever/However|Kim söylediyse.
Sit ___ there is a free chair.|wherever|whoever/whatever/however|Nerede varsa.
It is vital that he ___ told.|be|is/was/being|Subjunctive: be.
I suggest that she ___ a doctor.|see|sees/saw/seeing|Subjunctive: V1.
#subjunctive
The doctor suggested that he ___ more water.|drink|drinks/drank to/drinking|suggest that + V1.
It is important that everyone ___ on time.|be|is being/are/being|important that + be.
She insisted that we ___ for dinner.|stay|to stay/staying/stays|insist that + V1.
I recommend that she ___ a lawyer.|see|sees/seeing/to see|recommend that + V1.
They demanded that the shop ___ closed.|be|being/to be/been|demand that + be.
It's essential that she ___ the form today.|sign|signs/signed/signing|Subjunctive: V1.
It's time we ___ home.|went|go/going/gone|It's time + V2.
He asked that the letter ___ burnt.|be|is/was/being|Edilgen: be V3.
They insist that he ___ present.|be|is/was/will|Subjunctive: be.
The coach requested that nobody ___ late.|be|is/was/were being|Subjunctive: be.
#reported
"I’m tired." → He said he ___ tired.|was|is being/has/were being|am → was.
"I’ll call you." → She said she ___ call me.|would|will to/shall/would to|will → would.
"I have finished." → He said he ___ finished.|had|has had/have/was|have → had.
"We live here." → They said they lived ___.|there|here/that/where|here → there.
She ___ me that she was busy.|told|said/spoke/talked|tell + kişi.
"I like tea." → She said she ___ tea.|liked|likes to/like/was like|like → liked.
"We are leaving." → They said they ___ leaving.|were|are been/had/did|are → were.
"I can't swim." → He said he ___ swim.|couldn't|can't to/didn't can/mustn't|can → could.
He ___ me that he was tired.|told|said/spoke/said to that|tell + kişi.
She ___ that she was busy.|said|told/told to/spoke me|say kişi almadan kullanılır.
"I bought a car." → He said he ___ a car.|had bought|has bought/have buy/had buy|bought → had bought.
"I may be late." → She said she ___ be late.|might|may to/must/will|may → might.
He always says he ___ too busy.|is|had been/were/be|says şimdiki zaman: değişmez.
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
She promised ___ me every day.|to call|calling/call/that call|promise + to V1.
He reminded me ___ the tickets.|to bring|bringing/bring/that bring|remind + kişi + to V1.
They invited us ___ dinner with them.|to have|having/have/that have|invite + kişi + to V1.
She recommended ___ the museum.|visiting|us visit to/to visiting/visit to|recommend + V-ing.
He agreed ___ the kitchen.|to paint|painting/paint/that paint|agree + to V1.
They blamed him ___ losing the match.|for|of/on/to|blame sb for.
She encouraged me ___ again.|to try|trying/try/that try|encourage + to V1.
#repso
"Is it going to rain?" "I hope ___."|not|no/don’t/not so|hope not.
"Will she win?" "I think ___."|so|yes/it/that so|think so.
"Is he coming?" "I’m afraid ___."|not|no/don’t/not so|afraid not.
"Is the shop open?" "I don’t think ___."|so|not/it/yes|don’t think so.
"Do you need help?" "No, but if ___, I’ll call you."|so|yes/it/not so|if so = öyleyse.
"Will it be sunny?" "I ___ so."|hope|want/am/like|I hope so.
"Is she angry?" "I don't ___ so."|think|hope/know/am afraid|I don't think so.
She thanked me ___ helping her.|for|to/of/that|thank sb for.
He suggested ___ a break.|taking|to take/me to take/take us|suggest + V-ing.
"Have we lost?" "I'm afraid ___."|so|yes/it/that|I'm afraid so.
He offered ___ the dishes.|to wash|washing/wash/that wash|offer + to V1.
"Did he pass?" "I suppose ___."|so|yes/it so/that|I suppose so.
#zerocond
If you heat ice, it ___.|melts|will melted/melt/would melt|Genel gerçek: present, present.
Plants die if they ___ water.|don’t get|won’t get/didn’t get/not get|If + present.
If I ___ too much coffee, I can’t sleep.|drink|will drink/drank/drinking|If + present.
Water boils if you ___ it to 100 °C.|heat|will heat/heated/heats|If + present.
When it ___, the streets get wet.|rains|will rain/rained/rain|Genel gerçek.
If you mix blue and yellow, you ___ green.|get|will got/got/getting|Genel gerçek: Present.
Butter ___ if you leave it in the sun.|melts|melt/will melted/melting|Genel gerçek.
If people don't sleep enough, they ___ ill.|become|becomes/became/becoming|Çoğul özne: V1.
If the alarm rings, ___ the building.|leave|you leaving/left/leaves|Yönerge: emir.
Metal gets bigger if it ___ hot.|gets|get/will get/got|If + Present Simple.
If a cat is happy, it ___.|purrs|purr/purring/will purred|Tekil özne.
My skin turns red if I ___ in the sun too long.|stay|stays/will stay/stayed|If + Present Simple.
#firstcond
If it rains, we ___ at home.|will stay|stayed/would stayed/will staying|If + present, will.
If you ___ now, you’ll catch the bus.|leave|will leave/left/leaving|If + present.
I won’t go unless you ___ with me.|come|will come/don’t come/came|unless + present.
If she ___ hard, she’ll pass.|studies|will study/study/studied|she + studies.
What will you do if you ___ the exam?|fail|will fail/failed/failing|If + present.
If you ___ quiet, you can stay.|are|will be/were/be|If + Present Simple.
I'll call you if I ___ any news.|hear|will hear/heard/hearing|If + Present Simple.
If she doesn't hurry, she ___ the train.|will miss|misses will/would missed/missing|will + V1.
What will happen if we ___ late?|are|will be/be/were being|If + Present Simple.
If it ___ rain, we'll have a picnic.|doesn't|won't/don't/isn't|If + doesn't + V1.
When I ___ home, I'll feed the cat.|get|will get/got/getting|when + Present Simple.
#cond01
If you mix red and yellow, you ___ orange.|get|got/would get/getting|Genel gerçek: zero.
If I see her tomorrow, I ___ tell her.|will|would have/am/did|Gelecek olasılık: first.
Ice floats if you ___ it in water.|put|will put/puts/putting|Genel gerçek.
If we don’t hurry, we ___ late.|will be|are being/would been/were|Gelecek sonuç.
Babies cry if they ___ hungry.|are|will be/were being/be|Genel gerçek.
If you don't water plants, they ___.|die|will died/dying/dies|Genel gerçek.
If you give me your number, I ___ you tonight.|will text|texts/texted/would texted|Bu sefer: will.
If I eat nuts, I always ___ ill.|get|will got/gets/getting|always: genel durum.
If we win tomorrow, we ___ the cup.|will get|getting/would got/gets|Gelecek: will.
Oil floats if you ___ it on water.|pour|will pour/pours/poured will|Genel gerçek.
If you're tired later, ___ a nap.|take|taking/took/to take|Emir cümlesi.
#secondcond
If I ___ rich, I would travel the world.|were|am/will be/would be|If + past; were.
What would you do if you ___ a ghost?|saw|see/will see/would see|If + past.
If he had more time, he ___ learn Spanish.|would|will/would have/did|would + V1.
I would help you if I ___ the answer.|knew|know/would know/known|If + past.
If we lived near the sea, we ___ swim every day.|could|can/will/could to|Varsayım: could.
If I ___ you, I would apologise.|were|am/will be/would be|Tavsiye: If I were you.
If she had wings, she ___ fly.|would|will/had/is|Sonuç: would + V1.
What would you buy if you ___ a million?|won|win/will win/would win|If + V2.
If we ___ a car, we could go to the lake.|had|have/would have/will have|If + V2.
He ___ happier if he worked less.|would be|will be/is/would been|would + V1.
If I ___ busy, I would come with you.|weren't|am not/won't be/wouldn't be|If + were not.
If the shop ___ nearer, I'd walk there.|were|is/will be/would be|If + were.
#thirdcond
If you ___ me, I would have come.|had called|called me/have called/would call|If + past perfect.
If she had studied, she would have ___.|passed|pass/passing/passes|would have + V3.
We wouldn’t have got lost if we ___ a map.|had had|have had/had have/would have|If + past perfect: had had.
If it hadn’t rained, we ___ gone out.|would have|will have/would had/had|would have + V3.
I would have bought it if it ___ cheaper.|had been|has been/would be/have been|If + past perfect.
If I had known, I ___ you.|would have told|will tell/would told/had told|would have + V3.
She would have come if you ___ her.|had invited|have invited/would invite/had invite|If + had V3.
If we had run, we ___ the train.|might have caught|might catch have/may caught/might had caught|might have + V3.
We would have ___ if he had played.|won|win/winning/wins|would have + V3.
If they ___ the door, the cat wouldn't have escaped.|had closed|have closed/would close/had close|If + had V3.
I ___ have eaten it if I had known.|wouldn't|won't/didn't/hadn't|wouldn't have + V3.
What would you have done if you ___ it?|had lost|have lost/would lose/had lose|If + had V3.
#cond23
If I ___ you, I’d accept the job. (now)|were|had been/am/would be|Şimdiki varsayım: second.
If they had left earlier, they ___ the train. (last night)|would have caught|would catch/will catch/had caught|Geçmiş: third.
If she ___ here now, she would know what to do.|were|had been/is/would be|Şimdi: second.
He would have won if he ___ so tired. (yesterday)|hadn’t been|weren’t being/isn’t/wouldn’t be|Geçmiş: third.
I would buy a boat if I ___ enough money. (now)|had|had had/have/would have|Şimdi: second.
If I ___ your age, I would travel more. (now)|were|am/had been be/will be|Şimdi, hayalî: were.
If we had booked, we ___ a table. (last night)|would have got|would get have/will get/would had got|Geçmiş: would have V3.
If he ___ me yesterday, I would have helped.|had asked|has asked/would ask/had ask|yesterday: had V3.
If dogs ___, what would they say?|could talk|can talk/will talk/could talked|Hayalî, şimdi.
She ___ have been angry if you had told the truth.|wouldn't|won't/didn't/hadn't|wouldn't have + V3.
If I won a prize, I ___ it with you.|would share|will shared/would shared/had share|would + V1.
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
But ___ your help, I would have failed.|for|of/with/from|but for + isim.
___ you lost your phone, what would you do?|Supposing|Unless/Otherwise/But for|supposing + V2.
If I had saved money, I ___ rich now.|would be|will be/would have be/had been|Geçmiş koşul, şimdiki sonuç.
If she ___ afraid of heights, she would have climbed it.|weren't|isn't/won't be/wouldn't be|Sürekli durum.
Put on a coat; ___, you'll be cold.|otherwise|unless/in case/provided|otherwise = yoksa.
You can go provided ___ you're back by ten.|that|of/for/if not|provided that.
If they hadn't argued, they ___ friends now.|would still be|will still be/still were/would still been|now: would be.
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
It ___ in 2010 that the school opened.|was|has/did/were|It was … that.
What we need ___ more time.|is|are/does/be|What-cleft + is.
It was Can ___ scored the goal.|who|which/whom/what|Kişi: who.
___ I like about him is his honesty.|What|That/Which/Who|What I like …
It's you ___ I want to talk to.|that|which/what/whose|It's … that.
The place ___ we met was a library.|where|which/what/that in|the place where.
It was because of the rain ___ we stopped.|that|which/why/because|It was … that.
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
Never ___ such a beautiful sunset.|have I seen|I have seen/I saw/seen I have|Olumsuz başta: devrik.
Down ___ the rain.|came|did come/comes it/coming|Yer zarfı + fiil + özne.
Tired ___ he was, he kept working.|as|although/so/than|Sıfat + as + özne + be.
There ___ the last bus!|goes|it goes/going/is go|There goes + isim.
In the corner ___ an old piano.|stood|it stood/did stand/standing|Yer + fiil + özne.
Much as I ___ her, I can't agree.|like|liking/likes/am like|Much as + cümle.
Not once ___ me.|did he thank|he thanked/he did thank/thanked he|not once: devrik.
#demonst
___ is my brother, and that is my cousin.|This|These/Those/They|Yakın, tekil: this.
Whose ___ these gloves on the floor?|are|is/be/was|these çoğul: are.
___ were great days!|Those|That/This/It|Geçmiş, çoğul: those.
I lost my wallet. – Oh, ___ is terrible!|that|those/these/there|Az önce söylenen: that.
Could you pass me ___ plates over there?|those|that/this/them|Uzak, çoğul: those.
___ evening we're staying at home.|This|These/Those/It|Bu akşam: this evening.
Are ___ your books here on my desk?|these|this/that/them|Yakın, çoğul: these.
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
___ is waiting for you outside.|Someone|Anyone/No one of/Some|Olumlu: someone.
I can't find my keys ___.|anywhere|nowhere/somewhere of/any where to|Olumsuz: anywhere.
There's ___ in the box; it's empty.|nothing|anything/something/none|empty: nothing.
Did ___ call me?|anybody|nobody of/any/some|Soru: anybody.
I want to eat ___ sweet.|something|some/somewhere/anything a|something + sıfat.
Everything ___ ready for the party.|is|are/were/have|everything tekil.
#generic
___ should always tell the truth.|One|Ones/Any/Its|Genel kişi: one.
I like the red ones, but she likes the blue ___.|ones|one’s/one/them|Çoğul ismin yerine: ones.
___ say it will snow tomorrow.|They|He/One/It|Genel: they say.
My phone is old. I need a new ___.|one|ones/it/some|Tekil ismin yerine: one.
If you want to leave, you may do ___.|so|such/it so/that so|do so = öyle yapmak.
These cups are dirty. Get some clean ___.|ones|one/it/them|Çoğul: ones.
You ___ smoke in hospitals.|can't|don't can/can't to/aren't can|Genel you + can't.
Which cake do you want? – The big ___.|one|ones/it/that|Tekil: one.
___ say that cats have nine lives.|They|It/He/One says|They say = derler ki.
He asked me to help, and I did ___.|so|it so/that one/such|do so.
The weather here is better than ___ in London.|that|those/one/it|Sayılamayan: that.
#other
I don’t like this shirt. Show me ___ one.|another|other/others/the others|another + tekil.
Some people like tea; ___ prefer coffee.|others|other/another/the other|others = diğer insanlar.
I have two cats. One is black and ___ is white.|the other|another/other/others|İkiden kalan: the other.
They looked at each ___ and laughed.|other|another/others/one|each other.
We need ___ ten minutes.|another|other/others/the others|another + sayı.
Have you got ___ colours?|any other|any another/any others/another|any other + çoğul.
One twin is tall; ___ twin is short.|the other|another/other/others|İkinin öteki.
I've eaten one apple. Can I have ___?|another|other/others/the others|Bir tane daha.
Five people came; ___ stayed at home.|the others|other/another/the another|Kalanların hepsi.
We meet every ___ day: Monday, Wednesday, Friday.|other|another/others/the other|every other day = günaşırı.
I saw him ___ day.|the other|other/others/the others|the other day = geçen gün.
#ellipsis
"I love pizza." "___ do I."|So|Neither/Too/Also|Olumluya katılma: so do I.
"I can’t swim." "___ can I."|Neither|So/Either/Too|Olumsuza katılma: neither can I.
She doesn’t like fish, and I don’t ___.|either|neither/too/so|Olumsuz + either.
He has finished, but I ___.|haven’t|don’t/am not/hasn’t|Yardımcı fiil tekrar edilir.
"I’m hungry." "So ___ I."|am|do/have/is|am → so am I.
Is it going to snow? – I hope ___.|so|it/yes/that|I hope so.
Would you like to come? – I'd love ___.|to|it to/so/to it|to ile eksiltme.
I'll have the green ___.|one|ones it/it/some|Tekil: one.
She can ski, but I ___.|can't|don't/am not/haven't|Yardımcı fiil yinelenir.
My shoes are old; I need new ___.|ones|one/them/it|Çoğul: ones.
He said he would call, and he ___.|did|does/was/has|call yerine did.
#subjobj
___ and my sister go to the same school.|She|Her/Hers/Him|Özne zamiri.
Can you help ___ with this?|us|we/our/ours|Nesne zamiri.
My parents love ___ very much.|me|I/my/myself|Nesne zamiri.
Between you and ___, he is wrong.|me|I/my/mine|Edattan sonra nesne zamiri.
___ is raining outside.|It|He/There/This|Hava: it.
___ are going to the beach. Come with us!|We|Us/Our/Ours|Özne: we.
I gave ___ my old phone.|him|he/his/himself he|Nesne: him.
My brother and ___ share a room.|I|me/my/mine|Özne: I.
Look at the birds! Can you see ___?|them|they/their/it they|Nesne: them.
___ is five o'clock.|It|He/This time/Its|Saat: it.
This gift is for ___.|her|she/hers she/herself she|Edattan sonra nesne zamiri.
#possess
Is this ___ coat or mine?|your|yours/you/you’re|İsimden önce: your.
Their house is big, but ___ is small.|ours|our/us/we|İsim yok: ours.
This is ___ bike. She bought it yesterday.|her|hers/she/his|İsimden önce: her.
The tree has lost ___ leaves.|its|it’s/their/it|its = onun.
That book is ___. Give it back to him.|his|him/he/he’s|İsim yok: his.
My ___ car is very old.|parents'|parents/parent's of/parentses|Çoğul + '.
The dog is wagging ___ tail.|its|it's/it/his's|İyelik: its.
This seat is ___, not yours.|mine|my/me/my's|İyelik zamiri.
We love ___ new house.|our|ours/us/we|İyelik sıfatı: our.
Are these keys ___?|hers|her/she/her's|İyelik zamiri: hers.
The ___ of the film was sad.|end|end's/film end/ending's|the end of + cansız isim.
#reflexive
Be careful! You’ll cut ___.|yourself|you/your/yours|Özne ve nesne aynı.
The children enjoyed ___ at the party.|themselves|theirselves/them/their|enjoy oneself.
She lives by ___.|herself|her/hers/she|by herself = tek başına.
I made this cake ___.|myself|me/mine/my|Vurgu: kendim.
We introduced ___ to the new teacher.|ourselves|us/ourself/ours|we → ourselves.
He looked at ___ in the mirror.|himself|hisself/him self's/heself|he → himself.
We cooked dinner ___; nobody helped.|ourselves|ourself/usselves/us|we → ourselves.
The cat washed ___.|itself|itselves/its/itsself|cat → itself.
Help ___ to some cake, children!|yourselves|yourself you/you/your|Çoğul siz: yourselves.
I ___ tired today.|feel|feel myself/am feel/feeling me|feel dönüşlü zamir almaz.
She taught ___ to play the guitar.|herself|her self's/sheself/hers|she → herself.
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
___ of my friends could come.|None|No/Nobody/Not|none of + isim.
Most ___ the students were early.|of|from/in/off|most of the.
Would you like ___ more cake?|some|any of/many/a|Teklif: some.
You can choose ___ colour you like.|any|some of/none/no|any = herhangi bir.
There is ___ milk, so buy some.|no|none/any/not|no + isim.
I haven't got ___ money with me.|any|some/no/none|Olumsuz: any.
All of ___ were tired.|us|we/our/ours|all of + nesne zamiri.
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
There are ___ eggs left, enough for a cake.|a few|a little/little/much|Sayılabilen, yeterli.
He has ___ patience; he gets angry quickly.|little|few/a few/many|Sayılamayan, yetersiz.
Can I have ___ sugar, please?|a little|a few/few/many|Sayılamayan.
Very ___ people live to be 110.|few|little/a little/much|Sayılabilen, çok az.
I need ___ minutes to get ready.|a few|a little/little/much|minutes sayılabilir.
There's only ___ bread left.|a little|a few/few/many|only a little.
The village is quiet; ___ cars pass by.|few|little/a little/much|Az, sayılabilen.
#fewvsafew
The test was hard, so ___ students passed.|few|little/a little/much|Olumsuz anlam: few.
Don’t worry, there is ___ milk left.|a little|a few/few/many|Yeterince: a little.
I’ll be ready in ___ minutes.|a few|a little/little/much|Birkaç dakika.
There is ___ hope of finding him now.|little|few/a few/many|Neredeyse yok: little.
We stayed there for ___ days.|a few|a little/little/much|Birkaç gün.
I have ___ friends in Izmir; we meet every week.|a few|a little/little/few of|Olumlu, sayılabilen.
There's ___ food left; we must go shopping.|little|few/a few/many|Yetersiz, sayılamayan.
___ people can run that fast; it's very rare.|Few|Little/A little/Much|Neredeyse yok.
Give me ___ time and I'll finish it.|a little|a few/few/many|Biraz, sayılamayan.
She made ___ mistakes, but she passed.|a few|a little/little/much|Birkaç.
We had ___ rain this year, so the lake is dry.|little|few/a few/many|Çok az, sayılamayan.
I've read ___ of his books, and I liked them all.|a few|a little/little/much|a few of.
#allboth
___ of my parents are teachers.|Both|All/Every/Each|İki kişi: both.
___ student has a locker.|Each|All/Both/Most of|each + tekil isim.
___ of the two answers is correct. Both are wrong.|Neither|Either/None/Both|İkisi de değil: neither.
I read the ___ book in one day.|whole|all/every/most|the whole + tekil isim.
___ of the cake was eaten; only a small piece was left.|Most|Every/Each/Both|Çoğu: most of.
___ of the two boys is tall; they are both short.|Neither|None/Both/Either not|İkisi de değil: neither.
___ child got a balloon.|Every|All/Most/Both|every + tekil isim.
You can sit on ___ side; both are free.|either|both/neither/all|either + tekil isim.
___ of the eggs were broken, so we couldn't use any.|All|Every/Each/Whole|all of + çoğul.
Both my sisters ___ in Ankara.|live|lives/living/is living|both: çoğul fiil.
I waited the ___ morning.|whole|all/every/most|the whole + tekil isim.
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
Have you got ___ money?|any|a/some of/many|Soru: any.
My cat ___ got green eyes.|has|have/is/does|cat → has got.
We ___ got any milk. Let's buy some.|haven't|hasn't/don't/aren't|we → haven't got.
`;
const T={};let k='';
for(const l of RAW.trim().split('\n')){if(l[0]==='#'){k=l.slice(1);T[k]=T[k]||[];continue;}const [s,a,w,why]=l.split('|');T[k].push({s,a,w:w.split('/'),why});}
const cap=s=>s.replace(/^([“"]?)(\p{Ll})/u,(m,q,c)=>q+c.toUpperCase());
const start=a=>a.split(' ').length>1||a.length<3?'':' · starts with “'+a[0]+'”';
/* sözcükleri alfabetik sıralar; doğru sıraya denk gelirse ters çevirir */
const mixed=a=>{const w=a.split(' '),s=w.slice().sort((x,y)=>x.localeCompare(y));return (s.join(' ')===a?s.reverse():s).join(' / ');};
const tr_=x=>'“'+x.replace(/"([^"]*)"/g,'‘$1’')+'”';
/* Bir cümlenin bütün soru biçimleri */
function tasks(it,n){
 const fill=x=>cap(it.s.replace('___',x)),right=fill(it.a),why=it.why,rot=(l,i)=>l.slice(i%l.length).concat(l.slice(0,i%l.length)),mc=(q,o,ok)=>['mc',q,o,o.indexOf(ok),why],out=[];
 out.push(mc(it.s,rot([it.a,...it.w],n),it.a),mc('Which sentence is correct?\n('+tr_(it.s)+')',rot([it.a,...it.w].map(fill),n+1),right));
 if(it.a.split(' ').length<=4)out.push(['gap',it.s+'\n('+(it.a.includes(' ')?'Use these words in the correct order: '+mixed(it.a):'Type the missing word/s'+start(it.a))+')',[it.a],why]);
 out.push(['mc','True or false? This sentence is correct:\n'+tr_(right)+'',['True','False'],0,'✔ '+right+' · '+why]);
 it.w.forEach((w,i)=>{if(i<2)out.push(['mc','True or false? This sentence is correct:\n'+tr_(fill(w))+'',['True','False'],1,'✔ '+right+' · '+why]);
  /* Yanlış sözcük cümlede başka yerde de geçiyorsa soru belirsiz olur. */
  if(it.s.toLowerCase().split(/[^a-z’']+/).includes(w.toLowerCase()))return;
  out.push(['gap','Find the mistake and write the correct word/s:\n'+tr_(fill(w))+'\n('+w+' → ?'+start(it.a)+')',[it.a],why]);});
 return out;
}
/* Eksik temel konular: [ünite, hangi konudan sonra, konu] */
const BASICS=[["u5","adjorder",{"id":"compadj","title":"Compound adjectives","tr":"Bileşik sıfatlar","lv":"B1","rules":["İki ya da daha çok sözcük birleşip tek sıfat olur ve araya tire konur: <i>a well-known singer</i>.","<b>Sayı + isim</b>: isim hep tekil kalır: <i>a two-hour film, a ten-year-old boy</i>.","<b>Sıfat + isim + -ed</b>: <i>blue-eyed, short-haired, open-minded</i>.","<b>Zarf/isim + V3</b>: <i>well-paid, home-made</i>. <b>Zarf/isim + V-ing</b>: <i>hard-working, time-saving</i>.","be fiilinden sonra ölçüler tiresiz ve çoğul yazılır: <i>The boy is ten years old.</i>"],"form":[["Number + noun","number-singular noun","a five-star hotel"],["Adjective + noun + -ed","adjective-noun-ed","a long-haired cat"],["Adverb/noun + V3","well-/home- + V3","a well-paid job"],["Adverb/noun + V-ing","hard-/time- + V-ing","a hard-working student"]],"ex":[["It was a three-hour exam.","Üç saatlik bir sınavdı."],["She is an open-minded teacher.","Açık fikirli bir öğretmen."],["We ate home-made bread.","Ev yapımı ekmek yedik."]],"mist":[["a ten-years-old girl","a ten-year-old girl"],["The girl is ten-year-old.","The girl is ten years old."]],"tip":"İsmin önündeyse tire koy ve ismi tekil yap: a two-day trip. İsmin önünde değilse: The trip took two days.","kw":"well-known, hard-working, two-hour, blue-eyed","q":[["gap","We stayed in a five-___ (star) hotel.",["star"],"Bileşik sıfatta isim tekil kalır."],["mc","She has a ___ son.",["four-years-old","four-year-old","four years old"],1,"İsimden önce: four-year-old."],["mc","Our neighbour is a very ___ man; he starts at six every day.",["hard-worked","hardly-working","hard-working"],2,"hard + working."],["mc","It takes two hours. It is a ___ journey.",["two-hour","two-hours","two hours"],0,"Sayı + tekil isim."],["gap","A cat with long hair is a long-___ cat.",["haired"],"Sıfat + isim + -ed."]]}],["u12","aan",{"id":"thereis","title":"There is & There are","tr":"Var / yok","lv":"A1","rules":["Bir şeyin <b>var olduğunu</b> söylerken <b>there is / there are</b> kullanılır.","<b>There is</b> + tekil ya da sayılamayan isim: <i>There is a cat. There is some water.</i>","<b>There are</b> + çoğul isim: <i>There are two cats.</i>","Geçmişte <b>there was / there were</b>. Soruda be başa gelir: <i>Is there…? Are there…?</i>"],"form":[["Positive","There is/are + noun + place","There is a book on the desk."],["Negative","There isn't/aren't + noun","There aren't any shops here."],["Question","Is/Are there + noun?","Are there any questions?"]],"ex":[["There is a letter for you.","Sana bir mektup var."],["There aren't any buses after midnight.","Gece yarısından sonra otobüs yok."],["Is there a pharmacy near here?","Yakında eczane var mı?"]],"mist":[["There are a problem.","There is a problem."],["It has a park near my house.","There is a park near my house."],["In my room has two beds.","There are two beds in my room."]],"tip":"Türkçedeki 'var' için have değil there is / there are düşün.","kw":"there is, there are, there was, there were","q":[["mc","___ a good film on TV tonight.",["There is","There are","It has"],0,"Tekil: there is."],["gap","There ___ two windows in the kitchen. (var)",["are"],"Çoğul: there are."],["mc","___ any sugar in this tea?",["Are there","Is there","Has there"],1,"Sayılamayan: is there."],["mc","There ___ a cinema here ten years ago.",["is","were","was"],2,"Geçmiş tekil: there was."],["gap","There ___ any tickets left; they are all sold. (yok)",["aren't","are not"],"Çoğul olumsuz."]]}],["u12","thereis",{"id":"plurals","title":"Plural, countable & uncountable nouns","tr":"Çoğul isimler, sayılabilen ve sayılamayan isimler","lv":"A1","rules":["Çoğu isim <b>-s</b> alır: <i>book → books</i>. <b>-s, -sh, -ch, -x</b> sonrası <b>-es</b>: <i>box → boxes</i>.","Ünsüz + y → <b>-ies</b>: <i>city → cities</i>. -f/-fe → <b>-ves</b>: <i>leaf → leaves</i>.","Düzensizler: <i>man → men, foot → feet, mouse → mice, person → people</i>.","Sayılamayan isimler çoğul olmaz ve a/an almaz: <i>water, advice, information, furniture, homework</i>. Miktar için <i>a piece of advice</i> denir."],"form":[["Regular","noun + -s / -es / -ies / -ves","two boxes, three cities, four leaves"],["Irregular","değişen biçim","one mouse, two mice"],["Uncountable","no plural, no a/an","some information"]],"ex":[["There are two mice in the garage.","Garajda iki fare var."],["The information is useful.","Bilgi yararlı."],["I bought two loaves of bread.","İki somun ekmek aldım."]],"mist":[["I have many homeworks.","I have a lot of homework."],["Two childs are playing.","Two children are playing."],["She gave me an advice.","She gave me some advice."]],"tip":"Türkçede 'bilgiler, tavsiyeler' deriz; İngilizcede information ve advice hep tekildir.","kw":"-s, -es, -ies, -ves, irregular plurals, uncountable nouns","q":[["mc","How many ___ are there in the box?",["mouse","mice","mouses"],1,"mouse → mice."],["gap","My ___ hurt after the long walk. (foot)",["feet"],"foot → feet."],["mc","The furniture ___ old.",["are","is","have"],1,"furniture sayılamaz: tekil fiil."],["mc","I need two ___ of paper.",["piece","pieces","papers"],1,"Sayılamayanı pieces ile sayarız."],["gap","Three ___ are waiting outside. (man)",["men"],"man → men."]]}],["u1","stative",{"id":"qwords","title":"Question words & subject questions","tr":"Soru sözcükleri; özne ve nesne soruları","lv":"A2","rules":["<b>Who</b> kişi, <b>what</b> şey, <b>where</b> yer, <b>when</b> zaman, <b>why</b> neden, <b>how</b> nasıl, <b>whose</b> kimin, <b>which</b> hangisi.","<b>How</b> + sıfat/zarf: <i>how old, how far, how often, how long, how much, how many</i>.","<b>Nesne sorusu</b>: soru sözcüğü + yardımcı fiil + özne + V1: <i>Who did you see?</i>","<b>Özne sorusu</b>: cevap öznenin kendisiyse do/does/did kullanılmaz: <i>Who saw you?</i>"],"form":[["Object question","Wh- + do/does/did + subject + V1","What did she say?"],["Subject question","Who/What + verb","Who called you?"]],"ex":[["Who lives next door?","Yanda kim oturuyor?"],["Who do you live with?","Kiminle yaşıyorsun?"],["How far is the station?","İstasyon ne kadar uzakta?"]],"mist":[["Who did call you?","Who called you?"],["What means this word?","What does this word mean?"],["How you go to school?","How do you go to school?"]],"tip":"Cevap cümlenin öznesiyse did gerekmez: Who won? Ada won.","kw":"who, what, where, when, why, how, which, whose","q":[["mc","Who ___ this picture?",["did paint","painted","did painted"],1,"Özne sorusu: did yok."],["mc","What ___ this word mean?",["does","is","do"],0,"Nesne sorusu: does."],["gap","How ___ is it to Bursa? About 100 km.",["far"],"Uzaklık: how far."],["mc","___ of these two jackets is yours?",["What","Who","Which"],2,"Sınırlı seçenek: which."],["gap","___ phone is ringing? Mine or yours?",["Whose"],"İyelik: whose."]]}],["u1","ps",{"id":"havegot","title":"have got & has got","tr":"Sahip olmak: have got","lv":"A1","rules":["<b>have got / has got</b> sahiplik bildirir; <i>I have got a dog = I have a dog</i>.","Olumsuz: <b>haven't got / hasn't got</b>. Soru: <b>Have you got…? Has she got…?</b>","Kısa cevapta got kullanılmaz: <i>Yes, I have. No, she hasn't.</i>","Have got yalnız şimdiki zamandadır; geçmişte <b>had</b> kullanılır."],"form":[["Positive","S + have/has got + noun","He's got a car."],["Negative","S + haven't/hasn't got + noun","I haven't got any money."],["Question","Have/Has + S + got + noun?","Have they got a garden?"]],"ex":[["I've got two sisters.","İki kız kardeşim var."],["She hasn't got a passport.","Pasaportu yok."],["Have you got a minute?","Bir dakikan var mı?"]],"mist":[["Do you have got a pen?","Have you got a pen?"],["She has got not a car.","She hasn't got a car."],["I had got a cold last week.","I had a cold last week."]],"tip":"have got sorusunda do/does kullanma; have sorusunda kullan: Do you have…? = Have you got…?","kw":"have got, has got, haven't got, hasn't got","q":[["mc","My brother ___ a motorbike.",["have got","has got","is got"],1,"he → has got."],["mc","___ your parents got a car?",["Do","Has","Have"],2,"parents çoğul: have."],["gap","I haven't ___ any time today.",["got"],"haven't got."],["mc","Have you got a ticket? — No, I ___.",["haven't","don't","haven't got it"],0,"Kısa cevap: haven't."],["gap","Last year we ___ a small flat. (sahiptik)",["had"],"Geçmişte had."]]}],["u12","amounts",{"id":"agreement","title":"Subject–verb agreement","tr":"Özne-fiil uyumu","lv":"B1","rules":["Fiil öznenin <b>baş ismine</b> uyar, araya giren sözcüklere değil: <i>The <b>box</b> of chocolates <b>is</b> empty.</i>","<b>everyone, somebody, nothing, each, every</b> tekil fiil alır: <i>Everyone <b>is</b> here.</i>","Ders, hastalık, ülke ve kitap adları -s ile bitse de tekildir: <i>Maths <b>is</b> fun. The news <b>is</b> good.</i>","<b>police, people, cattle</b> -s almaz ama çoğuldur: <i>The police <b>are</b> coming.</i>","Süre, uzaklık ve para tek bir miktar sayılır: <i>Ten kilometres <b>is</b> a long way.</i>","<b>as well as, together with, along with</b> ile eklenen kişi fiili değiştirmez: <i>Ada, together with her friends, <b>is</b> waiting.</i>"],"fh":["Özne","Fiil","Örnek"],"form":[["everyone, each, every","tekil","Each room has a balcony."],["maths, physics, news","tekil","Physics is my favourite subject."],["police, people","çoğul","People are kind here."],["A and B","çoğul","Bread and cheese are on the table."],["either/neither A or/nor B","B'ye uyar","Neither Can nor his sisters are ready."],["two hours, five euros","tekil","Two hours is enough."]],"ex":[["The keys on the table are mine.","Masadaki anahtarlar benim."],["One of my friends lives in Canada.","Arkadaşlarımdan biri Kanada'da yaşıyor."],["The news was on every channel.","Haber her kanaldaydı."],["Everybody in the team trains twice a week.","Takımdaki herkes haftada iki kez antrenman yapar."]],"mist":[["One of my friends live in Izmir.","One of my friends lives in Izmir."],["The news are bad.","The news is bad."],["The police is here.","The police are here."],["Everyone know the answer.","Everyone knows the answer."]],"tip":"Türkçede 'herkes biliyor' tekildir; İngilizcede de öyle: Everyone knows.","kw":"everyone, each, one of, news, police, as well as","q":[["mc","One of the windows ___ broken.",["are","is","were"],1,"Baş isim one: tekil."],["mc","The police ___ looking for a white van.",["are","is","has"],0,"police çoğuldur."],["gap","Everybody ___ to be happy. (want)",["wants"],"everybody tekil."],["mc","Ten minutes ___ not long enough.",["are","were","is"],2,"Süre tek miktar sayılır."],["mc","My uncle, as well as my cousins, ___ football.",["play","plays","are playing"],1,"Özne my uncle."],["gap","Physics ___ a difficult subject for me. (be, present)",["is"],"Ders adı tekildir."]]}],["u1","havegot",{"id":"wordorder","title":"Basic word order","tr":"Cümlede söz dizimi","lv":"A2","rules":["Temel sıra: <b>özne + fiil + nesne + yer + zaman</b>: <i>We played football in the park yesterday.</i>","Fiil ile nesnenin arasına başka sözcük girmez: <i>I like <b>this song</b> very much.</i>","Sıklık zarfı ana fiilden önce, <b>be</b> fiilinden sonra gelir: <i>She <b>often</b> reads. She is <b>often</b> late.</i>","Zaman cümlenin başında da olabilir: <i><b>On Sundays</b> we visit my aunt.</i>","İki nesneli fiiller (<i>give, send, show, buy</i>): <b>kişi + şey</b> ya da <b>şey + to/for + kişi</b>: <i>I gave him a book. / I gave a book to him.</i>"],"form":[["Basic","S + V + O + place + time","I saw Ada at school today."],["Adverb of frequency","S + adverb + V","He always wins."],["Two objects","V + person + thing","Send me a message."],["to / for","V + thing + to/for + person","She bought a cake for us."]],"ex":[["My father drinks tea at home every evening.","Babam her akşam evde çay içer."],["They have never seen snow.","Hiç kar görmediler."],["Can you show me your photos?","Bana fotoğraflarını gösterir misin?"],["In winter it gets dark early.","Kışın hava erken kararır."]],"mist":[["I like very much chocolate.","I like chocolate very much."],["She speaks very well English.","She speaks English very well."],["I yesterday went to the cinema.","I went to the cinema yesterday."],["He gave to me a present.","He gave me a present."]],"tip":"Türkçede fiil sondadır; İngilizcede özneden hemen sonra gelir.","kw":"subject, verb, object, place, time","q":[["mc","Choose the correct sentence.",["We at home watched a film.","We watched a film at home.","We watched at home a film."],1,"Fiil + nesne + yer."],["mc","Which sentence is correct?",["She is always happy.","She always is happy.","Always she is happy."],0,"be + sıklık zarfı."],["gap","He gave a flower ___ his mother.",["to"],"Şey + to + kişi."],["mc","My mum bought ___.",["for me a coat","a coat me","me a coat"],2,"Kişi + şey."],["mc","I ___ every morning.",["at home have breakfast","have breakfast at home","breakfast have at home"],1,"Fiil + nesne + yer + zaman."]]}],["u12","tags",{"id":"sodoi","title":"So do I & Neither do I","tr":"Ben de / ben de değil","lv":"A2","rules":["Olumlu cümleye katılmak: <b>So + yardımcı fiil + özne</b>: <i>I like tea. – <b>So do I.</b></i>","Olumsuz cümleye katılmak: <b>Neither / Nor + yardımcı fiil + özne</b>: <i>I can't swim. – <b>Neither can I.</b></i>","Yardımcı fiil ilk cümledekiyle aynıdır; yoksa <b>do / does / did</b> kullanılır: <i>I went home. – So <b>did</b> we.</i>","Günlük dilde: <b>Me too.</b> (olumlu) / <b>Me neither.</b> (olumsuz).","Katılmıyorsan yalnızca özne ve yardımcı fiil söylenir: <i>I like cats. – I <b>don't</b>. / I don't like cats. – I <b>do</b>.</i>"],"form":[["Agree (+)","So + aux + S","So am I."],["Agree (−)","Neither/Nor + aux + S","Neither have I."],["Disagree","S + aux (not)","I'm not. / I am."]],"ex":[["I'm hungry. – So am I.","Acıktım. – Ben de."],["I haven't seen it. – Neither have I.","Onu görmedim. – Ben de görmedim."],["Ada plays the piano, and so does her brother.","Ada piyano çalar, kardeşi de çalar."],["I didn't enjoy the film. – I did!","Filmi beğenmedim. – Ben beğendim!"]],"mist":[["I like pizza. – So I do.","I like pizza. – So do I."],["I can't drive. – So can't I.","I can't drive. – Neither can I."],["She was late. – So did I.","She was late. – So was I."]],"tip":"Türkçede 'ben de' hep aynıdır; İngilizcede cümlenin zamanına bak: So do I / So am I / So did I.","kw":"so, neither, nor, me too, me neither","q":[["mc","I live near the sea. – ___",["So am I.","So do I.","So I do."],1,"Present Simple: do."],["mc","I'm not tired. – ___",["Neither am I.","So am I.","Neither do I."],0,"Olumsuz be: neither am I."],["gap","We watched the match. – So ___ we.",["did"],"Past Simple: did."],["mc","I've got a cold. – ___",["So do I.","So am I.","So have I."],2,"have got: have."],["mc","I don't eat meat. – ___",["Me too.","Me neither.","So don't I."],1,"Olumsuzda me neither."],["gap","My dad can cook, and so ___ my grandfather.",["can"],"can yinelenir."]]}],["u5","superlatives",{"id":"exclaim","title":"Exclamations: What a…! & How…!","tr":"Ünlem cümleleri: Ne …! / Ne kadar …!","lv":"A2","rules":["<b>What a/an + (sıfat) + tekil isim</b>: <i>What a beautiful view!</i>","Çoğul ve sayılamayan isimlerde a/an kullanılmaz: <i>What lovely flowers! What bad weather!</i>","<b>How + sıfat / zarf</b>: <i>How kind! How fast he runs!</i>","Soru değildir; özne ve fiil düz sırada gelir: <i>What a big dog <b>you have</b>!</i>","<b>so</b> ve <b>such</b> da güçlendirir: <i>It's <b>so</b> cute! It's <b>such</b> a cute cat!</i>"],"form":[["Singular noun","What a/an + (adj) + noun!","What an idea!"],["Plural / uncountable","What + (adj) + noun!","What strange people!"],["Adjective / adverb","How + adj/adv (+ S + V)!","How tall she is!"]],"ex":[["What a surprise!","Ne sürpriz!"],["What delicious soup!","Ne lezzetli çorba!"],["How quickly time passes!","Zaman ne çabuk geçiyor!"],["What an interesting story he told us!","Bize ne ilginç bir hikâye anlattı!"]],"mist":[["What beautiful day!","What a beautiful day!"],["How a nice car!","What a nice car!"],["What a lovely weather!","What lovely weather!"],["How tall is she! (ünlem)","How tall she is!"]],"tip":"Arkasında isim varsa What, yalnız sıfat varsa How kullan.","kw":"what a, what an, what, how, so, such","q":[["mc","___ a funny hat!",["How","So","What"],2,"İsim var: what a."],["mc","___ cold it is today!",["What","How","Such"],1,"Yalnız sıfat: how."],["mc","What ___!",["a good news","good news","good new"],1,"news sayılamaz."],["gap","What ___ amazing goal!",["an"],"Ünlü sesi: an."],["mc","How well ___!",["does she sing","sings she","she sings"],2,"Ünlemde düz sıra."]]}]];
function attach(units){for(const [uid,after,t] of BASICS){const u=units.find(x=>x.id===uid);if(!u||u.topics.some(x=>x.id===t.id))continue;const i=u.topics.findIndex(x=>x.id===after);u.topics.splice(i<0?u.topics.length:i+1,0,t);}}
return {attach,topics:T,make:id=>(T[id]||[]).flatMap(tasks)};
});
