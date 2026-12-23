/* 말하기(TTS), 듣기(SpeechRecognition), 알아듣기 */
const synth=window.speechSynthesis,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let voices=[],keepU=null,rec=null,micOff=!SR,netErr=0;
const loadVoices=()=>{voices=(synth?synth.getVoices():[]).filter(v=>/^en/i.test(v.lang))};
if(synth){loadVoices();synth.onvoiceschanged=loadVoices}
const pickVoice=()=>voices.find(v=>v.voiceURI===S.voice)||voices.find(v=>/en.US/i.test(v.lang)&&/google|natural|samantha|aria|jenny/i.test(v.name))||voices.find(v=>/en.US/i.test(v.lang))||voices[0];
function hush(){if(synth)synth.cancel();stopListen()}
/* onend가 오지 않는 기기가 있어서 글자 수로 잰 시간이 지나면 끝난 것으로 본다 */
function say(text,palId,slow){
  stopListen();
  return new Promise(res=>{
    const p=PALS[palId]||PALS.benny,rate=(slow?.65:[.8,.9,1][S.level-1])*p.rate;
    let done=false,tm;const end=()=>{if(done)return;done=true;clearTimeout(tm);document.body.classList.remove('talking');mouthStop();setTimeout(res,180)};
    if(!synth||!text){setTimeout(end,900);return}
    synth.cancel();
    const u=keepU=new SpeechSynthesisUtterance(text.replace(/_+/g,''));
    const v=pickVoice();if(v)u.voice=v;u.lang=v?v.lang.replace('_','-'):'en-US';u.rate=rate;u.pitch=p.pitch;
    u.onstart=()=>{document.body.classList.add('talking');mouthGo()};u.onend=u.onerror=end;
    tm=setTimeout(end,2500+text.length*115/rate);
    synth.speak(u);
  });
}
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
