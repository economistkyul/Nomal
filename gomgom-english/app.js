/* 곰곰 영어전화: 화면과 흐름 */
const KEYS={kid:'gomgom-english-v1',dad:'gomgom-english-dad-v1'},$=s=>document.querySelector(s),app=$('#app'),over=$('#over');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fresh=()=>({ver:2,set:false,name:'',partner:'아빠',level:1,auto:true,days:[1,3,5],time:'19:30',voice:'',cam:true,facts:{},done:{},prac:{},deck:{},log:{},calls:[],rates:[],stories:[],plays:{},words:0,adult:false,mem:[],v:{},vl:0,packs:[],pts:{},xp:0,gem:0,own:[],wear:{},mon:{},best:0,pat:{},gr:{},chest:''});
/* 아이와 아빠의 기록은 따로 저장한다 */
let who='kid',S;try{who=localStorage.getItem('gomgom-english-who')==='dad'?'dad':'kid'}catch(e){}
function loadS(){S=fresh();if(who==='dad')Object.assign(S,{adult:true,partner:'아들',level:2,days:[2,4],time:'21:30'});try{const o=JSON.parse(localStorage.getItem(KEYS[who])||'{}');/* 첫 판에서는 v가 판 번호였다 */if(typeof o.v!=='object')delete o.v;S={...S,...o}}catch(e){}}
loadS();
const setWho=w=>{who=w;try{localStorage.setItem('gomgom-english-who',w)}catch(e){}loadS()};
const save=()=>{try{localStorage.setItem(KEYS[who],JSON.stringify(S))}catch(e){}};
const dkey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const DN='일월화수목금토',rnd=a=>a[Math.random()*a.length|0],byId=id=>CALLS.find(c=>c.id===id),wait=ms=>new Promise(r=>setTimeout(r,ms));
const shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* 받침에 따라 은/는, 이/가를 고른다 */
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return w+(c>=0&&c%28?a:b)};
const P={video:'M4 6.5A2.5 2.5 0 0 1 6.500 4h7A2.500 2.500 0 0 1 16 6.500v11a2.500 2.500 0 0 1-2.500 2.500h-7A2.500 2.500 0 0 1 4 17.500zM17.500 10.200 22 7v10l-4.500-3.200z',phone:'M6.500 3 10 4l1 5-2.300 1.700a13 13 0 0 0 4.600 4.600L15 13l5 1 1 3.500c0 2-1.500 3.500-3.500 3.500C9.500 21 3 14.500 3 6.500 3 4.500 4.500 3 6.500 3z',mic:'M12 3a3.500 3.500 0 0 1 3.500 3.500v5a3.500 3.500 0 0 1-7 0v-5A3.500 3.500 0 0 1 12 3zM5 11h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.900V21h-2v-3.100A7 7 0 0 1 5 11z',again:'M12 5a7 7 0 1 1-6.700 9h2.200A5 5 0 1 0 12 7v3L7 6l5-4z',bulb:'M12 2a7 7 0 0 1 4 12.700V17H8v-2.300A7 7 0 0 1 12 2zM9 19h6v2H9z',text:'M4 5h16v3h-6.300v11h-3.400V8H4z',close:'M6 4 12 10l6-6 2 2-6 6 6 6-2 2-6-6-6 6-2-2 6-6-6-6z',gear:'M10 2h4l.6 3 2 1.200 2.900-1 2 3.500-2.300 2v2.600l2.300 2-2 3.500-2.900-1-2 1.200L14 22h-4l-.6-3-2-1.200-2.900 1-2-3.500 2.300-2v-2.600l-2.300-2 2-3.500 2.900 1 2-1.200zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',play:'M7 4v16l13-8z',two:'M8 4a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM16.500 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM1.500 20c0-4.500 2.500-7 6.500-7s6.500 2.500 6.500 7zM16 20c0-2.500-.6-4.500-1.700-6 4.700-.900 8.200 1.500 8.200 6z',star:'M12 2l3 6.700 7 .7-5.300 4.700L18.300 21 12 17.300 5.700 21l1.600-6.900L2 9.400l7-.7z',cards:'M4 7h12v13H4zM8 3h12v13h-2V5H8z'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${P[n]}"/></svg>`;
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(toastT);toastT=setTimeout(()=>e.className='',2600)}
const acts={};document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const [k,...a]=b.dataset.a.split('|');acts[k]&&acts[k](...a,b)});

/* 날짜와 약속 */
const weekDays=(d=new Date())=>{const m=addDays(d,-((d.getDay()+6)%7));return [...Array(7)].map((_,i)=>addDays(m,i))};
const weekCount=d=>weekDays(d).filter(x=>S.log[dkey(x)]).length;
function weekStreak(){let n=0,d=new Date();const g=Math.max(1,S.days.length);if(weekCount(d)>=g)n++;while(n<500){d=addDays(d,-7);if(weekCount(d)<g)break;n++}return n}
function nextDate(){const now=new Date(),hm=S.time.split(':').map(Number);for(let i=0;i<8;i++){const d=addDays(now,i);if(!S.days.includes(d.getDay()))continue;d.setHours(hm[0],hm[1]);if(i===0&&S.log[dkey()])continue;return{d,i,late:d<now}}return null}
const nextCall=()=>CALLS.find(c=>!S.done[c.id])||CALLS.slice().sort((a,b)=>(S.done[a.id].at||0)-(S.done[b.id].at||0))[0];
const dueCards=()=>Object.entries(S.deck).filter(([,c])=>c.due<=dkey());
function mark(kind){const k=dkey();(S.log[k]=S.log[k]||{}) [kind]=(S.log[k][kind]||0)+1;save()}
function addDeck(keys){keys.forEach(([en,ko])=>{if(!S.deck[en])S.deck[en]={ko,box:0,due:dkey(addDays(new Date(),1))}})}

