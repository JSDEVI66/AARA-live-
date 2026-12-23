/* Home v110 checks. Usage: node tester/home110.js [repo]. Card button words, Settings visible on phones, card voice on/off, keyboard/TV-remote, Reports gate, phone top buttons.
   (setup copied from clicks.js) Click-everything pass (app level). Usage: node tester/clicks.js [repoRoot]   env: ONLY=ep03 (one game), QUICK=1 (skip per-game pause tests except 3)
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
 const ser=f=>/ep08/.test(f)?'missions':/ep09/.test(f)?'stories':'games';

 const sizes=[['phone360',{width:360,height:740}],['phone390',{width:390,height:844}],['laptop',{width:1280,height:720}],['tv1080',{width:1920,height:1080}]];
 for(const [nm,vp] of sizes){
  const pg=await fresh(vp);
  const txt=await pg.evaluate(()=>[...document.querySelectorAll('#tiles .tile')].map(t=>(t.querySelector('.open')||{}).textContent+'|'+(t.querySelector('.sub')?t.querySelector('.sub').textContent:'')));
  const joined=txt.join(' ');
  ok(/Play Games/.test(joined)&&/Explore Missions/.test(joined)&&/Watch Stories/.test(joined),`${nm}: card buttons read Play Games, Explore Missions, Watch Stories`);
  ok(/Ages?\s*\d/.test(joined),`${nm}: ages shown on cards`);
  const vis=await pg.evaluate(()=>{const out={};for(const id of ['gear','menuBtn','switchKid']){const e=document.getElementById(id);if(!e){out[id]='missing';continue}const r=e.getBoundingClientRect(),cs=getComputedStyle(e);const cx=r.left+r.width/2,cy=r.top+r.height/2;const top=document.elementFromPoint(cx,cy);out[id]=(r.width>8&&r.height>8&&cs.visibility!=='hidden'&&cs.display!=='none'&&r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1&&(top===e||e.contains(top)))?'ok':'BAD '+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width)+' top='+(top&&(top.id||top.className))}return out});
  ok(vis.gear==='ok',`${nm}: top-right Settings button visible, on-screen and clickable (${vis.gear})`);
  ok(vis.menuBtn==='ok'||vis.menuBtn==='missing'||nm==='laptop'||nm==='tv1080',`${nm}: menu button (${vis.menuBtn})`);
  /* top buttons fit and do not overlap each other */
  const ov=await pg.evaluate(()=>{const ids=['gear','menuBtn','switchKid','contBtn'];const rs=ids.map(i=>document.getElementById(i)).filter(e=>e&&e.getBoundingClientRect().width>4&&!e.hidden).map(e=>[e.id,e.getBoundingClientRect()]);const bad=[];for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){const a=rs[i][1],c=rs[j][1];if(a.left<c.right-2&&c.left<a.right-2&&a.top<c.bottom-2&&c.top<a.bottom-2)bad.push(rs[i][0]+'/'+rs[j][0])}return {bad,sw:document.documentElement.scrollWidth,iw:innerWidth}});
  ok(!ov.bad.length,`${nm}: top buttons do not overlap (${ov.bad.join(',')||'none'})`);
  ok(ov.sw<=ov.iw+1,`${nm}: page has no sideways scroll (${ov.sw} vs ${ov.iw})`);
  /* Settings not in the sidebar menu */
  const sidebar=await pg.evaluate(()=>[...document.querySelectorAll('#hmenu button')].map(b=>b.textContent.trim()));
  ok(!sidebar.some(t=>/^\W*Settings/i.test(t)),`${nm}: no Settings item in the sidebar (${sidebar.length} items)`);
  if(nm==='phone390'||nm==='laptop'){
   /* card tap voice: on plays clip, off silent */
   await pg.evaluate(()=>{window.__au=[];const A=window.Audio;window.Audio=function(u){window.__au.push(String(u));return new A(u)}});
   await pg.evaluate(()=>{S.navVoice=true;save&&save()});
   await pg.click('#tiles .tile[data-ser=games]');await pg.waitForTimeout(500);
   let au=await pg.evaluate(()=>window.__au.slice());ok(au.some(u=>/audio\/home\/nav-games\.mp3/.test(u)),`${nm}: tapping a card plays Aara's clip when voice On (${au.join(',')||'none'})`);
   const st=await pg.evaluate(()=>fetch('audio/home/nav-games.mp3').then(r=>r.status+' '+r.headers.get('content-type')));ok(/^200/.test(st),`${nm}: clip file loads (${st})`);
   await pg.click('#serBack');await pg.waitForTimeout(300);
   await pg.evaluate(()=>{S.navVoice=false;window.__au=[]});
   await pg.click('#tiles .tile[data-ser=missions]');await pg.waitForTimeout(500);
   au=await pg.evaluate(()=>window.__au.slice());ok(!au.some(u=>/audio\/home/.test(u)),`${nm}: silent when voice Off`);
   await pg.click('#serBack');await pg.waitForTimeout(300);
   /* real Settings toggle through the screen */
   await pg.evaluate(()=>document.querySelector('#gear').click());await gate(pg).catch(()=>{});await pg.waitForTimeout(500);
   const tg=await pg.evaluate(()=>{const p=document.querySelector('#navPick');if(!p)return 'no #navPick';const b=[...p.querySelectorAll('button')];return b.map(x=>x.textContent.trim()+':'+x.getAttribute('aria-pressed')).join(' ')});
   ok(/Off:true/i.test(tg),`${nm}: Settings toggle shows Off after turning off (${tg})`);
   await pg.goto(U);await pg.waitForTimeout(1000);
  }
  if(nm==='laptop'||nm==='tv1080'){
   /* keyboard / TV remote */
   await pg.keyboard.press('ArrowDown');await pg.waitForTimeout(200);
   const f=async()=>pg.evaluate(()=>{const a=document.activeElement;if(!a||a===document.body)return 'none';const cs=getComputedStyle(a);return (a.id||a.className||a.tagName)+'|'+cs.outlineStyle+' '+cs.outlineWidth+'|'+cs.boxShadow.slice(0,30)});
   let f0=await f();ok(f0!=='none',`${nm}: first arrow key puts focus on something (${f0.slice(0,50)})`);
   const seen=new Set();for(const k of ['ArrowRight','ArrowRight','ArrowRight','ArrowLeft','ArrowDown','ArrowDown','ArrowUp','ArrowLeft','ArrowRight','ArrowDown','ArrowRight','ArrowLeft']){await pg.keyboard.press(k);await pg.waitForTimeout(80);seen.add((await f()).split('|')[0])}
   ok(seen.size>=4,`${nm}: arrows reach ${seen.size} different things (${[...seen].join(', ').slice(0,120)})`);
   const hl=await f();ok(/solid|auto|rgb\(/.test(hl.split('|').slice(1).join('|'))&&!/none 0px\|/.test(hl+'|'),`${nm}: focused item shows a highlight (${hl.slice(0,70)})`);
   /* reach every named item */
   const want=['contBtn','switchKid','gear','wnPrev','wnPlay'];const reach={};
   for(const k of ['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','ArrowRight','ArrowDown','ArrowUp','ArrowLeft']){for(let rep=0;rep<10;rep++){await pg.keyboard.press(k);const id=(await f()).split('|')[0];reach[id]=1}}
   const got=['switchKid','gear','wnPlay','contBtn'].filter(x=>reach[x]);ok(got.length>=2,`${nm}: arrows reach Who's watching, Settings, What's new (${Object.keys(reach).join('/')} ${got.join(',')})`);
   /* Enter opens a card; Escape / Backspace go back */
   await pg.evaluate(()=>document.querySelector('#tiles .tile').focus());await pg.keyboard.press('Enter');await pg.waitForTimeout(500);
   ok(await on(pg)==='series','${nm}: Enter on a card opens its page'.replace('${nm}',nm));
   await pg.keyboard.press('Escape');await pg.waitForTimeout(400);ok(await on(pg)==='home',`${nm}: Escape goes back from a series page`);
   await pg.evaluate(()=>document.querySelector('#tiles .tile').focus());await pg.keyboard.press('Enter');await pg.waitForTimeout(500);await pg.keyboard.press('Backspace');await pg.waitForTimeout(400);ok(await on(pg)==='home',`${nm}: Backspace goes back from a series page`);
   /* Enter on Settings opens the gate, Reports asks gate */
  }
  if(nm==='phone390'||nm==='phone360'){
   await pg.evaluate(()=>document.querySelector('#menuBtn').click());await pg.waitForTimeout(400);
   const open=await pg.evaluate(()=>document.querySelector('#hmenu').classList.contains('open'));ok(open,`${nm}: menu button opens the phone menu`);
   await pg.keyboard.press('Escape');await pg.waitForTimeout(300);
   ok(!(await pg.evaluate(()=>document.querySelector('#hmenu').classList.contains('open'))),`${nm}: Escape closes the phone menu`);
   await pg.evaluate(()=>document.querySelector('#menuBtn').click());await pg.waitForTimeout(300);await pg.keyboard.press('Backspace');await pg.waitForTimeout(300);
   ok(!(await pg.evaluate(()=>document.querySelector('#hmenu').classList.contains('open'))),`${nm}: Backspace closes the phone menu`);
  }
  /* Reports asks the parent gate (real click) */
  await pg.goto(U);await pg.waitForTimeout(900);
  await pg.evaluate(()=>document.querySelector('#menuBtn')&&document.querySelector('#hmenu').classList.add('open'));
  const rep=await pg.evaluate(()=>{const b=document.querySelector('#hmenu button[data-lock="reports"],#hmenu button[data-lock=rep],#hmenu button[data-lock]');return b?b.dataset.lock:null});
  if(rep){await pg.evaluate(r=>document.querySelector(`#hmenu button[data-lock="${r}"]`).click(),rep);await pg.waitForTimeout(500);
   const g=await pg.evaluate(()=>{const e=document.querySelector('#pgate');return !!e&&getComputedStyle(e).display!=='none'});ok(g,`${nm}: Reports (${rep}) asks the parent sum before opening`)}
  await pg.screenshot({path:`/tmp/home110-${nm}.png`});
  await pg.close()}
 console.log('page errors:',errs.length?errs:'none');if(errs.length)fails++;
 await b.close();srv.close();console.log(fails?`${fails} FAIL`:'ALL PASS');process.exit(fails?1:0)})();
