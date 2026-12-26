/* 말하는 단어장과 놀이. 틀린 말은 자주, 아는 말은 드물게 다시 나온다(1·3·7·14·30일) */
const wordsOf=()=>[...(S.packs||[]).flatMap(p=>p.w),...VOCAB];
const findV=w=>wordsOf().find(x=>x.w===w);
const isDue=v=>v&&v.due<=dkey();
const dueW=()=>wordsOf().filter(x=>isDue(S.v[x.w]));
const known=()=>wordsOf().filter(x=>S.v[x.w]);
const vlv=()=>S.vl||(S.adult?6:1);
const newW=n=>{const f=l=>VOCAB.filter(x=>x.l===l&&!S.v[x.w]);let o=(S.packs||[]).flatMap(p=>p.w).filter(x=>!S.v[x.w]).slice(0,3);for(let l=vlv();l<=8&&o.length<n;l++)o=o.concat(shuffle(f(l)));for(let l=vlv()-1;l>0&&o.length<n;l--)o=o.concat(shuffle(f(l)));return o.slice(0,n)};
const sents=it=>[...it.s,...((S.v[it.w]||{}).s||[])];
const sentOf=it=>{const l=sents(it),v=S.v[it.w];return l[(v?v.n:0)%l.length]};
const cut=s=>{const m=s.match(/^(.*?)\[(.+?)\](.*)$/);return m?[m[1],m[2],m[3]]:['',s,'']};
const plain=s=>s.replace(/[\[\]]/g,''),markup=s=>{const [a,b,c]=cut(s);return `${esc(a)}<mark>${esc(b)}</mark>${esc(c)}`};
const wk0=(d=new Date())=>dkey(weekDays(d)[0]);
function points(n){const k=wk0();S.pts[k]=(S.pts[k]||0)+n;S.xp+=n}
function gems(n){S.gem+=n}
function learned(it,ok,first){const v=S.v[it.w]=S.v[it.w]||{b:0,n:0,ok:0};v.n++;if(first){v.b=Math.min(5,v.b+1);v.ok++;v.due=dkey(addDays(new Date(),GAP[v.b-1]))}else{v.b=ok?Math.max(1,v.b):0;v.due=dkey(addDays(new Date(),1))}save()}
/* 한 단계 낱말의 80%를 두 번 넘게 맞히면 다음 단계로 */
function levelUp(){const l=vlv(),a=VOCAB.filter(x=>x.l===l);if(l<8&&a.filter(x=>(S.v[x.w]||{}).b>=2).length>=a.length*.8){S.vl=l+1;gems(30);save();return true}}
const other=()=>{try{return{...fresh(),...JSON.parse(localStorage.getItem(KEYS[who==='kid'?'dad':'kid'])||'{}')}}catch(e){return fresh()}};

