# BGM + SFX for the Jalandhara felt short (9:16), mixed under the voiceover (out/vo.wav) -> out/audio.wav. numpy only.
# Devotional colour: tanpura drone in D, bansuri in Bhupali, string pad, choir for the divine moments, santoor, dholak + khartal while the
# setu is built, nagara for Ram's anger, and a soft sea-wave bed throughout. Whooshes are quiet (-30 dB in cues). Music ducks under the voice.
import json, os, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000; R = np.random.default_rng(23)
C = json.load(open(os.path.join(HERE, 'cues.json'))); D = C['D']; N = int(D * SR); T = np.arange(N) / SR
mus = np.zeros((N, 2)); fx = np.zeros((N, 2))
db = lambda x: 10 ** (x / 20)
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def put(buf, t0, x, g=1.0, pan=0.0):
    i = int(t0 * SR); x = x[:max(0, N - i)]
    if i < 0 or len(x) == 0: return
    buf[i:i + len(x), 0] += x * g * min(1, 1 - pan); buf[i:i + len(x), 1] += x * g * min(1, 1 + pan)
def noise(d): return R.standard_normal(int(d * SR))
def lpf(x, a): k = max(1, int(1 / a)); c = np.cumsum(np.concatenate([np.zeros(k), x])); return (c[k:] - c[:-k]) / k
moods = C['moods'] + [[D, 'end']]
def mood_at(t):
    m = moods[0][1]
    for t0, k in moods:
        if t >= t0: m = k
    return m
# ---------- drone (tanpura): pluck cycle Pa Sa Sa Sa(low)
def pluck(f, dur=2.6):
    n = int(dur * SR); t = np.arange(n) / SR
    y = sum((1 / k ** 1.15) * np.sin(2 * np.pi * f * k * t + R.random() * 6) * (1 + .3 * np.sin(2 * np.pi * (.5 + k * .11) * t)) for k in range(1, 14))
    return y * env(n, .01, dur * .45) / 4
Dn = 146.83; cyc = [Dn * 1.5 / 2, Dn, Dn, Dn / 2]; t = 0.0; i = 0
while t < D - .5: put(mus, t, pluck(cyc[i % 4] * 2), .5, (-.3, .3, .1, -.1)[i % 4]); t += .66; i += 1
# ---------- bansuri phrases
SC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]        # Bhupali (devotional pentatonic)
def flute(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR; vib = 1 + .006 * np.sin(2 * np.pi * 5.2 * t) * np.clip(t / .35, 0, 1)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR; y = np.sin(ph) + .18 * np.sin(2 * ph) + .06 * np.sin(3 * ph)
    y += lpf(noise(dur), .25)[:n] * .12                 # breath
    a = np.minimum(1, t / .08) * np.minimum(1, (dur - t) / .12); return y * np.clip(a, 0, 1) * .5
def santoor(f, dur=1.2):
    n = int(dur * SR); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * d) for a, h, d in [(1, 1, 3), (.5, 2.01, 5), (.25, 3.02, 8)]) * env(n, .001, 10) * .35
def phrase(t0, t1, seed):
    r = np.random.default_rng(seed); t = t0; idx = 4
    while t < t1 - .4:
        dur = float(r.choice([.33, .66, .66, 1.0, 1.32, 2.0])); idx = int(np.clip(idx + r.choice([-2, -1, -1, 1, 1, 2, 0]), 0, len(SC) - 1))
        f = Dn * 2 * 2 ** (SC[idx] / 12)
        if r.random() < .82: put(mus, t, flute(f, min(dur, t1 - t)), .55, .15)
        t += dur + (float(r.choice([0, 0, .33, .66])) if dur > .9 else 0)
for k, (t0, m) in enumerate(moods[:-1]):
    t1 = moods[k + 1][0]
    if m in ('mystery', 'warm', 'soft', 'forest', 'sad', 'rise', 'fair'): phrase(t0 + .4, t1, 200 + k)
    if m == 'divine':   # santoor-style shimmering arpeggios
        r = np.random.default_rng(300 + k); tt = t0 + .2
        while tt < t1 - .3:
            f = Dn * 2 * 2 ** (SC[int(r.integers(2, len(SC)))] / 12); put(mus, tt, santoor(f), .45, float(r.uniform(-.4, .4))); tt += float(r.choice([.165, .165, .33]))
