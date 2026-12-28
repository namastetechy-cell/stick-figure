import json
w=json.load(open('voice/words.json'));out=[];cur=[]
f=lambda t:"%02d:%02d:%02d,%03d"%(t//3600,t//60%60,t%60,round(t%1*1000)%1000)
def flush():
    global cur
    if cur:out.append((cur[0][1],cur[-1][2]," ".join(x[0] for x in cur).replace(" -","-")));cur=[]
for i,x in enumerate(w):
    cur.append(x);n=w[i+1] if i+1<len(w) else None
    if n is None or x[0][-1] in '.?!' or (x[0][-1]==',' and len(cur)>4) or (len(" ".join(c[0] for c in cur))>38 and not n[0].startswith('-')):flush()
i=1
while i<len(out):  # no orphan words
    a,b,t=out[i]
    if len(t.split())<=2 and out[i-1][2][-1] not in '.?!' and a-out[i-1][1]<.4:out[i-1]=(out[i-1][0],b,out[i-1][2]+' '+t);out.pop(i)
    else:i+=1
print(len(out));print(*[o[2] for o in out],sep=" | ")
open('../../output/packaging-secrets.srt','w').write("\n".join(f"{i+1}\n{f(a)} --> {f(max(b,a+.5))}\n{s}\n" for i,(a,b,s) in enumerate(out)))
