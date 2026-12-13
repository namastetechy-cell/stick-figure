# Word-level transcript of the source voiceover -> out/raw_words.json (faster-whisper)
import json, sys, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[2] if len(sys.argv) > 2 else 'small', device='cpu', compute_type='int8')
audio = np.fromfile(sys.argv[1], dtype=np.int16).astype(np.float32) / 32768  # 16 kHz mono s16le PCM
segs, info = m.transcribe(audio, language='hi', word_timestamps=True, vad_filter=False, initial_prompt='Hinglish narration in Roman script about Shri Krishna.')
W = [{'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)} for s in segs for w in s.words]
json.dump(W, open('out/raw_words.json', 'w'), ensure_ascii=False, indent=0); print(len(W), 'words')
print(' '.join(f"{w['w']}[{w['s']:.1f}]" for w in W))
