/* v20 part 2: scenes and the script (see tukku-v20-script-YT-FINAL.md) */
'use strict';
const resetT=t=>{t.getAnimations().forEach(a=>a.cancel());t.style.filter='';t.style.scale='1';t.style.opacity='1'};
const cam=async(x,y,s,ms=600)=>{W.style.transformOrigin=`${x}px ${y}px`;await anim(W,[{scale:'1'},{scale:String(s)}],{d:ms})};
const hop=(el,n=2,amp=26,d=260)=>{el.animate([{translate:'0px 0px'},{translate:`0px -${amp}px`},{translate:'0px 0px'}],{duration:d*TT,iterations:n,easing:'ease-out'})};
const idle=(el,amp=7,d=700)=>el.animate([{translate:'0px 0px'},{translate:`0px -${amp}px`},{translate:'0px 0px'}],{duration:d*TT,iterations:Infinity,easing:'ease-in-out'});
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
function panel(w=820,h=520,cx=720,cy=300,sc=1,tail){const bolts=Array.from({length:14},(_,k)=>{const a=k/14*6.283;return `<circle cx="${w/2+Math.cos(a)*(w/2-9)}" cy="${h/2+Math.sin(a)*(h/2-9)}" r="6" fill="#ffd600" stroke="#f9a825" stroke-width="2"/>`}).join('');
 const rx_=w*sc/2,ry_=h*sc/2,dir_=tail&&tail[2]<cx?-1:1,ex_=tail?cx+dir_*(rx_*Math.sqrt(Math.max(0,1-Math.pow((tail[1]-cy)/ry_,2)))-16):0;
 const tl=tail?mk(`<path d="M${ex_} ${tail[1]-45} L${tail[2]} ${tail[3]} L${ex_} ${tail[1]+45}Z" fill="#4fc3f7" stroke="#4fc3f7" stroke-width="10" stroke-linejoin="round"/>`,HUD):null;
 const g=mk(`<g transform="translate(${cx-w*sc/2} ${cy-h*sc/2}) scale(${sc})"><ellipse cx="${w/2}" cy="${h/2}" rx="${w/2}" ry="${h/2}" fill="#fafafa" stroke="#4fc3f7" stroke-width="12"/><ellipse cx="${w/2}" cy="${h/2}" rx="${w/2-20}" ry="${h/2-20}" fill="#283593" stroke="#ffd600" stroke-width="7"/>${bolts}<g id="pgears"></g></g>`,HUD);g.id='panel';g._tail=tl;
 const rm=g.remove.bind(g);g.remove=()=>{if(tl)tl.remove();rm()};return g}