/* 문제 화면 */
let combo=0;
const heroMini=()=>`<div class="face2">${charSVG(S.adult?'luna':'benny')}</div>`;
function qUI(title,n,t,body,extra=''){stageUI(title,n,t,body+'<div id="fb"></div>');$('.dtop').insertAdjacentHTML('beforeend',`${extra}<b class="combo" ${combo>1?'':'hidden'}>${combo}연속</b>`)}
const heardAns=(ans,it,alts)=>[ans,it.w].some(a=>{const tk=norm(a).split(' ');return alts.some(x=>{const h=norm(x).split(' ');return tk.every(t=>h.some(y=>near(y,t)))})});
const letters=a=>a.split(' ').map(w=>w[0]+'_'.repeat(Math.max(1,w.length-1))).join(' ');
function tiles(it,ans){const same=shuffle(wordsOf().filter(x=>x.w!==it.w&&Math.abs(x.l-it.l)<2)),l=shuffle([{t:ans,ok:1,ko:it.ko},...same.slice(0,3).map(x=>({t:x.w,ko:x.ko}))]);return l.map(x=>({e:'',t:x.t,ko:'',ok:x.ok,say:x.t}))}
/* 빈칸 채워 말하기: 못 알아들으면 첫 글자, 그다음 보기를 보여 준다 */
async function qBlank(id,it,n,t,title='빈칸에 들어갈 말은?',extra=''){
  const [en,ko]=sentOf(it),[a,ans,b]=cut(en);let miss=0,hinted=false,heard='';
  qUI(title,n,t,`<div class="pic">${it.e}</div><p class="ko q">${markup(ko)}</p><p id="words" lang="en">${esc(a)}<span class="gap" id="gap">${'&nbsp;'.repeat(Math.max(4,ans.length+2))}</span>${esc(b)}</p>`,extra);
  cards=tiles(it,ans);$('#cards').className='tiles';
  const letter=()=>{$('#gap').textContent=letters(ans);hinted=true};let ok=false;
  for(;;){
    if(micOff)showCards(true);
    const r=await hear(id);if(r.off&&$('#said'))$('#said').hidden=true;
    if(r.pressed==='time')return{time:true};
    if(r.pressed==='again'){await say(`${a} hmm ${b}`,'benny');guard(id);continue}
    if(r.pressed){if(hinted)showCards(true);else letter();continue}
    if(r.tap>0){const c=cards[r.tap-1];if(c.ok){ok=true;hinted=true;break}cards=cards.filter(x=>x!==c);showCards(true);status('다른 말을 골라 볼까요?');miss++;continue}
    if(r.tap){showCards(true);continue}
    heard=r.alts[0];S.words+=norm(heard).split(' ').length;
    if(heardAns(ans,it,r.alts)){ok=true;break}
    miss++;sound('no');if(miss===1){letter();status('첫 글자를 보여 줄게요. 문장 전체로 말해도 좋아요')}else if(miss===2){showCards(true);status('보기에서 골라 말해 보세요')}else break;
    await wait(900);guard(id);
  }
  showCards(false);live('');const first=ok&&!miss&&!hinted;
  $('#gap').textContent=ans;$('#gap').className='gap '+(ok?'hit':'bad');
  if(ok){combo=first?combo+1:0;sound(first?'ok':'soft');status(first?rnd(['딱 맞아요!','바로 그거예요!','멋져요!']):'좋아요, 맞았어요!')}else{combo=0;status(`정답은 ${ans}`)}
  await say(plain(en),'benny');guard(id);
  if(!first&&!extra)await feedback(id,it,en,ko,heard);
  return{ok,first}
}
async function feedback(id,it,en,ko,heard){
  $('.bar').hidden=true;$('#fb').innerHTML=`<div class="fb"><b lang="en">${esc(it.w)}</b> <span>${esc(it.ko)}</span><p id="why"></p><div class="row">${aiOn()?'<button class="go alt" data-a="opt|why">왜 그런지 AI에게 묻기</button>':''}<button class="go" data-a="opt|next">다음</button></div></div>`;
  for(;;){const a=await new Promise(r=>optR=r);guard(id);if(a!=='why')return;const w=$('#why');w.textContent='AI가 생각하고 있어요';try{const r=await whyAI(it,plain(en),plain(ko),heard);guard(id);w.textContent=clean(r.ko)}catch(e){if(e===STOP)throw e;guard(id);w.textContent=aiErr(e)}}
}
async function qMeet(id,it,n,t){const [en,ko]=it.s[0];qUI('새 낱말을 만나요',n,t,`<div class="pic">${it.e}</div><p id="words" lang="en"></p><p class="ko q">${esc(it.ko)}</p><p class="ex"><span lang="en">${markup(en)}</span><br>${esc(plain(ko))}</p>`);await drill(id,it.w,'benny',true);return{meet:true}}
async function qPick(id,it,n,t){const p=shuffle([it,...shuffle(VOCAB.filter(x=>x.pic&&x.w!==it.w&&x.e!==it.e&&x.l<=Math.max(3,it.l))).slice(0,3)]);let miss=0;
  qUI('잘 듣고 그림을 골라요',n,t,`${heroMini()}<div class="opts pics">${p.map(x=>`<button data-a="opt|${esc(x.w)}" aria-label="${esc(x.ko)}">${x.e}</button>`).join('')}</div>`);$('.bar').innerHTML=`<button class="round sm" data-a="speak|${esc(it.w)}|benny" aria-label="다시 듣기">${ic('again')}<span>다시</span></button>`;
  await say(it.w,'benny');guard(id);
  for(;;){const a=await new Promise(r=>optR=r);guard(id);const b=[...document.querySelectorAll('.pics button')][p.findIndex(x=>x.w===a)];if(a===it.w){b.className='hit';break}b.disabled=true;miss++;sound('no');await say(it.w,'benny',true);guard(id)}
  sound('ok');combo=miss?0:combo+1;status(`${it.w} · ${it.ko}`);await wait(1000);guard(id);return{ok:true,first:!miss}}
