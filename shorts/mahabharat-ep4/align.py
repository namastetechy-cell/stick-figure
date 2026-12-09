# words.json from script.txt: each phrase pinned to a measured speech chunk of out/vo_tight.wav, words spread by length
import json, soundfile as sf
CH = "0.05-2.21 2.52-3.86 4.05-6.34 6.84-7.09 7.56-9.98 10.39-12.04 12.22-13.89 14.35-15.55 15.86-17.91 18.12-22.14 22.50-24.58 24.96-28.73 29.21-29.96 30.35-35.00 35.36-36.42 36.64-37.28 37.52-40.07 40.45-42.45 42.93-45.42 45.73-47.00 47.29-49.02 49.20-50.48 50.84-52.11 52.34-54.56 54.71-55.23 55.56-57.55 57.97-59.73"
CH = [tuple(map(float, c.split('-'))) for c in CH.split()]
ENDS = ['gayi...', 'mein,', 'the!', 'Kyun?', 'ne.', 'the,', 'putra.', 'anusaar,', 'mein,', 'diya.', 'diya:', 'hogi!', 'hua.', 'kiya.', 'rishi,', 'ne,', 'diya.', 'padhaare.', 'poochhi...', 'par,', 'baar', 'sunaaya.', 'jaaniye,', 'mulaqat', 'hui.', 'yagya...', 'hua.']
lines = [l.strip() for l in open('script.txt') if l.strip()]
W = [{'w': w, 'line': li} for li, l in enumerate(lines) for w in l.split()]; i = 0; groups = []
for e in ENDS:
    g = []
    while True:
        g.append(W[i]); i += 1
        if g[-1]['w'] == e: break
    groups.append(g)
assert i == len(W) and len(groups) == len(CH), (i, len(W), len(groups))
for g, (a, b) in zip(groups, CH):
    wt = [len(x['w'].strip('.,?!:')) + 2 for x in g]; T = sum(wt); acc = 0
    for x, k in zip(g, wt): x['s'] = round(a + (b - a) * acc / T, 3); acc += k; x['e'] = round(a + (b - a) * acc / T, 3)
info = sf.info('out/vo_tight.wav')
json.dump({'duration': round(info.frames / info.samplerate, 3), 'lines': lines, 'words': W}, open('words.json', 'w'), ensure_ascii=False, indent=1)
for li in range(len(lines)):
    ws = [w for w in W if w['line'] == li]; print('%6.2f-%6.2f %s' % (ws[0]['s'], ws[-1]['e'], lines[li][:50]))
