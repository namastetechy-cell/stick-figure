import sys,json,soundfile as sf,numpy as np
from faster_whisper import WhisperModel
a,_=sf.read(sys.argv[1]);m=WhisperModel(sys.argv[3] if len(sys.argv)>3 else "small.en",compute_type="int8",cpu_threads=4)
s,_=m.transcribe(a.astype(np.float32),word_timestamps=True)
out=[]
for x in s:
    w=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for q in x.words];out+=w
    print(f"[{x.start:.2f}-{x.end:.2f}]"," ".join(f"{a}@{b}" for a,b,c in w))
json.dump(out,open(sys.argv[2],"w"))
