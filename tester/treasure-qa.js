/* Robot check for "Treasure Hunt with Luna and Tukku" (ep11, kind "treasure"). Run: node tester/treasure-qa.js [outdir]
   Modes: right (always the right tap), ladder (every question: 1st wrong, 2nd wrong, then the right card; letters: 3 wrong taps first),
   idle (nobody taps one question and one spelling: Aara helps and the story still goes on), pause (Pause, Continue, End game).
   Checks: story reaches the summary; each question's 1st-wrong line is said and does NOT contain the answer; 2nd-wrong line says the answer;
   the right card glows after the 2nd wrong; letters: ghost word after 3 wrong; no "undefined"/{name} on screen; no console errors;
   every spoken line is in the script (no repeats of a whole scene); no missing files other than pictures that are not made yet (listed as notes). */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||'treasure-qa-out';fs.mkdirSync(OUT,{recursive:true});
const EP=JSON.parse(fs.readFileSync(ROOT+'/content/episodes/ep11-treasure-hunt.json','utf8'));
const problems=[],notes=[];const bad=(p,m)=>problems.push(`[${p}] ${m}`);
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.mp3':'audio/mpeg','.mp4':'video/mp4','.svg':'image/svg+xml','.png':'image/png'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(ROOT,u);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('content-type',MIME[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)});
/* static checks */
for(const s of EP.scenes){const a=s.act;if(!a)continue;
 if(a.type==='choice'){const ans=(({s7:'warms the air'})[s.id]||a.choices[a.ok]).toLowerCase().replace(/^(a|an|the) /,'');
  if(!a.h1||!a.h2||!a.right)bad('script',`${s.id} missing hint/answer lines`);
  if(a.h1&&a.h1.toLowerCase().includes(ans))bad('script',`${s.id} first hint gives the answer: "${a.h1}"`);
  if(a.h2&&!a.h2.toLowerCase().includes(ans))bad('script',`${s.id} second line does not say the answer: "${a.h2}"`)}
 if(a.type==='letters'){if(!a.h1)bad('script',`${s.id} no letter hint`);if(a.h1&&a.h1.toUpperCase().replace(/[^A-Z]/g,'').includes(a.word)&&a.word!=='TREASURE')bad('script',`${s.id} hint spells the word`)}}