/* 화면 */
let tab='home',run=0,inCall=false,together=false;
function shell(html,cls=''){app.className=cls;app.innerHTML=html+`<nav>${[['home','video','통화'],['words','cards','단어'],['duo','two','같이하기'],['me','star','내 기록']].map(([k,i,t])=>`<button data-a="tab|${k}" ${k===tab?'aria-current="page"':''}>${ic(i)}<span>${t}</span>${k==='words'&&dueW().length?`<i>${dueW().length}</i>`:''}</button>`).join('')}</nav>`;scrollTo(0,0)}
acts.tab=k=>{tab=k;render()};
function render(){({home,words,duo,review,me})[tab]()}
function home(){
  const c=nextCall(),p=PALS[c.pal],n=nextDate(),wk=weekDays(),st=weekStreak(),t=dkey();
  const when=S.log[t]?'오늘 공부했네요! 정말 잘했어요':n?n.i===0?(n.late?`${josa(p.ko,'이','가')} 기다리고 있어요`:`오늘 ${S.time}에 통화 약속이 있어요`):`다음 약속은 ${DN[n.d.getDay()]}요일 ${S.time}`:'언제든 전화해요';
  shell(`<header class="hero">${bgSVG(c.pal)}<div class="pal">${charSVG(c.pal)}</div>
   <button class="whob" data-a="who">${ic('two')}<span>${esc(S.name||(S.adult?'아빠':'아이'))}</span></button><button class="gem" data-a="shop" aria-label="꾸미기">💎 ${S.gem}</button><button class="gear" id="gear" aria-label="부모님 메뉴 (길게 누르기)">${ic('gear')}</button>
   <div class="card"><p>${when}</p><h1>${c.i} ${c.t}</h1><p class="sub">${p.n} · ${p.job}</p>
   <div class="row"><button class="go" data-a="ring|${c.id}|video">${ic('video')}화상통화</button><button class="go alt" data-a="ring|${c.id}|phone">${ic('phone')}전화</button></div>
   <button class="link" data-a="prac|${c.id}">통화 전에 2분 연습하기</button></div></header>
   <section class="week"><div><b>이번 주 ${weekCount()}/${S.days.length}번</b><span>${st?`${st}주 연속으로 약속을 지켰어요`:'공부한 날에 별이 켜져요'}</span></div><ol>${wk.map(d=>`<li class="${S.log[dkey(d)]?'on':''} ${dkey(d)===t?'today':''} ${S.days.includes(d.getDay())?'plan':''}">${ic('star')}<span>${DN[d.getDay()]}</span></li>`).join('')}</ol></section>
   ${quests()}${aiHome()}<main>${UNITS.map((u,i)=>`<section class="unit"><div class="uh"><svg class="face" viewBox="40 0 320 370">${ART[u.pal]}</svg><h2>${u.t}</h2><span>${u.c.filter(x=>S.done[x.id]).length}/${u.c.length}</span></div><div class="nodes">${u.c.map(x=>`<button data-a="topic|${x.id}" class="${S.done[x.id]?'done':''} ${x.id===c.id?'next':''}"><em>${x.i}</em><b>${x.t}</b><small>${S.done[x.id]?`${S.done[x.id].n}번 통화함`:x.id===c.id?'다음 통화':'새 통화'}</small></button>`).join('')}</div></section>`).join('')}</main>`);
  hold($('#gear'),parent);warm(c.pal,`${c.pal}-${c.id}`);
}
function hold(el,fn){let t;const off=()=>{clearTimeout(t);el.classList.remove('holding')};el.addEventListener('pointerdown',()=>{el.classList.add('holding');t=setTimeout(()=>{off();fn()},1500)});['pointerup','pointerleave','pointercancel'].forEach(k=>el.addEventListener(k,off));el.addEventListener('click',()=>toast('부모님 메뉴는 2초 동안 꾹 눌러요'));el.addEventListener('contextmenu',e=>e.preventDefault());el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.repeat)fn()})}
function sheet(html){over.hidden=false;over.className='';over.innerHTML=`<div class="scrim" data-a="shut"></div><div class="sheet" role="dialog" aria-modal="true"><button class="x" data-a="shut" aria-label="닫기">${ic('close')}</button>${html}</div>`}
acts.shut=()=>{over.hidden=true;over.innerHTML=''};
acts.topic=id=>{const c=byId(id),p=PALS[c.pal];warm(c.pal,`${c.pal}-${id}`,c.pal+'-mem');sheet(`<h2>${c.i} ${c.t}</h2><p>${p.n}(${p.ko})와 이런 말을 해요.</p><ul class="keys">${c.keys.map(([e,k])=>`<li><button data-a="speak|${esc(e)}|${c.pal}" aria-label="듣기">${ic('play')}</button><div><b lang="en">${esc(e)}</b><span>${k}</span></div></li>`).join('')}</ul>
 <label class="chk" ${S.adult?'hidden':''}><input type="checkbox" id="tog" ${together?'checked':''}><span><b>${esc(josa(S.partner,'과','와'))} 같이 통화하기</b><small>${esc(josa(S.partner,'이','가'))} 먼저 대답하면 듣고 따라 할 수 있어요</small></span></label>
 <div class="row"><button class="go alt" data-a="prac|${id}">연습</button><button class="go" data-a="ring|${id}|video">${ic('video')}화상통화</button><button class="go alt" data-a="ring|${id}|phone">${ic('phone')}전화</button></div>`);$('#tog').onchange=e=>together=e.target.checked};
acts.speak=(t,p)=>say(t,p);

/* 전화벨 */
let ac,bell;
function tone(f,at,d,v=.12){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(v,ac.currentTime+at);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+at+d);o.connect(g).connect(ac.destination);o.start(ac.currentTime+at);o.stop(ac.currentTime+at+d)}
function sound(k){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){return}
  if(k==='ring')[660,880,660,880].forEach((f,i)=>tone(f,i*.16,.2));if(k==='ok'){tone(784,0,.12);tone(1175,.1,.22)}if(k==='win')[523,659,784,1047].forEach((f,i)=>tone(f,i*.13,.35));if(k==='end'){tone(440,0,.2);tone(330,.2,.3)}if(k==='no'){tone(240,0,.18,.08)}if(k==='soft'){tone(660,0,.18)}if(k==='hit'){tone(180,0,.12,.2);tone(990,.05,.15)}}
const ringOff=()=>{clearInterval(bell);bell=0};
acts.ring=(id,mode)=>{hush();run++;const c=byId(id),p=PALS[c.pal];warm(c.pal,`${c.pal}-${id}`,c.pal+'-mem');inCall=true;sound('ring');bell=setInterval(()=>sound('ring'),2200);
  app.className='call ring';over.hidden=true;app.innerHTML=`${bgSVG(c.pal)}<div class="stage">${charSVG(c.pal)}</div><div class="who"><h1>${p.n}</h1><p>${mode==='phone'?'전화가 왔어요':'화상통화가 왔어요'}</p><p>${c.i} ${c.t}</p></div><div class="bar"><button class="round no" data-a="hang" aria-label="나중에">${ic('close')}<span>나중에</span></button><button class="round yes" data-a="answer|${id}|${mode}" aria-label="받기">${ic(mode==='phone'?'phone':'video')}<span>받기</span></button></div>`;
  if(!history.state)history.pushState({c:1},'')};
