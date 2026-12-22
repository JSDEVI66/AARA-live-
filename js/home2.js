/* Aara Live: new home page. Three series cards (Aara Games, Number Town Missions, Aara Jungle Stories), a What's new panel,
   a "Continue where you left off" button, a series page per card, and the fold-up "For parents" group in the sidebar.
   Classic script, loaded after app.js and jungle.js. */
'use strict';
(function(){
 const SER={
  games:{t:'Aara Games',img:'title-games.webp',sub:'Learn math, spelling, colors and shapes · Ages 4–7',pick:e=>!/ep08|ep09|ep10/.test(e.file),filter:1},
  missions:{t:'Number Town Missions',img:'title-town.webp',sub:'Hospital, road safety, post office, bank… · Ages 3–5',pick:e=>/ep08/.test(e.file)},
  stories:{t:'Aara Jungle Stories',img:'title-jungle.webp',sub:"Grandma's bedtime stories · Ages 2–5",pick:e=>/ep09|ep10/.test(e.file)}};
 const inSer=k=>EPS.filter(SER[k].pick);
 const label=e=>/ep08/.test(e.file)?'Mission 1':/ep09/.test(e.file)?'Story 1':/ep10/.test(e.file)?'Story 2':'Game '+epNo(e);
 let CUR='games',TF='';

 /* start a game (used by the series page, Continue, What's new and the setup "Let's play" button) */
 window.startEp=async function(ep,btn){
  if(typeof sleepy==='function'&&sleepy()){sleepCard();return}
  if(typeof sleepT0==='function'&&!sleepT0())sessionStorage.setItem('aaraSleepT0',Date.now());
  stopPrev();unlockAudio();S.ep=ep.file;save();
  const g=btn&&btn.querySelector('.go'),old=g&&g.textContent;
  if(btn){btn.classList.add('loading');if(g)g.textContent='Starting…'}
  try{const d=await (await fetch('content/episodes/'+ep.file)).json();EPD=d;SK=SIDE[d.sidekick]||SIDE.pip;if(btn)btn.classList.remove('loading');play()}
  catch(err){if(btn){btn.classList.remove('loading');if(g)g.textContent='Could not load. Tap to try again'}else{const c=$('#contSub');if(c)c.textContent='Could not load. Tap to try again'}}
  if(g&&old&&g.textContent==='Starting…')g.textContent=old;
 };

 /* home screen */
 window.homePaint=function(){
  const cnt=(k,w)=>{const n=inSer(k).length,el=$('#cnt'+k[0].toUpperCase()+k.slice(1));
   if(el)el.innerHTML=`${n} ${w}${n===1?'':'s'}${k!=='games'&&inSer(k).some(e=>e.nu)?' · <i>✨ New</i>':''}`};
  cnt('games','game');cnt('missions','mission');cnt('stories','story');
  $('#homeFace').src='art/home/'+((S.g||'girl')==='boy'?'boy':'girl')+'-face.webp';
  const c=$('#contBtn');if(c){c.hidden=!S.last;if(S.last)$('#contSub').textContent=curEp().title}
 };

 /* series page */
 const card=e=>{const mis=/ep08/.test(e.file),art=mis?'<img class="epimg nk" src="art/home/nums123.webp" alt="">':epArt(e);
  return `<button data-e="${EPS.indexOf(e)}"><span class="ek">${art}</span><span class="epn">${label(e)}</span>${e.nu?'<span class="newb">✨ New this week</span>':''}<b>${esc(e.title)}</b><span class="who">${esc(epWho(e))}</span><span class="small">Ages ${e.lv.replace('-','–')}</span><span class="small">${esc(e.about)}</span><span class="tags">${epTags(e).map(t=>`<i>${esc(t)}</i>`).join('')}</span><span class="go">▶ Play</span></button>`};
 function paintSeries(){const d=SER[CUR],list=inSer(CUR);
  $('#serBanner').src='art/home/'+d.img;$('#serBanner').alt=d.t;$('#serSub').textContent=d.sub;
  const tags=[...new Set(list.flatMap(epTags))].sort();
  $('#tagf').innerHTML=d.filter?['All',...tags].map(t=>`<button data-t="${t==='All'?'':t}" class="${(t==='All'?'':t)===TF?'on':''}">${t}</button>`).join(''):'';
  $('#eps').innerHTML=list.filter(e=>!TF||epTags(e).includes(TF)).sort((a,b)=>epNo(b)-epNo(a)).map(card).join('')}
 window.openSeries=function(k){CUR=k;TF='';stopPrev();paintSeries();show('series')};
 $('#serBack').onclick=()=>goHome();
 $('#series').addEventListener('click',e=>{
  const tf=e.target.closest('#tagf button');if(tf){TF=tf.dataset.t;paintSeries();return}
  const b=e.target.closest('#eps button');if(!b||b.classList.contains('loading'))return;startEp(EPS[+b.dataset.e],b)});

 /* whole card is a button */
 $('#tiles').addEventListener('click',e=>{const t=e.target.closest('.tile');if(t)openSeries(t.dataset.ser)});
 $('#tiles').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const t=e.target.closest('.tile');if(t){e.preventDefault();openSeries(t.dataset.ser)}});
 $('#contBtn').onclick=()=>startEp(curEp());

 /* What's new */
 const NEWEP=()=>EPS.find(e=>/ep09/.test(e.file));
 const prev=$('#wnPrev'),vid=$('#wnVid');
 function stopPrev(){if(!vid)return;try{vid.pause()}catch(e){}vid.hidden=true;prev.classList.remove('playing')}
 function togglePrev(){if(!vid.hidden){stopPrev();return}
  if(!vid.src)vid.src='art/home/preview-xmas.mp4';vid.hidden=false;prev.classList.add('playing');vid.currentTime=0;
  const p=vid.play();if(p&&p.catch)p.catch(()=>stopPrev())}
 vid.onended=stopPrev;
 prev.onclick=togglePrev;prev.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();togglePrev()}};
 $('#wnPlay').onclick=()=>startEp(NEWEP());

 /* "For parents" folds up */
 const mh=$('#mhParents'),grp=$('#grpParents');
 const fold=()=>{const f=grp.classList.toggle('fold');mh.setAttribute('aria-expanded',!f)};
 mh.onclick=fold;mh.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fold()}};

 /* end-screen button: stories stay the same, games bring new learning */
 if(typeof finish==='function'){const _f=finish;finish=function(){const b=$('#againBtn');if(b)b.textContent=(EPD&&EPD.kind==='jungle')?'▶ Play again':'▶ Play again for new learning';return _f.apply(this,arguments)}}
})();
