/* v20 part 3: flashback scene and boot */
'use strict';
const BLUEMUD=Array.from({length:10},(_,i)=>[1222+(i%5)*72,552+Math.floor(i/5)*46]);
const REDSPOT=i=>[90+(i%5)*78,i<5?660:716];
const ROAD=705;
async function flashbackScene(){
 clear(BG);clear(MID);clear(FG);gearBar(0,0,false);$('#bar').style.display='none';
 BG.style.filter='sepia(.7) saturate(1.05) brightness(.98)';$('#film').style.display='block';
 mk(bgImg('road')+SIGN(610,590,'TOWN',200)+SIGN(1000,470,'RIVER BANK',260),BG);
 const t=tk();place(t,300,ROAD);t.style.display='';setPose('t','neutral');
}
function rollGear(kind,x0,y0,x1,y1,ms,d=58){const g=mk(GI(0,0,d,kind),FG);T3(g,x0,y0);fx('pop');
 return tween(ms,u=>{T3(g,x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(u*3.14)*60*(1-u*.5),1,(x1-x0)*u*.9)},x=>x).then(()=>g)}
async function flashback(clk){
 const t=tk();
 anim(clk.querySelector('#cl1'),[{rotate:'-1080deg'},{rotate:'0deg'}],{d:2400,e:'ease-out'});
 const voice=(async()=>{await Tk('I zoomed down the road. Oops! I forgot to shut my gear box tight!',{pose:'explain'});await Tk('My gears rolled out, one by one. Ten red gears in town. Ten blue gears by the river.',{pose:'explain'})})();
 await sleep(500);
 const S=.85,car=await toCar(300,ROAD,S,true);spin(car,true);fx('engine');
 const doorX=cx=>cx-CW*S/2+.47*CW*S,doorY=ROAD-CARH*S*.26;
 await tween(1500,u=>placeCar(car,300+u*340,ROAD,S),x=>x);
 // the latch jiggles
 spin(car,false);const art=car.querySelector('.carart');art.style.transformOrigin='50% 100%';
 await anim(art,[{rotate:'0deg'},{rotate:'-2deg'},{rotate:'2deg'},{rotate:'-2deg'},{rotate:'0deg'}],{d:600});
 // a big bump pops the door open
 spin(car,true);
 const hop=tween(380,u=>placeCar(car,640+u*30,ROAD-Math.sin(u*3.14)*40,S),x=>x);fx('bonk');
 await hop;
 car.querySelector('#carB').style.display='';fx('clank');
 W.style.transformOrigin=`${doorX(670)}px ${doorY}px`;
 await anim(W,[{scale:'1'},{scale:'1.9'}],{d:450});await cp('fb-door');
 // red gears roll out one by one: the first three slowly, then quicker
 const reds=[];let cx=670;
 for(let i=0;i<10;i++){const slow=i<3;const gx=cx;const [rx,ry]=REDSPOT(i);
   reds.push(rollGear('red',doorX(gx),doorY+10,rx,ry,slow?800:460));
   if(i===2){await sleep(700);await anim(W,[{scale:'1.9'},{scale:'1'}],{d:500});W.getAnimations().forEach(a=>a.cancel());W.style.scale=''}
   const step=slow?650:230;await tween(step,u=>placeCar(car,gx+u*(slow?24:12),ROAD,S),x=>x);cx+=slow?24:12}
 await cp('fb-reds');await Promise.all(reds);
 // drive on past the bump
 fx('engine');
 await tween(1200,u=>placeCar(car,cx+u*(960-cx),ROAD,S),x=>x);
 // blue gears roll off and into the mud, one by one
 W.style.transformOrigin='1350px 610px';anim(W,[{scale:'1'},{scale:'1.55'}],{d:800});
 const blues=[];let bx=960;
 for(let i=0;i<10;i++){const slow=i<2;const [mx,my]=BLUEMUD[i];
   blues.push(rollGear('blue',doorX(bx),doorY+10,mx,my,slow?1200:800,56));
   await tween(slow?700:300,u=>placeCar(car,bx+u*(slow?10:5),ROAD,S),x=>x);bx+=slow?10:5}
 await cp('fb-blue');await Promise.all(blues);
 spin(car,false);
 fx('ding');await cp('fb-freeze');await voice;
 await sleep(800);
 await anim(W,[{scale:'1.55'},{scale:'1'}],{d:500});W.getAnimations().forEach(a=>a.cancel());W.style.scale='';
}
/* ---------- boot ---------- */
window.__start=()=>main();
if(PREV){window.__start=()=>main()}
