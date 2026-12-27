/* Aara Live: Number Town. The numbers are townsfolk: each digit is its own little character with a job accessory.
   Original idea from the family (bedtime number stories). PLACEHOLDER art (SVG). Classic script, loaded after games7.js. */
'use strict';
const NT={
 1:{hat:1,c:'#ff6f91',who:'One, the littlest (2 years old)',acc:'<path d="M42 10 q-14 -10 -14 4 q0 10 14 2 q14 8 14 -2 q0 -14 -14 -4Z" fill="#ff4f81"/><circle cx="42" cy="10" r="4" fill="#ff98b3"/>'},
 2:{hat:1,c:'#4fa3ff',who:'Two, 3 years old',acc:'<path d="M28 20 Q50 0 72 20Z" fill="#1e63d6"/><rect x="66" y="16" width="20" height="6" rx="3" fill="#1e63d6"/>'},
 3:{hat:1,c:'#ffb300',who:'Three, the big sister (5 years old)',acc:'<path d="M50 6 l4 9 l10 1 l-7 7 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -7 l10 -1Z" fill="#ff4081"/>'},
 4:{hat:1,c:'#43a047',who:'Uncle Four',acc:'<rect x="30" y="10" width="40" height="10" rx="4" fill="#5d4037"/><rect x="24" y="18" width="52" height="5" rx="2" fill="#5d4037"/>',must:1},
 5:{c:'#8e24aa',who:'Uncle Five',acc:'<circle cx="40" cy="48" r="9" fill="none" stroke="#222" stroke-width="2.5"/><circle cx="60" cy="48" r="9" fill="none" stroke="#222" stroke-width="2.5"/><path d="M49 48 h2" stroke="#222" stroke-width="2.5"/>',must:1},
 6:{c:'#e53935',who:'Postmaster Six',hat2:'<path d="M30 18 Q50 4 70 18 V22 H30Z" fill="#1565c0"/>',acc:'<rect x="62" y="96" width="26" height="18" rx="2" fill="#fff" stroke="#999"/><path d="M62 96 l13 10 l13 -10" stroke="#999" fill="none"/>'},
 7:{c:'#26a69a',who:'Mom Seven',hat2:'<path d="M28 20 Q50 2 72 20Z" fill="#ffd54f"/><rect x="22" y="18" width="56" height="5" rx="2" fill="#f9a825"/><circle cx="62" cy="12" r="4" fill="#ec407a"/>',acc:'<path d="M36 72 q14 10 28 0" stroke="#ffd54f" stroke-width="3" fill="none"/><rect x="64" y="94" width="24" height="18" rx="4" fill="#d81b60"/><path d="M70 94 q6 -8 12 0" stroke="#d81b60" stroke-width="3" fill="none"/>'},
 8:{hat:1,c:'#fb8c00',who:'Eight, the helper van driver',acc:'<path d="M28 18 Q50 2 72 18 V22 H28Z" fill="#fff" stroke="#ccc"/><path d="M50 8 v10 M45 13 h10" stroke="#e53935" stroke-width="3.5"/>'},
 9:{c:'#00897b',who:'Doctor Nine',hat2:'<path d="M28 22 Q50 12 72 22" stroke="#555" stroke-width="3" fill="none"/><circle cx="50" cy="17" r="7" fill="#cfd8dc" stroke="#555" stroke-width="2"/>',acc:'<path d="M34 70 Q34 100 50 100 Q66 100 66 70" stroke="#37474f" stroke-width="3" fill="none"/><circle cx="50" cy="102" r="5" fill="#90a4ae"/>'},
 10:{hat:1,c:'#ec407a',who:'Nurse Ten',acc:'<path d="M30 20 L36 6 H64 L70 20Z" fill="#fff" stroke="#ccc"/><path d="M50 8 v9 M45.5 12.5 h9" stroke="#e53935" stroke-width="3"/>'},
 13:{c:'#5c6bc0',who:'Dad Thirteen',acc:'<path d="M50 70 l-5 6 l5 22 l5 -22Z" fill="#e53935"/><rect x="64" y="94" width="28" height="20" rx="3" fill="#6d4c41"/><path d="M72 94 v-4 h12 v4" stroke="#6d4c41" stroke-width="3" fill="none"/>'},
 11:{c:'#6d4c41',who:'Eleven, the delivery helper',hat2:'<path d="M28 20 Q50 4 72 20Z" fill="#ffb300"/>',acc:'<rect x="64" y="92" width="26" height="22" fill="#c8a165" stroke="#8d6e63" stroke-width="2"/><path d="M64 100 h26" stroke="#8d6e63" stroke-width="2"/>'}
};
/* legs start inside the bottom of each digit's own shape (measured per digit), so feet are planted under the body */
const NTLEG={1:[54,64,118],2:[40,67,117],3:[41,57,119],4:[61,71,118],5:[42,59,119],6:[47,61,119],7:[42,52,118],8:[44,62,119],9:[40,54,119],10:[34,66,108],11:[43,70,107],12:[40,64,108],13:[38,63,108]};
/* story props drawn on the number: Two's red scrape (NTHURT=1) then the star band-aid on the same spot (NTHURT=2); an ice pop in each friend's hand (NTPOP) */
let NTHURT=0,NTPOP=0,NTDANCE=0,NTX={};
const POPCOL={1:['#ff5c8a','#ffb3c9'],2:['#29b6f6','#b3e5fc'],3:['#ffca28','#fff3b0'],4:['#66bb6a','#c8e6c9'],5:['#ab47bc','#e1bee7']};
function ntExtras(n){let x='';
 if(n==2&&NTHURT===1)x+='<g><circle cx="36" cy="108" r="7" fill="#e53935" stroke="#b71c1c" stroke-width="1.5"/><circle cx="34" cy="106" r="2" fill="#ff8a80"/></g>';
 if(n==2&&NTHURT===2)x+='<g transform="rotate(-25 36 108)"><rect x="21" y="101" width="30" height="14" rx="5" fill="#ffd9a8" stroke="#d9a066" stroke-width="1.5"/><rect x="31" y="101" width="10" height="14" fill="#f6c58a"/><path d="M36 103.5 l1.8 3.6 4 .5 -2.9 2.8 .7 4 -3.6 -1.9 -3.6 1.9 .7 -4 -2.9 -2.8 4 -.5z" fill="#ffca28" stroke="#e0a800" stroke-width=".6"/></g>';
 if(NTPOP&&POPCOL[n]){const c=POPCOL[n];x+=`<path d="M62 86 Q74 88 77 73" stroke="#3b2a4a" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="translate(79 56) rotate(14) scale(1.5)"><rect x="-6" y="-22" width="12" height="30" rx="6" fill="${c[0]}" stroke="#3b2a4a" stroke-width="2"/><rect x="-3" y="-18" width="3" height="14" rx="1.5" fill="${c[1]}"/><rect x="-2.5" y="8" width="5" height="8" rx="2" fill="#e0b97a" stroke="#3b2a4a" stroke-width="1.5"/></g><circle cx="77" cy="72" r="5" fill="#ffd9a8" stroke="#3b2a4a" stroke-width="1.5"/>`}
 return x}
