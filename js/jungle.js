/* Aara Live: "Aara Jungle" shows (ages 2-3). A party with all the friends, taps only, no questions.
   Episode file has "kind":"jungle": a flat list of steps, played here on its own stage (#jg) with real art (scene pictures, friend poses, food).
   Voices: audio/jungle/<friend>/<hash>.mp3 (Qwen3-TTS, locked voices). The same recording is used for the girl and the boy look of Aara.
   Everything said is drawn; food and props vanish after use. Classic script, loaded last. */
'use strict';
(function(){
const BOX={}, CLIPJ={};
/* content height (% of the picture) per friend. h = image height so the drawn friend has that height */
const CH={luna:{h:34},pip:{h:30},bunny:{h:31},ziggy:{h:34},jumbo:{h:42},tukku:{h:36},rusty:{h:30},aara:{h:38},santa:{h:56}};
const NAME={luna:'Luna',pip:'Pip',bunny:'Bunny',ziggy:'Ziggy',jumbo:'Jumbo',tukku:'Tukku',rusty:'Rusty',aara:'Aara',santa:'Santa'};
/* where each friend stands at the gate / sits at the table (x centre %, feet y %) */
const GATE={luna:[9,94],pip:[21,90],bunny:[33,96],ziggy:[45,90],jumbo:[57,96],tukku:[69,90],rusty:[81,96],aara:[92,96]};
const SEATSC=.8,SEAT={luna:[12,57],bunny:[23,57],pip:[34,57],jumbo:[45,57],aara:[56,57],ziggy:[67,57],tukku:[78,57],rusty:[89,57],santa:[88,99]},BAGX=25;
/* where a friend holds food (x %, y % of picture) */
const HAND={pip:[38,60],ziggy:[50,59],jumbo:[63,60],bunny:[35,86],tukku:[50,88],rusty:[65,87],luna:[16,78],aara:[86,80]};
const FOODW={pizza:10,veggies:13,icecream:10,fruit:11.5,juice:11,balloons:9};
const FOODIMG={pizza:[519,405],veggies:[543,342],icecream:[435,433],fruit:[493,407],juice:[572,361],balloons:[400,494]};
const POSES=['neutral','talk','blink','wave','explain','cheer','dance','happy','think'];
let jg=null,box=null,chars={},items={},pose={},run=0,speaking=null,JE=null;
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const chk=async()=>{await gate();if(quit)throw 'quit'};
const img=(k,p)=>k==='aara'?`art/aara/${S.g==='boy'?'boy':'girl'}-${p}.webp`:k==='santa'?`art/friends/santa-${['talk','neutral','wave'].includes(p)?p:(['cheer','happy','dance'].includes(p)?'wave':'neutral')}.webp`:`art/friends/${k}-${p}.webp`;

function build(){
 if(jg)jg.remove();
 jg=document.createElement('div');jg.id='jg';
 jg.innerHTML='<div id="jgbox"><img class="jgbg" alt=""><img class="jgtable" alt=""><div class="jgbadge"></div><div class="jwel">to Aara Jungle</div><div class="jsign">Welcome to<br>Aara Jungle</div><div id="jgprompt"></div><div id="jglyr"></div></div>';
 $('#stage').appendChild(jg);box=$('#jgbox');decor();
 chars={};items={};pose={};
 for(const k in CH){const c=document.createElement('div');c.className='jc';c.dataset.k=k;c.innerHTML=`<img alt="${NAME[k]}" draggable="false">`;
  c.style.height=CH[k].h+'%';c.style.display='none';box.appendChild(c);chars[k]=c;pose[k]='neutral';setP(k,'neutral')}
}
/* Christmas: string lights, soft snow, tree, Santa hats, presents */
const BULB=['#ff8a80','#ffd54f','#81c784','#90caf9','#ffb74d'];
function decor(){
 const L=document.createElement('div');L.className='jlights';let h='';
 for(let i=0;i<22;i++){const x=2+i*4.6,y=1.2+Math.abs(Math.sin(i*.5))*2.4;h+=`<i style="left:${x}%;top:${y}%;background:${BULB[i%5]};animation-delay:${(i%5)*.35}s"></i>`}
 L.innerHTML=h;box.appendChild(L);
 const S2=document.createElement('div');S2.className='jsnowbox';let sn='';
 for(let i=0;i<34;i++){sn+=`<b style="left:${Math.random()*100}%;width:${4+Math.random()*6}px;height:${4+Math.random()*6}px;animation-duration:${9+Math.random()*9}s;animation-delay:-${Math.random()*14}s;opacity:${.5+Math.random()*.4}"></b>`}
 S2.innerHTML=sn;box.appendChild(S2);
 const T=document.createElement('img');T.className='jtree';T.src='art/jungle/xm-tree.svg';T.alt='';T.style.display='none';box.appendChild(T)}
const HATP={luna:[34,-1,52],pip:[50,9,50],bunny:[52,9,46],ziggy:[44,7,52],jumbo:[50,3.6,50],tukku:[50,0,46],rusty:[50,8,56],aara:[50,6,34]};
function hats(){return;for(const k in HATP){const c=chars[k];if(!c||c.querySelector('.jhat'))continue;const [x,t,w]=HATP[k],h=document.createElement('div');h.className='jhat';
  h.innerHTML='<svg viewBox="0 0 100 80"><path d="M10 62 Q22 14 62 8 Q74 6 80 20 Q86 34 92 62Z" fill="#e57373" stroke="#b71c1c" stroke-width="4" stroke-linejoin="round"/><circle cx="82" cy="20" r="9" fill="#fff" stroke="#cfd8dc" stroke-width="3"/><rect x="4" y="56" width="92" height="20" rx="10" fill="#fff" stroke="#cfd8dc" stroke-width="3"/></svg>';
  h.style.left=x+'%';h.style.top=t+'%';h.style.width=w+'%';c.appendChild(h)}}
function setP(k,p){pose[k]=p;const i=chars[k].firstChild;i.src=img(k,p)}
function place(k,x,y,sc){const c=chars[k];c.style.left=x+'%';c.style.top=(y-CH[k].h)+'%';c.style.zIndex=Math.round(y*10);c.style.scale=sc||1;c._x=x;c._y=y}
function preload(){const ks=Object.keys(CH);for(const k of ks)for(const p of ['neutral','talk','wave','cheer','dance','happy','explain','blink'])new Image().src=img(k,p);
 ['scene1','scene4','pizza','veggies','icecream','fruit','juice','balloons'].forEach(n=>new Image().src=`art/jungle/${n}.webp`)}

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
  const c0=chars[k];c0.classList.add('speaking');spotOn([k]);
  if(PICN())await sl(500);else if(k!=='aara'){c0._base='wave';setP(k,'wave');await sl(900);c0._base='neutral'}else await sl(300);
  const mo=has&&MOUTH&&MOUTH[`${k}/${FNV(t)}`];
  if(!mo)talkAnim(k,1);else chars[k].classList.add('talk');
  if(has)await playJ(clipSrc(k,t),k);else await sl(Math.max(1200,t.length*70));
  if(!mo)talkAnim(k,0);else{chars[k].classList.remove('talk');setP(k,chars[k]._base||'neutral')}
 }while(interrupted);
 chars[k].classList.remove('speaking');spotOff([k]);
 await sl(800);
}
async function sayAll(ks,t){
 await chk();$('#cap').innerHTML=`<span class="who">Everybody:</span> ${esc(t)}`;
 await MP;spotOn(ks);
 await Promise.all(ks.map(async k=>{const has=(await loadJ(k)).has(FNV(t));has?await playJ(clipSrc(k,t),k):await sl(1100)}));
 ks.forEach(k=>setP(k,chars[k]._base||'neutral'));spotOff(ks);await sl(260);
}

