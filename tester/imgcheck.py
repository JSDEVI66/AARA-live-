#!/usr/bin/env python3
"""Picture facts per screenshot. stdin: JSON list of image paths. stdout: {img:{lum,dark,flat}}.
lum = average brightness 0-255, dark = share of very dark pixels, flat = how empty (low variety)."""
import json,sys
from PIL import Image
import numpy as np
out={}
for f in json.load(sys.stdin):
  try:
    a=np.asarray(Image.open(f).convert('L').resize((160,90)),dtype=np.float32)
    out[f]={'lum':round(float(a.mean()),1),'dark':round(float((a<45).mean()),2),'flat':round(float(a.std()),1)}
  except Exception:pass
print(json.dumps(out))
