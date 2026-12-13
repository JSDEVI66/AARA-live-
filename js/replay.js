/* Aara Live: variety on replays.
   1) Letter pictures: each letter has a few pictures (M: mango, moon, mouse...) and a different one is used each time.
   2) Dance music: each friend's tune has 3 versions (original, brighter and faster, mellow and lower). Which one plays
      depends on how many times the child has finished that show, so it changes on every replay.
   Classic script, loaded after variants.js / music.js / beat2.js. */
'use strict';
Object.assign(PIC,{
 pmoon:svgw('<path d="M64 10 A42 42 0 1 0 64 90 A34 34 0 1 1 64 10Z" fill="#fdd835" stroke="#f9a825" stroke-width="3"/><circle cx="36" cy="44" r="5" fill="#f9a825" opacity=".6"/><circle cx="44" cy="68" r="4" fill="#f9a825" opacity=".6"/>'),
 pmouse:svgw('<circle cx="30" cy="34" r="14" fill="#b0bec5"/><circle cx="62" cy="30" r="14" fill="#b0bec5"/><circle cx="30" cy="34" r="8" fill="#f8bbd0"/><circle cx="62" cy="30" r="8" fill="#f8bbd0"/><ellipse cx="46" cy="58" rx="30" ry="26" fill="#cfd8dc"/><circle cx="36" cy="52" r="3.5" fill="#222"/><circle cx="56" cy="52" r="3.5" fill="#222"/><ellipse cx="46" cy="62" rx="5" ry="4" fill="#f48fb1"/><path d="M76 66 Q96 60 92 84" stroke="#f8bbd0" stroke-width="4" fill="none"/>'),
 pfeather:svgw(`<g transform="translate(46 92) rotate(18)">${FEATHER_SVG(80)}</g>`),
 pfan:svgw('<path d="M50 88 L10 38 Q50 4 90 38Z" fill="#f48fb1" stroke="#ad1457" stroke-width="3"/><path d="M50 88 L22 30 M50 88 L36 18 M50 88 L50 14 M50 88 L64 18 M50 88 L78 30" stroke="#ad1457" stroke-width="2"/><rect x="45" y="84" width="10" height="14" rx="4" fill="#6d4c41"/>'),
 pbanana:svgw('<path d="M18 30 Q22 78 70 82 Q86 82 92 70 Q60 72 40 50 Q30 38 34 24Z" fill="#ffe14d" stroke="#c79100" stroke-width="3"/><path d="M34 24 Q32 16 38 14" stroke="#6d4c41" stroke-width="5" fill="none"/>'),
 psock:svgw('<path d="M34 10 H62 V52 L86 70 Q92 88 74 90 Q56 90 38 72 Q32 66 34 56Z" fill="#7e57c2" stroke="#4527a0" stroke-width="3"/><rect x="34" y="10" width="28" height="12" fill="#fff"/><path d="M40 32 H62 M40 42 H62" stroke="#fff" stroke-width="4"/>'),
 ppear:svgw('<path d="M50 24 Q64 24 66 44 Q86 56 80 76 Q72 92 50 92 Q28 92 20 76 Q14 56 34 44 Q36 24 50 24Z" fill="#9ccc65" stroke="#558b2f" stroke-width="3"/><path d="M50 24 Q50 14 56 8" stroke="#6d4c41" stroke-width="4" fill="none"/><path d="M56 14 Q70 8 74 18 Q62 22 56 14Z" fill="#43a047"/>'),
 ppig:svgw('<path d="M24 28 L34 14 L44 30Z M76 28 L66 14 L56 30Z" fill="#f48fb1"/><circle cx="50" cy="52" r="34" fill="#f8bbd0" stroke="#ec407a" stroke-width="3"/><ellipse cx="50" cy="62" rx="15" ry="11" fill="#f48fb1"/><circle cx="45" cy="62" r="2.6" fill="#ad1457"/><circle cx="55" cy="62" r="2.6" fill="#ad1457"/><circle cx="36" cy="46" r="4" fill="#222"/><circle cx="64" cy="46" r="4" fill="#222"/>'),
 ptrain:svgw('<rect x="14" y="40" width="46" height="34" rx="6" fill="#e53935"/><rect x="58" y="30" width="28" height="44" rx="5" fill="#1e88e5"/><rect x="64" y="38" width="16" height="12" fill="#e1f5fe"/><rect x="22" y="24" width="14" height="18" fill="#37474f"/><circle cx="28" cy="80" r="9" fill="#37474f"/><circle cx="52" cy="80" r="9" fill="#37474f"/><circle cx="76" cy="80" r="9" fill="#37474f"/>')
});
Object.assign(PICW,{moon:['moon','moons','moom'],mouse:['mouse','mice','mouth'],feather:['feather','feathers','father'],fan:['fan','fans','van'],banana:['banana','bananas'],star:['star','stars'],sock:['sock','socks','sack'],pear:['pear','pears','pair','bear'],pig:['pig','pigs','big'],train:['train','trains','rain']});
Object.assign(PICH,{moon:'It glows up in the night sky!',mouse:'A tiny animal with a long tail that says squeak!',feather:'It is light and soft, and it comes from a bird!',fan:'You wave it to feel a cool breeze!',banana:'A long, yellow, yummy fruit!',star:'It twinkles in the night sky!',sock:'You wear it on your foot, inside your shoe!',pear:'A sweet, juicy fruit that is green or yellow!',pig:'A pink farm animal that says oink!',train:'It rolls on tracks and says choo choo!'});
const LPICS={M:['mango','moon','mouse'],F:['fish','feather','fan'],B:['ball','boat','banana'],S:['sun','star','sock'],P:['pizza','pear','pig'],T:['tree','train']};
Object.keys(LPICS).forEach(k=>{if(LETS[k])LETS[k].pics=LPICS[k]});
const _makeRunR=makeRun;
makeRun=function(){Object.keys(LETS).forEach(k=>{const a=LETS[k].pics;if(a&&a.length>1)LETS[k].pic=pick(a,LETS[k].pic)});return _makeRunR.apply(this,arguments)};

/* ---------- dance music: 3 versions per friend, rotate by number of finished shows ---------- */
const MUSIC0=JSON.parse(JSON.stringify(MUSIC)),HOOKS0=JSON.parse(JSON.stringify(HOOKS));
const rot=(a,n)=>a.map((_,i)=>a[(i+n)%a.length]);
function musicVersion(){const k=Object.keys(SIDE).find(x=>SIDE[x]===SK||SIDE[x]===Object.getPrototypeOf(SK));if(!k||!MUSIC0[k])return;
 const v=((S.done||{})[EPD.id]||0)%3,M=MUSIC0[k],H=HOOKS0[k];
 if(v===0){MUSIC[k]=JSON.parse(JSON.stringify(M));HOOKS[k]=[...H]}
 else if(v===1){MUSIC[k]={bpm:Math.round(M.bpm*1.12),root:M.root+2,prog:rot(M.prog,1),mel:rot(M.mel,4)};HOOKS[k]=rot(H,8)}
 else{MUSIC[k]={bpm:Math.round(M.bpm*.92),root:M.root-3,prog:rot(M.prog,2),mel:rot(M.mel,8).reverse()};HOOKS[k]=[...H].reverse()}}
const _beatR=beat;
beat=function(secs){try{musicVersion()}catch(e){}return _beatR.apply(this,arguments)};
