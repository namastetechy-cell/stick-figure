Source for output/ganesh-mahabharat-lekhak.mp4. To render, copy this folder to mg-styles-15/demos/vyas (and _lib to demos/_lib), add vo.mp3 plus fonts/Poppins-{Black,Bold,SemiBold}.ttf, then:
python3 vo_prep.py vo.mp3 && python3 align_chunks.py && (dump cues.json) && python3 audio.py && node harness/render.mjs demos/vyas
