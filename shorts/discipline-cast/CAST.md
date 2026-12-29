# Discipline cast (motivational videos, English)

Fixed designs: reuse them, never restyle. All share one adult skeleton in `rig.js`: `fig(parent, key, pose, opts)`.

| key | Character | Signature |
|---|---|---|
| `hood` | The Hooded Man (lead) | chest ember = willpower, `opts.ember` 0..1 |
| `strug` | The Struggler | loose red tie, worn backpack |
| `today` / `future` | The Two Selves | same man: grey when he waits, navy + amber when he acts |
| `fight` | The Fighter | red headband, wrapped hands, no face |
| `shadow` | The Shadow (enemy) | grows with excuses, shrinks with action |

Light: cold blue = struggle, amber = action. Poses are in `POSE` (joint angles in degrees).
Sheets: `node render.js ../../output 2`