# ---------- tabla theka (soft) in warm / rise; low pulse in tension
def tabla(kind):
    n = int(.5 * SR); tt = np.arange(n) / SR
    if kind == 'ge': f = 70 * (1 + .6 * np.exp(-tt * 30)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .22)
    return (np.sin(2 * np.pi * 420 * tt) * .6 + lpf(noise(.5), .3)[:n] * .5) * env(n, .001, .06)
def khartal():
    n = int(.12 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 2600 * tt) * .4 + np.sin(2 * np.pi * 3900 * tt) * .3 + lpf(noise(.12), .7)[:n] * .6) * env(n, .001, .03)
beat = .66; t = 0.0; k = 0
while t < D - 2:
    m = mood_at(t)
    if m in ('warm', 'forest', 'rise'): put(mus, t, tabla('ge' if k % 4 in (0, 3) else 'na'), .5 if k % 4 == 0 else .3, .1)
    if m in ('tension', 'battle') and k % 2 == 0: put(mus, t, tabla('ge') * 1.3, .8 if k % 4 == 0 else .45, 0)
    if m in ('fair', 'battle'): put(mus, t, tabla('ge' if k % 2 == 0 else 'na'), .6 if k % 4 == 0 else .35, .1)     # dholak drive
    if m in ('fair', 'rise', 'battle') and k % 2 == 1: put(mus, t, khartal(), .22, float(R.uniform(-.4, .4)))
    t += beat / 2; k += 1
pad = sum(np.sin(2 * np.pi * f * T + np.sin(2 * np.pi * .17 * T) * .5) for f in (Dn / 2, Dn * .75, Dn, Dn * 1.5)) / 6
rise = np.interp(T, [0, C['sc'][-1], C['sc'][-1] + 6, D - 2, D], [.4, .4, 1.0, 1.0, 0])
mus[:, 0] += pad * rise * .5; mus[:, 1] += pad * rise * .5

# ---------- warm string pad (detuned saws, low-passed) following the mood's chord
def segs(): return [(moods[k][0], moods[k + 1][0], moods[k][1]) for k in range(len(moods) - 1)]
CH = {'mystery': [0, 7, 15], 'forest': [0, 7, 12, 16], 'divine': [0, 7, 12, 19], 'soft': [0, 7, 15, 19], 'warm': [0, 5, 12, 17], 'sad': [0, 3, 7, 15],
      'tension': [0, 1, 7, 13], 'battle': [0, 7, 13, 19], 'rise': [0, 7, 12, 16, 19], 'fair': [0, 4, 7, 12, 16]}
def saw(f, n): ph = (np.arange(n) * f / SR + R.random()) % 1; return 2 * ph - 1
for t0, t1, m in segs():
    n = int((t1 - t0 + 1.2) * SR); y = np.zeros(n)
    for st in CH.get(m, [0, 7, 12]):
        f = Dn / 2 * 2 ** (st / 12)
        for dt in (-.004, .004): y += saw(f * (1 + dt), n)
    y = lpf(lpf(y, 1 / 18), 1 / 18)[:n]; tt = np.arange(n) / SR; y *= np.minimum(1, tt / .8) * np.clip((t1 - t0 + 1.2 - tt) / 1.2, 0, 1)
    put(mus, t0, y / 8, .55 if m in ('divine', 'rise', 'sad') else .35, 0)
