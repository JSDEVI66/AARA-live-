/* Robot check for a picture-book story with tap steps (kind:"ziggystory"). Run: EPFILE=ep11-aara-jungle-jumbos-balloon-shop.json node tester/story-qa.js [outdir]
   Plays the story in a headless browser (video at 8x speed; a copy of the video in a format the test browser can decode) and checks:
   every cue line has a recorded clip (girl and boy Aara), questions appear in order with the child's name, a tap on the picture goes on,
   no tap = Aara helps and the story goes on by itself, Pause then Continue works, Pause then End game works, the story reaches the summary,
   no "undefined"/{name} on screen, no console errors, no missing files. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||'ziggy-qa-out';fs.mkdirSync(OUT,{recursive:true});
const EP=JSON.parse(fs.readFileSync(ROOT+'/content/episodes/'+(process.env.EPFILE||'ep10-aara-jungle-ziggy-donut.json'),'utf8'));
const TESTVID=process.env.ZVID||'/tmp/ziggy-test.webm';
const fnv=s=>{let h=0x811c9dc5;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
const ln=c=>EP.noDeviceName&&/\{name\}/.test(c.line)?c.line.split('{name}')[0].trim():c.line;
const problems=[],notes=[];const bad=(p,m)=>problems.push(`[${p}] ${m}`);
/* 1. static: cue lines have clips, cues sorted, rectangles sane */
for(const g of ['girl','boy']){let idx=[];try{idx=JSON.parse(fs.readFileSync(`${ROOT}/audio/aara-${g}-v2/index.json`))}catch(e){}
 for(const c of EP.cues){for(const line of [c.line,c.help,c.right,c.wrong,c.answer,c.done,...(c.nums||[]),...((c.wrongWho?[]:c.wrongs)||[])].filter(Boolean)){
   const parts=line.split(/(\{name\})/).filter(x=>x&&x!=='{name}').map(x=>x.trim()).filter(x=>/[A-Za-z0-9]/.test(x));
   for(const part of parts){const sents=part.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(x=>/[A-Za-z0-9]/.test(x));
    const ok=idx.includes(fnv(part))&&fs.existsSync(`${ROOT}/audio/aara-${g}-v2/${fnv(part)}.mp3`)||sents.every(s=>idx.includes(fnv(s))&&fs.existsSync(`${ROOT}/audio/aara-${g}-v2/${fnv(s)}.mp3`));
    if(!ok)bad('voice',`no recorded clip (${g}) for "${part}" in cue ${c.id}`)}}}}
/* Jumbo (or another friend) corrections: recorded clip in audio/<friend>/ */
for(const c of EP.cues)if(c.wrongWho==='m'){let idx=[];try{idx=JSON.parse(fs.readFileSync(`${ROOT}/audio/${EP.sidekick}/index.json`))}catch(e){}
 for(const w of (c.wrongs||[]).filter(Boolean))if(!idx.includes(fnv(w))||!fs.existsSync(`${ROOT}/audio/${EP.sidekick}/${fnv(w)}.mp3`))bad('voice',`no recorded ${EP.sidekick} clip for "${w}" in cue ${c.id}`)}
