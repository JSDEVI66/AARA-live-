/* Aara Live (Dec 20, Pip v19): real turn-around frames instead of a flat card spin, zoom on the squirrel, halo glow.
   - spinon: Aara and the friend turn with 6 real pose frames (front, 3/4, side, back, side, 3/4). Frames missing = old spin.
   - sqzoom: scene zooms on the squirrel for 2 s. halo: Aara's halo glows. */
(function(){
const N=6;
function frameUrls(who){
 if(who==='aara'){const g=(typeof artG!=='undefined'&&artG)||'girl';return Array.from({length:N},(_,i)=>`art/aara/${g}-turn${i+1}.webp`)}
 const m=$('#mayil');const first=m&&m.querySelector('image.fpose');const nt=first&&/-nt\.webp/.test(first.getAttribute('href')||'');
 const k=((typeof SK!=='undefined'&&SK.name)||'Pip').toLowerCase();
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
STAGE_ACTS.spinon=async function(only){if(only==='pip'){startTurn('#mayil','friend');return}startTurn('#aara','aara');startTurn('#mayil','friend');return _on()};
STAGE_ACTS.spinoff=async function(){stopTurn('#aara');stopTurn('#mayil');return _off()};
STAGE_ACTS.sqzoom=async function(){const sc=$('#scene');if(!sc)return;sc.style.transformOrigin='50% 33%';
 const a=sc.animate([{transform:'scale(1)'},{transform:'scale(1.8)',offset:.25},{transform:'scale(1.8)',offset:.8},{transform:'scale(1)'}],{duration:2600,easing:'ease-in-out'});try{await a.finished}catch(e){}};
STAGE_ACTS.halo=async function(){const a=$('#aara');if(!a)return;a.classList.add('burst');setTimeout(()=>a.classList.remove('burst'),1100)};
})();
