#!/usr/bin/env python3
"""Per-clip sound facts. stdin: JSON list of file paths. stdout: JSON {file:{dur,cut,db,lead}}.
cut = true when the clip ends while still loud (cut off). db = loudness in dBFS. lead = seconds of silence at start."""
import json,sys,subprocess,numpy as np
out={};SR=16000
for f in json.load(sys.stdin):
  try:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,dtype=np.float32)
    if len(a)<SR*0.1:out[f]={'dur':len(a)/SR,'cut':False,'db':-99,'lead':0};continue
    pk=float(np.max(np.abs(a)))+1e-9;rms=float(np.sqrt(np.mean(a**2))+1e-9)
    tail=a[-int(SR*0.03):];cut=bool(np.sqrt(np.mean(tail**2))>0.25*rms and np.max(np.abs(tail))>0.12*pk)
    fr=np.abs(a)>0.02*pk;lead=float(np.argmax(fr)/SR) if fr.any() else 0
    out[f]={'dur':round(len(a)/SR,2),'cut':cut,'db':round(20*np.log10(rms),1),'lead':round(lead,2)}
  except Exception as e:out[f]={'dur':0,'cut':False,'db':-99,'lead':0}
print(json.dumps(out))
