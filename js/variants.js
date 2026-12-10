/* Aara Live: per-run variety: numbers, colors, shapes, letters. Classic script: shares globals with the other files in js/. */
'use strict';
/* ---------- variants: numbers, color and shape change every run ---------- */
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const COLS={blue:{hex:'#1e63d6',w:['blue','blu','bloo','neela','neelam','nila'],like:'Like the sky',hint:"It's the color of the sky on a sunny day.",may:'Blue, just like my neck.'},
 red:{hex:'#e53935',w:['red','laal','lal','sivappu','sigappu'],like:'Like a ripe tomato',hint:"It's the color of a ripe tomato.",may:'Red, like a juicy tomato.'},
 yellow:{hex:'#ffd600',w:['yellow','peela','manjal'],like:'Like a banana',hint:"It's the color of a banana.",may:'Yellow, like a sunny banana.'},
 orange:{hex:'#fb8c00',w:['orange','oranges','santra','narangi'],like:'Like a juicy orange',hint:"It's the color of a juicy orange fruit.",may:'Orange, like a yummy orange!'},
 purple:{hex:'#8e24aa',w:['purple','violet','baingani','jamun'],like:'Like grapes',hint:"It's the color of grapes.",may:'Purple, like sweet grapes!'},
 pink:{hex:'#ec407a',w:['pink','gulabi','rose'],like:'Like a lotus flower',hint:"It's the color of a lotus flower.",may:'Pink, like a pretty lotus!'},
 green:{hex:'#43a047',w:['green','hara','pachai','pacha'],like:'Like a leaf',hint:"It's the color of the leaves on the tree.",may:'Green, just like my wing.'}};
const SHAPES={circle:{w:['circle','circles','round','gol','vattam','ring'],clue:'It has no corners at all. It goes round and round.',hint:"It's round, like a ball.",svg:'<circle cx="50" cy="50" r="38" fill="#ff7043"/>'},
 square:{w:['square','squares','box'],clue:'It has four sides, all the same, and four corners.',hint:'It has four corners, like a window.',svg:'<rect x="14" y="14" width="72" height="72" fill="#7e57c2"/>'},
 triangle:{w:['triangle','triangles'],clue:'It has three sides and three pointy corners.',hint:'It has three corners, like a slice of pizza.',svg:'<path d="M50 10 L90 88 H10Z" fill="#26a69a"/>'},
 star:{w:['star','stars','nakshatra'],clue:'It has five points, like the stars at night.',hint:"It's pointy, like the stars at night.",svg:'<path d="M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38Z" fill="#ffca28"/>'}};
const LETS={P:{say:['p','pee','pea'],pic:'pizza',w:['Pip','panda','pillow'],may:'P! My name starts with P! P for Pip!',act:'Press your lips together and puff, like blowing out a candle!',big:'Puff!',small:'Puff like a candle'},
 M:{say:['m','em','emm','aim'],pic:'mango',w:['moon','milk','mouse'],may:'M! Like the moon in the sky!',act:'Press your lips together and hum, like when food is yummy!',big:'Hum!',small:'Lips together and hum'},
 B:{say:['b','be','bee','bea'],pic:'ball',w:['banana','boat','bubble'],may:'B! Like my bright blue body!',act:'Press your lips together and pop them, like a bubble!',big:'Pop!',small:'Pop your lips like a bubble'},
 S:{say:['s','es','ess'],pic:'sun',w:['snake','star','sock'],may:'S! Like the stars in the sky!',act:'Now make a long hiss, like a snake!',big:'Hiss!',small:'Hiss like a snake'},
 F:{say:['f','ef','eff'],pic:'fish',w:['feather','fan','five'],may:'F! F for feather, like my feathers!',act:'Touch your top teeth to your lip and blow softly, like a fan!',big:'Blow!',small:'Blow softly like a fan'},
 T:{pic:'tree',say:['t','tee','tea','ti'],w:['tail','tiger','toy'],may:'T! T for tail, like my tail!',act:'Tap your tongue behind your top teeth. Tap, tap, tap!',big:'Tap!',small:'Tap your tongue'}};
