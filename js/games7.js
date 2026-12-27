/* Aara Live: games for ages 6-7 (Rusty's Big Rescue, Tukku's Road Trip) plus their worlds, crossings, music and songs.
   An episode node with kind "q7" names a game in "gen"; each run makes fresh numbers/words and fills {q...} tokens in that node.
   Classic script: loaded last, shares globals with the other files in js/. PLACEHOLDER scene art (SVG). */
'use strict';
/* ---------- number words up to 100 ---------- */
/* HARD = this child finished this show before: replays get bigger numbers and four answer choices (js/ladder.js sets it). */
let HARD=false;const HK=()=>HARD?4:3;
const TENSW=['','ten','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const numW=n=>n<=20?NUMW[n]:n===100?'one hundred':TENSW[Math.floor(n/10)]+(n%10?'-'+NUMW[n%10]:'');
const tile=t=>svgw(`<rect x="4" y="14" width="92" height="72" rx="14" fill="#fff" opacity=".92"/><text x="50" y="${t.length>3?62:t.length>2?66:70}" text-anchor="middle" font-size="${t.length>3?30:t.length>2?40:t.length>1?50:60}" font-weight="800" fill="#1b1450" font-family="Baloo 2,sans-serif">${t}</text>`);
const numRight=n=>[String(n),numW(n),numW(n).replace('-',' ')];
const numChoices=(ans,pool,k)=>{const o=optsOf(ans,pool.filter(x=>x>0&&x!==ans),k);o.forEach(x=>PIC['t'+x]=tile(String(x)));
 return {choices:o.map(x=>({pic:'t'+x,lab:'',ok:x===ans})),wrongw:o.filter(x=>x!==ans).flatMap(numRight),opts:optsTxt(o,numW)}};
const signRow=a=>`<div style="display:flex;gap:3%;align-items:center;justify-content:center;height:55%;width:100%">${a.map(x=>sign(x)).join('')}</div>`;
const READW=['sun','fish','ball','boat','tree'];
/* ---------- the games ---------- */
const GSAY={G:['g','gee','jee'],E:['e','ee'],A:['a','ay','eh'],R:['r','are','ar'],B:['b','bee','be'],D:['d','dee'],M:['m','em'],S:['s','es','ess'],T:['t','tee'],N:['n','en'],L:['l','el'],F:['f','ef']};
Object.keys(GSAY).forEach(x=>{if(!PIC['L'+x])PIC['L'+x]=tileTxt(x)});
const GEN_GS=node=>{const L=node.L,k=Math.max(2,Math.min(4,HK())),pool=Object.keys(GSAY).filter(x=>!'GEAR'.includes(x)||x===L),o=optsOf(L,pool,k),idx='GEAR'.indexOf(L);
 const row='GEAR'.split('').map((c,i)=>`<span style="margin:0 .08em;opacity:${i<idx?1:i===idx?1:.35}">${i<idx?c:'_'}</span>`).join('');
 return {choices:o.map(x=>({pic:'L'+x,lab:x,ok:x===L})),right:GSAY[L],wrongw:o.filter(x=>x!==L).flatMap(x=>GSAY[x]),opts:optsTxt(o),tok:{qa:L},board:`<div style="font-size:min(15vw,26vh);font-weight:800;color:#fff;letter-spacing:.05em;text-shadow:0 6px 0 #0f8b8d;line-height:1">${row}</div>`}};
const GEN={gearspell:GEN_GS,
 sub(){const a=HARD?rnd(12,19):rnd(9,14),b=HARD?rnd(4,9):rnd(3,6),ans=a-b,c=numChoices(ans,[ans-2,ans-1,ans+1,ans+2,a],HK());
  return {...c,right:numRight(ans),ans,tok:{qx:numW(a),qy:numW(b),qa:numW(ans),Qa:cap(numW(ans))},
   board:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1%;height:70%;width:100%">${Array.from({length:a},(_,i)=>`<span style="height:46%;opacity:${i>=a-b?.22:1}">${itemSVG(null,i).replace('<svg','<svg style="height:100%"')}</span>`).join('')}</div>`}},
 time(){const h=rnd(1,12),c=optsOf(h,[1,2,3,4,5,6,7,8,9,10,11,12],HK());c.forEach(x=>PIC['h'+x]=tile(x+':00'));
  const hand=a=>`rotate(${a} 50 50)`;
  return {choices:c.map(x=>({pic:'h'+x,lab:'',ok:x===h})),right:[numW(h)+" o'clock",numW(h),String(h),h+':00'],wrongw:c.filter(x=>x!==h).flatMap(x=>[numW(x),String(x)]),
   opts:optsTxt(c,x=>numW(x)+" o'clock"),tok:{qa:numW(h)+" o'clock",Qa:cap(numW(h))+" o'clock",qh:numW(h)},
   board:bigSVG(svgw(`<circle cx="50" cy="50" r="46" fill="#fff" stroke="#1b1450" stroke-width="5"/>${Array.from({length:12},(_,i)=>`<text x="${50+36*Math.sin((i+1)*Math.PI/6)}" y="${55-36*Math.cos((i+1)*Math.PI/6)}" text-anchor="middle" font-size="11" font-weight="800" fill="#1b1450">${i+1}</text>`).join('')}<path d="M50 50 V20" stroke="#1e63d6" stroke-width="4" stroke-linecap="round"/><path d="M50 50 V30" stroke="#e53935" stroke-width="6" stroke-linecap="round" transform="${hand(h*30)}"/><circle cx="50" cy="50" r="4" fill="#1b1450"/>`))}},
 pattern(node){const pal=shuf(['red','blue','yellow','green','purple']),T=pick(HARD?((node&&node.hard)||['ABC','AABB','ABB']):((node&&node.pats)||['AB','ABC','AAB','ABB'])),seq=Array.from({length:7},(_,i)=>pal['ABC'.indexOf(T[i%T.length])]),ans=seq[6];
  const o=optsOf(ans,[...new Set(seq)].concat(pal.slice(3)),HK());
  return {choices:o.map(x=>({pic:'c'+x,lab:cap(x),ok:x===ans})),right:COLS[ans].w,wrongw:o.filter(x=>x!==ans).flatMap(x=>COLS[x].w),opts:optsTxt(o),
   tok:{qa:ans,Qa:cap(ans),qseq:seq.slice(0,6).join(', ')},
   board:`<div style="display:flex;gap:2%;align-items:center;justify-content:center;height:40%;width:100%">${seq.slice(0,6).map(c=>`<span style="height:100%;aspect-ratio:1;max-width:13%;display:flex;align-items:center">${svgw(`<circle cx="50" cy="50" r="40" fill="${COLS[c].hex}" stroke="#fff" stroke-width="5"/>`).replace('<svg','<svg style="height:100%"')}</span>`).join('')}${sign('?')}</div>`}},
 bigger(){let t=rnd(2,9),u=rnd(1,9);while(u===t)u=rnd(1,9);const a=t*10+u,b=u*10+t,ans=Math.max(a,b),lo=Math.min(a,b),o=shuf([a,b]);o.forEach(x=>PIC['t'+x]=tile(String(x)));
  return {choices:o.map(x=>({pic:'t'+x,lab:'',ok:x===ans})),right:numRight(ans),wrongw:numRight(lo),opts:optsTxt(o,numW),
   tok:{qa:numW(ans),Qa:cap(numW(ans)),qx:numW(o[0]),qy:numW(o[1]),qlo:numW(lo),qt:numW(Math.floor(ans/10)*10),qlt:numW(Math.floor(lo/10)*10)},board:signRow([String(o[0]),'or',String(o[1])])}},
 read(){const w=pick(READW),o=optsOf(w,READW,HK());
  return {choices:o.map(x=>({pic:'p'+x,lab:'',ok:x===w})),right:PICW[w],wrongw:o.filter(x=>x!==w).flatMap(x=>PICW[x]),opts:optsTxt(o),
   tok:{qa:w,Qa:cap(w),qsound:w.split('').join('... ')},board:`<div style="font-size:min(16vw,28vh);font-weight:800;color:#fff;letter-spacing:.06em;text-shadow:0 6px 0 #0f8b8d;line-height:1">${w}</div>`}},
 spell(){const L=pick(Object.keys(LETS)),w=LETS[L].pic,o=optsOf(L,Object.keys(LETS),HK());
  return {choices:o.map(x=>({pic:'L'+x,lab:x,ok:x===L})),right:LETS[L].say,wrongw:o.filter(x=>x!==L).flatMap(x=>LETS[x].say),opts:optsTxt(o),
   tok:{qa:L,qw:w,Qw:cap(w),qrest:w.slice(1)},board:`<div style="display:flex;align-items:center;justify-content:center;gap:4%;height:70%;width:100%"><span style="height:100%">${PIC['p'+w].replace('<svg','<svg style="height:100%"')}</span><b style="font-size:min(14vw,26vh);color:#fff;text-shadow:0 6px 0 #0f8b8d;line-height:1">_${w.slice(1)}</b></div>`}},
 skip5(){return skipBy(5,HARD?rnd(5,14):rnd(1,6))},
 skip10(){return skipBy(10,HARD?rnd(3,7):rnd(1,6))},
 add10(){const a=rnd(3,7),b=10-a,c=numChoices(10,[8,9,11,12,7],HK()),pile=n=>`<div style="display:flex;flex-wrap:wrap;gap:2%;width:24%;justify-content:center">${Array.from({length:n},()=>'<img src="art/tukku/gear-red.webp" style="width:30%">').join('')}</div>`;
  return {...c,right:numRight(10),tok:{qx:numW(a),qy:numW(b),qa:numW(10),Qa:cap(numW(10)),qn:'10'},board:`<div style="display:flex;gap:2%;align-items:center;justify-content:center;height:55%;width:100%">${pile(a)}${sign('+')}${pile(b)}${sign('=')}${sign('?')}</div>`}},
 add2(){const a=HARD?rnd(4,7):rnd(3,6),b=HARD?rnd(3,6):rnd(2,5),ans=a+b,c=numChoices(ans,[ans-2,ans-1,ans+1,ans+2,ans+10],HK());
  return {...c,right:numRight(ans),tok:{qx:numW(a),qy:numW(b),qa:numW(ans),Qa:cap(numW(ans)),qn:String(ans),qten:numW(10-a),qleft:numW(b-(10-a))},board:signRow([String(a),'+',String(b),'=','?'])}},
 lr(){const d=pick(['left','right']),o=['left','right'];o.forEach(x=>PIC['w'+x]=tile(x.toUpperCase()));
  return {choices:o.map(x=>({pic:'w'+x,lab:'',ok:x===d})),right:[d],wrongw:[o.find(x=>x!==d)],opts:'left or right',tok:{qa:d,Qa:cap(d)},
   board:bigSVG(svgw(`<rect x="44" y="50" width="12" height="48" fill="#90a4ae"/><rect x="8" y="12" width="84" height="44" rx="10" fill="#1e88e5" stroke="#fff" stroke-width="4"/><path d="${d==='right'?'M22 34 H64 M54 22 L70 34 L54 46':'M78 34 H36 M46 22 L30 34 L46 46'}" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`))}}
};
function skipBy(s,k){const seq=[k*s,(k+1)*s,(k+2)*s],ans=(k+3)*s,c=numChoices(ans,[ans-s,ans+s,ans-1,ans+1,ans+2*s],HK());
 return {...c,right:numRight(ans),tok:{qa:numW(ans),Qa:cap(numW(ans)),qseq:seq.map(numW).join(', '),qby:numW(s)},board:signRow(seq.map(String).concat('?'))}}
const _makeRun7=makeRun;
makeRun=function(){
 const run=_makeRun7();
 return run.map(node=>{if(node.kind!=='q7'||!GEN[node.gen])return node;
  const g=GEN[node.gen],v=g(node),t={...v.tok,qopts:v.opts};
  const n=JSON.parse(JSON.stringify(node).replace(/\{(q\w*|Q\w*)\}/g,(m,k)=>k in t?String(t[k]).replace(/"/g,''):m));
  for(const s of n.steps)if(s[0]==='ask'){s[1].right=v.right;s[1].wrongw=v.wrongw;s[1].choices=v.choices}
  n._board=v.board;return n});
};
const _boardFor7=boardFor;
boardFor=function(node){return node._board||_boardFor7(node)};
/* ---------- new steps: count by fives/tens, and Tukku's transform ---------- */
const _runSteps7=runSteps;
runSteps=async function(steps,node){
 for(const s of steps){
  if(s[0]==='countby'){await gate();const to=s[1],by=s[2],act=s[3]||'Jump',n=to/by,q=s[4]==='q';
   if(!q)await say('a',`Let's count by ${numW(by)}s, all the way to ${numW(to)}! ${act} every time!`);
   for(let i=1;i<=n;i++){await gate();const want=Math.round(GOAL*i/n);while(feathers<Math.min(GOAL,want))fly();try{const ar=$('#aara');if(ar&&/jump/i.test(act))ar.animate([{translate:'0 0'},{translate:'0 -130px'},{translate:'0 0'}],{duration:420,iterations:3,easing:'ease-out',delay:350});const tk=$('#mayil');if(window.__WATCH&&tk)tk.animate([{translate:'0 0'},{translate:'0 -110px'},{translate:'0 0'}],{duration:420,iterations:3,easing:'ease-out',delay:350})}catch(e){}await say('a',cap(numW(i*by))+'!'+(q?'':' '+act+'!'))}
   getF(GOAL)}
  else if(s[0]==='transform'){await gate();const st=$('#stage');sfx('whoosh');st.classList.add('xform');burst();await sleep(1800);st.classList.remove('xform');sfx('ding')}
  else await _runSteps7([s],node);
 }
};
/* ---------- worlds ---------- */
Object.assign(THEMES,{
 town:{sky:['#2f80ed','#7fc8f8','#e0f4ff'],hills:['#7cb342','#558b2f'],sun:'#fff59d',dots:'#e53935',bugs:1,
  tree:`<path d="M300 712 V300" stroke="#6d4c41" stroke-width="36"/><g fill="#388e3c">${R(5,i=>`<circle cx="${230+i*36}" cy="${260+(i%2)*50}" r="${70-(i%3)*8}"/>`)}</g>
   <g transform="translate(360 300)"><ellipse rx="22" ry="16" fill="#ff9800"/><circle cx="-16" cy="-14" r="13" fill="#ff9800"/><path d="M-26 -24 l4 -12 l6 9 M-12 -26 l6 -10 l2 11" fill="#ff9800"/><circle cx="-20" cy="-15" r="2.5" fill="#222"/><circle cx="-11" cy="-15" r="2.5" fill="#222"/></g>
   <g stroke="#6d4c41" stroke-width="16" stroke-linecap="round" fill="none"><path d="M640 712 L720 420 M800 712 L720 420"/><path d="M900 712 L980 420 M1060 712 L980 420"/><path d="M700 420 H1000" stroke-width="20"/></g><g id="emptyswings" stroke="#555" stroke-width="4"><path d="M756 420 L756 598 M804 420 L804 598"/><rect x="746" y="598" width="68" height="12" rx="5" fill="#e53935" stroke="#b71c1c"/><path d="M906 420 L906 598 M954 420 L954 598"/><rect x="896" y="598" width="68" height="12" rx="5" fill="#e53935" stroke="#b71c1c"/></g>
   <path d="M1080 712 V540 H1140 V712" stroke="#1e88e5" stroke-width="12" fill="none"/><path d="M1140 540 Q1260 600 1300 712" stroke="#fdd835" stroke-width="22" fill="none" stroke-linecap="round"/>${R(5,i=>`<path d="M1080 ${560+i*30} h60" stroke="#1e88e5" stroke-width="5"/>`)}`,
  gate:`<g fill="#fff" stroke="#9e9e9e" stroke-width="3">${R(9,i=>i===4?'':`<rect x="${500+i*70}" y="520" width="26" height="180" rx="6"/>`)}<rect x="480" y="560" width="660" height="16"/></g><rect x="740" y="440" width="120" height="260" rx="10" fill="#37474f"/>${R(3,i=>`<circle cx="800" cy="${490+i*70}" r="24" fill="${['#e53935','#fdd835','#43a047'][i]}" opacity=".9"/>`)}`,
  pond:`<path d="M0 760 Q400 720 800 770 T1600 750 V860 H0Z" fill="#42a5f5"/><path d="M80 790 q60-14 120 0 M760 800 q60-14 120 0 M1340 780 q60-14 120 0" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/><rect x="120" y="600" width="18" height="160" fill="#8d6e63"/><rect x="1460" y="600" width="18" height="160" fill="#8d6e63"/>`},
 road:{sky:['#ff8a65','#ffcc80','#fff3e0'],hills:['#9e9d24','#827717'],sun:'#fff8e1',dots:'#29b6f6',bugs:0,
  tree:`<rect x="0" y="690" width="1600" height="70" fill="#455a64"/>${R(10,i=>`<rect x="${40+i*160}" y="721" width="80" height="8" fill="#fff"/>`)}<g stroke="#1c262b" stroke-width="10" stroke-linecap="round" fill="none" opacity=".9" stroke-dasharray="18 8"><path d="M20 706 Q300 700 520 712 T900 716 T1300 706 T1580 714"/><path d="M20 742 Q300 736 520 748 T900 752 T1300 742 T1580 750"/></g><g stroke="#263238" stroke-width="5" opacity=".6" fill="none"><path d="M60 700 l14 8 m10 -12 l14 8 m10 -12 l14 8 M60 736 l14 8 m10 -12 l14 8 m10 -12 l14 8"/></g>
   <g id="shedg"><rect x="620" y="470" width="320" height="222" fill="#78909c"/><path d="M600 470 H960 L920 420 H640Z" fill="#546e7a"/><rect x="670" y="540" width="220" height="152" fill="#cfd8dc"/>${R(5,i=>`<rect x="670" y="${548+i*28}" width="220" height="5" fill="#90a4ae"/>`)}<g transform="translate(780 450)" fill="#ffb300"><circle r="20"/><circle r="8" fill="#546e7a"/></g><g><rect x="675" y="486" width="210" height="42" rx="8" fill="#fff" stroke="#37474f" stroke-width="4"/><text x="780" y="516" text-anchor="middle" font-size="25" font-weight="800" fill="#37474f" font-family="Quicksand,sans-serif">REPAIR SHED</text></g></g>
   <g id="washg" transform="translate(-350 0)"><rect x="1060" y="500" width="260" height="192" rx="14" fill="#4fc3f7"/><rect x="1085" y="512" width="210" height="42" rx="8" fill="#fff" stroke="#0277bd" stroke-width="4"/><text x="1190" y="542" text-anchor="middle" font-size="27" font-weight="800" fill="#0277bd" font-family="Quicksand,sans-serif">CAR WASH</text><rect x="1100" y="560" width="180" height="132" fill="#e1f5fe"/>${R(9,i=>`<circle cx="${1080+i*28}" cy="${470-(i%3)*22}" r="${10+(i%3)*5}" fill="#fff" stroke="#81d4fa" stroke-width="3"/>`)}</g>
   <rect x="420" y="480" width="16" height="212" fill="#37474f"/><rect x="398" y="400" width="60" height="140" rx="12" fill="#263238"/>${R(3,i=>`<circle cx="428" cy="${428+i*42}" r="15" fill="${['#e53935','#fdd835','#43a047'][i]}"/>`)}`,
  gate:`<path d="M300 712 Q300 360 800 340 Q1300 360 1300 712Z" fill="#8d6e63"/><path d="M600 712 V560 Q600 460 800 460 Q1000 460 1000 560 V712Z" fill="#ffe082"/><path d="M640 712 V565 Q640 500 800 500 Q960 500 960 565 V712Z" fill="#fff8e1"/><g fill="#ffd54f" opacity=".7"><path d="M800 640 L660 712 H940Z"/><path d="M800 640 L610 590 L600 640Z"/><path d="M800 640 L990 590 L1000 640Z"/></g><g fill="#fff" opacity=".85"><path d="M800 560 l8 -26 8 26 26 8 -26 8 -8 26 -8 -26 -26 -8Z"/><path d="M700 620 l5 -14 5 14 14 5 -14 5 -5 14 -5 -14 -14 -5Z"/><path d="M900 600 l5 -14 5 14 14 5 -14 5 -5 14 -5 -14 -14 -5Z"/></g><ellipse cx="800" cy="560" rx="400" ry="300" fill="none" stroke="#e53935" stroke-width="16" stroke-linecap="round" stroke-dasharray="1700 80" transform="rotate(-6 800 560)"/><path d="M600 712 V560 Q600 460 800 460 Q1000 460 1000 560 V712" stroke="#ffb300" stroke-width="14" fill="none"/>${R(6,i=>`<rect x="${640+i*58}" y="676" width="30" height="8" fill="#fdd835"/>`)}`,
  pond:`<rect x="0" y="708" width="1600" height="50" fill="#9ccc65"/><rect x="0" y="708" width="1600" height="10" fill="#7cb342"/><path d="M0 750 Q400 720 800 760 T1600 740 V860 H0Z" fill="#1e88e5"/><path d="M0 775 Q400 745 800 785 T1600 765" stroke="#90caf9" stroke-width="6" fill="none"/><rect x="0" y="690" width="260" height="60" fill="#455a64"/><rect x="1340" y="690" width="260" height="60" fill="#455a64"/>`}
});
Object.assign(PIC,{
 pstation:svgw('<rect x="16" y="40" width="68" height="48" fill="#e53935"/><path d="M10 42 L50 14 L90 42Z" fill="#b71c1c"/><rect x="32" y="56" width="36" height="32" fill="#ffcdd2"/>'),
 pplay:svgw('<path d="M24 88 V40 H38 V88" stroke="#1e88e5" stroke-width="5" fill="none"/><path d="M38 40 Q70 54 84 88" stroke="#fdd835" stroke-width="10" fill="none" stroke-linecap="round"/>'),
 pgarage:svgw('<rect x="12" y="38" width="76" height="50" fill="#78909c"/><path d="M6 40 H94 L84 24 H16Z" fill="#546e7a"/><rect x="24" y="52" width="52" height="36" fill="#cfd8dc"/><circle cx="50" cy="30" r="6" fill="#ffb300"/>'),
 pwash:svgw('<rect x="14" y="44" width="72" height="44" rx="8" fill="#4fc3f7"/>'+[20,36,52,68,80].map((x,i)=>`<circle cx="${x}" cy="${32-(i%2)*10}" r="${7+(i%2)*3}" fill="#fff" stroke="#81d4fa" stroke-width="2"/>`).join('')),
 pzipline:svgw('<path d="M6 20 L94 60" stroke="#5d4037" stroke-width="3"/><path d="M46 38 V58" stroke="#2e9a48" stroke-width="4"/><rect x="38" y="58" width="16" height="10" rx="3" fill="#2e9a48"/><rect x="4" y="78" width="92" height="18" rx="8" fill="#42a5f5"/>'),
 propebridge:svgw('<path d="M6 50 Q50 76 94 50" stroke="#8d6e63" stroke-width="3" fill="none"/>'+[14,26,38,50,62,74,86].map(x=>`<rect x="${x-4}" y="${50+Math.sin((x-6)/88*Math.PI)*26-4}" width="8" height="10" fill="#a1887f"/>`).join('')+'<rect x="4" y="80" width="92" height="16" rx="8" fill="#42a5f5"/>'),
 pferry:svgw('<rect x="4" y="66" width="92" height="28" rx="12" fill="#1e88e5"/><path d="M12 64 H88 L80 78 H20Z" fill="#fff"/><rect x="40" y="46" width="22" height="18" fill="#ffb300"/><rect x="30" y="56" width="14" height="8" rx="2" fill="#e53935"/>'),
 pramp:svgw('<rect x="4" y="74" width="92" height="22" rx="8" fill="#1e88e5"/><path d="M4 74 L36 50 V74Z M96 74 L64 50 V74Z" fill="#ffb300"/><path d="M36 46 Q50 18 64 46" stroke="#fff" stroke-width="3" stroke-dasharray="4 4" fill="none"/>')
});
/* ---------- crossings ---------- */
Object.assign(PROPS,{
 zipline:`<path class="pdraw" d="M120 300 L1500 620" stroke="#5d4037" stroke-width="8" fill="none"/><g class="pfly"><rect x="760" y="430" width="70" height="40" rx="10" fill="#2e9a48"/><path d="M795 430 V400" stroke="#2e9a48" stroke-width="6"/></g>`,
 ropebridge:`<path class="pdraw" d="M300 700 Q800 820 1300 700" stroke="#8d6e63" stroke-width="10" fill="none"/>${PR(12,i=>`<rect class="pp" style="animation-delay:${i*.08}s" x="${330+i*80}" y="${704+Math.sin((i+.5)/12*Math.PI)*100}" width="44" height="16" rx="4" fill="#a1887f"/>`)}<path class="pdraw" d="M300 640 Q800 760 1300 640" stroke="#8d6e63" stroke-width="6" fill="none"/>`,
 ferry:`<g class="pmove"><g transform="translate(800 770) scale(1.4) translate(-800 -770)"><path d="M620 740 H980 L940 800 H660Z" fill="#fff" stroke="#1565c0" stroke-width="5"/><rect x="760" y="690" width="90" height="50" fill="#ffb300"/><path d="M640 760 H960" stroke="#1565c0" stroke-width="6"/></g></g>`,
 ramp:`<path class="pp" d="M120 760 L420 640 V760Z" fill="#ffb300" stroke="#e65100" stroke-width="5"/><path class="pp" style="animation-delay:.4s" d="M1480 760 L1180 640 V760Z" fill="#ffb300" stroke="#e65100" stroke-width="5"/>`
});
Object.assign(XMOVE,{zipline:'xfly',ropebridge:'xtip',ferry:'xglide',ramp:'xfly'});
/* ---------- music: Rusty = rescue-team rock march, Tukku = robot electro ---------- */
Object.assign(MUSIC,{rusty:{bpm:120,root:55,prog:[0,5,7,5],mel:[12,12,14,16,0,16,14,12, 19,19,17,16,14,0,12,0]},
 tukku:{bpm:124,root:57,prog:[0,0,5,3],mel:[12,0,19,0,12,24,0,19, 15,0,22,0,15,27,0,22]}});
const _beat7=beat;
beat=function(secs){const k=Object.keys(SIDE).find(x=>SIDE[x]===SK);if(k!=='rusty'&&k!=='tukku')return _beat7(secs);try{
 actx=actx||new (window.AudioContext||window.webkitAudioContext)();
 const M=MUSIC[k],A=actx,t0=A.currentTime+.05,b=60/M.bpm,e8=b/2,e16=b/4,beats=Math.ceil((secs+3)/b);BEATMS=b*1000;
 const st=document.getElementById('stage');if(st)st.style.setProperty('--bt',b+'s');
 const out=A.createGain(),cmp=A.createDynamicsCompressor();out.gain.value=.5;out.connect(cmp).connect(A.destination);
 const nb=A.createBuffer(1,A.sampleRate*.5,A.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
 const tone=(type,f,t,d,v,o={})=>{const x=A.createOscillator(),g=A.createGain();x.type=type;x.frequency.setValueAtTime(f,t);if(o.to)x.frequency.exponentialRampToValueAtTime(o.to,t+d*.6);
  let n=x;if(o.lp){const f2=A.createBiquadFilter();f2.type='lowpass';f2.frequency.value=o.lp;x.connect(f2);n=f2}env(g,t,.005,d,v);n.connect(g).connect(out);x.start(t);x.stop(t+d+.05)};
 const noise=(t,d,v,hp)=>{const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=hp;env(g,t,.002,d,v);s.connect(f).connect(g).connect(out);s.start(t);s.stop(t+d+.05)};
 const mid=m=>440*Math.pow(2,(m-69)/12);
 for(let i=0;i<beats;i++){const t=t0+i*b,bar=Math.floor(i/4),r=M.root+M.prog[bar%4],m1=M.mel[(i*2)%16],m2=M.mel[(i*2+1)%16];
  if(k==='rusty'){ // rock march: kick on 1+3, big snare on 2+4, chugging power chords, whistle-like lead
   if(i%2===0)tone('sine',120,t,.25,.8,{to:45});else{noise(t,.18,.5,1800);tone('triangle',190,t,.08,.3)}
   noise(t+e8,.03,.12,7000);[0,7].forEach(s=>{tone('sawtooth',mid(r-12+s),t,e8*.8,.1,{lp:1200});tone('sawtooth',mid(r-12+s),t+e8,e8*.8,.08,{lp:1200})});
   if(bar>=1){if(m1)tone('square',mid(r+m1),t,e8*.9,.08,{lp:3000});if(m2)tone('square',mid(r+m2),t+e8,e8*.9,.07,{lp:3000})}
  }else{ // robot electro: tight kick, clap, zappy square bass arpeggio, blip melody
   tone('sine',140,t,.2,.8,{to:40});if(i%2)noise(t,.1,.4,2500);noise(t+e8,.02,.12,9000);
   [0,12,7,12].forEach((s,j)=>tone('square',mid(r-24+s),t+j*e16,e16*.7,.09,{lp:1600}));
   if(bar>=1){if(m1)tone('square',mid(r+m1),t,e16,.1,{to:mid(r+m1)*1.02});if(m2)tone('triangle',mid(r+m2),t+e8,e16,.12)}
  }
 }
 const end=t0+beats*b;[0,4,7].forEach((s,j)=>tone('sine',mid(M.root+12+s),end+j*.08,.6,.22));
}catch(e){}};
/* ---------- sing-alongs (original) ---------- */
Object.assign(SONGS,{
 rusty:["Rusty, Rusty, on the way,","puppy helper saves the day!","Sniff it out and climb up high,","wag your tail and wave goodbye!"],
 tukku:["Robot, robot, robot feet,","walking, walking down the street!","Spin around and count to three,","Tukku's a car, so drive with me!"]
});
