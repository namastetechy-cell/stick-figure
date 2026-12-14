# ऋषि मार्कंडेय: यमराज को लौटाने वाला बालक (felt style)

95 s, 9:16, Hindi, with Devanagari karaoke captions. The voiceover is cut at 92.2 s (`CUT_OUT` in `prep.py`): the Hindi narration ends there, and the English talk after it is left out.

Scenes:
1. Hook: the boy holding the Shivling while Yama looms
2. Mrikandu and Marudvati's tapasya
3. Shiva appears (calm form)
4. The choice: a long life without virtue, or a wise son who lives only 16 years
5. Mrikandu chooses the virtuous son
6. Markandeya's birth; a child devotee
7. The 16th year arrives (counter 13→16); the parents are sad
8. Markandeya, unafraid, sits in puja
9. Yama on his buffalo throws the noose; the boy holds the Shivling, and the noose falls on both
10. Shiva bursts out of the lingam in fury and stops Yama
11. Kalantaka
12. The boon: "always 16, Chiranjeevi"
13. The Markandeya Purana and Devi Mahatmya scroll
14. Finale and end card

Output: `output/markandeya-chiranjeevi.mp4` (+ `.srt`).

**Cast** (`../_lib/markandeya-cast.part.js`, the `feltFig` builder): every character has their own build, head, eyes, hair and beard (see `cast.html?sheet=1..4`).

**Staging helpers** in `main.js`:
- `kneeler()` seats a figure on a mat: it is clipped at the floor line.
- `armLayer()` lifts the figure's arms above a prop, for the hug around the lingam.
- `scr()` gives screen positions, used by the rope and noose in the hud layer.

**Audio** (`audio.py`):
- Music:
  - tanpura drone
  - a warm string pad that follows each scene's chord
  - a choir "aah" in the divine scenes
  - bansuri phrases and santoor
- Ambience: birds in the ashram, crickets at night.
- Percussion: tabla, plus nagara and damru for Yama and Kalantaka.
- A light hall reverb on the music.
- Whooshes are soft and sit at −30 dB.

Rebuild (from `shorts/`):
```bash
python3 markandeya-felt/prep.py
node _lib/render-felt.mjs markandeya-felt /tmp/s.jpg --stills=5 --scale=0.5      # writes cues.json
python3 markandeya-felt/audio.py
node _lib/render-felt.mjs markandeya-felt ../output/markandeya-chiranjeevi.mp4 --audio=markandeya-felt/out/audio.wav
python3 markandeya-felt/srt.py
```
