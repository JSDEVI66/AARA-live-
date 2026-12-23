/* Mouth + home-art-leak check. Usage: ONLY=ep01 DUR=120 node tester/mouth.js [repo]
   (a) while Aara or the friend speaks a line longer than 1.5 s, their picture/class must change at least twice (mouth moves);
   (b) no art/home/* picture (e.g. the yellow NEW bow) may be visible while a game is running. Real time, default 120 s. */
const {chromium}=require(require.resolve('playwright',{paths:['/opt/node-tools/node_modules','.']}));
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';if(q.url.startsWith('/api'))return r.writeHead(404).end();fs.readFile(p,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(0,async()=>{
 const U='http://localhost:'+srv.address().port+'/',only=process.env.ONLY||'ep01',dur=(+process.env.DUR||120)*1000;let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const pg=await b.newPage({viewport:{width:1280,height:720}});
 await pg.goto(U);await pg.waitForTimeout(1200);await pg.click('#wGo');await pg.click('[data-g=girl]');await pg.click('#s1Next');await pg.fill('.nmA','Mia');await pg.click('.lvl [data-l="4-5"]');await pg.click('#s2Next');await pg.click('#s3Next');await pg.click('#s4Done');await pg.waitForTimeout(400);await pg.evaluate(()=>{const s=document.querySelector('#readySkip');s&&s.click()});await pg.waitForTimeout(1000);
 const i=await pg.evaluate(o=>EPS.findIndex(e=>e.file.startsWith(o)),only);
 await pg.evaluate(()=>{window.__L=[];window.__C={};window.__leak={};
  const log=(id)=>{const el=document.getElementById(id);if(!el)return;const f=()=>[...el.querySelectorAll('image.on,img.on,image.pose.on,image.fpose.on')].map(i=>i.dataset.p||i.getAttribute('src')).join(',')+'|'+(/\btalk\b/.test(el.className)?'T':'-');let last=f();window.__C[id]=[];
   setInterval(()=>{const n=f();if(n.split('|')[0]!==last.split('|')[0]){window.__C[id].push(performance.now());last=n}},50)};
  ['aara','mayil'].forEach(log);
  const s=say;say=async function(w,t){const a=performance.now();const r=await s.apply(this,arguments);window.__L.push([w,a,performance.now(),String(t).slice(0,50)]);return r};
  setInterval(()=>{const st=document.getElementById('stage');if(!st||!document.getElementById('stage').closest('.scr.on'))return;document.querySelectorAll('img').forEach(im=>{if(!/art\/home\//.test(im.getAttribute('src')||''))return;const r=im.getBoundingClientRect(),cs=getComputedStyle(im);let e=im,hid=false;while(e){const c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden'||+c.opacity===0){hid=true;break}e=e.parentElement}if(!hid&&r.width>3&&r.height>3&&r.right>0&&r.bottom>0&&r.left<innerWidth&&r.top<innerHeight)window.__leak[im.getAttribute('src')]=(window.__leak[im.getAttribute('src')]||0)+1})},500)});
 await pg.click(`#tiles .tile[data-ser=${/ep08/.test(only)?'missions':/ep09|ep10/.test(only)?'stories':'games'}]`);await pg.waitForTimeout(300);await pg.click(`#eps button[data-e="${i}"]`);
 if(process.env.SELFTEST){await pg.waitForTimeout(8000);await pg.evaluate(()=>{const im=document.createElement('img');im.src='art/home/newbow.webp';im.style.cssText='position:fixed;left:10px;top:10px;width:60px;z-index:9';document.body.appendChild(im);const a=document.getElementById('aara');if(a){window.__stopmouth=1}})}
 await pg.waitForTimeout(dur);
 const R=await pg.evaluate(()=>({L:window.__L,C:window.__C,leak:window.__leak}));
 let n=0,still=[];for(const [w,a,z,t] of R.L){const d=z-a;if(d<1500)continue;const id=w==='a'?'aara':'mayil';const ch=(R.C[id]||[]).filter(x=>x>=a&&x<=z).length;n++;if(ch<2)still.push(`${id} "${t}" ${(d/1000).toFixed(1)}s, ${ch} change(s)`)}
 ok(n>0,`${n} long spoken lines sampled in ${dur/1000}s`);
 ok(!still.length,`mouth moves on every long line (${still.length} lines with a still face)`+(still.length?': '+still.slice(0,6).join(' ; '):''));
 const lk=Object.keys(R.leak);ok(!lk.length,`no home page art visible inside the game (${lk.map(k=>k+' x'+R.leak[k]).join(', ')||'none'})`);
 await pg.screenshot({path:'/tmp/mouth-last.png'});await b.close();srv.close();console.log(fails?`${fails} FAIL`:'ALL PASS');process.exit(fails?1:0)})
