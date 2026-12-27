/* Aara Live: final Aara art, girl and boy (art/aara/girl-*.webp, boy-*.webp). The SVG in js/art.js is only a fallback.
   Poses are picked from what is happening on stage: talking flips talk/neutral, listening thinks, right answers cheer,
   dance parties dance, greetings wave, hints explain, and she blinks now and then. No jumping: only pose swaps and a gentle sway. */
'use strict';
const POSES=['neutral','talk','blink','wave','think','explain','cheer','dance','happy'];
const aaraPlaceholder=aaraSVG;
// The art is 525x760; the stage frame is 200x322. Draw it a little wider than the frame and let it overflow.
// Poses each Aara has. A missing pose borrows a close one.
const ART={girl:{x:-11,w:222,poses:[...POSES,'brave','lookL','lookR','concern','relief']},boy:{x:-6,w:212,poses:POSES}};
const POSE_ALT={wave:'explain',cheer:'happy',brave:'happy',concern:'think',relief:'happy'};
let artG='girl';
aaraSVG=function(g){
 const A=ART[g];if(!A)return aaraPlaceholder(g);artG=g;
 return `<g id="halo"><circle cx="100" cy="78" r="78" fill="url(#hg)"/></g><ellipse cx="100" cy="318" rx="50" ry="6" fill="#0005"/>`+
  A.poses.map(p=>`<image class="pose${p==='neutral'?' on':''}" data-p="${p}" href="art/aara/${g}-${p}.webp" x="${A.x}" y="0" width="${A.w}" height="322"/>`).join('');
};
let poseNow='neutral',poseUntil=0,flap=0,nextBlink=Date.now()+3000,lastBurst=0;
function setPose(p){if(!ART[artG].poses.includes(p))p=POSE_ALT[p]||'neutral';if(p===poseNow)return;const a=$('#aara');if(!a)return;const ims=a.querySelectorAll('image.pose');if(!ims.length)return;
 ims.forEach(i=>i.classList.toggle('on',i.dataset.p===p));poseNow=p}
let burstAt=0;
// app.js keeps the 'burst' class on, so notice each new burst by wrapping burst() itself
function hookBurst(){if(typeof burst==='function'&&!burst._w){const b=burst;burst=function(){burstAt=Date.now();return b.apply(this,arguments)};burst._w=1}}
function poseTick(){
 const a=$('#aara'),st=$('#stage');if(!a||!st||!st.classList.contains('on')||!a.querySelector('image.pose'))return;
 const now=Date.now(),cap=($('#cap')||{}).textContent||'',mv=($('#move')||{}).textContent||'';
 if(a.classList.contains('statue')){setPose('neutral');return}
 hookBurst();if(burstAt>lastBurst){lastBurst=burstAt;poseUntil=now+1300;setPose(/doctor|hurt|knee|scrape|fell|bandage|wipe|help is|medical/i.test(cap)?'happy':'cheer');return}
 if(now<poseUntil)return;
 flap++;
 if(st.classList.contains('dancing')){const bt=typeof BEATMS!=='undefined'?BEATMS:500;setPose(Math.floor(Date.now()/(bt*2)+1)%2?'cheer':'dance');return}
 if(a.classList.contains('moving')){
  if(/wave|high five/i.test(mv))setPose(flap%6<3?'wave':'happy');
  else if(/draw|tap|puff|hum|pop|hiss|blow|show/i.test(mv))setPose('explain');
  else setPose(flap%8<4?'cheer':'happy');
  return}
 if(a.classList.contains('talk')){
  const line=cap.replace(/^\s*Aara:\s*/,'');
  if(/^(hi|hello|bye|good to see|thank you)|bye-bye|high five/i.test(line)){setPose(flap%4<2?'wave':'talk');return}
  if(/^stop[!.]/i.test(line)){setPose('explain');return}
  if(/look again|count with|let's count|slowly|starts with|is it |it's the|it has |listen carefully|try counting|think about/i.test(line)){setPose(flap%4<2?'explain':'talk');return}
  setPose(flap%2&&Math.random()<.8?'talk':'neutral');return}
 if(st.classList.contains('listen')){setPose('think');return}
 const m=$('#mayil');if(m&&m.classList.contains('talk')){setPose('happy');return}
 if(now>nextBlink){setPose('blink');poseUntil=now+160;nextBlink=now+2500+Math.random()*3500;return}
 setPose('neutral');
}
setInterval(poseTick,180);
