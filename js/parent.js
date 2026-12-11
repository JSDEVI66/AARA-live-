/* Aara Live: parent helpers. Subtitles on/off, sleep timer, smiley rating after each show,
   minutes watched today, and the "coming soon" teaser. All stays on this device (S in localStorage). */
'use strict';
/* subtitles (default on) */
const paintSubs=()=>document.body.classList.toggle('nocap',S.subs===false);
/* sleep timer: minutes since the first show this visit; at the limit Aara says goodnight after the current show */
const sleepT0=()=>+sessionStorage.getItem('aaraSleepT0')||0;
const sleepy=()=>S.sleep>0&&sleepT0()&&Date.now()-sleepT0()>=S.sleep*60000;
function sleepCard(){let d=$('#sleepy');if(!d){d=document.createElement('div');d.id='sleepy';document.body.appendChild(d)}
 d.innerHTML=`<div class="sc"><div class="moon">🌙</div><h1>Aara is getting sleepy!</h1><p>What a great time we had today. Time to rest now. See you next time, ${esc(nm())}! 💛</p><button class="ghost" id="sleepMore">Grown-ups: keep playing</button></div>`;
 d.style.display='flex';
 $('#sleepMore').onclick=()=>grownUp(()=>{sessionStorage.setItem('aaraSleepT0',Date.now());d.style.display='none'})}
$('#home').addEventListener('click',e=>{if(!e.target.closest('#epFeat button'))return;
 if(sleepy()){e.stopImmediatePropagation();sleepCard();return}
 if(!sleepT0())sessionStorage.setItem('aaraSleepT0',Date.now())},true);
/* settings: subtitles + sleep timer chips */
function paintParent(){paintSubs();
 $$('#subsPick button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.s==='on')===(S.subs!==false))));
 $$('#sleepPick button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.m===(+S.sleep||0))))}
$('#subsPick').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.subs=b.dataset.s==='on';save();paintParent()};
$('#sleepPick').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.sleep=+b.dataset.m;sessionStorage.removeItem('aaraSleepT0');save();paintParent()};
{const _ps=paintSetup;paintSetup=function(){_ps();paintParent()}}
/* after each show: smiley rating for the grown-up, then the sleep card if time is up */
{const _f=finish;finish=async function(done){const r=await _f.apply(this,arguments);
 try{const H=S.hist||[],h=H[H.length-1];
  $('#sumBody').insertAdjacentHTML('beforeend',`<div class="box rate"><b>Grown-ups: how was this show?</b><div class="row">${['😀','😐','😞'].map(s=>`<button class="ghost" data-r="${s}" aria-pressed="${h&&h.r===s}">${s}</button>`).join('')}</div><span class="small" id="rateMsg"></span></div>`);
  $('#sumBody .rate').onclick=e=>{const b=e.target.closest('[data-r]');if(!b||!h)return;h.r=b.dataset.r;save();$$('#sumBody .rate [data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#rateMsg').textContent='Thanks! You can see it in Reports.'}}catch(e){}
 if(sleepy())sleepCard();
 return r}}
/* home: minutes today + coming soon teaser */
{const _gh=goHome;goHome=function(){_gh();
 const d0=new Date();d0.setHours(0,0,0,0);const H=(S.hist||[]).filter(h=>h.d>=d0.getTime()),m=H.reduce((a,h)=>a+h.m,0);
 let t=$('#today');if(!t){t=document.createElement('p');t.id='today';t.className='small';$('#hello').after(t)}
 t.textContent=H.length?`Today: ${H.length} show${H.length>1?'s':''}, about ${m} min with Aara.${S.sleep?` Sleep timer: ${S.sleep} min.`:''}`:(S.sleep?`Sleep timer: ${S.sleep} min.`:'');
 if(!$('#soon')){$('#eps').insertAdjacentHTML('afterend',`<div class="eps"><div id="soon" class="soon"><span class="ek">${typeof numChar==='function'?numChar(6):''}</span><span class="newb">Coming soon</span><b>Postmaster Six's Mystery Letter</b><span class="who">A Number Town mystery!</span><span class="small">A letter with no name on it... who sent it? Help Postmaster Six find out!</span></div></div>`)}}}
paintParent();
