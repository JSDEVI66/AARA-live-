/* Aara Live (Dec 22): storybook shots. Close-up CUTS instead of props over the characters.
   - cam <sq>: instant camera close-up on part of the meadow (characters outside the shot stay out). camoff cuts back.
   - shotpatch / shotgate: insert shot = soft scrim, characters hidden, the prop big in the middle. shotoff cuts back.
   - lily pads: three CUTS (no sliding hops). */
(()=>{
const slp=ms=>new Promise(r=>setTimeout(r,ms));
const Q=s=>document.querySelector(s);
const CAMS={sq:{o:'50% 25%',z:2}};
const camEls=()=>['#scene','#aara','#mayil','#board','.ov21'].flatMap(s=>Array.from(document.querySelectorAll(s)));
const A={};
A.cam=async function(k){const c=CAMS[k||'sq'];if(!c)return;{const sc=Q('#scene');if(sc)sc.style.filter='none'}document.querySelectorAll('#squirrel image').forEach(i=>{i.style.filter='none'});hideChars(true);camEls().forEach(e=>{e.style.transformOrigin=c.o;e.dataset.t22=e.style.transform||'';e.style.transform=(e.style.transform||'')+` scale(${c.z})`});await slp(250)};
A.camoff=async function(){{const sc=Q('#scene');if(sc)sc.style.filter=''}hideChars(false);camEls().forEach(e=>{if(e.dataset.t22!==undefined){e.style.transform=e.dataset.t22;delete e.dataset.t22}});await slp(150)};
function hideChars(on){['#aara','#mayil'].forEach(s=>{const e=Q(s);if(e)e.style.visibility=on?'hidden':''});const st=Q('#stage');if(st)st.classList.toggle('nochars22',!!on)}
function capTop(on){const c=Q('#cap');if(c)c.style.zIndex=on?'9':''}
function scrim(){capTop(true);const d=document.createElement('div');d.id='scrim22';d.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:3;background:rgba(255,255,255,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)';Q('#stage').appendChild(d);d.animate([{opacity:0},{opacity:1}],{duration:200,fill:'forwards'})}
A.shotpatch=async function(){hideChars(true);capTop(true);const d=document.createElement('div');d.id='patch22';d.className='ov21';d.style.cssText='position:absolute;z-index:6;left:50%;bottom:9%;width:56%;transform:translateX(-50%);pointer-events:none';d.innerHTML='<img src="art/props/carrot-patch.webp" style="width:100%;display:block;filter:drop-shadow(0 8px 10px #0005)">';Q('#stage').appendChild(d);d.animate([{opacity:0,transform:'translateX(-50%) translate(40%,12%) scale(.25)'},{opacity:1,transform:'translateX(-50%) translate(0,0) scale(1)'}],{duration:800,easing:'ease-out',fill:'forwards'});if(typeof sfx==='function')sfx('pop');await slp(900)};
A.shotgate=async function(){hideChars(true);capTop(true);{const mb=document.getElementById('meadowbg');if(mb){mb.setAttribute('href','art/scene/meadow-soft.webp');const iv2=setInterval(()=>{if(!document.getElementById('gatebox')){mb.setAttribute('href','art/scene/meadow-v2.webp');clearInterval(iv2)}},400)}}const g0=document.getElementById('gate');if(g0){g0.style.display='none';const iv=setInterval(()=>{if(!document.getElementById('gatebox')){g0.style.display='';clearInterval(iv)}},400)}const b=Q('#board');if(b){b.style.top='auto';b.style.bottom='34%';b.style.height='56%';b.style.width='62%';b.style.zIndex=7}await slp(300);try{A.fence()}catch(e){}};
A.shotoff=async function(){capTop(false);['#scrim22','#patch22'].forEach(s=>{const e=Q(s);if(e)e.remove()});const b=Q('#board');if(b&&Q('#gatebox')){b.style.zIndex='1'}else if(b){b.style.top='';b.style.bottom='';b.style.height='';b.style.width='';b.style.zIndex=''}hideChars(false);await slp(250)};
/* lily pads as three cuts */
try{XMOVE.lily='xnone'}catch(e){}
const LX=[.28,.37,.46,.55,.64];
A.lilyon=async function(){const s=Q('#stage').getBoundingClientRect();
 ['#padA','#padB'].forEach(q=>{const e=Q(q);if(e)e.style.display='none'});Q('#stage').classList.add('nopad22');
 const Y=[.76,.69,.62],S=[.9,.8,.72],padW0=s.width*.1;
 const pad=(x,y,k)=>{const w=padW0*S[k]*.9,h=w*.62;return `<svg viewBox="0 0 120 74" style="position:absolute;left:${x-w/2}px;top:${y-h*.62}px;width:${w}px;height:${h}px;overflow:visible"><ellipse cx="60" cy="46" rx="56" ry="24" fill="#10502c" opacity=".28"/><path d="M60 40 L96 22 A54 27 0 1 1 60 13 Z" fill="none"/><path d="M60 38 L104 30 A50 25 0 1 1 60 12 Z" transform="translate(0 4)" fill="#3f9a4e"/><ellipse cx="60" cy="38" rx="52" ry="25" fill="#58b565" stroke="#2f8444" stroke-width="2.5"/><path d="M60 38 L108 26 L108 38 Z" fill="#7bc3d8" opacity=".95"/><path d="M60 38 L30 24 M60 38 L24 40 M60 38 L38 54 M60 38 L72 56" stroke="#3a9250" stroke-width="2" fill="none" opacity=".8"/>${k%2==0?'<circle cx="38" cy="32" r="8" fill="#f6a6c4"/><circle cx="38" cy="32" r="3.5" fill="#ffe08a"/>':''}</svg>`};
 const d=document.createElement('div');d.id='lily22';d.className='ov21';d.style.cssText='position:absolute;z-index:1;left:0;top:0;width:100%;height:100%;pointer-events:none';
 d.innerHTML=Y.map((y,k)=>pad(s.width*.44,y*s.height,k)+pad(s.width*.56,y*s.height,k)).join('');Q('#stage').appendChild(d);d.animate([{opacity:0},{opacity:1}],{duration:400,fill:'forwards'});A._l={d};await slp(500)};
A.lilyhop=async function(){const a=Q('#aara'),m=Q('#mayil');if(!a||!m)return;const st=Q('#stage'),s=st.getBoundingClientRect(),W=s.width,H=s.height;
 st.classList.add('nopad22');[a,m].forEach(e=>{e.getAnimations().forEach(x=>x.cancel());e.style.translate='';e.style.scale='';e.style.transformOrigin='50% 100%'});
 const feet=e=>{const r=e.getBoundingClientRect();return{x:r.left-s.left+r.width/2,y:r.bottom-s.top}};
 const f0={a:feet(a),m:feet(m)};A._f0=f0;
 poseOn('#aara',`art/aara/${G()}-turn4.webp`);poseOn('#mayil','art/friends/pip-turn4-nt.webp');
 const Y=[.76,.69,.62,.565,.5],S=[.9,.8,.72,.66,.62],XA=[.44,.445,.45,.455,.43],XM=[.56,.555,.55,.545,.57];
 const tr=(who,k)=>{const f=f0[who],x=(who==='a'?XA:XM)[k]*W,y=Y[k]*H;return{t:`${x-f.x}px ${y-f.y}px`,s:S[k]}};
 let pa={t:'0px 0px',s:1},pm={t:'0px 0px',s:1};
 for(const k of [0,1,2,4]){const na=tr('a',k),nm=tr('m',k),dur=k==4?1350:1050,hh=k==4?.17:.07;
  const hop=(e,p,n)=>{const [px,py]=p.t.split(' ').map(parseFloat),[nx,ny]=n.t.split(' ').map(parseFloat);return e.animate([{translate:p.t,scale:p.s},{translate:`${(px+nx)/2}px ${(py+ny)/2-H*hh}px`,scale:(p.s+n.s)/2*1.04,offset:.5},{translate:n.t,scale:n.s}],{duration:dur,easing:'ease-in-out',fill:'forwards'})};
  hop(a,pa,na);hop(m,pm,nm);if(typeof sfx==='function')sfx('pop');await slp(dur+80);pa=na;pm=nm}
 poseOff('#aara');poseOff('#mayil'); a.style.translate=pa.t;a.style.scale=pa.s;m.style.translate=pm.t;m.style.scale=pm.s;a.getAnimations().forEach(x=>x.cancel());m.getAnimations().forEach(x=>x.cancel());
 A._back={a,m}};
A.lilyoff=async function(){const l=A._l;if(l)l.d.remove();const hh=Q('#hold22');if(hh)hh.remove();['#aara','#mayil'].forEach(q=>{const e=Q(q);if(e)e.style.visibility=''});['#padA','#padB'].forEach(q=>{const e=Q(q);if(e)e.style.display=''});A._l=null;A.placeback();await A.zoomback()};

/* ---------- whole-pose pictures (one picture per pose, no pasted arms) ---------- */
const SVN='http://www.w3.org/2000/svg';
function poseOn(sel,url){poseOff(sel);const el=Q(sel);if(!el)return null;const base=el.querySelector('image.pose.on,image.fpose.on')||el.querySelector('image.pose,image.fpose');if(!base)return null;
 const im=document.createElementNS(SVN,'image');['x','y','width','height'].forEach(k=>im.setAttribute(k,base.getAttribute(k)));im.setAttribute('href',url);im.setAttribute('class','tframe p22');base.parentNode.appendChild(im);el.classList.add('tframes');return im}
function poseOff(sel){const el=Q(sel);if(!el)return;el.querySelectorAll('image.p22').forEach(i=>i.remove());if(!el.querySelector('image.tframe'))el.classList.remove('tframes')}
window.__poseOn=poseOn;window.__poseOff=poseOff;
const G=()=>((typeof artG!=='undefined'&&artG)||'girl');
['pip-sneeze-a','pip-sneeze-b'].forEach(n=>{const i=new Image();i.src='art/friends/'+n+'.webp'});
['girl','boy'].forEach(g=>{const i=new Image();i.src=`art/props/holdhands-${g}.webp`});
['girl','boy'].forEach(g=>['ten','gift'].forEach(n=>{const i=new Image();i.src=`art/aara/${g}-${n}.webp`}));
A.sneezea=async function(){poseOn('#mayil','art/friends/pip-sneeze-a.webp')};
const sneeze0=STAGE_ACTS.sneeze;
const tailon0=STAGE_ACTS.tailon;
A.tailon=async function(){await tailon0.apply(this,arguments);const g=Q('#mayil #tail');if(g)g.style.display='none'};
A.sneeze=async function(){{const g=Q('#mayil #tail');if(g)g.style.display=''}const p=sneeze0.apply(this,arguments);await slp(480);poseOn('#mayil','art/friends/pip-sneeze-b.webp');await slp(700)};
A.sneezeoff=async function(){poseOff('#mayil')};
A.tenon=async function(){poseOn('#aara',`art/aara/${G()}-ten.webp`);await slp(200)};
A.tenoff=async function(){poseOff('#aara')};
A.gifton=async function(){const h=Q('#aara #hfeather');if(h)h.remove();poseOn('#aara',`art/aara/${G()}-gift.webp`);if(typeof sfx==='function')sfx('pop');await slp(300)};
A.giftpip=async function(){const a=Q('#aara'),m=Q('#mayil');if(!a||!m)return;const st=Q('#stage').getBoundingClientRect(),ar=a.getBoundingClientRect(),pr=m.getBoundingClientRect();
 const x0=ar.left-st.left+ar.width*.8,y0=ar.top-st.top+ar.height*.3,x1=pr.left-st.left+pr.width*.5,y1=pr.top-st.top+pr.height*.82;
 const d=document.createElement('div');d.className='ov21';d.style.cssText='position:absolute;z-index:8;left:0;top:0;width:44px;height:70px;pointer-events:none';d.innerHTML='<svg viewBox="-24 -74 48 80" width="100%" height="100%">'+(typeof FEATHER_SVG==='function'?FEATHER_SVG(64):'')+'</svg>';Q('#stage').appendChild(d);
 await new Promise(r=>{d.animate([{transform:`translate(${x0}px,${y0}px) rotate(20deg)`},{transform:`translate(${(x0+x1)/2}px,${Math.max(y0,y1)+30}px) rotate(-15deg)`,offset:.5},{transform:`translate(${x1}px,${y1}px) rotate(5deg)`}],{duration:1100,easing:'ease-in-out',fill:'forwards'}).onfinish=r});
 d.remove();poseOff('#aara');if(typeof sfx==='function')sfx('chime')};

/* ---------- glider: ONE whole picture (Aara hanging, Pip on top) ---------- */
['girl','boy'].forEach(g=>{const i=new Image();i.src=`art/props/glider-whole-${g}.webp`});
A.glideon=async function(){const a=Q('#aara'),m=Q('#mayil');if(!a||!m)return;Q('#stage').classList.add('nopad22');const st=Q('#stage').getBoundingClientRect();
 const d=document.createElement('div');d.id='glider22';d.className='ov21';const w=st.width*.34;
 d.style.cssText=`position:absolute;z-index:6;left:${st.width*.33}px;top:${st.height*.22}px;width:${w}px;pointer-events:none;transform-origin:0 0`;
 d.innerHTML=`<img src="art/props/glider-whole-${G()}.webp" style="width:100%;display:block">`;Q('#stage').appendChild(d);
 a.style.visibility='hidden';m.style.visibility='hidden';
 d.animate([{opacity:0,transform:'translateY(-30px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,fill:'forwards'});
 /* glide over the pond and land on the far (back) bank: smaller as it gets farther away, soft touchdown */
 const dx=st.width*.085,dy=-st.height*.135,k=(x,y,s)=>`translate(${dx*x}px,${dy*y}px) scale(${s})`;
 d.animate([{transform:k(0,0,1)},{transform:k(.3,.7,.82),offset:.3},{transform:k(.7,.95,.62),offset:.65},{transform:k(.92,1,.53),offset:.88},{transform:k(1,1,.5)}],{duration:4500,easing:'ease-in-out',fill:'forwards'});
 A._g22={d,a,m,k};const fl=d.getAnimations().pop();if(fl&&fl.finished)fl.finished.then(()=>{if(A._g22&&A._g22.d===d)A._g22.bob=d.animate([{transform:k(1,1,.5)},{transform:k(1.02,.93,.5),offset:.35},{transform:k(.98,.96,.5),offset:.7},{transform:k(1,1,.5)}],{duration:2600,iterations:Infinity,easing:'ease-in-out'})}).catch(()=>{})};
A.glideoff=async function(){const g=A._g22;if(!g)return;if(g.bob)g.bob.cancel();g.d.animate([{transform:g.k(1,1,.5)},{transform:g.k(1,.97,.5),offset:.4},{transform:g.k(1,1,.5)}],{duration:600,fill:'forwards'});await slp(700);A.placeback();g.a.style.visibility='';g.m.style.visibility='';g.d.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'});await slp(300);await A.zoomback();g.d.remove();A._g22=null};
setInterval(()=>{try{const on=typeof EPD!=='undefined'&&EPD&&/pips?-lost|ep01|missing feathers/i.test(String(EPD.id||EPD.slug||EPD.file||EPD.title||''))&&Q('#stage').classList.contains('on');document.body.classList.toggle('meadow22',!!on);const pn=Q('#pond');document.body.classList.toggle('pondon22',!!(on&&pn&&parseFloat(getComputedStyle(pn).opacity)>.5));document.body.classList.toggle('counting22',!!document.querySelector('#board.onpond .fl'))}catch(e){}},400);
Object.assign(STAGE_ACTS,A);

/* picture cards for "which feather is white?" */
try{PIC.fwhite='<img src="art/friends/feather-white.webp" alt="" style="width:78%;height:78%;object-fit:contain">';PIC.fyellow='<img src="art/friends/feather-yellow.webp" alt="" style="width:78%;height:78%;object-fit:contain">';PIC.fgreen='<img src="art/friends/feather-green.webp" alt="" style="width:78%;height:78%;object-fit:contain">'}catch(e){}
/* fence beside the gate, drawn behind it, goes away with the gate */
A.fence=async function(){if(Q('#fence22'))return;for(let k=0;k<40&&!Q('#gatebox');k++)await slp(250);await slp(500);if(Q('#fence22'))return;const gb=Q('#gatebox'),img=gb&&gb.querySelector('img')||gb;if(!img)return;const st=Q('#stage').getBoundingClientRect(),r=img.getBoundingClientRect();
 const fh=r.height*.46,top=r.bottom-st.top-fh-r.height*.03,gl=r.left-st.left+r.width*.12,gr=r.right-st.left-r.width*.12;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="46" height="100" viewBox="0 0 46 100"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#f0a24a"/><stop offset="1" stop-color="#d9822b"/></linearGradient></defs><path d="M6 96V16Q23 -2 40 16V96Z" fill="url(#g)" stroke="#b86a1f" stroke-width="2"/><circle cx="23" cy="34" r="2.6" fill="#8a4c14"/></svg>`;
 const rail=`<svg xmlns="http://www.w3.org/2000/svg" width="46" height="100" viewBox="0 0 46 100"><rect x="0" y="34" width="46" height="9" rx="3" fill="#c97424"/><rect x="0" y="68" width="46" height="9" rx="3" fill="#c97424"/></svg>`;
 const bg=`url('data:image/svg+xml;utf8,${encodeURIComponent(svg).replace(/'/g,'%27')}')`,rg=`url('data:image/svg+xml;utf8,${encodeURIComponent(rail).replace(/'/g,'%27')}')`;
 const mk=(l,w)=>`<div style="position:absolute;left:${l}px;top:${top}px;width:${w}px;height:${fh}px;background:${rg} repeat-x left/46px 100%,${bg} repeat-x left/46px 100%;filter:drop-shadow(0 4px 4px #0004)"></div>`;
 const d=document.createElement('div');d.id='fence22';d.className='ov21';d.style.cssText='position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden';
 d.innerHTML=mk(0,gl)+mk(gr,st.width-gr);Q('#stage').appendChild(d);
 const iv=setInterval(()=>{if(!Q('#gatebox')){const e=Q('#fence22');if(e)e.remove();clearInterval(iv)}},400)};
A.fpath=async function(){if(Q('#path22'))return;const st=Q('#stage');const d=document.createElement('div');d.id='path22';d.className='halo22';d.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:2;pointer-events:none';
 const cols=['#f4a6c3','#fff','#f7d86a','#c9a7f0'];let h='<svg viewBox="0 0 1600 900" width="100%" height="100%" preserveAspectRatio="none"><defs><clipPath id="gapclip22"><rect x="712" y="372" width="176" height="238"/></clipPath></defs><g clip-path="url(#gapclip22)"><ellipse cx="800" cy="580" rx="300" ry="205" fill="#86c870"/><ellipse cx="800" cy="520" rx="230" ry="125" fill="#93d27d"/><ellipse cx="742" cy="450" rx="34" ry="26" fill="#4f9a4a"/><ellipse cx="862" cy="456" rx="30" ry="24" fill="#5aa653"/>';
 const gc=['#f4a6c3','#fff','#f7d86a','#c9a7f0','#ff9f8a'];for(let r=0;r<5;r++)for(let k=0;k<7;k++){const x=722+k*26+(r%2)*12,y=438+r*34,c=gc[(r+k)%5],s=.45+r*.12;h+=`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V18" stroke="#4e9a4a" stroke-width="3"/><circle cx="0" cy="-7" r="6" fill="${c}"/><circle cx="7" cy="-2" r="6" fill="${c}"/><circle cx="-7" cy="-2" r="6" fill="${c}"/><circle cx="4" cy="-11" r="6" fill="${c}"/><circle cx="-4" cy="-11" r="6" fill="${c}"/><circle cx="0" cy="-6" r="4" fill="#fff3a8"/></g>`}
 h+='</g><path d="M786 470L814 470L840 600L760 600Z" fill="#e9d6a8" opacity=".85"/><path d="M760 600L840 600L1010 770L590 770Z" fill="#e9d6a8" opacity=".85"/>';
 for(let i=0;i<7;i++){const y=610+i*24,o=(y-600)*.43;[[ 755-o,1],[845+o,-1]].forEach(([x],j)=>{const c=cols[(i+j)%4];h+=`<g transform="translate(${x} ${y}) scale(${.8+i*.06})"><path d="M0 0V18" stroke="#4e9a4a" stroke-width="3"/><circle cx="0" cy="-7" r="6" fill="${c}"/><circle cx="7" cy="-2" r="6" fill="${c}"/><circle cx="-7" cy="-2" r="6" fill="${c}"/><circle cx="4" cy="-11" r="6" fill="${c}"/><circle cx="-4" cy="-11" r="6" fill="${c}"/><circle cx="0" cy="-6" r="4" fill="#fff3a8"/></g>`})}
 d.innerHTML=h+'</svg>';st.appendChild(d);d.animate([{opacity:0},{opacity:1}],{duration:700,fill:'forwards'});const iv=setInterval(()=>{if(!Q('#gatebox')){d.remove();clearInterval(iv)}},400)};
A.fixback=function(){const st=Q('#stage');if(!st||!st.classList.contains('atback22'))return;const s=st.getBoundingClientRect(),W=s.width,H=s.height;
 [['#aara',.43],['#mayil',.57]].forEach(([q,x])=>{const e=Q(q);if(!e)return;e.style.transition='none';e.style.translate='';e.style.scale='';e.style.transformOrigin='50% 100%';
  const r=e.getBoundingClientRect();if(!r.width)return;const fx=r.left-s.left+r.width/2,fy=r.bottom-s.top;
  e.style.translate=`${x*W-fx}px ${.46*H-fy}px`;e.style.scale=.62})};
A.placeback=function(){const st=Q('#stage');if(!st)return;[Q('#aara'),Q('#mayil')].forEach(e=>e&&e.getAnimations().forEach(x=>x.cancel()));st.classList.add('nopad22','atback22');A.fixback();clearInterval(A._bk);A._bk=setInterval(A.fixback,120)};
const BACKEL=()=>['#scene','#board','.ov21'].flatMap(q=>[...document.querySelectorAll(q)]);
A.zoomback=async function(){const st=Q('#stage');st.classList.add('nopad22','atback22');BACKEL().forEach(e=>{if(e.dataset.t22===undefined)e.dataset.t22=e.style.transform||'';e.style.transition='transform .9s ease';e.style.transformOrigin='50% 48%';e.style.transform=(e.dataset.t22||(e.id==='board'?'translateX(-50%)':''))+' scale(1.5)'});await slp(900)};
A.backoff=async function(){const st=Q('#stage');clearInterval(A._bk);st.classList.remove('nopad22','atback22');BACKEL().forEach(e=>{if(e.dataset.t22!==undefined){e.style.transform=e.dataset.t22;delete e.dataset.t22}e.style.transition=''});['#aara','#mayil'].forEach(q=>{const e=Q(q);if(e){e.style.translate='';e.style.scale='';e.style.transformOrigin='';e.style.transition=''}});await slp(300)};
A.slowbeat=async function(){await slp(1700)};
A.countalong=async function(){if(!self.__watch&&!self.__cf)return;const n=(typeof V!=='undefined'&&V.n)||4;const els=[...document.querySelectorAll('#board .fl, #board > svg')];els.forEach(e=>{e.style.transition='opacity .25s,filter .25s';e.style.opacity='.6'});const bd=document.getElementById('board'),stg=document.getElementById('stage'),labs=[];if(bd){bd.style.transition='scale .4s';bd.style.scale='1.9'}await slp(550);for(let i=1;i<=n;i++){const e=els[i-1];if(e){const r=e.getBoundingClientRect(),sr=stg.getBoundingClientRect(),lb=document.createElement('b');lb.textContent=i;lb.style.cssText=`position:absolute;z-index:12;left:${r.left-sr.left+r.width/2}px;top:${r.bottom-sr.top+2}px;transform:translateX(-50%);font:800 clamp(46px,7vw,100px)/1 'Baloo 2',Quicksand,sans-serif;color:#fff;-webkit-text-stroke:clamp(3px,.45vw,6px) #1b1450;paint-order:stroke fill;text-shadow:0 3px 0 #1b1450;pointer-events:none`;stg.appendChild(lb);labs.push(lb);e.style.opacity='1';e.style.filter='drop-shadow(0 0 10px #fff) drop-shadow(0 0 18px #ffd257)';e.animate([{transform:'scale(1)'},{transform:'scale(1.4)'},{transform:'scale(1.1)'}],{duration:700,fill:'forwards'})}await say('a',cap(NUMW[i])+'!');await slp(i<n?250:500)}await slp(700);labs.forEach(l=>l.remove());if(bd){bd.style.scale=''}els.forEach(e=>{e.style.opacity='1';e.style.filter=''})};
Object.assign(STAGE_ACTS,{backoff:A.backoff,zoomback:A.zoomback,placeback:A.placeback,fpath:A.fpath,slowbeat:A.slowbeat,countalong:A.countalong,fence:A.fence});
})();

/* bushes: ground shadow, little roots and grass tufts at the base so they stand in the grass instead of sitting on it */
(function(){function root(){document.querySelectorAll('#tree image[href*="bush-"], #pond image[href*="bush-"]').forEach(im=>{if(im.dataset.roots)return;im.dataset.roots=1;
 const x=+im.getAttribute('x'),y=+im.getAttribute('y'),w=+im.getAttribute('width'),h=+im.getAttribute('height');const dw=Math.min(w,h*500/442),cx=x+w/2,b=y+h,ns='http://www.w3.org/2000/svg';
 const sh=document.createElementNS(ns,'ellipse');sh.setAttribute('cx',cx);sh.setAttribute('cy',b-3);sh.setAttribute('rx',dw*.52);sh.setAttribute('ry',dw*.09);sh.setAttribute('fill','#0b3f38');sh.setAttribute('opacity','.38');im.before(sh);
 const g=document.createElementNS(ns,'g');let s='';
 for(const k of[-1,-.6,-.25,.2,.55,.9]){const rx=cx+k*dw*.42,dir=k<0?-1:1;s+=`<path d="M${rx} ${b-9}Q${rx+dir*10} ${b-2} ${rx+dir*dw*.07} ${b+3}" stroke="#5b3b22" stroke-width="3.4" stroke-linecap="round" fill="none"/>`}
 for(let i=0;i<9;i++){const gx=cx+(i/8-.5)*dw*1.0+((i*37)%7-3),gh=9+((i*53)%6);s+=`<path d="M${gx-4} ${b+1}Q${gx-5} ${b-gh*.6} ${gx-8} ${b-gh}M${gx} ${b+1}Q${gx} ${b-gh*.8} ${gx+1} ${b-gh-3}M${gx+4} ${b+1}Q${gx+5} ${b-gh*.6} ${gx+8} ${b-gh}" stroke="#4e9a4a" stroke-width="2.6" stroke-linecap="round" fill="none"/>`}
 g.innerHTML=s;im.after(g)})}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',root);else root();setTimeout(root,500)})();

/* headtake: Aara puts a hand on her head and takes the feather out. mixtopip: the mixed-colour feather flies to Pip's tail. */
(function(){const Q=s=>document.querySelector(s),slp=ms=>new Promise(r=>setTimeout(r,ms));
 STAGE_ACTS.headtake=async function(){const a=Q('#aara');if(!a)return;const h=a.querySelector('#hfeather');
  if(typeof setPose==='function')setPose('wave');await slp(700);if(typeof sfx==='function')sfx('pop');
  if(h)h.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-14px) rotate(-12deg)',opacity:1}],{duration:500,fill:'forwards',easing:'ease-out'});
  await slp(600);if(typeof setPose==='function')setPose('happy');await slp(300)};
 STAGE_ACTS.mixtopip=async function(){const f=Q('#mixfeather'),m=Q('#mayil');if(!f||!m)return;const r=f.getBoundingClientRect(),p=m.getBoundingClientRect(),s=Q('#stage').getBoundingClientRect();
  const c=document.createElement('img');c.src=f.src;c.style.cssText=`position:absolute;z-index:7;pointer-events:none;left:${r.left-s.left}px;top:${r.top-s.top}px;width:${r.width}px;height:${r.height}px;transition:transform .9s cubic-bezier(.4,0,.3,1),opacity .9s`;Q('#stage').appendChild(c);
  const dx=(p.left+p.width*.5)-(r.left+r.width/2),dy=(p.top+p.height*.55)-(r.top+r.height/2);
  f.style.opacity=0;if(typeof sfx==='function')sfx('whoosh');requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transform=`translate(${dx}px,${dy}px) scale(.45) rotate(-25deg)`;c.style.opacity=.15}));
  await slp(950);c.remove()};
})();


/* carrot patch: camera zooms into the patch at the back of the meadow (no picture brought to the front) */
(function(){const Q=s=>document.querySelector(s),slp=ms=>new Promise(r=>setTimeout(r,ms));const O='56% 47%',Z=2.4;
 STAGE_ACTS.shotpatch=async function(){const sc=Q('#scene');['#aara','#mayil'].forEach(s=>{const e=Q(s);if(e)e.style.visibility='hidden'});const st=Q('#stage');st&&st.classList.add('nochars22');const cp=Q('#cap');if(cp)cp.style.zIndex='9';
  if(sc){sc.style.filter='none';sc.style.transformOrigin=O;sc.style.transition='transform 1.1s ease-in-out';requestAnimationFrame(()=>{sc.style.transform=`scale(${Z})`})}
  if(typeof sfx==='function')sfx('whoosh');await slp(1200);
  const d=document.createElement('div');d.id='patch22';d.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:6;pointer-events:none';
  d.innerHTML='<img src="art/friends/feather-white.webp" style="position:absolute;left:41%;top:36%;height:17%;transform:rotate(18deg);filter:drop-shadow(0 3px 4px #0006)"><img src="art/friends/feather-green.webp" style="position:absolute;left:60%;top:40%;height:17%;transform:rotate(-14deg);filter:drop-shadow(0 3px 4px #0006)">';
  st.appendChild(d);d.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{duration:500,fill:'forwards'});if(typeof sfx==='function')sfx('pop');await slp(500)};
 const so=STAGE_ACTS.shotoff;
 STAGE_ACTS.shotoff=async function(){const sc=Q('#scene');if(sc&&sc.style.transform){sc.style.transition='transform .8s ease-in-out';sc.style.transform='';setTimeout(()=>{sc.style.transition='';sc.style.transformOrigin='';sc.style.filter=''},900)}
  const st=Q('#stage');st&&st.classList.remove('nochars22');['#aara','#mayil'].forEach(s=>{const e=Q(s);if(e)e.style.visibility=''});if(so)await so();await slp(600)};
})();

STAGE_ACTS.boardhide=async function(){const b=document.querySelector('#board');if(b)b.style.visibility='hidden'};
STAGE_ACTS.fence=async function(){};STAGE_ACTS.fpath=async function(){};

/* pond feathers on the far shore = feathers still missing (goal 10 minus collected), so picture matches the words */
setInterval(()=>{try{const pf=document.querySelector('#pf');if(!pf||typeof feathers==='undefined')return;const n=Math.max(0,10-feathers);[...pf.children].forEach((c,i)=>{c.style.display=i<n?'':'none'})}catch(e){}},300);
/* replay: once we are back in the meadow, drop the "at the back of the garden" state left from the last play */
setInterval(()=>{try{const st=document.querySelector('#stage'),pn=document.querySelector('#pond');if(!st||!pn)return;if(parseFloat(getComputedStyle(pn).opacity)<.1&&st.classList.contains('atback22')){st.classList.remove('atback22','nopad22');['#scene','#board','.ov21'].flatMap(q=>[...document.querySelectorAll(q)]).forEach(e=>{if(e.dataset.t22!==undefined){e.style.transform=e.dataset.t22;delete e.dataset.t22}e.style.transition='';if(e.id==='scene'&&/scale\(1\.5\)/.test(e.style.transform))e.style.transform=e.style.transform.replace(/\s*scale\(1\.5\)/g,'')});['#aara','#mayil'].forEach(q=>{const e=document.querySelector(q);if(e){e.style.translate='';e.style.scale='';e.style.transformOrigin='';e.style.transition=''}})}}catch(e){}},500);
