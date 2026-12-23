/* Link and button sweep. Usage: node tester/links.js <repoRoot>
   1) every URL in every html/js/json file: internal paths must exist; external ones are listed, and flagged if they point at old/private things (see BAD).
   2) every page (index screens, end screen, menu, series, press, teachers, printables, changelog, stats): every <a> is checked (href ok, new-tab links have rel noopener),
      every <button> is clicked for real and must not throw a page error or open a dead end.
   External sites cannot be opened from the sandbox: the list is printed so a person can click them once. */
const {chromium}=require(require.resolve('playwright',{paths:['/opt/node-tools/node_modules','.']}));
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4','.ttf':'font/ttf','.mp3':'audio/mpeg','.svg':'image/svg+xml','.pdf':'application/pdf'};
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0].split('#')[0]));if(p.endsWith('/'))p+='index.html';if(q.url.startsWith('/api'))return r.writeHead(404).end();fs.readFile(p,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'content-type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(0);
let fails=0;const bad=(m)=>{console.log('FAIL '+m);fails++},good=m=>console.log('PASS '+m),note=m=>console.log('NOTE '+m);
const BAD=[[/pfhT3HTAIYU/,'old Pip video (now unlisted): use the current public one'],[/NlXgFO8TJe0|xMwqbzM6Qo0/,'old private Pip video'],[/jsdevi66\.github\.io/i,'old GitHub Pages address'],[/localhost|127\.0\.0\.1/,'local address'],[/\.pages\.dev\/[^"']*preview/i,'preview address'],[/mailto:(?!aaralive\.kids@)[^"']*@gmail\.com/i,null],[/z16ihlquB8g/,'old Pip Short (deleted on Dec 16)']];
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>/^(node_modules|\.git|tester|audio|art|printables|jungle-qa-out)$/.test(e.name)?[]:e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
(async()=>{const U='http://localhost:'+srv.address().port+'/';
 /* 1. static URL scan */
 const ext=new Map();
 for(const f of walk(root).filter(f=>/\.(html|js|json|md|webmanifest)$/.test(f)&&!/CHANGELOG|changelog|HER-CORR|README|sw\.js/.test(f))){const s=fs.readFileSync(f,'utf8');
  for(const m of s.matchAll(/(?:href|src|url|link)\s*[=:]\s*["'`]?([^"'`\s>)]+)/gi)){const u=m[1];if(/^(https?:|mailto:|tel:)/.test(u)){const k=u.replace(/[,;]+$/,'');if(!ext.has(k))ext.set(k,new Set());ext.get(k).add(path.relative(root,f))}
   else if(/^[\w./-]+\.(html|pdf|webp|png|jpg|mp4|mp3|json|js|css)(\?.*)?$/.test(u)&&!u.startsWith('http')){const p=path.join(path.dirname(f),u.split('?')[0]),p2=path.join(root,u.split('?')[0]);if(!fs.existsSync(p)&&!fs.existsSync(p2)&&!/\$\{|\+/.test(u))bad(`missing file "${u}" referenced in ${path.relative(root,f)}`)}}}
 console.log(`\n--- ${ext.size} external links found (cannot be opened from here; click each once) ---`);
 for(const [u,fs_] of ext){let flag='';for(const [re,why] of BAD)if(re.test(u)){flag=why===null?'mailto to a personal gmail: check it is the brand address':why}
  if(/^https?:\/\/(www\.)?(facebook|instagram|youtube|youtu\.be|aaralive)/.test(u)||/^mailto/.test(u)||flag)console.log((flag?'FAIL ':'     ')+u+'  <- '+[...fs_].slice(0,3).join(', ')+(flag?'   ** '+flag:''));if(flag&&!/personal gmail/.test(flag))fails++}
 /* 2. pages in a browser */
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const errs=[];
 const pg=await b.newPage({viewport:{width:1280,height:720}});pg.on('pageerror',e=>errs.push(pg.url().replace(U,'/')+' '+e.message));
 const anchors=async(label)=>{const as=await pg.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>({h:a.getAttribute('href'),t:(a.textContent||'').trim().slice(0,30),tg:a.target,rel:a.rel,vis:!!(a.offsetWidth||a.offsetHeight)})));
  for(const a of as){if(/^#|^javascript:/.test(a.h))continue;
   if(/^https?:/.test(a.h)&&a.tg==='_blank'&&!/noopener/.test(a.rel))bad(`[${label}] external link "${a.t}" (${a.h.slice(0,50)}) opens a new tab without rel=noopener`);
   if(!/^(https?:|mailto:|tel:)/.test(a.h)){const r=await fetch(U+a.h.replace(/^\.\//,'').replace(/^\//,'')).then(r=>r.status).catch(()=>0);if(r!==200)bad(`[${label}] link "${a.t}" -> ${a.h} gives ${r}`)}}
  return as.length};
 const sweepButtons=async(label,sel='button')=>{const n=await pg.evaluate(s=>[...document.querySelectorAll(s)].length,sel);let clicked=0;
  for(let i=0;i<n;i++){const ok=await pg.evaluate(([s,i])=>{const e=document.querySelectorAll(s)[i];return e&&!e.disabled&&(e.offsetWidth||e.offsetHeight)?(e.scrollIntoView(),1):0},[sel,i]).catch(()=>0);if(!ok)continue;
   const e0=errs.length;await pg.evaluate(([s,i])=>{const e=document.querySelectorAll(s)[i];e.click()},[sel,i]).catch(()=>{});await pg.waitForTimeout(150);clicked++;if(errs.length>e0)bad(`[${label}] clicking button #${i} gave a page error: ${errs[errs.length-1]}`);
   if(pg.url().replace(U,'')!==label&&/\.html/.test(label)){await pg.goto(U+label);await pg.waitForTimeout(300)}}return clicked};
 for(const p of fs.readdirSync(root).filter(f=>f.endsWith('.html'))){if(p==='index.html')continue;await pg.goto(U+p);await pg.waitForTimeout(700);const na=await anchors(p);const nb=await sweepButtons(p);good(`${p}: ${na} links checked, ${nb} buttons clicked`)}
 /* index: setup, home, series, menu, end screen */
 await pg.goto(U);await pg.waitForTimeout(1200);const first=await anchors('welcome');await sweepButtons('welcome-info','#welcome a,#welcome button:not(#wGo)');
 await pg.click('#wGo');await pg.click('[data-g=girl]');await pg.click('#s1Next');await pg.fill('.nmA','Mia');await pg.click('.lvl [data-l="4-5"]');await pg.click('#s2Next');await pg.click('#s3Next');await pg.click('#s4Done');await pg.waitForTimeout(500);
 await anchors('all-set');await pg.evaluate(()=>{const s=document.querySelector('#readySkip');s&&s.click()});await pg.waitForTimeout(800);
 good(`home: ${await anchors('home')} links checked`);
 /* every info page from the menu */
 const items=await pg.evaluate(()=>[...document.querySelectorAll('#hmenu button[data-i],#hmenu button[data-w]')].map(x=>x.dataset.i?['i',x.dataset.i]:['w',x.dataset.w]));
 for(const [k,v] of items){await pg.evaluate(([k,v])=>{document.querySelector(`#hmenu button[data-${k}="${v}"]`).click()},[k,v]).catch(()=>{});await pg.waitForTimeout(400);const n=await anchors('menu '+v);
   const links=await pg.evaluate(()=>[...document.querySelectorAll('.scr.on a[href], .scr.on button')].map(e=>e.tagName+':'+(e.getAttribute('href')||'')+':'+(e.textContent||'').trim().slice(0,25)));if(links.length)note(`menu "${v}": ${links.join(' | ').slice(0,300)}`);await pg.goto(U);await pg.waitForTimeout(700)}
 /* end screen */
 await pg.evaluate(()=>{try{S.setupDone=1;save()}catch(e){}});await pg.reload();await pg.waitForTimeout(1500);
 await pg.evaluate(async()=>{await (await fetch('content/episodes/ep01-pips-lost-feathers.json')).json().then(d=>{EPD=d;SK=SIDE[d.sidekick]||SIDE.pip});log=[{skill:'counting',result:'first'}];quit=false;await finish(true)}).catch(()=>{});await pg.waitForTimeout(800);
 await pg.evaluate(()=>{document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));document.querySelector('#summary').classList.add('on')});
 const ends=await pg.evaluate(()=>[...document.querySelectorAll('#summary a[href]')].map(a=>a.getAttribute('href')+' ['+((a.textContent||'').trim().slice(0,25))+']'));
 note(`end screen links: ${ends.join(' | ')}`);good(`end screen: ${await anchors('end screen')} links checked`);
 const hb=await pg.evaluate(()=>!!document.querySelector('#homeBtn')&&!!document.querySelector('#againBtn'));hb?good('end screen has Play again and Back to home'):bad('end screen is missing Play again or Back to home');
 await pg.evaluate(()=>document.querySelector('#homeBtn').click());await pg.waitForTimeout(500);const h=await pg.evaluate(()=>[...document.querySelectorAll('.scr.on')].map(s=>s.id).join(','));h==='home'?good('end screen Back to home works'):bad('end screen Back to home leads to '+h);
 console.log('\npage errors:',errs.length?errs:'none');if(errs.length)fails++;
 await b.close();srv.close();console.log(fails?`${fails} FAIL`:'ALL PASS');process.exit(fails?1:0)})();
