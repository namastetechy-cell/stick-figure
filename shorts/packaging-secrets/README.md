# Packaging Secrets (HyperFrames, 16:9)
Cardboard world + Barcode Man, for Why Minutes Daily. Full film, 179 s, on the supplied voiceover (`voice/wmd.wav`).

    npm install && pip install numpy scipy soundfile faster-whisper
    npm run build            # src/ -> assets/bundle.js
    python3 audio.py         # score + SFX + voice/voice.wav -> assets/mix.wav
    node stills.mjs /tmp/s 4.3,20.4      # check exact moments
    npx hyperframes@0.10.80 render . --output out/test.mp4 --fps 30 --workers 4

- `src/man.js` character rig; `src/props.js`, `src/props2.js` packages and boxes; `src/main.js` opening, pizza, transitions, subscribe button; `src/scenes.js` secrets 2-6 and the ending. All motion is a pure function of time.
- Opening and pizza were animated to an earlier narration; `WARP` in `main.js` maps the voiceover onto that clock.
- `voice/align.py` word timings, `voice/srt.py` subtitles. `sheet.sh` makes contact sheets.
- `hyperframes lint` flags Math.random/Date.now inside bundled three.js/GSAP; the scene code uses neither.