/* ---------- moving the friends ---------- */
function anim(el,frames,opt){return el.animate(frames,Object.assign({fill:'forwards',easing:'ease-in-out'},opt)).finished.catch(()=>{})}
function showC(k,x,y,sc){const c=chars[k];c.style.display='';place(k,x,y,sc);return c}
async function walkTo(k,x,y,ms=1400){const c=chars[k],x0=c._x,y0=c._y;c.style.zIndex=Math.round(y*10);
 const a=anim(c,[{left:x0+'%',top:(y0-CH[k].h)+'%',offset:0},{left:(x0+x)/2+'%',top:((y0+y)/2-CH[k].h-2.5)+'%',offset:.5},{left:x+'%',top:(y-CH[k].h)+'%'}],{duration:ms});
 await a;c.getAnimations().forEach(an=>an.cancel());place(k,x,y,c.style.scale||1)}
/* Santa dances and sings along to the Merry Christmas song, then waves and walks away */
async function santaDance(){const c=chars.santa,y=99;sdOn=true;notes('santa',1);let f=0;
 const bo=c.animate([{translate:'-50% 0'},{translate:'-50% -9%'},{translate:'-50% 0'}],{duration:540,iterations:Infinity,easing:'ease-out'});
 const wo=c.animate([{rotate:'-7deg'},{rotate:'7deg'},{rotate:'-7deg'}],{duration:1080,iterations:Infinity,easing:'ease-in-out'});
 const pt=setInterval(()=>{if(sdOn)setP('santa',f++%2?'wave':'talk')},380);
 (async()=>{const path=[58,52];let i=0;while(sdOn){const x=path[i%path.length],x0=c._x,du=i++===0?2200:750;
   const a=c.animate([{left:x0+'%'},{left:x+'%'}],{duration:du,fill:'forwards',easing:'ease-in-out'});await a.finished.catch(()=>{});if(!sdOn)break;a.cancel();place('santa',x,y,c.style.scale||1)}})();
 return async()=>{sdOn=false;clearInterval(pt);notes('santa',0);bo.cancel();wo.cancel();c.getAnimations().forEach(a=>a.cancel());setP('santa','wave');
  c.classList.add('leaving');await walkTo('santa',c._x,132,2800);c.style.display='none'}}
let sdOn=false;
async function enter(k){const c=showC(k,50,58,.25);c.style.opacity=0;sfx('pop');const [x,y]=GATE[k];c._x=50;c._y=58;
 anim(c,[{opacity:0},{opacity:1}],{duration:300});
 const s0=.28;c.style.scale=s0;
 await Promise.all([anim(c,[{left:'50%',top:(58-CH[k].h*s0)+'%',scale:s0},{left:x+'%',top:(y-CH[k].h)+'%',scale:1}],{duration:1500,easing:'ease-out'})]);
 c.getAnimations().forEach(an=>an.cancel());c.style.opacity=1;place(k,x,y,1);c.classList.add('idle');wave(k,900)}
function wave(k,ms=1200){const was=pose[k];setP(k,'wave');chars[k]._base='wave';setTimeout(()=>{chars[k]._base='neutral';if(!chars[k].classList.contains('talk'))setP(k,'neutral')},ms)}
function hop(k,x,y,sc,late){const c=chars[k];if(!late)c.style.zIndex=Math.round(y*10);const x0=c._x,y0=c._y,s0=+c.style.scale||1,s1=sc||s0;
 const a=c.animate([{left:x0+'%',top:(y0-CH[k].h)+'%',scale:s0},{left:(x0+x)/2+'%',top:(Math.min(y0,y)-CH[k].h-9)+'%',scale:(s0+s1)/2,offset:.5},{left:x+'%',top:(y-CH[k].h)+'%',scale:s1}],{duration:900,easing:'ease-in-out',fill:'forwards'});
 return a.finished.then(()=>{c.getAnimations().forEach(an=>an.cancel());place(k,x,y,s1)}).catch(()=>{})}
