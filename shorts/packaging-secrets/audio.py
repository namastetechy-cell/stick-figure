"""Original score + synthesized SFX, mixed under the narration -> assets/mix.wav (48 kHz stereo, 47 s)."""
import numpy as np, soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;DUR=47;N=SR*DUR;rng=np.random.default_rng(3)
def flt(x,f,k,o=2):return sosfilt(butter(o,np.array(f)/(SR/2),k,output='sos'),x)
def T(d):return np.arange(int(d*SR))/SR
sfx=np.zeros((N,2));mus=np.zeros((N,2))
def put(b,x,t,g=1,pan=0):
    i=int(t*SR);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.2;b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.2
def thump(f=90,d=.28):t=T(d);return np.sin(2*np.pi*(f*t+f*.05*(1-np.exp(-t*30))))*np.exp(-t*16)+.35*flt(rng.normal(size=len(t)),1400,'low')*np.exp(-t*45)
def card(d=.12):t=T(d);return flt(rng.normal(size=len(t)),[500,3800],'band')*np.exp(-t*38)*.9+np.sin(2*np.pi*170*t)*np.exp(-t*35)*.6
def whoosh(d=.4,a=400,b=3000):
    t=T(d);n=rng.normal(size=len(t));e=np.sin(np.pi*t/d)**2;k=t/d;return (flt(n,[a,a*3],'band')*(1-k)+flt(n,[b/2,b],'band')*k)*e*.8
def pop(f=420):t=T(.12);return np.sin(2*np.pi*np.cumsum(f*(1+2.2*t/.12))/SR)*np.exp(-t*28)
def scrib(d=.3):t=T(d);return flt(rng.normal(size=len(t)),[1800,6000],'band')*(.5+.5*np.sin(2*np.pi*22*t))*np.sin(np.pi*t/d)*.35
def crinkle(d=.35):
    t=T(d);x=np.zeros(len(t))
    for _ in range(38):i=rng.integers(0,len(t)-600);x[i:i+500]+=rng.normal(size=500)*np.exp(-np.arange(500)/70)*rng.uniform(.2,1)
    return flt(x,2500,'high')*.5
def steps(a,b,g=.16):
    for k in np.arange(a,b,.13):put(sfx,card(.06),k,g)
def boing(f=200):t=T(.35);return np.sin(2*np.pi*(f*t+8*np.sin(2*np.pi*9*t)*np.exp(-t*8)/9))*np.exp(-t*9)*.5
P=put
P(sfx,pop(500),.47,.5);P(sfx,pop(620),.56,.4)
P(sfx,scrib(.25),1.15,1.2);P(sfx,whoosh(.45),1.4,.4);P(sfx,thump(110),1.95,.6)
for i,t in enumerate([1.55,1.75,1.95,2.1,2.3,2.5]):P(sfx,crinkle() if i==5 else (card() if i in(0,3) else thump(130+20*i,.18)),t,.5,-.7+.28*i)
P(sfx,pop(380),3.78,.6,-.3)
for t in(4.0,4.62,5.2):P(sfx,scrib(),t,.8)
P(sfx,whoosh(.35),3.6,.25);P(sfx,whoosh(.35),4.42,.25);P(sfx,whoosh(.35),5.05,.25);P(sfx,crinkle(),5.1,.5,.3)
P(sfx,card(.2),7.35,.7)
for i,t in enumerate([7.95,8.2,8.45,8.7,8.95,9.2]):P(sfx,pop(360+50*i),t,.35);P(sfx,thump(100,.2),t+.6,.4)
for i in range(4):P(sfx,card(),9.93+i*.05,.55)
steps(9.85,10.45);P(sfx,whoosh(.7,300,2000),10.05,.35);P(sfx,thump(70,.4),11.07,1);P(sfx,card(.2),11.07,.7)
P(sfx,thump(95),11.6,.8);P(sfx,whoosh(.5,300,2500),11.72,.6)
P(sfx,thump(75,.4),12.45,.9);P(sfx,card(.2),12.45,.6);P(sfx,card(),13.95,.6);P(sfx,whoosh(.4),14.42,.4);P(sfx,scrib(.4),14.85,.8)
P(sfx,thump(100,.25),16.24,.7);P(sfx,scrib(.4),16.55,.8);P(sfx,card(.15),17.0,.8);P(sfx,card(),17.4,.5);P(sfx,whoosh(.4),17.75,.35)
for i in range(8):P(sfx,pop(420+45*i),18.1+i*.04,.22)
P(sfx,scrib(.4),18.15,.6);P(sfx,whoosh(.5,300,1800),19.45,.3);P(sfx,boing(),19.9,.5);P(sfx,whoosh(.35),21.02,.3)
P(sfx,card(.18),22.2,.9,-.5);P(sfx,card(.18),22.9,.9,.5);P(sfx,whoosh(.35),23.6,.3);steps(23.9,24.65)
P(sfx,whoosh(.5,300,1500),24.8,.4);P(sfx,thump(80,.35),25.3,.9);P(sfx,card(.25),25.3,.8)
t=T(1.05);P(sfx,flt(rng.normal(size=len(t)),[120,900],'band')*np.sin(np.pi*t/1.05)*(.7+.3*np.sin(2*np.pi*11*t)),27.5,.6);steps(26.4,28.5,.13)
for i in range(14):P(sfx,card(.09),28.98+i*.055,.45,.4*(-1)**i)
for i in range(3):
    a=30.42+i*.36
    for k in(.05,.16,.32):P(sfx,card(.09),a+k,.5,[-.5,.5,0][i])
    P(sfx,thump(115,.2),a+.42,.6,[-.5,.5,0][i])
