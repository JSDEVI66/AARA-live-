/* Aara Live: difficulty by age, replays, guest friends.
   - Replay: once a child has finished a show, the next time is a little harder (episode "replay.level", HARD in games7.js = bigger numbers, 4 choices)
     and some activities swap places ("replay.mix": groups of blocks; each block is a list of node ids that stay together).
   - A node with "only":"first" or "only":"replay" plays only on that kind of run.
   - Guest friend: episode "guest":"luna"; steps ["guest","in"|"out"] and ["g",line] (the guest talks in its own recorded voice).
   - New games: big (big/small), sub5 (take away), rhyme, tenframe, story (word problem), cvc (read a short word).
   Classic script: loaded after games7.js, shares globals with the other files in js/. */
'use strict';
/* ---------- pictures for rhymes and short words ---------- */
Object.assign(PIC,{
 pcat:svgw('<path d="M22 40 L26 12 L44 30Z M78 40 L74 12 L56 30Z" fill="#fb8c00"/><circle cx="50" cy="56" r="34" fill="#fb8c00"/><path d="M30 20 L32 30 M70 20 L68 30" stroke="#ffcc80" stroke-width="4"/><circle cx="38" cy="50" r="5" fill="#1b1450"/><circle cx="62" cy="50" r="5" fill="#1b1450"/><path d="M46 62 L54 62 L50 67Z" fill="#ec407a"/><path d="M50 67 Q44 74 40 70 M50 67 Q56 74 60 70" stroke="#1b1450" stroke-width="2.5" fill="none"/><path d="M14 58 H34 M14 66 L34 63 M86 58 H66 M86 66 L66 63" stroke="#1b1450" stroke-width="2"/>'),
 phat:svgw('<ellipse cx="50" cy="70" rx="44" ry="12" fill="#1e63d6"/><path d="M26 70 Q26 26 50 26 Q74 26 74 70Z" fill="#1e63d6"/><rect x="26" y="56" width="48" height="9" fill="#ffd600"/><circle cx="68" cy="58" r="6" fill="#e53935"/>'),
 pbug:svgw('<circle cx="50" cy="28" r="13" fill="#1b1450"/><path d="M42 18 L34 6 M58 18 L66 6" stroke="#1b1450" stroke-width="3"/><circle cx="50" cy="60" r="32" fill="#e53935"/><path d="M50 30 V92" stroke="#1b1450" stroke-width="3"/><circle cx="36" cy="50" r="6" fill="#1b1450"/><circle cx="64" cy="50" r="6" fill="#1b1450"/><circle cx="38" cy="74" r="6" fill="#1b1450"/><circle cx="62" cy="74" r="6" fill="#1b1450"/>'),
 ppig:svgw('<path d="M22 30 L30 12 L42 28Z M78 30 L70 12 L58 28Z" fill="#f48fb1"/><circle cx="50" cy="54" r="36" fill="#f8bbd0"/><circle cx="36" cy="44" r="5" fill="#1b1450"/><circle cx="64" cy="44" r="5" fill="#1b1450"/><ellipse cx="50" cy="64" rx="15" ry="11" fill="#f48fb1"/><circle cx="45" cy="64" r="3" fill="#ad1457"/><circle cx="55" cy="64" r="3" fill="#ad1457"/>'),
 pbus:svgw('<rect x="8" y="22" width="84" height="56" rx="10" fill="#ffd600"/><rect x="14" y="30" width="16" height="16" rx="3" fill="#bbdefb"/><rect x="34" y="30" width="16" height="16" rx="3" fill="#bbdefb"/><rect x="54" y="30" width="16" height="16" rx="3" fill="#bbdefb"/><rect x="74" y="30" width="12" height="28" rx="3" fill="#bbdefb"/><rect x="8" y="56" width="84" height="5" fill="#1b1450"/><circle cx="28" cy="80" r="9" fill="#1b1450"/><circle cx="72" cy="80" r="9" fill="#1b1450"/><circle cx="28" cy="80" r="3.5" fill="#bdbdbd"/><circle cx="72" cy="80" r="3.5" fill="#bdbdbd"/>'),
 pcup:svgw('<path d="M20 34 H70 L64 86 H26Z" fill="#26a69a"/><path d="M68 44 Q88 46 84 62 Q80 74 64 72" stroke="#26a69a" stroke-width="7" fill="none"/><path d="M34 26 Q30 18 36 10 M46 26 Q42 18 48 10 M58 26 Q54 18 60 10" stroke="#b0bec5" stroke-width="3" fill="none" stroke-linecap="round"/>'),
 pbee:svgw('<ellipse cx="38" cy="30" rx="16" ry="12" fill="#e3f2fd" opacity=".95"/><ellipse cx="62" cy="30" rx="16" ry="12" fill="#e3f2fd" opacity=".95"/><ellipse cx="50" cy="58" rx="34" ry="24" fill="#ffd600"/><path d="M40 36 V80 M56 35 V81" stroke="#1b1450" stroke-width="8"/><circle cx="78" cy="54" r="4" fill="#1b1450"/><path d="M16 58 L6 58" stroke="#1b1450" stroke-width="4"/>'),
 pgoat:svgw('<path d="M36 26 Q26 8 14 14 M64 26 Q74 8 86 14" stroke="#8d6e63" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M24 34 L8 40 L26 46Z M76 34 L92 40 L74 46Z" fill="#e0e0e0"/><path d="M28 30 Q50 20 72 30 L64 76 Q50 86 36 76Z" fill="#f5f5f5" stroke="#bdbdbd" stroke-width="2"/><circle cx="40" cy="44" r="4.5" fill="#1b1450"/><circle cx="60" cy="44" r="4.5" fill="#1b1450"/><ellipse cx="50" cy="66" rx="8" ry="5" fill="#f8bbd0"/><path d="M44 80 L50 96 L56 80Z" fill="#e0e0e0"/>'),
 pmoon:svgw('<path d="M64 10 A40 40 0 1 0 90 66 A32 32 0 1 1 64 10Z" fill="#ffd54f"/><circle cx="44" cy="58" r="4" fill="#ffb300"/><circle cx="34" cy="40" r="3" fill="#ffb300"/>'),
 pspoon:svgw('<ellipse cx="50" cy="28" rx="18" ry="22" fill="#b0bec5"/><ellipse cx="46" cy="24" rx="6" ry="9" fill="#eceff1"/><rect x="45" y="46" width="10" height="48" rx="5" fill="#90a4ae"/>'),
 pcar:svgw('<path d="M8 66 V52 Q8 46 16 44 L28 42 L38 26 H66 L78 42 L88 46 Q94 48 94 56 V66Z" fill="#e53935"/><path d="M42 30 H54 V42 H34Z M58 30 H64 L72 42 H58Z" fill="#bbdefb"/><circle cx="28" cy="68" r="10" fill="#1b1450"/><circle cx="74" cy="68" r="10" fill="#1b1450"/><circle cx="28" cy="68" r="4" fill="#bdbdbd"/><circle cx="74" cy="68" r="4" fill="#bdbdbd"/>'),
 pstar:svgw(SHAPES.star.svg)});
