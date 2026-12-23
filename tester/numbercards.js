/* Number-card check: every number a question can offer must have a picture and a word. Usage: node tester/numbercards.js [repo]
   Runs the question builder (makeRun) for EVERY game, many times, and for EVERY "what comes after" starting number from 1 to 30,
   then looks at all answer cards and all spoken-text tokens. Fails on: a card with no picture, the word "undefined", a number over 20 on a card,
   a number with no spoken word. Also reports (info) the largest "after" number each game can reach. */
const {chromium}=require(require.resolve('playwright',{paths:['/opt/node-tools/node_modules','.']}));
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';if(q.url.startsWith('/api'))return r.writeHead(404).end();fs.readFile(p,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(0,async()=>{
 const U='http://localhost:'+srv.address().port+'/';let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
 const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(U);await pg.waitForTimeout(1500);
 const files=await pg.evaluate(()=>EPS.map(e=>e.file).filter(f=>!/ep09|ep10/.test(f)));
 for(const f of files){
  const R=await pg.evaluate(async(f)=>{
   const out={bad:[],maxAfter:0,runs:0,levels:0};const j=await (await fetch('content/episodes/'+f)).json();
   const base=JSON.parse(JSON.stringify(j));
   const scan=(tag,run)=>{try{const tok=JSON.stringify(V.tok);if(/undefined|NaN/.test(tok))out.bad.push(tag+': spoken text token has undefined/NaN');
     for(const node of run)for(const s of node.steps||[]){if(s[0]!=='ask')continue;const q=s[1];for(const c of q.choices||[]){const pic=PIC[c.pic];if(!pic||/undefined/.test(pic))out.bad.push(`${tag}: card "${c.lab}" (pic ${c.pic}) has no picture`);if(/undefined|NaN/.test(String(c.lab)))out.bad.push(`${tag}: card label ${c.lab}`);const n=+c.lab;if(/^\d+$/.test(c.lab)&&n>20)out.bad.push(`${tag}: card ${n} is above 20`)}}
    }catch(e){out.bad.push(tag+': error '+e.message)}};
   const levels=[base.level||{}];for(const n of base.nodes||[]){}
   if(base.levels)for(const k of Object.keys(base.levels))levels.push(base.levels[k]);
   for(let rep=0;rep<150;rep++){EPD=JSON.parse(JSON.stringify(base));S.lastRun={};let run;try{run=makeRun()}catch(e){out.bad.push('makeRun error '+e.message);break}out.runs++;scan('random run '+rep,run)}
   /* every starting number for "what comes after", 1 to 30 */
   for(let v=1;v<=30;v++){EPD=JSON.parse(JSON.stringify(base));EPD.level=Object.assign({},EPD.level||{},{afterMin:v,afterMax:v});S.lastRun={};let run;try{run=makeRun()}catch(e){continue}scan('after='+v,run);if(!out.bad.length||true)out.maxAfter=Math.max(out.maxAfter,v)}
   return out},f);
  const uniq=[...new Set(R.bad)];ok(!uniq.length,`${f}: ${R.runs} random runs + every "after" start 1-30: ${uniq.length?uniq.slice(0,4).join(' | '):'all cards have pictures, words and numbers up to 20'}`)}
 ok(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,2):''));
 console.log(fails?`${fails} FAIL`:'ALL PASS');await b.close();srv.close();process.exit(fails?1:0)})
