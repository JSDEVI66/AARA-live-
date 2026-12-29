/* Aara Live (Dec 21, Pip v19, storyboard v2.2): new picture props and acts.
   carrot patch (real art), gate with blank plate + drawn shape + padlock that opens, paint pots + white feather that turns the mixed colour,
   glider (Aara hangs on the bars, Pip rides on top), lily-pad hops, real dance poses in order, full-tail start for the sneeze. */
(function(){
const SV='http://www.w3.org/2000/svg';
const slp=ms=>new Promise(r=>setTimeout(r,ms));
/* ---------- boards: gate (lock) and paint (mix) ---------- */
const _bf=boardFor;
boardFor=function(node){
 if(node.board==='lock'&&typeof V!=='undefined'&&V.shape&&SHAPES[V.shape]){
  return `<div id="gatebox" style="position:relative;height:96%;aspect-ratio:1000/646;perspective:2200px">
   <img class="gfull" src="art/props/gate.webp" alt="" style="position:absolute;inset:0;width:100%;height:100%">
   <div id="plate" style="position:absolute;left:30%;top:50%;width:40%;height:28%;display:flex;align-items:center;justify-content:center">
    <svg viewBox="0 0 100 100" style="height:150%;overflow:visible;filter:drop-shadow(0 3px 0 #fff) drop-shadow(0 0 3px #fff)">${SHAPES[V.shape].svg}</svg>
    <svg viewBox="0 0 60 70" style="position:absolute;top:-34%;left:50%;width:15%;transform:translateX(-50%)"><path d="M14 30 V20 Q14 4 30 4 Q46 4 46 20 V30" fill="none" stroke="#8d96a0" stroke-width="7"/><rect x="6" y="28" width="48" height="36" rx="8" fill="#ffca28" stroke="#b8860b" stroke-width="3"/><circle cx="30" cy="44" r="5" fill="#8a5a1a"/><rect x="28" y="46" width="4" height="10" fill="#8a5a1a"/></svg>
   </div></div>`}
 if(node.board==='mix'&&typeof V!=='undefined'&&V.mix){
  const pots=V.mix[2]==='orange'?'pots-red-yellow':'pots-blue-yellow';
  return `<div style="display:flex;align-items:center;justify-content:center;gap:3%;height:62%;width:100%"><img id="mixfeather" src="art/friends/feather-${V.msrc}.webp" alt="" style="height:100%"><img src="art/props/${pots}.webp" alt="" style="height:62%">${[sign('='),sign('?')].map(x=>x.replace('color:#fff','color:#1b1450').replace('text-shadow:0 4px 0 #0f8b8d','text-shadow:none')).join('')}</div>`}
 return _bf(node)};
/* ---------- helpers ---------- */
function ov(html,css){const d=document.createElement('div');d.className='ov21';d.style.cssText='position:absolute;z-index:6;pointer-events:none;'+css;d.innerHTML=html;$('#stage').appendChild(d);return d}
function box(el){const s=$('#stage').getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-s.left,y:r.top-s.top,w:r.width,h:r.height,sw:s.width,sh:s.height}}
const A={};
/* ---------- carrot patch (new art), purple feather ---------- */
A.patch=async function(){const d=ov('<img src="art/props/carrot-patch.webp" style="width:100%;display:block">','left:50%;bottom:6%;width:46%;transform:translateX(-10%)');d.id='patch21';
 d.animate([{opacity:0,transform:'translate(-10%,40px)'},{opacity:1,transform:'translate(-10%,0)'}],{duration:600,easing:'ease-out'});sfx('pop');await slp(700)};
A.patchoff=async function(){const d=document.getElementById('patch21');if(!d)return;d.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).onfinish=()=>d.remove()};
/* ---------- paint: the white feather turns the mixed colour ---------- */
A.paintfeather=async function(){const f=document.getElementById('mixfeather');if(!f||typeof V==='undefined')return;
 sfx('whoosh');const c=V.mix[2];window.__mixcol=c;window.__mixIdx=undefined;f.animate([{transform:'rotate(-6deg)'},{transform:'rotate(6deg)'},{transform:'rotate(-4deg)'},{transform:'rotate(0)'}],{duration:900});
 await slp(500);const row=f.parentElement,q=row&&row.lastElementChild;
 if(q&&q!==f){const g=document.createElement('img');g.src=`art/friends/feather-${c}.webp`;g.alt='';g.style.cssText='height:100%;display:block';q.replaceWith(g);f.removeAttribute('id');g.id='mixfeather';
  f.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'});g.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1.25)',opacity:1,offset:.6},{transform:'scale(1)',opacity:1}],{duration:700,easing:'ease-out'})}
 else f.src=`art/friends/feather-${c}.webp`;
 sfx('chime');await slp(600)};
