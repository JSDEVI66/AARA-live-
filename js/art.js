/* Aara Live: PLACEHOLDER character and prop art (SVG). Replace with real art. Classic script: shares globals with the other files in js/. */
'use strict';
/* ---------- placeholder art (PLACEHOLDER: replace with real Aara art) ---------- */
function aaraSVG(g){
 const G=g==='girl',sk='url(#sk)',ol='#3b1d0e';
 const back=G?`<ellipse cx="100" cy="98" rx="58" ry="56" fill="#1a0f0a"/>
  <path d="M50 108 Q40 150 48 196" stroke="#1a0f0a" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M150 108 Q160 150 152 196" stroke="#1a0f0a" stroke-width="16" fill="none" stroke-linecap="round"/>
  <g fill="#ffb627"><path d="M40 196 l8 -6 l8 6 l-8 12z"/><path d="M144 196 l8 -6 l8 6 l-8 12z"/></g>
  <g transform="translate(146 66)"><g fill="#ff6fa3">${[0,72,144,216,288].map(a=>`<circle cx="${9*Math.cos(a*Math.PI/180)}" cy="${9*Math.sin(a*Math.PI/180)}" r="7"/>`).join('')}</g><circle r="5" fill="#ffd257"/></g>`
  :`<ellipse cx="100" cy="94" rx="53" ry="51" fill="#1a0f0a"/>`;
 const fringe=G?'<path d="M50 100 Q54 46 100 44 Q146 46 150 100 Q140 72 120 66 Q106 82 88 70 Q66 74 50 100Z" fill="#241510"/><path d="M70 60 Q90 50 112 54" stroke="#4a3328" stroke-width="3" fill="none" stroke-linecap="round"/>'
  :'<path d="M48 102 Q46 44 100 40 Q154 44 152 102 Q144 74 128 68 L122 82 L111 66 L99 82 L88 66 L80 80 Q62 78 48 102Z" fill="#241510"/><path d="M72 56 Q92 46 116 50" stroke="#4a3328" stroke-width="3" fill="none" stroke-linecap="round"/>';
 const body=G?`<path d="M66 194 Q100 206 134 194 L154 268 Q100 284 46 268Z" fill="url(#tl)" stroke="${ol}" stroke-width="2"/>
  <path d="M48 262 Q100 278 152 262" stroke="#ffb627" stroke-width="9" fill="none"/><path d="M47 270 Q100 286 153 270" stroke="#d81b60" stroke-width="3" fill="none"/>
  <g stroke="#0a6466" stroke-width="2.5" fill="none"><path d="M84 204 L76 258"/><path d="M100 206 L100 262"/><path d="M116 204 L124 258"/></g>
  <path d="M70 160 Q100 150 130 160 L134 198 Q100 208 66 198Z" fill="url(#gd)" stroke="${ol}" stroke-width="2"/><path d="M88 156 Q100 168 112 156" stroke="#d81b60" stroke-width="3" fill="none"/>`
  :`<path d="M68 222 L132 222 L136 266 L104 266 L100 246 L96 266 L64 266Z" fill="url(#tl)" stroke="${ol}" stroke-width="2"/>
  <path d="M66 160 Q100 150 134 160 L136 228 Q100 234 64 228Z" fill="url(#gd)" stroke="${ol}" stroke-width="2"/>
  <path d="M88 156 Q100 168 112 156" stroke="#c97c00" stroke-width="4" fill="none"/><circle cx="100" cy="192" r="15" fill="#fff8ec" stroke="#c97c00" stroke-width="2"/><path d="M100 181 L103 189 L111 189 L105 194 L107 202 L100 197 L93 202 L95 194 L89 189 L97 189Z" fill="#ffb627"/>`;
 const legs=G?`<g stroke="#8d5524" stroke-width="13" stroke-linecap="round"><line x1="84" y1="272" x2="82" y2="306"/><line x1="116" y1="272" x2="118" y2="306"/></g>`
  :`<g stroke="#8d5524" stroke-width="13" stroke-linecap="round"><line x1="84" y1="266" x2="82" y2="306"/><line x1="116" y1="266" x2="118" y2="306"/></g>`;
 const arm=(x1,x2,id)=>`<g id="${id?'arm':'armL'}"><path d="M${x1} 170 Q${x1+(x2-x1)*.2} 200 ${x2} 226" stroke="${sk}" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="${x2}" cy="230" r="9.5" fill="#a0632e" stroke="${ol}" stroke-width="1.5"/></g>`;
 const sleeves=G?`<g fill="url(#gd)" stroke="${ol}" stroke-width="2"><circle cx="68" cy="168" r="14"/><circle cx="132" cy="168" r="14"/></g>`
  :`<g fill="url(#gd)" stroke="${ol}" stroke-width="2"><path d="M60 162 L72 160 L70 196 L56 196Z"/><path d="M140 162 L128 160 L130 196 L144 196Z"/></g>`;
 return `<g id="halo"><circle cx="100" cy="90" r="92" fill="url(#hg)"/><ellipse cx="100" cy="90" rx="78" ry="78" fill="none" stroke="#ffe27a" stroke-width="5"/></g>
 <ellipse cx="100" cy="316" rx="52" ry="6" fill="#0005"/>${back}${legs}
 <g fill="#7a3b12" stroke="${ol}" stroke-width="1.5"><ellipse cx="76" cy="312" rx="16" ry="8"/><ellipse cx="124" cy="312" rx="16" ry="8"/></g><g fill="#ffb627"><circle cx="78" cy="307" r="3"/><circle cx="122" cy="307" r="3"/></g>
 ${arm(66,52)}${arm(134,148,1)}${body}${sleeves}
 <rect x="91" y="138" width="18" height="22" fill="#8d5524"/>
 <g id="head"><circle cx="52" cy="106" r="9" fill="#a0632e" stroke="${ol}" stroke-width="1.5"/><circle cx="148" cy="106" r="9" fill="#a0632e" stroke="${ol}" stroke-width="1.5"/>
 <circle cx="100" cy="100" r="48" fill="${sk}" stroke="${ol}" stroke-width="2"/>${fringe}
 
 <g stroke="#241510" stroke-width="3" stroke-linecap="round" fill="none"><path d="M74 88 Q82 83 90 87"/><path d="M110 87 Q118 83 126 88"/></g>
 <g class="eyes"><ellipse cx="82" cy="104" rx="8" ry="10" fill="#2b1408"/><ellipse cx="118" cy="104" rx="8" ry="10" fill="#2b1408"/>
 <g fill="#fff"><circle cx="85" cy="100" r="3.2"/><circle cx="121" cy="100" r="3.2"/><circle cx="79" cy="108" r="1.6"/><circle cx="115" cy="108" r="1.6"/></g></g>
 ${G?'<g stroke="#2b1408" stroke-width="2" stroke-linecap="round"><path d="M74 98 L70 95"/><path d="M126 98 L130 95"/></g>':''}
 <path d="M97 113 Q100 117 103 113" stroke="#6b3410" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 <path id="mouth" d="M88 122 Q100 138 112 122 Q100 126 88 122Z" fill="#7a1f1f" stroke="#5a1f0f" stroke-width="2" stroke-linejoin="round"/><ellipse cx="100" cy="129" rx="5" ry="2.5" fill="#ff8a80"/>
 <g fill="#ff7b7b" opacity=".45"><ellipse cx="70" cy="118" rx="8" ry="5"/><ellipse cx="130" cy="118" rx="8" ry="5"/></g></g>`;
}
const svgw=(inner,vb='0 0 100 100')=>`<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const feather=c=>svgw(`<use href="#fe" width="40" height="120" style="color:${c}"/>`,'0 0 40 120');
const dots=n=>svgw(Array.from({length:n},(_,i)=>`<circle cx="${18+(i%4)*21}" cy="${30+Math.floor(i/4)*36}" r="8" fill="#1b1450"/>`).join(''));
const PIC={
 yes:svgw('<path d="M30 55 L45 70 L72 35" stroke="#0f8b8d" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
 n2:dots(2),n3:dots(3),n4:dots(4),n5:dots(5),n6:dots(6),n7:dots(7),n8:dots(8),
 cblue:svgw('<circle cx="50" cy="50" r="40" fill="#1e63d6"/>'),cred:svgw('<circle cx="50" cy="50" r="40" fill="#e53935"/>'),cyellow:svgw('<circle cx="50" cy="50" r="40" fill="#ffd600"/>'),cgreen:svgw('<circle cx="50" cy="50" r="40" fill="#43a047"/>'),sstar:svgw('<path d="M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38Z" fill="#ffca28"/>'),
 scircle:svgw('<circle cx="50" cy="50" r="38" fill="#ff7043"/>'),ssquare:svgw('<rect x="14" y="14" width="72" height="72" fill="#7e57c2"/>'),striangle:svgw('<path d="M50 10 L90 88 H10Z" fill="#26a69a"/>'),
 pmango:svgw('<path d="M50 20 C80 20 90 60 70 82 C50 98 18 84 20 56 C22 34 34 20 50 20Z" fill="#ffb300"/><path d="M50 22 Q62 6 76 12 Q64 24 50 22Z" fill="#43a047"/>'),
 pball:svgw('<circle cx="50" cy="50" r="38" fill="#e53935"/><path d="M14 44 Q50 64 86 44" stroke="#fff" stroke-width="8" fill="none"/>'),
 pfish:svgw('<path d="M14 50 Q40 20 70 50 Q40 80 14 50Z" fill="#ff8f00"/><path d="M66 50 L92 30 L88 50 L92 70Z" fill="#ff6f00"/><circle cx="30" cy="46" r="4" fill="#111"/>'),ptree:svgw('<rect x="44" y="52" width="12" height="38" fill="#6b4226"/><circle cx="50" cy="38" r="28" fill="#2e7d4f"/><circle cx="40" cy="30" r="10" fill="#43a865"/>'),pbush:svgw('<g fill="#2f8f4e"><circle cx="30" cy="62" r="20"/><circle cx="50" cy="50" r="24"/><circle cx="70" cy="62" r="20"/><rect x="14" y="60" width="72" height="22" rx="10"/></g><g fill="#ff6fa3"><circle cx="34" cy="52" r="6"/><circle cx="56" cy="40" r="6"/><circle cx="68" cy="62" r="6"/><circle cx="44" cy="68" r="6"/></g>'),pstones:svgw('<rect x="4" y="40" width="92" height="40" rx="18" fill="#4fb3e8"/><g fill="#9e9e9e" stroke="#616161" stroke-width="2"><ellipse cx="22" cy="60" rx="12" ry="7"/><ellipse cx="50" cy="56" rx="12" ry="7"/><ellipse cx="78" cy="62" rx="12" ry="7"/></g>'),pboat:svgw('<rect x="4" y="58" width="92" height="28" rx="12" fill="#4fb3e8"/><path d="M14 56 H86 L74 74 H26Z" fill="#c0392b"/><path d="M50 20 V56" stroke="#6b4226" stroke-width="4"/><path d="M52 22 L78 50 H52Z" fill="#fff8ec"/>'),ppizza:svgw('<path d="M50 92 L14 22 Q50 4 86 22Z" fill="#ffca28" stroke="#c77800" stroke-width="3"/><path d="M14 22 Q50 4 86 22 L82 30 Q50 14 18 30Z" fill="#d9822b"/><g fill="#e53935"><circle cx="42" cy="38" r="7"/><circle cx="60" cy="44" r="6"/><circle cx="48" cy="62" r="6"/></g>'),psun:svgw('<circle cx="50" cy="50" r="24" fill="#ffca28"/><g stroke="#ffca28" stroke-width="7" stroke-linecap="round">'+[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${50+34*Math.cos(r)}" y1="${50+34*Math.sin(r)}" x2="${50+44*Math.cos(r)}" y2="${50+44*Math.sin(r)}"/>`}).join('')+'</g>')
};
const BOARD={
 f5:Array(5).fill(feather('#2ec4b6')).join(''),
 f10:Array.from({length:10},(_,i)=>`<span data-n="${i}" style="height:42%;display:contents">${feather('#2ec4b6')}</span>`).join(''),
 fblue:`<div class="big" style="height:90%">${feather('#1e63d6').replace('<svg','<svg style="height:100%"')}</div>`,
 lock:`<div style="height:90%;aspect-ratio:1">${svgw('<rect x="10" y="30" width="80" height="64" rx="10" fill="#c98a2b"/><path d="M30 30 V18 Q50 0 70 18 V30" stroke="#8a5a1a" stroke-width="8" fill="none"/><circle cx="50" cy="62" r="20" fill="#ff7043"/>').replace('<svg','<svg style="height:100%"')}</div>`,
 M:`<div style="font-size:min(22vw,40vh);font-weight:800;color:#fff;line-height:1;text-shadow:0 6px 0 #0f8b8d">M</div>`
};
function tail(n){$('#tail').innerHTML=Array.from({length:n},(_,i)=>{const a=-70+i*(140/9);return `<use href="#fe" x="-20" y="-120" width="40" height="120" transform="translate(112 178) rotate(${n>1?a:0}) scale(1.05)" style="color:#2ec4b6"/>`}).join('')}

