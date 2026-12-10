/* Aara Live: the child's favorite character (set by the grown-up in Settings). Stays on this device only (S.fav, S.favText).
   Their favorite friend's episodes are shown first on the home screen. */
'use strict';
(function(){const after=$('#ints')&&$('#ints').nextElementSibling;if(!after)return;
 const F=[['pip','Pip'],['bunny','Bunny'],['ziggy','Ziggy'],['luna','Luna'],['jumbo','Jumbo'],['rusty','Rusty'],['tukku','Tukku'],['numtown','Number Town']];
 const box=document.createElement('div');box.innerHTML=`<h2>Favorite character</h2><div class="chips" id="favs">${F.map(([k,n])=>`<button data-f="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
  <input id="favText" type="text" maxlength="40" autocomplete="off" placeholder="Or type any character they love">
  <p class="small">Their favorite's shows come first. Kept only on this device.</p>`;
 after.after(box);
 const paint=()=>{$$('#favs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===S.fav));$('#favText').value=S.favText||''};
 $('#favs').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.fav=S.fav===b.dataset.f?'':b.dataset.f;save();paint();paintEps()};
 $('#favText').onchange=()=>{S.favText=$('#favText').value.replace(/[^\p{L}\p{N} .'&,!-]/gu,'').slice(0,40);save()};
 const _ps=paintSetup;paintSetup=function(){_ps();paint()};
 const _pe=paintEps;paintEps=function(){_pe();const f=S.fav;if(!f)return;const c=$('#eps');
  [...c.children].filter(b=>{const e=EPS[+b.dataset.e];return e&&(f==='numtown'?/number-town/.test(e.file):e.sk===f&&!/number-town/.test(e.file))}).reverse().forEach(b=>c.prepend(b))};
 paint();paintEps()})();
