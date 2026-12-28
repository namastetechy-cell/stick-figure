# Packaging Secrets (HyperFrames, 16:9)
Cardboard world + Barcode Man. Test cut: opening + secret 1 (pizza box), 47 s.

    npm install && pip install numpy scipy soundfile faster-whisper
    npm run build            # src/ -> assets/bundle.js
    python3 audio.py         # score + SFX + voice/voice.wav -> assets/mix.wav
    node stills.mjs /tmp/s 4.3,20.4      # check exact moments
    npx hyperframes@0.10.80 render . --output out/test.mp4 --fps 30 --workers 4

- `src/man.js` character rig, `src/props.js` packages and boxes, `src/main.js` scenes (all motion is a pure function of time)
- `voice/lines.txt` narration (Kokoro `am_michael`, speed 1.08), joined by `voice/build.py`; timings in `voice/words.json`
- All six packages are already modelled for the full film. `hyperframes lint` flags Math.random/Date.now inside bundled three.js/GSAP; the scene code uses neither.
