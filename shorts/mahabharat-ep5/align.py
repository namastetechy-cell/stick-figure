# words.json from script.txt: each phrase pinned to a measured speech chunk of out/vo_tight.wav, words spread by length
import json, soundfile as sf
CH = "0.05-1.66 1.82-2.72 3.16-5.24 5.65-8.85 9.35-10.68 10.93-14.21 14.67-17.26 17.79-19.34 19.77-21.58 22.06-23.72 24.22-25.59 26.09-28.90 29.41-31.90 32.22-36.19 36.56-39.16 39.62-41.30 41.60-42.73 42.94-43.45 43.64-45.32 45.83-47.46 47.67-49.56 49.75-51.08 51.53-53.04 53.43-55.87 56.29-56.58 56.76-60.86 61.24-64.34 64.57-66.06 66.44-68.08 68.44-70.70"
CH = [tuple(map(float, c.split('-'))) for c in CH.split()]
ENDS = ['sirf', 'uthaayi...', 'pada!', 'kahani.', 'anusaar,', 'the.', 'aayi.', 'sarka.', 'li...', 'rahe.', 'diya:', 'hoga!', 'chuna.', 'tha.', 'kaha:', 'milegi.', 'karna...', 'unse', 'poochhna.', 'kinaare,', 'ek', 'se.', 'Ganga.', 'rakhi:', 'aap', 'jaaungi!', 'jaaniye,', 'thi,', 'vachan...', 'hai.']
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
