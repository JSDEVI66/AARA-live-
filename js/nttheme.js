/* Aara Live: the Number Town theme song (a sung 2-line hook, audio/music/numtown-theme.mp3).
   Step ["theme"] plays it with the numbers bouncing; in the sing-along it replaces the bell hook.
   If the file is missing it falls back to our own bell tune, so nothing breaks. */
'use strict';
const THEME_SRC='audio/music/numtown-theme.mp3';let themeOK=null;
function themeReady(){if(themeOK!==null)return Promise.resolve(themeOK);
 return fetch(THEME_SRC,{method:'HEAD'}).then(r=>themeOK=r.ok).catch(()=>themeOK=false)}
async function playTheme(cap){
 if(!(await themeReady()))return false;
 const m=$('#move');$('#cap').innerHTML=`<span class="who">Number Town:</span> ♪ ${esc(cap||'Number Town, Number Town, count with me all around! One, two, three, jump up and down, it\'s fun in Number Town!')} ♪`;
 $('#stage').classList.add('dancing','nttheme');m.style.display='block';m.innerHTML='Sing along!<small>♪ Number Town! ♪</small>';
 try{await playClip(THEME_SRC)}finally{m.style.display='none';$('#stage').classList.remove('dancing','nttheme')}
 return true}
const _runStepsT=runSteps;
const INTRO_SRC='audio/music/numtown-intro.mp3';
/* opening hook: the 4-second "Number Town, Number Town" sting while the number kids pop up one by one */
async function playIntro(){
 const sw=document.getElementById('swingkids');if(sw)sw.remove();const es=document.getElementById('emptyswings');if(es)es.style.display='none';
 const els=[1,2,3,4,5].map(n=>ntEl(n)).filter(Boolean);els.forEach(e=>e.style.visibility='hidden');
 $('#cap').innerHTML='<span class="who">Number Town:</span> \u266a Number Town, Number Town! \u266a';
 const done=playClip(INTRO_SRC).catch(()=>{});
 for(const e of els){e.style.visibility='';e.classList.add('speaking');setTimeout(()=>e.classList.remove('speaking'),700);sfx('pop');await sleep(750)}
 await done}
runSteps=async function(steps,node){for(const s of steps){if(s[0]==='theme'){await gate();await playTheme(s[1])}else if(s[0]==='intro'){await gate();await playIntro()}else await _runStepsT([s],node)}};
