/* v20 part 3: flashback scene and boot */
'use strict';
const BLUEMUD=Array.from({length:10},(_,i)=>[1232+(i%5)*64+(i<5?0:32)+((i*37)%5-2),(i<5?556:589)+((i*23)%3-1)]);
const REDSPOT=i=>[90+(i%5)*78+((i*29)%25-12),(i<5?656:716)+((i*17)%11-5)];
const ROAD=705;
async function flashbackScene(){
 clear(BG);clear(MID);clear(FG);gearBar(0,0,false);$('#bar').style.display='none';
 BG.style.filter='sepia(.7) saturate(1.05) brightness(.98)';$('#film').style.display='block';
 mk(bgImg('road')+SIGN(215,585,'TOWN',200)+SIGN(1000,470,'RIVER BANK',260),BG);
 const t=tk();place(t,300,ROAD);t.style.display='';setPose('t','neutral');
}
function rollGear(kind,x0,y0,x1,y1,ms,d=58,arc=60,layer=FG){const g=mk(GI(0,0,d,kind),layer);T3(g,x0,y0);fx('pop');const spinr=(x1-x0)*.9+((x1*7)%40-20);
 return tween(ms,u=>{T3(g,x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(u*3.14)*arc*(1-u*.5),1,spinr*u)},x=>x).then(()=>g)}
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
 // drive on to the river bank
 fx('engine');
 await tween(1500,u=>placeCar(car,cx+u*(1285-cx),ROAD,S),x=>x);
 // zoom to the mud, then the blue gears drop out of the gear box door, roll and land in the mud
 W.style.transformOrigin='1500px 640px';const zm=anim(W,[{scale:'1'},{scale:'1.5'}],{d:800});await zm;
 const blues=[];let bx=1285;
 for(let i=0;i<10;i++){const slow=i<2;const [mx,my]=BLUEMUD[i];
   blues.push(rollGear('blue',doorX(bx),doorY+10,mx,my,slow?1100:700,42,90).then(g=>{MID.insertBefore(g,car);return g}));
   await tween(slow?650:420,u=>placeCar(car,bx+u*(slow?20:26),ROAD,S),x=>x);bx+=slow?20:26;if(i===4)await cp('fb-blue-mid')}
 await cp('fb-blue');await Promise.all(blues);
 fx('engine');await tween(1000,u=>placeCar(car,bx+u*(1800-bx),ROAD,S),x=>x*x);car.remove();await cp('fb-mud-clear');
 spin(car,false);
 fx('ding');await cp('fb-freeze');await voice;
 await sleep(800);
 await anim(W,[{scale:'1.5'},{scale:'1'}],{d:500});W.getAnimations().forEach(a=>a.cancel());W.style.scale='';
}
/* ---------- boot ---------- */
window.__start=()=>(new URLSearchParams(location.search).get('test')==='changes'?testChanges():main());
if(PREV){window.__start=()=>main()}
