# Aara Live

TV-first learning episodes for ages 3–7. Aara, a glowing child guide, and an animal friend ask short questions; the child answers out loud or taps big pictures. Every line is pre-written: no AI talks to the child. Cast from a phone to the TV.

## Run it
- Live: https://jsdevi66.github.io/AARA-live-/
- Local: `python3 -m http.server` in this folder, then open http://localhost:8000 (the episode is fetched, so opening the file directly won't work).

## Folders
| Path | What |
|---|---|
| `index.html` | Screens: setup, consent, home, stage, summary |
| `css/app.css` | Look and layout |
| `js/core.js` | Settings (localStorage `aara.v1`), helpers |
| `js/art.js` | Fallback SVG Aara and props |
| `js/friend-art.js`, `art/friends/` | **Final** animal-friend art, 9 poses each; friends listed in `FART` use it, others keep the SVG |
| `js/aara-art.js`, `art/aara/` | **Final** Aara art, girl and boy: 9 poses each (neutral, talk, blink, wave, think, explain, cheer, dance, happy), picked from what happens on stage |
| `js/sidekicks.js` | **Placeholder** art for the friends (Pip, Bunny, Ziggy, Jumbo), their items and the collected-items meter |
| `js/speech.js` | **Placeholder** voice (browser TTS) and speech recognition (on-device first, Google online only with parent consent, taps always) |
| `js/variants.js` | New number, colour, shape and letter every replay |
| `js/app.js` | Episode player, movement breaks, dance beat, parent summary |
| `content/episodes/*.json` | Episode scripts as branching nodes (right, wrong, silence, reveal) |
| `audio/` | Where recorded voices and music will go |
| `sw.js`, `manifest.webmanifest` | Installable app (PWA), works offline |

## Writing an episode
Copy `content/episodes/ep01-pips-lost-feathers.json`. Each node has `steps`: `["a", line]` Aara, `["m", line]` sidekick, `["move", big, small, seconds, line]`, `["ask", {...}]`, `["count", 10, "Clap"]`, `["count2", 20]` (by twos), `["dance", seconds]`, `["get", n]`. Tokens: `{name}` and per-run tokens like `{num}`, `{col}`, `{shape}`, `{Let}` (see `js/variants.js`).

## Rules
No generative AI talking to children. No voice is recorded or stored. No brand names or film songs. Ages 4–5: short lines, movement every minute, nobody gets stuck.

## Episodes by age

| Age | Episode | Friend | Skills |
|---|---|---|---|
| 3–4 | `ep02-bunnys-lost-carrots.json` | Bunny the rabbit | Count to 5, 4 colors, 3 shapes, naming pictures, 2 choices, longer wait |
| 4–5 | `ep01-pips-lost-feathers.json` | Pip the peacock | Count to 10, colors, shapes, letter names and sounds |
| 5–6 | `ep03-ziggys-banana-hunt.json` | Ziggy the monkey | Count to 15, number after, 8 shapes, letter names and sounds |
| 5–6 | `ep05-lunas-lost-stars.json` | Luna the unicorn | Count to 12, colors, shapes, number after, letter names and sounds |
| 2–3 | `ep09-aara-jungle-party.json` | Luna and all friends | Sharing, clapping, dancing, taps only (uses `js/jungle.js`) |
| 6–7 | `ep04-jumbos-balloon-party.json` | Jumbo the elephant | Adding, color mixing, sides of shapes, first letters, counting by twos to 20 |

Each episode's `level` sets the difficulty (`nums`, `choices`, `cols`, `shapes`, `goal`, `wait` in ms). Question kinds (`kind` on a node): `count5`, `colour`, `shape`, `letterid`, `letter`, `pic`, `after`, `add`, `mix`, `sides`, `first`.
