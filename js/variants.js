/* Aara Live: per-run variety: numbers, colors, shapes, letters. Classic script: shares globals with the other files in js/. */
'use strict';
/* ---------- variants: numbers, color and shape change every run ---------- */
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five','twenty-six','twenty-seven','twenty-eight','twenty-nine','thirty'];
const PIPMAY={blue:'Blue, just like my neck.',green:'Green, just like my wing.'};
const COLS={blue:{hex:'#1e63d6',w:['blue','blu','bloo','neela','neelam','nila'],like:'Like the sky',hint:"It's the color of the sky on a sunny day.",may:'Blue, like the sky!'},
 red:{hex:'#e53935',w:['red','laal','lal','sivappu','sigappu'],like:'Like a ripe tomato',hint:"It's the color of a ripe tomato.",may:'Red, like a juicy tomato.'},
 yellow:{hex:'#ffd600',w:['yellow','peela','manjal'],like:'Like a banana',hint:"It's the color of a banana.",may:'Yellow, like a sunny banana.'},
 orange:{hex:'#fb8c00',w:['orange','oranges','santra','narangi'],like:'Like a juicy orange',hint:"It's the color of a pumpkin.",may:'Orange, like a yummy orange!'},
 purple:{hex:'#8e24aa',w:['purple','violet','baingani','jamun'],like:'Like grapes',hint:"It's the color of grapes.",may:'Purple, like sweet grapes!'},
 pink:{hex:'#ff8fc7',w:['pink','gulabi','rose'],like:'Like a lotus flower',hint:"It's the color of a lotus flower.",may:'Pink, like a pretty lotus!'},
 green:{hex:'#43a047',w:['green','hara','pachai','pacha'],like:'Like a leaf',hint:"It's the color of the leaves on the tree.",may:'Green, like a leaf!'}};
const SHAPES={circle:{w:['circle','circles','round','gol','vattam','ring'],clue:'It has no corners at all, and it can roll like a wheel.',hint:'It rolls, like a ball.',svg:'<circle cx="50" cy="50" r="38" fill="#ff7043"/>'},
 square:{w:['square','squares','box'],clue:'It has four sides, all the same, and four corners.',hint:'It has four corners, like a window.',svg:'<rect x="14" y="14" width="72" height="72" fill="#7e57c2"/>'},
 triangle:{w:['triangle','triangles'],clue:'It has three sides and three pointy corners.',hint:'It has three corners, like a slice of pizza.',svg:'<path d="M50 10 L90 88 H10Z" fill="#26a69a"/>'},
 star:{w:['star','stars','nakshatra'],clue:'It has five pointy tips sticking out.',hint:'Count its pointy tips. There are five!',svg:'<path d="M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38Z" fill="#ffca28"/>'}};
const LETS={P:{say:['p','pee','pea'],pic:'pizza',w:['puppy','panda','pillow'],may:'P! P for panda, and P for pillow!',act:'Press your lips together and puff, like blowing out a candle!',big:'Puff!',small:'Puff like a candle'},
 M:{say:['m','em','emm','aim'],pic:'mango',w:['moon','milk','mouse'],may:'M! Like the moon in the sky!',act:'Press your lips together and hum, like when food is yummy!',big:'Hum!',small:'Lips together and hum'},
 B:{say:['b','be','bee','bea'],pic:'ball',w:['banana','boat','bubble'],may:'B! Like a big bouncy ball!',act:'Press your lips together and pop them, like a bubble!',big:'Pop!',small:'Pop your lips like a bubble'},
 S:{say:['s','es','ess'],pic:'sun',w:['snake','star','sock'],may:'S! Like the stars in the sky!',act:'Now make a long hiss, like a snake!',big:'Hiss!',small:'Hiss like a snake'},
 F:{say:['f','ef','eff'],pic:'fish',w:['feather','fan','five'],may:'F! F for fish, swimming fast!',act:'Touch your top teeth to your lip and blow softly, like a fan!',big:'Blow!',small:'Blow softly like a fan'},
 T:{pic:'tree',say:['t','tee','tea','ti'],w:['tiger','toy','tummy'],may:'T! T for tiger. Roar!',act:'Tap your tongue behind your top teeth. Tap, tap, tap!',big:'Tap!',small:'Tap your tongue'}};
