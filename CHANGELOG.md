# Aara Live change log

Newest first. Every change gets a line here.

## Dec 29 (Pip app, preview only)
- Pip app: if the child picks the bushes, the recap now says "We counted five in the bushes" (it said "tree"). New Aara clip, same voice.
- Names in Aara's voice, the "Teach Aara a name" box and the longer privacy text are behind one switch (NAMES_ON in js/names.js), OFF. While off nothing is fetched, sent or stored for names, and the live privacy text stays.

## Dec 28 (Play fix)
- Fix: a game never started if setup picked "Microphone, on this device only" and Chrome still had to download the speech language pack (blank stage, nothing played). The game now waits at most 2.5 s per step for the pack, then carries on with taps (sw v122).

## Dec 27 (stats: finishes no longer lost)
- Fix: the game count "Finished" was too low. The "finished" and "high-five" messages were sent together and one overwrote the other on the server, so some finished games (the ones with a high-five) showed as not finished. Now the finish is sent the moment the game ends, the high-five goes alone later, and the server saves each message in one step.
- New: locking the screen or switching apps mid-game is counted as "left" at once (tablets often send no close signal). If the child comes back and carries on, that "left" is taken back. Nothing new is collected: same scene name and seconds as before.

## Dec 23 (Christmas colouring sheets)
- Printables page: two new free Christmas colouring sheets, "Christmas night with Aara" (the stable with the holy family, camel, Aara, Pip, Jumbo) and "Aara's Christmas sleigh ride" (both Aaras and Jumbo). One PDF each. Downloads are counted anonymously (stats show Xmas 6 and Xmas 7). They sit at the top of the Christmas section, above the Pip pack.

## Dec 22 (home page refinements)
- Card buttons now read "Play Games", "Explore Missions" and "Watch Stories". The description and ages sit above the button.
- Removed the duplicate Settings item from the sidebar (the Settings button stays at the top right, also on phones).
- New: Aara says the card name in her recorded voice when a card is tapped. On/off switch in Settings.
- Keyboard and TV remote: arrow keys move a bright highlight between cards, buttons and menu items, Enter opens, Back or Escape goes back.
- Phone: the top buttons no longer cut off "Who's watching?".

## Dec 22 (links)
- Pause now also freezes looping animations (Number Town dance). Press page: last old YouTube link fixed.
- Every YouTube button now goes to the Aara Live YouTube channel, so it never goes stale. Press and teachers pages show the brand email aaralive.kids@gmail.com. Pause card z-index also set in app.css.

## Dec 22 (email wording)
- Email box (last setup screen and Parents settings) now says why we ask: a short note when a new game or story is ready, nothing else, never shared, a link to stop in every note. Button reads "Tell me about new stories". Privacy page matches.

## Dec 22 (donut stickers)
- Printables page: new free "Ziggy's donut stickers" sheet (12 stickers, PDF download). Downloads are counted anonymously.

## Dec 21 (Christmas pack)
- Printables page: new "Christmas pack" section with 5 Pip Christmas colouring pages (tree, snowman, Santa, reindeer, gingerbread). Download all 5 as one PDF or one page at a time. Downloads are counted anonymously on the stats page.

## Dec 19 (new home page)
- End screen button now says "Play again for new learning" (games); the story says just "Play again".
- Fix: in Number Town, after Pause the "Keep playing" and "End game" buttons did nothing, because the number board sat on top of them. The Paused card now sits on top in every game.
- Removed the small "Aara Jungle · Episode 9" heading from inside the Christmas story. The sneak-peek clip never had it.
- Fix: in the Jungle story, Pause then End game now ends the story straight away (before, the story kept going until the current step was done).
- Home page redone: three big cards (Aara Games ages 4-7, Number Town Missions ages 3-5, Aara Jungle Stories ages 2-5). The whole card is tappable and opens a page with all the games, missions or stories (the skill filter stays on the Games page).
- What's new panel with a golden NEW bow and a 15-second sneak-peek clip of the Christmas party (tap the picture), plus a "Play the story" button.
- "Continue where you left off" button for children who have played before.
- Aara's smiling face (girl or boy, to match the setting) beside "Hi Mia!". Gentle animations: twinkling stars, blinking animals, swaying number kids (off when the device asks for reduced motion).
- Sidebar tidied into four soft panels; "For parents" folds up.
- New Fredoka font, hosted in the app. Cards are labelled Game N, Mission 1 and Story 1.

