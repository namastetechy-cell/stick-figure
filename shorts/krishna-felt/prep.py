# Trim the source voiceover (drop the spoken "Narrator" at the start, stop after 1:19) -> out/vo.wav (48 kHz),
# and build words.json from the hand-corrected Roman transcript + Whisper word starts (transcribe.py, chunk re-runs).
import json, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
CUT_IN, CUT_OUT, LEAD, TAIL = 1.08, 79.30, 0.25, 2.4      # source seconds; LEAD = silence before the first word
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(CUT_IN), '-to', str(CUT_OUT), '-i', 'out/src.mp3', '-af', f'adelay={int(LEAD*1000)},afade=t=out:st={CUT_OUT-CUT_IN+LEAD-.08:.3f}:d=0.08', '-ar', '48000', '-ac', '1', 'out/vo.wav'], check=True)
# (word, source start). Line ends carry the source end of the last word.
L = [
 ([('Mahabharat', 1.14), ('ke', 1.8), ('yuddh', 1.9), ('mein', 2.3), ('Shri', 2.5), ('Krishna', 2.7), ('ne', 3.1), ('shastra', 3.3), ('kyun', 3.9), ('nahi', 4.2), ('uthaya?', 4.4)], 4.95),
 ([('Jabki', 5.4), ('woh', 5.8), ('sabse', 5.9), ('shaktishaali', 6.4), ('yoddha', 7.1), ('maane', 7.4), ('jaate', 7.6), ('the.', 7.9)], 8.15),
 ([('Udyog', 8.3), ('Parv', 9.2), ('ke', 9.5), ('anusaar,', 9.6), ('yuddh', 10.2), ('se', 10.9), ('pehle', 11.0), ('Duryodhan', 11.4), ('aur', 12.1), ('Arjun', 12.4), ('dono', 12.8), ('sahayata', 13.5), ('maangne', 14.0), ('Dwarka', 14.4), ('pahunche.', 14.98)], 15.7),
 ([('Shri', 15.88), ('Krishna', 16.2), ('so', 16.58), ('rahe', 16.9), ('the.', 17.16), ('Duryodhan', 17.52), ('sirhane', 18.40), ('baithe', 18.86), ('aur', 19.32), ('Arjun', 19.76), ('charanon', 20.30), ('ke', 20.74), ('paas.', 20.94),
   ('Shri', 21.78), ('Krishna', 22.02), ('jaage', 22.32), ('to', 22.76), ('unki', 23.22), ('nazar', 23.52), ('pehle', 23.98), ('Arjun', 24.42), ('par', 24.80), ('padi.', 24.96)], 25.3),
 ([('Vasudev,', 25.4), ('main', 26.8), ('pehle', 27.1), ('aaya', 27.5), ('hoon,', 27.7), ('isliye', 28.4), ('sahayata', 28.8), ('par', 29.3), ('pehla', 29.5), ('adhikaar', 29.9), ('mera', 30.4), ('hai.', 30.9)], 31.2),
 ([('Tum', 31.4), ('pehle', 32.1), ('aaye,', 32.5), ('yeh', 33.1), ('sach', 33.4), ('hai', 33.6), ('Duryodhan,', 33.8), ('par', 34.8), ('maine', 35.0), ('pehle', 35.4), ('Arjun', 35.7), ('ko', 36.2), ('dekha.', 36.4),
   ('Isliye', 37.1), ('main', 37.8), ('dono', 38.0), ('ki', 38.3), ('sahayata', 38.5), ('karunga.', 38.9)], 39.5),
 ([('Ek', 39.8), ('or', 40.1), ('meri', 40.3), ('vishaal', 40.6), ('Narayani', 41.2), ('sena', 41.7), ('hai,', 42.1), ('aur', 42.7), ('doosri', 43.06), ('or', 43.48), ('main', 43.92), ('akela,', 44.18), ('jo', 45.0), ('yuddh', 45.28), ('mein', 45.64), ('shastra', 45.86), ('nahi', 46.30), ('uthaunga.', 46.58)], 47.18),
 ([('Arjun', 47.3), ('chhote', 48.0), ('hain,', 48.5), ('isliye', 49.0), ('pehle', 49.5), ('woh', 50.0), ('chunenge.', 50.2)], 50.8),
 ([('Keshav,', 51.1), ('mujhe', 52.1), ('keval', 52.4), ('aap', 52.8), ('chahiye.', 53.2)], 53.75),
 ([('Aur', 54.1), ('Duryodhan', 54.3), ('khushi', 55.2), ('khushi', 55.4), ('poori', 55.7), ('sena', 56.2), ('lekar', 56.6), ('laut', 57.0), ('gaye.', 57.3)], 57.75),
 ([('Yaani', 58.0), ('Shri', 58.3), ('Krishna', 58.6), ('ne', 58.9), ('dono', 59.1), ('pakshon', 59.6), ('ke', 60.1), ('saath', 60.2), ('nyay', 60.4), ('kiya,', 60.8), ('aur', 61.1), ('yahi', 61.7), ('chunaav', 62.0), ('bata', 62.3), ('gaya,', 62.6),
   ('kise', 63.2), ('shakti', 63.7), ('chahiye', 64.1), ('thi,', 64.4), ('aur', 65.0), ('kise', 65.2), ('maargdarshan.', 65.5)], 66.4),
 ([('Shri', 66.8), ('Krishna', 67.15), ('ne', 67.5), ('shastra', 67.7), ('nahi', 68.1), ('uthaya,', 68.4), ('par', 69.2), ('Arjun', 69.3), ('ke', 69.7), ('saarthi', 69.9), ('bane,', 70.4), ('aur', 71.1), ('usi', 71.2), ('rath', 71.5), ('par', 71.7), ('Gita', 72.1), ('ka', 72.6), ('updesh', 72.8), ('diya.', 73.3)], 73.8),
 ([('Kyunki', 74.1), ('kabhi-kabhi', 74.4), ('yuddh,', 75.2), ('shastra', 76.1), ('se', 76.5), ('nahi,', 76.7), ('sahi', 77.1), ('disha', 77.8), ('se', 78.2), ('jeeta', 78.4), ('jaata', 78.7), ('hai.', 79.0)], 79.25),
]
sh = lambda t: round(t - CUT_IN + LEAD, 3)
words = []
for li, (ws, end) in enumerate(L):
    for k, (w, s) in enumerate(ws):
        e = ws[k + 1][1] - .02 if k + 1 < len(ws) else end
        words.append({'w': w, 's': sh(s), 'e': sh(min(e, s + .9)), 'line': li})
dur = round(CUT_OUT - CUT_IN + LEAD + TAIL, 3)
lines = open('script.txt').read().strip().split('\n'); assert len(lines) == len(L)
for li, (ws, _) in enumerate(L): assert [w for w, _ in ws] == lines[li].split(), (li, lines[li])
json.dump({'duration': dur, 'voice_end': sh(CUT_OUT), 'lines': lines, 'words': words}, open('words.json', 'w'), indent=1)
print('vo', sh(CUT_OUT), 's; video', dur, 's;', len(words), 'words')
