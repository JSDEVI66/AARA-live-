/* Aara Live: plant Aara and the friend on the ground. Each world puts something solid under their feet
   (stone, plank, log, picnic blanket, cloud cushion, sidewalk), with a tight contact shadow, placed under the
   real feet of the pose image every frame-ish. Hidden while they travel across the water. PLACEHOLDER art (SVG). */
'use strict';
const GROUNDS={
 meadow:{c:'#8d9a8a',s:'#5f6b5d',top:'#a5b3a1',tuft:'#5a9e3a'},
 veggie:{c:'#a1764a',s:'#6d4c2f',top:'#bf9465',tuft:'#43a047',plank:1},
 jungle:{c:'#6d5443',s:'#4a3628',top:'#7cb342',tuft:'#2e7d32'},
 party:{blanket:1},
 sky:{cloud:1},
 ntpark:{c:'#79b34a',s:'#5f9a38',top:'#8fcf5b',tuft:'#6fae3a',slab:0},
 town:{c:'#b0b4b8',s:'#7d8287',top:'#cfd3d6',tuft:'#7cb342',slab:1},
 road:{c:'#9ea4a8',s:'#6b7277',top:'#c4c9cc',tuft:'#9e9d24',slab:1}
};
function padSVG(t){const G=GROUNDS[t]||GROUNDS.meadow;
 const tufts=G.tuft?[8,22,78,92].map((x,i)=>`<path d="M${x} 30 q${i%2?-3:3} -10 ${i%2?2:-2} -16 M${x+3} 30 q2 -8 5 -12" stroke="${G.tuft}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join(''):'';
 if(G.blanket)return `<svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M4 22 L96 22 L90 38 L10 38Z" fill="#e53935"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${10+i*10.5} 22 L${12+i*9.6} 38" stroke="#fff" stroke-width="3.5"/>`).join('')}<path d="M6 28 L94 28 M8 33 L92 33" stroke="#fff" stroke-width="2.5" opacity=".9"/></svg>`;
 if(G.cloud)return `<svg viewBox="0 0 100 40" preserveAspectRatio="none"><g fill="#f3efff"><ellipse cx="50" cy="28" rx="46" ry="10"/><circle cx="26" cy="22" r="10"/><circle cx="48" cy="19" r="12"/><circle cx="72" cy="22" r="10"/></g><ellipse cx="50" cy="31" rx="44" ry="6" fill="#d9d0f5"/></svg>`;
 if(G.plank)return `<svg viewBox="0 0 100 40" preserveAspectRatio="none">${tufts}<rect x="6" y="22" width="88" height="12" rx="3" fill="${G.top}"/><rect x="6" y="30" width="88" height="6" rx="2" fill="${G.s}"/><path d="M30 22 V36 M62 22 V36" stroke="${G.s}" stroke-width="1.5"/></svg>`;
 if(G.slab)return `<svg viewBox="0 0 100 40" preserveAspectRatio="none">${tufts}<path d="M4 24 H96 L94 36 H6Z" fill="${G.s}"/><rect x="4" y="20" width="92" height="7" rx="2" fill="${G.top}"/><path d="M34 20 V27 M66 20 V27" stroke="${G.s}" stroke-width="1.5"/></svg>`;
 return `<svg viewBox="0 0 100 40" preserveAspectRatio="none">${tufts}<ellipse cx="50" cy="30" rx="46" ry="9" fill="${G.s}"/><ellipse cx="50" cy="26" rx="45" ry="8" fill="${G.c}"/><ellipse cx="44" cy="24" rx="26" ry="4" fill="${G.top}" opacity=".7"/></svg>`;
}
let groundTheme='meadow';
function setGround(t){groundTheme=t||'meadow';const st=$('#stage');if(!st)return;
 for(const id of ['padA','padB']){let p=$('#'+id);if(!p){p=document.createElement('div');p.id=id;p.className='pad';st.appendChild(p)}p.innerHTML=padSVG(groundTheme)+'<i class="contact"></i>'}}
function feetBox(el,sel){const im=[...el.querySelectorAll(sel)].find(i=>getComputedStyle(i).display!=='none');const r=(im||el).getBoundingClientRect();
 return {x:r.left+r.width*.5,w:r.width*(im?.62:.5),y:r.top+r.height*(im?.975:.96)}}
function placePads(){const st=$('#stage');if(!st||!st.offsetParent&&getComputedStyle(st).display==='none')return;if(/\b(dancing|xform)\b/.test(st.className))return;
 const travel=/\bx(hop|bounce|tip|glide|fly|swing|slide|back)\b/.test(st.className);
 [['padA','#aara','image.pose'],['padB','#mayil','image.fpose']].forEach(([id,who,sel])=>{const p=$('#'+id),el=$(who);if(!p||!el)return;
  const out=el.classList.contains('out')||travel;p.style.opacity=out?0:1;if(out)return;
  const f=feetBox(el,sel),sr=st.getBoundingClientRect(),w=Math.max(80,f.w*1.25);
  p.style.width=w+'px';p.style.height=(w*.4)+'px';p.style.left=(f.x-sr.left-w/2)+'px';p.style.top=(f.y-sr.top-w*.4*.62)+'px'});}
setInterval(placePads,120);window.addEventListener('resize',placePads);
const _applyTheme9=applyTheme;
applyTheme=function(t){_applyTheme9(t);setGround(t)};
/* theme name on the page so a world can restyle things (Number Town park: bright star tray above Pip) */
{const _a=applyTheme;applyTheme=function(t){_a(t);document.body.dataset.theme=t||''}}