/* 우리가 부른 뒤로 가기는 새로 시작한 통화를 끊지 않게 한 번 건너뛴다 */
let backing=false;
const goBack=()=>{if(history.state&&history.state.c){backing=true;history.back()}};
addEventListener('popstate',()=>{if(backing){backing=false;if(inCall&&!history.state)history.pushState({c:1},'');return}if(inCall)leave()});
let cam=null,lock=null,clock=0;
function camOff(){if(cam){cam.getTracks().forEach(t=>t.stop());cam=null}}
function leave(){run++;ringOff();hush();camOff();clearInterval(clock);mouthStop();document.body.classList.remove('listening','thinking');if(lock){lock.release().catch(()=>{});lock=null}inCall=false;over.hidden=true;render()}
acts.hang=()=>{sound('end');leave();goBack()};
acts.done=()=>{leave();goBack()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&inCall)hush()});

/* 듣기 기다리기: 말, 카드 누르기, 버튼 가운데 먼저 온 것 */
let waiter=null;
const STOP={stop:true};
const guard=id=>{if(id!==run)throw STOP};
async function hear(id){
  guard(id);
  const tapped=new Promise(r=>waiter=r);
  for(let tries=0;;tries++){
    document.body.classList.add('listening');status('듣고 있어요. 영어로 말해 보세요!');
    const r=await Promise.race([listen(t=>live(t)),tapped]);
    document.body.classList.remove('listening');guard(id);
    if(r.tap||r.pressed){if(r.tap)stopListen();waiter=null;return r}
    if(r.off){status(r.err?'마이크를 쓸 수 없어요. 소리 내어 말한 뒤 카드를 눌러요':'소리 내어 말한 뒤 카드를 눌러요');showCards(true);$('#said')&&($('#said').hidden=false);const t=await tapped;guard(id);waiter=null;return{...t,off:true}}
    if(r.alts){live(r.alts[0]);waiter=null;return r}
    if(tries>=1){status('마이크를 누르고 말해 보세요');const t=await Promise.race([tapped,new Promise(k=>micTap=k)]);micTap=null;guard(id);if(t){waiter=null;return t}tries=-1}
  }
}
let micTap=null;
acts.mic=()=>{if(micTap)micTap(null)};
acts.tapCard=(i)=>{waiter&&waiter({tap:+i+1})};
acts.said=()=>{waiter&&waiter({tap:-1})};
acts.repeat=()=>{waiter&&waiter({pressed:'again'})};
acts.hint=()=>{waiter&&waiter({pressed:'hint'})};
const status=t=>{const e=$('#status');if(e)e.textContent=t};
const live=t=>{const e=$('#live');if(e){e.textContent=t;e.hidden=!t}};
const caption=(en,ko)=>{const e=$('#cap');if(e)e.innerHTML=`<b lang="en">${esc(en)}</b>${ko&&S.level<3?`<span>${esc(ko)}</span>`:''}`};
let cards=[];
function showCards(on){const e=$('#cards');if(!e)return;e.hidden=!on;e.innerHTML=on?cards.map((c,i)=>`<button data-a="tapCard|${i}">${c.e?`<em>${c.e}</em>`:''}<b lang="en">${esc(c.t)}</b>${c.ko?`<span>${esc(c.ko)}</span>`:''}</button>`).join(''):''}
function makeCards(t){
  if(t.s==='yn')cards=[{e:'👍',t:t.m[0],ko:'응',say:t.m[0],v:['yes']},{e:'👎',t:t.m[1],ko:'아니',say:t.m[1],v:['no']}];
  else if(SETS[t.s]){const main=SETS[t.s].filter(w=>t.e.toLowerCase().includes(strip(w.x).split(' ').pop().toLowerCase())).slice(0,2),rest=shuffle(SETS[t.s].filter(w=>!main.includes(w)));cards=[...main,...rest].slice(0,4).map(w=>({e:w.e,t:strip(w.x),ko:w.ko,say:fill(t.m,w),w,v:[w.x]}))}
  else{const m=t.s==='any'?(t.m.includes('My name')?`My name is ${S.name||'Min'}.`:t.m.replace('___','Dino')):t.m;cards=[{e:t.s==='ask'?'❓':'💬',t:m,ko:'따라 말해 봐요',say:m,v:[m]}]}
}
const modelOf=(t,u)=>t.s==='yn'?t.m[u.yn]:t.s==='ask'?'':u.w?fill(t.m,u.w):t.m;

