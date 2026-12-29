import sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M,voice,speed,out,script=sys.argv[1:6]
lines=[l for l in open(script).read().split("## Voice-over")[1].splitlines() if l.strip()]
# silence after each line (s): beats for the hush and the snap back
gaps=[.22,.16,.14,.22,.14,.2,.16,2.0]
k=Kokoro(f"{M}/kokoro-v1.0.onnx",f"{M}/voices-v1.0.bin")
parts=[np.zeros(int(24000*.15),np.float32)]
for l,g in zip(lines,gaps):
    a,sr=k.create(l,voice=voice,speed=float(speed),lang="en-us")
    i=np.where(abs(a)>.01)[0]; a=a[max(0,i[0]-400):i[-1]+1500]
    parts+=[a.astype(np.float32),np.zeros(int(sr*g),np.float32)]
a=np.concatenate(parts); sf.write(out,a,sr); print(len(a)/sr)
