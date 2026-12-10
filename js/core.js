/* Aara Live: shared helpers and saved settings. Classic script: shares globals with the other files in js/. */
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEY='aara.v1';
let S={g:'',name:'',ints:[],consent:'',last:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const INT={dance:"Dance party! Spin, wiggle and jump!",animals:"Dance like an elephant! Big stomps! Now swing your trunk!",trains:"Let's be a dancing train! Chug your arms. Choo choo!",colouring:"Paint a rainbow in the air with your arms!"};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const show=id=>{$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));window.scrollTo(0,0)};
const nm=()=>S.name.trim()||'friend';
const alt=t=>Array.isArray(t)?t[Math.floor(Math.random()*t.length)]:t;
const PRAISE=['Wow!','Super!','Yay!','Hooray!','Amazing!','Fantastic!',"You're a star!",'Brilliant!','Woohoo!'];
const fill=t=>alt(t).replace(/\{praise\}/g,()=>alt(PRAISE)).replace(/(^|[.!?]\s+)\{name\}/g,(m,p)=>p+nm().charAt(0).toUpperCase()+nm().slice(1)).replace(/\{name\}/g,nm());
