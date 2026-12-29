/* Aara Live: ?demo=pip opens straight into the Pip game with a test child (for the in-chat player). Nothing is saved or counted. */
(function(){let q='';try{q=new URLSearchParams(location.search).get('demo')||''}catch(e){}
if(window.__DEMO)q='pip';if(!q)return;
S.g='girl';S.name='Mia';S.consent='tap';S.setupDone=1;S.ints=[];S.lv='4-5';S.noStats=1;
const go=()=>{const b=document.createElement('button');b.textContent='Tap to play: Pip and the Missing Feathers';
 b.style.cssText='position:fixed;inset:0;z-index:99999;font:700 28px Quicksand,sans-serif;background:#2f7d5b;color:#fff;border:0;cursor:pointer';
 b.onclick=async()=>{b.remove();const ep=(typeof EPS!=="undefined"?EPS:[]).find(e=>/ep01/.test(e.file))||{file:'ep01-pips-lost-feathers.json'};await (window.__packs||0);await window.startEp(ep)};
 document.body.appendChild(b)};
if(document.readyState==='complete')setTimeout(go,300);else addEventListener('load',()=>setTimeout(go,300));})();
