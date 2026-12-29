/* Aara Live: the scene reacts to the child's choice of how to cross the water (boat appears and sails, stones pop up, and so on),
   and the friend's sing-along. PLACEHOLDER art (SVG). */
'use strict';
const PR=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const PROPS={
 stones:PR(5,i=>`<ellipse class="pp" style="animation-delay:${i*.6}s" cx="${480+i*160}" cy="${790-(i%2)*14}" rx="58" ry="20" fill="#9e9e9e" stroke="#616161" stroke-width="4"/>`),
 boat:`<g class="pmove"><g transform="translate(800 770) scale(1.6) translate(-800 -770)"><path d="M640 740 H960 L910 800 H690Z" fill="#c0392b" stroke="#7b241c" stroke-width="5"/><path d="M800 590 V740" stroke="#6b4226" stroke-width="9"/><path d="M806 600 L900 720 H806Z" fill="#fff8ec"/><g class="poar" style="transform-origin:700px 745px"><path d="M700 745 L590 830" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/><ellipse cx="582" cy="840" rx="16" ry="30" transform="rotate(35 582 840)" fill="#8d6e63"/></g><g class="poar" style="transform-origin:900px 745px"><path d="M900 745 L790 830" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/><ellipse cx="782" cy="840" rx="16" ry="30" transform="rotate(35 782 840)" fill="#8d6e63"/></g></g></g>`,
 lily:PR(5,i=>`<g class="pp" style="animation-delay:${i*.6}s"><path d="M${480+i*160} ${790-(i%2)*14} m-55 0 a55 18 0 1 0 110 0 a55 18 0 1 0 -110 0Z" fill="#43a047"/><circle cx="${500+i*160}" cy="${780-(i%2)*14}" r="9" fill="#f49ac1"/></g>`),
 glider:`<g class="pfly"><path d="M640 420 Q800 340 960 420 Q800 395 640 420Z" fill="#2ec4b6" stroke="#0a6466" stroke-width="4"/><path d="M800 398 V450" stroke="#0a6466" stroke-width="5"/></g>`,
 vine:`<g class="pswing"><path d="M800 0 Q790 300 800 560" stroke="#2e7d32" stroke-width="12" fill="none"/>${PR(6,i=>`<ellipse cx="${790+(i%2)*22}" cy="${80+i*80}" rx="18" ry="8" fill="#43a047"/>`)}</g>`,
 raft:`<g class="pmove">${PR(5,i=>`<rect x="650" y="${742+i*12}" width="300" height="12" rx="6" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/>`)}<g class="poar" style="transform-origin:720px 745px"><path d="M720 745 L610 830" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/><ellipse cx="602" cy="840" rx="16" ry="30" transform="rotate(35 602 840)" fill="#8d6e63"/></g></g>`,
 ride:PR(4,i=>`<ellipse class="pring" style="animation-delay:${i*.7}s" cx="${560+i*170}" cy="790" rx="70" ry="18" fill="none" stroke="#fff" stroke-width="5"/>`),
 bridge:`<path class="pdraw" d="M400 800 Q800 560 1200 800" stroke="#8fa6bf" stroke-width="40" fill="none" stroke-linecap="round"/>`,
 slide:PR(5,i=>`<path class="pdraw" style="animation-delay:${i*.15}s" d="M${380+i*20} 300 Q${700+i*20} 820 ${1220+i*20} 800" stroke="${['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5'][i]}" stroke-width="20" fill="none"/>`),
 cloudhop:PR(4,i=>`<g class="pp" style="animation-delay:${i*.6}s" fill="#fff"><ellipse cx="${520+i*190}" cy="${780-i*40}" rx="70" ry="26"/><ellipse cx="${495+i*190}" cy="${765-i*40}" rx="32" ry="24"/><ellipse cx="${545+i*190}" cy="${762-i*40}" rx="36" ry="26"/></g>`)
};
const STEPPY={stones:[5,480,160,790,14,0],lily:[5,480,160,790,14,0],cloudhop:[4,520,190,780,0,40]};
function numsFor(id){const c=STEPPY[id];if(!c)return '';const[n,x0,dx,y0,zig,up]=c;
 return PR(n,i=>`<text class="pp pnum" style="animation-delay:${i*.6}s" x="${x0+i*dx}" y="${y0-(i%2)*zig-i*up-40}" text-anchor="middle" font-size="64" font-weight="800" fill="#fff" stroke="#2b2350" stroke-width="6" paint-order="stroke">${i+1}</text>`)}
