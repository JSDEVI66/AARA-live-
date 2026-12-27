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
 m.style.transition='none';m.classList.remove('out');const cv=veh('race');cv.style.transformOrigin='50% 100%';cv.style.transform='scale(1.45)';m.style.translate='-720px 0px';a.style.translate='0px 0px';
 inScene('tree','tlt',LT(1,0,0));
 shake=m.animate([{transform:'translate(0,0)'},{transform:'translate(-3px,2px)'},{transform:'translate(3px,-2px)'},{transform:'translate(-2px,-1px)'},{transform:'translate(0,0)'}],{duration:130,iterations:Infinity});
 sfx('engine');await sleep(1000)};
STAGE_ACTS.hookgo=async()=>{const m=$('#mayil'),a=$('#aara');inScene('tree','tlt',LT(0,0,1));sfx('ding');
 if(shake){shake.cancel();shake=null}
 mv(m,-720,-640,2800,'ease-in');
 const w=a.animate([{translate:'0px 0px'},{translate:'170px -10px',offset:.17},{translate:'320px 0px',offset:.34},{translate:'470px -10px',offset:.51},{translate:'620px 0px',offset:.68},{translate:'780px -10px',offset:.85},{translate:'860px 0px'}],{duration:2500,delay:300,easing:'linear',fill:'forwards'});
 a.style.translate='860px 0px';w.finished.then(()=>{w.cancel()});
 await sleep(700)};
STAGE_ACTS.hookjoin=async()=>{const m=$('#mayil'),a=$('#aara');await mv(m,-640,-400,1500,'ease-out')};
STAGE_ACTS.hookbanner=async()=>{inScene('tree','hkb',`<g transform="translate(600 230)"><rect x="-400" y="-62" width="800" height="124" rx="40" fill="#fff8e1" stroke="#ff7043" stroke-width="8"/><text x="0" y="22" text-anchor="middle" font-family="Baloo 2,Quicksand,sans-serif" font-weight="800" font-size="66" fill="#d84315">Tukku and the Lost Gears</text></g>`);const g=$('#hkb');if(g)popIn(g,500)};
STAGE_ACTS.hookbanneroff=async()=>{const g=$('#hkb');if(g)g.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>g.remove()};
STAGE_ACTS.trayon=async()=>{const st=$('#stage');st.classList.remove('hk');const t=$('#tray');if(t)t.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],{duration:500});sfx('pop')};
const cardBase=(x,lab)=>`<rect x="${x}" y="150" width="440" height="275" rx="26" fill="#fff8e1" stroke="#8d6e63" stroke-width="6"/><text x="${x+220}" y="192" text-anchor="middle" font-family="Baloo 2,Quicksand,sans-serif" font-weight="800" font-size="34" fill="#5d4037">${lab}</text>`;
const gears=(x0,y0,col,n=10)=>Array.from({length:n},(_,i)=>`<g transform="translate(${x0+(i%5)*44} ${y0+Math.floor(i/5)*46})">${G(17,col)}</g>`).join('');
STAGE_ACTS.hookpic=async(w)=>{
 if(w==='off'){['hkc1','hkc2'].forEach(i=>{const g=document.getElementById(i);if(g)g.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).onfinish=()=>g.remove()});return}
 if(w==='town'){
  const shed=`<g transform="translate(130 235)"><rect x="-44" y="0" width="88" height="70" fill="#ef9a9a" stroke="#c62828" stroke-width="4"/><path d="M-54 2 L0 -36 L54 2Z" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/><rect x="-14" y="22" width="28" height="48" fill="#6d4c41"/><text y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#5d4037" font-family="Quicksand,sans-serif">Repair shed</text></g>`;
  const wash=`<g transform="translate(300 235)"><rect x="-54" y="-2" width="108" height="72" fill="#81d4fa" stroke="#0277bd" stroke-width="4"/><rect x="-54" y="-14" width="108" height="16" fill="#0277bd"/><circle cx="-20" cy="36" r="10" fill="#fff" opacity=".8"/><circle cx="12" cy="24" r="8" fill="#fff" opacity=".8"/><circle cx="26" cy="46" r="12" fill="#fff" opacity=".8"/><text y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#01579b" font-family="Quicksand,sans-serif">Car wash</text></g>`;
  const g=inScene('tree','hkc1',`<g transform="translate(-10 -25)">${cardBase(60,'In town')}${shed}${wash}</g><g transform="translate(-10 -25)">${gears(110,362,RED,10)}</g>`);
  if(g){popIn(g,500);const gs=g.querySelectorAll('g');}
  const c=$('#hkc1');if(c)c.animate([{filter:'brightness(1.0)'},{filter:'brightness(1.25) drop-shadow(0 0 18px #ffd54f)'},{filter:'brightness(1.1) drop-shadow(0 0 12px #ffd54f)'}],{duration:900,fill:'forwards'});sfx('pop')}
 if(w==='mud'){
  const c1=$('#hkc1');if(c1)c1.animate([{filter:'brightness(1.1) drop-shadow(0 0 12px #ffd54f)'},{filter:'brightness(.8)'}],{duration:400,fill:'forwards'});
  const g=inScene('tree','hkc2',`<g transform="translate(430 -25)">${cardBase(60,'In the mud')}<ellipse cx="280" cy="300" rx="190" ry="60" fill="#6d4c41"/><ellipse cx="280" cy="290" rx="150" ry="38" fill="#8d6e63"/>${gears(190,258,BLUE,10)}</g>`);
  if(g){popIn(g,500)}
  const c=$('#hkc2');if(c)c.animate([{filter:'brightness(1.0)'},{filter:'brightness(1.25) drop-shadow(0 0 18px #ffd54f)'}],{duration:900,fill:'forwards'});sfx('pop')}
};
STAGE_ACTS.hookhome=async()=>{const m=$('#mayil'),a=$('#aara');
 const mc=parseFloat((m.style.translate||'0').split(' ')[0])||0,ac=parseFloat((a.style.translate||'0').split(' ')[0])||0;
 ['tlt'].forEach(i=>{const g=document.getElementById(i);if(g)g.remove()});
 await Promise.all([mv(m,mc,0,1000),mv(a,ac,0,1000)])};
