/* Tukku YouTube watch cut: slow-race opening, picture cards, race-car zip, "100" bubble. Classic script, loaded after ep7.js. */
'use strict';
(function(){
const RED='#e53935',BLUE='#1e88e5';
const G=(r,c)=>GEARSVG(0,0,r,c);
const veh=(kind)=>{const m=$('#mayil');m.classList.add('veh');const o=m.querySelector('#tkveh');if(o)o.remove();m.insertAdjacentHTML('beforeend',`<g id="tkveh" class="${kind}">${VEH[kind]}</g>`);const v=m.querySelector('#tkveh');v.style.transformBox='fill-box';return v};
const set=(el,x)=>{el.style.translate=x+'px 0px'};
const mv=(el,x0,x1,ms,ease='ease-in-out')=>{el.style.translate=x1+'px 0px';return el.animate([{translate:x0+'px 0px'},{translate:x1+'px 0px'}],{duration:ms,easing:ease}).finished};
let shake=null,lights=null;
const LT=(red,yel,grn)=>[[428,red],[470,yel],[512,grn]].map(([cy,on])=>on?'':`<circle cx="428" cy="${cy}" r="17" fill="#263238"/>`).join('');
STAGE_ACTS.hookstart=async()=>{const st=$('#stage');st.classList.add('hk');const a=$('#aara'),m=$('#mayil');
 try{clear()}catch(e){}
 m.style.transition='none';m.classList.remove('out');a.style.position='absolute';a.style.zIndex=6;const cv=veh('race');cv.style.transformOrigin='50% 100%';cv.style.transform='scale(1.9)';m.style.translate='-690px 0px';a.style.translate='0px 0px';
 inScene('tree','tlt',LT(1,0,0));
 shake=m.animate([{transform:'translate(0,0)'},{transform:'translate(-3px,2px)'},{transform:'translate(3px,-2px)'},{transform:'translate(-2px,-1px)'},{transform:'translate(0,0)'}],{duration:130,iterations:Infinity});
 sfx('engine');await sleep(1000)};
STAGE_ACTS.hookgo=async()=>{const m=$('#mayil'),a=$('#aara');inScene('tree','tlt',LT(0,0,1));sfx('ding');
 if(shake){shake.cancel();shake=null}
 mv(m,-690,-630,2800,'ease-in');
 const w=a.animate([{translate:'0px 0px'},{translate:'170px -10px',offset:.17},{translate:'320px 0px',offset:.34},{translate:'470px -10px',offset:.51},{translate:'620px 0px',offset:.68},{translate:'780px -10px',offset:.85},{translate:'860px 0px'}],{duration:2500,delay:300,easing:'linear',fill:'both'});
 a.style.translate='860px 0px';w.finished.then(()=>{w.cancel()});
 await sleep(700)};
STAGE_ACTS.hookjoin=async()=>{const m=$('#mayil'),a=$('#aara');await mv(m,-630,-380,1500,'ease-out')};
STAGE_ACTS.hookbanner=async()=>{inScene('tree','hkb',`<g transform="translate(600 230)"><rect x="-400" y="-62" width="800" height="124" rx="40" fill="#fff8e1" stroke="#ff7043" stroke-width="8"/><text x="0" y="22" text-anchor="middle" font-family="Baloo 2,Quicksand,sans-serif" font-weight="800" font-size="66" fill="#d84315">Tukku and the Lost Gears</text></g>`);const g=$('#hkb');if(g)popIn(g,500)};
STAGE_ACTS.hookbanneroff=async()=>{const g=$('#hkb');if(g)g.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>g.remove()};
STAGE_ACTS.trayon=async()=>{const st=$('#stage');st.classList.remove('hk');const t=$('#tray');if(t)t.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],{duration:500});sfx('pop')};
const cardBase=(x,lab)=>`<rect x="${x}" y="150" width="440" height="275" rx="26" fill="#fff8e1" stroke="#8d6e63" stroke-width="6"/>`;
const gears=(x0,y0,col,n=10)=>Array.from({length:n},(_,i)=>`<g transform="translate(${x0+(i%5)*54} ${y0+Math.floor(i/5)*56})">${G(21,col)}</g>`).join('');
STAGE_ACTS.hookpic=async(w)=>{
 if(w==='off'){['hkc1','hkc2'].forEach(i=>{const g=document.getElementById(i);if(g)g.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).onfinish=()=>g.remove()});return}
 if(w==='town'){
  const shed=`<g transform="translate(130 215)"><rect x="-44" y="0" width="88" height="70" fill="#ef9a9a" stroke="#c62828" stroke-width="4"/><path d="M-54 2 L0 -36 L54 2Z" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/><rect x="-14" y="22" width="28" height="48" fill="#6d4c41"/><text y="96" text-anchor="middle" font-size="26" font-weight="800" fill="#5d4037" font-family="Quicksand,sans-serif">Repair shed</text></g>`;
  const wash=`<g transform="translate(300 215)"><rect x="-54" y="-2" width="108" height="72" fill="#81d4fa" stroke="#0277bd" stroke-width="4"/><rect x="-54" y="-14" width="108" height="16" fill="#0277bd"/><circle cx="-20" cy="36" r="10" fill="#fff" opacity=".8"/><circle cx="12" cy="24" r="8" fill="#fff" opacity=".8"/><circle cx="26" cy="46" r="12" fill="#fff" opacity=".8"/><text y="96" text-anchor="middle" font-size="26" font-weight="800" fill="#01579b" font-family="Quicksand,sans-serif">Car wash</text></g>`;
  const g=inScene('tree','hkc1',`<g transform="translate(-10 -25)">${cardBase(60,'In town')}${shed}${wash}</g><g transform="translate(-10 -25)">${gears(100,352,RED,10)}</g>`);
  if(g){popIn(g,500);const gs=g.querySelectorAll('g');}
  const c=$('#hkc1');if(c)c.animate([{filter:'brightness(1.0)'},{filter:'brightness(1.25) drop-shadow(0 0 18px #ffd54f)'},{filter:'brightness(1.1) drop-shadow(0 0 12px #ffd54f)'}],{duration:900,fill:'forwards'});sfx('pop')}
 if(w==='mud'){
  const c1=$('#hkc1');if(c1)c1.animate([{filter:'brightness(1.1) drop-shadow(0 0 12px #ffd54f)'},{filter:'brightness(.8)'}],{duration:400,fill:'forwards'});
  const g=inScene('tree','hkc2',`<g transform="translate(430 -25)">${cardBase(60,'In the mud')}<ellipse cx="280" cy="300" rx="190" ry="60" fill="#6d4c41"/><ellipse cx="280" cy="290" rx="150" ry="38" fill="#8d6e63"/>${gears(150,236,BLUE,10)}</g>`);
  if(g){popIn(g,500)}
  const c=$('#hkc2');if(c)c.animate([{filter:'brightness(1.0)'},{filter:'brightness(1.25) drop-shadow(0 0 18px #ffd54f)'}],{duration:900,fill:'forwards'});sfx('pop')}
};
STAGE_ACTS.hookhome=async()=>{try{$('#aara').style.zIndex=''}catch(e){};const m=$('#mayil'),a=$('#aara');
 const mc=parseFloat((m.style.translate||'0').split(' ')[0])||0,ac=parseFloat((a.style.translate||'0').split(' ')[0])||0;
 ['tlt'].forEach(i=>{const g=document.getElementById(i);if(g)g.remove()});
 await Promise.all([mv(m,mc,0,1000),mv(a,ac,0,1000)])};
