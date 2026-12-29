/* Aara Live (Dec 20, Pip v19): real turn-around frames instead of a flat card spin, zoom on the squirrel, halo glow.
   - spinon: Aara and the friend turn with 6 real pose frames (front, 3/4, side, back, side, 3/4). Frames missing = old spin.
   - sqzoom: scene zooms on the squirrel for 2 s. halo: Aara's halo glows. */
(function(){
const N=6;
function frameUrls(who){
 if(who==='aara'){const g=(typeof artG!=='undefined'&&artG)||'girl';return Array.from({length:N},(_,i)=>`art/aara/${g}-turn${i+1}.webp`)}
 const m=$('#mayil');const first=m&&m.querySelector('image.fpose');const k=((typeof SK!=='undefined'&&SK.name)||'Pip').toLowerCase();
 const nt=first&&/-nt\.webp/.test(first.getAttribute('href')||'')&&!(k==='pip'&&typeof feathers!=='undefined'&&feathers>0); /* v37: once feathers are back on his tail the turn pictures keep the tail */
 return Array.from({length:N},(_,i)=>`art/friends/${k}-turn${i+1}${nt?'-nt':''}.webp`)}
const timers=new Map();
function startTurn(sel,who){const el=$(sel);if(!el||timers.has(sel))return false;
 const base=el.querySelector('image.pose.on,image.fpose.on')||el.querySelector('image.pose,image.fpose');if(!base)return false;
 const urls=frameUrls(who);const imgs=[];let ok=0;
 urls.forEach(u=>{const im=document.createElementNS('http://www.w3.org/2000/svg','image');['x','y','width','height'].forEach(a=>im.setAttribute(a,base.getAttribute(a)));im.setAttribute('href',u);im.setAttribute('class','tframe');im.style.display='none';el.appendChild(im);imgs.push(im);const t=new Image();t.onload=()=>ok++;t.src=u});
 el.classList.add('tframes');let i=0;const show=()=>{imgs.forEach((m,j)=>m.style.display=j===i%N?'':'none');i++};
 show();const iv=setInterval(show,150);timers.set(sel,{iv,imgs,el});return true}
function stopTurn(sel){const t=timers.get(sel);if(!t)return;clearInterval(t.iv);t.imgs.forEach(m=>m.remove());t.el.classList.remove('tframes');timers.delete(sel)}
const _on=STAGE_ACTS.spinon,_off=STAGE_ACTS.spinoff;
/* v75: a held pose picture (e.g. Pip's proud full-tail pose) must not show behind the turn frames */
const hideHeld=on=>['#aara','#mayil'].forEach(q=>{const e=$(q);if(e)e.querySelectorAll('image.p22').forEach(i=>i.style.display=on?'none':'')});
STAGE_ACTS.spinon=async function(only){hideHeld(true);if(only==='pip'){startTurn('#mayil','friend');return}startTurn('#aara','aara');startTurn('#mayil','friend');return _on()};
STAGE_ACTS.spinoff=async function(){stopTurn('#aara');stopTurn('#mayil');hideHeld(false);return _off()};
STAGE_ACTS.sqzoom=async function(){const sc=$('#scene');if(!sc)return;sc.style.transformOrigin='50% 33%';
 const a=sc.animate([{transform:'scale(1)'},{transform:'scale(1.8)',offset:.25},{transform:'scale(1.8)',offset:.8},{transform:'scale(1)'}],{duration:2600,easing:'ease-in-out'});try{await a.finished}catch(e){}};
STAGE_ACTS.halo=async function(){const a=$('#aara');if(!a)return;a.classList.add('burst');setTimeout(()=>a.classList.remove('burst'),1100)};
/* stars twinkle around Aara's halo (when she says it is super bright) */
STAGE_ACTS.halostars=async function(){const a=$('#aara');if(!a)return;a.classList.add('burst');setTimeout(()=>a.classList.remove('burst'),1100);
 try{const st=$('#stage'),sr=st.getBoundingClientRect(),r=a.getBoundingClientRect(),cx=r.left-sr.left+r.width*.47,cy=r.top-sr.top+r.height*.085,R=Math.max(34,r.width*.32);
  const box=document.createElement('div');box.className='halo22';box.style.cssText='position:absolute;inset:0;z-index:5;pointer-events:none';st.appendChild(box);
  const fs0=sr.width*.03;for(let i=0;i<12;i++){const g=document.createElement('div');const an=Math.PI*(1+i/11);g.textContent='\u2605';
   g.style.cssText=`position:absolute;left:${cx+Math.cos(an)*R*1.7-fs0/2}px;top:${cy+Math.sin(an)*R*.95-fs0*.9}px;font-size:${Math.round(fs0*(1+(i%3)*.45))}px;color:#ffd257;text-shadow:0 0 8px #fff,0 0 14px #ffd257;opacity:0`;
   box.appendChild(g);g.animate([{opacity:0,transform:'scale(.2) rotate(0deg)'},{opacity:1,transform:'scale(1.2) rotate(90deg)',offset:.35},{opacity:.2,transform:'scale(.8) rotate(180deg)',offset:.7},{opacity:1,transform:'scale(1.2) rotate(270deg)'},{opacity:0,transform:'scale(.3) rotate(360deg)'}],{duration:3200,delay:i*90,fill:'forwards'})}
  setTimeout(()=>box.remove(),5000)}catch(e){}};
})();
