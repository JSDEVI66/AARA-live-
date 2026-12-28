/* Aara Live: little acted moments, so the picture matches the words.
   Episode step ["act", name]:
     bump      friend runs into the tree: bonk, tree shakes, leaves fall, friend wobbles back
     squirrel  a squirrel with a feather hat pops up in the tree      (sqbow: bows, feather drops; sqout: leaves)
     headfeather  a feather appears on Aara's head, next to her halo   (nohead: it pops off)
   Classic script, loaded after ladder.js; wraps runSteps like games7.js. */
'use strict';
const FEATHER_SVG=(w)=>`<g><path d="M0 0 Q-10 -40 0 -${w} Q10 -40 0 0Z" fill="#1fb5a6"/><path d="M0 -6 Q-6 -40 0 -${w-6} Q6 -40 0 -6Z" fill="#3fd8c4"/><ellipse cx="0" cy="-${w*0.72}" rx="7" ry="9" fill="#ffd54f"/><ellipse cx="0" cy="-${w*0.72}" rx="4.5" ry="6" fill="#1e63d6"/><ellipse cx="0" cy="-${w*0.72}" rx="2" ry="3" fill="#1b1450"/><path d="M0 4 V-${w-4}" stroke="#0d6e64" stroke-width="1.6"/></g>`;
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
 const g=sceneG('squirrel',`<path d="M980 360 Q1050 346 1130 318" stroke="#6b4226" stroke-width="18" stroke-linecap="round" fill="none"/><g transform="translate(1085 340) scale(1.8)">${SQUIRREL}</g>`);
 const b=g.querySelector('.sqb');b.style.transformBox='fill-box';b.style.transformOrigin='50% 100%';
 b.animate([{transform:'translateY(40px) scale(.2)',opacity:0},{transform:'translateY(-8px) scale(1.06)',opacity:1,offset:.7},{transform:'translateY(0) scale(1)',opacity:1}],{duration:700,easing:'ease-out'});
 sfx('pop');await sleep(700)}
