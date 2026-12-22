/* Aara Live (Dec 22): storybook shots. Close-up CUTS instead of props over the characters.
   - cam <sq>: instant camera close-up on part of the meadow (characters outside the shot stay out). camoff cuts back.
   - shotpatch / shotgate: insert shot = soft scrim, characters hidden, the prop big in the middle. shotoff cuts back.
   - lily pads: three CUTS (no sliding hops). */
(()=>{
const slp=ms=>new Promise(r=>setTimeout(r,ms));
const Q=s=>document.querySelector(s);
const CAMS={sq:{o:'45% 27%',z:1.9}};
const camEls=()=>['#scene','#aara','#mayil','#board','.ov21'].flatMap(s=>Array.from(document.querySelectorAll(s)));
const A={};
A.cam=async function(k){const c=CAMS[k||'sq'];if(!c)return;hideChars(true);camEls().forEach(e=>{e.style.transformOrigin=c.o;e.dataset.t22=e.style.transform||'';e.style.transform=(e.style.transform||'')+` scale(${c.z})`});await slp(250)};
A.camoff=async function(){hideChars(false);camEls().forEach(e=>{if(e.dataset.t22!==undefined){e.style.transform=e.dataset.t22;delete e.dataset.t22}});await slp(150)};
function hideChars(on){['#aara','#mayil'].forEach(s=>{const e=Q(s);if(e)e.style.visibility=on?'hidden':''})}
function capTop(on){const c=Q('#cap');if(c)c.style.zIndex=on?'9':''}
function scrim(){capTop(true);const d=document.createElement('div');d.id='scrim22';d.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:3;background:rgba(255,255,255,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)';Q('#stage').appendChild(d);d.animate([{opacity:0},{opacity:1}],{duration:200,fill:'forwards'})}
A.shotpatch=async function(){hideChars(true);scrim();const d=document.createElement('div');d.id='patch22';d.className='ov21';d.style.cssText='position:absolute;z-index:6;left:50%;top:50%;width:58%;transform:translate(-50%,-50%);pointer-events:none';d.innerHTML='<img src="art/props/carrot-patch.webp" style="width:100%;display:block;filter:drop-shadow(0 8px 10px #0005)">';Q('#stage').appendChild(d);d.animate([{opacity:0},{opacity:1}],{duration:250,fill:'forwards'});if(typeof sfx==='function')sfx('pop');await slp(400)};
A.shotgate=async function(){hideChars(true);scrim();const b=Q('#board');if(b){b.style.top='8%';b.style.height='64%';b.style.width='64%';b.style.zIndex=7}await slp(300)};
A.shotoff=async function(){capTop(false);['#scrim22','#patch22'].forEach(s=>{const e=Q(s);if(e)e.remove()});const b=Q('#board');if(b){b.style.top='';b.style.height='';b.style.width='';b.style.zIndex=''}hideChars(false);await slp(250)};
/* lily pads as three cuts */
A.lilyon=async function(){const a=Q('#aara'),m=Q('#mayil');if(!a||!m)return;const s=Q('#stage').getBoundingClientRect();
 const pad=x=>`<svg viewBox="0 0 120 60" style="position:absolute;left:${x}%;bottom:20%;width:12%"><ellipse cx="60" cy="38" rx="52" ry="18" fill="#2e9d4b" stroke="#1b6b34" stroke-width="3"/><path d="M60 38 L104 28" stroke="#1b6b34" stroke-width="4"/><circle cx="40" cy="30" r="8" fill="#ff8fb3"/></svg>`;
 const d=document.createElement('div');d.id='lily21';d.className='ov21';d.style.cssText='position:absolute;z-index:6;left:0;top:0;width:100%;height:100%;pointer-events:none';d.innerHTML=pad(34)+pad(48)+pad(62);Q('#stage').appendChild(d);
 const W=s.width*.12;A._l={d,a,m,W};await slp(600);
 for(let k=0;k<3;k++){const x=W*(k+1)+'px';a.style.translate=x+' -6%';m.style.translate=x+' -6%';if(typeof sfx==='function')sfx('pop');await slp(1100)}};
A.lilyoff=async function(){const l=A._l;if(!l)return;l.d.remove();[l.a,l.m].forEach(e=>{e.style.translate=''});A._l=null};
Object.assign(STAGE_ACTS,A);
})();
