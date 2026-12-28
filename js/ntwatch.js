/* Number Town WATCH version (for YouTube): add ?watch=1 to the address. Tap questions become "watch" lines, the right choice plays itself, move breaks are short. */
(()=>{if(!/[?&]watch=1/.test(location.search))return;window.NTWATCH=1;
 const _choose=choose;
 choose=async function(c,node){
  const o=c.opts[0];await sleep(/^(cap|glasses)$/.test(c.key)?3200:(c.key==='hook'?0:900));await say('a',c.watch||('Watch! '+(c.prompt[0]||'').replace(/\{name\},?\s*/,'')));
  await sleep(700);ROUTE[c.key]=o.id;burst();sfx('ding');await runSteps(o.then,node)};
 const _mb=moveBreak;
 moveBreak=async function(big,small,secs,line){
  if(line)await say('a',line==='Bye-bye! High five!'?'High five, Buddy!':line);
  window.NTSING=1;NTLOOK='wave';try{setPose('wave')}catch(e){}
  const m=$('#move');m.style.display='block';$('#aara').classList.add('moving');m.innerHTML=`${esc(big)}<small>${esc(small)}</small>`;
  await sleep(2500);m.style.display='none';$('#aara').classList.remove('moving');window.NTSING=0;NTLOOK='';try{setPose('neutral')}catch(e){}burst();await sleep(300)};

})();
