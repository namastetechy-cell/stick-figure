// Screenshot one HTML page (served from shorts/) that sets window.__ready: node _lib/still.mjs <page path under shorts/> <out.png> <width> <height>
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [page, out, w, h] = process.argv.slice(2); const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(ok => srv.listen(0, ok)); const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: +w, height: +h } }); pg.on('pageerror', e => console.error('PAGE ERROR', e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/${page}`); await pg.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });
await pg.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => console.error('note: network not idle, shooting anyway')); await pg.screenshot({ path: path.resolve(out) }); await b.close(); srv.close(); console.log('wrote', out);
