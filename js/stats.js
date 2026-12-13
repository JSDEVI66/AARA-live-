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
const _playT=play;
play=function(){_trkRun={t0:Date.now(),sent:0};track('start');return _playT.apply(this,arguments)};
const _finishT=finish;
finish=async function(done){const run=_trkRun,hf0=((S.hi5||{})[EPD.id])||0;
 const r=await _finishT.apply(this,arguments);
 try{if(run&&!run.sent){run.sent=1;track(done?'finish':'stop');if(done&&(((S.hi5||{})[EPD.id])||0)>hf0)track('hf')}}catch(e){}
 return r};
window.addEventListener('pagehide',()=>{if(_trkRun&&!_trkRun.sent&&$('#stage').classList.contains('on')){_trkRun.sent=1;track('stop',{beacon:1})}});