STAGE_ACTS.hundred=async()=>{const m=$('#mayil');const r=m.getBoundingClientRect(),[cx,cy]=toScene(r.left+r.width*.5,r.top-10);
 const g=inScene('tree','hnd',`<g transform="translate(${cx-60} ${cy-150})"><circle r="120" fill="#fff" stroke="#7e57c2" stroke-width="9"/><text y="34" text-anchor="middle" font-family="Baloo 2,Quicksand,sans-serif" font-weight="800" font-size="104" fill="#5e35b1">100</text></g>`);
 if(!g)return;sfx('pop');popIn(g,400);await sleep(900);
 await g.animate([{transform:'scale(1)',opacity:1},{transform:'scale(1.6)',opacity:0}],{duration:350,fill:'forwards'}).finished;sfx('pop');g.remove()};

STAGE_ACTS.capoff=async()=>{const c=$('#cap');if(c)c.innerHTML=''};
STAGE_ACTS.magitem=(orig=>async(n)=>{if(window.__WATCH&&typeof MITEM!=='undefined'&&!MITEM._b){MITEM._b=1;MITEM.gear=MITEM.gear.replace(/#ffb300/g,'#1e88e5').replace(/#e65100/g,'#0d47a1').replace(/#fff3e0/g,'#e3f2fd')}return orig(n)})(STAGE_ACTS.magitem);
STAGE_ACTS.gearmerge=async()=>{const e=document.getElementById('mi_gear');if(e)e.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>e.remove()};
STAGE_ACTS.hifive=async()=>{const g=inScene('tree','hf5',`<g transform="translate(800 300)"><g class="hl"><path d="M-200 40 Q-210 -20 -170 -40 L-160 -110 Q-150 -130 -135 -110 L-130 -50 L-120 -140 Q-108 -160 -96 -138 L-90 -50 L-78 -126 Q-66 -142 -56 -120 L-54 -40 L-40 -90 Q-30 -104 -20 -88 L-24 20 Q-30 90 -90 100 Q-190 100 -200 40Z" fill="#ffcc80" stroke="#e65100" stroke-width="7" transform="translate(0 0)"/></g><g class="hr" transform="scale(-1 1)"><path d="M-200 40 Q-210 -20 -170 -40 L-160 -110 Q-150 -130 -135 -110 L-130 -50 L-120 -140 Q-108 -160 -96 -138 L-90 -50 L-78 -126 Q-66 -142 -56 -120 L-54 -40 L-40 -90 Q-30 -104 -20 -88 L-24 20 Q-30 90 -90 100 Q-190 100 -200 40Z" fill="#b3e5fc" stroke="#0277bd" stroke-width="7"/></g><g class="star" opacity="0"><circle r="34" cy="-60" fill="#fff59d" stroke="#f9a825" stroke-width="5"/></g></g>`);if(!g)return;
 const l=g.querySelector('.hl'),r=g.querySelector('.hr'),st=g.querySelector('.star');
 l.animate([{transform:'translateX(-300px)'},{transform:'translateX(0)'}],{duration:500,easing:'ease-out',fill:'both'});r.animate([{transform:'translateX(300px) scale(-1 1)'},{transform:'translateX(0) scale(-1 1)'}],{duration:500,easing:'ease-out',fill:'both'});
 await sleep(520);sfx('clink');burst();st.animate([{opacity:1,transform:'scale(.3)'},{opacity:1,transform:'scale(2.4)',offset:.5},{opacity:0,transform:'scale(3.2)'}],{duration:700,fill:'forwards'});await sleep(900);g.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>g.remove()};
STAGE_ACTS.fridge=async()=>{const g=inScene('tree','frg',`<g transform="translate(800 400) scale(2)"><rect x="-70" y="-110" width="140" height="230" rx="14" fill="#eceff1" stroke="#607d8b" stroke-width="5"/><path d="M-70 -20 H70" stroke="#607d8b" stroke-width="4"/><rect x="-54" y="-80" width="10" height="40" rx="4" fill="#90a4ae"/><rect x="-54" y="0" width="10" height="50" rx="4" fill="#90a4ae"/><g transform="translate(16 -50)"><rect x="-26" y="-22" width="52" height="44" fill="#fff59d" stroke="#f9a825" stroke-width="2"/></g><g id="fmg" transform="translate(8 -62)"><path d="M-14 0 V10 A14 14 0 0 0 14 10 V0" stroke="#e53935" stroke-width="9" fill="none"/></g></g>`);if(!g)return;popIn(g,600);sfx('pop');const m=g.querySelector('#fmg');m.animate([{transform:'translate(120px,-60px) scale(1)'},{transform:'translate(8px,-62px) scale(1)'}],{duration:700,easing:'ease-in',fill:'backwards'});await sleep(750);sfx('clink');burst();await sleep(400)};
STAGE_ACTS.zip=async()=>{const m=$('#mayil');const cur=parseFloat((m.style.translate||'0').split(' ')[0])||0;sfx('whoosh');await mv(m,cur,-420,500,'ease-in');sfx('whoosh');await mv(m,-420,140,600,'ease-in-out');sfx('whoosh');await mv(m,140,0,500,'ease-out')};
STAGE_ACTS.tkstep=async()=>{const m=$('#mayil');const cur=parseFloat((m.style.translate||'0').split(' ')[0])||0;
 await mv(m,cur,cur-260,1100,'ease-in-out');m.animate([{transform:'translateY(0)'},{transform:'translateY(-10px)'},{transform:'translateY(0)'}],{duration:260,iterations:3});sfx('bonk');await sleep(800)};
})();