for(let i=1;i<EP.cues.length;i++)if(EP.cues[i].t<=EP.cues[i-1].t)bad('cues','cues not in time order');
for(const c of EP.cues)if(c.type==='ask'||c.type==='count'){if((!c.rects||!c.rects.length)&&!(c.choices&&c.choices.some(x=>x.ok)))bad('cues',`${c.id} has no tap area`);if(c.choices&&(!c.right||!c.wrong))bad('cues',`${c.id} has number buttons but no right/wrong reply`);for(const r of c.rects||[])if(!(r[0]>=0&&r[2]<=1&&r[1]>=0&&r[3]<=1&&r[2]>r[0]&&r[3]>r[1]))bad('cues',`${c.id} tap area outside the picture`);if(!c.help)bad('cues',`${c.id} has no help line`)}
if(!fs.existsSync(ROOT+'/'+EP.video))bad('video','video file missing: '+EP.video);
else if(fs.statSync(ROOT+'/'+EP.video).size>24*1024*1024)bad('video','video is over 24 MB (Cloudflare Pages limit is 25 MB a file)');
/* tiny static server (python-free) */
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.mp3':'audio/mpeg','.mp4':'video/mp4','.svg':'image/svg+xml','.png':'image/png'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(ROOT,u);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('content-type',MIME[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)});
async function run(name,opt){
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const ctx=await b.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage();
 const errs=[],miss=[];p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push(m.text())});p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 p.on('response',r=>{if(r.status()>=400&&!/api\/|favicon/.test(r.url()))miss.push(r.status()+' '+r.url())});
 await p.route('**/media/*.mp4',r=>r.fulfill({status:200,contentType:'video/webm',body:fs.readFileSync(TESTVID)}));
 await p.addInitScript(([g])=>{localStorage.setItem('aara.v1',JSON.stringify({g,name:'Mia',consent:'tap',lv:'2-3',ints:['dance'],noStats:1}));
  const P=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){if(this instanceof HTMLVideoElement){this.playbackRate=8;return P.apply(this,arguments)}
   const el=this;setTimeout(()=>{try{el.onended&&el.onended()}catch(e){}},120);return Promise.resolve()};
  window.__say=[];},[opt.g||'girl']);
 await p.goto('http://localhost:8767/index.html');await p.waitForTimeout(500);
 await p.evaluate(async(EPF)=>{const _s=say;say=async function(w,t){window.__say.push(t);return _s.apply(this,arguments)};
  EPD=await (await fetch('content/episodes/'+EPF)).json();SK=SIDE[EPD.sidekick];play()},process.env.EPFILE||'ep10-aara-jungle-ziggy-donut.json');
 const t0=Date.now();let asked=0,shots=0,done=false,paused=false,inAsk=false;
 for(let i=0;i<1500&&!done;i++){
  await p.waitForTimeout(200);
  const st=await p.evaluate(()=>{const v=document.querySelector('#zsvid');return{vt:v?v.currentTime:-1,vp:v?v.paused:null,ve:v?v.ended:null,hs:[...document.querySelectorAll('.zsh,.zsb')].map(e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}),body:document.body.innerText.slice(0,3000),cap:(document.querySelector('#cap')||{}).innerText||'',sum:document.querySelector('#summary').classList.contains('on')||document.querySelector('#home').classList.contains('on')}});
  if(/undefined|\{name\}|NaN/.test(st.body))bad(name,'bad text on screen: '+st.cap);
  if(st.sum){done=true;break}
  if(st.hs.length&&!inAsk){inAsk=true;asked++;if(shots<8){shots++;await p.screenshot({path:`${OUT}/${name}-ask${asked}.png`})}
    if(opt.tap){await p.waitForTimeout(700);const pick=opt.wrong?st.hs[st.hs.length-1]:st.hs[0];await p.mouse.click(pick[0],pick[1])}}
  if(!st.hs.length)inAsk=false;
  if(opt.pauseAt&&!paused&&st.vt>opt.pauseAt){paused=true;await p.click('#pauseBtn');await p.waitForTimeout(500);
    const vp=await p.evaluate(()=>document.querySelector('#zsvid').paused);if(!vp)bad(name,'video kept playing after Pause');
    await p.screenshot({path:`${OUT}/${name}-paused.png`});
    if(opt.quit){await p.click('#quitBtn');await p.waitForTimeout(1500);const ok=await p.evaluate(()=>document.querySelector('#summary').classList.contains('on')||document.querySelector('#home').classList.contains('on'));if(!ok)bad(name,'End game did not leave the story');done=true;break}
    else{await p.click('#resumeBtn');await p.waitForTimeout(800);const v2=await p.evaluate(()=>document.querySelector('#zsvid').paused);if(v2)bad(name,'Continue did not restart the video')}}
 }
 if(!done)bad(name,'story did not reach the end/summary in time');
 const said=await p.evaluate(()=>window.__say);
 if(!opt.quit){const want=EP.cues.map(c=>c.line.replace('{name}','').trim());const order=said.filter(s=>EP.cues.some(c=>ln(c)===s)).filter((s,i,a)=>a[i-1]!==s);
  if(JSON.stringify(order.slice(0,EP.cues.length))!==JSON.stringify(EP.cues.map(ln)))bad(name,`cue lines said in the wrong order or missing: ${JSON.stringify(order)}`);
  if(!opt.tap&&!EP.cues.some(c=>c.help&&said.filter(s=>s===c.help).length>(c.help===c.line?1:0)))bad(name,'no help line when nobody tapped');
  if(opt.tap&&EP.cues.some(c=>c.help&&c.help!==c.line&&said.includes(c.help)))bad(name,'help line said even though the child tapped');
  if(opt.tap)for(const id of (EP.cues.filter(x=>x.type==='ask'&&x.right&&x.id!=='q5').slice(0,1).map(x=>x.id))){const c=EP.cues.find(x=>x.id===id),w=!!opt.wrong,want=w?c.wrong:c.right;if(want&&!said.includes(want))bad(name,`no ${w?'wrong':'right'}-answer reply for ${id}: "${want}"`)}}
 await p.screenshot({path:`${OUT}/${name}-end.png`});
 errs.slice(0,5).forEach(e=>bad(name,'console error: '+e));miss.slice(0,5).forEach(m=>bad(name,'file missing: '+m));
 notes.push(`${name}: ${((Date.now()-t0)/1000).toFixed(0)} s, asked ${asked}, said ${said.length} lines`);
 await b.close();
}
(async()=>{await new Promise(r=>srv.listen(8767,r));const RUNS=(process.env.RUNS||'tap,notap,wrong-taps,pause-continue,pause-end').split(',');
 if(RUNS.includes('tap'))await run('tap',{tap:1});
 if(RUNS.includes('notap'))await run('notap',{noTapWait:1,g:'boy'});
 if(RUNS.includes('wrong-taps'))await run('wrong-taps',{tap:1,wrong:1});
 if(RUNS.includes('pause-continue'))await run('pause-continue',{tap:1,pauseAt:+(process.env.PAUSEAT||30)});
 if(RUNS.includes('pause-end'))await run('pause-end',{pauseAt:+(process.env.PAUSEAT||30),quit:1});
 srv.close();
 console.log(notes.join('\n'));console.log(problems.length?'PROBLEMS ('+problems.length+'):\n'+problems.join('\n'):'ALL GOOD: 0 problems');
 fs.writeFileSync(OUT+'/verdict.txt',problems.length?problems.join('\n'):'ALL GOOD');process.exit(problems.length?1:0)})();
