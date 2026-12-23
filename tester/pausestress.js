/* Pause stress test: many quick Pause / Continue presses with REAL clicks at random moments, then the game must still work.
   Usage: node tester/pausestress.js <repoRoot>   env: GAMES=ep01,ep08,ep02,ep09  ROUNDS=60  SEED=1
   Mixes: single presses, double-clicks on Pause and Continue, tab away/back in the middle, Pause pressed while the card is open.
   FAIL = after the burst a button does not respond, the Pause card cannot be closed, or the game makes no progress for 20 s. */
const {chromium}=require(require.resolve('playwright',{paths:['/opt/node-tools/node_modules','.']}));
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.ttf':'font/ttf','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';if(q.url.startsWith('/api'))return r.writeHead(404).end();fs.readFile(p,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'content-type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(0);
let seed=+process.env.SEED||1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const GAMES=(process.env.GAMES||'ep01,ep08,ep02,ep09').split(','),ROUNDS=+process.env.ROUNDS||60;
(async()=>{const U='http://localhost:'+srv.address().port+'/';const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 await Promise.all(GAMES.map(async g=>{const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(U);await pg.waitForTimeout(1000);await pg.click('#wGo');await pg.click('[data-g=girl]');await pg.click('#s1Next');await pg.fill('.nmA','Mia');await pg.click('.lvl [data-l="4-5"]');await pg.click('#s2Next');await pg.click('#s3Next');await pg.click('#s4Done');await pg.waitForTimeout(400);await pg.evaluate(()=>document.querySelector('#readySkip')&&document.querySelector('#readySkip').click());
  await pg.evaluate(()=>{window.__prog=0;setInterval(()=>{const zv=document.querySelector('#zsvid');if(zv&&!zv.paused&&!zv.ended)window.__prog++},400);try{const s=say;say=async function(){window.__prog++;return s.apply(this,arguments)}}catch(e){}try{const l=listen;listen=function(q,ms){window.__prog++;const p=l(q,ms);setTimeout(()=>{const ok=q.choices.findIndex(c=>c.ok),bs=[...document.querySelectorAll('#choices button')];if(bs.length)bs[ok>=0?ok:0].click()},2500);return p}}catch(e){}setInterval(()=>{try{if(curAudio&&!curAudio.paused)window.__prog++}catch(e){}},400)});
  const i=await pg.evaluate(g=>EPS.findIndex(e=>e.file.startsWith(g)),g);await pg.evaluate(i=>{if(window.startEp)startEp(EPS[i]);else{S.ep=EPS[i].file;save();document.querySelector('#epFeat button').click()}},i);await pg.waitForTimeout(5000+Math.floor(rnd()*4000));
  const click=sel=>pg.click(sel,{timeout:1500,force:false}).then(()=>1,()=>0);
  const cardOn=()=>pg.evaluate(()=>getComputedStyle(document.querySelector('#pausecard')).display!=='none');
  const stage=()=>pg.evaluate(()=>document.querySelector('#stage').classList.contains('on'));
  let misses=0,n=0;
  for(let k=0;k<ROUNDS&&await stage();k++){const r=rnd();n++;
   if(r<.55){if(!await click('#pauseBtn'))misses++;await sleep(30+rnd()*450);if(!await click('#resumeBtn'))misses++}
   else if(r<.7){await pg.dblclick('#pauseBtn',{timeout:1500}).catch(()=>misses++);await sleep(100+rnd()*300);await pg.dblclick('#resumeBtn',{timeout:1500}).catch(()=>misses++)}
   else if(r<.8){await click('#pauseBtn');await click('#pauseBtn');await sleep(200);await click('#resumeBtn')}
   else if(r<.9){await click('#pauseBtn');await pg.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await sleep(300+rnd()*600);await pg.evaluate(()=>{Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await sleep(200);
     if(await pg.evaluate(()=>document.querySelector('#lidcard').classList.contains('on')))await click('#lidGo');else await click('#resumeBtn')}
   else{await sleep(rnd()*2500)}
   await sleep(rnd()*700)}
  /* after the burst: everything must still work */
  if(await cardOn())await click('#resumeBtn');if(await pg.evaluate(()=>document.querySelector('#lidcard').classList.contains('on')))await click('#lidGo');await sleep(1000);
  const st=await stage();const back=!await cardOn();
  ok(st,`${g}: game still running after ${n} pause bursts`);ok(back,`${g}: pause card is closed after the last Continue`);
  const p0=await pg.evaluate(()=>window.__prog);await sleep(20000);const p1=await pg.evaluate(()=>window.__prog);ok(!st||p1>p0+1||!(await stage()),`${g}: game keeps making progress for 20 s after the burst (progress ${p0} -> ${p1})`);
  if(await stage()){const a=await click('#pauseBtn');await sleep(600);const shown=await cardOn();ok(a&&shown,`${g}: Pause still works after the burst`);const c=await click('#resumeBtn');await sleep(500);ok(c&&!await cardOn(),`${g}: Continue still works after the burst`);
   await click('#pauseBtn');await sleep(600);const q=await click('#quitBtn');let left=false;for(let t=0;t<16&&!left;t++){await sleep(500);left=!await stage()}ok(q&&left,`${g}: End game still works after the burst`)}
  ok(true,`${g}: ${misses} clicks did not land during the burst (a button missing a click while the card flips is normal; more than ${Math.round(n*0.6)} is a problem)`);if(misses>n*0.6){fails++;console.log('FAIL '+g+': too many missed clicks ('+misses+') during the burst')}
  console.log(`${g}: page errors: ${errs.length?errs.slice(0,3):'none'}`);if(errs.length)fails++;await pg.close()}));
 await b.close();srv.close();console.log(fails?`${fails} FAIL`:'ALL PASS');process.exit(fails?1:0)})();
