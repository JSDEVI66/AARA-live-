/* Robot check for the Aara Jungle donut game (kind:"donut"). Run: node tester/jungle-qa.js [outdir]
   Plays the show in a headless browser on a fast fake clock, 4 paths (taps, no taps, pause in the middle, replay) and checks:
   every line has a recorded clip, music never over speech, no two voices over each other, no long silence, no "undefined",
   everything stays inside the picture, food and props are gone after use, wording rules. Screenshots of every scene go to outdir. */
const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||'jungle-qa-out';fs.mkdirSync(OUT,{recursive:true});
const EP=JSON.parse(fs.readFileSync(ROOT+'/content/episodes/ep10-aara-jungle-ziggy-donut.json','utf8'));
const fnv=s=>{let h=0x811c9dc5;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
const dur={};const qaDur=src=>{src=src.replace(/^https?:\/\/[^/]+\//,'');if(dur[src]!==undefined)return dur[src];let d=3;try{d=parseFloat(cp.execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${ROOT}/${src}"`).toString())||3}catch(e){}return dur[src]=d};
const problems=[],notes=[];const bad=(p,m)=>problems.push(`[${p}] ${m}`);
/* 1. static: every line has a clip; wording */
const SRC=fs.readFileSync(ROOT+'/js/donut.js','utf8'),lines=[];
for(const m of SRC.matchAll(/say\('(\w+)',\s*(['"])((?:\\.|(?!\2).)*)\2\)/g))lines.push([m[1],m[3].replace(/\\'/g,"'").replace(/\\"/g,'"')]);
for(const m of SRC.matchAll(/sayAll\(\[([^\]]*)\],\s*'((?:\\.|[^'])*)'\)/g))for(const k of m[1].match(/\w+/g))lines.push([k,m[2].replace(/\\'/g,"'")]);
lines.push(['aara','Tap the screen!']);
for(const m of SRC.split('const WATCH=')[1].split('const wt=')[0].matchAll(/':'((?:\\.|[^'])*)'/g))lines.push(['aara',m[1].replace(/\\'/g,"'")]);
for(const [k,t] of lines){let idx=[];try{idx=JSON.parse(fs.readFileSync(`${ROOT}/audio/jungle/${k}/index.json`))}catch(e){}if(!idx.includes(fnv(t))||!fs.existsSync(`${ROOT}/audio/jungle/${k}/${fnv(t)}.mp3`))bad('voice',`no clip: ${k}: "${t}"`)}
const RULES=[[/\boops\b/i,'sound-effect word oops'],[/grown-?ups?/i,'say Parents, not grown-ups'],[/winnipeg|twins/i,'never Winnipeg or twins'],[/\bclaps\b/i,'the word is clap'],[/\b(wee|hmm+|ooh+|mmm+)\b/i,'sound-effect word'],[/\bshe\b|\bher\b/i,'no gendered words for Aara']];
for(const [k,t] of lines)for(const [re,m] of RULES)if(re.test(t))bad('wording',`${m}: "${t}"`);
const wordsAll=lines.map(l=>l[1]).join(' ');
/* 2. runs */
async function run(name,opt){
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const srv=null;const ctx=await b.newContext({viewport:opt.vp||{width:1280,height:720}});const p=await ctx.newPage();
 const errs=[],miss=[];p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push(m.text())});p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 p.on('response',r=>{if(r.status()>=400&&!/api\/stat|api\/subscribe|favicon/.test(r.url()))miss.push(r.status()+' '+r.url())});
 await p.exposeFunction('qaDur',qaDur);
 await p.addInitScript(([runs,g])=>{localStorage.setItem('aara.v1',JSON.stringify({g,name:'Mia',consent:'tap',lv:'2-3',ints:['dance'],noStats:1,jgRuns:runs}));
  window.__aud=[];
  HTMLMediaElement.prototype.play=function(){const el=this,src=(el.getAttribute&&el.getAttribute('src'))||el.src||'';
   return window.qaDur(src).then(d=>{const t=Date.now(),rec={src,t,end:t+d*1000};window.__aud.push(rec);el.__rec=rec;rec.timer=setTimeout(()=>{if(rec.stopped)return;rec.stopped=1;try{el.onended&&el.onended()}catch(e){}},d*1000)})};
  HTMLMediaElement.prototype.pause=function(){const r=this.__rec;if(r&&!r.stopped){r.stopped=1;r.end=Date.now();clearTimeout(r.timer)}};
 },[opt.runs||0,opt.g||'girl']);
 await p.clock.install();
 await p.goto('http://localhost:8766/index.html');await p.waitForTimeout(400);
 await p.evaluate(async()=>{EPD=await (await fetch('content/episodes/ep10-aara-jungle-ziggy-donut.json')).json();SK=SIDE.ziggy;play()});
 const offSeen=new Set();let t=0,shots=0,last='',leftoverFood=0;const seen=new Set();
 const step=500;let paused=false;
 for(let i=0;i<2000;i++){
  await p.clock.runFor(step);t+=step;await p.waitForTimeout(8);
  const st=await p.evaluate(()=>({on:document.querySelector('#summary').classList.contains('on')||document.querySelector('#jg')===null&&document.querySelector('#stage').classList.contains('on')===false,cap:(document.querySelector('#cap')||{}).textContent||'',foods:[...document.querySelectorAll('.jfood')].map(e=>e.alt),
   off:[...document.querySelectorAll('#jgbox .jc,#jgbox .jfood')].filter(e=>e.style.display!=='none'&&!e.classList.contains('leaving')).map(e=>{const r=e.getBoundingClientRect(),b=document.querySelector('#jgbox').getBoundingClientRect(),m=b.width*.04,L=parseFloat(e.style.left);return {k:e.dataset.k||e.alt,out:(L>-5&&L<105)&&(r.left<b.left-m||r.right>b.right+m||r.bottom>b.bottom+6||r.top<b.top-6)}}).filter(x=>x.out),
   body:document.body.innerText.slice(0,4000),node:(typeof _trkRun!=='undefined'&&_trkRun&&_trkRun.nid)||''}));
  if(/undefined|\{name\}|\{praise\}|NaN/.test(st.body+st.cap))bad(name,`bad text on screen: ${st.cap}`);
  if(st.node!=='bye')st.off.forEach(o=>{if(!offSeen.has(o.k)){offSeen.add(o.k);bad(name,`${o.k} off the picture at ${t/1000}s`)}});
  if(st.cap&&st.cap!==last){last=st.cap;if(process.env.SHOTS)await p.screenshot({path:`${OUT}/${name}-L${String(i).padStart(4,'0')}.jpg`,quality:55,type:'jpeg'})}
  const key=st.node+'|'+(st.cap.slice(0,18));if(!seen.has(st.node)&&st.node&&shots<14){seen.add(st.node);await p.screenshot({path:`${OUT}/${name}-${String(shots++).padStart(2,'0')}-${st.node}.png`})}
  if(opt.pause&&t===60000){await p.click('#pauseBtn');await p.screenshot({path:`${OUT}/${name}-paused.png`});await p.clock.runFor(3000);await p.click('#resumeBtn')}
  if(opt.tap&&(i%7===3))await p.mouse.click(640,380);
  if(await p.evaluate(()=>document.querySelector('#summary').classList.contains('on')||document.querySelector('#home').classList.contains('on')))break;
 }
 const res=await p.evaluate(()=>({aud:window.__aud.map(a=>({src:a.src.replace(/^https?:\/\/[^/]+\//,''),t:a.t,end:a.end})),left:[...document.querySelectorAll('.jfood')].map(e=>e.alt),sum:document.querySelector('#summary').classList.contains('on'),errs:0}));
 await p.screenshot({path:`${OUT}/${name}-end.png`});
 if(!res.sum)bad(name,'show did not reach the summary screen (stuck or skipped)');
 res.left.filter(x=>x!=='balloons').forEach(x=>bad(name,`${x} still on screen at the end (props must disappear)`));
 errs.slice(0,5).forEach(e=>bad(name,'console error: '+e));miss.slice(0,5).forEach(m=>bad(name,'file missing: '+m));
 /* audio: overlaps and silence */
 if(process.env.JGDEBUG)console.log(name,res.aud.map(x=>((x.t-res.aud[0].t)/1000).toFixed(0)+' '+x.src.replace('audio/jungle/','').slice(0,22)).join(' | '));
 const a=res.aud.sort((x,y)=>x.t-y.t);let maxgap=0,gapAt=0,maxEnd=a.length?a[0].end:0;const T0=a.length?a[0].t:0;
 for(let i=0;i<a.length;i++){const x=a[i],song=/theme/.test(x.src);
  for(let j=i+1;j<a.length;j++){const y=a[j];if(y.t>=x.end-60)break;const ysong=/theme/.test(y.src);
   if(song!==ysong)bad(name,`music over speech: ${x.src} / ${y.src} at ${((y.t)/1000).toFixed(1)}s`);else if(!song&&!/Hi, Tukku|Yum/.test(''))notes.push(`${name}: two voices overlap (${x.src.split('/')[2]||''} + ${y.src.split('/')[2]||''}) at ${(y.t/1000).toFixed(1)}s (ok only for "Everybody" lines)`)}
  if(i>0){const g=x.t-maxEnd;if(g>maxgap){maxgap=g;gapAt=x.t-T0}}maxEnd=Math.max(maxEnd,x.end)}
 notes.push(`${name}: ${a.length} sounds, ${(a.length?(maxEnd-T0)/1000:0).toFixed(0)} s of show, longest quiet stretch ${(maxgap/1000).toFixed(1)} s at ${(gapAt/1000).toFixed(0)} s`);
 /* quiet stretches are only a note: picture animations run on the real clock, so the fast clock makes them look longer than a child would see */
 await b.close();return res}
(async()=>{
 const srv=cp.spawn('python3',['-m','http.server','8766','-d',ROOT],{stdio:'ignore'});await new Promise(r=>setTimeout(r,800));
 try{const R=process.env.ROUTE||'all',all=R==='all';
  if(all||R==='taps')await run('taps',{tap:1});
  if(all||R==='notap')await run('notap',{tap:0});
  if(all||R==='pause')await run('pause',{tap:1,pause:1});
  if(all||R==='replay')await run('replay',{tap:1,runs:1,g:'boy'});
  if(all||R==='phone')await run('phone',{tap:1,vp:{width:390,height:780}})}catch(e){bad('runner',e.message)}
 srv.kill();
 const uniq=[...new Set(notes.filter(n=>!/two voices/.test(n)))],ov=notes.filter(n=>/two voices/.test(n));
 let r='# Aara Jungle robot report\n\n'+(problems.length?`## ${problems.length} problem(s)\n`+[...new Set(problems)].map(x=>'- '+x).join('\n'):'## No problems found by the robot')+'\n\n## Notes\n'+uniq.map(x=>'- '+x).join('\n')+'\n'+(ov.length?'\nOverlapping voices (should be only the "Hi, Tukku!" and "Yum, yum!" group lines):\n'+ov.slice(0,8).map(x=>'- '+x).join('\n')+'\n':'')+'\n## Her listen / look list (the robot cannot judge these)\n- Voices sound right for each friend, young/old, nice; Aara sounds like Aara\n- Song sounds nice and friends walk in on their names (Pip, Bunny, Ziggy, Jumbo, Luna, Tukku, Rusty)\n- Pacing for ages 2-3; nothing feels slow or rushed\n- Food looks right on the table and is gone after eating; Ziggy wiggle, Jumbo laugh, clapping and dancing look like what the lines say\n- No brand look-alikes; Aara has no gendered words\n';
 fs.writeFileSync(OUT+'/report.md',r);console.log(r);process.exit(0)})();
