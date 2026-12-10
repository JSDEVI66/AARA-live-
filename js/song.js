/* Aara Live: sing-along with a real tune. When a "sing" step has a tune, a soft original backing groove plays
   the whole time, a bell plays each line's melody note-for-note (one note per word sound) so kids can sing it,
   the friend says the line in rhythm, then it is the child's turn with the bell, and a catchy hook repeats
   after every two lines. All music is original and made live in the browser (no recordings). */
'use strict';
const midiHz=m=>440*Math.pow(2,(m-69)/12);
function songCtx(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();return actx}
function backing(bpm,chords){ // returns stop(); schedules 2 bars ahead
 try{const A=songCtx(),out=A.createGain();out.gain.value=.32;out.connect(A.destination);
  const b=60/bpm,nb=A.createBuffer(1,A.sampleRate*.3,A.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
  const tone=(type,f,t,d,v,f2)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.5);env(g,t,.008,d,v);o.connect(g).connect(out);o.start(t);o.stop(t+d+.05)};
  const noise=(t,d,v,hp)=>{const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=hp;env(g,t,.002,d,v);s.connect(f).connect(g).connect(out);s.start(t);s.stop(t+d+.05)};
  let next=A.currentTime+.05,bar=0,live=true;
  const fill=()=>{if(!live)return;while(next<A.currentTime+2.5){const ch=chords[bar%chords.length];
   for(let i=0;i<4;i++){const t=next+i*b;
    if(i%2===0)tone('sine',140,t,.25,.8,50);else{noise(t,.12,.35,1800)}
    noise(t,.03,.12,8000);noise(t+b/2,.03,.18,8000);
    tone('triangle',midiHz(ch[0]-12),t,b*.8,.35);
    if(i===0||i===2)ch.forEach(n=>tone('sine',midiHz(n),t+b/2,b*.4,.07))}
   next+=4*b;bar++}
   setTimeout(fill,500)};
  fill();return Object.assign(()=>{live=false;out.gain.setTargetAtTime(.0001,A.currentTime,.3)},{mute:v=>out.gain.setTargetAtTime(v?.0001:.32,A.currentTime,.1)})}catch(e){return Object.assign(()=>{},{mute:()=>{}})}}
function bell(tune,bpm){ // tune: [[midi,eighths],...] -> plays, returns ms
 try{const A=songCtx(),e=60/bpm/2;let t=A.currentTime+.05;
  for(const [n,d] of tune){if(n){for(const [m,v,ty] of [[n,.22,'triangle'],[n+12,.06,'sine']]){const o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.value=midiHz(m);
     g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.2,d*e*.95));o.connect(g).connect(A.destination);o.start(t);o.stop(t+d*e+.1)}}
   t+=d*e}
  return tune.reduce((s,x)=>s+x[1],0)*e*1000+150}catch(err){return 3000}}
const _sing0=sing;
sing=async function(o){
 if(!o||!o.tune)return _sing0(o);
 const T=o.tune,bpm=T.bpm||110,m=$('#move');
 await say('a',o.intro||`Sing-along time! ${SK.name} sings a line, then you sing it back. Ready?`);
 const stop=backing(bpm,T.chords||[[60,64,67],[65,69,72],[67,71,74],[60,64,67]]);
 const turn=async(txt,tune,who)=>{await gate();m.style.display='block';m.innerHTML=`${who}<small>♪ ${esc(txt)} ♪</small>`;$('#aara').classList.add('moving');$('#stage').classList.add('dancing');
  await sleep(bell(tune,bpm));m.style.display='none';$('#aara').classList.remove('moving');$('#stage').classList.remove('dancing')};
 try{
  for(let i=0;i<o.lines.length;i++){if(quit)break;
   await turn(o.lines[i],T.lines[i],'Listen to the tune!');
   await say('m',o.lines[i]);
   await turn(o.lines[i],T.lines[i],'Your turn! Sing!');
   if(o.hook&&i%2===1){await say('m',o.hookcall||'Everybody, sing the Number Town song!');
    if(o.theme&&typeof playTheme==='function'&&await themeReady()){stop.mute(1);await playTheme();stop.mute(0);continue}
    await say('m',o.hook);await turn(o.hook,T.hook,'Everybody!');await turn(o.hook,T.hook,'One more time!')}
  }
 }finally{stop()}
 burst();sfx('chime');await say('a',"{praise} What a beautiful singer you are!");
};
