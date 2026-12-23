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
function star(x,cx,cy,r,rot,col){x.save();x.translate(cx,cy);x.rotate(rot);x.fillStyle=col;x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.38:r;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.closePath();x.fill();x.restore()}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
/* timeline from real clip lengths: hello, name, meet, soon, then end card 5 s */
function plan(d){const g=.15;let t=.15;const P={};P.hello=t;t+=d.hello+g;P.name=t;t+=d.name+g+.1;P.meet=t;t+=d.meet+g+.1;P.soon=t;t+=d.soon+.25;P.end=t;P.total=Math.max(13,t+5);P.endLen=P.total-t;P.d=d;return P}
function poseAt(T,t){
 const flap=(Math.floor(t*7)%2)?'talk':'neutral';
 const wave=(((t*3.3)%1)<.7)?'wave':'neutral';
 const inr=(a,l)=>t>=a&&t<a+l;
 if(t<T.hello+T.d.hello+.1)return wave;
 if(inr(T.name,T.d.name+.1))return (Math.floor(t*5)%2)?'cheer':'happy';
 if(inr(T.meet,T.d.meet))return (t-T.meet>T.d.meet-1.0)?'happy':((Math.floor(t*5)%3)?'explain':'talk');
 if(inr(T.soon,T.d.soon+.2))return wave;
 if(t>=T.end-.5)return wave;
 return 'neutral'}