Object.assign(PICW,{cat:['cat','cats','kitty'],hat:['hat','hats'],bug:['bug','bugs','ladybug'],pig:['pig','pigs','piggy'],bus:['bus','buses'],cup:['cup','cups','mug'],
 bee:['bee','bees'],goat:['goat','goats'],moon:['moon'],spoon:['spoon','spoons'],car:['car','cars'],star:['star','stars'],tree:PICW.tree||['tree','trees'],boat:PICW.boat||['boat','boats']});
/* ---------- new games ---------- */
const fadeRow=(a,b)=>`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1%;height:70%;width:100%">${Array.from({length:a},(_,i)=>`<span style="height:${a>10?46:70}%;opacity:${i>=a-b?.3:1}">${itemSVG(null,i).replace('<svg','<svg style="height:100%"')}</span>`).join('')}</div>`;
const RHY=[['cat','hat'],['tree','bee'],['boat','goat'],['moon','spoon'],['car','star']];
const CVC=['sun','cat','hat','bug','pig','bus','cup'];
Object.assign(GEN,{
 big(){const want=HARD?'small':'big',o=shuf(['big','small']),i=rnd(0,4),it=itemSVG(null,i);
  o.forEach(s=>PIC['z'+s]=`<svg viewBox="0 0 100 100" aria-hidden="true">${it.replace('<svg',s==='big'?'<svg x="20" y="2" width="60" height="96"':'<svg x="36" y="60" width="28" height="38"')}</svg>`);
  return {choices:o.map(s=>({pic:'z'+s,lab:'',ok:s===want})),right:want==='big'?['big','bigger','biggest','large','huge','giant']:['small','smaller','smallest','little','tiny','baby'],
   wrongw:want==='big'?['small','little','tiny']:['big','large','huge'],opts:'big or small',tok:{qa:want,Qa:cap(want),qb:want==='big'?'small':'big'},
   board:`<div style="display:flex;align-items:flex-end;justify-content:center;gap:8%;height:80%;width:100%"><span style="height:100%">${it.replace('<svg','<svg style="height:100%"')}</span><span style="height:40%">${it.replace('<svg','<svg style="height:100%"')}</span></div>`}},
 sub5(){const a=HARD?rnd(6,10):rnd(3,5),b=HARD?rnd(2,Math.min(5,a-1)):rnd(1,a-1),ans=a-b,c=numChoices(ans,[ans-2,ans-1,ans+1,ans+2,a],HK());
  return {...c,right:numRight(ans),tok:{qx:numW(a),qy:numW(b),qa:numW(ans),Qa:cap(numW(ans))},board:fadeRow(a,b)}},
 rhyme(){const p=pick(RHY),[w,r]=Math.random()<.5?p:[p[1],p[0]],others=shuf(RHY.filter(x=>x!==p).flat()).slice(0,HK()-1),o=shuf([r,...others]);
  return {choices:o.map(x=>({pic:'p'+x,lab:cap(x),ok:x===r})),right:PICW[r],wrongw:others.flatMap(x=>PICW[x]),opts:optsTxt(o),
   tok:{qa:w,Qa:cap(w),qr:r,Qr:cap(r)},board:bigSVG(PIC['p'+w])}},
 tenframe(){const n=HARD?rnd(13,20):rnd(11,16),c=numChoices(n,[n-2,n-1,n+1,n+2,n-10],HK());
  const cell=(f,i)=>{const x=6+f*118+(i%5)*21,y=24+Math.floor(i/5)*26,on=f*10+i<n;return `<rect x="${x}" y="${y}" width="21" height="26" fill="#fff" stroke="#1b1450" stroke-width="2"/>${on?`<circle cx="${x+10.5}" cy="${y+13}" r="8" fill="${f?'#1e63d6':'#e53935'}"/>`:''}`};
  const sv=`<svg viewBox="0 0 236 100" style="height:100%" aria-hidden="true">${[0,1].map(f=>Array.from({length:10},(_,i)=>cell(f,i)).join('')).join('')}</svg>`;
  return {...c,right:numRight(n),tok:{qa:numW(n),Qa:cap(numW(n)),qhow:n===20?'Two full ten frames. Ten and ten':`One full ten frame is ten, and ${numW(n-10)} more`},
   board:`<div style="height:62%;width:100%;display:flex;justify-content:center">${sv}</div>`}},
 story(node){const sub=HARD,a=sub?rnd(11,18):rnd(5,9),b=sub?rnd(3,9):rnd(3,8),ans=sub?a-b:a+b,T=node.st[sub?'sub':'add'],c=numChoices(ans,[ans-2,ans-1,ans+1,ans+2,sub?a+b:Math.abs(a-b)],HK());
  const fillN=t=>t.replace(/^\{x\}/,cap(numW(a))).replace(/^\{y\}/,cap(numW(b))).replace(/\{x\}/g,numW(a)).replace(/\{y\}/g,numW(b));
  return {...c,right:numRight(ans),tok:{qs1:fillN(T[0]),qs2:fillN(T[1]),qq:T[2],Qq:cap(T[2]),qx:numW(a),qy:numW(b),qa:numW(ans),Qa:cap(numW(ans)),qop:sub?'take away':'plus'},
   board:signRow([String(a),sub?'−':'+',String(b),'=','?'])}},
 cvc(){const w=pick(CVC),o=optsOf(w,CVC,HK());
  return {choices:o.map(x=>({pic:'p'+x,lab:'',ok:x===w})),right:PICW[w],wrongw:o.filter(x=>x!==w).flatMap(x=>PICW[x]),opts:optsTxt(o),
   tok:{qa:w,Qa:cap(w),qsound:w.toUpperCase().split('').join(', ')},board:`<div style="font-size:min(16vw,28vh);font-weight:800;color:#fff;letter-spacing:.06em;text-shadow:0 6px 0 #0f8b8d;line-height:1">${w}</div>`}}
});
/* ---------- replays: a little harder, some activities swap places ---------- */
function playsDone(){return ((S.done||{})[EPD.id])||0}
const _makeRunL=makeRun;
makeRun=function(){
 const R=EPD.replay||{},base=EPD.level;
 if(HARD&&R.level)EPD.level=Object.assign({},base,R.level);
 let run;try{run=_makeRunL()}finally{EPD.level=base}
 run=run.filter(n=>!n.only||(n.only==='replay')===HARD);
 if(HARD&&R.mix)for(const g of R.mix){
  const blocks=g.map(b=>b.map(id=>run.find(n=>n.id===id)).filter(Boolean)).filter(b=>b.length);if(blocks.length<2)continue;
  let order=blocks;for(let t=0;t<6&&order.every((b,i)=>b===blocks[i]);t++)order=shuf(blocks);
  const inB=new Set(blocks.flat()),firsts=blocks.map(b=>b[0]);let k=0;const out=[];
  for(const n of run){if(!inB.has(n))out.push(n);else if(firsts.includes(n))out.push(...order[k++])}
  run=out}
 return run};
