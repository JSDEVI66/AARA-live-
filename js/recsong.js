/* Recorded sing-along (call and response): Pip sings a line, children sing it back. Used when the sing step has an "audio" file. */
(()=>{const _sing=sing;sing=async function(o){
 if(!(o&&o.audio&&o.lines&&o.lines.length))return _sing(o);
 const k=Object.keys(SIDE).find(x=>SIDE[x]===SK)||'pip';
 await say('a',o.intro||`Sing-along time! ${SK.name} sings a line, then you sing it back. Ready?`);
 for(let rep=0;rep<(o.repeat||1);rep++){
 if(rep>0)await say('a',o.again||"Let's sing it one more time!");
 const m=$('#move'),a=new Audio(o.audio),cp=$('#cap');a.volume=1;if(cp)cp.style.visibility='hidden';
 const done=new Promise(r=>{a.onended=r;a.onerror=r});
 await gate();
 try{await a.play()}catch(e){return _sing(Object.assign({},o,{audio:null}))}
 window.NTSING=1;let mo=0;const mt=setInterval(()=>{mo^=1;try{setPose(mo?'talk':'neutral')}catch(e){}try{if(typeof setFPose==='function')setFPose(mo?'talk':'neutral')}catch(e){}const bg=document.getElementById('benchg');if(bg)bg.style.transform=mo?'translateY(-6px)':'';},170);a.addEventListener('ended',()=>clearInterval(mt));
 const n=o.lines.length,tot=(isFinite(a.duration)&&a.duration>5?a.duration:44)*1000,half=tot/(n*2);
 for(let i=0;i<n;i++){
  window.NTSONGSEG&&window.NTSONGSEG(i*2);m.style.display='block';m.innerHTML=`${esc(o.singer||SK.name)} sings!<small>♪ ${esc(o.lines[i])} ♪</small>`;await sleep(half);
  window.NTSONGSEG&&window.NTSONGSEG(i*2+1);m.innerHTML=`Your turn!<small>♪ ${esc(o.lines[i])} ♪</small>`;$('#aara').classList.add('moving');await sleep(half);$('#aara').classList.remove('moving');
 }
 if(cp)cp.style.visibility='';m.style.display='none';await Promise.race([done,sleep(2500)]);clearInterval(mt);window.NTSING=0;try{setPose('neutral');if(typeof setFPose==='function')setFPose('neutral')}catch(e){}const bg2=document.getElementById('benchg');if(bg2)bg2.style.transform='';
 }
 burst();sfx('chime');await say('a',"{praise} What a beautiful singer you are!");
}})();