function frame(x,t,S){const {A,T,bg,name}=S;x.drawImage(bg,0,0);
 // Aara geometry
 const k=ease.out(clamp((t-(T.end-.5))/.5,0,1));const end=t>=T.end-.5;
 let h=940-(940-640)*k,cx=W*.5,top=540+(885-540)*k;
 const jump=(t>=T.name&&t<T.name+.45)?-70*Math.sin((t-T.name)/.45*Math.PI):0;const bob=Math.sin(t*3)*8+jump;const sway=(poseAt(T,t)==='wave')?Math.sin(t*9)*.035:0;
 let pop=clamp(t/.45,0,1),sc=.7+.3*ease.back(pop);
 const p=poseAt(T,t);const im=A[p]||A.neutral;const w=h*im.width/im.height;
 x.save();x.translate(cx,top+h+bob);x.rotate(sway);x.scale(sc,sc);x.drawImage(im,-w/2,-h,w,h);x.restore();
 // sparkles in the opening
 for(let i=0;i<9;i++){const a=i*2.4,ph=t-i*.08;if(ph<0||ph>1.4)continue;const side=i%2?1:-1,px=W/2+side*(370+((i*53)%120)),py=top+h*(.08+((i*5)%9)*.09)+Math.sin(t*2+i)*14;const s=Math.sin(clamp(ph/1.4,0,1)*Math.PI);star(x,px,py,34*s+6,t*2+i,COL[i%COL.length]+'cc')}
 // name letters
 const tn=T.name;if(t>=tn-.05&&t<T.end+.6){const L=[...name],n=L.length;let fs=340;x.font='700 '+fs+'px NVFredoka, Fredoka, Quicksand, sans-serif';let tw=x.measureText(name).width;if(tw>960){fs=Math.floor(fs*960/tw);x.font='700 '+fs+'px NVFredoka, Fredoka, sans-serif';tw=x.measureText(name).width}
  const pulse=1+.1*Math.sin(clamp((t-tn-.1)/.5,0,1)*Math.PI);const shrink=pulse*(t>T.end-.3?1-ease.out(clamp((t-(T.end-.3))/.5,0,1)):1);
  let cxx=(W-tw)/2,by=420;x.textBaseline='alphabetic';x.lineJoin='round';
  x.save();x.translate(W/2,by-fs*.35);x.scale(shrink,shrink);x.translate(-W/2,-(by-fs*.35));
  L.forEach((ch,i)=>{const t0=tn+i*Math.min(.16,.9/n),pp=clamp((t-t0)/.35,0,1);if(pp<=0){cxx+=x.measureText(ch).width;return}const s=ease.back(pp),cw=x.measureText(ch).width;
   x.save();x.translate(cxx+cw/2,by-fs*.35);x.scale(s,s);x.lineWidth=fs*.09;x.strokeStyle='#fff';x.fillStyle=COL[i%COL.length];x.strokeText(ch,-cw/2,fs*.35);x.fillText(ch,-cw/2,fs*.35);x.restore();cxx+=cw});x.restore()}
 // sparkle burst when the name is said
 if(t>=T.name&&t<T.name+1.1){const q=(t-T.name)/1.1;for(let i=0;i<18;i++){const ang=i/18*Math.PI*2+i*.3,r=120+ease.out(q)*(300+(i%3)*90);star(x,W/2+Math.cos(ang)*r*1.5,420-120+Math.sin(ang)*r*.55,(30+(i%4)*8)*(1-q),t*3+i,COL[i%COL.length])}}
 // end card (middle band only)
 if(t>=T.end-.1){const e=ease.out(clamp((t-T.end+.1)/.5,0,1));x.save();x.globalAlpha=e;x.translate(0,(1-e)*40);
  rr(x,60,190,W-120,640,50);x.fillStyle='#ffffffe9';x.fill();x.lineWidth=6;x.strokeStyle='#f4a340';x.stroke();
  x.textAlign='center';x.fillStyle='#8a6a3a';x.font='700 42px NVFredoka, Fredoka, sans-serif';x.fillText('For parents',W/2,255);
  x.fillStyle='#3b3b3b';x.font='700 66px NVFredoka, Fredoka, sans-serif';x.fillText('Make one for your child.',W/2,345);x.fillStyle='#e8892b';x.fillText('Free!',W/2,425);
  x.fillStyle='#2a7fb8';x.font='700 76px NVFredoka, Fredoka, sans-serif';x.fillText('aaralive.pages.dev',W/2,540);
  x.fillStyle='#7a5ba8';x.font='700 54px NVFredoka, Fredoka, sans-serif';x.fillText('Follow Aara Live',W/2,630);
  x.fillStyle='#5b5b5b';x.font='700 40px NVFredoka, Fredoka, sans-serif';x.fillText('for free stories, games',W/2,695);x.fillText('and colouring sheets',W/2,748);
  x.restore();x.textAlign='start'}
}
async function load(base,look,nameClipUrl,extra){base=base||'';await loadFont(base);
 const A={};await Promise.all(POSES.map(async p=>A[p]=await img(base+'art/aara/'+look+'-'+p+'.webp')));
 return {A,bg:await img(base+'art/namevideo/bg.jpg')}}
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
 const dest=ac.createMediaStreamDestination(),t0=ac.currentTime+.12;
 [['hello',T.hello],['name',T.name],['meet',T.meet],['soon',T.soon]].forEach(([k,at])=>{const s=ac.createBufferSource();s.buffer=B[k];s.connect(dest);s.start(t0+at)});
 music(ac,dest,t0,T.total);
 const st=c.captureStream(FPS);dest.stream.getAudioTracks().forEach(tr=>st.addTrack(tr));
 const mr=new MediaRecorder(st,{mimeType:mime,videoBitsPerSecond:o.bitrate||5e6,audioBitsPerSecond:128000});const ch=[];mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
 const stopped=new Promise(r=>mr.onstop=r);mr.start(500);const start=performance.now()+120;
 await new Promise(res=>{(function f(){const t=(performance.now()-start)/1000;frame(x,Math.max(0,t),S);if(o.onProgress)o.onProgress(clamp(t/T.total,0,1));if(t<T.total)requestAnimationFrame(f);else res()})()});
 mr.stop();await stopped;ac.close();
 return {blob:new Blob(ch,{type:mime.split(';')[0]}),ext,mime,seconds:T.total}}
window.NameVideo={W,H,make,frame,load,plan,pickMime,decode,CLIPS};
})();
