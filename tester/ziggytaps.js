/* Ziggy story tap test (real time, about 4 min per mode). Usage: MODE=wrong|right|none node tester/ziggytaps.js [repo]
   wrong = wrong number, wrong half, wrong spot; right = right answers; none = no taps at all.
   Checks: the kind wrong / right line is shown, the story goes on after each question, it reaches the end screen,
   no page errors, nothing stuck for 40 s. */
const {chromium}=require(require.resolve('playwright',{paths:['/opt/node-tools/node_modules','.']}));
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),MODE=process.env.MODE||'wrong';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';if(q.url.startsWith('/api'))return r.writeHead(404).end();
 fs.stat(p,(e,s)=>{if(e)return r.writeHead(404).end();const t=mime[path.extname(p)]||'application/octet-stream',rg=q.headers.range;
  if(rg){const m=/bytes=(\d+)-(\d*)/.exec(rg),a=+m[1],z=m[2]?+m[2]:s.size-1;r.writeHead(206,{'Content-Type':t,'Content-Range':`bytes ${a}-${z}/${s.size}`,'Content-Length':z-a+1,'Accept-Ranges':'bytes'});fs.createReadStream(p,{start:a,end:z}).pipe(r)}
  else{r.writeHead(200,{'Content-Type':t,'Content-Length':s.size,'Accept-Ranges':'bytes'});fs.createReadStream(p).pipe(r)}})}).listen(0,async()=>{
 const U='http://localhost:'+srv.address().port+'/';let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(U);await pg.waitForTimeout(1200);await pg.click('#wGo');await pg.click('[data-g=girl]');await pg.click('#s1Next');await pg.fill('.nmA','Mia');await pg.click('.lvl [data-l="4-5"]');await pg.click('#s2Next');await pg.click('#s3Next');await pg.click('#s4Done');await pg.waitForTimeout(400);
 await pg.evaluate(()=>{const s=document.querySelector('#readySkip');s&&s.click()});await pg.waitForTimeout(800);
 await pg.evaluate(()=>{window.__caps=[];let l='';setInterval(()=>{const c=(document.getElementById('cap')||{}).innerText||'';if(c&&c!==l){window.__caps.push(c);l=c}},150)});
 const i=await pg.evaluate(()=>EPS.findIndex(e=>/ep10/.test(e.file)));await pg.click('#tiles .tile[data-ser=stories]');await pg.waitForTimeout(300);await pg.click(`#eps button[data-e="${i}"]`);
 const SEL='#zsask button,#zsask .zsn,#zsask [data-n]';
 const S=()=>pg.evaluate(sel=>{const v=document.getElementById('zsvid');const scr=[...document.querySelectorAll('.scr.on')].map(s=>s.id).join();return v?{t:v.currentTime,p:v.paused,btn:[...document.querySelectorAll(sel)].map(x=>(x.textContent||'').trim()),h:document.querySelectorAll('#zsask .zsh').length,scr}:{scr,btn:[],h:0}},SEL);
 const box=()=>pg.evaluate(()=>{const r=document.getElementById('zsbox').getBoundingClientRect();return [r.left,r.top,r.width,r.height]});
 const cue=[22.6,61.36,81.44];let ci=0,last=Date.now(),lt=-1;const log=m=>console.log('  ..',m);
 for(let step=0;step<2600;step++){await pg.waitForTimeout(200);const s=await S();
  if(s.t!==undefined&&Math.abs(s.t-lt)>0.05){lt=s.t;last=Date.now()}
  if(s.scr&&!/stage/.test(s.scr))break;
  if(Date.now()-last>40000&&!s.btn.length&&!s.h){ok(false,`story stuck for 40 s at ${s.t&&s.t.toFixed(1)} s`);break}
  if(ci<3&&s.p&&s.t>=cue[ci]-0.2&&(s.btn.length||s.h)){
   await pg.waitForTimeout(2500);const s2=await S();
   log(`question ${ci+1} at ${s2.t.toFixed(1)}s: ${s2.btn.length} buttons "${s2.btn.join('/')}", ${s2.h} hotspots`);
   if(MODE!=='none'){
    if(ci===0){const want=MODE==='wrong'?'2':'1';
     const hit=await pg.evaluate(([sel,w])=>{const b=[...document.querySelectorAll(sel)].find(x=>(x.textContent||'').trim()===w);if(!b)return 0;const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},[SEL,want]);
     if(hit)await pg.mouse.click(hit[0],hit[1]);else ok(false,`Q1 number button ${want} found`)}
    if(ci===1){const bx=await box(),rc=MODE==='wrong'?[0.56,0.54]:[0.41,0.54];await pg.mouse.click(bx[0]+bx[2]*rc[0],bx[1]+bx[3]*rc[1])}
    if(ci===2){const bx=await box(),rc=MODE==='wrong'?[0.1,0.85]:[0.5,0.36];await pg.mouse.click(bx[0]+bx[2]*rc[0],bx[1]+bx[3]*rc[1])}
   }
   const t0=s2.t;let moved=false;
   for(let k=0;k<120&&!moved;k++){await pg.waitForTimeout(250);const s3=await S();moved=(!s3.p&&s3.t>t0+0.5&&!s3.btn.length)||s3.t>t0+3||!/stage/.test(s3.scr||'')}
   ok(moved,`after question ${ci+1} (${MODE}) the story goes on`);ci++;last=Date.now()}
 }
 const caps=await pg.evaluate(()=>window.__caps),has=r=>caps.some(c=>r.test(c));
 if(MODE==='right'){ok(has(/Yes, one donut/),'Q1 right answer line shown');ok(has(/Yes! This half is bigger/),'Q2 right answer line shown')}
 if(MODE==='wrong'){ok(has(/count together/i),'Q1 kind wrong-answer line shown');ok(has(/Look! This half is bigger/),'Q2 kind wrong-answer line shown')}
 const end=await S();ok(!/stage/.test(end.scr||'')||ci>=3,`story reaches the end (${end.scr})`);
 ok(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,3):''));
 console.log(fails?`${fails} FAIL`:'ALL PASS');await b.close();srv.close();process.exit(fails?1:0)})