/* 한 번 묻고 답하기. who: 'me' | 'dad' */
async function turn(t,pal,id,opt){
  const phone=opt.phone,dad=opt.who==='dad';let miss=0,heard='',first=true,u=null,easy=false;
  makeCards(t);showCards(!phone&&S.level===1&&t.s!=='ask'&&t.s!=='any');live('');
  if(opt.duo){const w=$('#who');w.hidden=false;w.textContent=dad?`${S.partner} 차례`:'내 차례';w.className=dad?'dad':''}
  const lead=opt.duo?(dad?(S.partner==='엄마'?'Mommy, you first! ':S.partner==='아빠'?'Daddy, you first! ':'You first! '):opt.after?'And you? ':''):'';
  caption(lead+t.q,t.ko);status(`${josa(PALS[pal].ko,'이','가')} 말하고 있어요`);await say(lead+t.q,pal);guard(id);
  while(!u){
    const r=await hear(id);let k;
    if(r.pressed)k={kind:r.pressed==='hint'?'idk':'again'};
    else if(r.tap){
      if(r.tap>0){const c=cards[r.tap-1];caption(c.say,'');status('듣고 따라 말해 보세요');await say(c.say,pal);guard(id);
        if(!r.off){caption(t.q,t.ko);first=false;live('');continue}
        k=understand(t,c.v,true);heard=c.say}
      else{k=understand(t,cards[0].v,true);heard=''}
    }else{heard=r.alts[0];k=understand(t,r.alts,miss>=2||(dad&&miss>=1))}
    if(k.kind==='miss'&&!dad&&r.alts&&aiOn()){status(`${josa(PALS[pal].ko,'이','가')} 생각하고 있어요`);let j=null;try{j=await judge(t,r.alts,pal)}catch(e){}guard(id);if(j&&j.alert){flag(r.alts[0]);$('#alert').hidden=false}if(j&&j.fits&&clean(j.say)){u={kind:'ok',full:true,ai:clean(j.say),better:clean(j.better)};break}}
    if(k.kind==='ok'){u=k;break}
    first=false;
    if(k.kind==='again'){await say(easy?t.e:t.q,pal,true);guard(id);continue}
    miss++;showCards(true);live('');
    if(k.kind==='idk'||miss===1){easy=true;const m=rnd(["Let me help you. ","That's okay. ","Hmm, one more time! "])+t.e;caption(m,t.ko);await say(m,pal)}
    else if(miss===2){const m='Say it with me! '+cards[0].say;caption(m,t.ko);await say(m,pal)}
    else{const w=cards[0].w;u=t.s==='yn'?{yn:0,soft:true}:t.s==='ask'?{ans:t.r,soft:true}:w?{w,soft:true}:{w:{x:'...'},soft:true}}
    guard(id);
  }
  showCards(false);const m=u.ai?u.better:modelOf(t,u);
  if(!dad){if(heard){S.words+=norm(heard).split(' ').filter(Boolean).length}
    opt.rec.push({q:t.q,said:heard,m:m||t.m,first,soft:!!u.soft});
    if(t.save&&u.w&&!u.soft)(t.save[0]==='_'?opt.story:S.facts)[t.save]=t.save[0]==='_'?(fill(t.m,u.w).match(/(?:was|lived|found) (.*)\./)||[])[1]:{x:u.w.x,s:u.w.s||u.w.x,a:u.w.a||u.w.x};save()}
  sound('ok');
  let react=u.ai?u.ai:u.soft?(t.s==='yn'?'I see! ':'Good try! '+(t.s==='ask'?u.ans:'')):t.s==='yn'?t.r[u.yn]:t.s==='ask'?u.ans:fill(t.r,u.w||{x:''});
  if(react==='STORY')react=tale(opt.story);
  caption(react,'');status('');await say(react,pal);guard(id);
  /* 낱말로만 답했으면 문장으로 한 번 더 */
  if(!dad&&S.level>1&&!u.soft&&!u.full&&m&&!m.includes('...')){caption('You can say: '+m,'문장으로 한 번 더 말해 볼까요?');live('');await say('You can say: '+m,pal);guard(id);const r=await hear(id);if(r.alts){S.words+=norm(r.alts[0]).split(' ').length;const ok=cover(m,r.alts).rate>=.5;opt.rec.push({q:'',said:r.alts[0],m,first:ok});const g=ok?rnd(['Perfect!','Great sentence!','Well said!']):'Nice try!';caption(g,'');await say(g,pal)}guard(id)}
  if(!dad&&S.level===3&&t.why&&!u.soft){const w=fill(t.why,u.w);caption(w,'');live('');await say(w,pal);guard(id);const r=await hear(id);if(r.alts){S.words+=norm(r.alts[0]).split(' ').length;opt.rec.push({q:w,said:r.alts[0],m:'',first:true})}let g='';if(r.alts&&aiOn()){status('');try{const j=await judge({q:w,m:'any reason'},r.alts,pal);if(j.alert){flag(r.alts[0]);$('#alert').hidden=false}g=clean(j.say)}catch(e){}guard(id)}g=g||rnd(['I see! Thank you for telling me.','Oh, really? That is interesting!','Wow! I did not know that!']);caption(g,'');await say(g,pal);guard(id)}
}
function tale(s){const t=`Once upon a time, there was ${s._hero||'a dragon'}. It lived ${s._where||'in space'}. It was ${s._trait||'brave'}. One day, it found ${s._found||'treasure'}. It was very ${s._feel||'happy'}. The end!`;if(s._hero){S.stories.unshift({d:dkey(),t});S.stories=S.stories.slice(0,30)}return t}
function recall(c){
  if(['hello','likes','story'].includes(c.id))return null;
  const ks=['color','animal','fruit','toy','food','subject'].filter(k=>S.facts[k]);if(!ks.length)return null;
  const k=rnd(ks),f=S.facts[k],w=['animal','fruit','toy'].includes(k)?f.s:f.x;
  return{q:`I remember! You like ${w}. Do you still like ${w}?`,ko:'네가 좋아한다고 했던 거 기억해! 아직도 좋아해?',e:`${cap(w)}! Yes or no?`,s:'yn',m:['Yes, I do.',"No, I don't."],r:['I knew it! We are good friends!','Oh, you changed your mind! That is okay!']};
}
function callUI(pal,mode,id,t0,ai){
  const p=PALS[pal],phone=mode==='phone';
  app.className='call '+(phone?'phone':'video');
  app.innerHTML=`${bgSVG(pal)}<div class="stage">${phone?'<i class="rip"></i><i class="rip b"></i>':''}${charSVG(pal)}</div><div class="who"><h1>${p.n}${ai?' <b class="aib">AI</b>':''}</h1><p id="clock">0:00</p></div>${phone?'':`<div class="self"><video id="cam" autoplay playsinline muted></video><span id="camno">${esc(S.name||'나')}</span></div>`}
  <div class="dock"><div id="who" hidden></div><p id="alert" class="alert" hidden>엄마나 아빠에게 지금 이야기해 주세요.</p><div id="cards" hidden></div><p id="live" hidden></p><div id="cap" ${phone?'hidden':''}></div><p id="status"></p>
  <div class="bar"><button class="round sm" data-a="repeat" aria-label="다시 듣기">${ic('again')}<span>다시</span></button>${phone?`<button class="round sm" data-a="capt" aria-label="글자 보기">${ic('text')}<span>글자</span></button>`:`<button class="round sm" data-a="camt" aria-label="카메라 켜고 끄기">${ic('video')}<span>화면</span></button>`}${ai?`<button class="round sm" data-a="askko" aria-label="한국어로 물어보기">${ic('text')}<span>한국어</span></button>`:''}<button class="round mic" data-a="mic" aria-label="말하기">${ic('mic')}</button><button class="round sm" data-a="hint" aria-label="도움말">${ic('bulb')}<span>도움</span></button><button class="round sm no" data-a="hang" aria-label="끊기">${ic('phone')}<span>끊기</span></button></div>
  <button id="said" data-a="said" hidden>말했어요</button></div>`;
  clock=setInterval(()=>{const s=(Date.now()-t0)/1000|0,e=$('#clock');if(e)e.textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`},1000);
  if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{if(id===run)lock=l;else l.release()}).catch(()=>{});
  if(!phone&&S.cam)camOn(id);
}
acts.answer=async(cid,mode)=>{
  ringOff();const id=++run,c=byId(cid),p=PALS[c.pal],phone=mode==='phone',duoOn=together,rec=[],story={},t0=Date.now();
  callUI(c.pal,mode,id,t0,false);
  try{
    const hi=S.name?p.hi.replace(/^(Hello there|Hi there|Hello|Hi)/,`Hello, ${S.name}`):p.hi;
    caption(hi,'');await say(hi,c.pal);guard(id);
    const old=recall(c),ts=old?[old,...c.turns]:c.turns;
    for(let i=0;i<ts.length;i++){const t=ts[i],o={phone,rec,story,duo:duoOn};
      const dad=duoOn&&i%2===0&&t!==old&&!['num','ask'].includes(t.s)&&!(t.save||'').startsWith('_');
      if(dad)await turn(t,c.pal,id,{...o,who:'dad'});
      await turn(t,c.pal,id,{...o,who:'me',after:dad})}
    const bye='I have to go now. You speak English so well! '+p.bye;caption(bye,'이제 가야 해. 영어 정말 잘한다!');await say(bye,c.pal);guard(id);
    finish(c,mode,rec,Date.now()-t0,duoOn);
  }catch(e){if(e!==STOP)throw e}
};
acts.capt=()=>{$('#cap').hidden=!$('#cap').hidden};
function camOn(id){if(!navigator.mediaDevices)return;navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:640}}).then(s=>{if(id!==run){s.getTracks().forEach(t=>t.stop());return}cam=s;const v=$('#cam');if(v){v.srcObject=s;$('#camno').hidden=true}}).catch(()=>{toast('카메라 없이 통화할게요')})}
acts.camt=()=>{if(cam){camOff();$('#cam').srcObject=null;$('#camno').hidden=false;S.cam=false}else{S.cam=true;camOn(run)}save()};
function levelCheck(rate){
  if(!S.auto)return '';S.rates.push(rate);S.rates=S.rates.slice(-2);
  if(S.rates.length===2){if(S.rates.every(r=>r>=.8)&&S.level<3){S.level++;S.rates=[];return `실력이 쑥 올라서 ${S.level}단계가 됐어요!`}if(S.rates.every(r=>r<.35)&&S.level>1){S.level--;S.rates=[]}}return ''}
function finish(c,mode,rec,ms,duoOn){
  camOff();clearInterval(clock);const isNew=!S.done[c.id],q=rec.filter(r=>r.q),rate=q.filter(r=>r.first&&!r.soft).length/Math.max(1,q.length);
  S.done[c.id]={n:(S.done[c.id]?.n||0)+1,at:Date.now()};addDeck(c.keys);mark('call');points(30);gems(10);
  const up=c.ai?'':levelCheck(rate);S.calls.unshift({d:dkey(),id:c.id,t:c.t,mode,duo:duoOn,sec:ms/1000|0,rate,rec:rec.map(r=>({q:r.q,said:r.said,m:r.m,first:r.first}))});S.calls=S.calls.slice(0,40);save();sound('win');
  const said=rec.filter(r=>r.said);
  app.className='result';app.innerHTML=`<div class="top"><div class="pal">${charSVG(c.pal)}</div><div><h1>통화 끝! 잘했어요</h1><p>${c.ai?'AI 친구와 자유롭게 이야기했어요':isNew?`새 스티커를 받았어요`:'또 통화해 줘서 고마워요'}</p><div class="stick">${c.i}</div></div></div>
  <div class="nums"><div><b>${Math.max(1,Math.round(ms/60000))}분</b><span>통화 시간</span></div><div><b>${said.length}번</b><span>영어로 말함</span></div><div><b>${S.words}</b><span>지금까지 말한 단어</span></div></div>${up?`<p class="up">${up}</p>`:''}
  <section id="coach"></section><h2>오늘 말한 문장</h2><ul class="keys">${rec.filter(r=>r.m||r.said).map(r=>`<li>${r.m?`<button data-a="speak|${esc(r.m)}|${c.pal}" aria-label="듣기">${ic('play')}</button>`:''}<div><b lang="en">${esc(r.m||r.said)}</b>${r.said?`<span>내가 한 말: ${esc(r.said)}</span>`:''}</div></li>`).join('')}</ul>
  <button class="go big" data-a="done">좋아요</button>`;scrollTo(0,0);coach(c,rec,S.calls[0]);
}

/* 문장 말하기 연습(연습, 복습, 역할극이 함께 씀) */
async function drill(id,en,pal,model=true){
  const box=$('#words');const paint=h=>box.innerHTML=en.split(' ').map((w,i)=>`<span class="${h&&h[i]?'hit':''}">${esc(w)}</span>`).join(' ');
  paint();box.hidden=!model;cards=[{e:'🔊',t:en,ko:'듣고 따라 하기',say:en}];
  for(let k=0;k<3;k++){
    if(model||k){status('잘 들어 보세요');box.hidden=false;await say(en,pal,k>0);guard(id)}
    const r=await hear(id);
    if(r.tap===1&&!r.off||r.pressed){k--;box.hidden=false;await say(en,pal,true);guard(id);model=false;continue}
    if(r.off){paint(en.split(' ').map(()=>1));sound('ok');return true}
    S.words+=norm(r.alts[0]).split(' ').length;box.hidden=false;
    const cv=cover(en,r.alts);
    /* 줄임말 때문에 낱말 수가 달라질 수 있어 원래 낱말마다 다시 견준다 */
    paint(en.split(' ').map(w=>{const c=norm(w);return !c||cover(c,r.alts).rate===1}));
    if(cv.rate>=.6){sound('ok');status(rnd(['딱 맞아요!','멋진 발음이에요!','잘했어요!']));await wait(900);guard(id);return true}
    if(k<2){status('거의 다 왔어요! 한 번 더 들어 볼까요?');await wait(1200);guard(id)}
  }
  status('좋은 도전이었어요! 다음에 또 해 봐요');await wait(1200);guard(id);return false;
}
function stageUI(title,n,total,body){app.className='drill';app.innerHTML=`<div class="dtop"><button data-a="hang" aria-label="그만하기">${ic('close')}</button><div class="prog"><i style="width:${n/total*100}%"></i></div></div><h2>${title}</h2>${body}<p id="live" hidden></p><p id="status"></p><div class="bar"><button class="round sm" data-a="repeat" aria-label="다시 듣기">${ic('again')}<span>다시</span></button><button class="round mic" data-a="mic" aria-label="말하기">${ic('mic')}</button><button class="round sm" data-a="hint" aria-label="도움말">${ic('bulb')}<span>도움</span></button></div><div id="cards" hidden></div><button id="said" data-a="said" hidden>말했어요</button>`}
function begin(){hush();ringOff();over.hidden=true;inCall=true;if(!history.state)history.pushState({c:1},'');sound('ok');return ++run}
acts.prac=async cid=>{
  const id=begin(),c=byId(cid),steps=[];c.keys.forEach((k,i)=>{steps.push(['say',k]);if(i%2)steps.push(['pick',c.keys[i-1]])});shuffle(c.keys).slice(0,2).forEach(k=>steps.push(['mem',k]));
  try{for(let i=0;i<steps.length;i++){const [m,[en,ko]]=steps[i];
    if(m==='pick'){stageUI('무슨 뜻일까요?',i,steps.length,`<div class="face2">${charSVG(c.pal)}</div><div class="opts">${shuffle(c.keys).slice(0).map(k=>`<button data-a="opt|${esc(k[1])}">${k[1]}</button>`).join('')}</div>`);$('.bar').innerHTML=`<button class="round sm" data-a="speak|${esc(en)}|${c.pal}" aria-label="다시 듣기">${ic('again')}<span>다시</span></button>`;
      await say(en,c.pal);guard(id);for(;;){const a=await new Promise(r=>optR=r);guard(id);const b=[...document.querySelectorAll('.opts button')].find(x=>x.textContent===a);if(a===ko){b.className='hit';sound('ok');await wait(800);guard(id);break}b.disabled=true;status('다시 들어 보세요');await say(en,c.pal,true);guard(id)}}
    else{stageUI(m==='say'?'듣고 따라 말해요':'영어로 말해 볼까요?',i,steps.length,`<div class="face2">${charSVG(c.pal)}</div><p id="words" lang="en"></p><p class="ko">${ko}</p>`);await drill(id,en,c.pal,m==='say')}}
    S.prac[cid]=(S.prac[cid]||0)+1;addDeck(c.keys);save();sound('win');
    app.className='result';app.innerHTML=`<div class="top"><div class="pal">${charSVG(c.pal)}</div><div><h1>연습 끝!</h1><p>이제 ${josa(PALS[c.pal].ko,'이랑','랑')} 진짜로 통화해 볼까요?</p></div></div><div class="row"><button class="go" data-a="ring|${cid}|video">${ic('video')}화상통화</button><button class="go alt" data-a="ring|${cid}|phone">${ic('phone')}전화</button></div><button class="link" data-a="done">나중에 할래요</button>`;
  }catch(e){if(e!==STOP)throw e}
};
let optR;acts.opt=k=>optR&&optR(k);

/* 복습 */
const GAP=[1,3,7,14,30];
function review(){const d=dueCards(),all=Object.entries(S.deck);
  shell(`<header class="plain"><h1>복습</h1><p>${d.length?`오늘 다시 말해 볼 문장이 ${d.length}개 있어요.`:all.length?'오늘 복습할 문장은 없어요. 내일 또 만나요.':'통화나 연습을 하면 배운 문장이 여기에 모여요.'}</p>${d.length?`<button class="go big" data-a="rev">${ic('mic')}복습 시작 (${Math.min(8,d.length)}문장)</button>`:''}</header><main><ul class="keys">${all.map(([en,c])=>`<li><button data-a="speak|${esc(en)}|benny" aria-label="듣기">${ic('play')}</button><div><b lang="en">${esc(en)}</b><span>${c.ko}</span></div><i class="dots">${GAP.map((_,i)=>`<u class="${i<c.box?'on':''}"></u>`).join('')}</i></li>`).join('')}</ul></main>`)}
acts.rev=async()=>{const id=begin(),l=shuffle(dueCards()).slice(0,8);let good=0;
  try{for(let i=0;i<l.length;i++){const [en,c]=l[i];stageUI('영어로 뭐라고 할까요?',i,l.length,`<p class="ko big">${c.ko}</p><p id="words" lang="en"></p>`);const ok=await drill(id,en,'benny',false);good+=ok;c.box=ok?Math.min(5,c.box+1):0;c.due=dkey(addDays(new Date(),ok?GAP[c.box-1]:1));save()}
  mark('rev');sound('win');app.className='result';app.innerHTML=`<div class="top"><div class="pal">${charSVG('benny')}</div><div><h1>복습 끝!</h1><p>${good}문장을 기억해서 말했어요.</p></div></div><button class="go big" data-a="done">좋아요</button>`}catch(e){if(e!==STOP)throw e}};

/* 같이하기 */
function duo(){shell(`<header class="plain"><h1>${esc(josa(S.partner,'과','와'))} 같이하기</h1><p>역할을 나눠 맡고 번갈아 말해요. 빈칸은 마음대로 골라요.</p></header><main><div class="plays">${PLAYS.map(p=>`<button data-a="play|${p.id}"><em>${p.i}</em><b>${p.t}</b><small>${p.roles.join(' · ')}${S.plays[p.id]?` · ${S.plays[p.id]}번 함`:''}</small></button>`).join('')}</div>
 <section class="tri" ${S.adult?'hidden':''}><h2>셋이 함께 통화하기</h2><p>${esc(josa(S.partner,'이','가'))} 먼저 대답하고, 아이가 이어서 대답해요.</p><div class="nodes">${CALLS.filter(c=>c.id!=='story').slice(0,6).map(c=>`<button data-a="tri|${c.id}"><em>${c.i}</em><b>${c.t}</b><small>${PALS[c.pal].ko}</small></button>`).join('')}</div></section></main>`)}
acts.tri=id=>{together=true;acts.ring(id,'video')};
acts.play=id=>{const p=PLAYS.find(x=>x.id===id),me=S.name||'나';sheet(`<h2>${p.i} ${p.t}</h2><p>누가 어떤 역할을 할까요?</p><div class="roles">${[0,1].map(r=>`<button class="go ${r?'alt':''}" data-a="pgo|${id}|${r}"><span>${esc(me)} · ${p.roles[r]}</span><small>${esc(S.partner)} · ${p.roles[1-r]}</small></button>`).join('')}</div><p class="tip">부모님께: ${p.tip}</p>`)};
acts.pgo=async(pid,meR)=>{const id=begin(),p=PLAYS.find(x=>x.id===pid);meR=+meR;
  try{for(let i=0;i<p.l.length;i++){let [r,en,ko,pick]=p.l[i];const mine=r===meR,who=mine?(S.name||'나'):S.partner;
    const ui=b=>stageUI(`${esc(who) } · ${p.roles[r]}`,i,p.l.length,`<div class="turnface ${mine?'':'dad'}">${p.i}</div>${b}`);
    if(pick){ui(`<p id="words" lang="en">${esc(en.replace('{}','____'))}</p><div class="opts">${pick.map(x=>{const [e,k]=x.split('|');return `<button data-a="opt|${esc(x)}" ><b lang="en">${esc(e)}</b> ${k}</button>`}).join('')}</div>`.replace(/data-a="opt\|([^"|]*)\|/g,'data-a="opt2|$1|'));$('.bar').hidden=true;status('빈칸에 넣을 말을 골라요');const a=await new Promise(z=>optR=z);guard(id);const [e,k]=a.split('|');en=en.replace('{}',e);ko=ko.replace('{}',k)}
    ui(`<p id="words" lang="en"></p><p class="ko">${ko}</p>`);await drill(id,en,mine?'luna':'benny')}
    S.plays[pid]=(S.plays[pid]||0)+1;mark('play');sound('win');app.className='result';app.innerHTML=`<div class="top"><div class="stick">${p.i}</div><div><h1>역할극 끝!</h1><p>이번에는 역할을 바꿔 볼까요?</p></div></div><div class="row"><button class="go" data-a="pgo|${pid}|${1-meR}">역할 바꾸기</button><button class="go alt" data-a="done">그만하기</button></div>`;
  }catch(e){if(e!==STOP)throw e}};
acts.opt2=(e,k)=>optR&&optR(e+'|'+k);

/* 내 기록 */
function me(){const m=[...Array(35)].map((_,i)=>{const w=weekDays()[6];return addDays(w,i-34)}),n=Object.values(S.done).reduce((a,d)=>a+d.n,0);
  shell(`<header class="plain"><h1>${S.name?esc(S.name)+'의 ':''}기록</h1><div class="nums"><div><b>${n}번</b><span>통화</span></div><div><b>${S.words}</b><span>말한 영어 단어</span></div><div><b>${known().length}</b><span>만난 낱말</span></div><div><b>${weekStreak()}주</b><span>연속 약속 지키기</span></div></div></header><main>
  <section><h2>최근 5주</h2><div class="cal">${'월화수목금토일'.split('').map(d=>`<span>${d}</span>`).join('')}${m.map(d=>`<i class="${S.log[dkey(d)]?'on':''} ${dkey(d)===dkey()?'today':''} ${d>new Date()?'fut':''}">${d.getDate()}</i>`).join('')}</div></section>
  <section><h2>스티커 모음 ${Object.keys(S.done).length}/${CALLS.length}</h2><div class="album">${CALLS.map(c=>`<div class="${S.done[c.id]?'on':''}"><em>${S.done[c.id]?c.i:'?'}</em><span>${c.t}</span></div>`).join('')}</div></section>
  <section><h2>몬스터 도감 ${Object.keys(S.mon).length}/24</h2><div class="album mons">${MNAME.map((n,i)=>`<div class="${S.mon[i]?'on':''}">${monSVG(i)}<span>${S.mon[i]?n:'?'}</span></div>`).join('')}</div></section>
  ${S.stories.length?`<section><h2>내가 만든 이야기</h2><ul class="keys">${S.stories.map(s=>`<li><button data-a="speak|${esc(s.t)}|luna" aria-label="듣기">${ic('play')}</button><div><b lang="en">${esc(s.t)}</b><span>${s.d}</span></div></li>`).join('')}</ul></section>`:''}</main>`)}

/* 부모님 메뉴 */
function calURL(){const n=nextDate();let d=n?n.d:new Date();if(n&&n.late)d=addDays(d,7),d.setHours(...S.time.split(':').map(Number));const f=x=>dkey(x).replace(/-/g,'')+'T'+String(x.getHours()).padStart(2,'0')+String(x.getMinutes()).padStart(2,'0')+'00',by=S.days.map(x=>['SU','MO','TU','WE','TH','FR','SA'][x]).join(',');
  return 'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'곰곰 영어전화 시간',dates:f(d)+'/'+f(new Date(d.getTime()+15*6e4)),details:location.href.split(/[?#]/)[0],recur:'RRULE:FREQ=WEEKLY;BYDAY='+by,ctz:Intl.DateTimeFormat().resolvedOptions().timeZone})}
const LV=[['처음이에요','글자와 뜻, 그림 카드를 모두 보여 줘요'],['낱말은 알아요','막힐 때만 카드를 보여 주고, 문장으로 말하게 도와요'],['문장으로 말해요','한국어 뜻 없이 묻고, 이유까지 이어서 물어요']];
const LVA=[['떠듬떠듬 말해요','쉬운 문장으로 천천히, 카드를 함께 보여 줘요'],['일상 대화는 해요','보통 속도로 묻고, 막힐 때만 카드를 보여 줘요'],['꽤 자유롭게 말해요','한국어 뜻 없이 깊이 있게 물어요']];
const form=()=>`<label>${S.adult?'내 이름':'아이 영어 이름'}<input id="f-name" maxlength="14" autocomplete="off" placeholder="${S.adult?'예: Daniel':'예: Leo'}" value="${esc(S.name)}"></label><label>같이하는 사람<input id="f-partner" maxlength="6" autocomplete="off" value="${esc(S.partner)}"></label>
 <fieldset><legend>지금 영어는?</legend>${(S.adult?LVA:LV).map((l,i)=>`<label class="chk"><input type="radio" name="lv" id="f-lv${i+1}" value="${i+1}" ${S.level===i+1?'checked':''}><span><b>${i+1}단계 · ${l[0]}</b><small>${l[1]}</small></span></label>`).join('')}</fieldset>
 <fieldset><legend>공부하는 요일</legend><div class="dow">${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" id="f-d${d}" value="${d}" ${S.days.includes(d)?'checked':''}><span>${DN[d]}</span></label>`).join('')}</div></fieldset><label>공부 시간<input type="time" id="f-time" value="${S.time}"></label>`;
function readForm(){S.name=$('#f-name').value.replace(/[^\p{L}\p{N} '-]/gu,'').trim();S.partner=$('#f-partner').value.trim()||(S.adult?'아들':'아빠');S.level=+$('input[name=lv]:checked').value;const d=[...document.querySelectorAll('.dow input:checked')].map(x=>+x.value);if(d.length)S.days=d;S.time=$('#f-time').value||'19:30';S.set=true;save()}
function parent(){
  const cs=S.calls.slice(0,8);sheet(`<h2>부모님 메뉴</h2><form id="pf" onsubmit="return false">${form()}
  <label class="chk"><input type="checkbox" id="f-auto" ${S.auto?'checked':''}><span><b>단계 자동 조절</b><small>두 번 연속 잘하면 올리고, 많이 막히면 내려요</small></span></label>
  <label>AI 통화 목소리(기기에 있는 영어 목소리)<select id="f-voice"><option value="">자동으로 고르기</option>${voices.map(v=>`<option value="${esc(v.voiceURI)}" ${v.voiceURI===S.voice?'selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label></form>
  <h3>소리 확인</h3><div class="row"><button class="go alt" data-a="snd|app">연습·통화 목소리</button><button class="go alt" data-a="snd|ai">AI 통화 목소리</button></div><p class="tip" id="sndmsg" role="status">두 단추를 눌러 소리가 들리는지 확인해 주세요.</p>
  <div class="row"><button class="go" data-a="psave">저장</button><a class="go alt" href="${esc(calURL())}" target="_blank" rel="noopener">구글 캘린더에 약속 넣기</a></div>
  <p class="tip">앱을 닫아 두면 스스로 전화를 걸 수 없어요. 캘린더에 약속을 넣으면 시간에 맞춰 태블릿이나 휴대전화가 알려 줘요. 요일이나 시간을 바꿨다면 저장한 뒤 넣어 주세요.</p>
  ${aiPanel()}<h3>최근 통화</h3>${cs.length?cs.map(c=>`<details><summary>${c.d} · ${esc(c.t||byId(c.id)?.t)} · ${c.mode==='phone'?'전화':'화상'} ${Math.max(1,Math.round(c.sec/60))}분${c.id==='ai'?'':` · 한 번에 대답 ${Math.round(c.rate*100)}%`}</summary>${c.coach?`<p class="tip"><b>AI 요약:</b> ${esc(c.coach)}</p>`:''}<ul>${c.rec.map(r=>`<li>${r.q?`<span lang="en">${esc(r.q)}</span><br>`:''}<b lang="en">${esc(r.said||'(카드로 답함)')}</b></li>`).join('')}</ul></details>`).join(''):'<p>아직 통화 기록이 없어요.</p>'}
  <h3>알아 두세요</h3><p class="tip">친구들은 실제 사람이 아니에요. 주제 통화는 정해진 대화로 움직이고, AI를 켜면 자유 통화와 못 알아들은 대답을 AI가 도와요. 카메라 화면은 이 기기에서만 보이고 저장되거나 전송되지 않아요. 아이 목소리는 글자로 바꾸려고 브라우저의 음성 인식 서비스(크롬은 구글)로 보내질 수 있어요. 통화 기록은 이 기기에만 저장돼요.</p>
  <button class="link danger" data-a="wipe">지금 사용자 기록과 AI 키 지우기</button>`)}
const SNDHELP='AI 통화 목소리가 안 들리면 기기에 영어 목소리가 없는 거예요. 갤럭시 패드는 설정에서 "글자 읽어주기"를 검색해 기본 엔진을 Google로 바꾸고 영어 음성 데이터를 설치해 주세요. 아이패드는 설정의 손쉬운 사용에서 콘텐츠 말하기, 음성, 영어 순서로 들어가 받아 주세요.';
acts.snd=async k=>{const m=t=>{const e=$('#sndmsg');if(e)e.textContent=t};hush();const no=++sayNo,v=$('#f-voice');if(v)S.voice=v.value;m('말하고 있어요. 들리나요?');
  const ok=k==='app'?await playClips(findClips("Hello! It's me, Benny the bear!",'benny'),false,no):await deviceSay("Hello! I am your AI friend. Can you hear me?",PALS.benny,false,no);
  m(k==='app'?(ok?'소리가 안 들렸다면 기기의 미디어 음량을 올려 주세요.':'목소리 파일을 받지 못했어요. 인터넷 연결을 확인해 주세요.'):(ok?'들렸다면 괜찮아요. ':'기기가 영어로 말하지 못했어요. ')+SNDHELP)};
acts.psave=()=>{const lv=S.level;readForm();if(lv!==S.level)S.rates=[];S.auto=$('#f-auto').checked;S.voice=$('#f-voice').value;save();acts.shut();render();toast('저장했어요')};
let wipeAt=0;acts.wipe=b=>{if(Date.now()-wipeAt<5000){const ad=S.adult;localStorage.removeItem(KEYS[who]);loadS();S.adult=ad;save();A=aiFresh();cli=null;aiSave();acts.shut();render();start()}else{wipeAt=Date.now();b.textContent='정말 지울까요? 한 번 더 누르면 지워져요'}};
function start(){if(S.set)return;sheet(`<h2>곰곰 영어전화 준비하기</h2><p>${S.adult?'어른 수준의 내 기록을 따로 만들어요.':'부모님이 한 번만 정해 주세요.'} 나중에 바꿀 수 있어요.</p>${form()}<button class="go big" data-a="first">시작하기</button>`);$('.scrim').removeAttribute('data-a');$('.sheet .x').hidden=true}
acts.first=()=>{readForm();acts.shut();render()};

/* 약속 시간이 되면 앱이 열려 있을 때 전화가 온다 */
let snooze='';
setInterval(()=>{const n=nextDate(),k=dkey();if(!S.set||inCall||!over.hidden||snooze===k||!n||n.i||S.log[k])return;const late=Date.now()-n.d;if(late>=0&&late<36e5){snooze=k;together=false;acts.ring(nextCall().id,'video')}},5000);
/* 첫 화면은 ai.js까지 읽은 뒤 그린다 */
addEventListener('DOMContentLoaded',()=>{render();start()});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
