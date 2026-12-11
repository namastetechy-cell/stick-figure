# words.json from script.txt: each phrase pinned to a measured speech chunk of out/vo_tight.wav, words spread by length
import json, soundfile as sf
CH = "0.05-2.65 2.95-3.76 4.03-5.31 5.81-7.38 7.88-8.17 8.67-10.43 10.62-11.86 12.36-13.44 13.80-15.68 16.03-17.59 18.09-19.41 19.66-20.61 21.11-22.57 23.07-23.86 24.13-24.60 24.96-26.34 26.80-28.36 28.78-30.91 31.31-32.74 32.99-34.24 34.66-36.03 36.47-37.85 38.35-40.91 41.38-43.34 43.68-45.11 45.53-46.39 46.69-47.83 48.26-50.62 51.00-53.91 54.18-54.91 55.27-56.42 56.64-59.10 59.52-61.59 61.96-62.88 63.14-63.55 63.98-65.46 65.69-66.50 66.65-68.27 68.43-69.14"
CH = [tuple(map(float, c.split('-'))) for c in CH.split()]
ENDS = ['ko,', 'karke,', 'diya...', 'sake.', 'Kyun?', 'Ganga', 'ki.', 'thi:', 'nahi,', 'poochhenge.', 'anusaar,', 'janma...', 'gayi.', 'doosra,', 'teesra...', 'hua.', 'raha,', 'rakhe.', 'par,', 'paaye.', 'liya!', 'khola:', 'devta.', 'hai,', 'tha.', 'toota,', 'pada.', 'gayi...', 'yoddha,', 'Devavrat.', 'jaaniye,', 'li.', 'hai...', 'bolna,', 'dharm.', 'karo,', 'Mahabharat:', 'Karma', 'rahiye!']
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
