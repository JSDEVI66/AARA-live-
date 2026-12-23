/* Click-everything pass (app level). Usage: node tester/clicks.js [repoRoot]   env: ONLY=ep03 (one game), QUICK=1 (skip per-game pause tests except 3)
   Clicks every button on home, menu, series pages, filters, What's new, Continue, Parents fold; starts every game from its series page,
   then Pause -> Keep playing (must resume) and Pause -> End game (must leave the game). Prints PASS/FAIL lines, exit 1 on any FAIL. */
const {chromium}=require(require.resolve('playwright',{paths:['/opt/node-tools/node_modules','.']}));
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.ttf':'font/ttf','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';if(q.url.startsWith('/api'))return r.writeHead(404).end();fs.readFile(p,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'content-type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(0);
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const on=pg=>pg.evaluate(()=>[...document.querySelectorAll('.scr.on')].map(s=>s.id).join(','));
(async()=>{const U='http://localhost:'+srv.address().port+'/';
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const errs=[];
 const fresh=async(vp)=>{const pg=await b.newPage({viewport:vp||{width:1280,height:720}});pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(U);await pg.waitForTimeout(1200);await pg.click('#wGo');await pg.click('[data-g=girl]');await pg.click('#s1Next');await pg.fill('.nmA','Mia');await pg.click('.lvl [data-l="4-5"]');await pg.click('#s2Next');await pg.click('#s3Next');await pg.click('#s4Done');await pg.waitForTimeout(400);
  await pg.evaluate(()=>{const s=document.querySelector('#readySkip');s&&s.click()});await pg.waitForTimeout(1000);return pg};
 const gate=async pg=>{await pg.waitForSelector('#pgate p',{timeout:3000});const q=await pg.evaluate(()=>document.querySelector('#pgate p').textContent);const [a,c]=q.match(/\d+/g).map(Number);await pg.click(`#pgate [data-v="${a+c}"]`);await pg.waitForTimeout(500)};
 const games=await (async()=>{const pg=await b.newPage();await pg.goto(U);const l=await pg.evaluate(()=>EPS.map((e,i)=>[i,e.file]));await pg.close();return l})();
 const ser=f=>/ep08/.test(f)?'missions':/ep09|ep10/.test(f)?"stories":'games';
 /* 1. home + menu + series */
 {const pg=await fresh();ok(await on(pg)==='home','home shows after setup');
  for(const k of ['games','missions','stories']){await pg.click(`#tiles .tile[data-ser=${k}]`);await pg.waitForTimeout(300);ok(await on(pg)==='series',`series card "${k}" opens its page`);
   const n=await pg.evaluate(()=>document.querySelectorAll('#eps button').length);ok(n>0,`${k} page lists ${n} card(s)`);
   const nt=await pg.evaluate(()=>document.querySelectorAll('#tagf button').length);for(let j=1;j<=nt;j++){await pg.click(`#tagf button:nth-child(${j})`);await pg.waitForTimeout(100)}if(nt){ok(true,`${k}: clicked ${nt} filter buttons`);await pg.click('#tagf button:first-child')}
   await pg.click('#serBack');await pg.waitForTimeout(300);ok(await on(pg)==='home',`${k} page Back returns home`)}
  /* What's new preview + Parents fold */
  await pg.click('#wnPrev');await pg.waitForTimeout(800);const pv=await pg.evaluate(()=>{const v=document.querySelector('#wnVid');return !v.hidden&&!v.error});ok(pv,"What's new preview clip plays");await pg.click('#wnPrev');await pg.waitForTimeout(200);
  await pg.click('#mhParents');const f1=await pg.evaluate(()=>document.querySelector('#grpParents').classList.contains('fold'));await pg.click('#mhParents');const f2=await pg.evaluate(()=>document.querySelector('#grpParents').classList.contains('fold'));ok(f1!==f2,'Parents group folds and unfolds');
  /* every menu item */
  const items=await pg.evaluate(()=>[...document.querySelectorAll('#hmenu button[data-i],#hmenu button[data-w],#hmenu button[data-lock]')].map(x=>x.dataset.i?'i:'+x.dataset.i:x.dataset.w?'w:'+x.dataset.w:'l:'+x.dataset.lock));
  for(const it of items){await pg.evaluate(()=>{document.querySelector('#hmenu').classList.add('open')});const sel=`#hmenu button[data-${it[0]==='i'?'i':it[0]==='w'?'w':'lock'}="${it.slice(2)}"]`;
   await pg.evaluate(s=>document.querySelector(s).click(),sel);await pg.waitForTimeout(400);
   if(it.startsWith('l:'))await gate(pg).catch(()=>{});
   const sc=await on(pg),pop=await pg.evaluate(()=>!!document.querySelector('#pgate[style*="flex"],.modal,.sheet,dialog[open]'));
   ok(sc!=='home'||pop||it==='i:share'||it==='i:install'||it==='i:follow'||it==='i:printables',`menu "${it}" does something (screen ${sc||'none'})`);
   await pg.evaluate(()=>{const g=document.querySelector('#pgate');if(g)g.style.display='none';const h=document.querySelector('[data-go=home],#infoBack,#setDone,#repBack,#whoBack');});
   await pg.goto(U);await pg.waitForTimeout(900)}
  for(const id of ['#switchKid','#gear']){await pg.evaluate(i=>{document.querySelector(i).click()},id);await pg.waitForTimeout(400);if(id==='#gear')await gate(pg).catch(()=>{});ok(await on(pg)!=='home',`${id} opens something`);await pg.goto(U);await pg.waitForTimeout(800)}
  await pg.close()}
 /* 2. every game: start from series page, Pause -> Keep playing, Pause -> End game */
 for(const [i,file] of games){if(process.env.ONLY&&!file.startsWith(process.env.ONLY))continue;
  const pg=await fresh();await pg.click(`#tiles .tile[data-ser=${ser(file)}]`);await pg.waitForTimeout(300);
  await pg.click(`#eps button[data-e="${i}"]`);await pg.waitForTimeout(4000);const id=file.slice(0,4);
  ok(await on(pg)==='stage',`${id} starts from its series page`);
  await pg.click('#pauseBtn');await pg.waitForTimeout(500);ok(await pg.evaluate(()=>getComputedStyle(document.querySelector('#pausecard')).display!=='none'),`${id} Pause shows the pause card`);
  const rc=await pg.click('#resumeBtn',{timeout:3000}).then(()=>1,()=>0);await pg.waitForTimeout(1500);if(!rc)await pg.evaluate(()=>document.querySelector('#resumeBtn').click());ok(rc&&await pg.evaluate(()=>getComputedStyle(document.querySelector('#pausecard')).display==='none')&&await on(pg)==='stage',`${id} Keep playing can be clicked and resumes`);
  await pg.click('#pauseBtn');await pg.waitForTimeout(3000);const qc=await pg.click('#quitBtn',{timeout:3000}).then(()=>1,()=>0);if(!qc)await pg.evaluate(()=>document.querySelector('#quitBtn').click());
  let left=false;for(let t=0;t<16&&!left;t++){await pg.waitForTimeout(500);left=await on(pg)!=='stage'}
  ok(left&&qc,`${id} End game can be clicked after Pause and leaves the game (now ${await on(pg)})`);
  await pg.close()}
 console.log('page errors:',errs.length?errs:'none');if(errs.length)fails++;
 await b.close();srv.close();console.log(fails?`${fails} FAIL`:'ALL PASS');process.exit(fails?1:0)})();
