// ============================================================ BASE: dom, math, easing, pops, text, defs, scene system
const NS = 'http://www.w3.org/2000/svg', S = document.getElementById('S'), defs = el('defs', {}, S);
function el(tag, a, p) { const e = document.createElementNS(NS, tag); if (a) for (const k in a) e.setAttribute(k, a[k]); (p || S).appendChild(e); return e; }
const G = (p, a) => el('g', a, p);
const vis = (e, v) => { e.style.display = v ? '' : 'none'; };
const f3 = x => (Math.round(x * 1000) / 1000).toString();
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, u) => a + (b - a) * u, inv = (a, b, x) => clamp((x - a) / (b - a));
const E = { outC: u => 1 - (1 - u) ** 3, inC: u => u ** 3, ioC: u => u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2, inQ: u => u * u, ioQ: u => u < .5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2,
  outB: (u, s = 1.70158) => { const c3 = s + 1; return 1 + c3 * (u - 1) ** 3 + s * (u - 1) ** 2; }, outE: u => u >= 1 ? 1 : 1 - 2 ** (-10 * u) };
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const cmix = (a, b, u) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((x, i) => Math.round(lerp(x, B[i], clamp(u))).toString(16).padStart(2, '0')).join(''); };
const Tf = (e, s) => e.setAttribute('transform', s);
const tf = (e, x, y, sx = 1, sy = sx, r = 0) => e.setAttribute('transform', `translate(${f3(x)} ${f3(y)}) rotate(${f3(r)}) scale(${f3(sx)} ${f3(sy)})`);
// spring pop with squash, and an exit
function pop(t, t0, f = 2.6, z = .42) { const u = t - t0; if (u < 0) return [0, 0]; const s = 1 - Math.exp(-u * f * 3.2) * Math.cos(u * f * 7); const k = z * .25 * Math.exp(-u * 9) * Math.sin(u * 30); return [Math.max(0, s), k]; }
function life(t, t0, t1 = 1e9, f = 2.6, z = .42) { if (t < t0 || t >= t1) return [0, 0]; let [s, k] = pop(t, t0, f, z); if (t > t1 - .22) { const u = inv(t1 - .22, t1, t); s *= 1 - E.inQ(u); k = 0; } return [Math.max(s, 0), k]; }
function pp(e, x, y, t, t0, t1 = 1e9, sc = 1, r = 0, f, z) { const [s, k] = life(t, t0, t1, f, z); vis(e, s > .001); tf(e, x, y, sc * s * (1 - k), sc * s * (1 + k), r); return s; }
// calm entrance for deities: fade + gentle grow, no squash
function divine(e, x, y, t, t0, t1 = 1e9, sc = 1, rot = 0) { const u = E.outC(inv(t0, t0 + .6, t)) * (t > t1 - .3 ? 1 - inv(t1 - .3, t1, t) : 1); if (u <= .001 || t < t0) { vis(e, false); return 0; } vis(e, true); e.setAttribute('opacity', f3(u)); tf(e, x, y, sc * (.94 + .06 * u), sc * (.94 + .06 * u), rot); return u; }
const MC = document.createElement('canvas').getContext('2d'); const meas = (font, s) => { MC.font = font; return MC.measureText(s).width; };
const TX = (p, x, y, s, size, fill, font = 'Poppins', w = 900, anchor = 'middle') => { const e = el('text', { x, y, 'text-anchor': anchor, 'font-family': font, 'font-weight': w, 'font-size': size, fill }, p); e.textContent = s; return e; };
function pill(p, str, size, bg, fg) { const g = G(p); const w = meas(`900 ${size}px Poppins`, str) + size * 1.1, h = size * 1.7; el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: bg }, g); TX(g, 0, size * .36, str, size, fg); return g; }
const big = (p, str, size, col, sh = '#000000') => { const g = G(p); TX(g, 6, 8, str, size, sh); TX(g, 0, 0, str, size, col); return g; };
function stamp(p, str, size = 90, col = '#E02424') { const g = G(p); const w = meas(`900 ${size}px Poppins`, str) + size * .8, h = size * 1.5; el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill: '#FFFFFF', stroke: col, 'stroke-width': size * .12 }, g); TX(g, 0, size * .36, str, size, col); return g; }
function redX(p, s = 1) { const g = G(p); for (const d of ['M-60 -60 L60 60', 'M60 -60 L-60 60']) { el('path', { d, stroke: '#FFFFFF', 'stroke-width': 40 * s, 'stroke-linecap': 'round', transform: `scale(${s})` }, g); el('path', { d, stroke: '#E23B3B', 'stroke-width': 24 * s, 'stroke-linecap': 'round', transform: `scale(${s})` }, g); } return g; }
function tickS(p, s = 1) { const g = G(p); el('circle', { r: 50 * s, fill: '#2EBD6B', stroke: '#FFFFFF', 'stroke-width': 8 * s }, g); el('path', { d: `M${-22 * s} 0 L${-6 * s} ${18 * s} L${26 * s} ${-18 * s}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 12 * s, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return g; }
function drawLine(p, d, col = '#FFFFFF', w = 7) { return el('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, p); }
const drawAt = (e, t, t0, dur = .6) => e.setAttribute('stroke-dashoffset', f3(1 - E.ioQ(inv(t0, t0 + dur, t))));
const GOLD = '#F2B92B', GOLDD = '#C98A12', GOLDL = '#FFE08A', RUBY = '#D7263D', INK = '#141218';
{ const rg = (id, col, a = .9) => { const g = el('radialGradient', { id }, defs); el('stop', { offset: '0', 'stop-color': col, 'stop-opacity': a }, g); el('stop', { offset: '.55', 'stop-color': col, 'stop-opacity': a * .4 }, g); el('stop', { offset: '1', 'stop-color': col, 'stop-opacity': 0 }, g); };
  rg('haloG', '#FFE7A3'); rg('haloW', '#FFFFFF', .95); rg('haloR', '#FF6B6B', .6); rg('haloB', '#9FE3FF');
  const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, g)); };
  lg('skyDawn', [['0', '#FFE9C7'], ['1', '#FFF8EC']]); lg('skyDusk', [['0', '#3B2A6B'], ['.55', '#B8476B'], ['1', '#F2995B']]); lg('skyNight', [['0', '#0E1238'], ['1', '#2A2A6B']]); lg('skyDev', [['0', '#BFE3FF'], ['1', '#FFF6E5']]); lg('skyWar', [['0', '#2A0F1F'], ['.6', '#7A1E2E'], ['1', '#C2502E']]); lg('skyForest', [['0', '#D9F2C9'], ['1', '#FFF6E0']]); }
// ---- shape morph kit: any closed path -> N points, aligned, lerped
const MSVG = el('svg', { width: 0, height: 0, style: 'position:absolute' }, document.body);
function sampleD(d, n = 160) { const p = el('path', { d }, MSVG); const L = p.getTotalLength(), o = []; for (let i = 0; i < n; i++) { const q = p.getPointAtLength(L * i / n); o.push([q.x, q.y]); } MSVG.removeChild(p); return o; }
const areaP = P => { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
const orient = P => areaP(P) < 0 ? P.slice().reverse() : P;
function alignTo(A, B) { const n = A.length; let best = Infinity, bs = 0; for (let s = 0; s < n; s++) { let e = 0; for (let i = 0; i < n; i += 3) { const b = B[(i + s) % n]; e += (A[i][0] - b[0]) ** 2 + (A[i][1] - b[1]) ** 2; if (e >= best) break; } if (e < best) { best = e; bs = s; } } return B.map((_, i) => B[(i + bs) % n]); }
const shp = d => orient(sampleD(d));
function morphChain(ds) { const P = ds.map(shp); for (let i = 1; i < P.length; i++) P[i] = alignTo(P[i - 1], P[i]); return P; }
const ptsD2 = P => 'M' + P.map(p => f3(p[0]) + ' ' + f3(p[1])).join('L') + 'Z';
// morph through a chain of shapes: keys = times of each shape, dur = morph length
function morphAt(P, keys, t, dur = .5) { let i = 0; while (i < keys.length - 1 && t >= keys[i + 1]) i++; const u = i < P.length - 1 ? E.ioC(inv(keys[i + 1] - dur, keys[i + 1], t)) : 0; const A = P[i], B = P[Math.min(i + 1, P.length - 1)];
  return ptsD2(A.map((a, k) => [lerp(a[0], B[k][0], u), lerp(a[1], B[k][1], u)])); }
const circD = (r, cx = 0, cy = 0) => `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy}Z`;
// ---- face kit
function faceKit(head, o) { const { ex = 36, ey = -104, rx = 15, ry = 18, iris = '#3A2416', line = '#3A2A3E', brow = INK, mouthY = -40 } = o; const set = {};
  set.open = G(head); for (const s of [-1, 1]) { el('ellipse', { cx: s * ex, cy: ey, rx, ry, fill: '#FFFFFF', stroke: line, 'stroke-width': 3 }, set.open); el('circle', { cx: s * ex + 2, cy: ey + 3, r: rx * .62, fill: iris }, set.open); el('circle', { cx: s * ex + 6, cy: ey - 3, r: rx * .22, fill: '#FFFFFF' }, set.open); }
  set.closed = G(head); for (const s of [-1, 1]) el('path', { d: `M${s * ex - rx} ${ey} Q${s * ex} ${ey + ry * .8} ${s * ex + rx} ${ey}`, fill: 'none', stroke: line, 'stroke-width': 5, 'stroke-linecap': 'round' }, set.closed);
  set.wide = G(head); for (const s of [-1, 1]) { el('ellipse', { cx: s * ex, cy: ey, rx: rx * 1.25, ry: ry * 1.25, fill: '#FFFFFF', stroke: line, 'stroke-width': 3 }, set.wide); el('circle', { cx: s * ex, cy: ey, r: rx * .45, fill: iris }, set.wide); }
  const bN = G(head), bS = G(head), bA = G(head); for (const s of [-1, 1]) { el('path', { d: `M${s * ex - rx} ${ey - ry - 12} Q${s * ex} ${ey - ry - 22} ${s * ex + rx} ${ey - ry - 12}`, fill: 'none', stroke: brow, 'stroke-width': 6, 'stroke-linecap': 'round' }, bN); el('path', { d: `M${s * (ex - rx)} ${ey - ry - 20} L${s * (ex + rx)} ${ey - ry - 10}`, fill: 'none', stroke: brow, 'stroke-width': 6, 'stroke-linecap': 'round' }, bS); el('path', { d: `M${s * (ex - rx)} ${ey - ry - 6} L${s * (ex + rx)} ${ey - ry - 20}`, fill: 'none', stroke: brow, 'stroke-width': 7, 'stroke-linecap': 'round' }, bA); }
  const m = {}; m.smile = el('path', { d: `M-22 ${mouthY} Q0 ${mouthY + 18} 22 ${mouthY}`, fill: 'none', stroke: line, 'stroke-width': 5, 'stroke-linecap': 'round' }, head); m.open = el('path', { d: `M-24 ${mouthY - 4} Q0 ${mouthY + 30} 24 ${mouthY - 4}Z`, fill: '#7A2A2A', stroke: line, 'stroke-width': 4 }, head);
  m.o = el('ellipse', { cx: 0, cy: mouthY + 6, rx: 10, ry: 13, fill: '#7A2A2A', stroke: line, 'stroke-width': 3 }, head); m.frown = el('path', { d: `M-20 ${mouthY + 10} Q0 ${mouthY - 6} 20 ${mouthY + 10}`, fill: 'none', stroke: line, 'stroke-width': 5, 'stroke-linecap': 'round' }, head); m.flat = el('path', { d: `M-18 ${mouthY + 4} L18 ${mouthY + 4}`, fill: 'none', stroke: line, 'stroke-width': 5, 'stroke-linecap': 'round' }, head);
  const EX = { calm: ['open', 'N', 'smile'], happy: ['open', 'N', 'open'], talk: ['open', 'N', 'o'], surprised: ['wide', 'N', 'o'], closed: ['closed', 'N', 'smile'], worried: ['open', 'S', 'frown'], think: ['open', 'S', 'flat'], determined: ['open', 'A', 'flat'] };
  return e => { const [eye, br, mo] = EX[e] || EX.calm; for (const k of ['open', 'closed', 'wide']) vis(set[k], k === eye); vis(bN, br === 'N'); vis(bS, br === 'S'); vis(bA, br === 'A'); for (const k in m) vis(m[k], k === mo); }; }
// ---- scene system with circle-wipe transitions
const SC = [], WIPE = .42;
function scene(bg, ox = 540, oy = 960) { const g = G(S); const id = 'clip' + SC.length; const cp = el('clipPath', { id }, defs); const circ = el('circle', { cx: ox, cy: oy, r: 0 }, cp); el('rect', { x: -50, y: -50, width: 1180, height: 2020, fill: bg }, g); const sc = { g, id, circ, upd: null }; SC.push(sc); return sc; }
