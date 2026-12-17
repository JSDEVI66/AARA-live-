#!/usr/bin/env python3
"""Builds the soundtrack of a test video from the audio files the app played, at the moments it played them.
Input: JSON file {root, vstart_ms, total_ms, items:[{src,t,end}]} (t,end = absolute ms). Output: wav path (argv 2)."""
import json,sys,subprocess,os,numpy as np,wave,hashlib
j=json.load(open(sys.argv[1]));SR=24000;root=j['root'];n=int((j['total_ms']/1000+2)*SR);mix=np.zeros(n,dtype=np.float32);cache={}
for it in j['items']:
  rel=it['src'].split('?')[0].replace('http://127.0.0.1','');rel=rel[rel.find('/',8):] if rel.startswith('http') else rel;rel=rel.lstrip('/')
  f=os.path.join(root,rel)
  if f not in cache:
    try:cache[f]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,dtype=np.float32)
    except Exception:cache[f]=np.zeros(0,dtype=np.float32)
  a=cache[f];s=int((it['t']-j['vstart_ms'])/1000*SR);L=int(min(len(a),max(0,(it['end']-it['t'])/1000*SR)))
  if s<0:a=a[-s:];L=max(0,L+s);s=0
  e=min(n,s+L)
  if e>s:mix[s:e]+=a[:e-s]
mix=np.clip(mix,-1,1);w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
