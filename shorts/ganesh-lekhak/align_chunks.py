# Re-time words.json: each phrase is pinned to a measured speech chunk of out/vo_tight.wav; words spread by length inside it
import json
CH = "0.05-2.64 3.14-4.92 5.11-6.30 6.80-7.84 8.21-9.68 9.89-11.55 12.05-14.52 14.96-16.43 16.80-18.41 18.80-20.18 20.56-22.88 23.25-24.92 25.28-26.77 27.17-29.76 30.16-31.71 31.86-33.35 33.63-36.00 36.36-37.07 37.22-38.43 38.84-40.04 40.45-44.22 44.54-48.27 48.63-51.53 51.84-53.79 54.23-55.51 55.78-59.97 60.30-61.93 62.28-63.55 63.77-65.02 65.40-68.12"
CH = [tuple(map(float, c.split('-'))) for c in CH.split()]
ENDS = ['thi?', 'nahi,', 'hain!', 'anusaar,', 'mein', 'tha...', 'kaun?', 'di:', 'banaiye.', 'rakhi:', 'sakta.', 'hoga!', 'rakhi:', 'likhenge.', 'mein', 'bolte,', 'lagta...', 'ji', 'lete.', 'baat.', 'hai...', 'hai.', 'banaya,', 'hai.', 'jaaniye,', 'gayi.', 'karo!', 'shodh', 'karna...', 'hai.']
d = json.load(open('words.json')); W = d['words']; i = 0; groups = []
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
json.dump(d, open('words.json', 'w'), ensure_ascii=False, indent=1)
for li in range(len(d['lines'])):
    ws = [w for w in W if w['line'] == li]; print('%6.2f-%6.2f %s' % (ws[0]['s'], ws[-1]['e'], d['lines'][li][:50]))
