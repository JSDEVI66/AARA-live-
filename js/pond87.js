/* Pip v87 (Dec 28): the two pond feathers fly to Pip one at a time (tail 8, 9, 10), then "Now it's ten!" with the 10 of 10 badge,
   then 1 to 10 is counted on Pip's own tail: a number lights up on each feather, from one side. No second row of feathers over the water. */
'use strict';
(function(){
 const Q=s=>document.querySelector(s),slp=ms=>new Promise(r=>setTimeout(r,ms));
 const isPip=()=>typeof SK!=='undefined'&&SK&&SK.name==='Pip'&&SK.meter==='fan';
 const A=(typeof STAGE_ACTS!=='undefined')?STAGE_ACTS:{};
 function fly(r,to){return new Promise(res=>{const fx=document.createElement('img');fx.src='art/friends/feather-green.webp';
  fx.style.cssText=`position:fixed;z-index:30;pointer-events:none;left:${r.left}px;top:${r.top}px;width:${r.width*1.7}px;height:${r.height*1.7}px;margin:${-r.height*.35}px 0 0 ${-r.width*.35}px;object-fit:contain;filter:drop-shadow(0 3px 4px #0006)`;document.body.appendChild(fx);
  const dx=to[0]-(r.left+r.width/2),dy=to[1]-(r.top+r.height/2);if(typeof sfx==='function')try{sfx('whoosh')}catch(e){}
  fx.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-70}px) scale(.85) rotate(-20deg)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.45) rotate(8deg)`,opacity:1}],{duration:1100,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{fx.remove();res()}})}
 /* 1. the two feathers on the pond are picked up and fly to Pip, one after the other */
 A.pondfly=async function(){if(!isPip()||typeof getF!=='function'){return}
  const pf=Q('#pf');const vis=pf?[...pf.children].filter(c=>c.style.display!=='none'&&c.style.visibility!=='hidden'):[];
  const items=vis.slice(0,2).map(c=>({c,r:c.getBoundingClientRect()}));
  await slp(500);
  for(let k=0;k<2;k++){
   const it=items[k];const slot=Math.min(9,Math.max(0,feathers));const to=(window.__tailSlotXY&&window.__tailSlotXY(slot))||[innerWidth*.7,innerHeight*.6];
   if(it&&it.r.width){it.c.style.visibility='hidden';await fly(it.r,to)}
   window.__noLand=1;getF(1);setTimeout(()=>{window.__noLand=0},400);if(typeof sfx==='function')try{sfx('chime')}catch(e){}
   await slp(k?700:550)}
  await slp(300)};
 /* 2. the count: the number lights up ON Pip's tail feather, starting from the left side */
 const old=window.__tallyAdd;
 window.__tallyAdd=function(i,to){if(!isPip()||to!==10)return old?old.apply(this,arguments):false;
  let L=Q('#tnum87');if(i===1||!L){if(L)L.remove();L=document.createElement('div');L.id='tnum87';L.style.cssText='position:fixed;left:0;top:0;width:0;height:0;z-index:31;pointer-events:none';document.body.appendChild(L)}
  const p=window.__tailSlotXY&&window.__tailSlotXY(i-1,96);if(!p)return true;
  const W=Q('#stage').getBoundingClientRect().width,d=Math.max(40,W*.044);
  const b=document.createElement('div');b.style.cssText=`position:fixed;left:${p[0]-d/2}px;top:${p[1]-d/2}px;width:${d}px;height:${d}px;border-radius:50%;background:#fff;border:${Math.max(3,d*.09)}px solid #f2b705;box-shadow:0 2px 8px #0006;display:flex;align-items:center;justify-content:center;font:800 ${d*.62}px/1 'Baloo 2',Quicksand,sans-serif;color:#1b1450`;b.textContent=i;
  L.appendChild(b);b.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1.4)',opacity:1,offset:.6},{transform:'scale(1)',opacity:1}],{duration:420,fill:'forwards'});
  try{if(typeof flashTail==='function')flashTail(i-1)}catch(e){}
  if(typeof sfx==='function')try{sfx('chime')}catch(e){}
  return true};
 /* 3. numbers fade away after "Yes! Ten feathers!" */
 A.numsoff=async function(){document.body.classList.add('pfgone23');const L=Q('#tnum87');if(!L)return;L.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).onfinish=()=>L.remove();if(typeof burst==='function'){try{burst()}catch(e){}}await slp(500)};
})();
