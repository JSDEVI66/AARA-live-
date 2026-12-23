/* Aara says hi: makes a ~13 s 9:16 video on the phone itself (canvas + WebAudio + MediaRecorder).
   The name never leaves the device. Used by the app (Parents > Aara says hi) and by the keyframe tester. */
(function(){
const W=1080,H=1920,FPS=30;
const POSES=['wave','talk','happy','neutral','cheer'];
const CLIPS={hello:'audio/namevideo/aara-hello.mp3',meet:'audio/namevideo/aara-meet.mp3',soon:'audio/namevideo/aara-soon.mp3'};
const COL=['#ff8fa3','#ffb347','#7bc96f','#5bb8e8','#b58be0','#ff9f6b'];
function img(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('img '+src));i.src=src})}
const ease={out:t=>1-Math.pow(1-t,3),back:t=>{const c=2.2;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let fontP=null;function loadFont(base){return fontP||(fontP=(async()=>{try{const f=new FontFace('NVFredoka','url('+base+'fonts/fredoka-700.ttf)',{weight:'700'});await f.load();document.fonts.add(f)}catch(e){}})())}
function makeBg(){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#cfeaf7');g.addColorStop(.45,'#fdeccf');g.addColorStop(1,'#fbd9b0');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#ffffffb0';[[180,300,90],[760,220,110],[900,520,70],[120,640,60]].forEach(([cx,cy,r])=>{x.beginPath();x.arc(cx,cy,r,0,7);x.arc(cx+r*.9,cy+8,r*.75,0,7);x.arc(cx-r*.9,cy+10,r*.65,0,7);x.fill()});
 x.fillStyle='#bfe3a8';x.beginPath();x.moveTo(0,1180);x.quadraticCurveTo(300,1090,620,1170);x.quadraticCurveTo(880,1230,W,1130);x.lineTo(W,H);x.lineTo(0,H);x.fill();
 x.fillStyle='#a6d68f';x.beginPath();x.moveTo(0,1300);x.quadraticCurveTo(360,1220,700,1290);x.quadraticCurveTo(900,1330,W,1260);x.lineTo(W,H);x.lineTo(0,H);x.fill();
 return c}
function star(x,cx,cy,r,rot,col){x.save();x.translate(cx,cy);x.rotate(rot);x.fillStyle=col;x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.38:r;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.closePath();x.fill();x.restore()}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
/* timeline from real clip lengths: hello, name, meet, soon, then end card 5 s */
function plan(d){const g=.15;let t=.15;const P={};P.hello=t;t+=d.hello+g;P.name=t;t+=d.name+g+.1;P.meet=t;t+=d.meet+g+.1;P.soon=t;t+=d.soon+.25;P.end=t;P.total=Math.max(13,t+5);P.endLen=P.total-t;P.d=d;return P}
function poseAt(T,t,lang){ // returns pose name, seconds into it
 const flap=(Math.floor(t*7)%2)?'talk':'neutral';
 const wave=(Math.floor(t*4)%2)?'wave':'neutral';
 const inr=(a,l)=>t>=a&&t<a+l;
 if(t<T.hello+T.d.hello)return t<T.hello?'wave':'wave';
 if(inr(T.name,T.d.name))return flap;
 if(inr(T.meet,T.d.meet))return (t-T.meet>T.d.meet-1.2)?'happy':flap;
 if(inr(T.soon,T.d.soon))return wave;
 if(t>=T.end-.5)return (Math.floor(t*1.6)%2)?'wave':'neutral';
 return 'neutral'}
function frame(x,t,S){const {A,T,bg,name}=S;x.drawImage(bg,0,0);
 // Aara geometry
 const k=ease.out(clamp((t-(T.end-.5))/.5,0,1));const end=t>=T.end-.5;
 let h=760-(760-460)*k,cx=W*.5,top=480+(900-480)*k;
 const bob=Math.sin(t*3)*8;
 let pop=clamp(t/.45,0,1),sc=.7+.3*ease.back(pop);
 const p=poseAt(T,t);const im=A[p]||A.neutral;const w=h*im.width/im.height;
 x.save();x.translate(cx,top+h+bob);x.scale(sc,sc);x.drawImage(im,-w/2,-h,w,h);x.restore();
 // sparkles in the opening
 for(let i=0;i<9;i++){const a=i*2.4,ph=t-i*.08;if(ph<0||ph>1.4)continue;const side=i%2?1:-1,px=W/2+side*(370+((i*53)%120)),py=top+h*(.08+((i*5)%9)*.09)+Math.sin(t*2+i)*14;const s=Math.sin(clamp(ph/1.4,0,1)*Math.PI);star(x,px,py,34*s+6,t*2+i,COL[i%COL.length]+'cc')}
 // name letters
 const tn=T.name;if(t>=tn-.05&&t<T.end+.6){const L=[...name],n=L.length;let fs=270;x.font='700 '+fs+'px NVFredoka, Fredoka, Quicksand, sans-serif';let tw=x.measureText(name).width;if(tw>900){fs=Math.floor(fs*900/tw);x.font='700 '+fs+'px NVFredoka, Fredoka, sans-serif';tw=x.measureText(name).width}
  const shrink=t>T.end-.3?1-ease.out(clamp((t-(T.end-.3))/.5,0,1)):1;
  let cxx=(W-tw)/2,by=340;x.textBaseline='alphabetic';x.lineJoin='round';
  x.save();x.translate(W/2,by-fs*.35);x.scale(shrink,shrink);x.translate(-W/2,-(by-fs*.35));
  L.forEach((ch,i)=>{const t0=tn+i*Math.min(.16,.9/n),pp=clamp((t-t0)/.35,0,1);if(pp<=0){cxx+=x.measureText(ch).width;return}const s=ease.back(pp),cw=x.measureText(ch).width;
   x.save();x.translate(cxx+cw/2,by-fs*.35);x.scale(s,s);x.lineWidth=fs*.09;x.strokeStyle='#fff';x.fillStyle=COL[i%COL.length];x.strokeText(ch,-cw/2,fs*.35);x.fillText(ch,-cw/2,fs*.35);x.restore();cxx+=cw});x.restore()}
 // end card (middle band only)
 if(t>=T.end-.1){const e=ease.out(clamp((t-T.end+.1)/.5,0,1));x.save();x.globalAlpha=e;x.translate(0,(1-e)*40);
  rr(x,70,190,W-140,640,50);x.fillStyle='#ffffffe6';x.fill();x.lineWidth=6;x.strokeStyle='#f4a340';x.stroke();
  x.textAlign='center';x.fillStyle='#8a6a3a';x.font='700 46px NVFredoka, Fredoka, sans-serif';x.fillText('For parents',W/2,270);
  x.fillStyle='#3b3b3b';x.font='700 68px NVFredoka, Fredoka, sans-serif';x.fillText('Make one for your child.',W/2,400);x.fillStyle='#e8892b';x.fillText('Free!',W/2,490);
  x.fillStyle='#2a7fb8';x.font='700 76px NVFredoka, Fredoka, sans-serif';x.fillText('aaralive.pages.dev',W/2,640);
  x.fillStyle='#7a5ba8';x.font='700 56px NVFredoka, Fredoka, sans-serif';x.fillText('Follow Aara Live',W/2,750);x.restore();x.textAlign='start'}
}
async function load(base,look,nameClipUrl,extra){base=base||'';await loadFont(base);
 const A={};await Promise.all(POSES.map(async p=>A[p]=await img(base+'art/aara/'+look+'-'+p+'.webp')));
 return {A,bg:makeBg()}}
async function decode(ac,url){const r=await fetch(url);if(!r.ok)throw new Error('clip '+url+' '+r.status);return ac.decodeAudioData(await r.arrayBuffer())}
function music(ac,out,t0,len){ // soft music-box lullaby, made in code
 const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46],g=ac.createGain();g.gain.value=.05;g.connect(out);
 for(let i=0;i*.5<len;i++){const f=notes[i%8]*(i%16>7?.75:1);const o=ac.createOscillator(),e=ac.createGain();o.type='triangle';o.frequency.value=f;e.gain.setValueAtTime(0,t0+i*.5);e.gain.linearRampToValueAtTime(1,t0+i*.5+.01);e.gain.exponentialRampToValueAtTime(.001,t0+i*.5+.9);o.connect(e);e.connect(g);o.start(t0+i*.5);o.stop(t0+i*.5+1)}}
function pickMime(){const c=['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];return window.MediaRecorder?c.find(t=>MediaRecorder.isTypeSupported(t)):null}
/* make({name, look:'girl'|'boy', nameClip:url, base:'', onProgress(0..1)}) -> {blob, ext, mime, seconds} */
async function make(o){const base=o.base||'',look=o.look||'girl';const mime=pickMime();if(!mime)throw new Error('no-recorder');
 const ext=mime.startsWith('video/mp4')?'mp4':'webm';
 const AC=window.AudioContext||window.webkitAudioContext,ac=new AC();await ac.resume();
 const S=await load(base,look);S.name=o.name;
 const B={};await Promise.all(Object.keys(CLIPS).map(async k=>B[k]=await decode(ac,base+CLIPS[k])));B.name=await decode(ac,o.nameClip);
 const T=plan({hello:B.hello.duration,name:B.name.duration,meet:B.meet.duration,soon:B.soon.duration});S.T=T;
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');frame(x,0,S);
 const dest=ac.createMediaStreamDestination(),t0=ac.currentTime+.4;
 [['hello',T.hello],['name',T.name],['meet',T.meet],['soon',T.soon]].forEach(([k,at])=>{const s=ac.createBufferSource();s.buffer=B[k];s.connect(dest);s.start(t0+at)});
 music(ac,dest,t0,T.total);
 const st=c.captureStream(FPS);dest.stream.getAudioTracks().forEach(tr=>st.addTrack(tr));
 const mr=new MediaRecorder(st,{mimeType:mime,videoBitsPerSecond:o.bitrate||8e6,audioBitsPerSecond:128000});const ch=[];mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
 const stopped=new Promise(r=>mr.onstop=r);mr.start(500);const start=performance.now()+400;
 await new Promise(res=>{(function f(){const t=(performance.now()-start)/1000;frame(x,Math.max(0,t),S);if(o.onProgress)o.onProgress(clamp(t/T.total,0,1));if(t<T.total)requestAnimationFrame(f);else res()})()});
 mr.stop();await stopped;ac.close();
 return {blob:new Blob(ch,{type:mime.split(';')[0]}),ext,mime,seconds:T.total}}
window.NameVideo={W,H,make,frame,load,plan,pickMime,decode,CLIPS};
})();