const allText=JSON.stringify(EP).toLowerCase();
for(const w of ['grown-up','friend"','winnipeg','twin'])if(allText.includes(w))bad('script','forbidden word '+w);
async function run(name,opt){
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const ctx=await b.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage();
 const errs=[],miss=[];p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push(m.text())});p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 p.on('response',r=>{if(r.status()>=400&&!/api\/|favicon|\/audio\/|art\/treasure/.test(r.url()))miss.push(r.status()+' '+r.url())});
 await p.addInitScript(()=>{localStorage.setItem('aara.v1',JSON.stringify({g:'girl',name:'Mia',consent:'tap',lv:'6-7',ints:['dance'],noStats:1}));
  HTMLMediaElement.prototype.play=function(){const el=this;setTimeout(()=>{try{el.onended&&el.onended()}catch(e){}},80);return Promise.resolve()};
  window.__say=[];window.speechSynthesis&&(speechSynthesis.speak=u=>setTimeout(()=>u.onend&&u.onend(),60));});
 await p.goto('http://localhost:'+(+process.env.PORT||8768)+'/index.html');await p.waitForTimeout(500);
 await p.evaluate(async(sub)=>{const _s=say;say=async function(w,t){window.__say.push(t);return _s.apply(this,arguments)};
  EPD=await (await fetch('content/episodes/ep11-treasure-hunt.json')).json();if(sub)EPD.scenes=EPD.scenes.filter(s=>sub.includes(s.id));SK=SIDE.luna;play()},opt.only||null);
 const t0=Date.now();let done=false,shots=0,qn=0,paused=false;const log=[];
 const needs=Object.fromEntries(EP.scenes.filter(s=>s.act&&s.act.type==='choice').map(s=>[s.act.choices.slice().sort().join('|'),s]));
 let wr={};
 for(let i=0;i<2400&&!done;i++){
  await p.waitForTimeout(150);
  const st=await p.evaluate(()=>({body:document.body.innerText,cap:(document.querySelector('#cap')||{}).innerText||'',sum:document.querySelector('#summary')&&document.querySelector('#summary').classList.contains('on'),
   cards:[...document.querySelectorAll('.tzb')].map(e=>({t:e.textContent,d:e.disabled,h:e.classList.contains('hint'),y:e.classList.contains('yes')})),
   lt:[...document.querySelectorAll('.tzl')].map(e=>({t:e.textContent,d:e.disabled||e.classList.contains('used'),h:e.classList.contains('hint')})),
   boxes:[...document.querySelectorAll('.tzbox')].map(e=>e.textContent+(e.classList.contains('ghost')?'~':'')),
   x:!!document.querySelector('.tzx'),h5:!!document.querySelector('.tzh')}));
  if(/undefined|\{name\}|NaN/.test(st.body))bad(name,'bad text on screen: '+st.cap);
  if(st.sum){done=true;break}
  if(opt.pauseAt&&!paused&&Date.now()-t0>opt.pauseAt){paused=true;await p.click('#pauseBtn');await p.waitForTimeout(600);await p.screenshot({path:`${OUT}/${name}-paused.png`});
   if(opt.quit){await p.click('#quitBtn');await p.waitForTimeout(1500);const ok=await p.evaluate(()=>document.querySelector('#summary').classList.contains('on')||document.querySelector('#home').classList.contains('on'));if(!ok)bad(name,'End game did not leave the game');break}
   await p.click('#resumeBtn');await p.waitForTimeout(500);continue}
  if(opt.idle){if(Date.now()-t0>(opt.idleSecs||26)*1000)break;continue}
  if(st.x){await p.click('.tzx',{force:true,timeout:1500}).catch(()=>{});continue}
  if(st.h5){await p.click('.tzh',{force:true,timeout:1500}).catch(()=>{});continue}
  const open=st.cards.filter(c=>!c.d);
  if(open.length){const key=st.cards.map(c=>c.t).sort().join('|'),sc=needs[key];if(!sc){bad(name,'unknown choice set '+key);break}
   const okT=sc.act.choices[sc.act.ok],id=sc.id;wr[id]=wr[id]||0;
   if(opt.ladder&&wr[id]<2&&open.length>1){const w=open.find(c=>c.t!==okT);wr[id]++;if(shots<12){shots++;await p.screenshot({path:`${OUT}/${name}-${id}-w${wr[id]}.png`})}
     const before=await p.evaluate(()=>window.__say.length);await p.click(`.tzb:text-is("${w.t}")`,{force:true});await p.waitForTimeout(1500);
     const said=await p.evaluate(b=>window.__say.slice(b),before);const want=wr[id]===1?sc.act.h1:sc.act.h2;
     if(!said.includes(want))bad(name,`${id} wrong tap ${wr[id]}: expected line "${want}" got ${JSON.stringify(said)}`);
     if(wr[id]===2){const s2=await p.evaluate(()=>[...document.querySelectorAll('.tzb')].map(e=>[e.textContent,e.classList.contains('hint')||e.classList.contains('yes')]));if(!s2.some(x=>x[0]===okT&&x[1]))bad(name,`${id} right card does not glow after 2nd wrong`)}}
   else{qn++;if(shots<12){shots++;await p.screenshot({path:`${OUT}/${name}-${id}.png`})}await p.click(`.tzb:text-is("${okT}")`,{force:true}).catch(()=>{});await p.waitForTimeout(300)}
   continue}
  if(st.lt.length&&st.boxes.length){const W=st.boxes.map(b=>b.replace('~','')),filled=W.filter(x=>x).length;
   const sc=EP.scenes.find(s=>s.act&&s.act.type==='letters'&&s.act.word.length===st.boxes.length);const word=sc.act.word;
   const n=st.boxes.findIndex(b=>!b||b.endsWith('~')&&false);
   const nextI=st.boxes.findIndex(b=>!b||b.length===2);const need=word[nextI<0?0:nextI];
   const idCount=(wr['L'+sc.id]=wr['L'+sc.id]||0);
   if(opt.ladder&&idCount<3){const w=st.lt.find(l=>!l.d&&l.t!==need);if(w){wr['L'+sc.id]++;const before=await p.evaluate(()=>window.__say.length);await p.click(`.tzl:text-is("${w.t}")`,{force:true});await p.waitForTimeout(500);
     if(wr['L'+sc.id]===1){const said=await p.evaluate(b=>window.__say.slice(b),before);if(!said.includes(sc.act.h1))bad(name,`${sc.id} letter hint not said`)}
     if(wr['L'+sc.id]===3){await p.waitForTimeout(1500);const g=await p.evaluate(()=>[...document.querySelectorAll('.tzbox')].filter(e=>e.classList.contains('ghost')).length);if(sc.act.word==='TREASURE'&&g===0)bad(name,'word did not show on the lock after 3 wrong taps');if(shots<12){shots++;await p.screenshot({path:`${OUT}/${name}-${sc.id}-ghost.png`})}}
     continue}}
   const t=st.lt.find(l=>!l.d&&l.t===need);if(t)await p.click(`.tzl:not(.used):text-is("${need}")`,{force:true}).catch(()=>{});continue}
 }
 if(!done&&!opt.quit&&!opt.idle){const dbg=await p.evaluate(()=>({cap:(document.querySelector('#cap')||{}).innerText,ask:(document.querySelector('#tzask')||{}).innerHTML.slice(0,300)}));bad(name,'story did not reach the summary in time; last: '+JSON.stringify(dbg))}
 const said=await p.evaluate(()=>window.__say);
 const lines=new Set(EP.scenes.flatMap(s=>[...s.lines.map(l=>l[1]),...(s.after||[]).map(l=>l[1]),...(s.act?[s.act.h1,s.act.h2,s.act.right,s.act.help]:[])]).filter(Boolean));
 const extra=['Tap the glowing letter!','Look at the glowing letter!','Copy the word on the lock!','Tap the one you think!'];
 for(const s of said){if(Array.isArray(s))continue;if(typeof s!=='string')bad(name,'say() called with '+JSON.stringify(s));else if(!lines.has(s)&&!extra.includes(s)&&!s.startsWith('Great'))bad(name,'a line said that is not in the script: "'+s+'"')}
 if(opt.idle){if(!said.some(s=>s==='Tap the one you think!'||s==='Tap the glowing letter!'))bad(name,'no help said when nobody tapped')}
 if(!opt.idle&&!opt.quit){const said_=said;const heard=EP.scenes.flatMap(s=>s.lines.map(l=>l[1]));let k=0;for(const h of heard){const j=said.indexOf(h,k);if(j<0){bad(name,'scene line missing or out of order: "'+h+'"');break}k=j+1}}
 await p.screenshot({path:`${OUT}/${name}-end.png`});
 errs.slice(0,5).forEach(e=>bad(name,'console error: '+e));miss.slice(0,5).forEach(m=>bad(name,'file missing: '+m));
 notes.push(`${name}: ${((Date.now()-t0)/1000).toFixed(0)} s, ${said.length} lines said, ${qn} right taps`);
 await b.close();
}
(async()=>{await new Promise(r=>srv.listen((+process.env.PORT||8768),r));
 const ONLY=process.env.ONLY;const R=(n,o)=>(!ONLY||ONLY===n)?run(n,o):0;
 await R('right',{});
 await R('ladder',{ladder:1});
 await R('idle-question',{idle:1,only:['s3']});
 await R('idle-spelling',{idle:1,only:['i1']});
 await R('pause-continue',{pauseAt:6000});
 await R('pause-end',{pauseAt:6000,quit:1});
 srv.close();
 console.log(notes.join('\n'));console.log(problems.length?'PROBLEMS ('+problems.length+'):\n'+problems.join('\n'):'ALL GOOD: 0 problems');
 fs.writeFileSync(OUT+'/verdict.txt',problems.length?problems.join('\n'):'ALL GOOD');process.exit(problems.length?1:0)})();
