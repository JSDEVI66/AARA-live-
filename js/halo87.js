/* Pip v87: ONE soft halo sparkle, same every time: a few small gold stars around Aara's normal halo (no big yellow burst).
   Sprite: art/aara/halo-stars.webp (same file as aara-sop/reusable-clips/halo-stars-only.png). 1.6x halo width, full opacity, two twinkles, 3.2 s (as long as the halo line). */
'use strict';
(function(){
 const A=(typeof STAGE_ACTS!=='undefined')?STAGE_ACTS:null;if(!A)return;
 const isPip=()=>{try{return typeof EPD!=='undefined'&&EPD&&String(EPD.id||'')==='ep01'}catch(e){return false}};
 const oldH=A.halo,oldS=A.halostars;
 function spark(){const a=document.querySelector('#aara'),st=document.querySelector('#stage');if(!a||!st)return;
  const sr=st.getBoundingClientRect(),r=a.getBoundingClientRect(),w=r.width*.64,h=w/2,cx=r.left-sr.left+r.width*.47,cy=r.top-sr.top+r.height*.085;
  const im=document.createElement('img');im.src='art/aara/halo-stars.webp';im.alt='';
  im.style.cssText=`position:absolute;z-index:6;pointer-events:none;left:${cx-w/2}px;top:${cy-h/2}px;width:${w}px;height:${h}px;opacity:0`;st.appendChild(im);
  im.animate([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'scale(1.06)',offset:.08},{opacity:.55,transform:'scale(.94)',offset:.3},{opacity:1,transform:'scale(1.08)',offset:.5},{opacity:.55,transform:'scale(.94)',offset:.72},{opacity:1,transform:'scale(1.05)',offset:.88},{opacity:0,transform:'scale(1)'}],{duration:3200,fill:'forwards'}).onfinish=()=>im.remove()}
 A.halo=async function(){if(!isPip())return oldH&&oldH.apply(this,arguments);spark()};
 A.halostars=async function(){if(!isPip())return oldS&&oldS.apply(this,arguments);spark()};
})();
