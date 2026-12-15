// ============================================================ FELT KIT: stitched felt / fabric cut-out look
// Needs base.part.js (el, G, tf, f3, lerp, inv, clamp, E, rng, cmix, meas, vis, defs, S).
// Every piece is: soft drop shadow (on the group) + flat fill + fibre texture + bottom shading + dashed stitch inset.
// API:
//   felt(p, d, fill, o)            one felt piece from a path d. o: {tex, shade, stitch, sw, dash, inset, edge, op}
//   feltCirc / feltEll / feltRect  shortcuts
//   seam(p, d, col, o)             a dashed stitch along an open path (decor lines, seams)
//   gem(p, x, y, r, col)           bead / jewel
//   ribbonTitle(p, str, o)         notched felt banner title card (+ optional small subtitle); titleAt(g, t, t0, t1)
//   feltButton(p, str, o)          rounded felt button (FOLLOW etc.)
//   lamp(p, o)                     clay diya with flickering flame + glow; .upd(t, lit 0..1, smokeT)
//   embers(p, n, seed, o)          floating dust / sparks; returns upd(t)
//   sunburst(p, o)                 stitched golden wheel; returns {g, upd(t)}
//   rayFan(p, cx, cy, o)           soft light rays; returns upd(t)
//   camAt(g, t, keys)              camera: keys [[t, x, y, zoom, rot?]] eased, frames (x, y) at screen centre
//   blurOf(u)                      'url(#fB..)' for a 0..1 defocus amount, or null
//   grain() / vignette()           full-frame film grain + vignette overlays (call after all scenes)
//   karaoke(words, o)              word-highlight captions; returns caps(t)
//   shade(hex, k)                  darken (k<0) / lighten (k>0) a colour
// frame size from the page's viewBox (1080x1920 portrait by default, 1920x1080 for 16:9 episodes)
const [FW, FH] = (S.getAttribute('viewBox') || '0 0 1080 1920').split(/[\s,]+/).slice(2).map(Number);
const FELT = { ink: '#2A1418', gold: '#E2A93B', goldD: '#A86F16', goldL: '#F8D77A', maroon: '#5A1420', red: '#A8202E', cream: '#F3E2C2', teal: '#1E5C5A', tealD: '#0E2E30', silver: '#C9CED6' };
const shade = (h, k) => k < 0 ? cmix(h, '#140608', -k) : cmix(h, '#FFF6E6', k);

