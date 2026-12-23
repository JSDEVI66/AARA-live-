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
 o.imgs=[];for(const e of document.querySelectorAll('#stage img, #stage svg image')){if(!vis(e))continue;const src=e.tagName.toLowerCase()==='img'?(e.currentSrc||e.src):(e.getAttribute('href')||e.getAttribute('xlink:href')||'');if(!src||/^data:/.test(src))continue;const r=e.getBoundingClientRect();if(r.width<60)continue;const nw=e.tagName.toLowerCase()==='img'?e.naturalWidth:nat(src);let vx0=Math.max(0,r.left),vy0=Math.max(0,r.top),vx1=Math.min(innerWidth,r.right),vy1=Math.min(innerHeight,r.bottom),cutBy='screen edge';for(let x=e.parentElement;x&&x!==document.documentElement;x=x.parentElement){const c=getComputedStyle(x);if(c.overflow==='visible'&&c.overflowX==='visible'&&c.overflowY==='visible')continue;const q=x.getBoundingClientRect();if(x.id==='stage'||x.id==='scene')continue;const n0=Math.max(vx0,q.left),m0=Math.max(vy0,q.top),n1=Math.min(vx1,q.right),m1=Math.min(vy1,q.bottom);if((n1-n0)*(m1-m0)<(vx1-vx0)*(vy1-vy0)-4){cutBy=(x.id||x.className||x.tagName)+'';}vx0=n0;vy0=m0;vx1=n1;vy1=m1}const full=r.width*r.height,vis2=Math.max(0,vx1-vx0)*Math.max(0,vy1-vy0);o.imgs.push({src:src.replace(location.origin,'').replace(/^\//,'').slice(-80),dw:Math.round(r.width),dh:Math.round(r.height),nw,b:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],hid:full>0?+(1-vis2/full).toFixed(3):0,cutBy})}
 o.pads={};for(const id of['padA','padB']){const e=document.getElementById(id);if(e&&vis(e)){const b=box(e);if(b[2]>20)o.pads[id]=b}}
 const tr=document.getElementById('tray');if(tr&&tr.children.length&&vis(tr)){const b=box(tr);if(b[2]>4)o.tray=b}
 const bd=document.getElementById('board');if(bd&&bd.children.length&&vis(bd)){o.board=box(bd)}
 o.cards=[];{const ch=document.getElementById('choices');if(ch&&vis(ch))for(const e of ch.children){if(!vis(e))continue;const b=box(e);if(b[2]>20&&b[3]>16)o.cards.push({n:(e.innerText||e.className||e.tagName).toString().trim().slice(0,24),b})}}
 for(const id of['move','cd','cdl']){const e=document.getElementById(id);if(e&&vis(e)&&(e.innerText||'').trim()||(e&&id==='cd'&&vis(e)&&e.getBoundingClientRect().width>10)){const b=box(e);if(b[2]>20&&b[3]>16)o.cards.push({n:id==='move'?'move label':id==='cd'?'countdown circle':'countdown label',b})}}
 o.nopanel=[];for(const id of['move','cdl']){const e=document.getElementById(id);if(!e||!vis(e)||!(e.innerText||'').trim())continue;const cs=getComputedStyle(e),m=/rgba?\((\d+), (\d+), (\d+)/.exec(cs.color);if(!m)continue;const lum=(.2126*m[1]+.7152*m[2]+.0722*m[3])/255;let panel=false;for(let x=e;x&&x!==document.documentElement;x=x.parentElement){const bg=getComputedStyle(x).backgroundColor,a=/rgba\(\d+, \d+, \d+, ([\d.]+)\)/.exec(bg);const al=bg.startsWith('rgba')?(a?+a[1]:1):(bg==='transparent'?0:1);if(al>=.35){const n=/rgba?\((\d+), (\d+), (\d+)/.exec(bg);if(n&&(.2126*n[1]+.7152*n[2]+.0722*n[3])/255<.45){panel=true;break}}}if(lum>.8&&!panel)o.nopanel.push({n:id,b:box(e)})}
 o.sig={};for(const e of document.querySelectorAll('#scene [id]')){if(!vis(e)||initIds.has(e.id)&&!e.classList.contains('actg'))continue;const im=e.querySelector('img,image');const sg=(e.getAttribute('class')||'')+'|'+(im?(im.getAttribute('src')||im.getAttribute('href')||'').split('/').pop():'')+'|'+e.querySelectorAll('*').length;const b=box(e);if(b[2]>6&&b[3]>6)o.sig[e.id]=sg}
 o.bits=[];for(const e of document.querySelectorAll('#board img,#board svg,#board canvas,.ov21 img,.ov21 svg,.ov21 canvas,#board [class*=pot],.ov21 [class*=pot]')){if(!vis(e))continue;const b=box(e);if(b[2]>6&&b[3]>6&&b[2]*b[3]<innerWidth*innerHeight*.5&&b[2]*b[3]>=1200){const front={};for(const id of['aara','mayil']){const ce=document.getElementById(id);const cb=o.chars[id];if(!ce||!cb)continue;const x0=Math.max(b[0],cb[0]),y0=Math.max(b[1],cb[1]),x1=Math.min(b[0]+b[2],cb[0]+cb[2]),y1=Math.min(b[1]+b[3],cb[1]+cb[3]);if(x1<=x0||y1<=y0)continue;const L=document.elementsFromPoint((x0+x1)/2,(y0+y1)/2);const ib=L.findIndex(z=>z===e||e.contains(z)||z.contains(e)&&z!==document.body&&z.id!=='stage'&&z.id!=='board'&&z.id!=='scene'),ic=L.findIndex(z=>z===ce||ce.contains(z));front[id]=ib>=0&&(ic<0||ib<ic)}o.bits.push({front,n:(e.id||e.getAttribute('class')||e.tagName).toString().slice(0,30)+(e.getAttribute&&e.getAttribute('src')?' '+e.getAttribute('src').split('/').pop().slice(0,24):''),b})}}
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
 setTimeout(async()=>{const bs=[...document.querySelectorAll('#choices button')];if(!bs.length||pol==='silent')return;try{await window.qaStep({k:'step',n:Q.node||'question',top:false,i:-1,of:0,kind:'question',arg:'',t:T(),snap:Q.snap()})}catch(e){}
  const ok=q.choices.findIndex(c=>c.ok);let i=ok;if(ok<0&&Q.pick&&Q.pick.length){i=Q.pick[(Q.ci=(Q.ci||0)+1)-1]%q.choices.length;}if(pol==='wrong'){const w=q.choices.findIndex(c=>!c.ok);if(w>=0)i=w}
  Q.ev.push({k:'tap',ok:i===ok,t:T()});bs[i].click()},Q.tapDelay);
 return p};
const _rs=runSteps;
runSteps=async function(steps,node){
 const top=!!node&&steps===node.steps;
 if(top&&node)Q.node=node.id;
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
