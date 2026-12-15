// Self-contained renderer for HTML/SVG shorts that expose window.renderAt(t), window.DEMO and window.__ready.
// usage: node _lib/render-felt.mjs <episode-dir> <out.mp4> [--scale=0.5] [--from=s] [--to=s] [--workers=4] [--stills=t1,t2,...] [--audio=file.wav] [--crf=25] [--landscape (1920x1080)]
// Serves the shorts/ folder, opens <episode-dir>/index.html in Chromium, screenshots every frame and pipes to ffmpeg.
import http from 'http'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process'; import { createRequire } from 'module';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const args = process.argv.slice(2), opt = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? '1']; }));
const [epDir, out] = args.filter(a => !a.startsWith('--')); if (!epDir || !out) { console.error('usage: render-felt.mjs <episode-dir> <out.mp4> [opts]'); process.exit(1); }
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), ep = path.relative(root, path.resolve(epDir));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(ok => srv.listen(0, ok)); const url = `http://127.0.0.1:${srv.address().port}/${ep}/index.html`;
const scale = +(opt.scale || 1), [BW, BH] = opt.landscape ? [1920, 1080] : [1080, 1920], W = Math.round(BW * scale / 2) * 2, H = Math.round(BH * scale / 2) * 2;
const browser = await chromium.launch();
async function openPage() { const pg = await browser.newPage({ viewport: { width: W, height: H } }); pg.on('pageerror', e => console.error('PAGE ERROR', e.message)); pg.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await pg.goto(url); await pg.waitForFunction(() => window.__ready === true, null, { timeout: 60000 }); await pg.evaluate(([w, h]) => { const s = document.getElementById('S'); s.setAttribute('width', w); s.setAttribute('height', h); }, [W, H]); return pg; }
const first = await openPage(); const demo = await first.evaluate(() => ({ ...window.DEMO, cues: window.CUES ? JSON.parse(JSON.stringify(window.CUES, (k, v) => k === 'words' ? undefined : v)) : null }));
const outDir = path.dirname(path.resolve(out)); fs.mkdirSync(outDir, { recursive: true });
if (demo.cues) fs.writeFileSync(path.join(path.resolve(epDir), 'cues.json'), JSON.stringify(demo.cues));
const shot = async (pg, t) => { await pg.evaluate(t => window.renderAt(t), t); return pg.screenshot({ type: 'jpeg', quality: 92 }); };
if (opt.stills) { for (const s of opt.stills.split(',')) { const t = +s; fs.writeFileSync(out.replace(/\.(mp4|jpg)$/, '') + `_${t.toFixed(2)}.jpg`, await shot(first, t)); } await browser.close(); srv.close(); console.log('stills done'); process.exit(0); }
const fps = demo.fps, f0 = Math.floor((+(opt.from || 0)) * fps), f1 = Math.ceil((opt.to != null ? +opt.to : demo.duration) * fps), N = f1 - f0;
const nw = Math.max(1, Math.min(+(opt.workers || 4), N)), chunk = Math.ceil(N / nw), tmp = fs.mkdtempSync(path.join(outDir, '.seg-')); console.log(`${N} frames @${fps}fps, ${W}x${H}, ${nw} workers`);
const t0 = Date.now(); let done = 0;
await Promise.all(Array.from({ length: nw }, async (_, k) => { const a = f0 + k * chunk, b = Math.min(f1, a + chunk); if (a >= b) return; const pg = k === 0 ? first : await openPage();
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(opt.crf || 25), '-pix_fmt', 'yuv420p', path.join(tmp, `s${k}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = new Promise(ok => ff.on('close', ok));
  for (let f = a; f < b; f++) { const buf = await shot(pg, f / fps); if (!ff.stdin.write(buf)) await new Promise(ok => ff.stdin.once('drain', ok)); if (++done % 60 === 0) console.log(`${done}/${N}  ${((Date.now() - t0) / done).toFixed(0)} ms/frame`); }
  ff.stdin.end(); await closed; }));
await browser.close(); srv.close();
const list = path.join(tmp, 'list.txt'); fs.writeFileSync(list, Array.from({ length: nw }, (_, k) => `file 's${k}.mp4'`).filter((_, k) => fs.existsSync(path.join(tmp, `s${k}.mp4`))).join('\n'));
const aud = opt.audio ? ['-ss', String(f0 / fps), '-i', path.resolve(opt.audio), '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '192k', '-shortest'] : [];
await new Promise((ok, no) => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, ...aud, '-c:v', 'copy', '-movflags', '+faststart', path.resolve(out)], { stdio: 'inherit' }).on('close', c => c ? no(new Error('ffmpeg ' + c)) : ok()));
fs.rmSync(tmp, { recursive: true }); console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(0) + 's');
