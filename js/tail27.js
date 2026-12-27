/* Pip v37 (Dec 27): every feather Pip gets lands on his tail and stays there, so the tail grows 1 to 10 through the story.
   The ten feathers are cut from Pip's own full-tail picture (art/open26/proud.webp), so ten look as full as in the opening.
   Classic script, loaded last. Pip's body stays the tail-less pose; the tail is drawn behind him. */
'use strict';
(function(){
 const ANG=[-116,-96,-76,-56,-36,36,56,76,96,116];   /* ten whole feathers in an open fan around Pip, five a side */
 const ORD=[2,7,1,8,3,6,0,9,4,5];   /* middle ones first, then outwards, so every early feather sits where it can be seen and counted */
 const CX=110,CY=172,R=88;
 const M=ANG.map(a=>{const r=a*Math.PI/180,x=CX+Math.sin(r)*R,y=CY-Math.cos(r)*R;return [x-36,y-36,72,72]});
 const NS='http://www.w3.org/2000/svg';
 const isPip=()=>typeof SK!=='undefined'&&SK&&SK.name==='Pip'&&SK.meter==='fan';
 let shown=0;
 const _tail=tail;
 /* one whole feather, drawn pointing up from (0,0): fuzzy yellow tip, green blade, big yellow eye with a blue ring and a deep blue centre, like Pip's own tail */
 function defs(svg){if(svg.querySelector('#tf27d'))return;const d=document.createElementNS(NS,'defs');d.id='tf27d';
  d.innerHTML='<linearGradient id="tf27b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1f9d3a"/><stop offset=".55" stop-color="#3cc21c"/><stop offset=".85" stop-color="#b6e11a"/><stop offset="1" stop-color="#f4e21c"/></linearGradient>'+
  '<radialGradient id="tf27e" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe94a"/><stop offset="1" stop-color="#f4c400"/></radialGradient>';
  svg.insertBefore(d,svg.firstChild)}
 function feather(ang){const w=document.createElementNS(NS,'g'),f=document.createElementNS(NS,'g');
  w.setAttribute('class','tf27');f.setAttribute('transform','translate('+CX+' '+CY+') rotate('+ang+')');
  f.innerHTML='<image href="art/friends/feather.webp" x="-33" y="-125" width="66" height="118"/>';
  w.appendChild(f);return w}
 tail=function(n){
  if(!isPip())return _tail.apply(this,arguments);
  const g=document.querySelector('#mayil #tail');if(!g)return;
  g.removeAttribute('class');g.style.display='';defs(g.ownerSVGElement);
  const fresh=[];const old=shown;n=Math.max(0,Math.min(10,n|0));
  if(n<old||g.children.length!==old){g.innerHTML='';shown=0}
  /* wider ones go in first so the middle ones sit on top of them */
  for(let k=shown;k<n;k++){const i=ORD[k],im=feather(ANG[i]);im.dataset.i=i;g.appendChild(im);fresh.push([im,M[i],k-shown])}
  [...g.children].sort((a,b)=>Math.abs(ANG[+b.dataset.i])-Math.abs(ANG[+a.dataset.i])).forEach(c=>g.appendChild(c));
  shown=n;
  if(old<n){fresh.forEach(a=>landFeather(a[0],a[1],a[2]));fadeBoard()}
 };
 /* the feathers shown in the tree/bush picture leave it as they fly to Pip, so they never hang there once they are back on his tail */
 function fadeBoard(){try{const b=document.querySelector('#board');if(!b)return;b.querySelectorAll('svg,img').forEach(v=>{if(!(v.querySelector&&v.querySelector('use[href="#fe"]'))&&!/feather/.test(v.getAttribute('src')||''))return;
   const mm=document.querySelector('#mayil'),gone=mm&&(mm.style.visibility==='hidden'||document.querySelector('#stage').classList.contains('nochars22'));
   const go=()=>{v.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-14px) scale(.6)'}],{duration:800,delay:250,fill:'forwards'});setTimeout(()=>{v.style.visibility='hidden'},1100)};
   go()})}catch(e){}}
 /* the new feather flies in from the picture it was found in (the board, or the tree) and lands on the tail */
 function landFeather(im,m,k){try{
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
  im.animate([{transform:`translate(${dx}px,${dy}px) scale(.35) rotate(${k%2?-40:40}deg)`,opacity:0},{transform:`translate(${dx*.45}px,${dy*.45-30}px) scale(.7) rotate(${k%2?-20:20}deg)`,opacity:1,offset:.45},{transform:'translate(0,0) scale(1.12) rotate(0deg)',opacity:1,offset:.85},{transform:'none',opacity:1}],{duration:900,delay:k*110,easing:'ease-in-out',fill:'backwards'});
  im.animate([{filter:'drop-shadow(0 0 0 #ffd257)'},{filter:'drop-shadow(0 0 10px #ffd257)',offset:.85},{filter:'none'}],{duration:1300,delay:k*110});
  if(typeof sfx==='function')try{sfx('chime')}catch(e){}
 }catch(e){}}
 /* a full-tail body picture must never replace the tail-less one once feathers are coming back: the tail is the layer behind him */
 const _pipTail=pipTail;
 pipTail=function(on){if(on&&typeof feathers!=='undefined'&&feathers>0&&isPip())return _pipTail(false);return _pipTail(on)};
 /* the tail starts empty again when a game starts */
 const _useSide=useSide;useSide=function(k){shown=0;return _useSide.apply(this,arguments)};
})();
