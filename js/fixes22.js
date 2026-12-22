/* Aara Live (Dec 22): storybook shots. Close-up CUTS instead of props over the characters.
   - cam <sq>: instant camera close-up on part of the meadow (characters outside the shot stay out). camoff cuts back.
   - shotpatch / shotgate: insert shot = soft scrim, characters hidden, the prop big in the middle. shotoff cuts back.
   - lily pads: three CUTS (no sliding hops). */
(()=>{
const slp=ms=>new Promise(r=>setTimeout(r,ms));
const Q=s=>document.querySelector(s);
const CAMS={sq:{o:'54% 38%',z:2.4}};
const camEls=()=>['#scene','#aara','#mayil','#board','.ov21'].flatMap(s=>Array.from(document.querySelectorAll(s)));
const A={};
A.cam=async function(k){const c=CAMS[k||'sq'];if(!c)return;document.querySelectorAll('#squirrel image').forEach(i=>{i.style.filter='none'});hideChars(true);camEls().forEach(e=>{e.style.transformOrigin=c.o;e.dataset.t22=e.style.transform||'';e.style.transform=(e.style.transform||'')+` scale(${c.z})`});await slp(250)};
A.camoff=async function(){hideChars(false);camEls().forEach(e=>{if(e.dataset.t22!==undefined){e.style.transform=e.dataset.t22;delete e.dataset.t22}});await slp(150)};
function hideChars(on){['#aara','#mayil'].forEach(s=>{const e=Q(s);if(e)e.style.visibility=on?'hidden':''})}
function capTop(on){const c=Q('#cap');if(c)c.style.zIndex=on?'9':''}
function scrim(){capTop(true);const d=document.createElement('div');d.id='scrim22';d.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:3;background:rgba(255,255,255,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)';Q('#stage').appendChild(d);d.animate([{opacity:0},{opacity:1}],{duration:200,fill:'forwards'})}
A.shotpatch=async function(){hideChars(true);capTop(true);const d=document.createElement('div');d.id='patch22';d.className='ov21';d.style.cssText='position:absolute;z-index:6;left:50%;bottom:9%;width:56%;transform:translateX(-50%);pointer-events:none';d.innerHTML='<img src="art/props/carrot-patch.webp" style="width:100%;display:block;filter:drop-shadow(0 8px 10px #0005)">';Q('#stage').appendChild(d);d.animate([{opacity:0},{opacity:1}],{duration:250,fill:'forwards'});if(typeof sfx==='function')sfx('pop');await slp(400)};
A.shotgate=async function(){hideChars(true);capTop(true);const g0=document.getElementById('gate');if(g0){g0.style.display='none';const iv=setInterval(()=>{if(!document.getElementById('gatebox')){g0.style.display='';clearInterval(iv)}},400)}const b=Q('#board');if(b){b.style.top='auto';b.style.bottom='12%';b.style.height='62%';b.style.width='62%';b.style.zIndex=7}await slp(300)};
A.shotoff=async function(){capTop(false);['#scrim22','#patch22'].forEach(s=>{const e=Q(s);if(e)e.remove()});const b=Q('#board');if(b&&Q('#gatebox')){b.style.zIndex='1'}else if(b){b.style.top='';b.style.bottom='';b.style.height='';b.style.width='';b.style.zIndex=''}hideChars(false);await slp(250)};
/* lily pads as three cuts */
try{XMOVE.lily='xnone'}catch(e){}
const LX=[.28,.37,.46,.55,.64];
A.lilyon=async function(){const s=Q('#stage').getBoundingClientRect();
 ['#padA','#padB'].forEach(q=>{const e=Q(q);if(e)e.style.display='none'});
 const padW=s.width*.1,padH=padW*.5,py=s.height*.76;
 const pad=(x,y,n)=>`<svg viewBox="0 0 120 60" style="position:absolute;left:${x-padW/2}px;top:${y-padH*38/60}px;width:${padW}px;height:${padH}px;overflow:visible"><ellipse cx="60" cy="40" rx="54" ry="19" fill="#1f6b36" opacity=".3"/><ellipse cx="60" cy="37" rx="52" ry="18" fill="#6bbf79" stroke="#3f9a55" stroke-width="2.5"/><path d="M60 37 L106 27" stroke="#3f9a55" stroke-width="3.5"/><circle cx="40" cy="30" r="8" fill="#f6a6c4"/><circle cx="40" cy="30" r="3.5" fill="#ffe08a"/></svg>`;
 const d=document.createElement('div');d.id='lily22';d.className='ov21';d.style.cssText='position:absolute;z-index:1;left:0;top:0;width:100%;height:100%;pointer-events:none';
 d.innerHTML=LX.map((x,i)=>pad(x*s.width,py+(i%2?-3:0))).join('');Q('#stage').appendChild(d);d.animate([{opacity:0},{opacity:1}],{duration:400,fill:'forwards'});A._l={d};await slp(500)};
A.lilyhop=async function(){const a=Q('#aara'),m=Q('#mayil');if(!a||!m)return;const s=Q('#stage').getBoundingClientRect();
 const feet=e=>{const r=e.getBoundingClientRect();return{x:r.left-s.left+r.width/2,y:r.bottom-s.top}};
 const fa=feet(a),fp=feet(m),py=s.height*.76,off=s.width*.02,IA=[0,1],IP=[4,3];
 for(let k=0;k<2;k++){a.style.translate=(LX[IA[k]]*s.width-off-fa.x)+'px '+(py-fa.y)+'px';m.style.translate=(LX[IP[k]]*s.width+off-fp.x)+'px '+(py-fp.y)+'px';if(typeof sfx==='function')sfx('pop');await slp(1000)}
 /* last cut: one whole picture, Aara holding Pip's wing tip */
 const w=s.width*.36,hh=document.createElement('div');hh.id='hold22';hh.className='ov21';hh.style.cssText=`position:absolute;z-index:2;left:${s.width*.505-w/2}px;top:${py+s.height*.012-w*536/594}px;width:${w}px;pointer-events:none`;
 hh.innerHTML=`<img src="art/props/holdhands-${G()}.webp" style="width:100%;display:block">`;Q('#stage').appendChild(hh);a.style.visibility='hidden';m.style.visibility='hidden';
 if(typeof sfx==='function')sfx('chime');await slp(1600)};
A.lilyoff=async function(){const l=A._l;if(l)l.d.remove();const hh=Q('#hold22');if(hh)hh.remove();['#aara','#mayil'].forEach(q=>{const e=Q(q);if(e)e.style.visibility=''});['#aara','#mayil'].forEach(q=>{const e=Q(q);if(e)e.style.translate=''});['#padA','#padB'].forEach(q=>{const e=Q(q);if(e)e.style.display=''});A._l=null};

/* ---------- whole-pose pictures (one picture per pose, no pasted arms) ---------- */
const SVN='http://www.w3.org/2000/svg';
function poseOn(sel,url){poseOff(sel);const el=Q(sel);if(!el)return null;const base=el.querySelector('image.pose.on,image.fpose.on')||el.querySelector('image.pose,image.fpose');if(!base)return null;
 const im=document.createElementNS(SVN,'image');['x','y','width','height'].forEach(k=>im.setAttribute(k,base.getAttribute(k)));im.setAttribute('href',url);im.setAttribute('class','tframe p22');base.parentNode.appendChild(im);el.classList.add('tframes');return im}
function poseOff(sel){const el=Q(sel);if(!el)return;el.querySelectorAll('image.p22').forEach(i=>i.remove());if(!el.querySelector('image.tframe'))el.classList.remove('tframes')}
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
 const x0=ar.left-st.left+ar.width*.8,y0=ar.top-st.top+ar.height*.3,x1=pr.left-st.left+pr.width*.5,y1=pr.top-st.top+pr.height*.3;
 const d=document.createElement('div');d.className='ov21';d.style.cssText='position:absolute;z-index:8;left:0;top:0;width:44px;height:70px;pointer-events:none';d.innerHTML='<svg viewBox="-24 -74 48 80" width="100%" height="100%">'+(typeof FEATHER_SVG==='function'?FEATHER_SVG(64):'')+'</svg>';Q('#stage').appendChild(d);
 await new Promise(r=>{d.animate([{transform:`translate(${x0}px,${y0}px) rotate(20deg)`},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-70}px) rotate(-15deg)`,offset:.5},{transform:`translate(${x1}px,${y1}px) rotate(5deg)`}],{duration:1100,easing:'ease-in-out',fill:'forwards'}).onfinish=r});
 d.remove();poseOff('#aara');if(typeof sfx==='function')sfx('chime')};

/* ---------- glider: ONE whole picture (Aara hanging, Pip on top) ---------- */
['girl','boy'].forEach(g=>{const i=new Image();i.src=`art/props/glider-whole-${g}.webp`});
A.glideon=async function(){const a=Q('#aara'),m=Q('#mayil');if(!a||!m)return;const st=Q('#stage').getBoundingClientRect();
 const d=document.createElement('div');d.id='glider22';d.className='ov21';const w=st.width*.34;
 d.style.cssText=`position:absolute;z-index:6;left:${st.width*.14}px;top:${st.height*.06}px;width:${w}px;pointer-events:none`;
 d.innerHTML=`<img src="art/props/glider-whole-${G()}.webp" style="width:100%;display:block">`;Q('#stage').appendChild(d);
 a.style.visibility='hidden';m.style.visibility='hidden';
 d.animate([{opacity:0,transform:'translateY(-30px)'},{opacity:1,transform:'translateY(0)'}],{duration:500,fill:'forwards'});await slp(500);
 const dist=st.width*.36;d.animate([{transform:'translate(0,0)'},{transform:`translate(${dist*.3}px,-3%)`,offset:.3},{transform:`translate(${dist*.6}px,2%)`,offset:.6},{transform:`translate(${dist}px,0)`}],{duration:5200,easing:'ease-in-out',fill:'forwards'});
 A._g22={d,a,m}};
A.glideoff=async function(){const g=A._g22;if(!g)return;g.d.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'});await slp(500);g.d.remove();g.a.style.visibility='';g.m.style.visibility='';A._g22=null};
setInterval(()=>{try{const on=typeof EPD!=='undefined'&&EPD&&/pips?-lost|ep01/i.test(String(EPD.id||EPD.slug||EPD.file||EPD.title||''))&&Q('#stage').classList.contains('on');document.body.classList.toggle('meadow22',!!on)}catch(e){}},400);
Object.assign(STAGE_ACTS,A);
})();
