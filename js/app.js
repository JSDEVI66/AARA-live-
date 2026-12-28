/* Aara Live: screens and episode player. Classic script: shares globals with the other files in js/. */
'use strict';
/* ---------- onboarding (welcome, Aara, child, mic, where to watch), home and Settings ---------- */
$$('[data-av]').forEach(d=>d.innerHTML=`<svg viewBox="0 0 200 322" style="--g:.6">${aaraSVG(d.dataset.av)}</svg>`);
const WHO={pip:'Pip the Peacock',bunny:'Bunny the Rabbit',ziggy:'Ziggy the Monkey',luna:'Luna the Unicorn',jumbo:'Jumbo the Elephant',rusty:'Rusty the Puppy Detective',tukku:'Tukku the Robot Car',numtown:'The Number Town folks'};
const cleanNm=v=>v.replace(/[^\p{L} .'-]/gu,'').replace(/\s+/g,' ').trim().slice(0,20);
const splitNames=()=>{const p=(S.name||'').split(/\s*&\s*/);return [p[0]||'',p.slice(1).join(' ')||'']};
function readNames(root){const a=cleanNm($(root+' .nmA').value),b=cleanNm($(root+' .nmB').value);S.name=a&&b?`${a} & ${b}`:(a||b);save()}
function paintSetup(){
 $$('.lvl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===(S.lv||'4-5')));
 $$('.gpick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===S.g));
 $$('.mic .opt').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===S.consent));
 const [a,b]=splitNames();$$('.names').forEach(n=>{n.querySelector('.nmA').value=a;const B=n.querySelector('.nmB');B.value=b;B.hidden=!b;n.querySelector('.addKid').hidden=!!b});
 const n=$('#s1Next');if(n)n.disabled=!S.g;
}
const paintConsent=paintSetup;
document.addEventListener('click',e=>{
 const g=e.target.closest('.gpick button');if(g){S.g=g.dataset.g;delete S.av;save();if(window.speechSynthesis&&typeof pickVoice==='function')pickVoice();paintSetup();return}
 const l=e.target.closest('.lvl button');if(l){S.lv=l.dataset.l;const ep=EPS.find(x=>x.lv===S.lv);if(ep)S.ep=ep.file;save();paintSetup();return}
 const c=e.target.closest('.mic .opt');if(c){S.consent=c.dataset.c;save();paintSetup();return}
 const k=e.target.closest('.addKid');if(k){const B=k.parentNode.querySelector('.nmB');B.hidden=false;k.hidden=true;B.focus();return}
 const go=e.target.closest('[data-go]');if(go){show(go.dataset.go);return}
});
$$('.names input').forEach(i=>i.addEventListener('change',()=>readNames('#'+i.closest('.scr').id)));
$('#wGo').onclick=()=>{paintSetup();show('setup')};
$('#s1Next').onclick=()=>{if(S.g)show('kid')};
$('#s2Next').onclick=()=>{readNames('#kid');if(!S.lv){S.lv='4-5';save()}show('consent')};
$('#s3Next').onclick=()=>{if(!S.consent){S.consent='tap'}save();$('#watchStep').hidden=false;$('#s4Done').hidden=false;$('#watchBack').onclick=()=>show('consent');show('watch')};
$('#s4Done').onclick=()=>{const first=!S.setupDone;S.setupDone=1;if(first&&!S.setupAt)S.setupAt=Date.now();save();if(first){try{track('setup')}catch(e){}show('ready')}else if(window.mailAsk&&mailAsk())show('ready');else goHome()};
const tvHelp=(back,w)=>{$('#watchStep').hidden=true;$('#watchBack').onclick=back;$('#s4Done').hidden=true;
 if(w)$$('.how details').forEach(d=>d.open=d.id==='w-'+w);show('watch')};

$('#setTv').onclick=()=>tvHelp(openSettings);
function openSettings(){paintSetup();show('settings')}
$('#setDone').onclick=()=>{readNames('#settings');goHome()};
$('#resetAll').onclick=function(){if(!this.dataset.sure){this.dataset.sure=1;this.textContent='Tap again to erase everything';return}
 S={g:'',name:'',ints:[],consent:'',last:null};save();location.reload()};
function goHome(){
 $('#hello').textContent=S.name.trim()?`Hi ${S.name.trim()}!`:'Hi friend!';
 paintEps();
 const L=S.last;$('#lastSum').hidden=!L;if(L)$('#lastSum').innerHTML=`<b>Last time</b> (${esc(L.date)}): ${esc(L.got)} of ${esc(L.of)} questions, ${esc(L.mins)} min.`;
 const r=$('#resetAll');r.textContent='Start over';delete r.dataset.sure;
 show('home');
}

/* ---------- player ---------- */
let feathers=0,log=[],t0=0,actx=null,ROUTE={};
const glow=v=>$('#aara').style.setProperty('--g',v);
const baseGlow=()=>.3+feathers*(.5/GOAL);
function burst(){const st=$('#stage'),r=$('#aara').getBoundingClientRect();for(let i=0;i<14;i++){const s=document.createElement('span'),a=i/14*6.283,d=80+Math.random()*90;s.className='spark';s.style.left=(r.left+r.width/2)+'px';s.style.top=(r.top+r.height*.28)+'px';s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');st.appendChild(s);setTimeout(()=>s.parentNode&&s.parentNode.removeChild(s),1000)}const a=$('#aara');a.classList.remove('burst');void a.offsetWidth;a.classList.add('burst');glow(Math.min(1,baseGlow()+.2))}
function getF(n){feathers=Math.min(GOAL,feathers+n);tail(feathers);glow(baseGlow())}
function flashTail(i){const u=$$('#mayil #tail > *')[i];if(u){const c=u.style.color;if(SK.meter==='fan')u.style.color='#ffd257';u.style.filter='drop-shadow(0 0 7px #ffd257) saturate(1.25)';u.style.transformBox='fill-box';u.style.transformOrigin='50% 100%';u.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:600,easing:'ease-in-out'});setTimeout(()=>{u.style.color=c;u.style.filter=''},700)}}
function fly(){const el=$('#board .fl svg');if(!el){getF(1);return}
 const r=el.getBoundingClientRect(),m=$('#mayil').getBoundingClientRect(),c=el.cloneNode(true);
 Object.assign(c.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',margin:0,transition:'transform .8s cubic-bezier(.5,-0.3,.5,1.2), opacity .8s',zIndex:5,animation:'none'});
 el.parentNode.style.visibility='hidden';el.parentNode.classList.remove('fl');$('#stage').appendChild(c);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transform=`translate(${m.left+m.width*.45-r.left-r.width/2}px,${m.top+m.height*.45-r.top-r.height/2}px) scale(.5) rotate(-30deg)`;c.style.opacity=.2}));
 setTimeout(()=>{c.parentNode&&c.parentNode.removeChild(c);getF(1)},800)}