# ---------- choir 'aah' in divine scenes (harmonics weighted by vowel formants)
def choir(f, dur):
    n = int(dur * SR); tt = np.arange(n) / SR; y = np.zeros(n)
    for v in (-.006, 0, .006):
        vib = 1 + .004 * np.sin(2 * np.pi * (5 + v * 100) * tt); ph = 2 * np.pi * np.cumsum(f * (1 + v) * vib) / SR
        for h in range(1, 16):
            fh = f * h; w = np.exp(-((fh - 700) / 220) ** 2) + .6 * np.exp(-((fh - 1150) / 260) ** 2) + .25 * np.exp(-((fh - 2800) / 400) ** 2) + .15 / h
            y += w * np.sin(h * ph)
    return y * np.minimum(1, tt / .7) * np.clip((dur - tt) / .9, 0, 1) / 6
for t0, t1, m in segs():
    if m in ('divine', 'rise'):
        for st in (0, 7, 12): put(mus, t0 + .2, choir(Dn * 2 ** (st / 12), t1 - t0 + .6), .5, (-.3, 0, .3)[[0, 7, 12].index(st)])
# ---------- ambience: birds (ashram), crickets (night temple)
def chirp():
    n = int(.12 * SR); tt = np.arange(n) / SR; f = 2800 + 1500 * np.sin(np.pi * tt / .12) + R.uniform(-400, 400); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / .12) ** 2
def cricket():
    n = int(.6 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 32 * tt) > .3) * np.sin(np.pi * tt / .6)
for t0, t1, m in segs():
    tt = t0 + .3
    while tt < t1 - .3:
        if m in ('forest', 'warm', 'sad'):
            for j in range(int(R.integers(2, 4))): put(mus, tt + j * .14, chirp(), .07, float(R.uniform(-.7, .7)))
            tt += float(R.uniform(1.0, 2.4))
        elif m in ('mystery', 'soft', 'tension'): put(mus, tt, cricket(), .025, float(R.uniform(-.6, .6))); tt += float(R.uniform(.7, 1.3))
        else: break
# ---------- nagara + damru for Yama / Kalantaka
def nagara(): n = int(.7 * SR); tt = np.arange(n) / SR; f = 55 * (1 + .8 * np.exp(-tt * 18)); return (np.sin(2 * np.pi * np.cumsum(f) / SR) + lpf(noise(.7), .2)[:n] * .3 * np.exp(-tt * 30)) * env(n, .002, .35)
def damru_roll(d=.5):
    n = int(d * SR); y = np.zeros(n)
    for k in range(int(d * 16)): i = int(k / 16 * SR); m_ = min(int(.06 * SR), n - i); tt = np.arange(m_) / SR; y[i:i + m_] += np.sin(2 * np.pi * 380 * tt) * np.exp(-tt * 60) * (1 if k % 2 else .6)
    return y
for t0, t1, m in segs():
    if m in ('tension',):
        tt = t0 + .2; k = 0
        while tt < t1:
            put(mus, tt, nagara(), .9 if k % 4 == 0 else .5, 0)
            if m == 'battle' and k % 4 == 2: put(mus, tt, damru_roll(), .35, .2)
            tt += .33 if m == 'battle' else .66; k += 1
# ---------- sea bed: slow wave swells (low-passed noise with a ~7 s surge), all the way through
def sea_bed(d):
    n = int(d * SR); tt = np.arange(n) / SR; x = lpf(lpf(noise(d), .04), .08)[:n]; x /= np.abs(x).max() + 1e-9
    return x * (.45 + .55 * np.clip(np.sin(2 * np.pi * tt / 7.0), 0, 1) ** 2)
sd = C['sc'][2] - C['sc'][1] + 1; sb = sea_bed(sd) * np.clip(np.minimum(np.arange(int(sd * SR)) / SR, sd - np.arange(int(sd * SR)) / SR) / .8, 0, 1); put(mus, C['sc'][1], sb, .22, 0)
# ---------- light hall reverb on the music bus (FFT convolution with a decaying noise tail)
def reverb(x, rt=1.8, wet=.28):
    L = int(rt * SR); ir = R.standard_normal(L) * np.exp(-np.arange(L) / SR * 6.9 / rt); ir = lpf(ir, 1 / 6)[:L]; ir /= np.sqrt((ir ** 2).sum())
    n = len(x) + L; nf = 1 << (n - 1).bit_length(); H = np.fft.rfft(ir, nf)
    return x + wet * np.fft.irfft(np.fft.rfft(x, nf) * H, nf)[:len(x)]