P(sfx,thump(120,.2),31.45,.4);P(sfx,pop(300),31.98,.7)
P(sfx,thump(85),33.1,.8);P(sfx,whoosh(.35),33.92,.45)
for i in range(4):P(sfx,pop(400+70*i),34.07+i*.12,.4)
for i in range(6):P(sfx,card(.13),35.05+i*.06,.6,rng.uniform(-.6,.6))
P(sfx,thump(80,.35),35.2,.8);P(sfx,thump(100,.2),35.9,.5,-.5)
for i in range(14):P(sfx,thump(95+9*i,.15),35.95+i*.075,.35,.4)
P(sfx,whoosh(.4),37.2,.35)
for i in range(4):P(sfx,pop(520+60*i),38.35+i*.1,.35)
t=T(1);P(sfx,sum(np.sin(2*np.pi*f*t)*np.exp(-t*5) for f in(1318,1760,2217))*.1,42.9,1)
for a in(44.2,44.4,44.6):P(sfx,crinkle(.12),a,.8);P(sfx,card(.05),a,.4)
P(sfx,card(.2),45.2,.8);P(sfx,thump(90),45.2,.6);P(sfx,crinkle(.4),45.75,1,.5);P(sfx,thump(110,.2),45.75,.5,.5);P(sfx,crinkle(.2),46.1,.5,.5)
# score: pizzicato + cardboard percussion, 104 bpm, C minor-ish swing shuffle -> brighter in the pizza world
beat=60/104;mid=lambda m:440*2**((m-69)/12)
def pluck(m,d=.45,b=3000):t=T(d);f=mid(m);return flt(sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(7+4*k))/k for k in(1,2,3,4)),b,'low')*np.minimum(1,t/.003)
def bass(m,d=.4):t=T(d);return np.sin(2*np.pi*mid(m)*t+.6*np.sin(2*np.pi*mid(m)*t))*np.exp(-t*6)*np.minimum(1,t/.006)
ch1=[(48,[60,63,67]),(53,[60,65,68]),(55,[59,62,67]),(48,[60,63,67])];ch2=[(48,[60,64,67]),(57,[60,64,69]),(53,[60,65,69]),(55,[59,62,67])]
mel=[7,None,5,4,None,2,4,None];b=0
start=1.95
while start+b*4*beat<DUR-1.2:
    t0=start+b*4*beat;C=(ch1 if t0<11.6 else ch2)[b%4]
    if not(19.2<t0<20.6):
        for k in range(4):
            u=t0+k*beat
            if u>46.2:break
            P(mus,bass(C[0]-12 if k%2==0 else C[0]-5),u,.5)
            for n in C[1]:P(mus,pluck(n),u+beat*.62,.11,.25)
            P(mus,pluck(C[1][(k*2+b)%3]+12),u,.17,-.3)
            if k%2:P(mus,card(.07),u,.16,.15)
            P(mus,flt(rng.normal(size=1800),6000,'high')*np.exp(-np.arange(1800)/300),u+beat*.62,.05,.3)
    b+=1
for n in(48,60,64,67,72):P(mus,pluck(n,1.4),46.15,.22)
v,s=sf.read('voice/voice.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v=flt(v,75,'high');v=v/np.abs(v).max()*.8
v+=.12*flt(v,[2500,6000],'band')
e=np.convolve(np.abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.clip(e/.06,0,1)
m=v[:,None]*.95+mus/np.abs(mus).max()*.26*duck[:,None]+sfx/np.abs(sfx).max()*.42*(1-.25*np.clip(e/.06,0,1))[:,None]
fade=np.ones(N);fade[-SR//2:]=np.linspace(1,0,SR//2);m*=fade[:,None];m=np.tanh(m*2.5)*.89
sf.write('assets/mix.wav',m,SR);print('peak',abs(m).max())
