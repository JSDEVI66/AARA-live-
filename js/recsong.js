/* Recorded sing-along (call and response): Pip sings a line, children sing it back. Used when the sing step has an "audio" file. */
(()=>{const _sing=sing;sing=async function(o){
 if(!(o&&o.audio&&o.lines&&o.lines.length))return _sing(o);
 const k=Object.keys(SIDE).find(x=>SIDE[x]===SK)||'pip';
 await say('a',o.intro||`Sing-along time! ${SK.name} sings a line, then you sing it back. Ready?`);
 const m=$('#move'),a=new Audio(o.audio);a.volume=1;
 const done=new Promise(r=>{a.onended=r;a.onerror=r});
 await gate();
 try{await a.play()}catch(e){return _sing(Object.assign({},o,{audio:null}))}
 const n=o.lines.length,tot=(isFinite(a.duration)&&a.duration>5?a.duration:22.4)*1000,slot=tot/n,h1=slot*.54,h2=slot-h1;
 {const pm0=$('#mayil');if(pm0)pm0.classList.add('sway22')}
 for(let i=0;i<n;i++){
  if(i===2){const pm=$('#mayil');if(pm){pm.classList.add('spin');if(STAGE_ACTS.spinon)STAGE_ACTS.spinon('pip')}}
  {const pm=$('#mayil');if(pm)pm.classList.add('talk')}m.style.display='block';m.innerHTML=`${esc(SK.name)} sings!`;{const c=$('#cap');if(c)c.textContent='♪\u00a0'+o.lines[i].replace(/ (\S+)$/,'\u00a0$1')+'\u00a0♪'}await sleep(h1);
  {const pm=$('#mayil');if(pm){pm.classList.remove('talk');if(typeof setFPose==='function')setFPose('neutral')}}m.innerHTML=`Sing with Aara!`;$('#aara').classList.add('moving');{const c=$('#cap'),ws=o.lines[i].split(' ');if(c){c.innerHTML='♪\u00a0'+ws.map((w,j)=>`<span class="lw26" style="opacity:.45;transition:opacity .15s">${esc(w)}</span>`).join(' ')+'\u00a0♪';const sp=c.querySelectorAll('.lw26'),st=h2*.85/sp.length;for(let j=0;j<sp.length;j++){sp[j].style.opacity=1;sp[j].style.color='#ffd257';await sleep(st)}}await sleep(h2*.15)}$('#aara').classList.remove('moving');
 }
 {const pm=$('#mayil');if(pm){pm.classList.remove('sway22');pm.classList.remove('talk');pm.classList.remove('spin');if(STAGE_ACTS.spinoff)STAGE_ACTS.spinoff()}}{const c=$('#cap');if(c)c.textContent=''}
 m.style.display='none';await Promise.race([done,sleep(2500)]);
 burst();sfx('chime');await say('a',"{praise} What a beautiful singer you are!");
}})();
