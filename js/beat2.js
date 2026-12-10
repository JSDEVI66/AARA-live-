/* Aara Live: punchier dance music. On top of each friend's own style, add a big kid-party drum groove
   (punchy kick, handclaps on 2 and 4, shaker, tom fills every 4 bars) and a catchy 2-bar hook that repeats,
   so kids can bounce and shout along. All synthesized here; original, nothing copied. */
'use strict';
const HOOKS={ // semitones over the friend's root, 16 eighth-notes = 2 bars; 0 = rest
 pip:[12,12,16,19,0,19,16,12, 14,14,17,21,0,19,0,0], bunny:[12,0,12,14,16,0,16,0, 19,16,14,12,0,12,0,0],
 ziggy:[12,15,0,12,17,0,15,12, 10,0,12,0,15,0,12,0], jumbo:[12,0,16,0,19,0,16,0, 21,19,16,12,0,12,0,0],
 luna:[12,16,19,24,0,19,16,0, 14,17,21,24,0,21,0,0], rusty:[12,12,0,12,15,0,17,0, 19,0,17,15,12,0,12,0],
 tukku:[12,0,24,0,12,22,0,19, 12,0,24,0,15,0,12,0]};
const _beat12=beat;
beat=function(secs){_beat12(secs);try{
 const A=actx;if(!A)return;const k=Object.keys(SIDE).find(x=>SIDE[x]===SK||SIDE[x]===Object.getPrototypeOf(SK))||'pip',M=MUSIC[k]||MUSIC.pip;
 const b=60/M.bpm,e8=b/2,t0=A.currentTime+.05,beats=Math.ceil((secs+3)/b),H=HOOKS[k]||HOOKS.pip;
 const out=A.createGain(),cmp=A.createDynamicsCompressor();out.gain.value=.55;cmp.threshold.value=-14;cmp.ratio.value=6;out.connect(cmp).connect(A.destination);
 const nb=A.createBuffer(1,A.sampleRate*.4,A.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
 const tone=(type,f,t,d,v,to)=>{const x=A.createOscillator(),g=A.createGain();x.type=type;x.frequency.setValueAtTime(f,t);if(to)x.frequency.exponentialRampToValueAtTime(to,t+d*.5);env(g,t,.003,d,v);x.connect(g).connect(out);x.start(t);x.stop(t+d+.05)};
 const noise=(t,d,v,type,f,q)=>{const s=A.createBufferSource(),fl=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;fl.type=type;fl.frequency.value=f;if(q)fl.Q.value=q;env(g,t,.002,d,v);s.connect(fl).connect(g).connect(out);s.start(t);s.stop(t+d+.05)};
 const mid=m=>440*Math.pow(2,(m-69)/12);
 for(let i=0;i<beats;i++){const t=t0+i*b,bar=Math.floor(i/4),pos=i%4,fill=bar%4===3&&pos===3;
  if(!fill){tone('sine',160,t,.28,1,42);tone('triangle',900,t,.012,.25)}           // punchy kick + click
  if(pos===1||pos===3){for(const d of [0,.012,.024])noise(t+d,.12,.55,'bandpass',1400,1.2);noise(t,.18,.25,'highpass',3000)} // big handclap
  noise(t+e8,.05,.16,'highpass',7000);noise(t+e8*.5,.02,.06,'highpass',9000);noise(t+e8*1.5,.02,.06,'highpass',9000); // shaker/hats
  if(fill)[0,1,2,3].forEach(j=>tone('sine',[220,180,150,120][j],t+j*b/4,.16,.7,[160,130,110,90][j])); // tom fill
  if(bar>=2&&bar%2===0||bar>=2&&bar%2===1){const h0=(bar%2)*8;for(const s of [0,1]){const n=H[(h0+pos*2+s)%16];if(n){const tt=t+s*e8;tone('square',mid(M.root+n),tt,e8*.85,.07);tone('triangle',mid(M.root+n+12),tt,e8*.6,.05)}}}
 }
}catch(e){}};