function stars(k,n=14){const c=chars[k],b=box.getBoundingClientRect();let r=c.getBoundingClientRect();if(PICN()&&SPOT[k]){const[cx,cy,w,h]=SPOT[k];r={left:b.left+(cx-w/2)/100*b.width,top:b.top+(cy-h/2)/100*b.height,width:w/100*b.width,height:h/100*b.height}}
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
async function waitTap(targets,hintText,promptText){
 let tapped=false;const pr=$('#jgprompt');if(pr&&promptText){pr.textContent='👆 '+promptText;pr.classList.add('on')}const h=e=>{if(e.target.closest('#hud,#pausecard,#lidcard'))return;tapped=true};
 document.addEventListener('pointerdown',h,true);setHintPulse(targets,1);
 try{let t=0,said=0;while(!tapped){await chk();await sl(100);if(paused)continue;t+=100;
  if(t===5000&&!said){said=1;await say('aara',hintText);}
  if(t>=12000)break}}
 finally{document.removeEventListener('pointerdown',h,true);setHintPulse([],0);if(pr)pr.classList.remove('on')}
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
/* everybody at the table gets some, passes it around, and eats or drinks together */
const SEATED=['luna','pip','ziggy','jumbo','aara','rusty','tukku','bunny'];
function copyItem(n,from){const w=FOODW[n]*.78,[iw,ih]=FOODIMG[n],e=document.createElement('img');e.className='jfood';e.src=`art/jungle/${n}.webp`;e.alt=n;e.draggable=false;
 e.style.width=w+'%';e.style.aspectRatio=iw+'/'+ih;const [x,y]=HAND[from];e._x=x;e._y=y;setItem(e,x,y);e.style.opacity=0;box.appendChild(e);return e}
function flyTo(e,x1,y1,ms=900){const x0=e._x,y0=e._y;e.style.opacity=1;
 return e.animate([{left:x0+'%',top:y0+'%'},{left:(x0+x1)/2+'%',top:(Math.min(y0,y1)-9)+'%',offset:.5},{left:x1+'%',top:y1+'%'}],{duration:ms,easing:'ease-in-out',fill:'forwards'}).finished.then(()=>{e.getAnimations().forEach(an=>an.cancel());e._x=x1;e._y=y1;setItem(e,x1,y1)}).catch(()=>{})}
async function feast(n,from,n2){
 const names=[n,n2].filter(Boolean);
 for(const k of names){const o=items[k];if(o){o.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).finished.then(()=>{o.remove();delete items[k]}).catch(()=>{})}}
 await sl(250);
 const ks=SEATED.filter(k=>chars[k]&&chars[k].style.display!=='none');
 const all=[];
 /* pass 1: from the giver out to everybody */
 await Promise.all(ks.map(async(k,i)=>{await sl(i*140);for(const f of names){const e=copyItem(f,from);all.push([k,e,f]);sfx('pop');await flyTo(e,HAND[k][0]+(f==='juice'?4:0),HAND[k][1],850)}}));
 /* pass 2: a few swap around the table, here and there */
 const sw=ks.slice().sort(()=>Math.random()-.5).slice(0,4);
 await Promise.all(sw.map(async(k,i)=>{const mine=all.filter(a=>a[0]===k);const tgt=ks[(ks.indexOf(k)+1)%ks.length];await sl(i*180);
  for(const [,e] of mine.slice(0,1)){await flyTo(e,HAND[tgt][0],HAND[tgt][1],800);await flyTo(e,HAND[k][0],HAND[k][1],800)}}));
 /* everybody eats or drinks */
 const drink=names.includes('juice')||n==='icecream';
 await Promise.all(all.map(async([k,e,f],i)=>{await sl((i%ks.length)*110);
  chars[k]._base='happy';setP(k,'happy');
  const bite=f==='juice'?'pop':(f==='icecream'?'pop':'crunch');
  for(let j=0;j<3;j++){setP(k,j%2?'happy':'talk');e.animate([{scale:1,rotate:'0deg'},{scale:1.12,rotate:'-6deg'},{scale:.95,rotate:'5deg'},{scale:1,rotate:'0deg'}],{duration:420});sfx(bite);await sl(430)}
  setP(k,'happy');await e.animate([{scale:1,opacity:1},{scale:0,opacity:0}],{duration:420,fill:'forwards'}).finished.catch(()=>{});e.remove()}));
 await sl(300)}
function carrot(who){const e=document.createElement('div');e.className='jcarrot';e.innerHTML='<svg viewBox="0 0 60 120"><path d="M30 4 Q22 -8 14 2 M30 4 Q30 -10 34 -6 M30 4 Q38 -8 46 0" stroke="#43a047" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 22 Q30 6 46 22 L34 112 Q30 118 26 112Z" fill="#fb8c00" stroke="#c25e00" stroke-width="3"/><path d="M22 40 h14 M26 62 h12 M28 84 h8" stroke="#c25e00" stroke-width="3" stroke-linecap="round"/></svg>';
 const [x,y]=HAND[who];e.style.left=(x-1)+'%';e.style.top=(y-14)+'%';box.appendChild(e);items.carrot=e;
 e.animate([{rotate:'0deg',translate:'0 0'},{rotate:'-12deg',translate:'0 -4px'},{rotate:'0deg',translate:'0 0'}],{duration:420,iterations:6});
 setTimeout(()=>{e.animate([{scale:1,opacity:1},{scale:.1,opacity:0}],{duration:400,fill:'forwards'}).finished.then(()=>{e.remove();delete items.carrot})},2600)}
const _sfxJ=sfx;
sfx=function(n){if(n==='crunch'){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const A=actx;for(let j=0;j<3;j++){const b=A.createBuffer(1,A.sampleRate*.08,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(A.sampleRate*.012));const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=2500;g.gain.value=.6;s.connect(f).connect(g).connect(A.destination);s.start(A.currentTime+j*.14)}}catch(e){}}else _sfxJ.apply(this,arguments)};

/* ---------- the show ---------- */
let pending=[];
const LY1=[[0,'Aara Jungle, come and play!'],[4.3,'Pip, Bunny, Ziggy, Jumbo, hooray!'],[8.2,'Luna, Tukku, Rusty too,'],[12.2,'Aara Jungle is here for you!']];
const LYR=LY1.concat(LY1.map(([t,x])=>[t+16,x]));
const L2=['Aara Jungle, come and play!','Pip, Bunny, Ziggy, Jumbo, hooray!','Luna, Tukku, Rusty too,','Aara Jungle is here for you!'];
const LYS=[[3.9,L2[0]],[8,L2[0]],[12,L2[0]],[15.8,L2[1]],[20,L2[1]],[24,L2[1]],[28.2,L2[1]],[32.2,L2[2]],[36,L2[2]],[40.4,L2[3]],[44.2,L2[3]],[51.7,L2[3]],[56,L2[3]],[60.5,'']];
const MCA='Merry Christmas, Merry Christmas, happy Christmas day!',MCB="Merry Christmas, Merry Christmas, let's all clap and play!";
let lyList=null;const LYM=[[8.1,'🎄 '+MCA],[12,'👏 '+MCA],[16.4,'🎄 '+MCB],[20.4,'👏 '+MCB],[32.1,'🎄 '+MCA],[36,'👏 '+MCA],[40.5,'🎄 '+MCB],[44.4,'👏 '+MCB],[48.4,"🎄 Let's all clap and play!"],[52.5,'🎄 Happy Christmas day!'],[54.3,'🎄 Merry Christmas everyone!'],[56.5,'👏 Merry Christmas everyone!'],[59,'']];
function lyric(el,dance){const d=$('#jglyr');if(!d)return;let cur=null;for(const [t,x] of (dance?(lyList||LYS):LYR)){if(t<=el)cur=x;else break}
 if(cur!==d._cur){d._cur=cur;d.textContent=cur||'';d.classList.toggle('on',!!cur);if(cur)d.animate([{scale:'.9',opacity:.2},{scale:'1',opacity:1}],{duration:260})}}
