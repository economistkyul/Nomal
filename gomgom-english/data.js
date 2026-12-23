/* 회화 내용.
   낱말: '키|그림|뜻|다르게 들릴 수 있는 말(쉼표)|복수형'. 문장 속 {x}=낱말, {a}=a/an 붙임, {s}=복수형
   대화 한 번(turn):
     q 질문, ko 뜻, e 못 알아들었을 때 더 쉬운 질문
     s 낱말 묶음 | 'yn' 예/아니오 | 'any' 자유 답 | 'ask' 아이가 묻기
     m 본보기 문장, r 대답을 듣고 하는 말, save 기억할 것, why 3단계에서 이어 묻는 질문 */
const WORDS_RAW={
feel:`happy|😀|행복한;good|🙂|좋은|fine,great,okay,ok;hungry|😋|배고픈|angry bird;sleepy|😴|졸린|sleep,sleeping;tired|🥱|피곤한|tire;excited|🤩|신난|exciting;sad|😢|슬픈|set,said;angry|😠|화난`,
num:`five|5️⃣|다섯|5;six|6️⃣|여섯|6,sick;seven|7️⃣|일곱|7;eight|8️⃣|여덟|8,ate;nine|9️⃣|아홉|9;ten|🔟|열|10`,
few:`one|1️⃣|하나|1,won;two|2️⃣|둘|2,to,too;three|3️⃣|셋|3,tree,free;four|4️⃣|넷|4,for;five|5️⃣|다섯|5;ten|🔟|열|10;one hundred|💯|백|100,hundred`,
color:`red|🔴|빨간색|read,led;blue|🔵|파란색|blew;green|🟢|초록색|grin;yellow|🟡|노란색;purple|🟣|보라색;orange|🟠|주황색;black|⚫|검은색|block;white|⚪|흰색|wide;pink|🌸|분홍색|ping;gold|🏅|금색|golden`,
animal:`dog|🐶|강아지|dock,doc,puppy;cat|🐱|고양이|cut,kitty;lion|🦁|사자|line;rabbit|🐰|토끼|bunny,lab it;tiger|🐯|호랑이;elephant|🐘|코끼리;dinosaur|🦕|공룡|dino,t-rex;shark|🦈|상어|shock;penguin|🐧|펭귄;monkey|🐵|원숭이;bear|🐻|곰|bare,beer;fox|🦊|여우|box||foxes`,
fruit:`apple|🍎|사과|apples;banana|🍌|바나나;strawberry|🍓|딸기|||strawberries;grape|🍇|포도|grapes;watermelon|🍉|수박;orange|🍊|오렌지;peach|🍑|복숭아|||peaches;mango|🥭|망고|||mangoes`,
toy:`robot|🤖|로봇|robert;block|🧱|블록|lego,legos,black;car|🚗|자동차|cars;teddy bear|🧸|곰 인형|teddy;ball|⚽|공|bowl;puzzle|🧩|퍼즐;game|🎮|게임;kite|🪁|연`,
family:`dad|👨|아빠|daddy,father,that;mom|👩|엄마|mommy,mother,mum;brother|👦|형제|brothers;sister|👧|자매|sisters;grandma|👵|할머니|grandmother;grandpa|👴|할아버지|grandfather;baby|👶|아기|||babies`,
play:`play games|🎮|게임하기|game,games;read books|📚|책 읽기|read,book,books,red book;play soccer|⚽|축구하기|soccer,football;build blocks|🧱|블록 만들기|block,blocks,lego,build;cook|🍳|요리하기|cooking,look;swim|🏊|수영하기|swimming,swing;ride a bike|🚲|자전거 타기|bike,bicycle,ride;draw|🎨|그림 그리기|drawing,picture`,
breakfast:`rice|🍚|밥|lice,race;eggs|🍳|달걀|egg;bread|🍞|빵|toast,bled;milk|🥛|우유;soup|🍲|국|soap,super;cereal|🥣|시리얼|serial;apples|🍎|사과|apple;yogurt|🍶|요구르트`,
topping:`cheese|🧀|치즈|she's,chees;mushrooms|🍄|버섯|mushroom;corn|🌽|옥수수|con,cone;tomatoes|🍅|토마토|tomato;chicken|🍗|치킨|kitchen;pineapple|🍍|파인애플|pine apple;olives|🫒|올리브|olive;shrimp|🍤|새우`,
size:`big|🐘|큰|pig,large,beg;small|🐭|작은|little,smile;medium|🐕|중간`,
food:`pizza|🍕|피자|pete's a;a hamburger|🍔|햄버거|hamburger,burger;noodles|🍜|국수|noodle,ramen;chicken|🍗|치킨|kitchen;steak|🥩|스테이크|stake;sushi|🍣|초밥;salad|🥗|샐러드;fries|🍟|감자튀김|french fries,prize,fry`,
drink:`water|💧|물|what are;juice|🧃|주스|use;milk|🥛|우유;lemonade|🍋|레모네이드|lemon;hot chocolate|☕|핫초코|chocolate`,
dessert:`ice cream|🍦|아이스크림|cream,i scream;cake|🍰|케이크|cakes,kick;cookie|🍪|쿠키|cookies;chocolate|🍫|초콜릿;donut|🍩|도넛|doughnut,donuts`,
place:`in the cave|🕳️|동굴 안에|cave,gave;under the tree|🌳|나무 아래에|tree,under,three;on the rock|🪨|바위 위에|rock,lock,on the;in the water|🌊|물속에|water;behind the bush|🌿|덤불 뒤에|bush,behind,push`,
weather:`sunny|☀️|맑은|sun,funny,sony;rainy|🌧️|비 오는|rain,raining;cloudy|☁️|흐린|cloud,crowdy;snowy|❄️|눈 오는|snow,snowing;windy|💨|바람 부는|wind,window;cold|🥶|추운|code,called;hot|🥵|더운|hat`,
clothes:`hat|🧢|모자|hot,cap;coat|🧥|코트|jacket,court;boots|🥾|장화|boot,shoes;gloves|🧤|장갑|glove,love;sunglasses|🕶️|선글라스|glasses;scarf|🧣|목도리|scuff`,
bring:`sandwich|🥪|샌드위치|sandwiches;water|💧|물;camera|📷|카메라;map|🗺️|지도|mab,mop;flashlight|🔦|손전등|flash,light;umbrella|☂️|우산`,
planet:`the moon|🌙|달|moon,mood;Mars|🔴|화성|the mars,mask,must,mars';Saturn|🪐|토성|the saturn;the sun|☀️|태양|sun,son;Jupiter|🟠|목성;Earth|🌍|지구|us,the earth`,
trait:`fast|💨|빠른|first,pest;strong|💪|힘센|wrong,long;funny|😂|웃긴|fun,sunny;kind|💗|친절한|kinds,nice;smart|🧠|똑똑한|smarts;brave|🦸|용감한|blade;scary|👻|무서운|scared`,
see:`stars|⭐|별|star,start;the moon|🌙|달|moon;earth|🌍|지구;a rocket|🚀|로켓|rocket,locket;an alien|👽|외계인|alien,aliens;planets|🪐|행성|planet,plants`,
subject:`math|➕|수학|mass,met,maths,numbers;art|🎨|미술|heart,arts,drawing;music|🎵|음악;science|🔬|과학|signs;P.E.|🏃|체육|pe,p e,sports,gym;reading|📖|읽기|books,leading;English|🔤|영어`,
ouch:`head|🤕|머리|headache,had,hat;stomach|🤢|배|tummy,stomachache,belly;tooth|🦷|이|teeth,toothache,two;knee|🦵|무릎|leg,me,need;arm|💪|팔|hand,um;ear|👂|귀|ears,year;throat|😷|목|neck,road`,
went:`to the park|🏞️|공원에|park,bark,pack;to school|🏫|학교에|school,cool;to the store|🛒|가게에|store,mart,shop;to the beach|🏖️|바닷가에|beach,sea;to the library|📚|도서관에|library;home|🏠|집에|house`,
did:`played soccer|⚽|축구를 했어|soccer,play soccer,football;ate pizza|🍕|피자를 먹었어|pizza,eat pizza;read a book|📚|책을 읽었어|book,books;watched a movie|🎬|영화를 봤어|movie,watch,tv;built blocks|🧱|블록을 만들었어|blocks,lego,built,build;played games|🎮|게임을 했어|game,games`,
job:`scientist|🔬|과학자|science;pilot|✈️|조종사|pirate;doctor|🩺|의사|doc;chef|👨‍🍳|요리사|chief,cook,shift;astronaut|👨‍🚀|우주비행사;teacher|🏫|선생님|t-shirt;engineer|🛠️|엔지니어|engine;soccer player|⚽|축구 선수|soccer,player;game maker|🎮|게임 만드는 사람|game,maker`,
hero:`dragon|🐉|용;robot|🤖|로봇;pirate|🏴‍☠️|해적|pilot;king|👑|왕|kin;princess|👸|공주|prince||princesses;bear|🐻|곰;wizard|🧙|마법사|lizard;ninja|🥷|닌자`,
where:`in a castle|🏰|성에서|castle;in space|🚀|우주에서|space;in the jungle|🌴|정글에서|jungle;under the sea|🌊|바닷속에서|sea,ocean,see;on an island|🏝️|섬에서|island;in a city|🏙️|도시에서|city`,
found:`treasure|💎|보물|treasures,measure;a magic key|🗝️|마법 열쇠|key,magic;an egg|🥚|알|egg;a map|🗺️|지도|map;a friend|🤝|친구|friend,friends;a monster|👾|괴물|monster`,
};
const W={},SETS={};
for(const k in WORDS_RAW)SETS[k]=WORDS_RAW[k].split(';').map(r=>{const [w,e,ko,alt='',pl='',pl2='']=r.split('|');
  const an=/^[aeiou]/.test(w)?'an ':'a ',o={x:w,e,ko,a:/^(a|an|the|in|on|to|under|behind) /.test(w)||/^(ice cream|chocolate|sunglasses|boots|gloves)$/.test(w)?w:an+w,s:pl||pl2||w+'s',alt:alt?alt.split(','):[]};W[k+':'+w]=o;return o});

