/* Aara Live: final animal-friend art (art/friends/<friend>-<pose>.webp). Friends without final art keep the SVG in js/sidekicks.js.
   Same idea as Aara: poses swap by what is happening, no jumping. */
'use strict';
const FPOSES=['neutral','talk','blink','wave','think','explain','cheer','dance','happy'];
// w = image width when 760 tall; poses = the ones we have (a missing one borrows a close one)
const FART={pip:{w:636,poses:FPOSES.concat('jump')},bunny:{w:657,poses:FPOSES},ziggy:{w:629,poses:FPOSES},jumbo:{w:644,poses:FPOSES},rusty:{w:516,poses:FPOSES},tukku:{w:539,poses:FPOSES},luna:{w:563,poses:FPOSES}};
const FALT={jump:'cheer',explain:'talk',wave:'happy',cheer:'happy',dance:'cheer',think:'neutral',blink:'neutral',happy:'neutral',talk:'neutral'};
function friendImgs(k){const A=FART[k],w=272*A.w/760,x=(220-w)/2;
 return A.poses.map(p=>{const pw=p==='jump'?272*570/760:w,px=(220-pw)/2;return `<image class="fpose${p==='neutral'?' on':''}" data-p="${p}" href="art/friends/${k}-${p}.webp" x="${px}" y="0" width="${pw}" height="272"/>`}).join('')}
const _useSide=useSide,_sideSVG=sideSVG;
useSide=function(k){_useSide(k);if(!FART[k])return;const m=$('#mayil');
 const meter='<g id="tail"'+(SK.meter==='fan'?' class="tail"':'')+'></g>';
 m.innerHTML=`<ellipse cx="110" cy="266" rx="56" ry="6" fill="#0005"/>`+(SK.meter==='pile'?friendImgs(k)+meter:meter+friendImgs(k));fPoseNow='neutral'};
sideSVG=function(k){if(!FART[k])return _sideSVG(k);const A=FART[k],w=272*A.w/760;
 return `<svg viewBox="0 0 220 272" aria-hidden="true"><image href="art/friends/${k}-neutral.webp" x="${(220-w)/2}" y="0" width="${w}" height="272"/></svg>`};
let fBurst=0,fPoseNow='neutral',fUntil=0,fFlap=0,fBlink=Date.now()+4000,fWasOut=true;
function setFPose(p){const m=$('#mayil');if(!m)return;const ims=m.querySelectorAll('image.fpose');if(!ims.length)return;
 const have=[...ims].map(i=>i.dataset.p);let g=0;while(!have.includes(p)&&g++<5)p=FALT[p]||'neutral';
 if(p===fPoseNow)return;ims.forEach(i=>i.classList.toggle('on',i.dataset.p===p));fPoseNow=p}
const k0=()=>{try{return SK.name==='Pip'?'pip':''}catch(e){return ''}};
function fTick(){
 const m=$('#mayil'),st=$('#stage');if(!m||!st||!st.classList.contains('on')||!m.querySelector('image.fpose'))return;
 if(m.classList.contains('statue')){setFPose('neutral');return}
 const now=Date.now(),out=m.classList.contains('out'),cap=($('#cap')||{}).textContent||'';
 if(fWasOut&&!out){fUntil=now+2600;setFPose('wave')}fWasOut=out;
 hookBurst();if(burstAt>fBurst){fBurst=burstAt;fUntil=now+1200;setFPose('cheer');return}
 if(now<fUntil)return;fFlap++;
 if(st.classList.contains('dancing')){const bt=typeof BEATMS!=='undefined'?BEATMS:500;setFPose(k0()==='pip'?(Math.floor(Date.now()/bt)%2?'jump':'dance'):(Math.floor(Date.now()/(bt*2))%2?'cheer':'dance'));return}
 if(st.classList.contains('mjump')&&k0()==='pip'&&typeof feathers!=='undefined'&&feathers>=8){setFPose(Math.floor(Date.now()/550)%2?'jump':'happy');return}
 if($('#aara').classList.contains('moving')){setFPose(fFlap%8<4?'dance':'happy');return}
 if(m.classList.contains('talk')){const line=cap.replace(/^[^:]*:\s*/,'');
  if(/^(hello|hi|ta-da|toot|bye|thank you|see you)/i.test(line)){setFPose(fFlap%4<2?'wave':'talk');return}
  if(/clue|i know|starts with|forgot|which|hmm|is it/i.test(line)&&fFlap%3===0){setFPose('think');return}
  if(/look|here|found|see/i.test(line)&&fFlap%4<2){setFPose('explain');return}
  setFPose(fFlap%2&&Math.random()<.8?'talk':'neutral');return}
 if(st.classList.contains('listen')){setFPose('think');return}
 if($('#aara').classList.contains('talk')){setFPose(fFlap%40<30?'neutral':'happy')}
 if(now>fBlink){setFPose('blink');fUntil=now+170;fBlink=now+3000+Math.random()*3500;return}
 if(!$('#aara').classList.contains('talk'))setFPose('neutral');
}
setInterval(fTick,180);