for ch in range(2): mus[:, ch] = reverb(mus[:, ch])
# ---------- sfx
def bell(f=880, dur=3.0):
    n = int(dur * SR); tt = np.arange(n) / SR; return sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * d) for a, r, d in [(1, 1, 1.2), (.6, 2.76, 2.2), (.4, 5.4, 3.5), (.3, 1.5, 1.6), (.2, 8.9, 6)]) / 2.2
def whoosh(d=.7): x = lpf(lpf(noise(d), .15), .3); n = len(x); return x * np.sin(np.pi * np.arange(n) / n) ** 2 * 2   # soft, low-passed
def shimmer(d=1.6):
    n = int(d * SR); y = np.zeros(n)
    for j in range(14): f = 1200 * 2 ** (R.integers(0, 24) / 12); s = int(R.random() * n * .5); m = n - s; tt = np.arange(m) / SR; y[s:] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 5) * .2
    return y
def pop(): n = int(.15 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(500 + 900 * np.exp(-tt * 40)) / SR) * env(n, .001, .04)
def stamp(): n = int(.5 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * np.cumsum(90 + 120 * np.exp(-tt * 25)) / SR) + lpf(noise(.5), .3)[:n] * .6) * env(n, .002, .09) * 1.4
def swell(d=3.0): n = int(d * SR); tt = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * tt) for f in (293.7, 440, 587.3, 880)) / 4 * np.sin(np.pi * tt / d) ** 2
def conch(d=2.4):  # shankh: breathy nasal tone with a slow swell and pitch bend
    n = int(d * SR); tt = np.arange(n) / SR; f = 233 * (1 + .03 * np.minimum(1, tt / .5)); ph = 2 * np.pi * np.cumsum(f) / SR
    y = sum(np.sin(k * ph) / k ** .8 for k in range(1, 9)) * .3 + lpf(noise(d), .2)[:n] * .3
    return y * np.minimum(1, tt / .4) * np.clip((d - tt) / .6, 0, 1)
def heart(): n = int(.6 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * np.cumsum(660 + 400 * tt) / SR) + .5 * np.sin(2 * np.pi * np.cumsum(990 + 600 * tt) / SR)) * env(n, .005, .18) * .7
def thunder(d=2.2): n = int(d * SR); tt = np.arange(n) / SR; x = lpf(noise(d), .02)[:n] * 6 + lpf(noise(d), .2)[:n] * np.exp(-tt * 12) * 2; return x * env(n, .005, .7)
def puff(): x = lpf(noise(.5), .3); n = len(x); return x * env(n, .003, .12) * 1.5
def croak(): n = int(.5 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * 180 * tt) * (np.sin(2 * np.pi * 28 * tt) > 0) * env(n, .005, .2) * .9
def fire(d=2.6): n = int(d * SR); tt = np.arange(n) / SR; x = lpf(noise(d), .08)[:n] * 3 + (R.random(n) < .002) * R.standard_normal(n) * 4; return x * np.minimum(1, tt / .3) * np.clip((d - tt) / .8, 0, 1)
def hiss(d=1.1): x = lpf(noise(d), .7) - lpf(noise(d), .08); n = len(x); tt = np.arange(n) / SR; return x * np.minimum(1, tt / .15) * np.clip((d - tt) / .4, 0, 1) * 1.2
def hooves(d=2.2):
    n = int(d * SR); y = np.zeros(n); tt0 = 0.0
    while tt0 < d - .2:
        for o in (0, .09, .2, .27):
            i = int((tt0 + o) * SR); m_ = min(int(.08 * SR), n - i)
            if m_ > 0: q = np.arange(m_) / SR; y[i:i + m_] += (np.sin(2 * np.pi * 160 * q) + lpf(noise(.08), .4)[:m_] * .8) * np.exp(-q * 70)
        tt0 += .42
    return y * np.clip((d - np.arange(n) / SR) / .6, 0, 1)
