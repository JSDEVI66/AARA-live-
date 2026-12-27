/* Pip v37 (Dec 27): every feather Pip gets lands on his tail and stays there, so the tail grows 1 to 10 through the story.
   The ten feathers are cut from Pip's own full-tail picture (art/open26/proud.webp), so ten look as full as in the opening.
   Classic script, loaded last. Pip's body stays the tail-less pose; the tail is drawn behind him. */
'use strict';
(function(){
 const M=[[4.43,67.99,59.43,58.56],[1.83,104.63,43.85,39.81],[-12.88,131.17,77.31,29.71],[-12.88,156.26,87.12,31.16],[-12.88,170.69,83.95,60.29],[146.64,68.85,58.27,57.98],[164.82,106.07,42.69,38.94],[146.36,131.74,76.16,29.14],[135.11,156.26,87.99,30.87],[136.84,169.82,86.25,61.73]];
 const ORD=[2,7,1,6,3,8,0,5,4,9];   /* middle pair first, then up and down, so 5 reads as a small fan */
 const NS='http://www.w3.org/2000/svg';
 M.forEach((_,i)=>{const im=new Image();im.src='art/friends/tail/t'+i+'.webp'});
 const isPip=()=>typeof SK!=='undefined'&&SK&&SK.name==='Pip'&&SK.meter==='fan';
 let shown=0;
 const _tail=tail;
 tail=function(n){
  if(!isPip())return _tail.apply(this,arguments);
  const g=document.querySelector('#mayil #tail');if(!g)return;
  g.removeAttribute('class');g.style.display='';
  const old=shown;n=Math.max(0,Math.min(10,n|0));
  if(n<old||g.children.length!==old){g.innerHTML='';shown=0}
  for(let k=shown;k<n;k++){const i=ORD[k],m=M[i];
   const im=document.createElementNS(NS,'image');im.setAttribute('href','art/friends/tail/t'+i+'.webp');
   im.setAttribute('x',m[0]);im.setAttribute('y',m[1]);im.setAttribute('width',m[2]);im.setAttribute('height',m[3]);im.setAttribute('class','tf27');
   g.appendChild(im);
   if(old<n&&old>0||old===0&&n>0){landFeather(im,m,k-shown)}
  }
  shown=n;
 };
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
  im.animate([{transform:`translate(${dx}px,${dy}px) scale(.35) rotate(${k%2?-40:40}deg)`,opacity:0},{transform:`translate(${dx*.45}px,${dy*.45-30}px) scale(.7) rotate(${k%2?-20:20}deg)`,opacity:1,offset:.45},{transform:'translate(0,0) scale(1.12) rotate(0deg)',opacity:1,offset:.85},{transform:'none',opacity:1}],{duration:900,delay:k*110,easing:'ease-in-out',fill:'both'});
  im.animate([{filter:'drop-shadow(0 0 0 #ffd257)'},{filter:'drop-shadow(0 0 10px #ffd257)',offset:.85},{filter:'none'}],{duration:1300,delay:k*110});
  if(typeof sfx==='function')try{sfx('chime')}catch(e){}
 }catch(e){}}
 /* a full-tail body picture must never replace the tail-less one once feathers are coming back: the tail is the layer behind him */
 const _pipTail=pipTail;
 pipTail=function(on){if(on&&typeof feathers!=='undefined'&&feathers>0&&isPip())return _pipTail(false);return _pipTail(on)};
 /* the tail starts empty again when a game starts */
 const _useSide=useSide;useSide=function(k){shown=0;return _useSide.apply(this,arguments)};
})();
