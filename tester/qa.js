#!/usr/bin/env node
/* Aara robot tester. Usage: node tester/qa.js [out-dir] [ep01,ep08 | all]
   Plays each episode in a real browser with a fast clock, on several paths, and writes a plain HTML report. */
const fs=require('fs'),path=require('path'),http=require('http');
let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node-tools/node_modules/playwright')}
const ROOT=path.resolve(__dirname,'..');
const OUT=path.resolve(process.argv[2]||path.join(ROOT,'tester-out'));
const WHICH=(process.argv[3]||'ep01,ep08').split(',');
const FILES=fs.readdirSync(path.join(ROOT,'content/episodes')).filter(f=>/\.json$/.test(f)).sort();
const eps=FILES.filter(f=>WHICH[0]==='all'||WHICH.some(w=>f.startsWith(w)));
const MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.webmanifest':'application/json'};
const srv=http.createServer((q,r)=>{let p=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p+='index.html';fs.readFile(p,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':MIME[path.extname(p)]||'application/octet-stream'});r.end(b)})});

/* ----- what lines may say -> proof it was drawn (ids of things drawn, or act names played, in the same scene) ----- */
const DRAWN=[
 [/squirrel/i,/squirrel|sqbow/],[/raccoon/i,/rascal|rclimb/],[/ladder/i,/ladders|rclimb/],[/foot ?prints?|paw prints?|hand ?prints?/i,/prints|tailprint/],
 [/\btail\b.*(print|mark)|stray tail/i,/tailprint|hairclue/],[/puddle|mud/i,/puddle|prints/],[/gear ?box|box of gears/i,/gearbox/],[/\bmap\b/i,/tmap/],
 [/giant magnet|big magnet/i,/bigmag/],[/tunnel/i,/gate|bigmag/],[/tree (shakes|bump)|bonk|bumped the tree/i,/bump/]];
const CLOSERS={squirrel:'sqout',bigmagnet:'bigmagnetoff',headfeather:'nohead'};

/* her wording rules: [regex, message]. Add new ones here and in CORRECTIONS.md */
const NUMI={zero:0,one:1,two:2,three:3,four:4};
const TEXTRULES=[[/grown-?ups?/i,'Says "grown-ups". Use "Parents".'],[/winnipeg/i,'Says "Winnipeg". Never in public copy.'],[/\btwins?\b/i,'Says "twins". Use "our kids".'],
 [/\bclaps\b/i,'Says "claps". The cue word is "clap".'],[/\b(w+e+e+|whee+|hmm+|mmm+|ooh+|woo+hoo+)\b/i,'Sound-effect word in a line (it gets spelled out): '],
 [/\b(colour|favourite|neighbour|grey|mum|centre)\b/i,'UK spelling. Use US English.'],[/unfreeze|unfroze|you can move now/i,'"Unfreeze" line. Pip stays silent until Spin.'],
 [/(?:right after|comes after|what comes after|number after) (zero|one|two|three|four)\b/i,'"What comes next" starts too low (should start at 5 or more): '],
 [/^(?:tap it or say it|say it,? or tap it)\.?$/i,'Line only says "say it or tap it" (say what to say?): ']];
const BORING_TIPS={talk:'Long stretch of talking with nothing to tap or see. Add a tap game, a move, or a drawn moment.',long:'Very long sentence for a 3-5 year old. Split it or cut it.',repeat:'Same line again. Vary the words.',wait:'Child waits with nothing happening. Shorten the wait or add a gentle prompt.',slow:'Slow start. First tap or movement comes late.'};

const inter=(a,b)=>{const x=Math.max(0,Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0])),y=Math.max(0,Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1]));return x*y};
const area=b=>b[2]*b[3];
const _fw={};function fileW(rel){if(rel in _fw)return _fw[rel];let w=0;try{const b=fs.readFileSync(path.join(ROOT,rel.split('?')[0]));
 if(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP'){const t=b.toString('ascii',12,16);if(t==='VP8X')w=1+b.readUIntLE(24,3);else if(t==='VP8 ')w=b.readUInt16LE(26)&0x3fff;else if(t==='VP8L')w=1+(((b[22]&0x3f)<<8)|b[21])}
 else if(b[0]===0x89&&b.toString('ascii',1,4)==='PNG')w=b.readUInt32BE(16)}catch(e){}return _fw[rel]=w}
function check(sn,ctx){const D=[];const add=(type,msg,sev='check')=>D.push({type,msg,sev});
 const names={aara:'Aara',mayil:'the friend',guest:'the guest',tray:'the collected-items tray',board:'the picture board'};
 const items=Object.entries(sn.chars).map(([k,b])=>[names[k],b]);if(sn.tray)items.push([names.tray,sn.tray]);
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const [na,a]=items[i],[nb,b]=items[j];const f=inter(a,b)/Math.min(area(a),area(b));
  const tray=na===names.tray||nb===names.tray;if(f>(tray?.04:.2))add('overlap',`${na} and ${nb} overlap (${Math.round(f*100)}% of the smaller one)`,tray||f>.4?'bad':'check')}
 // blur: a picture shown much bigger than its real size looks soft (camera zoom is included because the box is measured on screen)
    {const seenB=new Set();for(const im of sn.imgs||[]){const nwf=im.nw>0?im.nw:fileW(im.src);if(!(nwf>0))continue;im.nw=nwf;const ratio=im.dw/im.nw;if(ratio>1.3&&!/-soft\./.test(im.src)&&!seenB.has(im.src)){seenB.add(im.src);add('blur',`Picture shown ${ratio.toFixed(1)}x its real size, so it looks blurry: ${im.src} (shown ${im.dw}px wide, real ${im.nw}px)`,ratio>2.5?'bad':'check')}}}
    // empty bases: a standing pad (padA = Aara's, padB = the friend's) stays on screen with nobody on it
    {const own={padA:'aara',padB:'mayil'};for(const [id,pb] of Object.entries(sn.pads||{})){const who=own[id],cb=sn.chars[who];
      const cx=cb?inter(cb,pb)/area(pb):0;if(!cb||cx<.08)add('base',`Empty standing base on screen: ${id==='padA'?"Aara's":"the friend's"} base has nobody on it${cb?' (character is elsewhere)':' (character is gone)'}`,'bad')}}
    // pictures cut off by the screen edge or a straight clip (backgrounds that fill the screen are fine)
    {const seenE=new Set();for(const im of sn.imgs||[]){if(!im.b||im.dw>=sn.vw*.9||/-soft\.|bg-|\/scenes?\/(sky|meadow|ground)/.test(im.src))continue;if(im.hid>.08&&im.hid<.95&&!/art\/(aara|friends|scene)\//.test(im.src)&&!seenE.has(im.src)){seenE.add(im.src);add('edgecut',`Picture cut off by a straight edge (${im.cutBy}): ${im.src} (${Math.round(im.hid*100)}% hidden)`,im.hid>.25?'bad':'check')}}}
    // characters standing on each other, or floating above their base
    {const A=sn.chars.aara;for(const k of ['mayil','guest']){const B=sn.chars[k];if(!A||!B||sn.veh)continue;const f=inter(A,B)/Math.min(area(A),area(B));if(f>.25)add('charcross',`Aara and ${names[k]||k} overlap each other (${Math.round(f*100)}% of the smaller one)`,f>.45?'bad':'check')}
     const own2={padA:'aara',padB:'mayil'};for(const [id,pb] of Object.entries(sn.pads||{})){const cb=sn.chars[own2[id]];if(!cb)continue;const feet=cb[1]+cb[3],hov=(pb[1]-feet)/cb[3];if(hov>.12&&cb[0]<pb[0]+pb[2]&&cb[0]+cb[2]>pb[0])add('float',`${names[own2[id]]} floats above ${id==='padA'?"Aara's":"the friend's"} base (feet ${Math.round(hov*100)}% of their height too high)`,hov>.25?'bad':'check')}}
    // answer cards (the choice buttons) must not cover a character
    {const seenC=new Set();for(const cd of sn.cards||[]){for(const [nc,c0] of Object.entries(sn.chars)){if(nc==='guest')continue;const c=[c0[0]+c0[2]*.18,c0[1]+c0[3]*.06,c0[2]*.64,c0[3]*.88];const f=inter(cd.b,c)/area(cd.b),g2=inter(cd.b,c)/area(c);if(f>.1){const k=cd.n+'|'+nc;if(seenC.has(k))continue;seenC.add(k);add('cardhit',`Answer card / label "${cd.n}" covers ${names[nc]||nc} (${Math.round(f*100)}% of the card is on their body)`,f>.1?'bad':'check')}}
      if(sn.board){const bb=(sn.bits&&sn.bits.length)?sn.bits.map(t=>inter(cd.b,t.b)).reduce((x,y)=>x+y,0):inter(cd.b,sn.board);const fb=bb/area(cd.b);if(fb>.1&&!/countdown/.test(cd.n)){const k=cd.n+'|board';if(!seenC.has(k)){seenC.add(k);add('cardhit',`Answer card / label "${cd.n}" overlaps the picture board (${Math.round(fb*100)}% of the card)`,'bad')}}}}
     for(const np of sn.nopanel||[])add('nopanel',`White helper text "${np.n}" has no dark panel behind it, hard to read on a light picture`,'bad')}
    // board/overlay pictures (paint pots, feathers on the board) must not sit on top of a host (Aara or the friend)
    {const seenBit=new Set();for(const bit of sn.bits||[]){for(const [nc,c0] of Object.entries(sn.chars)){if(nc==='guest'||!(bit.front&&bit.front[nc]))continue;const c=[c0[0]+c0[2]*.18,c0[1]+c0[3]*.06,c0[2]*.64,c0[3]*.88];const f=inter(bit.b,c)/area(bit.b);if(f>.35){const k=bit.n+'|'+nc;if(seenBit.has(k))continue;seenBit.add(k);add('boardhit',`Board picture "${bit.n}" sits on ${names[nc]||nc} (${Math.round(f*100)}% of the picture is in front of their body)`,f>.6?'bad':'check')}}}}
    // layer check: nothing (vehicle, prop, side character) may cross a host's face or legs
 {const host=sn.chars.aara;if(host){const face=[host[0],host[1],host[2],host[3]*.38],legs=[host[0],host[1]+host[3]*.65,host[2],host[3]*.35];
  const cands=[...Object.entries(sn.chars).filter(([k])=>k!=='aara').map(([k,b])=>[names[k],b]),...sn.props.filter(p=>!p.ground&&!/^(propg|patch|sqfall|leaf|spark)/.test(p.id)&&area(p.b)<area(host)*2).map(p=>['"'+p.id+'"',p.b])];
  for(const [n,b] of cands){const ff=inter(b,face)/area(face),fl=inter(b,legs)/area(legs);if(ff>.12)add('layer',`${n} crosses the host's face (${Math.round(ff*100)}% of the face area)`,ff>.3?'bad':'check');else if(fl>.25)add('layer',`${n} crosses the host's legs (${Math.round(fl*100)}% of the leg area)`)}}}
 for(const p of sn.props.filter(p=>p.id!=='propg')){for(const [nc,c] of Object.entries(sn.chars)){const f=inter(p.b,c)/area(p.b);if(p.id!=='sqfall'&&f>(p.ground?.85:.5)&&area(p.b)<area(c)*1.2)add('overlap',`"${p.id}" drawing sits on top of ${names[nc]} (${Math.round(f*100)}%)`)}
  if(sn.tray&&inter(p.b,sn.tray)/area(p.b)>.3&&area(p.b)<area(sn.tray)*3)add('overlap',`"${p.id}" drawing sits on the tray`)}
 for(const [k,b] of [...Object.entries(sn.chars),...(sn.tray?[['tray',sn.tray]]:[]),...sn.props.filter(p=>p.id!=='propg').map(p=>[p.id,p.b])]){const ins=inter(b,[0,0,sn.vw,sn.vh]),a=area(b);
  if(a>0&&ins/a<.6&&!/leaf|spark/.test(k))add('offscreen',`${names[k]||k} is ${Math.round((1-ins/a)*100)}% outside the screen`,ins/a<.2?'bad':'check')}
 if(/undefined|NaN|\[object|\bnull\b|\{\w+\}/.test(sn.allText))add('undefined','Screen shows broken text: "'+(sn.allText.match(/.{0,25}(undefined|NaN|\[object|\bnull\b|\{\w+\}).{0,25}/)||[''])[0].trim()+'"','bad');
 if(!['ask','choose'].includes(ctx.kind)&&(sn.text.choices||'').trim().length>1&&!ctx.nested)add('staleq','Answered question still on screen: "'+sn.text.choices.trim().replace(/\\s+/g,' ').slice(0,50)+'"');
 if(ctx.kind==='transform'){const want=ctx.arg;const ok=want==='robot'?!sn.veh:(sn.veh&&sn.vehKind.includes(want));if(!ok)add('transform',`Transform to "${want}" did not show (friend looks like: ${sn.veh?sn.vehKind||'vehicle':'robot'})`,'bad')}
 return D}

async function runEp(browser,file,runs,opts={}){
 const res={file,runs:[],segs:[]};
 const vdir=opts.video?path.join(OUT,file.slice(0,4),'video-tmp-'+opts.name):null;
 const ctx=await browser.newContext(Object.assign({viewport:{width:+((process.env.QA_VP||'1280x720').split('x')[0]),height:+((process.env.QA_VP||'1280x720').split('x')[1])}},opts.video?{recordVideo:{dir:vdir,size:{width:1280,height:720}}}:{}));
 const page=await ctx.newPage();const vStart=Date.now();if(opts.video)await page.addInitScript(()=>{window.__VIDEO=1;try{Element.prototype.requestFullscreen=function(){return Promise.resolve()}}catch(e){}});
 const errors=[];page.on('pageerror',e=>errors.push('Page error: '+e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push('Console: '+m.text().slice(0,160))});
 page.on('requestfailed',r=>errors.push('Failed to load: '+r.url().replace(/^https?:\/\/[^/]+/,'')));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url().replace(/^https?:\/\/[^/]+/,''))});
 const durCache={};
 await page.exposeFunction('qaDur',async src=>{const rel=decodeURIComponent((src||'').replace(/^https?:\/\/[^/]+/,'').split('?')[0]).replace(/^\//,'');if(rel in durCache)return durCache[rel];let d=2;
  try{const f=path.join(ROOT,rel);d=parseFloat(require('child_process').execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]).toString())||2}catch(e){try{d=fs.statSync(path.join(ROOT,rel)).size*8/128000}catch(e2){}}
  return durCache[rel]=d});
 await page.addInitScript(fs.readFileSync(path.join(__dirname,'stubs.js'),'utf8'));
 await page.addInitScript(([g,l])=>{window.__G=g;window.__LV=l},[process.env.QA_G||'girl',process.env.QA_LV||'4-5']);
 await page.addInitScript(f=>{localStorage.setItem('aara.v1',JSON.stringify({g:(window.__G||'girl'),name:'Mia',consent:'tap',setupDone:1,ints:[],lv:(window.__LV||'4-5'),ep:f,noStats:1}))},file);
 if(!opts.video)await page.clock.install();
 await page.goto('http://127.0.0.1:'+srv.address().port+'/index.html');
 await page.waitForFunction(()=>typeof play==='function'&&typeof SIDE!=='undefined');
 let cur=null;
 await page.exposeFunction('qaStep',async e=>{
  if(!cur)return;const sn=e.snap;delete e.snap;const D=check(sn,{kind:e.kind,arg:e.arg||e.args});
  const nk=x=>x.type+x.msg.replace(/\d+%/g,'');const pk=new Set(cur.prev||[]);cur.prev=D.map(nk);const D2=D.filter(x=>x.type==='undefined'||x.type==='transform'||pk.has(nk(x)));
  const rec={i:cur.steps.length,e,sn,D:D2};
  if(!opts.video&&(D2.length||cur.shots)){const f=`${cur.tag}-${String(rec.i).padStart(3,'0')}.jpg`;try{await page.screenshot({path:path.join(OUT,file.slice(0,4),f),type:'jpeg',quality:55});rec.img=file.slice(0,4)+'/'+f}catch(err){}}
  cur.steps.push(rec)});
 await fs.promises.mkdir(path.join(OUT,file.slice(0,4)),{recursive:true});
 await page.evaluate(fs.readFileSync(path.join(__dirname,'inpage.js'),'utf8'));
 res.epNo=await page.evaluate(f=>{try{const e=EPS.find(x=>x.file===f);return e?{ok:/Episode\s+\d+/.test(epCard(e)),n:epNo(e)}:{ok:false}}catch(x){return{ok:false}}},file);
 for(const r of runs){
  cur={tag:r.tag,steps:[],shots:r.shots};
  await page.evaluate(([p,pk])=>{__qa.reset();__qa.policy=p;__qa.pick=pk;__qa.ci=0},[r.policy,r.pick||null]);
  await page.evaluate(f=>{__qa.start(f)},file);
  let last=0,lastT=0,stuck=false,vt=0;
  for(let n=0;n<40000;n++){if(opts.video)await page.waitForTimeout(1000);else await page.clock.runFor(500);vt+=500;
   const st=await page.evaluate(()=>({done:__qa.done,n:__qa.ev.length,t:Date.now()-__qa.t0}));
   if(st.done)break;if(st.n!==last){last=st.n;lastT=st.t}else if(st.t-lastT>150000){stuck=true;break}
   if(st.t>40*60000){stuck=true;break}}
  if(stuck){try{await page.screenshot({path:path.join(OUT,file.slice(0,4),`${r.tag}-STUCK.jpg`),type:'jpeg',quality:55})}catch(e){}}
  const out=await page.evaluate(()=>({t0:__qa.t0,aud:window.__aud.map(a=>({src:a.src,len:a.len,t:a.t-__qa.t0,end:a.end-__qa.t0})),ev:__qa.ev,done:__qa.done,ok:__qa.finishedOk,route:typeof ROUTE!=='undefined'?ROUTE:{},nodes:(EPD.nodes||[]).map(n=>n.id),title:EPD.title,mins:EPD.minutes}));
  res.title=out.title;res.minutes=out.mins;
  const run={aud:out.aud,tag:r.tag,label:r.label,policy:r.policy,stuck,done:out.done&&out.ok,ev:out.ev,steps:cur.steps,route:out.route,nodes:out.nodes,stuckImg:stuck?file.slice(0,4)+`/${r.tag}-STUCK.jpg`:null};
  res.segs.push({t0:out.t0,aud:out.aud.map(a=>({src:a.src,t:out.t0+a.t,end:out.t0+a.end})),tts:out.ev.filter(e=>e.k==='tts').length});
  run.t0abs=out.t0;pending.push(run);res.runs.push(run);try{fs.writeFileSync(path.join(OUT,file.slice(0,4),`script-${r.tag}.txt`),run.ev.filter(e=>e.k==='say'||e.k==='listen'||(e.k==='step'&&(e.top&&e.i===0||e.kind==='n'||e.kind==='act'))).map(e=>e.k==='step'&&e.kind==='n'?`${fm(e.t)}  NUMBER ${e.num}: ${e.txt}`:e.k==='step'&&e.kind==='act'?`${fm(e.t)}  [draws/acts: ${e.arg}]`:e.k==='say'?`${fm(e.t)}  ${e.who==='a'?'AARA':e.who==='m'?'FRIEND':'GUEST'}: ${e.text}`:e.k==='listen'?`${fm(e.t)}  [child chooses: ${e.labels.join(' / ')}]`:`\n== scene ${e.n} ==`).join('\n'))}catch(e){}
  if(r.next)await page.evaluate(()=>{document.querySelector('#home')&&0});
 }
 res.errors=[...new Set(errors)];res.vStart=vStart;res.vEnd=Date.now();await ctx.close();
 if(opts.video){try{res.videoPath=await page.video().path()}catch(e){}}
 // facts about clips and pictures, then the checks
 const allAud=[...new Set(runs0(res).flatMap(r=>r.aud.map(a=>a.src)))];res.clipStats=clipFacts(allAud);
 res.imgStats=imgFacts(res);
 for(const r of res.runs)analyse(r,res);return res}
function runs0(res){return res.runs}
const pending=[];

function analyse(run,res){res=res||{clipStats:{},imgStats:{}};
 const ev=run.ev,D=[];const imgAt=t=>{let b=null;for(const s of run.steps)if(s.img&&s.e.t<=t+1)b=s;return b&&b.img};
 const push=(d,t,node,img)=>D.push(Object.assign({t,node,img:img||imgAt(t)},d));
 // a prop that got changed (decorated) must not go back to plain later without being taken away
 {const hist={};for(const s of run.steps){const sg=(s.sn&&s.sn.sig)||s.sig;if(!sg)continue;for(const [id,v] of Object.entries(sg)){const h=hist[id]=hist[id]||[];if(!h.length||h[h.length-1].v!==v)h.push({v,n:s.e.n,t:s.e.t,img:s.img})}}
  for(const [id,h] of Object.entries(hist)){if(/^(propg|patch|sqfall|leaf|spark|hfeather|tkveh)/.test(id))continue;for(let i=2;i<h.length;i++){if(h[i].v===h[0].v&&h[1].v!==h[0].v&&h[i].n!==h[i-1].n&&h[1].n!==h[0].n){push({type:'propreset',sev:'check',msg:`Prop "${id}" was changed in scene "${h[1].n}" but looks plain again in scene "${h[i].n}"`},h[i].t,h[i].n,h[i].img);break}}}}
 // step order + skipped steps
 const byNode={};ev.filter(e=>e.k==='step'&&e.top).forEach(e=>{(byNode[e.n]=byNode[e.n]||[]).push(e)});
 const order=[];for(const [n,a] of Object.entries(byNode)){order.push(n);
  const idx=a.map(e=>e.i),of=a[0].of;let ok=idx.length===of&&idx.every((v,i)=>v===i);
  if(!ok&&!run.stuck)push({type:'steps',sev:'bad',msg:`Scene "${n}" ran steps ${idx.join(',')} but has ${of}: some were skipped or out of order`},a[0].t,n)}
 if(run.stuck)push({type:'stuck',sev:'bad',msg:'Show got stuck or never finished (no progress for 2.5 minutes)'},ev.length?ev[ev.length-1].t:0,'',run.stuckImg);
 else if(!run.done)push({type:'stuck',sev:'bad',msg:'Show ended early (error or quit) before the end'},0,'');
 // snapshot defects (dedupe)
 const seen=new Set();for(const s of run.steps)for(const d of s.D){const k=d.type+d.msg+s.e.n;if(seen.has(k))continue;seen.add(k);push(d,s.e.t,s.e.n,s.img)}
 // dead air inside or at the start of a played clip
 {const cs=require('child_process');const seenD=new Set();for(const a of run.aud){if(seenD.has(a.src))continue;seenD.add(a.src);const rel=decodeURIComponent(a.src.replace(/^https?:\/\/[^/]+/,'').split('?')[0]).replace(/^\//,'');let o='';try{o=cs.spawnSync('ffmpeg',['-hide_banner','-i',path.join(ROOT,rel),'-af','silencedetect=noise=-45dB:d=0.7','-f','null','-'],{encoding:'utf8'}).stderr||''}catch(e){}
   const st=[...o.matchAll(/silence_start: ([\d.]+)/g)].map(m=>+m[1]),du=[...o.matchAll(/silence_duration: ([\d.]+)/g)].map(m=>+m[1]);
   st.forEach((s,i)=>{const l=du[i]||0;if((s<0.3&&l>1.0)||(s>=0.3&&l>1.5))push({type:'deadair',sev:'check',msg:`Clip ${rel.split('/').slice(-2).join('/')} has ${l.toFixed(1)}s of silence ${s<0.3?'at the start':'at '+s.toFixed(1)+'s'}`},a.t,'')})}}
 // music must never play over speech
 {const isMusic=a=>/music|theme|song|beat|jingle|nttheme/i.test(a.src.split('/').slice(-3).join('/'));const sp=[...run.aud.filter(a=>!isMusic(a)),...ev.filter(e=>e.k==='tts').map(e=>({src:'device voice',t:e.t,end:e.t+350+400*(e.text||'').split(/\s+/).length}))];
  const seen2=new Set();for(const m of run.aud.filter(isMusic))for(const v of sp){const ov=Math.min(m.end,v.end)-Math.max(m.t,v.t);if(ov>600){const k=m.src+v.src;if(seen2.has(k))continue;seen2.add(k);const n=(ev.filter(x=>x.k==='step'&&x.top&&x.t<=v.t).pop()||{}).n||'';push({type:'music',sev:'bad',msg:`Music (${m.src.split('/').pop()}, ${Math.round((m.end-m.t)/1000)}s) plays over speech (${v.src.split('/').pop()}) for ${(ov/1000).toFixed(1)}s`},Math.max(m.t,v.t),n)}}
  const vs=run.aud.filter(a=>!isMusic(a)).sort((a,b)=>a.t-b.t);for(let i=1;i<vs.length;i++){const ov=vs[i-1].end-vs[i].t;if(ov>400&&vs[i-1].src!==vs[i].src)push({type:'music',sev:'check',msg:`Two voice clips overlap for ${(ov/1000).toFixed(1)}s (${vs[i-1].src.split('/').pop()} and ${vs[i].src.split('/').pop()})`},vs[i].t,'')}}
 // giveaways: the answer is spoken just before the question asks for it
 {const sayE=ev.filter(e=>e.k==='say'&&e.text),seenG=new Set();for(const l of ev.filter(e=>e.k==='listen')){const toks=[...new Set([l.ok,...l.right].map(x=>String(x||'').toLowerCase().replace(/[^a-z0-9 ]/g,'').trim()).filter(x=>x.length>=3&&!/^(yes|yeah|yep|yay|okay|sure|help|five|high five|highfive|hi five)$/.test(x)))];if(!toks.length)continue;
  const prior=sayE.filter(s=>s.t<l.t);const prompt=prior[prior.length-1],before=prior.slice(-4,-1);if(!prompt||!/\?/.test(prompt.text)||/^(which one|is it\b|look again|let me pick)/i.test(prompt.text.trim()))continue;
  const optsInPrompt=l.labels.filter(b=>b&&new RegExp('\\b'+String(b).toLowerCase().replace(/[^a-z0-9 ]/g,'')+'\\b','i').test(prompt.text)).length>=2;if(optsInPrompt)continue;
  const hit=[...before.map(s=>[s,'before']),[prompt,'prompt']].filter(([s,w])=>w==='before'||/(find|tap|say|show me|where'?s?|point to)\s+(the\s+|number\s+)?\w*/i.test(s.text)).find(([s])=>toks.some(t=>new RegExp('\\b'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(s.text)));
  if(hit){const k=prompt.text;if(seenG.has(k))continue;seenG.add(k);const tok=toks.find(t=>new RegExp('\\b'+t+'\\b','i').test(hit[0].text));const n=(ev.filter(x=>x.k==='step'&&x.top&&x.t<=l.t).pop()||{}).n||'';push({type:'giveaway',sev:(hit[1]==='prompt'&&!/\bor\s+(?!tap\b|say\b|point\b|touch\b|click\b)\w/i.test(prompt.text))?'bad':'check',msg:`Question gives away its answer \"${tok}\": ${hit[1]==='prompt'?'the question itself says it':'said just before'} - \"${hit[0].text.slice(0,80)}\" then asks \"${prompt.text.slice(0,60)}\"`},l.t,n)}}}
 // her wording rules on every line
 {const seenW=new Set();for(const l of ev.filter(e=>e.k==='say'&&e.text)){for(const [re,msg] of TEXTRULES){const m=l.text.match(re);if(!m)continue;const key=msg+l.text;if(seenW.has(key))continue;seenW.add(key);const n=(ev.filter(x=>x.k==='step'&&x.top&&x.t<=l.t).pop()||{}).n||'';push({type:'wording',sev:'check',msg:msg+(/:\s*$/.test(msg)?'\"'+l.text.slice(0,60)+'\"':' (\"'+l.text.slice(0,60)+'\")')},l.t,n)}}}
 // action cues must be demonstrated on screen
 for(const m of ev.filter(e=>e.k==='move'&&e.act!==undefined&&!e.act&&!e.demo))push({type:'demo',sev:'check',msg:`Action cue \"${m.big}\" has no character or prop showing it on screen`},m.t,'')
 // Pip bump -> sorry -> intro order, and the song must play to its end
 {const sayT=ev.filter(e=>e.k==='say'),bump=ev.find(e=>e.k==='step'&&e.kind==='act'&&e.arg==='bump');if(bump){const sorry=sayT.find(s=>s.t>=bump.t&&/sorry/i.test(s.text)),intro=sayT.find(s=>s.who==='m'&&/I'?m Pip|I am Pip/i.test(s.text));if(!sorry)push({type:'order',sev:'check',msg:'Friend bumps the tree but never says sorry'},bump.t,bump.n);else if(intro&&intro.t<sorry.t)push({type:'order',sev:'bad',msg:'Friend introduces himself before saying sorry to the tree'},intro.t,bump.n)}
  for(const a of run.aud)if(/music|theme|song/i.test(a.src)&&a.len>5&&(a.end-a.t)<a.len*1000-800)push({type:'music',sev:'bad',msg:`Song ${a.src.split('/').pop()} was cut off after ${Math.round((a.end-a.t)/1000)}s of ${Math.round(a.len)}s`},a.t,'')}
 // sound facts: cut-off clips, loud/quiet clips, silent stretches
 {const cs=res.clipStats||{};const seenC=new Set();const dbs=Object.values(cs).filter(x=>x&&x.db>-90).map(x=>x.db).sort((a,b)=>a-b),med=dbs.length?dbs[dbs.length>>1]:0;
  for(const a of run.aud){const c=cs[a.src];if(!c||seenC.has(a.src))continue;seenC.add(a.src);const nm=a.src.split('/').slice(-2).join('/');
   if(c.cut&&c.dur>0.5)push({type:'cutoff',sev:'check',msg:`Clip ${nm} ends while still loud, so it sounds cut off (${c.dur}s)`},a.t,'');
   if(c.db<-90)push({type:'cutoff',sev:'bad',msg:`Clip ${nm} is silent or empty`},a.t,'');
   else if(Math.abs(c.db-med)>7)push({type:'loudness',sev:'check',msg:`Clip ${nm} is ${c.db>med?'much louder':'much quieter'} than the others (${c.db} dB vs typical ${med} dB)`},a.t,'')}
  // silent stretches: nothing playing, nobody waiting for a tap, no move break
  {const iv=[...run.aud.map(a=>[a.t,a.end]),...ev.filter(e=>e.k==='tts').map(e=>[e.t,e.t+350+400*(e.text||'').split(/\s+/).length]),...ev.filter(e=>e.k==='move').map(e=>[e.t,e.t+e.secs*1000+600]),...ev.filter(e=>e.k==='listen').map(e=>[e.t,e.t+(e.ms||9000)+300]),...ev.filter(e=>e.k==='sfx').map(e=>[e.t,e.t+700])].sort((x,y)=>x[0]-y[0]);let end=0;
   for(const [s,e] of iv){if(s-end>4000&&end>0)push({type:'silence',sev:'check',msg:`${((s-end)/1000).toFixed(1)}s with no sound at all (nothing speaking, no music, no move break)`},end,(ev.filter(x=>x.k==='step'&&x.top&&x.t<=end).pop()||{}).n||'');end=Math.max(end,e)}}}
 // dark or empty pictures
 {const is=res.imgStats||{};const seenI=new Set();for(const s of run.steps){if(!s.img)continue;const f=is[path.join(OUT,s.img)];if(!f||seenI.has(s.e.n))continue;if(f.lum<55||f.flat<22){seenI.add(s.e.n);push({type:'dark',sev:'check',msg:`Scene looks ${f.lum<55?'too dark':'nearly empty'} (brightness ${f.lum}/255, variety ${f.flat})`},s.e.t,s.e.n,s.img)}}}
 // lines with no recorded clip (the app fell back to the device voice)
 {/* old voice: in a game with new voices (V2EPS in js/voices.js) every Aara/Pip clip must come from the *-v2 folders */
  try{const vj=fs.readFileSync(path.join(ROOT,'js/voices.js'),'utf8'),m=vj.match(/V2EPS=\[([^\]]*)\]/),v2=m?m[1].match(/ep\d+/g)||[]:[];
   if(v2.includes((res.file||'').slice(0,4))){const seenO=new Set();for(const a of run.aud){const mm=decodeURIComponent(a.src).match(/audio\/(aara-girl|aara-boy|pip)\/([0-9a-f]+)\.mp3/);if(mm&&!seenO.has(a.src)){seenO.add(a.src);push({type:'voice',sev:'bad',msg:`OLD voice clip played in a new-voice game: ${mm[1]}/${mm[2]}.mp3 (should be ${mm[1]}-v2)`},a.t,'')}}}}catch(e){}}
 {const seenT=new Set();for(const e of ev)if(e.k==='tts'&&e.text&&e.text.trim().length>1){const k=e.who+e.text;if(seenT.has(k))continue;seenT.add(k);const n=(ev.filter(x=>x.k==='step'&&x.top&&x.t<=e.t).pop()||{}).n||'';push({type:'voice',sev:'bad',msg:`No recorded clip for ${e.who==='a'?'Aara':e.who==='m'?'the friend':'a guest'}: "${e.text.slice(0,80)}" (device voice used)`},e.t,n)}}
 // red and pink must never be offered together
 for(const l of ev.filter(e=>e.k==='listen')){const L=l.labels.map(x=>x.toLowerCase());if(L.some(x=>/\bred\b/.test(x))&&L.some(x=>/\bpink\b/.test(x)))push({type:'colour',sev:'bad',msg:'Red and pink offered together: '+l.labels.join(', ')},l.t,'')}
 // statue game: nobody talks while frozen; claps really happen
 {const st=ev.filter(e=>e.k==='step'&&e.kind==='act'&&e.arg==='statue'),sp=ev.filter(e=>e.k==='step'&&e.kind==='act'&&e.arg==='spinon');
  st.forEach((s,i)=>{const end=(sp.find(x=>x.t>s.t)||{t:1e12}).t;const talk=ev.filter(e=>e.k==='say'&&e.t>(s.t2||s.t)&&e.t<end);if(talk.length)push({type:'statue',sev:'bad',msg:`Someone talks while the statues are frozen: "${talk[0].text.slice(0,70)}"`},talk[0].t,s.n)});
  const cl=ev.filter(e=>e.k==='step'&&e.kind==='clap');cl.forEach(c=>{const n=ev.filter(e=>e.k==='sfx'&&e.n==='clap'&&e.t>=c.t&&e.t<=(c.t2||c.t+1e5)).length;if(!n)push({type:'statue',sev:'bad',msg:'Clap step played but no clap sound or clapping happened'},c.t,c.n)})}
 // said but not drawn, props not cleaned up, empty lines
 const nodes=Object.keys(byNode);
 for(const n of nodes){const a=byNode[n],t0=a[0].t,t1=a[a.length-1].t2||a[a.length-1].t;
  const lines=ev.filter(e=>e.k==='say'&&e.t>=t0&&e.t<=t1);const snaps=run.steps.filter(s=>s.e.n===n);
  const evid=[...new Set([...snaps.flatMap(s=>s.sn.props.map(p=>p.id)),...snaps.flatMap(s=>s.sn.scenes),...ev.filter(e=>e.k==='step'&&e.n===n&&e.kind==='act').map(e=>e.arg)])].join(' ');
  const flagged=new Set();
  for(const l of lines){if(!l.text||!l.text.trim())push({type:'empty',sev:'bad',msg:'An empty line was played'},l.t,n);
   for(const [re,proof] of DRAWN)if(re.test(l.text)&&!proof.test(evid)&&!flagged.has(proof.source)){flagged.add(proof.source);push({type:'notdrawn',sev:'check',msg:`Line says "${(l.text.match(re)||[''])[0]}" but nothing for it was drawn in this scene: "${l.text.slice(0,70)}"`},l.t,n)}
   if(/turn(s|ed)? into|changes? into/i.test(l.text)&&!ev.some(e=>e.k==='step'&&e.n===n&&e.kind==='transform'))push({type:'transform',sev:'check',msg:`Line talks about changing shape but the scene has no transform: "${l.text.slice(0,70)}"`},l.t,n)}
  const last=snaps[snaps.length-1];if(last&&n===nodes[nodes.length-1]){const left=last.sn.props.filter(p=>!/^(leaf|spark|propg|sqfall)/.test(p.id)&&!['sqout','nohead'].includes(p.id));
   if(left.length)push({type:'leftover',sev:'check',msg:'Still showing at the end of the scene: '+left.map(p=>p.id).join(', ')},t1,n,last.img)}}
 const first=run.steps[0];if(run.tag!=='a'&&first&&first.sn.props.length)push({type:'leftover',sev:'bad',msg:'Props from a previous show are still on screen at the start: '+first.sn.props.map(p=>p.id).join(', ')},0,'');
 const allActs=ev.filter(e=>e.k==='step'&&e.kind==='act').map(e=>e.arg);
 for(const [o,c] of Object.entries(CLOSERS))if(allActs.includes(o)&&!allActs.includes(c))push({type:'leftover',sev:'check',msg:`"${o}" is shown but never taken away again in the whole show`},0,'');
 run.defects=D;run.toddler=toddler(run);
}

function toddler(run){const ev=run.ev;if(!ev.length)return{moments:[],buckets:[],mins:0};
 const END=ev[ev.length-1].t2||ev[ev.length-1].t,B=10000,nb=Math.ceil(END/B);
 const act=e=>e.k==='tap'||e.k==='move'||e.k==='get'||(e.k==='sfx'&&e.n!=='ding'&&e.n!=='chime')||(e.k==='step'&&['act','transform','enter','dance','get','move'].includes(e.kind));
 const buckets=Array.from({length:nb},()=>({a:0,say:0}));
 for(const e of ev){const b=Math.min(nb-1,Math.floor(e.t/B));if(act(e))buckets[b].a++;else if(e.k==='say')buckets[b].say++}
 const marks=[],mom=[];let run0=0;
 for(let i=0;i<nb;i++){const b=buckets[i];if(b.a)run0=0;else run0++;
  marks.push(b.a>=2?'🤩':b.a?'😀':run0>=3?'😴':'😐');
  if(run0===3){const t=i*B;const lines=ev.filter(e=>e.k==='say'&&e.t>=t-20000&&e.t<=t+B);mom.push({t:t-20000>0?t-20000:0,type:'talk',why:'About 30 seconds with only talking: nothing to tap, move or see.',line:lines.length?lines[0].text:''})}}
 const sa=ev.filter(e=>e.k==='say');
 for(const l of sa){const m=Math.max(0,...l.text.split(/(?<=[.!?])\s+/).map(x=>x.trim().split(/\s+/).length));if(m>=16)mom.push({t:l.t,type:'long',why:`A ${m}-word sentence. Too long for 3-5 year olds.`,line:l.text})}
 const cnt={};for(const l of sa){const k=l.text.toLowerCase().replace(/[^a-z ]/g,'').slice(0,60);if(k.length>14){cnt[k]=(cnt[k]||0)+1;if(cnt[k]===3)mom.push({t:l.t,type:'repeat',why:'Same line said 3 times.',line:l.text})}}
 const firstAct=ev.find(e=>e.k==='tap'||e.k==='move'||e.k==='listen');if(firstAct&&firstAct.t>45000)mom.push({t:0,type:'slow',why:`First thing to do comes after ${Math.round(firstAct.t/1000)} seconds.`,line:''});
 const lis=ev.filter(e=>e.k==='listen'),taps=ev.filter(e=>e.k==='tap');
 if(run.policy==='silent')lis.forEach(l=>mom.push({t:l.t,type:'wait',why:`Waited ${Math.round(l.ms/1000)} seconds for a tap and got none.`,line:l.labels.join(' / ')}));
 const talk=sa.reduce((s,e)=>s+((e.t2||e.t)-e.t),0);
 return{buckets:marks,moments:mom.sort((a,b)=>a.t-b.t),mins:Math.round(END/6000)/10,talkPct:Math.round(100*talk/END),taps:taps.length,excited:marks.filter(m=>m==='🤩'||m==='😀').length,bored:marks.filter(m=>m==='😴').length,total:marks.length}}


const cp=require('child_process');
const relOf=src=>decodeURIComponent((src||'').replace(/^https?:\/\/[^/]+/,'').split('?')[0]).replace(/^\//,'');
function pyJson(script,list){try{return JSON.parse(cp.execFileSync('python3',[path.join(__dirname,script)],{input:JSON.stringify(list),maxBuffer:1<<26}).toString())}catch(e){return{}}}
function clipFacts(srcs){const files=srcs.map(s=>path.join(ROOT,relOf(s)));const o=pyJson('clipstats.py',files),r={};srcs.forEach((s,i)=>{r[s]=o[files[i]]});return r}
function imgFacts(res){const imgs=[...new Set(res.runs.flatMap(r=>r.steps.filter(s=>s.img).map(s=>path.join(OUT,s.img))))];return pyJson('imgcheck.py',imgs)}
const fm=t=>Math.floor(t/60000)+':'+String(Math.floor(t/1000)%60).padStart(2,'0');
const H=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TYPEN={nopanel:'White text without panel',cardhit:'Answer card covers a character',propreset:'Changed prop went back',edgecut:'Picture cut by an edge',charcross:'Characters overlap',float:'Character floats above base',boardhit:'Board picture on a host',blur:'Blurry picture',base:'Empty standing base',cutoff:'Clip cut off / silent',loudness:'Loudness',silence:'Silent stretch',dark:'Dark / empty picture',staleq:'Question stays on screen',giveaway:'Question gives the answer',wording:'Her wording rules',demo:'Action not shown',order:'Out of order',deadair:'Dead air in a clip',colour:'Colours',epno:'Episode number',music:'Music over speech',statue:'Statue / clap game',voice:'Voice clip missing',overlap:'Art overlapping',offscreen:'Off screen',undefined:'Broken text',empty:'Empty line',notdrawn:'Said but not drawn',leftover:'Prop left showing',steps:'Step skipped / out of order',transform:'Transform',stuck:'Stuck / not finished'};
function listenList(){try{return fs.readFileSync(path.join(__dirname,'CORRECTIONS.md'),'utf8').split('\n').filter(l=>/^- \[listen\]/.test(l)).map(l=>l.replace(/^- \[listen\]\s*/,''))}catch(e){return[]}}
function report(all){
 const css=`body{font:16px/1.45 system-ui,sans-serif;max-width:980px;margin:20px auto;padding:0 14px;color:#222}h1{font-size:26px}h2{margin-top:34px;border-bottom:3px solid #ffb627;padding-bottom:4px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ddd;padding:6px 8px;vertical-align:top;text-align:left}th{background:#f6f1e4}.bad{background:#fde3e0}.check{background:#fff6d6}.pill{display:inline-block;padding:1px 8px;border-radius:9px;font-size:13px;background:#eee}img{width:240px;border-radius:6px;display:block}.tl{font-size:22px;letter-spacing:2px;word-break:break-all}.ok{color:#1a7f3c;font-weight:700}.small{font-size:13px;color:#666}`;
 let h=`<!doctype html><meta charset=utf-8><title>Aara robot tester report</title><style>${css}</style><h1>Aara robot tester report</h1><p class=small>Made ${new Date().toISOString().slice(0,16).replace('T',' ')} UTC. The robot plays each show on several paths and flags likely problems. "Check" = look at the picture and decide. "Bad" = almost certainly a bug. Toddler marks are a rule-based guess, not real children; your Stats page shows where real kids stop.</p>`;
 h+=`<h3>Your listen / look checklist (the robot can't judge these)</h3><ul>${listenList().map(x=>'<li>&#9744; '+H(x)+'</li>').join('')}</ul>`;
 h+='<table><tr><th>Show</th><th>Path</th><th>Finished</th><th>Bad</th><th>Check</th><th>Bored spots</th><th>Console errors</th></tr>';
 for(const e of all)for(const r of e.runs){const b=r.defects.filter(d=>d.sev==='bad').length,c=r.defects.length-b;h+=`<tr><td>${H(e.title||e.file)}</td><td>${H(r.label)}</td><td>${r.done?'<span class=ok>yes</span>':'<b>NO</b>'}</td><td>${b}</td><td>${c}</td><td>${r.toddler.bored||0}</td><td>${e.errors.length}</td></tr>`}
 h+='</table>';
 for(const e of all){h+=`<h2>${H(e.title||e.file)}</h2>`;
  h+=`<p class=small>Episode number on the show card: ${e.epNo&&e.epNo.ok?'<span class=ok>yes (Episode '+e.epNo.n+')</span>':'<b>MISSING</b>'}</p>`;
  if(e.errors.length)h+=`<h3>Console / loading errors</h3><ul>${e.errors.map(x=>`<li>${H(x)}</li>`).join('')}</ul>`;
  for(const r of e.runs){h+=`<h3>Path: ${H(r.label)} <span class=small>(${r.toddler.mins} min, ${r.steps.length} steps checked)</span></h3>`;
   const seen=new Set();const rows=r.defects.filter(d=>{const k=d.type+d.msg;if(seen.has(k))return false;seen.add(k);return true});
   if(!rows.length)h+='<p class=ok>No defects found on this path.</p>';else{h+='<table><tr><th>Kind</th><th>Where</th><th>What</th><th>Picture</th></tr>';
    for(const d of rows.sort((a,b)=>(a.sev==='bad'?0:1)-(b.sev==='bad'?0:1)))h+=`<tr class=${d.sev}><td>${TYPEN[d.type]||d.type}<br><span class=pill>${d.sev}</span></td><td>${H(d.node||'')}<br>${fm(d.t)}</td><td>${H(d.msg)}</td><td>${d.img?`<a href="${d.img}"><img loading=lazy src="${d.img}"></a>`:''}</td></tr>`;h+='</table>'}
   const t=r.toddler;
   if(r.label.startsWith('Everything right')||r.label.startsWith('Repeat')){h+=`<h4>Toddler view (guess)</h4><p class=small>Each mark = 10 seconds. 🤩 lots going on, 😀 something to do, 😐 just talking, 😴 30+ seconds of nothing to do. Talking is ${t.talkPct}% of the show; ${t.taps} taps.</p><p class=tl>${t.buckets.join('')}</p>`;
    if(t.moments.length){h+='<table><tr><th>When</th><th>Boring because</th><th>Line</th><th>Tip</th></tr>';for(const m of t.moments)h+=`<tr><td>${fm(m.t)}</td><td>${H(m.why)}</td><td>${H((m.line||'').slice(0,90))}</td><td>${H(BORING_TIPS[m.type]||'')}</td></tr>`;h+='</table>'}
    else h+='<p class=ok>No boring spots found.</p>';
    const ex=r.steps.filter(s=>s.e.kind==='transform'||s.e.kind==='dance'||s.e.kind==='move').length;h+=`<p class=small>Exciting moments the robot saw: ${ex} (moves, dances, transforms), plus ${t.excited} lively 10-second blocks.</p>`}
   if(r.steps.some(s=>s.img&&!s.D.length)){h+=`<details><summary>Step-by-step pictures (${r.steps.filter(s=>s.img).length})</summary>`;for(const s of r.steps)if(s.img)h+=`<div style="display:inline-block;margin:4px"><img loading=lazy src="${s.img}"><span class=small>${fm(s.e.t)} ${H(s.e.n||'')} ${H(s.e.kind)}</span></div>`;h+='</details>'}}}
 fs.writeFileSync(path.join(OUT,'index.html'),h);
 fs.writeFileSync(path.join(OUT,'summary.json'),JSON.stringify(all.map(e=>({ep:e.file,errors:e.errors,runs:e.runs.map(r=>({steps:r.steps.filter(s=>s.img).map(s=>({t:s.e.t,kind:s.e.kind,arg:s.e.arg,node:s.e.n,img:s.img})),label:r.label,done:r.done,defects:r.defects.map(({type,sev,msg,node,t,img})=>({type,sev,msg,node,t,img})),toddler:r.toddler}))})),null,1))}

function mux(res,name){ // webm picture + soundtrack from the played clips -> one mp4 (device-voice lines stay silent)
 try{const dir=path.join(OUT,res.file.slice(0,4));if(!res.videoPath)return null;const items=res.segs.flatMap(s=>s.aud);const mj=path.join(dir,'mix-'+name+'.json'),wav=path.join(dir,'mix-'+name+'.wav'),mp4=path.join(dir,name+'.mp4');
  fs.writeFileSync(mj,JSON.stringify({root:ROOT,vstart_ms:res.vStart,total_ms:res.vEnd-res.vStart,items}));
  cp.execFileSync('python3',[path.join(__dirname,'mixaudio.py'),mj,wav]);
  const first=items.length?Math.min(...items.map(a=>a.t)):res.vStart;const trim=Math.max(0,(first-res.vStart)/1000-0.4).toFixed(2); // cut the app screens before the first scene
  cp.execFileSync('ffmpeg',['-y','-v','error','-ss',trim,'-i',res.videoPath,'-ss',trim,'-i',wav,'-c:v','libx264','-preset','veryfast','-crf','31','-vf','scale=960:-2','-pix_fmt','yuv420p','-c:a','aac','-b:a','96k','-shortest',mp4]);
  fs.rmSync(path.dirname(res.videoPath),{recursive:true,force:true});fs.unlinkSync(wav);fs.unlinkSync(mj);return path.relative(OUT,mp4)}catch(e){return null}}
function verdict(all){ // one line per show: YES or NO plus the biggest problems
 const lines=[];for(const e of all){const bad=[],chk=[];for(const r of e.runs)for(const d of r.defects){(d.sev==='bad'?bad:chk).push(d)}
  const uniq=a=>[...new Map(a.map(d=>[d.type+d.msg,d])).values()];const b=uniq(bad),c=uniq(chk);const notDone=e.runs.filter(r=>!r.done).length;
  const top=[...b,...c].slice(0,5).map(d=>`${TYPEN[d.type]||d.type}${d.node?' ('+d.node+')':''}`);const yes=!b.length&&!notDone&&!e.errors.filter(x=>!/Failed to load: .*\.mp3/.test(x)).length;
  lines.push(`${e.title||e.file}: ${yes?'YES':'NO'} - ${b.length} bad, ${c.length} to check${notDone?', '+notDone+' path(s) did not finish':''}${top.length?'. Top: '+top.join('; '):''}`)}
 return lines.join('\n')}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));fs.mkdirSync(OUT,{recursive:true});
 const browser=await pw.chromium.launch();const all=[];
 const RUNS=[{tag:'a',label:'Everything right (taps the right answer)',policy:'right',shots:true},{tag:'b',label:'Everything wrong (other choice route, answers revealed)',policy:'wrong'},{tag:'c',label:'Child says nothing (silence)',policy:'silent'},{tag:'d',label:'Repeat play (second time through)',policy:'right',shots:true}];
 let which=process.env.QA_QUICK?RUNS.filter(x=>'ab'.includes(x.tag)):process.env.QA_ONLY?RUNS.filter(x=>process.env.QA_ONLY.includes(x.tag)):RUNS;
 let list=eps;
 if(WHICH[0]==='changed'){let ch='';try{ch=cp.execFileSync('git',['diff','--name-only','origin/main...HEAD'],{cwd:ROOT}).toString()}catch(e){}
  const jsChanged=/(^|\n)(js|css|index\.html)/.test(ch);list=FILES.filter(f=>jsChanged||ch.includes(f)||ch.includes('audio/'+(f.match(/ep\d+/)||[''])[0]));if(!list.length)console.log('No game changed.')}
 for(const f of list){process.stderr.write((process.env.QA_VIDEO?'Recording ':'Playing ')+f+'\n');let r;
  if(process.env.QA_VIDEO){
   const fj=JSON.parse(fs.readFileSync(path.join(ROOT,'content/episodes',f),'utf8'));let nc=0;(function w(x){if(Array.isArray(x)){if(x[0]==='choose')nc++;x.forEach(w)}else if(x&&typeof x==='object')Object.values(x).forEach(w)})(fj);
   const combos=[];const n=Math.min(nc,3);for(let m=0;m<(1<<n);m++)combos.push(Array.from({length:Math.max(nc,1)},(_,i)=>i<n?(m>>i)&1:0));
   const jobs=[];combos.forEach((pk,i)=>jobs.push({runs:[Object.assign({},RUNS[0],{tag:'r'+i,label:'Route '+pk.join('')+' (all right)',pick:pk})].concat(i===0?[Object.assign({},RUNS[3],{tag:'d'})]:[]),name:i===0?'route'+pk.join('')+'-then-replay':'route'+pk.join('')}));
   if(!process.env.QA_QUICK||true)jobs.push({runs:[RUNS[1]],name:'wrong-answers-route'});
   if(process.env.QA_ONE)jobs.splice(1,jobs.length);else if(process.env.QA_QUICK)jobs.splice(2,jobs.length);
   const res=[];for(let i=0;i<jobs.length;i+=2)res.push(...await Promise.all(jobs.slice(i,i+2).map(j=>runEp(browser,f,j.runs,{video:true,name:j.name}).then(x=>({x,name:j.name})))));
   r=Object.assign({},res[0].x,{runs:res.flatMap(o=>o.x.runs),errors:[...new Set(res.flatMap(o=>o.x.errors))]});r.videos=res.map(o=>mux(o.x,o.name)).filter(Boolean)}
  else r=await runEp(browser,f,which);
  all.push(r)}
 report(all);const v=verdict(all);fs.writeFileSync(path.join(OUT,'verdict.txt'),v+'\n'+all.flatMap(e=>(e.videos||[]).map(x=>'video: '+x)).join('\n')+'\n');console.log(v);
 await browser.close();srv.close()})();