const _playL=play;
play=async function(){HARD=playsDone()>=1;guestOut(true);return _playL.apply(this,arguments)};
const _finishL=finish;
finish=function(done){guestOut(true);const r=_finishL.apply(this,arguments);
 if(done&&EPD&&EPD.id){S.done=S.done||{};S.done[EPD.id]=(S.done[EPD.id]||0)+1;save()}
 if(HARD){const b=$('#sumBody');if(b)b.insertAdjacentHTML('beforeend','<p class="small">Played before, so today was a little harder, with some activities in a new order.</p>')}
 return r};
/* ---------- guest friend ---------- */
function guestEl(){let g=$('#guest');if(!g){g=document.createElement('div');g.id='guest';g.setAttribute('aria-hidden','true');$('#stage').appendChild(g)}return g}
function guestIn(k){if(!k||!FART[k])return;const A=FART[k],w=272*A.w/760,g=guestEl();
 g.innerHTML=`<svg viewBox="0 0 220 272"><ellipse cx="110" cy="266" rx="50" ry="6" fill="#0005"/>${A.poses.map(p=>`<image class="gp${p==='wave'?' on':''}" data-p="${p}" href="art/friends/${k}-${p}.webp" x="${(220-w)/2}" y="0" width="${w}" height="272"/>`).join('')}</svg>`;
 g.dataset.k=k;loadClips(k);requestAnimationFrame(()=>g.classList.add('in'))}
function guestOut(now){const g=$('#guest');if(!g)return;g.classList.remove('in');if(now)g.innerHTML=''}
function gPose(p){const g=$('#guest');if(!g)return;const ims=[...g.querySelectorAll('image')];if(!ims.length)return;
 if(!ims.some(i=>i.dataset.p===p))p='neutral';ims.forEach(i=>i.classList.toggle('on',i.dataset.p===p))}
const _runStepsL=runSteps;
runSteps=async function(steps,node){
 for(const s of steps){
  if(s[0]==='guest'){await gate();if(s[1]==='in'){guestIn(EPD.guest);sfx('pop');await sleep(1500);gPose('happy')}else{gPose('wave');await sleep(600);guestOut();await sleep(900)}}
  else if(s[0]==='g'){await gate();await say('g',s[1])}
  else if(s[0]==='move'&&$('#guest.in')){let f=0;const t=setInterval(()=>gPose(++f%2?'dance':'cheer'),450);try{await _runStepsL([s],node)}finally{clearInterval(t);gPose('happy')}}
  else await _runStepsL([s],node);
 }
};