const XMOVE={stones:'xhop',lily:'xhop',cloudhop:'xhop',ride:'xbounce',bridge:'xtip',boat:'xglide',raft:'xglide',glider:'xfly',vine:'xswing',slide:'xslide'};
// the friends cross: stepping props pop in one by one with a number (1, 2, 3...), then Aara and the friend hop / sail / swing across and come back in on the far side
async function crossAnim(id){const st=$('#stage');if(!st)return;
 const c=STEPPY[id];if(c){for(let i=0;i<c[0];i++){setTimeout(()=>sfx('pop'),i*600)}await sleep(c[0]*600+200)}
 else await sleep(id==='bridge'||id==='slide'?1600:300);
 const k=XMOVE[id]||'xhop';st.classList.add(k);await sleep(5200);st.classList.remove(k);
 st.classList.add('xback');await sleep(1300);st.classList.remove('xback');const pg=$('#propg');if(pg)pg.remove()}
function showProp(id){const p=$('#pond');if(!p)return;const old=$('#propg');if(old)old.parentNode.removeChild(old);
 if(!PROPS[id])return;p.insertAdjacentHTML('beforeend',`<g id="propg">${PROPS[id]}${numsFor(id)}</g>`)}
// choose() runs the chosen option's steps; show the matching prop first
const _choose=choose;
choose=async function(c,node){
 if(c.key==='cross'){const _rs=runSteps;runSteps=async function(steps,n){runSteps=_rs;const o=c.opts.find(x=>x.then===steps);if(!o)return _rs(steps,n);showProp(o.id);const r=await Promise.all([_rs(steps,n),crossAnim(o.id)]);return r[0]}}
 return _choose(c,node);
};
/* sing-along: the friend sings a line over a little tune, then it is the child's turn */
const SONGS={
 bunny:["Hop, hop, little bunny, hop!","Carrots in the garden, munch them for lunch!","Wiggle your nose and wiggle your toes,","Hop, hop, hop, and away she goes!"],
 pip:["Feathers blue and feathers green,","the brightest tail you've ever seen!","Spread it wide and turn around,","Pip is dancing round and round!"],
 ziggy:["Swing, swing, swing on the vine,","one banana, two, that's fine!","Scratch your head and stomp your feet,","monkey, monkey, feel the beat!"],
 jumbo:["Stomp, stomp, here comes Jumbo,","big feet stomping, nice and slow!","Lift your arm trunk way up high,","trumpet loud and wave goodbye!"],
 luna:["Sparkle, sparkle, stars so bright,","Luna paints the sky at night.","Close your eyes and make a wish,","sparkle, sparkle, that's my wish!"]
};
function phrase(i){try{
 actx=actx||new (window.AudioContext||window.webkitAudioContext)();
 const k=Object.keys(SIDE).find(x=>SIDE[x]===SK)||'pip',M=MUSIC[k]||MUSIC.pip,A=actx,b=60/M.bpm/2,t0=A.currentTime+.05;
 const notes=M.mel.slice((i%2)*8,(i%2)*8+8);
 notes.forEach((n,j)=>{if(!n)return;const o=A.createOscillator(),g=A.createGain();o.type=k==='luna'?'sine':'triangle';o.frequency.value=440*Math.pow(2,(M.root+n-69)/12);
  g.gain.setValueAtTime(.0001,t0+j*b);g.gain.exponentialRampToValueAtTime(.18,t0+j*b+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+j*b+b*.95);o.connect(g).connect(A.destination);o.start(t0+j*b);o.stop(t0+j*b+b)});
 return 8*b*1000}catch(e){return 2500}}
async function sing(o){
 const k=Object.keys(SIDE).find(x=>SIDE[x]===SK)||'pip',lines=(o&&o.lines)||SONGS[k]||SONGS.pip;
 await say('a',(o&&o.intro)||`Sing-along time! ${SK.name} sings a line, then you sing it back. Ready?`);
 const m=$('#move');
 for(let i=0;i<lines.length;i++){await gate();
  phrase(i);await say('m',lines[i]);
  m.style.display='block';m.innerHTML=`Your turn!<small>♪ ${esc(lines[i])} ♪</small>`;$('#aara').classList.add('moving');
  await sleep(Math.max(2600,phrase(i)));m.style.display='none';$('#aara').classList.remove('moving');
 }
 burst();sfx('chime');await say('a',"{praise} What a beautiful singer you are!");
}
const _runSteps=runSteps;
runSteps=async function(steps,node){
 for(const s of steps){if(s[0]==='sing'){await gate();await sing(s[1]);}else await _runSteps([s],node)}
};