async function playSong(src,cues,dance){
 await chk();$('#cap').innerHTML='';
 const t0=Date.now(),list=(cues||[]).slice().sort((a,b)=>a[0]-b[0]);let ci=0,done=false;
 const song=playClip(src).then(()=>done=true);const th=e=>{if(!e.target.closest('#hud,#pausecard,#lidcard')&&chars.luna&&chars.luna.style.display!=='none')stars('luna',8)};if(!dance)document.addEventListener('pointerdown',th,true);
 const tick=async()=>{while(!done){await sl(60);if(paused||quit)continue;const el=(Date.now()-t0)/1000;lyric(el,dance);while(ci<list.length&&list[ci][0]<=el){const c=list[ci++];if(c[1]==='enter')enter(c[2]);else if(c[1]==='stars')stars(c[2]);else if(c[1]==='bounce')bounce(c[2]);else if(c[1]==='waveall')Object.keys(chars).forEach(k=>{if(chars[k].style.display!=='none')wave(k,1500)})}}};
 await Promise.all([song,tick()]);document.removeEventListener('pointerdown',th,true);{const d=$('#jglyr');if(d){d._cur=null;d.classList.remove('on')}}
 for(;ci<list.length;ci++){const c=list[ci];if(c[1]==='enter')await enter(c[2])}
}
/* lots of soft-color balloons float up from the table; tap anywhere to pop them */
async function balloonShow(){
 await say('aara',JE.tapHints.balloons);
 const cols=['#ff9a9a','#ffcc80','#fff29a','#a5dfa8','#8fe0ea','#9cc7f5','#d3a4e6','#f7a8c8'],N=48,list=[];
 const pr=$('#jgprompt');if(pr){pr.textContent='👆 Tap the balloons!';pr.style.top='55%';pr.classList.add('on')}
 for(let i=0;i<N;i++){const b=document.createElement('div');b.className='jbal';const col=cols[i%cols.length];b.style.setProperty('--c',col);
  const x0=30+Math.random()*40,y0=60+Math.random()*7,x1=5+(i/(N-1))*90+(Math.random()-.5)*6,y1=6+Math.random()*32;
  b.style.left=x0+'%';b.style.top=y0+'%';b.style.opacity=0;box.appendChild(b);b._x1=x1;b._y1=y1;list.push(b);
  b.animate([{left:x0+'%',top:y0+'%',scale:.2,opacity:0},{opacity:1,offset:.15},{left:x1+'%',top:y1+'%',scale:1,opacity:1}],{duration:2600+Math.random()*900,delay:i*70,easing:'ease-out',fill:'forwards'}).finished.then(()=>{if(b.isConnected){b.style.left=b._x1+'%';b.style.top=b._y1+'%';b.style.opacity=1;b.getAnimations().forEach(a=>a.cancel());b.style.animation=`jgb ${2.4+Math.random()*1.5}s ease-in-out infinite`}}).catch(()=>{});
  if(i%5===0)setTimeout(()=>sfx('pop'),i*70)}
 const pop=b=>{if(!b.isConnected||b._p)return;b._p=1;const r=b.getBoundingClientRect(),bb=box.getBoundingClientRect();sfx('pop');
  const s2=document.createElement('i');s2.className='jstar';s2.textContent='✦';s2.style.color=b.style.getPropertyValue('--c');s2.style.left=((r.left+r.width/2-bb.left)/bb.width*100)+'%';s2.style.top=((r.top+r.height/2-bb.top)/bb.height*100)+'%';box.appendChild(s2);
  s2.animate([{transform:'scale(.5)',opacity:1},{transform:'scale(2.2)',opacity:0}],{duration:500}).onfinish=()=>s2.remove();
  b.animate([{scale:1,opacity:1},{scale:1.5,opacity:0}],{duration:200,fill:'forwards'}).onfinish=()=>b.remove()};
 let taps=0;const h=e=>{if(e.target.closest('#hud,#pausecard,#lidcard'))return;taps++;const b=e.target.closest('.jbal');
  if(b)pop(b);else{const bb=box.getBoundingClientRect(),px=e.clientX,py=e.clientY;list.filter(x=>x.isConnected&&!x._p).sort((a,c)=>{const ra=a.getBoundingClientRect(),rc=c.getBoundingClientRect();return Math.hypot(ra.left-px,ra.top-py)-Math.hypot(rc.left-px,rc.top-py)}).slice(0,3).forEach(pop)}};
 document.addEventListener('pointerdown',h,true);
 try{let t=0;while(t<12000&&list.some(x=>x.isConnected&&!x._p)){await chk();await sl(100);if(!paused)t+=100}}finally{document.removeEventListener('pointerdown',h,true);if(pr){pr.classList.remove('on');pr.style.top=''}}
 /* the rest pop together */
 sfx('chime');stars('aara',10);list.forEach((b,i)=>setTimeout(()=>pop(b),i*40));await sl(40*N+700)}
