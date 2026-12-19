/* Aara Live: last setup screen "All set!". Pushes for the parent email (our own private list through /api/subscribe,
   write-only: nothing public can read it). The Let's play button appears after the email is saved; a small quiet "skip" link stays.
   If the server has email switched off, the Let's play button shows straight away. Also: the email box in Parents settings,
   and an email prompt when another child is added (until an email has been saved). Classic script, loaded after parentcard.js. */
'use strict';
(function(){
 let ON=false;const DONE='aara.mailDone';
 const go=()=>{goHome();const b=$('#epFeat button');if(b)b.click()};
 $('#readyPlay').onclick=go;
 $('#readySkip').onclick=()=>goHome();
 window.mailAsk=()=>{if(!ON)return false;try{if(localStorage.getItem(DONE))return false}catch(e){}
  $('#mailMsg').textContent='';$('#mailIn').value='';$('#readyPlay').hidden=true;$('#mailGo').hidden=false;return true};
 fetch('/api/subscribe',{cache:'no-store'}).then(r=>r.ok?r.json():{on:false}).then(d=>{ON=!!(d&&d.on);
  if(ON){$('#mailBox').hidden=false;$('#setMailBox').hidden=false}else{$('#readyPlay').hidden=false}}).catch(()=>{$('#readyPlay').hidden=false});
 /* one saver for both boxes: thanks only when the server confirms the save */
 const save1=async(inp,btn,msg,done)=>{const e=(inp.value||'').trim();const say=t=>{msg.textContent=t};
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(e)){say('Please type a full email address.');return}
  btn.disabled=true;say('Sending…');
  try{const r=await fetch('/api/subscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:e,consent:true,website:''})});
   const d=r.ok?await r.json().catch(()=>null):null;
   if(d&&d.saved===true){say("Thank you! You'll get updates when new games arrive. 💌");inp.value='';try{localStorage.setItem(DONE,'1')}catch(x){}try{track('mail')}catch(x){}done&&done()}
   else say(r.status===429?'Too many tries. Please try again later.':'Sorry, that did not work. Please try again.')}
  catch(x){say('Sorry, that did not work. Please try again.')}
  btn.disabled=false};
 $('#mailGo').onclick=()=>save1($('#mailIn'),$('#mailGo'),$('#mailMsg'),()=>{$('#mailGo').hidden=true;$('#readyPlay').hidden=false});
 $('#setMailGo').onclick=()=>save1($('#setMailIn'),$('#setMailGo'),$('#setMailMsg'));
})();
