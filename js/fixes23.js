/* Pip v33 fixes (Dec 24):
   - countfirst: in the watch cut Aara counts the tree feathers first, then the number cards show
   - PIC.pf1..pf12: answer cards with a big numeral and that many small feathers (Pip tree count only)
   - glide: the friends shrink onto the feather glider, the camera pushes in; at the far bank they grow back big
   - tally: a row of feathers above Pip shows ten, then eleven, when the bonus feather joins */
'use strict';
(()=>{const Q=s=>document.querySelector(s),slp=ms=>new Promise(r=>setTimeout(r,ms));
 const isPip=()=>typeof EPD!=='undefined'&&EPD&&/ep01/i.test(String(EPD.id||''));
 const A=(typeof STAGE_ACTS!=='undefined')?STAGE_ACTS:{};

 /* ---- number cards: big numeral + that many feathers ---- */
 try{for(let n=1;n<=12;n++){const row=Array.from({length:n},()=>`<img src="art/friends/feather-green.webp" alt="" style="width:${Math.min(19,(88/n+1.6)).toFixed(1)}cqw;height:auto;margin:0 -1cqw;transform:rotate(${(Math.random()*16-8)|0}deg)">`).join('');
  PIC['pf'+n]=`<div class="pfcard" style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2cqh"><b style="font:800 44cqh/1 'Baloo 2',Quicksand,sans-serif;color:#1b1450">${n}</b><div style="display:flex;flex-wrap:wrap;justify-content:center;width:92%">${row}</div></div>`}}catch(e){}

 /* ---- watch cut: count first, cards after ---- */
 let counted=false;
 A.countfirst=async function(){if(!isPip()||!self.__watch)return;counted=false;self.__cf=1;
  await say('a',"How many feathers can we see? Let's count them together!");
  if(typeof A.countalong==='function')await A.countalong();self.__cf=0;counted=true};
 {const ca=A.countalong;if(ca)A.countalong=async function(){if(counted){counted=false;return}return ca.apply(this,arguments)}}

 /* ---- glide: shrink onto the feather, push in; grow back at the far bank ---- */
 {const go=A.glideon,gf=A.glideoff;
  A.glideon=async function(){const a=Q('#aara'),m=Q('#mayil'),st=Q('#stage');if(!a||!m||!st||!go)return go&&go.apply(this,arguments);
   const s=st.getBoundingClientRect(),tx=s.left+s.width*.5,ty=s.top+s.height*.4;
   /* v73: the glide starts at once with the glide line (shrink .45 s + glide 4.5 s = 5 s); this act returns right away so the caption shows with it */
   A._gp=(async()=>{[a,m].forEach(e=>{const r=e.getBoundingClientRect();e.animate([{translate:'0 0',scale:'1',opacity:1},{translate:`${tx-(r.left+r.width/2)}px ${ty-(r.top+r.height/2)}px`,scale:'.18',opacity:.15}],{duration:450,easing:'ease-in',fill:'forwards'})});
   await slp(460);const p0=go.apply(this,arguments);[a,m].forEach(e=>e.getAnimations().forEach(x=>x.cancel()));
   const sc=Q('#scene');if(sc){sc.style.transition='scale 1.4s ease';sc.style.transformOrigin='55% 40%';sc.style.scale='1.14'}
   return p0})();
   const p=undefined;
   return p};
  /* v75: the glide line is spoken WHILE the 5 s flight and the Glide! label run (not before them) */
  A.glidesay=async function(){A._gs=say('a',"A feather glider! Hold tight! We're flying! Wohoo!")};
  A.glideoff=async function(){try{await A._gp}catch(e){}try{await A._gs}catch(e){}const gd=Q('#glider22'),a0=Q('#aara'),m0=Q('#mayil');if(!gd||!gf||!a0||!m0)return gf&&gf.apply(this,arguments);
   const g=A._g22;if(g&&g.bob)g.bob.cancel();gd.getAnimations().forEach(x=>{if(x.effect&&x.iterations===Infinity)x.cancel()});
   /* v34: no ghosts, no doubles: glider fades out alone, view changes while the meadow is empty, friends fade in once at their spots */
   /* v67: one continuous shot: the glider touches down, friends take its place in the same spot (short soft swap), then the view moves in */
   const sc=Q('#scene');if(sc){sc.style.transition='none';sc.style.scale=''}
   A.placeback();[a0,m0].forEach(e=>{e.style.visibility='';e.animate([{opacity:0},{opacity:1}],{duration:160,easing:'linear'})});
   gd.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards'});await slp(170);
   const zb=A.zoomback();await zb;await slp(80);if(sc)sc.style.transformOrigin='';
   gd.remove();
   A._g22=null;if(sc)sc.style.transition='';await slp(560)};
  A.glideon&&(A.glideon.__v33=1);
 }

 /* ---- feather tally: ten, then eleven ---- */
 {const H='min(17vh,10vw)';
  const item=(i,col,anim)=>{const w=document.createElement('div');w.className='t23';w.style.cssText='position:relative;display:flex;align-items:center;justify-content:center;opacity:0;flex:0 0 10%';
   w.innerHTML=`<img src="art/friends/feather-${col||'green'}.webp" alt="" style="height:${H};display:block;filter:drop-shadow(0 3px 4px rgba(0,0,0,.35))"><b style="position:absolute;top:24%;left:0;right:0;text-align:center;font:800 min(8vh,4.8vw)/1 'Baloo 2',Quicksand,sans-serif;color:#fff;-webkit-text-stroke:min(.7vh,.4vw) #1b1450;paint-order:stroke fill;text-shadow:0 2px 0 #1b1450">${i}</b>`;
   w.animate([{opacity:0,transform:'scale(.2) rotate(-30deg)'},{opacity:1,transform:'scale(1.35)',offset:.6},{opacity:1,transform:'scale(1)'}],{duration:anim||450,fill:'forwards'});return w};
  const mk=()=>{let d=Q('#tally23');if(d)d.remove();d=document.createElement('div');d.id='tally23';
   d.style.cssText='position:absolute;left:5%;right:5%;top:50%;z-index:5;display:flex;justify-content:flex-start;align-items:center;pointer-events:none';Q('#stage').appendChild(d);return d};
  /* the 1-to-10 count: feather i comes in WITH the spoken number i, earlier ones stay; the two real pond feathers ARE 9 and 10 */
  window.__tallyAdd=function(i,to){if(!isPip()||to!==10)return false;let d=Q('#tally23');if(i===1)document.body.classList.remove('pfgone23');if(i===1||!d)d=mk();const col=(i-1===window.__mixIdx&&window.__mixcol)||'green';
   if(i>=9){const pf=Q('#pf');if(pf){const vis=[...pf.children].filter(c=>c.style.display!=='none'&&c.style.visibility!=='hidden');if(vis[0]){const c0=vis[0],r=c0.getBoundingClientRect(),m=Q('#mayil');c0.style.visibility='hidden';
     /* v73: the real pond feather flies to Pip's tail while its number is said */
     if(m&&r.width){const pr=m.getBoundingClientRect(),fx=document.createElement('img');fx.src='art/friends/feather-green.webp';fx.style.cssText=`position:fixed;z-index:30;pointer-events:none;left:${r.left}px;top:${r.top}px;width:${r.width*1.7}px;height:${r.height*1.7}px;margin:${-r.height*.35}px 0 0 ${-r.width*.35}px;object-fit:contain`;document.body.appendChild(fx);
      const dx=pr.left+pr.width*.5-(r.left+r.width/2),dy=pr.top+pr.height*.7-(r.top+r.height/2);if(typeof sfx==='function')sfx('whoosh');
      fx.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-60}px) scale(.8) rotate(-20deg)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.3) rotate(10deg)`,opacity:0}],{duration:1500,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>fx.remove()}}}}
   const it=item(i,col,450);if(i>=9)it.classList.add('pulse23');d.appendChild(it);if(typeof sfx==='function')sfx('chime');return true};
  const tailon=A.tailon;
  A.tailon=async function(){const r=tailon&&await tailon.apply(this,arguments);document.body.classList.add('pfgone23');return r};
  /* after "All ten feathers!" the row flies to Pip's tail and is gone */
  const tenon=A.tenon;
  A.tenon=async function(){const d=Q('#tally23'),m=Q('#mayil');
   if(d&&m&&isPip()){const st=Q('#stage').getBoundingClientRect(),pr=m.getBoundingClientRect(),tx=pr.left+pr.width*.5,ty=pr.top+pr.height*.78;
    const its=[...d.children];if(typeof sfx==='function')sfx('whoosh');
    await Promise.all(its.map((e,k)=>{const r=e.getBoundingClientRect();return new Promise(res=>{e.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(tx-(r.left+r.width/2))*.5}px,${(ty-(r.top+r.height/2))*.5-40}px) scale(.8) rotate(${k%2?-25:25}deg)`,opacity:1,offset:.5},{transform:`translate(${tx-(r.left+r.width/2)}px,${ty-(r.top+r.height/2)}px) scale(.25)`,opacity:0}],{duration:900,delay:k*60,easing:'ease-in-out',fill:'forwards'}).onfinish=res})}));
    d.remove()}
   return tenon&&tenon.apply(this,arguments)};
  /* v79: patch shot - the green feather flies off to Pip's tail on "One more for my tail!" */
  A.greenfly=async function(){const d=Q('#patch22'),m=Q('#mayil');const im=d&&[...d.querySelectorAll('img')].find(x=>/green/.test(x.src));if(!im)return;
   const r=im.getBoundingClientRect(),sr=Q('#stage').getBoundingClientRect();let tx=sr.left+sr.width*.2,ty=sr.top+sr.height*.62;
   if(m){const pr=m.getBoundingClientRect();tx=Math.min(Math.max(pr.left+pr.width/2,sr.left+sr.width*.12),sr.right-sr.width*.12);ty=Math.min(Math.max(pr.top+pr.height*.7,sr.top+sr.height*.2),sr.bottom-sr.height*.2)}
   const fx=document.createElement('img');fx.src=im.src;fx.style.cssText=`position:fixed;z-index:30;pointer-events:none;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;object-fit:contain;filter:drop-shadow(0 3px 4px #0006)`;document.body.appendChild(fx);im.style.visibility='hidden';
   if(typeof sfx==='function')sfx('whoosh');const dx=tx-(r.left+r.width/2),dy=ty-(r.top+r.height/2);
   await new Promise(res=>fx.animate([{transform:'translate(0,0) rotate(0) scale(1)',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-70}px) rotate(-25deg) scale(.9)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) rotate(10deg) scale(.35)`,opacity:0}],{duration:1100,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{fx.remove();res()})}
  /* v79: count10 - the row of ten flies to Pip's tail BEFORE the full tail and the 10 of 10 badge appear */
  A.tallyfly=async function(){const d=Q('#tally23'),m=Q('#mayil');if(!(d&&m&&isPip()))return;
   const pr=m.getBoundingClientRect(),tx=pr.left+pr.width*.5,ty=pr.top+pr.height*.78;if(typeof sfx==='function')sfx('whoosh');
   await Promise.all([...d.children].map((e,k)=>{const r=e.getBoundingClientRect();return new Promise(res=>{e.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(tx-(r.left+r.width/2))*.5}px,${(ty-(r.top+r.height/2))*.5-40}px) scale(.8) rotate(${k%2?-25:25}deg)`,opacity:1,offset:.5},{transform:`translate(${tx-(r.left+r.width/2)}px,${ty-(r.top+r.height/2)}px) scale(.25)`,opacity:0}],{duration:900,delay:k*60,easing:'ease-in-out',fill:'forwards'}).onfinish=res})}));document.body.classList.add('pfgone23');d.remove()};
  /* app only: the silly squirrel pops up at the recap line (the frozen YouTube cut is not touched) */
  A.recapsq=async function(){if(self.__watch||!isPip())return;const st=Q('#stage');if(!st)return;const im=document.createElement('img');im.src='art/friends/squirrel.webp';im.style.cssText='position:absolute;z-index:8;right:6%;bottom:14%;height:34%;pointer-events:none;filter:drop-shadow(0 6px 8px #0005)';st.appendChild(im);
   im.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.1)',offset:.6},{opacity:1,transform:'scale(1)'}],{duration:500,easing:'ease-out',fill:'forwards'});if(typeof sfx==='function')sfx('pop');
   setTimeout(()=>{im.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>im.remove()},4200)};
  /* bonus feather: path around Pip's face to the tail (no tally any more) */
  const gp=A.giftpip;
  A.giftpip=async function(){return gp&&gp.apply(this,arguments)};
  const rm=()=>{const d=Q('#tally23');if(d)d.remove()};
  const rs=window.sing;if(typeof rs==='function'){window.sing=async function(){rm();return rs.apply(this,arguments)}}
  setInterval(()=>{if(Q('#tally23')&&!(Q('#stage')&&Q('#stage').classList.contains('on')))rm()},1000);
 }
 Object.assign(STAGE_ACTS,A);
})();

