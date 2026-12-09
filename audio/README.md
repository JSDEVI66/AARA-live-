# Audio (placeholder for now)

The prototype speaks with the phone's built-in text-to-speech. Real recordings go here, one file per line.

- `aara-girl/`, `aara-boy/`: Aara's lines, one voice per version. Same file names in both folders.
- `mayil/`: Mayil's lines.
- `music/`: original music only (no film songs).

Naming: `<episode>-<node>-<n>.mp3`, for example `ep01-hello-1.mp3`. Lines that change per run (numbers, colours, shapes, letters) are recorded once per option, for example `ep01-colour-right-blue.mp3`.
Format: MP3, mono, 44.1 kHz, about -16 LUFS. Record on a phone in a quiet room, clean in Audacity (free).
The player still needs a small change to play these files instead of TTS once the first recordings exist.
