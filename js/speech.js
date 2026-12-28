/* Aara Live: voice out (TTS placeholder) and ears (speech recognition, dictation, taps). Classic script: shares globals with the other files in js/. */
'use strict';
/* ---------- voice out (PLACEHOLDER: replace with recorded clips) ---------- */
let voice=null,mvoice=null,ALLV=[];
const pickVoice=()=>{const v=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang));
 const score=x=>(/en[-_]US/i.test(x.lang)?40:/en[-_]GB/i.test(x.lang)?15:/en[-_]IN/i.test(x.lang)?10:0)+(/natural|neural|online|premium|enhanced/i.test(x.name)?30:0)+(/google/i.test(x.name)?20:0)+(x.localService?0:5);
 const s=v.sort((a,b)=>score(b)-score(a));voice=s[0]||null;
 // Pip gets a different voice from Aara when the device has one with the same accent quality
 mvoice=s.find(x=>x!==voice&&x.lang===(voice&&voice.lang))||s.find(x=>x!==voice&&score(x)>=score(voice)-25)||voice;
 const FEM=/female|zira|heera|neerja|swara|aria|jenny|samantha|veena|karen|moira|tessa|fiona|susan|hazel|libby|sonia|natasha|emma|\bava\b|michelle|clara|salli|joanna|kendra|kimberly|ivy|raveena|aditi|kajal|ana\b|sara|nicole|catherine|linda/i,MAL=/\bmale|david|mark|ravi|prabhat|guy|ryan|george|daniel|alex|fred|rishi|thomas|brian|matthew|joey|justin|christopher|eric|roger|kabir|james|william|richard|liam/i;
 const want=S.g==='boy'?MAL:FEM,gv=s.find(x=>want.test(x.name)&&!(S.g!=='boy'&&MAL.test(x.name)));if(gv){voice=gv;if(mvoice===gv)mvoice=s.find(x=>x!==gv)||gv}
 ALLV=s;voice=s.find(x=>x.name===S.av)||voice;mvoice=s.find(x=>x.name===S.mv)||mvoice;fillVoiceLists()};
function fillVoiceLists(){const a=document.getElementById('vA'),m=document.getElementById('vM');if(!a||!ALLV.length)return;
 const opts=sel=>ALLV.map(x=>`<option value="${esc(x.name)}"${sel&&x.name===sel.name?' selected':''}>${esc(x.name.replace(/Microsoft |Google /,''))} (${esc(x.lang)})</option>`).join('');
 a.innerHTML=opts(voice);m.innerHTML=opts(mvoice)}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
let interrupted=false,paused=false,quit=false,resumeR=null;
function speak(who,text){return new Promise(res=>{
 if(!('speechSynthesis' in window))return setTimeout(res,600+text.length*55);
 const u=new SpeechSynthesisUtterance(text.replace(/&/g,' and '));const vv=who==='m'?mvoice:voice;if(vv)u.voice=vv;u.lang=vv?vv.lang:'en-US';
 u.rate=who==='m'?1.08*SK.rate:.88;u.pitch=who==='m'?Math.min(2,(S.mv?1.05:(mvoice&&mvoice!==voice?1.15:1.4))*SK.pitch):(S.g==='boy'?.95:1.2);
 let done=false;const fin=()=>{if(!done){done=true;clearTimeout(t);res()}};
 u.onend=fin;u.onerror=fin;const t=setTimeout(fin,2000+text.length*95);speechSynthesis.cancel();speechSynthesis.speak(u);
})}
const gate=async()=>{while(paused)await new Promise(r=>resumeR=r);if(quit)throw 'quit'};
async function say(who,text){
 text=fill(text).replace(/(^|[.!?]\s+)([a-z])/g,(m,p,c)=>p+c.toUpperCase());
 do{await gate();interrupted=false;
  $('#cap').innerHTML=`<span class="who">${(who==='g'?((SIDE[($('#guest')||{dataset:{}}).dataset.k]||{}).name||'Friend'):who==='m'?SK.name:'Aara')}:</span> ${esc(text)}`;
  const el=(who==='g'?$('#guest'):who==='m'?$('#mayil'):$('#aara'))||$('#aara');el.classList.add('talk');
  await speak(who,text);el.classList.remove('talk');
 }while(interrupted);
 await sleep(250);
}

