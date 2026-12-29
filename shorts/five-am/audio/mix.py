# Original score + quiet effects for "5 AM". 120 BPM, C major lift at 14.25 s. No voice.
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000; D=25.0; N=int(SR*D); rng=np.random.default_rng(5)
mus=np.zeros((N,2)); fx=np.zeros((N,2))
def f(x,c,k='low',o=2): return sosfilt(butter(o,np.array(c)/(SR/2),k,output='sos'),x,axis=0)
def put(b,x,t,g=1,p=0):
    i=int(t*SR); x=x[:max(0,N-i)]; b[i:i+len(x),0]+=x*g*np.cos((p+1)*np.pi/4)*1.41; b[i:i+len(x),1]+=x*g*np.sin((p+1)*np.pi/4)*1.41
T=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def env(n,a,r): e=np.ones(n);A=int(a*SR);R=int(r*SR);e[:A]=np.linspace(0,1,A);e[-R:]*=np.linspace(1,0,R)**1.5;return e
def saw(m,d,c): 
    t=T(d);x=sum(2*((hz(m)*(1+q)*t+rng.random())%1)-1 for q in(-.006,-.002,.003,.007))/4;return f(x,c)*env(len(t),.05,min(.4,d/2))
def pluck(m,d=.9): t=T(d);return (np.sin(2*np.pi*hz(m)*t)+.35*np.sin(4*np.pi*hz(m)*t)*np.exp(-t*9)+.15*np.sin(8*np.pi*hz(m)*t)*np.exp(-t*20))*np.exp(-t*5)*env(len(t),.003,.1)
def kick(): t=T(.4);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*9)
def clap(): t=T(.25);x=f(rng.standard_normal(len(t)),[900,5500],'band');return x*(np.exp(-t*22)+.5*np.exp(-((t-.012)*300)**2))
def hat(): t=T(.07);return f(rng.standard_normal(len(t)),7500,'high')*np.exp(-t*70)
LIFT=14.25
# night: soft low pad + music-box, minor
for i,(ch,t0) in enumerate([((45,57,60,64),0),((41,53,57,60),4),((45,57,60,64),7.5),((40,52,56,59),10.5)]):
    d=[4.2,3.7,3.1,3.8][i]
    for m in ch: put(mus,saw(m,d,700),t0,.10,(m%3-1)*.5)
for i,m in enumerate([76,72,69,72,76,79,76,72,77,72,69,65,77,76,72]): put(mus,pluck(m),.0+i*.5,.10,(-1)**i*.35)
for i in range(6): put(mus,pluck([69,72,76,75,72,69][i]),7.5+i*.5,.12,.2)
# build: pulse rising into the foot landing
for i in range(15):
    t0=10.5+i*.25; put(mus,saw(40 if i<8 else 43,.24,300+i*110),t0,.13+.008*i)
    if i%2==0: put(mus,kick(),t0,.22+.018*i)
for i in range(12): put(mus,hat(),12.5+i*.125,.03+.006*i,.3)
t=T(1.7); put(mus,f(rng.standard_normal(len(t)),[400,3500],'band')*(t/1.7)**3,LIFT-1.7,.10)
# lift: C G Am F, 2 s each
prog=[(48,(60,64,67,72)),(43,(59,62,67,74)),(45,(60,64,69,72)),(41,(60,65,69,72)),(43,(59,62,67,71))]
mel=[79,None,76,79,84,None,83,79, 81,None,79,74,79,None,74,71, 76,None,79,81,84,None,81,79, 81,79,77,76,77,None,79,81, 83,None,86,83,79,None,83,86]
for b in range(5):
    t0=LIFT+b*2; r,ch=prog[b]; d=2.0 if b<4 else 1.3
    for m in ch: put(mus,saw(m,d+.15,2300),t0,.075,((m*7)%5-2)*.3)
    for i in range(int(d/.25)): 
        put(mus,saw(r-12+(12 if i%4==3 else 0),.23,520),t0+i*.25,.26)
        put(mus,pluck(ch[i%4]+12,.5),t0+i*.25,.055,(-1)**i*.5); put(mus,hat(),t0+i*.25+.125,.055,.3)
    for i in range(int(d/.5)):
        put(mus,kick(),t0+i*.5,.5)
        if i%2: put(mus,clap(),t0+i*.5,.20)
    for i in range(int(d/.25)):
        m=mel[b*8+i]; 
        if m: put(mus,pluck(m,.8),t0+i*.25,.17,.1)
