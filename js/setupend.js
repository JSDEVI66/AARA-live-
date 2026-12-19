/* Aara Live: last setup screen. One big Play button (so new families start a game right away), plus an optional
   parent email signup. The email goes to our own private list through /api/subscribe (write-only: nothing public can read it).
   The signup box shows only when the server says email is set up. Classic script, loaded after parentcard.js. */
'use strict';
(function(){
 const go=()=>{goHome();const b=$('#epFeat button');if(b)b.click()};
 $('#readyPlay').onclick=go;
 $('#readySkip').onclick=()=>goHome();
 fetch('/api/subscribe',{cache:'no-store'}).then(r=>r.ok?r.json():{on:false}).then(d=>{if(d&&d.on)$('#mailBox').hidden=false}).catch(()=>{});
 const msg=t=>{$('#mailMsg').textContent=t};
 $('#mailGo').onclick=async()=>{const e=($('#mailIn').value||'').trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(e)){msg('Please type a full email address, or skip.');return}
  $('#mailGo').disabled=true;msg('Sending…');
  try{const r=await fetch('/api/subscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:e,consent:true,website:''})});
   const d=r.ok?await r.json().catch(()=>null):null;
   if(d&&d.saved===true){msg('Thank you! We will send you a note when a new game comes out. 💌');$('#mailIn').value='';try{track('mail')}catch(x){}}
   else msg(r.status===429?'Too many tries. Please try again later, or skip for now.':'Sorry, that did not work. You can skip for now.')}catch(x){msg('Sorry, that did not work. You can skip for now.')}
  $('#mailGo').disabled=false};
})();
