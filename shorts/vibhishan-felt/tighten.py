# Shrink every pause of 0.3 s or more in the source voiceover to KEEP seconds (the user asked to cut the half-second pauses).
import subprocess, re, json
SRC, OUT, KEEP = 'out/src_orig.mp3', 'out/src.wav', 0.12
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', SRC, '-af', 'silencedetect=noise=-35dB:d=0.3', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', log)]
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', SRC], capture_output=True, text=True).stdout)
segs, t = [], 0.0
for a, b in zip(st, en):
    if a < .05: t = max(t, b - .05); continue          # leading silence: keep 50 ms
    cut_a, cut_b = a + KEEP / 2, b - KEEP / 2
    if cut_b > cut_a: segs.append((t, cut_a)); t = cut_b
segs.append((t, dur))
f = ''.join(f'[0]atrim={a:.4f}:{b:.4f},asetpts=N/SR/TB,afade=t=in:d=0.01,afade=t=out:st={b - a - 0.012:.4f}:d=0.012[s{i}];' for i, (a, b) in enumerate(segs))
f += ''.join(f'[s{i}]' for i in range(len(segs))) + f'concat=n={len(segs)}:v=0:a=1[o]'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', f, '-map', '[o]', '-ar', '48000', '-ac', '1', OUT], check=True)
new = sum(b - a for a, b in segs); print(f'{len(segs)} pieces, {dur:.2f} s -> {new:.2f} s')
json.dump(segs, open('out/tighten_segs.json', 'w'))