async function moveBreak(big,small,secs,line){
 if(line)await say('a',line);
 const m=$('#move');m.style.display='block';$('#aara').classList.add('moving');const _jk=/hop|jump|bounce|gallop|skip/i.test(String(big)+' '+String(small));if(_jk)$('#stage').classList.add('mjump');
 const _stopSnd=(typeof moveSound==='function'&&!/^dance/i.test(String(big)))?moveSound(big,secs):()=>{};
 try{for(let s=secs;s>0;s--){await gate();m.innerHTML=`${esc(big)}<small>${small?esc(small)+' · ':''}${s}</small>`;glow(Math.min(1,baseGlow()+.1+(secs-s)/secs*.4));await sleep(1000)}}finally{_stopSnd()}
 m.style.display='none';$('#aara').classList.remove('moving');$('#stage').classList.remove('mjump');burst();await sleep(400);
}
async function choose(c,node){
 const q={right:c.opts[0].words,wrongw:c.opts[1].words,choices:c.opts.map((o,i)=>({pic:o.pic,lab:o.lab,ok:i===0}))};
 if(self.__watch&&c.watchLine){const o0=c.opts[0];await say('a',c.watchLine);ROUTE[c.key]=o0.id;sfx('ding');await runSteps(o0.watchThen||o0.then,node);return}
 await say('a',(self.__watch&&c.watch)||c.prompt);let r,tries=0;
 for(;;){r=await listen(q,WAIT());if(r.kind==='right'||r.kind==='wrong')break;
  if(++tries>=2){r={kind:Math.random()<.5?'right':'wrong'};await say('a',"That's okay! Let's look here first.");break}
  await say('a',"Which one? Say it, or tap a picture!")}
 const o=c.opts[r.kind==='right'?0:1];ROUTE[c.key]=o.id;burst();sfx('ding');await runSteps(o.then,node);
}
function sfx(name){try{
 actx=actx||new (window.AudioContext||window.webkitAudioContext)();const A=actx,t=A.currentTime+.02,out=A.createGain();out.gain.value=.5;out.connect(A.destination);
 const tone=(f,st,d,v,type='sine',f2)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t+st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+st+d);g.gain.setValueAtTime(.0001,t+st);g.gain.exponentialRampToValueAtTime(v,t+st+.01);g.gain.exponentialRampToValueAtTime(.0001,t+st+d);o.connect(g).connect(out);o.start(t+st);o.stop(t+st+d+.05)};
 if(name==='ding'){tone(988,0,.25,.5);tone(1319,.1,.45,.45)}
 else if(name==='chime'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.4,.3,'triangle'))}
 else if(name==='siren'){for(let i=0;i<4;i++)tone(i%2?740:988,i*.32,.3,.25,'triangle')}
 else if(name==='pop'){tone(400,0,.12,.6,'sine',1200)}
 else if(name==='clank'){tone(180,0,.14,.7,'square',90);tone(2300,.02,.35,.14,'sine',1700);tone(140,.22,.12,.6,'square',80);tone(2800,.24,.3,.12,'sine',2000)}
 else if(name==='clink'){tone(1900,0,.18,.3,'triangle');tone(2600,.05,.2,.2,'sine')}
 else if(name==='honk'){tone(300,0,.28,.4,'sawtooth',280);tone(380,.04,.28,.3,'sawtooth',350)}
 else if(name==='bonk'){tone(220,0,.18,.7,'triangle',90);tone(1400,.05,.5,.12,'sine',1800)}
 else if(name==='clap'){for(const dt of [0,.035]){const n=A.createBuffer(1,A.sampleRate*.14,A.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(A.sampleRate*.025));
  const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=n;f.type='bandpass';f.Q.value=.9;f.frequency.value=1700;g.gain.value=1.1;s.connect(f).connect(g).connect(out);s.start(t+dt)}}
 else if(name==='whoosh'){const n=A.createBuffer(1,A.sampleRate*1.2,A.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=n;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(2500,t+.6);f.frequency.exponentialRampToValueAtTime(400,t+1.1);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.7,t+.4);g.gain.exponentialRampToValueAtTime(.0001,t+1.15);s.connect(f).connect(g).connect(out);s.start(t);s.stop(t+1.2)}
}catch(e){}}
function beat(secs){try{
 actx=actx||new (window.AudioContext||window.webkitAudioContext)();
 const A=actx,t0=A.currentTime+.05,bpm=120,b=60/bpm,e8=b/2,beats=Math.ceil((secs+3)/b);
 const out=A.createGain(),cmp=A.createDynamicsCompressor();out.gain.value=.55;out.connect(cmp).connect(A.destination);
 const nb=A.createBuffer(1,A.sampleRate*.5,A.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+d)};
 const tone=(type,f,t,d,v,f2)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.6);env(g,t,.005,d,v);o.connect(g).connect(out);o.start(t);o.stop(t+d+.05)};
 const noise=(t,d,v,hp)=>{const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=hp;env(g,t,.002,d,v);s.connect(f).connect(g).connect(out);s.start(t);s.stop(t+d+.05)};
 const mid=m=>440*Math.pow(2,(m-69)/12);
 const bass=[48,48,45,45,41,41,43,43];            // C, A, F, G roots, two beats each half-bar
 const mel=[76,79,81,79,76,74,72,74, 76,79,81,84,81,79,76,79, 72,74,76,79,81,79,76,74, 72,72,74,76,74,72,74,0];
 for(let i=0;i<beats;i++){const t=t0+i*b,bar=Math.floor(i/4);
  tone('sine',150,t,.28,.9,45);                       // kick every beat
  if(i%2===1){noise(t,.16,.5,1500);tone('triangle',190,t,.1,.25)} // clap on 2 and 4
  noise(t+e8,.04,.18,7000);noise(t,.03,.1,7000);       // hi-hats
  if(i%4===3)tone('sine',220,t+e8,.18,.35,110);        // dhol-style tom pickup
  const r=bass[(Math.floor(i/2))%8];tone('square',mid(r-12),t,.22,.16);tone('square',mid(r-12),t+e8,.12,.1);
  if(bar>=1)for(const k of [0,1]){const n=mel[(i*2+k)%mel.length];if(n)tone('triangle',mid(n),t+k*e8,e8*.9,.22)}
 }
 const end=t0+beats*b;tone('sine',523,end,.5,.3);tone('sine',659,end,.5,.25);tone('sine',784,end,.6,.25);
}catch(e){}}
async function runSteps(steps,node){
 for(const s of steps){
  await gate();const k=s[0];
  if(k==='a'||k==='m')await say(k,s[1]);
  else if(k==='ap'){if(!self.__watch)await say('a',s[1])}
  else if(k==='wa'){if(self.__watch)await say('a',s[1])}
  else if(k==='wp'){if(self.__watch)await say('m',s[1])}
  else if(k==='wd'){if(self.__watch&&window.__phoneDemo)await window.__phoneDemo(s[1])}
  else if(k==='total'){await say('a','Now we have '+NUMW[Math.min(feathers,10)]+'!')}
  else if(k==='totalpond'){const f=Math.min(feathers,10);await say('a',cap(NUMW[f])+' and '+NUMW[10-f]+' more makes ten!')}
  else if(k==='move')await moveBreak(s[1],s[2],s[3],s[4]);
  else if(k==='get')getF(+s[1]);
  else if(k==='sfx')sfx(s[1]);
  else if(k==='choose')await choose(s[1],node);
  else if(k==='aout'){const a=$('#aara');a.style.transition='none';a.classList.add('out');void a.offsetWidth;a.style.transition=''}
  else if(k==='ain'){$('#aara').classList.remove('out');await sleep(1700)}
  else if(k==='enter'){$('#mayil').classList.remove('out');await sleep(1700)}
  else if(k==='count'||k==='count2'){const to=s[1],by=k==='count2'?2:1,have=Math.min(feathers,to),where=node.where||'over there',act=s[2]===undefined?'Jump':s[2];
   if(have>0&&have<to)await say('a',`${SK.name} has ${NUMW[have]} ${have===1?SK.item:SK.items}, and ${NUMW[to-have]} more ${where}. Let's count them all together${by===2?', by twos':''}, up to ${NUMW[to]}!${act?` ${act} every time!`:''}`);
   else await say('a',`Let's count${by===2?' by twos':''} to ${NUMW[to]}!${act?` ${act} every time!`:''}`);
   for(let i=by;i<=to;i+=by){await gate();const _ta=window.__tallyAdd&&window.__tallyAdd(i,to);if(!_ta)for(let j=i-by;j<i;j++){if(j<have)flashTail(j);else fly()}const _jk2=/hop|jump|bounce|skip/i.test(act);if(_jk2)$('#stage').classList.add('mjump');try{await say('a',cap(NUMW[i])+'!'+((act==='Clap'||!act)?'':' '+act+'!'))}finally{if(_jk2)$('#stage').classList.remove('mjump')};if(act==='Clap'&&typeof clapN==='function')await clapN(1)}}
  else if(k==='countfrom'){const o=sfx;sfx=()=>{};try{for(let i=1;i<s[1];i++)window.__tallyAdd&&window.__tallyAdd(i,s[2])}finally{sfx=o}
   for(let i=s[1];i<=s[2];i++){await gate();window.__tallyAdd&&window.__tallyAdd(i,s[2]);await say('a',cap(NUMW[i])+'!')}}
  else if(k==='dance'){const line=INT.dance;beat(s[1]+4);$('#stage').classList.add('dancing');try{await moveBreak('Dance!',`Dance with Aara and ${SK.name}`,s[1],line)}finally{$('#stage').classList.remove('dancing')}}
  else if(k==='ask')await ask(s[1],node);
 }
}
async function ask(q,node){
 const tries=q.tries||2;let wrongs=0,silences=0,result='helped';
 await say('a',(self.__watch&&q.watch)||q.prompt);
 for(;;){
  const r=await listen(q,WAIT());
  if(r.kind==='right'){burst();sfx('ding');result=wrongs+silences?'second':'first';if(r.tap)result+='-tap';await runSteps(q.onRight,node);break}
  if(r.kind==='wrong'){wrongs++;if(wrongs>=tries){sfx('chime');await runSteps(q.reveal,node);break}await runSteps(q.onWrong,node)}
  else{silences++;if(silences>=2){sfx('chime');await runSteps(q.reveal,node);break}
   if(r.kind==='unclear')await say('a',"Oh, I didn't catch that. Say it again, or tap a picture!");else await runSteps(q.onSilence,node)}
 }
 if(node.skill)log.push({skill:node.skill,result});
}
async function play(){
 quit=false;paused=false;feathers=0;document.body.classList.remove('pfgone23');log=[];t0=Date.now();useSide(EPD.sidekick);applyTheme(EPD.theme);GOAL=(EPD.level&&EPD.level.goal)||10;tail(0);
 $('#aara').innerHTML=aaraSVG(S.g);glow(.3);$('#mayil').classList.add('out');show('stage');
 try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}
 await setupEars();
 $('#micmode').textContent=ears==='native'?(local?'Mic: on-device':'Mic: Chrome online'):ears==='dict'?'Mic: dictation (tap the mic button)':(S.consent==='tap'?'Mic: off (taps only)':'Mic: not available here (taps only)');
 try{
  ROUTE={};
  const RL=makeRun();let ni=0;window.__jump=null;
  for(;;){
   try{
    for(;ni<RL.length;ni++){const node=RL[ni];
     if(node.route){const [rk,rv]=node.route.split(':');if(ROUTE[rk]!==rv)continue}
     $$('#scene .sc').forEach(g=>g.setAttribute('opacity',g.id===node.scene?1:0));
     $('#board').innerHTML=boardFor(node);$('#board').className=node.pos||(node.board==='fcol'?'atbush':node.board==='f10'?'onpond':'');
     await runSteps(node.steps,node);
    }
    break;
   }catch(e){
    if(e==='quit'&&window.__jump!=null){ni=window.__jump;window.__jump=null;quit=false;interrupted=false;paused=false;if(window.seekReset)window.seekReset();continue}
    throw e}
  }
  finish(true);
 }catch(e){if(e!=='quit')console.error(e);finish(false)}
}
function finish(done){
 window.speechSynthesis&&speechSynthesis.cancel();listener=null;if(dict&&dictOn)dict.stop().catch(()=>{});$('#micbtn').style.display='none';
 try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}
 const mins=Math.max(1,Math.round((Date.now()-t0)/60000)),got=log.filter(l=>l.result.startsWith('first')).length;
 const label={first:'Got it first try',second:'Got it on the second try',helped:'Needed help (Aara showed the answer)','first-tap':'Got it first try (tapped)','second-tap':'Got it on the second try (tapped)'};
 const ok={first:1,'first-tap':1,second:.5,'second-tap':.5,helped:0};
 $('#sumBody').innerHTML=`<p><b>${esc(nm())}</b> ${done?'finished':'played part of'} <b>${esc(EPD.title)}</b> in about ${mins} min and found ${feathers} of ${GOAL} ${esc(SK.items)}.</p><p class="small">Ages ${esc(EPD.ages)}. Numbers, colors, shapes and letters change every time.</p>`+
  log.map(l=>`<div class="box" style="display:flex;justify-content:space-between;gap:12px;margin:8px 0"><b>${esc(l.skill)}</b><span style="color:${ok[l.result]===1?'#7CFFB2':ok[l.result]?'#ffd257':'#ffab91'}">${esc(label[l.result])}</span></div>`).join('')+
  `<p class="small">Voice: ${ears==='native'?(local?'on-device speech':'Chrome online speech'):ears==='dict'?'Claude dictation (preview)':'taps only'}.</p>`;
 S.last={date:new Date().toLocaleDateString(),got,of:log.length,mins};save();show('summary');
}
$('#play').onclick=()=>{unlockAudio();play()};
$('#pauseBtn').onclick=()=>{paused=true;interrupted=true;window.speechSynthesis&&speechSynthesis.cancel();$('#pausecard').style.display='grid'};
$('#resumeBtn').onclick=()=>{paused=false;$('#pausecard').style.display='none';resumeR&&resumeR()};
$('#quitBtn').onclick=()=>{quit=true;curEnd&&curEnd({kind:'silence'});paused=false;$('#pausecard').style.display='none';resumeR&&resumeR()};
$('#homeBtn').onclick=goHome;

