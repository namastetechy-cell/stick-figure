# words.json from script.txt: each phrase pinned to a measured speech chunk of out/vo_tight.wav, words spread by length
import json, soundfile as sf
CH = "0.05-3.40 3.90-4.16 4.38-5.71 6.21-6.51 7.01-8.74 9.12-10.03 10.25-11.60 12.01-13.52 13.98-15.17 15.43-16.86 17.07-19.58 19.97-21.71 22.17-25.15 25.54-28.40 28.83-30.70 31.16-32.85 33.35-35.15 35.54-37.36 37.61-39.22 39.60-40.22 40.59-42.52 42.95-44.38 44.77-45.50 45.89-47.57 47.94-49.82 50.00-50.37 50.53-51.84 52.20-54.38 54.73-56.36 56.59-57.64 57.82-58.40 58.75-60.67 60.99-63.20 63.49-64.57 64.96-66.14 66.52-68.69 69.08-70.18 70.39-73.23 73.63-75.11 75.36-76.25 76.50-78.22 78.38-79.17"
CH = [tuple(map(float, c.split('-'))) for c in CH.split()]
ENDS = ['chhoda...', 'aur', 'bhi.', 'Kyun?', 'ki,', 'Shantanu', 'putra,', 'yuvraaj.', 'anusaar,', 'kinaare', 'se.', 'the.', 'rakhi:', 'banega.', 'sake,', 'the.', 'lage.', 'chala,', 'gaye.', 'kaha:', 'hoon.', 'poochha:', 'putra?', 'maangenge?', 'li,', 'jisse', 'uthe:', 'rahunga!', 'barsaaye', 'diya,', 'Bhishm...', 'waale.', 'diya,', 'ka.', 'tyaag...', 'hai.', 'jaaniye,', 'badla.', 'karo,', 'Mahabharat:', 'Karma', 'rahiye!']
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
