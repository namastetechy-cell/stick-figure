# Synthesised score + SFX for the felt test episode (numpy only, no external audio libs) -> out/audio.wav
# Tanpura-style drone in D, a slow tabla-ish pulse, swells at the reveal, and SFX at the cue times in cues.json.
# If out/vo.wav exists (a real voiceover, 48 kHz), it is mixed on top and the music ducks under it.
import json, os, wave, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000; R = np.random.default_rng(3)
C = json.load(open(os.path.join(HERE, 'cues.json'))); D = C['D']; N = int(D * SR); T = np.arange(N) / SR
mus = np.zeros((N, 2)); fx = np.zeros((N, 2))
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def put(buf, t0, x, g=1.0, pan=0.0):
    i = int(t0 * SR); x = x[:max(0, N - i)]
    if i < 0 or len(x) == 0: return
    buf[i:i + len(x), 0] += x * g * (1 - pan) ** .5 if pan > 0 else x * g; buf[i:i + len(x), 1] += x * g * (1 + pan) ** .5 if pan < 0 else x * g
def db(x): return 10 ** (x / 20)
def pluck(f, dur=2.4, bright=1.0):  # tanpura-ish: rich harmonics, slow decay, buzzy shimmer
    n = int(dur * SR); t = np.arange(n) / SR; y = sum((1 / k ** (1.2 / bright)) * np.sin(2 * np.pi * f * k * t + R.random() * 6) * (1 + .3 * np.sin(2 * np.pi * (.6 + k * .13) * t)) for k in range(1, 14))
    return y * env(n, .01, dur * .45) / 4
def noise(dur): return R.standard_normal(int(dur * SR))
def lpf(x, a):  # fast low-pass via cumulative trick for long buffers (moving average)
    k = max(1, int(1 / a)); c = np.cumsum(np.concatenate([np.zeros(k), x])); return (c[k:] - c[:-k]) / k
# ---------- music
D2, A2, D3 = 73.42, 110.0, 146.83
cyc = [A2, D3, D3, D2]; t = 0.0; i = 0
while t < D - .5: put(mus, t, pluck(cyc[i % 4] * 2, 2.6), .5, (-.3, .3, .1, -.1)[i % 4]); t += .62; i += 1
pad_f = [D2, A2, D3 * 1.5, D3 * 2]
pad = sum(np.sin(2 * np.pi * f * T + np.sin(2 * np.pi * .2 * T) * .4) for f in pad_f) / 6
sc = C['sc']; lvl = np.interp(T, [0, sc[2] - .3, sc[2] + .5, sc[3], sc[3] + 1, sc[4], D - 2, D], [.35, .5, 1.0, 1.0, .6, .9, .9, 0])
mus[:, 0] += pad * lvl * .5; mus[:, 1] += pad * lvl * .5
def tabla(kind):
    n = int(.5 * SR); tt = np.arange(n) / SR
    if kind == 'ge': f = 70 * (1 + .6 * np.exp(-tt * 30)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .22)
    return (np.sin(2 * np.pi * 420 * tt) * .6 + lpf(noise(.5), .3)[:n] * .5) * env(n, .001, .06)
beat = .62; t = sc[2]; k = 0
while t < sc[3] + .2: put(mus, t, tabla('ge' if k % 4 in (0, 3) else 'na'), .55 if k % 4 == 0 else .35, .1); t += beat / 2; k += 1
t = sc[4]; k = 0
while t < D - 1.5: put(mus, t, tabla('ge' if k % 4 in (0, 3) else 'na'), .45, -.1); t += beat / 2; k += 1
# ---------- sfx
def bell(f=880, dur=3.0):
    n = int(dur * SR); tt = np.arange(n) / SR; return sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * d) for a, r, d in [(1, 1, 1.2), (.6, 2.76, 2.2), (.4, 5.4, 3.5), (.3, 1.5, 1.6), (.2, 8.9, 6)]) / 2.2
def whoosh(dur=.7):
    x = lpf(noise(dur), .15); n = len(x); return x * np.sin(np.pi * np.arange(n) / n) ** 2 * 3
