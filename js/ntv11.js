/* Number Town v11: whole-scene pictures (bench, dance, swings), concrete run, slow crosswalk, van from the right, wipe + bandage close-ups */
(()=>{
const BGI=n=>`<image href="art/nt/bg-${n}.webp" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>`;
const board=()=>document.getElementById('board');
const rm=id=>{const g=document.getElementById(id);if(g)g.remove()};
async function scn(n,hideBoard=true){rm('wsigng');const b=board();if(b&&hideBoard)b.style.opacity='0';document.body.classList.add('ntscn');
 const old=document.getElementById('bgg');if(old)old.id='bggold';
 const g=inScene('tree','bgg',BGI(n));if(g){const a=g.animate([{opacity:0},{opacity:1}],{duration:1,fill:'backwards'});if(old)a.finished.then(()=>old.remove(),()=>old.remove())}}
async function scnOff(){rm('dancers');rm('bgg');rm('bggold');const b=board();if(b)b.style.opacity='';document.body.classList.remove('ntscn')}
const oldAct={};['boardl','boardm','boardr','boardu'].forEach(k=>oldAct[k]=STAGE_ACTS[k]);
const bx=(k,v)=>async()=>{if(document.body.classList.contains('ntbig')){const b=board();if(b){b.style.opacity='';b.style.setProperty('--bx',v)}}else return oldAct[k]&&oldAct[k]()};
async function A_big(){document.body.classList.add('ntbig')}
async function A_boardon(){const b=board();if(b)b.style.opacity=''}
async function A_boardrr(){const b=board();if(b){b.style.opacity='';b.style.setProperty('--bx','28.5% 0');b.getAnimations().forEach(a=>{if(a.id==='push')a.cancel()});b.style.transformOrigin='50% 100%';b.style.scale='.56'}}
/* bench scenes */
const A_twosit=async()=>{await scn('btwo');sfx('pop')};
const A_pops=async()=>{await scn('bpops',false);sfx('pop')};
const A_sing=async()=>{await scn('bpops');rm('dancers')};
const D={d2:[542,248,299,424],d1:[854,404,179,360],d3:[972,399,209,360],d4:[1116,363,238,420],d5:[1268,367,242,420]};
async function A_dance(){await scn('bdn');rm('dancers');
 const g=inScene('tree','dancers',Object.entries(D).map(([k,[x,y,w,h]])=>`<g class="dn" data-k="${k}"><image href="art/nt/${k}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/></g>`).join(''));
 if(!g)return;let i=0;g.querySelectorAll('.dn').forEach(e=>{e.style.transformBox='fill-box';e.style.transformOrigin='50% 100%';
  e.animate([{transform:'translateY(0) rotate(-2deg)'},{transform:'translateY(-14px) rotate(2deg)'}],{duration:520,direction:'alternate',iterations:Infinity,easing:'ease-in-out',delay:(i++)*110})})}
async function A_swings(){await scn('swing');rm('dancers');const g=document.getElementById('bgg');if(g){g.style.transformOrigin='45% 50%';g.animate([{transform:'scale(1)'},{transform:'scale(1.06)'}],{duration:11000,easing:'linear',fill:'forwards'})}}
/* concrete path for Two's run */
async function A_runbg(){document.body.classList.add('ntpave');const old=document.getElementById('bgg');if(old)old.id='bggold';const g=inScene('tree','bgg',BGI('run'));if(g){const a=g.animate([{opacity:0},{opacity:1}],{duration:450,fill:'backwards'});if(old)a.finished.then(()=>old.remove(),()=>old.remove())}}
/* crosswalk: group starts on the near sidewalk, slowly walks across toward the park */
async function A_xwalk(){const b=board();if(!b)return;ntSetX('w',[1,2,3,4,5]);b.style.transformOrigin='50% 100%';
 const a=b.animate([{translate:'-7vw 27vh',scale:'1'},{translate:'-7vw 3vh',scale:'.62'}],{duration:7000,easing:'linear',fill:'forwards'});await a.finished.catch(()=>{});
 b.getAnimations().forEach(x=>x.cancel());b.style.scale='';b.style.translate='-7vw 3vh';b.style.transformOrigin='';NTX={};ntRepaint()}
/* red car passes BEHIND the group, nobody disappears */
async function A_xcarshot(){inScene('tree','carsg','');const h=document.getElementById('carsg');
 if(h){sfx('beep');const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<image href="art/nt/car-red.webp" x="0" y="372" width="470" height="245"/>`;h.appendChild(g);
  const a=g.animate([{transform:'translateX(-520px)'},{transform:'translateX(1700px)'}],{duration:3200,easing:'linear',fill:'both'});await a.finished.catch(()=>{});g.remove()}}
async function A_xcarbg(){inScene('tree','carsg','');const h=document.getElementById('carsg');
 if(h){sfx('beep');const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<image href="art/nt/car-red.webp" x="0" y="372" width="470" height="245"/>`;h.appendChild(g);
  g.animate([{transform:'translateX(-520px)'},{transform:'translateX(1700px)'}],{duration:6500,easing:'linear',fill:'both'}).finished.then(()=>g.remove(),()=>g.remove())}}
/* van: comes in from the RIGHT and stops clear of Aara and the group */
async function A_vanin(){rm('wsigng');const g=inScene('tree','vang',`<g id="vanbody">${NTI('van-eight',1100,545,500,276)}</g>`);if(g){const v=g.querySelector('#vanbody');v.animate([{transform:'translateX(900px)'},{transform:'translateX(0)'}],{duration:2000,easing:'ease-out',fill:'both'})}sfx('pop')}
/* van interior pictures on the park, zoom on the knee for wipe and bandage */
const VX=170,VY=150,VW=1260,VH=688;
function vanPic(n){return `<image href="art/nt/${n}.webp" x="${VX}" y="${VY}" width="${VW}" height="${VH}"/>`}
const KX=VX+(390/1283)*VW,KY=VY+(440/700)*VH;
async function A_vanon(){const b=board();document.body.classList.add('ntscn');document.body.classList.remove('ntpave');
 const g=inScene('tree','kneelg',`<g id="vzoom">${vanPic('van-in-a')}</g>`);if(g){const a=g.animate([{opacity:0},{opacity:1}],{duration:500,fill:'backwards'});const done=()=>{if(b)b.style.opacity='0';rm('vang')};a.finished.then(done,done)}else{if(b)b.style.opacity='0';rm('vang')}sfx('pop')}
function zoom(k){const z=document.getElementById('vzoom');if(!z)return;z.style.transformOrigin=`${KX}px ${KY}px`;z.animate([{transform:z.style.transform||'scale(1)'},{transform:`scale(${k})`}],{duration:900,easing:'ease-in-out',fill:'forwards'});z.style.transform=`scale(${k})`}
async function A_vanwipe(){const z=document.getElementById('vzoom');if(!z)return;z.innerHTML=vanPic('van-in-w');sfx('pop');zoom(2.1)}
async function A_vanband(){const z=document.getElementById('vzoom');if(!z)return;z.innerHTML=vanPic('van-in-s');sfx('pop');zoom(2.1)}
async function A_vanout(){zoom(1)}
Object.assign(STAGE_ACTS,{noss:async()=>{const g=document.getElementById('tree');if(!g)return;const old=document.getElementById('nosee');if(old)old.remove();const n=document.createElementNS('http://www.w3.org/2000/svg','image');n.id='nosee';n.setAttribute('href','art/nt/bg-parkns.webp');n.setAttribute('x',0);n.setAttribute('y',0);n.setAttribute('width',1600);n.setAttribute('height',900);n.setAttribute('preserveAspectRatio','xMidYMid slice');const first=g.querySelector('image');if(first&&first.nextSibling)g.insertBefore(n,first.nextSibling);else g.appendChild(n)},hid5:async()=>{document.body.classList.add('nthid5')},vis5:async()=>{document.body.classList.remove('nthid5')},cpos:async(p)=>{if(p)document.body.dataset.cp=p;else delete document.body.dataset.cp},capoff:async()=>{const c=document.getElementById('cap');if(c){c.textContent='';c.innerHTML=''}},bigr:async()=>{document.body.classList.add('ntbig');const b=board();if(b){b.style.opacity='';b.style.setProperty('--bx','28.5% 0');b.getAnimations().forEach(a=>{if(a.id==='push')a.cancel()});b.style.transformOrigin='50% 100%';b.style.scale='.56'}},boardrg:async()=>{const b=board();if(b){b.style.opacity='';b.style.setProperty('--bx','28.5% 0');b.getAnimations().forEach(a=>{if(a.id==='push')a.cancel()});b.style.transformOrigin='50% 100%';b.style.scale='.56'}},boardn:async()=>{const b=board();if(b){b.style.opacity='';b.style.translate='-3vw 2vh';b.style.transformOrigin='15% 100%';b.getAnimations().forEach(a=>{if(a.id==='push')a.cancel()});b.style.scale='.85';if(window.NTWATCH)b.animate([{scale:'.85'},{scale:'.9'}],{duration:9000,easing:'ease-out',fill:'forwards',id:'push'})}},xcarbg:A_xcarbg,boardl:bx('boardl','0 0'),boardm:bx('boardm','3vw 0'),boardr:bx('boardr','0 0'),boardu:bx('boardu','0 0'),boardl2:async()=>{const b=board();if(b){document.body.classList.add('ntvan');b.style.setProperty('--bx','-23vw 0')}},big:A_big,boardon:A_boardon,boardrr:A_boardrr,twosit:A_twosit,twobench:A_twosit,popson:A_pops,popsoff:scnOff,scnsing:A_sing,dancepose:A_dance,danceoff:scnOff,scnoff:scnOff,scnswing:A_swings,runbg:A_runbg,xwalk:A_xwalk,xcarshot:A_xcarshot,vanin:A_vanin,vanon:A_vanon,vanwipe:A_vanwipe,vanband:A_vanband,vanout:A_vanout});
if(typeof NTH!=='undefined')NTH[1]=0.84;
const _rb2=ntBoardReset;ntBoardReset=function(){_rb2();document.body.classList.remove('ntvan');rm('dancers');rm('vzoom');document.body.classList.remove('ntscn');const b=board();if(b)b.style.removeProperty('--bx')};
const _pl=play;play=async function(...a){document.body.classList.remove('ntbig','ntscn','ntvan','nthid5','ntdad0','ntdad1','ntdad2','ntu4');delete document.body.dataset.cp;return _pl.apply(this,a)};
})();
