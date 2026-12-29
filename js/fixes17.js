/* Aara Live (Dec 17 fixes): sounds for every movement break, a tail-less Pip after the sneeze, the carrot-patch feather.
   - moveSound(label, secs): soft sound for each movement break (hop = boing, flap = fwip, wave = twinkle ...). Returns a stop function.
     Freeze dance: wiggle + spin play a bouncy groove, Freeze is silent. Optional recorded filler bits (audio/filler/*.mp3) rotate when listed in FILLERS.
   - Acts: sneeze (feathers fly off, tail goes), tailon (tail comes back), patch / patchoff (carrot patch with a feather).
   Classic script, loaded after acts.js. */
'use strict';
const FILLERS=Array.from({length:10},(_,i)=>'audio/filler/f'+String(i+1).padStart(2,'0')+'.mp3'); // shared soft music bits (Gemini), rotate across all games
let _msStop=null,_fillerN=0;
const MOVEMUS={boing:'audio/moves/jump.mp3',flap:'audio/moves/fly.mp3',whoosh:'audio/moves/fly.mp3',groove:'audio/moves/spin.mp3'}; // Gemini bits for jumping (boing), spinning (groove), flapping and gliding (flap, whoosh)
function msCtx(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();return actx}
function msKind(label){const b=String(label||'').toLowerCase();
 if(/^(wave|hello|hello!|salute|thank you)/.test(b))return'twinkle';
 if(/hop|gallop|swing|bounce|jump|zip|peekaboo|climb/.test(b))return'boing';
 if(/flap|fly|zoom|hooray/.test(b))return'flap';
 if(/glide|slide|paddle|row|ride|drive|steer|spray|stretch|balance/.test(b))return'whoosh';
 if(/spin/.test(b))return'groove';
 if(/wiggle|dance|ziggy says/.test(b))return'groove';
 if(/freeze/.test(b))return'none';
 if(/stomp|march|robot|tiptoe|walk|trumpet/.test(b))return'drum';
 if(/ha ha|pat/.test(b))return'pat';
 if(/shh|blow|sniff|wish|twinkle|brave/.test(b))return'wind';
 if(/^\d+!$/.test(b))return'marimba';
 if(/high five/.test(b))return'none';
 return'bell'}
function moveSound(label,secs){
 try{if(_msStop)_msStop();const A=msCtx(),kind=msKind(label);if(kind==='none')return()=>{};
  const out=A.createGain();out.gain.value=.5;out.connect(A.destination);const T=A.currentTime+.05;let dead=0;
  const stop=()=>{if(dead)return;dead=1;try{out.gain.cancelScheduledValues(A.currentTime);out.gain.setTargetAtTime(0,A.currentTime,.06)}catch(e){}setTimeout(()=>{try{out.disconnect()}catch(e){}},400);if(_msStop===stop)_msStop=null};
  let fa=null;_msStop=stop;
  const tone=(f,t,d,v,type='sine',f2)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,T+t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+t+d);g.gain.setValueAtTime(.0001,T+t);g.gain.exponentialRampToValueAtTime(v,T+t+.015);g.gain.exponentialRampToValueAtTime(.0001,T+t+d);o.connect(g).connect(out);o.start(T+t);o.stop(T+t+d+.05)};
  const nb=A.createBuffer(1,A.sampleRate*1.5,A.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const noise=(t,d,v,f1,f2,q=1)=>{const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f1,T+t);f.frequency.exponentialRampToValueAtTime(f2,T+t+d);g.gain.setValueAtTime(.0001,T+t);g.gain.exponentialRampToValueAtTime(v,T+t+d*.4);g.gain.exponentialRampToValueAtTime(.0001,T+t+d);s.connect(f).connect(g).connect(out);s.start(T+t);s.stop(T+t+d+.05)};
  const pent=[523,587,659,784,880,1047];
  if(MOVEMUS[kind]){const a=new Audio(MOVEMUS[kind]);fa=a;a.volume=.4;a.play().catch(()=>{});const _s=stop;_msStop=()=>{try{a.pause()}catch(e){}_s()}}
  else if(FILLERS.length&&(kind==='bell'||kind==='marimba'||kind==='twinkle')){const a=new Audio(FILLERS[_fillerN++%FILLERS.length]);fa=a;a.volume=.35;a.play().catch(()=>{});const _s=stop;_msStop=()=>{try{a.pause()}catch(e){}_s()}}
  if(MOVEMUS[kind]){}else if(kind==='twinkle'){for(let t=0,i=0;t<secs;t+=.5,i++){tone(pent[(i*2)%6]*1.5,t,.28,.1,'triangle');tone(pent[(i*2+3)%6]*2,t+.12,.2,.05)}}
  else if(kind==='boing'){for(let t=0;t<secs;t+=.7){tone(200,t,.2,.28,'sine',520);tone(520,t+.2,.14,.16,'sine',330);noise(t,.08,.07,300,150)}}
  else if(kind==='flap'){for(let t=0;t<secs;t+=.45){noise(t,.2,.22,700,1900,.9)}}
  else if(kind==='whoosh'){noise(0,Math.min(secs,2.4),.22,300,2200,1.1);for(let t=.3,i=0;t<secs;t+=.6,i++)tone(pent[i%6]*2,t,.25,.04)}
  else if(kind==='drum'){for(let t=0,i=0;t<secs;t+=.5,i++){tone(i%2?110:150,t,.16,.45,'sine',60);noise(t+.02,.05,.08,3000,6000,2)}}
  else if(kind==='pat'){for(let t=0;t<secs;t+=.45){tone(210,t,.09,.4,'sine',110);tone(1100,t+.01,.05,.04,'triangle')}}
  else if(kind==='wind'){for(let t=0;t<secs;t+=.9)noise(t,.85,.14,350,900,.7)}
  else if(kind==='marimba'){for(let t=0,i=0;t<secs;t+=.4,i++)tone(pent[i%6],t,.35,.15,'triangle')}
  else if(kind==='groove'){const b=.5;for(let t=0,i=0;t<secs;t+=b/2,i++){if(i%2===0){tone(150,t,.18,.4,'sine',50)}else noise(t,.05,.1,5000,8000,2);if(i%4===3)tone(pent[(i>>2)%6]*2,t,.2,.09,'triangle');if(i%2)tone(pent[(i*3)%6],t,.14,.05,'square')}}
  else{for(let t=0,i=0;t<secs;t+=1,i++)tone(pent[i%6]*1.5,t,.5,.1,'triangle')}
  return ()=>{try{if(fa){fa.pause();fa=null}}catch(e){}stop()}}catch(e){return()=>{}}}