const PICW={pizza:['pizza','pizzas','peetza'],mango:['mango','mangoes','mangos','maango'],ball:['ball','balls','bal'],sun:['sun','son','sunny'],fish:['fish','fishes','meen'],tree:['tree','trees','maram']};
const pick=(a,not)=>{let b=a.filter(x=>x!==not);if(!b.length)b=a;return b[Math.floor(Math.random()*b.length)]};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=t=>t[0].toUpperCase()+t.slice(1);
/* More shapes for older kids, and side counts for the "how many sides?" game */
Object.assign(SHAPES,{
 heart:{w:['heart','hearts'],clue:'It has two round bumps on top and a point at the bottom.',hint:"It's the shape that means love.",svg:'<path d="M50 88 L14 50 Q2 30 18 18 Q36 8 50 28 Q64 8 82 18 Q98 30 86 50Z" fill="#ec407a"/>'},
 oval:{w:['oval','ovals','egg'],clue:'It is round, but long and stretched out.',hint:'Like a ball that got stretched long.',svg:'<ellipse cx="50" cy="50" rx="28" ry="42" fill="#29b6f6"/>'},
 rectangle:{w:['rectangle','rectangles'],clue:'It has four sides: two long ones and two short ones.',hint:"It's long, like a door.",svg:'<rect x="8" y="28" width="84" height="44" fill="#8d6e63"/>',sides:4},
 diamond:{w:['diamond','diamonds'],clue:'It has four points: one on top, one at the bottom, and one on each side.',hint:'It looks like a kite in the sky.',svg:'<path d="M50 6 L84 50 L50 94 L16 50Z" fill="#ab47bc"/>'},
 pentagon:{w:['pentagon','pentagons'],clue:'It has five sides and five corners.',hint:'Count the sides. There are five!',svg:'<path d="M50 10 L90 40 L75 88 L25 88 L10 40Z" fill="#66bb6a"/>',sides:5},
 hexagon:{w:['hexagon','hexagons'],clue:'It has six sides, like a honeycomb.',hint:'Bees build this shape. Six sides!',svg:'<path d="M50 8 L88 30 L88 70 L50 92 L12 70 L12 30Z" fill="#ffa726"/>',sides:6}});