/* ---------- gate: plate fades with a click, doors swing open ---------- */
A.gateopen=async function(){const b=document.getElementById('gatebox'),p=document.getElementById('plate');if(!b)return;
 sfx('pop');try{STAGE_ACTS.fpath&&STAGE_ACTS.fpath()}catch(e){}if(p)p.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'});await slp(600);
 const full=b.querySelector('.gfull');const mkH=(c,cp,o)=>{const i=document.createElement('img');i.src='art/props/gate.webp';i.alt='';i.className=c;i.style.cssText='position:absolute;inset:0;width:100%;height:100%;clip-path:'+cp+(o?';transform-origin:'+o:'');b.insertBefore(i,b.firstChild);return i};
 mkH('gpost gpl','inset(0 78% 0 0)');mkH('gpost gpr','inset(0 0 0 78%)');
 const l=mkH('gdoor gl','inset(0 50% 0 22%)','22% 50%'),r=mkH('gdoor gr','inset(0 22% 0 50%)','78% 50%');if(full)full.remove();
 {const gd=document.createElement('img');gd.src='art/scene/garden-v2.webp';gd.alt='';gd.id='gatepond';gd.style.cssText='position:absolute;left:22.5%;width:55%;top:16%;height:62%;object-fit:cover;object-position:50% 60%;border-radius:45% 45% 0 0 / 14% 14% 0 0;opacity:0';b.insertBefore(gd,b.firstChild);gd.animate([{opacity:0},{opacity:1}],{duration:900,delay:200,fill:'forwards'})}
 sfx('whoosh');l.animate([{transform:'rotateY(0)'},{transform:'rotateY(60deg)'}],{duration:1100,easing:'ease-in-out',fill:'forwards'});
 r.animate([{transform:'rotateY(0)'},{transform:'rotateY(-60deg)'}],{duration:1100,easing:'ease-in-out',fill:'forwards'});await slp(1300);
 await slp(300)};
/* ---------- glider: Aara hangs on the bars, Pip rides on top ---------- */
A.glideon=async function(){const a=$('#aara'),m=$('#mayil');if(!a||!m)return;
 const look=(typeof artG!=='undefined'&&artG)||'girl';
 const ab=box(a),mb=box(m),gw=ab.sw*.3;
 const d=ov(`<div style="position:relative;width:100%"><img src="art/props/glider.webp" style="width:100%;display:block"><img src="art/props/hold-${look}.webp" style="position:absolute;left:23%;top:80%;width:30%"></div>`,`left:${ab.x+ab.sw*.04}px;top:${ab.sh*.27}px;width:${gw}px`);
 d.id='glider21';a.style.visibility='hidden';
 d.animate([{opacity:0,transform:'translateY(-30px)'},{opacity:1,transform:'translateY(0)'}],{duration:500,fill:'forwards'});await slp(500);
 const gb=box(d);const tx=gb.x+gb.w*.46-(mb.x+mb.w/2),ty=gb.y-mb.h*.55-mb.y;
 m.animate([{translate:'0 0'},{translate:`${tx}px ${ty}px`}],{duration:600,easing:'ease-out',fill:'forwards'});await slp(650);
 const dist=ab.sw*.34,fl=[{translate:'0 0'},{translate:`${dist*.3}px -3%`,offset:.3},{translate:`${dist*.6}px 2%`,offset:.6},{translate:`${dist}px 0`}];
 const o={duration:5200,easing:'ease-in-out',fill:'forwards'};
 d.animate([{transform:'translate(0,0)'},{transform:`translate(${dist*.3}px,-3%)`,offset:.3},{transform:`translate(${dist*.6}px,2%)`,offset:.6},{transform:`translate(${dist}px,0)`}],o);
 m.animate(fl.map((k,i)=>({translate:`${tx+parseFloat(k.translate)}px ${ty}px`})),o);
 A._g={d,a,m,dist,tx,ty}};
A.glideoff=async function(){const g=A._g;if(!g)return;const{d,a,m}=g;
 d.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'});await slp(500);d.remove();
 a.style.visibility='';a.style.translate='';m.getAnimations().forEach(x=>x.cancel());m.style.translate='';A._g=null};
