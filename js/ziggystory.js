/* Aara Live: Aara Jungle story "Ziggy and the One Donut", app version (ages 2-3).
   The story is one picture-book video (the same pictures and voices as the YouTube cut), paused at a few points where the child answers by TAP.
   Aara asks the question with a recorded voice and says the child's name ({name} uses the device voice, like every other episode).
   Episode file: "kind":"ziggystory", "video": path, "cues": [{t, id, type:"say"|"ask", line, help, rects:[[x0,y0,x1,y1] as fractions of the picture]}].
   No tap for about 6 seconds: Aara helps. No tap for about 14 seconds: the story goes on by itself. Nobody gets stuck. Classic script, loaded after jungle.js. */
'use strict';
(function(){
let zs=null,vid=null,runId=0;
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const chk=async()=>{await gate();if(quit)throw 'quit'};
function build(){
 if(zs)zs.remove();
 zs=document.createElement('div');zs.id='zs';
 zs.innerHTML='<div id="zsbox"><video id="zsvid" playsinline preload="auto"></video><div id="zsask"></div></div>';
 $('#stage').appendChild(zs);vid=$('#zsvid');
}
const inRect=(e,r)=>{const b=$('#zsbox').getBoundingClientRect();const x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;return x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]};
/* wait for the child's answer. Two kinds of question:
   c.choices  = number buttons (1 2 3 with dots), the right one has ok:true. c.pop = where the answer number pops up on the picture.
   c.rects    = tap a part of the picture. c.ok = list of right rectangle numbers (leave out when every rectangle counts).
   Right answer: ding + c.right line. Wrong answer: kind c.wrong line and the right answer is shown. No tap: help after 6 s, story goes on after 14 s. */
async function waitTap(c){
 const ask=$('#zsask');ask.innerHTML='';
 const rects=c.rects||[],hs=rects.map(r=>{const d=document.createElement('div');d.className='zsh';d.style.cssText=`left:${r[0]*100}%;top:${r[1]*100}%;width:${(r[2]-r[0])*100}%;height:${(r[3]-r[1])*100}%`;ask.appendChild(d);return d});
 if(c.quiet)hs.forEach(d=>d.classList.add('q'));
 let got=null;
 let btns=[];
 if(c.choices){const row=document.createElement('div');row.className='zsn';ask.appendChild(row);
  c.choices.forEach((ch,i)=>{const b=document.createElement('button');b.className='zsb';b.type='button';
   b.innerHTML=`<span class="zn">${ch.n}</span><span class="zd">${'<i></i>'.repeat(ch.n)}</span>`;
   b.addEventListener('pointerdown',e=>{e.stopPropagation();if(got===null)got=i});row.appendChild(b);btns.push(b)})}
 const h=e=>{if(c.choices||got!==null)return;if(e.target.closest('#hud,#pausecard,#lidcard'))return;const k=rects.findIndex(r=>inRect(e,r));if(k>=0)got=k};
 document.addEventListener('pointerdown',h,true);
 try{let t=0,said=0;while(got===null){await chk();await sl(100);if(paused)continue;t+=100;
   if(t>=6000&&!said){said=1;hs.forEach(d=>d.classList.add('hint'));btns.forEach(b=>b.classList.add('hint'));if(c.help)await say('a',c.help)}
   if(t>=14000)break}}
 finally{document.removeEventListener('pointerdown',h,true)}
 const okList=c.choices?c.choices.map((x,i)=>x.ok?i:-1).filter(i=>i>=0):(c.ok||null);
 const right=got!==null&&(!okList||okList.includes(got));
 if(c.choices){btns.forEach((b,i)=>{b.disabled=true;if(i===(got===null?-1:got))b.classList.add(right?'yes':'no');if(okList&&okList.includes(i)&&(got===null||!right))b.classList.add('yes')});
  if(c.pop&&(c.choices.find(x=>x.ok)||{}).n){const p=document.createElement('div');p.className='zspop';p.textContent=c.choices.find(x=>x.ok).n;p.style.left=c.pop[0]*100+'%';p.style.top=c.pop[1]*100+'%';ask.appendChild(p)}}
 else if(okList&&got!==null&&!right){hs.forEach((d,i)=>{if(okList.includes(i))d.classList.add('hint')})}
 if(got!==null){if(right){sfx('ding');try{burst()}catch(e){}}
  const wl=(!right&&c.wrongs&&got!==null&&c.wrongs[got])||null;
  const fb=right?c.right:(wl||c.wrong);if(fb)await say(wl&&c.wrongWho?c.wrongWho:'a',fb)}
 else{if(c.choices&&c.pop)await sl(400);if(c.answer)await say('a',c.answer)}
 ask.innerHTML=''
}
/* count: tap the balloons one by one; each right tap says the next number (c.nums), c.need taps are needed (default: every rectangle), then c.done is said.
   Taps on a rectangle listed in c.wrongs get that kind line (spoken by c.wrongWho). No tap for 6 s: help; 14 s without a tap: the numbers are said for the child. */
async function waitCount(c){
 const ask=$('#zsask');ask.innerHTML='';const rects=c.rects||[],need=c.need||(c.ok?c.ok.length:rects.length),okSet=c.ok||rects.map((r,i)=>i);
 const hs=rects.map(r=>{const d=document.createElement('div');d.className='zsh';d.style.cssText=`left:${r[0]*100}%;top:${r[1]*100}%;width:${(r[2]-r[0])*100}%;height:${(r[3]-r[1])*100}%`;ask.appendChild(d);return d});
 hs.forEach((d,i)=>{if(!okSet.includes(i))d.style.display='none'});
 let got=[],pend=null;
 const h=e=>{if(e.target.closest('#hud,#pausecard,#lidcard'))return;const k=rects.findIndex(r=>inRect(e,r));if(k>=0&&pend===null)pend=k};
 document.addEventListener('pointerdown',h,true);let idle=0,said=0;
 try{while(got.length<need){await chk();await sl(100);if(paused)continue;idle+=100;
   if(pend!==null){const k=pend;pend=null;idle=0;
    if(okSet.includes(k)&&!got.includes(k)){got.push(k);hs[k].classList.add('hint');hs[k].style.animation='none';sfx('ding');try{burst()}catch(e){}const n=c.nums&&c.nums[got.length-1];if(n)await say('a',n)}
    else if(!okSet.includes(k)){const wl=c.wrongs&&c.wrongs[k];if(wl)await say(c.wrongWho||'a',wl)}}
   else if(idle>=6000&&!said){said=1;hs.forEach(d=>d.classList.add('hint'));if(c.help)await say('a',c.help);idle=0}
   else if(said&&idle>=8000)break}}
 finally{document.removeEventListener('pointerdown',h,true)}
 if(got.length<need&&c.nums){for(let i=got.length;i<need;i++)await say('a',c.nums[i])}
 if(c.done)await say('a',c.done);
 ask.innerHTML=''
}
async function doCue(c){
 /* stories flagged noDeviceName never let the device voice say the child's name: without a recorded name clip only the lead-in ("Hi there,") is said */
 let line=c.line;if(EPD.noDeviceName&&/\{name\}/.test(line)&&typeof nameOn!=='function')line=line.split('{name}')[0].trim();
 await say('a',line);
 if(c.type==='ask')await waitTap(c);
 else if(c.type==='count')await waitCount(c);
 $('#cap').innerHTML='';
}
async function runZ(){
 const my=++runId,E=EPD,cues=(E.cues||[]).slice().sort((a,b)=>a.t-b.t);
 build();
 try{
  vid.src=E.video;
  await new Promise(res=>{const f=()=>res();vid.addEventListener('loadeddata',f,{once:true});vid.addEventListener('error',f,{once:true});setTimeout(f,12000)});
  if(vid.error)throw new Error('video');
  let ci=0,wasP=false;
  await vid.play().catch(()=>{});
  while(!vid.ended){
   await sl(40);
   if(my!==runId||quit)throw 'quit';
   if(paused){if(!vid.paused)vid.pause();wasP=true;continue}
   if(wasP){wasP=false;vid.play().catch(()=>{})}
   const c=cues[ci];
   if(c&&vid.currentTime>=c.t+0.05){vid.pause();ci++;await doCue(c);if(my!==runId)return;vid.play().catch(()=>{})}
  }
  if(my!==runId)return;
  finish(true);
 }catch(e){if(my!==runId)return;if(e!=='quit')console.error(e);try{vid.pause()}catch(x){}finish(false)}
}
/* hook into the app (same way as jungle.js) */
const _playZ=play;
play=function(){if(EPD&&EPD.kind==='ziggystory'){
  quit=false;paused=false;log=[];t0=Date.now();feathers=0;GOAL=0;
  try{_trkRun={t0:Date.now(),sent:0,act:0};track('start')}catch(e){}
  $('#stage').classList.add('jg');show('stage');
  try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}
  $('#micmode').textContent='Taps only';$('#micbtn').style.display='none';
  return runZ()}
 return _playZ.apply(this,arguments)};
const _finZ=finish;
finish=async function(done){const zz=EPD&&EPD.kind==='ziggystory';
 if(zz){runId++;try{vid&&vid.pause()}catch(e){}}
 const r=await _finZ.apply(this,arguments);
 if(zz){$('#stage').classList.remove('jg');if(zs){zs.remove();zs=null}
  try{$('#summary').classList.add('sumJ')}catch(e){}
  const old=$('#sumBody').innerHTML,mins=Math.max(1,Math.round((Date.now()-t0)/60000));
  $('#sumBody').innerHTML=`<p><b>${esc(nm())}</b> ${done?'watched':'watched part of'} <b>${esc(EPD.title)}</b> in about ${mins} min: ${esc(EPD.summary||'Peck and Pop have one donut, and Ziggy learns that same size is fair, to use kind words and to say sorry.')}</p><p class="small">Ages ${esc(EPD.ages)}. ${esc(EPD.sumNote||'Three tap questions (how many, which half is bigger, what is on the plate).')}</p>`+((/<p class="small">High fives[\s\S]*$/.exec(old)||[''])[0])}
 return r};
})();
