"""Voiceover + very quiet warm bed + soft SFX -> assets/mix.wav (48 kHz stereo). Made for earphones:
no plucks, clicks or drums in the music, everything but the voice is low-passed and kept near the centre."""
import re,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;DUR=179.2;N=int(SR*DUR);rng=np.random.default_rng(3)
def flt(x,f,k,o=2):return sosfilt(butter(o,np.array(f)/(SR/2),k,output='sos'),x)
T=lambda d:np.arange(int(d*SR))/SR
src=open('src/main.js').read();W=np.array(json.loads('['+','.join(re.findall(r'\[[\d.]+,[\d.]+\]',re.search(r'const WARP=\[(.*?)\];',src).group(1).replace('[.','[0.').replace(',.',',0.')))+']'))
new=lambda o:float(np.interp(o,W[:,1],W[:,0]))
sfx=np.zeros((N,2));mus=np.zeros((N,2))
def put(b,x,t,g=1,pan=0):
    i=int(t*SR)
    if i>=N:return
    x=x[:N-i];pan*=.5;b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.41;b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.41
def soft(x,a=.006):n=int(a*SR);x=x.copy();x[:n]*=np.linspace(0,1,n);return x
def thump(f=85,d=.3):t=T(d);return soft(np.sin(2*np.pi*(f*t+f*.04*(1-np.exp(-t*30))))*np.exp(-t*15)+.18*flt(rng.normal(size=len(t)),700,'low')*np.exp(-t*40))
def card(d=.12):t=T(d);return soft(flt(rng.normal(size=len(t)),[300,1800],'band')*np.exp(-t*36)*.6+np.sin(2*np.pi*160*t)*np.exp(-t*32)*.6)
def whoosh(d=.45,a=250,b=1300):t=T(d);n=rng.normal(size=len(t));k=t/d;return (flt(n,[a,a*2.5],'band')*(1-k)+flt(n,[b/2,b],'band')*k)*np.sin(np.pi*k)**2*.6
def pop(f=330):t=T(.16);return soft(np.sin(2*np.pi*np.cumsum(f*(1+.9*t/.16))/SR)*np.exp(-t*24))*.8
def crinkle(d=.3):
    t=T(d);x=np.zeros(len(t))
    for _ in range(26):i=rng.integers(0,len(t)-700);x[i:i+600]+=rng.normal(size=600)*np.exp(-np.arange(600)/110)*rng.uniform(.2,1)
    return flt(x,[700,2600],'band')*.5
def bell(f=660,d=.9):t=T(d);return soft((np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*6),.01)*.4
def splash(d=.6):t=T(d);return flt(rng.normal(size=len(t)),[250,1900],'band')*np.exp(-t*6)*np.minimum(1,t/.02)
P=lambda x,t,g=1,p=0:put(sfx,x,t,g,p)
def steps(a,b,g=.12):
    for k in np.arange(a,b,.14):P(thump(140,.08),k,g)
