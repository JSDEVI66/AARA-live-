/* Aara Live: the Number Town theme song (a sung 2-line hook, audio/music/numtown-theme.mp3).
   Step ["theme"] plays it with the numbers bouncing; in the sing-along it replaces the bell hook.
   If the file is missing it falls back to our own bell tune, so nothing breaks. */
'use strict';
const THEME_SRC='audio/music/numtown-theme.mp3';let themeOK=false; /* off: our bell tune plays until the final trimmed song is ready. Set back to null to turn the song on. */
function themeReady(){if(themeOK!==null)return Promise.resolve(themeOK);
 return fetch(THEME_SRC,{method:'HEAD'}).then(r=>themeOK=r.ok).catch(()=>themeOK=false)}
async function playTheme(cap){
 if(!(await themeReady()))return false;
 const m=$('#move');$('#cap').innerHTML=`<span class="who">Number Town:</span> ♪ ${esc(cap||'Sing along with the Number Town song!')} ♪`;
 $('#stage').classList.add('dancing','nttheme');m.style.display='block';m.innerHTML='Sing along!<small>♪ Number Town! ♪</small>';
 try{await playClip(THEME_SRC)}finally{m.style.display='none';$('#stage').classList.remove('dancing','nttheme')}
 return true}
const _runStepsT=runSteps;
runSteps=async function(steps,node){for(const s of steps){if(s[0]==='theme'){await gate();await playTheme(s[1])}else await _runStepsT([s],node)}};
