# words.json -> output/krishna-shastra-kyun-nahi.srt (one cue per caption line of the script, split at sentence ends)
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); J = json.load(open(os.path.join(HERE, 'words.json')))
ts = lambda t: f"{int(t // 3600):02}:{int(t % 3600 // 60):02}:{int(t % 60):02},{int(round(t % 1 * 1000)) % 1000:03}"
cues, cur = [], []
for w in J['words']:
    if cur and (w['line'] != cur[-1]['line'] or len(cur) >= 12): cues.append(cur); cur = []
    cur.append(w)
    if w['w'][-1] in '.?!': cues.append(cur); cur = []
if cur: cues.append(cur)
out = os.path.join(HERE, '../../output/krishna-shastra-kyun-nahi.srt')
with open(out, 'w') as f:
    for i, q in enumerate(cues, 1):
        end = q[-1]['e'] + .2
        if i < len(cues): end = min(end, cues[i][0]['s'] - .02)
        f.write(f"{i}\n{ts(q[0]['s'])} --> {ts(end)}\n{' '.join(w['w'] for w in q)}\n\n")
print(len(cues), 'cues ->', os.path.normpath(out))
