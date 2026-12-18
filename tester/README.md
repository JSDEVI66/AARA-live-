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

## Reliable recording (Dec 18)
Recording is real time (~10 min per route) so a restart used to lose everything. Now each route is saved as its own mp4 plus `job-<name>.json` the moment it ends; re-running the same command skips finished routes.
Run it detached so it survives the shell: `setsid nohup env QA_VIDEO=1 node tester/qa.js out ep0N > out/rec.log 2>&1 &` and watch `out/rec.log` for "Route done". `QA_PAR=4` runs 4 routes at once (4 cores).