SHAPES.triangle.sides=3;SHAPES.square.sides=4;
PICW.boat=['boat','boats','ship'];
const PICH={ball:'You can kick it and throw it!',sun:'It shines up in the sky!',fish:'It swims in the water!',tree:'It has leaves and branches!',boat:'It floats on the water!',pizza:'A yummy food with cheese on top!',mango:'A sweet, juicy fruit!'};
const MIX=[['blue','yellow','green'],['red','yellow','orange'],['red','blue','purple']];
const tileTxt=x=>svgw(`<text x="50" y="${x.length>1?72:76}" text-anchor="middle" font-size="${x.length>1?62:78}" font-weight="800" fill="#1b1450" font-family="Baloo 2,sans-serif">${x}</text>`);
const optsTxt=(a,f=x=>x)=>a.length===2?f(a[0])+' or '+f(a[1]):a.slice(0,-1).map(f).join(', ')+', or '+f(a[a.length-1]);
const CLASH={red:'pink',pink:'red'}; // red and pink look too alike for little eyes: never show both in one question
const optsOf=(ans,pool,k)=>{const out=[ans];for(const x of shuf([...new Set(pool)].filter(x=>x!==ans))){if(out.length>=k)break;if(CLASH[x]&&out.includes(CLASH[x]))continue;out.push(x)}return shuf(out)};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const an=x=>(/^[aeiou]/.test(x)?'an ':'a ')+x;
const allN=NUMW.slice(1).concat(Array.from({length:20},(_,i)=>String(i+1)),['hundred','100']);
const numQ=(q,ans,opts,pre)=>{q.right=[NUMW[ans],String(ans)];q.wrongw=allN.filter(w=>!q.right.includes(w));q.choices=opts.map(x=>({pic:pre+x,lab:String(x),ok:x===ans}))};
let V={},EPD={id:'ep01',nodes:[],level:{}};
function makeRun(){
 const LV=EPD.level||{},K=LV.choices||3,LA=S.lastRun||{},L=LA[EPD.id]||{};
 GOAL=LV.goal||10;
 Object.keys(COLS).forEach(x=>PIC['c'+x]=svgw(`<circle cx="50" cy="50" r="40" fill="${COLS[x].hex}"/>`));
 Object.keys(SHAPES).forEach(x=>PIC['s'+x]=svgw(SHAPES[x].svg));
 for(let i=1;i<=12;i++)PIC['n'+i]=dots(i);
 for(let i=0;i<=20;i++)PIC['d'+i]=tileTxt(String(i));
 Object.keys(LETS).forEach(x=>PIC['L'+x]=tileTxt(x));
 const nums=LV.nums||[3,4,5,6],cols=LV.cols||Object.keys(COLS),shapes=LV.shapes||['circle','square','triangle','star'],lets=LV.lets||Object.keys(LETS),pics=LV.pics||['ball','sun','fish','tree','boat','pizza'];
 const MIXES=LV.mixes?MIX.filter(m=>LV.mixes.includes(m[2])):MIX;const mix=(self.__fmix&&MIXES.find(m=>m[2]===self.__fmix))||pick(MIXES,MIXES.find(m=>m[2]===L.mix));const n=(self.__fnum&&nums.includes(self.__fnum)?self.__fnum:pick(nums,L.n)),col=self.__fsrc||pick(cols.filter(c=>c!==mix[2]).length?cols.filter(c=>c!==mix[2]):cols,L.col),msrc=(LV.plainSrc?'white':col),shape=(self.__fshape&&shapes.includes(self.__fshape)?self.__fshape:pick(shapes,L.shape)),let_=pick(lets,L.let_),LT=LETS[let_],pname=pick(pics,L.pname);
 const aftA=rnd(Math.min(LV.afterMin||2,19),Math.min(LV.afterMax||8,19)),AM=LV.addMax||9,addA=LV.oneMore?rnd(2,3):rnd(2,Math.min(5,AM-1)),addB=LV.oneMore?1:rnd(1,Math.max(1,Math.min(4,AM-addA))),sum=addA+addB;
 const sideShape=pick(['triangle','square','pentagon','hexagon'],L.side),sideN=SHAPES[sideShape].sides;
 const fLet=pick(lets,let_),fw=LETS[fLet].pic;
 const idPool=lets.filter(x=>x!==let_),idLet=idPool.length?pick(idPool):let_; // letter quiz (letterid) uses a different letter from the letter-sound game, so no letter shows twice
 LA[EPD.id]={n,col,shape,let_,pname,mix:mix[2],msrc,side:sideShape};S.lastRun=LA;save();
 const nOpts=optsOf(n,[n-2,n-1,n+1,n+2,n+3].filter(x=>x>0&&x<=12),K);
 const cOpts=optsOf(col,cols,K),sOpts=optsOf(shape,shapes,K),idOpts=optsOf(idLet,lets,K),lOpts=optsOf(LT.pic,lets.map(x=>LETS[x].pic),K),LW=LT.w.filter(x=>x!==LT.pic&&!lOpts.some(o=>o===x)),pOpts=optsOf(pname,pics,K);
 const aOpts=optsOf(aftA+1,[aftA-1,aftA,aftA+2,aftA+3,aftA-2,aftA-3].filter(x=>x>0&&x<=20),K),addOpts=optsOf(sum,[sum-2,sum-1,sum+1,sum+2].filter(x=>x>0),K);
 const mixOpts=optsOf(mix[2],['green','orange','purple','pink','red','blue','yellow'].filter(x=>x!==mix[0]&&x!==mix[1]),K),sideOpts=optsOf(sideN,[3,4,5,6,7],K),fOpts=optsOf(fLet,lets,K);
 const guessPool=cOpts.filter(x=>x!==col&&!(CLASH[x]&&CLASH[x]===col)),Sk=SK; // Pip's wrong guess is always one of the shown choices
 V={n,col,shape,let_,idLet,lOpts,pname,fw,addA,addB,mix,msrc,sideShape,aft:aftA};
 V.tok={Friend:Sk.name,kind:Sk.kind,item:Sk.item,items:Sk.items,Item:cap(Sk.item),Items:cap(Sk.items),he:Sk.he,He:cap(Sk.he),his:Sk.his,His:cap(Sk.his),him:Sk.him,goal:NUMW[GOAL],Goal:cap(NUMW[GOAL]),
  n:String(n),num:NUMW[n],Num:cap(NUMW[n]),numcount:cap(NUMW.slice(1,n+1).join(', ')),
  col,Col:cap(col),colLike:COLS[col].like,colHint:COLS[col].hint,colMayil:(Sk.name==='Pip'&&PIPMAY[col])||COLS[col].may,colGuess:guessPool.length?pick(guessPool):pick(Object.keys(COLS),col),colOpts:optsTxt(cOpts),
  shape,Shape:cap(shape),aShape:an(shape),AShape:cap(an(shape)),shapeClue:SHAPES[shape].clue,shapeHint:SHAPES[shape].hint,shapeOpts:optsTxt(sOpts,an),
  Let:let_,IdLet:idLet,letIdOpts:optsTxt(idOpts),letMayil:Sk.name[0]===let_?`${let_}! My name starts with ${let_}! ${let_} for ${Sk.name}!`:LT.may,letAct:LT.act,letBig:LT.big,letSmall:LT.small,lw1:cap(LW[0]),lw2:LW[1],lw3:LW[2]||LT.pic,pic:LT.pic,Pic:cap(LT.pic),letOpts:cap(optsTxt(lOpts)),
  pname,Pname:cap(pname),pHint:PICH[pname]||'',picOpts:cap(optsTxt(pOpts)),
  aftA:NUMW[aftA],AftA:cap(NUMW[aftA]),aftB:NUMW[aftA+1],AftB:cap(NUMW[aftA+1]),aftOpts:optsTxt(aOpts,x=>NUMW[x]),aftCount:cap(NUMW.slice(Math.max(1,aftA-2),aftA+2).join(', ')),
  addA:NUMW[addA],addB:NUMW[addB],addS:NUMW[sum],n_sum:String(sum),AddS:cap(NUMW[sum]),addOpts:optsTxt(addOpts,x=>NUMW[x]),addCount:cap(NUMW.slice(addA,sum+1).join(', ')),
  mixA:mix[0],mixB:mix[1],mixC:mix[2],MixC:cap(mix[2]),mixSrc:msrc,mixOpts:optsTxt(mixOpts),mixLike:COLS[mix[2]].like,
  sideShape,SideShape:cap(sideShape),aSide:an(sideShape),sideN:NUMW[sideN],SideN:cap(NUMW[sideN]),sideOpts:optsTxt(sideOpts,x=>NUMW[x]),sideCount:cap(NUMW.slice(1,sideN+1).join(', ')),
  fw,Fw:cap(fw),fLet,fOpts:optsTxt(fOpts)};
 const run=JSON.parse(JSON.stringify(EPD.nodes).replace(/\{(\w+)\}/g,(m,k)=>k in V.tok?String(V.tok[k]).replace(/"/g,''):m));
 for(const node of run){for(const s of node.steps){if(s[0]!=='ask')continue;const q=s[1],kd=node.kind||node.id;
  if(kd==='count5')numQ(q,n,nOpts,(typeof EPD!=="undefined"&&EPD&&/ep01/.test(String(EPD.id||"")))?"pf":"n");
  if(kd==='after')numQ(q,aftA+1,aOpts,'d');
  if(kd==='add')numQ(q,sum,addOpts,'d');
  if(kd==='sides')numQ(q,sideN,sideOpts,'d');
  if(kd==='colour'){q.right=COLS[col].w;q.wrongw=Object.keys(COLS).filter(x=>x!==col).flatMap(x=>COLS[x].w).concat(['black','white','brown']);q.choices=cOpts.map(x=>({pic:'c'+x,lab:cap(x),ok:x===col}))}
  if(kd==='mix'){q.right=COLS[mix[2]].w;q.wrongw=Object.keys(COLS).filter(x=>x!==mix[2]).flatMap(x=>COLS[x].w).concat(['black','white','brown']);q.choices=mixOpts.map(x=>({pic:'c'+x,lab:cap(x),ok:x===mix[2]}))}
  if(kd==='letterid'){q.right=LETS[idLet].say;q.wrongw=idOpts.filter(x=>x!==idLet).flatMap(x=>LETS[x].say);q.choices=idOpts.map(x=>({pic:'L'+x,lab:x,ok:x===idLet}))}
  if(kd==='first'){q.right=LETS[fLet].say;q.wrongw=fOpts.filter(x=>x!==fLet).flatMap(x=>LETS[x].say);q.choices=fOpts.map(x=>({pic:'L'+x,lab:x,ok:x===fLet}))}
  if(kd==='letter'){q.right=PICW[LT.pic];q.wrongw=lOpts.filter(x=>x!==LT.pic).flatMap(x=>PICW[x]);q.choices=lOpts.map(x=>({pic:'p'+x,lab:cap(x),ok:x===LT.pic}))}
  if(kd==='pic'){q.right=PICW[pname];q.wrongw=pOpts.filter(x=>x!==pname).flatMap(x=>PICW[x]);q.choices=pOpts.map(x=>({pic:'p'+x,lab:cap(x),ok:x===pname}))}
  if(kd==='shape'){q.right=SHAPES[shape].w;q.wrongw=Object.keys(SHAPES).filter(x=>x!==shape).flatMap(x=>SHAPES[x].w).concat(['banana']);q.choices=sOpts.map(x=>({pic:'s'+x,lab:cap(x),ok:x===shape}))}
 }}
 return run;
}
const bigSVG=s=>`<div class="big" style="height:90%">${s.replace('<svg','<svg style="height:100%"')}</div>`;
const rowOf=(k,off)=>Array.from({length:k},(_,i)=>itemSVG(null,off+i).replace('<svg','<svg style="height:100%"')).join('');
const sign=t=>`<b style="font-size:min(9vw,16vh);color:#fff;text-shadow:0 4px 0 #0f8b8d;line-height:1">${t}</b>`;
const blob=c=>svgw(`<path d="M50 8 Q78 10 86 36 Q96 64 72 84 Q50 98 28 84 Q4 66 14 38 Q22 10 50 8Z" fill="${COLS[c].hex}"/>`).replace('<svg','<svg style="height:100%"');
function boardFor(node){
 const b=node.board;
 if(b==='Lid')return `<div style="font-size:min(22vw,40vh);font-weight:800;color:#fff;line-height:1;text-shadow:0 6px 0 #0f8b8d">${V.idLet}</div>`;
 if(b==='Lt')return `<div style="font-size:min(22vw,40vh);font-weight:800;color:#fff;line-height:1;text-shadow:0 6px 0 #0f8b8d">${V.let_}</div>`;
 if(b==='f10')return Array.from({length:Math.max(0,GOAL-feathers)},(_,i)=>`<span class="fl" style="height:${GOAL>12?'42%':'100%'};animation-delay:-${i*.6}s">${(typeof self!=='undefined'&&/pips?-lost|ep01|missing feathers/i.test(String((typeof EPD!=='undefined'&&EPD&&(EPD.id||EPD.slug||EPD.file||EPD.title))||'')))?`<svg viewBox="0 0 130 70" style="height:100%;width:auto;overflow:visible"><g transform="rotate(90 65 35)"><image href="art/friends/feather-green.webp" x="45" y="-20" width="40" height="110"/></g></svg>`:itemSVG(null,feathers+i)}</span>`).join('');
 if(b==='fN')return Array.from({length:V.n},(_,i)=>itemSVG(null,feathers+i)).join('');
 if(b==='fcol')return bigSVG(node.obj==='ball'?svgw(`<circle cx="50" cy="50" r="42" fill="${COLS[V.col].hex}"/><path d="M10 44 Q50 66 90 44" stroke="#fff" stroke-width="7" fill="none"/><ellipse cx="34" cy="30" rx="8" ry="12" fill="#fff" opacity=".35"/>`):itemSVG(COLS[V.col].hex));
 if(b==='after')return `<div style="display:flex;gap:4%;align-items:center;height:60%">${sign(V.aft)}${sign('→')}${sign('?')}</div>`;
 if(b==='pic')return bigSVG(PIC['p'+V.pname]);
 if(b==='fw')return bigSVG(PIC['p'+V.fw]);
 if(b==='sides')return bigSVG(PIC['s'+V.sideShape]);
 if(b==='add')return `<div style="display:flex;align-items:center;justify-content:center;gap:1.5%;height:55%;width:100%">${rowOf(V.addA,feathers)}${sign('+')}${rowOf(V.addB,feathers+V.addA)}</div>`;
 if(b==='mix')return `<div style="display:flex;align-items:center;justify-content:center;gap:4%;height:60%;width:100%"><img src="art/friends/feather-${V.msrc}.webp" alt="" style="height:100%;margin-right:3%">${blob(V.mix[0])}${sign('+')}${blob(V.mix[1])}${sign('=')}${sign('?')}</div>`;
 if(b==='lock')return `<div style="height:90%;aspect-ratio:1">${svgw('<rect x="10" y="30" width="80" height="64" rx="10" fill="#c98a2b"/><path d="M30 30 V18 Q50 0 70 18 V30" stroke="#8a5a1a" stroke-width="8" fill="none"/><g transform="translate(30 42) scale(.4)">'+SHAPES[V.shape].svg+'</g>').replace('<svg','<svg style="height:100%"')}</div>`;
 return b?(BOARD[b]||''):'';
}
