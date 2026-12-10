/* Aara Live: Settings opens with one tap, behind a quick grown-up check (a sum kids of 3-7 can't easily do). Replaces the 2-second hold. */
'use strict';
(function(){const g=$('#gear');if(!g)return;g.onpointerdown=null;g.textContent='Settings';g.setAttribute('aria-label','Parent settings');
 const open=()=>{paintSetup();$('#nm').value=S.name;show('setup')};
 g.onclick=()=>{const a=6+Math.floor(Math.random()*4),b=5+Math.floor(Math.random()*4),r=a+b;
  const opts=[r,r+1,r-2,r+3].sort(()=>Math.random()-.5);
  let d=$('#pgate');if(!d){d=document.createElement('div');d.id='pgate';document.body.appendChild(d)}
  d.innerHTML=`<div class="pg"><b>Grown-ups only</b><p>What is ${a} + ${b}?</p><div class="row">${opts.map(o=>`<button data-v="${o}">${o}</button>`).join('')}</div><button class="ghost" data-x="1">Cancel</button></div>`;
  d.style.display='flex';
  d.onclick=e=>{const t=e.target.closest('button');if(!t&&e.target!==d)return;d.style.display='none';if(t&&+t.dataset.v===r)open()}}})();
