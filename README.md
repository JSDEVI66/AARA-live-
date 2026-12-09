# Aara Live

A TV-first learning episode for ages 4–5. Aara, a glowing child guide, and a sidekick friend (Mayil the peacock in episode 1) ask short questions; the child answers out loud or taps big pictures. Every line is pre-written: no AI talks to the child. Cast from a phone to the TV.

## Run it
- Live: GitHub Pages link in the repo's About box.
- Local: `python3 -m http.server` in this folder, then open http://localhost:8000 (the episode is fetched, so opening the file directly won't work).

## Folders
| Path | What |
|---|---|
| `index.html` | Screens: setup, consent, home, stage, summary |
| `css/app.css` | Look and layout |
| `js/core.js` | Settings (localStorage `aara.v1`), helpers |
| `js/art.js` | **Placeholder** SVG art for Aara, Mayil, props |
| `js/speech.js` | **Placeholder** voice (browser TTS) and speech recognition (on-device first, Google online only with parent consent, taps always) |
| `js/variants.js` | New number, colour, shape and letter every replay |
| `js/app.js` | Episode player, movement breaks, dance beat, parent summary |
| `content/episodes/*.json` | Episode scripts as branching nodes (right, wrong, silence, reveal) |
| `audio/` | Where recorded voices and music will go |
| `sw.js`, `manifest.webmanifest` | Installable app (PWA), works offline |

## Writing an episode
Copy `content/episodes/ep01-mayils-lost-feathers.json`. Each node has `steps`: `["a", line]` Aara, `["m", line]` sidekick, `["move", big, small, seconds, line]`, `["ask", {...}]`, `["count", 10]`, `["dance", seconds]`, `["get", n]`. Tokens: `{name}` and per-run tokens like `{num}`, `{col}`, `{shape}`, `{Let}` (see `js/variants.js`).

## Rules
No generative AI talking to children. No voice is recorded or stored. No brand names or film songs. Ages 4–5: short lines, movement every minute, nobody gets stuck.
