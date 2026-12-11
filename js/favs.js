/* Aara Live: the child's favorite friend (Settings only, optional). Picture tiles say who each friend is.
   Their favorite's shows come first on the home screen. Stays on this device only (S.fav). */
'use strict';
(function(){const box=$('#favs');if(!box)return;
 const K=['pip','bunny','ziggy','luna','jumbo','rusty','tukku','numtown'];
 const pic=k=>k==='numtown'?`<span class="ntrow">${[1,2,3].map(n=>numChar(n)).join('')}</span>`:sideSVG(k);
 box.innerHTML=K.map(k=>`<button data-f="${k}" aria-pressed="false"><span class="fk">${pic(k)}</span><b>${esc(WHO[k])}</b></button>`).join('');
 const paint=()=>$$('#favs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===S.fav));
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;S.fav=S.fav===b.dataset.f?'':b.dataset.f;save();paint()};
 const _ps=paintSetup;paintSetup=function(){_ps();paint()};paint()})();
