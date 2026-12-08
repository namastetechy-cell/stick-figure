# Voiceover prep: Whisper word timings aligned to script.txt, pauses capped at MAXP seconds -> out/vo_tight.wav + words.json
import sys, os, re, json, difflib, subprocess
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
SRC = sys.argv[1]; MAXP = float(os.environ.get('MAXP', '0.5')); SR = 48000
y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
lines = [l.strip() for l in open(os.path.join(HERE, 'script.txt')) if l.strip()]
toks = [{'w': w, 'line': li} for li, l in enumerate(lines) for w in l.split()]
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
import whisper
model = whisper.load_model(os.environ.get('WMODEL', 'medium'))
res = model.transcribe(SRC, language='en', word_timestamps=True, initial_prompt=' '.join(lines)[:600], condition_on_previous_text=False)
ww = [{'w': x['word'], 's': x['start'], 'e': x['end']} for sg in res['segments'] for x in sg.get('words', [])]
A = [norm(t['w']) for t in toks]; B = [norm(x['w']) for x in ww]
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal':
        for k in range(i2 - i1): toks[i1 + k]['s'], toks[i1 + k]['e'] = ww[j1 + k]['s'], ww[j1 + k]['e']
    elif tag == 'replace' and j2 > j1:   # spread the heard span over the script words
        s0, s1 = ww[j1]['s'], ww[j2 - 1]['e']; n = i2 - i1
        for k in range(n): toks[i1 + k]['s'] = s0 + (s1 - s0) * k / n; toks[i1 + k]['e'] = s0 + (s1 - s0) * (k + 1) / n
print('char match ratio %.3f' % difflib.SequenceMatcher(None, ''.join(A), ''.join(B), autojunk=False).ratio())
# fill gaps by interpolation
for i, t in enumerate(toks):
    if 's' in t: continue
    p = next((j for j in range(i - 1, -1, -1) if 'e' in toks[j]), None); q = next((j for j in range(i + 1, len(toks)) if 's' in toks[j]), None)
    s0 = toks[p]['e'] if p is not None else 0.0; s1 = toks[q]['s'] if q is not None else len(y) / SR
    run = [j for j in range((p if p is not None else -1) + 1, q if q is not None else len(toks))]; k = run.index(i); n = len(run)
    t['s'] = s0 + (s1 - s0) * k / n; t['e'] = s0 + (s1 - s0) * (k + 1) / n
for a, b in zip(toks, toks[1:]):
    if b['s'] < a['e']: b['s'] = a['e'] = (a['e'] + b['s']) / 2
# pauses on the waveform: quiet runs longer than MAXP get shortened to MAXP
hop = int(SR * .01); fr = np.array([np.sqrt(np.mean(y[i:i + hop] ** 2) + 1e-12) for i in range(0, len(y) - hop, hop)]); dbv = 20 * np.log10(fr)
quiet = dbv < max(-45.0, np.percentile(dbv, 95) - 38); keep = []; cur = 0.0; i = 0
while i < len(quiet):
    if quiet[i]:
        j = i
        while j < len(quiet) and quiet[j]: j += 1
        a, b = i * .01, j * .01
        if a <= .02: cur = max(0.0, b - .05)
        elif b - a > MAXP and j < len(quiet): keep.append((cur, a + MAXP / 2)); cur = b - MAXP / 2
        i = j
    else: i += 1
keep.append((cur, min(len(y) / SR, toks[-1]['e'] + .4)))
XF = int(.008 * SR); outp = []
for a, b in keep:
    seg = y[int(a * SR):int(b * SR)].copy(); r = np.linspace(0, 1, XF); seg[:XF] *= r; seg[-XF:] *= r[::-1]; outp.append(seg)
vo = np.concatenate(outp); sf.write(os.path.join(OUT, 'vo_tight.wav'), vo, SR, subtype='PCM_24')
def mapt(t):
    acc = 0.0
    for a, b in keep:
        if t < a: return acc
        if t <= b: return acc + t - a
        acc += b - a
    return acc
for t in toks: t['s'] = round(mapt(t['s']), 3); t['e'] = round(mapt(t['e']), 3)
json.dump({'duration': round(len(vo) / SR, 3), 'lines': lines, 'words': toks}, open(os.path.join(HERE, 'words.json'), 'w'), ensure_ascii=False, indent=1)
print('original %.2fs -> tight %.2fs, %d cuts' % (len(y) / SR, len(vo) / SR, len(keep) - 1))
for li, l in enumerate(lines):
    ws = [t for t in toks if t['line'] == li]; print('%6.2f-%6.2f  %s' % (ws[0]['s'], ws[-1]['e'], l[:60]))
