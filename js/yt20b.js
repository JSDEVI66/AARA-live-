/* v20 part 2: scenes and the script (see tukku-v20-script-YT-FINAL.md) */
'use strict';
const resetT=t=>{t.getAnimations().forEach(a=>a.cancel());t.style.filter='';t.style.scale='1';t.style.opacity='1'};
const cam=async(x,y,s,ms=600)=>{W.style.transformOrigin=`${x}px ${y}px`;await anim(W,[{scale:'1'},{scale:String(s)}],{d:ms})};
const camOff=async(ms=450)=>{await anim(W,[{scale:getComputedStyle(W).scale||'1'},{scale:'1'}],{d:ms});W.getAnimations().forEach(a=>a.cancel());W.style.scale=''};
const AX=90,TXP=325;/* Aara and Tukku standing spots */
/* ---------- town ---------- */
function bgTown(){clear(BG);mk(bgImg('town'),BG)}
const WASHX=1150,SHEDX=368,BLDY=565;
function townProps(){clear(MID);clear(FG);
 const shed=mk(`<g transform="translate(${SHEDX} ${BLDY})"><image href="art/tukku/shed.webp" x="-150" y="-248" width="300" height="248"/></g>`,MID);shed.id='shed';
 const wash=mk(`<g transform="translate(${WASHX} ${BLDY})"><image id="washimg" href="art/tukku/wash.webp" x="-160" y="-270" width="320" height="269"/></g>`,MID);wash.id='wash';return[shed,wash]}
/* ---------- gears on the road for 6 + 4 ---------- */
const SUMY=730,SD=92;
const sumPos=i=>i<6?[520+i*98,SUMY]:[520+5*98+208+(i-6)*98,SUMY];const PLUSX=520+5*98+104;
/* ---------- belly window ---------- */
function panel(w=820,h=520,x=720,y=120){const bolts=Array.from({length:14},(_,k)=>{const a=k/14*6.283;return `<circle cx="${w/2+Math.cos(a)*(w/2-9)}" cy="${h/2+Math.sin(a)*(h/2-9)}" r="6" fill="#ffd600" stroke="#f9a825" stroke-width="2"/>`}).join('');
 const g=mk(`<g transform="translate(${x} ${y})"><ellipse cx="${w/2}" cy="${h/2}" rx="${w/2}" ry="${h/2}" fill="#fafafa" stroke="#4fc3f7" stroke-width="12"/><ellipse cx="${w/2}" cy="${h/2}" rx="${w/2-20}" ry="${h/2-20}" fill="#283593" stroke="#ffd600" stroke-width="7"/>${bolts}<g id="pgears"></g></g>`,HUD);g.id='panel';return g}