for m in(36,48,60,64,67,72,76): put(mus,saw(m,1.45,2600),23.55,.085,((m*7)%5-2)*.3)
for i,m in enumerate((72,76,79,84)): put(mus,pluck(m,1.4),23.55+i*.07,.16)
put(mus,kick(),23.55,.5)
# ---- effects (kept low)
def whoosh(d=.55,c=900): t=T(d);return f(rng.standard_normal(len(t)),[180,c],'band')*np.sin(np.pi*t/d)**2.2
def beep(): t=T(.09);return np.sin(2*np.pi*1480*t)*env(len(t),.006,.03)+.3*np.sin(2*np.pi*2220*t)*env(len(t),.006,.03)
t0=1.0
while t0<5.5:
    for i in range(3): put(fx,beep(),t0+i*.13,.11 if t0<2 else .065,.3)
    t0+=.75
for i in range(2): t=T(.03);put(fx,f(rng.standard_normal(len(t)),3000,'high')*np.exp(-t*200),i*.5,.12)
for a,g in((3.1,.30),(7.45,.22),(8.3,.16),(8.8,.16),(9.3,.16),(11.05,.18),(13.95,.26),(16.1,.26),(20.4,.24),(21.45,.15),(21.7,.15),(23.1,.15)): put(fx,whoosh(),a,g)
t=T(1.3);put(fx,np.sin(2*np.pi*(95*t+3*np.sin(2*np.pi*3*t)))*env(len(t),.4,.6),3.2,.12)      # Later rises
t=T(.05);put(fx,(np.sin(2*np.pi*700*t)+f(rng.standard_normal(len(t)),2500))*np.exp(-t*90),5.53,.3)   # snooze
for a in(8,8.5,9,9.5): t=T(.22);put(fx,np.sin(2*np.pi*(85*t+4*(1-np.exp(-t*40))))*np.exp(-t*18)+.35*f(rng.standard_normal(len(t)),1600)*np.exp(-t*45),a,.34)
for i,m in enumerate((79,84)): put(fx,pluck(m,.5),11.15+i*.11,.17)                              # message
t=T(1.3);put(fx,f(rng.standard_normal(len(t)),[250,1500],'band')*(t/1.3)**1.5*env(len(t),.2,.25)*(1+.4*np.sin(2*np.pi*17*t)),12.4,.26) # flame
t=T(.6);put(fx,np.sin(2*np.pi*(46*t+7*(1-np.exp(-t*22))))*np.exp(-t*7)+.25*f(rng.standard_normal(len(t)),900)*np.exp(-t*25),LIFT,.55)  # foot
t=T(.8);put(fx,np.sin(2*np.pi*(300*t+520*t*t))*env(len(t),.05,.2)*(.7+.3*np.sin(2*np.pi*18*t)),15.12,.08)
t=T(.09);put(fx,np.sin(2*np.pi*(500*t+3500*t*t))*np.exp(-t*35),15.92,.3)                        # pop
k=int(np.ceil(16.2*3))
while k/3<20.4: t=T(.08);put(fx,f(rng.standard_normal(len(t)),[140,900],'band')*np.exp(-t*50),k/3,.62,(-1)**k*.25);k+=1
for a in np.arange(20.95,22.5,.1): t=T(.02);put(fx,np.sin(2*np.pi*1900*t)*np.exp(-t*250),a,.07)
for i,m in enumerate((84,88,91,96)): put(fx,pluck(m,.9),22.55+i*.05,.08,(-1)**i*.4)
# room
ir=rng.standard_normal((int(SR*1.5),2))*np.exp(-np.arange(int(SR*1.5))/SR*4.2)[:,None];ir=f(ir,4200);ir/=np.sqrt((ir**2).sum(0))
wet=lambda x,g:x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1)
mus=wet(f(mus,30,'high'),.28); fx=wet(fx,.16)
out=mus*.9+fx*.62; e=np.ones(N);n=int(.35*SR);e[-n:]=np.linspace(1,0,n)**1.5;out*=e[:,None];out=np.tanh(out*1.1)
sf.write('raw.wav',out*.9/np.abs(out).max(),SR); r=lambda x,a,b:20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)
for a,b in((1,2),(3,5),(8,10),(12,14),(14.2,15),(16.5,20),(21,23)): print(a,b,'music',round(r(mus*.9,a,b),1),'fx',round(r(fx*.62,a,b),1))