async function clapN(n){for(let i=0;i<n;i++){await chk();sfx('clap');Object.keys(chars).forEach(k=>{if(chars[k].style.display!=='none'){chars[k]._base='cheer';setP(k,'cheer')}});burst2();await sl(330);Object.keys(chars).forEach(k=>{if(chars[k].style.display!=='none'){chars[k]._base='happy';setP(k,'happy')}});await sl(330)}}
function burst2(){const s=document.createElement('div');s.className='jclap';s.textContent='👏';box.appendChild(s);s.animate([{scale:.4,opacity:1},{scale:1.5,opacity:0}],{duration:600}).onfinish=()=>s.remove()}
function notes(k,on){const c=chars[k];if(!on){clearInterval(c._n);return}c._n=setInterval(()=>{const n=document.createElement('i');n.className='jnote';n.textContent=['♪','♫'][Math.random()*2|0];n.style.left=(c._x+(Math.random()-.5)*8)+'%';n.style.top=(c._y-CH[k].h-2)+'%';box.appendChild(n);
 n.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-90px) rotate(20deg)',opacity:0}],{duration:1800}).onfinish=()=>n.remove()},450)}
/* ---------- picnic picture: the friends are baked into scene5; a cut-out of each one bounces / glows when they talk or dance ---------- */
const PICN=()=>box.classList.contains('picnic');
const SPOT={luna:[21.8,42.5,15,36],bunny:[33.8,36,13,29],pip:[46.4,35,14,29],jumbo:[60.4,35,16,31],aara:[74.5,39.3,15,32],ziggy:[77.2,74.4,15,30],tukku:[32.9,78.6,15,32],rusty:[18.5,73.3,15,32]};
const spotEls={};
function spotOn(ks,mode){if(!PICN())return;ks.forEach((k,i)=>{const s=SPOT[k];if(!s||spotEls[k])return;const[cx,cy,w,h]=s;
  /* the talker POPS UP enlarged (no glow ring), so nobody has to search for who is speaking */
  const d=document.createElement('div');d.className='jspot';d.style.cssText=`left:${cx}%;top:${cy}%;width:${w}%;height:${h}%;background-image:url(${box.querySelector('.jgbg').src});background-size:${10000/w}% ${10000/h}%;background-position:${(cx-w/2)/(100-w)*100}% ${(cy-h/2)/(100-h)*100}%`;
  if(!box.querySelector('.jdim')){const m=document.createElement('div');m.className='jdim';box.appendChild(m);m.animate([{opacity:0},{opacity:1}],{duration:260,fill:'forwards'})}
  box.appendChild(d);spotEls[k]=[d];
  const big=mode==='dance'?1.2:1.9;
  d.animate([{translate:'-50% -50%',scale:1},{translate:'-50% calc(-50% - 3%)',scale:big,offset:.22},{translate:'-50% -50%',scale:big}],{duration:mode==='dance'?520:380,delay:mode==='dance'?i*70:0,fill:'forwards',easing:'cubic-bezier(.3,1.5,.5,1)'});
  if(mode==='dance')d.animate([{rotate:'-4deg'},{rotate:'4deg'}],{duration:520,delay:i*70,iterations:Infinity,direction:'alternate',easing:'ease-in-out'})})}
function spotOff(ks){(ks||Object.keys(spotEls)).forEach(k=>{const e=spotEls[k];if(!e)return;e.forEach(x=>x.remove());delete spotEls[k]});if(!Object.keys(spotEls).length)box&&box.querySelectorAll('.jdim').forEach(x=>x.remove())}
const ALL8=['luna','bunny','pip','jumbo','aara','ziggy','tukku','rusty'];
function setScene(n){box.querySelector('.jgbg').src=`art/jungle/${n==='gate'?'scene1':n==='party'?'scene5':'scene4'}.webp`;box.classList.toggle('party',n==='party');box.classList.toggle('picnic',n==='party');if(n==='party'){box.querySelector('.jsign').style.display='none';box.querySelector('.jwel').style.display='none';box.querySelector('.jgtable').style.display='none';return}box.querySelector('.jwel').style.display=n==='gate'?'block':'none';box.querySelector('.jsign').style.display='none';
 if(n==='party'){hats();const T=box.querySelector('.jtree');if(T)T.style.display='none';box.querySelector('.jgtable').src='art/jungle/scene4.webp';box.querySelector('.jgtable').style.display='block';
  }else box.querySelector('.jgtable').style.display='none'}
function mkBalloons(){if(items.balloons)return;const e=mkItem('balloons','aara');e.style.left='21%';e.style.top='54%';e._x=21;e._y=54;e.style.zIndex=600;e.classList.add('jbob');items.balloons=e}
/* Ziggy's silly party hat: a pizza on his head, sways, slides off, bounces on the table, and Ziggy spins dizzy */
async function sillyHat(k){const c=chars[k];c._base='cheer';setP(k,'cheer');
 const hx=c._x,hy=c._y-CH[k].h+2,hat=document.createElement('img');hat.className='jfood';hat.src='art/jungle/pizza.webp';hat.style.width='9%';hat.style.aspectRatio='519/405';
 hat.style.left=hx+'%';hat.style.top=hy+'%';hat.style.zIndex=1200;box.appendChild(hat);sfx('pop');
 await hat.animate([{scale:.1,opacity:0},{scale:1.1,opacity:1,offset:.6},{scale:1,opacity:1}],{duration:500,fill:'forwards'}).finished.catch(()=>{});
 /* sway: Ziggy tilts one way, the hat the other */
 const sw=[-14,14,-18,18,-22,22];
 for(const d of sw){c.animate([{rotate:'0deg'},{rotate:d+'deg'},{rotate:'0deg'}],{duration:420});hat.animate([{translate:'-50% -50%',rotate:'0deg'},{translate:`calc(-50% + ${d*-.35}%) -50%`,rotate:(d*-1.6)+'deg'},{translate:'-50% -50%',rotate:'0deg'}],{duration:420});sfx('pop');await sl(430)}
 /* slides off, bounces on the table */
 sfx('chime');const dx=(Math.random()<.5?-1:1)*10;
 const drop=hat.animate([{left:hx+'%',top:hy+'%',rotate:'0deg'},{left:(hx+dx*.6)+'%',top:(hy-5)+'%',rotate:'90deg',offset:.25},{left:(hx+dx)+'%',top:'56%',rotate:'200deg',offset:.55},{left:(hx+dx*1.2)+'%',top:'50%',rotate:'250deg',offset:.7},{left:(hx+dx*1.4)+'%',top:'57%',rotate:'330deg',offset:.85},{left:(hx+dx*1.5)+'%',top:'57%',rotate:'340deg'}],{duration:1600,easing:'ease-in',fill:'forwards'});
 const spin=c.animate([{rotate:'0deg',translate:'-50% 0',transformOrigin:'50% 55%'},{rotate:'360deg',translate:'-50% -9%',transformOrigin:'50% 55%',offset:.35},{rotate:'720deg',translate:'-50% 0',transformOrigin:'50% 55%',offset:.7},{rotate:'720deg',translate:'-50% 0',transformOrigin:'50% 55%'}],{duration:1600,easing:'ease-in-out'});
 await Promise.all([drop.finished.catch(()=>{}),spin.finished.catch(()=>{})]);
 /* dizzy */
 c.animate([{rotate:'-6deg'},{rotate:'6deg'},{rotate:'-6deg'}],{duration:260,iterations:4});await sl(1000);
 await hat.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).finished.catch(()=>{});hat.remove();c._base='happy';setP(k,'happy')}
/* ---------- Christmas dinner: everything on the table at once, everybody seated and calm ---------- */
const XFOOD=[['xm-pudding.svg',5.4,160/150,22,60.5],['veggies.webp',7.2,543/342,32,60.5],['xm-cookies.svg',6.4,200/150,42,60.5],['xm-turkey.svg',8.6,240/170,51,60.5],['fruit.webp',6.8,493/407,61,60.5],['xm-cocoa.svg',4.6,140/150,70,60.5],['xm-cookies.svg',6.4,200/150,79,60.5]];
let xitems=[];
async function xfood(){if(PICN()){sfx('chime');await sl(1400);return}xitems=XFOOD.map(([f,w,ar,x,y],i)=>{const e=document.createElement('img');e.className='jfood';e.src='art/jungle/'+f;e.alt='';e.draggable=false;e.style.width=w+'%';e.style.aspectRatio=String(ar);e.style.left=x+'%';e.style.top=y+'%';e.style.opacity=0;box.appendChild(e);
  e.animate([{scale:.2,opacity:0},{scale:1.08,opacity:1,offset:.7},{scale:1,opacity:1}],{duration:600,delay:i*60,fill:'forwards',easing:'ease-out'});return e});
 sfx('chime');await sl(1400)}
async function xbite(idx,n=1){if(PICN()){sfx('pop');await sl(300);return}const e=xitems[idx];if(!e)return;e._b=(e._b||0)+n;sfx('pop');
 e.animate([{scale:1-(e._b-n)*.2},{scale:1-e._b*.2}],{duration:700,fill:'forwards',easing:'ease-in-out'});await sl(300)}
async function swapPic(name){const bg=box.querySelector('.jgbg'),u=`art/jungle/${name}.webp`;
 const ok=await new Promise(r=>{const i=new Image();i.onload=()=>r(1);i.onerror=()=>r(0);i.src=u});if(!ok)return;
 await bg.animate([{opacity:1},{opacity:.15}],{duration:450,fill:'forwards'}).finished.catch(()=>{});bg.src=u;
 await bg.animate([{opacity:.15},{opacity:1}],{duration:550,fill:'forwards'}).finished.catch(()=>{})}
async function xeat(){if(PICN()){sfx('chime');await swapPic('scene6');await sl(300);return}await Promise.all(xitems.map(e=>e.animate([{opacity:1},{opacity:0,scale:0}],{duration:900,fill:'forwards'}).finished.catch(()=>{})));
 xitems.forEach(e=>e.remove());xitems=[];await sl(500)}
async function santaEnter(){const c=showC('santa',-14,99,.8);c.classList.add('idle');
 if(!c.querySelector('.jbag')){const bag=document.createElement('div');bag.className='jbag';bag.innerHTML=BAGSVG;c.insertBefore(bag,c.firstChild)}
 await walkTo('santa',SEAT.santa[0],SEAT.santa[1],2200);wave('santa',1400);await sl(900)}
const BAGSVG='<svg viewBox="0 0 120 140"><path d="M22 40 Q-4 90 8 124 Q60 142 112 124 Q124 90 98 40Z" fill="#c62828" stroke="#8e1b1b" stroke-width="4"/><path d="M30 70 Q24 100 30 128" stroke="#e57373" stroke-width="5" fill="none" opacity=".5"/><rect x="26" y="24" width="68" height="14" rx="7" fill="#fff" stroke="#cfd8dc" stroke-width="3"/><path d="M26 40 Q60 52 94 40" stroke="#6d4c41" stroke-width="5" fill="none"/><rect x="34" y="6" width="22" height="22" rx="3" fill="#90caf9"/><rect x="43" y="6" width="4" height="22" fill="#fff"/><rect x="60" y="2" width="22" height="26" rx="3" fill="#ffd54f"/><rect x="69" y="2" width="4" height="26" fill="#e57373"/></svg>';
const BLK={luna:[25,89],pip:[42,89],aara:[59,89],tukku:[76,89],bunny:[33,98],jumbo:[50,98],ziggy:[67,98],rusty:[84,98]};
async function toBlanket(){if(PICN())return;let b=box.querySelector('.jblanket');if(!b){b=document.createElement('div');b.className='jblanket';box.appendChild(b)}
 b.animate([{opacity:0},{opacity:1}],{duration:700,fill:'forwards'});sfx('pop');
 await Promise.all(Object.keys(BLK).map((k,i)=>sl(i*140).then(()=>hop(k,BLK[k][0],BLK[k][1],.85))));await sl(300)}
async function fromBlanket(){if(PICN())return;const b=box.querySelector('.jblanket');
 await Promise.all(Object.keys(BLK).map((k,i)=>sl(i*120).then(()=>hop(k,SEAT[k][0],SEAT[k][1],SEATSC,true))));
 if(b)await b.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).finished.catch(()=>{});if(b)b.remove();await sl(300)}
