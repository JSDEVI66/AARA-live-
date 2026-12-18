/* Aara Live: anonymous usage counts + where visitors came from (?s=fb|ig|yt|li|press|wa|qr).
   Sends only: a random device code, age range, source tag, episode id and one of start / finish / stop / high-five.
   The server adds country + region; it never stores the IP address. No names, no voice, no exact location.
   Parents can switch it off: Privacy page. Classic script, loaded late. */
'use strict';
const SRC_OK=['fb','ig','yt','li','press','wa','qr'];
(function(){try{const s=(new URLSearchParams(location.search).get('s')||'').toLowerCase();if(SRC_OK.includes(s)&&!S.src){S.src=s;save()}}catch(e){}
 if(!S.dev){S.dev=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');save()}})();
function track(e,extra){
 try{if(S.noStats||!/^https:/.test(location.protocol))return;
  const body=JSON.stringify(Object.assign({d:S.dev,e,a:S.lv||'',s:S.src||'',ep:(typeof EPD!=='undefined'&&EPD.id)||''},extra||{}));
  if(extra&&extra.beacon&&navigator.sendBeacon){navigator.sendBeacon('/api/stat',new Blob([body],{type:'text/plain'}));return}
  fetch('/api/stat',{method:'POST',body,keepalive:true,headers:{'content-type':'text/plain'}}).catch(()=>{})}catch(err){}}
track('open');
let _trkRun=0;
/* where in the show and how long (watch time, pauses excluded) so we can see where children lose interest. Scene id + numbers only. */
const _boardForS=boardFor;
boardFor=function(node){const r=_boardForS.apply(this,arguments);try{if(_trkRun&&node&&node.id){_trkRun.nid=String(node.id).replace(/[^a-z0-9_]/gi,'').slice(0,24);_trkRun.i=RUNLIST.indexOf(node);_trkRun.n=RUNLIST.length}}catch(e){}return r};
setInterval(()=>{try{if(_trkRun&&$('#stage').classList.contains('on')&&!paused&&!document.hidden)_trkRun.act=(_trkRun.act||0)+1}catch(e){}},1000);
/* time to first answer: watch seconds until the child first answers a question (tap or voice) */
const _listenS=listen;
listen=function(q,ms){const p=_listenS.apply(this,arguments);try{p.then(r=>{if(_trkRun&&_trkRun.fa==null&&r&&(r.kind==='right'||r.kind==='wrong'))_trkRun.fa=_trkRun.act|0})}catch(e){}return p};
const prog=()=>_trkRun?Object.assign({nid:_trkRun.nid||'',i:Math.max(0,_trkRun.i|0),n:_trkRun.n|0,sec:_trkRun.act|0},_trkRun.fa==null?{}:{fa:_trkRun.fa}):{};
const _playT=play;
play=function(){_trkRun={t0:Date.now(),sent:0,act:0};track('start');if(S.setupAt&&!S.fgDone){S.fgDone=1;save();track('first',{sec:Math.max(0,Math.min(604800,Math.round((Date.now()-S.setupAt)/1000)))})}return _playT.apply(this,arguments)};
const _finishT=finish;
/* finish = got to the end; stop = a parent or child pressed End / Start again; err = the show hit an error and ended itself; left = page closed or refreshed mid-show */
finish=async function(done){const run=_trkRun,hf0=((S.hi5||{})[EPD.id])||0,p=prog(),ended=quit;
 const r=await _finishT.apply(this,arguments);
 try{if(run&&!run.sent){run.sent=1;track(done?'finish':(ended?'stop':'err'),p);if(done&&(((S.hi5||{})[EPD.id])||0)>hf0)track('hf')}}catch(e){}
 return r};
window.addEventListener('pagehide',()=>{if(_trkRun&&!_trkRun.sent&&$('#stage').classList.contains('on')){_trkRun.sent=1;track('left',Object.assign(prog(),{beacon:1}))}});
