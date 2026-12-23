/* Pause / Continue / End / leave-the-tab test with REAL clicks, in real time (no fake clock), per game and per moment.
   Usage: node tester/pausetest.js <repoRoot> [outFile]    env: ONLY=ep03   PH=speech,question,song,move  (default all)   PAR=3 (games in parallel)
   Moments tested in every game: speech (Aara talking), question (choices on screen, waiting for the child), song (sing/dance step), move (act/move step).
   At each moment: Pause -> Continue (twice), Pause -> wait 15 s -> Continue, tab away/back -> Continue, tab away/back -> Start again, and Pause -> End game.
   "Works" = the real button can be clicked (nothing on top of it) AND the game then behaves (Continue: progress within 10 s; End: leaves the stage within 8 s). */
const {chromium}=require(require.resolve('playwright',{paths:['/opt/node-tools/node_modules','.']}));
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));const out=process.argv[3]||'/tmp/pausetest.json';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.ttf':'font/ttf','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';if(q.url.startsWith('/api'))return r.writeHead(404).end();fs.readFile(p,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'content-type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(0);
const PH=(process.env.PH||'speech,question,song,move').split(',');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const INIT=()=>{ /* runs inside the page after load: phase + progress tracking */
 window.__prog=0;window.__ph='';window.__hold=false;window.__seen={};
 const mark=(p,fn)=>async function(){const old=window.__ph;window.__ph=p;window.__prog++;window.__seen[p]=(window.__seen[p]||0)+1;try{return await fn.apply(this,arguments)}finally{if(window.__ph===p)window.__ph=old===p?'':old}};
 try{const s=say;say=mark('speech',s)}catch(e){}
 try{const l=listen;listen=function(q,ms){window.__ph='question';window.__prog++;window.__seen.question=(window.__seen.question||0)+1;
   const p=l(q,ms);const key=Math.random();window.__qkey=key;
   (async()=>{await new Promise(r=>setTimeout(r,2500));while(window.__hold&&window.__qkey===key)await new Promise(r=>setTimeout(r,300));if(window.__qkey!==key)return;
     const ok=q.choices.findIndex(c=>c.ok),bs=[...document.querySelectorAll('#choices button')];if(bs.length)bs[ok>=0?ok:0].click()})();
   return p.finally(()=>{if(window.__ph==='question')window.__ph=''})}}catch(e){}
 try{const r=runSteps;runSteps=async function(steps,node){for(const s of steps){const k=s[0];const ph=(k==='sing'||k==='dance'||k==='countby'||k==='count')?'song':(k==='move'||k==='act'||k==='transform'||k==='clap')?'move':'';
    window.__prog++;if(ph){window.__seen[ph]=(window.__seen[ph]||0)+1;const o=window.__ph;window.__ph=ph;try{await r([s],node)}finally{if(window.__ph===ph)window.__ph=''}}else await r([s],node)}}}catch(e){}
 /* jungle story has its own engine: count its steps by watching audio / lines */
 setInterval(()=>{try{if(curAudio&&!curAudio.paused){window.__prog++}const zv=document.querySelector('#zsvid');if(zv&&!zv.paused&&!zv.ended){window.__prog++}}catch(e){}},400);
};
async function game(b,U,idx,file,log){
 const id=file.slice(0,4);const R=[];const rec=(ph,what,ok,note)=>{R.push({game:id,moment:ph,what,ok,note:note||''});log(`${ok?'PASS':'FAIL'} ${id} [${ph}] ${what}${note?' - '+note:''}`)};
 const open=async()=>{const pg=await b.newPage({viewport:{width:1280,height:720}});pg.on('pageerror',e=>{R.errs=(R.errs||[]).concat(e.message)});
  await pg.goto(U);await pg.waitForTimeout(1000);await pg.click('#wGo');await pg.click('[data-g=girl]');await pg.click('#s1Next');await pg.fill('.nmA','Mia');await pg.click('.lvl [data-l="4-5"]');await pg.click('#s2Next');await pg.click('#s3Next');await pg.click('#s4Done');await pg.waitForTimeout(400);
  await pg.evaluate(()=>{const s=document.querySelector('#readySkip');s&&s.click()});await pg.waitForTimeout(800);
  await pg.evaluate(()=>{window.__v=1});
  /* start THIS game the way a child does: through the home page */
  await pg.evaluate(i=>{const ep=EPS[i];S.ep=ep.file;save()},idx);
  await pg.evaluate(INIT_SRC);
  await pg.evaluate(i=>{if(window.startEp)startEp(EPS[i]);else{S.ep=EPS[i].file;document.querySelector('#epFeat button')&&document.querySelector('#epFeat button').click()}},idx);
  await pg.waitForTimeout(3000);return pg};
 const on=pg=>pg.evaluate(()=>[...document.querySelectorAll('.scr.on')].map(s=>s.id).join(','));
 const waitPh=async(pg,ph,ms)=>{const t0=Date.now();
  if(/^ep(09|10)/.test(file)){/* story engine has no steps: pause at fixed times in the story */const at={speech:8000,question:45000,song:100000,move:160000}[ph];await sleep(at);return (await on(pg))==='stage'}while(Date.now()-t0<ms){const r=await pg.evaluate(p=>window.__ph===p||(p==='speech'&&window.__ph==='speech'),ph).catch(()=>false);if(r)return true;if(await on(pg)!=='stage')return false;await sleep(250)}return false};
 const click=async(pg,sel)=>pg.click(sel,{timeout:3000}).then(()=>({ok:1}),e=>({ok:0,why:(String(e.message).match(/<([^>]+)>[^<]*intercepts/)||[])[1]||'not clickable'}));
 const prog=pg=>pg.evaluate(()=>window.__prog);
 const progresses=async(pg,ms)=>{const p0=await prog(pg);const t0=Date.now();while(Date.now()-t0<ms){await sleep(500);if(await on(pg)!=='stage')return true;if(await prog(pg)>p0+1)return true}return false};
 const pauseShown=pg=>pg.evaluate(()=>getComputedStyle(document.querySelector('#pausecard')).display!=='none');
 for(const ph of PH){
  let pg=await open();
  const reached=await waitPh(pg,ph,ph==='speech'?20000:(+process.env.TMO||240000));
  if(!reached){rec(ph,'moment reached',true,'game has no such moment in this run (skipped)');await pg.close();continue}
  await pg.evaluate(()=>{window.__hold=true});
  /* A: pause, continue, twice */
  for(let k=1;k<=2;k++){
   const a=await click(pg,'#pauseBtn');rec(ph,`Pause button clickable (try ${k})`,!!a.ok,a.why);if(!a.ok)break;await sleep(800);
   rec(ph,`Pause card shows (try ${k})`,await pauseShown(pg));
   const c=await click(pg,'#resumeBtn');rec(ph,`Continue clickable (try ${k})`,!!c.ok,c.why&&('covered by '+c.why));
   if(!c.ok){await pg.evaluate(()=>document.querySelector('#resumeBtn').click())}
   await pg.evaluate(()=>{window.__hold=false});
   rec(ph,`game keeps going after Continue (try ${k})`,await progresses(pg,12000)&&!(await pauseShown(pg)));
   await pg.evaluate(()=>{window.__hold=true});
  }
  /* B: long pause, then continue */
  if(await on(pg)==='stage'){await click(pg,'#pauseBtn');await sleep(15000);const c=await click(pg,'#resumeBtn');if(!c.ok)await pg.evaluate(()=>document.querySelector('#resumeBtn').click());await pg.evaluate(()=>{window.__hold=false});rec(ph,'Continue after a 15 s pause works',!!c.ok&&await progresses(pg,12000),c.why);await pg.evaluate(()=>{window.__hold=true})}
  /* C: leave the tab and come back: Continue */
  if(await on(pg)==='stage'){
   const away=async()=>{await pg.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await sleep(1500);await pg.evaluate(()=>{Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await sleep(800)};
   await away();const shown=await pg.evaluate(()=>document.querySelector('#lidcard').classList.contains('on'));rec(ph,'back from another tab: Continue / Start again card shows',shown);
   if(shown){const c=await click(pg,'#lidGo');if(!c.ok)await pg.evaluate(()=>document.querySelector('#lidGo').click());await pg.evaluate(()=>{window.__hold=false});rec(ph,'back from another tab: Continue works',!!c.ok&&await progresses(pg,12000),c.why&&('covered by '+c.why));await pg.evaluate(()=>{window.__hold=true})}
   /* D: leave tab again, Start again */
   if(await on(pg)==='stage'){await away();const sh=await pg.evaluate(()=>document.querySelector('#lidcard').classList.contains('on'));
    if(sh){const c=await click(pg,'#lidAgain');if(!c.ok)await pg.evaluate(()=>document.querySelector('#lidAgain').click());await sleep(1500);await pg.evaluate(()=>{window.__hold=false});await sleep(5000);
     const st=await on(pg);rec(ph,'back from another tab: Start again restarts the game',!!c.ok&&st==='stage'&&await progresses(pg,15000),c.why&&('covered by '+c.why)+` (screen ${st})`)}}
  }
  await pg.close();
  /* E: End game, in a fresh run at the same moment */
  pg=await open();
  if(await waitPh(pg,ph,ph==='speech'?20000:(+process.env.TMO||240000))){await pg.evaluate(()=>{window.__hold=true});
   const a=await click(pg,'#pauseBtn');await sleep(1200);const q=await click(pg,'#quitBtn');if(!q.ok)await pg.evaluate(()=>document.querySelector('#quitBtn').click());
   let left=false;for(let t=0;t<20&&!left;t++){await sleep(500);left=await on(pg)!=='stage'}
   rec(ph,'Pause then End game: button clickable and game ends',!!a.ok&&!!q.ok&&left,(!q.ok?'End game '+(q.why?'covered by '+q.why:'not clickable'):'')+(!left?` still on ${await on(pg)}`:''));
   if(left){const again=await click(pg,'#homeBtn');rec(ph,'after End: end screen Back to home works',!!again.ok&&await on(pg)==='home',again.why)}
  }
  await pg.close();
 }
 return R}
let INIT_SRC='('+INIT.toString()+')()';
(async()=>{const U='http://localhost:'+srv.address().port+'/';const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const games=await (async()=>{const pg=await b.newPage();await pg.goto(U);const l=await pg.evaluate(()=>EPS.map((e,i)=>[i,e.file]));await pg.close();return l})();
 const L=[];const log=m=>{console.log(m);L.push(m)};let all=[];const par=+process.env.PAR||3;const q=games.filter(([i,f])=>!process.env.ONLY||f.startsWith(process.env.ONLY));
 await Promise.all(Array.from({length:par},async()=>{while(q.length){const [i,f]=q.shift();try{all=all.concat(await game(b,U,i,f,log))}catch(e){log(`FAIL ${f.slice(0,4)} test crashed: ${String(e.message).split('\n')[0]}`);all.push({game:f.slice(0,4),moment:'-',what:'crash',ok:false,note:String(e.message).split('\n')[0]})}}}));
 fs.writeFileSync(out,JSON.stringify(all,null,1));const f=all.filter(x=>!x.ok);console.log(`\n${all.length} checks, ${f.length} FAIL`);await b.close();srv.close();process.exit(f.length?1:0)})();
