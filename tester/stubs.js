/* fake voice: speaking takes about as long as a real voice, no sound, so the clock can fast-forward */
(()=>{const ss={speaking:false,speak(u){const w=String(u.text||'').trim().split(/\s+/).length;setTimeout(()=>{u.onend&&u.onend({})},350+w*400)},cancel(){},getVoices(){return[]},resume(){},pause(){},onvoiceschanged:null,addEventListener(){}};
Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true});
window.SpeechSynthesisUtterance=function(t){this.text=t};
window.webkitSpeechRecognition=undefined;window.SpeechRecognition=undefined;
HTMLMediaElement.prototype.play=function(){setTimeout(()=>{this.onended&&this.onended()},1500);return Promise.resolve()};
})();