let bgm=null,bgmT=null;
function bgmStop(){clearInterval(bgmT);const a=bgm;bgm=null;if(a){const v0=a.volume;let n=0;const f=setInterval(()=>{n++;a.volume=Math.max(0,v0*(1-n/8));if(n>=8){clearInterval(f);try{a.pause()}catch(e){}}},100)}}
function bgmPlay(src,vol,loop){bgmStop();const a=new Audio(src);a.volume=vol;a.loop=!!loop;bgm=a;a.play().catch(()=>{});
 bgmT=setInterval(()=>{if(bgm!==a)return;if(quit){bgmStop();return}if(paused){if(!a.paused)a.pause()}else if(a.paused&&!a.ended)a.play().catch(()=>{})},200)}
let gifts=[];
async function giftsShow(){const cols=[['#e57373','#fff'],['#81c784','#ffd54f'],['#90caf9','#fff'],['#ffd54f','#e57373'],['#ce93d8','#fff'],['#ffb74d','#fff'],['#e57373','#ffd54f'],['#81c784','#fff']];
 const bag=chars.santa.querySelector('.jbag'),order=['luna','bunny','pip','jumbo','aara','ziggy','tukku','rusty'],sa=chars.santa;gifts=[];
 for(let i=0;i<order.length;i++){await chk();const sp=SPOT[order[i]],tx=sp[0],ty=Math.min(92,sp[1]+sp[3]*.42);
  const g=document.createElement('div');g.className='jgift';g.style.setProperty('--b',cols[i][0]);g.style.setProperty('--r',cols[i][1]);g.innerHTML='<div class="gb"></div><div class="gl"></div>';
  const br=bag.getBoundingClientRect(),bb=box.getBoundingClientRect(),bx=(br.left+br.width*.45-bb.left)/bb.width*100,by=(br.top+br.height*.1-bb.top)/bb.height*100;g.style.left=bx+'%';g.style.top=by+'%';g.style.opacity=0;box.appendChild(g);gifts.push(g);
  if(bag)bag.animate([{scale:'1 1'},{scale:'1.08 .9'},{scale:'.96 1.06'},{scale:'1 1'}],{duration:360,transformOrigin:'50% 100%'});
  sa.animate([{rotate:'0deg'},{rotate:'-3deg'},{rotate:'0deg'}],{duration:360});setP('santa',i%2?'talk':'wave');sa._base='wave';
  sfx('pop');
  g.animate([{left:bx+'%',top:(by+3)+'%',scale:.3,opacity:0},{left:bx+'%',top:(by-6)+'%',scale:.8,opacity:1,offset:.25},{left:(bx+tx)/2+'%',top:'38%',scale:1,opacity:1,offset:.55},{left:tx+'%',top:ty+'%',scale:1,opacity:1}],{duration:850,easing:'ease-in-out',fill:'forwards'});
  await sl(520)}
 setP('santa','neutral');sa._base='neutral';
 sfx('chime');await sl(900)}