## Dec 19 (game card picture)
- Christmas Dinner card now shows the Christmas Party picture from the video instead of Luna.

## Dec 19 (app batch 2)
- Games list now newest first.
- "All set!" screen: no Play button before the email box, a push for the parent email (date wording removed), a small "skip for now" link, and after signup "You will get updates" plus a Let's play button.
- Parents menu: "Add a child" (opens the add-child setup, with the email prompt). Erase everything stays deep in Settings (Start over). Parents settings: email box. Adding another child asks for the email once (until one is saved).
- Clearer microphone wording with plain explanations in brackets.

## Dec 19 (email signup, stricter)
- The app now says thank you only when the server confirms the email was saved; otherwise it shows a clear error. Removed the hidden anti-spam box from the page.

## Dec 19 (email signup fix)
- The hidden anti-spam box was called "website", which Chrome can autofill, so a real signup could be silently dropped. Renamed it so it is never autofilled.

## Dec 19 (stats page)
- Stats page now lists each parent email with its date (owner only), not just the count.

## Dec 18 (parent email, our own private list)
- Parent email signup now stores emails in our own private list instead of an outside email service. Write-only, only the owner can download it (stats page, CSV with unsubscribe links). Stores email + date + consent only. Anti-spam: hidden trap field, rate limits, same-site only. Unsubscribe page deletes the email. Privacy page updated. The "All set!" screen now fits one screen on short phones even with the email box.

## Dec 18 (app-level batch)
- Wording: episodes are now "games" on cards, menu, captions, reports, stats page, press page. (Spoken lines still say "show" until re-voiced.)
- End card: stronger follow ask ("Loved it? Follow Aara so you never miss a new game"), free colouring sheets button, "Play again with new surprises" button. Everything fits on one screen on TV, laptop and phone, no scrolling.
- End card: fits one screen at every size even with a game's results (compact result rows, same layout as the Pip branch). Two more "show" lines on setup and settings now say "game".
- Setup: after the last step there is now an "All set!" screen with one big "Play your first game" button, so families start a game right away (7 families had set up and never started).
- Setup: optional parent email box (hidden until MailerLite is connected, see STATS-SETUP.md). Email only, goes straight to MailerLite, which sends the confirmation and unsubscribe links. Skip any time. Privacy page updated.
- Stats: anonymous "setup to first game" counter (how many finished setup, how many then started a game, how fast). Shown on the stats page.
- Stats: time to first answer (seconds of watching until the first answer) and how many games ended with no answer, per game, on the stats page.


## Dec 17 (app bundle, with the Pip redo)
- Wording: episodes are now "games" on cards, menu, captions, reports, stats page, press page. (Spoken lines still say "show" until re-voiced.)
- End card: stronger follow ask ("Loved it? Follow Aara so you never miss a new game"), free colouring sheets button, "Play again with new surprises" button. Everything fits on one screen on TV, laptop and phone, no scrolling.
- Clues that gave the answer away fixed in every game: the circle, star and oval clues no longer say "round", "stars" or "egg", and the orange hint no longer says "orange". New clue and hint lines use the device voice until they are re-voiced.
- Stats: time to first answer (seconds of watching until the first answer) and how many games ended with no answer, per game, on the stats page.

## Dec 17 (Pip fixes, preview)
- Pip: Bunny removed from this game. Pip finds the feather in a drawn carrot patch and Aara hops with him.
- Pip: soft daytime sky (no night, no stars). "Getting dark" line changed to "hiding in the shade".
- Pip: feathers fly off at the sneeze and Pip shows without his tail (new tail-less pictures); tail comes back when all ten are counted.
- Pip: first wave now comes right after Aara's greeting (about 0:15 instead of 0:53). Shorter opening lines.
- Pip: Pip's wrong color guess is always one of the shown choices. High five card moved up so it no longer covers the subtitle.
- All games: soft sounds in every movement break (hop = boing, flap, wave twinkle, march drum, wind...). Freeze Dance: music while wiggling and spinning, silent on Freeze.
- New short voice clips in the locked Aara and Pip voices (no voice changed).