const GD2=220,DIST=GD2*.875;
function pairGears(par,cx,cy,sep){const a=mk(`<g class="pg">${GI(0,0,GD2,'red')}</g>`,par),b=mk(`<g class="pg">${GI(0,0,GD2,'red')}</g>`,par);const set=(sepx,rotA,rotB)=>{T3(a,cx-sepx/2,cy,1,rotA);T3(b,cx+sepx/2,cy,1,rotB)};set(sep,18,0);return{a,b,set}}
const rotA=th=>18+th,rotB=th=>-th;
function turnPair(p,sep,ms,deg){return tween(ms,u=>p.set(sep,rotA(deg*u),rotB(deg*u)),t=>t)}
const arrow=(x,y,cw)=>`<g transform="translate(${x} ${y}) ${cw?'':'scale(-1 1)'}"><path d="M-78 24 A84 84 0 0 1 70 -8" fill="none" stroke="#ffee58" stroke-width="16" stroke-linecap="round"/><path d="M52 -44 L96 4 L40 14Z" fill="#ffee58" stroke="#ffee58" stroke-width="6" stroke-linejoin="round"/></g>`;
/* ---------- socks, hands ---------- */
const sock=(c)=>`<path d="M-14 -34 H14 V6 Q14 14 24 18 Q36 24 30 36 Q22 44 6 38 L-14 28Z" fill="#fff" stroke="${c}" stroke-width="5"/><path d="M-14 -22 H14 M-14 -8 H14" stroke="${c}" stroke-width="6"/>`;
/* ======================  SCRIPT  ====================== */
async function main(){
 await Promise.all(['tukku/bg-town.webp','tukku/bg-river.webp','tukku/shed.webp','tukku/wash.webp','tukku/wash-clean.webp','tukku/racecar.webp','tukku/towtruck-body.webp','tukku/gear-blue-hd.webp','tukku/gear-red-hd.webp','tukku/gear-mudthick-hd.webp','friends/tukku-worry.webp','friends/tukku-think.webp','friends/tukku-explain.webp','friends/tukku-cheer.webp','friends/tukku-neutral.webp','friends/tukku-talk.webp','friends/tukku-wave.webp','aara/girl-wave.webp','aara/girl-neutral.webp','aara/girl-think.webp','aara/girl-talk.webp'].map(f=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src='art/'+f})));
 const [a,t]=mkChars();LG('start',1);
 const S=.9,CAR_Y=835;
 const doorXY=cx=>[cx-CW*S/2+.47*CW*S,CAR_Y-CARH*S*.26];
 bgTown();townProps();gearBar(0,0,false);$('#bar').style.display='none';
 a.style.display='none';t.style.display='none';
 /* ---- 0:00 big red race car zooms through town, the gear box pops open, gears fly out behind it ---- */
 ['Hello, Buddy!',"I'm Aara.",'Oh no!','Twenty gears are lost!',"Let's help Tukku find all twenty!","Now let's play Tukku and the Lost Gears!","Be Tukku's co-pilot, Buddy!",'First, Tukku needs his red gears to go fast!',"Let's find them in town!",'Look, a red glint!','Repair shed, or car wash?','Repair shed,','or car wash?','The car wash!'].forEach(x=>dur(DIR.a+fnv(x)+'.mp3'));
 const OS=1.45,OY=845;
 const car=carGroup(MID,250,OY,OS,true);car.id='car';spin(car,true);fx('engine');
 const v1=sleep(500).then(()=>Tk('Zoom, zoom!',{mute:true,gap:0}));let v2=Promise.resolve();
 await tween(1500,u=>placeCar(car,250+u*170,OY,OS),x=>x);await cp('open-zoom');await tween(400,u=>placeCar(car,420+u*180,OY,OS),x=>x);
 spin(car,false);spin(car,true);
 v2=Tk('Oops, my gears!',{mute:true,gap:0});await tween(380,u=>placeCar(car,600+u*40,OY-Math.sin(u*3.14)*55,OS),x=>x);fx('bonk');
 car.querySelector('#carB').style.display='';fx('clank');
 const SP=mk('',MID);MID.insertBefore(SP,car);
 const doorAt=x=>[x-CW*OS/2+.47*CW*OS,OY-CARH*OS*.34];
 const REDS=[],BLUES=[];let cx=640;
 const enterWash=g=>{fx('pop');return tween(500,u=>{const x=g._x+(WASHX-g._x)*u,y=g._y+(540-g._y)*u-Math.sin(u*3.14)*70;T3(g,x,y,1-.6*u,u*260);g.style.opacity=String(1-.85*u)}).then(()=>g.remove())};
 const drive=tween(1800,u=>{cx=640+u*300;placeCar(car,cx,OY,OS)},x=>x);
 for(let i=0;i<10;i++){const [dx,dy]=doorAt(cx);const lx=dx-330-(i%5)*38,ly=770+(i%3)*18;
   REDS.push(rollGear('red',dx,dy-30,lx,ly,700,74,95,SP).then(async g=>{g._x=lx;g._y=ly;await tween(1300,u=>T3(g,lx+(WASHX-70-lx)*u*(.55+.45*u),ly-Math.abs(Math.sin(u*9))*34*(1-u),1,u*500),x=>x);g._x=WASHX-70;g._y=ly-0;enterWash(g);return g}));
   BLUES.push(rollGear('blue',dx,dy-30,dx-380-(i%4)*40,790+(i%3)*14,760,70,95,SP).then(async g=>{const x0=dx-380-(i%4)*40;await tween(1500,u=>T3(g,x0-u*(x0+220),790+(i%3)*14-Math.abs(Math.sin(u*8))*30*(1-u),1,-u*500),x=>x);g.remove();return g}));
   if(i===5)await cp('open-spill');
   await sleep(170)}
 const gearsDone=Promise.all([...REDS,...BLUES]);await drive;
 await v1;await v2;spin(car,false);
 /* ---- he turns back into the robot, wobbly ---- */
 a.style.display='';const inA=slideX(a,-260,520,1200);
 setPose('t','worry');await toRobot(cx,835,false,true);setPose('t','worry');
 t.style.transformOrigin=`${cx}px 835px`;const wob=anim(t,[{rotate:'-3deg'},{rotate:'3deg'},{rotate:'-3deg'}],{d:700,it:3});
 await cp('open-robot');await cam(730,590,1.25,500);
 /* ---- Aara arrives: hello, twenty lost, title ---- */
 halo();
 await soundTail();await A('Oh no!',{gap:40,pose:'think'});await A('Tukku has lost twenty gears!',{gap:40,pose:'explain'});await cp('open-aara');
 hop(a,1,22);await A('Hello, Buddy!',{pose:'wave',gap:40});await inA;await A("I'm Aara.",{gap:40});
 setPose('t','happy');hop(a,1,24,300);hop(t,1,20,300);await A("Let's help Tukku find all twenty!",{gap:0,pose:'cheer'});await gearsDone;
 const camP=camOff(350);
 t.getAnimations().forEach(x=>x.cancel());t.style.transformOrigin='';t.style.rotate='';
 gearBar(0,0,true,'Gears found');fx('pop');
 const walk=tween(5200,u=>{place(a,520+(100-520)*u);place(t,cx+(350-cx)*u)});
 setPose('t','neutral');
 {const LN="Let's look in the repair shed or the car wash to find the red gears!";const D=await dur(DIR.a+fnv(LN)+'.mp3');
  const glow=id=>$(id).animate([{filter:'brightness(1)'},{filter:'brightness(1.2) drop-shadow(0 0 20px #ffd54f)'},{filter:'brightness(1)'}],{duration:1100*TT,easing:'ease-in-out'});
  setTimeout(()=>glow('#shed'),(D||4000)*(LN.indexOf('repair')/LN.length)*TT);setTimeout(()=>glow('#wash'),(D||4000)*(LN.indexOf('car wash')/LN.length)*TT);
  await A(LN,{gap:0});}await walk;
 /* ---- the choice ---- */
 const gl=mk(`<g transform="translate(${WASHX} 482)"><path d="M0 -26 L7 -8 L26 0 L7 8 L0 26 L-7 8 L-26 0 L-7 -8Z" fill="#ff5252" stroke="#fff" stroke-width="4"/></g>`,FG);
 gl.style.transformBox='fill-box';gl.style.transformOrigin='center';anim(gl,[{scale:'.4',opacity:0},{scale:'1.3',opacity:1,offset:.4},{scale:'.8',opacity:.9,offset:.7},{scale:'1.2',opacity:1}],{d:1600,it:2});fx('clink');
 await A('Look, a red glint!');await A('Which one?');
 LG('music',{f:'audio/music/tukku-wait.mp3',wait:true});await sleep(2500);LG('musicstop',{});
 const wsh=$('#wash');wsh.animate([{filter:'brightness(1)'},{filter:'brightness(1.25) drop-shadow(0 0 20px #ffd54f)'}],{duration:500*TT,fill:'forwards'});fx('ding');
 await A('The car wash!');gl.remove();
 /* ---- row 8: six red gears, "are there more?", four more ---- */
 const camW=cam(1150,478,2.1,500);
 const RIN=[0,1,2,3,4,5,6,7,8,9].map(i=>{const c=i<6?Math.floor(i/2):3+Math.floor((i-6)/2),r=i<6?i%2:(i-6)%2;return[WASHX-61+c*30.5,458+r*36]});
 const wallG=mk(`<clipPath id="wclip"><rect x="${WASHX-76}" y="436" width="152" height="86" rx="8"/></clipPath>`,FG);const wallC=mk('',FG);wallC.setAttribute('clip-path','url(#wclip)');
 const inside=RIN.map(([x,y])=>{const g=mk(`<circle r="14" fill="#000" fill-opacity=".3" transform="translate(3 4)" filter="url(#soft)"/>`+GI(0,0,50,'red'),wallC);T3(g,x,y,.56);g.style.opacity='0';return g});
 inside.slice(0,6).forEach((g,i)=>setTimeout(()=>{g.style.opacity='1';if(i%3===0)fx('pop')},(300+i*90)*TT));
 sparks(WASHX,500,6,'#ffd54f');await sleep(700);await cp('wash-inside6');
 await A('Look! Red gears inside the car wash!');await camW;await A("First, Tukku needs his red gears to go fast!",{gap:0,pose:'explain'});await camOff(450);
 {const ttl=title();popIn(ttl,400);fx('ding');$('#bar').style.display='none';
  await A("Now let's play Tukku and the Lost Gears!",{gap:0,pose:'explain'});await A("Be Tukku's co-pilot, Buddy!",{pose:'wave',gap:0});
  ttl.animate([{opacity:1},{opacity:0}],{duration:300*TT,fill:'forwards'}).onfinish=()=>ttl.remove()}
 const g10=[];
 const rollOut=async(i,fast)=>{const [x,y]=sumPos(i);const g=mk(GI(0,0,SD,'red'),FG);const [ix,iy]=RIN[i];inside[i].remove();T3(g,ix,iy,.56);g.style.opacity='0';g10.push(g);
   fx('pop');tween(650,u=>{T3(g,ix+(x-ix)*u,iy+(y-iy)*u-Math.sin(u*3.14)*110,.56+.44*u,u*360);g.style.opacity='1'});await sleep(fast?200:260)};
 for(let i=0;i<6;i++)await rollOut(i,true);
 await sleep(500);
 const six=numDot(sumPos(2)[0]+49,SUMY-96,6,30,FG);gearBar(6,0,true,'Gears found');fx('ding');await cp('wash-six');
 await A('Are there more?');$('#bar').style.display='none';sparks(WASHX,500,8,'#ffd54f');
 inside.slice(6).forEach((g,i)=>setTimeout(()=>{g.style.opacity='1';fx('pop')},(100+i*120)*TT));await sleep(900);
 for(let i=6;i<10;i++)await rollOut(i,false);
 await sleep(500);
 const four=numDot(sumPos(7)[0]+49,SUMY-96,4,30,FG);fx('ding');
 const plus=mk(`<text x="${PLUSX}" y="${SUMY+34}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="104" fill="#d84315">+</text>`,FG);
 const eq=mk(`<g transform="translate(800 190)"><rect x="-230" y="-70" width="460" height="130" rx="40" fill="#fff8e1" stroke="#ff7043" stroke-width="8"/><text y="32" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="92" fill="#d84315">6 + 4 = ?</text></g>`,HUD);popIn(eq,400);
 await sleep(400);await cp('six-plus-four');
 setPose('t','think');await Tk('Six gears, and four more rolled out! How many is that? Count with me!',{pose:'explain'});
 await A('Six plus four, Buddy. How many?');
 eq.style.display='none';await cards([9,7,10],10,3000);
 await A('Ten! Six plus four makes ten.');await cardsOff();gearBar(10,0,true,'Gears found');fx('ding');
 await cp('sum-done');
 eq.remove();plus.remove();six.remove();four.remove();
 await Promise.all(g10.map((g,i)=>{const [sx,sy]=sumPos(i);return sleep(i*60).then(()=>tween(700,u=>{T3(g,sx+(330-sx)*u,sy+(735-sy)*u-Math.sin(u*3.14)*60,1-.6*u,u*300)})).then(()=>{g.remove();fx('pop')})}));
 fx('clink');sparks(330,735,8);
 setPose('t','cheer');await Tk('Thank you! My red gears are back!',{pose:'cheer'});
 /* ---- row 9: how gears turn (robot, open hatch) ---- */
 await Tk("Let's peek inside! Watch my gears!",{pose:'explain'});
 fx('whoosh');const pn=panel(660,560,720,520,.62,[515,640,420,700]);popIn(pn,400);fx('pop');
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
 /* ---- row 10: "Let's go to the river bank!" and he becomes the race car (and stays the car) ---- */
 await Tk("Let's go to the river bank to find the blue ones!",{pose:'cheer'});
 await Tk('Now my wheels can go fast! Race car mode, watch me!',{pose:'cheer'});
 const carR=await toCar(330,835,.9,true);spin(carR,true);fx('engine');await cp('car-drive');
 await tween(1700,u=>placeCar(carR,330+u*1500,835,.9),x=>x*x);
 await flash(160,10,200,async()=>{carR.remove();buildBank({tx:1850});bedG.innerHTML='';hookXY=hookRest();drawCables();place(a,AX);setPose('a','neutral');gearBar(10,0,true,'Gears found')});
 const c2=carGroup(MID,-200,835,.9,true);c2.id='car';spin(c2,true);fx('engine');
 await tween(1300,u=>placeCar(c2,-200+(TXP+200)*u,835,.9),x=>1-(1-x)*(1-x));spin(c2,false);
 await cp('bank-muddy');
 {const zm=cam(760,880,1.3,1000);await A('Look, the blue gears are stuck in the mud!',{pose:'explain',gap:0});await zm;await A("Let's get a tow truck to get the gears out!",{gap:0});camOff(600)}
 /* the tow truck drives in */
 fx('beep');setTimeout(()=>fx('beep'),380*TT);fx('engine');await tween(1800,u=>{setTruck(1850+(1145-1850)*u);hookXY=hookRest();drawCables()},x=>1-(1-x)*(1-x));
 await cp('truck-in');
 await A('This is the tow truck. It is strong!');
 /* ---- row 11: multiplication, five groups of two ---- */
 ringEls.forEach(r=>r.style.display='');
 const ringDest=i=>{const [rx,ry]=RINGS[i];return [[rx-40,ry],[rx+40,ry]]};
 await A('Tow truck, lift the blue gears!',{keep:true});
 const barB=n=>gearBar(10,n,true,'Gears found');
 const L1=liftPair('Q1',ringDest(0)).then(()=>{barB(2);fx('pop')});await A('The big hook lifts two gears each time.');await A('Lift one!');await L1;await hooksHome();
 const L2=liftPair('Q2',ringDest(1)).then(()=>{barB(4);fx('pop')});await A('Lift two!');await L2;await hooksHome();
 const L3=liftPair('Q3',ringDest(2));await A('Lift three!');await L3;await hooksHome();
 await cp('three-lifts');
 $('#bar').style.display='none';
 anim(CH,[{opacity:1},{opacity:0}],{d:250});await cam(520,500,1.9,700);
 await A('Three lifts, two gears each time.');await A('How many gears is that?');
 await cards([4,6,8],6,3000);
 await A('Six!');await A('Two, four, six.');await cardsOff();barB(6);fx('ding');
 await camOff();CH.getAnimations().forEach(x=>x.cancel());CH.style.opacity='';
 const L4=liftPair('Q4',ringDest(3)).then(()=>{barB(8);fx('pop')});await A('Two more lifts!');await L4;await hooksHome();
 const L5=liftPair('Q5',ringDest(4));await L5;barB(10);fx('pop');await hooksHome();
 await cp('five-rings');
 await A('Five groups of two make ten!');
 {const hop=tween(520,u=>placeCar(c2,TXP,835-Math.abs(Math.sin(u*6.28))*34,.9),x=>x);
  await Tk('Hooray! All my blue gears are out!',{pose:'cheer'});await hop;placeCar(c2,TXP,835,.9)}
 await cp('all-out');
 /* ---- load the muddy gears onto the truck, then "The gears are muddy! Let's wash them!" ---- */
 const PILE=[[0,0],[1,0],[2,0],[3,0],[.5,1],[1.5,1],[2.5,1],[1,2],[2,2],[1.5,3]].map(([c,r])=>[40+c*52,470*TS-26-r*46]);
 const mudAt=i=>GI(PILE[i][0],PILE[i][1],50,'bluemud');
 const muddyL=A("The gears are muddy! Let's wash them!");
 bedG.innerHTML='';
 {const wr=W.getBoundingClientRect(),k=wr.width/1600;
  const els=['Q1','Q2','Q3','Q4','Q5'].flatMap(q=>gearEls[q]||[]);
  els.forEach((g,i)=>{const r=g.getBoundingClientRect();const cx2=(r.left+r.width/2-wr.left)/k,cy=(r.top+r.height/2-wr.top)/k;const tx=TX+PILE[i][0],ty=TY+PILE[i][1];
   g.animate([{translate:'0px 0px'},{translate:`${(tx-cx2)/2}px ${(ty-cy)/2-150}px`,offset:.5},{translate:`${tx-cx2}px ${ty-cy}px`}],{duration:650*TT,delay:i*150*TT,fill:'forwards',easing:'ease-in-out'});
   setTimeout(()=>{fx('pop');g.style.display='none';bedG.innerHTML+=mudAt(i)},(i*150+640)*TT)});
  await sleep((10*150+700)*TT)}
 await muddyL;await cp('loaded');
 /* the car and the truck drive off together */
 fx('engine');await Promise.all([tween(1500,u=>placeCar(c2,TXP+u*1700,835,.9),x=>x*x),tween(1500,u=>{setTruck(1145+u*900);hookXY=hookRest();drawCables()},x=>x*x)]);
 /* ---- town: the car wash, muddy going in ---- */
 const ROADY=822,TKX=1350,STOPX=540;
 await flash(260,40,300,async()=>{c2.remove();bgTown();townProps();gearBar(10,10,true,'Gears found');t.style.display='none';place(a,100);a.style.display=''});
 const wtruck=mk(`<image href="art/tukku/towtruck-body.webp" x="0" y="0" width="${TW}" height="${TH}"/>`,MID);
 const pile=mk('',MID);
 pile.innerHTML=PILE.map(([x,y])=>GI(x,y,50,'bluemud')).join('');
 const grp=mk('',MID);grp.insertAdjacentHTML('beforeend',`<ellipse cx="${TW*.5}" cy="${TH-4}" rx="${TW*.46}" ry="16" fill="#000" fill-opacity=".28"/>`);grp.appendChild(wtruck);grp.appendChild(pile);grp.id='wt';
 grp.setAttribute('transform',`translate(-640 ${ROADY-TH})`);
 const car3=carGroup(MID,-100,835,.9,true);car3.id='car';spin(car3,true);
 fx('engine');setTimeout(()=>fx('engine'),1100*TT);
 await Promise.all([tween(3000,u=>{grp.setAttribute('transform',`translate(${-1000+(STOPX+1000)*u} ${ROADY-TH})`);placeCar(car3,-100+(TKX+100)*u,835,.9)},x=>1-(1-x)*(1-x))]);
 spin(car3,false);await cp('wash-arrive');
 /* close view: muddy gears hop in, bubbles, brown turns blue (shiny) */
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
 for(let i=0;i<10;i++){const m=cg[i].querySelector('.mud');m.animate([{opacity:1},{opacity:0}],{duration:700*TT,fill:'forwards',delay:i*110*TT});setTimeout(()=>{fx('pop');fx('shine');sparks(CL[i][0],CL[i][1],5,'#e1f5fe')},(i*110+300)*TT)}
 bub(20,true);await sleep(1500);
 const wi=$('#washimg');wi.setAttribute('href','art/tukku/wash-clean.webp');fx('ding');await cp('wash-shiny');
 await sleep(500);await camOff(500);
 /* the shiny gears fly into the car's open door */
 const [DX,DY]=doorXY(TKX);car3.querySelector('#carB').style.display='';fx('clank');
 for(let i=0;i<10;i++){const g=cg[i];const [x0,y0]=CL[i];fx('pop');
   tween(800,u=>{T3(g,x0+(DX-x0)*u,y0+(DY-y0)*u-Math.sin(u*3.14)*160,.72+.2*u-.5*u*u*.3,u*240)}).then(()=>{g.remove()});await sleep(130)}
 await sleep(700);car3.querySelector('#carB').style.display='none';fx('clink');sparks(TKX,700,10);
 await cp('wash-clean');
 await Tk('Clean! Full power!',{pose:'cheer'});
 [0,380,760].forEach(d=>setTimeout(()=>fx('beep'),d*TT));fx('engine');
 await tween(1700,u=>grp.setAttribute('transform',`translate(${STOPX-(STOPX+700)*u} ${ROADY-TH})`),x=>x*x);grp.remove();
 /* ---- row 13: two rows of ten make twenty ---- */
 $('#bar').style.display='none';
 const rowR=[],rowB=[];for(let i=0;i<10;i++){const x=300+i*80;rowR.push([x,650]);rowB.push([x,752])}
 const rg=[];
 const rowsP=(async()=>{
 for(let i=0;i<10;i++){const g=mk(GI(0,0,76,'red'),FG);T3(g,rowR[i][0],rowR[i][1],1,0);rg.push(g);popIn(g,200);fx('pop');await sleep(55)}
 await sleep(60);
 for(let i=0;i<10;i++){const g=mk(GI(0,0,76,'blue'),FG);T3(g,rowB[i][0],rowB[i][1],1,0);rg.push(g);popIn(g,200);fx('pop');await sleep(55)}})();
 await A('Ten red, ten blue.');await rowsP;await cp('two-rows');
 await A('How many gears is that?');
 await cards([10,20,30],20,3000);
 await A('Twenty!');await A('Two rows of ten make twenty!');await cardsOff();
 await Promise.all(rg.map((g,i)=>{const [x,y]=i<10?rowR[i]:rowB[i-10];return sleep(i*40).then(()=>tween(600,u=>{T3(g,x+(DX-x)*u,y+(DY-y)*u-Math.sin(u*3.14)*90,1-.45*u,u*200)})).then(()=>{g.remove();fx('pop')})}));
 gearBar(10,10,true,'Gear Box');fx('clink');sparks(TKX,700,10);
 const bar=$('#bar');bar.animate([{filter:'none',scale:'1'},{filter:'drop-shadow(0 0 20px #ffd54f) brightness(1.2)',scale:'1.12'},{filter:'none',scale:'1'}],{duration:900*TT});
 setPose('t','cheer');await Tk('All twenty gears! Now I can zoom the fastest!',{pose:'cheer'});
 /* ---- the full-power zoom (he stays a car), then robot ONCE ---- */
 spin(car3,true);fx('engine');await tween(500,u=>placeCar(car3,TKX+u*120,835,.9));await cp('full-power');
 fx('whoosh');
 const ghosts=[1,2,3,4,5,6].map(k=>{const gg=car3.cloneNode(true);gg.removeAttribute('id');gg.style.opacity=String(.6/(k*.8+.4));gg.style.filter='blur(5px)';gg.style.visibility='hidden';MID.insertBefore(gg,car3);return gg});
 const streaks=Array.from({length:12},(_,k)=>{const y=380+k*42;const e=mk(`<rect x="0" y="${y}" width="${520+(k%3)*220}" height="${14+(k%2)*8}" rx="9" fill="${k%2?'#fff':'#fff59d'}" opacity=".9"/>`,MID);e.animate([{transform:'translateX(-1900px)'},{transform:'translateX(1700px)'}],{duration:(700+(k%4)*120)*TT,delay:(k*90)*TT,iterations:2,fill:'both',easing:'linear'});return e});
 await tween(1700,u=>{const x=TKX+120+u*1900;placeCar(car3,x,835,.95);ghosts.forEach((gg,k)=>{placeCar(gg,x-(k+1)*70*Math.min(1,u*5),835,.95);gg.style.visibility=''})},x=>x*x);
 ghosts.forEach(gg=>gg.remove());streaks.forEach(e=>e.remove());car3.remove();
 {const c3=carGroup(MID,1900,835,.9,false);c3.id='car';spin(c3,true);fx('engine');await tween(1100,u=>placeCar(c3,1900-(1900-TKX)*u,835,.9),x=>1-(1-x)*(1-x));spin(c3,false);await toRobot(TKX,835)}
 setPose('t','cheer');await cp('robot-again');
 /* ---- Look inside, the gear box closes ---- */
 const lookLine=Tk('Look inside! My gears fit and turn!',{pose:'explain'});
 const pn2=panel(940,470,900,680,.62,[1190,690,1385,700]);popIn(pn2,400);fx('pop');
 const pg2=pn2.querySelector('#pgears');const D3=90,dst3=D3*.875;
 const chain=(y,col,n=10)=>Array.from({length:n},(_,i)=>{const g=mk(`<g>${GI(0,0,D3,col)}</g>`,pg2);const x=470-(n-1)/2*dst3+i*dst3;return {g,x,y,i}});
 const rowR2=chain(150,'red'),rowB2=chain(320,'blue');
 const setRow=(r,th)=>r.forEach(o=>T3(o.g,o.x,o.y,1,o.i%2===0?18+th:-th));
 setRow(rowR2,0);setRow(rowB2,0);
 const tr=tween(7600,u=>{setRow(rowR2,420*u);setRow(rowB2,-420*u)},x=>x);await cp('look-inside');await lookLine;
 const gbLine=Tk('Gear box closed! All twenty gears are home!',{pose:'cheer'});
 await sleep(1300);await cp('hatch-open');
 if(pn2._tail)pn2._tail.style.display='none';pn2.style.transformBox='fill-box';pn2.style.transformOrigin='center';fx('clank');await anim(pn2,[{scale:'1',opacity:1},{scale:'.04',opacity:1,offset:.85},{scale:'.02',opacity:0}],{d:600,e:'ease-in'});await cp('hatch-closed');
 await gbLine;await tr;
 pn2.remove();
 /* ---- song slot (about 35 s, reusable Tukku song; file arrives later) ---- */
 await songSlot(a,t);
 /* ---- socks on a clothesline in the sky above the town ---- */
 bgTown();townProps();$('#bar').style.display='none';
 place(a,520);place(t,1080);setPose('t','happy');cam(800,450,1.1,500);
 await Tk('You saved my gears! You are the best co-pilot!',{pose:'cheer'});
 const SR=[420,610,800,990,1180];
 const ropeY=x=>72+24*(1-Math.pow((x-800)/610,2));
 mk(`<g><rect x="182" y="70" width="16" height="540" rx="6" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/><rect x="1402" y="70" width="16" height="540" rx="6" fill="#8d6e63" stroke="#5d4037" stroke-width="4"/><path d="M190 78 Q800 126 1410 78" fill="none" stroke="#6d4c41" stroke-width="6" stroke-linecap="round"/></g>`,MID);
 const cols=['#e53935','#1e88e5','#43a047','#8e24aa','#fb8c00'];
 const sp=(async()=>{for(let i=0;i<5;i++){const x=SR[i],ry=ropeY(x)+22;const g=mk(`<g transform="translate(-24 0)">${sock(cols[i])}</g><g transform="translate(24 0)">${sock(cols[i])}</g><rect x="-34" y="-62" width="12" height="26" rx="3" fill="#ffcc80" stroke="#8d6e63" stroke-width="2"/><rect x="22" y="-62" width="12" height="26" rx="3" fill="#ffcc80" stroke="#8d6e63" stroke-width="2"/>`,FG);
   await tween(600,u=>T3(g,x,ry+56-(1-u)*(1-u)*260,1.3,Math.sin(u*9)*(1-u)*8),x=>x);T3(g,x,ry+56,1.3,0);fx('pop');await sleep(90)}})();
 await A('Co-pilot job!',{keep:true});await A('At home, count your socks in groups of two!');await sp;
 await cp('socks');await camOff(400);
 /* ---- high five, goodbye, parents (in town) ---- */
 clear(MID);clear(FG);townProps();
 const FL=(el,x,y,flip,k=1)=>el.setAttribute('transform',`translate(${x} ${y}) scale(${flip?-k:k} ${k})`);
 setPose('a','wave');setPose('t','wave');
 const hfLine=A('Robot high five!',{pose:'wave',mute:true,rest:'wave'});await sleep(350);
 fx('whoosh');await Promise.all([tween(650,u=>FL(a,560+(690-560)*u,835,true,1+.2*u)),tween(650,u=>FL(t,1040+(910-1040)*u,835-45*u,true,1+.2*u))]);
 fx('clink');sparks(800,520,12);await cp('highfive');await hfLine;await sleep(350);
 await Promise.all([tween(600,u=>FL(a,690+(620-690)*u,835,true,1.2+.1*u)),tween(600,u=>FL(t,910+(980-910)*u,790+45*u,true,1.2+.1*u))]);
 FL(a,620,845,false,1.3);FL(t,980,845,false,1.3);
 setPose('a','wave');setPose('t','wave');
 await A('Bye-bye, Buddy!',{pose:'wave'});await A('See you next time!',{pose:'wave'});await cp('goodbye');
 await A('Big shout-out to the parents, for choosing Aara Live!');
 await A('Parents, free coloring sheets are in the description!');
 await sleep(400);
 LG('end',1);window.__done=true;
}
/* song slot: audio/music/tukku-song.mp3 (tune C). Four caption lines; a simple dance on the beat with feet on the road (bounce, arms up, turn, zoom arms); a bubble shows race car, truck and rocket on their words; gear counter hidden. */
window.TUKKU_SONG=window.TUKKU_SONG||{f:'audio/music/tukku-song-FINAL-v2.mp3',ms:31200,beat0:160,beat:572,
 /* lead starts, kids' echo starts (ms from song start); word times are ms from the start of each lead / echo; null = word stays lit */
 lines:[[0,'Tukku, Tukku, shiny and bright!'],[9100,'Click, clack, spin, in a flash of light!'],[18100,'Race car, big truck, ship to the moon!'],[27100,'Our robot hero, zoom, zoom, zoom!']],
 echo:[4400,13500,22700,29800],
 words:[[0,1400,2700,3200,4000],[100,900,1400,2000,2300,2500,3000,3600],[0,800,1500,2000,2700,3100,3400,3800],[0,600,1000,1800,2200,2400]],
 ewords:[[0,900,1900,2600,3400],[100,900,1400,2000,2300,2500,3000,3600],[200,800,1700,1900,2700,2900,3200,3700],[null,null,null,0,200,400]],
 bub:[18000,27200],icons:[18200,18950,19700],zooms:[28900,29300,29500],sungEnd:30600};
