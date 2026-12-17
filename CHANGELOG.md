# Aara Live change log

Newest first. Every change gets a line here.

## Planned (not built yet)
- Answer time: kids get too little time to count feathers and do additions. Set a fair wait per task type and age band (longer for counting past 10 and for adding, shorter for colour taps), then tune with the stats scene data. On hold: episodes are being reworked first.

- New voices for the other episodes (Aara + remaining friends). Episode 1 done; the rest wait for clips.

## Dec 14 (later)
- New voices for Pip's Lost Feathers (episode 1): Aara and Pip re-recorded (folders audio/*-v2). Other episodes keep the old voices until their new clips are made.
- Home: skill tags on the featured show (Counting, Adding, Shapes...) and a filter row so parents can list shows by skill.

## Dec 17
- Tester: video recording of every path, one-line YES/NO verdict, quick/changed-only runs, picture and sound checks (dark scenes, silence, cut-off and loud clips).

## Dec 15
- Robot tester: her corrections list is now permanent (tester/CORRECTIONS.md). New automatic checks: dead air in clips, wording rules, red+pink, action cues shown, Pip bump/sorry order, song cut short; video check script. Reports end with a "her listen" tick-list.
- Robot tester: now flags music playing over speech (uses real clip lengths), statue/clap checks, missing voice clips, girl/boy and age options.

## Dec 14
- Robot tester (tester/ folder, not part of the app): plays a show on 4 paths and reports overlapping art, off-screen things, broken text, said-but-not-drawn, leftover drawings, skipped steps, failed transforms, stuck shows, missing voice clips, plus a guessed "toddler view" of exciting and boring moments. See tester/README.md.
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
