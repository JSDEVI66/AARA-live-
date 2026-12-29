/* Aara Live: little acted moments, so the picture matches the words.
   Episode step ["act", name]:
     bump      friend runs into the tree: bonk, tree shakes, leaves fall, friend wobbles back
     squirrel  a squirrel with a feather hat pops up in the tree      (sqbow: bows, feather drops; sqout: leaves)
     headfeather  a feather appears on Aara's head, next to her halo   (nohead: it pops off)
   Classic script, loaded after ladder.js; wraps runSteps like games7.js. */
'use strict';
const FEATHER_SVG=(w,c)=>`<g><image href="art/friends/feather${c?'-'+c:''}.webp" x="${-w*0.28}" y="${-w}" width="${w*0.56}" height="${w}" preserveAspectRatio="xMidYMax meet"/></g>`;
const SVGNS='http://www.w3.org/2000/svg';
function sceneG(id,html){const sc=$('#scene');let g=sc.querySelector('#'+id);if(g)g.remove();g=document.createElementNS(SVGNS,'g');g.id=id;g.innerHTML=html;sc.appendChild(g);return g}
function leaves(n){const cols=['#9be07a','#ffd54f','#ff8a65','#6cc785'];
 for(let i=0;i<n;i++){const x=600+Math.random()*420,y=200+Math.random()*160,c=cols[i%4];
  const g=sceneG('leaf'+i,`<g transform="translate(${x} ${y})"><path d="M0 0 Q18 -18 36 0 Q18 18 0 0Z" fill="${c}" stroke="#14472b" stroke-width="1.5"/></g>`);
  const dx=(Math.random()-.5)*160,dur=1800+Math.random()*1400,rot=(Math.random()-.5)*720;
  g.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:`translate(${dx*.5}px,${200}px) rotate(${rot*.5}deg)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${420}px) rotate(${rot}deg)`,opacity:0}],{duration:dur,delay:i*60,easing:'ease-in',fill:'forwards'}).onfinish=()=>g.remove()}}
function shakeTree(){const t=$('#tree');if(!t)return;t.style.transformBox='fill-box';t.style.transformOrigin='50% 100%';
 t.animate([{transform:'rotate(0deg)'},{transform:'rotate(-2.2deg)'},{transform:'rotate(1.8deg)'},{transform:'rotate(-1.2deg)'},{transform:'rotate(.6deg)'},{transform:'rotate(0deg)'}],{duration:900,easing:'ease-out'})}
async function actBump(){
 const m=$('#mayil'),r=m.getBoundingClientRect(),W=innerWidth,dx=-(r.left+r.width*.45-W*.54);
 m.animate([{translate:'0 0'},{translate:`${dx*.15}px -4%`,offset:.25},{translate:`${dx}px 0`}],{duration:650,easing:'ease-in',fill:'forwards'});
 await sleep(650);sfx('bonk');shakeTree();leaves(22);
 const stars=document.createElement('div');stars.className='dizzy';stars.textContent='★ ★ ★';const r2=m.getBoundingClientRect();
 stars.style.left=(r2.left+r2.width*.5)+'px';stars.style.top=(r2.top+r2.height*.02)+'px';$('#stage').appendChild(stars);setTimeout(()=>stars.remove(),2600);
 m.animate([{translate:`${dx}px 0`,rotate:'0deg'},{translate:`${dx*.82}px -3%`,rotate:'14deg',offset:.3},{translate:`${dx*.4}px 0`,rotate:'-10deg',offset:.6},{translate:'0 0',rotate:'6deg',offset:.85},{translate:'0 0',rotate:'0deg'}],{duration:1500,easing:'ease-out',fill:'forwards'});
 await sleep(700)}
