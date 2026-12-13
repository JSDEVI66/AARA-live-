/* Aara Live: collected things (stars, balloons, badges, gears) sit in a little shelf tray on the ground between Aara and the friend,
   never floating over the characters or the pictures. Pip's tail fan and Ziggy/Bunny's piles at their feet stay as they were.
   Classic script, loaded after sidekicks.js. */
'use strict';
(function(){
 const st=$('#stage');const tr=document.createElement('div');tr.id='tray';tr.setAttribute('aria-hidden','true');st.appendChild(tr);
 const _tail=tail;
 tail=function(n){_tail.apply(this,arguments);
  if(SK.meter==='float'){const g=$('#mayil #tail');if(g)g.innerHTML='';
   tr.innerHTML=Array.from({length:n},(_,i)=>`<span>${itemSVG(null,i)}</span>`).join('');tr.classList.toggle('has',n>0);
   const last=tr.lastElementChild;if(last)last.animate([{transform:'translateY(-30px) scale(1.5)',opacity:0},{transform:'none',opacity:1}],{duration:450,easing:'ease-out'})}
  else{tr.innerHTML='';tr.classList.remove('has')}};
})();