// ---------- defs: fibre texture pattern, shading gradient, shadows, blurs, glows
(function feltDefs() {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'); const r = rng(7);
  for (let i = 0; i < 5200; i++) { const a = r() * Math.PI * 2, l = 2 + r() * 7, px = r() * N, py = r() * N; const light = r() < .5;
    x.strokeStyle = light ? `rgba(255,248,235,${.05 + r() * .13})` : `rgba(20,6,8,${.06 + r() * .16})`; x.lineWidth = .6 + r() * .9;
    for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { x.beginPath(); x.moveTo(px + ox, py + oy); x.lineTo(px + ox + Math.cos(a) * l, py + oy + Math.sin(a) * l); x.stroke(); } }
  for (let i = 0; i < 2600; i++) { x.fillStyle = r() < .5 ? `rgba(255,250,240,${r() * .14})` : `rgba(0,0,0,${r() * .16})`; x.fillRect(r() * N, r() * N, 1.2, 1.2); }
  const url = cv.toDataURL('image/png');
  const pat = el('pattern', { id: 'feltN', width: N, height: N, patternUnits: 'userSpaceOnUse' }, defs); el('image', { href: url, width: N, height: N }, pat);
  // coarse grain for the full-frame overlay
  const cg = document.createElement('canvas'); cg.width = cg.height = 512; const y = cg.getContext('2d'); const id = y.createImageData(512, 512);
  for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 34; } y.putImageData(id, 0, 0);
  const pg = el('pattern', { id: 'grainN', width: 512, height: 512, patternUnits: 'userSpaceOnUse' }, defs); el('image', { href: cg.toDataURL('image/png'), width: 512, height: 512 }, pg);
  const lg = el('linearGradient', { id: 'feltShade', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  [['0', '#FFFFFF', .10], ['.45', '#FFFFFF', 0], ['1', '#000000', .26]].forEach(([o, c_, a]) => el('stop', { offset: o, 'stop-color': c_, 'stop-opacity': a }, lg));
  const sh = el('filter', { id: 'fSh', x: '-20%', y: '-20%', width: '140%', height: '150%' }, defs); el('feDropShadow', { dx: 0, dy: 10, stdDeviation: 7, 'flood-color': '#12040A', 'flood-opacity': .55 }, sh);
  const sh2 = el('filter', { id: 'fShS', x: '-20%', y: '-20%', width: '140%', height: '150%' }, defs); el('feDropShadow', { dx: 0, dy: 4, stdDeviation: 3, 'flood-color': '#12040A', 'flood-opacity': .6 }, sh2);
  for (const b of [2, 5, 10, 18]) { const f = el('filter', { id: 'fB' + b, x: '-10%', y: '-10%', width: '120%', height: '120%' }, defs); el('feGaussianBlur', { stdDeviation: b }, f); }
  const gl = el('filter', { id: 'fGlow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs); el('feGaussianBlur', { stdDeviation: 14 }, gl);
  const rg = (id, stops) => { const g = el('radialGradient', { id }, defs); stops.forEach(([o, c_, a]) => el('stop', { offset: o, 'stop-color': c_, 'stop-opacity': a }, g)); };
  rg('gWarm', [['0', '#FFE6A0', .95], ['.35', '#FFB648', .45], ['1', '#FF8A1E', 0]]);
  rg('gTeal', [['0', '#9FFFE8', .8], ['.4', '#3FD6B8', .3], ['1', '#1E9C88', 0]]);
  rg('gWhite', [['0', '#FFFFFF', 1], ['.4', '#FFF4D6', .55], ['1', '#FFE7A8', 0]]);
  rg('gRed', [['0', '#FF5A4A', .7], ['.5', '#C21E2E', .25], ['1', '#7A0E1A', 0]]);
  rg('gVign', [['0', '#000000', 0], ['.62', '#000000', 0], ['1', '#0A0204', .78]]);
  const fl = el('linearGradient', { id: 'gFlame', x1: 0, y1: 1, x2: 0, y2: 0 }, defs);
  [['0', '#FF7A1A'], ['.55', '#FFC23A'], ['1', '#FFF3B0']].forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, fl));
})();

// ---------- core piece
function felt(p, d, fill, o = {}) {
  const g = G(p); if (o.op != null) g.setAttribute('opacity', o.op);
  const base = el('path', { d, fill }, g); if (o.edge !== false) { base.setAttribute('stroke', o.edge || shade(fill, -.35)); base.setAttribute('stroke-width', o.ew || 2.5); base.setAttribute('stroke-linejoin', 'round'); }
  if (o.tex !== 0) el('path', { d, fill: 'url(#feltN)', opacity: o.tex ?? 1 }, g);
  if (o.shade !== 0) el('path', { d, fill: 'url(#feltShade)', opacity: o.shade ?? 1 }, g);
  if (o.stitch !== false) { const st = el('path', { d, fill: 'none', stroke: o.stitch || shade(fill, .5), 'stroke-width': o.sw || 3, 'stroke-dasharray': o.dash || '9 7', 'stroke-linecap': 'round', opacity: .9 }, g);
    const b = base.getBBox(), ins = o.inset ?? 8; if (b.width > ins * 3 && b.height > ins * 3) { const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      st.setAttribute('transform', `translate(${f3(cx)} ${f3(cy)}) scale(${f3((b.width - 2 * ins) / b.width)} ${f3((b.height - 2 * ins) / b.height)}) translate(${f3(-cx)} ${f3(-cy)})`); } }
  g.base = base; g.recolor = c_ => base.setAttribute('fill', c_); return g;
}
const ellD = (cx, cy, rx, ry = rx) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 1 ${cx + rx} ${cy} A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}Z`;
const rrD = (x, y, w, h, r = 0) => `M${x + r} ${y} L${x + w - r} ${y} Q${x + w} ${y} ${x + w} ${y + r} L${x + w} ${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} L${x + r} ${y + h} Q${x} ${y + h} ${x} ${y + h - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y}Z`;
const feltCirc = (p, cx, cy, r, fill, o) => felt(p, ellD(cx, cy, r), fill, o);
const feltEll = (p, cx, cy, rx, ry, fill, o) => felt(p, ellD(cx, cy, rx, ry), fill, o);
const feltRect = (p, x, y, w, h, r, fill, o) => felt(p, rrD(x, y, w, h, r), fill, o);
const fPolar = (rf, n = 160, sx = 1, sy = 1) => 'M' + Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, r = rf(a); return f3(Math.cos(a) * r * sx) + ' ' + f3(Math.sin(a) * r * sy); }).join('L') + 'Z';
function seam(p, d, col = '#F3E2C2', o = {}) { return el('path', { d, fill: 'none', stroke: col, 'stroke-width': o.sw || 3, 'stroke-dasharray': o.dash || '9 7', 'stroke-linecap': 'round', opacity: o.op ?? .85 }, p); }
function gem(p, x, y, r, col = '#D7263D') { const g = G(p); el('circle', { cx: x, cy: y, r: r + 2.5, fill: FELT.goldD }, g); el('circle', { cx: x, cy: y, r, fill: col }, g); el('circle', { cx: x - r * .35, cy: y - r * .35, r: r * .32, fill: '#FFFFFF', opacity: .75 }, g); return g; }
// thick tapered stroke as a felt piece (tails, ropes, snake necks): pts = [[x,y]...], w(u) = width
function feltStroke(p, pts, wf, fill, o) { const L = [], R = [], n = pts.length;
  for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const w = wf(i / (n - 1)) / 2; L.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); R.push([pts[i][0] + dy * w, pts[i][1] - dx * w]); }
  const P = L.concat(R.reverse()); return felt(p, 'M' + P.map(q => f3(q[0]) + ' ' + f3(q[1])).join('L') + 'Z', fill, o); }
const bez = (p0, p1, p2, p3, n = 40) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1), v = 1 - u; return [v ** 3 * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u ** 3 * p3[0], v ** 3 * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u ** 3 * p3[1]]; });

// ---------- type: ribbon title card, button
function ribbonTitle(p, str, o = {}) { const size = o.size || 64, fill = o.fill || '#7A1824', g = G(p, { filter: 'url(#fSh)' });
  const w = meas(`900 ${size}px Poppins`, str) + size * 1.6, h = size * 1.55, n = h * .42;
  felt(g, `M${-w / 2} 0 L${-w / 2 + n} ${-h / 2} L${w / 2 - n} ${-h / 2} L${w / 2} 0 L${w / 2 - n} ${h / 2} L${-w / 2 + n} ${h / 2}Z`, fill, { stitch: o.stitch || '#F6D98A', inset: 9, sw: 3.5 });
  const tx = (dx, dy, c_) => { const e = el('text', { x: dx, y: size * .35 + dy, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': size, fill: c_, 'letter-spacing': size * .01 }, g); e.textContent = str; return e; };
  tx(0, 4, 'rgba(20,4,8,.55)'); tx(0, 0, o.color || '#FFF4DC');
  if (o.sub) { const s2 = el('text', { x: 0, y: h / 2 + 46, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 700, 'font-size': 30, fill: '#FFF4DC', 'letter-spacing': 3, stroke: '#2A1418', 'stroke-width': 6, 'paint-order': 'stroke' }, g); s2.textContent = o.sub; }
  return g; }
// drop-in / settle, fade + blur out
function titleAt(g, t, t0, t1 = 1e9, x = FW / 2, y = 250, sc = 1) { if (t < t0 || t >= t1) { vis(g, false); return 0; } vis(g, true);
  const u = E.outB(inv(t0, t0 + .45, t), 2.2), out = inv(t1 - .3, t1, t); g.setAttribute('opacity', f3(clamp(inv(t0, t0 + .18, t)) * (1 - out)));
  tf(g, x, y - 46 * (1 - clamp(u)) - 20 * out, sc * lerp(.82, 1, u), sc * lerp(.82, 1, u)); return u; }
function feltButton(p, str, o = {}) { const size = o.size || 58, g = G(p, { filter: 'url(#fSh)' }); const w = meas(`900 ${size}px Poppins`, o.fit || str) + size * 1.4, h = size * 1.75;
  felt(g, rrD(-w / 2, -h / 2, w, h, 22), o.fill || '#8E1424', { stitch: '#F6D98A', inset: 9 }); const e = el('text', { x: 0, y: size * .35, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': size, fill: '#FFF4DC' }, g); e.textContent = str; g.label = e; return g; }

// ---------- light & atmosphere
function lamp(p, o = {}) { const g = G(p), s = o.scale || 1, seed = o.seed || 1; const glow = el('circle', { cx: 0, cy: -60 * s, r: (o.glow || 190) * s, fill: o.teal ? 'url(#gTeal)' : 'url(#gWarm)' }, g);
  const body = G(g, { filter: 'url(#fShS)' });
  if (o.stand) { feltRect(body, -10 * s, 0, 20 * s, o.stand * s, 4, FELT.goldD, { inset: 3, sw: 2 }); feltEll(body, 0, o.stand * s, 46 * s, 12 * s, FELT.goldD, { stitch: false }); }
  felt(body, `M${-58 * s} ${-8 * s} Q0 ${46 * s} ${58 * s} ${-8 * s} Q${30 * s} ${-26 * s} ${46 * s} ${-30 * s} L${74 * s} ${-36 * s} Q${40 * s} ${-2 * s} ${-58 * s} ${-8 * s}Z`, o.clay || '#B5562C', { inset: 5, sw: 2.4, dash: '6 5' });
  feltEll(body, -4 * s, -12 * s, 50 * s, 9 * s, '#6B2A14', { stitch: false, shade: 0 });
  const fl = G(g); const fo = el('path', { d: `M0 ${-104 * s} Q${22 * s} ${-60 * s} ${20 * s} ${-36 * s} Q${12 * s} ${-14 * s} 0 ${-14 * s} Q${-12 * s} ${-14 * s} ${-20 * s} ${-36 * s} Q${-22 * s} ${-60 * s} 0 ${-104 * s}Z`, fill: 'url(#gFlame)', stroke: '#E8641A', 'stroke-width': 2 }, fl);
  el('path', { d: `M0 ${-70 * s} Q${9 * s} ${-44 * s} 0 ${-24 * s} Q${-9 * s} ${-44 * s} 0 ${-70 * s}Z`, fill: '#FFFBE6' }, fl);
  const smoke = [0, 1, 2, 3].map(() => el('circle', { r: 16 * s, fill: '#B9A9A6', opacity: 0 }, g));
  return { g, upd(t, lit = 1, smokeT = -9) { const r = rng(seed), ph = r() * 9; const fk = 1 + .09 * Math.sin(t * 17 + ph) + .06 * Math.sin(t * 29 + ph * 2);
    vis(fl, lit > .02); fl.setAttribute('transform', `translate(0 ${f3(-14 * s)}) scale(${f3((.9 + .1 * fk) * lit)} ${f3(fk * lit)}) translate(0 ${f3(14 * s)})`);
    glow.setAttribute('opacity', f3(lit * (.75 + .25 * fk))); glow.setAttribute('r', f3((o.glow || 190) * s * (.92 + .08 * fk)));
    smoke.forEach((e, i) => { const u = (t - smokeT - i * .12) / 1.4; if (u < 0 || u > 1) { e.setAttribute('opacity', 0); return; } e.setAttribute('opacity', f3(.55 * (1 - u))); e.setAttribute('cx', f3(Math.sin(u * 5 + i) * 18 * s)); e.setAttribute('cy', f3((-60 - 170 * u) * s)); e.setAttribute('r', f3((14 + 30 * u) * s)); }); } }; }
function embers(p, n, seed, o = {}) { const r = rng(seed), g = G(p), P = []; const col = o.col || '#FFD27A', h = o.h || FH, y0 = o.y0 || 0, w = o.w || FW, x0 = o.x0 || 0;
  for (let i = 0; i < n; i++) P.push({ e: el('circle', { r: (o.r || 3) * (.5 + r()), fill: col }, g), x: x0 + r() * w, y: r(), sp: .04 + r() * .08, ph: r() * 9, a: .3 + r() * .6 });
  return t => P.forEach(q => { const yy = y0 + ((q.y - t * q.sp) % 1 + 1) % 1 * h; q.e.setAttribute('cx', f3(q.x + 14 * Math.sin(t * .9 + q.ph))); q.e.setAttribute('cy', f3(yy)); q.e.setAttribute('opacity', f3(q.a * (.6 + .4 * Math.sin(t * 3 + q.ph)))); }); }
function sunburst(p, o = {}) { const g = G(p), R = o.r || 420, sp = G(g);
  felt(sp, fPolar(a => R + 34 * (Math.abs(Math.cos(a * 12)) ** 3)), o.c1 || '#F0A42E', { inset: 14, sw: 3.5, stitch: '#FFE7A8' });
  felt(sp, ellD(0, 0, R * .82), o.c2 || '#E9C779', { inset: 12, sw: 3, stitch: '#FFF4D6' });
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; seam(sp, `M${f3(Math.cos(a) * R * .2)} ${f3(Math.sin(a) * R * .2)} L${f3(Math.cos(a) * R * .76)} ${f3(Math.sin(a) * R * .76)}`, '#C98A2E', { sw: 3, op: .55 }); }
  felt(sp, ellD(0, 0, R * .2), o.c1 || '#F0A42E', { inset: 7 }); felt(g, ellD(0, 0, R * .62), 'none', { tex: 0, shade: 0, edge: false, stitch: '#B8741E' });
  return { g, upd: t => sp.setAttribute('transform', `rotate(${f3(t * (o.spin ?? 4))})`) }; }
function rayFan(p, cx, cy, o = {}) { const g = G(p, { opacity: o.op ?? .3 }); const n = o.n || 18, L = o.len || 1500, col = o.col || '#FFE3A6';
  const R = Array.from({ length: n }, (_, i) => el('path', { d: `M0 0 L${-L * .06} ${-L} L${L * .06} ${-L}Z`, fill: col }, g));
  return t => R.forEach((e, i) => Tf(e, `translate(${cx} ${cy}) rotate(${f3(i / n * 360 + t * (o.spin ?? 3))})`)); }

// ---------- camera & focus
function camAt(g, t, keys) { let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; const A = keys[i], B = keys[Math.min(i + 1, keys.length - 1)];
  const u = B === A ? 0 : E.ioC(inv(A[0], B[0], t)); const x = lerp(A[1], B[1], u), y = lerp(A[2], B[2], u), z = lerp(A[3], B[3], u), r = lerp(A[4] || 0, B[4] || 0, u);
  g.setAttribute('transform', `translate(${FW / 2} ${FH / 2}) rotate(${f3(r)}) scale(${f3(z)}) translate(${f3(-x)} ${f3(-y)})`); }
const blurOf = u => u > .8 ? 'url(#fB18)' : u > .55 ? 'url(#fB10)' : u > .3 ? 'url(#fB5)' : u > .08 ? 'url(#fB2)' : null;
function setBlur(e, u) { const f = blurOf(u); if (f) e.setAttribute('filter', f); else e.removeAttribute('filter'); }

// ---------- full-frame overlays (add last)
function vignette() { return el('rect', { x: -10, y: -10, width: FW + 20, height: FH + 20, fill: 'url(#gVign)', 'pointer-events': 'none' }, S); }
function grain() { const r = el('rect', { x: -600, y: -600, width: 3200, height: 3200, fill: 'url(#grainN)', opacity: .5, 'pointer-events': 'none' }, S);
  return t => { const f = Math.floor(t * 30), q = rng(f * 7 + 3); Tf(r, `translate(${f3(-q() * 500)} ${f3(-q() * 500)})`); }; }

// ---------- karaoke captions: sentence case, current word gold + pop, dark outline
function karaoke(words, o = {}) { const y = o.y || 1330, size = o.size || 60, hi = o.hi || '#FFC83D', CAP = G(S, { filter: 'url(#fShS)' }); const pages = []; let cur = [];
  const flush = () => { if (cur.length) pages.push(cur); cur = []; };
  words.forEach(w => { const s = cur.map(x => x.w).join(' '); if (cur.length && (cur.length >= (o.max || 4) || (s + ' ' + w.w).length > (o.chars || 20) || cur[cur.length - 1].line !== w.line)) flush(); cur.push(w); if (/[,.?!:।…]$/.test(w.w)) flush(); }); flush();
  const els = pages.map(pg => { const g = G(CAP); const ws = pg.map(w => meas(`900 ${size}px Poppins`, w.w)), gap = size * .36, tot = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1); let x = -tot / 2;
    const ts = pg.map((w, i) => { const e = el('text', { x: 0, y: 0, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': size, fill: '#FFFFFF', stroke: '#2A0E14', 'stroke-width': size * .16, 'stroke-linejoin': 'round', 'paint-order': 'stroke' }, g); e.textContent = w.w; e.cx = x + ws[i] / 2; x += ws[i] + gap; return e; }); return { g, ts }; });
  return (t, hide) => pages.forEach((pg, i) => { const t0 = pg[0].s, t1 = i + 1 < pages.length ? Math.min(pages[i + 1][0].s - .04, pg[pg.length - 1].e + .7) : pg[pg.length - 1].e + .9; const on = !hide && t >= t0 - .03 && t < t1; vis(els[i].g, on); if (!on) return;
    Tf(els[i].g, `translate(${FW / 2} ${y})`); pg.forEach((w, k) => { const e = els[i].ts[k], act = t >= w.s - .03 && t < (pg[k + 1] ? pg[k + 1].s : t1), said = t >= w.s - .03; const pu = act ? 1 + .07 * Math.exp(-(t - w.s) * 9) : 1;
      e.setAttribute('fill', act ? hi : '#FFFFFF'); e.setAttribute('opacity', said ? 1 : .55); Tf(e, `translate(${f3(e.cx)} 0) scale(${f3(pu)})`); }); }); }
