/* Aara Live: end-of-show "For Parents" card and the at-home tip. The tip comes from the episode (EPD.tip) when it has one. */
'use strict';
const TIP0=$('#tipText')?$('#tipText').textContent:'';
const SHEETK={ep01:'pip',ep02:'bunny',ep03:'ziggy',ep04:'jumbo',ep05:'luna',ep06:'rusty',ep07:'tukku',ep08:'numtown'};
const _finishPC=finish;
finish=async function(){const r=await _finishPC.apply(this,arguments);try{const t=$('#tipText');if(t)t.textContent=(EPD&&EPD.tip)||TIP0;const cb=$('#colorBox'),k=EPD&&SHEETK[EPD.id];if(cb&&k){const n=(typeof S!=='undefined'&&S.name||'').trim();$('#cbImg').src=k==='numtown'?'printables/page1.webp':'printables/art/'+k+'.png';$('#cbName').textContent=n&&k!=='numtown'?'With '+n+"'s name on it.":'';$('#cbPrint').href='printables.html?sheet='+k+'&print=1';cb.hidden=false}else if(cb)cb.hidden=true}catch(e){}return r};

/* Play again: same game, a little harder and shuffled (replay logic lives in ladder.js) */
(function(){const b=$('#againBtn');if(b)b.onclick=()=>{try{unlockAudio()}catch(e){}play()}})();