/* ---------- ears: Web Speech (on-device first), dictation, or taps ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let curEnd=null,ears='tap',local=false,dict=null,dictOn=false,listener=null;
let dictReady=null;const dictP=(window.claude&&claude.use)?claude.use('dictation').catch(()=>null):Promise.resolve(null);dictP.then(d=>{dictReady=d});
async function setupEars(){
 ears='tap';local=false;if(S.consent==='tap')return;
 if(S.consent==='cloud'&&dictReady){dict=dictReady;ears='dict';return}
 if(SR){
  /* never let the on-device language pack hold the game back: give it 2.5 s, then go on (taps, or Chrome online if allowed) */
  const lim=(pr,ms)=>Promise.race([pr,new Promise(r=>setTimeout(()=>r('late'),ms))]);
  if(SR.available){try{const st=await lim(SR.available({langs:['en-US'],processLocally:true}),2500);
   if(st==='available')local=true;else if((st==='downloadable'||st==='downloading')&&SR.install){const ok=await lim(SR.install({langs:['en-US'],processLocally:true}),2500);local=ok===true}}catch(e){}}
  if(local||S.consent==='cloud'){ears='native';return}
 }

}
function wireDict(){
 if(!dict||wireDict.done)return;wireDict.done=1;
 const hand=({text})=>{if(listener)listener(text,false)};
 dict.onPartial(hand);dict.onFinal(({text})=>{if(listener)listener(text,true)});
 dict.onState(({state})=>{dictOn=state==='listening';$('#micbtn').style.display=(ears==='dict'&&!dictOn&&!quit)?'inline-block':'none'});
}
function startDict(){if(!dict)return;wireDict();dict.start().catch(e=>{if(e&&(e.message||e)==='not_granted'){ears='tap';$('#micbtn').style.display='none'}})}
$('#micbtn').onclick=startDict;

const norm=t=>' '+t.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ')+' ';
function judge(text,q){const t=norm(text);if(q.right.some(w=>t.includes(' '+w+' ')))return 'right';if(q.wrongw.some(w=>t.includes(' '+w+' ')))return 'wrong';return 'unclear'}

function listen(q,ms){return new Promise(res=>{
 let over=false,rec=null;const st=$('#stage');st.classList.add('listen');$('#heard').textContent='';
 const end=r=>{if(over)return;over=true;clearTimeout(t);listener=null;st.classList.remove('listen');if(rec)try{rec.abort()}catch(e){}$('#choices').innerHTML='';res(r)};
 const t=setTimeout(()=>end({kind:'silence'}),ms);
 $('#choices').innerHTML=q.choices.map((c,i)=>`<button data-i="${i}" aria-label="${esc(c.lab)}">${PIC[c.pic]}<span class="lab">${esc(c.lab)}</span></button>`).join('');
 $('#choices').onclick=e=>{const b=e.target.closest('button');if(b)end({kind:q.choices[+b.dataset.i].ok?'right':'wrong',tap:1})};
 const onText=(text,final)=>{const k=judge(text,q);$('#heard').textContent='"'+text.slice(-30)+'"';if(k==='right'||final)end({kind:k})};
 const t1=Date.now();curEnd=end;
 if(ears==='dict'){listener=(x,f)=>{if(Date.now()-t1>900)onText(x,f)}}
 else if(ears==='native'){
  rec=new SR();rec.lang='en-US';rec.interimResults=true;rec.maxAlternatives=5;rec.continuous=false;if(local)rec.processLocally=true;
  rec.onresult=e=>{const r=e.results[e.results.length-1];const all=[...r].map(a=>a.transcript).join(' | ');onText(all,r.isFinal)};
  rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='language-not-supported'){ears='tap';rec=null;$('#micmode').textContent='Mic: blocked here (taps only)'}};
  rec.onend=()=>{if(!over&&rec&&ears==='native')try{rec.start()}catch(e){}};
  try{rec.start()}catch(e){}
 }
})}