/* ---- Pip only: tap the progress bar to jump to that part of the story (go back and play again, or skip ahead) ---- */
(function(){
 const Qs=s=>document.querySelector(s);
 window.seekReset=function(){try{
  if(curAudio){try{curAudio.pause()}catch(e){}curAudio=null}
  const A=STAGE_ACTS;if(A.backoff)try{A.backoff()}catch(e){}
  ['#glider22','#tally23','#gatepond','#mixfeather','#pf'].forEach(s=>{const e=Qs(s);if(e&&s!=='#pf'&&s!=='#mixfeather')e.remove()});
  const ch=Qs('#choices');if(ch)ch.innerHTML='';
  const sc=Qs('#scene');if(sc)sc.style.scale='';
  document.body.classList.remove('pondon22','pfgone23');
  [Qs('#aara'),Qs('#mayil')].forEach(e=>{if(e){e.style.translate='';e.style.scale='';e.style.opacity='';e.classList.remove('out')}});
 }catch(e){}};
 document.addEventListener('click',ev=>{
  const b=ev.target.closest&&ev.target.closest('#prog');if(!b||!isPip()||typeof RUNLIST==='undefined'||!RUNLIST.length)return;
  const r=b.getBoundingClientRect(),f=Math.max(0,Math.min(.999,(ev.clientX-r.left)/r.width));
  window.__jump=Math.floor(f*RUNLIST.length);
  window.speechSynthesis&&speechSynthesis.cancel();
  quit=true;curEnd&&curEnd({kind:'silence'});paused=false;resumeR&&resumeR();
 },true);
})();
setInterval(()=>{try{document.body.classList.toggle('pipseek',isPip()&&!!document.querySelector('#stage.on,#stage.active,#stage[style*="block"]')||isPip()&&typeof RUNLIST!=='undefined'&&RUNLIST.length>0)}catch(e){}},500);

