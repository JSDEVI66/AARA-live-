# Aara robot tester

Plays every show in a real (headless) browser with a fast clock, on 4 paths: everything right, everything wrong, child says nothing, and repeat play.
Writes a plain report with a picture for each problem.

Run (from the repo root):

    node tester/qa.js tester-out ep01          # one show
    node tester/qa.js tester-out ep01,ep08     # several
    node tester/qa.js tester-out all           # every show

Open `tester-out/index.html`. Needs Node and Playwright (already on the build machine).

What it checks: art overlapping (characters, drawings, the collected-items tray), things off screen, "undefined"/empty text,
lines that name something that was not drawn, drawings left on screen, steps skipped, transforms that did not show, stuck shows,
console and loading errors, and lines with no recorded voice clip (device voice used).
"Toddler view" marks each 10 seconds exciting or boring by rules. It is a guess, not real children.

Her corrections: CORRECTIONS.md (the list the robot checks every run).  Video check: `python3 tester/video.py file.mp4 [--short]`.  Dead-air scan: `tester/silence.py audio-folder`.

Files: `qa.js` (runner + report), `inpage.js` (recorder inside the page), `stubs.js` (fake voice so the clock can fast-forward).
Nothing here is loaded by the app. The "said but not drawn" list is `DRAWN` at the top of `qa.js`: add a word and the drawing that proves it.

Sound: the test plays every audio file for its real length (read with ffprobe), so it flags **music playing over speech** and two voice clips overlapping. Music made with code (beats, bells) is not covered yet.

## Video mode, verdict, quick runs (Dec 17)
- `QA_VIDEO=1 node tester/qa.js out ep02` records every path as a real-time video (play 1 + replay, wrong-answers route) with a soundtrack mixed from the clips that played (device-voice lines stay silent; code-made music is not captured). Takes about the length of the show per path. Output: `<path>.mp4` per run.
- `QA_QUICK=1` runs only paths a + b. With no episode named, only games whose files changed vs origin/main run (everything if js/css/index changed).
- `verdict.txt`: one line per game, YES/NO + top findings.
- New free checks: dark/empty pictures, silent stretch over 4 s, cut-off clips, loud/quiet clips, answered question still on screen.
- Video mode stubs requestFullscreen (otherwise headless recording crops to 800x600).

## Click-everything pass (clicks.js)
`node tester/clicks.js [repoRoot]` (env `ONLY=ep03` for one game). Run it on every app PR. It clicks the home tiles, series pages and filters, the What's new preview,
the Parents fold, every menu item, Who's watching and Settings, then starts every game from its series page and does Pause -> Keep playing and Pause -> End game
with real clicks (so a button hidden under another layer fails). Exit code 1 on any FAIL. Added Dec 19 after the Pause/End bug (#pausecard had no z-index, #board sat on top).

## Dec 22 additions
- `clicks.js`: click-everything pass (see above). `pausetest.js <repo>`: Pause, Continue, End game, tab away and back (Continue / Start again) with REAL clicks at four moments (speech, question, song, move) in every game, in real time (about 40 min; PAR=3; ONLY=ep03; PH=speech,question). Fails when a button is covered by another layer.
- Why the older robot missed the Pause bug: qa.js presses buttons by code (el.click()), which ignores layers. A child uses a finger, so the new tests use real mouse clicks, which fail if something sits on top.
- `links.js <repo>`: checks every link on every page (internal files exist, external ones listed and flagged if old or private), clicks every button, checks the end screen.
- `email.js <repo>`: the email box on the All set screen, in Parents settings and on adding another child (fake server).
- `firstsecond.py video.mp4`: first-second video check (app page, dark frame, test name). qa.js video mode now trims the app screens off the start.
- Known flake in pausetest.js: Game 8 [song] "game keeps going after Continue (try 1)" fails because the Number Town dance is ONE long step and the progress counter only ticks at step starts. A direct check (pause during the dance, Continue) showed music running and the picture moving again, so it is a test artefact, not an app bug.
- Dec 22 evening (Pip app preview feedback): `pausestress.js <repo>` = 60 random rapid Pause/Continue presses (single, double-click, tab away) per game, then Pause/Continue/End must still work. qa.js: a device-voice line is now BAD (was "check"); new check "OLD voice clip played in a new-voice game" (V2EPS in js/voices.js); new check "Empty standing base" (padA/padB visible with nobody on it, seen on the Pip patch/squirrel/shape/cross scenes).
- Blurry-picture check (type "blur"): every visible stage picture whose on-screen width is over 1.3x its real width (camera zoom included, measured at 1280x720; over 2x = bad). Natural width is read from the file header (webp/png). Question-says-its-answer ("giveaway", prompt itself names the answer and is not an options list) is now BAD.

## Dec 22-23 additions
- `home110.js [repo]`: home page checks at phone 360/390, laptop, 1080p: card words, ages, Settings button visible and clickable, no sidebar Settings, card voice On/Off, keyboard/TV remote arrows + Enter/Escape/Backspace, phone menu, Reports parent gate, no sideways scroll.
- `mouth.js [repo]` (ONLY=ep01 DUR=120): mouth moves (pose changes) on every spoken line over 1.5 s; no art/home picture visible inside a running game (SELFTEST=1 plants one).
- `ziggytaps.js [repo]` (MODE=wrong|right|none): Ziggy story questions answered wrong / right / not at all; story must go on, show the kind line, and reach the end.
- pausetest/pausestress count Ziggy's video playing as progress; clicks.js and pausetest treat ep10 as a story.

## Dec 23 layout checks
- qa.js now reports: Picture on a host (board/overlay pictures drawn in front of Aara or the friend), Answer card covers a character, Characters overlap, Floats above base, Picture cut by an edge, Changed prop went back. Window size: `QA_VP=390x844 node tester/qa.js out ep02` (also 360x740, 1024x768, 1920x1080); `QA_QUICK=1` = two routes.
- turnphone.js tests the "Turn your phone sideways" screen (real window resizes).
- Balloon strings: use /mnt/project-files/aara-qa/frame-checks/check2.py on keyframe logs (the app draws no strings, so the robot cannot see them).
