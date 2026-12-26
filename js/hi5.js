/* Aara Live: "High five!" at the end of every show. Tap the big hand or say "high five" to tell us you liked it.
   Counts stay on this device only (S.hi5 per episode, in localStorage); no names, no voice, nothing sent anywhere.
   Parents see the counts in Settings and on the summary. */
'use strict';
PIC.hi5=svgw('<path d="M34 92 Q16 66 18 44 Q18 36 25 38 L28 54 L28 22 Q30 14 37 16 L38 48 L41 12 Q44 4 50 10 L49 48 L55 16 Q60 10 64 18 L60 52 Q70 40 78 46 Q72 70 58 92Z" fill="#ffd8b5" stroke="#a0522d" stroke-width="4" stroke-linejoin="round"/><g fill="#ffd257"><path d="M84 14 l3 8 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1Z"/><circle cx="12" cy="24" r="4"/></g>');
const _finish11=finish;
finish=async function(done){
 if(!done||finish.busy)return _finish11(done);finish.busy=1;
 try{
  await say('a',self.__watch?["Did you like today's show? Give me a big high five! Hold up your hand!","If you had fun, give me a big high five! Hold up your hand!"]:["Did you like today's show? Give me a big high five! Tap the hand, or shout high five!","If you had fun, give the screen a big high five! Tap the hand, or say high five!"]);
  $('#choices').classList.add('hi5');
  const r=await listen({right:['high five','highfive','high 5','hi five','five','yes','yay'],wrongw:[],choices:[{pic:'hi5',lab:'High five!',ok:true}]},12000);
  $('#choices').classList.remove('hi5');
  if(r.kind==='right'){S.hi5=S.hi5||{};S.hi5[EPD.id]=(S.hi5[EPD.id]||0)+1;save();burst();sfx('ding');if(EPD.id==='ep01'&&STAGE_ACTS.halostars)STAGE_ACTS.halostars();await say('a',['Hooray! High five! You made my halo sparkle!','What a high five! The best one ever!'])}
  if(EPD.id==='ep01')await say('m','See you in the next story!');
  if(EPD.id==='ep01'&&self.__watch&&window.__phoneDemo){await window.__phoneDemo('demo3');await say('a',"Parents, Pip's feather game is in the app. Tap, find, and hear Pip say thank you.");await window.__phoneDemo('demo3end')}
 }catch(e){}finally{finish.busy=0}
 _finish11(done);
 const n=(S.hi5||{})[EPD.id]||0;$('#sumBody').insertAdjacentHTML('beforeend',`<p class="small">High fives for this game on this device: <b>${n}</b></p>`);
};
function paintHi5(){const col=$('#settings .col');if(!col)return;let b=$('#hi5box');if(!b){b=document.createElement('div');b.id='hi5box';b.className='box';col.appendChild(b)}
 const H=S.hi5||{},rows=(typeof EPS!=='undefined'?EPS:[]).map(e=>{const id=(e.file.match(/^(ep\d+)/)||[])[1];return [e.title,H[id]||0]});
 b.innerHTML=`<b>High fives</b> <span class="small">(kept only on this device)</span><br>`+rows.map(([t,n])=>`${esc(t)}: <b>${n}</b>`).join('<br>')}
const _paintSetup11=paintSetup;paintSetup=function(){_paintSetup11();paintHi5()};