/* ---------- lily pads: both hop pad to pad ---------- */
A.lilyon=async function(){const a=$('#aara'),m=$('#mayil');if(!a||!m)return;const s=$('#stage').getBoundingClientRect();
 const pad=x=>`<svg viewBox="0 0 120 60" style="position:absolute;left:${x}%;bottom:15%;width:11%"><ellipse cx="60" cy="38" rx="52" ry="18" fill="#2e9d4b" stroke="#1b6b34" stroke-width="3"/><path d="M60 38 L104 28" stroke="#1b6b34" stroke-width="4"/><circle cx="40" cy="30" r="8" fill="#ff8fb3"/></svg>`;
 const d=ov(pad(34)+pad(48)+pad(62),'left:0;top:0;width:100%;height:100%');d.id='lily21';d.animate([{opacity:0},{opacity:1}],{duration:500,fill:'forwards'});await slp(600);
 const W=s.width*.12,hop=(el,k)=>el.animate([{translate:`${W*k}px 0`},{translate:`${W*(k+.5)}px -9%`,offset:.5},{translate:`${W*(k+1)}px 0`}],{duration:1000,easing:'ease-in-out',fill:'forwards'});
 A._l={d,a,m,W};for(let k=0;k<3;k++){hop(a,k);hop(m,k);sfx('pop');await slp(1100)}};
A.lilyoff=async function(){const l=A._l;if(!l)return;l.d.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'});await slp(500);l.d.remove();
 [l.a,l.m].forEach(e=>{e.getAnimations().forEach(x=>x.cancel());e.style.translate=''});A._l=null};
/* ---------- start with a full tail (sneeze blows it away) ---------- */
A.tailfull=async function(){if(typeof pipTail==='function')pipTail(true)};
A.pause=async function(){await slp(2600)};
A.pipflap=async function(){const el=$('#mayil');if(!el)return;const base=el.querySelector('image.fpose.on')||el.querySelector('image.fpose');if(!base)return;
 const mk=n=>{const im=document.createElementNS(SV,'image');['x','y','width','height'].forEach(k=>im.setAttribute(k,base.getAttribute(k)));im.setAttribute('href',`art/friends/pip-dance${n}.webp`);im.setAttribute('class','tframe');im.style.display='none';base.parentNode.appendChild(im);return im};
 const a=mk(2),b=mk(3);el.classList.add('tframes');let i=0;const t=setInterval(()=>{a.style.display=i%2?'none':'';b.style.display=i%2?'':'none';i++},260);sfx('whoosh');await slp(2400);clearInterval(t);a.remove();b.remove();el.classList.remove('tframes')};
Object.assign(STAGE_ACTS,A);
/* ---------- real dance poses, in order, while the dance runs ---------- */
(function(){let iv=null,st=[];const KEEP=window.__danceKeep=window.__danceKeep||{};
 const prel=u=>KEEP[u]||(KEEP[u]=(()=>{const i=new Image();i.src=u;return i.decode?i.decode().then(()=>i,()=>i):Promise.resolve(i)})());
 const preAll=()=>{['girl','boy'].forEach(g=>{for(let i=1;i<=6;i++){prel(`art/aara/${g}-dance${i}.webp`)}});for(let i=1;i<=6;i++)prel(`art/friends/pip-dance${i}.webp`)};setTimeout(preAll,1500);
 const urls=who=>{const g=(typeof artG!=='undefined'&&artG)||'girl';return Array.from({length:6},(_,i)=>who==='a'?`art/aara/${g}-dance${i+1}.webp`:`art/friends/pip-dance${i+1}.webp`)};
 function mk(sel,who){const el=$(sel);if(!el)return null;const base=el.querySelector('image.pose.on,image.fpose.on')||el.querySelector('image.pose,image.fpose');if(!base)return null;
  const ims=urls(who).map(u=>{const im=document.createElementNS(SV,'image');['x','y','width','height'].forEach(k=>im.setAttribute(k,base.getAttribute(k)));im.setAttribute('href',u);im.setAttribute('class','tframe');im.style.display='none';base.parentNode.appendChild(im);return im});
  return{el,ims}}
 let starting=false;async function start(){if(starting)return;starting=true;stop();st=[mk('#aara','a'),mk('#mayil','p')].filter(Boolean);const mine=st;const g=(typeof artG!=='undefined'&&artG)||'girl';try{await Promise.race([Promise.all([...urls('a'),...urls('p')].map(prel)),new Promise(r=>setTimeout(r,900))])}catch(e){}starting=false;if(st!==mine||!$('#stage').classList.contains('dancing'))return;st.forEach(s=>s.el.classList.add('tframes'));let i=0;const show=()=>{st.forEach(s=>s.ims.forEach((m,j)=>m.style.display=j===i%6?'':'none'));i++};show();iv=setInterval(show,1400)}
 function stop(){clearInterval(iv);iv=null;st.forEach(s=>{s.ims.forEach(m=>m.remove());s.el.classList.remove('tframes')});st=[]}
 new MutationObserver(()=>{const on=$('#stage').classList.contains('dancing');if(on&&!iv)start();else if(!on&&iv)stop()}).observe($('#stage'),{attributes:true,attributeFilter:['class']});
})();
})();
