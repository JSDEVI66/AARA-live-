/* Aara Live: Number Town numbers talk. Step ["n", number, text]: the number bounces and its mouth moves while its own
   pre-recorded voice plays (audio/nt<number>-v2/, Qwen3-TTS clips: kid voice 1-3, woman 7/9/10, man 4/5/8/11/13 made ahead of time, sentence by sentence).
   If the number is not on screen it pops up in the corner to speak. Falls back to the device voice if a clip is missing. */
'use strict';
const NTNAME={1:'One',2:'Two',3:'Three',4:'Uncle Four',5:'Uncle Five',6:'Postmaster Six',7:'Mom Seven',13:'Dad Thirteen',8:'Eight',9:'Doctor Nine',10:'Nurse Ten',11:'Eleven'};
const NTPITCH={1:1.5,2:1.4,3:1.3,4:.85,5:.95,6:.9,7:1.15,13:.85,8:1,9:1.05,10:1.15,11:1.1};
function ntEl(n){return document.querySelector(`#board [data-n="${n}"]`)}
function ntPop(n){let d=$('#ntspk');if(!d){d=document.createElement('div');d.id='ntspk';$('#stage').appendChild(d)}
 d.innerHTML=`<span class="ntc" data-n="${n}" style="height:100%;aspect-ratio:100/142;display:inline-block">${numChar(n).replace('<svg','<svg style="height:100%;overflow:visible"')}</span>`;d.className='on';return d.firstChild}
function ntDevice(n,t){return new Promise(res=>{if(!('speechSynthesis' in window))return setTimeout(res,600+t.length*40);
 const u=new SpeechSynthesisUtterance(t),v=mvoice||voice;if(v)u.voice=v;u.lang=v?v.lang:'en-US';u.rate=1;u.pitch=NTPITCH[n]||1;
 let d=false;const f=()=>{if(!d){d=true;res()}};u.onend=f;u.onerror=f;setTimeout(f,2000+t.length*90);speechSynthesis.cancel();speechSynthesis.speak(u)})}
async function nsay(n,text){
 const k='nt'+n+'-v2';await clipsReady(k);const C=CLIPS[k]||{},raw=fill(text);
 const sents=raw.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(x=>/[A-Za-z0-9]/.test(x));
 const ok=sents.length&&sents.every(x=>C[fnv(x)]);
 do{await gate();interrupted=false;
  $('#cap').innerHTML=`<span class="who">${esc(NTNAME[n]||cap(numW(n)))}:</span> ${esc(raw)}`;
  const el=ntEl(n)||ntPop(n);el.classList.add('speaking');
  try{if(ok){for(const x of sents){if(interrupted||quit)break;await playClip(`audio/${k}/${fnv(x)}.mp3`)}}else await ntDevice(n,raw)}
  finally{el.classList.remove('speaking');const p=$('#ntspk');if(p)p.className=''}
 }while(interrupted);
 await sleep(200);
}
const _runStepsN=runSteps;
runSteps=async function(steps,node){for(const s of steps){if(s[0]==='n'){await gate();await nsay(s[1],s[2])}else await _runStepsN([s],node)}};
// preload every number's clips with the episode
const _useSideN=useSide;useSide=function(k){_useSideN(k);if(EPD&&EPD.collect)for(const n in NTNAME)if(n!=='6')loadClips('nt'+n+'-v2')};
