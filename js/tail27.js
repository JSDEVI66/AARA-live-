/* Pip v37 (Dec 27): every feather Pip gets lands on his tail and stays there, so the tail grows 1 to 10 through the story.
   The ten feathers are cut from Pip's own full-tail picture (art/open26/proud.webp), so ten look as full as in the opening.
   Classic script, loaded last. Pip's body stays the tail-less pose; the tail is drawn behind him. */
'use strict';
(function(){
 /* ten whole feathers on one open arc from low left, over the shoulders, to low right (the head sits in the gap at the top).
    Fewer than ten are spread evenly over the same ten places and slide along as more arrive, so every eye spot stays whole and countable. */
 const SLOT=[-128,-105.5,-83,-60.5,-38,38,60.5,83,105.5,128];
 const CX=110,CY=172,RE=105;
 const NS='http://www.w3.org/2000/svg';
 const isPip=()=>typeof SK!=='undefined'&&SK&&SK.name==='Pip'&&SK.meter==='fan';
 const slotsFor=n=>Array.from({length:n},(_,k)=>k);   /* fill from one side, low left over the top to low right; feathers already there never move */
 let shown=0;
 const _tail=tail;
 const ctr=a=>{const r=a*Math.PI/180;return [CX+Math.sin(r)*RE,CY-Math.cos(r)*RE]};
 function feather(ang){const w=document.createElementNS(NS,'g'),f=document.createElementNS(NS,'g');
  w.setAttribute('class','tf27');f.setAttribute('transform','translate('+CX+' '+CY+') rotate('+ang+')');f.dataset.a=ang;
  f.innerHTML='<path d="M0 -50 L0 0" stroke="#e6c21a" stroke-width="3" fill="none"/><image href="art/friends/feather.webp" x="-28" y="-146" width="56" height="100"/>';
  w.appendChild(f);return w}
 function slide(w,to){const f=w.firstChild,from=+f.dataset.a;if(from===to)return;const t0=performance.now();
  (function step(t){const k=Math.min(1,(t-t0)/700),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,a=from+(to-from)*e;f.setAttribute('transform','translate('+CX+' '+CY+') rotate('+a+')');f.dataset.a=a;if(k<1)requestAnimationFrame(step)})(t0)}
 /* screen position of tail slot k (0 to 9), for feathers that fly to Pip and for the 1-to-10 numbers */
 window.__tailSlotXY=function(k,re){const g=document.querySelector('#mayil #tail');if(!g||!g.ownerSVGElement)return null;const ctm=g.getScreenCTM();if(!ctm)return null;const a=SLOT[Math.max(0,Math.min(9,k))]*Math.PI/180,R=re||RE;const pt=g.ownerSVGElement.createSVGPoint();pt.x=CX+Math.sin(a)*R;pt.y=CY-Math.cos(a)*R;const q=pt.matrixTransform(ctm);return [q.x,q.y]};
 tail=function(n){
  if(!isPip())return _tail.apply(this,arguments);
  const g=document.querySelector('#mayil #tail');if(!g)return;
  g.removeAttribute('class');g.style.display='';
  const fresh=[];const old=shown;n=Math.max(0,Math.min(10,n|0));
  if(n<old||g.children.length!==old){g.innerHTML='';shown=0}
  const sl=slotsFor(n);
  const have=[...g.children];
  for(let k=have.length;k<n;k++){const im=feather(SLOT[sl[k]]);g.appendChild(im);fresh.push([im,[ctr(SLOT[sl[k]])[0]-36,ctr(SLOT[sl[k]])[1]-36,72,72],k-old])}
    shown=n;
  if(old<n){fresh.forEach(a=>landFeather(a[0],a[1],Math.max(0,a[2])));fadeBoard()}
 };
 /* the feathers shown in the tree/bush picture leave it as they fly to Pip, so they never hang there once they are back on his tail */
 function fadeBoard(){try{const b=document.querySelector('#board');if(!b)return;
   [...b.children].forEach(v=>{if(v.__fd)return;v.__fd=1;v.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-16px) scale(.6)'}],{duration:700,delay:300,fill:'forwards'})});
   /* the empty paint card melts away with its last feather (background only: fading the whole board stalls the story) */
   if(b.classList.contains('onmix')){setTimeout(()=>{b.classList.add('cardgone');if(!b.__mo){b.__mo=new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&!n.__fd))){b.classList.remove('cardgone')}});b.__mo.observe(b,{childList:true})}},500)}}catch(e){}}
 /* the new feather flies in from the picture it was found in (the board, or the tree) and lands on the tail */
 function landFeather(im,m,k){try{
  if(window.__noLand){im.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1.15)',offset:.6},{opacity:1,transform:'none'}],{duration:320});im.animate([{filter:'drop-shadow(0 0 0 #ffd257)'},{filter:'drop-shadow(0 0 10px #ffd257)',offset:.5},{filter:'none'}],{duration:900});return}
  const svg=im.ownerSVGElement,st=document.querySelector('#stage');if(!svg||!st)return;
  /* if Pip is not in the shot (a close-up of the carrot patch, say) the feather waits and lands the moment he is back on screen */
  const mm=document.querySelector('#mayil'),gone=()=>mm&&(mm.style.visibility==='hidden'||st.classList.contains('nochars22'));
  if(gone()&&!im.__w){im.__w=1;im.style.opacity='0';let n=0;const iv=setInterval(()=>{if(!gone()||++n>200){clearInterval(iv);im.style.opacity='';setTimeout(()=>landFeather(im,m,k),350)}},100);return}
  const ctm=svg.getScreenCTM();if(!ctm)return;const inv=ctm.inverse();
  const b=document.querySelector('#board'),sr=st.getBoundingClientRect();let sx=sr.left+sr.width*.38,sy=sr.top+sr.height*.3;
  if(b){const r=b.getBoundingClientRect();if(r.width>20&&r.height>10){sx=r.left+r.width/2;sy=r.top+r.height/2}}
  const pt=svg.createSVGPoint();pt.x=sx;pt.y=sy;const u=pt.matrixTransform(inv);
  const cx=m[0]+m[2]/2,cy=m[1]+m[3]/2,dx=u.x-cx,dy=u.y-cy;
  im.style.transformBox='fill-box';im.style.transformOrigin='50% 50%';
  im.animate([{transform:`translate(${dx}px,${dy}px) scale(.35) rotate(${k%2?-40:40}deg)`,opacity:0},{transform:`translate(${dx*.45}px,${dy*.45-30}px) scale(.7) rotate(${k%2?-20:20}deg)`,opacity:1,offset:.45},{transform:'translate(0,0) scale(1.12) rotate(0deg)',opacity:1,offset:.85},{transform:'none',opacity:1}],{duration:900,delay:k*240,easing:'ease-in-out',fill:'backwards'});
  im.animate([{filter:'drop-shadow(0 0 0 #ffd257)'},{filter:'drop-shadow(0 0 10px #ffd257)',offset:.85},{filter:'none'}],{duration:1300,delay:k*240});
  if(typeof sfx==='function')try{sfx('chime')}catch(e){}
 }catch(e){}}
 /* a full-tail body picture must never replace the tail-less one once feathers are coming back: the tail is the layer behind him */
 const _pipTail=pipTail;
 pipTail=function(on){if(on&&typeof feathers!=='undefined'&&feathers>0&&isPip())return _pipTail(false);return _pipTail(on)};
 /* the tail starts empty again when a game starts */
 const _useSide=useSide;useSide=function(k){shown=0;const r=_useSide.apply(this,arguments);try{document.body.classList.toggle('pipside27',isPip())}catch(e){}return r};
})();
