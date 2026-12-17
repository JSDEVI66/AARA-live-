# Synthia's corrections: checked on every new episode build
Master text: /mnt/project-files/aara-qa/HER-CORRECTIONS.md (re-read before each run, add new ones there AND here).
`[auto]` = the robot checks it every run. `[listen]` = the robot can't judge it, so it appears as a tick-list in every report for her.
New rule? Add a line below. Wording rules: `TEXTRULES` in qa.js. Other checks: `analyse()` in qa.js.

## Automated (robot checks every run)
- [auto] 1 Everything said is drawn (list DRAWN in qa.js; add words per new episode)
- [auto] 2 Props disappear after use; collected items never over characters (tray overlap + leftover checks)
- [auto] 3 No "undefined", empty or {placeholder} text
- [auto] 4 Transformations show on screen; episode number on the show card
- [auto] 5 Every action cue (clap, march, wave, drive) is demonstrated on screen
- [auto] 6 Word is "clap", never "claps"; clap step makes clap sounds
- [auto] 7 Pip bumps the tree, says sorry, then introduces himself (in that order)
- [auto] 8 Statue: nobody talks while frozen; no "unfreeze" line
- [auto] 9 Red and pink never in the same question; "what comes next" starts at 5 or more
- [auto] 11 Music never over speech; song plays to its end (not cut)
- [auto] 12 No dead air at the start of a clip (over 1 s) or a long gap inside; "friend" and names are recorded clips (no device voice)
- [auto] 19 A line must not be only "say it or tap it" with nothing to say
- [auto] 27 A question must not give away its answer (answer word spoken in the 3 lines before it, or in the question itself)
- [auto] 21 Wording: "Parents" not "grown-ups"; no "Winnipeg" or "twins"; US English
- [auto] 22 No sound-effect words (wee, hmm, ooh) in lines
- [auto] All paths incl. replay: no device-voice lines, no overlaps, nothing off screen, no stuck or skipped steps, no console errors
- [auto] 24 Videos: tester/video.py checks sound runs the whole way (no silent stretch), picture and sound lengths match
- [auto] 25 Shorts under 60 s (tester/video.py file --short)

## Her listen / look checklist (shown in every report)
- [listen] Clapping, marching and spinning look like real claps and moves (item 5, 6)
- [listen] Buildings have name signs; one clear story goal, no extra characters (2, 3)
- [listen] Words and songs vary on replay (4)
- [listen] Kid voices (1, 2, 3) sound young, not old; adults sound like adults; each voice matches its character (13)
- [listen] Nothing cut off at the end of a clip; the song sounds nice and the beat matches the dance
- [listen] No pause before the child's name; pacing doesn't feel delayed (12)
- [listen] Number Town walking: uncles Four and Five at the ends, kids in the middle, 2 safe-walking sentences (14)
- [listen] Park only, no building with a clock; One and Three swing, Two runs and trips (15)
- [listen] Two's red scrape and Nurse Ten's star band-aid on the same spot; Doctor Nine says concrete things (16)
- [listen] Each friend holds an ice pop; Pip has a clear role and his own voice, and speaks several times (17)
- [listen] Every number is introduced before it shows up (Thirteen as Dad); no unexplained characters (18)
- [listen] Questions are real puzzles, not giveaways: a clue, then the child finds the answer; the answer is told only after (27)
- [listen] Questions make sense to a child: what to say is told ("Can you find Eight?") (19)
- [listen] Sing-along is the Number Town song only (20)
- [listen] Pip is a boy; Aara has no gendered words; Aara's name sample is "Ahrah" (21, 22)
- [listen] Videos: start straight on the first scene (no app screen), end card present, nothing cut mid-song, no glitch at the end high-five (10, 23, 24)
- [listen] Before upload: she reviews at 1.5x speed. Nothing merges or uploads without her OK (26)
