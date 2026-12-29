/* Aara Live: friends speak with pre-recorded voice clips (made with Kokoro, an open voice model, ahead of time; nothing is generated live).
   A line is split at {name} and {praise}: recorded pieces play from audio/<friend>/<hash>.mp3, only the child's name uses the device voice.
   Lines without a clip fall back to the device voice. Classic script, loaded after speech.js users (last). */
'use strict';
const CLIPS={};let curAudio=null;
const fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
function skKey(){return Object.keys(SIDE).find(x=>SIDE[x]===SK||SIDE[x]===Object.getPrototypeOf(SK))||''}
const CLIPP={};
/* Episodes 1 and 8 (Number Town) have new voices (folders *-v2): Aara + Pip (+ Number Town folks, see ntvoice.js). Other episodes keep the old clips until their new ones are made. */
const V2=['pip','aara-girl','aara-boy'],V2EPS=['ep01','ep08','ep09','ep10'],v2=k=>(typeof EPD!=='undefined'&&EPD&&V2EPS.includes(EPD.id)&&V2.includes(k))?k+'-v2':k;
function loadClips(k){if(!k||CLIPS[k])return CLIPP[k];CLIPS[k]={};return CLIPP[k]=fetch(`audio/${k}/index.json`).then(r=>r.ok?r.json():[]).then(a=>{a.forEach(h=>CLIPS[k][h]=1)}).catch(()=>{})}
const clipsReady=k=>Promise.race([loadClips(k)||Promise.resolve(),sleep(3000)]);
function playClip(src){return new Promise(res=>{const a=new Audio(src);curAudio=a;let done=false,t;const fin=()=>{if(!done){done=true;clearTimeout(t);try{if(!a.ended)a.pause()}catch(e){}curAudio=null;res()}};
 /* safety timeout follows the clip's real length (the 33 s song used to be cut off at 15 s while it kept playing under the next lines) */
 t=setTimeout(fin,20000);a.onloadedmetadata=()=>{clearTimeout(t);t=setTimeout(fin,Math.max(15,(a.duration||15)+2)*1000)};
 a.onended=fin;a.onerror=fin;a.play().catch(fin)})}
function speakName(t,who){return new Promise(res=>{if(!('speechSynthesis' in window))return setTimeout(res,500);
 const v=who==='a'?voice:mvoice,u=new SpeechSynthesisUtterance(t);if(v)u.voice=v;u.lang=v?v.lang:'en-US';u.rate=1;u.pitch=1.05;
 let d=false;const f=()=>{if(!d){d=true;res()}};u.onend=f;u.onerror=f;setTimeout(f,1500+t.length*90);speechSynthesis.cancel();speechSynthesis.speak(u)})}