const SQUIRREL=`<g class="sqb">
 <path d="M-14 -20 C-70 -20 -84 -80 -54 -112 C-34 -134 -8 -122 -16 -100 C-24 -80 -48 -84 -40 -60 C-34 -40 -14 -42 -10 -30Z" fill="#b85a22" stroke="#5a2a0c" stroke-width="3"/>
 <path d="M-22 -32 C-56 -34 -66 -76 -48 -100 C-38 -112 -24 -108 -28 -98 C-36 -82 -56 -80 -46 -58 C-40 -46 -26 -44 -22 -38Z" fill="#e08a45"/>
 <ellipse cx="2" cy="-36" rx="24" ry="32" fill="#d9792f" stroke="#5a2a0c" stroke-width="3"/>
 <ellipse cx="7" cy="-30" rx="13" ry="21" fill="#f6d2a8"/>
 <ellipse cx="-10" cy="-4" rx="12" ry="6" fill="#b85a22" stroke="#5a2a0c" stroke-width="2.5"/><ellipse cx="14" cy="-4" rx="12" ry="6" fill="#b85a22" stroke="#5a2a0c" stroke-width="2.5"/>
 <g class="sqh"><path d="M-4 -96 L-2 -116 L10 -100Z M18 -98 L26 -116 L30 -94Z" fill="#b85a22" stroke="#5a2a0c" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="12" cy="-80" r="22" fill="#d9792f" stroke="#5a2a0c" stroke-width="3"/>
  <ellipse cx="22" cy="-72" rx="12" ry="9" fill="#f6d2a8"/>
  <circle cx="8" cy="-84" r="5.5" fill="#1b1450"/><circle cx="24" cy="-84" r="5.5" fill="#1b1450"/><circle cx="10" cy="-86" r="2" fill="#fff"/><circle cx="26" cy="-86" r="2" fill="#fff"/>
  <ellipse cx="26" cy="-74" rx="4" ry="3" fill="#5a2a0c"/><path d="M20 -68 Q24 -64 28 -68" stroke="#5a2a0c" stroke-width="2" fill="none"/>
  <circle cx="0" cy="-72" r="4" fill="#f48fb1" opacity=".7"/><circle cx="34" cy="-72" r="4" fill="#f48fb1" opacity=".7"/>
  <g class="sqf" transform="translate(14 -100) rotate(18)">${FEATHER_SVG(58)}</g></g>
 <path d="M12 -44 Q22 -46 26 -38 M0 -44 Q-8 -40 -2 -34" stroke="#5a2a0c" stroke-width="5" stroke-linecap="round" fill="none"/>
</g>`;
async function actSquirrel(){
 const g=sceneG('squirrel',`<g class="sqb"><image class="sqw" href="art/friends/squirrel-feather.webp" x="777" y="125" width="112" height="150" style="filter:drop-shadow(0 0 7px rgba(255,255,255,.85))" preserveAspectRatio="xMidYMax meet"/><image class="sqo" href="art/friends/squirrel.webp" x="777" y="125" width="112" height="150" preserveAspectRatio="xMidYMax meet" style="display:none;filter:drop-shadow(0 0 7px rgba(255,255,255,.85))"/><image class="sqk" href="art/friends/squirrel-wink.webp" x="753" y="125" width="160" height="150" preserveAspectRatio="xMidYMax meet" style="display:none;filter:drop-shadow(0 0 7px rgba(255,255,255,.85))"/></g>`);
 const b=g.querySelector('.sqb');b.style.transformBox='fill-box';b.style.transformOrigin='50% 100%';
 b.animate([{transform:'translateY(40px) scale(.2)',opacity:0},{transform:'translateY(-8px) scale(1.06)',opacity:1,offset:.7},{transform:'translateY(0) scale(1)',opacity:1}],{duration:700,easing:'ease-out'});
 sfx('pop');await sleep(700)}
async function actSqWink(){
 const g=$('#squirrel');if(!g)return;const b=g.querySelector('.sqb');
 g.querySelector('.sqw').style.display='none';g.querySelector('.sqk').style.display='';
 b.animate([{transform:'rotate(0deg)'},{transform:'rotate(-5deg)',offset:.3},{transform:'rotate(3deg)',offset:.6},{transform:'rotate(0deg)'}],{duration:1200,easing:'ease-in-out'});
 sfx('pop');await sleep(1200)}
