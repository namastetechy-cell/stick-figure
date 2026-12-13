# Shri Krishna ne shastra kyun nahi uthaya? (felt style)

80.9 s, 9:16, Hinglish. Udyog Parv: Duryodhan and Arjun come to Dwarka. Krishna wakes and sees Arjun first, and offers the Narayani army or himself, unarmed. Arjun picks Krishna. Ends on the chariot and the Gita.
Output: `output/krishna-shastra-kyun-nahi.mp4` (+ `.srt`).

Style: `../_lib/felt.part.js`, characters from `../_lib/felt-cast.part.js`:
- **Krishna**: blue, peacock-feather crown, garland, flute
- **Arjun**: white dhoti, green sash, bow
- **Duryodhan**: maroon, mustache, gada
- plus Narayani soldiers, horses, chariot and scale

## Voice
User-supplied voiceover (`out/src.mp3`, not committed). `prep.py` drops the spoken "Narrator" at the start (cut at 1.08 s) and stops after "…jeeta jaata hai" (79.30 s), before the narration repeats. It writes `out/vo.wav` and `words.json`.
Word times come from faster-whisper (`transcribe.py`, sections it skipped were re-run on their own), with the text corrected by hand into Roman Hinglish in `prep.py`.

## Rebuild (from `shorts/`)
```bash
python3 krishna-felt/prep.py
node _lib/render-felt.mjs krishna-felt /tmp/k.jpg --stills=5 --scale=0.5     # writes cues.json
python3 krishna-felt/audio.py                                               # BGM + SFX + voice -> out/audio.wav
node _lib/render-felt.mjs krishna-felt ../output/krishna-shastra-kyun-nahi.mp4 --audio=krishna-felt/out/audio.wav
python3 krishna-felt/srt.py
```
BGM (all synthesised in `audio.py`): tanpura drone in D, bansuri phrases in raag Yaman colour, soft tabla, a low pulse under the choice scene, a swell into the ending, plus shankh, bells and small effects. Music ducks under the voice.
