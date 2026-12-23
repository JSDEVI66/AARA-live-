/* "Turn your phone sideways" screen test. Usage: node tester/turnphone.js [repo]   env: SHOTS=/tmp/dir (save pictures)
   Real clicks, real window resizes. Checks: shows on an upright phone when a game opens (not on the home page), pauses the game,
   goes away by itself when the phone turns, the game carries on, shows again when turned upright mid-game and pauses, Play anyway works
   and stays away until the phone is turned, never shows on laptop, TV, or tablet (portrait or landscape), clip played once, text fits. */
const {chromium}=require(require.resolve('playwright',{paths:['/opt/node-tools/node_modules','.']}));
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),SH=process.env.SHOTS;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';if(q.url.startsWith('/api'))return r.writeHead(404).end();fs.readFile(p,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(0,async()=>{
 const U='http://localhost:'+srv.address().port+'/';let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const open=async(vp)=>{const pg=await b.newPage({viewport:vp,deviceScaleFactor:SH?2:1});
  await pg.addInitScript(()=>{Element.prototype.requestFullscreen=()=>Promise.resolve();window.__au=[];const A=window.Audio;window.Audio=function(u){window.__au.push(String(u));return new A(u)}});
  await pg.goto(U);await pg.waitForTimeout(1200);await pg.click('#wGo');await pg.click('[data-g=girl]');await pg.click('#s1Next');await pg.fill('.nmA','Mia');await pg.click('.lvl [data-l="4-5"]');await pg.click('#s2Next');await pg.click('#s3Next');await pg.click('#s4Done');await pg.waitForTimeout(400);
  await pg.evaluate(()=>{const s=document.querySelector('#readySkip');s&&s.click()});await pg.waitForTimeout(800);return pg};
 const start=async(pg)=>{const i=await pg.evaluate(()=>EPS.findIndex(e=>/ep02/.test(e.file)));await pg.click('#tiles .tile[data-ser=games]');await pg.waitForTimeout(300);await pg.click(`#eps button[data-e="${i}"]`)};
 const shown=pg=>pg.evaluate(()=>{const c=document.getElementById('turncard');return !!c&&getComputedStyle(c).display!=='none'});
 const prog=async(pg,ms)=>{const a=await pg.evaluate(()=>window.__n||0);await pg.waitForTimeout(ms);return (await pg.evaluate(()=>window.__n||0))>a};
 const hook=pg=>pg.evaluate(()=>{window.__n=0;const s=say;say=async function(){window.__n++;return s.apply(this,arguments)};setInterval(()=>{try{if(curAudio&&!curAudio.paused)window.__n++}catch(e){}},300)});
 /* A. upright phone */
 {const pg=await open({width:390,height:844});
  ok(!(await shown(pg)),'upright phone: not shown on the home page');
  await pg.evaluate(()=>{window.__au.length=0});
  await start(pg);await pg.waitForTimeout(1500);
  ok(await shown(pg),'upright phone: screen shows when a game opens');
  const clips=await pg.evaluate(()=>window.__au.filter(u=>/turn-phone/.test(u)).length);ok(clips===1,`upright phone: clip asked for once (${clips})`);
  await hook(pg);ok(!(await prog(pg,6000)),'upright phone: game is paused behind the screen (no speech/audio progress)');
  const fit=await pg.evaluate(()=>{const c=document.getElementById('turncard');return [...c.querySelectorAll('h1,p,button,.tcA,.tcPhone')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&r.width>10})&&document.documentElement.scrollWidth<=innerWidth+1});ok(fit,'upright phone: everything on the screen fits');
  const ab=await pg.evaluate(()=>{const a=document.querySelector('#turncard .tcA').getBoundingClientRect();return a.height});ok(ab>=200,`upright phone: Aara is big (${Math.round(ab)} px tall)`);
  if(SH){await pg.screenshot({path:SH+'/turn-390x844.png'})}
  await pg.setViewportSize({width:844,height:390});await pg.waitForTimeout(900);
  ok(!(await shown(pg)),'turned sideways: screen goes away by itself');
  ok(await prog(pg,12000),'turned sideways: game carries on');
  await pg.setViewportSize({width:390,height:844});await pg.waitForTimeout(900);
  ok(await shown(pg),'turned upright again mid-game: screen shows again');
  await pg.waitForTimeout(600);ok(!(await prog(pg,5000)),'turned upright again: game pauses');
  const clips2=await pg.evaluate(()=>window.__au.filter(u=>/turn-phone/.test(u)).length);ok(clips2===1,`clip not repeated while turning back and forth (${clips2})`);
  await pg.click('#tcAnyway');await pg.waitForTimeout(700);
  ok(!(await shown(pg)),'Play anyway: screen goes away');ok(await prog(pg,12000),'Play anyway: game carries on (today\'s behaviour)');
  await pg.setViewportSize({width:844,height:390});await pg.waitForTimeout(700);await pg.setViewportSize({width:390,height:844});await pg.waitForTimeout(900);
  ok(await shown(pg),'after turning and turning back, the screen is offered again');
  await pg.close()}
 /* B. user pause stays: pause card open, rotate, rotate back, still paused */
 {const pg=await open({width:844,height:390});await start(pg);await pg.waitForTimeout(3000);await pg.click('#pauseBtn');await pg.waitForTimeout(400);
  await pg.setViewportSize({width:390,height:844});await pg.waitForTimeout(800);await pg.setViewportSize({width:844,height:390});await pg.waitForTimeout(800);
  const pc=await pg.evaluate(()=>getComputedStyle(document.getElementById('pausecard')).display);ok(pc!=='none','Pause pressed, phone turned upright and back: still paused (pause card stays)');
  await pg.click('#resumeBtn',{timeout:3000}).catch(()=>{});await pg.waitForTimeout(500);
  ok(await pg.evaluate(()=>getComputedStyle(document.getElementById('pausecard')).display)==='none','then Keep playing works');
  await pg.close()}
 /* C. never on big or landscape screens */
 for(const [nm,vp] of [['laptop 1280x720',{width:1280,height:720}],['TV 1920x1080',{width:1920,height:1080}],['tablet portrait 768x1024',{width:768,height:1024}],['tablet portrait 820x1180',{width:820,height:1180}],['tablet landscape 1024x768',{width:1024,height:768}],['phone landscape 844x390',{width:844,height:390}],['phone landscape 667x375',{width:667,height:375}]]){
  const pg=await open(vp);await start(pg);await pg.waitForTimeout(2500);ok(!(await shown(pg)),`${nm}: never shown`);
  if(SH&&/820/.test(nm))await pg.screenshot({path:SH+'/tablet-820x1180.png'});await pg.close()}
 /* D. pictures at the usual phone sizes */
 if(SH)for(const vp of [[360,740],[375,667],[412,915],[430,932]]){const pg=await open({width:vp[0],height:vp[1]});await start(pg);await pg.waitForTimeout(1500);ok(await shown(pg),`${vp.join('x')}: shown`);await pg.screenshot({path:`${SH}/turn-${vp.join('x')}.png`});await pg.close()}
 console.log(fails?`${fails} FAIL`:'ALL PASS');await b.close();srv.close();process.exit(fails?1:0)})