## Planned (not built yet)
- Answer time: kids get too little time to count feathers and do additions. Set a fair wait per task type and age band (longer for counting past 10 and for adding, shorter for colour taps), then tune with the stats scene data. On hold: episodes are being reworked first.

- New voices for the other episodes (Aara + remaining friends). Episode 1 done; the rest wait for clips.

## Dec 18 (Christmas Dinner v11, shorter)
- Aara Jungle: Christmas Dinner is about 17 seconds shorter. Fewer greeting pairs (Pip/Ziggy and the second wave are gone, Rusty still says hi), and no extra bites or "take your time" line while eating.

## Dec 17 (Christmas Dinner v10, Gemini review)
- Aara Jungle: subtitles at the bottom now sit on a dark pill (like the song lyrics); the Episode badge no longer overlaps the Taps-only tag. No more tap-the-presents: presents stay beside each friend to take home. Santa just steps side to side while dancing.

## Dec 17 (Christmas Dinner v4, Aara Jungle)
- New long rectangular table scene (art/jungle/scene3.webp): all friends sit in one row behind it, legs hidden. Food laid out on the table top.
- Fix round: Aara wears a Santa hat, food sits fully on the table top, friends eat one after another (about 30 s, calm lines like "the turkey is so juicy"), Santa carries the bag on his shoulder and the gifts come out of it.
- Round 2: Santa hats removed, food moved to the middle of the table, friends eat in a random order, slow walk-off at bye.
- New big-tummy Santa art. Santa carries a big red bag and pulls the gift boxes out one by one onto the table.

## Dec 17 (new series: Aara Jungle)
- **Christmas Dinner (v3, her notes)**: the show is now Aara Jungle: Christmas Dinner. Santa (new art, 3 poses, deep Ho ho ho voice) comes in after the dance and gives every friend a present; tap the presents once and balloons float up by themselves, everybody says Merry Christmas, balloons pop together. Whoever talks raises a hand, glows, and there is a pause so children can see them. All the Christmas food (turkey, veggies, fruit, cookies, pudding, hot cocoa) appears on the table at once and everybody sits and eats calmly. Santa hats, lights, snow and a tree. Only 2 taps (Hi, presents). Removed: Ziggy wiggle, Tap Jumbo, pass-it-on taps, eating sounds. Sing-along is now the Gemini call-and-response take (Jumbo sings a line, children echo), song words on screen.
- Jungle Party round 3 (her notes; Gemini video check added: High five card moved up, friends open their mouths when they bite): song words show on screen while the song plays; big "Tap the screen to say Hi!" style prompts on every tap; far fewer taps (hellos, sit and most passing happen by themselves; taps are Hi, go, first pass, Jumbo, balloons); every friend gets food and drink, passes it around the table and eats together; Ziggy's wiggle replaced by a silly pizza hat that slides off while he spins; 48 soft-color balloons float up from the table and pop on tap; last page fits one screen with Try today at home on top.
- New show for ages 2-3: **Aara Jungle Party** (Episode 9). Tap-only party with all seven friends, about 4 minutes, no questions. Luna is the host at the park gate.
- Theme song (first 32 s of the final take) plays while the friends walk in on their names; Aara walks in on "Aara Jungle is here for you".
- Hellos, a bench to sit on, then four foods are passed around by tapping (pizza, veggies, ice cream, fruit and juice). Food is drawn, then eaten and gone. Replays shuffle the food order and Aara's lines.
- Ziggy's wiggle, Jumbo's giggle (tap Jumbo to make him laugh again), clap-clap-clap, Tukku's music and a dance to the 16 s song, then goodbyes with balloons left floating.
- New voices (locked Qwen3-TTS): Aara, Luna, Pip, Bunny, Ziggy, Jumbo, Tukku, Rusty. 49 clips in `audio/jungle/`. End-of-show high-five uses Aara's new voice.
- Script v2 after a Gemini review: Pip greets Ziggy (not Jumbo), shorter replies, two extra "Wave hello!" taps, "please" and "thank you" in veggies and fruit, Rusty asks for the carrot, juice cups tilt for a sip, "Tap Jumbo!" cue, taps sprinkle stars during the song, last food says "One more treat! Pass it on!", "Tap the balloons!" ending, nudge after 5 s and auto-continue after 12 s. 12 new voice clips. The dance now uses the 32 s sing-along from Gemini (the clear sung second half of her favourite take, `audio/jungle/sing.mp3`) instead of the 16 s clip.
- Smooth mouth movement in Jungle: the mouth opens and closes with each voice clip's loudness (`tools/mouth_env.py` makes `audio/jungle/mouth.json`; the player follows the clip's own clock). Recipe in project files aara-qa/lip-sync-recipe.md for all new games.
- New player `js/jungle.js` (episode files with `"kind":"jungle"`), robot check `tester/jungle-qa.js`. sw v79.

