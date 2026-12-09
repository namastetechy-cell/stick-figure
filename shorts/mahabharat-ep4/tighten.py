# Cap every pause at MAXP s (keeps the full ending), write out/vo_tight.wav, print speech chunks of the result
import sys, subprocess, numpy as np, soundfile as sf
SR = 48000; MAXP = .5
y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
hop = 480; rms = lambda v: np.array([20 * np.log10(np.sqrt(np.mean(v[i:i + hop] ** 2)) + 1e-12) for i in range(0, len(v) - hop, hop)])
db = rms(y); q = db < max(-45, np.percentile(db, 95) - 38); keep = []; cur = 0.; i = 0
while i < len(q):
    if q[i]:
        j = i
        while j < len(q) and q[j]: j += 1
        a, b = i * .01, j * .01
        if a <= .02: cur = max(0, b - .05)
        elif b - a > MAXP and j < len(q): keep.append((cur, a + MAXP / 2)); cur = b - MAXP / 2
        i = j
    else: i += 1
keep.append((cur, min(len(y) / SR, np.nonzero(~q)[0][-1] * .01 + .35)))
XF = int(.008 * SR); out = []
for a, b in keep:
    s = y[int(a * SR):int(b * SR)].copy(); r = np.linspace(0, 1, XF); s[:XF] *= r; s[-XF:] *= r[::-1]; out.append(s)
vo = np.concatenate(out); sf.write('out/vo_tight.wav', vo, SR, subtype='PCM_24')
print('orig %.2f -> %.2f, %d cuts' % (len(y) / SR, len(vo) / SR, len(keep) - 1))
d2 = rms(vo); qq = d2 < max(-45, np.percentile(d2, 95) - 34); ch = []; st = None; i = 0
while i < len(qq):
    if not qq[i] and st is None: st = i
    if qq[i] and st is not None:
        j = i
        while j < len(qq) and qq[j]: j += 1
        if j - i >= 15 or j == len(qq): ch.append((st * .01, i * .01)); st = None
        i = j; continue
    i += 1
if st is not None: ch.append((st * .01, len(qq) * .01))
print(len(ch)); print(' '.join('%.2f-%.2f' % c for c in ch))
