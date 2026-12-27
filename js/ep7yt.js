/* Tukku YouTube watch cut: slow-race opening, picture cards, race-car zip, "100" bubble. Classic script, loaded after ep7.js. */
'use strict';
(function(){
const RED='#e53935',BLUE='#1e88e5';
const G=(r,c)=>GEARSVG(0,0,r,c);
const veh=(kind)=>{const m=$('#mayil');m.classList.add('veh');const o=m.querySelector('#tkveh');if(o)o.remove();m.insertAdjacentHTML('beforeend',`<g id="tkveh" class="${kind}">${VEH[kind]}</g>`);const v=m.querySelector('#tkveh');v.style.transformBox='fill-box';return v};
const flipV=(v,on,sc=1)=>{if(!v.style.transformOrigin)v.style.transformOrigin='50% 50%';v.style.transform=on?`scale(${-sc},${sc})`:(sc===1?'':`scale(${sc})`);v.querySelectorAll('text').forEach(t=>{t.style.transformBox='fill-box';t.style.transformOrigin='center';t.style.transform=on?'scaleX(-1)':''})};
const watchCss=()=>{if(document.getElementById('wcss'))return;try{GEARIMG['#e53935']='gear-red-hd';GEARIMG['#1e88e5']='gear-blue-hd';GEARIMG['#8d6e63']='gear-mud-hd'}catch(e){}const st=document.createElement('style');st.id='wcss';st.textContent='#padA,#padB{visibility:hidden!important}#prog{display:none!important}#tray{scale:1.9;transform-origin:50% 0}#scene #dots{display:none}#cap{min-height:0!important;bottom:1.6%!important}#aara,#mayil{filter:drop-shadow(0 7px 5px rgba(40,30,20,.3))}#stage.notray #tray{opacity:0!important}#stage.mg #choices{bottom:auto!important;top:19%!important}';document.head.appendChild(st)};
window.__watchCss=watchCss;
const set=(el,x)=>{el.style.translate=x+'px 0px'};
const mv=(el,x0,x1,ms,ease='ease-in-out')=>{el.style.translate=x1+'px 0px';return el.animate([{translate:x0+'px 0px'},{translate:x1+'px 0px'}],{duration:ms,easing:ease}).finished};
let shake=null,lights=null;
const LT=(red,yel,grn)=>[[428,red],[470,yel],[512,grn]].map(([cy,on])=>on?'':`<circle cx="428" cy="${cy}" r="17" fill="#263238"/>`).join('');
STAGE_ACTS.hookstart=async()=>{watchCss();danceWatch();const st=$('#stage');st.classList.add('hk');const a=$('#aara'),m=$('#mayil');
 try{clear()}catch(e){}
 m.style.transition='none';m.classList.remove('out');a.style.position='absolute';a.style.zIndex=6;const cv=veh('race');cv.style.transformOrigin='50% 100%';flipV(cv,true,1.9);m.style.translate='-690px 0px';a.style.translate='0px 0px';
 inScene('tree','tlt',LT(1,0,0));
 shake=m.animate([{transform:'translate(0,0)'},{transform:'translate(-3px,2px)'},{transform:'translate(3px,-2px)'},{transform:'translate(-2px,-1px)'},{transform:'translate(0,0)'}],{duration:130,iterations:Infinity});
 sfx('engine');await sleep(1000)};
STAGE_ACTS.hookgo=async()=>{const m=$('#mayil'),a=$('#aara');inScene('tree','tlt',LT(0,0,1));sfx('ding');
 if(shake){shake.cancel();shake=null}
 mv(m,-690,-630,2800,'ease-in');
 const w=a.animate([{translate:'0px 0px'},{translate:'170px 10px',offset:.17},{translate:'320px 18px',offset:.34},{translate:'470px 12px',offset:.51},{translate:'620px 16px',offset:.68},{translate:'815px 6px',offset:.85},{translate:'900px 0px'}],{duration:2500,delay:300,easing:'linear',fill:'both'});
 a.style.translate='900px 0px';w.finished.then(()=>{w.cancel()});
 await sleep(700)};
STAGE_ACTS.hookjoin=async()=>{const m=$('#mayil'),a=$('#aara');await mv(m,-630,-560,1200,'ease-out')};
STAGE_ACTS.hookbanner=async()=>{inScene('tree','hkb',`<g transform="translate(780 150)"><rect x="-540" y="-66" width="1080" height="132" rx="42" fill="#fff8e1" stroke="#ff7043" stroke-width="8"/><text x="0" y="24" text-anchor="middle" textLength="940" lengthAdjust="spacingAndGlyphs" font-family="Baloo 2,Quicksand,sans-serif" font-weight="800" font-size="70" fill="#d84315">Tukku and the Lost Gears</text></g>`);const g=$('#hkb');if(g)popIn(g,500)};
STAGE_ACTS.hookbanneroff=async()=>{const g=$('#hkb');if(g)g.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>g.remove()};
STAGE_ACTS.trayon=async()=>{const st=$('#stage');st.classList.remove('hk');const t=$('#tray');if(t)t.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],{duration:500});sfx('pop')};
const cardBase=(x,lab)=>`<rect x="${x}" y="150" width="440" height="275" rx="26" fill="#fff8e1" stroke="#8d6e63" stroke-width="6"/>`;
const gears=(x0,y0,col,n=10)=>Array.from({length:n},(_,i)=>`<g transform="translate(${x0+(i%5)*54} ${y0+Math.floor(i/5)*56})">${G(21,col)}</g>`).join('');
STAGE_ACTS.hookpic=async(w)=>{
 if(w==='off'){['hkc1','hkc2'].forEach(i=>{const g=document.getElementById(i);if(g)g.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).onfinish=()=>g.remove()});return}
 if(w==='town'){
  const shed=`<g transform="translate(160 215)"><rect x="-44" y="0" width="88" height="70" fill="#ef9a9a" stroke="#c62828" stroke-width="4"/><path d="M-54 2 L0 -36 L54 2Z" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/><rect x="-14" y="22" width="28" height="48" fill="#6d4c41"/><text y="96" text-anchor="middle" font-size="26" font-weight="800" fill="#5d4037" font-family="Quicksand,sans-serif">Repair shed</text></g>`;
  const wash=`<g transform="translate(330 215)"><rect x="-54" y="-2" width="108" height="72" fill="#81d4fa" stroke="#0277bd" stroke-width="4"/><rect x="-54" y="-14" width="108" height="16" fill="#0277bd"/><circle cx="-20" cy="36" r="10" fill="#fff" opacity=".8"/><circle cx="12" cy="24" r="8" fill="#fff" opacity=".8"/><circle cx="26" cy="46" r="12" fill="#fff" opacity=".8"/><text y="96" text-anchor="middle" font-size="26" font-weight="800" fill="#01579b" font-family="Quicksand,sans-serif">Car wash</text></g>`;
  const g=inScene('tree','hkc1',`<g transform="translate(2 45) scale(.8)">${cardBase(60,'In town')}${shed}${wash}</g><g transform="translate(2 45) scale(.8)">${gears(100,352,RED,10)}</g>`);
  if(g){popIn(g,500);const gs=g.querySelectorAll('g');}
  const c=$('#hkc1');if(c)c.animate([{filter:'brightness(1.0)'},{filter:'brightness(1.25) drop-shadow(0 0 18px #ffd54f)'},{filter:'brightness(1.1) drop-shadow(0 0 12px #ffd54f)'}],{duration:900,fill:'forwards'});sfx('pop')}
 if(w==='mud'){
  const c1=$('#hkc1');if(c1)c1.animate([{filter:'brightness(1.1) drop-shadow(0 0 12px #ffd54f)'},{filter:'brightness(.8)'}],{duration:400,fill:'forwards'});
  const g=inScene('tree','hkc2',`<g transform="translate(412 45) scale(.8)">${cardBase(60,'In the mud')}<ellipse cx="280" cy="300" rx="190" ry="60" fill="#6d4c41"/><ellipse cx="280" cy="290" rx="150" ry="38" fill="#8d6e63"/>${gears(150,236,BLUE,10)}</g>`);
  if(g){popIn(g,500)}
  const c=$('#hkc2');if(c)c.animate([{filter:'brightness(1.0)'},{filter:'brightness(1.25) drop-shadow(0 0 18px #ffd54f)'}],{duration:900,fill:'forwards'});sfx('pop')}
};
STAGE_ACTS.hookhome=async()=>{try{$('#aara').style.zIndex=''}catch(e){};const m=$('#mayil'),a=$('#aara');
 const mc=parseFloat((m.style.translate||'0').split(' ')[0])||0,ac=parseFloat((a.style.translate||'0').split(' ')[0])||0;
 ['tlt'].forEach(i=>{const g=document.getElementById(i);if(g)g.remove()});
 await Promise.all([mv(m,mc,0,1000),mv(a,ac,0,1000)])};
