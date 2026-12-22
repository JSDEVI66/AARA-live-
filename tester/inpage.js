/* In-page recorder for the Aara robot tester. Injected after the app loads. Not shipped to kids (lives in tester/ only). */
(()=>{
const Q=window.__qa={ev:[],policy:'right',tapDelay:1500,done:false,t0:Date.now(),seen:new Set()};
const T=()=>Date.now()-Q.t0;
const initIds=new Set([...document.querySelectorAll('#scene [id]')].map(e=>e.id));
const vis=e=>{for(let x=e;x&&x!==document.documentElement;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.15)return false}return true};
const box=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.width,r.height].map(Math.round)};
Q.snap=()=>{
 try{if(!window.__VIDEO)document.getAnimations().forEach(a=>{if(a.constructor.name==='CSSAnimation')return;try{a.finish()}catch(e){}})}catch(e){}
 const o={t:T(),chars:{},props:[],text:{}};
 for(const id of['aara','mayil','guest']){const e=document.getElementById(id);if(e&&vis(e)&&!e.classList.contains('out')&&(id!=='guest'||e.classList.contains('in'))){const b=box(e);if(b[2]>4)o.chars[id]=b}}
 Q.nat=Q.nat||{};const nat=src=>{if(!(src in Q.nat)){Q.nat[src]=0;try{const i=new Image();i.onload=()=>{Q.nat[src]=i.naturalWidth};i.src=src}catch(e){}}return Q.nat[src]};
 o.imgs=[];for(const e of document.querySelectorAll('#stage img, #stage svg image')){if(!vis(e))continue;const src=e.tagName.toLowerCase()==='img'?(e.currentSrc||e.src):(e.getAttribute('href')||e.getAttribute('xlink:href')||'');if(!src||/^data:/.test(src))continue;const r=e.getBoundingClientRect();if(r.width<60)continue;const nw=e.tagName.toLowerCase()==='img'?e.naturalWidth:nat(src);o.imgs.push({src:src.replace(location.origin,'').replace(/^\//,'').slice(-80),dw:Math.round(r.width),nw})}
 o.pads={};for(const id of['padA','padB']){const e=document.getElementById(id);if(e&&vis(e)){const b=box(e);if(b[2]>20)o.pads[id]=b}}
 const tr=document.getElementById('tray');if(tr&&tr.children.length&&vis(tr)){const b=box(tr);if(b[2]>4)o.tray=b}
 const bd=document.getElementById('board');if(bd&&bd.children.length&&vis(bd)){o.board=box(bd)}
 const sc=document.getElementById('scene');
 sc.querySelectorAll('[id]').forEach(e=>{if((!initIds.has(e.id)||e.classList.contains('actg'))&&vis(e)){if(e.id==='propg'){[...e.children].forEach((c,i)=>{if(vis(c)){const b=box(c);if(b[2]>4&&b[3]>4)o.props.push({id:'propg',b,ground:1})}})}else{const b=box(e);if(b[2]>4&&b[3]>4)o.props.push({id:e.id,b})}}});
 o.scenes=[...sc.querySelectorAll('.sc')].filter(e=>+getComputedStyle(e).opacity>.5).map(e=>e.id);
 const mk=document.getElementById('mayil');o.veh=!!(mk&&mk.classList.contains('veh'));const tv=mk&&mk.querySelector('#tkveh');o.vehKind=tv?tv.getAttribute('class'):'';
 o.text={cap:(document.getElementById('cap')||{}).innerText||'',move:(document.getElementById('move')||{}).innerText||'',board:(bd||{}).innerText||'',choices:(document.getElementById('choices')||{}).innerText||''};
 o.allText=[...document.querySelectorAll('#stage')].map(e=>e.innerText).join(' ').slice(0,1500);
 o.feathers=typeof feathers!=='undefined'?feathers:-1;o.goal=typeof GOAL!=='undefined'?GOAL:-1;
 o.vw=innerWidth;o.vh=innerHeight;return o};
const _say=say;say=async function(who,text){const t=T();const r=await _say.apply(this,arguments);const c=((document.getElementById('cap')||{}).innerText||'').replace(/^[^:]*:\s*/,'');Q.ev.push({k:'say',who,text:c,w:c.trim().split(/\s+/).filter(Boolean).length,t,t2:T(),raw:JSON.stringify(text).slice(0,200)});return r};
const _tts=speak;speak=function(who,text){Q.ev.push({k:'tts',who,text,t:T()});return _tts.apply(this,arguments)};
const _sfx=sfx;sfx=function(n){Q.ev.push({k:'sfx',n,t:T()});return _sfx.apply(this,arguments)};
const _getF=getF;getF=function(n){Q.ev.push({k:'get',n,t:T()});return _getF.apply(this,arguments)};
const _mb=moveBreak;moveBreak=function(b,s,secs,l){const e={k:'move',big:b,secs,t:T()};Q.ev.push(e);setTimeout(()=>{const st=document.getElementById('stage'),d=document.getElementById('demo');e.act=(st&&st.dataset.act)||'';e.demo=!!(d&&d.className&&d.innerHTML)},2500);return _mb.apply(this,arguments)};
const _listen=listen;listen=function(q,ms){
 const key=q.choices.map(c=>c.lab).join('|');Q.ev.push({k:'listen',labels:q.choices.map(c=>c.lab),ok:(q.choices.find(c=>c.ok)||{}).lab||'',right:(q.right||[]).slice(0,8),ms,t:T()});
 const pol=Q.policy,p=_listen(q,ms),first=!Q.seen.has(key);Q.seen.add(key);
 setTimeout(()=>{const bs=[...document.querySelectorAll('#choices button')];if(!bs.length||pol==='silent')return;
  const ok=q.choices.findIndex(c=>c.ok);let i=ok;if(ok<0&&Q.pick&&Q.pick.length){i=Q.pick[(Q.ci=(Q.ci||0)+1)-1]%q.choices.length;}if(pol==='wrong'){const w=q.choices.findIndex(c=>!c.ok);if(w>=0)i=w}
  Q.ev.push({k:'tap',ok:i===ok,t:T()});bs[i].click()},Q.tapDelay);
 return p};
const _rs=runSteps;
runSteps=async function(steps,node){
 const top=!!node&&steps===node.steps;
 for(let i=0;i<steps.length;i++){const s=steps[i];
  const e={k:'step',n:node&&node.id,top,i,of:steps.length,kind:s[0],arg:typeof s[1]==='string'?s[1]:'',num:typeof s[1]==='number'?s[1]:undefined,txt:typeof s[2]==='string'?s[2]:'',t:T()};Q.ev.push(e);
  await _rs([s],node);
  e.t2=T();
  if(top||['act','transform','get','move','dance'].includes(s[0]))await window.qaStep(Object.assign({},e,{snap:Q.snap()}));
 }};
const _fin=finish;finish=async function(d){Q.ev.push({k:'finish',ok:!!d,t:T()});await _fin.apply(this,arguments);Q.done=true;Q.finishedOk=!!d};
Q.reset=()=>{window.__aud.length=0;Q.ev=[];Q.done=false;Q.t0=Date.now();Q.seen=new Set()};
Q.start=async(file)=>{const d=await (await fetch('content/episodes/'+file)).json();EPD=d;SK=SIDE[d.sidekick]||SIDE.pip;S.ep=file;unlockAudio();play()};
})();
