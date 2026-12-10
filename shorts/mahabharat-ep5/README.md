Source for output/mahabharat-ep5-shantanu-ganga.mp4. Copy to mg-styles-15/demos/vyas5 (and _lib to demos/_lib), add vo.mp3 + fonts/Poppins-{Black,Bold,SemiBold}.ttf, then:
python3 tighten.py vo.mp3 && python3 align.py && (dump cues.json from cues.mjs) && python3 music.py && python3 audio.py && node harness/render.mjs demos/vyas5