## Dec 16 (menu order)
- Printables page: child name now prints top-left in a calligraphy font (Dancing Script, self-hosted, OFL) on every character page.
- Home menu: Share with a friend, Follow Aara and a new Free printables link now sit at the top; How to watch and For parents next; Add to Home Screen, For teachers, About and Privacy moved to the bottom. sw v78.

## Dec 16 (free printables)
- New page /printables.html: free colouring sheets (12-page PDF: Number Town friends One to Ten, count-and-draw (Seven to Eleven: Ambulance Driver Eight, Delivery Boy Eleven), then one big tall page each for Pip, Aara girl, Aara boy, Bunny, Ziggy, Jumbo, Luna, Rusty, Tukku and Aara girl+boy together, each with a small coloured picture in the corner to copy; every page also downloads on its own). Name box at the top puts a child's first name on any character and prints it; it stays in the browser, nothing is sent or saved.

## Dec 14 (Pip clean-up)
- Pip's Lost Feathers: Pip now bumps the tree as he comes in, says sorry to the tree, then introduces himself.
- Claps are real: Aara and Pip clap (with a clap sound) once for each counted number.
- Statue game fixed: when Aara says freeze, both friends hold perfectly still and stay quiet; Spin ends the statue and both spin together; only then does Pip talk. The second freeze round and the "still frozen" line are gone.
- Colors: pink is now a light bubblegum pink, and red and pink never appear together in one question.
- "What number comes next" now starts at 5 or higher (no more 3 to 4).
- End of show: removed the doubled high-five prompt (Aara asks once, with the tap hand).

## Dec 14 (later)
- Pip voices: added the missing replay-level and high-five clips (602 Aara, 145 Pip).
- New voices for Pip's Lost Feathers (episode 1): Aara and Pip re-recorded (folders audio/*-v2). Other episodes keep the old voices until their new clips are made.
- Home: skill tags on the featured show (Counting, Adding, Shapes...) and a filter row so parents can list shows by skill.

## Dec 14
- Stats: now records the scene where a child stops and minutes actually watched (pauses excluded). Dashboard shows average minutes, and a scene-by-scene "Where they stopped" table.
- Stats fix: "stopped halfway" used to count every page close, refresh or tab switch (including our own tests) and show errors as stops. Now split into: End pressed, closed/refreshed, show error. Older numbers are unreliable.
- Stats page remembers the token on this device, auto-loads, Refresh and Log out buttons.

## Dec 13
- Profiles: "Who's watching?" for several children, each with own name, age and stars.
- Anonymous stats (country/region, age range, plays, finishes, high-fives, repeat devices). Opt-out in Privacy.
- `?s=` source links, press page, teacher interest form, episode numbers on cards, "For Parents" end card with QR.
- Tukku: Max removed; magnet lesson (stick / no-stick quiz); name signs on buildings.
- Rusty: fixed "undefined" text. Collected items now sit on a shelf at the bottom.

## Dec 12-13
- Pip fixes from video review: tree bump, squirrel drawn, gate order, feather back on head.
- "grown-ups" changed to "Parents".
- Replay variety: letter pictures, dance music (3 versions).
- "Let's dance, everybody!" intro. Ziggy colour line fixed.
- Tukku transforms into race car or tow truck on screen. Rusty clues are drawn (prints, mud, treehouse, raccoon).
- Closing the laptop lid pauses; Continue / Start again on return.

