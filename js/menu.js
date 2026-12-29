/* Aara Live: home menu. Left sidebar on wide screens; on phones it opens from the ☰ Menu button.
   How to watch (TV, projector, laptop, phone) · Parents (Reports, Settings, Feedback: behind the sum check)
   · More (Share, Add to Home Screen, About, Privacy). */
'use strict';
const SITE='https://aaralive.pages.dev/';
/* Feedback goes to this form endpoint (one line of text, nothing else). Empty = the Feedback item stays hidden. */
const FEEDBACK_URL='https://docs.google.com/forms/d/e/1FAIpQLSeDp9OADTsHT1L6wRDotRADDtRK3Y2-059R38IvneFX5jx1BA/formResponse';const FEEDBACK_FIELD='entry.1796157429'; /* the family's Google Form "Aara Live feedback" */
const SHARE_TXT=`My little ones are hooked on Aara Live! 🌟 Free story time, songs, dancing and learning games for kids 3–7. Your child talks back and Aara listens! No ads. Try it: ${SITE}`;
const INFO={
 follow:()=>`<h1>💌 Follow Aara</h1><p>New games, songs and printables:</p><div class="pcLinks"><a class="pcb" href="https://www.youtube.com/@AaraLiveKids" target="_blank" rel="noopener">▶ YouTube</a><a class="pcb" href="https://www.facebook.com/profile.php?id=61597148356058" target="_blank" rel="noopener">Facebook</a><a class="pcb" href="https://www.instagram.com/aaralive.kids" target="_blank" rel="noopener">Instagram @aaralive.kids</a><a class="pcb" href="press.html">Press kit and all links</a></div><div class="pcQr"><img src="art/qr-links.svg" alt="QR code: all Aara links"></div>`,
 about:()=>`<h1>💛 About Aara</h1>
  <p class="lead">Made with love by a grandma, for our kids.</p>
  <p>It all started at bedtime. A grandma made up stories for our kids: a peacock who lost his feathers, a town where the numbers are people with jobs... Every night the kids begged for <b>one more!</b></p>
  <p>So she brought those stories to life as <b>Aara Live</b>: a game where your child doesn't just watch, they <b>join in</b>. They count out loud, shout the answers, dance, sing and cheer with Aara and the animal friends.</p>
  <p>No ads. No accounts. No AI chat. Just joyful learning, made by family, for families. 🌟</p>`,
 privacy:()=>`<h1>🔒 Your child's privacy</h1>
  <ul class="ticks"><li>Your child's voice is <b>never recorded, saved or sent</b> anywhere.</li>
  ${typeof NAMES_ON!=='undefined'&&NAMES_ON?`<li>Your child's name, settings and reports stay <b>only on this device</b>. To let Aara say the name, the app downloads a small sound file labelled with the first three letters of the name (for example "mia"). Every name with those letters uses the same file. We never receive the name. Like any website, our web host sees normal connection details, such as an internet address.</li>`:'<li>Names, settings and reports stay <b>only on this device</b>.</li>'}${typeof NAMES_ON!=='undefined'&&NAMES_ON&&window.TEACH_ON?`<li><b>Teach Aara a new name (optional).</b> If Aara doesn't know your child's name yet, a parent can tap "Teach Aara this name". Only the first name is sent. We make the voice clip, add it to the app, and then delete the typed name, after 7 days at the latest. We add new names as soon as we can. We never use the name for anything else.</li>`:''}
  <li>No ads, no accounts, and no AI chat: every word Aara says is pre-written.</li>
  <li><b>Anonymous usage counts.</b> To learn which games help, the app sends a random device code (not linked to you or your child), your child's age range, which game was started, finished or stopped, and where you came from (for example a link tag). The server also notes the country and region. <b>No names, no voice, no IP address kept, no exact location.</b> Once, it also notes how many minutes passed between finishing setup and starting the first game (just a number). <button class="ghost" id="statsToggle" type="button"></button></li>
  <li><b>Optional parent email.</b> If you type your email on the last setup screen (and tap "Tell me about new stories"), we keep your email, the date and your OK in our own private list, only to send you a short note when a new Aara game or story is ready. That is the only thing we use it for. We never share or sell it, and nothing public can read the list. Every note has a link to stop, and it deletes your email. To stop spam, a one-way code made from your connection is kept for one hour and then disappears.</li>
  <li>Feedback you send contains only the line you type.</li>
  <li>We count visits with Cloudflare Web Analytics: no cookies and nothing that identifies you or your child.</li>
  <li>Like most websites, the page loads its font from Google Fonts.</li>
  <li>Erase everything anytime: Settings, then Start over.</li></ul>`,
 install:()=>`<h1>📲 Add Aara to your Home Screen</h1>
  <p>Open Aara with one tap, just like an app. Full screen, no browser bars!</p>
  <div class="how"><details open><summary>🤖 Android (Chrome)</summary><ol><li>Tap the menu (⋮) at the top right.</li><li>Tap <b>Add to Home screen</b> or <b>Install app</b>.</li><li>Tap <b>Add</b>. Look for Aara on your home screen!</li></ol></details>
  <details open><summary>🍎 iPhone or iPad (Safari)</summary><ol><li>Tap the Share button (square with an arrow).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol></details>
  <details><summary>💻 Laptop (Chrome)</summary><ol><li>Click the install icon at the right end of the address bar, or menu (⋮), then Cast, save and share, then Install.</li></ol></details></div>`,
 feedback:()=>`<h1>💬 Help us make Aara even better</h1>
  <p>What did your child love? What should we fix? One line is perfect!</p>
  <input type="text" id="fbText" maxlength="300" autocomplete="off" placeholder="e.g. My son loved the dance, wants more trains!">
  <p class="small">Please don't include your child's name or anything personal.</p>
  <div class="row"><button id="fbSend">Send</button></div><p id="fbMsg"></p>`};
function openInfo(k){$('#infoBody').innerHTML=INFO[k]();show('info');
 if(k==='privacy'){const t=$('#statsToggle'),p=()=>t.textContent=S.noStats?'Turn counts back on':'Turn counts off';p();t.onclick=()=>{S.noStats=!S.noStats;save();p()}}
 if(k==='feedback'){$('#fbSend').onclick=async()=>{const t=$('#fbText').value.trim();if(!t){$('#fbText').focus();return}
  $('#fbSend').disabled=true;$('#fbMsg').textContent='Sending…';
  try{const last=S.hist&&S.hist.length?S.hist[S.hist.length-1].t:'';
   await fetch(FEEDBACK_URL,{method:'POST',mode:'no-cors',body:new URLSearchParams({[FEEDBACK_FIELD]:`${t}  [age ${S.lv||'?'}${last?', last game: '+last:''}]`})});$('#fbText').value='';$('#fbMsg').innerHTML='<b>Thank you! 💛</b> Aara and friends got your note.'}
  catch(e){$('#fbMsg').textContent='Could not send right now. Please try again later.'}finally{$('#fbSend').disabled=false}}}}
function shareAara(){const u='https://wa.me/?text='+encodeURIComponent(SHARE_TXT);
 const phone=matchMedia('(pointer:coarse)').matches&&/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
 if(phone&&navigator.share)navigator.share({title:'Aara Live',text:SHARE_TXT.replace(SITE,''),url:SITE}).catch(()=>{});else window.open(u,'_blank')}
$('#infoBack').onclick=()=>goHome();
(function(){const m=$('#hmenu');
 /* friend faces as menu bullets */
 const FACE={addkid:'bunny',tv:'pip',wall:'luna',laptop:'ziggy',phone:'bunny',reports:'jumbo',settings:'tukku',feedback:'rusty',share:'pip',install:'bunny',about:'luna',privacy:'jumbo',follow:'ziggy',teachers:'rusty',printables:'pip'};
 if(FEEDBACK_URL)$('#fbItem').hidden=false;
 const close=()=>m.classList.remove('open');
 $('#menuBtn').onclick=()=>m.classList.add('open');$('#menuClose').onclick=close;
 m.onclick=e=>{const b=e.target.closest('button');if(!b||b.id==='menuClose')return;close();
  if(b.dataset.w)return tvHelp(goHome,b.dataset.w);
  if(b.dataset.lock)return grownUp(b.dataset.lock==='reports'?openReports:b.dataset.lock==='settings'?openSettings:()=>openInfo('feedback'));
  if(b.dataset.i==='addkid')return pfAdd();
  if(b.dataset.i==='share')return shareAara();
  if(b.dataset.i==='teachers'){location.href='teachers.html';return}
  if(b.dataset.i==='printables'){location.href='printables.html';return}
  if(b.dataset.i)openInfo(b.dataset.i)}})();
