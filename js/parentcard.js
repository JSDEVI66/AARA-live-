/* Aara Live: end-of-show "For Parents" card and the at-home tip. The tip comes from the episode (EPD.tip) when it has one. */
'use strict';
const TIP0=$('#tipText')?$('#tipText').textContent:'';
const _finishPC=finish;
finish=async function(){const r=await _finishPC.apply(this,arguments);try{const t=$('#tipText');if(t)t.textContent=(EPD&&EPD.tip)||TIP0;const cb=$('#colorBox');if(cb)cb.hidden=!(EPD&&EPD.id==='ep07')}catch(e){}return r};