const PICW={pizza:['pizza','pizzas','peetza'],mango:['mango','mangoes','mangos','maango'],ball:['ball','balls','bal'],sun:['sun','son','sunny'],fish:['fish','fishes','meen'],tree:['tree','trees','maram']};
const pick=(a,not)=>{const b=a.filter(x=>x!==not);return b[Math.floor(Math.random()*b.length)]};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=t=>t[0].toUpperCase()+t.slice(1);
let V={};
function makeRun(){
 const L=S.lastV||{};
 const n=pick([3,4,5,6],L.n),col=pick(Object.keys(COLS),L.col),shape=pick(Object.keys(SHAPES),L.shape);
 const let_=pick(Object.keys(LETS),L.let_),LT=LETS[let_];
 S.lastV={n,col,shape,let_};save();
 const idOpts=shuf([let_,...shuf(Object.keys(LETS).filter(x=>x!==let_)).slice(0,2)]);idOpts.forEach(x=>{PIC['L'+x]=svgw(`<text x="50" y="76" text-anchor="middle" font-size="78" font-weight="800" fill="#1b1450" font-family="Baloo 2,sans-serif">${x}</text>`)});
 const lOpts=shuf([LT.pic,...shuf(Object.values(LETS).map(x=>x.pic).filter(x=>x!==LT.pic)).slice(0,2)]);
 const nOpts=shuf([n,pick([2,3,4,5,6,7,8].filter(x=>Math.abs(x-n)>=1&&x!==n)),0]);nOpts[nOpts.indexOf(0)]=pick([2,3,4,5,6,7,8].filter(x=>x!==n&&!nOpts.includes(x)));
 const cOpts=shuf([col,...shuf(Object.keys(COLS).filter(x=>x!==col)).slice(0,2)]);
 const sOpts=shuf([shape,...shuf(Object.keys(SHAPES).filter(x=>x!==shape)).slice(0,2)]);
 V={n,col,shape,nOpts,cOpts,sOpts,tok:{n:String(n),num:NUMW[n],Num:cap(NUMW[n]),numcount:cap(NUMW.slice(1,n+1).join(', ')),
  col,Col:cap(col),colLike:COLS[col].like,colHint:COLS[col].hint,colMayil:COLS[col].may,colGuess:pick(Object.keys(COLS).filter(x=>!cOpts.includes(x))),colOpts:cOpts.slice(0,2).join(', ')+' or '+cOpts[2],
  shape,Shape:cap(shape),shapeClue:SHAPES[shape].clue,shapeHint:SHAPES[shape].hint,shapeOpts:'a '+sOpts.slice(0,2).join(', a ')+', or a '+sOpts[2],
  Let:let_,letIdOpts:idOpts[0]+', '+idOpts[1]+', or '+idOpts[2],letMayil:LT.may,letAct:LT.act,letBig:LT.big,letSmall:LT.small,lw1:cap(LT.w[0]),lw2:LT.w[1],lw3:LT.w[2],pic:LT.pic,Pic:cap(LT.pic),letOpts:cap(lOpts[0])+', '+lOpts[1]+', or '+lOpts[2]}};
 V.let_=let_;V.lOpts=lOpts;
 const run=JSON.parse(JSON.stringify(EP).replace(/\{(\w+)\}/g,(m,k)=>k in V.tok?V.tok[k].replace(/"/g,''):m));
 const allN=NUMW.slice(1).concat(['1','2','3','4','5','6','7','8','9','10','hundred','100']);
 for(const node of run){for(const s of node.steps){if(s[0]!=='ask')continue;const q=s[1];
  if((node.kind||node.id)==='count5'){q.right=[NUMW[n],String(n)];q.wrongw=allN.filter(w=>!q.right.includes(w));q.choices=nOpts.map(x=>({pic:'n'+x,lab:String(x),ok:x===n}))}
  if((node.kind||node.id)==='colour'){q.right=COLS[col].w;q.wrongw=Object.keys(COLS).filter(x=>x!==col).flatMap(x=>COLS[x].w).concat(['black','white','brown']);q.choices=cOpts.map(x=>({pic:'c'+x,lab:cap(x),ok:x===col}))}
  if((node.kind||node.id)==='letterid'){q.right=LETS[let_].say;q.wrongw=idOpts.filter(x=>x!==let_).flatMap(x=>LETS[x].say);q.choices=idOpts.map(x=>({pic:'L'+x,lab:x,ok:x===let_}))}
  if((node.kind||node.id)==='letter'){q.right=PICW[LT.pic];q.wrongw=lOpts.filter(x=>x!==LT.pic).flatMap(x=>PICW[x]);q.choices=lOpts.map(x=>({pic:'p'+x,lab:cap(x),ok:x===LT.pic}))}
  if((node.kind||node.id)==='shape'){q.right=SHAPES[shape].w;q.wrongw=Object.keys(SHAPES).filter(x=>x!==shape).flatMap(x=>SHAPES[x].w).concat(['banana','heart','rectangle']);q.choices=sOpts.map(x=>({pic:'s'+x,lab:cap(x),ok:x===shape}))}
 }}
 return run;
}
function boardFor(node){
 if(node.board==='Lt')return `<div style="font-size:min(22vw,40vh);font-weight:800;color:#fff;line-height:1;text-shadow:0 6px 0 #0f8b8d">${V.let_}</div>`;
 if(node.board==='f10')return Array.from({length:Math.max(0,10-feathers)},(_,i)=>`<span class="fl" style="height:100%;animation-delay:-${i*.6}s">${feather('#2ec4b6')}</span>`).join('');
 if(node.board==='fN')return Array(V.n).fill(feather('#2ec4b6')).join('');
 if(node.board==='fcol')return `<div class="big" style="height:90%">${feather(COLS[V.col].hex).replace('<svg','<svg style="height:100%"')}</div>`;
 if(node.board==='lock')return `<div style="height:90%;aspect-ratio:1">${svgw('<rect x="10" y="30" width="80" height="64" rx="10" fill="#c98a2b"/><path d="M30 30 V18 Q50 0 70 18 V30" stroke="#8a5a1a" stroke-width="8" fill="none"/><g transform="translate(30 42) scale(.4)">'+SHAPES[V.shape].svg+'</g>').replace('<svg','<svg style="height:100%"')}</div>`;
 return node.board?BOARD[node.board]:'';
}
