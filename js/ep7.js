/* Aara Live: Tukku and the Lost Gears (ep07): everything said is drawn. Opening gear pop, tracks, river bank with the lost gears, the Gear Box counter,
   race-car scoop, magnet pull, co-pilot badge, fridge and treasure map pictures. Classic script, loaded after tray.js. */
'use strict';
(function(){
const gsvg=(r,c)=>GEARSVG(0,0,r,c);
const RED='#e53935',BLUE='#1e88e5',MUD='#8d6e63';
const flyPt=()=>{if(window.__WATCH){const m=$('#mayil'),r=m.getBoundingClientRect();return toScene(r.left+r.width*.5,r.top+r.height*.5)}return trayPt()};
const trayPt=()=>{const t=$('#tray'),r=t.getBoundingClientRect();return toScene(r.left+r.width/2,r.top+r.height*.4)};
const fly=(el,x0,y0,x1,y1,ms,delay=0,lift=120)=>el.animate([{transform:`translate(${x0}px,${y0}px) scale(1)`,opacity:1},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-lift}px) scale(1.15)`,opacity:1,offset:.5},{transform:`translate(${x1}px,${y1}px) scale(.8)`,opacity:1}],{duration:ms,delay,easing:'ease-in-out',fill:'both'}).finished;
const ep7=()=>typeof EPD!=='undefined'&&EPD&&EPD.id==='ep07';
const clear=()=>{['popg','bopen','brr','bdg','gdemo','tks','glint','bankg','bankm','gfind','cpb','frg','xmp','wsh','mudspot'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()})};

/* opening: Tukku rolls in as a little car; his gears pop out when he turns into a robot */
STAGE_ACTS.carin=async()=>{clear();tail(feathers);const m=$('#mayil');m.classList.add('veh');const o=m.querySelector('#tkveh');if(o)o.remove();
 m.insertAdjacentHTML('beforeend',`<g id="tkveh" class="car">${VEH.car}</g>`);const v=m.querySelector('#tkveh');v.style.transformBox='fill-box';spinWheels(v,true)};
STAGE_ACTS.gearspop=async()=>{const m=$('#mayil'),v=m.querySelector('#tkveh');if(v)spinWheels(v,false);const r=m.getBoundingClientRect(),[cx,cy]=toScene(r.left+r.width*.5,r.top+r.height*.45);
 const g=inScene('tree','popg',Array.from({length:20},(_,i)=>`<g class="pg">${gsvg(30,i<10?RED:BLUE)}</g>`).join(''));if(!g)return;sfx('pop');
 g.querySelectorAll('.pg').forEach((e,i)=>{const red=i<10,j=i%10,x1=red?cx+260+j*50:cx-420+j*60,x2=red?x1+(60+(j%5)*40):x1-(60+(j%5)*40),ex=red?260:-260;
  e.animate([{transform:`translate(${cx}px,${cy}px)`,opacity:1},{transform:`translate(${cx-(i-10)*14}px,${cy-300-(i%4)*50}px)`,offset:.3},{transform:`translate(${x1}px,745px)`,offset:.6},{transform:`translate(${x1-40}px,710px)`,offset:.7},{transform:`translate(${x2}px,745px)`,offset:.82},{transform:`translate(${x2+ex}px,745px)`,opacity:0}],{duration:2600,delay:i*70,easing:'ease-in',fill:'both'})});
 for(let i=0;i<5;i++)setTimeout(()=>sfx('clink'),500+i*380);await sleep(3600);g.remove()};
STAGE_ACTS.geardemo=async()=>{const g=inScene('tree','gdemo',`<g transform="translate(800 330)"><g class="ga">${gsvg(70,'#ffb300')}</g><g transform="translate(118 0)"><g class="gb">${gsvg(50,'#29b6f6')}</g></g></g>`);if(!g)return;popIn(g,600);sfx('pop');
 const a=g.querySelector('.ga'),b=g.querySelector('.gb');[a,b].forEach(e=>e.style.transformOrigin='0px 0px');
 a.animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:4000,iterations:Infinity});b.animate([{transform:'rotate(0)'},{transform:'rotate(-504deg)'}],{duration:4000,iterations:Infinity})};
STAGE_ACTS.geardemooff=async()=>{const g=$('#gdemo');if(g){g.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>g.remove()}};
STAGE_ACTS.tracks=async(q)=>{let h='';for(let i=0;i<22;i++){const x=i<10?330+i*32:(i<11?0:930+(i-11)*30);if(!x)continue;h+=`<g transform="translate(${x} 752)"><circle r="9" fill="none" stroke="#37474f" stroke-width="3" stroke-dasharray="4 3"/><circle r="2.5" fill="#37474f"/></g>`}
 const g=inScene('tree','tks',h);if(g){g.animate([{opacity:0},{opacity:1}],{duration:700,fill:'both'});if(!q)sfx('pop')}};
STAGE_ACTS.tracksoff=async()=>{['tks','glint'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()})};
/* found gears fly into the Gear Box */
STAGE_ACTS.gearfind=async(x,y,n)=>{document.querySelectorAll('.bpile').forEach(e=>e.remove());n=Math.max(1,Math.min(14,+n||1));const g=inScene('tree','gfind',Array.from({length:n},(_,i)=>`<g class="gf">${gsvg(26,RED)}</g>`).join(''));if(!g)return;sfx('pop');
 const els=[...g.querySelectorAll('.gf')];els.forEach((e,i)=>e.animate([{transform:`translate(${x}px,${y-80}px) scale(.2)`,opacity:0},{transform:`translate(${x+(i%6-2.5)*40}px,${y-(i>5?35:0)}px) scale(1.1)`,opacity:1,offset:.6},{transform:`translate(${x+(i%6-2.5)*40}px,${y-(i>5?35:0)}px) scale(1)`}],{duration:700,delay:i*40,easing:'ease-out',fill:'both'}));
 await sleep(900+n*40);const [tx,ty]=flyPt();await Promise.all(els.map((e,i)=>fly(e,x+(i%6-2.5)*40,y-(i>5?35:0),tx,ty,700,i*60,90)));sfx('clink');g.remove()};
STAGE_ACTS.gearget=async(n)=>{getF(Math.min(+n||0,Math.max(0,GOAL-feathers)))};
STAGE_ACTS.rumble=async()=>{const st=$('#stage');sfx('bonk');st.animate([{transform:'translate(0,0)'},{transform:'translate(-6px,3px)'},{transform:'translate(6px,-3px)'},{transform:'translate(-5px,-2px)'},{transform:'translate(4px,3px)'},{transform:'none'}],{duration:900,iterations:2});
 const g=inScene('tree','glint',`<g transform="translate(1090 560)"><path d="M0 -34 L9 -9 L34 0 L9 9 L0 34 L-9 9 L-34 0 L-9 -9Z" fill="#fff8c4" stroke="#ffd54f" stroke-width="3"/></g>`);if(g)popIn(g,600);await sleep(1900)};
/* river bank: mud, reeds, rocks, a name sign, and the gears still down there */
const SLOTS=[[545,744],[600,758],[655,744],[710,758],[545,782],[600,788],[655,782],[710,788],[765,752],[765,786]];
const STUCK=[1,3,5,7,9];
STAGE_ACTS.bankon=async()=>{{const e=document.getElementById('mudspot');if(e)e.remove()}const n=10;let h=`<ellipse cx="628" cy="772" rx="150" ry="38" fill="#6d4c41"/><ellipse cx="628" cy="762" rx="130" ry="27" fill="#8d6e63"/>`;
 h+=[455,790].map(x=>`<path d="M${x} 770 q-10-60 -22-84 M${x+14} 770 q4-70 -2-96 M${x+28} 770 q12-60 24-80" stroke="#558b2f" stroke-width="7" stroke-linecap="round" fill="none"/>`).join('')+``;
 h+=`<g transform="translate(440 690)"><rect x="-6" y="-66" width="12" height="70" fill="#5d4037"/><rect x="-78" y="-96" width="156" height="42" rx="8" fill="#fff8e1" stroke="#5d4037" stroke-width="4"/><text y="-66" text-anchor="middle" font-size="20" font-weight="800" fill="#37474f">RIVER BANK</text></g>`;
 const mud=h;h='';const order=[0,1,2,3,4,5,6,7,8,9].slice(0,n);
 h+=order.map((s,k)=>`<g class="bk${STUCK.includes(s)?' st':''}" data-s="${s}" transform="translate(${SLOTS[s][0]} ${SLOTS[s][1]-(STUCK.includes(s)?-4:0)}) rotate(${(k*47)%90})" clip-path="none">${gsvg(40,MUD)}<g opacity=".5">${gsvg(40,BLUE)}</g></g>`).join('');
 const gm=inScene('pond','bankm',mud);if(gm)popIn(gm,500);const g=inScene('pond','bankg',h);if(g)popIn(g,500);sfx('pop')};
/* YouTube watch cut: solid land, a clear brown mud bank, ten countable blue gears half sunk in it */
STAGE_ACTS.bankon=(orig=>async()=>{if(!window.__WATCH)return orig();
 {const e=document.getElementById('mudspot');if(e)e.remove()}
 SLOTS.splice(0,10,...[0,1,2,3,4].flatMap(k=>[[470+k*112,782],[526+k*112,846]]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]));
 const landL=`<defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ccc65"/><stop offset="1" stop-color="#7cb342"/></linearGradient></defs>
 <path d="M-20 698 Q400 678 800 700 T1620 694 V750 H-20Z" fill="#2196f3"/><path d="M200 716 q60-8 120 0 M700 712 q70-8 140 0 M1100 716 q60-8 120 0" stroke="#90caf9" stroke-width="5" fill="none" stroke-linecap="round"/>
 <ellipse cx="90" cy="718" rx="280" ry="62" fill="#8bc34a"/><ellipse cx="1510" cy="718" rx="280" ry="62" fill="#8bc34a"/>
 <path d="M-20 746 Q300 728 640 744 T1280 740 T1640 746 V920 H-20Z" fill="url(#lg1)"/>
 ${[[60,716],[200,730],[1400,728],[1540,716]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse cy="6" rx="38" ry="22" fill="#558b2f"/><ellipse cx="-18" cy="10" rx="22" ry="15" fill="#689f38"/><ellipse cx="20" cy="10" rx="22" ry="15" fill="#689f38"/></g>`).join('')}`;
 const land=` <ellipse cx="760" cy="818" rx="390" ry="104" fill="#5d4037"/><ellipse cx="760" cy="812" rx="372" ry="94" fill="#6d4c41"/><ellipse cx="760" cy="804" rx="330" ry="76" fill="#7b5546"/>
 ${[[430,880,26,9],[1090,870,30,10],[600,905,22,8],[900,900,26,9],[760,752,26,7],[1010,770,22,7]].map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#5d4037"/>`).join('')}
 <g transform="translate(450 746)"><rect x="-6" y="-70" width="12" height="74" fill="#5d4037"/><rect x="-78" y="-100" width="156" height="42" rx="8" fill="#fff8e1" stroke="#5d4037" stroke-width="4"/><text y="-70" text-anchor="middle" font-size="20" font-weight="800" fill="#37474f">RIVER BANK</text></g>`;
 const gears=SLOTS.slice(0,10).map((s,k)=>`<g class="bk${STUCK.includes(k)?' st':''}" data-s="${k}" transform="translate(${s[0]} ${s[1]})"><g transform="rotate(${(k*47)%90})">${gsvg(40,BLUE)}</g><path d="M-48 14 Q-28 2 0 6 Q28 2 44 14 Q40 34 0 34 Q-40 34 -44 14Z" fill="#6d4c41"/><path d="M-36 12 Q-20 4 0 8 Q20 4 36 12" stroke="#8d6e63" stroke-width="4" fill="none" stroke-linecap="round"/></g>`).join('');
 const gl=inScene('pond','bankl',landL);const gm=inScene('pond','bankm',land);if(gm)popIn(gm,500);const g=inScene('pond','bankg',gears);if(g)popIn(g,500);sfx('pop')})(STAGE_ACTS.bankon);
STAGE_ACTS.bankoff=async()=>{['bankm','bankg','bankl'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()})};
const bankEls=()=>[...document.querySelectorAll('#bankg .bk')];
const toTray=async(els)=>{const [tx,ty]=trayPt();await Promise.all(els.map((e,i)=>{const s=SLOTS[+e.dataset.s];return fly(e,s[0],s[1],tx,ty,800,i*90,140)}));sfx('clink');els.forEach(e=>e.remove())};
STAGE_ACTS.racescoop=async()=>{const loose=bankEls().filter(e=>!e.classList.contains('st'));await toTray(loose);getF(loose.length)};
STAGE_ACTS.wheelspin=async()=>{const m=$('#mayil'),v=m.querySelector('#tkveh');spinWheels(v,true);sfx('bonk');m.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:260,iterations:6});await sleep(1700);spinWheels(v,false)};
STAGE_ACTS.bankpull=async(hang)=>{const d=MAGD,els=bankEls();if(!els.length){return}
 for(const grp of [els]){if(!grp.length)continue;
  const cx=grp.reduce((a,e)=>a+SLOTS[+e.dataset.s][0],0)/grp.length;if(d)await moveMag(cx,d.gy-70,900);sfx('whoosh');
  const mx=d?d.mx:cx,my=d?d.my+50:SLOTS[0][1]-300;await Promise.all(grp.map((e,i)=>{const s=SLOTS[+e.dataset.s];const a=fly(e,s[0],s[1],mx+(i%5-2)*16,my+(i>4?24:0),650,i*80,40);a.onfinish=()=>{e.style.transform=`translate(${mx+(i%5-2)*16}px,${my+(i>4?24:0)}px)`};return a.finished}));sfx('clink');if(hang)return;
  const [tx,ty]=trayPt();if(d)await Promise.all([moveMag(tx,d.gy-120,900),...grp.map((e,i)=>e.animate([{transform:`translate(${mx+(i%5-2)*16}px,${my+(i>4?24:0)}px)`},{transform:`translate(${tx+(i%5-2)*16}px,${ty+(i>4?24:0)+50}px)`,opacity:.9}],{duration:900,fill:'forwards',easing:'ease-in-out'}).finished)]);grp.forEach(e=>e.remove())}
 sfx('clink');const bg=$('#bankg');if(bg)bg.remove();await sleep(500)};

/* the muddy blue gears ride through the car wash and come out shiny */
STAGE_ACTS.washgears=async()=>{const xs=Array.from({length:10},(_,i)=>472+i*56);
 const g=inScene('tree','wsh',`<image href="art/tukku/${window.__WATCH?'wash-clean':'wash'}.webp" x="470" y="300" width="460" height="${460*470/560}"/><g id="wg">${xs.map((x,i)=>`<g transform="translate(${x} 735)"><g class="mg">${gsvg(26,MUD)}</g><g class="bg" opacity="0">${gsvg(26,BLUE)}</g></g>`).join('')}</g>${[0,1,2,3,4,5,6,7].map(i=>`<g class="wb"><circle cx="${480+i*62}" cy="${713+(i%3)*14}" r="${8+(i%2)*5}" fill="#fff" stroke="#81d4fa" stroke-width="2"/></g>`).join('')}`);if(!g)return;popIn(g,500);sfx('pop');
 g.querySelectorAll('.wb').forEach((e,i)=>e.animate([{transform:'translateY(0)',opacity:.9},{transform:'translateY(-22px)',opacity:.3}],{duration:900,delay:i*120,iterations:Infinity,direction:'alternate'}));
 await sleep(2200);sfx('whoosh');
 g.querySelectorAll('.mg').forEach((e,i)=>e.animate([{opacity:1},{opacity:0}],{duration:900,delay:i*120,fill:'forwards'}));
 g.querySelectorAll('.bg').forEach((e,i)=>e.animate([{opacity:0},{opacity:1}],{duration:900,delay:i*120,fill:'forwards'}));
 await sleep(2300);sfx('ding');await sleep(700);
 const [tx,ty]=flyPt();await Promise.all([...g.querySelectorAll('.bg')].map((e,i)=>fly(e.parentNode,xs[i],735,tx,ty,700,i*50,90)));sfx('clink');g.remove()};
/* the big transformation, the co-pilot badge, the fridge, the treasure map */
STAGE_ACTS.sparkle=async()=>{const m=$('#mayil');sparksAt(m,40);sfx('ding');await sleep(600);sparksAt(m,30)};
STAGE_ACTS.badge=async()=>{const g=inScene('tree','cpb',`<g transform="translate(800 150)"><rect x="-150" y="-34" width="300" height="68" rx="34" fill="#ffd54f" stroke="#f57f17" stroke-width="5"/><text y="-2" text-anchor="middle" font-size="19" font-weight="800" fill="#5d4037">CO-PILOT</text><text y="24" text-anchor="middle" font-size="26" font-weight="800" fill="#bf360c">${esc(nm()).slice(0,14)}</text></g>`);if(g)popIn(g,600);sfx('pop')};
STAGE_ACTS.badgeoff=async()=>{const g=$('#cpb');if(g)g.remove()};
STAGE_ACTS.fridge=async()=>{const g=inScene('tree','frg',`<g transform="translate(800 250)"><rect x="-70" y="-110" width="140" height="230" rx="14" fill="#eceff1" stroke="#607d8b" stroke-width="5"/><path d="M-70 -20 H70" stroke="#607d8b" stroke-width="4"/><rect x="-54" y="-80" width="10" height="40" rx="4" fill="#90a4ae"/><rect x="-54" y="0" width="10" height="50" rx="4" fill="#90a4ae"/><g transform="translate(16 -50)"><rect x="-26" y="-22" width="52" height="44" fill="#fff59d" stroke="#f9a825" stroke-width="2"/><path d="M-8 -6 L0 -18 L8 -6 L-4 -6Z M-14 6 H14" stroke="#e53935" stroke-width="3" fill="none"/></g><g transform="translate(8 -62)"><path d="M-14 0 V10 A14 14 0 0 0 14 10 V0" stroke="#e53935" stroke-width="9" fill="none"/></g></g>`);if(g)popIn(g,600);sfx('pop');await sleep(1200)};
STAGE_ACTS.fridgeoff=async()=>{const g=$('#frg');if(g)g.remove()};
STAGE_ACTS.xmap=async()=>{const g=inScene('tree','xmp',`<g transform="translate(800 250) rotate(-4)"><rect x="-150" y="-110" width="300" height="220" rx="12" fill="#fff3d6" stroke="#8d6e63" stroke-width="6"/><path d="M-120 60 Q-40 10 20 50 T120 20" stroke="#90a4ae" stroke-width="16" fill="none"/><path d="M-100 -50 Q-40 -80 0 -40" stroke="#8d6e63" stroke-width="4" stroke-dasharray="8 7" fill="none"/><path d="M40 -60 L90 -10 M90 -60 L40 -10" stroke="#e53935" stroke-width="14" stroke-linecap="round"/></g>`);if(g)popIn(g,600)};
STAGE_ACTS.xmapoff=async()=>{const g=$('#xmp');if(g)g.remove()};

/* Tukku's crash: he rolls in as a car, hits a drawn barrier, turns into a robot and his gears fall out */
const slideTo=(el,from,to,ms)=>{const a=el.animate([{translate:from},{translate:to}],{duration:ms,easing:'ease-in'});el.style.translate=to;return a.finished};
STAGE_ACTS.barrier=async()=>{const g=inScene('tree','brr',`<g transform="translate(930 690)"><rect x="-8" y="-20" width="10" height="60" fill="#78909c"/><rect x="118" y="-20" width="10" height="60" fill="#78909c"/><rect x="-14" y="-62" width="150" height="40" rx="6" fill="#fff" stroke="#e65100" stroke-width="4"/>${[0,1,2,3,4].map(i=>`<path d="M${i*28-6} -22 l18 -40 h-14 l-18 40z" fill="#ef6c00"/>`).join('')}</g>`);if(g)popIn(g,500)};
STAGE_ACTS.carbump=async()=>{const m=$('#mayil'),v=m.querySelector('#tkveh'),b=$('#brr');if(!b)return;const r=m.getBoundingClientRect(),br=b.getBoundingClientRect();
 const dx=Math.round(br.right-r.left-10);spinWheels(v,true);sfx('whoosh');await slideTo(m,'0px 0px',dx+'px 0px',1300);spinWheels(v,false);sfx('bonk');
 b.style.transformBox='fill-box';b.style.transformOrigin='100% 100%';b.animate([{transform:'rotate(0)'},{transform:'rotate(-24deg)'},{transform:'rotate(-14deg)'}],{duration:500,fill:'forwards'});
 $('#stage').animate([{transform:'translate(0,0)'},{transform:'translate(-8px,2px)'},{transform:'translate(8px,-2px)'},{transform:'translate(-4px,2px)'},{transform:'none'}],{duration:500});await sleep(700)};
STAGE_ACTS.mudspot=async()=>{const g=inScene('tree','mudspot',`<ellipse cx="720" cy="778" rx="150" ry="34" fill="#6d4c41"/><ellipse cx="720" cy="770" rx="128" ry="24" fill="#8d6e63"/><ellipse cx="690" cy="768" rx="30" ry="6" fill="#a1887f"/>`);if(g)popIn(g,500)};
STAGE_ACTS.tkhome=async()=>{const m=$('#mayil');const b=$('#brr');if(b){b.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).onfinish=()=>b.remove()}
 const from=m.style.translate||'0px 0px';m.animate([{translate:from},{translate:'0px 0px'}],{duration:1500,easing:'ease-in-out'});m.style.translate='0px 0px';await sleep(1600)};
STAGE_ACTS.bodygears=async(w)=>{const c1=w==='blue'?BLUE:RED;const m=$('#mayil'),r=m.getBoundingClientRect(),[cx,cy]=toScene(r.left+r.width*.5,r.top+r.height*.52);
 const g=inScene('tree','bdg',`<g transform="translate(${cx} ${cy})"><rect x="-58" y="-40" width="116" height="80" rx="16" fill="#263238" stroke="#fff" stroke-width="4"/><g transform="translate(-26 -4)"><g class="ba">${gsvg(20,c1)}</g></g><g transform="translate(14 -14)"><g class="bb">${gsvg(14,c1)}</g></g><g transform="translate(24 16)"><g class="bc">${gsvg(11,c1)}</g></g></g>`);if(!g)return;popIn(g,500);sfx('pop');
 g.querySelectorAll('g.ba,g.bb,g.bc').forEach((e,i)=>{e.style.transformOrigin='0px 0px';e.animate([{transform:'rotate(0)'},{transform:`rotate(${i%2?-360:360}deg)`}],{duration:2600,iterations:Infinity})});setTimeout(()=>{const x=document.getElementById('bdg');if(x)x.remove()},3600)};
/* buildings only when needed: the door opens to show the gears, then they go away */
STAGE_ACTS.bldon=async(w)=>{{const e=document.getElementById('mudspot');if(e)e.remove()}const st=$('#stage');st.classList.add('b-'+w);sfx('pop');await sleep(700)};
STAGE_ACTS.bldoff=async()=>{const st=$('#stage');st.classList.remove('b-shed','b-wash');const o=$('#bopen');if(o)o.remove()};
STAGE_ACTS.bldopen=async(w)=>{const sh=w==='shed',cx=sh?780:840,wd=sh?400:380,ht=wd*(sh?461/560:470/560),
 g=inScene('tree','bopen',`<image href="art/tukku/${sh?'shed':'wash'}.webp" x="${cx-wd/2}" y="${700-ht}" width="${wd}" height="${ht}"/><g class="bpile">${Array.from({length:10},(_,i)=>`<g transform="translate(${360+(i%5)*46} ${i<5?676:716})">${gsvg(22,RED)}</g>`).join('')}</g>`);if(!g)return;popIn(g,600);sfx('pop');await sleep(500)};
/* left and right with thumb and pointer finger (an L shape), board-style picture */
STAGE_ACTS.lrhands=async()=>{const bd=$('#board');if(bd)bd.style.visibility='hidden';const hand=(cx,flip)=>`<g transform="translate(${cx} 470) scale(${flip?-1:1} 1)"><rect x="-60" y="-10" width="120" height="110" rx="30" fill="#f4b183" stroke="#a1623b" stroke-width="5"/><rect x="-60" y="-150" width="38" height="150" rx="19" fill="#f4b183" stroke="#a1623b" stroke-width="5"/><rect x="40" y="10" width="95" height="36" rx="18" fill="#f4b183" stroke="#a1623b" stroke-width="5"/><path d="M-22 20h60M-22 50h60M-22 80h60" stroke="#a1623b" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>`;
 const g=inScene('tree','lrh',`<rect x="300" y="150" width="800" height="470" rx="36" fill="#fff" opacity=".95" stroke="#1b1450" stroke-width="6"/>${hand(470,false)}${hand(900,true)}<text x="520" y="270" font-size="190" font-weight="800" fill="#1e88e5" font-family="Quicksand,sans-serif" text-anchor="middle">L</text><text x="470" y="590" font-size="52" font-weight="800" fill="#1b1450" font-family="Quicksand,sans-serif" text-anchor="middle">LEFT hand</text><text x="900" y="590" font-size="52" font-weight="800" fill="#1b1450" font-family="Quicksand,sans-serif" text-anchor="middle">RIGHT hand</text>`);if(g)popIn(g,400);sfx('pop');await sleep(500)};
STAGE_ACTS.lrhandsoff=async()=>{const bd=$('#board');if(bd)bd.style.visibility='';const e=document.getElementById('lrh');if(e)e.remove()};
STAGE_ACTS.boardoff=async()=>{const b=$('#board');if(b){b.innerHTML='';b.className=''}};
/* the race car drives into the mud for the gears and gets stuck */
STAGE_ACTS.racedrive=async()=>{const m=$('#mayil'),mud=document.getElementById('bankm');if(!m||!mud)return;const r=m.getBoundingClientRect(),mr=mud.getBoundingClientRect(),cur=parseFloat((m.style.translate||'0').split(' ')[0])||0,dx=(mr.right-mr.width*.18)-r.left;if(dx<-6){const tk=m.querySelector('#tkveh');spinWheels(tk,true);sfx('whoosh');await slide(m,cur+'px 0px',(cur+dx)+'px 0px',2600,'ease-in');spinWheels(tk,false)}};
/* the car drives up close to the mud before Tukku says he cannot go in */
STAGE_ACTS.carnear=async()=>{const m=$('#mayil'),mud=document.getElementById('bankm');if(!m||!mud)return;const r=m.getBoundingClientRect(),mr=mud.getBoundingClientRect(),dx=(mr.right+14)-r.left;if(dx<-6){const tk=m.querySelector('#tkveh');spinWheels(tk,true);await slide(m,'0px 0px',dx+'px 0px',1400);spinWheels(tk,false)}};
/* the big transformation car: glamorous, shiny, our own classic luxury design (no brand shapes) */
const WHW=(cx,cy,r)=>`<g class="wh"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#1b1b1b"/><circle cx="${cx}" cy="${cy}" r="${r*.78}" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="${r*.55}" fill="#cfd8dc" stroke="#90a4ae" stroke-width="2"/><g class="spk"><path d="M${cx-r*.5} ${cy}H${cx+r*.5}M${cx} ${cy-r*.5}V${cy+r*.5}" stroke="#ffd54f" stroke-width="3"/></g></g>`;
VEH.lux=`<defs><linearGradient id="luxg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd54f"/><stop offset="1" stop-color="#c79100"/></linearGradient></defs><ellipse cx="110" cy="266" rx="104" ry="6" fill="#0005"/><path d="M4 240 Q2 220 20 214 L58 208 Q74 176 108 168 L160 166 Q192 170 206 206 L216 212 Q220 226 214 240Z" fill="url(#luxg)" stroke="#8d6100" stroke-width="4" stroke-linejoin="round"/><path d="M84 206 Q94 182 114 177 L154 177 Q176 182 188 206Z" fill="#b3e5fc" stroke="#8d6100" stroke-width="3"/><path d="M14 226 H206" stroke="#fff" stroke-width="4" opacity=".85" stroke-linecap="round"/><path d="M30 214 Q60 206 90 208" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>${EYES(124,192,26,8)}<path d="M130 203 Q137 210 144 203" stroke="#1b1450" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="224" rx="9" ry="8" fill="#fffde7" stroke="#f9a825" stroke-width="3"/><rect x="4" y="234" width="34" height="8" rx="4" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/><rect x="190" y="232" width="26" height="8" rx="4" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/><g transform="translate(46 204)"><path d="M0 -12 L3 -4 L11 -4 L5 1 L7 9 L0 4 L-7 9 L-5 1 L-11 -4 L-3 -4Z" fill="#fff" stroke="#f9a825" stroke-width="2"/></g><g fill="#fff"><path d="M120 150 l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M178 146 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M60 156 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>${WHW(62,242,23)}${WHW(176,242,23)}`;
/* make sure the dance music always starts (the sound system can be asleep in some players) */
let danceAud=null,dancePending=0;const stopDance=()=>{dancePending=0;try{if(danceAud){danceAud.pause();danceAud=null}}catch(e){}};
/* dance music is a recorded track, like the voices, and starts only after Aara's line so it never plays over speech */
const _beat7=beat;beat=function(){const args=arguments;try{if(actx&&actx.state!=='running')actx.resume()}catch(e){}
 if(ep7()){dancePending=1;BEATMS=60/124*1000;const st=document.getElementById('stage');if(st)st.style.setProperty('--bt',(60/124)+'s');return}
 return _beat7.apply(this,arguments)};
const _mb7=moveBreak;moveBreak=function(big,small,secs,line){
 if(ep7()&&dancePending){dancePending=0;const w=setInterval(()=>{const m=$('#move');if(m&&m.style.display==='block'){clearInterval(w);
  const key='music/tukku-dance'+((((S.done||{})[EPD.id])||0)%3),A=new Audio(window.__AUD&&window.__AUD[key]?'data:audio/mpeg;base64,'+window.__AUD[key]:'audio/'+key+'.mp3');A.volume=.85;stopDance();danceAud=A;try{window.__music&&window.__music(key)}catch(e){}A.play().catch(()=>{danceAud=null;try{_beat7(secs)}catch(e){}})}},100);setTimeout(()=>clearInterval(w),40000)}
 return _mb7.apply(this,arguments)};
/* leaf and sock for the second set of magnet guesses */
MITEM.leaf=`<path d="M0 -40 Q34 -10 0 40 Q-34 -10 0 -40Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="3"/><path d="M0 -34 V46" stroke="#2e7d32" stroke-width="3"/>`;
MITEM.sock=`<path d="M-14 -34 H14 V6 L30 20 Q34 34 18 38 L-14 38 Z" fill="#ef5350" stroke="#b71c1c" stroke-width="3"/><rect x="-14" y="-34" width="28" height="12" fill="#fff"/>`;
/* the Gear Box counter on the tray; tidy up when a show starts */
const _tail7=tail;tail=function(n){_tail7.apply(this,arguments);if(!ep7())return;const tr=$('#tray');if(!tr)return;tr.classList.add('has','ep7');tr.querySelectorAll('.cnt').forEach(e=>e.remove());tr.insertAdjacentHTML('afterbegin',`<b class="cnt">Gear Box: ${n} of ${GOAL}</b>`)};
const _play7=play;play=function(){clear();try{stopDance()}catch(e){}const st=$('#stage');if(st){st.classList.toggle('ep7s',ep7());st.classList.remove('b-shed','b-wash')}const t=$('#tray');if(t)t.classList.remove('has','ep7');return _play7.apply(this,arguments)};
/* the second set of magnet guesses (leaf and sock) plays on about every other run, and always on a repeat */
const _mk7=makeRun;makeRun=function(){const run=_mk7();S.magN=(S.magN||0)+1;const useB=S.magN%2===0;try{if(typeof save==='function')save()}catch(e){}return run.filter(n=>!(n.alt&&!useB)&&!(useB&&n.id==='magnet'))};

/* soft background music only while the child is thinking (silent waits); it stops before anyone speaks */
const _lis7=listen;listen=function(q,ms){if(!ep7()||!(ms>=3000))return _lis7.apply(this,arguments);
 let A=null;try{A=new Audio('audio/music/tukku-wait.mp3');A.loop=true;A.volume=.13;A.play().catch(()=>{A=null});window.__music&&window.__music('music/tukku-wait',1)}catch(e){A=null}
 const p=_lis7.apply(this,arguments);
 const stop=()=>{try{window.__musicstop&&window.__musicstop()}catch(e){}if(!A)return;const a=A;A=null;let v=a.volume;const t=setInterval(()=>{v-=.03;if(v<=0.01){clearInterval(t);try{a.pause()}catch(e){}}else{try{a.volume=v}catch(e){}}},40)};
 p.then(stop,stop);return p};
})();

/* Aara really jumps when she says "Jump!" while counting by tens */
const _sayJ7=say;say=async function(who,t){try{if(ep7()&&who==='a'&&/Jump!?\s*$/.test(String(t))){const a=$('#aara');if(a)a.animate([{translate:'0 0'},{translate:'0 -110px'},{translate:'0 0'}],{duration:380,iterations:3,easing:'ease-out'})}}catch(e){}return _sayJ7.apply(this,arguments)};

/* ten red + ten blue gears drawn on the board while counting by tens */
STAGE_ACTS.gearrows=async()=>{const b=$('#board');if(!b)return;const rows=(c)=>`<div style="display:flex;flex-wrap:wrap;gap:3%;width:36%;justify-content:center">${Array.from({length:10},()=>`<img src="art/tukku/gear-${c}.webp" style="width:17%">`).join('')}</div>`;
 b.className='sumtop';b.innerHTML=`<div style="display:flex;gap:3%;align-items:center;justify-content:center;height:100%;width:100%">${rows('red')}<span style="font:800 6vh Quicksand,sans-serif;color:#fff;text-shadow:0 3px 8px #0008">+</span>${rows('blue')}</div>`;sfx('pop')};
