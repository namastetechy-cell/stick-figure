# Felt style kit

A stitched-felt / fabric cut-out look for the HTML+SVG shorts. Files:

| File | What |
|---|---|
| `felt.part.js` | The look: felt pieces, stitches, ribbon titles, button, diya lamps, embers, sunburst, light rays, camera, blur transitions, film grain, vignette, karaoke captions |
| `felt-cast.part.js` | Jointed felt puppets: `feltHuman` (Ram, Lakshman, Ahiravan…), `feltHanuman`, `feltPanchmukhi`, plus heads (lion, eagle, boar, horse), weapons and props |
| `render-felt.mjs` | Self-contained renderer: serves `shorts/`, screenshots every frame in Chromium (Playwright), encodes with ffmpeg, muxes audio |
| `fonts/` | Poppins (SIL Open Font License, `fonts/OFL.txt`) |

Load order in an episode's `index.html`: `base.part.js` → `felt.part.js` → `felt-cast.part.js` → `main.js` (see `../panchmukhi-felt/`).

## How the look is built
Every piece made by `felt(parent, pathD, fill, opts)` is drawn in four layers:
1. flat fill with a darker edge
2. a fibre texture (a tiled canvas of short light/dark strokes, so it moves with the piece)
3. a top-light / bottom-dark shading gradient
4. a dashed "stitch" line inset from the edge

Groups such as a whole character get `filter: url(#fSh)`, a soft drop shadow that lifts them off the background like a paper or felt cut-out. A full-frame grain that changes every frame and a vignette finish it.

## Motion
- Puppets: each arm is shoulder → elbow → hand groups. `rig.upd(t, { aL, bL, aR, bR, look, mood, tilt })`; angle 0 hangs down, positive swings outward/up. Eyes blink on their own.
- Camera: `camAt(sceneCam, t, [[t, x, y, zoom], …])` eases between framings (push-ins, pans to a face).
- Scenes cross-fade with a blur (`setBlur`); titles drop in with `titleAt`.
- Captions: `karaoke(words)` turns the spoken word gold as it is said.

## New character
Copy a `feltHuman({...})` call with new colours and options (`crown`, `hood`, `mustache`, `tilak`, `bound`, `weapon`), or build from `felt` / `feltEll` / `feltStroke` pieces in the same local coordinates (feet at y=0, head near y=-800).