async function actSqBow(){
 const g=$('#squirrel');if(!g)return;const b=g.querySelector('.sqb'),k=g.querySelector('.sqk'),wk=k&&k.style.display!=='none',f=wk?k:g.querySelector('.sqw');
 const X0=wk?844:843,Y0=wk?368:285;
 b.animate([{transform:'rotate(0deg)'},{transform:'rotate(28deg)',offset:.4},{transform:'rotate(28deg)',offset:.6},{transform:'rotate(0deg)'}],{duration:1600,easing:'ease-in-out'});
 await sleep(700);
 if(f){const fg=sceneG('sqfall',`<g transform="translate(${X0} ${Y0})"><g transform="scale(1.1)">${FEATHER_SVG(58)}</g></g>`);f.style.display='none';const o=g.querySelector('.sqo');if(o)o.style.display='';
  const m=$('#mayil').getBoundingClientRect(),sc=$('#scene').getBoundingClientRect(),k=1600/sc.width;
  const tx=(m.left+m.width*.5-sc.left)*k-X0,ty=Math.min(860,(m.top+m.height*.5-sc.top)*k)-Y0;
  fg.firstChild.animate([{transform:`translate(${X0}px,${Y0}px) rotate(0deg)`},{transform:`translate(${X0+tx*.3}px,${Y0+ty*.3}px) rotate(70deg)`,offset:.3},{transform:`translate(${X0+tx*.6}px,${Y0+ty*.6}px) rotate(-40deg)`,offset:.65},{transform:`translate(${X0+tx}px,${Y0+ty}px) rotate(20deg)`,opacity:.2}],{duration:1900,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>fg.remove();
  fg.firstChild.removeAttribute('transform')}}
async function actSqOut(){const g=$('#squirrel');if(!g)return;const b=g.querySelector('.sqb');
 b.animate([{transform:'translateY(0) scale(1)',opacity:1},{transform:'translateY(-30px) scale(1)',opacity:1,offset:.3},{transform:'translateY(30px) scale(.2)',opacity:0}],{duration:700,fill:'forwards'}).onfinish=()=>g.remove()}
function actHeadFeather(){const a=$('#aara');let h=a.querySelector('#hfeather');if(h)h.remove();
 h=document.createElementNS(SVGNS,'g');h.id='hfeather';h.innerHTML=`<g transform="translate(132 86) rotate(30) scale(.8)">${FEATHER_SVG(64,(typeof window!=='undefined'&&window.__mixcol)||'green')}</g>`;a.appendChild(h);
 h.animate([{opacity:0,transform:'translateY(-30px)'},{opacity:1,transform:'translateY(0)'}],{duration:500,easing:'ease-out'});
 h.animate([{transform:'rotate(0deg)'},{transform:'rotate(4deg)'},{transform:'rotate(-3deg)'},{transform:'rotate(0deg)'}],{duration:1400,delay:500,iterations:3});
 h.style.transformBox='fill-box';h.style.transformOrigin='50% 100%'}

async function actPatHead(){const a=$('#aara');if(!a)return;
 const h=a.querySelector('#hfeather');
 for(let i=0;i<3;i++){if(typeof setPose==='function')setPose('wave');
  a.animate([{transform:'translateY(0)'},{transform:'translateY(2.5%)'},{transform:'translateY(0)'}],{duration:420,easing:'ease-in-out'});
  if(h)h.animate([{transform:'rotate(0deg)'},{transform:'rotate(9deg)'},{transform:'rotate(-6deg)'},{transform:'rotate(0deg)'}],{duration:420});
  sfx('pop');await sleep(480);if(typeof setPose==='function')setPose('think');await sleep(160)}
 if(typeof setPose==='function')setPose('happy')}
async function actHeadToPip(){const a=$('#aara'),h=a&&a.querySelector('#hfeather');if(!h)return;
 const hb=h.getBoundingClientRect(),m=$('#mayil').getBoundingClientRect(),sc=$('#scene').getBoundingClientRect(),k=1600/sc.width;
 const x0=(hb.left+hb.width/2-sc.left)*k,y0=(hb.top+hb.height/2-sc.top)*k,x1=(m.left+m.width*.5-sc.left)*k,y1=(m.top+m.height*.3-sc.top)*k;
 h.remove();
 const fg=sceneG('hfly',`<g class="hf" transform="translate(0 0)"><g transform="scale(1.8)">${FEATHER_SVG(58,(typeof window!=='undefined'&&window.__mixcol)||'green')}</g></g>`);
 const g=fg.firstChild;
 await new Promise(r=>{g.animate([{transform:`translate(${x0}px,${y0}px) rotate(30deg)`},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-90}px) rotate(-20deg)`,offset:.5},{transform:`translate(${x1}px,${y1}px) rotate(10deg)`}],{duration:1300,easing:'ease-in-out',fill:'forwards'}).onfinish=r});
 sfx('pop');fg.remove();if(typeof setFPose==='function')setFPose('cheer')}
async function actTitle(){const st=$('#stage');if(!st)return;let t=document.getElementById('titleBanner');if(t)t.remove();
 t=document.createElement('div');t.id='titleBanner';t.textContent=(typeof EPD!=="undefined"&&EPD.title)||"Pip and the Missing Feathers";st.appendChild(t);
 t.animate([{opacity:0,transform:'translate(-50%,-14px)'},{opacity:1,transform:'translate(-50%,0)',offset:.2},{opacity:1,transform:'translate(-50%,0)',offset:.85},{opacity:0,transform:'translate(-50%,-8px)'}],{duration:2600,fill:'forwards'}).onfinish=()=>t.remove()}
function actNoHead(){const h=$('#aara #hfeather');if(!h)return;
 h.animate([{opacity:1,transform:'translate(0,0) rotate(0deg)'},{opacity:0,transform:'translate(40px,-60px) rotate(90deg)'}],{duration:600,fill:'forwards'}).onfinish=()=>h.remove()}

/* Statue game + clapping (Pip episode): both friends hold perfectly still as statues, spin together, and clap the counted number. */
function actStatue(){['#aara','#mayil'].forEach(q=>{const e=$(q);if(e)e.classList.add('statue')});if(typeof setFPose==='function')setFPose('neutral');if(typeof setPose==='function')setPose('neutral')}
function actSpinOn(){['#aara','#mayil'].forEach(q=>{const e=$(q);if(e){e.classList.remove('statue');e.classList.add('spin')}})}
function actSpinOff(){['#aara','#mayil'].forEach(q=>{const e=$(q);if(e)e.classList.remove('spin','statue')})}
async function clapN(n){const els=['#aara','#mayil'].map(q=>$(q)).filter(Boolean);
 await sleep(150);
 for(let i=0;i<n;i++){await gate();sfx('clap');if(typeof setFPose==='function')setFPose('cheer');if(typeof setPose==='function')setPose('cheer');
  els.forEach(e=>e.animate([{transform:'translateY(0) scale(1,1)'},{transform:'translateY(-4%) scale(.96,1.05)',offset:.35},{transform:'translateY(0) scale(1.02,.98)'}],{duration:320,easing:'ease-out'}));
  await sleep(700)}}

/* Number Town park: One and Three on the swings (Uncle Four pushing), Two's scrape, the star band-aid, ice pops, clapping */
function actSwingsOn(){const e=document.getElementById('emptyswings');if(e)e.style.display='none';
 const kid=(n,x)=>`<g class="swk" style="transform-origin:${x}px 420px;transform-box:view-box"><path d="M${x-24} 420 L${x-24} 598 M${x+24} 420 L${x+24} 598" stroke="#555" stroke-width="4"/><rect x="${x-34}" y="598" width="68" height="12" rx="5" fill="#e53935" stroke="#b71c1c"/><svg x="${x-62}" y="425" width="124" height="176" viewBox="0 0 100 142">${numChar(n).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></g>`;
 const g=inScene('tree','swingkids',kid(1,780)+kid(3,930)+`<svg x="1010" y="530" width="120" height="170" viewBox="0 0 100 142">${numChar(4).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`);
 if(g){g.querySelectorAll('.swk').forEach((k,i)=>k.animate([{transform:'rotate(-12deg)'},{transform:'rotate(12deg)'}],{duration:1500,iterations:Infinity,direction:'alternate',easing:'ease-in-out',delay:i*400}))}sfx('pop')}
function actSwingsOff(){const g=document.getElementById('swingkids');if(g)g.remove();const e=document.getElementById('emptyswings');if(e)e.style.display=''}
function ntRepaint(){document.querySelectorAll('#board .ntc').forEach(el=>{const n=+el.dataset.n;el.innerHTML=numChar(n).replace('<svg','<svg style="height:100%;overflow:visible"')})}
async function actScrape(){NTHURT=1;ntRepaint();sfx('bonk')}
async function actBandaid(){NTHURT=2;ntRepaint();sfx('pop')}
async function actNurseIn(){const r=document.querySelector('#board .ntc');if(!r||document.querySelector('#board .ntc[data-n="10"]'))return;const c=r.cloneNode(true);c.dataset.n=10;c.innerHTML=numChar(10).replace('<svg','<svg style="height:100%;overflow:visible"');r.parentNode.appendChild(c);sfx('pop')}
async function actRepaint(){ntRepaint()}
function actRoadOn(){let z='';for(let i=0;i<7;i++)z+=`<rect x="${590+i*16}" y="568" width="9" height="54" fill="#fff"/>`;
 inScene('tree','roadg',`<rect x="-400" y="536" width="2000" height="26" fill="#e9dcc3"/><rect x="-400" y="562" width="2000" height="62" fill="#6b6f78"/><rect x="-400" y="624" width="2000" height="8" fill="#e9dcc3"/>`+[-300,-180,-60,60,180,300,420,860,980,1100,1220,1340].map(x=>`<rect x="${x-24}" y="591" width="48" height="6" rx="3" fill="#ffe26a"/>`).join('')+z+`<rect x="574" y="562" width="6" height="62" fill="#fff"/><rect x="706" y="562" width="6" height="62" fill="#fff"/>`);sfx('pop')}
function actRoadOff(){const g=document.getElementById('roadg');if(g)g.remove()}
async function actPopsOn(){NTPOP=1;ntRepaint();sfx('pop')}
async function actPopsOff(){NTPOP=0;ntRepaint()}
async function actClapN(n){await clapN(n||3)}
const STAGE_ACTS={title:actTitle,notail:()=>{if(typeof pipTail==='function')pipTail(false)},pathead:actPatHead,headtopip:actHeadToPip,sqwink:actSqWink,swingson:actSwingsOn,swingsoff:actSwingsOff,scrape:actScrape,bandaid:actBandaid,roadon:async()=>actRoadOn(),roadoff:async()=>actRoadOff(),repaint:actRepaint,nursein:actNurseIn,popson:actPopsOn,popsoff:actPopsOff,clapn:actClapN,statue:actStatue,spinon:actSpinOn,spinoff:actSpinOff,bump:actBump,squirrel:actSquirrel,sqbow:actSqBow,sqout:actSqOut,headfeather:actHeadFeather,nohead:actNoHead};
const _runStepsA=runSteps;
runSteps=async function(steps,node){
 for(const s of steps){
  if(s[0]==='clap'){await gate();const n=(typeof V!=='undefined'&&V.n)||3;await Promise.all([say('a',String(V.tok.numcount)+'!'),clapN(n)])}
  else if(s[0]==='act'){await gate();const f=STAGE_ACTS[s[1]];if(f)try{await f(...s.slice(2))}catch(e){}}
  else await _runStepsA([s],node);
 }
};
/* clear leftovers when a show starts or ends */
const _playA=play;
play=async function(){if(typeof NTHURT!=='undefined'){NTHURT=0;NTPOP=0}{const _a=document.getElementById('aara');if(_a)_a.classList.remove('out')}document.querySelectorAll('.actg,#maxveh,#xspark').forEach(e=>e.remove());['aara','mayil'].forEach(i=>{const e=document.getElementById(i);if(e)e.classList.remove('statue','spin')});const mm=document.getElementById('mayil');if(mm)mm.style.translate='';['squirrel','sqfall'].forEach(id=>{const g=document.getElementById(id);if(g)g.remove()});const h=document.getElementById('hfeather');if(h)h.remove();
 const m=$('#mayil');if(m)m.getAnimations().forEach(a=>{if(a.effect&&a.effect.getKeyframes().some(k=>'translate' in k))a.cancel()});
 return _playA.apply(this,arguments)};