/* ---- Pip's tail ---- */
const PIP_NT={neutral:'neutral',talk:'talk',blink:'blink',happy:'happy',think:'think',explain:'explain',cheer:'happy',dance:'happy',wave:'neutral'};
['neutral','talk','blink','happy','think','explain'].forEach(p=>{const i=new Image();i.src='art/friends/pip-'+p+'-nt.webp'});
function pipTail(on){const m=$('#mayil');if(!m)return;m.querySelectorAll('image.fpose').forEach(i=>{const p=i.dataset.p;if(!i.dataset.o)i.dataset.o=i.getAttribute('href');
 i.setAttribute('href',on?i.dataset.o:`art/friends/pip-${PIP_NT[p]||'neutral'}-nt.webp`)})}
async function actSneeze(){const m=$('#mayil');if(!m)return;m.animate([{translate:'0 0',scale:'1'},{translate:'0 -2%',scale:'1.04',offset:.5},{translate:'0 -3%',scale:'1.06'}],{duration:480,easing:'ease-out'});await sleep(480);const r=m.getBoundingClientRect(),st=$('#stage').getBoundingClientRect();
 sfx('whoosh');m.animate([{translate:'0 0'},{translate:'-8px -2%',offset:.15},{translate:'10px 0',offset:.3},{translate:'-6px 0',offset:.5},{translate:'0 0'}],{duration:700,easing:'ease-out'});
 const box=document.createElement('div');box.id='sneezeF';box.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:4;overflow:hidden';$('#stage').appendChild(box);
 const cx=r.left-st.left+r.width*.5,cy=r.top-st.top+r.height*.62;
 for(let i=0;i<10;i++){const d=document.createElement('div'),w=46+(i%3)*10;d.style.cssText=`position:absolute;left:${cx-w/2}px;top:${cy-w}px;width:${w}px;height:${w*1.6}px`;
  d.innerHTML=`<svg viewBox="-24 -74 48 80" width="100%" height="100%">${FEATHER_SVG(64)}</svg>`;box.appendChild(d);
  const side=i%2?1:-1,dx=side*(st.width*(.45+Math.random()*.5)),dy=-(40+Math.random()*st.height*.45),rot=side*(200+Math.random()*320);
  d.animate([{transform:'translate(0,0) rotate(0deg) scale(.8)',opacity:1},{transform:`translate(${dx*.55}px,${dy}px) rotate(${rot*.5}deg) scale(1)`,opacity:1,offset:.55},{transform:`translate(${dx}px,${dy+st.height*.35}px) rotate(${rot}deg) scale(.9)`,opacity:0}],{duration:2200+Math.random()*900,delay:i*70,easing:'ease-out',fill:'forwards'})}
 pipTail(false);await sleep(1500);setTimeout(()=>box.remove(),2200)}