def moo(d=1.4): n = int(d * SR); tt = np.arange(n) / SR; f = 140 + 30 * np.sin(np.pi * tt / d); ph = 2 * np.pi * np.cumsum(f) / SR; return sum(np.sin(k * ph) / k for k in range(1, 7)) * np.sin(np.pi * tt / d) ** .6 * .5
def wind(d=3.0): n = int(d * SR); tt = np.arange(n) / SR; x = lpf(lpf(noise(d), .03), .1)[:n]; return x / (np.abs(x).max() + 1e-9) * np.sin(np.pi * tt / d) ** 2
def splash(d=1.0):
    n = int(d * SR); tt = np.arange(n) / SR; x = (lpf(noise(d), .5) - lpf(noise(d), .05))[:n]
    return (x * env(n, .004, .18) + np.sin(2 * np.pi * np.cumsum(220 - 120 * tt) / SR) * env(n, .002, .08) * .5) * 1.6
def knock(): n = int(.3 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 900 * tt) * .5 + np.sin(2 * np.pi * 1730 * tt) * .3 + lpf(noise(.3), .5)[:n] * .5) * env(n, .001, .04) * 1.4
def waves_sfx(d=3.5): n = int(d * SR); tt = np.arange(n) / SR; x = lpf(lpf(noise(d), .05), .12)[:n]; return x / (np.abs(x).max() + 1e-9) * np.sin(np.pi * tt / d) ** 1.5
def clang(d=1.4):
    n = int(d * SR); tt = np.arange(n) / SR; return (sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * k) for a, f, k in [(1, 620, 4), (.7, 1490, 6), (.5, 2330, 8), (.35, 3810, 11)]) + lpf(noise(d), .6)[:n] * np.exp(-tt * 40)) * .7
def shatter(d=1.6):
    n = int(d * SR); y = lpf(noise(d), .8)[:n] * env(n, .002, .25) * .8
    for j in range(22): s0 = int(R.random() * n * .6); m_ = n - s0; q = np.arange(m_) / SR; y[s0:] += np.sin(2 * np.pi * R.uniform(2500, 6000) * q) * np.exp(-q * 30) * .3
    return y
K = {'clang': clang, 'shatter': shatter, 'splash': splash, 'knock': knock, 'waves': waves_sfx, 'hiss': hiss, 'hooves': hooves, 'moo': moo, 'wind': wind, 'fire': fire, 'heart': heart, 'thunder': thunder, 'puff': puff, 'croak': croak, 'bell': lambda: bell(880), 'title': lambda: bell(1320, 1.4) * .7, 'pop': pop, 'drum': lambda: tabla('ge') * 1.6, 'shimmer': shimmer, 'whoosh': whoosh, 'stamp': stamp, 'swell': swell, 'conch': conch}
for t0, k, g in C['sfx']: put(fx, t0, K[k](), db(g + 12), float(R.uniform(-.25, .25)))
# ---------- voice + ducking
with wave.open(os.path.join(HERE, 'out/vo.wav')) as w:
    assert w.getframerate() == SR; a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
vo = np.zeros(N); vo[:min(N, len(a))] = a[:N]
e = lpf(np.abs(vo), 1 / 4800); e = np.convolve(e, np.ones(9600) / 9600, mode='same'); duck = 1 - .55 * np.clip(e / (np.percentile(e[e > 0], 60) + 1e-9), 0, 1)
mus *= duck[:, None]; fx *= (1 - .3 * (1 - duck))[:, None]
bg = mus * db(-13) + fx * db(-10); bg /= max(1e-9, np.abs(bg).max()); bg = np.tanh(bg * 2.0) / np.tanh(2.0)
vpk = np.abs(vo).max(); mix = bg * db(-14) + np.stack([vo, vo], 1) / vpk * db(-2.5)
mix *= np.clip((D - T) / 1.6, 0, 1)[:, None]; mix /= max(1.0, np.abs(mix).max() / db(-1))
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out/audio.wav'), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('audio', D, 's')