const EPS=[
 {lv:'3-4',file:'ep02-bunnys-lost-carrots.json',title:"Bunny's Lost Carrots",sk:'bunny',about:'Counting to 5, colors, circles and squares, big and small, lots of hopping.'},
 {lv:'3-4',file:'ep01-pips-lost-feathers.json',title:"Pip and the Missing Feathers",sk:'pip',about:'Counting to 10, what comes next, shapes, mixing colors, letter sounds.'},
 {lv:'2-3',ag:'2-7',file:'ep09-aara-jungle-party.json',title:'Aara Jungle: Christmas Party',sk:'luna',about:'A Christmas dinner with all the friends and Santa! Say hi, share the food, get presents from Santa and dance. Just tap, no questions.'},
 {lv:'3-4',nu:2,nd:'2026-12-23',file:'ep10-aara-jungle-ziggy-donut.json',title:'Aara Jungle: Ziggy and the One Donut',sk:'ziggy',about:'Peck and Pop have one donut. Help Ziggy share it fairly: tap the answers, say sorry, and swap halves so everyone is happy. Aara asks three questions: just tap.'},
 {lv:'3-4',file:'ep08-number-town-park-day.json',title:'Number Town: Park Day',sk:'pip',about:'The numbers are people! Meet the number kids, go to the park, help a friend with a scrape, and sing the Number Town song.'},
 {lv:'5-6',file:'ep03-ziggys-banana-hunt.json',title:"Ziggy's Banana Hunt",sk:'ziggy',about:'Counting to 20, adding and taking away, patterns, rhymes. Jokes!'},
 {lv:'5-6',file:'ep05-lunas-lost-stars.json',title:"Luna's Lost Stars",sk:'luna',about:'Counting to 20, adding, patterns, rhymes, letter sounds. Magic!'},
 {lv:'6-7',file:'ep04-jumbos-balloon-party.json',title:"Jumbo and the Balloon Bandit",sk:'jumbo',about:'Adding to 20, ten frames, story problems, reading words, counting by twos.'},
 {lv:'6-7',file:'ep06-rustys-big-rescue.json',title:"Rusty and the Missing Badges",sk:'rusty',about:'Taking away, telling time, patterns, bigger numbers, reading words, counting by fives.'},
 {lv:'6-7',file:'ep07-tukkus-road-trip.json',title:"Tukku and the Mystery Magnet",sk:'tukku',about:'Adding to 20, left and right, spelling, counting by tens, reading words. Transform!'}];