STAGE_ACTS.hundred=async()=>{const m=$('#mayil');const r=m.getBoundingClientRect(),[cx,cy]=toScene(r.left+r.width*.5,r.top-10);
 const g=inScene('tree','hnd',`<g transform="translate(${cx-60} ${cy-150})"><circle r="120" fill="#fff" stroke="#7e57c2" stroke-width="9"/><text y="34" text-anchor="middle" font-family="Baloo 2,Quicksand,sans-serif" font-weight="800" font-size="104" fill="#5e35b1">100</text></g>`);
 if(!g)return;sfx('pop');popIn(g,400);await sleep(window.__HOLD||1600);window.__HOLD=0;
 await g.animate([{transform:'scale(1)',opacity:1},{transform:'scale(1.6)',opacity:0}],{duration:350,fill:'forwards'}).finished;sfx('pop');g.remove()};

STAGE_ACTS.capoff=async()=>{const c=$('#cap');if(c)c.innerHTML=''};
STAGE_ACTS.magitem=(orig=>async(n)=>{if(window.__WATCH&&typeof MITEM!=='undefined'&&!MITEM._b){MITEM._b=1;MITEM.gear=MITEM.gear.replace(/#ffb300/g,'#1e88e5').replace(/#e65100/g,'#0d47a1').replace(/#fff3e0/g,'#e3f2fd')}
 if(window.__WATCH&&n==='gear'){const e=document.querySelector('#bankg .bk[data-s="9"]');if(e)e.style.opacity='0'}return orig(n)})(STAGE_ACTS.magitem);
STAGE_ACTS.gearmerge=async()=>{const bk=document.querySelector('#bankg .bk[data-s="9"]');if(bk)bk.style.opacity='';const e=document.getElementById('mi_gear');if(e)e.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>e.remove()};
STAGE_ACTS.hifive=async()=>{const g=inScene('tree','hf5',`<g transform="translate(800 300)"><g class="hl"><path d="M-200 40 Q-210 -20 -170 -40 L-160 -110 Q-150 -130 -135 -110 L-130 -50 L-120 -140 Q-108 -160 -96 -138 L-90 -50 L-78 -126 Q-66 -142 -56 -120 L-54 -40 L-40 -90 Q-30 -104 -20 -88 L-24 20 Q-30 90 -90 100 Q-190 100 -200 40Z" fill="#ffcc80" stroke="#e65100" stroke-width="7" transform="translate(0 0)"/></g><g class="hr" transform="scale(-1 1)"><path d="M-200 40 Q-210 -20 -170 -40 L-160 -110 Q-150 -130 -135 -110 L-130 -50 L-120 -140 Q-108 -160 -96 -138 L-90 -50 L-78 -126 Q-66 -142 -56 -120 L-54 -40 L-40 -90 Q-30 -104 -20 -88 L-24 20 Q-30 90 -90 100 Q-190 100 -200 40Z" fill="#b3e5fc" stroke="#0277bd" stroke-width="7"/></g><g class="star" opacity="0"><circle r="34" cy="-60" fill="#fff59d" stroke="#f9a825" stroke-width="5"/></g></g>`);if(!g)return;
 const l=g.querySelector('.hl'),r=g.querySelector('.hr'),st=g.querySelector('.star');
 l.animate([{transform:'translateX(-300px)'},{transform:'translateX(0)'}],{duration:500,easing:'ease-out',fill:'both'});r.animate([{transform:'translateX(300px) scale(-1 1)'},{transform:'translateX(0) scale(-1 1)'}],{duration:500,easing:'ease-out',fill:'both'});
 await sleep(520);sfx('clink');burst();st.animate([{opacity:1,transform:'scale(.3)'},{opacity:1,transform:'scale(2.4)',offset:.5},{opacity:0,transform:'scale(3.2)'}],{duration:700,fill:'forwards'});await sleep(900);g.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>g.remove()};
STAGE_ACTS.fridge=async()=>{const g=inScene('tree','frg',`<g transform="translate(800 535) scale(2)"><rect x="-70" y="-110" width="140" height="230" rx="14" fill="#eceff1" stroke="#607d8b" stroke-width="5"/><path d="M-70 -20 H70" stroke="#607d8b" stroke-width="4"/><rect x="-54" y="-80" width="10" height="40" rx="4" fill="#90a4ae"/><rect x="-54" y="0" width="10" height="50" rx="4" fill="#90a4ae"/><g transform="translate(16 -50)"><rect x="-26" y="-22" width="52" height="44" fill="#fff59d" stroke="#f9a825" stroke-width="2"/></g><g id="fmg" transform="translate(8 -62)"><path d="M-14 0 V10 A14 14 0 0 0 14 10 V0" stroke="#e53935" stroke-width="9" fill="none"/></g></g>`);if(!g)return;popIn(g,600);sfx('pop');const m=g.querySelector('#fmg');m.animate([{transform:'translate(120px,-60px) scale(1)'},{transform:'translate(8px,-62px) scale(1)'}],{duration:700,easing:'ease-in',fill:'backwards'});await sleep(750);sfx('clink');burst();await sleep(400)};
STAGE_ACTS.zip=async()=>{const m=$('#mayil');const cur=parseFloat((m.style.translate||'0').split(' ')[0])||0;sfx('whoosh');await mv(m,cur,-420,500,'ease-in');const zv=m.querySelector('#tkveh');if(zv)flipV(zv,true);sfx('whoosh');await mv(m,-420,0,800,'ease-in-out')};
STAGE_ACTS.tkstep=async()=>{const m=$('#mayil');const cur=parseFloat((m.style.translate||'0').split(' ')[0])||0;
 await mv(m,cur,cur-120,1100,'ease-in-out');m.animate([{transform:'translateY(0)'},{transform:'translateY(-10px)'},{transform:'translateY(0)'}],{duration:260,iterations:3});sfx('bonk');await sleep(800)};

STAGE_ACTS.magin=(o=>async()=>{$('#stage').classList.add('mg');return o()})(STAGE_ACTS.magin);
STAGE_ACTS.sink=async()=>{const m=$('#mayil'),v=m.querySelector('#tkveh');if(!v)return;const r=m.getBoundingClientRect();
 const sh=v.querySelector('ellipse');if(sh)sh.style.opacity='0';
 v.animate([{translate:'0 0'},{translate:'0 22px'}],{duration:600,fill:'forwards'});
 const w=r.width*1.3,h=r.height*.24,d=document.createElement('div');d.id='sinkmud';d.style.cssText=`position:absolute;z-index:2;left:${r.left-(w-r.width)/2}px;top:${r.bottom-h*.55}px;width:${w}px;height:${h}px;pointer-events:none`;
 d.innerHTML='<svg viewBox="0 0 400 100" preserveAspectRatio="none" width="100%" height="100%"><path d="M0 80 Q6 70 24 62 Q34 46 60 50 Q78 30 104 40 Q122 26 150 38 Q176 20 204 34 Q232 18 262 34 Q290 24 312 40 Q338 32 356 52 Q382 56 392 76 Q400 84 394 92 Q350 100 312 93 Q262 99 214 91 Q160 100 110 92 Q56 98 14 91 Q2 86 0 80Z" fill="#6d4c41"/><path d="M26 64 Q36 52 60 54 Q80 36 104 44 Q124 32 150 42 Q176 26 204 38 Q232 24 262 38 Q290 30 312 44 Q336 38 352 56" stroke="#8d6e63" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="90" cy="70" rx="22" ry="7" fill="#5d4037"/><ellipse cx="290" cy="74" rx="26" ry="8" fill="#5d4037"/></svg>';
 $('#stage').appendChild(d);await sleep(300)};
STAGE_ACTS.sinkoff=async()=>{const m=$('#mayil'),v=m&&m.querySelector('#tkveh');
 await m.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).finished;
 const d=$('#sinkmud');if(d)d.remove();if(v)v.getAnimations().forEach(x=>x.cancel());m.style.translate='0px 0px';
 m.getAnimations().forEach(x=>x.cancel());$('#stage').classList.remove('mg')};

/* richer dance for the watch cut: side steps, bounce and a turn for both, in turns */
let danceAn=[];
const danceWatch=()=>{const st=$('#stage');if(!st||st._dw)return;st._dw=1;
 new MutationObserver(()=>{const on=st.classList.contains('dancing');
  if(on&&!danceAn.length){const a=$('#aara'),m=$('#mayil');
   const mk=(el,x,ph)=>el.animate([{translate:'0px 0px',scale:'1 1',offset:0},{translate:`${-x}px -18px`,scale:'1 1',offset:.12},{translate:`${-x}px 0px`,scale:'1 1',offset:.2},{translate:'0px -22px',scale:'1 1',offset:.3},{translate:`${x}px 0px`,scale:'1 1',offset:.42},{translate:`${x}px -18px`,scale:'1 1',offset:.5},{translate:'0px 0px',scale:'1 1',offset:.6},{translate:'0px -26px',scale:'1 1',offset:.68},{translate:'0px -26px',scale:'1 1',offset:.76},{translate:'0px 0px',scale:'1 1',offset:.84},{translate:'0px -18px',scale:'1 1',offset:.92},{translate:'0px 0px',scale:'1 1',offset:1}],{duration:4800,iterations:Infinity,delay:ph});
   danceAn=[mk(a,70,0),mk(m,-90,-2400)]}
  else if(!on&&danceAn.length){danceAn.forEach(x=>x.cancel());danceAn=[]}}).observe(st,{attributes:true,attributeFilter:['class']})};

STAGE_ACTS.trayoff=async()=>{$('#stage').classList.add('notray')};
/* close-up cuts: zoom the picture layers (not caption or cards) onto a spot, in scene units */
const camEls=()=>['#scene','#aara','#mayil','#sinkmud'].map(q=>$(q)).filter(Boolean);
STAGE_ACTS.cam=async(fx,fy,sc=2,ms=450)=>{const sc0=$('#scene').getBoundingClientRect();const X=sc0.left+fx*sc0.width/1600,Y=sc0.top+fy*sc0.height/900;
 const ar=$('#aara');if(ar)ar.style.visibility='hidden';
 const es=camEls();es.forEach(e=>{const r=e.getBoundingClientRect();e.style.transformOrigin=`${X-r.left}px ${Y-r.top}px`});
 await Promise.all(es.map(e=>e.animate([{scale:'1'},{scale:String(sc)}],{duration:ms,easing:'ease-in-out'}).finished));
 es.forEach(e=>{e.style.scale=String(sc);e.getAnimations().forEach(x=>x.cancel())})};
STAGE_ACTS.camoff=async(ms=350)=>{const es=camEls();const sc=es[0]?es[0].style.scale||'1':'1';
 await Promise.all(es.map(e=>e.animate([{scale:sc},{scale:'1'}],{duration:ms,easing:'ease-in-out'}).finished));
 es.forEach(e=>{e.style.scale='';e.style.transformOrigin='';e.getAnimations().forEach(x=>x.cancel())});const ar=$('#aara');if(ar)ar.style.visibility=''};
STAGE_ACTS.camcar=async()=>{const m=$('#mayil'),r=m.getBoundingClientRect(),s=$('#scene').getBoundingClientRect();return STAGE_ACTS.cam((r.left+r.width*.5-s.left)*1600/s.width,(r.bottom+30-s.top)*900/s.height,1.8)};
STAGE_ACTS.camitem=async()=>{const d=MAGD;if(!d)return;return STAGE_ACTS.cam(d.tx+165,d.gy+40,1.7)};
STAGE_ACTS.camspoon=async()=>{const d=MAGD;if(!d)return;return STAGE_ACTS.cam(d.tx+155,d.gy+50,1.6)};
STAGE_ACTS.tkturn=async()=>{const m=$('#mayil'),v=m.querySelector('#tkveh'),d=MAGD;if(!v||!d)return;flipV(v,true);const r=m.getBoundingClientRect();const [tx,ty]=toScene(r.left+12/220*r.width,r.top+150/272*r.height);
 d.tx=tx;d.ty=ty;const rp=$('#mrope');if(rp){rp.setAttribute('x1',tx);rp.setAttribute('y1',ty)}await moveMag(tx+10,ty+60,500)};
STAGE_ACTS.cammud=async()=>STAGE_ACTS.cam(760,760,1.6);

if(typeof doTransform==='function'){const _dt=doTransform;window.doTransform=async function(kind){if(!window.__WATCH)return _dt(kind);
 await gate();const m=$('#mayil');if(!m)return;sfx('clank');
 const hop=()=>m.animate([{transform:'translateY(0)',filter:'none'},{transform:'translateY(-30px)',filter:'brightness(1.7) drop-shadow(0 0 18px #fff)',offset:.5},{transform:'translateY(0)',filter:'none'}],{duration:600,easing:'ease-in-out'});
 const hideSh=on=>{const e=m.querySelector('#tkveh ellipse');if(e)e.style.opacity=on?'0':''};
 hideSh(true);hop();sparksAt(m,10);await sleep(520);sfx('clink');
 const old=m.querySelector('#tkveh');if(old)old.remove();
 if(kind==='robot'){m.classList.remove('veh')}
 else{m.classList.add('veh');m.insertAdjacentHTML('beforeend',`<g id="tkveh" class="${kind}">${VEH[kind]||VEH.car}</g>`);const v=m.querySelector('#tkveh');v.style.transformBox='fill-box';hideSh(true);
  v.querySelectorAll('.wh').forEach((w,i)=>{w.style.transformBox='fill-box';w.style.transformOrigin='50% 50%';w.animate([{transform:'scale(0)'},{transform:'scale(1.3)',offset:.7},{transform:'scale(1)'}],{duration:450,delay:i*140,easing:'ease-out',fill:'backwards'});setTimeout(()=>sfx('pop'),i*140)})}
 hop();sparksAt(m,14);await sleep(700);hideSh(false)}}
})();