async function giftsOpen(){
 const pr=$('#jgprompt');
 await waitTap(gifts,JE.tapHints.presents,'Tap the presents!');
 sfx('chime');
 gifts.forEach((g,i)=>{const r=g.getBoundingClientRect(),bb=box.getBoundingClientRect();
  g.querySelector('.gl').animate([{translate:'0 0',rotate:'0deg',opacity:1},{translate:'20% -160%',rotate:'-35deg',opacity:0}],{duration:700,delay:i*60,fill:'forwards'});
  for(let j=0;j<5;j++){const t=document.createElement('i');t.className='jstar';t.textContent='✦';t.style.left=((r.left+r.width/2-bb.left)/bb.width*100)+'%';t.style.top=((r.top-bb.top)/bb.height*100)+'%';box.appendChild(t);
   t.animate([{transform:'translate(0,0) scale(.5)',opacity:1},{transform:`translate(${(Math.random()-.5)*120}px,${-30-Math.random()*80}px) scale(1.4)`,opacity:0}],{duration:1100+Math.random()*500,delay:i*60}).onfinish=()=>t.remove()}});
 Object.keys(chars).forEach(k=>{if(chars[k].style.display!=='none'){chars[k]._base='cheer';setP(k,'cheer')}});
 spotOn(ALL8,'dance');await sl(1400);spotOff();
 await Promise.all(gifts.map(g=>g.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).finished.catch(()=>{})));gifts.forEach(g=>g.remove());gifts=[]}
/* balloons rise from the table by themselves, everybody says Merry Christmas, then they all pop together */
async function xballoons(){
 const cols=['#ff9a9a','#a5dfa8','#ffe08a','#f4f7fb','#9cc7f5','#ffbd8a'],N=48,list=[];
 for(let i=0;i<N;i++){const b=document.createElement('div');b.className='jbal';b.style.setProperty('--c',cols[i%cols.length]);
  const x0=30+Math.random()*40,y0=60+Math.random()*7,x1=5+(i/(N-1))*90+(Math.random()-.5)*6,y1=6+Math.random()*32;
  b.style.left=x0+'%';b.style.top=y0+'%';b.style.opacity=0;b.style.pointerEvents='none';box.appendChild(b);list.push(b);
  b.animate([{left:x0+'%',top:y0+'%',scale:.2,opacity:0},{opacity:1,offset:.15},{left:x1+'%',top:y1+'%',scale:1,opacity:1}],{duration:2600+Math.random()*900,delay:i*70,easing:'ease-out',fill:'forwards'})}
 await sl(2200);
 await sayAll(['luna','bunny','pip','jumbo','ziggy','tukku','rusty'],'Merry Christmas!');
 await sl(1800);
 sfx('chime');stars('aara',10);
 list.forEach((b,i)=>setTimeout(()=>{const r=b.getBoundingClientRect(),bb=box.getBoundingClientRect(),t=document.createElement('i');t.className='jstar';t.textContent='✦';t.style.color=b.style.getPropertyValue('--c');t.style.left=((r.left+r.width/2-bb.left)/bb.width*100)+'%';t.style.top=((r.top+r.height/2-bb.top)/bb.height*100)+'%';box.appendChild(t);
  t.animate([{transform:'scale(.5)',opacity:1},{transform:'scale(2.2)',opacity:0}],{duration:500}).onfinish=()=>t.remove();
  b.animate([{scale:1,opacity:1},{scale:1.5,opacity:0}],{duration:200,fill:'forwards'}).onfinish=()=>b.remove()},i*45));
 await sl(45*N+700)}
