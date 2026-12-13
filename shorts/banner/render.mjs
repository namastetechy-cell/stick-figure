// node shorts/banner/render.mjs <out.png> [--guides]
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), out = path.resolve(process.argv[2]), guides = process.argv.includes('--guides');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(ok => srv.listen(0, ok)); const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 2560, height: 1440 } }); pg.on('pageerror', e => console.error('PAGE ERROR', e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/banner/index.html${guides ? '?guides=1' : ''}`); await pg.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });
await pg.screenshot({ path: out }); await b.close(); srv.close(); console.log('wrote', out);
