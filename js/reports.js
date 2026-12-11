/* Aara Live: Parent Reports. Every show played is saved ONLY on this device (S.hist in localStorage):
   date, show, minutes, and each question's skill + how it went. Nothing is sent anywhere.
   Twins/siblings playing together share one report: Aara hears the room, not each child. */
'use strict';
const RGROUPS=[
 ['Counting',/^Count|Finding the number|Number after|What comes after|One more|Bigger number/i,'Count things together every day: spoons at dinner, stairs as you climb, toys at clean-up.'],
 ['Adding and taking away',/Adding|Taking away|Story problem/i,'Make tiny story sums with snacks: "You have 3 grapes, I give you 2 more. How many now?"'],
 ['Colors',/Color|Mixing colors/i,'Play "I spy something blue" on walks, and mix two paint or play-dough colors.'],
 ['Shapes',/Shape|Sides of/i,'Hunt for circles, squares and triangles around the house, and count their sides.'],
 ['Letters and reading',/Letter|Reading|Spelling|First letter|Naming/i,'Pick a letter of the day and find things that start with its sound.'],
 ['Patterns, time and more',/Pattern|time|Left and right/i,'Make patterns with toys (red, blue, red, blue...) and read the clock together at bedtime.']];
const RSCORE={first:1,'first-tap':1,second:.5,'second-tap':.5,helped:0};
let _recT0=-1;
const _finishR=finish;
finish=function(done){
 try{if(t0&&_recT0!==t0&&EPD&&log.length+0>=0){_recT0=t0;
  S.hist=S.hist||[];S.hist.push({d:Date.now(),t:EPD.title,m:Math.max(1,Math.round((Date.now()-t0)/60000)),done:!!done,q:log.map(l=>[l.skill,l.result])});
  if(S.hist.length>200)S.hist=S.hist.slice(-200);save()}}catch(e){}
 return _finishR.apply(this,arguments)};
const stars=v=>{const n=Math.round(v*3);return '★'.repeat(n)+`<i>${'★'.repeat(3-n)}</i>`};
const sWord=v=>v>=.8?'Doing great':v>=.5?'Growing':'Still practicing';
function openReports(){
 const H=S.hist||[],wk=Date.now()-7*864e5,W=H.filter(h=>h.d>=wk);
 $('#repTitle').textContent=S.name.trim()?`Reports for ${S.name.trim()}`:'Reports';
 const two=/&/.test(S.name);
 if(!H.length){$('#repBody').innerHTML=`<div class="box">No shows played yet. After your child plays a show, you'll see here what they practiced and how it went.</div>`;show('reports');return}
 const G=RGROUPS.map(([n,re,tip])=>{const q=H.flatMap(h=>h.q).filter(([s])=>re.test(s));const v=q.length?q.reduce((a,[,r])=>a+(RSCORE[r]||0),0)/q.length:0;return {n,tip,c:q.length,v}}).filter(g=>g.c);
 const weak=G.filter(g=>g.c>=2).sort((a,b)=>a.v-b.v)[0]||G[0];
 const sum=(A,k)=>A.reduce((a,h)=>a+h[k],0);
 $('#repBody').innerHTML=
  `<div class="rgrid"><div class="box"><div class="n">${W.length}</div>shows this week</div><div class="box"><div class="n">${sum(W,'m')}</div>minutes this week</div><div class="box"><div class="n">${H.length}</div>shows in all</div><div class="box"><div class="n">${sum(H,'m')}</div>minutes in all</div></div>`+
  `<h2>Skills practiced</h2>`+G.map(g=>`<div class="skill"><b>${esc(g.n)}</b><span class="st">${stars(g.v)}</span><span class="small">${sWord(g.v)} · practiced ${g.c} time${g.c>1?'s':''}</span></div>`).join('')+
  `<p class="small">Stars show how often the first answer was right. More practice, more stars. It is not a test.</p>`+
  (weak?`<div class="box tip"><b>Try next at home</b><br>${esc(weak.tip)}</div>`:'')+
  `<h2>Recent shows</h2>`+H.slice(-5).reverse().map(h=>`<div class="skill"><b>${esc(h.t)}</b><span class="small" style="grid-column:auto">${new Date(h.d).toLocaleDateString()}</span><span class="small">${h.m} min · ${h.done?'finished':'stopped early'}${h.r?' · grown-up rating '+h.r:''}</span></div>`).join('')+
  (two?`<p class="small">Playing together? Aara hears the whole room, so children who play together share one report.</p>`:'');
 const c=$('#repClear');c.textContent='Clear reports';delete c.dataset.sure;
 show('reports')}
$('#repBack').onclick=()=>goHome();
$('#repClear').onclick=function(){if(!this.dataset.sure){this.dataset.sure=1;this.textContent='Tap again to clear';return}S.hist=[];save();openReports()};