const _say9=say;
say=async function(who,text){
 if(who!=='a'&&nameOn()&&typeof text==='string'){const m=/^\s*([A-Za-z -]+?),\s*\{name\}\s*[!.?]*\s*$/.exec(text),mom=m&&NAMELEAD[m[1]+','];
  if(mom){await nameReady();if(NC.u&&NC.u[mom]){do{await gate();interrupted=false;$('#cap').innerHTML=`<span class="who">${esc(who==='g'?((SIDE[($('#guest')||{dataset:{}}).dataset.k]||{}).name||'Friend'):SK.name)}:</span> ${esc(text.replace('{name}',nm()))}`;
    await playClip(NC.u[mom]);if(mom==='b'&&/^(Bye|See you)/.test(m[1])&&!interrupted)await playClip(`audio/${v2('aara-'+(S.g==='boy'?'boy':'girl'))}/${fnv('Bye-bye!')}.mp3`)}while(interrupted);await sleep(250);return}}}
 let k=who==='g'?(($('#guest')||{dataset:{}}).dataset.k||''):who==='m'?skKey():who==='a'?`aara-${S.g==='boy'?'boy':'girl'}`:'';k=v2(k);await clipsReady(k);const C=CLIPS[k];
 if(!C||!Object.keys(C).length)return _say9(who,text);
 let raw=alt(text);raw=raw.replace(/\{name\*\}/g,self.__watch?"Buddy":"{name}");raw=raw.replace(/\{hunt\}/g,()=>(typeof ROUTE!=="undefined"&&ROUTE.hunt==="bush")?"bushes":"tree");const parts=raw.split(/(\{name\}|\{praise\})/).map(p=>p==='{praise}'?{praise:alt(PRAISE)}:p==='{name}'?{name:1}:{t:p.trim()}).filter(p=>p.name||p.praise||(p.t&&/[A-Za-z0-9]/.test(p.t)));
 // a piece may be recorded whole, or sentence by sentence (Aara's lines are recorded per sentence)
 const chop=x=>(/, or /.test(x)||(x.match(/,/g)||[]).length>=3)?x.split(/(?<=,)\s+/).map(c=>c.trim()):[x];
 const sents=t=>t.split(/(?<=[.!?])\s+/).map(x=>x.trim()).flatMap(chop).filter(x=>/[A-Za-z0-9]/.test(x));
 for(const p of parts){const t=p.t||p.praise;if(!t)continue;p.clips=C[fnv(t)]?[t]:sents(t).every(x=>C[fnv(x)])?sents(t):null}
 const NM=who==='a'&&nameOn();if(NM){await nameReady();parts.forEach((p,i)=>{if(p.name&&i&&parts[i-1].t&&NAMELEAD[parts[i-1].t]){p.mom=NAMELEAD[parts[i-1].t];p.bye=/^(Bye|See you)/.test(parts[i-1].t);if(NC.u&&NC.u[p.mom])parts[i-1].skip=1}})}
 if(parts.some(p=>(p.t||p.praise)&&!p.clips&&!p.skip)){try{console.warn('FALLBACK '+who+': '+raw)}catch(e){}return _say9(who,raw)}
 const pr=parts.filter(p=>p.praise).map(p=>p.praise);let pi=0;const full=((self.__watch||nm()==='friend')?raw.replace(/\{name\}[,!]?\s*/g,'').replace(/\s+([!?.,])/g,'$1'):raw).replace(/\{praise\}/g,()=>pr[pi++]||'').replace(/(^|[.!?]\s+)\{name\}/g,(m,p)=>p+nm().charAt(0).toUpperCase()+nm().slice(1)).replace(/\{name\}/g,nm()).replace(/(^|[.!?]\s+)([a-z])/g,(m,p,c)=>p+c.toUpperCase());
 do{await gate();interrupted=false;
  $('#cap').innerHTML=`<span class="who">${(who==='g'?((SIDE[($('#guest')||{dataset:{}}).dataset.k]||{}).name||'Friend'):who==='m'?SK.name:'Aara')}:</span> ${esc(full)}`;
  const el=(who==='g'?$('#guest'):who==='m'?$('#mayil'):$('#aara'));el.classList.add('talk');if(who==='g')gPose('talk');
  for(const p of parts){if(interrupted||quit)break;
   if(p.name&&(self.__watch||nm()==='friend'))continue;if(p.name){const fk=C[fnv('friend')];if(fk&&nm()==='friend')await playClip(`audio/${k}/${fnv('friend')}.mp3`);else if(NM){if(p.mom&&NC.u&&NC.u[p.mom]){await playClip(NC.u[p.mom]);if(p.bye&&!interrupted)await playClip(`audio/${k}/${fnv('Bye-bye!')}.mp3`)}}else await speakName(nm(),who)}else if(p.skip){}else for(const c of p.clips){if(interrupted||quit)break;await playClip(`audio/${k}/${fnv(c)}.mp3`)}}
  el.classList.remove('talk');if(who==='g')gPose('happy');
 }while(interrupted);
 await sleep(250);
};
const _useSide9=useSide;
useSide=function(k){_useSide9(k);loadClips(k);if(V2.includes(k))loadClips(k+'-v2');V2.slice(1).forEach(a=>loadClips(a+'-v2'));loadClips(`aara-${S.g==='boy'?'boy':'girl'}`)};
document.addEventListener('click',e=>{if(e.target&&(e.target.id==='pauseBtn'||e.target.id==='quitBtn')&&curAudio){curAudio.pause();curAudio.onended&&curAudio.onended()}},true);
