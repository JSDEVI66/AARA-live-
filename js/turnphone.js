/* Aara Live: "Turn your phone sideways to play!" Only on an upright phone (narrow side 600 px or less) while a game is open.
   Pauses the game, Aara says the line once (clip audio/home/turn-phone.mp3, Aara's own voice, never device voice), goes away by itself when the
   phone is turned, and then carries on. "Play anyway" keeps today's behaviour until the phone is turned. Laptops, TVs and tablets never see it.
   Classic script, loaded after resume.js. */
'use strict';
(function(){
 const st=document.getElementById('stage');if(!st)return;
 const card=document.createElement('div');card.id='turncard';card.setAttribute('role','dialog');card.setAttribute('aria-label','Turn your phone sideways to play');
 const girl=()=>((window.S&&S.g)==='boy'?'boy':'girl');
 card.innerHTML='<img class="tcA" alt="" src="art/aara/'+girl()+'-wave.webp"><div class="tcPhone" aria-hidden="true"></div><h1>Turn your phone sideways to play!</h1><p>Parents: if nothing happens, switch off rotation lock.</p><button id="tcAnyway" type="button">Play anyway</button>';
 st.appendChild(card);
 const portraitPhone=()=>{const w=window.innerWidth,h=window.innerHeight;return h>w&&w<=600};
 const playing=()=>st.classList.contains('on')&&!quit;
 let showing=false,anyway=false,wasPaused=false,spoken=false,clip=null,last=false;
 const leaveFx=()=>{try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}try{if(curAudio){curAudio.pause();curAudio.onended&&curAudio.onended()}}catch(e){}try{actx&&actx.state==='running'&&actx.suspend()}catch(e){}};
 function show(){
  if(showing)return;showing=true;wasPaused=!!paused;
  card.querySelector('.tcA').src='art/aara/'+girl()+'-wave.webp';
  card.classList.add('on');paused=true;interrupted=true;leaveFx();
  if(!spoken){spoken=true;try{clip=new Audio('audio/home/turn-phone.mp3');clip.play().catch(()=>{})}catch(e){}}
 }
 function hide(resume){
  if(!showing)return;showing=false;card.classList.remove('on');
  try{clip&&clip.pause()}catch(e){}
  if(resume&&!wasPaused){try{actx&&actx.resume&&actx.resume()}catch(e){}paused=false;try{document.getElementById('pausecard').style.display='none'}catch(e){}try{resumeR&&resumeR()}catch(e){}}
 }
 function tick(){
  const lid=document.getElementById('lidcard');
  const want=playing()&&portraitPhone()&&!anyway&&!(lid&&lid.classList.contains('on'));
  if(!portraitPhone()){anyway=false}
  if(!playing()){spoken=false;anyway=false}
  if(want&&!showing)show();
  else if(!want&&showing)hide(true);
  last=want;
 }
 document.getElementById('tcAnyway').onclick=()=>{anyway=true;hide(true)};
 setInterval(tick,300);
 window.addEventListener('resize',tick);window.addEventListener('orientationchange',tick);
 tick();
})();