O=lambda x,o,g=1,p=0:P(x,new(o),g,p)
# opening + pizza (old clock)
O(pop(),.5,.5);O(whoosh(),1.4,.4);O(thump(100),1.95,.6)
for i,t in enumerate([1.55,1.75,1.95,2.1,2.3,2.5]):O(thump(105+12*i,.2),t,.4,-.6+.24*i)
O(pop(),3.78,.5,-.3)
for t in(3.6,4.42,5.05):O(whoosh(.35),t,.22)
O(card(.2),7.35,.6)
for i,t in enumerate([7.95,8.2,8.45,8.7,8.95,9.2]):O(pop(280+35*i),t,.28);O(thump(95,.2),t+.6,.3)
O(card(),9.95,.6);O(whoosh(.7),10.05,.3);O(thump(65,.4),11.07,.9);O(thump(85),11.6,.7);O(whoosh(.5),11.72,.5)
O(thump(70,.4),12.45,.8);O(card(),13.95,.5);O(whoosh(),14.42,.35);O(thump(95),16.24,.5);O(card(.15),17.0,.6);O(whoosh(),17.75,.3)
O(whoosh(.5),19.45,.3);O(pop(260),19.95,.5);O(card(.18),22.2,.7,-.4);O(card(.18),22.9,.7,.4);O(whoosh(.5),24.8,.3);O(thump(75,.35),25.3,.8)
P(flt(rng.normal(size=SR),[90,420],'band')*np.sin(np.pi*T(1)),new(27.55),.5)
for i in range(14):O(card(.09),28.98+i*.055,.28)
for i in range(3):O(card(),30.5+i*.36,.45,[-.5,.5,0][i]);O(thump(105,.2),30.84+i*.36,.45,[-.5,.5,0][i])
O(pop(240),31.98,.6);O(thump(80),33.1,.6);O(whoosh(.35),33.92,.35)
for i in range(4):O(pop(300+45*i),34.07+i*.12,.3)
O(thump(75,.35),35.2,.7);O(thump(95,.2),35.9,.4,-.4)
for i in range(14):O(thump(88+7*i,.15),35.95+i*.075,.25,.3)
for i in range(4):O(pop(330+40*i),38.35+i*.1,.28)
O(bell(),42.9,.35);O(crinkle(.15),44.2,.4);O(crinkle(.15),44.5,.35)
# flaps between secrets
for c in(39.25,68.5,94.45,118.55,142.65,169.55):P(whoosh(.35),c-.38,.4);P(thump(70,.35),c-.08,.8);P(card(.18),c-.08,.6);P(whoosh(.45),c+.08,.35)
# 2 chips
P(thump(80),40.85,.7);P(crinkle(),40.85,.45);P(crinkle(.4),42.8,.7)
for i in range(3):P(pop(300+50*i),42.9+i*.06,.25)
P(whoosh(.3),43.75,.25);P(card(.18),46.6,.6,-.4);P(card(),48.2,.4,-.4);P(card(),48.4,.4,-.4)
for i in range(11):P(pop(260+22*i),51.6+i*.07,.2)
P(bell(520),52.25,.3)
for i in range(9):P(pop(210+8*i),53.95+i*.09,.2)
t=T(1.6);P(soft(np.sin(2*np.pi*np.cumsum(260-90*t/1.6)/SR)*np.sin(np.pi*t/1.6)),55.2,.18)
P(bell(587),57.8,.35);[P(card(.07),59.05+i*.15,.35) for i in range(6)]
t=T(4.6);P(flt(rng.normal(size=len(t)),[50,190],'band')*np.sin(np.pi*t/4.6)**.5,60.1,.7)
for a in np.arange(61,63.2,.42):P(thump(85,.18),a,.3);P(crinkle(.12),a+.05,.2)
P(thump(60,.45),64.12,.9);P(crinkle(.35),64.12,.6);P(whoosh(.5),64.3,.4);P(thump(90),65.55,.55);P(crinkle(),65.55,.4);P(crinkle(.25),67.55,.9);P(card(.08),67.6,.5)
# 3 can
P(thump(110,.25),68.95,.6);t=T(1.5);P(flt(rng.normal(size=len(t)),[120,500],'band')*(.5+.5*np.sin(2*np.pi*19*t))*(t/1.5)**2,70.5,.6)
P(whoosh(.7),72.75,.4);P(thump(100,.3),73.55,.7);P(whoosh(),75.9,.3);P(thump(120,.2),76.45,.5)
for i in range(3):P(pop(230+30*i),80.35+i*.1,.25)
t=T(.8);P(flt(rng.normal(size=len(t)),[120,500],'band')*(.5+.5*np.sin(2*np.pi*14*t))*np.sin(np.pi*t/.8),83.1,.6);P(card(.18),84.5,.5,.4)
t=T(2.6);P(soft(np.sin(2*np.pi*np.cumsum(90+70*(t/2.6)**2)/SR)*(t/2.6)*np.minimum(1,(2.6-t)/.05)),85.3,.3)
P(thump(50,.6),87.92,1.2);P(splash(.8),87.92,.75);P(thump(75,.35),89.0,.8);P(card(.18),89.35,.5,.4)
for i in range(4):P(pop(250+30*i),89.8+i*.1,.22)
P(thump(60,.4),92.3,.9);P(card(.18),92.5,.6,.4);P(card(.18),93.5,.6,.4)
# 4 juice
P(pop(),95.4,.4);P(whoosh(.35),96.9,.2);P(pop(380),97.5,.3);P(whoosh(.3),98.2,.25);P(thump(80),99.95,.7);P(whoosh(.3),101.1,.2);P(whoosh(.3),101.35,.2)
for i in range(16):P(card(.08),105.25+i*.07,.22,rng.uniform(-.6,0))
P(pop(260),107.55,.6);P(card(),107.55,.6);P(card(.18),108.1,.5)
t=T(.5);P(soft(np.sin(2*np.pi*np.cumsum(300-120*t/.5)/SR)*np.sin(np.pi*t/.5)),109.5,.22)
t=T(1.7);P(flt(rng.normal(size=len(t)),[350,1500],'band')*np.sin(np.pi*t/1.7)**.4,111.25,.32);P(splash(.7),111.9,.45,-.3)
P(pop(260),114.0,.5);[P(whoosh(.18),114.35+i*.2,.2,-.3) for i in range(4)];P(bell(660),117.15,.35);P(bell(880),117.35,.22)
# 5 cap
P(thump(80),120.45,.8);P(whoosh(.9),121.4,.3);[P(card(.05),122.95+i*.1,.2) for i in range(20)];P(bell(440),125.8,.25)
P(pop(300),128.05,.4);P(whoosh(.4),129.15,.45);[P(pop(420+20*(i%5)),130.7+i*.05,.12,-.3) for i in range(18)]
[P(card(.06),131.8+i*.13,.35) for i in range(14)];P(card(.18),135.6,.6)
[P(card(.05),137.4+i*.12,.3) for i in range(7)];P(card(.12),138.32,1.2);P(thump(150,.18),138.32,1.0);P(pop(200),138.33,.5)
P(whoosh(.7),139.9,.4);P(thump(105,.25),141.15,.6);P(bell(587),141.3,.25)
# 6 tube
P(thump(80),144.6,.8);P(thump(95),146.4,.5,.3);P(crinkle(),146.4,.45,.3);P(thump(85),147.75,.6)
[P(card(.09),148.77+i*.24,.45) for i in range(5)];[P(pop(270+30*i),150.55+i*.09,.28) for i in range(6)]
P(thump(120,.2),154.15,.6);[ (P(thump(58,.4),h,1.0),P(card(.15),h,.6),P(pop(300),h+.15,.3)) for h in(155.05,155.75,156.35)]
P(whoosh(.6),157.2,.3);P(card(.2),157.95,.6);P(thump(100,.2),160.2,.5);P(thump(110,.2),160.6,.35);P(thump(60,.4),161.7,.95)
[P(card(.07),163.75+i*.085,.3) for i in range(24)];P(bell(660),166.4,.25);P(card(.18),167.9,.55,.4);P(thump(110,.25),168.8,.7)
# end
P(card(.25),170.0,.6);P(thump(75,.35),170.2,.7);[P(pop(270+30*i),170.8+i*.13,.32) for i in range(6)];P(card(.18),172.7,.5,-.3);P(whoosh(.5),174.75,.25)
[P(pop(400-30*i),176.5+i*.04,.2) for i in range(6)];P(card(.25),177.2,.6);P(whoosh(),177.45,.3);P(thump(95,.25),178.05,.7)
for a in(48.9,102.55,173.0):P(pop(290),a+.05,.3);P(card(.05),a+1.12,.5);P(bell(740,.8),a+1.22,.3)
sfx=np.stack([flt(sfx[:,c],3800,'low') for c in(0,1)],1)
# ---- bed: slow warm electric-piano chords + sub pad, 66 bpm, nothing above ~1.4 kHz
mid=lambda m:440*2**((m-69)/12)
def ep(m,d):t=T(d);f=mid(m);return np.minimum(1,t/.05)*np.exp(-t*.75)*(np.sin(2*np.pi*f*t+.35*np.exp(-t*2)*np.sin(2*np.pi*f*t))+.12*np.sin(2*np.pi*f*2.002*t))*np.minimum(1,(d-t)/.4)
def pad(m,d):t=T(d);f=mid(m);return np.sin(np.pi*np.clip(t/d,0,1))**.7*(np.sin(2*np.pi*f*.998*t)+np.sin(2*np.pi*f*1.002*t))*.5
bar=4*60/66;prog=[[41,57,60,64],[40,55,59,62],[38,53,57,60],[43,53,57,59],[45,55,60,64],[38,53,57,64],[41,57,60,67],[36,55,59,64]]
b=0
while b*bar<DUR-2:
    c=prog[b%8];t0=b*bar;d=min(bar+.8,DUR-t0)
    put(mus,pad(c[0],d),t0,.42);[put(mus,pad(m,d),t0,.13) for m in c[1:]]
    [put(mus,ep(m,min(bar*1.1,DUR-t0)),t0+.03*i,.17,(-.3,0,.3)[i]) for i,m in enumerate(c[1:])]
    if b%2 and t0+bar*.5<DUR-3:put(mus,ep(c[2]+12,bar*.6),t0+bar*.5,.1)
    b+=1
