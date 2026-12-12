// Estimated word timings (no voice yet): words.json in the same shape the voiced episodes use.
// Replace words.json with real timings (ElevenLabs with-timestamps / Whisper) once a voiceover exists.
import fs from 'fs'; import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const lines = fs.readFileSync(path.join(here, 'script.txt'), 'utf8').trim().split('\n').map(s => s.trim()).filter(Boolean);
const words = []; let t = 0.35;
lines.forEach((ln, li) => { for (const w of ln.split(/\s+/)) { const core = w.replace(/[^A-Za-z]/g, ''); const d = 0.13 + core.length * 0.052;
  words.push({ w, s: +t.toFixed(3), e: +(t + d).toFixed(3), line: li }); t += d + 0.04;
  if (/\.\.\.$/.test(w)) t += 0.55; else if (/[.!?]$/.test(w)) t += 0.42; else if (/[,:]$/.test(w)) t += 0.2; } t += 0.35; });
fs.writeFileSync(path.join(here, 'words.json'), JSON.stringify({ duration: +t.toFixed(3), estimated: true, lines, words }, null, 1));
console.log('words', words.length, 'duration', t.toFixed(2));
