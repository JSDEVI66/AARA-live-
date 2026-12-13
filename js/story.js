/* Aara Live: drawn story moments for Tukku's and Rusty's shows, plus Tukku's transforms.
   Everything the friends say should be something kids can SEE. Steps in the episode files: ["act","name", ...args] and ["transform","car|race|tow|toaster"].
   Pictures are SVG, drawn here (placeholder art). Classic script, loaded after acts.js. */
'use strict';
const SV=SVGNS;
const SCN=()=>$('#scene');
function inScene(host,id,html,at='beforeend'){const h=document.getElementById(host);if(!h)return null;const o=document.getElementById(id);if(o)o.remove();
 const g=document.createElementNS(SV,'g');g.id=id;g.setAttribute('class','actg');g.innerHTML=html;h.appendChild(g);g.style.transformBox='fill-box';return g}
const popIn=(g,ms=500,delay=0)=>{if(g)g.animate([{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1.12)',offset:.7},{opacity:1,transform:'scale(1)'}],{duration:ms,delay,easing:'ease-out',fill:'backwards'})};
const tween=(ms,fn)=>new Promise(res=>{const t0=performance.now();const f=now=>{const t=Math.min(1,(now-t0)/ms);fn(t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2);t<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
const slide=(el,from,to,ms,ease='ease-in-out')=>{el.style.translate=from;const a=el.animate([{translate:from},{translate:to}],{duration:ms,easing:ease});return new Promise(r=>{a.onfinish=()=>{el.style.translate=to;r()}})};
function toScene(cx,cy){const sc=SCN().getBoundingClientRect(),k=Math.max(sc.width/1600,sc.height/900),ox=(sc.width-1600*k)/2,oy=(sc.height-900*k)/2;return [(cx-sc.left-ox)/k,(cy-sc.top-oy)/k]}
function sparksAt(el,n=16){const st=$('#stage'),r=el.getBoundingClientRect(),s0=st.getBoundingClientRect();
 for(let i=0;i<n;i++){const s=document.createElement('span');s.className='xspark';const a=i/n*6.283,d=70+Math.random()*90;
  s.style.left=(r.left-s0.left+r.width*(.2+Math.random()*.6))+'px';s.style.top=(r.top-s0.top+r.height*(.25+Math.random()*.5))+'px';
  s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');st.appendChild(s);setTimeout(()=>s.remove(),1100)}}

/* ---------- Tukku vehicles (drawn inside Tukku's picture, facing left) ---------- */
const WH=(cx,cy,r)=>`<g class="wh"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#263238"/><circle cx="${cx}" cy="${cy}" r="${r*.52}" fill="#cfd8dc"/><g class="spk"><path d="M${cx-r*.5} ${cy}H${cx+r*.5}M${cx} ${cy-r*.5}V${cy+r*.5}" stroke="#78909c" stroke-width="3"/></g></g>`;
const EYES=(x,y,gap,r=7)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="#1b1450"/><circle cx="${x+gap}" cy="${y}" r="${r}" fill="#1b1450"/><circle cx="${x+2}" cy="${y-2}" r="${r*.33}" fill="#fff"/><circle cx="${x+gap+2}" cy="${y-2}" r="${r*.33}" fill="#fff"/></g>`;
const VEH={
 car:`<ellipse cx="110" cy="266" rx="98" ry="6" fill="#0005"/><path d="M12 238 Q10 214 36 210 L62 208 Q76 168 112 164 L158 164 Q190 168 202 208 Q216 212 214 238Z" fill="#29b6f6" stroke="#0d47a1" stroke-width="4" stroke-linejoin="round"/><path d="M80 208 Q90 178 114 174 L152 174 Q174 178 184 208Z" fill="#e1f5fe" stroke="#0d47a1" stroke-width="3"/>${EYES(120,192,26,8)}<path d="M126 204 Q133 210 140 204" stroke="#1b1450" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="24" cy="222" r="8" fill="#fff59d" stroke="#f9a825" stroke-width="2"/><circle cx="118" cy="224" r="8" fill="#ffb300" stroke="#e65100" stroke-width="2"/><path d="M128 154 V140 M122 140 H134" stroke="#546e7a" stroke-width="4"/>${WH(62,242,22)}${WH(172,242,22)}`,
 race:`<ellipse cx="110" cy="266" rx="100" ry="6" fill="#0005"/><path d="M6 242 V228 Q30 214 70 212 Q96 190 132 190 L158 190 Q178 198 190 214 L214 222 V242Z" fill="#e53935" stroke="#7f0000" stroke-width="4" stroke-linejoin="round"/><path d="M104 212 Q116 192 140 192 L154 192 Q164 200 168 212Z" fill="#b3e5fc" stroke="#7f0000" stroke-width="3"/>${EYES(124,203,20,6)}<path d="M16 234 H210" stroke="#fff" stroke-width="6"/><circle cx="84" cy="224" r="11" fill="#fff"/><text x="84" y="230" text-anchor="middle" font-size="16" font-weight="800" fill="#e53935" font-family="Quicksand,sans-serif">1</text><path d="M196 218 V150" stroke="#5d4037" stroke-width="4"/><g class="flag"><path d="M196 150 H228 L220 160 L228 170 H196Z" fill="#fdd835" stroke="#f57f17" stroke-width="2"/></g>${WH(54,244,20)}${WH(172,244,20)}`,
 tow:`<ellipse cx="110" cy="266" rx="100" ry="6" fill="#0005"/><path d="M8 244 V208 Q8 198 20 196 L46 194 L60 162 Q64 156 72 156 L112 156 Q120 156 122 164 V244Z" fill="#fdd835" stroke="#f57f17" stroke-width="4" stroke-linejoin="round"/><path d="M64 194 L74 168 H108 V194Z" fill="#e1f5fe" stroke="#f57f17" stroke-width="3"/>${EYES(78,182,18,5)}<rect x="118" y="204" width="98" height="40" rx="6" fill="#ffb300" stroke="#e65100" stroke-width="4"/><rect x="86" y="146" width="22" height="10" rx="4" fill="#ff7043"/><circle cx="16" cy="222" r="7" fill="#fff59d" stroke="#f9a825" stroke-width="2"/><path d="M140 204 L182 150 L208 150" stroke="#546e7a" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g class="hk"><path d="M208 150 V194" stroke="#37474f" stroke-width="4"/><path d="M208 194 q0 14 11 12 q8 -3 3 -11" stroke="#37474f" stroke-width="5" fill="none" stroke-linecap="round"/></g>${WH(44,246,20)}${WH(150,246,20)}${WH(194,246,20)}`,
 toaster:`<ellipse cx="110" cy="266" rx="88" ry="6" fill="#0005"/><g class="toast"><rect x="60" y="140" width="40" height="44" rx="12" fill="#ffcc80" stroke="#bf7a1a" stroke-width="3"/><rect x="118" y="140" width="40" height="44" rx="12" fill="#ffcc80" stroke="#bf7a1a" stroke-width="3"/></g><rect x="30" y="176" width="160" height="80" rx="24" fill="#cfd8dc" stroke="#546e7a" stroke-width="4"/><rect x="50" y="170" width="60" height="12" rx="6" fill="#37474f"/><rect x="116" y="170" width="60" height="12" rx="6" fill="#37474f"/><rect x="190" y="196" width="12" height="30" rx="6" fill="#455a64"/>${EYES(80,216,44,8)}<path d="M98 234 Q110 242 122 234" stroke="#1b1450" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="48" y="252" width="22" height="10" rx="4" fill="#546e7a"/><rect x="150" y="252" width="22" height="10" rx="4" fill="#546e7a"/>`
};
async function doTransform(kind){
 await gate();const m=$('#mayil');if(!m)return;
 const robot=!m.classList.contains('veh');sfx('clank');
 m.animate([{transform:'none',filter:'none'},{transform:'scale(.6) rotate(360deg)',filter:'brightness(1.8) drop-shadow(0 0 22px #fff)',offset:.4},{transform:'scale(.45) rotate(720deg)',filter:'brightness(2.4) drop-shadow(0 0 34px #ffe082)',offset:.62},{transform:'scale(1.12)',filter:'brightness(1.3)',offset:.85},{transform:'none',filter:'none'}],{duration:2200,easing:'ease-in-out'});
 sparksAt(m,10);await sleep(900);sfx('clink');
 const old=m.querySelector('#tkveh');if(old)old.remove();
 if(kind==='robot'){m.classList.remove('veh')}
 else{m.classList.add('veh');m.insertAdjacentHTML('beforeend',`<g id="tkveh" class="${kind}">${VEH[kind]||VEH.car}</g>`);
  const v=m.querySelector('#tkveh');v.style.transformBox='fill-box';
  v.querySelectorAll('.wh').forEach((w,i)=>{w.style.transformBox='fill-box';w.style.transformOrigin='50% 50%';w.animate([{transform:'scale(0)'},{transform:'scale(1.35)',offset:.7},{transform:'scale(1)'}],{duration:500,delay:i*160,easing:'ease-out',fill:'backwards'});setTimeout(()=>sfx('pop'),i*160)});
  if(kind==='toaster'){const t=v.querySelector('.toast');t.animate([{transform:'translateY(40px)'},{transform:'translateY(40px)',offset:.4},{transform:'translateY(-20px)',offset:.55},{transform:'translateY(0)'}],{duration:1400,delay:700,easing:'ease-out',fill:'backwards'});setTimeout(()=>sfx('ding'),1100)}}
 sparksAt(m,18);await sleep(1300);
}
const spinWheels=(el,on)=>el.classList.toggle('spin',on);

/* ---------- Max, the big tow truck with the stuck magnet ---------- */
const SPOON=(x,y,r)=>`<g class="st" transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="7" ry="10" fill="#e0e6ea" stroke="#607d8b" stroke-width="2"/><rect x="-2.5" y="8" width="5" height="24" rx="2.5" fill="#cfd8dc" stroke="#607d8b" stroke-width="1.5"/></g>`;
const KEYG=(x,y,r)=>`<g class="st" transform="translate(${x} ${y}) rotate(${r})"><circle r="8" fill="none" stroke="#f9a825" stroke-width="4"/><rect x="-2" y="6" width="4" height="26" fill="#f9a825"/><rect x="2" y="22" width="8" height="4" fill="#f9a825"/><rect x="2" y="29" width="6" height="3" fill="#f9a825"/></g>`;
const MAXSVG=(stuff)=>`<svg id="maxveh" viewBox="0 0 300 240" aria-hidden="true"><ellipse cx="150" cy="236" rx="140" ry="7" fill="#0005"/><path class="rope" d="M16 188 H-30" stroke="#37474f" stroke-width="5" stroke-linecap="round" opacity="0"/><path d="M20 202 V152 Q20 140 34 138 L70 134 L88 98 Q92 92 100 92 L150 92 Q160 92 162 102 V202Z" fill="#ff7043" stroke="#bf360c" stroke-width="5" stroke-linejoin="round"/><path d="M94 132 L106 106 H150 V132Z" fill="#e1f5fe" stroke="#bf360c" stroke-width="3"/>${EYES(112,119,24,6)}<path d="M112 148 Q130 162 148 148" stroke="#7f2a10" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="160" y="150" width="132" height="52" rx="6" fill="#ffa726" stroke="#e65100" stroke-width="5"/><text x="226" y="187" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" stroke="#e65100" stroke-width="1.5" font-family="Quicksand,sans-serif">MAX</text><circle cx="26" cy="190" r="7" fill="#fff59d" stroke="#f9a825" stroke-width="2"/><g class="mag" transform="translate(126 94)"><path d="M-22 -50 V-10 A22 22 0 0 0 22 -10 V-50" stroke="#e53935" stroke-width="16" fill="none"/><path d="M-22 -50 V-36 M22 -50 V-36" stroke="#cfd8dc" stroke-width="16"/></g>${stuff||''}${WH(68,208,28)}${WH(198,208,28)}${WH(256,208,28)}</svg>`;
const STUCK=SPOON(104,16,-30)+SPOON(150,10,25)+KEYG(92,-6,-50)+KEYG(158,-12,40)+SPOON(126,-22,5);
function maxPlace(leftPx){const s=$('#maxveh');const h=s.getBoundingClientRect().height;s.style.left=leftPx+'px';return h}
function addMax(stuff){const o=$('#maxveh');if(o)o.remove();$('#stage').insertAdjacentHTML('beforeend',MAXSVG(stuff));const s=$('#maxveh');s.style.width=(s.getBoundingClientRect().height*300/240||300)+'px';return s}
async function actMaxIn(){ // out of the tunnel, magnet buzzing with spoons and keys stuck to it
 const s=addMax(STUCK);const W=$('#stage').getBoundingClientRect().width;s.style.left=(W*.3)+'px';s.style.width=(s.getBoundingClientRect().height*1.25)+'px';
 s.style.transformOrigin='50% 100%';s.animate([{transform:'scale(.15)',opacity:0},{transform:'scale(.7)',opacity:1,offset:.5},{transform:'scale(1)',opacity:1}],{duration:1600,easing:'ease-out',fill:'backwards'});
 sfx('whoosh');await sleep(1700);
 s.querySelectorAll('.st').forEach((e,i)=>{e.animate([{transform:e.getAttribute('transform')},{transform:e.getAttribute('transform')+' translate(0 -4)'}],{duration:260+i*40,iterations:Infinity,direction:'alternate'})});
 s.querySelector('.mag').animate([{filter:'drop-shadow(0 0 0 #fff)'},{filter:'drop-shadow(0 0 14px #ff8a80)'}],{duration:500,iterations:Infinity,direction:'alternate'})}
async function actMaxFree(){const s=$('#maxveh');if(!s)return;
 s.querySelectorAll('.st').forEach((e,i)=>{const t=e.getAttribute('transform');e.getAnimations().forEach(a=>a.cancel());e.animate([{transform:t},{transform:`${t} translate(${(i-2)*30}px ${150+i*6}px) rotate(${i*90}deg)`}],{duration:900,delay:i*90,easing:'ease-in',fill:'forwards'}).onfinish=()=>e.remove()});
 const mg=s.querySelector('.mag');if(mg)mg.getAnimations().forEach(a=>a.cancel());
 for(let i=0;i<4;i++)setTimeout(()=>sfx('clink'),150+i*180);await sleep(1400)}
async function actMaxOut(){const s=$('#maxveh');if(!s)return;spinWheels(s,true);const W=innerWidth;s.animate([{transform:'translateX(0)'},{transform:`translateX(${-W}px)`}],{duration:1500,easing:'ease-in'}).onfinish=()=>s.remove();await sleep(1500)}
async function actMaxIn2(){ // calm Max rolls in from the left
 const s=addMax('');const W=$('#stage').getBoundingClientRect().width;s.style.width=(s.getBoundingClientRect().height*1.25)+'px';s.style.left=(W*.24)+'px';spinWheels(s,true);sfx('honk');
 await new Promise(r=>s.animate([{transform:`translateX(${-W*.5}px)`},{transform:'none'}],{duration:1400,easing:'ease-out'}).onfinish=()=>{spinWheels(s,false);r()})}

/* ---------- Tukku: sputters, clues, magnet lesson, race, tow ---------- */
async function actSputter(){const m=$('#mayil');sfx('bonk');
 m.animate([{transform:'none'},{transform:'translateX(-5px) rotate(-3deg)'},{transform:'translateX(5px) rotate(3deg)'},{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:700});
 const st=$('#stage'),r=m.getBoundingClientRect(),s0=st.getBoundingClientRect();
 for(let i=0;i<4;i++){const p=document.createElement('span');p.className='xspark';p.style.cssText=`left:${r.left-s0.left+r.width*(.3+i*.12)}px;top:${r.top-s0.top+r.height*.3}px;background:#b0bec5;box-shadow:0 0 12px 6px #90a4ae;--dx:${(i-1.5)*20}px;--dy:-70px`;st.appendChild(p);setTimeout(()=>p.remove(),1100)}
 await sleep(900)}
const GEARSVG=(x,y,r,c='#ffb300')=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}" stroke="#e65100" stroke-width="3"/>${Array.from({length:8},(_,i)=>`<rect x="${-r*.16}" y="${-r*1.28}" width="${r*.32}" height="${r*.4}" fill="${c}" stroke="#e65100" stroke-width="2" transform="rotate(${i*45})"/>`).join('')}<circle r="${r*.34}" fill="#fff3e0" stroke="#e65100" stroke-width="2"/></g>`;
async function actGearBox(){ // the gear box with the big M sticker
 const g=inScene('tree','gearbox',`<g transform="translate(-669 93) scale(.85)"><ellipse cx="1450" cy="702" rx="130" ry="12" fill="#0004"/><rect x="1340" y="590" width="220" height="112" rx="8" fill="#a1887f" stroke="#5d4037" stroke-width="5"/><path d="M1340 620 H1560" stroke="#5d4037" stroke-width="3"/>${GEARSVG(1390,570,26)}${GEARSVG(1450,556,32,'#90a4ae')}${GEARSVG(1512,574,24,'#29b6f6')}<g class="stk"><rect x="1370" y="630" width="160" height="62" rx="10" fill="#fff" stroke="#e53935" stroke-width="5"/><text x="1412" y="680" text-anchor="middle" font-size="62" font-weight="800" fill="#e53935" font-family="Quicksand,sans-serif">M</text><text x="1478" y="676" text-anchor="middle" font-size="34" font-weight="800" fill="#37474f" font-family="Quicksand,sans-serif">AX</text></g></g>`);
 popIn(g,600);sfx('pop');const s=g.querySelector('.stk');s.style.transformBox='fill-box';s.style.transformOrigin='50% 50%';
 s.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:700,iterations:3,delay:600});await sleep(700)}
async function actMapCircle(){ // the fixed map, with a red circle around the tunnel
 const g=inScene('tree','tmap',`<g transform="translate(330 90) rotate(-4)"><rect width="330" height="250" rx="12" fill="#fff3d6" stroke="#8d6e63" stroke-width="6"/><path d="M20 190 Q110 150 170 190 T310 170" stroke="#90a4ae" stroke-width="22" fill="none"/><path d="M118 168 V140 Q118 112 150 112 Q182 112 182 140 V168Z" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/><path d="M132 168 V144 Q132 128 150 128 Q168 128 168 144 V168Z" fill="#ffe082"/><ellipse class="rc" cx="150" cy="140" rx="82" ry="62" fill="none" stroke="#e53935" stroke-width="8" stroke-linecap="round" stroke-dasharray="420" stroke-dashoffset="420"/><text x="165" y="232" text-anchor="middle" font-size="28" font-weight="800" fill="#6d4c41" font-family="Quicksand,sans-serif">TUNNEL</text></g>`);
 popIn(g,500);const c=g.querySelector('.rc');c.animate([{strokeDashoffset:420},{strokeDashoffset:0}],{duration:1400,delay:500,easing:'ease-in-out',fill:'forwards'});sfx('pop');await sleep(2000)}
/* magnet lesson (tow truck path) */
let MAGD=null;
function hookPoint(){const r=$('#mayil').getBoundingClientRect();return toScene(r.left+208/220*r.width,r.top+150/272*r.height)}
async function actMagIn(){
 const m=$('#mayil'),r=m.getBoundingClientRect(),want=innerWidth*.64,tipx=r.left+208/220*r.width;
 if(tipx>want){spinWheels(m.querySelector('#tkveh'),true);await slide(m,'0px 0px',(want-tipx)+'px 0px',1300);spinWheels(m.querySelector('#tkveh'),false)}
 const [tx,ty]=hookPoint(),gy=748;const hk=m.querySelector('.hk');if(hk)hk.style.display='none';
 MAGD={tx,ty,gy,mx:tx,my:ty+40,items:[]};
 const g=inScene('pond','magdemo',`<g id="mdI"><g id="mi0" transform="translate(${tx+70} ${gy-8}) rotate(80) scale(1.5)"><ellipse rx="12" ry="17" fill="#e0e6ea" stroke="#607d8b" stroke-width="3"/><rect x="-4" y="14" width="8" height="40" rx="4" fill="#cfd8dc" stroke="#607d8b" stroke-width="2"/></g><g id="mi1" transform="translate(${tx+160} ${gy-10}) rotate(90) scale(1.5)"><circle r="13" fill="none" stroke="#f9a825" stroke-width="6"/><rect x="-3" y="12" width="6" height="40" fill="#f9a825"/><rect x="3" y="38" width="12" height="6" fill="#f9a825"/><rect x="3" y="46" width="9" height="5" fill="#f9a825"/></g><g id="mi2" transform="translate(${tx+250} ${gy-10}) rotate(90) scale(1.5)"><rect x="-6" y="-26" width="12" height="52" rx="3" fill="#e53935" stroke="#7f0000" stroke-width="2"/><path d="M-6 -26 L0 -40 L6 -26Z" fill="#ffcc80" stroke="#7f0000" stroke-width="2"/></g></g><line id="mrope" x1="${tx}" y1="${ty}" x2="${tx}" y2="${ty+40}" stroke="#37474f" stroke-width="5"/><g id="mmag"><path d="M-22 34 V-6 A22 22 0 0 1 22 -6 V34" stroke="#e53935" stroke-width="15" fill="none"/><path d="M-22 34 V20 M22 34 V20" stroke="#cfd8dc" stroke-width="15"/></g>`);
 popIn(g.querySelector('#mdI'),500);sfx('pop');
 await tween(900,t=>{MAGD.my=ty+40+t*(gy-100-ty-40);setMag()});sfx('clink')}
function setMag(){const d=MAGD,mm=$('#mmag'),rp=$('#mrope');if(!mm)return;mm.setAttribute('transform',`translate(${d.mx} ${d.my}) scale(1.6)`);rp.setAttribute('x2',d.mx);rp.setAttribute('y2',d.my-8)}
async function magTo(i){const d=MAGD;const it=$('#mi'+i);const m0=it.transform.baseVal.getItem(0).matrix.e;const from=d.mx;await tween(500,t=>{d.mx=from+(m0-from)*t;setMag()})}
async function magGrab(i,yes){const d=MAGD,it=$('#mi'+i);await magTo(i);
 if(yes){sfx('clank');const m0=it.transform.baseVal.getItem(0).matrix;const sx=m0.e,sy=m0.f;const ty=d.my+66+(i?24:30);
  const tx0=it.getAttribute('transform');
  it.setAttribute('transform',`translate(${sx} ${sy}) rotate(0) scale(1.5)`);
  await tween(450,t=>{it.setAttribute('transform',`translate(${sx} ${sy+(ty-sy)*t}) rotate(${(i? 180:0)*(1-t)}) scale(1.5)`)});it.dataset.up=ty;
  const my0=d.my;await tween(500,t=>{d.my=my0-t*40;it.setAttribute('transform',`translate(${sx} ${ty-t*40}) rotate(0) scale(1.5)`);setMag()})}
 else{await tween(350,t=>{d.my+=t*0});const my0=d.my;await tween(300,t=>{d.my=my0+t*14;setMag()});await tween(300,t=>{d.my=my0+14-t*14;setMag()});sfx('bonk')}}
const actMagSpoon=()=>magGrab(0,true),actMagKey=()=>magGrab(1,true),actMagCrayon=()=>magGrab(2,false);
async function actMagOut(){const d=MAGD;if(!d)return;
 for(const i of [0,1]){const it=$('#mi'+i);if(it&&it.dataset.up){const m0=it.transform.baseVal.getItem(0).matrix;const sx=m0.e,sy=m0.f;await tween(350,t=>it.setAttribute('transform',`translate(${sx} ${sy+(d.gy-8-sy)*t}) rotate(${i?90*t:80*t}) scale(1.5)`));sfx('clink')}}
 await tween(600,t=>{d.mx=d.mx+(d.tx-d.mx)*t;d.my=d.my+(d.ty+40-d.my)*t;setMag()});
 const g=$('#magdemo');if(g)g.remove();const hk=$('#mayil .hk');if(hk)hk.style.display='';MAGD=null}
async function actTowMax(){ // Max rolls in behind Tukku, the hook catches him, and they drive home together
 const m=$('#mayil'),r=m.getBoundingClientRect(),hookX=r.left+216/220*r.width;
 const s=addMax('');const H=s.getBoundingClientRect().height,Wd=H*300/240;s.style.width=Wd+'px';const left=hookX-14*(Wd/300)+6;s.style.left=left+'px';
 spinWheels(s,true);sfx('honk');
 await new Promise(res=>s.animate([{transform:`translateX(${innerWidth*.6}px)`},{transform:'none'}],{duration:1500,easing:'ease-out'}).onfinish=res);
 const rope=s.querySelector('.rope');rope.setAttribute('d','M16 188 H-24');rope.setAttribute('opacity','1');sfx('clank');await sleep(500);
 const tk=m.querySelector('#tkveh');spinWheels(tk,true);spinWheels(s,true);
 const base=parseFloat((m.style.translate||'0').split(' ')[0])||0,D=-(left+Wd+30);
 sfx('honk');
 await Promise.all([slide(m,base+'px 0px',(base+D)+'px 0px',3200,'ease-in'),new Promise(r2=>{s.animate([{transform:'none'},{transform:`translateX(${D}px)`}],{duration:3200,easing:'ease-in'}).onfinish=()=>{s.remove();r2()}})]);
 spinWheels(tk,false);m.style.translate='';
 await slide(m,innerWidth*.5+'px 0px','0px 0px',1300,'ease-out')}
async function actRaceLap(){const m=$('#mayil'),tk=m.querySelector('#tkveh');spinWheels(tk,true);sfx('whoosh');
 await slide(m,'0px 0px',-innerWidth*1.1+'px 0px',1100,'ease-in');await slide(m,innerWidth*.6+'px 0px','0px 0px',1300,'ease-out');spinWheels(tk,false);
 const s=$('#maxveh');if(s)spinWheels(s,false);sfx('honk');await sleep(500)}

/* ---------- Rusty: the clues and the treehouse ---------- */
const HAND=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})" fill="#6d4c41" opacity=".85"><ellipse rx="13" ry="12"/><ellipse cx="-14" cy="-14" rx="4.5" ry="9" transform="rotate(-20 -14 -14)"/><ellipse cx="-5" cy="-20" rx="4.5" ry="10"/><ellipse cx="6" cy="-20" rx="4.5" ry="10"/><ellipse cx="15" cy="-12" rx="4.5" ry="9" transform="rotate(20 15 -12)"/></g>`;
async function actPrints(){ // muddy hand prints that split two ways, and one shiny button
 let h='';for(let i=0;i<7;i++)h+=HAND(70+i*80,746+(i%2)*14,i%2?12:-8);
 for(let i=0;i<5;i++){h+=HAND(660+i*70,722+(i%2)*10,i%2?10:-6);h+=HAND(980+i*60,770+(i%2)*10,i%2?-8:8)}
 h+=`<g transform="translate(618 736)"><circle r="14" fill="#fdd835" stroke="#f9a825" stroke-width="3"/><circle r="6" fill="#fff59d"/></g><path d="M600 758 l60 -26 M600 770 l380 8" stroke="#e53935" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" opacity=".0"/>`;
 const g=inScene('tree','prints',h);if(g)g.animate([{opacity:0},{opacity:1}],{duration:900});sfx('pop');await sleep(900)}
async function actPuddle(x=780){
 const g=inScene('tree','puddle',`<ellipse cx="${x}" cy="752" rx="130" ry="26" fill="#6d4c41"/><ellipse cx="${x-10}" cy="748" rx="100" ry="16" fill="#8d6e63"/>${[-60,-10,40].map((d,i)=>`<g transform="translate(${x+d} ${742+(i%2)*6})"><circle r="15" fill="${i===1?'#8d6e63':'#fdd835'}" stroke="#f9a825" stroke-width="3"/><path d="M0 -8 L2.4 -2.5 8 -2.5 3.6 1 5.2 7 0 3.5 -5.2 7 -3.6 1 -8 -2.5 -2.4 -2.5Z" fill="${i===1?'#6d4c41':'#fff59d'}"/></g>`).join('')}<g fill="#8d6e63"><circle cx="${x-90}" cy="728" r="5"/><circle cx="${x+100}" cy="730" r="4"/></g>`);
 popIn(g,500);sfx('pop');await sleep(700)}
async function actHair(){ // a close-up of the clue: a fluffy gray hair with a black stripe stuck to a badge
 const g=inScene('tree','hairclue',`<g transform="translate(300 250)"><circle r="150" fill="#fffde7" stroke="#8d6e63" stroke-width="14"/><path d="M122 122 L220 220" stroke="#6d4c41" stroke-width="26" stroke-linecap="round"/><circle r="64" fill="#fdd835" stroke="#f9a825" stroke-width="6"/><path d="M0 -38 L11 -12 L40 -12 L16 6 L25 34 L0 18 L-25 34 L-16 6 L-40 -12 L-11 -12Z" fill="#fff59d"/><path d="M-120 -30 Q-60 -90 0 -20 Q60 40 120 -30" stroke="#9e9e9e" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-60 -76 Q-30 -82 -10 -62" stroke="#263238" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-110 -50 l-10 -14 M-90 -66 l-6 -16 M90 -4 l14 -10" stroke="#9e9e9e" stroke-width="5" stroke-linecap="round"/></g>`);
 popIn(g,500);sfx('pop');await sleep(900);setTimeout(()=>{const h=$('#hairclue');if(h)h.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).onfinish=()=>h.remove()},4500)}
async function actTailPrint(){ // a stripy ringed tail print on the ground near the gate
 let b='';for(let i=0;i<7;i++)b+=`<ellipse cx="${200+i*30}" cy="${i%2?0:-2}" rx="14" ry="${26-i*1.6}" fill="${i%2?'#212121':'#9e9e9e'}" opacity=".85" transform="rotate(${i*-3} ${200+i*30} 0)"/>`;
 const g=inScene('gate','tailprint',`<g transform="translate(1000 748) scale(1.1)"><path d="M180 6 Q310 -14 430 22" stroke="#6d4c41" stroke-width="3" fill="none" opacity="0"/>${b}</g>${HAND(560,736,-10)}${HAND(640,748,10)}${HAND(1250,738,-8)}`);
 popIn(g,500);sfx('pop');await sleep(900)}
const TH={gate:[520,36,.95],pond:[1040,36,.95]};
const thWrap=(w,inner)=>`<g transform="translate(${TH[w][0]} ${TH[w][1]}) scale(${TH[w][2]})">${inner}</g>`;
function treeHouse(idp){return `<rect x="-34" y="300" width="68" height="420" fill="#6d4c41" stroke="#3e2723" stroke-width="5"/><g fill="#388e3c" stroke="#1b5e20" stroke-width="4"><circle cx="-90" cy="250" r="90"/><circle cx="0" cy="190" r="110"/><circle cx="90" cy="250" r="90"/><circle cx="-30" cy="290" r="70"/></g><g><rect x="-110" y="300" width="220" height="14" fill="#8d6e63" stroke="#3e2723" stroke-width="4"/><rect x="-94" y="214" width="188" height="88" fill="#bcaaa4" stroke="#3e2723" stroke-width="5"/><path d="M-110 214 L0 150 L110 214Z" fill="#e53935" stroke="#7f0000" stroke-width="5"/><rect x="-22" y="240" width="44" height="62" rx="6" fill="#5d4037" stroke="#3e2723" stroke-width="4"/><rect x="42" y="232" width="40" height="36" fill="#ffe082" stroke="#3e2723" stroke-width="4"/><g class="twk" fill="#fff59d"><path d="M-80 180 l5 -14 5 14 14 5 -14 5 -5 14 -5 -14 -14 -5Z"/><path d="M70 150 l4 -10 4 10 10 4 -10 4 -4 10 -4 -10 -10 -4Z"/></g></g>${ladder(-70,314,396,idp)}`}
function ladder(x,y,len,idp){let r=`<path id="${idp}ladder" d="M${x-14} ${y} V${y+len} M${x+14} ${y} V${y+len}" stroke="#8d6e63" stroke-width="7" fill="none" stroke-linecap="round"/>`;for(let i=0;i<9;i++)r+=`<path d="M${x-14} ${y+20+i*(len-30)/8} H${x+14}" stroke="#a1887f" stroke-width="6" stroke-linecap="round"/>`;return r}
const KITTEN=`<g class="kit"><circle r="24" fill="#bdbdbd" stroke="#616161" stroke-width="3"/><path d="M-20 -12 L-18 -34 L-4 -20Z M20 -12 L18 -34 L4 -20Z" fill="#bdbdbd" stroke="#616161" stroke-width="3"/><circle cx="-8" cy="-2" r="4" fill="#222"/><circle cx="8" cy="-2" r="4" fill="#222"/><path d="M-4 8 L0 12 L4 8" stroke="#e57373" stroke-width="3" fill="none"/><g class="paw"><ellipse cx="30" cy="-10" rx="8" ry="12" fill="#bdbdbd" stroke="#616161" stroke-width="3" transform="rotate(25 30 -10)"/></g></g>`;
async function actTreeHouse(where='gate'){ // the big tree with a sparkling treehouse, Mittens waving, and a ladder
 const g=inScene(where,'treehouse',thWrap(where,treeHouse('th')+`<g transform="translate(0 266) scale(1.15)">${KITTEN}</g>`));if(!g)return;
 const paw=g.querySelector('.paw');paw.style.transformBox='fill-box';paw.style.transformOrigin='0% 100%';paw.animate([{transform:'rotate(0)'},{transform:'rotate(-35deg)'}],{duration:350,iterations:Infinity,direction:'alternate'});
 g.querySelectorAll('.twk').forEach(e=>{e.style.transformBox='fill-box';e.style.transformOrigin='50% 50%';e.animate([{opacity:1,transform:'scale(1)'},{opacity:.3,transform:'scale(.6)'}],{duration:600,iterations:Infinity,direction:'alternate'})});
 popIn(g,700);sfx('chime');await sleep(900)}
async function actLadders(a,b){ // two ladders, each with its number
 const A=parseInt(a)||0,B=parseInt(b)||0;
 const mk=(x,n,hgt,col)=>`<g transform="translate(${x} 0)"><path d="M-30 ${712-hgt} V712 M30 ${712-hgt} V712" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>${Array.from({length:7},(_,i)=>`<path d="M-30 ${712-hgt+24+i*(hgt-36)/6} H30" stroke="#a1887f" stroke-width="8" stroke-linecap="round"/>`).join('')}<g transform="translate(0 ${712-hgt-46})"><rect x="-56" y="-34" width="112" height="64" rx="14" fill="#fff" stroke="${col}" stroke-width="6"/><text y="20" text-anchor="middle" font-size="52" font-weight="800" fill="${col}" font-family="Quicksand,sans-serif">${n}</text></g></g>`;
 const g=inScene('gate','ladders',mk(250,A,250,'#1e88e5')+mk(1350,B,250,'#e53935'));popIn(g,500);sfx('pop');await sleep(800)}
function raccoonSVG(){return `<g class="rac"><path class="rtail" d="M-34 20 Q-80 10 -74 -40 Q-70 -62 -50 -50" fill="none" stroke="#757575" stroke-width="26" stroke-linecap="round"/><path d="M-34 20 Q-80 10 -74 -40" fill="none" stroke="#212121" stroke-width="26" stroke-linecap="round" stroke-dasharray="10 14" opacity=".9"/><ellipse cx="0" cy="22" rx="34" ry="40" fill="#9e9e9e" stroke="#424242" stroke-width="3"/><circle cy="-34" r="30" fill="#9e9e9e" stroke="#424242" stroke-width="3"/><path d="M-26 -52 L-22 -74 L-8 -58Z M26 -52 L22 -74 L8 -58Z" fill="#9e9e9e" stroke="#424242" stroke-width="3"/><path d="M-28 -40 Q0 -54 28 -40 Q22 -24 0 -26 Q-22 -24 -28 -40Z" fill="#263238"/><circle cx="-11" cy="-37" r="5" fill="#fff"/><circle cx="11" cy="-37" r="5" fill="#fff"/><circle cx="-11" cy="-37" r="2.4" fill="#111"/><circle cx="11" cy="-37" r="2.4" fill="#111"/><ellipse cy="-24" rx="6" ry="4.5" fill="#111"/><path d="M-6 -16 Q0 -10 6 -16" stroke="#424242" stroke-width="2.5" fill="none"/></g>`}
async function actRaccoon(){ // Rascal peeks out of the treehouse window holding the shiny badges
 if(!$('#pond #treehouse'))await actTreeHouse('pond');
 const g=inScene('pond','rascal',thWrap('pond',`<g transform="translate(66 250) scale(.62)">${raccoonSVG()}<g transform="translate(30 16)">${[0,1,2].map(i=>`<circle cx="${i*20}" cy="${-i*4}" r="11" fill="#fdd835" stroke="#f9a825" stroke-width="3"/>`).join('')}</g></g>`));
 g.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:700,easing:'ease-out'});sfx('pop');await sleep(900)}
async function actRaccoonClimb(){ // Rascal climbs down the ladder, hand over hand
 if(!$('#pond #treehouse'))await actTreeHouse('pond');const rs=$('#rascal');if(rs)rs.parentNode.removeChild(rs);
 const g=inScene('pond','rclimb',thWrap('pond','<g class="cl"><g transform="scale(.5)">'+raccoonSVG()+'</g></g>'));const c=g.querySelector('.cl');
 sfx('whoosh');
 await tween(4200,t=>{const y=330+(690-330)*t,sw=Math.sin(t*28)*5;c.setAttribute('transform',`translate(${-70+sw} ${y})`)});
 sfx('pop');await sleep(300)}
async function actNoProp(){const p=document.getElementById('propg');if(p){p.animate([{opacity:1},{opacity:0}],{duration:900,fill:'forwards'}).onfinish=()=>p.remove()}await sleep(700)}
Object.assign(STAGE_ACTS,{sputter:actSputter,gearbox:actGearBox,mapcircle:actMapCircle,maxin:actMaxIn,maxfree:actMaxFree,maxout:actMaxOut,maxin2:actMaxIn2,magin:actMagIn,magspoon:actMagSpoon,magkey:actMagKey,magcrayon:actMagCrayon,magout:actMagOut,towmax:actTowMax,racelap:actRaceLap,
 prints:actPrints,puddle:actPuddle,hair:actHair,tailprint:actTailPrint,treehouse:actTreeHouse,ladders:actLadders,raccoon:actRaccoon,raccoonclimb:actRaccoonClimb,noprop:actNoProp});
/* the transform step */
const _runStepsS=runSteps;
runSteps=async function(steps,node){
 for(const s of steps){
  if(s[0]==='transform'){try{await doTransform(s[1]||'car')}catch(e){console.error(e)}}
  else await _runStepsS([s],node);
 }
};
/* a fresh show starts with a plain robot, no leftovers */
const _playS=play;
play=async function(){const m=$('#mayil');if(m){m.classList.remove('veh')}return _playS.apply(this,arguments)};