async function dance(){if(PICN()){spotOn(ALL8,'dance');return}const ks=Object.keys(chars).filter(k=>chars[k].style.display!=='none');ks.forEach(k=>{chars[k]._base='dance';setP(k,'dance');chars[k].classList.add('dancing')})}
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
  case 'scene':setScene(a);if(a==='party'){Object.keys(CH).forEach(k=>{chars[k].style.display='none'})}break;
  case 'enter':{await enter(a);break}
  case 'song':await playSong('audio/jungle/'+(a==='theme'?'theme.mp3':a+'.mp3'),b);break;
  case 'say':await say(a,b);break;
  case 'sayall':await sayAll(a,b);break;
  case 'waveall':{if(a==='tap')await waitTap(Object.values(chars),JE.hints[1],'Tap the screen to say Hi!');else await sl(500);Object.keys(CH).forEach(k=>wave(k,1600));sfx('chime');await sl(1800);break}
  case 'tapgo':await waitTap([chars.aara],JE.tapHints.go,'Tap to go to the party!');break;
  case 'tapsit':{await sl(500);sfx('pop');box.querySelector('.jsign').animate([{opacity:1},{opacity:0}],{duration:1200,fill:'forwards'});
   const order=['luna','bunny','pip','jumbo','aara','ziggy','tukku','rusty'];
   if(PICN()){sfx('chime');await sl(900)}else await Promise.all(order.map(async(k,i)=>{await sl(i*160);await hop(k,SEAT[k][0],SEAT[k][1],SEATSC,true)}));
   Object.keys(chars).forEach(k=>chars[k].classList.remove('idle'));await sl(300);break}
  case 'foods':{let n=0;for(const f of foods){nodeStart('food_'+f);await say('aara',n===foods.length-1?JE.cues.last:JE.cues.normal);for(const st of JE.foods[f])await doStep(st);n++}break}
  case 'sip':{const e=items[a];if(e)e.animate([{rotate:'0deg'},{rotate:'-28deg'},{rotate:'0deg'},{rotate:'-28deg'},{rotate:'0deg'}],{duration:1600});sfx('pop');await sl(1500);break}
  case 'balloons':await balloonShow();break
  case 'pause':await sl(a);break
  case 'xfood':await xfood();break
  case 'xeat':await xeat();break
  case 'bgm':bgmPlay('audio/jungle/'+a+'.mp3',b||.3,true);break
  case 'bgmstop':bgmStop();break
  case 'blanket':await toBlanket();break
  case 'unblanket':await fromBlanket();break
  case 'xbite':await xbite(a,b||1);break
  case 'xdine':{const o=a.slice();for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}for(const [w,t,ix] of o){await say(w,t);await xbite(ix,1)}break}
  case 'santaenter':await santaEnter();break
  case 'gifts':await giftsShow();break
  case 'tapgifts':await giftsOpen();break
  case 'xballoons':await xballoons();break
  case 'autogo':await sl(700);break
  case 'give':await give(a,b,c);break;
  case 'pass':await glide(a,b,a==='juice'?4:0);break;
  case 'tappass':case 'autopass':{if(op==='tappass')await waitTap([items[a],chars[b]],JE.hints[0],'Tap to pass it on!');else await sl(400);await Promise.all([glide(a,b),c?glide(c,b,4):0]);break}
  case 'eat':await eat(a,b,c);break;
  case 'feast':await feast(a,b,c);break;
  case 'carrot':carrot(a);sfx('crunch');setTimeout(()=>sfx('crunch'),700);break;
  case 'shiver':{const e=chars[a];e.animate([{rotate:'-3deg'},{rotate:'3deg'},{rotate:'-3deg'}],{duration:140,iterations:10});break}
  case 'wiggle':await sillyHat(a);break
  case 'laugh':{chars.jumbo.animate([{translate:'-50% 0'},{translate:'-50% -4%'},{translate:'-50% 0'}],{duration:260,iterations:6});wobbleAll();sfx('chime');await sl(1600);break}
  case 'taplaugh':{await waitTap([chars[a]],JE.tapHints.laugh,'Tap Jumbo!');wobbleAll();chars.jumbo.animate([{translate:'-50% 0'},{translate:'-50% -4%'},{translate:'-50% 0'}],{duration:260,iterations:6});await say(a,b);break}
  case 'clap':await clapN(a);break;
  case 'dancesong':{lyList=a==='merry'?LYM:null;await dance();notes('tukku',1);
   let taps=0;const h=e=>{if(e.target.closest('#hud,#pausecard,#lidcard'))return;sfx('clap');burst2()};document.addEventListener('pointerdown',h,true);
   const sdStop=(a==='merry'&&PICN()&&chars.santa.style.display!=='none')?await santaDance():null;
   try{await playSong('audio/jungle/'+a+'.mp3',[],true)}finally{document.removeEventListener('pointerdown',h,true);notes('tukku',0)}
   if(sdStop)await sdStop();
   spotOff();Object.keys(chars).forEach(k=>{chars[k].classList.remove('dancing');chars[k]._base='happy';setP(k,'happy')});await sl(500);break}
  case 'byeall':{
   if(PICN()){spotOn(ALL8,'dance');if(chars.santa.style.display!=='none')wave('santa',1600);await sl(2200);spotOff();
    if(chars.santa.style.display!=='none'){await walkTo('santa',122,99,5000);chars.santa.style.display='none'}sfx('chime');await sl(600);break}
   const ks=['pip','ziggy','jumbo','bunny','tukku','rusty','luna','santa'];
   for(const k of ks){chars[k]._base='wave';setP(k,'wave')}
   setP('aara','wave');chars.aara._base='wave';
   await sl(500);$('#cap').innerHTML='';
   await Promise.all(['luna','bunny','pip','jumbo','ziggy','tukku','rusty'].map((k,i)=>sl(i*100).then(()=>hop(k,SEAT[k][0],95+(i%2)*3,1))));
   hop('aara',20,97,1.15);
   await Promise.all(ks.map((k,i)=>{const dir=SEAT[k][0]<50?-1:1;return sl(i*350).then(()=>walkTo(k,dir<0?-22:122,k==='santa'?99:95+(ks.indexOf(k)%2)*3,7500))}));
   Object.keys(chars).forEach(k=>{if(k!=='aara')chars[k].style.display='none'});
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
 let hiT=null,sparked=false;
 if(jungle&&(PICN()||chars.aara&&chars.aara.style.display!=='none')){let f=0;hiT=setInterval(()=>{const t=($('#cap')||{}).innerText||'';const on=t.trim().length>0;f++;
   if(PICN()){if(on)spotOn(['aara']);else spotOff(['aara'])}else{chars.aara.classList.toggle('speaking',on);setP('aara',on?(f%2?'talk':'happy'):'wave')}
   if(/halo/i.test(t)&&!sparked){sparked=true;sfx('chime');stars('aara',24);setTimeout(()=>stars('aara',16),500)}},260)}
 const r=await _finJ.apply(this,arguments);clearInterval(hiT);spotOff(['aara']);
 try{$('#summary').classList.toggle('sumJ',!!jungle)}catch(e){}
 if(jungle){const old=$('#sumBody').innerHTML;$('#stage').classList.remove('jg');if(jg){jg.remove();jg=null}
  const mins=Math.max(1,Math.round((Date.now()-t0)/60000));
  $('#sumBody').innerHTML=`<p><b>${esc(nm())}</b> ${done?'enjoyed':'played part of'} <b>${esc(EPD.title)}</b> in about ${mins} min: a Christmas dinner with all the friends, with Santa, presents and dancing.</p><p class="small">Ages ${esc(EPD.ages)}. Taps only, no questions.</p>`+((/<p class="small">High fives[\s\S]*$/.exec(old)||[''])[0])}
 return r};
})();
