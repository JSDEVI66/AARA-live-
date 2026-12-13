/* Aara Live: if the screen goes away mid-show (laptop lid closed, tab switched, phone locked), pause everything cleanly.
   When the child comes back, show two big buttons: Continue (picks up where it was) or Start again (restarts this show).
   Classic script, loaded last. */
'use strict';
(function(){
 const card=document.createElement('div');card.id='lidcard';
 card.innerHTML='<div><h1>Welcome back!</h1><div class="row"><button id="lidGo" class="big">▶ Continue</button><button id="lidAgain" class="ghost big">↻ Start again</button></div></div>';
 document.getElementById('stage').appendChild(card);
 const playing=()=>$('#stage').classList.contains('on')&&!quit;
 let away=false;
 function leave(){
  if(!playing()||away)return;away=true;
  paused=true;interrupted=true;
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  try{if(curAudio){curAudio.pause();curAudio.onended&&curAudio.onended()}}catch(e){}
  try{actx&&actx.state==='running'&&actx.suspend()}catch(e){}
 }
 function back(){
  if(!away)return;
  try{actx&&actx.resume&&actx.resume()}catch(e){}
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  if(!playing()){away=false;return}
  $('#pausecard').style.display='none';card.classList.add('on');
 }
 const done=()=>{away=false;card.classList.remove('on')};
 document.addEventListener('visibilitychange',()=>document.hidden?leave():back());
 window.addEventListener('pagehide',leave);
 window.addEventListener('pageshow',back);
 $('#lidGo').onclick=()=>{done();try{actx&&actx.resume()}catch(e){}paused=false;$('#pausecard').style.display='none';resumeR&&resumeR()};
 $('#lidAgain').onclick=()=>{done();$('#quitBtn').click();
  const t0=Date.now(),w=setInterval(()=>{if($('#summary').classList.contains('on')||Date.now()-t0>4000){clearInterval(w);setTimeout(()=>{try{unlockAudio()}catch(e){}play()},300)}},100)};
 // if the pause card was already open, Continue still works
})();
