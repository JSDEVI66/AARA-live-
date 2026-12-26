/* Pip v3.4 opening (Dec 26): Pip twirls in the centre with his full tail, sneezes, ten big feathers fly out, he shivers, then slides to his normal spot.
   Also: badge26 = small "N of 10" feather badge shown after each "Now we have ..." (Pip YouTube + app). */
'use strict';
(()=>{const Q=s=>document.querySelector(s),slp=ms=>new Promise(r=>setTimeout(r,ms));
 const A=(typeof STAGE_ACTS!=='undefined')?STAGE_ACTS:{};
 const D='art/open26/';
 let op=null,ims={},cur='';
 function pre(){['proud','sneeze','shiver','twirl34','twirlside'].forEach(n=>{const i=new Image();i.src=D+n+'.webp'})}
 function mk(){const st=Q('#stage');if(!st)return null;if(op)op.remove();
  op=document.createElement('div');op.id='op26';op.style.cssText='position:absolute;left:0;right:0;bottom:11%;height:76%;z-index:30;pointer-events:none;display:flex;justify-content:center';
  const w=document.createElement('div');w.id='op26w';w.style.cssText='position:relative;height:100%;aspect-ratio:860/931;transform-origin:50% 100%';op.appendChild(w);
  [['proud',0],['sneeze',0],['shiver',0],['twirl34',0],['twirlside',0],['twirl34f',0]].forEach(([n])=>{const i=document.createElement('img');i.src=D+n.replace('f','')+'.webp';i.alt='';i.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0'+(n==='twirl34f'?';transform:scaleX(-1)':'');w.appendChild(i);ims[n]=i});
  st.appendChild(op);return w}
 function show(n){Object.keys(ims).forEach(k=>ims[k].style.opacity=k===n?1:0);cur=n}
 A.open26a=async function(){pre();const m=Q('#mayil');if(m){m.classList.remove('out');m.style.visibility='hidden'}
  if(typeof pipTail==='function')pipTail(false);
  const w=mk();if(!w)return;show('proud');
  /* quick twirl on one leg: front, 3/4, side, 3/4 flipped, front (non-blocking, ~1 s) */
  (async()=>{const seq=['twirl34','twirlside','twirl34f','proud'];
   for(const n of seq){w.animate([{transform:'scaleX(.9)'},{transform:'scaleX(1)'}],{duration:240,easing:'ease-out'});show(n);await slp(250)}})()};
 A.open26b=async function(){const w=Q('#op26w');if(!w)return;/* nose twitch: tiny shakes while he says "Ah, ah, ah-choo!" */
  show('proud');w.animate([{transform:'translateX(0) rotate(0)'},{transform:'translateX(-1.2%) rotate(-1.2deg)',offset:.2},{transform:'translateX(1.2%) rotate(1.2deg)',offset:.4},{transform:'translateX(-1.5%) rotate(-1.5deg)',offset:.6},{transform:'translateX(1.5%) rotate(1.5deg)',offset:.8},{transform:'translateX(0)'}],{duration:1500,iterations:1})};
 A.open26c=async function(){const w=Q('#op26w'),st=Q('#stage');if(!w||!st)return;
  show('sneeze');if(typeof sfx==='function'){sfx('sneeze');setTimeout(()=>{try{sfx('whoosh')}catch(e){}},250)}
  w.animate([{transform:'scale(1)'},{transform:'scale(1.05) translateY(-2%)',offset:.3},{transform:'scale(1)'}],{duration:520,easing:'ease-out'});
  const s=st.getBoundingClientRect(),r=w.getBoundingClientRect();
  /* eye-spot positions of the ten tail feathers, as fractions of the picture (5 left, 5 right) */
  const P=[[.10,.33],[.09,.43],[.10,.53],[.14,.62],[.19,.70],[.90,.33],[.91,.43],[.90,.53],[.86,.62],[.81,.70]];
  const H=s.height*.17,Wd=H*.55;let n=0;
  P.forEach(([fx,fy],i)=>{const f=document.createElement('img');f.src='art/friends/feather.webp';f.alt='';
   const sx=r.left-s.left+r.width*fx,sy=r.top-s.top+r.height*fy,left=i<5;
   f.style.cssText=`position:absolute;z-index:29;height:${H}px;width:auto;left:${sx-Wd/2}px;top:${sy-H/2}px;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))`;
   st.appendChild(f);
   const k=i%5,tx=(left?-1:1)*(s.width*(.20+.07*k)+Math.random()*20),ty=(-s.height*.22)+k*s.height*.1+(Math.random()-.5)*20;
   const rot=(left?-1:1)*(140+k*40);
   f.animate([{transform:'translate(0,0) rotate(0) scale(.7)',opacity:1},{transform:`translate(${tx*.6}px,${ty*.5-30}px) rotate(${rot*.5}deg) scale(1.15)`,opacity:1,offset:.45},{transform:`translate(${tx}px,${ty}px) rotate(${rot}deg) scale(1)`,opacity:1,offset:.8},{transform:`translate(${tx*1.08}px,${ty+20}px) rotate(${rot*1.1}deg) scale(.9)`,opacity:0}],{duration:2800,easing:'ease-out',fill:'forwards'}).onfinish=()=>f.remove();n++});
  await slp(350);show('shiver')};
 A.open26d=async function(){const w=Q('#op26w'),m=Q('#mayil'),st=Q('#stage');if(!w||!m||!st){if(m)m.style.visibility='';return}
  /* shiver alone, then glide into his normal spot */
  w.animate([{transform:'translateX(0)'},{transform:'translateX(-.8%)',offset:.15},{transform:'translateX(.8%)',offset:.3},{transform:'translateX(-.8%)',offset:.45},{transform:'translateX(.8%)',offset:.6},{transform:'translateX(0)'}],{duration:1000,iterations:1});
  await slp(1000);
  const r=w.getBoundingClientRect(),t=m.getBoundingClientRect();const sc=Math.min(t.width/r.width,t.height/r.height);
  const dx=(t.left+t.width/2)-(r.left+r.width/2),dy=(t.bottom)-(r.bottom);
  const a=w.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx}px,${dy}px) scale(${sc})`}],{duration:900,easing:'ease-in-out',fill:'forwards'});
  a.finished.then(()=>{m.style.visibility='';setTimeout(()=>{if(op){op.remove();op=null;ims={}}},60)})};
 A.proud26=async function(){if(window.__poseOn)window.__poseOn('#mayil',D+'proud.webp');await slp(200)};
 A.proudoff=async function(){if(window.__poseOff)window.__poseOff('#mayil')};
 /* ---- badge "N of 10" ---- */
 A.badge26=async function(){const st=Q('#stage');if(!st||typeof feathers==='undefined')return;const n=Math.min(feathers,10),W=st.getBoundingClientRect().width;
  let b=Q('#bdg26');if(b)b.remove();b=document.createElement('div');b.id='bdg26';
  b.style.cssText=`position:absolute;left:3%;top:4%;z-index:40;display:flex;align-items:center;gap:10px;padding:8px 18px 8px 10px;border-radius:40px;background:rgba(255,255,255,.92);box-shadow:0 4px 14px rgba(0,0,0,.25);font:800 ${(W*.034).toFixed(1)}px/1 Quicksand,"Baloo 2",sans-serif;color:#1b1450;pointer-events:none`;
  b.innerHTML=`<img src="art/friends/feather-green.webp" alt="" style="height:${(W*.052).toFixed(1)}px;width:auto">${n} of 10`;
  st.appendChild(b);b.animate([{transform:'scale(.6)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.5},{transform:'scale(1)',opacity:1}],{duration:500,easing:'ease-out'});
  setTimeout(()=>{b.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>b.remove()},3800)};
})();
