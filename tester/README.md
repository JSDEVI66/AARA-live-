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