async function actSqBow(){
 const g=$('#squirrel');if(!g)return;const b=g.querySelector('.sqb'),f=g.querySelector('.sqf');
 b.animate([{transform:'rotate(0deg)'},{transform:'rotate(28deg)',offset:.4},{transform:'rotate(28deg)',offset:.6},{transform:'rotate(0deg)'}],{duration:1600,easing:'ease-in-out'});
 await sleep(700);
 if(f){const fg=sceneG('sqfall',`<g transform="translate(1112 160)"><g transform="scale(1.8)">${FEATHER_SVG(58)}</g></g>`);f.style.display='none';
  const m=$('#mayil').getBoundingClientRect(),sc=$('#scene').getBoundingClientRect(),k=1600/sc.width;
  const tx=(m.left+m.width*.5-sc.left)*k-1112,ty=Math.min(860,(m.top+m.height*.5-sc.top)*k)-160;
  fg.firstChild.animate([{transform:'translate(1112px,160px) rotate(0deg)'},{transform:`translate(${1112+tx*.3}px,${160+ty*.3}px) rotate(70deg)`,offset:.3},{transform:`translate(${1112+tx*.6}px,${160+ty*.6}px) rotate(-40deg)`,offset:.65},{transform:`translate(${1112+tx}px,${160+ty}px) rotate(20deg)`,opacity:.2}],{duration:1900,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>fg.remove();
  fg.firstChild.removeAttribute('transform')}}
async function actSqOut(){const g=$('#squirrel');if(!g)return;const b=g.querySelector('.sqb');
 b.animate([{transform:'translateY(0) scale(1)',opacity:1},{transform:'translateY(-30px) scale(1)',opacity:1,offset:.3},{transform:'translateY(30px) scale(.2)',opacity:0}],{duration:700,fill:'forwards'}).onfinish=()=>g.remove()}
function actHeadFeather(){const a=$('#aara');let h=a.querySelector('#hfeather');if(h)h.remove();
 h=document.createElementNS(SVGNS,'g');h.id='hfeather';h.innerHTML=`<g transform="translate(138 70) rotate(26) scale(1.45)">${FEATHER_SVG(64)}</g>`;a.appendChild(h);
 h.animate([{opacity:0,transform:'translateY(-30px)'},{opacity:1,transform:'translateY(0)'}],{duration:500,easing:'ease-out'});
 h.animate([{transform:'rotate(0deg)'},{transform:'rotate(4deg)'},{transform:'rotate(-3deg)'},{transform:'rotate(0deg)'}],{duration:1400,delay:500,iterations:3});
 h.style.transformBox='fill-box';h.style.transformOrigin='50% 100%'}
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
function actSwingsOn(){const e=document.getElementById('emptyswings');
 const kid=(n,x)=>`<g class="swk" style="transform-origin:${x}px 262px;transform-box:view-box"><clipPath id="swc${n}"><rect x="${x-60}" y="250" width="120" height="${122}"/></clipPath><g clip-path="url(#swc${n})"><svg x="${x-48}" y="262" width="96" height="136" viewBox="0 0 100 142">${numChar(n).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></g></g>`;
 const g=inScene('tree','swingkids',kid(1,1104)+kid(3,1171)+`<svg x="1210" y="300" width="120" height="170" viewBox="0 0 100 142">${numChar(4).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`);
 if(g){g.querySelectorAll('.swk').forEach((k,i)=>k.animate([{transform:'rotate(-9deg)'},{transform:'rotate(9deg)'}],{duration:1500,iterations:Infinity,direction:'alternate',easing:'ease-in-out',delay:i*400}))}sfx('pop')}
function actSwingsOff(){const g=document.getElementById('swingkids');if(g)g.remove();const e=document.getElementById('emptyswings');if(e)e.style.display=''}
function ntRepaint(){document.querySelectorAll('#board .ntc').forEach(el=>{const n=+el.dataset.n;el.innerHTML=numChar(n).replace('<svg','<svg style="height:100%;overflow:visible"');el.classList.toggle('nthurtstill',n===2&&NTX[2]==='h')});document.body.classList.toggle('nthurt',NTX[2]==='h')}
async function actScrape(){NTHURT=1;ntRepaint();sfx('bonk')}
async function actBandaid(){NTHURT=2;ntRepaint();sfx('pop')}
async function actNurseIn(){const r=document.querySelector('#board .ntc');if(!r||document.querySelector('#board .ntc[data-n="10"]'))return;const c=r.cloneNode(true);c.dataset.n=10;c.innerHTML=numChar(10).replace('<svg','<svg style="height:100%;overflow:visible"');r.parentNode.appendChild(c);sfx('pop')}
async function actRepaint(){ntRepaint()}
function actRoadOn(){inScene('tree','roadg','<image href="art/nt/park-road.webp" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>');sfx('pop')}
function actRoadOff(){['roadg','carsg','signalg'].forEach(i=>{const g=document.getElementById(i);if(g)g.remove()});const e=document.getElementById('emptyswings');if(e)e.style.display=''}

/* ---- Number Town park: medical van, bench with ice pops, Two seated, dance poses (new 3D art) ---- */
const NTI=(n,x,y,w,h,extra='')=>`<image href="art/nt/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
const BENCH=`<g id="ntbench"><ellipse cx="640" cy="842" rx="300" ry="20" fill="#0003"/><rect x="380" y="690" width="520" height="16" rx="6" fill="#8d5a2b"/><rect x="380" y="716" width="520" height="14" rx="5" fill="#a56a33"/><rect x="380" y="742" width="520" height="14" rx="5" fill="#8d5a2b"/><rect x="396" y="756" width="14" height="86" fill="#2e5d34"/><rect x="870" y="756" width="14" height="86" fill="#2e5d34"/><rect x="370" y="706" width="14" height="140" fill="#2e5d34"/><rect x="896" y="706" width="14" height="140" fill="#2e5d34"/></g>`;
async function actVanIn(){const g=inScene('tree','vang',`<g id="vanbody">${NTI('van-eight',330,520,560,309)}</g>`);if(g){const v=g.querySelector('#vanbody');v.animate([{transform:'translateX(-900px)'},{transform:'translateX(0)'}],{duration:1600,easing:'ease-out',fill:'both'})}sfx('pop')}
async function actVanOff(){const g=document.getElementById('vang');if(g)g.remove();NTX={};ntBoardReset()}
const BSEAT='<ellipse cx="650" cy="745" rx="320" ry="34" fill="#1d4d1a" opacity=".25"/>'+NTI('bench',390,402,490,343);
function benchOn(inner){const g=inScene('tree','benchg',BSEAT+'<g transform="translate(0 -135)">'+inner+'</g>');return g}

/* ---- Number Town road safety (US/Canada): cars drive on the RIGHT. Near lane = traffic coming from the LEFT, so we look left first, then right, then left again ---- */
const CAR=(c,flip)=>`<g transform="${flip?'translate(170 0) scale(-1 1)':''}"><ellipse cx="80" cy="76" rx="70" ry="7" fill="#0003"/><rect x="4" y="30" width="152" height="42" rx="16" fill="${c}"/><path d="M34 32 Q48 6 80 6 H112 Q132 6 144 32Z" fill="${c}"/><path d="M44 30 Q54 12 80 12 H92 V30Z M98 12 H110 Q124 12 132 30 H98Z" fill="#cfeaff"/><circle cx="42" cy="72" r="14" fill="#333"/><circle cx="42" cy="72" r="6" fill="#bbb"/><circle cx="122" cy="72" r="14" fill="#333"/><circle cx="122" cy="72" r="6" fill="#bbb"/><rect x="146" y="44" width="10" height="8" rx="3" fill="#fff59d"/></g>`;
function driveCar(id,color,y,dir,ms){const h=document.getElementById('carsg')||inScene('tree','carsg','');
 if(!h)return Promise.resolve();const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('id',id);g.innerHTML=`<g transform="translate(0 ${y})">${CAR(color,dir<0)}</g>`;h.appendChild(g);
 const a=g.animate([{transform:`translateX(${dir>0?-260:1700}px)`},{transform:`translateX(${dir>0?1700:-260}px)`}],{duration:ms,easing:'linear',fill:'both'});return a.finished.then(()=>g.remove()).catch(()=>{})}
async function actCarPass(){sfx('beep');await driveCar('car1','#e53935',615,1,2600)}
async function actHold(){await sleep(900)}
async function actCarStart(){sfx('beep');driveCar('car1','#e53935',615,1,3600)}
async function actCarPass2(){driveCar('car2','#1e88e5',535,-1,2400);await driveCar('car3','#fdd835',615,1,2600)}
async function actSignalGo(){inScene('tree','signalg',`<g transform="translate(790 470)"><rect x="-4" y="50" width="10" height="150" fill="#555"/><rect x="-38" y="-34" width="78" height="90" rx="14" fill="#37474f"/><circle cx="1" cy="10" r="26" fill="#43a047"/><g fill="#fff"><circle cx="1" cy="-2" r="5"/><path d="M-3 4 h8 l3 14 l-5 0 l1 12 h-5 l-1 -12 l-4 0Z"/></g></g>`);sfx('ding')}
async function actTwoSit(){benchOn(NTI('2sit',590,548,150,270));sfx('pop')}
async function actPops2(){const pop=(x,c1,c2)=>`<g transform="translate(${x} 560) rotate(12)"><rect x="-26" y="-70" width="52" height="96" rx="24" fill="${c1}"/><rect x="-26" y="-20" width="52" height="46" rx="8" fill="${c2}"/><rect x="-5" y="26" width="10" height="54" rx="4" fill="#d9a066"/></g>`;
 inScene('tree','pops2g',pop(700,'#29b6f6','#b3e5fc')+pop(850,'#ff5c8a','#ffb3c9'));sfx('pop')}
async function actPopsOn(){const p=document.getElementById('pops2g');if(p)p.remove();benchOn(NTI('sit123',410,545,470,296));sfx('pop')}
async function actPopsOff(){const g=document.getElementById('benchg');if(g)g.remove()}
async function actTwoBench(){benchOn(NTI('2sit',590,548,150,270))}
let NTBRAVE=0;{const _sp=setPose;setPose=function(p){if(NTBRAVE&&/^(talk|neutral|blink)$/.test(p))p='brave';return _sp(p)}}
async function actBravePose(){NTBRAVE=1;setPose('brave')}
async function actBraveOff(){NTBRAVE=0;setPose('neutral')}
async function actDancePose(){NTDANCE=1;ntRepaint()}
async function actDanceOff(){NTDANCE=0;ntRepaint()}
async function actClapN(n){await clapN(n||3)}

/* ---- Number Town v6: real turn poses, holding-hands walk, Pip flies up, trip, phone, kneeling doctor ---- */
const NTLIST=[1,2,3,4,5,7,13];
function ntSetX(x,list){NTX={};if(x)(list||NTLIST).forEach(n=>{if(NTMETA[n+x])NTX[n]=x});ntRepaint()}
let NTLOOK='';{const _sp3=setPose;setPose=function(p){if(window.NTSING&&!/^(talk|neutral|blink)$/.test(p))p='neutral';if(NTLOOK==='concern'&&/all better/i.test((document.getElementById('cap')||{}).textContent||''))NTLOOK='happy';if(NTLOOK&&/^(talk|neutral|blink)$/.test(p))p=NTLOOK;else if(NTLOOK==='concern'&&!/^(concern|relief|brave)$/.test(p)&&!/all better/i.test((document.getElementById('cap')||{}).textContent||''))p='concern';return _sp3(p)}}
async function actLookL(){NTLOOK='lookL';setPose('lookL');ntSetX('L')}
async function actLookR(){NTLOOK='lookR';setPose('lookR');ntSetX('R')}
async function actLookOff(){NTLOOK='';setPose('neutral');ntSetX('')}
async function actBeat(){await sleep(window.NTWATCH?1400:1800)}
async function actWalkOn(){ntSetX('w',[1,3,4,5]);const b=document.getElementById('board');if(b)b.animate([{translate:'-24% 0'},{translate:'0 0'}],{duration:3400,easing:'ease-out'});sfx('pop')}
async function actXOff(){ntSetX('')}
async function actWaveV(){ntSetX('v',[1,3,4])}
async function actTwoHurt(){NTX[2]='h';ntRepaint();sfx('bonk')}
async function actPhone(){inScene('tree','phoneg',`<g transform="translate(700 250)"><rect x="0" y="0" width="90" height="150" rx="16" fill="#263238" stroke="#fff" stroke-width="5"/><rect x="9" y="16" width="72" height="104" rx="6" fill="#4fc3f7"/><circle cx="45" cy="134" r="7" fill="#fff"/><g stroke="#ffd257" stroke-width="6" fill="none" stroke-linecap="round"><path d="M110 40 q22 18 0 36"/><path d="M128 28 q36 30 0 60"/><path d="M-20 40 q-22 18 0 36"/><path d="M-38 28 q-36 30 0 60"/></g></g>`);sfx('ding');await sleep(1800);const g=document.getElementById('phoneg');if(g)g.remove()}
async function actPipFly(){const m=document.getElementById('mayil');if(!m)return;const r=m.getBoundingClientRect(),st=document.getElementById('stage').getBoundingClientRect();
 const im=document.createElement('img');im.id='pipfly';im.src='art/nt/pip-fly.webp';im.style.cssText=`position:absolute;z-index:4;left:${r.left-st.left-r.width*.1}px;top:${r.top-st.top}px;width:${r.width*1.25}px;pointer-events:none`;document.getElementById('stage').appendChild(im);m.style.visibility='hidden';const _pb=document.getElementById('padB');if(_pb)_pb.style.visibility='hidden';sfx('whoosh');
 const sv=document.getElementById('tree'),svg=sv&&(sv.ownerSVGElement||sv);
 const dx=st.width*.4-(r.left-st.left+.525*r.width);im.animate([{transform:'translate(0,0)'},{transform:`translate(${dx}px,-${r.top-st.top+st.height*.02}px) scale(.8)`}],{duration:1300,easing:'ease-out',fill:'forwards'});
 await sleep(2400)}
async function actPipLand(){const im=document.getElementById('pipfly'),m=document.getElementById('mayil');const sv=document.getElementById('tree'),svg=sv&&(sv.ownerSVGElement||sv);
 if(svg)svg.getAnimations().forEach(a=>a.cancel());
 if(im){await im.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).finished;im.remove()}if(m)m.style.visibility='';const _pb=document.getElementById('padB');if(_pb)_pb.style.visibility=''}
function ntBoardReset(){const b=document.getElementById('board');if(b){b.style.opacity='';b.style.translate='';b.style.visibility=''}const k=document.getElementById('kneelg');if(k)k.remove()}
async function actKneelOn(){const b=document.getElementById('board');if(b){b.style.opacity='0'}const v=document.getElementById('vang');if(v)v.remove();inScene('tree','kneelg',NTI('van-in-a',290,470,660,360));sfx('pop')}
async function actKneelBand(){const g=document.getElementById('kneelg');if(!g)return;g.innerHTML=NTI('van-in-b',290,470,660,360);sfx('pop')}
async function actNurseIn2(){const b=document.getElementById('board');if(b){b.style.opacity='1'}sfx('pop')}
const STAGE_ACTS={lookl:actLookL,lookr:actLookR,lookoff:actLookOff,beat:actBeat,walkon:actWalkOn,xoff:actXOff,wavev:actWaveV,twohurt:actTwoHurt,phone:actPhone,pipfly:actPipFly,pipland:actPipLand,kneelon:actKneelOn,kneelband:actKneelBand,swingson:actSwingsOn,swingsoff:actSwingsOff,scrape:actScrape,bandaid:async()=>{},roadon:async()=>actRoadOn(),roadoff:async()=>actRoadOff(),repaint:actRepaint,nursein:actNurseIn2,popson:actPopsOn,popsoff:actPopsOff,vanin:actVanIn,carpass:actCarPass,carstart:actCarStart,hold:actHold,carpass2:actCarPass2,signalgo:actSignalGo,vanoff:actVanOff,twosit:actTwoSit,pops2:actPops2,twobench:actTwoBench,dancepose:actDancePose,bravepose:actBravePose,braveoff:actBraveOff,danceoff:actDanceOff,clapn:actClapN,statue:actStatue,spinon:actSpinOn,spinoff:actSpinOff,bump:actBump,squirrel:actSquirrel,sqbow:actSqBow,sqout:actSqOut,headfeather:actHeadFeather,nohead:actNoHead};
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
play=async function(){if(typeof NTHURT!=='undefined'){NTHURT=0;NTPOP=0;NTX={};NTLOOK='';ntBoardReset();const pf=document.getElementById('pipfly');if(pf)pf.remove();const mm2=document.getElementById('mayil');if(mm2)mm2.style.visibility=''}document.querySelectorAll('.actg,#maxveh,#xspark').forEach(e=>e.remove());['aara','mayil'].forEach(i=>{const e=document.getElementById(i);if(e)e.classList.remove('statue','spin')});const mm=document.getElementById('mayil');if(mm)mm.style.translate='';['squirrel','sqfall'].forEach(id=>{const g=document.getElementById(id);if(g)g.remove()});const h=document.getElementById('hfeather');if(h)h.remove();
 const m=$('#mayil');if(m)m.getAnimations().forEach(a=>{if(a.effect&&a.effect.getKeyframes().some(k=>'translate' in k))a.cancel()});
 return _playA.apply(this,arguments)};
