# joins per-line narration with set pauses, writes voice.wav + words.json
import sys, json, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
d=sys.argv[1]; out=sys.argv[2]
gaps=[.4,1.1,.5,.4,1.1,.4,.45,.4,2.2]
sr=24000; parts=[np.zeros(int(.5*sr))]; t=.5; lines=[]
for i,g in enumerate(gaps,1):
    a,s=sf.read(f"{d}/l{i}.wav"); assert s==sr
    nz=np.where(abs(a)>.01)[0]; a=a[max(0,nz[0]-600):nz[-1]+1500]
    lines.append([round(t,2),round(t+len(a)/sr,2)]); parts+=[a,np.zeros(int(g*sr))]; t+=len(a)/sr+g
v=np.concatenate(parts); sf.write(f"{out}/voice.wav",v,sr)
m=WhisperModel("base.en",compute_type="int8")
segs,_=m.transcribe(np.interp(np.arange(0,len(v),1.5),np.arange(len(v)),v).astype(np.float32),word_timestamps=True)
w=[[x.word.strip(),round(float(x.start),2),round(float(x.end),2)] for s in segs for x in s.words]
json.dump({"dur":round(t,2),"lines":lines,"words":w},open(f"{out}/words.json","w"))
print(round(t,2),lines); print(" ".join(f"{a}@{b}" for a,b,c in w))