## Dec 15 (Number Town new voices)
- Number Town: Park Day now uses the new locked voices: Aara (sweet-b), Pip, and three shared voices for the number characters (kid for 1, 2, 3 with tiny pitch shifts; warm woman for Mom Seven, Doctor Nine, Nurse Ten; gentle man for Uncles Four and Five, Dad Thirteen, Eight, Eleven).
- New clips in audio/nt<N>-v2, plus new lines added to audio/aara-*-v2 and audio/pip-v2. Old clips stay as fallback for other episodes.

## Dec 15 (Number Town fixes, her feedback)
- Fixed: the app stopped waiting for any sound after 15 seconds, so the 33 second Number Town song kept playing under the intro. Clips now wait for their real length (and are stopped if they time out).
- Number Town: song plays once (start and sing-along), line-by-line sing-along removed.
- "friend" (no name set) is now a recorded clip, no pause.
- Walk: uncles on the outside (4 and 5 at the ends), two sentences on safe walking, Pip checks the road.
- Park only: clock building removed, swing set added. One and Three sit on swings, Two trips: red scrape on Two, then a star band-aid on the same spot after Nurse Ten.
- Doctor Nine's lines rewritten. Each friend holds an ice pop. Pip is introduced as the gold star keeper. Counting "clap" now really claps on screen.
- Kid number voices no longer pitched down.
- Number Town relabelled ages 3-4 (story-led, basic questions; her decision Dec 15).
- Number Town: fixed 3 s dead air in One's clip, trimmed leading silence on all new clips, reworded the 'find Eight' question.
- Number Town: the Find-Eight question is now a riddle (siren, snowman shape, white hat) and no longer gives away the answer.
- Number Town: removed the clap scene; after Two's fall Aara says why we look around before we run; Aara explains the ambulance; Nurse Ten says the hospital is nothing to fear; kids thank Eleven and Uncle Four says thanking is polite; parents' shout-out and subscribe line at the end.
- Number Town: removed the count-to-ten-with-clap star scene (restored the helpers' clap); Two runs back to his friends after the clinic; Pip no longer names the three kids right before the count question; Aara's parents shout-out and subscribe line kept at the end.
- Number Town: the number kids now introduce themselves (One, Two and Three say their own name and age) instead of repeating Aara.
- Number Town clinic scene: Two now sits between Doctor Nine and Nurse Ten, Nurse Ten walks in after the right answer (so the answer isn't shown early), the star band-aid appears on the red scrape, calm background instead of the traffic light, shorter caption lines.
- Number Town clinic: Two's red scrape now shows at the clinic before the star band-aid covers it.
- Number Town walk: a road with a zebra crossing and sidewalk is now drawn when Aara talks about stopping at the road, and it goes away at the park.
- Printables name box: shows "up to 12 letters" and a live 0/12 counter so names fit when printed (PR 26).

- Dec 17 (Christmas Dinner): goodbye is now one chorus, all friends say "Merry Christmas!" together, then Aara says "Have fun, friends! See you soon!".
- Dec 17 (Christmas Dinner v5): dinner, dance and Santa now use the ChatGPT picnic picture (friends sit on a checked blanket with food, some eating). The talking friend glows and bounces, all eight bounce for the dances. At goodbye the picture fades to the empty table and Aara stays for the high five. Sw v86.
- Dec 17 (Christmas Dinner v6): "Sit on the blanket" line, hot cocoa is "hot", presents land beside each friend, Merry Christmas song lyrics (from the song's own subtitles) shown to sing along, hi five stays on the picnic picture.
- Dec 17 (Christmas Dinner v7): after dinner the picnic picture fades to an "after eating" one (empty hands, empty plates). Song lyrics re-timed to the real singing. Sw v87.
- Dec 17 (Christmas Dinner v8): after-eating picture has leftovers and empty cups; Santa dances and sings along to the Merry Christmas song, then waves and walks away. Robot: no problems on all 5 paths.
- Dec 17 (Christmas Dinner v9): first sing-along lyrics re-timed to the real singing (Luna, Tukku, Rusty line no longer shows early); Santa dances in the middle gap away from the friends and leaves downward after the song.

## Dec 17 (printables stats)
- Printables page now counts visits, downloads and prints per sheet (anonymous totals, no device code, no name; respects the stats-off setting). New /api/pstat; /stats.html has a Printables section. Privacy text updated. sw v79.
