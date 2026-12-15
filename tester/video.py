#!/usr/bin/env python3
"""Checks a Short or video file against her video rules. Usage: video.py file.mp4 [--short]
Checks: has sound the whole way (no silent stretch over 1.5 s), Shorts under 60 s, picture and sound lengths match.
She still checks by eye: it starts straight on the first scene (no app screen first), end card, nothing cut mid-song."""
import subprocess,re,sys,json
f=sys.argv[1];short='--short' in sys.argv
j=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration:stream=codec_type,duration','-of','json',f],capture_output=True,text=True).stdout)
dur=float(j['format']['duration']);st={s['codec_type']:float(s.get('duration',dur)) for s in j['streams']}
bad=[]
if 'audio' not in st:bad.append('No audio track at all')
else:
  if abs(st['audio']-st.get('video',dur))>0.5:bad.append(f"Sound length {st['audio']:.1f}s differs from picture {st.get('video',dur):.1f}s")
  r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-50dB:d=1.5','-f','null','-'],capture_output=True,text=True).stderr
  for s,l in zip(re.findall(r'silence_start: ([\d.]+)',r),re.findall(r'silence_duration: ([\d.]+)',r)):bad.append(f'Silent stretch at {float(s):.1f}s for {float(l):.1f}s')
if short and dur>=60:bad.append(f'Short is {dur:.1f}s, must be under 60s including the end card')
print(f'{f}: {dur:.1f}s')
for b in bad:print(' PROBLEM:',b)
print(' OK' if not bad else f' {len(bad)} problem(s)')
