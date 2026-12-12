# Panchmukhi Hanuman: felt style test episode

A 47 s 9:16 test of the felt style kit (`../_lib/FELT.md`). Ram and Lakshman are bound in Paatal, five lamps hold Ahiravan's life, Hanuman takes the five-faced form and puts out all five at once.

Output: `output/panchmukhi-felt-test.mp4`

**No voiceover yet.** `words.json` holds *estimated* word timings (`make_timings.mjs`, from `script.txt`), so captions and cues follow a natural speaking pace. Music and SFX are synthesised by `audio.py`.

## Render
From `shorts/` (needs Node 18+, Playwright's Chromium, ffmpeg, Python 3 with numpy):
```bash
node panchmukhi-felt/make_timings.mjs                      # only while there is no real voice
node _lib/render-felt.mjs panchmukhi-felt /tmp/x.jpg --stills=1,20,30 --scale=0.5   # quick check; also writes cues.json
python3 panchmukhi-felt/audio.py                           # -> panchmukhi-felt/out/audio.wav
node _lib/render-felt.mjs panchmukhi-felt ../output/panchmukhi-felt-test.mp4 --audio=panchmukhi-felt/out/audio.wav
```
Options: `--scale=0.5` (preview size), `--from=` / `--to=` (seconds), `--workers=4`.

## Adding a real voice
1. Record or generate the narration of `script.txt` (e.g. ElevenLabs), save it as `out/vo.wav` (48 kHz).
2. Replace `words.json` with real word timings in the same shape: `{ duration, lines, words: [{ w, s, e, line }] }` (ElevenLabs "with timestamps" or Whisper word timestamps).
3. Re-run the render, then `audio.py` (it mixes `out/vo.wav` and ducks the music under it), then the final render.
