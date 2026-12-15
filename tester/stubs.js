/* fake voice: speaking takes about as long as a real voice, no sound, so the clock can fast-forward */
(()=>{const ss={speaking:false,speak(u){const w=String(u.text||'').trim().split(/\s+/).length;setTimeout(()=>{u.onend&&u.onend({})},350+w*400)},cancel(){},getVoices(){return[]},resume(){},pause(){},onvoiceschanged:null,addEventListener(){}};
Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true});
window.SpeechSynthesisUtterance=function(t){this.text=t};
window.webkitSpeechRecognition=undefined;window.SpeechRecognition=undefined;
/* real clip lengths: node reads each file's duration, so music and voices overlap in the test exactly as they would for a child */
const _aud=window.__aud=[];
HTMLMediaElement.prototype.play=function(){const el=this,src=(el.getAttribute&&el.getAttribute('src'))||el.src||'';
 return window.qaDur(src).then(d=>{const t=Date.now(),rec={src,t,end:t+d*1000,len:d};_aud.push(rec);el.__rec=rec;
  rec.timer=setTimeout(()=>{if(rec.stopped)return;rec.stopped=1;try{el.onended&&el.onended()}catch(e){}try{el.dispatchEvent(new Event('ended'))}catch(e){}},d*1000)})};
HTMLMediaElement.prototype.pause=function(){const r=this.__rec;if(r&&!r.stopped){r.stopped=1;r.end=Date.now();clearTimeout(r.timer)}};
})();
