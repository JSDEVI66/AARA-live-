/* Number Town v7: town opening, scene backgrounds, crosswalk with one red car, Two run/walk/bandage poses, van interior, Uncle Four on the phone */
(()=>{
const BG=n=>`<image href="art/nt/bg-${n}.webp" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>`;
async function actBg(n){if(n!=='h45')document.body.classList.remove('ntu4');document.body.classList.toggle('ntpave',/^(xw[01]|town|entr)$/.test(n));const _w=document.getElementById('wsigng');if(_w&&n!=='xw1')_w.remove();const old=document.getElementById('bgg');if(old)old.id='bggold';const g=inScene('tree','bgg',BG(n));if(g){const a=g.animate([{opacity:0},{opacity:1}],{duration:450,fill:'backwards'});if(old)a.finished.then(()=>old.remove(),()=>old.remove())}}
async function actBgOff(){document.body.classList.remove('ntpave');const _w=document.getElementById('wsigng');if(_w)_w.remove();['bgg','bggold'].forEach(i=>{const g=document.getElementById(i);if(g)g.remove()})}
async function actZoomIn(){const g=document.getElementById('bgg');if(!g)return;g.style.transformOrigin='50% 60%';
 const a=g.animate([{transform:'scale(1)'},{transform:'scale(2.6)'}],{duration:window.NTWATCH?1500:2600,easing:'ease-in',fill:'forwards'});await a.finished;await actBg('entr')}
async function actXCar(){inScene('tree','carsg','');const h=document.getElementById('carsg');if(!h)return;sfx('beep');
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<image href="art/nt/car-red.webp" x="0" y="452" width="340" height="177"/>`;h.appendChild(g);
 const a=g.animate([{transform:'translateX(-380px)'},{transform:'translateX(1700px)'}],{duration:3800,easing:'linear',fill:'both'});await a.finished.catch(()=>{});g.remove()}
async function actXCarShot(){const b=document.getElementById('board'),m=document.getElementById('mayil'),pb=document.getElementById('padB');
 [b,m,pb].forEach(e=>{if(e){e.style.transition='opacity .3s';e.style.opacity='0'}});if(pb)pb.style.visibility='hidden';await sleep(350);
 inScene('tree','carsg','');const h=document.getElementById('carsg');
 if(h){sfx('beep');const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<image href="art/nt/car-red.webp" x="0" y="372" width="470" height="245"/>`;h.appendChild(g);
  const a=g.animate([{transform:'translateX(-520px)'},{transform:'translateX(1700px)'}],{duration:2800,easing:'linear',fill:'both'});await a.finished.catch(()=>{});g.remove()}
 [b,m,pb].forEach(e=>{if(e)e.style.opacity=''});if(pb)pb.style.visibility='';await sleep(400);[b,m,pb].forEach(e=>{if(e)e.style.transition=''})}
async function actWalkSign(){inScene('tree','wsigng','<g><rect x="1172" y="236" width="85" height="98" rx="10" fill="#0b130d"/><g fill="#f2f2f2" stroke="#f2f2f2" stroke-linecap="round" stroke-linejoin="round"><circle cx="1215" cy="262" r="8" stroke="none"/><path d="M1215 272 L1213 302 M1213 302 L1201 324 M1213 302 L1225 324 M1215 280 L1198 296 M1215 280 L1231 292" stroke-width="7" fill="none"/></g></g>');sfx('ding')}
async function actRun(){NTX[2]='run';ntRepaint();const b=document.getElementById('board');if(b){const e=(b.style.translate||'0 0').split(' '),y=e[1]||'0px',x=e[0]||'0px';b.animate([{translate:'calc(-30% + '+x+') '+y},{translate:x+' '+y}],{duration:1500,easing:'ease-out'})};sfx('whoosh')}
async function actTwoBand(){NTX[2]='bnd';ntRepaint()}
async function actUnc4Phone(){NTX[4]='p';ntRepaint();sfx('ding')}
async function actUnc4Off(){delete NTX[4];ntRepaint()}
async function actMomWave(){NTX[7]='v';ntRepaint()}
async function actHoldH(){const b=document.getElementById('board');if(b)b.style.opacity='0';const g=inScene('tree','holdg',`<image href="art/nt/hold5.webp" x="360" y="${document.body.classList.contains('ntwalk')?305:350}" width="786" height="337"/>`);sfx('pop')}
async function actHoldOff(){const g=document.getElementById('holdg');if(g)g.remove();const b=document.getElementById('board');if(b)b.style.opacity=''}
async function actWalk4(){ntSetX('w',[1,2,3,4,5]);const b=document.getElementById('board');if(b)b.animate([{translate:'-24% 0'},{translate:'0 0'}],{duration:3400,easing:'ease-out'});sfx('pop')}
const VANI=(two)=>`${BG('van')}${NTI('9',370,350,235,425)}${two}${NTI('10',900,365,280,410)}`;
const TWOV=n=>NTI(n,610,235,256,380);
async function actVanOn(){const b=document.getElementById('board');if(b)b.style.opacity='0';const v=document.getElementById('vang');if(v)v.remove();
 const g=inScene('tree','kneelg',VANI(TWOV('twoh')));if(g)g.animate([{opacity:0},{opacity:1}],{duration:450,fill:'backwards'});sfx('pop')}
async function actVanBand(){const g=document.getElementById('kneelg');if(!g)return;g.innerHTML=VANI(TWOV('twob'));sfx('pop');
 g.insertAdjacentHTML('beforeend',`<g id="loupeg"><defs><clipPath id="lpc"><circle cx="560" cy="195" r="104"/></clipPath></defs><line x1="600" y1="295" x2="758" y2="498" stroke="#ffd257" stroke-width="5" stroke-dasharray="10 8"/><circle cx="762" cy="503" r="20" fill="none" stroke="#ffd257" stroke-width="6"/><circle cx="560" cy="195" r="109" fill="#d9eef7"/><g clip-path="url(#lpc)"><g transform="translate(560 195) scale(2.3) translate(-762 -490)">${TWOV('twob')}</g></g><circle cx="560" cy="195" r="107" fill="none" stroke="#ffd257" stroke-width="8"/><rect x="470" y="298" width="180" height="40" rx="20" fill="#1b1450" opacity=".9"/><text x="560" y="327" text-anchor="middle" font-family="Quicksand,sans-serif" font-weight="700" font-size="26" fill="#ffd257">Star bandage</text></g>`);
 const l=document.getElementById('loupeg');if(l){l.animate([{opacity:0},{opacity:1}],{duration:350,fill:'backwards'});setTimeout(()=>{const x=document.getElementById('loupeg');if(x)x.remove()},6000)}}
async function actAaraCo(){NTLOOK='concern';setPose('concern')}
async function actBoardD(){const b=document.getElementById('board');if(b)b.style.translate='-7vw 27vh';document.body.classList.add('ntup')}
async function actBoardH(){const b=document.getElementById('board');if(b)b.style.translate='0 5vh'}
async function actBoardL(){const b=document.getElementById('board');if(b)b.style.translate='-7vw 0'}
async function actBoardM(){const b=document.getElementById('board');if(b)b.style.translate='5vw 0'}
async function actBoardU(){const b=document.getElementById('board');if(b)b.style.translate='';document.body.classList.remove('ntup','ntwalk')}
async function actWalkUp(){const b=document.getElementById('board');if(b)b.style.translate='-7vw 22vh';document.body.classList.add('ntwalk')}
async function actAaraOff(){NTLOOK='';setPose('neutral')}
async function actAaraRe(){NTLOOK='happy';setPose('happy')}
async function actBoardR(){const b=document.getElementById('board');if(b)b.style.translate='20% 0'}
async function actHi(){await say('a',window.NTWATCH?'Hi Buddy! I am Aara. Nice to meet you! Today we visit Number Town!':(S.name.trim()?'Hi {name}! I am Aara. Nice to meet you! Today we visit Number Town!':'Hi there! I am Aara. Nice to meet you! Today we visit Number Town!'))}
Object.assign(STAGE_ACTS,{walkup:actWalkUp,boardd:actBoardD,boardm:actBoardM,boardl:actBoardL,xcarshot:actXCarShot,walksign:actWalkSign,boardh:actBoardH,boardu:actBoardU,aaraoff:actAaraOff,aaraco:actAaraCo,aarare:actAaraRe,holdh:actHoldH,holdoff:actHoldOff,hi:actHi,boardr:actBoardR,bg:actBg,bgoff:actBgOff,zoomin:actZoomIn,xcar:actXCar,xcarstart:()=>{actXCar();},tworun:actRun,twoband:actTwoBand,unc4phone:actUnc4Phone,unc4off:actUnc4Off,momwave:actMomWave,walk4:actWalk4,vanon:actVanOn,vanband:actVanBand});
/* cleanup: backgrounds and cars go away with the other scene props */
const _rb=ntBoardReset;ntBoardReset=function(){_rb();const g=document.getElementById('bgg');if(g)g.remove();const _o=document.getElementById('bggold');if(_o)_o.remove();const c=document.getElementById('carsg');if(c)c.remove();const _w=document.getElementById('wsigng');if(_w)_w.remove();const hg=document.getElementById('holdg');if(hg)hg.remove();document.body.classList.remove('ntup')};
/* pictures for the new tap cards */
Object.assign(PIC,{
 psign:svgw('<rect x="8" y="30" width="84" height="40" rx="12" fill="#f4dcb0" stroke="#e8a33d" stroke-width="5"/><path d="M14 30 Q50 -4 86 30" stroke="#e8a33d" stroke-width="6" fill="none"/><text x="50" y="57" text-anchor="middle" font-size="17" font-weight="800" fill="#6a1b9a" font-family="Quicksand,sans-serif">TOWN</text>'),
 phouse:svgw('<path d="M12 48 L50 14 L88 48Z" fill="#ec407a"/><rect x="22" y="48" width="56" height="42" fill="#fff3d6"/><rect x="42" y="60" width="16" height="30" rx="8" fill="#ec407a"/>'),
 pgate:svgw('<path d="M14 92 V46 Q14 12 50 12 Q86 12 86 46 V92" fill="none" stroke="#e8a33d" stroke-width="12"/><circle cx="50" cy="12" r="7" fill="#ec407a"/>'),
 pvan:svgw('<rect x="6" y="30" width="80" height="44" rx="10" fill="#fff" stroke="#26a69a" stroke-width="5"/><rect x="52" y="38" width="28" height="18" rx="4" fill="#bfe9f7"/><rect x="18" y="42" width="8" height="20" fill="#26a69a"/><rect x="12" y="48" width="20" height="8" fill="#26a69a"/><circle cx="26" cy="76" r="9" fill="#333"/><circle cx="68" cy="76" r="9" fill="#333"/>')
});
})();
