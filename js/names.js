/* Aara Live: Aara says the child's name in her own voice, at three moments (hello, well done, bye).
   The clips are made ahead of time (Qwen3-TTS, Aara's voice) and packed into small bundle files by the first 3 letters of the name:
   audio/names/<abc>.bin  =  "ANB1" + 4-byte header length + JSON header {"name":[[start,length] x3 (h,p,b)]} + mp3 data.
   A child downloads only their own bundle (one file, usually a few hundred KB) and the service worker keeps it.
   If the name has no clip (yet), Aara says the lead-in and the name only shows on screen: the child never hears the device voice say it.
   Classic script, loaded right after voices.js. */
'use strict';
/* ONE SWITCH for the whole names feature (Aara says the name, the "Teach Aara a name" box, the longer privacy text). OFF = nothing is fetched, sent or stored for names; the live privacy text stays. Flip to true only after the owner approves it. */
const NAMES_ON=false;
const NAMEEPS=['ep01','ep02','ep03','ep04','ep05','ep06','ep07','ep08','ep10'];                       // games that use name clips (more are added once the clips are checked)
const NC={key:'',u:null,p:null};              // NC.u = {h,p,b} blob URLs for the current child, or null
const firstOf=n=>String(n||'').split(/\s*(?:&|,|\/|\band\b)\s*/i)[0].trim().split(/\s+/)[0]||'';
const nameKey=n=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');
function nameBundle(key){return (key+'___').slice(0,3)}
function parseBundle(buf,key){
  if(!buf||buf.byteLength<12||String.fromCharCode(...new Uint8Array(buf,0,4))!=='ANB1')return null;
  const dv=new DataView(buf),hl=dv.getUint32(4,false),hd=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,hl))),base=8+hl,e=hd[key];
  if(!e)return null;const u={};
  ['h','p','b'].forEach((k,i)=>{if(e[i])u[k]=URL.createObjectURL(new Blob([buf.slice(base+e[i][0],base+e[i][0]+e[i][1])],{type:'audio/mpeg'}))});
  return u}
const getBuf=url=>fetch(url).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
const NCACHE={};
/* Public: getNameClips('Mia') -> Promise of {h,p,b} blob URLs (hello "Hi there, Mia!", well done "You did it, Mia!", thank you "Thank you, Mia!") or null if Aara has no clip for that first name. */
function getNameClips(first){
  if(!NAMES_ON)return Promise.resolve(null);
  const key=nameKey(firstOf(first));if(!key||key==='friend')return Promise.resolve(null);
  if(NCACHE[key])return NCACHE[key];
  const b3=nameBundle(key);
  // 1) the bundle that ships with the app, 2) the bundle of names taught later (only the 3 letters are asked for, never the name)
  return NCACHE[key]=getBuf('audio/names/'+b3+'.bin').then(buf=>parseBundle(buf,key)||getBuf('/api/nb?p='+b3).then(b=>parseBundle(b,key))).catch(()=>null);
}
function loadNameClips(){
  const key=nameKey(firstOf(typeof S!=='undefined'?S.name:''));
  if(NC.p&&NC.key===key)return NC.p;
  NC.key=key;NC.u=null;
  return NC.p=getNameClips(key).then(u=>{if(NC.key===key)NC.u=u;return u});
}
const nameReady=()=>Promise.race([loadNameClips(),sleep(3000)]);
/* lead-in text before {name} -> which name moment it is. The clip says the same words ("Hi there, Mia!"). */
const NAMELEAD={'Hi there,':'h','Hello hello,':'h','Good to see you,':'h','Hi,':'h','Hello,':'h','Hey,':'h','You did it,':'p','Thank you,':'b','Bye,':'b','Bye-bye,':'b','See you tomorrow,':'b','See you soon,':'b'};
function nameOn(){return NAMES_ON&&typeof EPD!=='undefined'&&EPD&&NAMEEPS.includes(EPD.id)}

/* ---- "Teach Aara this name": optional, in Parents settings (already behind the parent check). Sends ONLY the first name, only after a clear yes. ---- */
window.TEACH_ON=false;
/* privacy paragraph in Parent settings: the longer names wording shows only when the switch is on */
document.addEventListener('DOMContentLoaded',()=>{const a=document.getElementById('privOld'),b=document.getElementById('privNames');if(a&&b){a.hidden=NAMES_ON;b.hidden=!NAMES_ON}});
if(NAMES_ON)fetch('/api/teach').then(r=>r.ok?r.json():{}).then(j=>{window.TEACH_ON=!!j.on}).catch(()=>{});
const teachFirst=()=>{const t=firstOf(typeof S!=='undefined'?S.name:'');return /^[\p{L}][\p{L}'\u2019-]{1,19}$/u.test(t)&&nameKey(t).length>=2?t:''};
async function paintTeach(){
  const box=document.getElementById('setTeach');if(!box)return;box.hidden=true;if(!NAMES_ON)return;
  const first=teachFirst();if(!window.TEACH_ON||!first)return;
  await loadNameClips();if(NC.u)return;                                   // Aara already knows this name
  const sent=(()=>{try{return localStorage.getItem('aara.taught')===nameKey(first)}catch(e){return false}})();
  document.getElementById('teachName').textContent=first;
  document.getElementById('teachAsk').hidden=sent;document.getElementById('teachConfirm').hidden=true;
  document.getElementById('teachMsg').textContent=sent?'Thank you! We add it as soon as we can. Until then Aara says hello and the name shows on the screen.':'';
  box.hidden=false}
document.addEventListener('click',async e=>{const id=e.target&&e.target.id;
  if(id==='teachGo'){document.getElementById('teachAsk').hidden=true;document.getElementById('teachConfirm').hidden=false}
  else if(id==='teachNo'){document.getElementById('teachConfirm').hidden=true;document.getElementById('teachAsk').hidden=false}
  else if(id==='teachYes'){const first=teachFirst(),m=document.getElementById('teachMsg');if(!first)return;
   try{const r=await fetch('/api/teach',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:first,consent:true,website:''})});
    if(!r.ok)throw 0;try{localStorage.setItem('aara.taught',nameKey(first))}catch(x){}
    document.getElementById('teachConfirm').hidden=true;m.textContent='Thank you! We add it as soon as we can. Until then Aara says hello and the name shows on the screen.'}
   catch(x){m.textContent='Could not send just now. Please try again later.'}}});

/* Safety net: in the games that use name clips, the device voice never says the child's name (it is cut out of anything it is about to speak). */
(function(){if(!window.speechSynthesis||!window.SpeechSynthesis)return;const sp=SpeechSynthesis.prototype.speak;
 SpeechSynthesis.prototype.speak=function(u){try{if(nameOn()&&typeof S!=='undefined'&&S.name){
  const words=[...new Set(String(S.name).split(/[^\p{L}'\u2019-]+/u).filter(w=>w.length>=2))].sort((a,b)=>b.length-a.length);
  let t=u.text;words.forEach(w=>{t=t.replace(new RegExp('(^|[^\\p{L}])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','giu'),'$1')});
  if(t!==u.text)u.text=t.replace(/\s+([,!?.])/g,'$1').replace(/\s{2,}/g,' ').trim()||'.'}}catch(e){}
  return sp.call(this,u)}})();
