import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000; D=36.2; N=int(SR*D); rng=np.random.default_rng(8)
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
# Original score, soft effects and ducking for "8 habits". 120 BPM on a .5 s beat.
from scipy.signal import resample_poly
def groove(t0,t1,prog,lvl,mel=None,drums=1,bar=2.0):
    b=0
    while t0+b*bar<t1-.05:
        r,ch=prog[b%len(prog)];s=t0+b*bar;d=min(bar,t1-s)
        for m in ch: put(mus,saw(m,max(.3,d+.1),1700),s,.06*lvl,((m*7)%5-2)*.3)
        for i in range(int(d/.25+.01)):
            put(mus,saw(r-12+(12 if i%4==3 else 0),.23,480),s+i*.25,.22*lvl); put(mus,pluck(ch[(i*3)%len(ch)]+12,.5),s+i*.25,.06*lvl,(-1)**i*.5)
            if drums: put(mus,hat(),s+i*.25+.125,.045*lvl,.3)
        for i in range(int(d/.5+.01)):
            if drums: put(mus,kick(),s+i*.5,.42*lvl)
            if drums and i%2: put(mus,clap(),s+i*.5,.15*lvl)
        if mel:
            for i in range(int(d/.25+.01)):
                m=mel[(b*8+i)%len(mel)]
                if m: put(mus,pluck(m,.8),s+i*.25,.11*lvl,.1)
        b+=1
Am,F,C,G=(45,(57,60,64,69)),(41,(57,60,65,69)),(48,(60,64,67,72)),(43,(59,62,67,71))
groove(0,1.8,[C],.8); 
for i,m in enumerate((72,69,64,57)): put(mus,pluck(m,.8),1.85+i*.16,.13)
groove(2.6,5.98,[Am,F],.55,drums=0); groove(6.0,9.7,[Am,F],.7,[None,76,None,72,None,None,69,None,None,72,None,74,76,None,None,None])
groove(10.12,12.74,[C,G],1.0,[79,None,76,79,84,None,83,79,81,None,79,None])
for a,ch in((12.74,(45,57,60,64)),(15.3,(41,53,57,60))):
    for m in ch: put(mus,saw(m,2.8,620),a,.085,(m%3-1)*.5)
for i,m in enumerate([76,72,69,None,72,None,69,64,65,None,60,57]): 
    if m: put(mus,pluck(m,1.1),12.9+i*.42,.10,(-1)**i*.3)
for i in range(19):
    a=18.2+i*.25; put(mus,saw(45 if i<10 else 43,.24,320+i*90),a,.13)
    if i%2==0: put(mus,kick(),a,.26)
