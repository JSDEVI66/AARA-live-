/* Aara Live: a thin progress bar across the top of the show, with a little star that travels along it.
   Fills by scene (node) count, so parents and kids can see how much of the show is left. */
'use strict';
let RUNLIST=[];
const _makeRunP=makeRun;
makeRun=function(){const r=_makeRunP.apply(this,arguments);RUNLIST=r;setProg(0);return r};
function setProg(f){let b=$('#prog');if(!b){const st=$('#stage');if(!st)return;b=document.createElement('div');b.id='prog';b.innerHTML='<i></i><b>★</b>';st.appendChild(b)}
 const p=Math.max(0,Math.min(1,f))*100;b.querySelector('i').style.width=p+'%';b.querySelector('b').style.left=p+'%'}
const _boardForP=boardFor;
boardFor=function(node){const i=RUNLIST.indexOf(node);if(i>=0&&RUNLIST.length)setProg(i/RUNLIST.length);return _boardForP.apply(this,arguments)};
const _finishP=finish;
finish=async function(done){if(done)setProg(1);return _finishP.apply(this,arguments)};
