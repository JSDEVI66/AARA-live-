/* Aara Live: Aara says the child's name in her own voice, at three moments (hello, well done, bye).
   The clips are made ahead of time (Qwen3-TTS, Aara's voice) and packed into small bundle files by the first 3 letters of the name:
   audio/names/<abc>.bin  =  "ANB1" + 4-byte header length + JSON header {"name":[[start,length] x3 (h,p,b)]} + mp3 data.
   A child downloads only their own bundle (one file, usually a few hundred KB) and the service worker keeps it.
   If the name has no clip (yet), Aara says the lead-in and the name only shows on screen: the child never hears the device voice say it.
   Classic script, loaded right after voices.js. */
'use strict';
const NAMEEPS=['ep01','ep02','ep03','ep04','ep05','ep06','ep07','ep08'];                       // games that use name clips (more are added once the clips are checked)
const NC={key:'',u:null,p:null};              // NC.u = {h,p,b} blob URLs for the current child, or null
const nameKey=n=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');
function nameBundle(key){return (key+'___').slice(0,3)}
function loadNameClips(){
  const key=nameKey(typeof nm==='function'?nm():'');
  if(NC.p&&NC.key===key)return NC.p;
  NC.key=key;NC.u=null;
  if(!key||key==='friend')return NC.p=Promise.resolve(null);
  return NC.p=fetch('audio/names/'+nameBundle(key)+'.bin').then(r=>r.ok?r.arrayBuffer():null).then(buf=>{
    if(!buf||NC.key!==key)return null;
    const dv=new DataView(buf);if(String.fromCharCode(...new Uint8Array(buf,0,4))!=='ANB1')return null;
    const hl=dv.getUint32(4,false),hd=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,hl))),base=8+hl,e=hd[key];
    if(!e)return null;
    NC.u={};['h','p','b'].forEach((k,i)=>{if(e[i])NC.u[k]=URL.createObjectURL(new Blob([buf.slice(base+e[i][0],base+e[i][0]+e[i][1])],{type:'audio/mpeg'}))});
    return NC.u}).catch(()=>null);
}
const nameReady=()=>Promise.race([loadNameClips(),sleep(3000)]);
/* lead-in text before {name} -> which name moment it is. The clip says the same words ("Hi there, Mia!"). */
const NAMELEAD={'Hi there,':'h','Hello hello,':'h','Good to see you,':'h','Hi,':'h','Hello,':'h','Hey,':'h','You did it,':'p','Thank you,':'b','Bye,':'b','Bye-bye,':'b','See you tomorrow,':'b','See you soon,':'b'};
function nameOn(){return typeof EPD!=='undefined'&&EPD&&NAMEEPS.includes(EPD.id)}