const GD2=220,DIST=GD2*.875;
function pairGears(par,cx,cy,sep){const a=mk(`<g class="pg">${GI(0,0,GD2,'red')}</g>`,par),b=mk(`<g class="pg">${GI(0,0,GD2,'red')}</g>`,par);const set=(sepx,rotA,rotB)=>{T3(a,cx-sepx/2,cy,1,rotA);T3(b,cx+sepx/2,cy,1,rotB)};set(sep,18,0);return{a,b,set}}
const rotA=th=>18+th,rotB=th=>-th;
function turnPair(p,sep,ms,deg){return tween(ms,u=>p.set(sep,rotA(deg*u),rotB(deg*u)),t=>t)}
const arrow=(x,y,cw)=>`<g transform="translate(${x} ${y}) ${cw?'':'scale(-1 1)'}"><path d="M-78 24 A84 84 0 0 1 70 -8" fill="none" stroke="#ffee58" stroke-width="16" stroke-linecap="round"/><path d="M52 -44 L96 4 L40 14Z" fill="#ffee58" stroke="#ffee58" stroke-width="6" stroke-linejoin="round"/></g>`;
/* ---------- socks, hands ---------- */
const sock=(c)=>`<path d="M-14 -34 H14 V6 Q14 14 24 18 Q36 24 30 36 Q22 44 6 38 L-14 28Z" fill="#fff" stroke="${c}" stroke-width="5"/><path d="M-14 -22 H14 M-14 -8 H14" stroke="${c}" stroke-width="6"/>`;
/* ======================  SCRIPT  ====================== */
async function main(){
 await Promise.all(['tukku/bg-river.webp','tukku/towtruck-body.webp','tukku/gear-blue-hd.webp','tukku/gear-red-hd.webp','tukku/gear-bluemud-hd.webp','friends/tukku-worry.webp','friends/tukku-worrytalk.webp','friends/tukku-think.webp','friends/tukku-explain.webp','aara/girl-wave.webp','aara/girl-neutral.webp','aara/girl-think.webp'].map(f=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src='art/'+f})));
 W.style.transformOrigin='400px 760px';W.style.scale='1.6';
 const [a,t]=mkChars();LG('start',1);
 buildBank({rings:false});gearBar(0,0,false);
 const bed=BEDXY.map(([x,y])=>[TX+x,TY+y]);
 /* ---- row 1 and 2: the tow truck works, Aara walks in ---- */
 const lp=liftPair('P0',bed,{started:true,slow:true}).then(async()=>{bedG.innerHTML='';bedGears(2);gearEls.P0.forEach(g=>g.remove());await hooksHome()});
 place(t,TXP,835);setPose('t','worry');

 const tag=mk(`<g transform="translate(${TXP+75} 362)"><rect x="-96" y="-34" width="192" height="52" rx="26" fill="#fff8e1" stroke="#1565c0" stroke-width="6"/><text y="6" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="40" fill="#0d47a1">TUKKU</text></g>`,HUD);popIn(tag,350);fx('pop');
 fx('engine');await cp('bank-open');await sleep(250);
 const zo=anim(W,[{scale:'1.6'},{scale:'1'}],{d:1600,e:'ease-in-out'}).then(()=>{W.getAnimations().forEach(x=>x.cancel());W.style.scale=''});
 await sleep(100);fx('whoosh');const inA=slideX(a,-260,AX,1200);await sleep(450);
 const hl=halo();
 const l1=A('Oh no, gears in the mud!',{pose:'think',gap:40});
 await Promise.all([inA,zo,l1]);await cp('open-aara');
 W.style.transformOrigin='0px 840px';const pin=anim(W,[{scale:'1'},{scale:'1.5'}],{d:900});
 await A('What happened, Tukku?',{gap:40});await pin;
 await Tk('I lost my gears! Ten red and ten blue!',{pose:'worrytalk',alt:'worry',rest:'worry',gap:40});await cp('open-tukku');
 const pout=anim(W,[{scale:'1.5'},{scale:'1'}],{d:800}).then(()=>{W.getAnimations().forEach(x=>x.cancel());W.style.scale=''});
 await A('Hello, Buddy!',{pose:'wave',gap:40});await A("I'm Aara.",{gap:40});await pout;
 await A("Let's help Tukku find all twenty!",{gap:60});
 await lp;
 await cp('bank-aara');
 /* ---- row 3: count to ten ---- */
 const dots=[];const mudC=[].concat(PAIRS.Q3,PAIRS.Q1,PAIRS.Q4,PAIRS.Q2);
 tag.remove();await A('How many blue gears can you see?');
 W.style.transformOrigin='640px 760px';const z1=anim(W,[{scale:'1'},{scale:'1.5'}],{d:700});
 setPose('t','neutral');await A('Count with me!');await z1;
 const nm=['One!','Two!','Three!','Four!','Five!','Six!','Seven!','Eight!'];
 for(let i=0;i<8;i++){const [x,y]=mudC[i];dots.push(numDot(x,i<4?634-38-23:693,i+1,19,FG));await A(nm[i],{gap:20,keep:true});if(i===2||i===6)await cp('count-'+(i+1))}
 await camOff(450);
 W.style.transformOrigin='1120px 760px';const z2=anim(W,[{scale:'1'},{scale:'1.4'}],{d:600});
 const bd=bed;const p9=numDot(bd[0][0],bd[0][1]-38-24,9,19,FG),p10=(async()=>{await sleep(900);return numDot(bd[1][0],bd[1][1]-38-24,10,19,FG)})();
 await A('And two on the truck: nine, ten!');
 dots.push(p9);const d10=await p10;dots.push(d10);await z2;await cp('count-truck');
 await camOff(450);
 await A('Ten blue gears!');
 dots.forEach(d=>d.remove());
 await cp('bank-count');signOn=false;
 /* ---- row 4: Tukku is already here ---- */
 setPose('t','explain');
 await cp('tukku-in');
 await Tk('Those are my blue gears! This morning I turned into a red race car, and I zoomed. Let me show you!',{pose:'explain'});
 tag.remove();
 const clk=mk(`<g transform="translate(150 150)"><circle r="70" fill="#fff8e1" stroke="#5d4037" stroke-width="9"/><g id="cl1"><path d="M0 0 V-46" stroke="#5d4037" stroke-width="9" stroke-linecap="round"/><path d="M0 0 H30" stroke="#d84315" stroke-width="9" stroke-linecap="round"/></g><circle r="8" fill="#5d4037"/></g>`,HUD);
 anim(clk.querySelector('#cl1'),[{rotate:'0deg'},{rotate:'-1080deg'}],{d:2400,e:'ease-in'});fx('whoosh');
 await A("Let's go back in time!");
 await cp('bank-clock');
 /* ---- row 5: flashback ---- */
 await flash(260,40,300,async()=>{a.style.display='none';t.style.display='none';await flashbackScene()});
 await flashback(clk);
 /* ---- row 6: back at the bank, title, twenty lost ---- */
 await flash(260,40,300,async()=>{$('#sc').style.filter='';BG.style.filter='';$('#film').style.display='none';clk.remove();buildBank({});bedGears(2);gearEls.P0&&gearEls.P0.forEach(g=>g.remove());PAIRS.P0&&0;a.style.display='';resetT(t);t.style.display='';place(a,AX);setPose('a','neutral');place(t,TXP);setPose('t','think');hookXY=hookRest();drawCables();$('#aaraimg')});
 await cp('bank-after');

 const ttl=title();popIn(ttl,500);fx('ding');
 await cp('title');await A("Now let's play Tukku and the Lost Gears!");await A("Be Tukku's co-pilot, Buddy!",{pose:'wave'});
 ttl.animate([{opacity:1},{opacity:0}],{duration:350*TT,fill:'forwards'}).onfinish=()=>ttl.remove();
 /* ---- row 6b ---- */
 gearBar(0,0,true);fx('pop');await sleep(300);
 await A('Ten red, ten blue.');
 await Tk("Without my gears, my wheels are slow. I can't zoom!",{pose:'think'});
 await A('Tow truck, wait here!');
 await A("First, Tukku needs his red gears to go fast!");await A("Let's find them in town!");
 /* ---- row 7: to town, the choice ---- */
 await flash(260,40,300,async()=>{bgTown();const [shed,wash]=townProps();gearBar(0,0,true);resetT(t);t.style.display='';place(a,80);place(t,-200);setPose('t','neutral')});
 fx('engine');setTimeout(()=>fx('engine'),1500*TT);const rl=slideX(t,-200,350,3600,835,x=>x);
 await rl;
 const gl=mk(`<g transform="translate(${(SHEDX+WASHX)/2+20} 480)"><path d="M0 -26 L7 -8 L26 0 L7 8 L0 26 L-7 8 L-26 0 L-7 -8Z" fill="#ff5252" stroke="#fff" stroke-width="4"/></g>`,FG);
 anim(gl,[{scale:'.4',opacity:0},{scale:'1.3',opacity:1,offset:.4},{scale:'.8',opacity:.9,offset:.7},{scale:'1.2',opacity:1}],{d:1600,it:2});fx('clink');
 await A('Look, a red glint!');await A('Repair shed, or car wash?');
 LG('music',{f:'audio/music/tukku-wait.mp3',wait:true});await sleep(3000);LG('musicstop',{});
 const wsh=$('#wash');wsh.animate([{filter:'brightness(1)'},{filter:'brightness(1.25) drop-shadow(0 0 20px #ffd54f)'}],{duration:500*TT,fill:'forwards'});fx('ding');
 await A('The car wash!');gl.remove();
 /* ---- row 8: six plus four ---- */
 const RIN=[0,1,2,3,4,5,6,7,8,9].map(i=>[WASHX-88+(i%5)*44,i<5?478:520]);
 const inside=RIN.map(([x,y])=>{const g=mk(GI(0,0,50,'red'),FG);T3(g,x,y,.8);g.style.opacity='0';return g});
 inside.forEach((g,i)=>setTimeout(()=>{g.style.opacity='1';if(i%3===0)fx('pop')},(300+i*90)*TT));
 sparks(WASHX,500,6,'#ffd54f');await cp('wash-inside');
 await A('Look! Red gears inside the car wash!');
 const sums=[];const g10=[];
 for(let i=0;i<10;i++){const [x,y]=sumPos(i);const g=mk(GI(0,0,SD,'red'),FG);const [ix,iy]=RIN[i];inside[i].remove();T3(g,ix,iy,.8);g.style.opacity='0';g10.push(g);
   anim(g,[{translate:'0px 0px',opacity:0},{translate:'0px 0px',opacity:1,offset:.01},{translate:'0px 0px',opacity:1}],{d:10});
   fx('pop');tween(650,u=>{T3(g,ix+(x-ix)*u,iy+(y-iy)*u-Math.sin(u*3.14)*110,.8+.2*u,u*360);g.style.opacity='1'});await sleep(i<6?200:260)}
 fx('pop');
 const plus=mk(`<text x="${PLUSX}" y="${SUMY+34}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="104" fill="#d84315">+</text>`,FG);
 const eq=mk(`<g transform="translate(800 190)"><rect x="-230" y="-70" width="460" height="130" rx="40" fill="#fff8e1" stroke="#ff7043" stroke-width="8"/><text y="32" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="92" fill="#d84315">6 + 4 = ?</text></g>`,HUD);popIn(eq,400);
 await sleep(600);await cp('six-plus-four');
 setPose('t','think');await Tk('six gears, and four more rolled out! My robot brain says... a hundred?',{keep:true,capt:'Six gears, and four more rolled out! My robot brain says... a hundred?'});
 const hb=mk(`<g transform="translate(250 250)"><circle r="104" fill="#fff" stroke="#7e57c2" stroke-width="9"/><text y="30" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="92" fill="#5e35b1">100</text></g>`,HUD);popIn(hb,350);fx('pop');
 await sleep(900);await anim(hb,[{opacity:1,scale:'1'},{opacity:0,scale:'1.5'}],{d:350});hb.remove();
 await Tk("No wait, that's wrong. Help!");
 await A('Six plus four, Buddy. How many?');
 eq.style.display='none';await cards([9,7,10],10,3000);
 await A('Ten! Six plus four makes ten.');await cardsOff();
 await cp('sum-done');
 eq.remove();plus.remove();
 let rc=0;gearBar(0,0,true);
 await Promise.all(g10.map((g,i)=>{const [sx,sy]=sumPos(i);return sleep(i*60).then(()=>tween(700,u=>{T3(g,sx+(330-sx)*u,sy+(735-sy)*u-Math.sin(u*3.14)*60,1-.6*u,u*300)})).then(()=>{g.remove();gearBar(++rc,0,true);fx('pop')})}));
 fx('clink');gearBar(10,0,true);sparks(330,735,8);
 setPose('t','cheer');await Tk('Thank you! My red gears are back!',{pose:'cheer'});
 /* ---- row 9: how gears turn ---- */
 await Tk("Let's peek inside! Watch my gears!",{pose:'explain'});
 fx('whoosh');const pn=panel(660,560,470,110);popIn(pn,400);fx('pop');
 const pg=pn.querySelector('#pgears');const PCX=330;const P=pairGears(pg,PCX,280,GD2*1.35);
 await sleep(500);
 await tween(900,u=>P.set(GD2*1.35,rotA(Math.sin(u*12)*10),0),t=>t);
 await tween(700,u=>P.set(GD2*1.35-(GD2*1.35-DIST)*u,18+0,0));fx('clink');
 await cp('peek');await A('When the teeth touch, one gear pushes the next one.',{keep:true});
 const turning=turnPair(P,DIST,2200,150);
 await A('This gear turns this way.');
 const ar1=mk(arrow(PCX-DIST/2,110,true),pg);fx('pop');
 await turning;
 await A('Which way will its neighbor turn: the same way, or the other way?');
 const spin2=turnPair(P,DIST,3200,120);
 LG('music',{f:'audio/music/tukku-wait.mp3',wait:true});await sleep(3000);LG('musicstop',{});
 const ar2=mk(arrow(PCX+DIST/2,110,false),pg);fx('ding');await cp('arrows');
 await A('The other way!');
 await spin2;
 await Tk("Gears pass the turn along. That's how they make me go!",{pose:'explain'});
 pn.remove();
 /* ---- row 10: car to the mud ---- */
 await Tk('Now my wheels can go fast! Race car mode, watch me!',{pose:'cheer'});
 const car=await toCar(330,835,.9,true);spin(car,true);fx('engine');
 await tween(1700,u=>placeCar(car,330+u*1500,835,.9),x=>x*x);
 await flash(160,10,200,async()=>{car.remove();bedGears(2);buildBank({tx:1145});bedGears(2);gearEls.P0.forEach(g=>g.remove());hookXY=hookRest();drawCables();place(a,AX);setPose('a','neutral')});
 {const c2=carGroup(MID,-200,835,.9,true);c2.id='car';spin(c2,true);fx('engine');await tween(1300,u=>placeCar(c2,-200+(TXP+200)*u,835,.9),x=>1-(1-x)*(1-x));spin(c2,false);await toRobot(TXP,835)}
 await Tk("Now I'm a robot again!");
 await cp('bank-back');
 /* ---- row 11: multiplication ---- */
 const rings=[0,1,2,3];ringEls.forEach(r=>r.style.display='');
 const ringDest=i=>{const [rx,ry]=RINGS[i];return [[rx-40,ry],[rx+40,ry]]};
 gearBar(10,0,true);
 await A('Tow truck, lift the blue gears!',{keep:true});
 const lifts=['Q1','Q2','Q3','Q4'];
 const L1=liftPair('Q1',ringDest(0));await A('The big hook lifts two gears each time.');await A('Lift one!');await L1;await hooksHome();
 const L2=liftPair('Q2',ringDest(1));await A('Lift two!');await L2;await hooksHome();
 const L3=liftPair('Q3',ringDest(2));await A('Lift three!');await L3;await hooksHome();
 await cp('three-lifts');
 anim(CH,[{opacity:1},{opacity:0}],{d:250});await cam(770,500,1.9,700);
 await A('Three lifts, two gears each time.');await A('How many gears is that?');
 await cards([4,6,8],6,3000);
 await A('Six!');await A('Two, four, six.');await cardsOff();
 await camOff();CH.getAnimations().forEach(x=>x.cancel());CH.style.opacity='';
 const L4=liftPair('Q4',ringDest(3));await A('One more lift!');await L4;await hooksHome();
 await A('Four groups of two make eight.');
 await A('Eight, plus the two on the truck: ten blue gears!');
 setPose('t','cheer');await Tk('Hooray! All my blue gears are out!',{pose:'cheer'});
 await cp('all-out');
 /* ---- row 12: car wash ---- */
 /* load the muddy gears onto the truck, on screen */
 const PILE=[[0,0],[1,0],[2,0],[3,0],[.5,1],[1.5,1],[2.5,1],[1,2],[2,2],[1.5,3]].map(([c,r])=>[40+c*52,470*TS-26-r*46]);
 const mudAt=i=>GI(PILE[i][0],PILE[i][1],50,'bluemud');
 const muddyL=A("Too muddy for Tukku's gear box!");
 bedG.innerHTML=mudAt(0)+mudAt(1);
 {const wr=W.getBoundingClientRect(),k=wr.width/1600;
  const els=['Q1','Q2','Q3','Q4'].flatMap(q=>gearEls[q]||[]);
  els.forEach((g,i)=>{const r=g.getBoundingClientRect();const cx=(r.left+r.width/2-wr.left)/k,cy=(r.top+r.height/2-wr.top)/k;const tx=TX+PILE[i+2][0],ty=TY+PILE[i+2][1];
   g.animate([{translate:'0px 0px'},{translate:`${(tx-cx)/2}px ${(ty-cy)/2-150}px`,offset:.5},{translate:`${tx-cx}px ${ty-cy}px`}],{duration:650*TT,delay:i*150*TT,fill:'forwards',easing:'ease-in-out'});
   setTimeout(()=>{fx('pop');g.style.display='none';bedG.innerHTML+=mudAt(i+2)},(i*150+640)*TT)});
  await sleep((8*150+700)*TT)}
 await muddyL;await cp('loaded');
 const ROADY=775,TKX=1440;
 await flash(260,40,300,async()=>{bgTown();townProps();resetT(t);t.style.display='';place(a,100);a.style.display='none';place(t,TKX)});
 const wtruck=mk(`<image href="art/tukku/towtruck-body.webp" x="0" y="0" width="${TW}" height="${TH}"/>`,MID);
 const pile=mk('',MID);
 const pilePos=[[0,0],[1,0],[2,0],[3,0],[.5,1],[1.5,1],[2.5,1],[1,2],[2,2],[1.5,3]];
 pile.innerHTML=pilePos.map(([c,r])=>GI(40+c*52,470*TS-26-r*46,50,'bluemud')).join('');
 const grp=mk('',MID);grp.appendChild(wtruck);grp.appendChild(pile);grp.id='wt';
 const STOPX=540;grp.setAttribute('transform',`translate(-640 ${ROADY-TH})`);
 fx('engine');setTimeout(()=>fx('engine'),1100*TT);setTimeout(()=>{a.style.display=''},1500*TT);
 await Promise.all([tween(2300,u=>grp.setAttribute('transform',`translate(${-640+(STOPX+640)*u} ${ROADY-TH})`),x=>1-(1-x)*(1-x)),A('Wash the muddy gears!')]);
 await cp('wash-arrive');a.style.display='';
 /* close view of the car wash: muddy gears hop in, bubbles cover them, brown turns blue */
 const WCX=WASHX-5,WCY=470;W.style.transformOrigin=`${WCX}px ${WCY}px`;await anim(W,[{scale:'1'},{scale:'2.15'}],{d:700});
 const gl2=[...pile.children];
 const CL=[0,1,2,3,4,5,6,7,8,9].map(i=>[WASHX-88+(i%5)*40,i<5?470:508]);
 const cg=CL.map(([x,y])=>{const g=mk(`<g>${GI(0,0,50,'blue')}<g class="mud">${GI(0,0,50,'bluemud')}</g></g>`,FG);T3(g,x,y,.72);g.style.opacity='0';return g});
 const bub=(n,big)=>{for(let k=0;k<n;k++){const bx=WASHX-95+Math.random()*170,by=532-Math.random()*80,r=(big?9:6)+Math.random()*(big?13:10);const b=mk(`<circle r="${r}" fill="#ffffffb0" stroke="#4fc3f7" stroke-width="2.5"/><circle cx="${-r*.3}" cy="${-r*.3}" r="${r*.25}" fill="#fff"/>`,FG);b.setAttribute('transform',`translate(${bx} ${by})`);
   anim(b,[{translate:'0px 0px',scale:'.4',opacity:0},{translate:`${(Math.random()-.5)*24}px -40px`,scale:'1',opacity:1,offset:.35},{translate:`${(Math.random()-.5)*34}px -70px`,scale:'1.2',opacity:0}],{d:1000+Math.random()*700,delay:Math.random()*500,e:'ease-out'}).then(()=>b.remove())}};
 for(let i=0;i<gl2.length;i++){const g=gl2[i];const bb=g.getBBox();const sx=STOPX+bb.x+bb.width/2,sy=ROADY-TH+bb.y+bb.height/2;g.style.transformBox='view-box';const [tx,ty]=CL[i];
   g.animate([{transform:'translate(0px,0px) scale(1)',opacity:1},{transform:`translate(${(tx-sx)/2}px,${(ty-sy)/2-130}px) scale(1.1)`,opacity:1,offset:.5},{transform:`translate(${tx-sx}px,${ty-sy}px) scale(.7)`,opacity:0.1}],{duration:650*TT,fill:'forwards',delay:i*140*TT,easing:'ease-in'});
   setTimeout(()=>{cg[i].style.opacity='1';fx('pop')},(i*140+620)*TT)}
 await sleep(1500);await cp('wash-gears');bub(18,false);fx('whoosh');await sleep(900);bub(22,true);await sleep(500);await cp('wash-bubbles');
 for(let i=0;i<10;i++){const m=cg[i].querySelector('.mud');m.animate([{opacity:1},{opacity:0}],{duration:700*TT,fill:'forwards',delay:i*110*TT});setTimeout(()=>{fx('pop');if(i%3==0)sparks(CL[i][0],CL[i][1],5,'#e1f5fe')},(i*110+300)*TT)}
 bub(20,true);await sleep(1500);
 let bc=0;const wi=$('#washimg');wi.setAttribute('href','art/tukku/wash-clean.webp');fx('ding');await cp('wash-blue');
 await sleep(300);await camOff(500);
 for(let i=0;i<10;i++){const g=cg[i];const [x0,y0]=CL[i];fx('pop');
   tween(800,u=>{T3(g,x0+(TKX-x0)*u,y0+(700-y0)*u-Math.sin(u*3.14)*160,.72+.2*u,u*240)}).then(()=>{g.remove();gearBar(10,++bc,true)});await sleep(130)}
 await cp('wash-clean');
 setPose('t','cheer');await Tk('Clean! Full power!',{pose:'cheer'});
 gearBar(10,10,true);fx('clink');sparks(TKX,700,10);
 grp.remove();
 /* ---- row 13: full power and the gear box ---- */
  const bar=$('#bar');bar.animate([{filter:'none',scale:'1'},{filter:'drop-shadow(0 0 20px #ffd54f) brightness(1.2)',scale:'1.12'},{filter:'none',scale:'1'}],{duration:900*TT});
 await Tk('All twenty gears! Now I can zoom the fastest!',{pose:'cheer'});
 const car2=await toCar(1440,835,.9,false);spin(car2,true);fx('engine');
 await tween(500,u=>placeCar(car2,1440-u*120,835,.9));await cp('full-power');
 fx('whoosh');
 const ghosts=[1,2,3,4,5,6].map(k=>{const gg=car2.cloneNode(true);gg.removeAttribute('id');gg.style.opacity=String(.6/(k*.8+.4));gg.style.filter='blur(5px)';gg.style.visibility='hidden';MID.insertBefore(gg,car2);return gg});
 const streaks=Array.from({length:12},(_,k)=>{const y=380+k*42;const e=mk(`<rect x="0" y="${y}" width="${520+(k%3)*220}" height="${14+(k%2)*8}" rx="9" fill="${k%2?'#fff':'#fff59d'}" opacity=".9"/>`,MID);e.animate([{transform:'translateX(1700px)'},{transform:'translateX(-1900px)'}],{duration:(700+(k%4)*120)*TT,delay:(k*90)*TT,iterations:2,fill:'both',easing:'linear'});return e});
 await tween(1700,u=>{const x=1320-u*1900;placeCar(car2,x,835,.95);ghosts.forEach((gg,k)=>{placeCar(gg,x+(k+1)*70*Math.min(1,u*5),835,.95);gg.style.visibility=''})},x=>x*x);
 ghosts.forEach(gg=>gg.remove());streaks.forEach(e=>e.remove());
 car2.remove();
 await flash(150,10,200,async()=>{});
 {const c3=carGroup(MID,1900,835,.9,false);c3.id='car';spin(c3,true);fx('engine');await tween(1100,u=>placeCar(c3,1900-(1900-1440)*u,835,.9),x=>1-(1-x)*(1-x));spin(c3,false);await toRobot(1440,835)}
 place(t,1440);
 const lookLine=Tk('Look inside! My gears fit and turn!',{pose:'explain'});
 const pn2=panel(940,470,330,150);popIn(pn2,400);fx('pop');
 const pg2=pn2.querySelector('#pgears');const D3=90,dst3=D3*.875;
 const chain=(y,col,n=10)=>Array.from({length:n},(_,i)=>{const g=mk(`<g>${GI(0,0,D3,col)}</g>`,pg2);const x=470-(n-1)/2*dst3+i*dst3;return {g,x,y,i}});
 const rowR=chain(150,'red'),rowB=chain(320,'blue');
 const setRow=(r,th)=>r.forEach(o=>T3(o.g,o.x,o.y,1,o.i%2===0?18+th:-th));
 setRow(rowR,0);setRow(rowB,0);
 const tr=tween(7600,u=>{setRow(rowR,420*u);setRow(rowB,-420*u)},x=>x);await cp('look-inside');await lookLine;
 const gbLine=Tk('Gear box closed! All twenty gears are home!',{pose:'cheer'});
 await sleep(1300);await cp('hatch-open');
 pn2.style.transformBox='fill-box';pn2.style.transformOrigin='center';fx('clank');await anim(pn2,[{scale:'1',opacity:1},{scale:'.04',opacity:1,offset:.85},{scale:'.02',opacity:0}],{d:600,e:'ease-in'});await cp('hatch-closed');
 await gbLine;await tr;
 pn2.remove();
 /* ---- row 14: socks ---- */
 await flash(200,20,260,async()=>{buildBank({});bedGears(0);gearEls.P0&&0;place(a,160);place(t,1440);setPose('t','cheer');gearBar(10,10,false);$('#bar').style.display='none';clear(MID);clear(FG);bgBank(false);});
 setPose('t','happy');
 await Tk('You saved my gears! You are the best co-pilot!',{pose:'cheer'});
 const SR=[[500,0],[680,0],[860,0],[1040,0],[1220,0]];
 const ropeY=x=>430+26*(1-Math.pow((x-860)/500,2));
 mk(`<g><rect x="338" y="412" width="16" height="300" rx="6" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/><rect x="1366" y="412" width="16" height="300" rx="6" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/><path d="M354 428 Q860 484 1366 428" fill="none" stroke="#6d4c41" stroke-width="6" stroke-linecap="round"/></g>`,MID);
 const cols=['#e53935','#1e88e5','#43a047','#8e24aa','#fb8c00'];
 const sp=(async()=>{for(let i=0;i<5;i++){const x=SR[i][0],ry=ropeY(x);const g=mk(`<g transform="translate(-24 0)">${sock(cols[i])}</g><g transform="translate(24 0)">${sock(cols[i])}</g><rect x="-34" y="-62" width="12" height="26" rx="3" fill="#ffcc80" stroke="#8d6e63" stroke-width="2"/><rect x="22" y="-62" width="12" height="26" rx="3" fill="#ffcc80" stroke="#8d6e63" stroke-width="2"/>`,FG);
   await tween(600,u=>T3(g,x,ry+56-(1-u)*(1-u)*260,1.45,Math.sin(u*9)*(1-u)*8),x=>x);T3(g,x,ry+56,1.45,0);fx('pop');await sleep(90)}})();
 await A('Co-pilot job!',{keep:true});await A('At home, count your socks in groups of two!');await sp;
 await cp('socks');
 /* ---- row 15: high five, goodbye ---- */
 clear(MID);clear(FG);
 const FL=(el,x,y,flip)=>el.setAttribute('transform',`translate(${x} ${y})${flip?' scale(-1 1)':''}`);
 setPose('a','wave');setPose('t','wave');
 const hfLine=A('Robot high five!',{pose:'wave',mute:true,rest:'wave'});await sleep(350);
 fx('whoosh');await Promise.all([tween(650,u=>FL(a,160+(712-160)*u,835,true)),tween(650,u=>FL(t,1440+(888-1440)*u,835-45*u,true))]);
 fx('clink');sparks(800,520,12);await cp('highfive');await hfLine;await sleep(350);
 await Promise.all([tween(600,u=>FL(a,712+(160-712)*u,835,true)),tween(600,u=>FL(t,888+(1440-888)*u,790+45*u,true))]);
 FL(a,160,835,false);FL(t,1440,835,false);
 setPose('a','wave');setPose('t','wave');
 await A('Bye-bye, Buddy!',{pose:'wave'});await A('See you next time!',{pose:'wave'});
 /* ---- row 16: parents ---- */
 await A('Big shout-out to the parents, for choosing Aara Live!');
 await A('Parents, free coloring sheets are in the description!');
 await sleep(400);
 LG('end',1);window.__done=true;
}