async function actTailOn(){pipTail(true);sfx('chime');if(typeof burst==='function')burst();await sleep(500)}
/* ---- carrot patch with a feather ---- */
async function actPatch(){
 const carrot=x=>`<g transform="translate(${x} 700)"><path d="M-9 -2 L0 34 L9 -2Z" fill="#ff8f1f"/><path d="M0 -2 Q-18 -26 -8 -40 Q0 -24 0 -2Z M0 -2 Q18 -26 8 -40 Q0 -24 0 -2Z M0 -2 Q0 -32 0 -48 Q4 -26 0 -2Z" fill="#43a047" stroke="#2e7d32" stroke-width="2"/></g>`;
 const g=sceneG('patchg',`<ellipse cx="430" cy="728" rx="170" ry="38" fill="#7a5230"/><ellipse cx="430" cy="720" rx="150" ry="28" fill="#8d6238"/>${[350,395,465,510].map(carrot).join('')}<g transform="translate(430 706) rotate(-12) scale(1.5)">${FEATHER_SVG(60)}</g>`);
 g.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'translateY(0)'}],{duration:600,easing:'ease-out'});sfx('pop');await sleep(700)}
async function actPatchOff(){const g=document.getElementById('patchg');if(!g)return;g.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).onfinish=()=>g.remove()}
Object.assign(STAGE_ACTS,{sneeze:actSneeze,tailon:actTailOn,patch:actPatch,patchoff:actPatchOff});
/* ---- big sneeze sound (Aa-choo!): a quick rising "ahh" then a loud puff ---- */
(()=>{const _sfx=sfx;sfx=function(name){
 if(name!=='sneeze')return _sfx.apply(this,arguments);
 try{const A=actx=actx||new (window.AudioContext||window.webkitAudioContext)(),t=A.currentTime+.02,out=A.createGain();out.gain.value=1.0;out.connect(A.destination);
  [0,.22].forEach((d,i)=>{const o=A.createOscillator(),g=A.createGain(),fl=A.createBiquadFilter();o.type='sawtooth';fl.type='bandpass';fl.frequency.value=900;fl.Q.value=2;o.frequency.setValueAtTime(330+i*60,t+d);o.frequency.exponentialRampToValueAtTime(520+i*120,t+d+.2);g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.12,t+d+.08);g.gain.exponentialRampToValueAtTime(.0001,t+d+.21);o.connect(fl).connect(g).connect(out);o.start(t+d);o.stop(t+d+.25)});
  {const o=A.createOscillator(),g=A.createGain(),fl=A.createBiquadFilter();o.type='sawtooth';fl.type='lowpass';fl.frequency.value=900;o.frequency.setValueAtTime(420,t+.46);o.frequency.exponentialRampToValueAtTime(190,t+.9);g.gain.setValueAtTime(.0001,t+.46);g.gain.exponentialRampToValueAtTime(.2,t+.5);g.gain.exponentialRampToValueAtTime(.0001,t+.9);o.connect(fl).connect(g).connect(out);o.start(t+.46);o.stop(t+.95)}
  const nb=A.createBuffer(1,A.sampleRate*1.2,A.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const s=A.createBufferSource(),f=A.createBiquadFilter(),gn=A.createGain();s.buffer=nb;f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(2600,t+.42);f.frequency.exponentialRampToValueAtTime(500,t+1.0);
  gn.gain.setValueAtTime(.0001,t+.4);gn.gain.exponentialRampToValueAtTime(.9,t+.46);gn.gain.exponentialRampToValueAtTime(.0001,t+1.1);s.connect(f).connect(gn).connect(out);s.start(t+.4);s.stop(t+1.2)}catch(e){}
}})();

// Cards show the same pictures as the game scene: real tree, real bush, real feather (not cartoon art)
(function(){try{
 const im=(f,x,y,w,h)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${f}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/></svg>`;
 if(typeof PIC!=='undefined'){
  PIC.ptree=im('art/scene/tree.webp',6,0,88,100);
  PIC.pbush=im('art/scene/bush-pink.webp',2,8,96,86);
  PIC.pglider=im('art/friends/feather-green.webp',22,0,56,100);
  PIC.pbanana=im('art/friends/banana.webp',2,14,96,72);
 }
}catch(e){}})();
