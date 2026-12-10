/* Aara Live: original dance music, a different style for each friend. All synthesized in the browser (WebAudio), nothing copied.
   bunny: soft and bouncy · pip: bright and fluttery · ziggy: funky jungle drums · jumbo: big brassy oompah · luna: dreamy and sparkly */
'use strict';
let BEATMS=500;
const MUSIC={
 bunny:{bpm:108,root:60,prog:[0,5,7,5],mel:[12,16,19,16,14,12,9,12, 12,16,19,21,19,16,14,16]},
 pip:{bpm:128,root:62,prog:[0,7,9,5],mel:[12,14,16,19,16,14,12,14, 19,21,24,21,19,16,14,16]},
 ziggy:{bpm:112,root:57,prog:[0,0,3,5],mel:[12,0,15,12,0,10,12,0, 15,17,15,12,10,0,12,0]},
 jumbo:{bpm:100,root:48,prog:[0,5,7,0],mel:[12,16,19,24,19,16,12,0, 14,17,21,24,21,17,14,0]},
 luna:{bpm:84,root:64,prog:[0,9,5,7],mel:[12,19,24,19,16,24,28,24, 12,19,23,19,16,23,26,23]},
};
beat=function(secs){try{
 actx=actx||new (window.AudioContext||window.webkitAudioContext)();
 const k=(typeof SK!=='undefined'&&Object.keys(SIDE).find(x=>SIDE[x]===SK))||'pip',M=MUSIC[k]||MUSIC.pip;
 const A=actx,t0=A.currentTime+.05,b=60/M.bpm,e8=b/2,e16=b/4,beats=Math.ceil((secs+3)/b);BEATMS=b*1000;
 const st=document.getElementById('stage');if(st)st.style.setProperty('--bt',(b)+'s');
 const out=A.createGain(),cmp=A.createDynamicsCompressor();out.gain.value=.5;out.connect(cmp).connect(A.destination);
 const nb=A.createBuffer(1,A.sampleRate*.5,A.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
 const tone=(type,f,t,d,v,o={})=>{const x=A.createOscillator(),g=A.createGain();x.type=type;x.frequency.setValueAtTime(f,t);if(o.to)x.frequency.exponentialRampToValueAtTime(o.to,t+d*.6);if(o.det)x.detune.value=o.det;
  let n=x;if(o.lp){const f2=A.createBiquadFilter();f2.type='lowpass';f2.frequency.value=o.lp;x.connect(f2);n=f2}env(g,t,o.a||.005,d,v);n.connect(g).connect(out);x.start(t);x.stop(t+(o.a||0)+d+.05)};
 const noise=(t,d,v,hp)=>{const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=hp;env(g,t,.002,d,v);s.connect(f).connect(g).connect(out);s.start(t);s.stop(t+d+.05)};
 const mid=m=>440*Math.pow(2,(m-69)/12);
 for(let i=0;i<beats;i++){const t=t0+i*b,bar=Math.floor(i/4),r=M.root+M.prog[bar%4],m1=M.mel[(i*2)%16],m2=M.mel[(i*2+1)%16];
  if(k==='bunny'){ // soft kick, shaker, bouncy marimba-like melody
   if(i%2===0)tone('sine',110,t,.2,.5,{to:50});noise(t+e8,.05,.12,6000);
   tone('triangle',mid(r-12),t,.25,.25);tone('triangle',mid(r-5),t+e8,.15,.15);
   if(bar>=1){tone('sine',mid(r+m1-12),t,.18,.28);tone('sine',mid(r+m1),t,.12,.08);if(i%2)tone('sine',mid(r+m2-12),t+e8,.16,.22)}
  }else if(k==='pip'){ // bright: four-on-the-floor, claps, fluttery 16th arpeggios
   tone('sine',150,t,.25,.8,{to:45});if(i%2)noise(t,.14,.45,1500);noise(t+e8,.03,.15,8000);
   tone('square',mid(r-24),t,.2,.12,{lp:900});tone('square',mid(r-24),t+e8,.1,.08,{lp:900});
   if(bar>=1)[0,4,7,12].forEach((s,j)=>tone('square',mid(r+s+12),t+j*e16,e16*.8,.07,{lp:3500}));
   if(bar>=2&&m1)tone('triangle',mid(r+m1),t,e8*.9,.18);
  }else if(k==='ziggy'){ // jungle drums: low tom, two congas, shaker, funky bass
   tone('sine',90,t,.22,.7,{to:55});if(i%4===2)tone('sine',90,t+e8,.18,.5,{to:55});
   tone('sine',260,t+e16,.12,.35,{to:220});tone('sine',340,t+e8+e16,.1,.3,{to:300});if(i%2)tone('sine',200,t+e8,.15,.4,{to:160});
   noise(t,.04,.12,5000);noise(t+e16*2,.04,.1,5000);
   const bl=[0,0,12,0,10,0,7,10][i%8];tone('sawtooth',mid(r-24+bl),t,.18,.2,{lp:700});tone('sawtooth',mid(r-24+bl),t+e8+e16,.1,.15,{lp:700});
   if(bar>=1&&m1)tone('triangle',mid(r+m1),t,e8*.8,.16);
  }else if(k==='jumbo'){ // oompah: tuba root-fifth on 1 and 3, brass stabs on 2 and 4, big drum, cymbal
   if(i%2===0){tone('sine',70,t,.35,.9,{to:40});tone('sawtooth',mid(r-12+(i%4?7:0)),t,.35,.3,{lp:500})}
   else{[0,4,7].forEach(s=>tone('sawtooth',mid(r+12+s),t,.18,.09,{lp:2200}));noise(t,.25,.18,4000)}
   if(bar>=1&&m1)tone('sawtooth',mid(r+m1+12),t,e8*.9,.12,{lp:2600});
  }else{ // luna: soft heartbeat kick, long pad chords, bell arpeggio, sparkles
   if(i%2===0)tone('sine',80,t,.3,.4,{to:45});
   if(i%4===0)[0,4,7,11].forEach(s=>{tone('sine',mid(r-12+s),t,b*3.6,.05,{a:.6,det:6});tone('sine',mid(r-12+s),t,b*3.6,.04,{a:.6,det:-6})});
   if(m1)tone('sine',mid(r+m1),t,b*1.4,.16);if(m2)tone('sine',mid(r+m2),t+e8,b*1.2,.12);
   if(i%4===3)[0,1,2].forEach(j=>tone('sine',mid(r+36+j*4),t+j*e16,.3,.05));
  }
 }
 const end=t0+beats*b;[0,4,7].forEach((s,j)=>tone('sine',mid(M.root+12+s),end+j*.08,.6,.22));
}catch(e){}};
