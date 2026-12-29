# 5 AM (Leo, 9:16, 25 s, no voiceover)
`film.js` draws every frame from time `t`; `audio/mix.py` synthesizes the original music and effects (writes `raw.wav`, then level to -14 LUFS as `mix.wav`).
Render: `npx hyperframes render . -o out.mp4 --fps 30 --quality high` (set `HYPERFRAMES_BROWSER_PATH` to a Chrome headless shell if needed).