/* watch cut: ten red gears laid out as six and four, clear of light and Aara; they can roll in during the line (gearroll) and fly later (gearfind) */
(function(){
const flyPt=()=>{const m=$('#mayil'),r=m.getBoundingClientRect();return toScene(r.left+r.width*.5,r.top+r.height*.5)};
const fly=(el,x0,y0,x1,y1,ms,delay=0,lift=120)=>el.animate([{transform:`translate(${x0}px,${y0}px) scale(1)`,opacity:1},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-lift}px) scale(1.15)`,opacity:1,offset:.5},{transform:`translate(${x1}px,${y1}px) scale(.8)`,opacity:1}],{duration:ms,delay,easing:'ease-in-out',fill:'both'}).finished;
const pos=(i,n)=>[(i<6?420+i*82:420+6*82+60+(i-6)*82),775];
const mk=n=>inScene('tree','gfind',Array.from({length:n},(_,i)=>`<g class="gf">${GEARSVG(0,0,26,"#e53935")}</g>`).join(''));
STAGE_ACTS.gearroll=async()=>{(async()=>{await sleep(700);const n=10,g=mk(n);if(!g)return;sfx('pop');window.__gfroll=1;
 [...g.querySelectorAll('.gf')].forEach((e,i)=>{const[px,py]=pos(i,n);e.animate([{transform:`translate(840px,560px) scale(.2) rotate(0deg)`,opacity:0},{transform:`translate(${(840+px)/2}px,${Math.min(560,py)-120}px) scale(1) rotate(200deg)`,opacity:1,offset:.5},{transform:`translate(${px}px,${py}px) scale(1) rotate(360deg)`,opacity:1}],{duration:800,delay:i*260,easing:'ease-out',fill:'both'})})})()};
STAGE_ACTS.hundredlate=async()=>{setTimeout(()=>{window.__HOLD=1000;STAGE_ACTS.hundred()},4700)};
STAGE_ACTS.gearfind=async(x,y,n)=>{n=Math.max(1,Math.min(14,+n||1));document.querySelectorAll('.bpile').forEach(e=>e.remove());
 let g=document.getElementById('gfind'),pre=!!(g&&g.querySelector('.gf'));
 if(!pre){g=mk(n);if(!g)return;sfx('pop')}
 const els=[...g.querySelectorAll('.gf')];
 if(!pre){els.forEach((e,i)=>{const[px,py]=pos(i,n);e.animate([{transform:`translate(${px}px,${py-80}px) scale(.2)`,opacity:0},{transform:`translate(${px}px,${py}px) scale(1.1)`,opacity:1,offset:.6},{transform:`translate(${px}px,${py}px) scale(1)`}],{duration:700,delay:i*40,easing:'ease-out',fill:'both'})});await sleep(1700+n*40)}
 else await sleep(500);
 const [tx,ty]=flyPt();await Promise.all(els.map((e,i)=>{const[px,py]=pos(i,n);return fly(e,px,py,tx,ty,700,i*60,90)}));sfx('clink');g.remove();window.__gfroll=0};
})();