/* 친구들 */
const PALS={
 benny:{n:'Benny',ko:'베니',job:'숲속 오두막에 사는 곰',pitch:.85,rate:1,bg:'cabin',hi:"Hello! It's me, Benny the bear!",bye:"Bear hugs! Bye-bye!"},
 mimi:{n:'Mimi',ko:'미미',job:'요리를 좋아하는 고양이',pitch:1.35,rate:1.02,bg:'kitchen',hi:"Hi there! It's Mimi, the cooking cat!",bye:"Yum yum! See you soon!"},
 rex:{n:'Rex',ko:'렉스',job:'탐험을 떠나는 공룡',pitch:.7,rate:.98,bg:'jungle',hi:"Roar! Hello! I'm Rex the dinosaur!",bye:"Roar! That means goodbye!"},
 luna:{n:'Luna',ko:'루나',job:'우주선을 모는 토끼',pitch:1.2,rate:1,bg:'space',hi:"Hello from space! This is Captain Luna!",bye:"Back to the stars! Bye-bye!"},
};
const UNITS=[
{t:'만나서 반가워',pal:'benny',c:[
 {id:'hello',t:'인사하고 소개하기',i:'👋',keys:[["My name is Benny.","내 이름은 베니야."],["I'm happy.","나는 행복해."],["I'm seven years old.","나는 일곱 살이야."],["What's your name?","네 이름은 뭐야?"]],turns:[
  {q:"What's your name?",ko:'네 이름은 뭐야?',e:'I am Benny. And you?',s:'any',m:"My name is ___.",r:"Nice to meet you!"},
  {q:'How are you today?',ko:'오늘 기분이 어때?',e:'Are you happy or sleepy?',s:'feel',m:"I'm {x}.",r:"Oh, you're {x}! Thank you for telling me.",why:"Why are you {x}?"},
  {q:'How old are you?',ko:'몇 살이야?',e:'Are you six or seven?',s:'num',m:"I'm {x} years old.",r:"Wow, {x}! You are big!"},
  {q:'Do you like bears?',ko:'곰 좋아해?',e:'Bears! Yes or no?',s:'yn',m:['Yes, I do.',"No, I don't."],r:['Hooray! I like you, too!',"That's okay. I'm a nice bear!"]},
  {s:'ask',q:'Now you ask me!',ko:'이번엔 네가 나한테 물어봐!',e:"Ask me: What's your name? Or: How old are you?",m:"How old are you?",a:[['name',"My name is Benny!"],['old',"I'm eight years old. I'm a big bear!"],['how are|happy|today',"I'm happy, because you called me!"],['like',"I like honey! Yum!"]],r:'Good question! I like honey and I like talking to you.'}]},
 {id:'likes',t:'좋아하는 것 말하기',i:'💛',keys:[["I like blue.","나는 파란색을 좋아해."],["I like dogs.","나는 강아지를 좋아해."],["I like apples.","나는 사과를 좋아해."],["What color do you like?","너는 무슨 색을 좋아해?"]],turns:[
  {q:'What color do you like?',ko:'무슨 색을 좋아해?',e:'Do you like red or blue?',s:'color',m:'I like {x}.',r:"{X}! That's a cool color!",save:'color',why:'What is {x}? Tell me one thing!'},
  {q:'What animal do you like?',ko:'무슨 동물을 좋아해?',e:'Do you like dogs or cats?',s:'animal',m:'I like {s}.',r:'I like {s}, too! They are great!',save:'animal',why:'Why do you like {s}?'},
  {q:'What fruit do you like?',ko:'무슨 과일을 좋아해?',e:'Do you like apples or bananas?',s:'fruit',m:'I like {s}.',r:'Yummy! {S} are sweet!',save:'fruit'},
  {q:'Do you like honey?',ko:'꿀 좋아해?',e:'Honey! Yes or no?',s:'yn',m:['Yes, I do.',"No, I don't."],r:["Me too! Let's eat honey together!","Then I can eat it all! Ha ha!"]},
  {q:'What toy do you like?',ko:'무슨 장난감을 좋아해?',e:'Do you like robots or blocks?',s:'toy',m:'I like {s}.',r:"{S}! Let's play together!",save:'toy',why:'What do you do with {s}?'},
  {s:'ask',q:'Now ask me! What do I like?',ko:'이번엔 네가 물어봐! 내가 뭘 좋아하게?',e:'Ask me: What color do you like?',m:'What color do you like?',a:[['colou?r','I like yellow, like honey!'],['animal','I like bees! They make honey!'],['fruit','I like blueberries!'],['toy','I like my little red ball!'],['food|eat','I like honey bread!']],r:'I like honey, and I like you!'}]},
 {id:'family',t:'우리 가족 이야기',i:'🏠',keys:[["I have a sister.","나는 여자 형제가 있어."],["My dad is funny.","우리 아빠는 웃겨."],["I play games with my dad.","나는 아빠랑 게임해."],["Do you have a brother?","너는 남자 형제가 있어?"]],turns:[
  {q:'Who is in your family?',ko:'가족은 누가 있어?',e:'Do you have a mom and a dad?',s:'family',m:'I have a {x}.',r:'Oh, your {x}! How nice!'},
  {q:'Is your dad funny?',ko:'아빠는 웃겨?',e:'Funny dad! Yes or no?',s:'yn',m:['Yes, he is.',"No, he isn't."],r:['Ha ha! My dad is funny, too!','Oh! Maybe he is very cool!']},
  {q:'What do you do with your family?',ko:'가족이랑 뭐 해?',e:'Do you play games or read books?',s:'play',m:'I {x} with my family.',r:'You {x}! That sounds fun!',save:'play',why:'Do you do it every day? When?'},
  {q:'Who is strong in your family?',ko:'가족 중에 누가 힘이 세?',e:'Is it dad or mom?',s:'family',m:'My {x} is strong.',r:'Wow! Your {x} is strong like a bear!'},
  {s:'ask',q:'Ask me about my family!',ko:'우리 가족에 대해 물어봐!',e:'Ask me: Do you have a brother?',m:'Do you have a brother?',a:[['brother','Yes! I have one little brother. He is noisy!'],['sister',"No, I don't have a sister."],['dad|father','My dad is a big, big bear!'],['mom|mother','My mom makes honey cake!']],r:'I have a mom, a dad and one little brother!'}]}]},
{t:'맛있는 하루',pal:'mimi',c:[
 {id:'breakfast',t:'아침 뭐 먹었어?',i:'🍳',keys:[["I eat rice.","나는 밥을 먹어."],["I want milk.","나는 우유를 원해."],["It's yummy.","맛있어."],["Are you hungry?","배고파?"]],turns:[
  {q:'Are you hungry now?',ko:'지금 배고파?',e:'Hungry! Yes or no?',s:'yn',m:['Yes, I am.',"No, I'm not."],r:["Then let's talk about food!","Good! Your tummy is happy!"]},
  {q:'What do you eat for breakfast?',ko:'아침에 뭐 먹어?',e:'Do you eat rice or bread?',s:'breakfast',m:'I eat {x}.',r:'{X}! Yummy, yummy!',why:'Who makes it for you?'},
  {q:'What do you want to drink?',ko:'뭐 마시고 싶어?',e:'Do you want milk or juice?',s:'drink',m:'I want {x}.',r:'Here you are! {X} for you!'},
  {q:'Can you cook?',ko:'요리할 줄 알아?',e:'Cooking! Yes or no?',s:'yn',m:['Yes, I can.',"No, I can't."],r:['Wow! You are a little chef!',"That's okay! I can teach you!"]},
  {s:'ask',q:'Ask me something about food!',ko:'음식에 대해 나한테 물어봐!',e:'Ask me: What do you eat for breakfast?',m:'What do you eat for breakfast?',a:[['breakfast|eat','I eat fish! I am a cat!'],['drink','I drink warm milk!'],['hungry','Yes! I am always hungry!'],['like','I like fish pizza!'],['cook','Yes! I can cook soup!']],r:'My favorite food is fish. Meow!'}]},
 {id:'pizza',t:'나만의 피자 만들기',i:'🍕',keys:[["I want cheese.","치즈를 원해요."],["A big pizza, please.","큰 피자 주세요."],["Can I have corn?","옥수수 넣어도 돼요?"],["It's ready!","다 됐어!"]],turns:[
  {q:"Let's make a pizza! Big or small?",ko:'피자를 만들자! 크게? 작게?',e:'Do you want a big pizza?',s:'size',m:'A {x} pizza, please.',r:'Okay! One {x} pizza!'},
  {q:'What do you want on your pizza?',ko:'피자에 뭘 올릴까?',e:'Cheese or corn?',s:'topping',m:'I want {x}.',r:'{X}! Good idea! Sprinkle, sprinkle!'},
  {q:'What else do you want?',ko:'또 뭘 올릴까?',e:'Mushrooms or chicken?',s:'topping',m:'Can I have {x}, please?',r:'Sure! Now I add {x}!',why:'Why do you want {x}?'},
  {q:'How many pieces can you eat?',ko:'몇 조각 먹을 수 있어?',e:'One, two or three?',s:'few',m:'I can eat {x}.',r:'Wow, {x}! You are hungry!'},
  {q:'Ding! The pizza is ready. Is it hot?',ko:'띵! 피자가 다 됐어. 뜨거워?',e:'Hot pizza! Yes or no?',s:'yn',m:['Yes, it is.',"No, it isn't."],r:['Ouch! Blow on it. Whoo, whoo!',"Great! Let's eat it now!"]},
  {q:'Who do you want to eat with?',ko:'누구랑 같이 먹고 싶어?',e:'Your dad or your mom?',s:'family',m:'I want to eat with my {x}.',r:"That's so sweet! Save a piece for your {x}!"}]},
 {id:'order',t:'식당에서 주문하기',i:'🍽️',keys:[["I'd like noodles, please.","국수 주세요."],["Can I have some water?","물 좀 주실래요?"],["How much is it?","얼마예요?"],["Thank you!","고맙습니다!"]],turns:[
  {q:"Welcome to Mimi's restaurant! What would you like?",ko:'미미 식당에 어서 와! 뭐 먹을래?',e:'Pizza or noodles?',s:'food',m:"I'd like {x}, please.",r:'{X}! Coming right up!',save:'food'},
  {q:'Anything to drink?',ko:'마실 것도 줄까?',e:'Water or juice?',s:'drink',m:'Can I have {x}, please?',r:'Sure! Here is your {x}.'},
  {q:'Is the food good?',ko:'음식 맛있어?',e:'Yummy? Yes or no?',s:'yn',m:['Yes, it is.',"No, it isn't."],r:['Thank you! I cooked it with love!',"Oh no! I'll add some more cheese!"]},
  {q:'What do you want for dessert?',ko:'후식은 뭐 먹을래?',e:'Ice cream or cake?',s:'dessert',m:"I'd like {a}, please.",mx:"I'd like {x}, please.",r:'Good choice! {X} is my favorite!',why:'Why do you like it?'},
  {s:'ask',q:'Do you want to pay? Ask me the price!',ko:'계산할까? 얼마인지 물어봐!',e:'Say: How much is it?',m:'How much is it?',a:[['how much|price|much',"It's five dollars. But for you, it's free!"]],r:"It's free today, because you are my friend!"}]}]},
{t:'공룡 탐험',pal:'rex',c:[
 {id:'animals',t:'동물처럼 움직이기',i:'🦁',keys:[["I can run fast.","나는 빨리 달릴 수 있어."],["Lions are strong.","사자는 힘이 세."],["I can't fly.","나는 날 수 없어."],["Can you swim?","너 수영할 수 있어?"]],turns:[
  {q:'Can you roar like a lion?',ko:'사자처럼 으르렁할 수 있어?',e:'Say roar! Can you do it?',s:'yn',m:['Yes, I can.',"No, I can't."],r:["Roar! Wow, that's loud!","I'll do it for you. Roar!"]},
  {q:'What animal is strong?',ko:'어떤 동물이 힘이 세?',e:'A lion or a rabbit?',s:'animal',m:'{S} are strong.',r:'Yes! {S} are very cool!',why:'What can {s} do?'},
  {q:'Can you fly?',ko:'너 날 수 있어?',e:'Fly like a bird? Yes or no?',s:'yn',m:['Yes, I can.',"No, I can't."],r:['What? You can fly? Amazing!',"Me too. I'm too heavy to fly!"]},
  {q:'What animal is small?',ko:'어떤 동물이 작아?',e:'A cat or an elephant?',s:'animal',m:'{S} are small.',r:'{S}? Ha ha, next to me, everyone is small!'},
  {q:'What can you do?',ko:'너는 뭘 할 수 있어?',e:'Can you swim or draw?',s:'play',m:'I can {x}.',r:'You can {x}? You are super!',why:'Is it easy or hard?'},
  {s:'ask',q:'Now ask me! What can I do?',ko:'이번엔 네가 물어봐!',e:'Ask me: Can you swim?',m:'Can you swim?',a:[['swim','Yes! I swim like this. Splash, splash!'],['fly',"No, I can't fly. I have tiny arms!"],['run|fast','Yes! I run very fast!'],['dance','Yes! Stomp, stomp! I can dance!'],['jump','I can jump. But the ground shakes!']],r:'I can roar very, very loud!'}]},
 {id:'egg',t:'공룡 알을 찾아라',i:'🥚',keys:[["It's under the tree.","그건 나무 아래에 있어."],["It's in the cave.","그건 동굴 안에 있어."],["I see three eggs.","알 세 개가 보여."],["Where is it?","그거 어디 있어?"]],turns:[
  {q:'Oh no! I lost my egg. Can you help me?',ko:'큰일이야! 알을 잃어버렸어. 도와줄래?',e:'Help me, please! Yes or no?',s:'yn',m:['Yes, I can.',"No, I can't."],r:["Thank you! Let's go!","Please, please! Just come with me!"]},
  {q:'Where is the egg?',ko:'알은 어디 있을까?',e:'In the cave, or under the tree?',s:'place',m:"It's {x}.",r:"{X}? Let's look! I see something!"},
  {q:'What color is the egg?',ko:'알은 무슨 색이야?',e:'Is it blue or green?',s:'color',m:"It's {x}.",r:"Yes! A {x} egg! That's my egg!"},
  {q:'Look! More eggs! How many eggs?',ko:'봐! 알이 더 있어! 몇 개야?',e:'Two or three?',s:'few',m:'I see {x} eggs.',r:'{X}! So many baby dinosaurs!'},
  {q:'Crack, crack! The baby is out! Is the baby big or small?',ko:'빠직! 아기 공룡이 나왔어! 커? 작아?',e:'Big or small?',s:'size',m:"It's {x}.",r:'Aww, a {x} baby! So cute!'},
  {q:"What is the baby's name? You choose!",ko:'아기 이름은 뭘로 할까? 네가 정해!',e:'Say: The name is Dino!',s:'any',m:'The name is ___.',r:'I love that name! Thank you, my friend!',why:'Why do you like that name?'}]},
 {id:'picnic',t:'날씨 보고 소풍 가기',i:'🧺',keys:[["It's sunny.","날씨가 맑아."],["I need a hat.","나는 모자가 필요해."],["Let's go!","가자!"],["How's the weather?","날씨가 어때?"]],turns:[
  {q:"How's the weather today?",ko:'오늘 날씨 어때?',e:'Is it sunny or cloudy?',s:'weather',m:"It's {x}.",r:"It's {x}! Thank you, weather reporter!",why:'Do you like {x} days? Why?'},
  {q:'What do you need to wear?',ko:'뭘 입어야 할까?',e:'A hat or a coat?',s:'clothes',m:'I need my {x}.',r:'Good! Put on your {x}!'},
  {q:"Let's go on a picnic! What do you bring?",ko:'소풍 가자! 뭘 가져갈래?',e:'A sandwich or a map?',s:'bring',m:'I bring my {x}.',r:'Great! We need that!'},
  {q:'Are you scared of the jungle?',ko:'정글이 무서워?',e:'Scared? Yes or no?',s:'yn',m:['Yes, I am.',"No, I'm not."],r:["Don't worry. I am with you!",'Wow, you are so brave!']},
  {q:'What animal do you see in the jungle?',ko:'정글에서 무슨 동물이 보여?',e:'A monkey or a tiger?',s:'animal',m:'I see {a}.',r:'Oh! I see {a}, too! Hello there!',why:'What is it doing?'},
  {s:'ask',q:'Ask me about the weather in my jungle!',ko:'내가 사는 정글 날씨를 물어봐!',e:"Ask me: How's the weather?",m:"How's the weather?",a:[['weather|sunny|rain|hot|cold',"It's hot and rainy. I'm all wet!"]],r:"It's hot and rainy here!"}]}]},
{t:'우주로 출발',pal:'luna',c:[
 {id:'launch',t:'로켓 발사 준비',i:'🚀',keys:[["I'm ready!","준비됐어!"],["Let's go to the moon.","달에 가자."],["Three, two, one!","셋, 둘, 하나!"],["Where are we going?","우리 어디 가는 거야?"]],turns:[
  {q:'Are you ready to fly?',ko:'날아갈 준비 됐어?',e:'Ready? Yes or no?',s:'yn',m:['Yes, I am.',"No, I'm not."],r:['Great! Sit down, please!',"Okay. Take a deep breath. Now let's try!"]},
  {q:'Where do you want to go?',ko:'어디로 가고 싶어?',e:'The moon or Mars?',s:'planet',m:"Let's go to {x}.",r:'{X}! What a great plan!',why:'What do you want to do there?'},
  {q:'Count with me! Three, two, one!',ko:'같이 세자! 셋, 둘, 하나!',e:'Say: Three, two, one!',s:'few',m:'Three, two, one!',r:'Blast off! Whoosh!'},
  {q:"We are flying! How do you feel?",ko:'날고 있어! 기분이 어때?',e:'Happy or excited?',s:'feel',m:"I'm {x}.",r:"I'm {x}, too! Hold on!",why:'Why are you {x}?'},
  {q:'Look outside! What do you see?',ko:'밖을 봐! 뭐가 보여?',e:'Stars or a rocket?',s:'see',m:'I see {x}.',r:'Wow! I see {x}, too! So beautiful!'}]},
 {id:'alien',t:'외계인 친구 만들기',i:'👽',keys:[["It's green.","그건 초록색이야."],["It has three eyes.","눈이 세 개야."],["It's friendly.","그건 친절해."],["Nice to meet you!","만나서 반가워!"]],turns:[
  {q:'Look! An alien! What color is it?',ko:'봐! 외계인이야! 무슨 색이야?',e:'Is it green or purple?',s:'color',m:"It's {x}.",r:'A {x} alien! Wow!'},
  {q:'How many eyes does it have?',ko:'눈이 몇 개야?',e:'Two or three?',s:'few',m:'It has {x} eyes.',r:'{X}! It can see everything!'},
  {q:'Is it big or small?',ko:'커? 작아?',e:'Big like an elephant, or small like a mouse?',s:'size',m:"It's {x}.",r:'A {x} alien! I like it!'},
  {q:'What is the alien like?',ko:'그 외계인은 어떤 성격이야?',e:'Is it funny or scary?',s:'trait',m:"It's {x}.",r:"Oh, it's {x}! Good to know!",why:'How do you know?'},
  {q:'What does the alien eat?',ko:'외계인은 뭘 먹어?',e:'Pizza or noodles?',s:'food',m:'It eats {x}.',r:'{X}? Just like us! Ha ha!'},
  {q:"What is the alien's name?",ko:'외계인 이름은 뭐야?',e:'Say: The name is Zog!',s:'any',m:'The name is ___.',r:'Hello, little alien! Nice to meet you!'}]},
 {id:'ship',t:'우주선에서 하루',i:'🪐',keys:[["I'm thirsty.","나는 목말라."],["I miss my mom.","엄마가 보고 싶어."],["I can float!","나 둥둥 떠!"],["What time is it?","지금 몇 시야?"]],turns:[
  {q:'Good morning! Did you sleep well?',ko:'좋은 아침! 잘 잤어?',e:'Good sleep? Yes or no?',s:'yn',m:['Yes, I did.',"No, I didn't."],r:['Me too! I slept on the ceiling!','Oh dear. Space beds are funny!']},
  {q:'What do you want for space breakfast?',ko:'우주 아침밥으로 뭐 먹을래?',e:'Bread or rice?',s:'breakfast',m:'I want {x}.',r:'Look! Your {x} is floating! Catch it!'},
  {q:'What do you want to do in space?',ko:'우주에서 뭐 하고 싶어?',e:'Play games or draw?',s:'play',m:'I want to {x}.',r:'{X} in space! So cool!',why:'Is it easy in space? Why?'},
  {q:'Who do you miss?',ko:'누가 보고 싶어?',e:'Your mom or your dad?',s:'family',m:'I miss my {x}.',r:"Let's call your {x} from space!"},
  {s:'ask',q:'Ask me about my space life!',ko:'내 우주 생활에 대해 물어봐!',e:'Ask me: What do you eat?',m:'What do you eat?',a:[['eat|food','I eat space carrots! Crunch, crunch!'],['sleep|bed','I sleep in a bag on the wall!'],['like','I like jumping on the moon!'],['time','It is carrot time!'],['do','I fly my ship and count stars!']],r:'I love my spaceship. You can visit me any time!'}]}]},
{t:'나의 하루',pal:'benny',c:[
 {id:'school',t:'학교 이야기',i:'🏫',keys:[["I like math.","나는 수학을 좋아해."],["My teacher is kind.","우리 선생님은 친절해."],["I play with my friends.","나는 친구들이랑 놀아."],["It's fun.","재미있어."]],turns:[
  {q:'What do you like to learn?',ko:'뭐 배우는 걸 좋아해?',e:'Do you like math or art?',s:'subject',m:'I like {x}.',r:"{X}! You're so smart!",save:'subject',why:'Why do you like {x}?'},
  {q:'What is your teacher like?',ko:'선생님은 어떤 분이야?',e:'Kind or funny?',s:'trait',m:'My teacher is {x}.',r:'A {x} teacher! That sounds great!'},
  {q:'What do you do with your friends?',ko:'친구들이랑 뭐 해?',e:'Play soccer or play games?',s:'play',m:'We {x}.',r:'You {x} together! Can I play, too?'},
  {q:'Is your bag heavy?',ko:'가방은 무거워?',e:'Heavy bag? Yes or no?',s:'yn',m:['Yes, it is.',"No, it isn't."],r:["Oh! I'm strong. I can carry it!",'Good! Then you can run fast!']},
  {s:'ask',q:'Ask me about my bear school!',ko:'곰 학교에 대해 물어봐!',e:'Ask me: Do you like school?',m:'Do you like school?',a:[['like','Yes! I like honey class!'],['teacher','My teacher is a wise old owl!'],['friend','My friends are a fox and a rabbit!'],['learn|study','I learn fishing!']],r:'At bear school, we learn how to find honey!'}]},
 {id:'weekend',t:'주말 계획 세우기',i:'🎈',keys:[["I want to swim.","나는 수영하고 싶어."],["Let's play together.","같이 놀자."],["That sounds fun!","재미있겠다!"],["See you on Saturday.","토요일에 봐."]],turns:[
  {q:'What do you want to do this weekend?',ko:'이번 주말에 뭐 하고 싶어?',e:'Swim or play games?',s:'play',m:'I want to {x}.',r:'That sounds fun!',why:'Who do you want to go with?'},
  {q:'Who will you play with?',ko:'누구랑 놀 거야?',e:'Your dad or your mom?',s:'family',m:'With my {x}.',r:'Your {x} will be so happy!'},
  {q:'What snack do you want?',ko:'간식은 뭐 먹을래?',e:'Ice cream or cookies?',s:'dessert',m:'I want {a}.',r:'{X}! Can I have some, too?'},
  {q:'What if it rains? Is that okay?',ko:'비가 오면? 괜찮아?',e:'Rain! Okay? Yes or no?',s:'yn',m:["Yes, it's okay.","No, it isn't."],r:["Yes! We can jump in puddles!","Then let's play at home!"]},
  {q:'Can I come with you? What should I bring?',ko:'나도 가도 돼? 뭘 가져갈까?',e:'Water or a camera?',s:'bring',m:'Bring your {x}.',r:"Okay! I'll bring my {x}! I can't wait!"}]},
 {id:'doctor',t:'아플 때 말하기',i:'🩺',keys:[["My stomach hurts.","배가 아파요."],["I feel sick.","몸이 안 좋아요."],["I feel better.","나아졌어요."],["Get well soon!","얼른 나아!"]],turns:[
  {q:"Let's play doctor! I'm Doctor Benny. Where does it hurt?",ko:'병원 놀이 하자! 나는 베니 의사야. 어디가 아파?',e:'Your head or your stomach?',s:'ouch',m:'My {x} hurts.',r:'Oh no, your {x}! Let me see.'},
  {q:'Does it hurt a lot?',ko:'많이 아파?',e:'A lot? Yes or no?',s:'yn',m:['Yes, it does.',"No, it doesn't."],r:['Poor you! I will help you.','Good. You are very brave!']},
  {q:'You need rest. What do you want to drink?',ko:'쉬어야 해. 뭐 마실래?',e:'Water or juice?',s:'drink',m:'I want {x}, please.',r:'Here is some warm {x}. Drink slowly.'},
  {q:'How do you feel now?',ko:'이제 기분이 어때?',e:'Good or tired?',s:'feel',m:"I'm {x} now.",r:'Okay! Thank you for telling the doctor!'},
  {s:'ask',q:'Now you are the doctor! Ask me!',ko:'이제 네가 의사야! 나한테 물어봐!',e:'Ask me: Where does it hurt?',m:'Where does it hurt?',a:[['where|hurt','My tummy hurts. I ate too much honey!'],['okay|ok|feel|how',"I'm not good. My tummy is too big!"]],r:'Oh, doctor! My tummy hurts. Too much honey!'}]}]},
{t:'이야기꾼 되기',pal:'luna',c:[
 {id:'yesterday',t:'어제 한 일 말하기',i:'📅',keys:[["I went to the park.","나는 공원에 갔어."],["I ate pizza.","나는 피자를 먹었어."],["It was fun.","재미있었어."],["What did you do?","너는 뭐 했어?"]],turns:[
  {q:'Where did you go yesterday?',ko:'어제 어디 갔어?',e:'To the park or to school?',s:'went',m:'I went {x}.',r:'Oh, you went {x}! Nice!'},
  {q:'What did you do yesterday?',ko:'어제 뭐 했어?',e:'Did you play soccer or read a book?',s:'did',m:'I {x}.',r:'You {x}! Cool!',why:'Who did you do it with?'},
  {q:'Was it fun?',ko:'재미있었어?',e:'Fun? Yes or no?',s:'yn',m:['Yes, it was.',"No, it wasn't."],r:["I'm happy to hear that!","Oh. Next time will be better!"]},
  {q:'What did you eat?',ko:'뭐 먹었어?',e:'Pizza or chicken?',s:'food',m:'I ate {x}.',r:'You ate {x}! Now I am hungry!'},
  {s:'ask',q:'Ask me about yesterday!',ko:'내 어제에 대해 물어봐!',e:'Ask me: What did you do?',m:'What did you do?',a:[['where|go','I went to the moon!'],['eat|ate','I ate moon cheese!'],['do|play','I danced with an alien!'],['fun','Yes, it was so fun!']],r:'Yesterday, I danced on the moon with an alien!'}]},
 {id:'dream',t:'내 꿈 말하기',i:'🌟',keys:[["I want to be a scientist.","나는 과학자가 되고 싶어."],["I want to help people.","나는 사람들을 돕고 싶어."],["I can do it!","나는 할 수 있어!"],["What do you want to be?","너는 뭐가 되고 싶어?"]],turns:[
  {q:'What do you want to be?',ko:'커서 뭐가 되고 싶어?',e:'A scientist or a pilot?',s:'job',m:'I want to be {a}.',r:'{A}! That is a wonderful dream!',save:'job',why:'Why do you want to be {a}?'},
  {q:'What are you good at?',ko:'너는 뭘 잘해?',e:'Can you draw or build blocks?',s:'play',m:'I can {x} well.',r:'That will help your dream!'},
  {q:'Do you want to go to space some day?',ko:'언젠가 우주에 가고 싶어?',e:'Space trip! Yes or no?',s:'yn',m:['Yes, I do.',"No, I don't."],r:['Yay! I will save a seat for you!',"That's okay! Earth is pretty, too!"]},
  {q:'A hero is brave or smart. What are you?',ko:'영웅은 용감하거나 똑똑해. 너는?',e:'Are you brave or smart?',s:'trait',m:"I'm {x}.",r:"Yes, you are {x}! I know it!"},
  {s:'ask',q:'Ask me about my dream!',ko:'내 꿈에 대해 물어봐!',e:'Ask me: What do you want to be?',m:'What do you want to be?',a:[['want|dream|be','I want to be a star singer! La la la!']],r:'My dream is to visit every star!'}]},
 {id:'story',t:'우리만의 이야기 만들기',i:'📖',keys:[["Once upon a time.","옛날 옛적에."],["There was a dragon.","용이 한 마리 있었어요."],["He found treasure.","그는 보물을 찾았어요."],["The end.","끝."]],turns:[
  {q:"Let's make a story! Once upon a time, there was... who?",ko:'이야기를 만들자! 옛날 옛적에... 누가 있었을까?',e:'A dragon or a robot?',s:'hero',m:'There was {a}.',r:'Ooh! Once upon a time, there was {a}!',save:'_hero'},
  {q:'Where did the hero live?',ko:'주인공은 어디에 살았을까?',e:'In a castle or in space?',s:'where',m:'It lived {x}.',r:'It lived {x}! Wow!',save:'_where',why:'What was it like there?'},
  {q:'What was the hero like?',ko:'주인공은 어떤 성격이었을까?',e:'Brave or funny?',s:'trait',m:'The hero was {x}.',r:'A {x} hero! I like this story!',save:'_trait'},
  {q:'One day, the hero found something. What was it?',ko:'어느 날 뭔가를 찾았어. 뭐였을까?',e:'Treasure or a magic key?',s:'found',m:'It found {x}.',r:'It found {x}! What a surprise!',save:'_found'},
  {q:'How did the hero feel?',ko:'주인공은 기분이 어땠을까?',e:'Happy or sad?',s:'feel',m:'The hero was {x}.',r:'The hero was {x}. What a story!',save:'_feel',why:'What did the hero do next?'},
  {q:'Do you want to hear our story?',ko:'우리가 만든 이야기 들어 볼래?',e:'Our story! Yes or no?',s:'yn',m:['Yes, I do.',"No, I don't."],r:['STORY','Okay! But I love our story! The end!']}]}]}];
