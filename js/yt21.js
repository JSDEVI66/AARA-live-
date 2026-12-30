/* Tukku and the Lost Gears: v20 YouTube watch cut, one standalone page (no app). Real-time timeline, logs voices and sfx for the mixer. */
'use strict';
const NS='http://www.w3.org/2000/svg',TT=+(new URLSearchParams(location.search).get('T')||window.__T||1),PREV=!!new URLSearchParams(location.search).get('prev');
const $=q=>document.querySelector(q),LG=(k,v)=>{try{window.__log&&window.__log(k,v)}catch(e){}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms*TT));
const fnv=s=>{let h=0x811c9dc5;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
const W=$('#world'),BG=$('#bg'),MID=$('#mid'),CH=$('#chars'),FG=$('#fg'),HUD=$('#hud');
const mk=(html,par=MID,tag='g')=>{const g=document.createElementNS(NS,tag);g.innerHTML=html;par.appendChild(g);return g};
const clear=p=>{while(p.firstChild)p.removeChild(p.firstChild)};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const tween=(ms,fn,e=ease)=>new Promise(res=>{const d=Math.max(1,ms*TT),t0=performance.now();const f=now=>{const u=Math.min(1,(now-t0)/d);fn(e(u),u);u<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
const anim=(el,kf,o={})=>{const a=el.animate(kf,{duration:Math.max(1,(o.d||300)*TT),delay:(o.delay||0)*TT,easing:o.e||'ease-in-out',fill:'both',iterations:o.it||1});return a.finished};
const fx=n=>LG('fx',{n});
const cpWait=window.__cp;const cp=async n=>{if(PREV&&window.__cp){await window.__cp(n)}};
const T3=(el,x,y,s=1,r=0)=>el.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const img=(f,x,y,w,h,extra='')=>`<image href="art/${f}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
const GI=(cx,cy,d,k='blue')=>img(`tukku/gear-${k==='bluemud'?'mudthick':k}-hd.webp`,cx-d/2,cy-d/2,d,d);
const GR=1.0;/* gear size multiplier */
/* ---------- voices ---------- */
const DIR={a:'audio/aara-girl-v2/',t:'audio/tukku-v2/'};
const DUR={};const dur=f=>DUR[f]||(DUR[f]=new Promise(r=>{const a=new Audio(f);a.preload='metadata';a.onloadedmetadata=()=>r((a.duration||1)*1000);a.onerror=()=>r(0);setTimeout(()=>r(0),2500)}));
let speaker=null;
const poses={a:'aara/girl-',t:'friends/tukku-'};
const setPose=(w,p)=>{const e=$('#'+(w==='a'?'aaraimg':'tkimg'));if(e)e.setAttribute('href',`art/${poses[w]}${p}.webp`)};
const cap=t=>{const c=$('#cap');if(!t){c.style.display='none';return}c.textContent=t;c.style.display='block'};
const chop=x=>(x.includes(', or ')||(x.match(/,/g)||[]).length>=3)?x.split(/(?<=,)\s+/).map(c=>c.trim()):[x];
const splitA=t=>t.split(/(?<=[.!?])\s+/).flatMap(x=>chop(x.trim()));
const capChunks=(str,max=44)=>{const atoms=[];for(const x of str.split(/(?<=[.!?])\s+/))for(const y of x.split(/(?<=,)\s+/))atoms.push(y.trim());
 const sp=c=>{if(c.length<=max+6)return[c];const m=c.length/2;const i=c.lastIndexOf(' ',m+6),j=c.indexOf(' ',m);const k=(i>0&&(j<0||m-i<=j-m))?i:j;return k<0?[c]:[...sp(c.slice(0,k)),...sp(c.slice(k+1))]};
 const parts=atoms.flatMap(sp);const out=[];let cur='';for(const q of parts){const n=(cur?cur+' ':'')+q;if(n.length<=max)cur=n;else{if(cur)out.push(cur);cur=q}}if(cur)out.push(cur);return out};
async function say(who,text,o={}){
 let files=[[(o.file||(DIR[who]+fnv(text)+'.mp3'))]];let ms=await dur(files[0][0]);let parts=[text];
 if(!ms&&who==='a'&&!o.file){parts=splitA(text);const ds=[];for(const p of parts)ds.push(await dur(DIR.a+fnv(p)+'.mp3'));if(ds.every(x=>x>0)){files=parts.map(p=>[DIR.a+fnv(p)+'.mp3']);ms=-1;var dss=ds}}
 else if(!ms){if(!PREV)LG('MISSING',{who,text})}
 const shown=o.capt||text;const chunks=capChunks(shown);const capT=[];if(!o.nocap){cap(chunks[0]);const D=ms===-1?dss.reduce((x,y)=>x+y,0):(ms||600);const tot=chunks.reduce((x,y)=>x+y.length,0);let cum=chunks[0].length;for(let k=1;k<chunks.length;k++){const c=chunks[k],at=cum/tot*D;capT.push(setTimeout(()=>cap(c),at*TT));cum+=c.length}}
 const base=o.pose||'talk';let on=true;const alt=o.alt||(base==='talk'?'neutral':base);if(base!=='talk'&&!o.mute)setPose(who,base);const tid=setInterval(()=>{if(o.mute)return;setPose(who,on?base:alt);on=!on},230*Math.max(TT,.05));
 if(ms===-1){for(let i=0;i<files.length;i++){LG('voice',{f:files[i][0],ms:dss[i]});await sleep(dss[i]+(i===files.length-1?(o.gap??120):40))}}
 else{LG('voice',{f:files[0][0],ms});await sleep((ms||600)+(o.gap??120))}
 clearInterval(tid);capT.forEach(clearTimeout);setPose(who,o.rest||'neutral');if(o.keep!==true&&!o.nocap)cap('');
}
const A=(t,o)=>say('a',t,o),Tk=(t,o)=>say('t',t,o);
const sayAll=async(who,arr,o)=>{for(const t of arr)await say(who,t,{...o,gap:60})};
/* ---------- characters ---------- */
function mkChars(){clear(CH);
 const t=mk(`<image id="tkimg" href="art/friends/tukku-neutral.webp" x="-135" y="-380" width="270" height="380"/><g id="tkcar" style="display:none"></g>`,CH);t.id='tk';
 const a=mk(`<image id="aaraimg" href="art/aara/girl-neutral.webp" x="-131" y="-380" width="262" height="380"/><g id="halo" opacity="0"><image href="art/halo-stars-only.png" x="-75" y="-400" width="138" height="69"/></g>`,CH);a.id='aara';
 T3(a,-300,835);T3(t,-300,835);return[a,t]}
const aara=()=>$('#aara'),tk=()=>$('#tk');
const place=(el,x,y=835,s=1)=>T3(el,x,y,s);
const slideX=(el,x0,x1,ms,y=835,e=ease)=>tween(ms,u=>T3(el,x0+(x1-x0)*u,y),e);
async function halo(){const h=$('#halo');if(!h)return;h.setAttribute('opacity','1');await anim(h,[{opacity:1,scale:'1'},{opacity:.55,scale:'.94',offset:.25},{opacity:1,scale:'1.08',offset:.5},{opacity:.55,scale:'.94',offset:.75},{opacity:1,scale:'1'}],{d:3200,e:'ease-in-out'});h.getAnimations().forEach(a=>a.cancel());h.setAttribute('opacity','0')}
/* ---------- overlays ---------- */
async function flash(inMs=220,hold=60,outMs=260,mid){const f=$('#flash');fx('whoosh');await anim(f,[{opacity:0},{opacity:1}],{d:inMs});if(mid)await mid();await sleep(hold);await anim(f,[{opacity:1},{opacity:0}],{d:outMs})}
function popIn(g,ms=380){g.style.transformBox='fill-box';g.style.transformOrigin='center';return anim(g,[{scale:'.2',opacity:0},{scale:'1.18',opacity:1,offset:.7},{scale:'1',opacity:1}],{d:ms,e:'ease-out'})}
function title(){const g=mk(`<g transform="translate(800 140)"><rect x="-560" y="-70" width="1120" height="140" rx="44" fill="#fff8e1" stroke="#ff7043" stroke-width="9"/><text x="0" y="26" text-anchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" font-family="Fredoka,sans-serif" font-weight="700" font-size="76" fill="#d84315">Tukku and the Lost Gears</text></g>`,HUD);return g}
function numDot(x,y,n,r=27,par=HUD){const g=mk(`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" stroke="#7e57c2" stroke-width="${r>22?6:4}"/><text y="${r*.52}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${r*1.48}" fill="#5e35b1">${n}</text></g>`,par);popIn(g,260);fx('pop');return g}
async function cards(vals,win,ms=3000,sel){const c=$('#cards');c.innerHTML=vals.map(v=>`<div class="card">${v}</div>`).join('');const cs=[...c.children];
 for(const e of cs){anim(e,[{transform:'scale(.2)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],{d:380,e:'ease-out'});fx('pop');await sleep(110)}
 LG('music',{f:'audio/music/tukku-wait.mp3',wait:true});await cp('cards-'+vals.join(''));await sleep(ms);LG('musicstop',{});
 if(win!=null){const w=cs[vals.indexOf(win)];w.classList.add('win');await anim(w,[{transform:'scale(1)'},{transform:'scale(1.16)'}],{d:300});fx('ding')}
 return cs}
const cardsOff=async()=>{const c=$('#cards');await Promise.all([...c.children].map(e=>anim(e,[{opacity:1},{opacity:0}],{d:250})));c.innerHTML=''};
/* Gear Box bar: 10 red slots over 10 blue slots */
function gearBar(red,blue,show=true,label='Gear Box'){const b=$('#bar');b.style.display=show?'block':'none';
 const slot=(c,on)=>`<circle r="17" fill="${on?c:'#e6dccb'}" stroke="${on?'#7f1d1d':'#a1887f'}" stroke-width="3"/>${on?`<circle r="6" fill="#fff8e1"/>`:''}`;
 let s='';for(let i=0;i<10;i++){s+=`<g transform="translate(${34+i*40} 68)">${slot('#e53935',i<red)}</g><g transform="translate(${34+i*40} 112)">${slot('#1e88e5',i<blue)}</g>`}
 b.innerHTML=`<svg viewBox="0 0 440 150" style="width:34vw;display:block"><rect x="2" y="2" width="436" height="146" rx="24" fill="#fff8e1" stroke="#8d6e63" stroke-width="5"/><text x="220" y="40" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#5d4037">${label} ${red+blue} of 20</text>${s}</svg>`}
/* ---------- vehicles (app art, copied) ---------- */
const WH=(cx,cy,r)=>`<g class="wh"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#263238"/><circle cx="${cx}" cy="${cy}" r="${r*.52}" fill="#cfd8dc"/><g class="spk"><path d="M${cx-r*.5} ${cy}H${cx+r*.5}M${cx} ${cy-r*.5}V${cy+r*.5}" stroke="#78909c" stroke-width="3"/></g></g>`;
const EYES=(x,y,gap,r=7)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="#1b1450"/><circle cx="${x+gap}" cy="${y}" r="${r}" fill="#1b1450"/><circle cx="${x+2}" cy="${y-2}" r="${r*.33}" fill="#fff"/><circle cx="${x+gap+2}" cy="${y-2}" r="${r*.33}" fill="#fff"/></g>`;
const CW=340,CARH=CW*917/1394;
function carGroup(par,x,y,s,right){const g=mk(`<g class="flipwrap"><g class="carart"><ellipse cx="${CW/2}" cy="${CARH-4}" rx="${CW*.44}" ry="9" fill="#0003"/><image id="carA" href="art/tukku/racecar.webp" width="${CW}" height="${CARH}"/><g id="carB" style="display:none"><rect x="131.6" y="138.7" width="57.4" height="53.9" rx="9" fill="#d32f2f"/><rect x="133.6" y="140.7" width="53.4" height="49.9" rx="7" fill="#1f1d2b"/><rect x="137.6" y="168.1" width="45.4" height="19.0" rx="5" fill="#34314a"/><path d="M130.6 142.7 L190.0 142.7 L199.0 110.7 L121.6 110.7Z" fill="#fafafa" stroke="#c9c9c9" stroke-width="3" stroke-linejoin="round"/><rect x="152.3" y="118.7" width="16.0" height="10" rx="4" fill="#ffd600"/></g></g></g>`,par);g.id='car';
 const fw=g.firstChild;fw.style.transformOrigin=`${CW/2}px ${CARH}px`;if(!right)fw.style.transform='scaleX(-1)';
 g.setAttribute('transform',`translate(${x-CW*s/2} ${y-CARH*s}) scale(${s})`);return g}
const placeCar=(g,x,y,s)=>g.setAttribute('transform',`translate(${x-CW*s/2} ${y-CARH*s}) scale(${s})`);
const spin=(g,on)=>{const c=g.querySelector('.carart');c.getAnimations().forEach(a=>a.cancel());if(on){c.style.transformOrigin='50% 100%';c.animate([{transform:'translateY(0) rotate(0deg)'},{transform:'translateY(-4px) rotate(-.8deg)'},{transform:'translateY(0) rotate(0deg)'},{transform:'translateY(-3px) rotate(.8deg)'},{transform:'translateY(0) rotate(0deg)'}],{duration:320*Math.max(TT,.02),iterations:Infinity})}};
/* sparkle burst */
function sparks(x,y,n=10,col='#fff59d'){for(let i=0;i<n;i++){const a=i*6.283/n;const s=mk(`<path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4Z" fill="${col}" stroke="#f9a825" stroke-width="2"/>`,FG);s.setAttribute('transform',`translate(${x} ${y})`);anim(s,[{translate:'0px 0px',scale:'.3',opacity:1},{translate:`${Math.cos(a)*110}px ${Math.sin(a)*90}px`,scale:'1.1',opacity:1,offset:.6},{translate:`${Math.cos(a)*150}px ${Math.sin(a)*120}px`,scale:'.2',opacity:0}],{d:700,e:'ease-out'}).then(()=>s.remove())}}
/* robot -> car in place */
/* Tukku's own transform: click (flash), clack (squash), spin, pop. About 2 s with his voice sound "Click! Clack! Spin!" (fx 'transform'). */
/* tukku-change-A6b.mp3 (5.25 s): Click 0, Clack .5, Spin 1.15, Don 1.7, Tay 2.5, Day 3.2, in 4.0-4.3. To swap the sound change these numbers (A6a 4.05 s: click 500, clack 650, spin 500, pop 2000, soundMs 4050, words Dontadein at 1650) */
/* A7 = A3a at 0.8 speed, 4.78 s: Click 0, Clack .61, Spin 1.3, Dontadein 2.4 (hits 2.4/2.75/2.95), tail to 4.6. A6b numbers: click:500,clack:650,spin:550,pop:2600,soundMs:5250,words 0/500/1150/1700 */
/* V1 engine-vroom-zoom (Synthia's pick Dec 29), 2.98 s: click 0, clack .15, spin .30, vroom .55, vroom 1.20, ZOOM 1.85, sparkle ~2.4. */
window.CHG=window.CHG||{click:150,clack:150,spin:250,pop:2000,posePop:1300,giggle:0,soundMs:2976,words:[['Vroom!',550],['Vroom!',1200],['ZOOM!',1850]]};
const TRN=window.CHG;let lastChangeAt=0;
const soundTail=async()=>{const rem=TRN.soundMs-(performance.now()-lastChangeAt)/TT;if(rem>0)await sleep(rem)};/* matches tukku-change-excited-A5a: Click 0, Clack .42, Spin .90, Don 1.6, Ta 1.84, Dein 2.06, giggle 2.6-3.3 */
const GLOW='brightness(1.9) drop-shadow(0 0 24px #fff59d)';
/* Tukku stays on screen on the same spot: Click (arms fold), Clack (wheels pop), Spin (turns with a glow at full size), BOING (lands big with a bounce). */
const wrapG=(g,ox,oy)=>{const w=document.createElementNS(NS,'g');g.parentNode.insertBefore(w,g);w.appendChild(g);w.style.transformBox='view-box';w.style.transformOrigin=`${ox}px ${oy}px`;return w};
const boing=(el,ms)=>anim(el,[{translate:'0px 0px',scale:'1 1'},{translate:'0px -52px',scale:'.9 1.14',offset:.32},{translate:'0px 0px',scale:'1.2 .84',offset:.62},{translate:'0px -12px',scale:'.96 1.05',offset:.82},{translate:'0px 0px',scale:'1 1'}],{d:ms,e:'ease-out'});
const vroomBounce=(el,ms)=>{const K=(o,t,sc)=>({translate:`0px ${t}px`,scale:sc,offset:o});return anim(el,[{translate:'0px 0px',scale:'1 1',offset:0},K(.08,-26,'.94 1.08'),K(.17,0,'1.1 .9'),K(.22,0,'1 1'),K(.325,0,'1 1'),K(.405,-26,'.94 1.08'),K(.495,0,'1.1 .9'),K(.55,0,'1 1'),K(.65,0,'1 1'),K(.75,-56,'.9 1.14'),K(.86,0,'1.2 .84'),K(.93,-12,'.96 1.05'),{translate:'0px 0px',scale:'1 1',offset:1}],{d:ms,e:'linear'})};
const clickClack=async(el,x,y)=>{
 await anim(el,[{filter:'none',scale:'1 1'},{filter:GLOW,scale:'.8 1.07'}],{d:TRN.click});
 sparks(x,y-20,6,'#fff59d');
 await anim(el,[{filter:GLOW,scale:'.8 1.07',translate:'0px 0px'},{filter:GLOW,scale:'1.08 .9',translate:'0px -30px',offset:.5},{filter:GLOW,scale:'1 1',translate:'0px 0px'}],{d:TRN.clack,e:'ease-in-out'})};
const CHW=()=>TRN.words;
const changeWords=()=>{lastChangeAt=performance.now();const L=CHW();L.forEach(([w,ms])=>setTimeout(()=>cap(w),ms*TT));const last=L[L.length-1][0];setTimeout(()=>{const c=$('#cap');if(c&&c.textContent===last)cap('')},(TRN.soundMs-200)*TT)};
const giggle=el=>!TRN.giggle?Promise.resolve():anim(el,[{rotate:'0deg'},{rotate:'-3deg'},{rotate:'3deg'},{rotate:'0deg'}],{d:TRN.giggle/3,it:3});
async function toCar(x,y,s,right=true,speedy=false,wait=true){const t=tk();fx('transform');changeWords();t.style.transformOrigin=`${x}px ${y-160}px`;
 await clickClack(t,x,y);
 await anim(t,[{filter:GLOW,scale:'1 1'},{filter:GLOW,scale:'0 1'}],{d:TRN.spin/2,e:'ease-in'});
 t.style.display='none';t.style.transformOrigin='';t.getAnimations().forEach(a=>a.cancel());
 const g=carGroup(MID,x,y,s,right);g.id='car';spin(g,false);const w=wrapG(g,x,y-CARH*s/2);
 await anim(w,[{filter:GLOW,scale:'0 1'},{filter:'none',scale:'1 1'}],{d:TRN.spin/2,e:'ease-out'});
 sparks(x,y-90,8);await vroomBounce(w,TRN.pop);await giggle(w);w.getAnimations().forEach(a=>a.cancel());w.style.transformOrigin='';if(wait)await soundTail();return g}
async function toRobot(x,y,wait=true,sad=false){const g=$('#car');const t=tk();t.getAnimations().forEach(a=>a.cancel());t.style.filter='';fx('transform');changeWords();
 if(g){const sg=parseFloat((g.getAttribute('transform').match(/scale\(([\d.]+)/)||[0,.9])[1]);const w=wrapG(g,x,y-CARH*sg/2);
  await clickClack(w,x,y);
  await anim(w,[{filter:GLOW,scale:'1 1'},{filter:GLOW,scale:'0 1'}],{d:TRN.spin/2,e:'ease-in'});w.remove()}
 T3(t,x,y);t.style.display='';t.style.transformOrigin=`${x}px ${y-160}px`;
 await anim(t,[{filter:GLOW,scale:'0 1'},{filter:'none',scale:'1 1'}],{d:TRN.spin/2,e:'ease-out'});
 sparks(x,y-200,8);setTimeout(()=>setPose('t',sad?'worrytalk':'cheer'),(TRN.posePop??TRN.pop*.58)*TT);await vroomBounce(t,TRN.pop);await giggle(t);setPose('t',sad?'worry':'neutral');
 t.getAnimations().forEach(a=>a.cancel());t.style.transformOrigin='';t.style.filter='';t.style.scale='1';t.style.rotate='';t.style.translate='';t.style.opacity='1';if(wait)await soundTail()}
/* ---------- backgrounds (ChatGPT 3D art) ---------- */
const bgImg=n=>`<image href="art/tukku/bg-${n}.webp" x="0" y="0" width="1600" height="900"/>`;
const SIGN=(x,y,t,w=300)=>`<g transform="translate(${x} ${y})"><rect x="-8" y="0" width="16" height="70" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/><rect x="${-w/2}" y="-56" width="${w}" height="64" rx="14" fill="#fff8e1" stroke="#6d4c41" stroke-width="6"/><text y="-8" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="38" letter-spacing="4" fill="#5d4037">${t}</text></g>`;
let signOn=true;
function bgBank(sign=signOn){clear(BG);mk(bgImg('river')+(sign?SIGN(1400,430,'RIVER BANK',250):''),BG)}
const TILT=[-9,7,-5,10,-8,6,-11,4,8,-6,9,-4];
const mudGear=(cx,cy,d)=>{const r=TILT[Math.abs(Math.round(cx*7+cy*3))%TILT.length];return `<g class="mg"><g class="rot" transform="rotate(${r} ${cx} ${cy})">${GI(cx,cy,d,'bluemud')}</g><path class="lip" d="M${cx-d*.7} ${cy+d*.52} Q${cx-d*.66} ${cy+d*.2} ${cx-d*.34} ${cy+d*.2} Q${cx-d*.12} ${cy+d*.1} ${cx+d*.08} ${cy+d*.22} Q${cx+d*.4} ${cy+d*.14} ${cx+d*.68} ${cy+d*.52}Z" fill="#c27846" filter="url(#soft)"/></g>`};
/* positions inside the mud patch of the river bank picture (mud spans about x 150-1420, y 575-810) */
const GD=76;
const PAIRS={Q5:[[880,760],[960,760]],Q1:[[730,700],[810,700]],Q2:[[730,800],[810,800]],Q3:[[560,700],[640,700]],Q4:[[560,800],[640,800]]};
const RINGS=[[330,598],[520,598],[710,598],[900,598],[1090,598]];
/* truck geometry */
const TS=.34,TW=1324*TS,TH=924*TS;let TX=1145,TY=880-TH;
const ANC=()=>[[TX+70*TS,TY+232*TS],[TX+240*TS,TY+232*TS]];
const HOOK=(x,y)=>`<g transform="scale(1.25)"><path d="M0 -6 V30" stroke="#455a64" stroke-width="5"/><path d="M0 30 q-14 4 -10 18 q8 12 20 4 q8 -8 -2 -14" fill="none" stroke="#fb8c00" stroke-width="9" stroke-linecap="round"/><path d="M0 30 q-14 4 -10 18 q8 12 20 4 q8 -8 -2 -14" fill="none" stroke="#ffd54f" stroke-width="4.5" stroke-linecap="round"/></g>`;
let H1,H2,CB1,CB2,BM1,BM2,SPB,truckG,bedG,mudG,gearEls={},ringEls=[],hookXY=[[0,0],[0,0]];
function drawCables(){const [a,b]=ANC();const tip=[(a[0]+b[0])/2,a[1]-6];const xm=(hookXY[0][0]+hookXY[1][0])/2,dx=Math.max(0,tip[0]-xm);
 const yB=Math.min(tip[1]-dx*.5,Math.min(hookXY[0][1],hookXY[1][1])-120);
 const set=(el,x1,y1,x2,y2)=>{el.setAttribute('x1',x1);el.setAttribute('y1',y1);el.setAttribute('x2',x2);el.setAttribute('y2',y2)};
 const ext=dx>60;BM1.style.display=BM2.style.display=ext?'':'none';SPB.style.display=ext?'':'none';
 if(ext){set(BM1,tip[0],tip[1],xm,yB);set(BM2,tip[0],tip[1],xm,yB);set(SPB,hookXY[0][0],yB,hookXY[1][0],yB);
  set(CB1,hookXY[0][0],yB,hookXY[0][0],hookXY[0][1]);set(CB2,hookXY[1][0],yB,hookXY[1][0],hookXY[1][1])}
 else{set(CB1,a[0],a[1],hookXY[0][0],hookXY[0][1]);set(CB2,b[0],b[1],hookXY[1][0],hookXY[1][1])}
 T3(H1,hookXY[0][0],hookXY[0][1]);T3(H2,hookXY[1][0],hookXY[1][1])}
const hookRest=()=>{const [a,b]=ANC();return [[a[0],a[1]+92],[b[0],b[1]+92]]};
function buildBank(opts={}){bgBank();clear(MID);clear(FG);
 // gears in the mud
 gearEls={};const set=opts.pairs||['Q1','Q2','Q3','Q4','Q5'];
 for(const p of set){gearEls[p]=PAIRS[p].map(([x,y])=>{const g=mk(mudGear(x,y,GD),MID);g.dataset.xy=x+','+y;return g})}
 // rings on the bank (behind mud)
 ringEls=RINGS.map(([x,y],i)=>mk(`<ellipse cx="${x}" cy="${y+GD/2-10}" rx="104" ry="30" fill="#ffe0b2" fill-opacity=".8" stroke="#ff7043" stroke-width="7"/>`,MID)); ringEls.forEach(r=>{MID.insertBefore(r,MID.firstChild);r.style.display=opts.rings?'':'none'});
 // truck
 truckG=mk(`<image href="art/tukku/towtruck-body.webp" x="0" y="0" width="${TW}" height="${TH}"/>`,MID);truckG.id='truck';
 const ln=(col,w,dash)=>{const c=document.createElementNS(NS,'line');c.setAttribute('stroke',col);c.setAttribute('stroke-width',w);c.setAttribute('stroke-linecap','round');if(dash)c.setAttribute('stroke-dasharray',dash);MID.appendChild(c);return c};
 BM1=ln('#1565c0',20);BM2=ln('#ffa726',8,'26 22');SPB=ln('#37474f',12);CB1=ln('#455a64',5);CB2=ln('#455a64',5);BM1.style.display=BM2.style.display=SPB.style.display='none';
 H1=mk(HOOK(),MID);H2=mk(HOOK(),MID);
 bedG=mk('',MID);
 TX=opts.tx??1145;setTruck(TX);hookXY=hookRest();drawCables()}
function setTruck(x){TX=x;T3(truckG,TX,TY,1);truckG.querySelector('image').setAttribute('x',0);const dx=TX;truckG.setAttribute('transform',`translate(${TX} ${TY})`);bedG.setAttribute('transform',`translate(${TX} ${TY})`)}
const BEDXY=[[200*TS,470*TS-GD/2+2],[425*TS,470*TS-GD/2+2]];
function bedGears(n=2){bedG.innerHTML=BEDXY.slice(0,n).map(([x,y])=>GI(x,y,GD,'bluemud')).join('')}
/* lift one pair: dest = [[x,y],[x,y]] gear CENTRES where the pair ends up. Hooks hang 34 px above the gear centres. */
const HOFF=40;
async function liftPair(pid,dest,opt={}){const gs=gearEls[pid];const xy=PAIRS[pid].map(a=>a.slice());
 const mv=(from,to,ms,carry)=>{const f=from.map(a=>a.slice());return tween(ms,u=>{hookXY=f.map((a,i)=>[a[0]+(to[i][0]-a[0])*u,a[1]+(to[i][1]-a[1])*u]);if(carry)gs.forEach((g,i)=>g.style.translate=`${hookXY[i][0]-carry[i][0]}px ${hookXY[i][1]-carry[i][1]}px`);drawCables()})};
 const hooksAt=(c,dy=0)=>c.map(([x,y])=>[x,y-HOFF+dy]);
 const level=()=>gs.forEach(g=>{const im=g.querySelector('image');if(im)im.setAttribute('href','art/tukku/gear-mudthick-hd.webp');const p=g.querySelector('.lip');if(p)p.remove();const r=g.querySelector('.rot');if(r)r.setAttribute('transform','')});
 gs.forEach(g=>MID.appendChild(g));[BM1,BM2,SPB,CB1,CB2,H1,H2].forEach(e=>MID.appendChild(e));
 const c0=hooksAt(xy);const hum=setInterval(()=>fx('crane'),1500*TT);fx('crane');const SL=opt.slow?1:0;
 if(opt.started){level();hookXY=hooksAt(xy,-30);gs.forEach((g,i)=>g.style.translate=`${hookXY[i][0]-c0[i][0]}px ${hookXY[i][1]-c0[i][1]}px`);drawCables();fx('whoosh');fx('squelch')}
 else{const above=hooksAt(xy,-140);
  await mv(hookXY,above,800);fx('whoosh');
  await mv(hookXY,hooksAt(xy),480);fx('clink');level()}
 fx('engine');await mv(hookXY,hooksAt(xy,-170),opt.started?(SL?2000:700):560,c0);
 await cp('lift-up-'+pid);await mv(hookXY,hooksAt(dest,-170),opt.started?(SL?4600:1500):900,c0);await cp('lift-over-'+pid);
 await mv(hookXY,hooksAt(dest),opt.started?(SL?2600:900):560,c0);clearInterval(hum);fx('thud');
 gs.forEach((g,i)=>{g.style.translate='';g.setAttribute('transform',`translate(${dest[i][0]-xy[i][0]} ${dest[i][1]-xy[i][1]})`)});
 await mv(hookXY,hooksAt(dest,-110),420);
 return gs}
async function hooksHome(){const h0=hookXY.map(a=>a.slice()),rest=hookRest();await tween(700,u=>{hookXY=h0.map((a,i)=>[a[0]+(rest[i][0]-a[0])*u,a[1]+(rest[i][1]-a[1])*u]);drawCables()})}