/* a painted feather keeps its colour to the end (orange stays orange in the tail) */
(function(){const t0=tail;tail=function(n){t0.apply(this,arguments);try{
 if(typeof EPD==='undefined'||!/ep01/.test(String(EPD.id||''))||!window.__mixcol)return;
 if(window.__mixIdx===undefined&&n>0)window.__mixIdx=n-1;
 const g=document.querySelector('#mayil #tail');if(!g)return;const im=g.querySelectorAll('image')[window.__mixIdx];
 if(im&&window.__mixcol!=='green')im.setAttribute('href','art/friends/feather-'+window.__mixcol+'.webp')}catch(e){}}})();
/* preview only: small build number so we can tell which copy is open */
(function(){if(/^(aaralive\.pages\.dev|localhost|127\.0\.0\.1)$/.test(location.hostname))return;const d=document.createElement('div');d.textContent='build v33 · sw 207';d.style.cssText='position:fixed;left:6px;bottom:4px;z-index:99999;font:11px/1 sans-serif;color:#000a;background:#fff9;padding:2px 6px;border-radius:6px;pointer-events:none';document.body.appendChild(d)})();

/* music must never stay silent: wake the audio engine before every beat, and let a counted board go away */
(function(){const b0=beat;beat=function(){try{if(actx&&actx.state!=='running')actx.resume()}catch(e){}return b0.apply(this,arguments)}})();
STAGE_ACTS.boardoff=async function(){const b=document.getElementById('board');if(!b)return;b.style.transition='opacity .5s';b.style.opacity='0';await new Promise(r=>setTimeout(r,550));b.innerHTML='';b.style.opacity='';b.style.transition=''};