groove(23.0,30.0,[C,G,Am,F],1.0,[79,None,76,79,84,None,83,79, 83,None,79,74,79,None,74,71, 76,None,79,81,84,None,81,79, 81,79,77,76,77,None,79,81])
for m in(45,57,64): put(mus,saw(m,3.6,520),30.1,.08,(m%3-1)*.5)
for i in range(12): put(mus,pluck((69,76,72,81)[i%4],.6),30.4+i*.25,.05+.003*i,(-1)**i*.4)
groove(33.4,35.4,[C],1.05,[84,None,88,None,91,None,88,91])
for m in(36,48,60,64,67,72): put(mus,saw(m,.8,2400),35.4,.09,((m*7)%5-2)*.3)
put(mus,kick(),35.4,.5)
# ---- effects
def whoosh(d=.55,c=850): t=T(d);return f(rng.standard_normal(len(t)),[180,c],'band')*np.sin(np.pi*t/d)**2.2
def thud(k=1): t=T(.4);return np.sin(2*np.pi*(52*t+6*(1-np.exp(-t*25))))*np.exp(-t*10)+.3*f(rng.standard_normal(len(t)),1100)*np.exp(-t*30)
def pop(a=480): t=T(.09);return np.sin(2*np.pi*(a*t+3300*t*t))*np.exp(-t*35)
def click(): t=T(.05);return (np.sin(2*np.pi*650*t)+f(rng.standard_normal(len(t)),2500))*np.exp(-t*90)
def chime(a,g=.09): [put(fx,pluck(m,.9),a+i*.05,g,(-1)**i*.4) for i,m in enumerate((84,88,91,96))]
for a in(3.3,5.8,9.55,17.95,20.72,22.85,25.3,29.95,33.95): put(fx,whoosh(),a,.2)
put(fx,click(),.62,.4); t=T(1.2);put(fx,np.sin(2*np.pi*(70*t+45*t*t))*env(len(t),.2,.1),.65,.16)
t=T(.75);put(fx,np.sin(2*np.pi*(190*t-95*t*t))*env(len(t),.02,.3),1.8,.24);put(fx,thud(),1.85,.45)
for a in(2.35,7.3,8.0,8.9,8.98,9.06,9.12,9.18,9.24,9.3,20.9): put(fx,pop(420+rng.integers(0,160)),a,.2,rng.uniform(-.5,.5))
for i in range(8): put(fx,thud(),3.95+i*.05,.14)
put(fx,thud(),10.06,.6);chime(10.2);
for i in range(5): put(fx,pop(520+i*50),10.8+i*.14,.13,-.4+i*.2)
for i in range(6): put(fx,click(),14.75+i*.30,.10,-i*.12)          # tiptoe
for i in range(12): put(fx,click(),16.3+i*.11,.07,-.2-.05*i)        # little feet
t=T(.5);put(fx,np.sin(2*np.pi*(240*t+90*t*t+2*np.sin(2*np.pi*13*t)))*env(len(t),.1,.2),17.35,.06);put(fx,thud(),17.72,.5)
for i in range(4): put(fx,thud(),19.5+i*.13,.4)
for a in(21.08,21.3): t=T(.2);put(fx,f(rng.standard_normal(len(t)),[900,3800],'band')*env(len(t),.03,.1),a,.16)
t=T(.7);put(fx,f(rng.standard_normal(len(t)),[1200,6000],'band')*(.5+.5*np.sign(np.sin(2*np.pi*38*t)))*env(len(t),.05,.4),21.75,.15);chime(21.95,.07)
k=69
while k/3<25.3: t=T(.08);put(fx,f(rng.standard_normal(len(t)),[140,900],'band')*np.exp(-t*50),k/3,.55,(-1)**k*.25);k+=1
for i in range(8): put(fx,pop(440+i*55),26.3+i*.32,.15,-.5+i*.14);put(fx,pluck((72,74,76,79,81,84,86,88)[i],.6),26.5+i*.32,.07)
t=T(1.35);put(fx,np.sin(2*np.pi*(300*t+120*t*t))*env(len(t),.4,.3),30.35,.04);put(fx,click(),31.7,.5);put(fx,thud(),31.72,.5);chime(31.8,.08)
a=32.05
while a<36: put(fx,click(),a,.06);a+=max(.08,.24-(a-32)*.12)
t=T(1.6);put(fx,np.sin(2*np.pi*(60*t+35*t*t))*env(len(t),.6,.4),32.1,.12);chime(33.45,.11);put(fx,pop(),34.97,.2)
# ---- mix
ir=rng.standard_normal((int(SR*1.3),2))*np.exp(-np.arange(int(SR*1.3))/SR*4.6)[:,None];ir=f(ir,4200);ir/=np.sqrt((ir**2).sum(0))
wet=lambda x,g:x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1)
mus=wet(f(mus,30,'high'),.25);fx=wet(fx,.14)
v,sr=sf.read('vo.wav');v=v if v.ndim==1 else v.mean(1);v=resample_poly(v,SR//sr,1)[:N];v=np.pad(v,(0,N-len(v)));v=f(v,75,'high');v=v+.25*f(v,[2500,6000],'band')
rms=lambda x:np.sqrt((x**2).mean())
act=np.abs(v)>.02;v*=.16/rms(v[act])
e=sosfilt(butter(1,3.0/(SR/2),output='sos'),(np.abs(v)>.03).astype(float));duck=(1-.52*np.clip(e*1.7,0,1))[:,None]
mus*=.075/rms(mus);fx*=.62*.075/.12
out=mus*duck+fx*1.1+v[:,None];z=np.ones(N);n=int(.4*SR);z[-n:]=np.linspace(1,0,n)**1.5
sf.write('raw.wav',np.clip(out*z[:,None]*.7,-1,1),SR);db=lambda x:round(20*np.log10(rms(x)+1e-9),1)
for a,b in((.5,1.7),(4,5.6),(7,9),(10.2,12.4),(13,17.7),(23.2,25),(26,29.7),(30.4,33.2),(34,35.8)):
    q=slice(int(a*SR),int(b*SR));print(a,b,'voice',db(v[q]),'music',db((mus*duck)[q]),'fx',db(fx[q]*1.1))
