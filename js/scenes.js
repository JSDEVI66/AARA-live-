/* Aara Live: a different world for each friend. PLACEHOLDER scene art (SVG).
   Every world fills the same three stage slots, so episodes keep using scene "tree" (the hunt: spot A in the middle, spot B on the right),
   "gate" (the locked way through) and "pond" (water to cross, last items). Pip's meadow is the art already in index.html. */
'use strict';
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const THEMES={
 veggie:{sky:['#3a7bd5','#8fd3f4','#fde7a6'],hills:['#5a9e3a','#3f7d2a'],sun:'#fff3a0',dots:'#ff8a1f',bugs:1,
  tree:`<g stroke="#fff" stroke-width="8">${R(15,i=>`<line x1="${80+i*100}" y1="560" x2="${80+i*100}" y2="640"/>`)}<line x1="40" y1="585" x2="1560" y2="585"/><line x1="40" y1="620" x2="1560" y2="620"/></g>
   ${R(3,r=>`<ellipse cx="800" cy="${660+r*34}" rx="${250-r*10}" ry="16" fill="#6b4226"/>`+R(7,c=>`<g transform="translate(${600+c*66} ${652+r*34})"><path d="M0 0 L-8 -26 L0 -10 L8 -26Z" fill="#43a047"/></g>`))}
   ${R(3,i=>`<circle cx="${560+i*240}" cy="760" r="26" fill="#7cb342"/><circle cx="${560+i*240}" cy="760" r="15" fill="#aed581"/>`)}
   <ellipse cx="1140" cy="700" rx="150" ry="80" fill="#6d8f3a"/><ellipse cx="1140" cy="712" rx="56" ry="38" fill="#2b1d10"/><path d="M1060 640 q10-20 20 0 q10-20 20 0" stroke="#3f6b1f" stroke-width="5" fill="none"/>`,
  gate:`<g fill="#fff" stroke="#c9b9a6" stroke-width="3">${R(9,i=>i===4?'':`<path d="M${520+i*70} 700 V520 l20-26 l20 26 V700Z"/>`)}<rect x="500" y="560" width="620" height="18"/><rect x="500" y="640" width="620" height="18"/></g><path d="M760 700 V470 Q800 430 840 470 V700" stroke="#c98a2b" stroke-width="14" fill="none"/>`,
  pond:`<path d="M0 780 Q300 720 600 770 T1200 760 T1600 740 V840 Q1200 860 800 830 T0 850Z" fill="#4fb3e8"/><path d="M100 800 q60-14 120 0 M700 790 q60-14 120 0 M1300 780 q60-14 120 0" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>`},
 jungle:{sky:['#0f4c3a','#2e8b57','#b8e07a'],hills:['#1f6b3a','#14532d'],sun:'#fff7c2',dots:'#ffd600',bugs:1,
  tree:`${R(9,i=>`<path d="M${60+i*190} 0 Q${80+i*190} 120 ${50+i*190} ${180+(i%3)*60}" stroke="#2e7d32" stroke-width="6" fill="none"/><ellipse cx="${50+i*190}" cy="${186+(i%3)*60}" rx="10" ry="16" fill="#43a047"/>`)}
   <path d="M790 712 Q770 600 800 480 Q820 400 800 330" stroke="#8d6e63" stroke-width="34" fill="none" stroke-linecap="round"/>${R(7,i=>`<path d="M${790+i} ${340+i*48} h28" stroke="#6d4c41" stroke-width="4"/>`)}
   ${R(6,i=>{const a=-160+i*55;return `<path d="M800 330 q${Math.cos(a*Math.PI/180)*120} ${-60+Math.sin(a*Math.PI/180)*60} ${Math.cos(a*Math.PI/180)*230} ${Math.sin(a*Math.PI/180)*150+40}" stroke="#2e9a48" stroke-width="30" fill="none" stroke-linecap="round"/>`})}
   ${R(5,i=>`<ellipse cx="${1060+i*45}" cy="${650-(i%2)*40}" rx="70" ry="38" transform="rotate(${-30+i*15} ${1060+i*45} ${650-(i%2)*40})" fill="${i%2?'#2e7d32':'#43a047'}"/>`)}<ellipse cx="1150" cy="720" rx="170" ry="40" fill="#1b5e20"/>`,
  gate:`${R(8,i=>`<rect x="${540+i*72}" y="${450+(i%2)*20}" width="30" height="${250-(i%2)*20}" rx="8" fill="#c0ca33" stroke="#827717" stroke-width="3"/>`+R(3,k=>`<rect x="${540+i*72}" y="${520+k*55}" width="30" height="6" fill="#827717"/>`))}<path d="M520 470 Q800 380 1080 470" stroke="#2e7d32" stroke-width="16" fill="none"/>`,
  pond:`<path d="M0 730 Q400 700 800 740 T1600 720 V860 H0Z" fill="#2f8fc9"/><path d="M0 760 Q400 730 800 770 T1600 750" stroke="#7fd0ff" stroke-width="6" fill="none"/><g fill="#78909c"><ellipse cx="360" cy="800" rx="40" ry="16"/><ellipse cx="1240" cy="790" rx="46" ry="18"/></g>`},
 party:{sky:['#ff9a62','#ffc371','#ffe8a8'],hills:['#9ccc65','#7cb342'],sun:'#fff8e1',dots:'#e53935',bugs:1,
  tree:`${R(2,r=>`<path d="M${r?300:0} ${80+r*50} Q800 ${180+r*40} ${r?1300:1600} ${80+r*50}" stroke="#795548" stroke-width="2" fill="none"/>`+R(14,i=>`<path d="M${(r?300:0)+i*(r?72:115)+20} ${100+r*50+Math.sin(i/13*3.14)*80} l20 0 l-10 26Z" fill="${['#e53935','#fdd835','#1e88e5','#43a047','#8e24aa'][i%5]}"/>`))}
   <path d="M620 712 L800 450 L980 712Z" fill="#fff"/><path d="M800 450 L700 712 H760 Z M800 450 L840 712 H900Z" fill="#e53935"/><path d="M800 450 V400" stroke="#795548" stroke-width="5"/><path d="M800 400 l40 12 l-40 12Z" fill="#fdd835"/><path d="M770 712 Q800 640 830 712Z" fill="#5d4037"/>
   ${R(40,i=>`<path d="M${1000+i*8} 730 q${-6+(i%5)*3} -${90+(i%4)*25} ${8+(i%3)*4} -${150+(i%5)*20}" stroke="${i%2?'#7cb342':'#558b2f'}" stroke-width="6" fill="none"/>`)}`,
  gate:`<path d="M560 700 V460 Q800 300 1040 460 V700" stroke="#8e24aa" stroke-width="26" fill="none"/>${R(11,i=>{const t=i/10,x=560+480*t,y=460-Math.sin(t*3.14)*150;return `<circle cx="${x}" cy="${y}" r="22" fill="${['#e53935','#fdd835','#1e88e5','#43a047','#ec407a'][i%5]}"/>`})}`,
  pond:`<path d="M0 740 Q400 710 800 750 T1600 730 V860 H0Z" fill="#3a9fd6"/>${R(12,i=>`<path d="M${80+i*130} 760 v-70" stroke="#689f38" stroke-width="5"/><ellipse cx="${80+i*130}" cy="690" rx="6" ry="16" fill="#795548"/>`)}`},
 sky:{sky:['#0b0d3b','#2a2a7a','#6a4fb0'],hills:['#b39ddb','#9575cd'],sun:'#fff8d6',dots:'#fff59d',bugs:0,
  tree:`${R(40,i=>`<circle cx="${(i*397)%1600}" cy="${(i*131)%420}" r="${1.5+(i%3)}" fill="#fff"/>`)}
   ${R(5,i=>`<ellipse cx="${640+i*80}" cy="${690-(i%2)*30}" rx="110" ry="60" fill="#fff" opacity=".95"/>`)}<ellipse cx="800" cy="730" rx="300" ry="40" fill="#e8e3ff"/>
   ${R(6,i=>`<path d="M${930+i*14} 760 A${200-i*14} ${200-i*14} 0 0 1 ${1330-i*14} 760" stroke="${['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'][i]}" stroke-width="14" fill="none"/>`)}`,
  gate:`<path d="M800 300 A200 200 0 1 0 800 700 A150 150 0 1 1 800 300Z" fill="#fff3a0" opacity=".95" transform="translate(-60 0)"/>${R(6,i=>`<path d="M${900+i*40} ${380+(i%3)*90} l6 14 l14 2 l-10 10 l3 14 l-13 -7 l-13 7 l3 -14 l-10 -10 l14 -2Z" fill="#fff59d"/>`)}`,
  pond:`<ellipse cx="800" cy="770" rx="560" ry="90" fill="#1a237e"/><ellipse cx="800" cy="760" rx="520" ry="70" fill="#283593"/>${R(18,i=>`<circle cx="${320+i*55}" cy="${740+(i%4)*12}" r="${2+(i%3)}" fill="#fff59d"/>`)}`}
};
// hunt-choice icons for each world
Object.assign(PIC,{
 ppatch:svgw('<rect x="10" y="56" width="80" height="30" rx="10" fill="#6b4226"/><g fill="#43a047">'+[22,42,62,82].map(x=>`<path d="M${x} 58 l-7 -22 l7 10 l7 -10Z"/>`).join('')+'</g><path d="M44 60 L50 92 L56 60Z" fill="#ff8a1f"/>'),
 pburrow:svgw('<ellipse cx="50" cy="66" rx="44" ry="28" fill="#6d8f3a"/><ellipse cx="50" cy="72" rx="18" ry="14" fill="#2b1d10"/>'),
 ppalm:svgw('<path d="M50 92 Q44 60 52 34" stroke="#8d6e63" stroke-width="8" fill="none"/><g stroke="#2e9a48" stroke-width="9" fill="none" stroke-linecap="round"><path d="M52 34 q-20 -10 -38 6"/><path d="M52 34 q20 -10 38 6"/><path d="M52 34 q-8 -20 -26 -22"/><path d="M52 34 q8 -20 26 -22"/></g>'),
 pleaves:svgw('<g fill="#43a047"><ellipse cx="34" cy="58" rx="26" ry="14" transform="rotate(-30 34 58)"/><ellipse cx="66" cy="58" rx="26" ry="14" transform="rotate(30 66 58)"/></g><ellipse cx="50" cy="44" rx="14" ry="28" fill="#2e7d32"/>'),
 ptent:svgw('<path d="M14 86 L50 22 L86 86Z" fill="#fff"/><path d="M50 22 L34 86 H44Z M50 22 L56 86 H66Z" fill="#e53935"/><path d="M50 22 V8" stroke="#795548" stroke-width="3"/><path d="M50 8 l12 4 l-12 4Z" fill="#fdd835"/>'),
 pgrass:svgw('<g stroke-width="6" fill="none" stroke-linecap="round">'+[18,30,42,54,66,78].map((x,i)=>`<path d="M${x} 90 q${i%2?-6:6} -30 ${i%2?4:-4} -${50+(i%3)*12}" stroke="${i%2?'#7cb342':'#558b2f'}"/>`).join('')+'</g>'),
 pclouds:svgw('<g fill="#fff"><circle cx="34" cy="56" r="18"/><circle cx="54" cy="46" r="22"/><circle cx="72" cy="58" r="16"/><rect x="20" y="56" width="66" height="18" rx="9"/></g>'),
 prainbow:svgw('<g fill="none" stroke-width="7">'+['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'].map((c,i)=>`<path d="M${10+i*7} 80 A${40-i*7} ${40-i*7} 0 0 1 ${90-i*7} 80" stroke="${c}"/>`).join('')+'</g>')
});
let MEADOW=null;
function applyTheme(t){
 const sc=$('#scene');if(!sc)return;
 if(!MEADOW)MEADOW={tree:$('#tree').innerHTML,gate:$('#gate').innerHTML,pond:$('#pond').innerHTML,
  sky:[...sc.querySelectorAll('#sky stop')].map(s=>s.getAttribute('stop-color')),hills:[$('#hill1').getAttribute('fill'),$('#hill2').getAttribute('fill')],sun:$('#sun').getAttribute('fill'),dots:$('#dots').getAttribute('fill'),bugs:1};
 const T=THEMES[t]||MEADOW;
 ['tree','gate','pond'].forEach(k=>{$('#'+k).innerHTML=T[k]});
 sc.querySelectorAll('#sky stop').forEach((s,i)=>s.setAttribute('stop-color',T.sky[i]));
 $('#hill1').setAttribute('fill',T.hills[0]);$('#hill2').setAttribute('fill',T.hills[1]);$('#sun').setAttribute('fill',T.sun);$('#dots').setAttribute('fill',T.dots);
 ['bfly1','bfly2'].forEach(id=>{const b=$('#'+id);if(b)b.style.display=T.bugs?'':'none'});
}
// icons for each world's way across the water
Object.assign(PIC,{
 pglider:svgw('<path d="M8 56 Q50 20 92 56 Q50 44 8 56Z" fill="#2ec4b6"/><path d="M50 40 V70" stroke="#0a6466" stroke-width="4"/><circle cx="50" cy="74" r="6" fill="#ffd257"/>'),
 plily:svgw('<rect x="4" y="50" width="92" height="40" rx="18" fill="#4fb3e8"/><g fill="#43a047"><path d="M26 70 a16 10 0 1 0 14 -6 L26 70Z"/><path d="M66 66 a16 10 0 1 0 14 -6 L66 66Z"/></g><circle cx="72" cy="60" r="5" fill="#f49ac1"/>'),
 pvine:svgw('<path d="M50 0 Q40 40 60 70" stroke="#2e7d32" stroke-width="7" fill="none"/><g fill="#43a047"><ellipse cx="44" cy="24" rx="8" ry="4"/><ellipse cx="54" cy="46" rx="8" ry="4"/></g><rect x="4" y="76" width="92" height="20" rx="8" fill="#2f8fc9"/>'),
 praft:svgw('<rect x="4" y="62" width="92" height="30" rx="12" fill="#2f8fc9"/><g fill="#8d6e63" stroke="#5d4037" stroke-width="2"><rect x="16" y="52" width="68" height="10" rx="5"/><rect x="16" y="62" width="68" height="10" rx="5"/></g>'),
 pride:svgw('<ellipse cx="50" cy="60" rx="36" ry="24" fill="#8fa6bf"/><circle cx="82" cy="46" r="16" fill="#8fa6bf"/><path d="M92 52 q8 18 -2 30" stroke="#8fa6bf" stroke-width="8" fill="none"/><circle cx="46" cy="30" r="10" fill="#ffd257"/><rect x="20" y="80" width="10" height="14" fill="#8fa6bf"/><rect x="62" y="80" width="10" height="14" fill="#8fa6bf"/>'),
 pbridge:svgw('<rect x="4" y="66" width="92" height="28" rx="10" fill="#2f8fc9"/><path d="M8 60 Q50 30 92 60" stroke="#8fa6bf" stroke-width="12" fill="none" stroke-linecap="round"/>'),
 pslide:svgw('<g fill="none" stroke-width="7">'+['#e53935','#fdd835','#1e88e5'].map((c,i)=>`<path d="M${14+i*7} 20 Q${30+i*7} 80 ${90} ${86-i*7}" stroke="${c}"/>`).join('')+'</g>'),
 pcloudhop:svgw('<g fill="#fff"><ellipse cx="22" cy="74" rx="18" ry="10"/><ellipse cx="54" cy="58" rx="18" ry="10"/><ellipse cx="84" cy="40" rx="14" ry="9"/></g><path d="M22 62 Q38 34 54 48" stroke="#fff59d" stroke-width="3" fill="none" stroke-dasharray="4 4"/>')
});
