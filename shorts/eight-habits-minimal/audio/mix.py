# "8 habits", quiet version: voice plus soft room sounds. No music.
import json, re
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR=48000;D=json.loads(open('../caps.js').read().split('const SYNC=')[1].split(';')[0])[-1][1];N=int(SR*D);rng=np.random.default_rng(3);fx=np.zeros((N,2))
def f(x,c,k='low',o=2): return sosfilt(butter(o,np.array(c)/(SR/2),k,output='sos'),x,axis=0)
SY=json.loads(open('../caps.js').read().split('const SYNC=')[1].split(';')[0]);from scipy.interpolate import PchipInterpolator
real=PchipInterpolator([a[0] for a in SY],[a[1] for a in SY])   # scene time -> real time, as in film.js
def put(x,t,g=1,p=0,raw=0):
    if not raw: t=float(real(min(t,41.9)))
    i=int(t*SR);x=x[:max(0,N-i)];fx[i:i+len(x),0]+=x*g*np.cos((p+1)*np.pi/4)*1.41;fx[i:i+len(x),1]+=x*g*np.sin((p+1)*np.pi/4)*1.41
T=lambda d:np.arange(int(d*SR))/SR
nz=lambda t:rng.standard_normal(len(t))
def env(n,a,r): e=np.ones(n);A=int(a*SR);R=int(r*SR);e[:A]=np.linspace(0,1,A);e[-R:]*=np.linspace(1,0,R)**1.5;return e
def tick(a=900): t=T(.06);return (np.sin(2*np.pi*a*t)*.6+f(nz(t),2600)*.8)*np.exp(-t*85)
def thud(): t=T(.35);return np.sin(2*np.pi*(62*t+5*(1-np.exp(-t*25))))*np.exp(-t*12)+.35*f(nz(t),900)*np.exp(-t*32)
def step(): t=T(.1);return f(nz(t),[180,1300],'band')*np.exp(-t*45)
def paper(d=.45): t=T(d);return f(nz(t),[1100,5200],'band')*env(len(t),.05,d*.7)*(.6+.4*np.sin(2*np.pi*11*t))
def pop(a=360): t=T(.1);return np.sin(2*np.pi*(a*t+1700*t*t))*np.exp(-t*34)*env(len(t),.004,.03)
def ding(h,d=1.4): t=T(d);return (np.sin(2*np.pi*h*t)+.25*np.sin(2*np.pi*2.76*h*t)*np.exp(-t*7))*np.exp(-t*4)*env(len(t),.004,.2)
def creak(d=.8): t=T(d);return f(np.sign(np.sin(2*np.pi*np.cumsum(34+16*np.sin(2*np.pi*1.1*t))/SR))*.6+nz(t)*.2,[320,1500],'band')*env(len(t),.2,.4)
def air(d=1.4): t=T(d);return f(nz(t),[150,650],'band')*np.sin(np.pi*t/d)**2.5
for a in(1.72,1.84,1.98): put(tick(1500),a,.16,.4)
put(tick(700),2.15,.4,.4)                                            # bulb goes out
for i,a in enumerate((8.4,10.1,10.25,10.45,10.55)): put(pop(330+i*35),a,.24,(0,-.3,.3,-.5,.5)[i])
put(creak(),11.75,.2,-.5);put(air(1.1),12.2,.18,-.4)
for i in range(4): put(step(),12.6+i*.32,.42,-.4)
for i in range(8): put(step(),13.2+i*.17,.16,-.2+i*.05)
put(paper(),15.0,.22,-.1)
for i in range(5): put(tick(1100),15.9+2.9*(i+1)/5.99,.09,-.1)
for i in range(6): put(step(),16.75+i*.29,.22-.02*i,-.3-.05*i)       # tiptoe away
for i in range(11): put(step(),18.6+i*.19,.13,-.3)
put(creak(.6),20.15,.15,-.5);put(thud(),20.88,.42,-.5)
put(paper(),22.3,.22,-.1);put(tick(900),24.95,.12,-.1);put(paper(.7),25.02,.34,-.1);put(ding(784),25.6,.07);put(step(),27.08,.2,-.4)
put(air(2.4),26.4,.12,.2)
PEN=[523,587,659,784,880,988,1175]
for i in range(7): a=30.5+i*.42;put(paper(.22),a-.45,.09,.3);put(pop(300+i*22),a,.12,.3);put(tick(620),a+1.3,.26,.3);put(ding(PEN[i],.9),a+1.32,.035,.3)
put(paper(.25),35.1,.1,.2);put(thud(),37.28,.38);put(tick(520),37.28,.4);put(ding(1047,1.8),37.32,.09)
a=37.5
while a<41.6: put(tick(760),a,.075,.1);a+=max(.17,.42-(a-37.5)*.16)
put(tick(700),37.8,.2,.1);[put(ding(h,1.9),38.85+i*.09,.06,(-1)**i*.3) for i,h in enumerate((784,988,1175))]
# a soft whoosh under every camera move
for a,x,d in re.findall(r'\[([\d.]+),(\d+),\d+,[\d.]+,([\d.]+)\]',open('../film.js').read().split('const SHOT=')[1].split('.map')[0]):
    d=float(d)
    if d: t=T(d+.28);put(f(nz(t),[170,800],'band')*np.sin(np.pi*np.clip(t/(d+.28),0,1))**2.4,float(real(float(a)))-d-.12,.34,0,1)
ir=rng.standard_normal((int(SR*.7),2))*np.exp(-np.arange(int(SR*.7))/SR*9)[:,None];ir=f(ir,3500);ir/=np.sqrt((ir**2).sum(0))
fx=f(fx+.18*np.stack([fftconvolve(fx[:,c],ir[:,c])[:N] for c in(0,1)],1),45,'high')
v,sr=sf.read('vo.wav');v=v if v.ndim==1 else v.mean(1);v=resample_poly(v,SR//sr,1)[:N];v=np.pad(v,(0,N-len(v)));v=f(v,75,'high');v=v+.2*f(v,[2500,6000],'band')
rms=lambda x:np.sqrt((x**2).mean());v*=.16/rms(v[np.abs(v)>.02])
fx*=.5;out=fx+v[:,None];z=np.ones(N);n=int(.4*SR);z[-n:]=np.linspace(1,0,n);out*=z[:,None]
pk=lambda x:round(20*np.log10(np.abs(x).max()+1e-9),1);print('peaks dBFS: voice',pk(v),' fx',pk(fx),' | fx at bulb/door/tear/gear/8th',[pk(fx[int(real(a)*SR):int((real(a)+.4)*SR)]) for a in(2.1,20.8,25,33,37.2)])
sf.write('raw.wav',np.clip(out*.5,-1,1),SR)
