/* Aara Live: sidekick friends (PLACEHOLDER art) and the items each one collects. Classic script: shares globals with the other files in js/. */
'use strict';
const RAINBOW=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa','#ec407a'];
const ITEM={
 feather:c=>`<use href="#fe" width="40" height="120" style="color:${c}"/>`,
 carrot:c=>`<g fill="#43a047"><path d="M20 32 Q8 8 12 2 Q22 14 20 32Z"/><path d="M20 32 Q32 6 36 10 Q26 18 20 32Z"/><path d="M20 32 Q18 0 22 0 Q26 16 20 32Z"/></g><path d="M7 36 Q20 26 33 36 L22 114 Q20 119 18 114Z" fill="${c}" stroke="#0003" stroke-width="2"/><g stroke="#0003" stroke-width="2.5" stroke-linecap="round"><path d="M12 52 h7"/><path d="M23 68 h6"/><path d="M15 86 h5"/></g>`,
 banana:c=>`<path d="M16 10 Q2 62 28 110 Q36 114 34 104 Q16 62 26 12Z" fill="${c}" stroke="#9c7a00" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 22 Q12 62 28 100" stroke="#fff6" stroke-width="3" fill="none"/><path d="M15 12 L18 2 L27 4 L26 12Z" fill="#6b4226"/>`,
 star:c=>`<path d="M20 40 L25.5 54 L40 54 L28.5 63 L33 78 L20 69 L7 78 L11.5 63 L0 54 L14.5 54Z" fill="${c}" stroke="#fff8" stroke-width="1.5" stroke-linejoin="round"/><circle cx="16" cy="56" r="2.5" fill="#fff" opacity=".7"/>`,
 badge:c=>`<circle cx="20" cy="60" r="18" fill="${c}" stroke="#fff" stroke-width="3"/><g fill="#fff"><ellipse cx="20" cy="66" rx="7" ry="6"/><circle cx="12" cy="56" r="3"/><circle cx="17" cy="52" r="3"/><circle cx="23" cy="52" r="3"/><circle cx="28" cy="56" r="3"/></g>`,
 gear:c=>`<g transform="translate(20 60)"><g fill="${c}" stroke="#37474f" stroke-width="1.5">${[0,45,90,135,180,225,270,315].map(a=>`<rect x="-4" y="-20" width="8" height="9" rx="1.5" transform="rotate(${a})"/>`).join('')}<circle r="14"/></g><circle r="5" fill="#eceff1" stroke="#37474f" stroke-width="1.5"/></g>`,
 balloon:c=>`<ellipse cx="20" cy="34" rx="18" ry="24" fill="${c}"/><path d="M16 58 L24 58 L20 64Z" fill="${c}"/><path d="M20 64 Q13 80 22 94 Q29 106 18 118" stroke="#555" stroke-width="1.6" fill="none"/><ellipse cx="13" cy="25" rx="4" ry="8" fill="#fff" opacity=".5"/>`
};
const SIDE={
 pip:{dance:"Dance like a peacock! Fan your fingers out wide like feathers, and wiggle your bottom like a peacock tail!",name:'Pip',kind:'peacock',item:'feather',items:'feathers',he:'he',his:'his',him:'him',meter:'fan',col:()=>'#2ec4b6',pitch:1,rate:1,
  svg:`<ellipse cx="112" cy="264" rx="46" ry="6" fill="#0005"/><g class="tail" id="tail"></g>
  <g stroke="#d9922a" stroke-width="6" stroke-linecap="round" fill="none"><path d="M102 214 L100 252"/><path d="M122 214 L124 252"/><path d="M100 252 L87 260 M100 252 L100 263 M100 252 L112 260"/><path d="M124 252 L112 260 M124 252 L124 263 M124 252 L137 260"/></g>
  <ellipse cx="112" cy="176" rx="44" ry="50" fill="url(#mb)" stroke="#0a2a66" stroke-width="2"/>
  <ellipse cx="112" cy="190" rx="26" ry="32" fill="#7cc4ff" opacity=".45"/>
  <g stroke="#0d47a1" stroke-width="2" fill="none" opacity=".5"><path d="M98 178 q7 6 14 0 q7 6 14 0"/><path d="M98 194 q7 6 14 0 q7 6 14 0"/></g>
  <path d="M95 150 Q92 112 102 90 L122 90 Q132 112 129 150Z" fill="url(#mb)" stroke="#0a2a66" stroke-width="2"/>
  <g id="mhead"><g stroke="#0d47a1" stroke-width="2.5"><path d="M106 48 L94 24"/><path d="M109 46 L103 19"/><path d="M112 46 L112 16"/><path d="M115 46 L121 19"/><path d="M118 48 L130 24"/></g>
  <g fill="#1de9b6" stroke="#0a6466" stroke-width="1"><ellipse cx="94" cy="22" rx="4" ry="5"/><ellipse cx="103" cy="17" rx="4" ry="5"/><ellipse cx="112" cy="14" rx="4" ry="5"/><ellipse cx="121" cy="17" rx="4" ry="5"/><ellipse cx="130" cy="22" rx="4" ry="5"/></g>
  <circle cx="112" cy="72" r="27" fill="url(#mb)" stroke="#0a2a66" stroke-width="2"/>
  <g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"><path d="M92 60 Q100 55 107 59"/><path d="M117 59 Q124 55 132 60"/></g>
  <g class="eyes"><ellipse cx="101" cy="70" rx="7.5" ry="8.5" fill="#fff" stroke="#0a2a66" stroke-width="1.5"/><ellipse cx="123" cy="70" rx="7.5" ry="8.5" fill="#fff" stroke="#0a2a66" stroke-width="1.5"/>
   <circle cx="102" cy="71" r="4.4" fill="#111"/><circle cx="122" cy="71" r="4.4" fill="#111"/><circle cx="103.5" cy="69" r="1.6" fill="#fff"/><circle cx="123.5" cy="69" r="1.6" fill="#fff"/></g>
  <path d="M105 80 L119 80 L112 93Z" fill="#f4a024" stroke="#8a5a1a" stroke-width="1.5" stroke-linejoin="round"/>
  <g fill="#ff7b9c" opacity=".55"><ellipse cx="93" cy="83" rx="5" ry="3"/><ellipse cx="131" cy="83" rx="5" ry="3"/></g></g>`},
 bunny:{dance:"Dance like a bunny! Hop, hop! Put your hands up like bunny ears and wiggle them!",name:'Bunny',kind:'rabbit',item:'carrot',items:'carrots',he:'she',his:'her',him:'her',meter:'pile',lie:72,col:()=>'#ff8a1f',pitch:1.15,rate:1,
  svg:`<ellipse cx="112" cy="264" rx="46" ry="6" fill="#0005"/><circle cx="152" cy="214" r="13" fill="#fff" stroke="#b9a89a" stroke-width="2"/>
  <g fill="#f4efe8" stroke="#8d7b6a" stroke-width="2"><ellipse cx="92" cy="254" rx="20" ry="9"/><ellipse cx="132" cy="254" rx="20" ry="9"/></g><g fill="#f8b4c4"><ellipse cx="92" cy="255" rx="7" ry="4"/><ellipse cx="132" cy="255" rx="7" ry="4"/></g>
  <ellipse cx="112" cy="196" rx="44" ry="54" fill="#f4efe8" stroke="#8d7b6a" stroke-width="2"/><ellipse cx="112" cy="206" rx="27" ry="36" fill="#fffdf9"/>
  <g fill="#f4efe8" stroke="#8d7b6a" stroke-width="2"><ellipse cx="80" cy="190" rx="10" ry="20" transform="rotate(20 80 190)"/><ellipse cx="144" cy="190" rx="10" ry="20" transform="rotate(-20 144 190)"/></g>
  <g id="mhead"><g fill="#f4efe8" stroke="#8d7b6a" stroke-width="2"><ellipse cx="94" cy="44" rx="13" ry="38" transform="rotate(-10 94 74)"/><ellipse cx="130" cy="44" rx="13" ry="38" transform="rotate(10 130 74)"/></g>
  <g fill="#f8b4c4"><ellipse cx="94" cy="46" rx="6" ry="28" transform="rotate(-10 94 74)"/><ellipse cx="130" cy="46" rx="6" ry="28" transform="rotate(10 130 74)"/></g>
  <ellipse cx="112" cy="104" rx="38" ry="34" fill="#f4efe8" stroke="#8d7b6a" stroke-width="2"/>
  <g class="eyes"><ellipse cx="98" cy="98" rx="7" ry="8.5" fill="#2b1d16"/><ellipse cx="126" cy="98" rx="7" ry="8.5" fill="#2b1d16"/><circle cx="100" cy="95" r="2.4" fill="#fff"/><circle cx="128" cy="95" r="2.4" fill="#fff"/></g>
  <path d="M106 111 L118 111 L112 118Z" fill="#ff7b9c"/><rect x="108" y="121" width="8" height="7" rx="1.5" fill="#fff" stroke="#8d7b6a" stroke-width="1"/>
  <path d="M112 118 Q107 125 101 121 M112 118 Q117 125 123 121" stroke="#8d5a4a" stroke-width="2" fill="none" stroke-linecap="round"/>
  <g stroke="#b9a89a" stroke-width="1.5"><path d="M92 113 L70 109 M92 117 L70 120 M132 113 L154 109 M132 117 L154 120"/></g>
  <g fill="#ff9fb4" opacity=".5"><ellipse cx="85" cy="112" rx="6" ry="4"/><ellipse cx="139" cy="112" rx="6" ry="4"/></g></g><g id="tail"></g>`},
 ziggy:{dance:"Dance like a monkey! Swing your arms and scratch your head!",name:'Ziggy',kind:'monkey',item:'banana',items:'bananas',he:'he',his:'his',him:'him',meter:'pile',lie:-30,col:()=>'#ffd600',pitch:1.1,rate:1.1,
  svg:`<ellipse cx="112" cy="264" rx="46" ry="6" fill="#0005"/><path d="M148 226 Q198 228 194 186 Q190 158 168 170" stroke="#8a5a34" stroke-width="10" fill="none" stroke-linecap="round"/>
  <g stroke="#8a5a34" stroke-width="16" stroke-linecap="round"><path d="M96 226 L92 250"/><path d="M128 226 L132 250"/></g><g fill="#f1c99b" stroke="#5c3a1e" stroke-width="2"><ellipse cx="88" cy="256" rx="15" ry="8"/><ellipse cx="136" cy="256" rx="15" ry="8"/></g>
  <ellipse cx="112" cy="190" rx="40" ry="46" fill="#8a5a34" stroke="#5c3a1e" stroke-width="2"/><ellipse cx="112" cy="198" rx="25" ry="32" fill="#f1c99b"/>
  <g stroke="#8a5a34" stroke-width="13" stroke-linecap="round" fill="none"><path d="M78 168 Q58 196 70 222"/><path d="M146 168 Q166 196 154 222"/></g><g fill="#f1c99b" stroke="#5c3a1e" stroke-width="1.5"><circle cx="70" cy="225" r="8"/><circle cx="154" cy="225" r="8"/></g>
  <g id="mhead"><g fill="#8a5a34" stroke="#5c3a1e" stroke-width="2"><circle cx="70" cy="96" r="17"/><circle cx="154" cy="96" r="17"/></g><g fill="#f1c99b"><circle cx="70" cy="96" r="10"/><circle cx="154" cy="96" r="10"/></g>
  <circle cx="112" cy="92" r="42" fill="#8a5a34" stroke="#5c3a1e" stroke-width="2"/><path d="M102 54 Q108 38 116 50 Q122 38 128 54" stroke="#5c3a1e" stroke-width="3" fill="#8a5a34"/>
  <path d="M112 74 Q122 62 134 70 Q148 82 140 104 Q134 126 112 128 Q90 126 84 104 Q76 82 90 70 Q102 62 112 74Z" fill="#f1c99b"/>
  <g class="eyes"><ellipse cx="100" cy="88" rx="7" ry="8.5" fill="#2b1408"/><ellipse cx="124" cy="88" rx="7" ry="8.5" fill="#2b1408"/><circle cx="102" cy="85" r="2.4" fill="#fff"/><circle cx="126" cy="85" r="2.4" fill="#fff"/></g>
  <g fill="#5c3a1e"><ellipse cx="108" cy="104" rx="2.2" ry="1.6"/><ellipse cx="116" cy="104" rx="2.2" ry="1.6"/></g><path d="M97 112 Q112 125 127 112" stroke="#5c3a1e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <g fill="#ff7b7b" opacity=".4"><ellipse cx="90" cy="108" rx="6" ry="4"/><ellipse cx="134" cy="108" rx="6" ry="4"/></g></g><g id="tail"></g>`},
 luna:{dance:"Dance like a unicorn! Gallop, twirl, and shake your hair like a unicorn mane!",name:'Luna',kind:'unicorn',item:'star',items:'stars',he:'she',his:'her',him:'her',meter:'float',nostring:1,col:i=>RAINBOW[i%RAINBOW.length],pitch:1.1,rate:.95,
  svg:`<ellipse cx="112" cy="264" rx="50" ry="6" fill="#0005"/><g id="tail"></g>
  <g fill="none" stroke-linecap="round" stroke-width="9"><path d="M150 196 Q186 196 184 232" stroke="#ff8fb8"/><path d="M152 204 Q180 210 176 240" stroke="#b39ddb"/><path d="M150 188 Q194 184 194 220" stroke="#80deea"/></g>
  <g fill="#fbf8ff" stroke="#8e7cc3" stroke-width="2"><rect x="80" y="212" width="22" height="44" rx="9"/><rect x="122" y="212" width="22" height="44" rx="9"/></g><g fill="#ff8fb8" stroke="#8e7cc3" stroke-width="2"><rect x="80" y="246" width="22" height="12" rx="4"/><rect x="122" y="246" width="22" height="12" rx="4"/></g>
  <ellipse cx="112" cy="190" rx="46" ry="42" fill="#fbf8ff" stroke="#8e7cc3" stroke-width="2"/><ellipse cx="112" cy="198" rx="26" ry="26" fill="#fff"/>
  <g id="mhead"><g fill="#fbf8ff" stroke="#8e7cc3" stroke-width="2"><path d="M80 66 L72 36 L96 56Z"/><path d="M144 66 L152 36 L128 56Z"/></g>
  <g fill="none" stroke-width="10" stroke-linecap="round"><path d="M80 62 Q62 96 70 140" stroke="#ff8fb8"/><path d="M144 62 Q162 96 154 140" stroke="#80deea"/><path d="M88 58 Q74 92 80 130" stroke="#b39ddb"/><path d="M136 58 Q150 92 144 130" stroke="#fff59d"/></g>
  <ellipse cx="112" cy="98" rx="36" ry="40" fill="#fbf8ff" stroke="#8e7cc3" stroke-width="2"/><ellipse cx="112" cy="124" rx="24" ry="16" fill="#ffe4f0" stroke="#8e7cc3" stroke-width="1.5"/>
  <path d="M104 62 L112 14 L120 62Z" fill="#ffd257" stroke="#c49000" stroke-width="2" stroke-linejoin="round"/><g stroke="#c49000" stroke-width="1.5"><path d="M106 50 L118 46 M108 38 L116 34"/></g>
  <path d="M96 60 Q112 48 128 60 Q120 70 112 64 Q104 70 96 60Z" fill="#ff8fb8"/>
  <g class="eyes"><ellipse cx="98" cy="96" rx="7" ry="8.5" fill="#2a1d4a"/><ellipse cx="126" cy="96" rx="7" ry="8.5" fill="#2a1d4a"/><circle cx="100" cy="93" r="2.4" fill="#fff"/><circle cx="128" cy="93" r="2.4" fill="#fff"/></g>
  <g stroke="#2a1d4a" stroke-width="2" stroke-linecap="round"><path d="M91 90 L87 87"/><path d="M133 90 L137 87"/></g>
  <g fill="#c48aa8"><ellipse cx="105" cy="122" rx="2.2" ry="1.6"/><ellipse cx="119" cy="122" rx="2.2" ry="1.6"/></g><path d="M104 131 Q112 137 120 131" stroke="#8e5a7a" stroke-width="2" fill="none" stroke-linecap="round"/>
  <g fill="#ff9fb4" opacity=".5"><ellipse cx="86" cy="112" rx="6" ry="4"/><ellipse cx="138" cy="112" rx="6" ry="4"/></g></g>`},
 jumbo:{dance:"Dance like an elephant! Big stomps! Now swing one arm like a trunk!",name:'Jumbo',kind:'elephant',item:'balloon',items:'balloons',he:'he',his:'his',him:'him',meter:'float',col:i=>RAINBOW[i%RAINBOW.length],pitch:.75,rate:.95,
  svg:`<ellipse cx="112" cy="264" rx="52" ry="6" fill="#0005"/><g id="tail"></g>
  <g fill="#8fa6bf" stroke="#4b5d73" stroke-width="2"><rect x="80" y="212" width="27" height="46" rx="10"/><rect x="117" y="212" width="27" height="46" rx="10"/></g><g fill="#eef3f8"><rect x="84" y="252" width="7" height="5" rx="2"/><rect x="95" y="252" width="7" height="5" rx="2"/><rect x="121" y="252" width="7" height="5" rx="2"/><rect x="132" y="252" width="7" height="5" rx="2"/></g>
  <ellipse cx="112" cy="188" rx="50" ry="44" fill="#8fa6bf" stroke="#4b5d73" stroke-width="2"/><ellipse cx="112" cy="196" rx="30" ry="30" fill="#a9bdd2"/>
  <g id="mhead"><g fill="#8fa6bf" stroke="#4b5d73" stroke-width="2"><path d="M80 72 Q28 50 34 106 Q42 142 86 124Z"/><path d="M144 72 Q196 50 190 106 Q182 142 138 124Z"/></g><g fill="#f4b6c8" opacity=".8"><path d="M78 82 Q44 70 46 106 Q50 128 80 116Z"/><path d="M146 82 Q180 70 178 106 Q174 128 144 116Z"/></g>
  <ellipse cx="112" cy="96" rx="40" ry="38" fill="#8fa6bf" stroke="#4b5d73" stroke-width="2"/><path d="M104 60 Q112 46 120 60" stroke="#4b5d73" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g class="eyes"><ellipse cx="97" cy="90" rx="7" ry="8.5" fill="#1c2633"/><ellipse cx="127" cy="90" rx="7" ry="8.5" fill="#1c2633"/><circle cx="99" cy="87" r="2.4" fill="#fff"/><circle cx="129" cy="87" r="2.4" fill="#fff"/></g>
  <path d="M90 116 Q95 123 101 119" stroke="#4b5d73" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M134 116 Q129 123 123 119" stroke="#4b5d73" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M102 108 Q97 150 106 166 Q112 178 124 172 Q131 167 126 161 Q116 160 116 150 Q118 130 122 108Z" fill="#8fa6bf" stroke="#4b5d73" stroke-width="2"/><g stroke="#4b5d73" stroke-width="1.5" opacity=".55"><path d="M104 128 h14 M104 140 h13 M105 152 h11"/></g>
  <g fill="#ff9fb4" opacity=".45"><ellipse cx="86" cy="106" rx="6" ry="4"/><ellipse cx="138" cy="106" rx="6" ry="4"/></g></g>`},
 rusty:{dance:"Dance like a happy puppy! Wiggle your bottom like a wagging tail, spin around, and give a happy woof!",name:'Rusty',kind:'puppy',item:'badge',items:'badges',he:'he',his:'his',him:'him',meter:'float',nostring:1,col:()=>'#f9a825',pitch:.95,rate:1.05,
  svg:`<ellipse cx="112" cy="264" rx="46" ry="6" fill="#0005"/><g id="tail"></g><ellipse cx="112" cy="190" rx="44" ry="50" fill="#c8874a"/><g id="mhead"><circle cx="112" cy="96" r="40" fill="#c8874a"/><g class="eyes"><circle cx="98" cy="92" r="7" fill="#222"/><circle cx="126" cy="92" r="7" fill="#222"/></g></g>`},
 tukku:{dance:"Dance like a robot! Stiff arms, beep boop, then spin like a wheel!",name:'Tukku',kind:'robot',item:'gear',items:'gears',he:'he',his:'his',him:'him',meter:'float',nostring:1,col:i=>['#ffb300','#90a4ae','#29b6f6'][i%3],pitch:1.25,rate:1,
  svg:`<ellipse cx="112" cy="264" rx="46" ry="6" fill="#0005"/><g id="tail"></g><ellipse cx="112" cy="190" rx="44" ry="50" fill="#90a4ae"/><g id="mhead"><circle cx="112" cy="96" r="40" fill="#90a4ae"/><g class="eyes"><circle cx="98" cy="92" r="7" fill="#222"/><circle cx="126" cy="92" r="7" fill="#222"/></g></g>`}
};
let SK=SIDE.pip,GOAL=10;
const FEATHER_IMGS=['green','purple','orange','red','blue','pink','yellow'];
const featherImg=hx=>{let n='green';try{n=Object.keys(COLS).find(k=>COLS[k].hex===hx)||'green'}catch(e){}if(!FEATHER_IMGS.includes(n))n='green';return `<svg viewBox="0 0 40 120" aria-hidden="true"><image href="art/friends/feather-${n}.webp" x="0" y="0" width="40" height="120" preserveAspectRatio="xMidYMid meet"/></svg>`};
const itemSVG=(c,i=0)=>SK.item==='feather'?featherImg(c||SK.col(i)):svgw(ITEM[SK.item](c||SK.col(i)),'0 0 40 120');
const itemOf=i=>ITEM[SK.item](SK.col(i));
function sideSVG(k){return `<svg viewBox="0 0 220 272" aria-hidden="true">${SIDE[k].svg.replace(/ id="\w+"/g,"")}</svg>`}
function useSide(k){SK=SIDE[k]||SIDE.pip;const m=$('#mayil');if(m)m.innerHTML=SK.svg}
/* The meter shows what the friend has collected: Pip's tail fan, a pile at the friend's feet, or a bunch of balloons. */
function tail(n){const g=$("#mayil #tail");if(!g)return;
 if(SK.meter==='fan'){g.innerHTML=Array.from({length:n},(_,i)=>{const a=-70+i*(140/9);return `<image href="art/friends/feather-green.webp" x="-20" y="-120" width="40" height="120" transform="translate(112 178) rotate(${n>1?a:0}) scale(1.05)"/>`}).join('');return}
 if(SK.meter==='float'){const span=Math.max(GOAL,2)-1;g.innerHTML=Array.from({length:n},(_,i)=>{const a=(-62+i*(124/span))*Math.PI/180,r=i%2?92:118,x=112+r*Math.sin(a),y=168-r*1.15*Math.cos(a);
  return `<g>${SK.nostring?'':`<path d="M${x} ${y+16} Q${(x+124)/2} ${y+60} 124 172" stroke="#666" stroke-width="1.4" fill="none"/>`}<g transform="translate(${x} ${y}) scale(.55) translate(-20 -30)">${itemOf(i)}</g></g>`}).join('');return}
 g.innerHTML=Array.from({length:n},(_,i)=>{const x=34+(i%7)*26+(Math.floor(i/7)%2)*12,y=258-Math.floor(i/7)*15;
  return `<g transform="translate(${x} ${y}) rotate(${SK.lie+(i%3-1)*10}) scale(.32) translate(-20 -60)">${itemOf(i)}</g>`}).join('')}