/* v204: parent app-demo moments, YouTube (watch) version only */
(function(){'use strict';
 const Q=s=>document.querySelector(s),slp=ms=>new Promise(r=>setTimeout(r,ms));let ph=null;
 const IMG={tree:'art/demo/app-tree.jpg',patch:'art/demo/app-patch.jpg',pip:'art/demo/app-pip.jpg'};
 function mkPhone(src,cap){const st=Q('#stage');if(!st)return null;const d=document.createElement('div');d.id='phone24';
  d.innerHTML='<div class="pscr"><img src="'+src+'" alt=""><i class="tap"></i></div><b class="pcap">'+(cap||'')+'</b>';st.appendChild(d);return d}
 function tapAt(d,x,y){const t=d.querySelector('.tap');t.style.left=x+'%';t.style.top=y+'%';t.classList.remove('go');void t.offsetWidth;t.classList.add('go')}
 function show(d){requestAnimationFrame(()=>d.classList.add('in'))}
 async function hide(d){d.classList.remove('in');await slp(520);d.remove()}
 window.__phoneDemo=async function(mode){const st=Q('#stage');if(!st)return;
  if(mode==='badge'){const b=document.createElement('div');b.id='badge24';b.innerHTML='<span class="ic"><i></i></span><b>Play and tap in the app</b>';st.appendChild(b);requestAnimationFrame(()=>b.classList.add('in'));await slp(3200);b.classList.remove('in');await slp(450);b.remove();return}
  if(mode==='demo2'){document.body.classList.add('blur24');ph=mkPhone(IMG.tree,'');show(ph);(async()=>{const d=ph;await slp(700);d.querySelector('img').classList.add('zoomf');await slp(1500);tapAt(d,27,21);d.querySelector('img').classList.add('wig');await slp(1800);tapAt(d,27,21);await slp(1500);})();return}
  if(mode==='demo2end'){const d=ph;ph=null;if(d)await hide(d);document.body.classList.remove('blur24');return}
  if(mode==='demo3'){const d=mkPhone(IMG.tree,'Tap, find, hear Pip');ph=d;show(d);window.__d3=(async()=>{const im=d.querySelector('img');await slp(700);tapAt(d,27,21);await slp(2300);im.src=IMG.patch;tapAt(d,61,46);await slp(2800);im.src=IMG.pip;im.style.transformOrigin='50% 8%';im.style.transition='transform .6s';im.style.transform='scale(1.5)';await slp(700);tapAt(d,59,32);await slp(2100)})();return}
  if(mode==='demo3end'){try{await window.__d3}catch(e){}const d=ph;ph=null;if(d)await hide(d);return}
 };
})();
