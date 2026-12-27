/* Pip v3.4 opening (Dec 26): Pip twirls in the centre with his full tail, sneezes, ten big feathers fly out, he shivers, then slides to his normal spot.
   Also: badge26 = small "N of 10" feather badge shown after each "Now we have ..." (Pip YouTube + app). */
'use strict';
(()=>{const Q=s=>document.querySelector(s),slp=ms=>new Promise(r=>setTimeout(r,ms));
 const A=(typeof STAGE_ACTS!=='undefined')?STAGE_ACTS:{};
 const D='art/open26/';
 let op=null,ims={},cur='';
 function pre(){['proud','sneeze','shiver','shivert','twirl34','twirlside'].forEach(n=>{const i=new Image();i.src=D+n+'.webp'})}
 function mk(){const st=Q('#stage');if(!st)return null;if(op)op.remove();
  op=document.createElement('div');op.id='op26';op.style.cssText='position:absolute;left:0;right:0;bottom:11%;height:76%;z-index:30;pointer-events:none;display:flex;justify-content:center';
  const w=document.createElement('div');w.id='op26w';w.style.cssText='position:relative;height:100%;aspect-ratio:860/931;transform-origin:50% 100%';op.appendChild(w);
  [['proud',0],['sneeze',0],['shiver',0],['shivert',0],['twirl34',0],['twirlside',0],['twirl34f',0]].forEach(([n])=>{const i=document.createElement('img');i.src=D+n.replace('f','')+'.webp';i.alt='';i.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0'+(n==='twirl34f'?';transform:scaleX(-1)':'');w.appendChild(i);ims[n]=i});
  st.appendChild(op);return w}
 function show(n){Object.keys(ims).forEach(k=>ims[k].style.opacity=k===n?1:0);cur=n}
 A.open26a=async function(){pre();window.__sad26=1;['#bfly1','#bfly2'].forEach(x=>{const b=Q(x);if(b)b.style.display='none'});
  {const a=Q('#aara'),st0=Q('#stage');if(a&&st0)a.style.translate=(st0.getBoundingClientRect().width*.2)+'px 0'}
  const m=Q('#mayil');if(m){m.classList.remove('out');m.style.visibility='hidden'}
  if(typeof pipTail==='function')pipTail(false);
  const w=mk();if(!w)return;show('proud');
  /* quick twirl on one leg: front, 3/4, side, 3/4 flipped, front (non-blocking, ~1 s) */
  (async()=>{const seq=['twirl34','twirlside','twirl34f','proud'];
   for(const n of seq){w.animate([{transform:'scaleX(.9)'},{transform:'scaleX(1)'}],{duration:240,easing:'ease-out'});show(n);await slp(250)}})();await slp(520)};
 A.open26b=async function(){const w=Q('#op26w');if(!w)return;
  show('proud');
  /* build-up: breath in (grows), nose twitch shakes, then the sneeze lands near the end of "ah-choo" */
  w.animate([{transform:'scale(1) translateY(0)'},{transform:'scale(1.05) translateY(-1.5%)',offset:.55},{transform:'scale(1.08) translateY(-2%) rotate(-1deg)',offset:.8},{transform:'scale(1.1) translateY(-2.5%)'}],{duration:1350,easing:'ease-in',fill:'forwards'});
  setTimeout(()=>{ims.proud&&ims.proud.animate([{translate:'0 0'},{translate:'-.6% 0',offset:.1},{translate:'.6% 0',offset:.2},{translate:'-.8% 0',offset:.3},{translate:'.8% 0',offset:.4},{translate:'-.8% 0',offset:.5},{translate:'.8% 0',offset:.6},{translate:'0 0'}],{duration:900})},300);
  window.__sn26=new Promise(r=>setTimeout(async()=>{await doSneeze();r()},1300))};
async function doSneeze(){const w=Q('#op26w'),st=Q('#stage');if(!w||!st)return;w.getAnimations().forEach(x=>x.cancel());
  show('sneeze');if(typeof sfx==='function'){sfx('sneeze');setTimeout(()=>{try{sfx('whoosh')}catch(e){}},250)}
  w.animate([{transform:'scale(1)'},{transform:'scale(1.05) translateY(-2%)',offset:.3},{transform:'scale(1)'}],{duration:520,easing:'ease-out'});
  const s=st.getBoundingClientRect(),r=w.getBoundingClientRect();
  /* eye-spot positions of the ten tail feathers (fractions of the picture) and where each one drifts: tree, bushes, carrot patch, gate */
  const P=[[.10,.33],[.09,.43],[.10,.53],[.14,.62],[.19,.70],[.90,.33],[.91,.43],[.90,.53],[.86,.62],[.81,.70]];
  const T=[[.30,.20],[.40,.12],[.48,.22],[.36,.30],[.52,.14],[.24,.52],[.70,.55],[.45,.58],[.07,.32],[.84,.29]];
  const H=s.height*.27,Wd=H*.5;
  P.forEach(([fx,fy],i)=>{const f=document.createElement('img');f.src='art/friends/feather.webp';f.alt='';
   const sx=r.left-s.left+r.width*fx,sy=r.top-s.top+r.height*fy,tx=s.width*T[i][0]-sx,ty=s.height*T[i][1]-sy,left=i<5,rot=(left?-1:1)*(100+(i%5)*35);
   f.style.cssText=`position:absolute;z-index:29;height:${H}px;width:auto;left:${sx-Wd/2}px;top:${sy-H/2}px;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))`;
   st.appendChild(f);
   f.animate([{transform:'translate(0,0) rotate(0) scale(.5)',opacity:1},{transform:`translate(${tx*.5}px,${ty*.5-s.height*.06}px) rotate(${rot*.5}deg) scale(1)`,opacity:1,offset:.4},{transform:`translate(${tx}px,${ty}px) rotate(${rot}deg) scale(.55)`,opacity:1,offset:.8},{transform:`translate(${tx}px,${ty}px) rotate(${rot}deg) scale(.1)`,opacity:1}],{duration:3000,delay:i*45,easing:'ease-out',fill:'forwards'});f.className='op26f';f.animations=0;setTimeout(()=>f.remove(),3000+i*45+150)});
  await slp(350);show('shiver')};
A.open26c=async function(){if(window.__sn26)await window.__sn26};
A.open26d=async function(){const w=Q('#op26w'),m=Q('#mayil'),st=Q('#stage');if(!w||!m||!st){if(m)m.style.visibility='';return}
  /* shiver alone, then glide into his normal spot */
  w.animate([{transform:'translateX(0)'},{transform:'translateX(-.8%)',offset:.15},{transform:'translateX(.8%)',offset:.3},{transform:'translateX(-.8%)',offset:.45},{transform:'translateX(.8%)',offset:.6},{transform:'translateX(0)'}],{duration:600,iterations:1});
  await slp(250);
  {const W=st.getBoundingClientRect().width;m.style.transformOrigin='50% 100%';m.style.translate=(-W*.1)+'px 0';m.style.scale='1.2'}
  const r=w.getBoundingClientRect(),t=m.getBoundingClientRect();const sc=Math.min(t.width/r.width,t.height/r.height);
  const dx=(t.left+t.width/2)-(r.left+r.width/2),dy=(t.bottom)-(r.bottom);
  const a=w.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx}px,${dy}px) scale(${sc})`}],{duration:900,easing:'ease-in-out',fill:'forwards'});
  a.finished.then(()=>{if(window.__poseOn){const im=window.__poseOn('#mayil',D+'shiver.webp');if(im)im.setAttribute('data-sad26','1')}m.style.visibility='';setTimeout(()=>{if(op){op.remove();op=null;ims={}}},60)})};
 A.far26=async function(){window.__sad26=0;document.querySelectorAll('img.op26f').forEach(f=>{f.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}).onfinish=()=>f.remove()});if(window.__poseOff)window.__poseOff('#mayil');const a=Q('#aara'),m=Q('#mayil');
  [a,m].forEach(e=>{if(!e)return;const cur=getComputedStyle(e);e.style.transition='translate .6s ease,scale .6s ease';e.style.translate='';e.style.scale=''});await slp(650);[a,m].forEach(e=>{if(e)e.style.transition=''});if(m)m.style.transformOrigin='';['#bfly1','#bfly2'].forEach(x=>{const b=Q(x);if(b)b.style.display=''})};
 A.ain26=async function(){const a=Q('#aara');if(a){a.classList.remove('out');a.animate([{transform:'translateX(-14vw)',opacity:0},{transform:'translateX(0)',opacity:1}],{duration:750,easing:'ease-out'})}await slp(850)};
 A.proud26=async function(){if(window.__poseOn)window.__poseOn('#mayil',D+'proud.webp');await slp(200)};
 A.proudoff=async function(){if(window.__poseOff)window.__poseOff('#mayil')};
 /* ---- badge "N of 10" ---- */
 A.badge26=async function(){const st=Q('#stage');if(!st||typeof feathers==='undefined')return;const n=Math.min(feathers,10),W=st.getBoundingClientRect().width;
  let b=Q('#bdg26');if(b)b.remove();b=document.createElement('div');b.id='bdg26';
  b.style.cssText=`position:absolute;left:3%;top:4%;z-index:40;display:flex;align-items:center;gap:10px;padding:8px 18px 8px 10px;border-radius:40px;background:rgba(255,255,255,.92);box-shadow:0 4px 14px rgba(0,0,0,.25);font:800 ${(W*.034).toFixed(1)}px/1 Quicksand,"Baloo 2",sans-serif;color:#1b1450;pointer-events:none`;
  b.innerHTML=`<img src="art/friends/feather-green.webp" alt="" style="height:${(W*.052).toFixed(1)}px;width:auto">${n} of 10`;
  st.appendChild(b);b.animate([{transform:'scale(.6)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.5},{transform:'scale(1)',opacity:1}],{duration:500,easing:'ease-out'});
  setTimeout(()=>{b.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>b.remove()},3800)};
/* sad Pip talks: swap the closed-beak and open-beak shivering pictures while he speaks */
(()=>{if(typeof setFPose!=='function')return;const _sf=setFPose;setFPose=function(p){
 if(window.__sad26){const talk=(p==='talk'),im=document.querySelector('#mayil image[data-sad26]');if(im)im.setAttribute('href',D+(talk?'shivert':'shiver')+'.webp');
  if(document.getElementById('op26w')&&(cur==='shiver'||cur==='shivert'))show(talk?'shivert':'shiver')}
 return _sf.apply(this,arguments)}})();
})();

/* during the sad opening Aara never shows the happy / cheer poses */
(()=>{if(typeof setPose!=='function')return;const _sp=setPose;setPose=function(p){if(window.__sad26&&(p==='happy'||p==='cheer'||p==='explain'))p='neutral';return _sp.call(this,p)}})();
