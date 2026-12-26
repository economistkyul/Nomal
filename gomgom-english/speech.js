/* 말하기(녹음과 TTS), 듣기(SpeechRecognition), 알아듣기 */
const synth=window.speechSynthesis,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let voices=[],keepU=null,rec=null,micOff=!SR,netErr=0;
const loadVoices=()=>{voices=(synth?synth.getVoices():[]).filter(v=>/^en/i.test(v.lang))};
if(synth){loadVoices();synth.onvoiceschanged=loadVoices}
const pickVoice=()=>voices.find(v=>v.voiceURI===S.voice)||voices.find(v=>/en.US/i.test(v.lang)&&/google|natural|samantha|aria|jenny/i.test(v.name))||voices.find(v=>/en.US/i.test(v.lang))||voices[0];
/* 목소리는 두 가지다. 정해진 문장은 앱에 녹음해 둔 소리(voice/)를 쓰고, AI가 그때 지은 문장만 기기의 음성 기능을 쓴다.
   기기에 영어 목소리가 없으면 아무 소리도 안 나는 일이 있어서 녹음을 먼저 찾는다. */
const vkey=s=>s.toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ').trim();
const splitS=t=>/^You can say: ./.test(t)?['You can say:',...splitS(t.slice(13))]:(t.replace(/_+/g,'').match(/[^.!?]+(?:\.{3}|[.!?]+|$)["')]*\s*/g)||[]).reduce((a,s)=>{if(a.length&&/\b[A-Z]\.$/.test(a[a.length-1].trim())||/^\s*$/.test(s))a[a.length-1]+=s;else a.push(s);return a},[]).map(s=>s.trim()).filter(s=>/[a-z0-9]/i.test(s));
const VMAP={},packs={};
for(const g in VOICE_INDEX){let at=0;for(const [v,s,n] of VOICE_INDEX[g]){(VMAP[v]=VMAP[v]||{})[vkey(s)]={g,at,n};at+=n}}
const loadPack=g=>packs[g]=packs[g]||fetch(`voice/${g}.bin?v=${VOICE_VER}`).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).catch(e=>{delete packs[g];throw e});
/* 모든 문장이 한 목소리로 있을 때만 쓴다. 이름은 녹음할 수 없어 부르는 말에서 뺀다 */
function findClips(text,pal,part){
  const l=splitS(text),nm=S.name?vkey(', '+S.name):'';
  const get=(v,s)=>{const m=VMAP[v]||{},k=vkey(s);return m[k]||(nm&&m[k.split(nm).join('')])};
  for(const v of [pal,...Object.keys(VMAP).filter(x=>x!==pal)]){const c=l.map(s=>get(v,s));if(c.length&&c.every(Boolean))return c;if(part&&v===pal&&c.some(Boolean))return c.filter(Boolean)}
  return null}
const au=new Audio();au.preload='auto';let sayEnd=null,sayNo=0;
/* 아이패드는 처음 누를 때 한 번 틀어 둔 소리 상자만 나중에 스스로 소리를 낼 수 있다 */
const unlock=()=>{removeEventListener('click',unlock,true);if(sayEnd)return;au.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';au.play().catch(()=>{})};
addEventListener('click',unlock,true);
function hush(){sayNo++;au.pause();if(synth)synth.cancel();if(sayEnd)sayEnd();stopListen()}
const talkOn=()=>{document.body.classList.add('talking');mouthGo()},talkOff=()=>{document.body.classList.remove('talking');mouthStop()};
async function playClips(clips,slow,no){
  let url;try{
    const bufs=await Promise.race([Promise.all(clips.map(c=>loadPack(c.g))),new Promise((_,x)=>setTimeout(()=>x(new Error('slow')),12000))]);if(no!==sayNo)return true;
    const n=clips.reduce((a,c)=>a+c.n,0),rate=slow?.72:[.88,.96,1.06][S.level-1];
    url=URL.createObjectURL(new Blob(clips.map((c,i)=>new Uint8Array(bufs[i],c.at,c.n)),{type:'audio/mpeg'}));
    return await new Promise(res=>{
      let tm;const end=ok=>{if(!sayEnd)return;sayEnd=null;clearTimeout(tm);au.onended=au.onerror=au.onplaying=null;res(ok)};sayEnd=()=>end(true);
      au.onplaying=talkOn;au.onended=()=>end(true);au.onerror=()=>end(false);
      au.src=url;au.preservesPitch=true;au.defaultPlaybackRate=au.playbackRate=rate;au.volume=1;
      tm=setTimeout(()=>{const ok=au.currentTime>0;au.pause();end(ok)},n/4000/rate*1000+3000);
      au.play().catch(()=>{if(no===sayNo)end(false)})})
  }catch(e){return false}finally{talkOff();if(url)setTimeout(()=>URL.revokeObjectURL(url),2000)}
}
/* 기기 음성: 소리가 시작되지 않으면 다른 목소리로 바꿔 다시 해 본다 */
let ttsOk=null;
async function deviceSay(text,p,slow,no){
  if(!synth)return false;loadVoices();
  if(!voices.length&&synth.getVoices().length)return false;
  const best=pickVoice(),l=[best,voices.find(v=>v.localService&&v!==best),voices.find(v=>/en.(GB|AU|IN)/i.test(v.lang)&&v!==best)].filter((v,i,a)=>v&&a.indexOf(v)===i);if(!l.length)l.push(null,null);
  /* 한 번 안 됐던 기기에서는 오래 기다리지 않는다 */const dead=ttsOk===false;if(dead)l.length=1;
  for(const v of l){
    if(no!==sayNo)return true;
    /* 멈추자마자 말하면 말이 사라지는 브라우저가 있어서 잠깐 쉰다 */
    if(synth.speaking||synth.pending){synth.cancel();await new Promise(r=>setTimeout(r,90));if(no!==sayNo)return true}
    if(synth.paused&&synth.resume)synth.resume();
    const rate=(slow?.65:[.8,.9,1][S.level-1])*p.rate,u=keepU=new SpeechSynthesisUtterance(text.replace(/_+/g,''));
    if(v)u.voice=v;u.lang=v?v.lang.replace('_','-'):'en-US';u.rate=rate;u.pitch=p.pitch;
    const ok=await new Promise(res=>{
      let on=false,tm;const end=k=>{if(!sayEnd)return;sayEnd=null;clearTimeout(tm);u.onstart=u.onend=u.onerror=null;res(k)};sayEnd=()=>end(true);
      u.onstart=()=>{on=true;talkOn();clearTimeout(tm);/* onend가 오지 않는 기기가 있다 */tm=setTimeout(()=>end(true),2500+text.length*115/rate)};
      u.onend=()=>end(on);u.onerror=()=>end(false);
      tm=setTimeout(()=>{end(false);synth.cancel()},dead?1000:v&&!v.localService?3500:2200);
      synth.speak(u)});
    talkOff();if(ok){if(no===sayNo)ttsOk=true;return true}
  }
  ttsOk=false;return false}
let told=false;
async function say(text,palId,slow){
  stopListen();if(sayEnd){au.pause();if(synth)synth.cancel();sayEnd()}
  const no=++sayNo,pal=PALS[palId]?palId:'benny',c=text&&findClips(text,pal);
  let ok=!text;if(c)ok=await playClips(c,slow,no);
  if(!ok&&no===sayNo)ok=await deviceSay(text,PALS[pal],slow,no);
  if(!ok&&no===sayNo){const q=!c&&findClips(text,pal,true);if(q)await playClips(q,slow,no);else await new Promise(r=>setTimeout(r,900));
    if(!told&&no===sayNo){told=true;toast('이 기기에 영어 목소리가 없어 글로 보여 줘요. 부모님 메뉴에서 소리를 확인해 주세요')}}
  await new Promise(r=>setTimeout(r,180))
}
/* 곧 쓸 목소리를 미리 받아 둔다 */
const warm=(...g)=>g.forEach(x=>VOICE_INDEX[x]&&loadPack(x).catch(()=>{}));
let mt=0;
function mouthGo(){clearInterval(mt);mt=setInterval(()=>setMouth([1,2,3,0,2,1][Math.random()*6|0]),110)}
function mouthStop(){clearInterval(mt);setMouth(0)}
function setMouth(n){document.querySelectorAll('.char').forEach(c=>c.dataset.m=n)}
function stopListen(){if(rec){const r=rec;rec=null;try{r.abort()}catch(e){}}}
/* 결과: {alts:[들린 말들]} | {none:true} | {off:true} */
function listen(onLive,lang='en-US'){
  stopListen();
  return new Promise(res=>{
    if(micOff)return res({off:true});
    const r=rec=new SR();let alts=[],live='',done=false,err='',tm;
    r.lang=lang;r.interimResults=true;r.maxAlternatives=5;r.continuous=false;
    const fin=o=>{if(done)return;done=true;clearTimeout(tm);if(rec===r)rec=null;res(o)};
    r.onresult=e=>{const x=e.results[e.results.length-1];live=[...e.results].map(q=>q[0].transcript).join(' ').trim();
      if(x.isFinal)alts=[live,...[...x].map(a=>a.transcript.trim())].filter((a,i,l)=>a&&l.indexOf(a)===i);
      if(live&&onLive)onLive(live)};
    r.onerror=e=>{err=e.error};
    r.onend=()=>{
      if(alts.length||live){netErr=0;return fin({alts:alts.length?alts:[live]})}
      if(/not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(err)||(err==='network'&&++netErr>1)){micOff=true;return fin({off:true,err})}
      fin({none:true,err})};
    tm=setTimeout(()=>{try{r.stop()}catch(e){}setTimeout(()=>fin(live?{alts:[live]}:{none:true}),900)},12000);
    try{r.start()}catch(e){fin({none:true})}
  });
}

const NUM={0:'zero',1:'one',2:'two',3:'three',4:'four',5:'five',6:'six',7:'seven',8:'eight',9:'nine',10:'ten',100:'hundred'};
const norm=s=>(' '+String(s).toLowerCase().replace(/[’`]/g,"'")+' ').replace(/i'm/g,'i am').replace(/(\w)'re\b/g,'$1 are').replace(/\b(it|he|she|what|where|how|who|that|there)'s\b/g,'$1 is').replace(/let's/g,'let us').replace(/can't|cannot/g,'can not').replace(/n't\b/g,' not').replace(/i'd/g,'i would').replace(/i'll/g,'i will').replace(/\b\d+\b/g,d=>NUM[d]||d).replace(/[^a-z0-9*' ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!==b[j-1]));p=t}}return d[b.length]}
/* 아이 발음에서 자주 섞이는 소리(r/l, f/p, v/b, z/j, th/s/d)를 같은 소리로 본다 */
const snd=w=>w.replace(/th/g,'s').replace(/ph|f/g,'p').replace(/r/g,'l').replace(/v/g,'b').replace(/z/g,'j').replace(/(.)\1/g,'$1');
const near=(a,b)=>a===b||(a.length>2&&b.length>2&&snd(a)===snd(b))||(a.length>3&&b.length>3&&lev(a,b)<=1);
/* 본보기 문장에서 어느 낱말을 말했는지 */
function cover(target,alts){
  const tw=norm(target).split(' ');let best=tw.map(()=>false),bn=-1;
  for(const a of alts){const h=norm(a).split(' '),hit=tw.map(w=>{const i=h.findIndex(x=>near(x,w));if(i<0)return false;h.splice(i,1);return true}),n=hit.filter(Boolean).length;if(n>bn){bn=n;best=hit}}
  return {words:tw,hit:best,rate:Math.max(bn,0)/tw.length};
}
const strip=s=>s.replace(/^(a|an|the|some|my) /,'');
function findWord(set,alts){
  for(const a of alts){const h=' '+norm(a)+' ';let best=null,bl=0;
    for(const w of SETS[set])for(const c of [w.x,w.s,...w.alt]){const k=strip(norm(c));if(k&&h.includes(' '+k+' ')&&k.length>bl){best=w;bl=k.length}}
    if(best)return best}
  for(const a of alts)for(const h of norm(a).split(' '))for(const w of SETS[set]){const k=strip(norm(w.x));if(h.length>3&&!k.includes(' ')&&near(h,k))return w}
  return null;
}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const fill=(t,w)=>t.replace(/___/g,w.x).replace(/\{([xasXAS])\}/g,(_,k)=>{const v=w[k.toLowerCase()];return k<'a'?cap(v):v}).replace(/\bone (eye|egg)s\b/,'one $1');
/* 무슨 뜻으로 말했는지. kind: ok | miss | again | idk */
function understand(t,alts,lastTry){
  const n=alts.map(norm),any=r=>n.some(x=>r.test(x));
  if(t.s!=='any'&&any(/^(say (it|that) )?(again|one more time)( please)?$|\b(say (it|that) again|repeat|pardon|slowly)\b|^(what|sorry|huh)$/))return{kind:'again'};
  if(any(/\b(do not know|no idea|not sure)\b|^(help|help me|hint|i do not know)$/))return{kind:'idk'};
  if(t.s==='yn'){
    if(any(/\b(no|nope|nah|not|know)\b/))return{kind:'ok',yn:1,full:n[0].split(' ').length>1};
    if(any(/\b(yes|yeah|yep|yup|yay|sure|of course|ok|okay|i do|i can|i am|it is|he is|she is|it was|it does|i did)\b/))return{kind:'ok',yn:0,full:n[0].split(' ').length>1};
    return lastTry?{kind:'ok',yn:0,soft:true}:{kind:'miss'}}
  if(t.s==='any'){
    const raw=alts[0].replace(/^\s*(hi|hello)[, ]*/i,'').replace(/^(my name is|the name is|his name is|her name is|its name is|it is|it's|i am|i'm|name is)\s+/i,'').replace(/[.?!]+$/,'').trim();
    if(!raw||/\*/.test(raw))return lastTry?{kind:'ok',soft:true,w:{x:'...'}}:{kind:'miss'};
    return{kind:'ok',w:{x:raw.split(' ').slice(0,3).map(cap).join(' ')},full:n[0].split(' ').length>2}}
  if(t.s==='ask'){
    for(const [k,ans] of t.a)if(any(new RegExp('\\b('+k+')')))return{kind:'ok',ans,full:true};
    if(any(/^(what|how|do|does|can|where|is|are|who|why|when|did)\b/)||lastTry)return{kind:'ok',ans:t.r,full:true,soft:lastTry};
    return{kind:'miss'}}
  const w=findWord(t.s,alts);
  if(w)return{kind:'ok',w,full:n[0].split(' ').length>w.x.split(' ').length+1};
  const pre=norm(t.m.split('{')[0]);
  if(pre&&t.s!=='num'&&t.s!=='few'&&t.s!=='size')for(const a of n)if(a.startsWith(pre+' ')){const rest=a.slice(pre.length+1);if(rest&&!/\*/.test(rest)&&rest.length<28)return{kind:'ok',full:true,w:{x:strip(rest),a:rest,s:strip(rest)}}}
  return{kind:'miss'};
}
