# नल और नील: राम सेतु (felt style, 16:9)

1920×1080 felt-cutout episode for MythoChapters. The Hindi voiceover is `nal_aur_neel.mp3` (88.8 s).

## Pipeline (run from `shorts/`)
1. `python3 setu-felt/transcribe.py out/src16.pcm`, run inside `setu-felt/`. Whisper skipped 50–69 s and the ending, so those two stretches were transcribed again on their own and merged into `out/raw_words.json`.
2. `python3 setu-felt/prep.py`: writes `out/vo.wav` and `words.json` (aligned to `script.txt`).
3. `node _lib/render-felt.mjs setu-felt /tmp/s.jpg --landscape --scale=0.5 --stills=10,30`: preview stills (this also writes `cues.json`).
4. `python3 setu-felt/audio.py`: Bhupali score, sea bed and SFX, written to `out/audio.wav`.
5. `python3 setu-felt/srt.py`: writes `output/nal-neel-ram-setu.srt`.
6. `node _lib/render-felt.mjs setu-felt ../output/nal-neel-ram-setu.mp4 --landscape --audio=setu-felt/out/audio.wav`

The cast is in `_lib/setu-cast.part.js`; the sheets are in `cast.html?sheet=1..6`, saved to `output/setu-characters/`.
