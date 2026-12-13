/* Aara Live: "Who's watching?" Each child gets their own profile: name, age, Aara (girl or boy), shows played and stars.
   Kept only on this device. The live fields in S always belong to the current child; other children wait in S.P.
   Classic script, loaded before onboard.js. */
'use strict';
const PF=['name','g','lv','hist','done','last','fav','lastRun','ep','ints','av','hi5'];
S.P=S.P||{};S.cur=S.cur||'c1';
function pfOut(){const o={};PF.forEach(k=>{if(S[k]!==undefined)o[k]=S[k]});S.P[S.cur]=o}
function pfIn(id){const o=S.P[id]||{};PF.forEach(k=>{delete S[k]});Object.assign(S,{name:'',g:'',ints:[],last:null},o);S.cur=id}
function pfList(){pfOut();return Object.keys(S.P).filter(id=>(S.P[id].name||'').trim()||S.P[id].g).map(id=>({id,...S.P[id]}))}
function pfSwitch(id){if(id===S.cur)return;pfOut();pfIn(id);save()}
function pfAdd(){pfOut();pfIn('c'+Date.now().toString(36));save();SEL=null;paintSetup();show('setup')}
function pfRemove(id){if(id===S.cur){const o=Object.keys(S.P).find(x=>x!==id&&((S.P[x].name||'').trim()||S.P[x].g));if(!o)return;delete S.P[id];pfIn(o)}else delete S.P[id];save()}
const pfAge=l=>l?'Ages '+l.replace('-','–'):'';
function showWho(){
 const L=pfList(),stars=p=>(p.hist||[]).filter(h=>h.done).length;
 $('#whoList').innerHTML=L.map(p=>`<div class="wtile"><button data-k="${p.id}" class="wbtn"><img src="art/aara/${p.g==='boy'?'boy':'girl'}-happy.webp" alt=""><b>${esc((p.name||'').trim()||'Friend')}</b><span class="small">${esc(pfAge(p.lv))}</span><span class="small">⭐ ${stars(p)} ${stars(p)===1?'show':'shows'} finished</span></button>${L.length>1?`<button class="ghost wx" data-x="${p.id}" aria-label="Remove ${esc(p.name||'profile')} (parents)">Remove</button>`:''}</div>`).join('')+
  `<div class="wtile"><button class="wbtn wadd" id="whoAdd"><i>＋</i><b>Add a child</b></button></div>`;
 show('who')}
document.addEventListener('click',e=>{
 const k=e.target.closest('#whoList .wbtn[data-k]');if(k){pfSwitch(k.dataset.k);SEL=null;goHome();return}
 const x=e.target.closest('#whoList [data-x]');if(x){grownUp(()=>{pfRemove(x.dataset.x);showWho()});return}
 if(e.target.closest('#whoAdd')){pfAdd();return}
 if(e.target.closest('#switchKid')){showWho();return}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pfOut();save()}});
