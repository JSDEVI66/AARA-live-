NTMETA['5g']={w:401,h:642};NTMETA['4g']={w:410,h:678};
/* Number Town v12: walking-hands picture for the crossing */
(()=>{
const board=()=>document.getElementById('board');
['van-in-a','van-in-w','van-in-b','walk5','hold5','bg-bdn','bg-bsing','bg-btwo5','van-in-s','1L','1R','3L','3R','4w','4L','5R','4g','5g','5w','1d','3d','4d','5d','2cheer','twob','4','5','bg-bdt','bg-bpops','bg-btwo','bg-swing','bg-run'].forEach(n=>{const i=new Image();i.src='art/nt/'+n+'.webp'});
async function A_xwalk5(){const b=board();if(b)b.style.opacity='0';
 const g=inScene('tree','walkg','<g id="walkw"><g id="walkh"><image href="art/nt/walk5.webp" x="-380" y="-329" width="760" height="329"/></g></g>');if(!g)return;
 const w=g.querySelector('#walkw'),h=g.querySelector('#walkh');
 h.animate([{transform:'translateY(0)'},{transform:'translateY(-9px)'},{transform:'translateY(0)'}],{duration:640,iterations:Infinity,easing:'ease-in-out'});
 const a=w.animate([{transform:'translate(800px,715px) scale(.74)',opacity:1},{transform:'translate(800px,712px) scale(.74)',opacity:1,offset:.05},{transform:'translate(800px,455px) scale(.42)',opacity:1,offset:.94},{transform:'translate(800px,448px) scale(.4)',opacity:0}],{duration:7000,easing:'linear',fill:'forwards'});
 await a.finished.catch(()=>{});g.remove();if(b)b.style.opacity=''}

/* ---- watch version only: slide-ins, slow push, dance moves, recap icons ---- */
const WATCH=()=>!!window.NTWATCH;
let prev=[];
const mo=new MutationObserver(()=>{const b=board();if(!b||!WATCH())return;const cs=[...b.querySelectorAll('.ntc')],now=cs.map(e=>+e.dataset.n);if(document.body.classList.contains('ntcut')){prev=now;return}
 cs.forEach((e,i)=>{if(!prev.includes(+e.dataset.n)&&prev.length+cs.length>0){if(+e.dataset.n===11){e.style.opacity='0';setTimeout(()=>{e.style.opacity='';const st=document.getElementById('stage').getBoundingClientRect(),r=e.getBoundingClientRect();const fx=r.left+r.width/2,fy=r.bottom,W=st.width,H=st.height;const bs=parseFloat(getComputedStyle(board()).scale)||1;const T=(x,y)=>((st.left+W*x-fx)/bs)+'px '+((st.top+H*y-fy)/bs)+'px';e.animate([{translate:T(.965,.49),scale:.46,opacity:0,offset:0},{translate:T(.965,.49),scale:.46,opacity:1,offset:.06},{translate:T(.955,.62),scale:.66,opacity:1,offset:.5},{translate:'0 0',scale:1,opacity:1,offset:1}],{duration:3400,easing:'ease-in-out'})},700);return}if(cs.some(x=>+x.dataset.n===7)&&cs.some(x=>+x.dataset.n===13)&&![7,13].includes(+e.dataset.n))return;const left=i<cs.length/2;e.animate([{translate:(left?'-38vw':'38vw')+' 0',opacity:0},{translate:'0 0',opacity:1}],{duration:500,easing:'ease-out'})}});prev=now});
const bd=document.getElementById('board');if(bd)mo.observe(bd,{childList:true});
let dm=null;
const MOVES={hop:[{translate:'0 0'},{translate:'0 -5vh'},{translate:'0 0'},{translate:'0 -4vh'},{translate:'0 0'}],
 sway:[{rotate:'0deg'},{rotate:'-7deg'},{rotate:'7deg'},{rotate:'-7deg'},{rotate:'0deg'}],
 wiggle:[{rotate:'0deg'},{rotate:'9deg'},{rotate:'-9deg'},{rotate:'9deg'},{rotate:'-9deg'},{rotate:'0deg'}],
 gsway:[{rotate:'0deg',translate:'0 0'},{rotate:'-2.5deg',translate:'0 -.6vh'},{rotate:'0deg',translate:'0 0'},{rotate:'2.5deg',translate:'0 -.6vh'},{rotate:'0deg',translate:'0 0'}],
 squash:[{scale:'1 1'},{scale:'1.12 .88'},{scale:'.9 1.12'},{scale:'1.1 .9'},{scale:'1 1'}]};
function moveEls(els,kind,ms){els.forEach((e,i)=>{try{e.style.transformOrigin='50% 100%';e.animate(MOVES[kind],{duration:ms,delay:i*90,easing:'ease-in-out'})}catch(_){}})}
const ORDER=['hop','sway','wiggle','squash'];
function stopDM(){if(dm){clearInterval(dm);dm=null}}
async function A_dmoves(){stopDM();let k=0;const go=()=>{const kind=ORDER[k++%4],b=board(),a=document.getElementById('aara');moveEls([...(b?b.querySelectorAll('.ntc'):[])],kind,1800);if(a)moveEls([a],'gsway',2400)};go();dm=setInterval(go,2200)}
async function A_dmoff(){stopDM()}
window.NTSONGSEG=(i)=>{if(!WATCH())return;const kind=ORDER[i%4],a=document.getElementById('aara'),bg=document.getElementById('benchg');moveEls([a].filter(Boolean),'gsway',3000);if(bg)moveEls([bg],'hop',900)};
const _rb4=ntBoardReset;ntBoardReset=function(){_rb4();stopDM();const b=board();if(b&&WATCH()){b.getAnimations().filter(a=>a.id==='push').forEach(a=>a.cancel());b.style.transformOrigin='50% 100%';b.animate([{scale:'1'},{scale:'1.06'}],{duration:9000,easing:'ease-out',fill:'forwards',id:'push'})}};
async function A_icon(k){const st=document.getElementById('stage');const f={pwait:'rc-cross',pvan:'rc-van',ppop:'rc-pops'}[k];if(!f)return;let d=document.getElementById('nticon');if(!d){d=document.createElement('div');d.id='nticon';d.style.cssText='position:absolute;left:55%;top:6%;height:58vh;aspect-ratio:1320/760;transform:translateX(-50%);z-index:6;pointer-events:none';st.appendChild(d)}
 {const bb=board();if(bb)bb.style.visibility='hidden'}d.innerHTML='<img src="art/nt/'+f+'.webp" style="width:100%;height:100%;display:block;filter:drop-shadow(0 1vh 2vh #0008)">';d.animate([{scale:'.6',opacity:0},{scale:'1.04',opacity:1,offset:.6},{scale:'1',opacity:1}],{duration:450,fill:'both'});sfx('pop')}
async function A_iconoff(){const d=document.getElementById('nticon');if(d)d.remove();const bb=board();if(bb)bb.style.visibility=''}
async function A_hiw(){try{setPose('wave')}catch(e){}try{glow(1)}catch(e){}}

/* in-video app demo (watch version): faux tap cards with a finger */
const DEMO={pwait:['STOP','Tap the STOP sign!','pgo','GO'],pvan:['Medical van','Tap the medical van!','phouse','House'],pband:['Star bandage','Tap the star bandage!','ppop','Ice pop']};
async function A_demo(...keys){let d=document.getElementById('ntdemo');if(d)d.remove();const st=document.getElementById('stage');
 d=document.createElement('div');d.id='ntdemo';d.style.cssText='position:absolute;inset:0;z-index:30;background:linear-gradient(160deg,#2b1b6b,#5a35b0);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Quicksand,sans-serif;color:#fff';
 d.innerHTML='<div id="ndt" style="font:800 8vh/1 \'Baloo 2\',Quicksand,sans-serif;margin-bottom:3vh;text-align:center;color:#ffd257;text-shadow:0 .5vh 1vh #0008">Play this game in the Aara Live app!</div><div id="ndp" style="position:relative;border:2.4vh solid #14102e;border-radius:7vh;outline:.5vh solid #8a86b8;background:linear-gradient(160deg,#3b2a8c,#6a40c0);padding:4vh 7vh;box-shadow:0 1.5vh 4vh #000a;display:flex;flex-direction:column;align-items:center"><div style="position:absolute;top:-1.75vh;left:50%;width:1.3vh;height:1.3vh;border-radius:50%;background:#46466e;transform:translateX(-50%)"></div><div style="position:absolute;bottom:-1.7vh;left:50%;width:14vh;height:.7vh;border-radius:1vh;background:#8a86b8;transform:translateX(-50%)"></div><div id="ndh" style="font:800 6vh/1 \'Baloo 2\',Quicksand,sans-serif;margin-bottom:3vh;text-align:center"></div><div id="ndr" style="display:flex;gap:7vh"></div></div><div id="ndf" style="position:absolute;font-size:11vh;transition:left .6s ease-in-out,top .6s ease-in-out;left:80%;top:95%;filter:drop-shadow(0 1vh 1vh #0008)">\u{1F446}</div><div id="ndc" style="position:absolute;bottom:3vh;left:0;right:0;text-align:center;font:800 6vh \'Baloo 2\',Quicksand,sans-serif;color:#ffd257;text-shadow:0 .5vh 1vh #0008"></div>';
 st.appendChild(d);
 if(keys.length>0&&window.__demoCap)document.getElementById('ndc').textContent=window.__demoCap;if(!window.__demoCap){const t=document.getElementById('ndt');if(t)t.remove()}
 (async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
  for(const k of keys){const [lab,head,dk,dl]=DEMO[k];if(!document.getElementById('ntdemo'))return;
   document.getElementById('ndh').textContent=head;const row=document.getElementById('ndr');
   const card=(p,l)=>`<div class="ndc" style="width:32vh;height:37vh;border-radius:3vh;background:#fff;color:#2b1b6b;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 1vh 3vh #0006;font:800 5vh Quicksand,sans-serif"><div style="width:21vh;height:21vh">${PIC[p]}</div>${l}</div>`;
   const wrongFirst=k==='pwait'?false:true;row.innerHTML=card(k,lab)+card(dk,dl);const cs=[...row.children];cs.forEach(c=>{const s=c.querySelector('svg');if(s){s.style.width='100%';s.style.height='100%'}});
   cs.forEach(c=>c.animate([{scale:'.6',opacity:0},{scale:'1',opacity:1}],{duration:350,easing:'ease-out'}));await sl(500);
   const r=cs[0].getBoundingClientRect(),sr=st.getBoundingClientRect(),f=document.getElementById('ndf');
   f.style.left=(r.left-sr.left+r.width*.45)+'px';f.style.top=(r.top-sr.top+r.height*.12)+'px';await sl(700);
   cs[0].animate([{scale:'1'},{scale:'.92'},{scale:'1.06'},{scale:'1'}],{duration:400});sfx('ding');
   cs[0].style.outline='1.2vh solid #7CFFB2';const ck=document.createElement('div');ck.textContent='\u2714';ck.style.cssText='position:absolute;margin:-3vh 0 0 22vh;font-size:9vh;color:#2ecc71;text-shadow:0 .5vh 1vh #0005';cs[0].style.position='relative';ck.style.right='-2vh';ck.style.top='-1vh';ck.style.margin='0';cs[0].appendChild(ck);
   await sl(1100);}
 })()}
async function A_demooff(){const d=document.getElementById('ntdemo');if(d)d.remove()}
async function A_wait(ms){await new Promise(r=>setTimeout(r,+ms||1000))}
async function A_democap(t){window.__demoCap=t}


/* ---- v12 fixes: sizes, poses, song camera, van size ---- */
const BGI2=n=>`<image href="art/nt/bg-${n}.webp" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>`;
const rm2=id=>{const g=document.getElementById(id);if(g)g.remove()};
const sceneBg=async(n,hide=true)=>{rm2('wsigng');document.body.classList.remove('ntpave');const b=board();if(b&&hide)b.style.opacity='0';document.body.classList.add('ntscn');
 const old=document.getElementById('bgg');if(old)old.id='bggold';
 const g=inScene('tree','bgg',BGI2(n));if(g){const a=g.animate([{opacity:0},{opacity:1}],{duration:1,fill:'backwards'});if(old)a.finished.then(()=>old.remove(),()=>old.remove())}};
const RAT={'1d':.479,'1L':.396,'1R':.364,'3d':.656,'3L':.487,'3R':.492,'4d':.653,'4L':.5,'4w':.699,'5d':.661,'5R':.458,'5w':.731,'1':.496,'3':.649,'4':.605,'5':.618,'twob':.557,'2cheer':.706};
const im=(k,cx,feet,h,vis)=>{const w=h*RAT[k];return `<image data-p="${k}" href="art/nt/${k}.webp" x="${cx-w/2}" y="${feet-h}" width="${w}" height="${h}" style="display:${vis?'inline':'none'}"/>`};
const DPOSE={1:{cx:1090,feet:776,h:390,seq:['1d','1L','1d','1R']},3:{cx:1245,feet:778,h:390,seq:['3d','3R','3d','3L']},4:{cx:905,feet:775,h:385,seq:['4d','4w','4d','4L']},5:{cx:1440,feet:775,h:385,seq:['5d','5R','5d','5w']}};
let swapT=null;
async function A_dance2(){await sceneBg('bdn');rm2('dancers');
 let html='';for(const n of [4,5,1,3]){const d=DPOSE[n];html+=`<g class="dn" data-k="${n}">${d.seq.filter((p,i,a)=>a.indexOf(p)===i).map((p,i)=>im(p,d.cx,d.feet,d.h,i===0)).join('')}</g>`}
 html+=`<g class="dn" data-k="2">${im('2cheer',660,672,340,true)}${im('twob',660,672,340,false)}</g>`;
 const g=inScene('tree','dancers',html);if(!g)return;
 let i=0;g.querySelectorAll('.dn').forEach(e=>{e.style.transformBox='fill-box';e.style.transformOrigin='50% 100%';
  e.animate([{transform:'translateY(0) rotate(-2deg)'},{transform:'translateY(-14px) rotate(2deg)'}],{duration:520,direction:'alternate',iterations:Infinity,easing:'ease-in-out',delay:(i++)*110})});
 clearInterval(swapT);let tick=0;swapT=setInterval(()=>{if(!document.getElementById('dancers')){clearInterval(swapT);return}tick++;
  for(const n of [1,3,4,5]){const e=g.querySelector(`.dn[data-k="${n}"]`);const seq=DPOSE[n].seq;const p=seq[(tick+n)%seq.length];e.querySelectorAll('image').forEach(x=>x.style.display=x.dataset.p===p?'inline':'none')}
  const t2=g.querySelector('.dn[data-k="2"]');const on=(tick%5)===2||(tick%5)===4?'twob':'2cheer';t2.querySelectorAll('image').forEach(x=>x.style.display=x.dataset.p===on?'inline':'none')},1100)}
/* song scene: kids on the bench (picture), uncles as their own layer so they can jump */
async function A_sing2(){await sceneBg('bsing');rm2('dancers');
 const g=inScene('tree','dancers',`<g class="up" data-k="4">${im('4',1020,790,500,true)}</g><g class="up" data-k="5">${im('5',1280,790,475,true)}</g>`);
 if(g)g.querySelectorAll('.up').forEach(e=>{e.style.transformBox='fill-box';e.style.transformOrigin='50% 100%'});
 const t=document.getElementById('tree');if(t){t.getAnimations().forEach(a=>a.cancel());t.style.transform=''}}
const CAM=[[1,800,450],[1.3,900,450],[1.3,780,450],[1.3,880,450],[1.05,800,450],[1,800,450],[1.3,950,450],[1,800,450]];
let camCur=[1,800,450];
function camTo(i){const t=document.getElementById('tree');if(!t)return;const [s,ox,oy]=CAM[i%8];
 const tf=(s,x,y)=>`translate(${x*(1-s)}px,${y*(1-s)}px) scale(${s})`;
 t.getAnimations().forEach(a=>a.cancel());
 t.animate([{transform:tf(...camCur)},{transform:tf(s,ox,oy)}],{duration:1200,easing:'ease-in-out',fill:'forwards'});camCur=[s,ox,oy];t.style.transform=tf(s,ox,oy)}
function popNums(){const st=document.getElementById('stage');document.querySelectorAll('.ntnum').forEach(x=>x.remove());
 [['1','#ff5c8a',31,17],['2','#29b6f6',40.5,15.5],['3','#ffca28',51,20]].forEach(([n,c,x,y],k)=>setTimeout(()=>{if(!document.getElementById('dancers'))return;const d=document.createElement('div');d.className='ntnum';d.textContent=n;d.style.cssText=`position:absolute;left:${x}%;top:${y}%;transform:translateX(-50%);z-index:8;pointer-events:none;color:${c};font:900 12vh/1 'Baloo 2',Quicksand,sans-serif;-webkit-text-stroke:.8vh #fff;paint-order:stroke fill;text-shadow:0 .8vh 1.6vh #0007`;st.appendChild(d);d.animate([{scale:'.3',opacity:0},{scale:'1.2',opacity:1,offset:.5},{scale:'1',opacity:1}],{duration:500});sfx('pop');setTimeout(()=>d.remove(),1300)},k*1200))}
function hopUncles(on){const g=document.getElementById('dancers');if(!g)return;g.querySelectorAll('.up').forEach((e,i)=>{e.getAnimations().forEach(a=>a.cancel());if(on)e.animate([{transform:'translateY(0)'},{transform:'translateY(-60px)'},{transform:'translateY(0)'}],{duration:620,iterations:6,delay:i*150,easing:'ease-out'})})}
const _seg=window.NTSONGSEG;
window.NTSONGSEG=(i)=>{if(_seg)_seg(i);if(!WATCH())return;if(!document.getElementById('dancers'))return;camTo(i);{const aa=document.getElementById('aara');if(aa){aa.style.transition='translate .5s';aa.style.translate=CAM[i%8][0]>=1.5?'-32vw 0':''}}if(i===4)popNums();};
const _rb5=ntBoardReset;let b;ntBoardReset=function(){_rb5();clearInterval(swapT);camCur=[1,800,450];const t=document.getElementById('tree');if(t){t.getAnimations().forEach(a=>a.cancel());t.style.transform=''}document.querySelectorAll('.ntnum').forEach(x=>x.remove());const aa=document.getElementById('aara');if(aa){aa.style.translate='';aa.style.transition=''}b=document.getElementById('board');if(b){b.style.scale=''}};
async function A_vanin2(){rm2('wsigng');const g=inScene('tree','vang',`<g id="vanbody">${NTI('van-drive',880,420,700,386)}</g>`);if(g){const v=g.querySelector('#vanbody');v.animate([{transform:'translateX(760px)'},{transform:'translateX(0)'}],{duration:2000,easing:'ease-out',fill:'both'})}sfx('pop')}
async function A_twosit2(){await sceneBg('btwo5');sfx('pop')}
if(/watch=1/.test(location.search)){const st=document.createElement('style');st.textContent='#prog{display:none!important}';document.head.appendChild(st)}


async function A_kneepush(){const st=document.getElementById('stage');if(!st)return;const sr=st.getBoundingClientRect();
 const kx=sr.left+sr.width*.476,ky=sr.top+sr.height*.55,S=1.5,D=3400;
 const kf=(s0,tx,ty)=>[{scale:String(s0),translate:'0px 0px'},{scale:String(s0*S),translate:tx+'px '+ty+'px',offset:.26},{scale:String(s0*S),translate:tx+'px '+ty+'px',offset:.62},{scale:String(s0),translate:'0px 0px'}];
 const g=document.getElementById('bgg');if(g){const sv=g.ownerSVGElement,m=sv.getScreenCTM(),f=m.a,Kx=(kx-m.e)/f,Ky=(ky-m.f)/f;
  g.animate(kf(1,(1-S)*Kx,(1-S)*Ky),{duration:D,easing:'ease-in-out'})}
 const b=document.getElementById('board');if(b){const cs=getComputedStyle(b),o=cs.transformOrigin.split(' ').map(parseFloat),s0=parseFloat(cs.scale)||1;
  const tp=(cs.translate&&cs.translate!=='none'?cs.translate.split(' ').map(parseFloat):[0,0]),bx=tp[0]||0,by=tp[1]||0;
  const ox=sr.left+b.offsetLeft+o[0]+bx,oy=sr.top+b.offsetTop+o[1]+by,tx=(1-S)*(kx-ox),ty=(1-S)*(ky-oy);
  b.animate(kf(s0,tx,ty).map(f=>{const q=f.translate.split(' ').map(parseFloat);return Object.assign({},f,{translate:(q[0]+bx)+'px '+(q[1]+by)+'px'})}),{duration:D,easing:'ease-in-out'})}
 const a=document.getElementById('aara');if(a)a.animate([{opacity:1},{opacity:.0,offset:.2},{opacity:0,offset:.7},{opacity:1}],{duration:D})}

async function A_u4place(fast){const bd=document.getElementById('board');if(!fast){if(bd)bd.style.visibility='hidden';await new Promise(r=>setTimeout(r,650))}const st=document.getElementById('stage');if(!st)return;const sr=st.getBoundingClientRect(),W=sr.width,B=document.body;
 B.classList.remove('ntu4');const bs=B.style;['--p4','--p5'].forEach(v=>bs.removeProperty(v));
 const c=n=>{const e=document.querySelector('#board .ntc[data-n="'+n+'"]');if(!e)return null;const r=e.getBoundingClientRect();return r.left+r.width/2-sr.left};
 const h=B.classList.contains('nthid13');B.classList.remove('nthid13');const c4=c(4),c5=c(5),c13=c(13);if(h)B.classList.add('nthid13');window.__u4=[c4,c5,c13,W];
 if(c4!=null)bs.setProperty('--p4',(.39*W-c4)+'px');if(c5!=null)bs.setProperty('--p5',(.61*W-c5)+'px');
 if(c13!=null){bs.setProperty('--d0',(.86*W-c13)+'px');bs.setProperty('--d1',(.92*W-c13)+'px');bs.setProperty('--d2',(1.08*W-c13)+'px')}
 B.classList.add('ntu4');if(bd)bd.style.visibility=''}
async function A_dad0(){document.body.classList.add('ntdad0')}
async function A_dadoff(){document.body.classList.remove('ntdad0','ntdad1','ntdad2','ntu4')}
async function A_halosp(){const a=document.getElementById('aara');if(!a)return;setTimeout(()=>{const old=document.getElementById('hsp');if(old)old.remove();const NS='http://www.w3.org/2000/svg',g=document.createElementNS(NS,'g');g.id='hsp';g.setAttribute('pointer-events','none');
g.innerHTML='<defs><filter id="hspb" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="3.2"/></filter></defs><ellipse cx="94.7" cy="15.4" rx="36" ry="11.5" fill="none" stroke="#ffc400" stroke-width="9" filter="url(#hspb)" opacity=".95"/><ellipse cx="94.7" cy="15.4" rx="35.5" ry="11" fill="none" stroke="#fff3a8" stroke-width="3.2" opacity=".9"/><image href="art/nt/halo-stars.png" x="22" y="-17" width="145" height="72.5"/>';
a.appendChild(g);g.animate([{opacity:0},{opacity:1,offset:.12},{opacity:.65,offset:.3},{opacity:1,offset:.5},{opacity:.65,offset:.7},{opacity:1,offset:.85},{opacity:0}],{duration:2800});setTimeout(()=>g.remove(),2900)},850)}
setInterval(()=>{try{const a=document.getElementById('aara'),p=document.getElementById('padA');if(!a||!p)return;const cs=getComputedStyle(a);const hid=+cs.opacity<.08||cs.visibility==='hidden'||cs.display==='none';p.style.visibility=hid?'hidden':''}catch(e){}},100);
async function A_wavebye(){NTX[1]='v';NTX[3]='v';NTX[4]='v';NTX[7]='v';ntRepaint();NTLOOK='wave';try{setPose('wave')}catch(e){}}
async function A_wavebyeoff(){for(const n of [1,2,3,4,5,7])delete NTX[n];ntRepaint();NTLOOK='';try{setPose('neutral')}catch(e){}}
async function A_wave3(){NTX[3]='v';ntRepaint()}
async function A_wave3off(){if(NTX[3]==='v'){delete NTX[3];ntRepaint()}}
async function A_dadgo(){document.body.classList.add('ntdad1');setTimeout(()=>document.body.classList.add('ntdad2'),1500)}
async function A_vtags(){const st=document.getElementById('stage');if(!st)return;document.querySelectorAll('.vtag').forEach(e=>e.remove());
 [['Doctor Nine',46,30],['Nurse Ten',60,21]].forEach(([t,l,tp],i)=>{const d=document.createElement('div');d.className='vtag';d.textContent=t;d.style.cssText=`position:absolute;left:${l}%;top:${tp}%;transform:translateX(-50%);z-index:12;background:#2b1b6b;color:#fff;font:800 3.6vh 'Baloo 2',Quicksand,sans-serif;padding:.8vh 2.4vh;border-radius:2.4vh;border:.5vh solid #ffd257;box-shadow:0 .6vh 1.6vh #0007;opacity:0;transition:opacity .4s`;st.appendChild(d);setTimeout(()=>d.style.opacity='1',60+i*200);setTimeout(()=>d.style.opacity='0',2900);setTimeout(()=>d.remove(),3400)})}
async function A_leaveall(){const b=board();if(!b)return;delete NTX[7];for(const n of [1,2,3,4,5])NTX[n]='w';ntRepaint();const cs=[...b.querySelectorAll('.ntc')];cs.forEach(c=>{c.style.transition='margin .5s';c.style.marginLeft='5.5%'});await new Promise(r=>setTimeout(r,600));cs.forEach((c,k)=>{const t=getComputedStyle(c).translate;const base=(t&&t!=='none')?t.split(' '):['0px','0px'];const y=base[1]||'0px';c.animate([{translate:base[0]+' '+y,rotate:'-3deg'},{translate:base[0]+' calc('+y+' - 1.8vh)',rotate:'3deg'},{translate:base[0]+' '+y,rotate:'-3deg'}],{duration:480,iterations:Infinity,delay:(k%3)*110,id:'hop'})});const sw=(document.getElementById('stage')||document.body).getBoundingClientRect().width;const l0=b.offsetLeft;const a=b.animate([{left:l0+'px'},{left:(l0+sw*.95)+'px'}],{duration:6800,easing:'linear',fill:'forwards',id:'leave'});try{await a.finished}catch(e){}cs.forEach(c=>c.getAnimations().forEach(x=>{if(x.id==='hop')x.cancel()}));b.style.opacity='0'}
async function A_leaveoff(){const b=board();if(b){b.getAnimations().forEach(a=>{if(a.id==='leave')a.cancel()});b.style.opacity='0'}}

async function A_vanopen(){const v=document.getElementById('vanbody');if(!v)return;try{await Promise.all(v.getAnimations().map(a=>a.finished))}catch(e){}v.innerHTML=NTI('van-eight',880,420,700,386);sfx('pop')}
async function A_cutnext(){document.body.classList.add('ntcut')}
async function A_vanleave(){const k=document.getElementById('kneelg');if(k)k.remove();document.body.classList.remove('ntscn');document.body.classList.add('ntpave');setTimeout(()=>document.body.classList.remove('ntcut'),900);const b=board();if(b)b.style.opacity='';NTX[2]='bnd';ntRepaint();
 const g=inScene('tree','vang',`<g id="vanbody">${NTI('van-eight',880,420,700,386)}</g>`);sfx('pop');await new Promise(r=>setTimeout(r,1100));
 const v=document.getElementById('vanbody');if(!v)return;v.innerHTML=NTI('van-drive',880,420,700,386);sfx('pop');await new Promise(r=>setTimeout(r,600));
 const a=v.animate([{transform:'translateX(0)'},{transform:'translateX(1300px)'}],{duration:1800,easing:'ease-in',fill:'both'});try{await a.finished}catch(e){}rm2('vang')}

async function A_titlebanner(){const st=document.getElementById('stage');if(!st)return;const d=document.createElement('div');d.id='nttitle';d.textContent='Number Town: Park Day';d.style.cssText='position:absolute;left:50%;top:3.2%;transform:translateX(-50%);z-index:7;font:800 5.4vh/1 Quicksand,sans-serif;color:#fff;-webkit-text-stroke:1vh #d63a3a;paint-order:stroke fill;opacity:0;transition:opacity .5s;pointer-events:none;white-space:nowrap;text-shadow:0 .5vh 1vh #0006';st.appendChild(d);setTimeout(()=>d.style.opacity='1',2600);setTimeout(()=>d.style.opacity='0',8600);setTimeout(()=>d.remove(),9300)}
async function A_townpush(){const g=document.getElementById('bgg');if(!g)return;g.style.transformOrigin='50% 60%';g.animate([{transform:'scale(1)'},{transform:'scale(1.3)'}],{duration:4200,easing:'ease-in-out',fill:'forwards'})}
async function A_boardmh(){const b=document.getElementById('board');if(b)b.style.translate='5vw 26vh'}
async function A_hid13(){document.body.classList.add('nthid13')}
async function A_vis13(){document.body.classList.remove('nthid13')}
async function A_hat4(){if(!NTMETA['4g'])return;const pv=NTX[4];NTX[4]='g';ntRepaint();sfx('pop');setTimeout(()=>{NTX[4]=pv;ntRepaint()},1800)}
async function A_glasses5(){if(!NTMETA['5g'])return;const pv=NTX[5];NTX[5]='g';ntRepaint();sfx('pop');setTimeout(()=>{NTX[5]=pv;ntRepaint()},1400)}
async function A_looksafe(){NTLOOK='';ntSetX('');setPose('cheer');sfx('ding');const b=board();if(b)[...b.querySelectorAll('.ntc')].forEach((c,k)=>{const t=getComputedStyle(c).translate;const base=(t&&t!=='none')?t.split(' '):['0px','0px'];const y=base[1]||'0px';c.animate([{translate:base[0]+' '+y},{translate:base[0]+' calc('+y+' - 3.5vh)'},{translate:base[0]+' '+y},{translate:base[0]+' calc('+y+' - 4.5vh)'},{translate:base[0]+' '+y}],{duration:1300,delay:(k%3)*70,easing:'ease-out'})});await new Promise(r=>setTimeout(r,250))}
Object.assign(STAGE_ACTS,{boardmh:A_boardmh,u4place:A_u4place,u4fast:()=>A_u4place(true),hid13:A_hid13,vis13:A_vis13,glasses5:A_glasses5,hat4:A_hat4,townpush:A_townpush,titlebanner:A_titlebanner,looksafe:A_looksafe,cutnext:A_cutnext,vanopen:A_vanopen,vanleave:A_vanleave,leaveall:A_leaveall,leaveoff:A_leaveoff,wavebye:A_wavebye,wavebyeoff:A_wavebyeoff,halosp:A_halosp,wave3:A_wave3,wave3off:A_wave3off,dadoff:A_dadoff,dad0:A_dad0,dadgo:A_dadgo,vtags:A_vtags,kneepush:A_kneepush,dancepose:A_dance2,scnsing:A_sing2,vanin:A_vanin2,twosit:A_twosit2,demo:A_demo,demooff:A_demooff,wait:A_wait,democap:A_democap,hiw:A_hiw,xwalk5:A_xwalk5,dmoves:A_dmoves,dmoff:A_dmoff,icon:A_icon,iconoff:A_iconoff});
})();

/* v12b: ice-pop close-up, quicker pauses, stop pose */
Object.assign(STAGE_ACTS,{camice:async()=>{const t=document.getElementById('tree');if(!t)return;const tf=(s,x,y)=>`translate(${x*(1-s)}px,${y*(1-s)}px) scale(${s})`;t.getAnimations().forEach(a=>a.cancel());t.animate([{transform:tf(1,700,480)},{transform:tf(1.55,700,480)}],{duration:900,easing:'ease-in-out',fill:'forwards'});t.style.transform=tf(1.55,700,480)},camoff:async()=>{const t=document.getElementById('tree');if(!t)return;t.getAnimations().forEach(a=>a.cancel());t.style.transform=''},stoppose:async()=>{}});
if(/watch=1/.test(location.search)){const _b=STAGE_ACTS.beat;STAGE_ACTS.beat=async()=>{await sleep(900)}}