/* the New badge ends by itself 14 days after the game's nd date */
/* the Christmas party introduces every friend: suggested first for any child who has not played it yet */
const startHere=e=>/ep09/.test(e.file)&&!(S.hist||[]).some(h=>h.t===e.title||h.t==='Aara Jungle: Christmas Dinner');
const newTag=e=>startHere(e)?'<span class="newb start">⭐ Start here</span>':e.nu?'<span class="newb">✨ New this week</span>':'';
EPS.forEach(e=>{if(e.nu&&e.nd&&Date.now()-Date.parse(e.nd)>14*864e5)delete e.nu});
const WAIT=()=>(EPD.level&&EPD.level.wait)||9000;
function curEp(){return EPS.find(x=>x.file===S.ep)||EPS.find(x=>x.lv===S.lv)||EPS[1]}
const isNT=e=>/number-town/.test(e.file);
const epKey=e=>isNT(e)?'numtown':e.sk;
const epArt=e=>/ep10/.test(e.file)?'<img class="epimg" src="art/games/ep10-thumb.webp" alt="Aara Jungle Ziggy and the One Donut" loading="lazy">':/ep09/.test(e.file)?'<img class="epimg" src="art/games/ep09-thumb.webp" alt="Aara Jungle Christmas Party" loading="lazy">':isNT(e)&&typeof numChar==='function'?`<span class="ntrow">${[1,2,3].map(n=>numChar(n)).join('')}</span>`:sideSVG(e.sk);
const epWho=e=>isNT(e)?'with Pip and the Number Town folks':/ep10/.test(e.file)?'with Ziggy, Peck and Pop':/jungle/.test(e.file)?'with all the Jungle friends':'with '+WHO[e.sk];
let SEL=null;
function featEp(){if(SEL)return SEL;const f=S.fav&&EPS.find(e=>epKey(e)===S.fav);return f||EPS.find(x=>x.lv===(S.lv||'4-5'))||EPS[1]}
/* skill tags per show (parents can filter the list) */
const TAGS={'ep02':['Counting','Colors','Shapes'],'ep01':['Counting','Shapes','Colors','Letters'],'ep08':['Counting','Numbers'],'ep09':['Sharing','Music','Fun'],'ep03':['Counting','Adding','Patterns','Rhymes'],'ep05':['Counting','Adding','Patterns','Rhymes','Letters'],'ep04':['Adding','Shapes','Reading','Counting'],'ep06':['Adding','Time','Patterns','Reading'],'ep07':['Adding','Spelling','Reading','Counting']};
const epTags=e=>TAGS[(e.file.match(/^(ep\d+)/)||[])[1]]||[];
let TAGF='';
const epNo=e=>{const m=/ep0*(\d+)/.exec(e.file);return m?+m[1]:0};
const epCard=(e,big)=>`<button data-e="${EPS.indexOf(e)}"><span class="ek">${epArt(e)}</span><span class="epn">Game ${epNo(e)}</span>${newTag(e)}<b>${esc(e.title)}</b><span class="who">${esc(epWho(e))}</span><span class="small">Ages ${(e.ag||e.lv).replace('-','–')}${e.lv===(S.lv||'4-5')?' · your child\'s age':''}</span>${big?`<span class="small">${esc(e.about)}</span>`:''}${big?`<span class="tags">${epTags(e).map(t=>`<i>${esc(t)}</i>`).join('')}</span>`:''}${big?`<span class="go">${SEL?'▶ Play':'▶ Play today\'s game'}</span>`:''}</button>`;
function paintEps(){loadEp(curEp());if(window.homePaint)homePaint()}
function unlockAudio(){if(S.consent==='cloud'&&typeof dictReady!=='undefined'&&dictReady){dict=dictReady;startDict()}try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}window.speechSynthesis&&speechSynthesis.speak(new SpeechSynthesisUtterance(''))}
$('#home').addEventListener('click',async e=>{const tf=e.target.closest('#tagf button');if(tf){TAGF=tf.dataset.t;paintEps();return}
 const t=e.target.closest('#eps button');if(t){SEL=EPS[+t.dataset.e];paintEps();const c=$('#epFeat');c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');return}
 const b=e.target.closest('#epFeat button');if(!b||b.classList.contains('loading'))return;
 const ep=EPS[+b.dataset.e];unlockAudio();S.ep=ep.file;save();b.classList.add('loading');b.querySelector('.go').textContent='Starting…';
 try{const d=await (await fetch('content/episodes/'+ep.file)).json();EPD=d;SK=SIDE[d.sidekick]||SIDE.pip;b.classList.remove('loading');play()}
 catch(err){b.classList.remove('loading');b.querySelector('.go').textContent='Could not load. Tap to try again'}});
function loadEp(e){$('#play').disabled=true;
 fetch('content/episodes/'+e.file).then(r=>r.json()).then(d=>{if(curEp()!==e)return;EPD=d;SK=SIDE[d.sidekick]||SIDE.pip;$('#play').disabled=false}).catch(()=>{})}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