/* 낱말 카드를 차례로 놓아 문장 만들기 */
async function qOrder(id,en,ko,n,t){en=plain(en);const w=en.split(' ');let at=0,miss=0;const sh=shuffle(w.map((x,i)=>i));
  qUI('카드를 차례로 놓아요',n,t,`<p class="ko q">${markupOr(ko)}</p><p id="words" lang="en" class="build">&nbsp;</p><div class="blocks" lang="en">${sh.map(i=>`<button data-a="opt|${i}">${esc(w[i])}</button>`).join('')}</div>`);$('.bar').innerHTML='';
  const bs=[...document.querySelectorAll('.blocks button')];
  while(at<w.length){const i=+await new Promise(r=>optR=r);guard(id);const b=bs[sh.indexOf(i)];if(w[i]===w[at]){b.disabled=true;at++;$('#words').textContent=w.slice(0,at).join(' ');tone(520+at*60,0,.12)}else{miss++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');sound('no');if(miss>2)status(`다음 말은 "${w[at]}"`)}}
  sound('ok');combo=miss?0:combo+1;$('#words').classList.add('done');status('이제 소리 내어 읽어 봐요');await say(en,'benny');guard(id);
  $('.bar').innerHTML=micBar();cards=[{e:'🔊',t:en,ko:'듣고 따라 하기',say:en}];const r=await hear(id);if(r.alts)S.words+=norm(r.alts[0]).split(' ').length;sound('ok');return{ok:true,first:miss<2}}
const markupOr=k=>/\[/.test(k)?markup(k):esc(k);
const micBar=()=>`<button class="round sm" data-a="repeat" aria-label="다시 듣기">${ic('again')}<span>다시</span></button><button class="round mic" data-a="mic" aria-label="말하기">${ic('mic')}</button><button class="round sm" data-a="hint" aria-label="넘기기">${ic('play')}<span>넘기기</span></button>`;
async function qLine(id,en,ko,n,t,kind){en=plain(en);qUI(kind==='hear'?'귀로 듣고 따라 말해요':'영어로 말해 볼까요?',n,t,`${kind==='hear'?heroMini():''}<p id="words" lang="en"></p><p class="ko q">${kind==='hear'?'':markupOr(ko)}</p>`);
  if(kind==='hear'){$('#words').hidden=true;status('글자 없이 들어 보세요');await say(en,'benny');guard(id)}
  const ok=await drill(id,en,'benny',false);$('.ko.q').innerHTML=markupOr(ko);combo=ok?combo+1:0;return{ok,first:ok}}
async function qGram(id,g,q,n,t,extra){const [en,ko]=q,[a,o,b]=cut(en),op=o.split('|'),ans=op[0];let miss=0;
  qUI('알맞은 말을 골라요',n,t,`<p class="ko q">${esc(ko)}</p><p id="words" lang="en">${esc(a)}<span class="gap" id="gap">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>${esc(b)}</p><div class="opts three" lang="en">${shuffle(op).map(x=>`<button data-a="opt|${esc(x)}">${esc(x)}</button>`).join('')}</div>`);$('.bar').innerHTML='';
  for(;;){const x=await new Promise(r=>optR=r);guard(id);const bt=[...document.querySelectorAll('.opts button')].find(y=>y.textContent===x);if(x===ans){bt.className='hit';break}bt.disabled=true;miss++;sound('no');$('#fb').innerHTML=`<p class="fb">${esc(g.tip)}</p>`}
  const full=a+ans+b;$('.opts').remove();$('.bar').innerHTML=micBar();sound('ok');combo=miss?0:combo+1;await drill(id,full,'benny',true);return{ok:true,first:!miss}}

/* 끝난 뒤 보상 */
function reward(kind,title,sub,pt,gm,again,extra='',pic=''){points(pt);gems(gm);mark(kind);const up=kind==='word'&&levelUp();save();sound('win');
  app.className='result';app.innerHTML=`${confetti()}<div class="top"><div class="pal">${pic||charSVG(S.adult?'luna':rnd(Object.keys(PALS)))}</div><div><h1>${title}</h1><p>${sub}</p></div></div><div class="nums"><div><b>+${pt}</b><span>점수</span></div><div><b>+${gm}</b><span>보석</span></div><div><b>${S.pts[wk0()]}</b><span>이번 주 점수</span></div></div>${up?`<p class="up">단어 ${S.vl}단계 "${LVNAME[S.vl-1]}"가 됐어요! 보석 30개도 받았어요.</p>`:''}${extra}<div class="row">${again||''}<button class="go ${again?'alt':''}" data-a="done">좋아요</button></div>`;scrollTo(0,0)}
const confetti=()=>`<div class="conf" aria-hidden="true">${[...Array(26)].map((_,i)=>`<i style="left:${i*3.9}%;background:${['#ffcf33','#f04a3e','#2f6fe0','#1f9d57','#ff93bd'][i%5]};animation-delay:${(i*7%10)/12}s"></i>`).join('')}</div>`;
const go=f=>f.catch(e=>{if(e!==STOP)throw e});

/* 오늘의 학습 */
acts.learn=pack=>go((async()=>{
  const p=pack&&(S.packs||[]).find(x=>x.id===pack),rev=p?p.w.filter(x=>isDue(S.v[x.w])):shuffle(dueW()).slice(0,8),nw=p?p.w.filter(x=>!S.v[x.w]).slice(0,6):newW(Math.max(4,10-rev.length));
  let l=[...rev];if(p&&!l.length&&!nw.length)l=p.w.slice(0,8);
  const id=begin();combo=0;freshAI(rev);
  const q=[];l.forEach(it=>{const b=(S.v[it.w]||{}).b||0,r=Math.random();q.push([b>=3?(r<.5?'line':'order'):b===2?(r<.4?'hear':r<.7?'order':'blank'):(it.pic&&!S.adult&&r<.3?'pick':'blank'),it])});
  nw.forEach((it,i)=>{if(S.adult)q.splice(Math.min(q.length,i*2),0,['blank',it]);else{const k=Math.min(q.length,i*3);q.splice(k,0,['meet',it]);q.splice(Math.min(q.length,k+2),0,['blank',it])}});
  let n=0,pt=0,good=0,cnt=0,best=0;const wrong=[];
  while(n<q.length){const [k,it,re]=q[n],[en,ko]=sentOf(it),T=q.length;let r;
    if(k==='meet')r=await qMeet(id,it,n,T);else if(k==='pick')r=await qPick(id,it,n,T);else if(k==='order')r=await qOrder(id,en,ko,n,T);else if(k==='hear'||k==='line')r=await qLine(id,en,ko,n,T,k);else r=await qBlank(id,it,n,T);
    n++;if(r.meet)continue;best=Math.max(best,combo);
    if(!re){cnt++;learned(it,r.ok,r.first);pt+=r.first?10:r.ok?5:1;good+=!!r.first;if(!r.first){wrong.push(it);q.push(['blank',it,true])}}}
  save();reward('word','오늘의 학습 끝!',`${cnt}문제 가운데 ${good}문제를 한 번에 맞혔어요.${best>2?` 최고 ${best}연속!`:''}`,pt,5+good,`<button class="go" data-a="learn${pack?'|'+pack:''}">더 하기</button>`,wrong.length?`<h2>내일 다시 만날 말</h2><ul class="keys">${wrong.map(wordLi).join('')}</ul>`:'');
})());
const wordLi=it=>`<li><button data-a="speak|${esc(it.w)}|benny" aria-label="듣기">${ic('play')}</button><div><b lang="en">${esc(it.w)}</b><span>${it.e} ${esc(it.ko)}</span></div><i class="dots">${GAP.map((_,i)=>`<u class="${i<((S.v[it.w]||{}).b||0)?'on':''}"></u>`).join('')}</i></li>`;

/* 단계 찾기: 맞히면 어려워지고 틀리면 쉬워진다 */
acts.level=()=>go((async()=>{const id=begin();let l=S.adult?5:2;const seen=new Set,tr=[];combo=0;const N=12;
  for(let n=0;n<N;n++){const it=rnd(VOCAB.filter(x=>x.l===l&&!seen.has(x.w)));seen.add(it.w);const [en,ko]=it.s[0],[a,ans,b]=cut(en),op=shuffle([ans,...shuffle(VOCAB.filter(x=>x.l===l&&x.w!==it.w)).slice(0,3).map(x=>x.w)]);
    qUI('나는 몇 단계일까요?',n,N,`<p class="ko q">${markup(ko)}</p><p id="words" lang="en">${esc(a)}<span class="gap" id="gap">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>${esc(b)}</p><div class="opts two" lang="en">${op.map(x=>`<button data-a="opt|${esc(x)}">${esc(x)}</button>`).join('')}</div><button class="link" data-a="opt|">잘 모르겠어요</button>`);$('.bar').innerHTML='';
    const x=await new Promise(r=>optR=r);guard(id);const ok=x===ans;$('#gap').textContent=ans;$('#gap').className='gap '+(ok?'hit':'bad');sound(ok?'ok':'soft');tr.push(ok?l+.5:l-.5);l=Math.min(8,Math.max(1,l+(ok?1:-1)));await say(plain(en),'benny');guard(id)}
  const t=tr.slice(4);S.vl=Math.min(8,Math.max(1,Math.round(t.reduce((x,y)=>x+y,0)/t.length)));save();
  reward('test',`단어 ${S.vl}단계, ${LVNAME[S.vl-1]}!`,'이 단계에 맞춰 문제를 내 줄게요. 잘하면 저절로 올라가요.',20,10,`<button class="go" data-a="learn">오늘의 학습 하기</button>`)})());

/* 몬스터 배틀: 말할 때마다 공격 */
const battlePool=()=>{const k=known();return shuffle([...k,...VOCAB.filter(x=>x.l<=vlv()&&!S.v[x.w])].slice(0,Math.max(40,k.length)))};
acts.battle=()=>go((async()=>{const id=begin();combo=0;const un=MNAME.map((_,i)=>i).filter(i=>!S.mon[i]),m=un.length?rnd(un):rnd(MNAME.map((_,i)=>i));let hp=100,life=3,n=0,pt=0;const pool=battlePool();
  const top=()=>`<div class="arena"><div class="life" aria-label="남은 하트 ${life}">${'❤️'.repeat(life)}${'🤍'.repeat(3-life)}</div><div class="hp"><span>${MNAME[m]}</span><i><u style="width:${hp}%"></u></i></div>${monSVG(m)}</div>`;
  while(hp>0&&life>0){const it=pool[n++%pool.length];
    const pr=qBlank(id,it,100-hp,100,'말해서 공격!','<b class="aib">배틀</b>');$('.pic').outerHTML=top();const r=await pr;
    const mo=$('.mon');if(r.ok){const d=r.first?20+Math.min(20,combo*4):10;hp=Math.max(0,hp-d);pt+=r.first?10:5;mo.classList.add('hurt');$('.hp u').style.width=hp+'%';$('.arena').insertAdjacentHTML('beforeend',`<b class="dmg">${r.first&&combo>2?'강타! ':''}-${d}</b>`);sound('hit')}
    else{life--;mo.classList.add('atk');$('.life').textContent='❤️'.repeat(life)+'🤍'.repeat(3-life);sound('no')}
    if(!S.v[it.w]||isDue(S.v[it.w]))learned(it,r.ok,r.first);await wait(1100);guard(id)}
  const win=hp<=0,isNew=win&&!S.mon[m];if(win)S.mon[m]=(S.mon[m]||0)+1;save();
  reward('game',win?`${MNAME[m]}를 잡았어요!`:`${josa(MNAME[m],'이','가')} 도망갔어요`,win?(isNew?`몬스터 도감 ${Object.keys(S.mon).length}/24`:'또 만난 친구예요. 보석을 더 받았어요.'):'괜찮아요. 한 번 더 만나러 가요!',pt,win?(isNew?15:20):3,'<button class="go" data-a="battle">한 판 더</button>','',win?monSVG(m,'char'):'')})());

/* 1분 말하기 */
acts.speed=()=>go((async()=>{const id=begin();const pool=shuffle([...known(),...VOCAB.filter(x=>x.l<=vlv())].filter((x,i,a)=>a.findIndex(y=>y.w===x.w)===i&&(S.adult||x.pic||S.v[x.w])));let n=0,sc=0,left=60,over=false;combo=0;
  app.className='drill';app.innerHTML=`<div class="dtop"><button data-a="hang" aria-label="그만하기">${ic('close')}</button><div class="prog"><i id="tbar" style="width:100%"></i></div><b class="combo" id="sc">0개</b></div><h2>1분 동안 몇 개나 말할까요?</h2><div class="pic huge" id="sp"></div><p class="ko big" id="sk"></p><p id="words" lang="en">&nbsp;</p><p id="live" hidden></p><p id="status"></p><div class="bar"><button class="round mic" data-a="mic" aria-label="말하기">${ic('mic')}</button><button class="round sm" data-a="hint" aria-label="넘기기">${ic('play')}<span>넘기기</span></button></div><div id="cards" hidden></div><button id="said" data-a="said" hidden>말했어요</button>`;
  clock=setInterval(()=>{if(id!==run)return clearInterval(clock);left--;$('#tbar').style.width=left/60*100+'%';if(left<=0){clearInterval(clock);over=true;if(waiter)waiter({pressed:'time'})}},1000);
  while(!over){const it=pool[n++%pool.length];$('#sp').textContent=it.e;$('#sk').textContent=it.ko;$('#words').innerHTML='&nbsp;';live('');cards=[];let tries=0;
    while(!over){const r=await hear(id);if(over)break;if(r.pressed||r.tap){if(r.tap===-1){sc++;sound('ok')}break}S.words+=norm(r.alts[0]).split(' ').length;if(heardAns(it.w,it,r.alts)){sc++;sound('ok');break}sound('no');if(++tries>1)break}
    $('#sc').textContent=sc+'개';$('#words').textContent=it.w;await wait(350);guard(id)}
  hush();const rec=sc>(S.best||0);if(rec)S.best=sc;
  reward('game',`1분 동안 ${sc}개!`,rec&&sc?'새 최고 기록이에요!':`최고 기록은 ${S.best||0}개예요.`,sc*3,3+Math.min(12,sc),'<button class="go" data-a="speed">다시 도전</button>')})());

/* 가족 대결: 서로 자기 단계의 문제를 푼다 */
acts.duel=()=>go((async()=>{const id=begin(),o=other(),me=S.name||(S.adult?'아빠':'나'),you=o.name||S.partner,sc=[0,0],ol=o.vl||(o.adult?6:1),pl=[battlePool(),shuffle(VOCAB.filter(x=>x.l===ol))];combo=0;const N=10;
  for(let n=0;n<N;n++){const k=n%2,it=pl[k][n>>1];combo=0;const pr=qBlank(id,it,n,N,`${esc(k?you:me)} 차례`,`<b class="combo">${sc[0]} : ${sc[1]}</b>`);$('.pic').classList.add(k?'blue':'pink');const r=await pr;sc[k]+=r.first?20:r.ok?10:0;await wait(600);guard(id)}
  if(o.set){o.pts[wk0()]=(o.pts[wk0()]||0)+sc[1];try{localStorage.setItem(KEYS[who==='kid'?'dad':'kid'],JSON.stringify(o))}catch(e){}}
  reward('game',sc[0]===sc[1]?'비겼어요!':`${esc(sc[0]>sc[1]?me:you)} 승리!`,`${esc(me)} ${sc[0]}점, ${esc(you)} ${sc[1]}점`,sc[0],10,'<button class="go" data-a="duel">한 판 더</button>')})());

/* 표현, 문법 */
const pats=()=>S.adult?[...ADULT_PATTERNS,...PATTERNS.slice(6)]:PATTERNS;
acts.pat=pid=>go((async()=>{const id=begin(),p=pats().find(x=>x.id===pid),k=['hear','order','line','line'];let g=0;combo=0;for(let i=0;i<4;i++){const [en,ko]=p.s[i],r=k[i]==='order'?await qOrder(id,en,ko,i,4):await qLine(id,en,ko,i,4,k[i]);g+=!!r.first}addDeck(p.s);S.pat[pid]=Math.max(S.pat[pid]||0,g);reward('word',`"${esc(p.p)}" 익혔어요!`,'네 문장을 복습에도 넣어 뒀어요.',g*10,3+g)})());
acts.gram=gid=>go((async()=>{const id=begin(),g=GRAMMAR.find(x=>x.id===gid);let k=0;combo=0;
  app.className='drill';app.innerHTML=`<div class="dtop"><button data-a="hang" aria-label="그만하기">${ic('close')}</button></div>${heroMini()}<h2>${g.t}</h2><p class="ko">${g.tip}</p><p lang="en" class="ex">${esc(g.q[0][0].replace(/\[(.+?)\|.*\]/,'$1'))}</p><button class="go big" data-a="opt|go">문제 풀기</button>`;await new Promise(r=>optR=r);guard(id);
  for(let i=0;i<g.q.length;i++){const r=await qGram(id,g,g.q[i],i,g.q.length);k+=!!r.first}S.gr[gid]=Math.max(S.gr[gid]||0,k);reward('word','문법 카드 완성!',`${g.q.length}문제 가운데 ${k}문제를 한 번에 맞혔어요.`,k*10,3+k)})());

/* 단어 화면 */
function words(){
  warm('benny','w'+vlv());
  const d=dueW().length,o=other(),mine=S.pts[wk0()]||0,his=o.set?(o.pts||{})[wk0()]||0:0,mx=Math.max(mine,his,1),l=vlv(),lw=VOCAB.filter(x=>x.l===l),ld=lw.filter(x=>(S.v[x.w]||{}).b>=2).length,mk=known().length;
  const star=(m,n)=>'★'.repeat(m||0)+'☆'.repeat(n-(m||0));
  shell(`<header class="wtop"><div class="pal">${charSVG(S.adult?'luna':'rex')}</div><div class="card"><p>${S.vl?`단어 ${l}단계 · ${LVNAME[l-1]}`:'먼저 내 단계를 찾아볼까요?'}</p><h1>말하는 단어장</h1>${S.vl?`<div class="prog"><i style="width:${ld/lw.length*100}%"></i></div><p class="sub">이 단계 ${ld}/${lw.length} · 지금까지 만난 낱말 ${mk}개</p>`:''}
   <div class="row"><button class="go" data-a="${S.vl?'learn':'level'}">${ic('mic')}${S.vl?`오늘의 학습${d?` (복습 ${Math.min(8,d)})`:''}`:'단계 찾기'}</button>${S.vl?'':'<button class="go alt" data-a="learn">바로 시작</button>'}</div></div><button class="whob" data-a="who">${ic('two')}<span>${esc(S.name||(S.adult?'아빠':'아이'))}</span></button><button class="gem" data-a="shop" aria-label="꾸미기">💎 ${S.gem}</button></header>
  <main><section class="unit"><h2>놀이</h2><div class="nodes games"><button data-a="battle" class="g1">${monSVG(Object.keys(S.mon).length%24)}<b>몬스터 배틀</b><small>말로 공격해서 잡아요 · ${Object.keys(S.mon).length}/24</small></button><button data-a="speed" class="g2"><em>⏱️</em><b>1분 말하기</b><small>최고 ${S.best||0}개</small></button><button data-a="duel" class="g3"><em>🥊</em><b>${esc(josa(S.partner,'과','와'))} 대결</b><small>서로 자기 단계 문제로</small></button></div></section>
  <section class="board"><h2>이번 주 우리 집 점수</h2>${[[S.name||(S.adult?'아빠':'나'),mine,'#f04a3e'],[o.name||S.partner,his,'#2f6fe0']].map(([n,v,c])=>`<div><b>${esc(n)}</b><i><u style="width:${v/mx*100}%;background:${c}"></u></i><span>${v}점</span></div>`).join('')}${o.set?'':`<p>화면 왼쪽 위에서 사용자를 바꾸면 ${esc(S.partner)} 기록이 따로 쌓여요.</p>`}</section>
  <section class="unit"><h2>AI 맞춤 단어장</h2><p class="lead">${aiOn()?'좋아하는 주제를 말하면 내 단계에 맞는 새 낱말을 만들어 줘요.':aiWhy()+'. 켜면 좋아하는 주제로 단어장을 만들 수 있어요.'}</p><div class="nodes"><button data-a="packs" class="add"><em>✨</em><b>새 단어장</b><small>공룡, 우주, 무엇이든</small></button>${(S.packs||[]).slice(0,8).map(p=>`<button data-a="learn|${p.id}"><em>${esc(p.e)}</em><b>${esc(p.t)}</b><small>${p.w.filter(x=>S.v[x.w]).length}/${p.w.length} 배움</small></button>`).join('')}</div></section>
  <section class="unit"><h2>오늘의 표현</h2><div class="strip">${pats().map(p=>`<button data-a="pat|${p.id}"><em>${p.e}</em><b lang="en">${esc(p.p)}</b><small>${p.ko}</small><span>${star(S.pat[p.id],4)}</span></button>`).join('')}</div></section>
  <section class="unit"><h2>문법 카드</h2><div class="strip">${GRAMMAR.map(g=>`<button data-a="gram|${g.id}"><em>${g.e}</em><b>${g.t}</b><span>${star(S.gr[g.id],4)}</span></button>`).join('')}</div></section>
  <section class="unit"><h2>더 보기</h2><div class="row"><button class="go alt" data-a="tab|review">문장 복습${dueCards().length?` (${dueCards().length})`:''}</button><button class="go alt" data-a="mywords">내 낱말 ${mk}개</button><button class="go alt" data-a="level">단계 다시 찾기</button><button class="go alt" data-a="shop">꾸미기</button></div></section></main>`)}
acts.mywords=()=>sheet(`<h2>내 낱말</h2><p class="tip">점이 많을수록 오래 기억한 말이에요.</p><ul class="keys">${known().map(wordLi).join('')||'<li>아직 없어요. 오늘의 학습을 해 보세요.</li>'}</ul>`);

/* 꾸미기 */
let shopPal='benny';
acts.shop=()=>{sheet(`<h2>꾸미기</h2><p class="gemline">💎 ${S.gem}</p><div class="pals shopp">${Object.keys(PALS).map(k=>`<button data-a="shopp|${k}" class="${k===shopPal?'on':''}"><svg class="face" viewBox="40 0 320 370">${ART[k]}</svg><span>${PALS[k].ko}</span></button>`).join('')}</div><div class="mirror">${charSVG(shopPal)}</div><div class="items">${ITEMS.map(i=>{const own=S.own.includes(i.id),on=S.wear[shopPal]===i.id;return `<button data-a="item|${i.id}" class="${on?'on':''}"><svg viewBox="80 -70 240 150">${i.v}</svg><b>${i.n}</b><small>${on?'쓰고 있어요':own?'써 보기':`💎 ${i.c}`}</small></button>`}).join('')}</div>`);fitItems()};
/* 소품 그림을 칸에 꽉 차게 맞춘다 */
const fitItems=()=>document.querySelectorAll('.items svg').forEach(v=>{const b=v.getBBox();v.setAttribute('viewBox',`${b.x-6} ${b.y-6} ${b.width+12} ${b.height+12}`)});
acts.shopp=k=>{shopPal=k;acts.shop()};
acts.item=k=>{const i=ITEMS.find(x=>x.id===k);if(!S.own.includes(k)){if(S.gem<i.c)return toast(`보석이 ${i.c-S.gem}개 더 필요해요`);S.gem-=i.c;S.own.push(k);sound('win')}S.wear[shopPal]=S.wear[shopPal]===k?'':k;save();const y=$('.sheet').scrollTop;acts.shop();$('.sheet').scrollTop=y;if(!inCall)render()};

/* 오늘의 할 일 */
function quests(){const l=S.log[dkey()]||{},q=[['word','🗂️','단어 공부','tab|words'],['call','📞','친구와 통화',`ring|${nextCall().id}|video`],['game','👾','놀이 한 판','battle']],n=q.filter(x=>l[x[0]]).length,got=S.chest===dkey();
  return `<section class="quest"><h2>오늘의 할 일 ${n}/3</h2><div>${q.map(([k,e,t,a])=>`<button data-a="${a}" class="${l[k]?'ok':''}"><em>${l[k]?'✅':e}</em>${t}</button>`).join('')}<button data-a="chest" class="chest ${n===3&&!got?'ready':''}" ${n<3||got?'disabled':''}><em>${got?'📭':'🎁'}</em>${got?'내일 또 열려요':'보물상자'}</button></div></section>`}
acts.chest=()=>{S.chest=dkey();gems(30);save();sound('win');render();toast('보석 30개를 받았어요!')};

/* 사용자 바꾸기 */
acts.who=()=>{const o=other(),n=(s,d)=>esc(s.name||d),kid=who==='kid'?S:o,dad=who==='dad'?S:o;sheet(`<h2>누가 공부할까요?</h2><div class="whos"><button data-a="be|kid" class="${who==='kid'?'on':''}"><svg class="face" viewBox="40 0 320 370">${ART.rex}</svg><b>${n(kid,'아이')}</b><small>${kid.set?`단어 ${kid.vl||'?'}단계 · 💎 ${kid.gem}`:'새로 시작'}</small></button><button data-a="be|dad" class="${who==='dad'?'on':''}"><svg class="face" viewBox="40 0 320 370">${ART.luna}</svg><b>${n(dad,'아빠')}</b><small>${dad.set?`단어 ${dad.vl||'?'}단계 · 💎 ${dad.gem}`:'어른 수준으로 시작'}</small></button></div><p class="tip">점수, 단계, 복습은 따로 쌓여요.</p>`)};
acts.be=w=>{acts.shut();if(w===who)return;setWho(w);together=false;render();start()};
