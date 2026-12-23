/* Email box test (setup end screen "All set!", Parents settings, add-another-child prompt). Usage: node tester/email.js <repoRoot>
   Uses a fake /api/subscribe: GET says email is on; POST answers by MODE (saved | fail500 | limit429 | noreply). */
const {chromium}=require(require.resolve('playwright',{paths:['/opt/node-tools/node_modules','.']}));
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));let MODE='saved';const posted=[];
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.ttf':'font/ttf','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{if(q.url.startsWith('/api/subscribe')){if(q.method==='GET')return r.writeHead(200,{'content-type':'application/json'}).end('{"on":true}');let b='';q.on('data',c=>b+=c);q.on('end',()=>{posted.push(b);if(MODE==='saved')r.writeHead(200,{'content-type':'application/json'}).end('{"saved":true}');else if(MODE==='fail500')r.writeHead(500).end('{}');else if(MODE==='limit429')r.writeHead(429).end('{}');else r.writeHead(200,{'content-type':'application/json'}).end('{"ok":true}')});return}
 let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';fs.readFile(p,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'content-type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(0);
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{const U='http://localhost:'+srv.address().port+'/';const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const errs=[];
 const on=pg=>pg.evaluate(()=>[...document.querySelectorAll('.scr.on')].map(s=>s.id).join(','));
 const vis=(pg,s)=>pg.evaluate(s=>{const e=document.querySelector(s);return !!e&&!e.hidden&&!!(e.offsetWidth||e.offsetHeight)},s);
 const toReady=async(pg)=>{await pg.goto(U);await pg.waitForTimeout(1200);await pg.click('#wGo');await pg.click('[data-g=girl]');await pg.click('#s1Next');await pg.fill('.nmA','Mia');await pg.click('.lvl [data-l="4-5"]');await pg.click('#s2Next');await pg.click('#s3Next');await pg.click('#s4Done');await pg.waitForTimeout(600)};
 /* sizes: ready screen must not scroll */
 for(const [w,h] of [[1280,720],[1366,768],[1920,1080],[390,844],[844,390],[667,375]]){MODE='saved';const pg=await b.newPage({viewport:{width:w,height:h}});pg.on('pageerror',e=>errs.push(e.message));await toReady(pg);
  const f=await pg.evaluate(()=>[document.querySelector('#ready').scrollHeight,innerHeight]);ok(await on(pg)==='ready'&&f[0]<=f[1]+1,`All set screen with the email box fits ${w}x${h} (${f.join('/')})`);await pg.close()}
 /* flow */
 const pg=await b.newPage({viewport:{width:1280,height:720}});pg.on('pageerror',e=>errs.push(e.message));MODE='saved';await toReady(pg);
 ok(await vis(pg,'#mailBox'),'email box shows on the All set screen');ok(!(await vis(pg,'#readyPlay')),"Let's play is hidden until the email is saved");ok(await vis(pg,'#readySkip'),'quiet skip link is there');
 await pg.fill('#mailIn','not-an-email');await pg.click('#mailGo');await pg.waitForTimeout(300);ok(/full email/i.test(await pg.textContent('#mailMsg')),'bad email gets a polite message');ok(posted.length===0,'bad email is not sent to the server');
 MODE='fail500';await pg.fill('#mailIn','mom@example.com');await pg.click('#mailGo');await pg.waitForTimeout(600);ok(/did not work/i.test(await pg.textContent('#mailMsg')),'server error shows "Sorry, that did not work"');ok(!(await vis(pg,'#readyPlay')),"no Let's play after a failed save");ok(await pg.evaluate(()=>!document.querySelector('#mailGo').disabled),'button can be tapped again after a failure');
 MODE='limit429';await pg.click('#mailGo');await pg.waitForTimeout(600);ok(/too many/i.test(await pg.textContent('#mailMsg')),'429 shows "Too many tries"');
 MODE='noreply';await pg.click('#mailGo');await pg.waitForTimeout(600);ok(!/thank/i.test(await pg.textContent('#mailMsg')),'no thank-you unless the server confirms the save');
 MODE='saved';await pg.click('#mailGo');await pg.waitForTimeout(700);ok(/thank you/i.test(await pg.textContent('#mailMsg')),'thank-you after a confirmed save');ok(await vis(pg,'#readyPlay'),"Let's play appears after the save");
 ok(posted.some(x=>/"consent":true/.test(x)&&/mom@example.com/.test(x)),'server received the email with consent=true');
 await pg.click('#readyPlay');await pg.waitForTimeout(3500);ok(await on(pg)==='stage',"Let's play starts a game");
 /* skip path ends on home */
 const p2=await b.newPage({viewport:{width:1280,height:720}});p2.on('pageerror',e=>errs.push(e.message));await toReady(p2);await p2.click('#readySkip');await p2.waitForTimeout(700);ok(await on(p2)==='home','skip link ends on the home page');
 /* Parents settings box + add-another-child prompt */
 await p2.evaluate(()=>document.querySelector('[data-lock=settings]').click());await p2.waitForTimeout(300);const q=await p2.evaluate(()=>document.querySelector('#pgate p').textContent);const [a1,a2]=q.match(/\d+/g).map(Number);await p2.click(`#pgate [data-v="${a1+a2}"]`);await p2.waitForTimeout(500);
 ok(await on(p2)==='settings'&&await vis(p2,'#setMailBox'),'Parents settings has the email box');
 await p2.fill('#setMailIn','dad@example.com');await p2.click('#setMailGo');await p2.waitForTimeout(700);ok(/thank you/i.test(await p2.textContent('#setMailMsg')),'Parents settings: saves and says thank you');
 await p2.goto(U);await p2.waitForTimeout(1000);await p2.evaluate(()=>document.querySelector('[data-i=addkid]').click());await p2.waitForTimeout(400);await p2.click('[data-g=boy]');await p2.click('#s1Next');await p2.fill('.nmA','Leo');await p2.click('.lvl [data-l="3-4"]');await p2.click('#s2Next');await p2.click('#s3Next');await p2.click('#s4Done');await p2.waitForTimeout(600);
 ok(await on(p2)==='home','after an email is saved, adding another child does not ask again');
 const p3=await b.newPage({viewport:{width:1280,height:720}});p3.on('pageerror',e=>errs.push(e.message));await toReady(p3);await p3.click('#readySkip');await p3.waitForTimeout(600);
 await p3.evaluate(()=>document.querySelector('[data-i=addkid]').click());await p3.waitForTimeout(400);await p3.click('[data-g=boy]');await p3.click('#s1Next');await p3.fill('.nmA','Leo');await p3.click('.lvl [data-l="3-4"]');await p3.click('#s2Next');await p3.click('#s3Next');await p3.click('#s4Done');await p3.waitForTimeout(600);
 ok(await on(p3)==='ready','adding another child before any email asks for the email');
 console.log('page errors:',errs.length?errs:'none');if(errs.length)fails++;await b.close();srv.close();console.log(fails?`${fails} FAIL`:'ALL PASS');process.exit(fails?1:0)})();
