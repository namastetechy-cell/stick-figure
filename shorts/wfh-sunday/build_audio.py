import sys, json, subprocess, numpy as np, imageio_ffmpeg
P = sys.argv[1]
FF = imageio_ffmpeg.get_ffmpeg_exe(); SR = 44100
x = np.frombuffer(subprocess.run([FF, '-v', 'error', '-i', P + '/voice_original.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                                 stdout=subprocess.PIPE, check=True).stdout, np.float32).copy()
SEG = [(0.00, 1.80, 0.00), (1.80, 6.60, 1.80), (6.60, 7.60, 6.60), (7.60, 9.25, 10.40),
       (9.25, 11.70, 14.40), (11.70, 13.40, 19.10), (13.40, 18.21, 22.90)]
TOTAL = 30.0
out = np.zeros(int(TOTAL * SR), np.float32)
F = int(0.006 * SR)
for s, e, d in SEG:
    seg = x[int(s * SR):int(e * SR)].copy()
    r = np.linspace(0, 1, F, dtype=np.float32); seg[:F] *= r; seg[-F:] *= r[::-1]
    i = int(d * SR); out[i:i + len(seg)] += seg
rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
def add(t0, sig, g):
    i = int(t0 * SR); n = min(len(sig), len(out) - i); out[i:i + n] += sig[:n] * g
def env(n, a=0.005, r=0.08):
    e = np.ones(n, np.float32); na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na); e[-nr:] = np.linspace(1, 0, nr); return e
def click():
    n = int(0.03 * SR); t = np.arange(n) / SR
    return (rng.standard_normal(n) * np.exp(-t * 180) + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 220) * 0.6).astype(np.float32)
def noise_sweep(d, f0, f1, decay=None):
    n = int(d * SR); t = np.arange(n) / SR; w = rng.standard_normal(n).astype(np.float32)
    f = np.linspace(f0, f1, n); y = np.zeros(n, np.float32); a = 0.0
    for k in range(n):                      # one-pole low-pass with moving cutoff
        c = min(0.99, 2 * np.pi * f[k] / SR); a += c * (w[k] - a); y[k] = a
    return y * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
def thud(f=70, d=0.35):
    t = T(d); return (np.sin(2 * np.pi * f * t * (1 - t)) * np.exp(-t * 12) + rng.standard_normal(len(t)) * np.exp(-t * 40) * 0.3).astype(np.float32)
def boing(d=0.35):
    t = T(d); f = 300 + 500 * np.exp(-t * 8); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t * 6) * (1 + 0.4 * np.sin(2 * np.pi * 18 * t))).astype(np.float32)
def brass(freq, d):
    t = T(d); y = sum(np.sin(2 * np.pi * freq * h * t) / h ** 0.9 for h in range(1, 9))
    vib = 1 + 0.01 * np.sin(2 * np.pi * 5.5 * t)
    return (y * env(len(t), 0.03, 0.08) * vib).astype(np.float32) * 0.35
# beat 1
add(0.02, boing(), 0.35); add(1.0, thud(90, 0.3), 0.6)
# beat 3a: clacking 6.6-10.2 + sizzle
tt = 6.6
while tt < 10.2:
    add(tt, click(), 0.28 + 0.12 * rng.random()); tt += 0.035 + 0.03 * rng.random()
add(8.3, (rng.standard_normal(int(1.9 * SR)) * 0.5).astype(np.float32) * np.linspace(0, 1, int(1.9 * SR)) ** 0.5 * env(int(1.9 * SR), 0.2, 0.3), 0.12)
# beat 3b: three whooshes
for w0 in (11.2, 12.0, 12.8):
    add(w0, noise_sweep(0.45, 400, 3500), 1.2)
tt = 10.4
while tt < 14.2:
    add(tt, click(), 0.18); tt += 0.06 + 0.05 * rng.random()
# beat 3c: dramatic trumpet fanfare
for f0, a, d in ((392, 16.75, 0.18), (392, 16.95, 0.18), (523, 17.15, 0.25), (659, 17.42, 0.6)):
    add(a, brass(f0, d), 0.55)
# beat 4: slow peel + tiny sting
add(18.2, noise_sweep(0.9, 2500, 900), 0.45)
# beat 5: tie rip, couch flop
add(22.2, noise_sweep(0.25, 4000, 1500), 0.9); add(22.95, thud(60, 0.5), 0.7)
# ALARM 27.71 -> 29.7
t = T(2.0); sq = np.sign(np.sin(2 * np.pi * np.where((t * 8) % 1 < 0.5, 2000, 1600) * t)) * ((t * 4) % 1 < 0.7)
add(27.71, (sq * env(len(t), 0.002, 0.05)).astype(np.float32), 0.32)
pk = np.max(np.abs(out)); out = out / pk * 0.95
subprocess.run([FF, '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', P + '/voice.wav'], input=out.tobytes(), check=True)
# shift word timings onto the new timeline
w = json.load(open(P + '/words_orig.json'))
def mp(tv):
    for s, e, d in SEG:
        if s <= tv <= e + 1e-6:
            return round(tv - s + d, 3)
    return tv
for d in w:
    d['s'], d['e'] = mp(d['s']), mp(d['e'])
json.dump(w, open(P + '/words.json', 'w'), indent=1)
print('ok', len(out) / SR, [(d['w'], d['s']) for d in w if d['w'] in ('Typed', 'Replied', 'Wore', 'Sunday?', 'Finally.', 'qu—')])