def boom(dur=2.2):
    n = int(dur * SR); tt = np.arange(n) / SR; f = 45 + 60 * np.exp(-tt * 6); return (np.sin(2 * np.pi * np.cumsum(f) / SR) + lpf(noise(dur), .05)[:n] * 2) * env(n, .005, .7)
def riser(dur=1.4):
    n = int(dur * SR); tt = np.arange(n) / SR; return (lpf(noise(dur), .2)[:n] * 2 + .4 * np.sin(2 * np.pi * np.cumsum(200 + 600 * (tt / dur) ** 2) / SR)) * (tt / dur) ** 2
def shimmer(dur=1.6):
    n = int(dur * SR); y = np.zeros(n)
    for j in range(14): f = 1200 * 2 ** (R.integers(0, 24) / 12); s = int(R.random() * n * .5); m = n - s; tt = np.arange(m) / SR; y[s:] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 5) * .2
    return y
def drum(): return tabla('ge') * 1.6
def clang(dur=1.2):
    n = int(dur * SR); tt = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, d in [(1870, 6), (2650, 8), (3420, 10), (5100, 14)]) / 3 + lpf(noise(dur), .5)[:n] * env(n, .001, .02)
def pop(): n = int(.15 * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(500 + 900 * np.exp(-tt * 40)) / SR) * env(n, .001, .04)
def blow(dur=1.2):
    x = lpf(noise(dur), .3); n = len(x); return x * np.sin(np.pi * np.arange(n) / n) * 2.5
def puff(): x = lpf(noise(.35), .2); n = len(x); return x * env(n, .005, .08) * 2
def roar(dur=1.3):
    n = int(dur * SR); tt = np.arange(n) / SR; f = 90 + 30 * np.sin(2 * np.pi * 7 * tt); return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .3 + lpf(noise(dur), .08)[:n]) * env(n, .05, .45) * 1.4
def lampfx(): n = int(.5 * SR); tt = np.arange(n) / SR; return lpf(noise(.5), .4)[:n] * env(n, .01, .12) * .8 + np.sin(2 * np.pi * 1600 * tt) * env(n, .001, .1) * .15
def swell(dur=3.0):
    n = int(dur * SR); tt = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * tt) for f in (293.7, 440, 587.3, 880)) / 4 * np.sin(np.pi * tt / dur) ** 2
def click(): return noise(.02) * env(int(.02 * SR), .0005, .004)
K = {'bell': lambda: bell(880), 'title': lambda: bell(1320, 1.4) * .7, 'pop': pop, 'drum': drum, 'clang': clang, 'boom': boom, 'shimmer': shimmer, 'whoosh': whoosh,
     'lamp': lampfx, 'riser': riser, 'swell': swell, 'roar': roar, 'blow': blow, 'puff': puff, 'thud': lambda: boom(1.2) * .8, 'click': click}
for t0, k, g in C['sfx']: put(fx, t0, K[k](), db(g + 12), float(R.uniform(-.25, .25)))
# ---------- voice (optional) + duck
vo_p = os.path.join(HERE, 'out/vo.wav'); vo = np.zeros((N, 2))
if os.path.exists(vo_p):
    with wave.open(vo_p) as w: assert w.getframerate() == SR, 'vo.wav must be 48 kHz'; a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768; a = a.reshape(-1, w.getnchannels()).mean(1)
    a = a[:N]; vo[:len(a), 0] = vo[:len(a), 1] = a; e = lpf(np.abs(vo[:, 0]), .0005); mus *= (1 - .6 * np.clip(e / (e.max() + 1e-9) * 4, 0, 1))[:, None]
mix = mus * db(-8) + fx * db(-4) + vo
fade = np.clip((D - T) / 1.5, 0, 1); mix *= fade[:, None]
mix /= max(1e-9, np.abs(mix).max()); mix = np.tanh(mix * 3.0)  # soft limiter: lifts the quiet bed under the hits
mix /= max(1e-9, np.abs(mix).max()) / db(-1.5)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out/audio.wav'), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('audio', round(D, 2), 's', 'with voice' if os.path.exists(vo_p) else '(no voice yet)')
