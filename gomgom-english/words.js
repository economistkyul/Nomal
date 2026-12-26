/* 말하는 단어장. 낱말|뜻|그림|문장1|뜻1|문장2|뜻2  ([ ] 안이 빈칸. 그림 앞의 ~는 그림만 보고 맞히기 어려운 말) */
const VOCAB_RAW=[
`cat|고양이|🐱|I have a [cat].|나는 [고양이]가 있어.|The [cat] is sleeping.|[고양이]가 자고 있어.
milk|우유|🥛|I drink [milk].|나는 [우유]를 마셔.|The [milk] is cold.|[우유]가 차가워.
ball|공|⚽|Kick the [ball].|[공]을 차.|This is my [ball].|이건 내 [공]이야.
sun|해|☀️|The [sun] is hot.|[해]가 뜨거워.|I see the [sun].|[해]가 보여.
book|책|📖|I read a [book].|나는 [책]을 읽어.|Open your [book].|[책]을 펴.
happy|행복한|😀|I am [happy].|나는 [행복해].|She looks [happy].|그녀는 [행복해] 보여.
big|큰|~🐘|It is a [big] dog.|그건 [큰] 개야.|My house is [big].|우리 집은 [커].
red|빨간|🔴|I like [red] apples.|나는 [빨간] 사과를 좋아해.|The car is [red].|그 차는 [빨간]색이야.
fish|물고기|🐟|The [fish] can swim.|[물고기]는 헤엄칠 수 있어.|I see a big [fish].|큰 [물고기]가 보여.
run|달리다|🏃|I can [run] fast.|나는 빨리 [달릴] 수 있어.|Do not [run] here.|여기서 [뛰지] 마.
eat|먹다|~🍽️|I [eat] rice.|나는 밥을 [먹어].|Let's [eat] together.|같이 [먹자].
water|물|💧|I want some [water].|[물] 좀 마시고 싶어.|The [water] is clean.|[물]이 깨끗해.
tree|나무|🌳|The [tree] is tall.|[나무]가 커.|A bird is in the [tree].|새가 [나무]에 있어.
bird|새|🐦|The [bird] can fly.|[새]는 날 수 있어.|Look at that [bird].|저 [새] 좀 봐.
hand|손|✋|Wash your [hands].|[손]을 씻어.|Hold my [hand].|내 [손]을 잡아.
door|문|🚪|Open the [door].|[문]을 열어.|Who is at the [door]?|[문] 앞에 누구야?
bed|침대|🛏️|I go to [bed] at nine.|나는 아홉 시에 [자러] 가.|The cat is on the [bed].|고양이가 [침대] 위에 있어.
jump|뛰어오르다|~🤸|Frogs can [jump].|개구리는 [뛸] 수 있어.|Let's [jump] high.|높이 [뛰자].
apple|사과|🍎|This [apple] is sweet.|이 [사과]는 달아.|I want an [apple].|나는 [사과]를 원해.
car|자동차|🚗|Dad drives a [car].|아빠는 [차]를 운전해.|The [car] is fast.|그 [차]는 빨라.
hat|모자|🧢|Put on your [hat].|[모자]를 써.|I like your [hat].|네 [모자] 멋지다.
cold|추운|🥶|It is [cold] today.|오늘은 [추워].|My hands are [cold].|내 손이 [차가워].
star|별|⭐|I see a [star].|[별]이 보여.|The [star] is bright.|[별]이 밝아.
frog|개구리|🐸|The [frog] is green.|[개구리]는 초록색이야.|A [frog] is in the water.|[개구리]가 물속에 있어.
sleep|자다|😴|I [sleep] at night.|나는 밤에 [자].|The baby can't [sleep].|아기가 [잠]을 못 자.`,
`brother|형제|~👦|My [brother] is funny.|내 [형제]는 웃겨.|I play with my [brother].|나는 [형제]와 놀아.
school|학교|🏫|I walk to [school].|나는 [학교]에 걸어가.|[School] starts at nine.|[학교]는 아홉 시에 시작해.
friend|친구|🤝|He is my best [friend].|그는 내 가장 친한 [친구]야.|I made a new [friend].|새 [친구]를 사귀었어.
kitchen|부엌|~🍳|Mom is in the [kitchen].|엄마는 [부엌]에 있어.|The [kitchen] smells good.|[부엌]에서 좋은 냄새가 나.
hungry|배고픈|😋|I am very [hungry].|나는 정말 [배고파].|Are you [hungry]?|너 [배고파]?
rainy|비 오는|🌧️|It is a [rainy] day.|[비 오는] 날이야.|I like [rainy] days.|나는 [비 오는] 날이 좋아.
umbrella|우산|☂️|Take your [umbrella].|[우산] 가져가.|My [umbrella] is yellow.|내 [우산]은 노란색이야.
rabbit|토끼|🐰|The [rabbit] has long ears.|[토끼]는 귀가 길어.|A [rabbit] eats carrots.|[토끼]는 당근을 먹어.
draw|그리다|🎨|I can [draw] a dinosaur.|나는 공룡을 [그릴] 수 있어.|Let's [draw] a picture.|그림을 [그리자].
sing|노래하다|🎤|I like to [sing].|나는 [노래하는] 걸 좋아해.|Birds [sing] in the morning.|새들은 아침에 [노래해].
bread|빵|🍞|I want some [bread].|[빵] 좀 먹고 싶어.|This [bread] is soft.|이 [빵]은 부드러워.
clock|시계|⏰|Look at the [clock].|[시계]를 봐.|The [clock] is on the wall.|[시계]가 벽에 있어.
snow|눈|❄️|I love playing in the [snow].|나는 [눈]에서 노는 걸 정말 좋아해.|The [snow] is white.|[눈]은 하얘.
shoes|신발|👟|Where are my [shoes]?|내 [신발] 어디 있어?|These [shoes] are new.|이 [신발]은 새 거야.
tired|피곤한|🥱|I am [tired] now.|나는 지금 [피곤해].|You look [tired].|너 [피곤해] 보여.
help|돕다|~🙋|Can you [help] me?|나 좀 [도와]줄래?|I [help] my mom.|나는 엄마를 [도와].
night|밤|🌙|Good [night], Dad.|아빠, [안녕히 주무세요].|I see stars at [night].|[밤]에는 별이 보여.
banana|바나나|🍌|Monkeys like [bananas].|원숭이는 [바나나]를 좋아해.|This [banana] is yellow.|이 [바나나]는 노래.
teacher|선생님|🧑‍🏫|My [teacher] is kind.|우리 [선생님]은 친절해.|I ask my [teacher].|나는 [선생님]께 여쭤봐.
long|긴|~📏|The snake is very [long].|그 뱀은 아주 [길어].|She has [long] hair.|그녀는 머리가 [길어].
under|아래에|~⬇️|The ball is [under] the bed.|공이 침대 [아래에] 있어.|Look [under] the table.|식탁 [아래를] 봐.
bike|자전거|🚲|I ride my [bike].|나는 [자전거]를 타.|My [bike] is blue.|내 [자전거]는 파란색이야.
noodles|국수|🍜|I eat [noodles] for lunch.|나는 점심으로 [국수]를 먹어.|The [noodles] are too hot.|[국수]가 너무 뜨거워.
wash|씻다|🧼|I [wash] my face.|나는 얼굴을 [씻어].|Let's [wash] the car.|차를 [씻자].
tiger|호랑이|🐯|The [tiger] is strong.|[호랑이]는 힘이 세.|A [tiger] has black stripes.|[호랑이]는 검은 줄무늬가 있어.`,
`weather|날씨|~🌤️|How is the [weather]?|[날씨]가 어때?|The [weather] is nice today.|오늘 [날씨]가 좋아.
breakfast|아침밥|~🍳|I had eggs for [breakfast].|[아침]으로 달걀을 먹었어.|Don't skip [breakfast].|[아침밥]을 거르지 마.
yesterday|어제|~📅|I was sick [yesterday].|나는 [어제] 아팠어.|[Yesterday] was Sunday.|[어제]는 일요일이었어.
library|도서관|📚|I read books at the [library].|나는 [도서관]에서 책을 읽어.|Be quiet in the [library].|[도서관]에서는 조용히 해.
elephant|코끼리|🐘|The [elephant] has a long nose.|[코끼리]는 코가 길어.|I saw a baby [elephant].|나는 아기 [코끼리]를 봤어.
brave|용감한|~🦸|You are so [brave].|너는 정말 [용감해].|The [brave] girl saved the cat.|[용감한] 소녀가 고양이를 구했어.
kitchen knife|부엌칼|🔪|The [kitchen knife] is sharp.|[부엌칼]은 날카로워.|Don't touch the [kitchen knife].|[부엌칼]을 만지지 마.
dinosaur|공룡|🦕|The [dinosaur] was very big.|그 [공룡]은 아주 컸어.|I like [dinosaurs] the most.|나는 [공룡]이 제일 좋아.
hospital|병원|🏥|The doctor works at a [hospital].|의사는 [병원]에서 일해.|She went to the [hospital].|그녀는 [병원]에 갔어.
finish|끝내다|~🏁|I [finished] my homework.|나는 숙제를 [끝냈어].|Let's [finish] this game.|이 게임을 [끝내자].
birthday|생일|🎂|Today is my [birthday].|오늘은 내 [생일]이야.|Happy [birthday] to you.|[생일] 축하해.
mountain|산|⛰️|We climbed the [mountain].|우리는 [산]에 올랐어.|The [mountain] is covered with snow.|[산]이 눈으로 덮여 있어.
different|다른|~🔀|These two are [different].|이 둘은 [달라].|I want a [different] color.|나는 [다른] 색을 원해.
vegetable|채소|🥦|Eat your [vegetables].|[채소]를 먹어.|Carrots are my favorite [vegetable].|당근은 내가 제일 좋아하는 [채소]야.
remember|기억하다|~🧠|I [remember] your name.|나는 네 이름을 [기억해].|Do you [remember] me?|나 [기억]나?
airplane|비행기|✈️|The [airplane] is in the sky.|[비행기]가 하늘에 있어.|We went there by [airplane].|우리는 [비행기]로 거기 갔어.
listen|듣다|👂|[Listen] to me, please.|내 말 좀 [들어] 봐.|I [listen] to music every day.|나는 매일 음악을 [들어].
between|사이에|~↔️|Sit [between] Mom and Dad.|엄마와 아빠 [사이에] 앉아.|The bank is [between] two shops.|은행은 두 가게 [사이에] 있어.
wait|기다리다|~⏳|Please [wait] for me.|나를 [기다려] 줘.|I can't [wait]!|정말 [기대돼]!
winter|겨울|⛄|It snows in [winter].|[겨울]에는 눈이 와.|I like [winter] best.|나는 [겨울]이 제일 좋아.
clean|청소하다|🧹|I [clean] my room.|나는 내 방을 [청소해].|Let's [clean] the table.|식탁을 [닦자].
bridge|다리|🌉|We crossed the [bridge].|우리는 [다리]를 건넜어.|I built a [bridge] with blocks.|나는 블록으로 [다리]를 만들었어.
always|항상|~♾️|I [always] brush my teeth.|나는 [항상] 이를 닦아.|She is [always] kind.|그녀는 [항상] 친절해.
money|돈|💰|I saved my [money].|나는 [돈]을 모았어.|How much [money] do you have?|너 [돈] 얼마나 있어?
butterfly|나비|🦋|A [butterfly] sat on my hand.|[나비]가 내 손에 앉았어.|The [butterfly] has pretty wings.|그 [나비]는 날개가 예뻐.`,
`adventure|모험|~🗺️|Let's go on an [adventure].|[모험]을 떠나자.|It was a great [adventure].|정말 멋진 [모험]이었어.
borrow|빌리다|~🤲|Can I [borrow] your pencil?|연필 좀 [빌려도] 돼?|I [borrowed] a book.|나는 책을 [빌렸어].
dangerous|위험한|⚠️|That road is [dangerous].|그 길은 [위험해].|Sharks can be [dangerous].|상어는 [위험할] 수 있어.
decide|결정하다|~🤔|I can't [decide].|[결정]을 못 하겠어.|We [decided] to stay home.|우리는 집에 있기로 [결정했어].
favorite|가장 좋아하는|~💖|Blue is my [favorite] color.|파란색은 내가 [가장 좋아하는] 색이야.|What is your [favorite] food?|[가장 좋아하는] 음식이 뭐야?
forget|잊다|~💭|Don't [forget] your bag.|가방 [잊지] 마.|I [forgot] my umbrella.|우산을 [깜빡했어].
important|중요한|~❗|Sleep is very [important].|잠은 아주 [중요해].|This is an [important] rule.|이건 [중요한] 규칙이야.
island|섬|🏝️|They live on an [island].|그들은 [섬]에 살아.|The [island] has a tall volcano.|그 [섬]에는 높은 화산이 있어.
invent|발명하다|~💡|I want to [invent] a robot.|나는 로봇을 [발명하고] 싶어.|He [invented] a new game.|그는 새 게임을 [발명했어].
language|언어|~🗣️|English is a [language].|영어는 [언어]야.|She speaks three [languages].|그녀는 세 가지 [언어]를 해.
neighbor|이웃|~🏘️|Our [neighbor] has a dog.|우리 [이웃]은 개를 키워.|Say hello to the [neighbors].|[이웃]에게 인사해.
practice|연습하다|~🎹|I [practice] every day.|나는 매일 [연습해].|You need to [practice] more.|너는 더 [연습해야] 해.
quiet|조용한|🤫|Please be [quiet].|[조용히] 해 주세요.|The forest was [quiet].|숲은 [조용했어].
secret|비밀|~㊙️|This is our [secret] base.|여기는 우리 [비밀] 기지야.|I found a [secret] door.|나는 [비밀] 문을 찾았어.
strange|이상한|~👽|I heard a [strange] sound.|[이상한] 소리를 들었어.|That is a [strange] fish.|저건 [이상한] 물고기야.
surprise|놀라게 하다|🎁|Let's [surprise] Mom.|엄마를 [놀라게] 하자.|I have a [surprise] for you.|너를 위한 [깜짝 선물]이 있어.
travel|여행하다|🧳|I want to [travel] to space.|나는 우주로 [여행하고] 싶어.|We [travel] every summer.|우리는 여름마다 [여행해].
volcano|화산|🌋|The [volcano] is very hot.|[화산]은 아주 뜨거워.|Smoke came out of the [volcano].|[화산]에서 연기가 나왔어.
worry|걱정하다|~😟|Don't [worry] about it.|그건 [걱정하지] 마.|You [worry] too much.|너는 [걱정]이 너무 많아.
strong|힘센|💪|Ants are very [strong].|개미는 아주 [힘이 세].|You need [strong] arms.|[힘센] 팔이 필요해.
explain|설명하다|~👩‍🏫|Can you [explain] the rules?|규칙을 [설명해] 줄래?|She [explained] it well.|그녀는 그걸 잘 [설명했어].
planet|행성|🪐|Earth is our [planet].|지구는 우리의 [행성]이야.|Jupiter is the biggest [planet].|목성은 가장 큰 [행성]이야.
careful|조심하는|~🚸|Be [careful] on the ice.|얼음 위에서 [조심해].|He is a [careful] driver.|그는 [조심스럽게] 운전해.
invite|초대하다|💌|I will [invite] my friends.|나는 친구들을 [초대할] 거야.|They [invited] us to dinner.|그들은 우리를 저녁에 [초대했어].
together|함께|~👫|Let's do it [together].|[함께] 하자.|We built it [together].|우리는 그걸 [함께] 만들었어.`,
`ancient|고대의|🏺|We saw an [ancient] castle.|우리는 [고대의] 성을 봤어.|[Ancient] people made this.|[고대] 사람들이 이걸 만들었어.
although|비록 ~이지만|~🔁|[Although] it rained, we played.|비가 왔[지만] 우리는 놀았어.|I kept going, [although] I was tired.|피곤했[지만] 나는 계속 갔어.
attention|주의|~👀|Pay [attention] to the road.|길에 [주의]를 기울여.|The baby wants [attention].|아기가 [관심]을 원해.
believe|믿다|~🙏|I [believe] you.|나는 너를 [믿어].|I can't [believe] it!|[믿을] 수가 없어!
century|세기|~💯|A [century] is one hundred years.|한 [세기]는 백 년이야.|This tower is a [century] old.|이 탑은 [백 년] 됐어.
collect|모으다|~🧺|I [collect] shiny stones.|나는 반짝이는 돌을 [모아].|He [collects] old coins.|그는 옛날 동전을 [모아].
compare|비교하다|⚖️|Let's [compare] the two pictures.|두 그림을 [비교해] 보자.|Don't [compare] yourself with others.|너를 남과 [비교하지] 마.
curious|궁금해하는|~🧐|Cats are very [curious].|고양이는 [호기심이 많아].|I am [curious] about space.|나는 우주가 [궁금해].
discover|발견하다|🔭|They [discovered] a new planet.|그들은 새 행성을 [발견했어].|I want to [discover] a dinosaur.|나는 공룡을 [발견하고] 싶어.
environment|환경|♻️|We must protect the [environment].|우리는 [환경]을 지켜야 해.|Trees are good for the [environment].|나무는 [환경]에 좋아.
experiment|실험|🧪|We did a science [experiment].|우리는 과학 [실험]을 했어.|The [experiment] was a success.|[실험]은 성공이었어.
famous|유명한|~🌟|She is a [famous] singer.|그녀는 [유명한] 가수야.|This city is [famous] for bread.|이 도시는 빵으로 [유명해].
gravity|중력|~🍎|[Gravity] pulls us down.|[중력]은 우리를 아래로 당겨.|There is less [gravity] on the moon.|달에는 [중력]이 더 약해.
honest|정직한|~😇|Please be [honest] with me.|나에게 [솔직하게] 말해 줘.|An [honest] boy found the money.|[정직한] 소년이 돈을 찾았어.
imagine|상상하다|~💭|[Imagine] you can fly.|네가 날 수 있다고 [상상해] 봐.|I can't [imagine] that.|그건 [상상]이 안 돼.
improve|나아지다|📈|My English will [improve].|내 영어는 [좋아질] 거야.|I want to [improve] my drawing.|나는 그림 실력을 [키우고] 싶어.
journey|여정|~🚶|It was a long [journey].|긴 [여정]이었어.|Their [journey] took ten days.|그들의 [여정]은 열흘이 걸렸어.
measure|재다|📏|Let's [measure] the table.|탁자를 [재] 보자.|Can you [measure] my height?|내 키를 [재] 줄래?
promise|약속하다|🤙|I [promise] to come back.|돌아온다고 [약속할게].|He kept his [promise].|그는 [약속]을 지켰어.
recycle|재활용하다|~♻️|We [recycle] paper and cans.|우리는 종이와 캔을 [재활용해].|Can we [recycle] this bottle?|이 병 [재활용할] 수 있어?
rescue|구조하다|🚒|They [rescued] the cat.|그들은 고양이를 [구했어].|The [rescue] team is coming.|[구조]대가 오고 있어.
solve|풀다|~🧩|I [solved] the puzzle.|나는 퍼즐을 [풀었어].|Let's [solve] this problem.|이 문제를 [풀어] 보자.
temperature|온도|🌡️|The [temperature] is dropping.|[온도]가 떨어지고 있어.|Check the water [temperature].|물 [온도]를 확인해.
usually|보통|~🔄|I [usually] wake up at seven.|나는 [보통] 일곱 시에 일어나.|She [usually] walks home.|그녀는 [보통] 집에 걸어가.
valuable|귀중한|💎|This ring is [valuable].|이 반지는 [귀중해].|Time is more [valuable] than gold.|시간은 금보다 더 [귀중해].`,
`achieve|이루다|🏆|You can [achieve] your goal.|너는 목표를 [이룰] 수 있어.|She [achieved] her dream.|그녀는 꿈을 [이뤘어].
advantage|장점|~👍|Being tall is an [advantage] in basketball.|농구에서는 키가 큰 게 [장점]이야.|What is the [advantage] of this plan?|이 계획의 [장점]은 뭐야?
approach|다가가다|~👣|[Approach] the horse slowly.|말에게 천천히 [다가가].|The storm is [approaching].|폭풍이 [다가오고] 있어.
architect|건축가|📐|The [architect] designed a tower.|[건축가]가 탑을 설계했어.|I want to be an [architect].|나는 [건축가]가 되고 싶어.
balance|균형|🤹|Keep your [balance] on the rope.|줄 위에서 [균형]을 잡아.|I lost my [balance] and fell.|[균형]을 잃고 넘어졌어.
category|종류|~🗂️|Put them in the right [category].|알맞은 [종류]에 넣어.|Whales are in a different [category] from fish.|고래는 물고기와 다른 [종류]야.
complicated|복잡한|~🕸️|This machine is [complicated].|이 기계는 [복잡해].|The rules are too [complicated].|규칙이 너무 [복잡해].
confident|자신 있는|~😎|I feel [confident] today.|나는 오늘 [자신 있어].|Speak in a [confident] voice.|[자신 있는] 목소리로 말해.
convince|설득하다|~💬|I [convinced] my dad to play.|나는 아빠에게 놀자고 [설득했어].|You can't [convince] me.|너는 나를 [설득할] 수 없어.
curiosity|호기심|~❓|[Curiosity] helps us learn.|[호기심]은 배우는 데 도움이 돼.|His [curiosity] never ends.|그의 [호기심]은 끝이 없어.
delay|미루다|~⏰|Snow [delayed] the train.|눈 때문에 기차가 [늦어졌어].|Don't [delay] your homework.|숙제를 [미루지] 마.
efficient|효율적인|~⚡|This is an [efficient] way to study.|이건 [효율적인] 공부 방법이야.|The new engine is more [efficient].|새 엔진이 더 [효율적]이야.
estimate|어림하다|~🔢|Can you [estimate] the distance?|거리를 [어림해] 볼래?|I [estimate] it will take an hour.|한 시간쯤 걸릴 거라고 [어림해].
evidence|증거|🔍|The detective found [evidence].|탐정이 [증거]를 찾았어.|There is no [evidence] for that.|그것에 대한 [증거]는 없어.
extinct|멸종한|🦴|Dinosaurs are [extinct].|공룡은 [멸종했어].|We must save animals before they go [extinct].|동물이 [멸종하기] 전에 구해야 해.
flexible|유연한|~🧘|Gymnasts are very [flexible].|체조 선수는 아주 [유연해].|Our plan is [flexible].|우리 계획은 [바꿀 수 있어].
hesitate|망설이다|~😬|Don't [hesitate] to ask.|[망설이지] 말고 물어봐.|He [hesitated] at the door.|그는 문 앞에서 [망설였어].
independent|독립적인|~🕊️|Cats are [independent] animals.|고양이는 [독립적인] 동물이야.|She became more [independent].|그녀는 더 [독립적]이 되었어.
investigate|조사하다|🕵️|Let's [investigate] the noise.|그 소리를 [조사해] 보자.|The police [investigated] the case.|경찰이 그 사건을 [조사했어].
mysterious|신비한|~🌫️|We found a [mysterious] map.|우리는 [신비한] 지도를 찾았어.|The lake looks [mysterious] at night.|호수는 밤에 [신비로워] 보여.
negotiate|협상하다|~🤝|I [negotiated] a later bedtime.|나는 더 늦게 자기로 [협상했어].|Let's [negotiate] the price.|가격을 [협상해] 보자.
population|인구|~👥|The [population] of Korea is about fifty million.|한국의 [인구]는 약 오천만 명이야.|This town has a small [population].|이 마을은 [인구]가 적어.
predict|예측하다|🔮|Scientists [predict] the weather.|과학자들은 날씨를 [예측해].|I can't [predict] the future.|나는 미래를 [예측할] 수 없어.
responsible|책임감 있는|~🙆|You are very [responsible].|너는 정말 [책임감이 있어].|I am [responsible] for our dog.|나는 우리 개를 [책임지고] 있어.
strategy|전략|♟️|Chess needs a good [strategy].|체스에는 좋은 [전략]이 필요해.|What is your [strategy]?|네 [전략]은 뭐야?`];
const LVNAME=['새싹','꼬마 탐험가','모험가','발명가','과학자','박사님'];
const parseVoc=(r,l)=>{const [w,ko,e,a,ak,b,bk]=r.split('|');return{w,ko,e:e.replace('~',''),pic:e[0]!=='~',l,s:[[a,ak],[b,bk]].filter(x=>x[0])}};
const VOCAB=VOCAB_RAW.flatMap((g,i)=>g.split('\n').map(r=>parseVoc(r,i+1)));
/* 오늘의 표현: 한 틀로 여러 말을 한다 */
const PATTERNS=[
['I want to ~','~하고 싶어','🌠',[['I want to play outside.','밖에서 놀고 싶어.'],['I want to be a scientist.','과학자가 되고 싶어.'],['I want to go home.','집에 가고 싶어.'],['I want to try again.','다시 해 보고 싶어.']]],
['Can I ~?','~해도 돼요?','🙋',[['Can I have some water?','물 좀 마셔도 돼요?'],['Can I sit here?','여기 앉아도 돼요?'],['Can I go first?','제가 먼저 해도 돼요?'],['Can I use your pencil?','연필 좀 써도 돼요?']]],
["Let's ~",'~하자','🚀',[["Let's play together.",'같이 놀자.'],["Let's go to the park.",'공원에 가자.'],["Let's build a tower.",'탑을 쌓자.'],["Let's eat ice cream.",'아이스크림 먹자.']]],
['I have to ~','~해야 해','📝',[['I have to go now.','이제 가야 해.'],['I have to brush my teeth.','이를 닦아야 해.'],['I have to finish my homework.','숙제를 끝내야 해.'],['I have to wake up early.','일찍 일어나야 해.']]],
["Don't ~",'~하지 마','✋',[["Don't touch it.",'그거 만지지 마.'],["Don't give up.",'포기하지 마.'],["Don't worry about me.",'내 걱정은 하지 마.'],["Don't tell anyone.",'아무에게도 말하지 마.']]],
["I'm good at ~",'나는 ~을 잘해','🏅',[["I'm good at drawing.",'나는 그림을 잘 그려.'],["I'm good at math.",'나는 수학을 잘해.'],["I'm good at building blocks.",'나는 블록을 잘 쌓아.'],["I'm good at running.",'나는 달리기를 잘해.']]],
['There is ~','~가 있어','👀',[['There is a bug on your hat.','네 모자에 벌레가 있어.'],['There is some milk in the cup.','컵에 우유가 있어.'],['There is a park near my house.','우리 집 근처에 공원이 있어.'],['There is no time.','시간이 없어.']]],
['I think ~','내 생각엔 ~','💡',[['I think you are right.','네 말이 맞는 것 같아.'],['I think it is too big.','너무 큰 것 같아.'],['I think it will rain.','비가 올 것 같아.'],['I think dinosaurs are cool.','공룡은 멋진 것 같아.']]],
['How about ~?','~는 어때?','🎈',[['How about this one?','이건 어때?'],['How about going to the zoo?','동물원에 가는 건 어때?'],['How about pizza for dinner?','저녁으로 피자 어때?'],['How about tomorrow?','내일은 어때?']]],
["I'm going to ~",'~할 거야','🗓️',[["I'm going to make a robot.",'로봇을 만들 거야.'],["I'm going to visit my grandma.",'할머니 댁에 갈 거야.'],["I'm going to read this book.",'이 책을 읽을 거야.'],["I'm going to win this time.",'이번엔 이길 거야.']]],
['It looks ~','~해 보여','🔎',[['It looks delicious.','맛있어 보여.'],['It looks dangerous.','위험해 보여.'],['It looks like a dragon.','용처럼 보여.'],['It looks very old.','아주 오래돼 보여.']]],
['Have you ever ~?','~해 본 적 있어?','🧭',[['Have you ever seen a whale?','고래 본 적 있어?'],['Have you ever been to Jeju?','제주도에 가 본 적 있어?'],['Have you ever ridden a horse?','말 타 본 적 있어?'],['Have you ever made a kite?','연 만들어 본 적 있어?']]],
].map(([p,ko,e,s],i)=>({id:'p'+i,p,ko,e,s}));
/* 문법 고르기: [맞는 말|틀린 말…] */
const GRAMMAR=[
['나는 am, 너는 are, 그는 is','🧍',"I에는 am, you에는 are, he·she·it에는 is를 써요.",[['I [am|is|are] seven.','나는 일곱 살이야.'],['She [is|am|are] my sister.','그녀는 내 자매야.'],['You [are|is|am] funny.','너는 웃겨.'],['It [is|are|am] a robot.','그건 로봇이야.']]],
['여러 개면 s','🍎🍎',"두 개가 넘으면 이름 끝에 s를 붙여요.",[['I have two [dogs|dog].','나는 개가 두 마리 있어.'],['I see three [cars|car].','차 세 대가 보여.'],['This is an [apple|apples].','이건 사과 한 개야.'],['I like [cookies|cookie].','나는 쿠키를 좋아해.']]],
['a와 an','🍊',"a, e, i, o, u 소리로 시작하는 말 앞에는 an을 써요.",[['I want [an|a] orange.','오렌지를 원해.'],['It is [a|an] banana.','그건 바나나야.'],['She has [an|a] umbrella.','그녀는 우산이 있어.'],['He is [a|an] doctor.','그는 의사야.']]],
['그가 하면 s','🏃',"he·she·it이 하는 일에는 동작 말 끝에 s를 붙여요.",[['He [plays|play] soccer.','그는 축구를 해.'],['She [likes|like] cats.','그녀는 고양이를 좋아해.'],['They [run|runs] fast.','그들은 빨리 달려.'],['My dad [cooks|cook] well.','우리 아빠는 요리를 잘해.']]],
['지금 하는 중 ing','⏳',"지금 하고 있는 일은 am·is·are 다음에 ~ing를 써요.",[['I am [eating|eat] lunch.','나는 점심을 먹는 중이야.'],['The baby is [sleeping|sleeps].','아기가 자고 있어.'],['We are [playing|played].','우리는 놀고 있어.'],['It is [raining|rain].','비가 오고 있어.']]],
['지나간 일은 ed','⏮️',"어제처럼 지나간 일은 보통 ed를 붙여요. go는 went처럼 모양이 바뀌는 말도 있어요.",[['I [played|play] yesterday.','나는 어제 놀았어.'],['We [went|go] to the zoo yesterday.','우리는 어제 동물원에 갔어.'],['She [ate|eats] pizza last night.','그녀는 어젯밤에 피자를 먹었어.'],['He [watched|watches] a movie yesterday.','그는 어제 영화를 봤어.']]],
['can 다음에는 그대로','💪',"can 다음에는 동작 말을 원래 모양 그대로 써요.",[['I can [swim|swims|swimming].','나는 수영할 수 있어.'],['She can [draw|draws|drew].','그녀는 그림을 그릴 수 있어.'],['Can you [help|helps|helped] me?','나 좀 도와줄래?'],["He can't [fly|flies|flying].",'그는 날 수 없어.']]],
['in, on, under','📦',"안은 in, 위는 on, 아래는 under예요.",[['The cat is [in|on] the box.','고양이가 상자 안에 있어.'],['The book is [on|in] the table.','책이 탁자 위에 있어.'],['The ball is [under|on] the bed.','공이 침대 아래에 있어.'],['The picture is [on|under] the wall.','그림이 벽에 걸려 있어.']]],
['더 큰 bigger','🐘',"둘을 비교할 때는 끝에 er을 붙이고 than을 써요.",[['An elephant is [bigger|big] than a dog.','코끼리는 개보다 커.'],['I am [taller|tall] than you.','나는 너보다 키가 커.'],['This is [faster|fast] than a car.','이건 차보다 빨라.'],['Today is [colder|cold] than yesterday.','오늘은 어제보다 추워.']]],
['물어볼 때 do와 does','❓',"물어볼 때 I·you·they에는 do, he·she·it에는 does를 써요.",[['[Do|Does] you like bugs?','너 벌레 좋아해?'],['[Does|Do] he have a bike?','그는 자전거가 있어?'],['What [do|does] they want?','그들은 뭘 원해?'],['Where [does|do] she live?','그녀는 어디 살아?']]],
].map(([t,e,tip,q],i)=>({id:'g'+i,t,e,tip,q}));
/* 꾸미기. y는 친구마다 머리 위치에 맞춘 이동값(베니·미미·렉스·루나) */
const ITEMS=[
{id:'party',n:'고깔모자',c:20,at:'top',v:'<path d="M200-34L248 62H152Z" fill="#f04a3e"/><path d="M200-34L248 62H214Z" fill="#c9352a"/><circle cx="188" cy="20" r="7" fill="#ffcf33"/><circle cx="208" cy="42" r="7" fill="#7fd0ff"/><circle cx="174" cy="48" r="6" fill="#fff"/><circle cx="200" cy="-34" r="14" fill="#ffcf33"/>'},
{id:'bow',n:'리본',c:20,at:'top',v:'<g transform="translate(262 48) rotate(18)"><path d="M0 0L-46-28V28ZM0 0L46-28V28Z" fill="#ff7aa8"/><path d="M0 0L46-28V28Z" fill="#e85a8c"/><circle r="13" fill="#ffb3cc"/></g>'},
{id:'flower',n:'꽃',c:30,at:'top',v:'<g transform="translate(132 56)"><g fill="#fff"><circle cy="-20" r="15"/><circle cx="19" cy="-6" r="15"/><circle cx="12" cy="16" r="15"/><circle cx="-12" cy="16" r="15"/><circle cx="-19" cy="-6" r="15"/></g><circle r="12" fill="#ffcf33"/></g>'},
{id:'shades',n:'선글라스',c:40,at:'eye',v:'<path d="M94-22H184Q188 28 142 30T94-22ZM216-22H306Q304 28 258 30T216-22Z" fill="#1d2452"/><path d="M180-16H220" stroke="#1d2452" stroke-width="10"/><path d="M108-12L132-12L116 10ZM230-12L254-12L238 10Z" fill="#fff" opacity=".35"/>'},
{id:'phones',n:'헤드폰',c:50,at:'eye',v:'<path d="M58 6C52-170 348-170 342 6" fill="none" stroke="#2f6fe0" stroke-width="17"/><rect x="34" y="-22" width="44" height="76" rx="20" fill="#1c4fae"/><rect x="322" y="-22" width="44" height="76" rx="20" fill="#1c4fae"/>'},
{id:'wizard',n:'마법사 모자',c:70,at:'top',v:'<path d="M232-58Q176-30 146 54H258Q250 0 232-58Z" fill="#5a4bb0"/><path d="M232-58Q236 0 224 54H258Q250 0 232-58Z" fill="#443694"/><ellipse cx="202" cy="56" rx="98" ry="17" fill="#6b5cc4"/><path d="M196 4l6 13 14 1-11 9 4 14-13-8-12 8 3-14-10-9 14-1z" fill="#ffcf33"/>'},
{id:'crown',n:'왕관',c:100,at:'top',v:'<path d="M134 60L122-14L164 20L200-32L236 20L278-14L266 60Z" fill="#ffcf33"/><path d="M200-32L236 20L278-14L266 60H214Z" fill="#eeb010"/><circle cx="200" cy="34" r="10" fill="#f04a3e"/><circle cx="160" cy="40" r="7" fill="#4aa8e0"/><circle cx="240" cy="40" r="7" fill="#4aa8e0"/>'},
{id:'halo',n:'별 고리',c:150,at:'top',v:'<ellipse cx="200" cy="0" rx="104" ry="22" fill="none" stroke="#ffcf33" stroke-width="11"/><g fill="#ffe680">'+[[100,2],[150,-20],[200,24],[250,-20],[300,2]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(1.1)" d="M0-16l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"/>`).join('')+'</g>'}];
const FIT={benny:{top:32,eye:196},mimi:{top:26,eye:234},rex:{top:36,eye:176},luna:{top:66,eye:232}};
/* 어른 단계(7, 8) */
const ADULT_RAW=[
`appreciate|고맙게 여기다|~🙏|I really [appreciate] your help.|도와주셔서 정말 [감사해요].|We [appreciate] your patience.|기다려 주셔서 [감사합니다].
available|시간이 되는|~📆|Are you [available] tomorrow afternoon?|내일 오후에 [시간 되세요]?|The report is [available] online.|보고서는 온라인에서 [볼 수 있어요].
clarify|분명히 하다|~🔦|Could you [clarify] that point?|그 부분을 [명확히 설명해] 주시겠어요?|Let me [clarify] what I meant.|제 말뜻을 [분명히 할게요].
commute|통근하다|🚇|I [commute] by train.|저는 기차로 [통근해요].|My [commute] takes an hour.|제 [출퇴근]은 한 시간 걸려요.
concern|걱정|~😟|I have one [concern] about the budget.|예산에 대해 [걱정]이 하나 있어요.|Thank you for raising your [concerns].|[우려]를 말씀해 주셔서 감사합니다.
deadline|마감|~⏰|The [deadline] is this Friday.|[마감]은 이번 주 금요일이에요.|Can we extend the [deadline]?|[마감]을 늦출 수 있을까요?
exhausted|녹초가 된|~🥱|I was [exhausted] after work.|퇴근하고 [녹초가 됐어요].|You look [exhausted].|[많이 지쳐] 보여요.
figure out|알아내다|~🧩|We need to [figure out] the cause.|원인을 [알아내야] 해요.|I can't [figure out] this app.|이 앱을 [이해를 못 하겠어요].
follow up|후속 연락을 하다|~📨|I'll [follow up] by email.|이메일로 [다시 연락드릴게요].|Did you [follow up] with the client?|고객에게 [후속 연락]을 했나요?
get along|사이좋게 지내다|~🤝|I [get along] with my coworkers.|저는 동료들과 [잘 지내요].|Do your kids [get along]?|아이들은 서로 [잘 지내나요]?
look forward to|기대하다|~🌅|I [look forward to] meeting you.|만나 뵙기를 [기대합니다].|My son [looks forward to] weekends.|아들은 주말을 [손꼽아 기다려요].
prefer|더 좋아하다|~⚖️|I [prefer] coffee to tea.|저는 차보다 커피를 [더 좋아해요].|Which seat do you [prefer]?|어느 자리가 [더 좋으세요]?
postpone|연기하다|~📅|Let's [postpone] the meeting.|회의를 [미룹시다].|The trip was [postponed].|여행이 [연기됐어요].
priority|우선순위|~🔝|Safety is our top [priority].|안전이 최[우선]이에요.|We should set our [priorities].|[우선순위]를 정해야 해요.
recommend|추천하다|~👍|What do you [recommend]?|뭘 [추천하세요]?|I highly [recommend] this book.|이 책을 강력히 [추천해요].
reservation|예약|🛎️|I have a [reservation] for two.|두 명 [예약]했어요.|I'd like to change my [reservation].|[예약]을 바꾸고 싶어요.
run into|우연히 만나다|~👋|I [ran into] an old friend.|옛 친구를 [우연히 만났어요].|We may [run into] problems.|문제에 [부딪힐] 수도 있어요.
schedule|일정|🗓️|My [schedule] is full today.|오늘 [일정]이 꽉 찼어요.|Let me check my [schedule].|제 [일정]을 확인해 볼게요.
suggest|제안하다|~💡|I [suggest] we take a break.|잠깐 쉬는 걸 [제안해요].|What do you [suggest]?|어떻게 하면 [좋을까요]?
turn down|거절하다|~🙅|She [turned down] the offer.|그녀는 제안을 [거절했어요].|Please [turn down] the volume.|소리 좀 [줄여] 주세요.
used to|~하곤 했다|~🕰️|I [used to] live in Seoul.|저는 서울에 [살았었어요].|He [used to] play the guitar.|그는 기타를 [치곤 했어요].
convenient|편리한|~🏪|Is ten o'clock [convenient] for you?|열 시가 [편하신가요]?|The subway is very [convenient].|지하철은 아주 [편리해요].
apologize|사과하다|~🙇|I [apologize] for being late.|늦어서 [죄송합니다].|You should [apologize] to her.|그녀에게 [사과해야] 해요.
afford|~할 여유가 있다|~💳|I can't [afford] a new car.|새 차를 [살 여유가] 없어요.|We can't [afford] to wait.|기다릴 [여유가] 없어요.
end up|결국 ~하게 되다|~🔚|We [ended up] staying home.|우리는 [결국] 집에 있게 됐어요.|You will [end up] late.|[결국] 늦게 될 거예요.`,
`accommodate|맞춰 주다|~🏨|We can [accommodate] your request.|요청을 [맞춰 드릴] 수 있어요.|The room [accommodates] fifty people.|그 방은 오십 명을 [수용해요].
allocate|배분하다|~📊|We [allocated] more funds to schools.|학교에 예산을 더 [배분했어요].|Please [allocate] enough time.|시간을 충분히 [배정해] 주세요.
ambiguous|모호한|~🌫️|The wording is [ambiguous].|표현이 [모호해요].|He gave an [ambiguous] answer.|그는 [애매한] 답을 했어요.
come up with|생각해 내다|~💡|She [came up with] a great idea.|그녀가 좋은 생각을 [떠올렸어요].|We need to [come up with] a plan.|계획을 [생각해 내야] 해요.
compromise|타협|~🤝|We reached a [compromise].|우리는 [타협]에 이르렀어요.|Marriage requires [compromise].|결혼에는 [양보]가 필요해요.
consensus|합의|~🗳️|There is no [consensus] yet.|아직 [합의]가 없어요.|We finally built a [consensus].|마침내 [합의]를 이뤘어요.
consequence|결과|~➡️|Every choice has [consequences].|모든 선택에는 [결과]가 따라요.|He accepted the [consequences].|그는 [결과]를 받아들였어요.
controversial|논란이 많은|~🔥|It is a [controversial] policy.|그건 [논란이 많은] 정책이에요.|The movie was [controversial].|그 영화는 [논란이 됐어요].
elaborate|자세히 말하다|~🗣️|Could you [elaborate] on that?|그것에 대해 [더 자세히 말씀해] 주시겠어요?|She refused to [elaborate].|그녀는 [자세히 말하기]를 거부했어요.
emphasize|강조하다|~❗|I want to [emphasize] this point.|이 점을 [강조하고] 싶어요.|The report [emphasizes] safety.|보고서는 안전을 [강조해요].
feasible|실현 가능한|~✅|Is this plan [feasible]?|이 계획은 [실현 가능한가요]?|A cheaper option is not [feasible].|더 싼 방법은 [가능하지] 않아요.
implement|시행하다|~⚙️|We will [implement] the plan in March.|삼월에 계획을 [시행할] 거예요.|The policy was [implemented] last year.|그 정책은 작년에 [시행됐어요].
inevitable|피할 수 없는|~🌊|Change is [inevitable].|변화는 [피할 수 없어요].|A delay seems [inevitable].|지연은 [불가피해] 보여요.
in charge of|~을 맡고 있는|~🧑‍💼|She is [in charge of] the project.|그녀가 그 사업을 [맡고 있어요].|Who is [in charge of] this?|이건 누가 [담당하나요]?
keep up with|뒤처지지 않다|~🏃|I can't [keep up with] the news.|뉴스를 [따라잡을] 수가 없어요.|He [keeps up with] his son.|그는 아들에게 [뒤처지지 않아요].
overwhelming|벅찬|~🌪️|The workload is [overwhelming].|업무량이 [감당하기 벅차요].|We received [overwhelming] support.|우리는 [압도적인] 지지를 받았어요.
perspective|관점|~🔭|Try to see it from her [perspective].|그녀의 [관점]에서 보려고 해 보세요.|Travel gives you a new [perspective].|여행은 새로운 [시각]을 줘요.
reluctant|내키지 않는|~😕|He was [reluctant] to answer.|그는 대답하기를 [꺼렸어요].|I am [reluctant] to agree.|선뜻 동의하기가 [내키지 않아요].
sustainable|지속 가능한|~🌱|We need [sustainable] growth.|우리는 [지속 가능한] 성장이 필요해요.|Is this pace [sustainable]?|이 속도를 [계속 유지할 수 있나요]?
take for granted|당연하게 여기다|~🎁|Don't [take] it [for granted].|그걸 [당연하게 여기지] 마세요.|We [take for granted] clean water.|우리는 깨끗한 물을 [당연하게 여겨요].
thorough|철저한|~🔍|She did a [thorough] review.|그녀는 [꼼꼼한] 검토를 했어요.|We need a more [thorough] check.|더 [철저한] 점검이 필요해요.
trade-off|맞바꿈|~⚖️|There is a [trade-off] between cost and quality.|비용과 품질은 [하나를 얻으면 하나를 잃어요].|Every policy has a [trade-off].|모든 정책에는 [상충 관계]가 있어요.
transparent|투명한|~🪟|The process must be [transparent].|절차는 [투명해야] 해요.|Let me be [transparent] with you.|[솔직하게] 말씀드릴게요.
turn out|~로 드러나다|~🎬|It [turned out] to be true.|사실로 [드러났어요].|Everything will [turn out] fine.|다 잘 [될] 거예요.
unprecedented|전례 없는|~📈|This is an [unprecedented] situation.|이건 [전례 없는] 상황이에요.|Growth reached an [unprecedented] level.|성장이 [유례없는] 수준에 이르렀어요.`];
ADULT_RAW[1]=ADULT_RAW[1].replace("Don't [take] it [for granted].|그걸 [당연하게 여기지] 마세요.","Never [take for granted] your health.|건강을 [당연하게 여기지] 마세요.");
VOCAB.push(...ADULT_RAW.flatMap((g,i)=>g.split('\n').map(r=>parseVoc(r,i+7))));LVNAME.push('대화의 달인','마스터');
const ADULT_PATTERNS=[
["I was wondering if ~",'~해 주실 수 있을까요','🙏',[['I was wondering if you could help me.','도와주실 수 있을까 해서요.'],['I was wondering if we could meet tomorrow.','내일 만날 수 있을까 해서요.'],['I was wondering if you had a minute.','잠깐 시간 되시나 해서요.'],['I was wondering if this seat is taken.','이 자리 주인 있나 해서요.']]],
['Would you mind ~?','~해 주시겠어요?','🚪',[['Would you mind opening the window?','창문 좀 열어 주시겠어요?'],['Would you mind waiting a moment?','잠시 기다려 주시겠어요?'],['Would you mind repeating that?','다시 말씀해 주시겠어요?'],['Would you mind if I sat here?','여기 앉아도 괜찮을까요?']]],
['I ended up ~','결국 ~했어요','🔚',[['I ended up working late.','결국 야근했어요.'],['I ended up buying two.','결국 두 개 샀어요.'],['I ended up falling asleep.','결국 잠들어 버렸어요.'],['I ended up changing my mind.','결국 마음을 바꿨어요.']]],
["It depends on ~",'~에 달려 있어요','⚖️',[['It depends on the weather.','날씨에 달려 있어요.'],['It depends on the price.','가격에 달려 있어요.'],['It depends on how you look at it.','보기 나름이에요.'],['It depends on who you ask.','누구에게 묻느냐에 달렸어요.']]],
["I'm not sure if ~",'~인지 모르겠어요','🤔',[["I'm not sure if I can make it.",'갈 수 있을지 모르겠어요.'],["I'm not sure if that's correct.",'그게 맞는지 모르겠어요.'],["I'm not sure if he knows.",'그가 아는지 모르겠어요.'],["I'm not sure if it's worth it.",'그럴 가치가 있는지 모르겠어요.']]],
['As far as I know ~','제가 알기로는 ~','📚',[['As far as I know, it is free.','제가 알기로는 무료예요.'],['As far as I know, he is on vacation.','제가 알기로는 그는 휴가 중이에요.'],['As far as I know, nothing has changed.','제가 알기로는 바뀐 게 없어요.'],['As far as I know, the store is open.','제가 알기로는 가게가 열려 있어요.']]],
['I should have ~','~했어야 했는데','😅',[['I should have called you.','전화했어야 했는데요.'],['I should have left earlier.','더 일찍 나왔어야 했어요.'],['I should have known better.','그러지 말았어야 했어요.'],['I should have brought an umbrella.','우산을 가져왔어야 했어요.']]],
["What I'm trying to say is ~",'제 말은 ~라는 거예요','💬',[["What I'm trying to say is we need more time.",'제 말은 시간이 더 필요하다는 거예요.'],["What I'm trying to say is it's risky.",'제 말은 위험하다는 거예요.'],["What I'm trying to say is I agree.",'제 말은 동의한다는 거예요.'],["What I'm trying to say is thank you.",'제 말은 고맙다는 거예요.']]],
].map(([p,ko,e,s],i)=>({id:'a'+i,p,ko,e,s}));
/* 말로 잡는 몬스터 24마리 */
const MNAME='뿌뿌,몽글이,삐죽이,젤리콩,꼬물이,또롱이,번쩍이,구르미,통통이,뾰로롱,말랑이,쿵쿵이,방울이,우르릉,초롱이,까꿍이,보들이,휘리릭,딸꾹이,반짝콩,둥둥이,으쌰쌰,솜뭉치,왕왕이'.split(',');
const MCOL=[['#ff7f6e','#d95444'],['#5bc8af','#349880'],['#7aa7ff','#4b78d6'],['#ffc23d','#d99512'],['#b58bf0','#8a5dcb'],['#ff93bd','#d9648f']];
function monSVG(i,cls='mon'){const [c,d]=MCOL[i%6],k=(i/6|0)%4,n=1+i%3,
  body=['M100 30C160 30 178 90 174 134C170 180 140 186 100 186S30 180 26 134C22 90 40 30 100 30Z','M100 34Q124 6 134 44Q178 38 160 80Q196 108 162 130Q172 186 100 186Q28 186 38 130Q4 108 40 80Q22 38 66 44Q76 6 100 34Z','M34 186V96C34 50 62 28 100 28S166 50 166 96V186L144 168L122 186L100 168L78 186L56 168Z','M100 22L178 150Q190 186 150 186H50Q10 186 22 150Z'][k],
  horn=['','<path d="M62 48L46 6L88 34ZM138 48L154 6L112 34Z" fill="#fff3cf"/>','<path d="M100 34V4" stroke="'+d+'" stroke-width="7"/><circle cx="100" cy="4" r="11" fill="#ffcf33"/>','<path d="M70 38L62 4L88 28L100-4L112 28L138 4L130 38Z" fill="'+d+'"/>'][(i+k)%4],
  ex=n===1?[100]:n===2?[72,128]:[62,100,138];
  return `<svg class="${cls}" viewBox="0 -8 200 204" role="img" aria-label="${MNAME[i]}">${horn}<path d="${body}" fill="${c}"/><clipPath id="mc${i}"><path d="${body}"/></clipPath><path clip-path="url(#mc${i})" d="M136 0Q200 90 130 200H220V0Z" fill="${d}" opacity=".6"/>${ex.map(x=>`<circle cx="${x}" cy="92" r="${n===1?26:18}" fill="#fff"/><circle cx="${x+2}" cy="95" r="${n===1?13:9}" fill="#23181a"/><circle cx="${x-2}" cy="90" r="4" fill="#fff"/>`).join('')}<path d="M70 134Q100 164 130 134Q124 168 100 168T70 134Z" fill="#5c1a28"/><path d="M82 142l7 12 7-9zM106 145l7 10 7-13z" fill="#fff"/></svg>`}