STAGE_ACTS.hundred=async()=>{const m=$('#mayil');const r=m.getBoundingClientRect(),[cx,cy]=toScene(r.left+r.width*.5,r.top-10);
 const g=inScene('tree','hnd',`<g transform="translate(${cx-60} ${cy-150})"><circle r="120" fill="#fff" stroke="#7e57c2" stroke-width="9"/><text y="34" text-anchor="middle" font-family="Baloo 2,Quicksand,sans-serif" font-weight="800" font-size="104" fill="#5e35b1">100</text></g>`);
 if(!g)return;sfx('pop');popIn(g,400);await sleep(900);
 await g.animate([{transform:'scale(1)',opacity:1},{transform:'scale(1.6)',opacity:0}],{duration:350,fill:'forwards'}).finished;sfx('pop');g.remove()};
/* full power: the same red race car zips across the road and comes back */
STAGE_ACTS.zip=async()=>{const m=$('#mayil');const cur=parseFloat((m.style.translate||'0').split(' ')[0])||0;
 sfx('whoosh');await mv(m,cur,cur+1500,750,'ease-in');m.style.translate=(cur-1500)+'px 0px';sfx('whoosh');await mv(m,cur-1500,cur,750,'ease-out')};
STAGE_ACTS.tkstep=async()=>{const m=$('#mayil');const cur=parseFloat((m.style.translate||'0').split(' ')[0])||0;
 await mv(m,cur,cur-260,1100,'ease-in-out');m.animate([{transform:'translateY(0)'},{transform:'translateY(-10px)'},{transform:'translateY(0)'}],{duration:260,iterations:3});sfx('bonk');await sleep(800)};
})();
