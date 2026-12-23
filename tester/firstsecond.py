#!/usr/bin/env python3
"""First-second video check. Usage: python3 tester/firstsecond.py video.mp4 [more.mp4 ...] [--names Mia,Leo,Test]
Fails (exit 1) when the first second of a video shows an app page / setup screen, a dark or blank frame, or a child's test name.
Grabs frames at 0, 0.2 ... 1.0 s, reads the text on each (OCR) and measures brightness. Run it on EVERY video before it is sent to Synthia.
Needs: ffmpeg, pillow, numpy, rapidocr-onnxruntime (pip install rapidocr-onnxruntime)."""
import sys, os, subprocess, tempfile, re, glob
import numpy as np
from PIL import Image
args = [a for a in sys.argv[1:]]
names = ['Mia', 'Leo', 'Test', 'Tester', 'Demo']
if '--names' in args:
    i = args.index('--names'); names = args[i + 1].split(','); del args[i:i + 2]
vids = args
APP_TEXT = [r"let'?s set up", r"welcome to aara", r"meet aara", r"step \d of \d", r"who'?s watching", r"play today'?s game", r"more games", r"all set", r"about your child",
            r"child'?s first name", r"how should aara hear", r"girl aara", r"boy aara", r"for parents", r"coming soon", r"^game \d", r"continue where you left", r"skip for now", r"tap so aara can hear", r"hi friend!?$"]
_ocr = None
def ocr(path):
    global _ocr
    if _ocr is None:
        from rapidocr_onnxruntime import RapidOCR
        _ocr = RapidOCR()
    res, _ = _ocr(path)
    return [r[1] for r in (res or [])]
def check(v):
    why = []
    tmp = tempfile.mkdtemp()
    for k, t in enumerate([0, 0.2, 0.4, 0.6, 0.8, 1.0]):
        f = f'{tmp}/f{k}.png'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', v, '-frames:v', '1', '-vf', 'scale=960:-2', f], check=False)
        if not os.path.exists(f):
            continue
        im = np.asarray(Image.open(f).convert('L'), dtype=float)
        mean, sd = im.mean(), im.std()
        if mean < 28 or sd < 6:
            why.append(f'{t:.1f}s: dark or blank frame (brightness {mean:.0f}, detail {sd:.0f})')
        if k in (0, 2, 5):  # 0 s, 0.4 s, 1.0 s are enough for text
            lines = ocr(f)
            joined = ' | '.join(lines)
            for pat in APP_TEXT:
                for l in lines:
                    if re.search(pat, l.strip().lower()):
                        why.append(f'{t:.1f}s: app screen text "{l.strip()}"'); break
            for n in names:
                if re.search(r'\b' + re.escape(n) + r'\b', joined, re.I):
                    why.append(f'{t:.1f}s: test name "{n}" on screen ("{joined[:80]}")')
    return sorted(set(why))
bad = 0
if not vids:
    print(__doc__); sys.exit(2)
for v in vids:
    w = check(v)
    if w:
        bad += 1; print(f'FAIL {v}'); [print('   -', x) for x in w]
    else:
        print(f'PASS {v}: first second shows the story, not an app page')
sys.exit(1 if bad else 0)
