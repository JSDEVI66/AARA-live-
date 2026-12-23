/* Aara Live: new home page. Three series cards (Aara Games, Number Town Missions, Aara Jungle Stories), a What's new panel,
   a "Continue where you left off" button, a series page per card, and the fold-up "For parents" group in the sidebar.
   Classic script, loaded after app.js and jungle.js. */
'use strict';
(function(){
 const SER={
  games:{t:'Aara Games',img:'title-games.webp',sub:'Learn math, spelling, colors and shapes · Ages 4–7',pick:e=>!/ep08|ep09|ep10|ep11/.test(e.file),filter:1},
  missions:{t:'Number Town Missions',img:'title-town.webp',sub:'Hospital, road safety, post office, bank… · Ages 3–5',pick:e=>/ep08/.test(e.file)},
  stories:{t:'Aara Jungle Stories',img:'title-jungle.webp',sub:"Grandma's bedtime stories · Ages 2–7",pick:e=>/ep09|ep10|ep11/.test(e.file)}};
 const inSer=k=>EPS.filter(SER[k].pick);
 const label=e=>/ep08/.test(e.file)?'Mission 1':/ep09/.test(e.file)?'Story 1':/ep10/.test(e.file)?'Story 2':/ep11/.test(e.file)?'Story 3':'Game '+epNo(e);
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
  return `<button data-e="${EPS.indexOf(e)}"><span class="ek">${art}</span><span class="epn">${label(e)}</span>${newTag(e)}<b>${esc(e.title)}</b><span class="who">${esc(epWho(e))}</span><span class="small">Ages ${(e.ag||e.lv).replace('-','–')}</span><span class="small">${startHere(e)?'<b>Meet all the friends.</b> ':''}${esc(e.about)}</span><span class="tags">${epTags(e).map(t=>`<i>${esc(t)}</i>`).join('')}</span><span class="go">▶ Play</span></button>`};
 function paintSeries(){const d=SER[CUR],list=inSer(CUR);
  $('#serBanner').src='art/home/'+d.img;$('#serBanner').alt=d.t;$('#serSub').textContent=d.sub;
  const tags=[...new Set(list.flatMap(epTags))].sort();
  $('#tagf').innerHTML=d.filter?['All',...tags].map(t=>`<button data-t="${t==='All'?'':t}" class="${(t==='All'?'':t)===TF?'on':''}">${t}</button>`).join(''):'';
  $('#eps').innerHTML=list.filter(e=>!TF||epTags(e).includes(TF)).sort((a,b)=>(startHere(b)?1:0)-(startHere(a)?1:0)||epNo(b)-epNo(a)).map(card).join('')}
 window.openSeries=function(k){CUR=k;TF='';stopPrev();paintSeries();show('series')};
 $('#serBack').onclick=()=>goHome();
 $('#series').addEventListener('click',e=>{
  const tf=e.target.closest('#tagf button');if(tf){TF=tf.dataset.t;paintSeries();return}
  const b=e.target.closest('#eps button');if(!b||b.classList.contains('loading'))return;startEp(EPS[+b.dataset.e],b)});

 /* whole card is a button. Aara's recorded voice says the card name after a tap (never device voice), switch in Settings */
 const NAV={games:'nav-games',missions:'nav-missions',stories:'nav-stories'};let navA=null;
 function sayNav(k){if(S.navVoice===false||!NAV[k])return;try{if(navA)navA.pause();navA=new Audio('audio/home/'+NAV[k]+'.mp3');navA.play().catch(()=>{})}catch(e){}}
 function pickTile(t){sayNav(t.dataset.ser);openSeries(t.dataset.ser)}
 $('#tiles').addEventListener('click',e=>{const t=e.target.closest('.tile');if(t)pickTile(t)});
 $('#tiles').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const t=e.target.closest('.tile');if(t){e.preventDefault();pickTile(t)}});
 const paintNav=()=>$$('#navPick button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.v==='on')===(S.navVoice!==false))));
 $('#navPick').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.navVoice=b.dataset.v==='on';save();paintNav()};
 {const _pp=paintParent;paintParent=function(){_pp();paintNav()}}

 /* TV remote / keyboard: arrows move the highlight, Enter opens, Back/Escape goes back */
 const homeOn=()=>$('#home').classList.contains('on');
 const FOC='.tile,#hmenu .grp button,#hmenu .mh[role=button],#contBtn,#switchKid,#gear,#menuBtn,#wnPrev,#wnPlay';
 function cands(){const menu=$('#hmenu'),over=menu.classList.contains('open');
  return [...$('#home').querySelectorAll(FOC)].filter(el=>{if(el.hidden||el.closest('[hidden]'))return false;const r=el.getBoundingClientRect();if(r.width<4||r.height<4)return false;if(over&&!menu.contains(el))return false;return true})}
 document.addEventListener('keydown',e=>{
  const k0=e.key;if($('#series').classList.contains('on')&&(k0==='Escape'||(k0==='Backspace'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))||k0==='GoBack'||k0==='BrowserBack')){e.preventDefault();goHome();return}
  if(!homeOn())return;
  const k=e.key,typing=/INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if(k==='Escape'||(k==='Backspace'&&!typing)||k==='BrowserBack'||k==='GoBack'){
   const m=$('#hmenu');if(m.classList.contains('open')){e.preventDefault();m.classList.remove('open')}return}
  const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(!D||typing)return;
  const list=cands(),cur=document.activeElement&&list.includes(document.activeElement)?document.activeElement:null;
  if(!list.length)return;e.preventDefault();
  if(!cur){(list.find(x=>x.classList.contains('tile'))||list[0]).focus();return}
  const a=cur.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=null,bs=1e9;
  list.forEach(el=>{if(el===cur)return;const r=el.getBoundingClientRect(),dx=r.left+r.width/2-ax,dy=r.top+r.height/2-ay;
   const along=D[0]?dx*D[0]:dy*D[1],across=D[0]?Math.abs(dy):Math.abs(dx);if(along<=4)return;
   const sc=along+across*(D[0]?2.2:4);if(sc<bs){bs=sc;best=el}});
  if(best){best.focus();best.scrollIntoView({block:'nearest'})}});
 $('#contBtn').onclick=()=>startEp(curEp());

 /* What's new */
 const NEWEP=()=>EPS.find(e=>/ep10/.test(e.file));
 const prev=$('#wnPrev'),vid=$('#wnVid');
 function stopPrev(){if(!vid)return;try{vid.pause()}catch(e){}vid.hidden=true;prev.classList.remove('playing')}
 function togglePrev(){if(!vid.hidden){stopPrev();return}
  if(!vid.src)vid.src='art/home/preview-ziggy.mp4';vid.hidden=false;prev.classList.add('playing');vid.currentTime=0;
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
