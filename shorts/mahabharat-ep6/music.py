# One music bed per mood section, cross-faded at the scene changes -> out/music_bed.wav (stereo, 48 kHz)
import sys, os, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../lib/audio'))
from mgaudio import recipes
SR = 48000; XF = 1.4; PAD = 1.6
C = json.load(open(os.path.join(HERE, 'cues.json'))); D = C['D']; B = C['moods']   # [[start, mood], ...]
SPEC = {'sadCurious':  dict(flavor='piano', key='D', mode='minor', prog='i VI iv V', bpm=62),
        'sadMyst':     dict(flavor='glass', key='D', mode='minor', prog='i9 VImaj7 iv9 v7', bpm=64),
        'sad':         dict(flavor='piano', key='A', mode='minor', prog='i iv VI V', bpm=58),
        'sadSerious':  dict(flavor='piano', key='D', mode='minor', prog='i VI III VII', bpm=56),
        'sadDramatic': dict(flavor='product', key='D', mode='minor', prog='i VI iv V', bpm=78),
        'sadWarm':     dict(flavor='piano', key='D', mode='minor', prog='VI III VII i', bpm=60),
        'sadThought':  dict(flavor='piano', key='D', mode='minor', prog='i iv VI V', bpm=54)}
bed = np.zeros((int((D + 1) * SR), 2))
for i, (t0, mood) in enumerate(B):
    t1 = B[i + 1][0] if i + 1 < len(B) else D
    a = max(0, t0 - PAD); dur = (t1 + PAD if i + 1 < len(B) else D) - a
    kw = dict(SPEC[mood]); extra = {}
    if mood == 'dramatic' and str(i) in C.get('drops', {}): dp = C['drops'][str(i)]; extra = dict(build=max(.5, dp - 4 - a), drop=dp - a)
    m = recipes.ambient(duration=dur, music_level=-20, sfx_duck=0, outro=None if i + 1 < len(B) else dur - 2.5, **kw, **extra)
    p = os.path.join(HERE, f'out/bed_{i}_{mood}.wav'); m.export(p, lufs=-20, tp=-3, analyze=False)
    y, sr = sf.read(p); y = y if y.ndim == 2 else np.stack([y, y], 1); n = min(len(y), int(dur * SR))
    tt = np.arange(n) / SR + a; env = np.ones(n)
    if i: env *= np.clip((tt - (t0 - XF / 2)) / XF, 0, 1) ** .5
    if i + 1 < len(B): env *= np.clip(((t1 + XF / 2) - tt) / XF, 0, 1) ** .5
    else: env *= np.clip((D - tt) / 2.0, 0, 1)
    st = int(a * SR); bed[st:st + n] += y[:n] * env[:, None]
    print(mood, round(t0, 2), round(t1, 2))
sf.write(os.path.join(HERE, 'out/music_bed.wav'), bed[:int(D * SR)], SR, subtype='PCM_24')