const ROCKET=`<path d="M0 -62 C26 -40 30 10 22 42 L-22 42 C-30 10 -26 -40 0 -62Z" fill="#eceff1" stroke="#90a4ae" stroke-width="4"/><path d="M0 -62 C10 -56 14 -50 16 -44 L-16 -44 C-14 -50 -10 -56 0 -62Z" fill="#e53935"/><circle cx="0" cy="-12" r="12" fill="#4fc3f7" stroke="#0288d1" stroke-width="4"/><path d="M-22 14 L-44 52 L-22 40Z" fill="#e53935"/><path d="M22 14 L44 52 L22 40Z" fill="#e53935"/><path d="M-14 46 Q0 90 14 46Z" fill="#ffb300"/>`;
async function songSlot(a,t){
 const S=window.TUKKU_SONG;const ms=S.ms;$('#bar').style.display='none';
 const AXs=600,TXs=1000,GY=845,K=1.2;
 setPose('a','neutral');setPose('t','neutral');
 const TP=[['wave','neutral'],['explain','neutral'],['wave','explain'],['explain','explain']],AP=[['wave','neutral'],['neutral','wave'],['wave','neutral'],['wave','wave']];
 const pose=(el,x,hop,rot,sy)=>el.setAttribute('transform',`translate(${x} ${GY-hop}) rotate(${rot}) scale(${K} ${sy*K})`);
 LG('music',{f:S.f,wait:false});
 let li=-1,ei=-1,bi=-99,bub=null,ics=[];const ev={};
 const mkIcon=(dx,html)=>{const g=mk(`<g transform="translate(${800+dx} 250)">${html}</g>`,HUD);g.style.opacity='0';return g};
 /* big caption: each word lights up as it is sung; word times follow S.lines (start) + S.lead (how long the lead voice takes), so a new song only needs new numbers */
 const songCap=(i)=>{const c=$('#cap');const ws=S.lines[i][1].split(' ');c.className='song';c.innerHTML=ws.map(w=>`<span>${w}</span>`).join(' ');c.style.display='block'};
 /* every frame: each word is on or off from the CURRENT tween time (no timers), so nothing is left lit when a line or an echo starts */
 const capTick=st=>{const c=$('#cap');if(li<0||c.className!=='song')return;const ls=S.lines[li][0],es=S.echo[li];const lw=S.words[li],ew=S.ewords[li];
  [...c.children].forEach((e,k)=>{const on=st<es?(lw[k]!==undefined&&st-ls>=lw[k]):(ew[k]===null?true:(ew[k]!==undefined&&st-es>=ew[k]));e.classList.toggle('on',on)})};
 /* three little zooms on the last "zoom, zoom, zoom": a short dash with speed lines, calm */
 const zoomDash=()=>{const g=mk(`<g><path d="M-190 -120 H-120 M-210 -90 H-110 M-190 -60 H-120" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/></g>`,HUD);g.setAttribute('transform','translate(1000 835)');anim(g,[{opacity:0,translate:'0px 0px'},{opacity:.9,translate:'40px 0px',offset:.4},{opacity:0,translate:'70px 0px'}],{d:320}).then(()=>g.remove());
  t.animate([{translate:'0px 0px'},{translate:'46px 0px'},{translate:'0px 0px'}],{duration:320*TT,easing:'ease-out'});fx('whoosh')};
 const show=g=>anim(g,[{opacity:0,translate:'0px -26px'},{opacity:1,translate:'0px 0px'}],{d:300,e:'ease-out'});
 await tween(ms,(u)=>{const st=u*ms*1.016+450;
  while(li+1<S.lines.length&&st>=S.lines[li+1][0]){li++;songCap(li)}
  while(ei+1<S.echo.length&&st>=S.echo[ei+1]){ei++}
  capTick(st);
  if(S.zooms)S.zooms.forEach((z,k)=>{if(st>=z&&!ev['z'+k]){ev['z'+k]=1;zoomDash()}});
  if(st>=S.sungEnd&&!ev.sx){ev.sx=1;$('#cap').className='';cap('')}
  if(st>=S.bub[0]&&!ev.b){ev.b=1;bub=mk(`<g transform="translate(800 250)"><rect x="-290" y="-98" width="580" height="196" rx="48" fill="#fff" stroke="#4fc3f7" stroke-width="10"/><path d="M-26 92 L0 150 L26 92Z" fill="#fff" stroke="#4fc3f7" stroke-width="10" stroke-linejoin="round"/><rect x="-22" y="84" width="44" height="18" fill="#fff"/></g>`,HUD);fx('pop')}
  if(st>=S.icons[0]&&!ev.c){ev.c=1;const g=mkIcon(-185,`<image href="art/tukku/racecar.webp" x="-80" y="-52" width="160" height="105"/>`);ics.push(g);show(g);fx('pop')}
  if(st>=S.icons[1]&&!ev.d){ev.d=1;const g=mkIcon(0,`<image href="art/tukku/towtruck-body.webp" x="-82" y="-58" width="164" height="114"/>`);ics.push(g);show(g);fx('pop')}
  if(st>=S.icons[2]&&!ev.e){ev.e=1;const g=mkIcon(185,ROCKET);ics.push(g);show(g);fx('pop')}
  if(st>=S.bub[1]&&bub&&!ev.x){ev.x=1;[bub,...ics].forEach(e=>e.remove())}
  const beat=(st-S.beat0)/S.beat,b=Math.floor(beat),fr=beat-b;
  if(beat>=0&&b!==bi){bi=b;const L=(Math.max(0,li)+(ei===li?2:0))%4;setPose('t',TP[L][b%2]);setPose('a',AP[L][b%2])}
  const on=beat>=0?1:0;
  const hopT=on*Math.abs(Math.sin(Math.PI*fr))*11,hopA=on*Math.abs(Math.sin(Math.PI*((fr+.5)%1)))*7;
  const syT=1+on*.035*Math.cos(2*Math.PI*fr),syA=1+on*.025*Math.cos(2*Math.PI*fr);
  const lean=(off,amp)=>on*amp*Math.sin(Math.PI*(beat+off)/2);
  pose(a,AXs,hopA,lean(0,6),syA);pose(t,TXs,hopT,lean(1,-7),syT)},x=>x);
 $('#cap').className='';cap('');[bub,...ics].forEach(e=>e&&e.parentNode&&e.remove());
 a.removeAttribute('transform');t.removeAttribute('transform');
 setPose('t','neutral');setPose('a','neutral');LG('musicstop',{});
}
/* silent test of the three robot/car changes */
async function testChanges(){const [a,t]=mkChars();LG('start',1);bgTown();townProps();a.style.display='none';
 const c=carGroup(MID,640,845,1.45,true);c.id='car';await sleep(600);await toRobot(640,835);setPose('t','worry');await sleep(900);
 await toCar(640,835,.9,true);await sleep(900);await toRobot(640,835);setPose('t','cheer');await sleep(900);
 await toCar(640,835,.9,true);await sleep(700);await toRobot(640,835);await sleep(700);LG('end',1);window.__done=true}
