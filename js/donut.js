/* Aara Live: Aara Jungle "Ziggy and the One Donut" (kind:"donut", ages 2-3, taps only).
   Own small player (same look as js/jungle.js: #jg / #jgbox, voices from audio/jungle/<who>/<fnv1a hash of the line>.mp3, mouth.json).
   Script: aara-jungle/ziggy-donut-script-v4.4-LOCKED.md. Everything said is drawn. Actions happen AFTER the line.
   Classic script, loaded after js/jungle.js. */
'use strict';
(function(){
const GAME='Game 2',TITLE='Aara Jungle: Ziggy and the One Donut';
const CH={peck:{h:37},pop:{h:30},ziggy:{h:36},aara:{h:38}};
const NAME={peck:'Peck',pop:'Pop',ziggy:'Ziggy',aara:'Aara'};
let jg=null,box=null,chars={},items={},run=0,curA=null,MOUTH=null,donut=null;
const CLIPJ={};
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const chk=async()=>{await gate();if(quit)throw 'quit'};
const FNV=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
const img=(k,p)=>k==='aara'?`art/aara/${S.g==='boy'?'boy':'girl'}-${p}.webp`:k==='ziggy'?`art/dn/ziggy-${p}.webp`:`art/friends/${k}-${p}.webp`;
const TALKABLE=['neutral'];
const MP=fetch('audio/jungle/mouth.json').then(r=>r.ok?r.json():{}).then(j=>{MOUTH=j}).catch(()=>{MOUTH={}});
const loadJ=k=>CLIPJ[k]||(CLIPJ[k]=fetch(`audio/jungle/${k}/index.json`).then(r=>r.ok?r.json():[]).then(a=>new Set(a)).catch(()=>new Set()));

/* ---------- stage ---------- */
function build(){
 if(jg)jg.remove();
 jg=document.createElement('div');jg.id='jg';
 jg.innerHTML='<div id="jgbox"><img class="jgbg" alt="" src="art/dn/scene.webp"><img class="jgtable dtab" alt="" src="art/dn/scene.webp"><div class="jgbadge"></div><div id="jgprompt"></div></div>';
 $('#stage').appendChild(jg);box=$('#jgbox');chars={};items={};donut=null;
 for(const k in CH){const c=document.createElement('div');c.className='jc';c.dataset.k=k;c.innerHTML=`<img alt="${NAME[k]}" draggable="false">`;
  c.style.height=CH[k].h+'%';c.style.display='none';c._base='neutral';box.appendChild(c);chars[k]=c;setP(k,'neutral')}
}
function setP(k,p){const c=chars[k];c._pose=p;c.firstChild.src=img(k,p)}
function base(k,p){chars[k]._base=p;setP(k,p)}
function place(k,x,y,sc){const c=chars[k];c.style.left=x+'%';c.style.top=(y-CH[k].h)+'%';c.style.zIndex=Math.round(y*10);c.style.scale=sc||1;c._x=x;c._y=y}
function showC(k,x,y,sc){const c=chars[k];c.style.display='';place(k,x,y,sc);return c}
function hideC(k){chars[k].style.display='none'}
function anim(el,fr,opt){return el.animate(fr,Object.assign({fill:'forwards',easing:'ease-in-out'},opt)).finished.catch(()=>{})}
async function walkTo(k,x,y,ms=1400){const c=chars[k],x0=c._x,y0=c._y;c.style.zIndex=Math.round(y*10);
 await anim(c,[{left:x0+'%',top:(y0-CH[k].h)+'%',offset:0},{left:(x0+x)/2+'%',top:((y0+y)/2-CH[k].h-2)+'%',offset:.5},{left:x+'%',top:(y-CH[k].h)+'%'}],{duration:ms});
 c.getAnimations().forEach(a=>a.cancel());place(k,x,y,c.style.scale||1)}
function bounce(k){chars[k].animate([{translate:'-50% 0'},{translate:'-50% -6%'},{translate:'-50% 0'}],{duration:420,iterations:2})}
function stars(k,n=14){const c=chars[k],b=box.getBoundingClientRect(),r=c.getBoundingClientRect();
 for(let i=0;i<n;i++){const s=document.createElement('i');s.className='jstar';s.textContent='★';
  s.style.left=((r.left-b.left+r.width*(.2+Math.random()*.6))/b.width*100)+'%';s.style.top=((r.top-b.top+r.height*.2)/b.height*100)+'%';box.appendChild(s);
  s.animate([{transform:'translate(0,0) scale(.4)',opacity:1},{transform:`translate(${(Math.random()-.5)*160}px,${60+Math.random()*80}px) scale(1.2) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:1400+Math.random()*600}).onfinish=()=>s.remove()}
 sfx('chime')}
/* a prop picture at x,y (% of the picture, centre), width w % */
function prop(name,x,y,w,z){const e=document.createElement('img');e.className='jfood dprop';e.src=`art/dn/${name}.webp`;e.alt=name;e.draggable=false;
 e.style.left=x+'%';e.style.top=y+'%';e.style.width=w+'%';e.style.zIndex=z||1000;e._x=x;e._y=y;box.appendChild(e);return e}
function fly(e,x1,y1,ms=900,arc=8){const x0=e._x,y0=e._y;
 return e.animate([{left:x0+'%',top:y0+'%'},{left:(x0+x1)/2+'%',top:(Math.min(y0,y1)-arc)+'%',offset:.5},{left:x1+'%',top:y1+'%'}],{duration:ms,easing:'ease-in-out',fill:'forwards'}).finished
  .then(()=>{e.getAnimations().forEach(a=>a.cancel());e._x=x1;e._y=y1;e.style.left=x1+'%';e.style.top=y1+'%'}).catch(()=>{})}
const pop=(e,ms=350)=>e.animate([{scale:.2,opacity:0},{scale:1.1,opacity:1,offset:.7},{scale:1,opacity:1}],{duration:ms});
async function vanish(e,ms=350){await e.animate([{scale:1,opacity:1},{scale:0,opacity:0}],{duration:ms,fill:'forwards'}).finished.catch(()=>{});e.remove()}
function crumbs(x,y,n=10){for(let i=0;i<n;i++){const s=document.createElement('i');s.className='dcrumb';s.style.left=x+'%';s.style.top=y+'%';box.appendChild(s);
  s.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${(Math.random()-.5)*110}px,${-20+Math.random()*60}px) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:700+Math.random()*500}).onfinish=()=>s.remove()}}
function icon(txt,x,y,sz,html){const e=document.createElement('div');e.className='dicon';e.style.left=x+'%';e.style.top=y+'%';e.style.fontSize=sz+'px';if(html)e.innerHTML=txt;else e.textContent=txt;box.appendChild(e);pop(e);return e}

/* ---------- the one donut on the table: two halves cut from the same picture ---------- */
function mkDonut(kind,x,y,w){const d=document.createElement('div');d.className='jdn';d.style.left=x+'%';d.style.top=y+'%';d.style.width=w+'%';
 const src=`art/dn/donut_${kind}.webp`;d.innerHTML=`<img class="dl" src="${src}" alt="donut" draggable="false"><img class="dr" src="${src}" alt="" draggable="false">`;
 d._s={wl:1,wr:0,gap:0,stack:0};box.appendChild(d);rdn(d);return d}
function rdn(d){const s=d._s,L=d.firstChild,R=d.lastChild;
 L.style.clipPath=`inset(0 ${(1-s.wl)*100}% 0 0)`;R.style.clipPath=`inset(0 0 0 ${(1-s.wr)*100}%)`;
 L.style.transform=`translateX(${-s.gap*100}%)`;
 R.style.transform=s.stack?`translate(${-(1-s.wr)*100}%,-9%)`:`translateX(${s.gap*100}%)`;R.style.visibility=s.wr>0.005?'visible':'hidden';L.style.visibility=s.wl>0.005?'visible':'hidden'}
function dnTo(d,to,ms=500){const f={...d._s};const t0=performance.now();return new Promise(res=>{const st=()=>{const t=Math.min(1,(performance.now()-t0)/ms),e=t*t*(3-2*t);
  for(const k of ['wl','wr','gap'])d._s[k]=f[k]+((to[k]??f[k])-f[k])*e;rdn(d);if(t<1)requestAnimationFrame(st);else{if('stack' in to)d._s.stack=to.stack;rdn(d);res()}};st()})}

/* ---------- voices ---------- */
function playJ(src,k){const key=(/audio\/jungle\/(.+)\.mp3/.exec(src)||[])[1];
 return new Promise(res=>{const a=new Audio(src);curA=a;let done=false,t,raf,cur=-1;const sched=(MOUTH&&MOUTH[key])||null;
  const fin=()=>{if(!done){done=true;clearTimeout(t);cancelAnimationFrame(raf);try{if(!a.ended)a.pause()}catch(e){}if(curA===a)curA=null;mouth(0);res()}};
  const mouth=o=>{if(o===cur||!chars[k])return;cur=o;const c=chars[k];setP(k,o&&TALKABLE.includes(c._base)?'talk':c._base)};
  const tick=()=>{if(done)return;if(sched){const ms=(a.currentTime||0)*1000;let o=0;for(const [tt,v] of sched){if(tt<=ms)o=v;else break}mouth(o)}raf=requestAnimationFrame(tick)};
  t=setTimeout(fin,20000);a.onloadedmetadata=()=>{clearTimeout(t);t=setTimeout(fin,Math.max(15,(a.duration||15)+2)*1000)};
  a.onended=fin;a.onerror=fin;a.play().then(()=>{if(sched)tick()}).catch(fin)})}
/* speaking: caption, a little hop of light, voice, mouth follows the clip. A speaker who is not on stage (Aara) pops in first. */
async function say(k,text){
 await MP;const t=wt(alt(text)),has=(await loadJ(k)).has(FNV(t));await chk();
 const c=chars[k];if(c.style.display==='none')await aaraIn();
 $('#cap').innerHTML=`<span class="who">${NAME[k]}:</span> ${esc(t)}`;
 c.classList.add('speaking');
 if(has)await playJ(`audio/jungle/${k}/${FNV(t)}.mp3`,k);else await sl(Math.max(1200,t.length*70));
 c.classList.remove('speaking');await sl(700);
}
async function sayAll(ks,t){await chk();$('#cap').innerHTML=`<span class="who">Everybody:</span> ${esc(t)}`;await MP;ks.forEach(k=>chars[k].classList.add('speaking'));
 await Promise.all(ks.map(async k=>{const has=(await loadJ(k)).has(FNV(t));has?await playJ(`audio/jungle/${k}/${FNV(t)}.mp3`,k):await sl(1100)}));
 ks.forEach(k=>chars[k].classList.remove('speaking'));await sl(500)}
async function aaraIn(){const c=showC('aara',90,97,1);c.classList.add('idle');c.style.opacity=1;pop(c,420);sfx('pop')}
async function aaraOut(){const c=chars.aara;await anim(c,[{opacity:1},{opacity:0}],{duration:300});c.style.display='none';c.getAnimations().forEach(a=>a.cancel());c.style.opacity=1}

/* ---------- taps ---------- */
function pulse(els,on){$$('.jhint').forEach(e=>e.classList.remove('jhint'));if(on)els.forEach(e=>e&&e.classList.add('jhint'))}
async function waitTap(targets,hint,promptText){
 if(YT()){pulse(targets,1);await sl(2600);pulse([],0);await chk();sfx('pop');return true}
 let tapped=false;const pr=$('#jgprompt');if(pr&&promptText){pr.textContent='👆 '+promptText;pr.classList.add('on')}
 const h=e=>{if(e.target.closest('#hud,#pausecard,#lidcard'))return;tapped=true};
 document.addEventListener('pointerdown',h,true);pulse(targets,1);
 try{let t=0,said=0;while(!tapped){await chk();await sl(100);if(paused)continue;t+=100;if(t===5000&&!said){said=1;await say('aara',hint)}if(t>=12000)break}}
 finally{document.removeEventListener('pointerdown',h,true);pulse([],0);if(pr)pr.classList.remove('on')}
 sfx('pop');return tapped}
/* cards: tap one of them; no tap in 12 s -> returns def */
async function waitCard(cards,def,hint,promptText){
 if(YT()){pulse(cards,1);await sl(3200);pulse([],0);await chk();cards[def]&&cards[def].classList.add('dglow');await sl(600);sfx('pop');return {pick:def,auto:true}}
 let pick=-1;const pr=$('#jgprompt');if(pr&&promptText){pr.textContent='👆 '+promptText;pr.classList.add('on')}
 cards.forEach((c,i)=>c.onpointerdown=e=>{e.stopPropagation();pick=i});pulse(cards,1);
 try{let t=0,said=0;while(pick<0){await chk();await sl(100);if(paused)continue;t+=100;if(t===5000&&!said){said=1;await say('aara',hint)}if(t>=12000)break}}
 finally{pulse([],0);if(pr)pr.classList.remove('on')}
 const auto=pick<0;if(auto)pick=def;sfx('pop');return {pick,auto}}
function card(inner,x,y,w){const e=document.createElement('div');e.className='dcard';e.style.left=x+'%';e.style.top=y+'%';e.style.width=w+'%';e.innerHTML=inner;box.appendChild(e);pop(e);return e}
const dnSvg=(cut)=>`<svg viewBox="0 0 100 60"><g fill="#e0a255" stroke="#a8671f" stroke-width="2.5"><circle cx="50" cy="32" r="24"/></g><circle cx="50" cy="32" r="7" fill="#fff8e1"/>${cut}</svg>`;

/* ---------- YouTube watch cut (?yt=1): tap lines become watch lines, waits are short beats. The interactive version is for the web app only. ---------- */
const YT=()=>/[?&]yt=1/.test(location.search)||!!window.__YT;
const WATCH={'Quick, tap STOP!':'Quick, say STOP!','Tap the coin to put it in the slot!':'Watch the coin go in the slot!',
 'Step two: Breathe. Breathe with us! Tap once!':'Step two: Breathe. Breathe with us!','Which cut is fair? Choose one!':'Which cut is fair? Think about it!',
 'Find the middle. Cut straight across. Tap the dotted line to cut!':'Find the middle. Cut straight across. Watch Ziggy cut on the dotted line!',
 'Ziggy! Is that fair now? Tap one!':'Ziggy! Is that fair now? Look!',
 'When we make a mistake, we say sorry and make it right. Tap Ziggy\'s heart to help him say sorry!':'When we make a mistake, we say sorry and make it right. Watch Ziggy\'s heart help him say sorry!',
 'Count the coins with Ziggy! Tap the purse!':'Count the coins with Ziggy! Count with me!','Tap a flavor button for each brother!':'Watch Ziggy press a flavor button for each brother!',
 'Sharing is also giving a little bite because you want to. Tap the pink and chocolate donuts to help them share!':'Sharing is also giving a little bite because you want to. Watch them share!',
 'Tap the sweet surprise!':'Look, a sweet surprise!'};
const wt=t=>YT()&&WATCH[t]||t;

/* ---------- script ---------- */
const P=[57,53],Q=[73,53]; /* Peck / Pop behind the table (feet) */
const PLATE=[65,46.5],DON=[65,44.2];
async function hook(){
 /* frame 0: action. Table, plate with a few crumbs, Peck and Pop shocked, Ziggy stuffing the last bite (side view). */
 setScene();
 const HP=[80,46.5];const pl=prop('plate',HP[0],HP[1],14,700);const cr=[];for(const [dx,dy] of [[-3,0],[1,.6],[3.5,-.4],[-1,-.8]]){const s=document.createElement('i');s.className='dcrumb dstay';s.style.left=(HP[0]+dx)+'%';s.style.top=(HP[1]+dy-.6)+'%';box.appendChild(s);cr.push(s)}
 showC('peck',46,74);base('peck','shock');showC('pop',94,72);base('pop','shock');
 const z=showC('ziggy',66,77);base('ziggy','t3side');
 let cT=setInterval(()=>crumbs(69,52,3),420);
 await sl(900);
 await sayAll(['peck','pop'],'Oh no! Our donut!');
 await say('aara','Quick, tap STOP!');
 const stop=prop('stop',50,27,13,1300);pop(stop,300);
 await waitTap([stop],'Tap the screen!','Tap STOP!');
 await vanish(stop,250);clearInterval(cT);
 base('ziggy','t5freeze');await sl(1000);
 base('ziggy','t4front34');await sl(450);base('ziggy','t7sheep');await sl(650);base('ziggy','t8pat');
 base('peck','neutral');base('pop','neutral');
 await say('aara','You froze him! Good stopping! But oh no, the donut is already gone. Let\'s go back and see how!');
 /* rewind swoosh: the plate refills, a clock spins back, wipe to the Donut Machine */
 const rw=document.createElement('div');rw.className='drew';rw.innerHTML='<span>⏪</span>';box.appendChild(rw);sfx('chime');
 await anim(rw,[{opacity:0},{opacity:1}],{duration:450});
 pl.remove();cr.forEach(s=>s.remove());Object.keys(chars).forEach(hideC);
 await anim(rw,[{opacity:1},{opacity:0}],{duration:550});rw.remove();
 await say('aara','Stay to the end, there is a sweet surprise for everyone!');
}
function setScene(){}
async function titleCard(){const t=document.createElement('div');t.className='dtitle';t.innerHTML=`<b>${esc(TITLE)}</b><small>${GAME}</small>`;box.appendChild(t);
 await anim(t,[{translate:'-120% 0',opacity:0},{translate:'0 0',opacity:1,offset:.25},{translate:'0 0',opacity:1,offset:.8},{translate:'120% 0',opacity:0}],{duration:2200,easing:'ease-out'});t.remove()}

async function sec1(){
 /* machine on the left: ONE donut left on the shelf, a new tray baking */
 const win=document.createElement('div');win.className='dwin';box.appendChild(win);
 const lastD=prop('donut_plain',19,36,6.2,300);
 const tray=document.createElement('div');tray.className='dtray';win.appendChild(tray);
 await sl(400);
 showC('peck',16,92);base('peck','neutral');showC('pop',25,93);base('pop','neutral');
 const coin=prop('coin',12.5,62,4.6,1500);
 const sign=document.createElement('div');sign.className='dsign';sign.innerHTML='<b>1 coin</b> = <b>1 donut</b>';box.appendChild(sign);
 const titleP=titleCard();
 await sayHold('peck','One coin for one donut!');
 await titleP;
 await say('aara','Tap the coin to put it in the slot!');
 await waitTap([coin],'Tap the screen!','Tap the coin!');
 await fly(coin,10.6,54,700,5);await vanish(coin,200);
 await say('aara','Out comes the last donut!');
 /* hatch: the donut slides out onto the delivery tray, then Peck takes ONE plate and puts the donut on it */
 await fly(lastD,26,64,900,4);lastD.style.zIndex=1000;
 const pl=prop('plate',36.7,50,6,1000);pl.style.transition='width 2.4s';pop(pl);
 await fly(pl,26,66,700);await fly(lastD,26,64.6,300,0);
 const group=[pl,lastD];
 const px=[PLATE[0]];walkAll();
 async function walkAll(){}
 pl.style.width='15%';await Promise.all([walkTo('peck',56,70,2400),walkTo('pop',66,71,2400),fly(pl,PLATE[0],PLATE[1],2400,6),fly(lastD,DON[0],DON[1],2400,6)]);
 /* they step round and stand behind the table */
 await Promise.all([walkTo('peck',P[0],P[1],900),walkTo('pop',Q[0],Q[1],900)]);
 const cup=prop('napkincup',93,43,4.4,720);
 pop(cup);items.cup=cup;items.plate=pl;
 sign.remove();win.remove();
 /* the donut is one picture made of two halves, sitting on the plate */
 lastD.remove();donut=mkDonut('plain',DON[0],DON[1],10);donut.style.zIndex=1010;items.donut=donut;
 await say('aara','Peck and Pop have one donut. Two brothers, one donut!');
}
async function sayHold(k,t){return say(k,t)}

async function sec2(){
 await say('pop','I want the big piece!');
 await say('peck','No, I want the big piece!');
 base('peck','sad');base('pop','sad');chars.peck.animate([{rotate:'0deg'},{rotate:'-4deg'},{rotate:'4deg'},{rotate:'0deg'}],{duration:700});chars.pop.animate([{rotate:'0deg'},{rotate:'4deg'},{rotate:'-4deg'},{rotate:'0deg'}],{duration:700});
 donut.animate([{translate:'0 0'},{translate:'-6px 0'},{translate:'6px 0'},{translate:'0 0'}],{duration:700});
 await say('aara','Uh-oh. Shouting and pulling makes everyone sad.');
 const z=showC('ziggy',-8,70);base('ziggy','purse');z.style.opacity=1;
 await walkTo('ziggy',44,72,2600);
 await say('ziggy','What is wrong, friends?');
 await say('pop','One donut, two brothers!');
 await say('ziggy','I came to buy a donut too! But first, let\'s help. Aara, how can we stop?');
 await say('aara','Three steps. Step one: Stop.');
 const row=[];row.push(prop('stop',54,9,5.5,1300));pop(row[0]);base('peck','neutral');base('pop','neutral');
 await say('aara','Step two: Breathe. Breathe with us! Tap once!');
 const br=icon('😮‍💨',62,3,54);row.push(br);
 await waitTap([chars.ziggy],'Tap the screen!','Tap once!');
 const sp=say('aara','In... out... in... out... in... out.');
 for(let i=0;i<3;i++){for(const k of ['peck','pop','ziggy']){base(k,'breath')}await sl(900);for(const k of ['peck','pop'])base(k,'neutral');base('ziggy','purse');await sl(900)}
 await sp;
 await say('aara','Step three: Kind words. Say "Can we share?"');
 row.push(icon('💬',70,3,54));
 await say('peck','Pop, can we share?');
 await say('pop','Yes, Peck. Let\'s share.');base('peck','happy');base('pop','happy');await sl(500);
 base('peck','neutral');base('pop','neutral');
 for(const e of row)vanish(e,400);
}

async function sec3(){
 await say('peck','Ziggy, can you cut it?');
 await say('pop','Please make it fair!');
 await walkTo('ziggy',49,74,900);base('ziggy','knife');
 /* he takes the knife out of the napkin cup: the cup is empty now */
 items.cup.src='art/dn/napkincup_empty.webp';sfx('pop');
 await say('ziggy','I am good at halves! I will do the cutting.');
 const ic=icon('<img src="art/dn/knife.webp" alt="" style="height:1.1em;vertical-align:middle"> 🧑 ✋',62,3,46,1);
 await say('aara','Little ones, never cut alone. Ask a Parent to help cut!');
 await sl(600);vanish(ic,400);
 await say('aara','Which cut is fair? Choose one!');
 const A=card(dnSvg('<line x1="50" y1="6" x2="50" y2="58" stroke="#d32f2f" stroke-width="3" stroke-dasharray="5 4"/>')+'<small>A</small>',24,18,19),B=card(dnSvg('<line x1="28" y1="6" x2="28" y2="58" stroke="#d32f2f" stroke-width="3" stroke-dasharray="5 4"/>')+'<small>B</small>',54,18,19);
 const r=await waitCard([A,B],0,'Tap the screen!','Tap a cut!');
 if(r.pick===1){B.classList.add('dshake');await say('pop','Then I would get a tiny piece! Let\'s try the middle.')}else await say('aara','Yes! The middle cut. Two halves the same size.');
 if(r.pick===1)await say('aara','Yes! The middle cut. Two halves the same size.');
 A.classList.add('dglow');await sl(900);vanish(A,300);vanish(B,300);
 await say('aara','Find the middle. Cut straight across. Tap the dotted line to cut!');
 const line=document.createElement('div');line.className='dline';line.style.left=DON[0]+'%';line.style.top=(DON[1]-6.5)+'%';box.appendChild(line);pop(line);
 await waitTap([line],'Tap the screen!','Tap the dotted line!');
 /* only after the tap: Ziggy rushes (tummy rumbling) and the cut lands a hair off the middle */
 await anim(line,[{opacity:1},{opacity:0}],{duration:200});line.remove();
 const kn=prop('knife',chars.ziggy._x+4,60,3,1200);base('ziggy','knife');await fly(kn,DON[0]+.4,DON[1]-7,500,2);await fly(kn,DON[0]+.4,DON[1]+1,420,0);
 await dnTo(donut,{wl:.54,wr:.46,gap:.025},420);await dnTo(donut,{gap:.08},500);await fly(kn,chars.ziggy._x+4,60,500,4);sfx('pop');
 base('ziggy','shrug');
 await say('aara','Ziggy rushed, and it slipped a tiny bit!');
 /* stack check */
 await sl(300);donut._s.stack=1;await dnTo(donut,{gap:0},800);
 await say('pop','Peck\'s half is a little bigger! Mine is smaller!');
 await say('aara','A tiny bit different is not the same size. Same size is fair.');
 donut._s.stack=0;await dnTo(donut,{gap:.07},600);
 /* the knife goes neatly back into the napkin cup, no fading */
 await fly(kn,93,43,1000,8);kn.remove();items.cup.src='art/dn/napkincup.webp';sfx('pop');
 base('ziggy','hungry');
}

async function round(wl,wr,msg,who){
 /* Ziggy leans in and nibbles the extra bit: crumbs, a chew, the half shrinks */
 base('ziggy','nibble');
 await dnTo(donut,{wl,wr},1100);crumbs(DON[0]+(who==='L'?-2:2),DON[1],8);sfx('crunch');
 chars.ziggy.animate([{scale:1},{scale:1.04},{scale:1},{scale:1.04},{scale:1}],{duration:800});await sl(500);
}
async function sec4(){
 await say('ziggy','I know! I will eat the tiny extra bit, so you both get the same!');
 await round(.40,.46,0,'L');await sl(300);
 donut._s.stack=1;await dnTo(donut,{gap:0},700);
 await say('aara','Ziggy! Is that fair now? Tap one!');
 const up=card('<img src="art/dn/thumbup.webp" alt="fair">',28,16,14),dn=card('<img src="art/dn/thumbdown.webp" alt="not fair">',58,16,14);
 const r=await waitCard([up,dn],1,'Tap the screen!','Tap one!');
 vanish(up,300);vanish(dn,300);
 if(r.pick===0||YT())await say('aara','Let\'s look. Pop\'s half sticks out now. Not fair!');
 donut._s.stack=0;await dnTo(donut,{gap:.07},500);
 /* round 2: Pop's half is the bigger one, he evens it and overshoots, so Peck's is bigger */
 await say('ziggy','Oh! Now Pop\'s is bigger. I will eat the tiny extra bit!');
 await round(.40,.30,0,'R');base('ziggy','full');chars.peck.style.scale=1.0;
 /* round 3: back and forth until it is gone, Pop covers his mouth */
 base('pop','shock');await say('ziggy','I will fix it again!');
 const sp=say('aara','Ziggy, stop, stop!');
 for(const [a,b,w] of [[.28,.30,'L'],[.28,.16,'R'],[.12,.16,'L'],[.12,.05,'R'],[0,.05,'L'],[0,0,'R']]){base('ziggy','nibble');await dnTo(donut,{wl:a,wr:b},520);crumbs(DON[0]+(w==='L'?-2:2),DON[1],6);sfx('crunch');await sl(180)}
 await sp;donut.remove();donut=null;
 base('ziggy','full');base('pop','shock');
 await say('peck','Where is our donut?');
 await say('pop','It is gone!');
 base('ziggy','sheepish');
 await say('ziggy','I ate it all. I made a mistake.');
}
async function sec5(){
 base('peck','sad');base('pop','sad');
 await sl(800);base('peck','breath');base('pop','breath');await sl(1400);base('peck','sad');base('pop','sad');
 await say('peck','We are sad, Ziggy. But we will use kind words.');
 await say('aara','When we make a mistake, we say sorry and make it right. Tap Ziggy\'s heart to help him say sorry!');
 const h=icon('💗',chars.ziggy._x-3,chars.ziggy._y-36,70);h.classList.add('dheart');
 await waitTap([h],'Tap the screen!','Tap the heart!');
 sfx('chime');h.animate([{scale:1},{scale:1.6,opacity:0}],{duration:600}).onfinish=()=>h.remove();
 base('ziggy','sorry');
 await say('ziggy','I am sorry, Peck. I am sorry, Pop. I will make it right.');
 base('peck','happy');base('pop','happy');
 await sayAll(['peck','pop'],'Thank you for saying sorry.');
 base('peck','neutral');base('pop','neutral');
}
async function sec6(){
 if(items.plate){vanish(items.plate,500);delete items.plate}
 /* purse with two coins, one coin = one donut */
 base('ziggy','purse');
 const sp=say('ziggy','I brought two coins, so I can buy extra! But my tummy is full now, and Peck and Pop need donuts more. One coin buys one donut. Let\'s go to the shop!');
 const pu={_x:chars.ziggy._x+5,_y:58};
 await sp;
 await say('aara','Count the coins with Ziggy! Tap the purse!');
 await waitTap([chars.ziggy],'Tap the screen!','Tap the purse!');
 const c1=prop('coin',pu._x-2,pu._y-9,3.2,1200),c2=prop('coin',pu._x+2,pu._y-9,3.2,1200);pop(c1);pop(c2);sfx('chime');
 await say('aara','One... two!');
 /* walk to the machine: Ziggy first, brothers behind in a line */
 await Promise.all([fly(c1,34.5,64,2600,6),fly(c2,37.5,64,2600,6),walkTo('ziggy',36,79,2800),walkTo('peck',47,81,3000),walkTo('pop',58,83,3200)]);
 chars.peck.style.scale=1;
 /* the oven light turns off, the fresh tray slides into the window */
 const win=document.createElement('div');win.className='dwin';box.appendChild(win);
 const tray=document.createElement('div');tray.className='dtray fresh';win.appendChild(tray);
 for(const [i,n] of [[0,'pink'],[1,'choc'],[2,'plain'],[3,'pink'],[4,'choc'],[5,'plain']]){const d=prop('donut_'+n,12+(i%3)*6,31+Math.floor(i/3)*5.5,4.4,300);d.classList.add('dfresh');d.style.zIndex=300;items['f'+i]=d}
 await sl(1400);sfx('chime');
 await say('ziggy','Look! Fresh donuts just came out of the oven! Two coins, two donuts!');
 /* two coins into the slot, the purse is empty */
 await fly(c1,10.6,54,600,5);await vanish(c1,200);await fly(c2,10.6,54,600,5);await vanish(c2,200);base('ziggy','shrug');
 /* each brother takes a small plate from the shelf and sets it under the hatch */
 const p1=prop('plate',36.7,50,5.4,1000),p2=prop('plate',36.7,50,5.4,1000);
 await Promise.all([fly(p1,24,70,800),fly(p2,29,70,800)]);
 await say('aara','Tap a flavor button for each brother!');
 const bp=document.createElement('div');bp.className='dbtn pink';bp.style.left='23.7%';bp.style.top='54.7%';bp.innerHTML='<img src="art/friends/pop-neutral.webp" alt="Pop">';
 const bc=document.createElement('div');bc.className='dbtn choc';bc.style.left='29.1%';bc.style.top='54.7%';bc.innerHTML='<img src="art/friends/peck-neutral.webp" alt="Peck">';
 box.appendChild(bp);box.appendChild(bc);pop(bp);pop(bc);
 /* taps in any order: the matching donut slides out only after its own tap */
 const got={pink:false,choc:false};let t0=0;
 const give=async(n)=>{if(got[n])return;got[n]=true;sfx('pop');const d=prop('donut_'+(n==='pink'?'pink':'choc'),26,64,4.6,1001);pop(d,300);
  await fly(d,n==='pink'?24:29,69,700,2);items['g'+n]=d;(n==='pink'?bp:bc).classList.add('used')};
 bp.onpointerdown=e=>{e.stopPropagation();give('pink')};bc.onpointerdown=e=>{e.stopPropagation();give('choc')};pulse([bp,bc],1);
 if(YT()){await sl(2200);await give('pink');await sl(1800);await give('choc')}
 let hinted=false;
 for(let t=0;!(got.pink&&got.choc);t+=100){await chk();await sl(100);if(paused)continue;if(t===5000&&!hinted){hinted=true;await say('aara','Tap the screen!')}
  if(t>=12000){if(!got.pink)await give('pink');if(!got.choc)await give('choc');}}
 pulse([],0);await sl(500);
 await say('ziggy','One coin, one donut! A pink one with sprinkles for Pop, and a chocolate one for Peck.');
 await sayAll(['peck','pop'],'Thank you, Ziggy!');
 await say('ziggy','You are welcome!');
 bp.remove();bc.remove();win.remove();for(let i=0;i<6;i++){items['f'+i]&&items['f'+i].remove()}
 /* everyone walks back to the table, brothers carrying their own donut */
 const dpk=items.gpink,dch=items.gchoc;
 await Promise.all([walkTo('peck',P[0],P[1],2800),walkTo('pop',Q[0],Q[1],2800),walkTo('ziggy',44,72,2800),
  fly(p1,Q[0],46.5,2800,6),fly(p2,P[0],46.5,2800,6),fly(dpk,Q[0],44.2,2800,6),fly(dch,P[0],44.2,2800,6)]);
 items.p1=p1;items.p2=p2;
}
async function sec7(){
 base('pop','happy');await say('pop','Mine is pink!');base('pop','neutral');
 base('peck','happy');await say('peck','Mine is chocolate!');base('peck','neutral');
 await say('aara','Sharing is also giving a little bite because you want to. Tap the pink and chocolate donuts to help them share!');
 await waitTap([items.gpink,items.gchoc],'Tap the screen!','Tap the donuts!');
 /* only now: each tears a small piece and they swap */
 const a=prop('donut_pink',Q[0],44,1.6,1100),b=prop('donut_choc',P[0],44,1.6,1100);pop(a);pop(b);sfx('crunch');
 await say('pop','Want a taste, Peck?');
 await Promise.all([fly(a,P[0]+1.5,43,900,5),fly(b,Q[0]-1.5,43,900,5)]);
 await say('peck','Yes, thank you! Here is some chocolate for you, Pop.');
 await sl(500);vanish(a,500);vanish(b,500);
 /* they offer Aara a taste too, she thanks them and gives it back */
 const a2=prop('donut_pink',Q[0],44,1.6,1100),b2=prop('donut_choc',P[0],44,1.6,1100);pop(a2);pop(b2);
 await say('pop','Aara, want a taste?');
 await say('peck','For you, Aara!');
 await Promise.all([fly(a2,86,60,800,5),fly(b2,88,60,800,5)]);
 await say('aara','Thank you! That is so kind! You enjoy it. This is for you two!');
 await Promise.all([fly(a2,Q[0],44,800,5),fly(b2,P[0],44,800,5)]);vanish(a2,300);vanish(b2,300);
 base('ziggy','shrug');
 await say('ziggy','No donut for me, my tummy is still full! And I ate the first one, so these are yours. Thank you anyway!');
}
const FRIENDS=[[4.4,'pip'],[4.9,'bunny'],[5.4,'ziggy'],[5.9,'jumbo'],[8.1,'luna'],[8.8,'tukku'],[9.8,'rusty']];
async function sec8(){
 await say('aara','Let\'s remember! Same size is fair. Use kind words. Say sorry.');
 const rowI=[];
 for(const [i,t] of [['🟰','Same size is fair'],['💬','Use kind words'],['💗','Say sorry']].entries()){await sl(200)}
 await say('aara','Can you cut in half? Pretend chop! Chop, chop, chop in the air!');
 /* a donut picture is chopped in two by a dotted line, three chops in the air */
 const cd=mkDonut('plain',50,24,11);cd.style.zIndex=1200;pop(cd);
 const ln=document.createElement('div');ln.className='dline';ln.style.left='50%';ln.style.top='17.5%';ln.style.zIndex=1250;box.appendChild(ln);
 for(const k of ['ziggy','peck','pop'])base(k,k==='ziggy'?'chop':'cheer');
 for(let i=0;i<3;i++){sfx('pop');ln.animate([{opacity:.3},{opacity:1},{opacity:.3}],{duration:500});await sl(520)}
 cd._s.wl=.5;cd._s.wr=.5;rdn(cd);await dnTo(cd,{wl:.5,wr:.5,gap:.07},500);await sl(700);vanish(cd,400);
 ln.remove();for(const k of ['peck','pop'])base(k,'neutral');base('ziggy','purse');
 /* Parents card: voiced, short, lively */
 const pc=document.createElement('div');pc.className='dparents';pc.innerHTML='<b>Parents, try this at home!</b><span>One cuts, the other picks first!</span><div class="dhalves"><i></i><i></i></div>';box.appendChild(pc);pop(pc);
 await say('aara','Parents, try this at home! One cuts, the other picks first!');
 await vanish(pc,400);
 /* sing-along: Aara Jungle song (32 s). Only Aara, Ziggy, Peck and Pop dance on the grass lane in front; friends appear as round face bubbles. */
 $$('#jgbox .dprop,#jgbox .jdn,#jgbox .dstay').forEach(e=>vanish(e,500));await sl(600);
 const lane=[['peck',30],['pop',44],['ziggy',58],['aara',72]];
 for(const [k,x] of lane){const c=showC(k,x,92);base(k,'dance');c.classList.add('dancing')}
 const bub=document.createElement('div');bub.className='dbubs';box.appendChild(bub);
 const a=new Audio('audio/jungle/theme.mp3');curA=a;const t0=performance.now();
 const timers=FRIENDS.map(([t,f])=>setTimeout(()=>{const e=document.createElement('div');e.className='dbub';e.style.backgroundImage=`url(art/friends/${f}-neutral.webp)`;e.innerHTML=`<small>${f[0].toUpperCase()+f.slice(1)}</small>`;bub.appendChild(e);
  e.animate([{scale:.2,opacity:0},{scale:1.1,opacity:1,offset:.2},{scale:1,opacity:1,offset:.8},{scale:.8,opacity:0}],{duration:2300}).onfinish=()=>e.remove();
  if(f==='ziggy')chars.ziggy.animate([{rotate:'0deg'},{rotate:'-8deg'},{rotate:'8deg'},{rotate:'0deg'}],{duration:800})},t*1000));
 $('#cap').innerHTML='<span class="who">♪</span> Aara Jungle, come and play!';
 await new Promise(res=>{let done=false;const fin=()=>{if(!done){done=true;res()}};a.onended=fin;a.onerror=fin;a.play().catch(fin);
  let wasP=false;const w=setInterval(()=>{if(quit||done){clearInterval(w);fin();return}if(paused&&!wasP){wasP=true;a.pause()}else if(!paused&&wasP){wasP=false;a.play().catch(()=>{})}},200);setTimeout(()=>{clearInterval(w);fin()},40000)});
 timers.forEach(clearTimeout);bub.remove();curA=null;await chk();
 for(const [k] of lane){chars[k].classList.remove('dancing');base(k,k==='aara'?'wave':'wave')}
 $('#cap').innerHTML='';await sl(1500);
 for(const [k] of lane)base(k,'cheer');sfx('chime');await sl(900);
 for(const [k] of lane)base(k,'neutral');
 /* golden donut sticker */
 const st=prop('goldsticker',50,48,12,1300);st.classList.add('dspin');pop(st,500);
 await say('aara','Tap the sweet surprise!');
 await waitTap([st],'Tap the screen!','Tap the golden donut!');
 stars('aara',24);setTimeout(()=>stars('aara',16),500);
 await st.animate([{scale:1},{scale:1.6,opacity:0}],{duration:700,fill:'forwards'}).finished.catch(()=>{});st.remove();
 await say('aara','You made my halo sparkle!');
 if(YT()){/* YouTube watch cut ends on the QR card */
  Object.keys(chars).forEach(k=>{if(k!=='aara')chars[k].style.display='none'});
  const ec=document.createElement('div');ec.className='dend';ec.innerHTML='<b>Want to play this for real?</b><span>Play it on our app!</span><img src="art/dn/qr.webp" alt="QR code"><small>Parents, scan the code · aaralive.pages.dev</small>';box.appendChild(ec);pop(ec,500);
  await say('aara','Want to play this for real? Play it on our app! Parents, scan the code.');await sl(3500)}
}
async function preload(){
 const u=[];for(const k of ['peck','pop'])for(const p of ['neutral','talk','shock','sad','happy','breath','cheer','dance','wave'])u.push(img(k,p));
 for(const p of ['neutral','talk','t3side','t4front34','t5freeze','t7sheep','t8pat','purse','knife','shrug','hungry','nibble','full','sheepish','sorry','chop','happy'])u.push(img('ziggy',p));
 for(const p of ['neutral','talk','wave','dance','cheer'])u.push(img('aara',p));
 for(const n of ['scene','plate','stop','coin','knife','napkincup','napkincup_empty','donut_plain','donut_pink','donut_choc','purse','thumbup','thumbdown','goldsticker','qr'])u.push(`art/dn/${n}.webp`);
 await Promise.race([Promise.all(u.map(x=>{const i=new Image();i.src=x;return i.decode().catch(()=>{})})),sl(8000)])}
async function runDonut(){
 const my=++run;build();$('#cap').innerHTML='';$('#stage').classList.add('jg');$('#stage').classList.toggle('dyt',YT());
 box.querySelector('.jgbadge').textContent='Aara Jungle · '+GAME;
 const nodes=['hook','one donut','quarrel','cut','nibble','sorry','shop','share','moral'];let ni=0;
 const node=n=>{ni++;try{setProg((ni-1)/nodes.length);if(_trkRun){_trkRun.nid=n;_trkRun.i=ni-1;_trkRun.n=nodes.length}}catch(e){}};
 try{
  await MP;await preload();node('hook');await hook();
  node('one donut');await sec1();node('quarrel');await sec2();node('cut');await sec3();
  node('nibble');await sec4();node('sorry');await sec5();node('shop');await sec6();node('share');await sec7();node('moral');await sec8();
  setProg(1);finish(true)
 }catch(e){if(e!=='quit')console.error(e);finish(false)}
}
const _playD=play;
play=function(){if(EPD&&EPD.kind==='donut'){
  quit=false;paused=false;log=[];t0=Date.now();feathers=0;GOAL=0;
  try{_trkRun={t0:Date.now(),sent:0,act:0};track('start')}catch(e){}
  $('#stage').classList.remove('jg');show('stage');
  try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}
  $('#micmode').textContent='Taps only';$('#micbtn').style.display='none';
  return runDonut()}
 return _playD.apply(this,arguments)};
const _finD=finish;
finish=async function(done){const dn=EPD&&EPD.kind==='donut';
 if(dn){Object.values(chars).forEach(c=>{clearInterval(c._t)});$$('.jhint').forEach(e=>e.classList.remove('jhint'));try{curA&&curA.pause()}catch(e){}}
 const r=await _finD.apply(this,arguments);
 if(dn){try{$('#summary').classList.add('sumJ')}catch(e){}$('#stage').classList.remove('jg');if(jg){jg.remove();jg=null}
  const mins=Math.max(1,Math.round((Date.now()-t0)/60000));
  try{$('#sumBody').innerHTML=`<p><b>${esc(nm())}</b> ${done?'enjoyed':'played part of'} <b>${esc(EPD.title)}</b> in about ${mins} min: cutting a donut fair, staying calm with kind words, and saying sorry.</p><p class="small">Ages ${esc(EPD.ages)}. Taps only, no questions. Same size is fair. Use kind words. Say sorry.</p>`}catch(e){}}
 return r};
})();
