# Gogaji: नागों के रक्षक (felt style, 16:9)

1920×1080 felt-cutout episode for MythoChapters. The Hindi voiceover is `goga_ji.mp3`, with the Jahar Veer / Jahar Peer line (74.72–84.22 s) cut out by `prep.py`.

## Pipeline (run from `shorts/`)
1. `python3 goga-felt/transcribe.py`: faster-whisper word times, written to `out/raw_words.json`
2. `python3 goga-felt/prep.py`: cuts the removed line, aligns the words to `script.txt`, and writes `out/vo.wav` and `words.json`
3. `node _lib/render-felt.mjs goga-felt /tmp/s.jpg --landscape --scale=0.5 --stills=10,30`: preview stills (this also writes `cues.json`)
4. `python3 goga-felt/audio.py`: Rajasthani score plus SFX under the voice, written to `out/audio.wav`
5. `python3 goga-felt/srt.py`: writes `output/goga-ji-nagon-ke-rakshak.srt`
6. `node _lib/render-felt.mjs goga-felt ../output/goga-ji-nagon-ke-rakshak.mp4 --landscape --audio=goga-felt/out/audio.wav`

## Files
- `cast.html`/`cast.js`: the character sheets (`output/goga-characters/`)
- `index.html`/`main.js`: 13 scenes, timed from `cues.mjs`
- `assets/gogamedi.jpg`: the real Gogamedi dham photo, by Sharmaji8 / Wikimedia Commons, CC BY-SA 4.0. The credit is shown on screen and must also go in the YouTube description (see `assets/CREDITS.txt`).