const NTMETA=Object.assign({},{"2L": {"w": 394, "h": 873}, "2R": {"w": 397, "h": 873}, "1L": {"w": 324, "h": 818}, "1R": {"w": 298, "h": 818}, "1w": {"w": 433, "h": 818}, "1v": {"w": 496, "h": 818}, "3L": {"w": 380, "h": 780}, "3R": {"w": 384, "h": 780}, "3w": {"w": 520, "h": 780}, "3v": {"w": 549, "h": 780}, "4L": {"w": 339, "h": 678}, "4R": {"w": 312, "h": 678}, "4w": {"w": 474, "h": 678}, "4v": {"w": 496, "h": 678}, "5L": {"w": 301, "h": 642}, "5R": {"w": 294, "h": 642}, "5w": {"w": 469, "h": 642}, "2h": {"w": 439, "h": 560}},{'1d':{w:302,h:630},'3d':{w:411,h:627},'4d':{w:453,h:694},'5d':{w:415,h:628},"1": {"w": 406, "h": 818}, "2": {"w": 523, "h": 873}, "3": {"w": 506, "h": 780}, "4": {"w": 410, "h": 678}, "5": {"w": 397, "h": 642}, "7": {"w": 404, "h": 682}, "13": {"w": 485, "h": 611}, "6": {"w": 852, "h": 1218}, "8": {"w": 678, "h": 1117}, "9": {"w": 621, "h": 1149}, "10": {"w": 743, "h": 1101}, "11": {"w": 804, "h": 1096},"2run":{"w":728,"h":873},"2w":{"w":505,"h":873},"2bnd":{"w":461,"h":873},"4p":{"w":377,"h":678},"7v":{"w":420,"h":682},"2h":{"w":696,"h":1182}}),NTH={"1": 0.7, "2": 0.78, "3": 0.86, "4": 1, "5": 0.96, "7": 1, "13": 0.9, "6": 1, "8": 0.98, "9": 1, "10": 0.98, "11": 0.98},NTPOSE={1:'b',2:'b',3:'b',4:'tb',5:'tb',7:'tb',13:'tb',6:'tb',8:'tb',9:'tb',10:'tb',11:'tb'};
function numChar(n){const XK=NTX[n]&&NTMETA[n+NTX[n]]?NTX[n]:'',DPX=!XK&&NTDANCE&&[1,3,4,5].includes(n),m=NTMETA[XK?n+XK:DPX?n+'d':n];if(!m)return svgw('','0 0 100 142');
 let h=142*NTH[n]*(XK==='h'?.85:1),w=h*m.w/m.h;if(w>100){w=100;h=w*m.h/m.w}const x=(100-w)/2,y=142-h-3,P=NTPOSE[n]||'',src=s=>`art/nt/${n}${s}.webp`,DP=!XK&&NTDANCE&&[1,3,4,5].includes(n);
 let g=XK==='h'?`<defs><filter id="shb" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="1.8"/></filter></defs><ellipse cx="50" cy="${y+h*.955}" rx="${w*.5}" ry="5" fill="#0a2a0a" opacity=".42" filter="url(#shb)"/>`:`<ellipse cx="50" cy="139" rx="${w*.4}" ry="3" fill="#0002"/>`;g+=`<image class="ntbase" href="${src(XK||(DP?'d':''))}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
 if(!DP&&!XK&&P.includes('t'))g+=`<image class="ntmo" href="${src('t')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
 if(!DP&&!XK&&P.includes('b'))g+=`<image class="ntbl" href="${src('b')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
 if(n==2&&NTHURT===1)g+=`<circle cx="${x+w*.4}" cy="${y+h*.86}" r="4.5" fill="#e53935" stroke="#b71c1c" stroke-width="1"/>`;
 if(n==2&&NTHURT===2)g+=`<path transform="translate(${x+w*.4} ${y+h*.86}) scale(.8)" d="M0 -7 l2 5 l5 .4 l-4 3.5 l1.3 5 l-4.3 -2.8 l-4.3 2.8 l1.3 -5 l-4 -3.5 l5 -.4Z" fill="#ffd54f" stroke="#e0a800" stroke-width="1"/>`;
 return svgw(g,'0 0 100 142')}
const ntRow=(ns,h)=>`<div style="display:flex;align-items:flex-end;justify-content:center;gap:${ns.length>3?5:3}%;height:${h||(ns.length>3?72:88)}%;width:100%">${ns.map(n=>`<span class="ntc" data-n="${n}" style="height:100%;aspect-ratio:100/142;animation-delay:-${n*.37}s">${numChar(n).replace('<svg','<svg style="height:100%;overflow:visible"')}</span>`).join('')}</div>`;
for(let n=1;n<=13;n++)PIC['nt'+n]=NT[n]?numChar(n):tile(String(n));
/* a question with a set answer (the story needs the real numbers): node.ans, node.pool, node.show */
GEN.fixed=function(node){const a=node.ans,c=numChoices(a,node.pool||[a-1,a+1,a+2],3);
 if(node.pics)c.choices.forEach(x=>{const v=+x.lab;if(PIC['nt'+v]&&NT[v])x.pic='nt'+v});
 return {...c,right:numRight(a),tok:{qa:numW(a),Qa:cap(numW(a))},board:node.show?ntRow(node.show):''}};
const _boardFor8=boardFor;
const ambo=()=>`<div class="ntact drive" style="height:88%;display:flex;justify-content:center;width:100%"><span class="amb" style="height:100%;aspect-ratio:1.6">${svgw(`<g class="ambbody"><rect x="10" y="40" width="120" height="58" rx="10" fill="#fff" stroke="#c62828" stroke-width="3"/><path d="M130 52 H158 L172 76 V98 H130Z" fill="#fff" stroke="#c62828" stroke-width="3"/><rect x="138" y="58" width="20" height="16" rx="3" fill="#90caf9"/><rect x="10" y="74" width="162" height="6" fill="#e53935"/><path d="M44 50 v20 M34 60 h20" stroke="#e53935" stroke-width="6"/><rect x="64" y="30" width="18" height="10" rx="3" fill="#29b6f6" class="ntlight"/>
 <svg class="ntc8" data-n="8" x="84" y="6" width="52" height="74" viewBox="0 0 100 142">${numChar(8).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>
 <g class="ntwheel" style="transform-origin:122px 64px"><circle cx="122" cy="64" r="11" fill="none" stroke="#333" stroke-width="4"/><path d="M111 64 H133 M122 53 V75" stroke="#333" stroke-width="3"/></g></g>
 <g class="ntw"><circle cx="45" cy="100" r="13" fill="#333"/><circle cx="45" cy="100" r="5" fill="#bbb"/><circle cx="145" cy="100" r="13" fill="#333"/><circle cx="145" cy="100" r="5" fill="#bbb"/></g>`,'0 0 180 116').replace('<svg','<svg style="height:100%;overflow:visible"')}</span></div>`;
boardFor=function(node){if(node.showact==='drive')return ambo();if(node.show&&!node._board){const r=ntRow(node.show,node.showh);return node.showact?r.replace('<div style=','<div class="ntact '+node.showact+'" style='):r}return _boardFor8(node)};
/* the sidekick can collect something else in a special episode (episode field "collect") */
const _useSide8=useSide;
useSide=function(k){_useSide8(k);const C=EPD&&EPD.collect;if(C)SK=Object.assign(Object.create(SK),C,{col:C.rainbow?(i=>RAINBOW[i%RAINBOW.length]):SK.col})};
PIC.pswing=svgw('<path d="M14 90 L30 12 H70 L86 90" stroke="#6d4c41" stroke-width="6" fill="none"/><path d="M42 12 V66 M58 12 V66" stroke="#555" stroke-width="3"/><rect x="36" y="64" width="28" height="8" rx="3" fill="#e53935"/>');

/* load the Number Town pictures up front so the first scene never shows an empty background */
['2L','2R','1L','1R','1w','1v','3L','3R','3w','3v','4L','4R','4w','4v','5L','5R','5w','pip-fly','van-in-a','van-in-b','2h','2run','2w','2bnd','4p','7v','park','park-road','van-eight','sit123','2sit','1','2','3','4','5','7','13','6','8','9','10','11','1d','3d','4d','5d'].forEach(f=>{const i=new Image();i.src='art/nt/'+f+'.webp'});

Object.assign(PIC,{
 pwait:svgw('<polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#e53935" stroke="#fff" stroke-width="4"/><path d="M38 70 V38 q0-5 5-5 t5 5 V28 q0-5 5-5 t5 5 V30 q0-5 5-5 t5 5 V52 q0 18-14 22 q-12 2-18-8 l-6-10 q-2-5 3-6 q4-1 6 4Z" fill="#fff"/>'),
 pgo:svgw('<circle cx="50" cy="50" r="46" fill="#43a047" stroke="#fff" stroke-width="4"/><g fill="#fff"><circle cx="52" cy="24" r="7"/><path d="M44 34 h14 l8 22 l-6 2 l-6-14 l-2 14 l10 20 l-7 4 l-9-18 l-6 16 l-7-3 l8-24 l2-16Z"/></g>'),
 phelp:svgw('<circle cx="50" cy="50" r="46" fill="#ffd257" stroke="#fff" stroke-width="4"/><g fill="#7a4a21"><circle cx="46" cy="30" r="8"/><path d="M36 42 h20 l2 34 h-24Z"/><path d="M58 44 l10-22 l6 3 l-8 26Z"/></g>'),
 phide:svgw('<circle cx="50" cy="50" r="46" fill="#b0bec5" stroke="#fff" stroke-width="4"/><circle cx="50" cy="48" r="22" fill="#ffcc80"/><rect x="28" y="40" width="44" height="14" rx="7" fill="#8d6e63"/>'),
 pcap:svgw('<path d="M14 62 Q14 22 52 22 Q84 22 86 62Z" fill="#1e63d6"/><rect x="62" y="56" width="34" height="10" rx="5" fill="#1a4fb0"/><circle cx="50" cy="20" r="5" fill="#1a4fb0"/>'),
 pbow:svgw('<path d="M50 50 L12 28 Q4 50 12 72Z M50 50 L88 28 Q96 50 88 72Z" fill="#ff4f81"/><circle cx="50" cy="50" r="9" fill="#d81b60"/>'),
 pglasses:svgw('<circle cx="30" cy="52" r="20" fill="none" stroke="#222" stroke-width="5"/><circle cx="70" cy="52" r="20" fill="none" stroke="#222" stroke-width="5"/><path d="M50 52 h0" stroke="#222" stroke-width="5"/>'),
 phat:svgw('<ellipse cx="50" cy="66" rx="44" ry="9" fill="#5d4037"/><path d="M26 66 Q26 24 50 24 Q74 24 74 66Z" fill="#795548"/><rect x="26" y="52" width="48" height="8" fill="#ffb74d"/>'),
 pwipe:svgw('<rect x="14" y="26" width="72" height="48" rx="8" fill="#fff" stroke="#90caf9" stroke-width="4"/><path d="M34 40 q8 -8 16 0 t16 0" stroke="#42a5f5" stroke-width="4" fill="none"/><circle cx="40" cy="60" r="4" fill="#90caf9"/><circle cx="62" cy="58" r="4" fill="#90caf9"/>'),
 pband:svgw('<g transform="rotate(-25 50 50)"><rect x="6" y="34" width="88" height="32" rx="16" fill="#ffd9a8" stroke="#d9a066" stroke-width="3"/><rect x="36" y="34" width="28" height="32" fill="#f6c58a"/><path d="M50 40 l3 7 l8 1 l-6 5 l2 8 l-7-4 l-7 4 l2-8 l-6-5 l8-1Z" fill="#ffd54f" stroke="#e0a800" stroke-width="1.5"/></g>'),
 pballoon:svgw('<ellipse cx="50" cy="40" rx="26" ry="32" fill="#e53935"/><path d="M50 72 q-6 12 4 24" stroke="#555" stroke-width="3" fill="none"/>'),
 ppop:svgw('<rect x="32" y="8" width="36" height="62" rx="16" fill="#29b6f6"/><rect x="32" y="40" width="36" height="30" rx="6" fill="#b3e5fc"/><rect x="45" y="70" width="10" height="26" rx="4" fill="#d9a066"/>')
});
