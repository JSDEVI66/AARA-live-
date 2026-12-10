/* Aara Live: during every move break, the friend (and any Number Town folks on the board) SHOWS the move so kids can copy it:
   clap, march, jump, stretch, spin, wave, drive, flap, stomp, wiggle... A simple prop (clapping hands, steering wheel, waving hand)
   appears by the friend when the move needs hands. PLACEHOLDER animation until per-move art frames arrive. */
'use strict';
const ACTS=[['clap',/clap|applause|thank you/i],['drive',/drive|steer|wheel|row|paddle|vroom/i],['march',/march|walk|step|robot/i],
 ['stomp',/stomp|boom/i],['jump',/jump|hop|bounce|ride|gallop/i],['stretch',/stretch|tall|reach|lift|climb|brave|strong|muscle|salute/i],
 ['spin',/spin|twirl|turn around|transform/i],['wave',/wave|hello|high five|bye|hi /i],['flap',/flap|wing|glide|fly|arms out|swing|zip/i],
 ['wiggle',/wiggle|shake|tickle|sniff|peekaboo|pat/i],['freeze',/freeze|statue|still|shh|wish|close your eyes|lie down/i],['count',/finger|five|ten|twenty|\d+!/i]];
const actOf=(...t)=>{const s=t.filter(Boolean).join(' ');for(const [k,re] of ACTS)if(re.test(s))return k;return 'bounce'};
const DEMO={
 clap:`<svg viewBox="0 0 120 80"><g class="dh1"><path d="M58 70 Q30 66 28 40 Q27 20 40 16 Q44 4 54 12 Q58 6 62 16 L62 70Z" fill="#ffd8b5" stroke="#a0522d" stroke-width="3"/></g><g class="dh2"><path d="M62 70 Q90 66 92 40 Q93 20 80 16 Q76 4 66 12 Q62 6 58 16 L58 70Z" fill="#ffcfa8" stroke="#a0522d" stroke-width="3"/></g><g class="dstar" fill="#ffd257"><path d="M60 0 l3 8 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1Z"/></g></svg>`,
 drive:`<svg viewBox="0 0 80 80"><g class="dwheel"><circle cx="40" cy="40" r="32" fill="none" stroke="#37474f" stroke-width="8"/><circle cx="40" cy="40" r="7" fill="#37474f"/><path d="M40 33 V10 M34 44 L14 56 M46 44 L66 56" stroke="#37474f" stroke-width="6" stroke-linecap="round"/></g></svg>`,
 wave:`<svg viewBox="0 0 60 80"><g class="dwave" style="transform-origin:30px 74px"><path d="M22 76 Q10 50 12 30 Q12 22 18 24 L20 40 L20 12 Q22 6 27 8 L28 34 L30 6 Q33 0 37 6 L36 34 L40 10 Q44 6 46 12 L43 40 Q50 30 54 34 Q50 52 40 76Z" fill="#ffd8b5" stroke="#a0522d" stroke-width="3"/></g></svg>`
};
function setDemo(act){const st=$('#stage');if(!st)return;st.dataset.act=act||'';let d=$('#demo');
 if(!d){d=document.createElement('div');d.id='demo';st.appendChild(d)}
 d.innerHTML=act&&DEMO[act]?DEMO[act]:'';d.className=act?'on '+act:'';placeDemo()}
function placeDemo(){const d=$('#demo'),m=$('#mayil'),st=$('#stage');if(!d||!m||!d.innerHTML)return;const r=m.getBoundingClientRect(),s=st.getBoundingClientRect();
 const wv=d.classList.contains('wave'),w=Math.max(60,r.width*(wv?.28:.4));d.style.width=w+'px';d.style.left=(r.left-s.left+(wv?-w*.2:r.width*.5-w/2))+'px';d.style.top=(r.top-s.top+r.height*(wv?.12:.58))+'px'}
setInterval(placeDemo,250);
const _moveBreak10=moveBreak;
moveBreak=async function(big,small,secs,line){const act=actOf(big,small);
 const st=$('#stage');try{setDemo(act);st&&st.classList.add('demoing');return await _moveBreak10(big,small,secs,line)}finally{setDemo('');st&&st.classList.remove('demoing')}};
delete DEMO.wave; // floating hand looked unattached (user): the friend and the numbers wave with their own bodies instead
delete DEMO.drive; // a floating wheel by the friend looked odd (user): Eight steers in the ambulance, the friend sways
