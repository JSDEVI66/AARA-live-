/* Aara Live: "Aara Jungle" shows (ages 2-3). A party with all the friends, taps only, no questions.
   Episode file has "kind":"jungle": a flat list of steps, played here on its own stage (#jg) with real art (scene pictures, friend poses, food).
   Voices: audio/jungle/<friend>/<hash>.mp3 (Qwen3-TTS, locked voices). The same recording is used for the girl and the boy look of Aara.
   Everything said is drawn; food and props vanish after use. Classic script, loaded last. */
'use strict';
(function(){
const BOX={}, CLIPJ={};
/* content height (% of the picture) per friend. h = image height so the drawn friend has that height */
const CH={luna:{h:34},pip:{h:30},bunny:{h:31},ziggy:{h:34},jumbo:{h:42},tukku:{h:36},rusty:{h:30},aara:{h:38}};
const NAME={luna:'Luna',pip:'Pip',bunny:'Bunny',ziggy:'Ziggy',jumbo:'Jumbo',tukku:'Tukku',rusty:'Rusty',aara:'Aara'};
/* where each friend stands at the gate / sits at the table (x centre %, feet y %) */
const GATE={luna:[9,94],pip:[21,90],bunny:[33,96],ziggy:[45,90],jumbo:[57,96],tukku:[69,90],rusty:[81,96],aara:[92,96]};
const SEAT={pip:[38,64],ziggy:[50,62],jumbo:[63,64],bunny:[35,98],tukku:[50,99],rusty:[65,98],luna:[13,92],aara:[88,94]};
/* where a friend holds food (x %, y % of picture) */
const HAND={pip:[38,60],ziggy:[50,59],jumbo:[63,60],bunny:[35,86],tukku:[50,88],rusty:[65,87],luna:[16,78],aara:[86,80]};
const FOODW={pizza:10,veggies:13,icecream:10,fruit:11.5,juice:11,balloons:9};
const FOODIMG={pizza:[519,405],veggies:[543,342],icecream:[435,433],fruit:[493,407],juice:[572,361],balloons:[400,494]};
const POSES=['neutral','talk','blink','wave','explain','cheer','dance','happy','think'];
let jg=null,box=null,chars={},items={},pose={},run=0,speaking=null,JE=null;
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const chk=async()=>{await gate();if(quit)throw 'quit'};
const img=(k,p)=>k==='aara'?`art/aara/${S.g==='boy'?'boy':'girl'}-${p}.webp`:`art/friends/${k}-${p}.webp`;

function build(){
 if(jg)jg.remove();
 jg=document.createElement('div');jg.id='jg';
 jg.innerHTML='<div id="jgbox"><img class="jgbg" alt=""><img class="jgtable" alt=""><div class="jgbadge"></div></div>';
 $('#stage').appendChild(jg);box=$('#jgbox');
 chars={};items={};pose={};
 for(const k in CH){const c=document.createElement('div');c.className='jc';c.dataset.k=k;c.innerHTML=`<img alt="${NAME[k]}" draggable="false">`;
  c.style.height=CH[k].h+'%';c.style.display='none';box.appendChild(c);chars[k]=c;pose[k]='neutral';setP(k,'neutral')}
}
function setP(k,p){pose[k]=p;const i=chars[k].firstChild;i.src=img(k,p)}
function place(k,x,y,sc){const c=chars[k];c.style.left=x+'%';c.style.top=(y-CH[k].h)+'%';c.style.zIndex=Math.round(y*10);c.style.scale=sc||1;c._x=x;c._y=y}
function preload(){const ks=Object.keys(CH);for(const k of ks)for(const p of ['neutral','talk','wave','cheer','dance','happy','explain','blink'])new Image().src=img(k,p);
 ['scene1','scene2','pizza','veggies','icecream','fruit','juice','balloons'].forEach(n=>new Image().src=`art/jungle/${n}.webp`)}

/* ---------- voices ---------- */
const FNV=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
function loadJ(k){if(CLIPJ[k])return CLIPJ[k];return CLIPJ[k]=fetch(`audio/jungle/${k}/index.json`).then(r=>r.ok?r.json():[]).then(a=>new Set(a)).catch(()=>new Set())}
const clipSrc=(k,t)=>`audio/jungle/${k}/${FNV(t)}.mp3`;
/* smooth mouth: audio/jungle/mouth.json (made by tools/mouth_env.py from each clip's loudness) says when the mouth is open; we follow the clip's own clock */
let MOUTH=null;const MP=fetch('audio/jungle/mouth.json').then(r=>r.ok?r.json():{}).then(j=>{MOUTH=j}).catch(()=>{MOUTH={}});
function playJ(src,k){const key=(/audio\/jungle\/(.+)\.mp3/.exec(src)||[])[1];
 return new Promise(res=>{const a=new Audio(src);curAudio=a;let done=false,t,raf,cur=-1;const sched=(MOUTH&&MOUTH[key])||null;
  const fin=()=>{if(!done){done=true;clearTimeout(t);cancelAnimationFrame(raf);try{if(!a.ended)a.pause()}catch(e){}if(curAudio===a)curAudio=null;mouth(k,0);res()}};
  const mouth=(kk,o)=>{if(o===cur||!chars[kk])return;cur=o;setP(kk,o?'talk':(chars[kk]._base||'neutral'))};
  const tick=()=>{if(done)return;if(sched){const ms=(a.currentTime||0)*1000;let o=0;for(const [tt,v] of sched){if(tt<=ms)o=v;else break}mouth(k,o)}raf=requestAnimationFrame(tick)};
  t=setTimeout(fin,20000);a.onloadedmetadata=()=>{clearTimeout(t);t=setTimeout(fin,Math.max(15,(a.duration||15)+2)*1000)};
  a.onended=fin;a.onerror=fin;a.play().then(()=>{if(sched)tick()}).catch(fin)})}
function talkAnim(k,on){const c=chars[k];if(!c)return;clearInterval(c._t);if(on){c.classList.add('talk');let f=0;c._t=setInterval(()=>{f^=1;setP(k,f?'talk':(c._base||'neutral'))},170)}else{c.classList.remove('talk');setP(k,c._base||'neutral')}}
async function say(k,text){
 await MP;const t=alt(text),has=(await loadJ(k)).has(FNV(t));
 do{await chk();interrupted=false;
  $('#cap').innerHTML=`<span class="who">${NAME[k]}:</span> ${esc(t)}`;
  chars[k]._base=chars[k]._base||'neutral';
  const mo=has&&MOUTH&&MOUTH[`${k}/${FNV(t)}`];
  if(!mo)talkAnim(k,1);else chars[k].classList.add('talk');
  if(has)await playJ(clipSrc(k,t),k);else await sl(Math.max(1200,t.length*70));
  if(!mo)talkAnim(k,0);else{chars[k].classList.remove('talk');setP(k,chars[k]._base||'neutral')}
 }while(interrupted);
 await sl(260);
}
async function sayAll(ks,t){
 await chk();$('#cap').innerHTML=`<span class="who">Everybody:</span> ${esc(t)}`;
 await MP;
 await Promise.all(ks.map(async k=>{const has=(await loadJ(k)).has(FNV(t));has?await playJ(clipSrc(k,t),k):await sl(1100)}));
 ks.forEach(k=>setP(k,chars[k]._base||'neutral'));await sl(260);
}

/* ---------- moving the friends ---------- */
function anim(el,frames,opt){return el.animate(frames,Object.assign({fill:'forwards',easing:'ease-in-out'},opt)).finished.catch(()=>{})}
function showC(k,x,y,sc){const c=chars[k];c.style.display='';place(k,x,y,sc);return c}
async function walkTo(k,x,y,ms=1400){const c=chars[k],x0=c._x,y0=c._y;c.style.zIndex=Math.round(y*10);
 const a=anim(c,[{left:x0+'%',top:(y0-CH[k].h)+'%',offset:0},{left:(x0+x)/2+'%',top:((y0+y)/2-CH[k].h-2.5)+'%',offset:.5},{left:x+'%',top:(y-CH[k].h)+'%'}],{duration:ms});
 await a;c.getAnimations().forEach(an=>an.cancel());place(k,x,y,c.style.scale||1)}
async function enter(k){const c=showC(k,50,58,.25);c.style.opacity=0;sfx('pop');const [x,y]=GATE[k];c._x=50;c._y=58;
 anim(c,[{opacity:0},{opacity:1}],{duration:300});
 const s0=.28;c.style.scale=s0;
 await Promise.all([anim(c,[{left:'50%',top:(58-CH[k].h*s0)+'%',scale:s0},{left:x+'%',top:(y-CH[k].h)+'%',scale:1}],{duration:1500,easing:'ease-out'})]);
 c.getAnimations().forEach(an=>an.cancel());c.style.opacity=1;place(k,x,y,1);c.classList.add('idle');wave(k,900)}
function wave(k,ms=1200){const was=pose[k];setP(k,'wave');chars[k]._base='wave';setTimeout(()=>{chars[k]._base='neutral';if(!chars[k].classList.contains('talk'))setP(k,'neutral')},ms)}
function hop(k,x,y){const c=chars[k];c.style.zIndex=Math.round(y*10);const x0=c._x,y0=c._y;
 const a=c.animate([{left:x0+'%',top:(y0-CH[k].h)+'%'},{left:(x0+x)/2+'%',top:(Math.min(y0,y)-CH[k].h-9)+'%',offset:.5},{left:x+'%',top:(y-CH[k].h)+'%'}],{duration:900,easing:'ease-in-out',fill:'forwards'});
 return a.finished.then(()=>{c.getAnimations().forEach(an=>an.cancel());place(k,x,y,c.style.scale||1)}).catch(()=>{})}
function stars(k,n=14){const c=chars[k],r=c.getBoundingClientRect(),b=box.getBoundingClientRect();
 for(let i=0;i<n;i++){const s=document.createElement('i');s.className='jstar';s.textContent='★';
  s.style.left=((r.left-b.left+r.width*(.2+Math.random()*.6))/b.width*100)+'%';s.style.top=((r.top-b.top+r.height*.2)/b.height*100)+'%';box.appendChild(s);
  s.animate([{transform:'translate(0,0) scale(.4)',opacity:1},{transform:`translate(${(Math.random()-.5)*160}px,${60+Math.random()*80}px) scale(1.2) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:1400+Math.random()*700,delay:i*40,easing:'ease-out'}).onfinish=()=>s.remove()}
 sfx('chime')}
function bounce(k){const c=chars[k];c.animate([{translate:'-50% 0'},{translate:'-50% -6%'},{translate:'-50% 0'}],{duration:420,iterations:2})}
function wobbleAll(){Object.values(chars).forEach(c=>{if(c.style.display!=='none')c.animate([{rotate:'0deg'},{rotate:'-6deg'},{rotate:'6deg'},{rotate:'-4deg'},{rotate:'4deg'},{rotate:'0deg'}],{duration:900})});
 box.animate([{translate:'0 0'},{translate:'-6px 3px'},{translate:'6px -3px'},{translate:'-4px 2px'},{translate:'0 0'}],{duration:700})}

/* ---------- taps ---------- */
function setHintPulse(sel,on){$$('.jhint').forEach(e=>e.classList.remove('jhint'));if(on)sel.forEach(e=>e&&e.classList.add('jhint'))}
/* wait for a tap anywhere on the stage (not the Pause button). After a few seconds Aara reminds; later it goes on by itself. */
async function waitTap(targets,hintText){
 let tapped=false;const h=e=>{if(e.target.closest('#hud,#pausecard,#lidcard'))return;tapped=true};
 document.addEventListener('pointerdown',h,true);setHintPulse(targets,1);
 try{let t=0,said=0;while(!tapped){await chk();await sl(100);if(paused)continue;t+=100;
  if(t===5000&&!said){said=1;await say('aara',hintText);}
  if(t>=12000)break}}
 finally{document.removeEventListener('pointerdown',h,true);setHintPulse([],0)}
 sfx('pop')}

/* ---------- food ---------- */
function mkItem(n,who){const w=FOODW[n],[iw,ih]=FOODIMG[n],e=document.createElement('img');e.className='jfood';e.src=`art/jungle/${n}.webp`;e.alt=n;e.draggable=false;
 e.style.width=w+'%';e.style.aspectRatio=iw+'/'+ih;const [x,y]=HAND[who];e._x=x;e._y=y;setItem(e,x,y);box.appendChild(e);items[n]=e;return e}
function setItem(e,x,y){e.style.left=x+'%';e.style.top=y+'%'}
function glide(n,who,dx=0){const e=items[n];if(!e)return Promise.resolve();const [x,y]=HAND[who],x1=x+dx,x0=e._x,y0=e._y;
 const a=e.animate([{left:x0+'%',top:y0+'%'},{left:(x0+x1)/2+'%',top:(Math.min(y0,y)-10)+'%',offset:.5},{left:x1+'%',top:y+'%'}],{duration:1000,easing:'ease-in-out',fill:'forwards'});
 return a.finished.then(()=>{e.getAnimations().forEach(an=>an.cancel());e._x=x1;e._y=y;setItem(e,x1,y)}).catch(()=>{})}
async function give(n,from,to){const e=mkItem(n,from);sfx('pop');e.animate([{scale:.2,opacity:0},{scale:1,opacity:1}],{duration:400});
 if(to!==from)await glide(n,to,n==='juice'?4:0);else if(n==='juice'){e._x+=4;setItem(e,e._x,e._y)}}
async function eat(n,who,n2){for(const k of [n,n2]){const e=items[k];if(!e)continue;
  e.animate([{scale:1,rotate:'0deg'},{scale:1.12,rotate:'-5deg',offset:.25},{scale:.9,rotate:'5deg',offset:.5},{scale:0,rotate:'0deg',opacity:0}],{duration:900,fill:'forwards'}).finished.then(()=>{e.remove();delete items[k]}).catch(()=>{})}
 sfx('pop');setP(who,'happy');chars[who]._base='happy';await sl(900)}
function carrot(who){const e=document.createElement('div');e.className='jcarrot';e.innerHTML='<svg viewBox="0 0 60 120"><path d="M30 4 Q22 -8 14 2 M30 4 Q30 -10 34 -6 M30 4 Q38 -8 46 0" stroke="#43a047" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 22 Q30 6 46 22 L34 112 Q30 118 26 112Z" fill="#fb8c00" stroke="#c25e00" stroke-width="3"/><path d="M22 40 h14 M26 62 h12 M28 84 h8" stroke="#c25e00" stroke-width="3" stroke-linecap="round"/></svg>';
 const [x,y]=HAND[who];e.style.left=(x-1)+'%';e.style.top=(y-14)+'%';box.appendChild(e);items.carrot=e;
 e.animate([{rotate:'0deg',translate:'0 0'},{rotate:'-12deg',translate:'0 -4px'},{rotate:'0deg',translate:'0 0'}],{duration:420,iterations:6});
 setTimeout(()=>{e.animate([{scale:1,opacity:1},{scale:.1,opacity:0}],{duration:400,fill:'forwards'}).finished.then(()=>{e.remove();delete items.carrot})},2600)}
const _sfxJ=sfx;
sfx=function(n){if(n==='crunch'){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const A=actx;for(let j=0;j<3;j++){const b=A.createBuffer(1,A.sampleRate*.08,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(A.sampleRate*.012));const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=2500;g.gain.value=.6;s.connect(f).connect(g).connect(A.destination);s.start(A.currentTime+j*.14)}}catch(e){}}else _sfxJ.apply(this,arguments)};

/* ---------- the show ---------- */
let pending=[];
async function playSong(src,cues,dance){
 await chk();$('#cap').innerHTML=`<span class="who">♪</span> Aara Jungle`;
 const t0=Date.now(),list=(cues||[]).slice().sort((a,b)=>a[0]-b[0]);let ci=0,done=false;
 const song=playClip(src).then(()=>done=true);const th=e=>{if(!e.target.closest('#hud,#pausecard,#lidcard')&&chars.luna&&chars.luna.style.display!=='none')stars('luna',8)};if(!dance)document.addEventListener('pointerdown',th,true);
 const tick=async()=>{while(!done){await sl(60);if(paused||quit)continue;const el=(Date.now()-t0)/1000;while(ci<list.length&&list[ci][0]<=el){const c=list[ci++];if(c[1]==='enter')enter(c[2]);else if(c[1]==='stars')stars(c[2]);else if(c[1]==='bounce')bounce(c[2]);else if(c[1]==='waveall')Object.keys(chars).forEach(k=>{if(chars[k].style.display!=='none')wave(k,1500)})}}};
 await Promise.all([song,tick()]);document.removeEventListener('pointerdown',th,true);
 for(;ci<list.length;ci++){const c=list[ci];if(c[1]==='enter')await enter(c[2])}
}
async function waitBalloons(b){let tapped=false;const h=e=>{if(e.target.closest('#hud,#pausecard,#lidcard'))return;tapped=true};document.addEventListener('pointerdown',h,true);
 b.style.display='';b.classList.add('jhint');b.animate([{translate:'0 0'},{translate:'0 -2%'},{translate:'0 0'}],{duration:1600,iterations:4});
 try{let t=0;while(!tapped&&t<7000){await chk();await sl(100);if(!paused)t+=100}}finally{document.removeEventListener('pointerdown',h,true);b.classList.remove('jhint')}
 sfx('chime');await b.animate([{translate:'0 0',opacity:1},{translate:'0 -90%',opacity:0}],{duration:1800,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{});b.remove();delete items.balloons}
async function clapN(n){for(let i=0;i<n;i++){await chk();sfx('clap');Object.keys(chars).forEach(k=>{if(chars[k].style.display!=='none'){chars[k]._base='cheer';setP(k,'cheer')}});burst2();await sl(330);Object.keys(chars).forEach(k=>{if(chars[k].style.display!=='none'){chars[k]._base='happy';setP(k,'happy')}});await sl(330)}}
function burst2(){const s=document.createElement('div');s.className='jclap';s.textContent='👏';box.appendChild(s);s.animate([{scale:.4,opacity:1},{scale:1.5,opacity:0}],{duration:600}).onfinish=()=>s.remove()}
function notes(k,on){const c=chars[k];if(!on){clearInterval(c._n);return}c._n=setInterval(()=>{const n=document.createElement('i');n.className='jnote';n.textContent=['♪','♫'][Math.random()*2|0];n.style.left=(c._x+(Math.random()-.5)*8)+'%';n.style.top=(c._y-CH[k].h-2)+'%';box.appendChild(n);
 n.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-90px) rotate(20deg)',opacity:0}],{duration:1800}).onfinish=()=>n.remove()},450)}
function setScene(n){box.querySelector('.jgbg').src=`art/jungle/${n==='gate'?'scene1':'scene2'}.webp`;box.classList.toggle('party',n==='party');
 if(n==='party'){box.querySelector('.jgtable').src='art/jungle/scene2.webp';box.querySelector('.jgtable').style.display='block';
  const b=mkBalloons();}else box.querySelector('.jgtable').style.display='none'}
function mkBalloons(){if(items.balloons)return;const e=mkItem('balloons','aara');e.style.left='21%';e.style.top='54%';e._x=21;e._y=54;e.style.zIndex=600;e.classList.add('jbob');items.balloons=e}
async function dance(){const ks=Object.keys(chars).filter(k=>chars[k].style.display!=='none');ks.forEach(k=>{chars[k]._base='dance';setP(k,'dance');chars[k].classList.add('dancing')})}
async function runJungle(){
 const my=++run;preload();build();
 $('#cap').innerHTML='';$('#stage').classList.add('jg');
 JE=EPD;const badge=box.querySelector('.jgbadge');badge.textContent='Aara Jungle · Episode 9';
 const runs=S.jgRuns=(S.jgRuns||0);let foods=JE.foodOrder.slice();
 if(runs>0)foods=foods.sort(()=>Math.random()-.5);
 const stepsList=JE.steps,tot=stepsList.filter(s=>s[0]==='node').length;let ni=0;
 const nodeStart=(name)=>{ni++;try{setProg((ni-1)/tot);if(_trkRun){_trkRun.nid=name;_trkRun.i=ni-1;_trkRun.n=tot}}catch(e){}};
 const doStep=async s=>{
  const [op,a,b,c]=s;
  switch(op){
  case 'node':nodeStart(a);break;
  case 'scene':setScene(a);if(a==='party'){Object.keys(CH).forEach(k=>{if(chars[k].style.display!=='none')place(k,GATE[k][0],GATE[k][1],1)})}break;
  case 'enter':{await enter(a);break}
  case 'song':await playSong('audio/jungle/'+(a==='theme'?'theme.mp3':a+'.mp3'),b);break;
  case 'say':await say(a,b);break;
  case 'sayall':await sayAll(a,b);break;
  case 'waveall':{await waitTap(Object.values(chars),JE.hints[1]);Object.keys(CH).forEach(k=>wave(k,1600));sfx('chime');await sl(1800);break}
  case 'tapgo':await waitTap([chars.aara],JE.tapHints.go);break;
  case 'tapsit':{await waitTap(Object.values(chars),JE.tapHints.sit);sfx('pop');
   const order=['pip','ziggy','jumbo','bunny','tukku','rusty','luna','aara'];
   await Promise.all(order.map(async(k,i)=>{await sl(i*160);await hop(k,SEAT[k][0],SEAT[k][1])}));
   Object.keys(chars).forEach(k=>chars[k].classList.remove('idle'));await sl(300);break}
  case 'foods':{let n=0;for(const f of foods){nodeStart('food_'+f);await say('aara',n===foods.length-1?JE.cues.last:JE.cues.normal);for(const st of JE.foods[f])await doStep(st);n++}break}
  case 'sip':{const e=items[a];if(e)e.animate([{rotate:'0deg'},{rotate:'-28deg'},{rotate:'0deg'},{rotate:'-28deg'},{rotate:'0deg'}],{duration:1600});sfx('pop');await sl(1500);break}
  case 'balloons':{const b=items.balloons;await say('aara',JE.tapHints.balloons);if(b){b.classList.remove('jbob');await waitBalloons(b)}await sl(600);break}
  case 'give':await give(a,b,c);break;
  case 'pass':await glide(a,b,a==='juice'?4:0);break;
  case 'tappass':{await waitTap([items[a],chars[b]],JE.hints[0]);await glide(a,b);if(c)await glide(c,b,4);break}
  case 'eat':await eat(a,b,c);break;
  case 'carrot':carrot(a);sfx('crunch');setTimeout(()=>sfx('crunch'),700);break;
  case 'shiver':{const e=chars[a];e.animate([{rotate:'-3deg'},{rotate:'3deg'},{rotate:'-3deg'}],{duration:140,iterations:10});break}
  case 'wiggle':{const e=chars[a];e._base='cheer';setP(a,'cheer');e.animate([{rotate:'-9deg',scale:'1 1'},{rotate:'9deg',scale:'1.06 .94'},{rotate:'-9deg',scale:'1 1'}],{duration:360,iterations:6});sfx('pop');await sl(2200);e._base='happy';setP(a,'happy');break}
  case 'laugh':{chars.jumbo.animate([{translate:'-50% 0'},{translate:'-50% -4%'},{translate:'-50% 0'}],{duration:260,iterations:6});wobbleAll();sfx('chime');await sl(1600);break}
  case 'taplaugh':{await waitTap([chars[a]],JE.tapHints.laugh);wobbleAll();chars.jumbo.animate([{translate:'-50% 0'},{translate:'-50% -4%'},{translate:'-50% 0'}],{duration:260,iterations:6});await say(a,b);break}
  case 'clap':await clapN(a);break;
  case 'dancesong':{await dance();notes('tukku',1);
   let taps=0;const h=e=>{if(e.target.closest('#hud,#pausecard,#lidcard'))return;sfx('clap');burst2()};document.addEventListener('pointerdown',h,true);
   try{await playSong('audio/jungle/'+a+'.mp3',[],true)}finally{document.removeEventListener('pointerdown',h,true);notes('tukku',0)}
   Object.keys(chars).forEach(k=>{chars[k].classList.remove('dancing');chars[k]._base='happy';setP(k,'happy')});await sl(500);break}
  case 'byeall':{
   const ks=['pip','ziggy','jumbo','bunny','tukku','rusty','luna'];
   for(const k of ks){chars[k]._base='wave';setP(k,'wave')}
   for(const k of ['luna','bunny','jumbo','ziggy']){await say(k,'Bye bye!')}
   setP('aara','wave');chars.aara._base='wave';
   await sl(500);$('#cap').innerHTML='';
   await Promise.all([...ks,'aara'].map((k,i)=>{const dir=SEAT[k][0]<50?-1:1;return sl(i*120).then(()=>walkTo(k,dir<0?-22:122,SEAT[k][1],2200))}));
   Object.values(chars).forEach(c=>c.style.display='none');
   const b=items.balloons;if(b){b.animate([{translate:'0 0'},{translate:'0 -3%'},{translate:'0 0'}],{duration:2400,iterations:2});}
   sfx('chime');await sl(600);break}
  }};
 try{
  for(const s of stepsList){if(my!==run)return;await doStep(s)}
  setProg(1);finish(true)
 }catch(e){if(e!=='quit')console.error(e);finish(false)}
}
/* hook into the app */
const _playJ=play;
play=function(){if(EPD&&EPD.kind==='jungle'){
  quit=false;paused=false;log=[];t0=Date.now();feathers=0;GOAL=0;
  try{_trkRun={t0:Date.now(),sent:0,act:0};track('start')}catch(e){}
  $('#stage').classList.remove('jg');show('stage');
  try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}
  $('#micmode').textContent='Taps only';$('#micbtn').style.display='none';
  return runJungle()}
 $('#stage').classList.remove('jg');return _playJ.apply(this,arguments)};
const _finJ=finish;
finish=async function(done){const jungle=EPD&&EPD.kind==='jungle';
 if(jungle){S.jgRuns=(S.jgRuns||0)+(done?1:0);
  Object.values(chars).forEach(c=>{clearInterval(c._t);clearInterval(c._n)});$$('.jhint').forEach(e=>e.classList.remove('jhint'))}
 const r=await _finJ.apply(this,arguments);
 if(jungle){const old=$('#sumBody').innerHTML;$('#stage').classList.remove('jg');if(jg){jg.remove();jg=null}
  const mins=Math.max(1,Math.round((Date.now()-t0)/60000));
  $('#sumBody').innerHTML=`<p><b>${esc(nm())}</b> ${done?'enjoyed':'played part of'} <b>${esc(EPD.title)}</b> in about ${mins} min: a jungle party with all the friends, with sharing, giggles and dancing.</p><p class="small">Ages ${esc(EPD.ages)}. Taps only, no questions.</p>`+((/<p class="small">High fives[\s\S]*$/.exec(old)||[''])[0])}
 return r};
})();
