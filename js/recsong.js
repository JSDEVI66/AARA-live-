/* Recorded sing-along (call and response): Pip sings a line, children sing it back. Used when the sing step has an "audio" file. */
(()=>{const _sing=sing;sing=async function(o){
 if(!(o&&o.audio&&o.lines&&o.lines.length))return _sing(o);
 const k=Object.keys(SIDE).find(x=>SIDE[x]===SK)||'pip';
 await say('a',o.intro||`Sing-along time! ${SK.name} sings a line, then you sing it back. Ready?`);
 const m=$('#move'),a=new Audio(o.audio);a.volume=1;
 const done=new Promise(r=>{a.onended=r;a.onerror=r});
 await gate();
 try{await a.play()}catch(e){return _sing(Object.assign({},o,{audio:null}))}
 const n=o.lines.length,tot=(isFinite(a.duration)&&a.duration>5?a.duration:44)*1000,half=tot/(n*2);
 {const pm0=$('#mayil');if(pm0)pm0.classList.add('sway22')}
 for(let i=0;i<n;i++){
  if(i===2){const pm=$('#mayil');if(pm){pm.classList.add('spin');if(STAGE_ACTS.spinon)STAGE_ACTS.spinon('pip')}}
  {const pm=$('#mayil');if(pm)pm.classList.add('talk')}m.style.display='block';m.innerHTML=`${esc(SK.name)} sings!<small>♪ ${esc(o.lines[i])} ♪</small>`;{const c=$('#cap');if(c)c.textContent='♪ '+o.lines[i]+' ♪'}await sleep(half);
  {const pm=$('#mayil');if(pm){pm.classList.remove('talk');if(typeof setFPose==='function')setFPose('neutral')}}m.innerHTML=`Your turn!<small>♪ ${esc(o.lines[i])} ♪</small>`;$('#aara').classList.add('moving');await sleep(half);$('#aara').classList.remove('moving');
 }
 {const pm=$('#mayil');if(pm){pm.classList.remove('sway22');pm.classList.remove('talk');pm.classList.remove('spin');if(STAGE_ACTS.spinoff)STAGE_ACTS.spinoff()}}{const c=$('#cap');if(c)c.textContent=''}
 m.style.display='none';await Promise.race([done,sleep(2500)]);
 burst();sfx('chime');await say('a',"{praise} What a beautiful singer you are!");
}})();
