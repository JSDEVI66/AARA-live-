"""Mouth schedule for voice clips (free, no AI). Usage: python3 tools/mouth_env.py audio/jungle   (any folder of <friend>/<hash>.mp3)
Writes <folder>/mouth.json: {"friend/hash": [[ms, open(1)/closed(0)], ...]} = when the mouth opens and closes, from the clip's loudness.
Rules (same as video-method/mouth-sync.md): 20 ms loudness, smoothed; open above 35% of the clip's loud level; each state held at least 90 ms; a 60 ms hold-open tail so it does not flicker."""
import sys, os, json, subprocess, numpy as np
root = sys.argv[1]; out = {}
for k in sorted(os.listdir(root)):
    d = os.path.join(root, k)
    if not os.path.isdir(d): continue
    for f in sorted(os.listdir(d)):
        if not f.endswith('.mp3'): continue
        raw = subprocess.run(['ffmpeg','-loglevel','error','-i',os.path.join(d,f),'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout
        x = np.frombuffer(raw, dtype=np.int16).astype(float)
        n = 320; m = len(x)//n
        if m < 3: continue
        e = np.sqrt((x[:m*n].reshape(m, n)**2).mean(1))
        e = np.convolve(e, np.ones(3)/3, mode='same')
        hi = np.percentile(e, 90) or 1
        th = hi*.35
        st = (e > th).astype(int)
        # hold each state at least 90 ms (5 steps of 20 ms), fill short gaps
        i = 0; runs = []
        while i < m:
            j = i
            while j < m and st[j] == st[i]: j += 1
            runs.append([st[i], i, j]); i = j
        for r in runs:
            if r[2]-r[1] < 5 and 0 < runs.index(r) < len(runs)-1: r[0] = 1 - r[0]
        sched = []; last = -1
        for s, a, b in runs:
            if s != last: sched.append([a*20, int(s)]); last = s
        out[f'{k}/{f[:-4]}'] = sched
json.dump(out, open(os.path.join(root, 'mouth.json'), 'w'), separators=(',', ':'))
print(len(out), 'clips', os.path.getsize(os.path.join(root, 'mouth.json'))//1024, 'KB')
