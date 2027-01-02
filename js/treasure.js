/* Aara Live: "Treasure Hunt with Luna and Tukku" (ep11, ages 6-7, about 7 minutes, no counting).
   Episode file: "kind":"treasure", "scenes":[{id, pic, lines:[[who,text]...], act, map, mapsize, after}].
   who: a = Aara (recorded Aara voice), l = Luna, t = Tukku (clips in audio/treasure-luna|treasure-tukku, device voice until recorded).
   act types: tapx (tap the glowing X on the map), choice (word cards), letters (spelling tray), row, dance, hi5.
   Help ladder on every question, nobody gets stuck: 1st wrong tap = a kind hint that does not give the answer;
   2nd wrong tap = the answer is said and the right card glows; no tap for 9 s = hint, 18 s = the answer is said and the story goes on.
   Letters: 1st wrong = hint, 2nd = the next right letter glows, 3rd = the whole word shows faintly in the boxes.
   Map: big in the middle at the start, then small in the top-right corner, one new picture per X (art/treasure/mapi-state-1..5.webp).
   Classic script, loaded after ziggystory.js. */
'use strict';
(function(){
let tz=null,runId=0;
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const chk=async()=>{await gate();if(quit)throw 'quit'};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const CL={};
function clipList(k){if(CL[k])return CL[k];return CL[k]=fetch(`audio/${k}/index.json`).then(r=>r.ok?r.json():[]).catch(()=>[])}
const NAMES={l:'Luna',t:'Tukku',a:'Aara'};
async function tsay(who,text){
 try{window.__say&&who!=='a'&&window.__say.push(text)}catch(e){}
 if(who==='a')return say('a',text);
 const k=who==='l'?'treasure-luna':'treasure-tukku',h=fnv(text),list=await Promise.race([clipList(k),sl(2500).then(()=>[])]);
 $('#cap').innerHTML=`<span class="who">${NAMES[who]}:</span> ${esc(text)}`;
 const c=$(who==='l'?'#tzluna':'#tztukku');if(c)c.classList.add('talk');
 try{if(list.includes(h))await playClip(`audio/${k}/${h}.mp3`);else await speakName(text,'m')}finally{if(c)c.classList.remove('talk')}
 await sl(0);
}
function sparkleAt(x,y,big){const box=$('#tzbox');if(!box)return;
 if(big){sparkleAt(x,y);setTimeout(()=>sparkleAt(x,y),850);box.classList.add('halo');setTimeout(()=>box.classList.remove('halo'),1800)}
 const g=document.createElement('div');g.className='tzglow';g.style.left=x*100+'%';g.style.top=y*100+'%';box.appendChild(g);setTimeout(()=>g.remove(),1700);
 for(let i=0;i<14;i++){const e=document.createElement('span');e.className='tzsp';e.textContent='\u2726';const ang=i/14*6.283;
  e.style.left=(x*100+Math.cos(ang)*6.5)+'%';e.style.top=(y*100+Math.sin(ang)*2.2)+'%';
  e.style.setProperty('--dx',Math.cos(ang)*5+'vh');e.style.setProperty('--dy',(Math.sin(ang)*3-4)+'vh');e.style.animationDelay=(i%4)*.1+'s';box.appendChild(e);setTimeout(()=>e.remove(),2000)}}
function badge(who){let b=$('#tzbadge');if(!b){b=document.createElement('img');b.id='tzbadge';b.alt='';$('#tzbox').appendChild(b)}
 if(who==='l'||who==='t'){b.src=who==='l'?'art/friends/luna-neutral.webp':'art/friends/tukku-neutral.webp';b.classList.add('on')}else b.classList.remove('on')}
function build(){
 if(tz)tz.remove();
 tz=document.createElement('div');tz.id='tz';
 tz.innerHTML='<div id="tzbox"><img id="tzpic" alt=""><div id="tzmap" class="small"><img alt="Treasure map"></div><div id="tzword"></div><div id="tzask"></div></div>';
 $('#stage').appendChild(tz);
 const p=$('#tzpic');p.onerror=()=>{p.removeAttribute('src');$('#tzbox').dataset.missing=p.dataset.want||''};p.onload=()=>{$('#tzbox').dataset.missing=''};
}
const setPic=src=>{const p=$('#tzpic');p.dataset.want=src;p.src=src;p.style.animation='none';void p.offsetWidth;p.style.animation=''};
function setMap(n,size){
 const m=$('#tzmap');if(n==null)return;
 m.style.display='block';m.firstChild.src=n===0?'art/treasure/start-map.webp':`art/treasure/mapi-state-${n}.webp`;
 if(size){m.className=size;}
 m.classList.remove('pop');void m.offsetWidth;m.classList.add('pop');
}
async function showWord(w){const e=$('#tzword');e.textContent=w;e.classList.add('on');try{burst()}catch(x){}sfx('ding');await sl(1600);e.classList.remove('on')}
/* wait for one tap on el/buttons; returns index or -1 on timeout handled by caller */
async function choice(a){
 const ask=$('#tzask');ask.innerHTML='';
 const order=shuf(a.choices.map((t,i)=>({t,ok:i===a.ok})));
 const row=document.createElement('div');row.className='tzc';ask.appendChild(row);
 let got=-1,wrongs=0,bs=order.map((o,i)=>{const b=document.createElement('button');b.type='button';b.className='tzb';b.textContent=o.t;
  b.addEventListener('pointerdown',e=>{e.stopPropagation();if(got<0&&!b.disabled)got=i});row.appendChild(b);return b});
 const right=i=>order[i].ok,glow=()=>bs.forEach((b,i)=>{if(right(i))b.classList.add('hint')});
 let idle=0,helped=0;
 if(a.think!==0){sfx('soft');idle=-(a.think||6000)} /* 6 s of quiet soft music to think; taps still work */
 while(true){
  got=-1;
  while(got<0){await chk();await sl(100);if(paused)continue;idle+=100;
   if(idle>=9000&&!helped){helped=1;glow();await say('a',a.help||'Tap the one you think!');idle=9000}
   if(idle>=18000){wrongs=9;break}}
  idle=0;
  if(wrongs>=9||got>=0&&right(got)){
   if(wrongs>=9){clueOff();glow();await say('a',a.h2);await sl(600);bs.forEach(b=>b.disabled=true);break}
   clueOff();bs[got].classList.add('yes');bs.forEach(b=>b.disabled=true);sfx('ding');try{burst()}catch(x){}
   if(a.word)await showWord(a.word);else await sl(700);
   if(a.picRight)setPic(a.picRight);await say('a',wrongs?(a.right||''):a.right);break}
  wrongs++;bs[got].classList.add('no');bs[got].disabled=true;if(wrongs===1){if(a.cmp)setPic(a.cmp);await say('a',a.h1)}
  else{if(a.cmp)setPic(a.cmp);glow();await say('a',a.h2);const rb=bs.find((b,i)=>right(i));
   // the right card glows; one tap, or the story goes on after 9 s
   let t=0;got=-1;rb.addEventListener('pointerdown',()=>{got=1},{once:true});while(got<0&&t<9000){await chk();await sl(100);if(!paused)t+=100}
   bs.forEach(b=>b.disabled=true);clueOff();rb.classList.add('yes');sfx('ding');await sl(700);break}
 }
 ask.innerHTML='';
}
/* spelling / scramble tray */
async function letters(a){
 const ask=$('#tzask');ask.innerHTML='';
 const W=a.word,need=W.split(''),placed=a.pre|0;
 const boxes=document.createElement('div');boxes.className='tzbx';
 const bx=need.map((c,i)=>{const d=document.createElement('div');d.className='tzbox';if(i<placed){d.textContent=c;d.classList.add('on')}boxes.appendChild(d);return d});
 const pool=need.slice(placed).concat((a.extras||'').split('').filter(Boolean));
 const tray=document.createElement('div');tray.className='tzt';
 let n=placed,wrongs=0;const tiles=shuf(pool).map(c=>{const b=document.createElement('button');b.type='button';b.className='tzl';b.textContent=c;tray.appendChild(b);return {c,b}});
 ask.appendChild(boxes);ask.appendChild(tray);
 const nextGlow=()=>{const t=tiles.find(x=>!x.b.disabled&&x.c===need[n]);if(t)t.b.classList.add('hint')};
 let tap=null;tiles.forEach(t=>t.b.addEventListener('pointerdown',e=>{e.stopPropagation();if(!t.b.disabled)tap=t}));
 let idle=0;
 while(n<need.length){
  tap=null;
  while(!tap){await chk();await sl(100);if(paused)continue;idle+=100;if(idle>=9000){idle=0;nextGlow();await say('a','Tap the glowing letter!')}}
  idle=0;const t=tap;
  if(t.c===need[n]){t.b.disabled=true;t.b.classList.remove('hint');t.b.classList.add('used');bx[n].textContent=t.c;bx[n].classList.add('on');bx[n].classList.remove('ghost');n++;sfx('pop');
   tiles.forEach(x=>x.b.classList.remove('hint'))}
  else{wrongs++;t.b.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:260});
   if(wrongs===1)await say('a',a.h1);
   else if(wrongs===2){nextGlow();await say('a','Look at the glowing letter!')}
   else{need.forEach((c,i)=>{if(i>=n){bx[i].textContent=c;bx[i].classList.add('ghost')}});nextGlow();await say('a','Copy the word on the lock!')}}
 }
 clueOff();await sl(300);sfx('ding');try{burst()}catch(x){}
 if(a.sparkle)await showWord(W);else await sl(700);
 await say('a',a.right);ask.innerHTML=''
}
async function tapX(a){
 const ask=$('#tzask');ask.innerHTML='';
 const b=document.createElement('button');b.type='button';b.className='tzx';b.textContent='X';b.style.left=((a.pos||[.17,.24])[0]*100)+'%';b.style.top=((a.pos||[.17,.24])[1]*100)+'%';
 ask.appendChild(b);let got=false,t=0;b.addEventListener('pointerdown',e=>{e.stopPropagation();got=true});
 while(!got&&t<14000){await chk();await sl(100);if(paused)continue;t+=100;if(t===6000)await say('a',a.help)}
 sfx('ding');await sl(700);ask.innerHTML=''
}
async function timed(secs,cls){const b=$('#tzbox');b.classList.add(cls);let t=0;while(t<secs*1000){await chk();await sl(100);if(!paused)t+=100}b.classList.remove(cls)}
async function hi5(){
 const ask=$('#tzask');ask.innerHTML='';const b=document.createElement('button');b.type='button';b.className='tzh';b.textContent='✋';ask.appendChild(b);
 let got=false,t=0;b.addEventListener('pointerdown',e=>{e.stopPropagation();got=true});
 while(!got&&t<3000){await chk();await sl(100);if(!paused)t+=100}
 if(got){sfx('pop');await sl(600)}ask.innerHTML=''
}
function clueOn(t){let c=$('#tzclue');if(!c){c=document.createElement('div');c.id='tzclue';$('#tzbox').appendChild(c)}c.textContent=t;c.classList.add('on')}
function clueOff(){const c=$('#tzclue');if(c)c.classList.remove('on')}
function poseOn(src){let p=$('#tzpose');if(!p){p=document.createElement('img');p.id='tzpose';p.alt='';$('#tzbox').appendChild(p)}p.src=src;p.style.display='block'}
function poseOff(){const p=$('#tzpose');if(p)p.style.display='none'}
async function scene(s){
 if(s.clue)clueOn(s.clue);else clueOff();poseOff();
 setPic(s.pic);if(s.seq){const my=window.__tzsc=(window.__tzsc||0)+1;s.seq.forEach(q=>setTimeout(()=>{if(window.__tzsc===my)setPic(q[1])},q[0]))}else window.__tzsc=(window.__tzsc||0)+1;if(s.map!=null||s.mapsize)setMap(s.map==null?undefined:s.map,s.mapsize);
 else if(s.map==null&&s.id==='s1')$('#tzmap').style.display='none';
 const L=s.lines,ra=s.rowAfter;
 for(let i=0;i<L.length;i++){await chk();if(ra!=null&&i===ra&&s.pic2){if(s.rowDelay){const pp=s.pic2;setTimeout(()=>setPic(pp),s.rowDelay)}else setPic(s.pic2)}
  if(s.pic3&&s.row3After===i)setPic(s.pic3);
  if(s.spark&&s.spark.lines.includes(i))sparkleAt(s.spark.at[0],s.spark.at[1],s.spark.big);
  if(s.badge)badge(s.badge==='t'&&L[i][0]!=='t'?'a':L[i][0]);
  await tsay(L[i][0],L[i][1]);if(s.sfxAfter&&s.sfxAfter[i]){sfx(s.sfxAfter[i]);await sl(1100)}}
 if(s.badge)badge('a');
 const a=s.act;
 if(a){await chk();
  if(a.type==='choice')await choice(a);
  else if(a.type==='letters')await letters(a);
  else if(a.type==='tapx')await tapX(a);
  else if(a.type==='row'){if(a.song){fetch(a.song,{method:'HEAD'}).then(r=>{if(r.ok)playClip(a.song)}).catch(()=>{})}if(a.bg&&a.poses){setPic(a.bg);poseOn(a.poses[0]);const T=setInterval(()=>{if(!paused){a._i=((a._i||0)+1)%a.poses.length;poseOn(a.poses[a._i]);if(a.splash)sfx('splash')}},a.every||900);try{await timed(a.secs||5,'rowing')}finally{clearInterval(T);poseOff()}}else if(a.pics){const T=setInterval(()=>{if(!paused){a._i=((a._i||0)+1)%a.pics.length;setPic(a.pics[a._i]);if(a.splash)sfx('splash')}},a.every||900);try{await timed(a.secs||5,'rowing')}finally{clearInterval(T)}}else await timed(a.secs||5,'rowing')}
  else if(a.type==='dance'){if(a.bg&&a.poses){setPic(a.bg);poseOn(a.poses[0]);const T=setInterval(()=>{if(!paused){a._i=((a._i||0)+1)%a.poses.length;poseOn(a.poses[a._i])}},a.every||1100);try{await timed(a.secs||8,'dancing')}finally{clearInterval(T);poseOff()}}else if(a.pics){const T=setInterval(()=>{if(!paused){a._i=((a._i||0)+1)%a.pics.length;setPic(a.pics[a._i])}},a.every||1100);try{await timed(a.secs||8,'dancing')}finally{clearInterval(T)}}else await timed(a.secs||8,'dancing')}
  else if(a.type==='hi5')await hi5()}
 clueOff();
 if(s.mapAfter!=null)setMap(s.mapAfter,s.mapsize);
 if(s.picAfter)setPic(s.picAfter);
 if(s.hold)await sl(s.hold);
 for(const l of (s.after||[])){await chk();await tsay(l[0],l[1])}
 $('#cap').innerHTML='';
}
async function runT(){
 const my=++runId,E=EPD;build();$('#tzmap').style.display='none';
 try{
  await sl(100);
  for(const s of E.scenes){if(my!==runId||quit)throw 'quit';await scene(s)}
  if(my!==runId)return;finish(true);
 }catch(e){if(my!==runId)return;if(e!=='quit')console.error(e);finish(false)}
}
const _playT=play;
play=function(){if(EPD&&EPD.kind==='treasure'){
  quit=false;paused=false;log=[];t0=Date.now();feathers=0;GOAL=0;
  try{_trkRun={t0:Date.now(),sent:0,act:0};track('start')}catch(e){}
  $('#stage').classList.add('jg');show('stage');
  try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}
  $('#micmode').textContent='Taps only';$('#micbtn').style.display='none';
  try{loadClips(v2('aara-'+(S.g==='boy'?'boy':'girl')));clipList('treasure-luna');clipList('treasure-tukku')}catch(e){} /* start loading the voice lists now so the first line is never read by the device voice */
  return runT()}
 return _playT.apply(this,arguments)};
const _finT=finish;
finish=async function(done){const tt=EPD&&EPD.kind==='treasure';
 if(tt)runId++;
 const r=await _finT.apply(this,arguments);
 if(tt){$('#stage').classList.remove('jg');if(tz){tz.remove();tz=null}
  try{$('#summary').classList.add('sumJ')}catch(e){}
  const mins=Math.max(1,Math.round((Date.now()-t0)/60000));
  $('#sumBody').innerHTML=`<p><b>${esc(nm())}</b> ${done?'finished':'played part of'} <b>${esc(EPD.title)}</b> in about ${mins} min: a geography hunt from a mountain, past a waterfall and down a river to the sea. Spelling (waterfall, treasure), why snow melts, the longest river, a delta, and the biggest mammal.</p><p class="small">Parents: ${esc(EPD.parents)}</p>`}
 return r};
})();