ir=rng.normal(size=(int(1.6*SR),2))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)[:,None]
for c in(0,1):
    d=mus[:,c];w=fftconvolve(d,flt(ir[:,c],1600,'low'))[:N];mus[:,c]=flt(d+.35*w/np.abs(w).max()*np.abs(d).max(),1400,'low')
v,s=sf.read('voice/wmd.wav');assert s==SR;v=np.pad(v,(0,max(0,N-len(v))))[:N];v=flt(v,70,'high')
sf.write('/tmp/claude-0/s/745716330015/scratchpad/m_v.wav',v,SR)
rms=lambda x:np.sqrt(np.mean(x**2));act=np.abs(v)>.02
V=10**(-17/20)/rms(v[act]);v*=V
e=np.convolve(np.abs(v),np.ones(9600)/9600,'same');duck=1-.3*np.clip(e/.08,0,1)
mus*=10**(-37/20)/rms(mus);mus*=duck[:,None];sfx*=.17/np.abs(sfx).max()
f=np.ones(N);f[-int(1.2*SR):]=np.linspace(1,0,int(1.2*SR));f[:SR//2]=np.linspace(0,1,SR//2);mus*=f[:,None]
m=v[:,None]+mus+sfx;k=np.abs(m);m=np.where(k>.6,np.sign(m)*(.6+.28*np.tanh((k-.6)/.28)),m)
S='/tmp/claude-0/s/745716330015/scratchpad/';sf.write(S+'m_mus.wav',mus,SR);sf.write(S+'m_sfx.wav',sfx,SR);sf.write('assets/mix.wav',m,SR);print('peak',np.abs(m).max(),'voice gain',V)