const CALLS=UNITS.flatMap((u,ui)=>u.c.map((c,ci)=>({...c,unit:ui,pal:u.pal})));

/* 역할극: who 0/1, [영어, 뜻], pick은 고르는 말 */
const PLAYS=[
{id:'icecream',t:'아이스크림 가게',i:'🍦',roles:['가게 주인','손님'],tip:'다 읽은 뒤 진짜 과일이나 컵을 놓고 한 번 더 해 보세요.',l:[
 [0,'Hello! Can I help you?','안녕하세요! 도와드릴까요?'],[1,'Yes! I want {} ice cream, please.','네! {} 아이스크림 주세요.',['chocolate|초콜릿','strawberry|딸기','green tea|녹차']],[0,'One scoop or two scoops?','한 스쿱이요, 두 스쿱이요?'],[1,'{}, please!','{} 주세요!',['Two scoops|두 스쿱','One scoop|한 스쿱','Ten scoops|열 스쿱']],[0,'Here you are. Be careful!','여기 있어요. 조심하세요!'],[1,'Wow! How much is it?','와! 얼마예요?'],[0,"It's {} dollars.",'{} 달러예요.',['two|이','five|오','one hundred|백']],[1,'Here you are. Thank you!','여기 있어요. 고맙습니다!'],[0,'Have a nice day!','좋은 하루 보내세요!']]},
{id:'toy',t:'장난감 가게',i:'🧸',roles:['점원','손님'],tip:'집에 있는 장난감 세 개를 늘어놓고 가게 놀이로 이어가 보세요.',l:[
 [1,"Excuse me. I'm looking for a {}.",'실례합니다. {} 찾고 있어요.',['robot|로봇','dinosaur|공룡','race car|경주용 자동차']],[0,'Is it for you?','본인이 쓸 거예요?'],[1,"No, it's for my {}.",'아니요, {}에게 줄 거예요.',['dad|아빠','friend|친구','mom|엄마']],[0,"How nice! What color do you want?",'멋져요! 무슨 색이 좋아요?'],[1,'{}, please.','{}이요.',['Red|빨간색','Blue|파란색','Gold|금색']],[0,'This one is very popular.','이게 아주 인기 있어요.'],[1,'It looks great! I will take it.','좋아 보여요! 이걸로 할게요.'],[0,'Do you need a bag?','봉투 필요하세요?'],[1,'Yes, please. Thank you!','네, 주세요. 고맙습니다!']]},
{id:'hospital',t:'병원 놀이',i:'🩺',roles:['의사','환자'],tip:'아이가 의사일 때 엄살을 크게 부려 주면 훨씬 재미있어요.',l:[
 [0,'Hello. What is wrong?','안녕하세요. 어디가 불편해요?'],[1,'My {} hurts.','{} 아파요.',['stomach|배가','tooth|이가','head|머리가']],[0,'Oh dear. When did it start?','저런. 언제부터 그랬어요?'],[1,'It started {}.','{}부터요.',['this morning|오늘 아침','last night|어젯밤','one hundred years ago|백 년 전']],[0,'Open your mouth. Say ah!','입을 벌려요. 아 해 보세요!'],[1,'Ahhh! Am I okay?','아아! 저 괜찮아요?'],[0,'Yes. You need {}.','네. {} 필요해요.',['rest|휴식이','warm water|따뜻한 물이','a big hug|꼭 안아주기가']],[1,'That sounds good. Thank you, doctor!','좋아요. 고맙습니다, 선생님!']]},
{id:'airport',t:'공항에서',i:'✈️',roles:['공항 직원','여행자'],tip:'여권 대신 작은 수첩을 만들어 도장을 찍어 주세요.',l:[
 [0,'Good morning. Passport, please.','좋은 아침입니다. 여권 주세요.'],[1,'Here it is.','여기 있어요.'],[0,'Where are you going?','어디로 가세요?'],[1,"I'm going to {}.",'{} 가요.',['New York|뉴욕에','London|런던에','the moon|달에']],[0,'How long will you stay?','얼마나 머무르세요?'],[1,'For {}.','{} 동안요.',['three days|사흘','one week|일주일','one year|일 년']],[0,'Do you have any bags?','짐이 있으세요?'],[1,'Yes, I have one big bag.','네, 큰 가방이 하나 있어요.'],[0,'Okay. Enjoy your trip!','좋아요. 즐거운 여행 되세요!']]},
{id:'lost',t:'길 묻기',i:'🗺️',roles:['동네 사람','길 잃은 사람'],tip:'집 안에서 실제로 걸으며 left, right를 따라가 보세요.',l:[
 [1,"Excuse me. I'm lost.",'실례합니다. 길을 잃었어요.'],[0,"Don't worry. Where do you want to go?",'걱정 마세요. 어디 가고 싶어요?'],[1,'Where is the {}?','{} 어디예요?',['library|도서관이','bathroom|화장실이','zoo|동물원이']],[0,'Go straight and turn {}.','쭉 가서 {} 도세요.',['left|왼쪽으로','right|오른쪽으로']],[1,'Is it far from here?','여기서 멀어요?'],[0,"No. It's only {} minutes.",'아니요. {} 분밖에 안 걸려요.',['two|이','five|오','ten|십']],[1,'Thank you for your help!','도와주셔서 고맙습니다!'],[0,"You're welcome. Bye!",'천만에요. 안녕히 가세요!']]},
{id:'ufo',t:'외계인과 첫 만남',i:'🛸',roles:['외계인','지구인'],tip:'외계인 역할은 목소리를 이상하게 낼수록 좋아요.',l:[
 [0,'Beep boop! Hello, human!','삐빅! 안녕, 인간!'],[1,'Wow! Who are you?','와! 너는 누구야?'],[0,"I'm an alien from {}.",'나는 {} 온 외계인이야.',['Mars|화성에서','planet Pizza|피자 행성에서','far, far away|아주 멀리서']],[1,'Why are you here?','왜 여기 왔어?'],[0,'I want to eat {}!','나는 {} 먹고 싶어!',['kimchi|김치를','ice cream|아이스크림을','your homework|네 숙제를']],[1,'Okay. Come to my house!','좋아. 우리 집에 가자!'],[0,'You are so kind. Are we friends?','너 정말 친절하구나. 우리 친구야?'],[1,'Yes! We are best friends!','응! 우리는 제일 친한 친구야!']]}];
