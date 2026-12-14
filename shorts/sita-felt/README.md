# माता सीता ने धरती में समा जाना क्यों चुना? (felt style)

84 s, 9:16, Hindi, with Devanagari karaoke captions. Covers, from Valmiki's Uttar Kand:
- Valmiki brings Sita and Lav-Kush to Ram's court and swears she is pure
- Ram asks her to take the oath before the people
- the memory of the Agni Pariksha
- Sita's oath; the earth opens; a divine throne rises and Mother Earth takes her into her lap
- flashback: Janak finds baby Sita in a ploughed field
- Ram's grief; Sita chose dignity over another test; "sometimes silence is the greatest answer"

Output: `output/sita-dharti-mein-kyun.mp4` (+ `.srt`).

Cast is in `../_lib/sita-cast.part.js`:
- **Sita**: deliberately unlike Mandodari. A plain orange saree (`plain`: no gem border), a simple bindi, `sindoor` in the parting, and no crown, nose ring or jewellery.
- **Ram**, **Valmiki** (saffron, white beard and bun, staff), **Lav** and **Kush** (children with bows)
- **Bhudevi**: Mother Earth, in a green saree, holding a lotus
- **Janak**, with a plough
- props: golden throne, baby in cloth, rows of courtiers

The earth crack is `crackD(k)`, which opens as k goes from 0 to 1.

Pipeline is the same as `../mandodari-felt` (see its README):
- `transcribe.py`, then a re-run of 39.4–49.6 s, which Whisper had skipped
- `prep.py`, which aligns the script letter by letter; one hand-set start for "यदि"
- `cues.mjs`, `main.js`, `audio.py`, `srt.py`
- `cast.html` is the cast line-up

Rebuild (from `shorts/`):
```bash
python3 sita-felt/prep.py
node _lib/render-felt.mjs sita-felt /tmp/s.jpg --stills=5 --scale=0.5      # writes cues.json
python3 sita-felt/audio.py
node _lib/render-felt.mjs sita-felt ../output/sita-dharti-mein-kyun.mp4 --audio=sita-felt/out/audio.wav
python3 sita-felt/srt.py
```
