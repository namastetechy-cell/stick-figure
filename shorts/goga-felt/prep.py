# Source voiceover -> out/vo.wav (48 kHz, short lead-in) and words.json.
# Caption words are the script (script.txt, Devanagari); their times come from the Whisper words (transcribe.py)
# by aligning the two texts letter by letter, so spelling differences in Whisper's output don't matter.
import json, os, re, subprocess, difflib
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
LEAD, TAIL = 0.30, 2.8
# The line "और सबसे सुंदर बात? ... दोनों आस्थाएँ साथ झुकती हैं।" is left out, as asked: cut [CA, CB) at the middle of the pauses around it.
CA, CB = 74.72, 84.22
src_full = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'out/src.mp3'], capture_output=True, text=True).stdout)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/src.mp3', '-filter_complex',
  f'[0]atrim=0:{CA},asetpts=N/SR/TB[a];[0]atrim={CB},asetpts=N/SR/TB[b];[a][b]acrossfade=d=0.04[c];[c]adelay={int(LEAD*1000)}', '-ar', '48000', '-ac', '1', 'out/vo.wav'], check=True)
src_dur = src_full - (CB - CA)
RAW = []
for w in json.load(open('out/raw_words.json')):
    if CA <= w['s'] < CB: continue
    if w['s'] >= CB: w = {**w, 's': w['s'] - (CB - CA), 'e': w['e'] - (CB - CA)}
    RAW.append(w)
key = lambda s: re.sub(r'[^ऀ-ॿ]', '', s).replace('़', '')   # letters only, nukta ignored
# whisper side: one entry per letter -> (word start, word end, fraction through word)
A, AT = [], []
for w in RAW:
    k = key(w['w'])
    for i, ch in enumerate(k): A.append(ch); AT.append(w['s'] + (w['e'] - w['s']) * i / max(1, len(k)))
lines = open('script.txt').read().strip().split('\n')
SW = [(li, w) for li, l in enumerate(lines) for w in l.split()]
B, BI = [], []
for j, (_, w) in enumerate(SW):
    for ch in key(w): B.append(ch); BI.append(j)
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
first = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n): first.setdefault(BI[b + k], AT[a + k])
# fill words with no matched letter by interpolation
starts = [first.get(j) for j in range(len(SW))]
for j in range(len(SW)):
    if starts[j] is None:
        p = next(starts[i] for i in range(j - 1, -1, -1) if starts[i] is not None); q = next((starts[i] for i in range(j + 1, len(SW)) if starts[i] is not None), p + .4)
        starts[j] = (p + q) / 2
OVR = {}   # hand fixes (source seconds)
for j, (li, w) in enumerate(SW):
    if (li, w) in OVR: starts[j] = OVR[(li, w)]
ends = {w['s']: w['e'] for w in RAW}
voice_end = RAW[-1]['e']
words = []
for j, (li, w) in enumerate(SW):
    s = starts[j]; nxt = starts[j + 1] if j + 1 < len(SW) else voice_end + .3
    w = w.replace('...', '…')
    words.append({'w': w, 's': round(s + LEAD, 3), 'e': round(min(nxt - .02, s + .9) + LEAD, 3), 'line': li})
dur = round(src_dur + LEAD + TAIL, 3)
json.dump({'duration': dur, 'voice_end': round(voice_end + LEAD, 3), 'lines': lines, 'words': words}, open('words.json', 'w'), ensure_ascii=False, indent=1)
print('video', dur, 's;', len(words), 'words; unmatched', sum(1 for j in range(len(SW)) if j not in first))
for li in range(len(lines)): print(li, ' '.join(f"{w['w']}[{w['s']:.2f}]" for w in words if w['line'] == li))
