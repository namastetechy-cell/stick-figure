# मंदोदरी: रावण से विवाह से पहले कौन थीं? (felt style)

82 s, 9:16, Hindi, with Devanagari karaoke captions. Covers:
- Mandodari's parents (Maya Danav and the apsara Hema, from Valmiki Uttar Kand)
- the meeting in the forest and the marriage
- Maya's gift of a divine shakti, and Meghnad (Indrajit)
- the later folk tale of the frog curse, flagged as not in Valmiki
- Hanuman taking her for Sita in Sundar Kand
- her urging Ravan towards dharma

Output: `output/mandodari-kaun-thin.mp4` (+ `.srt`).

Style: `../_lib/felt.part.js` and `../_lib/felt-cast.part.js`. The episode's own cast is in `../_lib/mandodari-cast.part.js`:
- **Mandodari**: cute, with a big head, big shiny eyes, lashes, blush, tiara, nath, jhumke, a lehenga and a pallu
- **Hema**: apsara, teal, with a veil
- **Maya Danav**: violet skin, white beard and bun, small horns, an architect's divider
- **Meghnad**: as a child
- **Ravan** and **Hanuman**: from the shared kit
- props: frog, thought bubble, shakti spear, vajra, book

`feltHuman` gained these options (unused options leave old episodes unchanged):
- `skirt` / `border` / `pallu`
- `hair: 'long'`, `veil`, `tiara`
- `bindi`, `nath`, `jhumka`, `blush`
- `cute` (big shiny eyes), `lashes`, `headScale`
- `beard`, `horns`

## Hindi text
`index.html` maps the family name `Poppins` to Baloo 2 (`_lib/fonts/Baloo2-Deva-*.woff2`, OFL) for the Devanagari range, using `unicode-range`. So every kit helper (ribbon titles, captions, tags) renders Hindi without changes.

## Voice
User-supplied voiceover (`out/src.mp3`, not committed). The speaker labels aren't spoken. `transcribe.py` (faster-whisper medium) gives word times. `prep.py` lines the script (`script.txt`, Devanagari) up against Whisper's words letter by letter, so the captions show the script's spelling at Whisper's timing. It also adds a 0.3 s lead-in and writes `out/vo.wav` and `words.json`.

## Rebuild (from `shorts/`)
```bash
ffmpeg -i mandodari-felt/out/src.mp3 -ar 16000 -ac 1 -f s16le mandodari-felt/out/src16.pcm
(cd mandodari-felt && python3 transcribe.py out/src16.pcm medium)
python3 mandodari-felt/prep.py
node _lib/render-felt.mjs mandodari-felt /tmp/m.jpg --stills=5 --scale=0.5      # writes cues.json
python3 mandodari-felt/audio.py
node _lib/render-felt.mjs mandodari-felt ../output/mandodari-kaun-thin.mp4 --audio=mandodari-felt/out/audio.wav
python3 mandodari-felt/srt.py
```
`cast.html` shows the cast side by side, for checking designs: `node _lib/still.mjs mandodari-felt/cast.html out.png 1080 1920`.

Music (all synthesised in `audio.py`):
- tanpura drone in D
- bansuri phrases in raag Bhimpalasi colour
- santoor-style plucks for the folk-tale magic
- tabla in the warm and wedding scenes
- a swell into the ending
- sound effects: thunder for the curse, a puff and a croak for the frog, hearts, a shankh and bells
