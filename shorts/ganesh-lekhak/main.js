// Ganesh ji as lekhak (Mahabharat ep3) — flat vector + shape morph
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const J = await (await fetch('/demos/vyas/words.json')).json();
const { buildCues } = await import('/demos/vyas/cues.mjs');
const c = buildCues(J);
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };
const THUMB = new URLSearchParams(location.search).get('thumb') === '1';
const M = c.M;

// ---------- shape helpers (points -> closed path d)
function ribbon(pts, wf, head) { const L = [], R = []; const n = pts.length;
  for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const w = wf(i / (n - 1)) / 2; L.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); R.push([pts[i][0] + dy * w, pts[i][1] - dx * w]); }
  let mid = [];
  if (head) { const p = pts[n - 1], q = pts[n - 2]; let dx = p[0] - q[0], dy = p[1] - q[1]; const l = Math.hypot(dx, dy); dx /= l; dy /= l; mid = [[p[0] - dy * head, p[1] + dx * head], [p[0] + dx * head * 1.3, p[1] + dy * head * 1.3], [p[0] + dy * head, p[1] - dx * head]]; }
  return ptsD2(L.concat(mid, R.reverse())); }
const fnPts = (f, n = 120, a = 0, b = 1) => Array.from({ length: n }, (_, i) => f(a + (b - a) * i / (n - 1)));
const polar = (rf, sx = 1, sy = 1, n = 200) => ptsD2(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; const r = rf(a); return [Math.cos(a) * r * sx, Math.sin(a) * r * sy]; }));
const cub = (p0, p1, p2, p3) => u => { const v = 1 - u; return [v ** 3 * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u ** 3 * p3[0], v ** 3 * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u ** 3 * p3[1]]; };
const SH = {
  circle: circD(95),
  qmark: ribbon(fnPts(u => { if (u < .78) { const a = Math.PI + u / .78 * (Math.PI + Math.PI / 3); return [62 * Math.cos(a), -55 + 62 * Math.sin(a)]; } const k = (u - .78) / .22; return [lerp(31, 0, k), lerp(-1.3, 50, k)]; }), () => 38),
  quill: ptsD2([...fnPts(s => [-(1 - s) * 6 + 26 * (s - .5) ** 2 * 2 - 48 * Math.sin(Math.PI * s) ** .7 * (s > .15 ? 1 : s / .15), 115 - 230 * s], 60), ...fnPts(s => [-(1 - s) * 6 + 26 * (s - .5) ** 2 * 2 + 30 * Math.sin(Math.PI * s) ** .9, 115 - 230 * s], 60).reverse()]),
  book: 'M-120 -70 Q-60 -92 0 -66 Q60 -92 120 -70 L120 78 Q60 58 0 82 Q-60 58 -120 78Z',
  bigbook: 'M-150 -175 L130 -175 Q155 -175 155 -150 L155 175 L-130 175 Q-155 175 -155 150 L-155 -150 Q-155 -175 -150 -175Z',
  cloud: polar(a => 86 + 20 * Math.abs(Math.cos(3 * a)), 1.45, 1),
  bubble: 'M-140 -85 Q-140 -110 -115 -110 L115 -110 Q140 -110 140 -85 L140 45 Q140 70 115 70 L-5 70 L-55 120 L-45 70 L-115 70 Q-140 70 -140 45Z',
  ring: ribbon(fnPts(u => [95 * Math.cos(u * Math.PI * 2 * .985 - Math.PI / 2), 95 * Math.sin(u * Math.PI * 2 * .985 - Math.PI / 2)], 160), () => 36),
  inf: ribbon(fnPts(u => { const t = u * Math.PI * 2 * .985 + Math.PI / 2; const d = 1 + Math.sin(t) ** 2; return [150 * Math.cos(t) / d, 150 * Math.sin(t) * Math.cos(t) / d]; }, 200), () => 34),
  bulb: 'M-42 40 Q-80 5 -80 -38 A80 80 0 1 1 80 -38 Q80 5 42 40 L36 98 L-36 98Z',
  knot: polar(a => 82 + 26 * Math.sin(7 * a) + 12 * Math.sin(11 * a + 1)),
  hourglass: 'M-72 -105 L72 -105 L72 -84 Q72 -30 14 0 Q72 30 72 84 L72 105 L-72 105 L-72 84 Q-72 30 -14 0 Q-72 -30 -72 -84Z',
  scroll: 'M-110 -85 L85 -85 Q115 -85 115 -58 L115 85 L-85 85 Q-115 85 -115 58 L-115 -58 Q-115 -85 -110 -85Z',
  arrowS: ribbon(fnPts(u => [-210 + 380 * u, 0]), () => 30, 42),
  arrowW: ribbon(fnPts(u => [-210 + 380 * u, 55 * Math.sin(u * Math.PI * 3.5) * (u < .9 ? 1 : (1 - u) * 10)]), () => 30, 42),
  card: 'M-120 -60 L120 -60 L120 60 L-120 60Z',
  note: 'M-120 -60 L120 -60 L120 30 L90 60 L-120 60Z',
  tusk: 'M-6 -110 Q50 -40 34 50 Q22 105 -24 128 Q-2 70 -6 20 Q-12 -40 -44 -95Z',
  flame1: 'M0 -125 Q34 -62 58 -12 Q74 52 0 74 Q-74 52 -58 -12 Q-34 -62 0 -125Z',
  flame2: 'M18 -130 Q40 -55 60 -8 Q72 52 0 74 Q-72 52 -56 -18 Q-30 -70 18 -130Z',
  flame3: 'M-16 -128 Q30 -70 56 -18 Q72 52 0 74 Q-72 52 -60 -8 Q-38 -55 -16 -128Z',
  cobra: ribbon(fnPts(u => [70 * Math.sin(u * Math.PI * 2.2) * (1 - u * .8), 120 - 250 * u], 140), u => u < .62 ? 26 : u < .9 ? 26 + 80 * Math.sin((u - .62) / .28 * Math.PI / 2) : 106 - 300 * (u - .9)),
  heart: ptsD2(fnPts(u => { const t = u * Math.PI * 2; return [6.2 * 16 * Math.sin(t) ** 3, -6.2 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) + 10]; }, 160)),
  tick: ribbon([[-75, 0], [-55, 20], [-35, 40], [-20, 55], [5, 30], [30, 5], [55, -20], [80, -48]], () => 34),
  button: 'M-230 -70 L230 -70 Q260 -70 260 -40 L260 40 Q260 70 230 70 L-230 70 Q-260 70 -260 40 L-260 -40 Q-260 -70 -230 -70Z',
};
function mkMorph(p, names, keys, fill, o = {}) { const P = morphChain(names.map(n => SH[n])); const e = el('path', { fill, stroke: o.stroke || 'none', 'stroke-width': o.sw || 0, 'stroke-linejoin': 'round' }, p); return { e, P, upd: t => e.setAttribute('d', morphAt(P, keys, t, o.dur || M)) }; }

// ---------- common bits
const SK = '#F3A57C', SKD = '#DD8960', SKL = '#F8BE98', IVORY = '#FFF6E2';
function eyePair(p, ex, ey, rx, ry, o = {}) { const g = [], iris = o.iris || '#2A1A12';
  for (const s of [-1, 1]) { const e = G(p); el('ellipse', { cx: 0, cy: 0, rx, ry, fill: '#FFFFFF', stroke: o.line || '#3A2418', 'stroke-width': 3 }, e); const ir = el('circle', { cx: 2, cy: 1, r: ry * .7, fill: iris }, e); el('circle', { cx: 5, cy: -3, r: ry * .25, fill: '#FFFFFF' }, e); e.dataset.x = s * ex; e.dataset.y = ey; e.ir = ir; g.push(e); }
  return (t, look = 0, closed = 0) => { const b = (t % 3.7) < .13 ? .1 : 1; for (const e of g) { Tf(e, `translate(${e.dataset.x} ${e.dataset.y}) scale(1 ${f3(Math.min(b, 1 - closed * .9))})`); e.ir.setAttribute('cx', f3(2 + look * rx * .4)); } }; }
const hl = (p, x, y, r, id = 'haloG') => el('circle', { cx: x, cy: y, r, fill: `url(#${id})` }, p);
function rays(p, cx, cy, col, op = .25, n = 16) { const g = G(p, { opacity: op }); for (let i = 0; i < n; i++) { const a = i / n * 360; el('path', { d: 'M0 0 L1400 -110 L1400 110Z', fill: col, transform: `rotate(${a})` }, g); } return t => Tf(g, `translate(${cx} ${cy}) rotate(${f3(t * 4)})`); }
function hills(p, y, col1, col2) { el('path', { d: `M-60 ${y} Q200 ${y - 140} 460 ${y - 40} Q700 ${y - 170} 1140 ${y - 30} L1140 2000 L-60 2000Z`, fill: col1 }, p); el('path', { d: `M-60 ${y + 60} Q300 ${y - 30} 620 ${y + 40} Q880 ${y - 20} 1140 ${y + 50} L1140 2000 L-60 2000Z`, fill: col2 }, p); }
function tree(p, x, y, s, c1 = '#4F9A5B', c2 = '#3C7F48') { const g = G(p); el('rect', { x: -12, y: -120, width: 24, height: 120, fill: '#7A5236' }, g); el('circle', { cx: 0, cy: -170, r: 80, fill: c1 }, g); el('circle', { cx: -50, cy: -130, r: 55, fill: c2 }, g); el('circle', { cx: 50, cy: -135, r: 58, fill: c1 }, g); tf(g, x, y, s); return g; }
const BOOKD = (p, x, y, w, h, col, label) => { const g = G(p); el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: col }, g); el('rect', { x: w / 2 - 22, y: -h / 2 + 8, width: 14, height: h - 16, fill: '#FFFFFF', opacity: .35 }, g); if (label) TX(g, -8, 10, label, Math.min(30, h * .45), '#FFFFFF'); tf(g, x, y, 1); return g; };

// ---------- CHARACTERS
function Ganesh(p) { const g = G(p);
  const halo = hl(g, 0, -430, 330);
  el('ellipse', { cx: 0, cy: -8, rx: 262, ry: 40, fill: '#B8323F' }, g); el('ellipse', { cx: 0, cy: -14, rx: 240, ry: 26, fill: '#D24654' }, g);
  el('path', { d: 'M-232 -12 Q-246 -122 -140 -166 Q0 -186 140 -166 Q246 -122 232 -12 Q0 28 -232 -12Z', fill: '#F5C342' }, g);
  el('path', { d: 'M-232 -12 Q0 28 232 -12 L228 -34 Q0 6 -228 -34Z', fill: RUBY }, g);
  for (const d of ['M-150 -60 Q-80 -120 -10 -80', 'M30 -90 Q100 -130 170 -70']) el('path', { d, fill: 'none', stroke: '#E0A626', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  el('ellipse', { cx: -70, cy: -48, rx: 46, ry: 18, fill: SK }, g);
  const armL = G(g); el('path', { d: 'M118 -360 Q205 -292 165 -212', fill: 'none', stroke: SK, 'stroke-width': 52, 'stroke-linecap': 'round' }, armL); el('circle', { cx: 165, cy: -200, r: 31, fill: SK }, armL); el('ellipse', { cx: 172, cy: -232, rx: 28, ry: 10, fill: GOLD }, armL);
  const modak = G(armL); el('path', { d: 'M138 -226 Q166 -300 194 -226 Q166 -212 138 -226Z', fill: '#F7DBA9', stroke: '#E3B877', 'stroke-width': 3 }, modak); for (const x of [152, 166, 180]) el('path', { d: `M${x} -222 Q${166 + (x - 166) * .4} -262 166 -282`, fill: 'none', stroke: '#E3B877', 'stroke-width': 3 }, modak);
  el('path', { d: 'M-150 -150 Q-176 -292 -110 -387 Q0 -418 110 -387 Q176 -292 150 -150 Q0 -100 -150 -150Z', fill: SK }, g);
  el('ellipse', { cx: 0, cy: -232, rx: 132, ry: 118, fill: SKL }, g); el('circle', { cx: 0, cy: -212, r: 7, fill: SKD }, g);
  el('path', { d: 'M-108 -378 Q20 -300 142 -186', fill: 'none', stroke: RUBY, 'stroke-width': 26, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-82 -388 Q0 -318 82 -388', fill: 'none', stroke: GOLD, 'stroke-width': 11, 'stroke-linecap': 'round' }, g); el('circle', { cx: 0, cy: -338, r: 15, fill: GOLD }, g); el('circle', { cx: 0, cy: -338, r: 7, fill: RUBY }, g);
  const armR = G(g); el('path', { d: 'M-118 -360 Q-205 -292 -165 -204', fill: 'none', stroke: SK, 'stroke-width': 52, 'stroke-linecap': 'round' }, armR); el('ellipse', { cx: -175, cy: -228, rx: 28, ry: 10, fill: GOLD }, armR);
  const quill = G(armR); el('path', { d: SH.quill, fill: '#FFFFFF', stroke: '#C9B98F', 'stroke-width': 4 }, quill); el('path', { d: 'M-6 110 L8 -100', stroke: '#C9B98F', 'stroke-width': 4 }, quill); Tf(quill, 'translate(-150 -258) rotate(24) scale(.62)');
  el('circle', { cx: -162, cy: -196, r: 31, fill: SK }, armR);
  const head = G(g); Tf(head, 'translate(0 -455)');
  for (const s of [-1, 1]) { const ear = G(head); const ei = G(ear, { transform: `scale(${-s} 1)` }); el('path', { d: 'M-70 -50 Q-218 -172 -242 0 Q-226 152 -74 72Z', fill: SK }, ei); el('path', { d: 'M-86 -30 Q-192 -122 -208 5 Q-192 112 -90 56Z', fill: '#EE9A86' }, ei); ear.s = s; head['ear' + s] = ear; }
  el('ellipse', { cx: 0, cy: -16, rx: 120, ry: 120, fill: SK }, head);
  for (const s of [-1, 1]) el('ellipse', { cx: s * 62, cy: 36, rx: 60, ry: 50, fill: SK }, head);
  const tuskR = el('path', { d: 'M-48 52 Q-76 96 -62 140 Q-44 112 -26 68Z', fill: IVORY, stroke: '#D6C59C', 'stroke-width': 3 }, head);
  const stub = el('path', { d: 'M-48 52 Q-58 72 -56 86 Q-42 80 -28 66Z', fill: IVORY, stroke: '#D6C59C', 'stroke-width': 3 }, head); vis(stub, false);
  el('path', { d: 'M48 52 Q76 96 62 140 Q44 112 26 68Z', fill: IVORY, stroke: '#D6C59C', 'stroke-width': 3 }, head);
  const tk = fnPts(u => u < .6 ? cub([0, -8], [0, 90], [-28, 170], [34, 198])(u / .6) : cub([34, 198], [78, 222], [108, 172], [76, 154])((u - .6) / .4), 90);
  el('path', { d: ribbon(tk, u => lerp(66, 24, u ** .8)), fill: SK }, head);
  for (const u of [.28, .38, .48]) { const q = tk[Math.round(u * 89)]; el('path', { d: `M${q[0] - 20} ${q[1] - 4} Q${q[0]} ${q[1] + 6} ${q[0] + 20} ${q[1] - 4}`, fill: 'none', stroke: SKD, 'stroke-width': 4, 'stroke-linecap': 'round' }, head); }
  const eyes = eyePair(head, 44, -34, 16, 12);
  for (const s of [-1, 1]) el('path', { d: `M${s * 26} -62 Q${s * 44} -72 ${s * 62} -62`, fill: 'none', stroke: '#3A2418', 'stroke-width': 5, 'stroke-linecap': 'round' }, head);
  el('ellipse', { cx: 0, cy: -84, rx: 7, ry: 17, fill: RUBY }, head); el('path', { d: 'M-16 -100 Q0 -72 16 -100', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4 }, head);
  el('rect', { x: -102, y: -128, width: 204, height: 32, rx: 12, fill: GOLDD }, head);
  el('path', { d: 'M-96 -116 L-72 -256 Q0 -326 72 -256 L96 -116Z', fill: GOLD }, head);
  el('path', { d: 'M-60 -130 L-44 -240 M60 -130 L44 -240', stroke: GOLDD, 'stroke-width': 7, 'stroke-linecap': 'round' }, head);
  el('circle', { cx: 0, cy: -180, r: 19, fill: RUBY, stroke: GOLDL, 'stroke-width': 4 }, head); el('circle', { cx: 0, cy: -312, r: 15, fill: GOLD }, head);
  for (const x of [-70, -35, 35, 70]) el('circle', { cx: x, cy: -112, r: 7, fill: GOLDL }, head);
  const o = { g, head, halo, quill, armR, tuskR, stub, modak };
  o.upd = (t, s = {}) => { eyes(t + 1.3, s.look || 0, s.closed || 0); for (const k of [-1, 1]) Tf(head['ear' + k], `rotate(${f3(k * 3 * Math.sin(t * 2.2))} ${k * 70} 0)`); Tf(head, `translate(0 ${f3(-455 + 3 * Math.sin(t * 1.6))}) rotate(${f3(s.nod ? 2.5 * Math.sin(t * 7) : 0)})`); Tf(armR, s.write ? `rotate(${f3(3 * Math.sin(t * 17))} -118 -360)` : ''); halo.setAttribute('opacity', f3(.75 + .2 * Math.sin(t * 2))); };
  return o; }

function Vyas(p) { const g = G(p); const VS = '#7A5238', RB = '#E8762B', RL = '#F39A4A', BD = '#F2EFE8', HR = '#E2DDD2';
  el('ellipse', { cx: 0, cy: -6, rx: 252, ry: 34, fill: '#9C7A4A' }, g); for (const x of [-150, -50, 50, 150]) el('path', { d: `M${x} -30 L${x + 10} 18`, stroke: '#86663B', 'stroke-width': 6 }, g);
  el('path', { d: 'M-236 -12 Q-246 -126 -130 -162 Q0 -182 130 -162 Q246 -126 236 -12 Q0 28 -236 -12Z', fill: RB }, g);
  el('path', { d: 'M-140 -60 Q-60 -120 20 -80', fill: 'none', stroke: '#C95F1C', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  el('ellipse', { cx: 60, cy: -46, rx: 44, ry: 17, fill: VS }, g);
  const armL = G(g); el('path', { d: 'M104 -360 Q186 -290 160 -202', fill: 'none', stroke: VS, 'stroke-width': 44, 'stroke-linecap': 'round' }, armL); el('circle', { cx: 160, cy: -192, r: 27, fill: VS }, armL);
  el('path', { d: 'M-126 -150 Q-150 -300 -100 -387 Q0 -412 100 -387 Q150 -300 126 -150 Q0 -120 -126 -150Z', fill: VS }, g);
  el('path', { d: 'M-104 -388 Q-60 -396 -18 -382 L132 -168 Q0 -126 -128 -154 Q-150 -300 -104 -388Z', fill: RL }, g);
  for (let i = 0; i < 13; i++) { const u = i / 12; const q = cub([-70, -392], [-20, -330], [40, -280], [74, -250])(u); el('circle', { cx: q[0], cy: q[1], r: 8, fill: '#6B3A22' }, g); }
  const armR = G(g); el('path', { d: 'M-102 -362 L-188 -262 L-196 -350', fill: 'none', stroke: VS, 'stroke-width': 44, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, armR); el('ellipse', { cx: -197, cy: -366, rx: 26, ry: 33, fill: VS }, armR);
  const head = G(g);
  el('ellipse', { cx: 0, cy: -26, rx: 94, ry: 102, fill: HR }, head); el('ellipse', { cx: 0, cy: -140, rx: 52, ry: 48, fill: HR }, head); el('rect', { x: -48, y: -118, width: 96, height: 14, rx: 7, fill: '#B5895A' }, head);
  for (const s of [-1, 1]) el('ellipse', { cx: s * 80, cy: 0, rx: 14, ry: 24, fill: VS }, head);
  el('ellipse', { cx: 0, cy: -4, rx: 79, ry: 92, fill: VS }, head);
  el('path', { d: 'M-86 -14 Q-92 -112 0 -114 Q92 -112 86 -14 Q72 -76 0 -82 Q-72 -76 -86 -14Z', fill: HR }, head);
  for (const y of [-62, -52, -42]) el('path', { d: `M-38 ${y} L38 ${y}`, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, head); el('circle', { cx: 0, cy: -52, r: 6, fill: RUBY }, head);
  const eyes = eyePair(head, 30, -16, 13, 10, { iris: '#1A0F0A' });
  for (const s of [-1, 1]) el('path', { d: `M${s * 14} -34 Q${s * 32} -44 ${s * 50} -32`, fill: 'none', stroke: BD, 'stroke-width': 8, 'stroke-linecap': 'round' }, head);
  el('path', { d: 'M0 -6 Q-12 22 0 26', fill: 'none', stroke: '#5A3826', 'stroke-width': 4, 'stroke-linecap': 'round' }, head);
  el('path', { d: 'M-82 6 Q-96 132 -46 206 Q0 248 46 206 Q96 132 82 6 Q62 52 0 56 Q-62 52 -82 6Z', fill: BD }, head);
  el('path', { d: 'M-40 120 Q0 150 40 120 M-30 160 Q0 185 30 160', fill: 'none', stroke: '#D9D4C8', 'stroke-width': 4 }, head);
  const mouth = el('ellipse', { cx: 0, cy: 50, rx: 15, ry: 4, fill: '#3A1F1A' }, head);
  el('path', { d: 'M-50 42 Q-26 24 0 38 Q26 24 50 42 Q26 50 0 44 Q-26 50 -50 42Z', fill: BD }, head);
  const o = { g, head, armR };
  o.upd = (t, s = {}) => { eyes(t, s.look || 0, s.closed || 0); mouth.setAttribute('ry', f3(s.talk ? 4 + 9 * Math.abs(Math.sin(t * 13)) * (.6 + .4 * Math.sin(t * 3.1)) : 3)); Tf(head, `translate(0 ${f3(-455 + 3 * Math.sin(t * 1.5))}) rotate(${f3(s.talk ? 1.5 * Math.sin(t * 4) : 0)})`); Tf(armR, s.talk ? `rotate(${f3(5 * Math.sin(t * 3.5))} -102 -362)` : ''); };
  return o; }

function Brahma(p) { const g = G(p); const BR = '#E7B45C', BRD = '#C9933F', RB = '#C0392B', CL = '#F39C12', BD = '#F5F2EB';
  const halo = hl(g, 0, -470, 380);
  for (let i = -4; i <= 4; i++) el('path', { d: 'M0 0 Q-58 -70 0 -175 Q58 -70 0 0Z', fill: '#F48FB1', transform: `translate(0 -10) rotate(${i * 20}) ` }, g);
  const upL = G(g); el('path', { d: 'M-110 -372 Q-236 -398 -232 -486', fill: 'none', stroke: BR, 'stroke-width': 40, 'stroke-linecap': 'round' }, upL); el('circle', { cx: -232, cy: -496, r: 25, fill: BR }, upL);
  el('rect', { x: -292, y: -582, width: 116, height: 76, rx: 8, fill: '#7B3F1E' }, upL); el('rect', { x: -284, y: -574, width: 100, height: 60, rx: 4, fill: '#F7E7C1' }, upL); for (const y of [-560, -545, -530]) el('path', { d: `M-272 ${y} L-196 ${y}`, stroke: '#B08A4E', 'stroke-width': 4 }, upL);
  const upR = G(g); el('path', { d: 'M110 -372 Q236 -398 232 -486', fill: 'none', stroke: BR, 'stroke-width': 40, 'stroke-linecap': 'round' }, upR); el('circle', { cx: 232, cy: -496, r: 25, fill: BR }, upR);
  el('path', { d: 'M196 -520 Q190 -600 232 -606 Q274 -600 268 -520 Q232 -500 196 -520Z', fill: '#B86A26' }, upR); el('path', { d: 'M266 -575 Q300 -590 300 -620', fill: 'none', stroke: '#B86A26', 'stroke-width': 9, 'stroke-linecap': 'round' }, upR); el('rect', { x: 212, y: -622, width: 40, height: 16, rx: 6, fill: '#9C5620' }, upR);
  el('path', { d: 'M-236 -12 Q-246 -126 -130 -162 Q0 -182 130 -162 Q246 -126 236 -12 Q0 28 -236 -12Z', fill: RB }, g);
  el('path', { d: 'M-236 -12 Q0 28 236 -12 L232 -36 Q0 4 -232 -36Z', fill: GOLD }, g);
  el('path', { d: 'M-126 -150 Q-150 -300 -100 -387 Q0 -412 100 -387 Q150 -300 126 -150 Q0 -120 -126 -150Z', fill: BR }, g);
  el('path', { d: 'M-108 -380 Q10 -292 140 -178', fill: 'none', stroke: CL, 'stroke-width': 30, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-82 -390 Q0 -322 82 -390', fill: 'none', stroke: GOLD, 'stroke-width': 10 }, g);
  for (const s of [-1, 1]) { el('path', { d: `M${s * 112} -356 Q${s * 182} -282 ${s * 158} -200`, fill: 'none', stroke: BR, 'stroke-width': 42, 'stroke-linecap': 'round' }, g); el('circle', { cx: s * 158, cy: -190, r: 26, fill: BR }, g); }
  el('path', { d: 'M-25 -40 Q0 -70 25 -40 Q0 -20 -25 -40Z', fill: '#F48FB1' }, g);
  for (let i = -3; i <= 3; i++) el('path', { d: 'M0 0 Q-40 -50 0 -110 Q40 -50 0 0Z', fill: '#EC6F9A', transform: `translate(0 20) rotate(${i * 26}) ` }, g);
  el('ellipse', { cx: 0, cy: 14, rx: 200, ry: 26, fill: '#D85A8A' }, g);
  function face(pp_, sc, side) { const h = G(pp_); Tf(h, `translate(${side * 108} 22) scale(${sc})`);
    el('ellipse', { cx: 0, cy: 0, rx: 72, ry: 86, fill: side ? BRD : BR }, h);
    el('path', { d: 'M-74 8 Q-84 118 0 158 Q84 118 74 8 Q52 46 0 50 Q-52 46 -74 8Z', fill: BD }, h);
    el('path', { d: 'M-44 38 Q-22 22 0 34 Q22 22 44 38 Q22 46 0 40 Q-22 46 -44 38Z', fill: BD }, h);
    for (const s of [-1, 1]) { if (side && s !== side) continue; el('path', { d: `M${s * 28 - 14} -14 Q${s * 28} -4 ${s * 28 + 14} -14`, fill: 'none', stroke: '#3A2418', 'stroke-width': 5, 'stroke-linecap': 'round' }, h); }
    el('ellipse', { cx: 0, cy: -46, rx: 5, ry: 12, fill: RUBY }, h);
    el('rect', { x: -78, y: -78, width: 156, height: 26, rx: 10, fill: GOLDD }, h);
    el('path', { d: 'M-74 -68 L-56 -182 Q0 -230 56 -182 L74 -68Z', fill: GOLD }, h); el('circle', { cx: 0, cy: -120, r: 15, fill: RUBY, stroke: GOLDL, 'stroke-width': 3 }, h); el('circle', { cx: 0, cy: -218, r: 11, fill: GOLD }, h);
    return h; }
  const head = G(g); Tf(head, 'translate(0 -470)'); face(head, .78, -1); face(head, .78, 1); face(head, 1, 0);
  const o = { g, halo, head }; o.upd = t => { halo.setAttribute('opacity', f3(.8 + .2 * Math.sin(t * 2))); Tf(head, `translate(0 ${f3(-470 + 3 * Math.sin(t * 1.4))})`); }; return o; }

function Janamejay(p) { const g = G(p); const JS = '#C98B5E', RB = '#2C4A9E';
  el('path', { d: 'M-210 0 L-210 -560 Q-210 -670 0 -690 Q210 -670 210 -560 L210 0Z', fill: '#8E2C48', stroke: GOLD, 'stroke-width': 14 }, g);
  el('circle', { cx: 0, cy: -600, r: 26, fill: GOLD }, g);
  el('rect', { x: -240, y: -270, width: 480, height: 70, rx: 18, fill: '#A93A5A', stroke: GOLD, 'stroke-width': 8 }, g);
  el('path', { d: 'M-112 -262 L112 -262 L126 -70 L-126 -70Z', fill: '#F1E3C6' }, g);
  for (const s of [-1, 1]) { el('rect', { x: s * 70 - 30, y: -80, width: 60, height: 70, fill: JS }, g); el('ellipse', { cx: s * 74, cy: -8, rx: 44, ry: 16, fill: JS }, g); }
  el('path', { d: 'M-122 -258 Q-138 -420 -96 -482 Q0 -504 96 -482 Q138 -420 122 -258 Q0 -236 -122 -258Z', fill: RB }, g);
  el('path', { d: 'M-90 -480 Q0 -400 90 -480', fill: 'none', stroke: GOLD, 'stroke-width': 12 }, g); el('path', { d: 'M-70 -470 Q0 -370 70 -470', fill: 'none', stroke: GOLDL, 'stroke-width': 7 }, g); el('circle', { cx: 0, cy: -400, r: 14, fill: RUBY, stroke: GOLD, 'stroke-width': 4 }, g);
  el('path', { d: 'M-118 -300 L118 -300', stroke: GOLD, 'stroke-width': 16 }, g);
  for (const s of [-1, 1]) { el('path', { d: `M${s * 106} -466 Q${s * 175} -384 ${s * 168} -290`, fill: 'none', stroke: JS, 'stroke-width': 40, 'stroke-linecap': 'round' }, g); el('circle', { cx: s * 168, cy: -280, r: 25, fill: JS }, g); el('ellipse', { cx: s * 150, cy: -420, rx: 22, ry: 9, fill: GOLD }, g); }
  const head = G(g); Tf(head, 'translate(0 -566)');
  el('ellipse', { cx: 0, cy: -22, rx: 80, ry: 76, fill: '#1E1414' }, head);
  el('ellipse', { cx: 0, cy: 0, rx: 70, ry: 82, fill: JS }, head);
  for (const s of [-1, 1]) { el('ellipse', { cx: s * 70, cy: 6, rx: 12, ry: 20, fill: JS }, head); el('circle', { cx: s * 72, cy: 34, r: 11, fill: GOLD }, head); }
  const eyes = eyePair(head, 28, -8, 13, 10);
  for (const s of [-1, 1]) el('path', { d: `M${s * 14} -28 Q${s * 30} -36 ${s * 46} -28`, fill: 'none', stroke: '#1E1414', 'stroke-width': 6, 'stroke-linecap': 'round' }, head);
  el('path', { d: 'M-40 34 Q-20 22 0 32 Q20 22 40 34 Q48 26 52 18 Q44 42 20 40 Q0 44 -20 40 Q-44 42 -52 18 Q-48 26 -40 34Z', fill: '#1E1414' }, head);
  el('path', { d: 'M-14 54 Q0 60 14 54', fill: 'none', stroke: '#6E3A2A', 'stroke-width': 4, 'stroke-linecap': 'round' }, head);
  el('rect', { x: -76, y: -86, width: 152, height: 26, rx: 10, fill: GOLDD }, head);
  el('path', { d: 'M-72 -76 L-56 -214 Q0 -258 56 -214 L72 -76Z', fill: GOLD }, head); el('circle', { cx: 0, cy: -140, r: 16, fill: '#2E9C6B', stroke: GOLDL, 'stroke-width': 4 }, head); el('circle', { cx: 0, cy: -250, r: 12, fill: GOLD }, head);
  const o = { g, head }; o.upd = t => { eyes(t + .7); Tf(head, `translate(0 ${f3(-566 + 2 * Math.sin(t * 1.5))})`); }; return o; }

function Kund(p) { const g = G(p); el('path', { d: 'M-170 0 L170 0 L140 -90 L-140 -90Z', fill: '#B5532F' }, g); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) el('rect', { x: -140 + i * 47 + (r % 2) * 20 - r * 10, y: -86 + r * 29, width: 42, height: 24, rx: 3, fill: r % 2 ? '#C96A3F' : '#D27A4C' }, g);
  const fl = [mkMorph(g, ['flame1', 'flame2', 'flame3', 'flame1'], [0, .5, 1, 1.5], '#F2994A', { dur: .5 }), mkMorph(g, ['flame2', 'flame3', 'flame1', 'flame2'], [0, .5, 1, 1.5], '#FFD34D', { dur: .5 })];
  return { g, upd: t => { fl.forEach((f, i) => { f.upd((t * (1 + i * .15)) % 1.5); Tf(f.e, `translate(${i ? 10 : -6} ${-170 + i * 40}) scale(${i ? .95 : 1.45} ${i ? .9 : 1.5})`); }); } }; }

// ---------- SCENES
// S0: hook — ? morphs into Ganesh ji's quill
{ const s = scene('#FFF4DC'); const p = s.g; const R = rays(p, 540, 980, '#FFD98A', .35);
  hills(p, 1440, '#F4D9A6', '#EBC88A');
  const gn = Ganesh(G(p)); const desk = G(p); el('rect', { x: -170, y: -24, width: 340, height: 40, rx: 10, fill: '#8C5A34' }, desk); el('rect', { x: -150, y: 16, width: 22, height: 50, fill: '#6E4426' }, desk); el('rect', { x: 128, y: 16, width: 22, height: 50, fill: '#6E4426' }, desk);
  const pg = el('rect', { x: -130, y: -40, width: 260, height: 26, rx: 6, fill: '#FFF8E6', stroke: '#D9C59B', 'stroke-width': 3 }, desk);
  const mk = mkMorph(p, ['qmark', 'quill'], [0, c.ganesh], GOLD, { stroke: '#FFFFFF', sw: 8 }); const dot = el('circle', { cx: 0, cy: 0, r: 24, fill: GOLD, stroke: '#FFFFFF', 'stroke-width': 8 }, p);
  const ttl = G(p); big(ttl, 'MAHABHARAT', 92, '#B8323F', '#5A1420'); const sub = G(p); big(sub, 'KISNE LIKHI?', 74, INK, '#E8B04A');
  const arr = mkMorph(p, ['arrowS', 'arrowW'], [0, c.seedha], '#2E6FD8', { stroke: '#FFFFFF', sw: 6 });
  const jw = pill(p, 'JAWAB?', 54, INK, '#FFD400'); const ns = pill(p, 'SEEDHA NAHI!', 50, RUBY, '#FFFFFF');
  s.upd = t => { R(t);
    divine(gn.g, 540, 1300, t, c.ganesh - .2, 1e9, .74); gn.upd(t, { write: t > c.ganesh + .6, look: -.3 }); Tf(gn.quill, t < c.ganesh + .6 ? 'scale(0)' : 'translate(-150 -258) rotate(24) scale(.62)');
    pp(desk, 540, 1262, t, c.ganesh + .3, 1e9, 1);
    // ? -> quill, then quill flies to the hand
    mk.upd(t); const fly = E.ioC(inv(c.ganesh + .05, c.ganesh + .6, t)); vis(mk.e, t < c.ganesh + .6);
    const sc0 = Math.min(1, E.outB(inv(0, .45, t))) * 1.5; tf(mk.e, lerp(540, 427, fly), lerp(820, 1103, fly), lerp(sc0, .46, fly), lerp(sc0, .46, fly), lerp(0, 24, fly));
    vis(dot, t < c.ganesh - M + .1); tf(dot, 540, 820 + 95 * 1.5, sc0 * (1 - inv(c.ganesh - M - .2, c.ganesh - M + .1, t)));
    pp(ttl, 540, 470, t, c.maha, c.jawab, 1); pp(sub, 540, 565, t, c.maha + .25, c.jawab, 1);
    pp(jw, 540, 460, t, c.jawab, 1e9, 1); vis(arr.e, t >= c.jawab + .2); if (t >= c.jawab + .2) { arr.upd(t); tf(arr.e, 560, 585, .95 * E.outB(inv(c.jawab + .2, c.jawab + .6, t))); }
    pp(ns, 540, 690, t, c.seedha + .1, 1e9, 1); };
}
// S1: Vyas ji with the whole Mahabharat in his mind -> huge granth
{ const s = scene('url(#skyForest)', 540, 900); const p = s.g; hills(p, 1380, '#9FCB7E', '#86B867'); tree(p, 110, 1330, .9); tree(p, 980, 1320, 1.05, '#5FA868', '#3E8048');
  const v = Vyas(G(p)); const dots = [0, 1, 2].map(i => el('circle', { r: 14 + i * 7, fill: '#FFFFFF', stroke: '#C9D7E8', 'stroke-width': 4 }, p));
  const mk = mkMorph(p, ['circle', 'cloud', 'bigbook'], [0, c.mann, c.vishaal], '#FFFFFF', { stroke: '#C9D7E8', sw: 6 });
  const icons = G(p, { transform: 'translate(540 600)' }); const wheel = G(G(icons, { transform: 'translate(-140 0)' })); el('circle', { r: 46, fill: 'none', stroke: '#B8323F', 'stroke-width': 10 }, wheel); for (let i = 0; i < 8; i++) el('path', { d: 'M0 0 L46 0', stroke: '#B8323F', 'stroke-width': 6, transform: `rotate(${i * 45})` }, wheel); el('circle', { r: 10, fill: '#B8323F' }, wheel);
  const bow = G(G(icons)); el('path', { d: 'M-10 -60 Q50 0 -10 60', fill: 'none', stroke: '#7A4A22', 'stroke-width': 10, 'stroke-linecap': 'round' }, bow); el('path', { d: 'M-10 -60 L-10 60', stroke: '#555', 'stroke-width': 3 }, bow); el('path', { d: 'M-40 0 L45 0 M35 -9 L47 0 L35 9', fill: 'none', stroke: '#555', 'stroke-width': 5 }, bow);
  const crown = G(G(icons, { transform: 'translate(140 0)' })); el('path', { d: 'M-50 30 L-50 -20 L-25 5 L0 -35 L25 5 L50 -20 L50 30Z', fill: GOLD, stroke: GOLDD, 'stroke-width': 4 }, crown);
  const mt = G(p); TX(mt, 0, 0, 'MAHABHARAT', 50, '#B8323F');
  const bk = G(p); TX(bk, 0, -40, 'VISHAAL', 58, '#FFFFFF'); TX(bk, 0, 30, 'GRANTH', 58, '#FFD400'); TX(bk, 0, 110, '~1 LAKH SHLOK', 36, '#FFFFFF');
  const qm = G(p); big(qm, '?', 170, '#FFD400', INK); const lk = pill(p, 'LIKHE KAUN?', 52, INK, '#FFD400');
  s.upd = t => { divine(v.g, 540, 1310, t, c.sc[1] + .05, 1e9, .78); v.upd(t, { closed: t < c.par ? .7 : 0, look: t > c.par ? -.4 : 0 });
    dots.forEach((d, i) => pp(d, 610 + i * 40, 840 - i * 70, t, c.vyas + i * .15, 1e9, 1));
    const on = t >= c.mann - M - .1; vis(mk.e, on); mk.upd(t); mk.e.setAttribute('fill', cmix('#FFFFFF', '#B8323F', inv(c.vishaal - M, c.vishaal, t)));
    if (on) { const k = E.outB(inv(c.mann - M - .1, c.mann - M + .3, t)); tf(mk.e, 540, 560, (t < c.vishaal - M ? 1.75 : lerp(1.75, 1.35, inv(c.vishaal - M, c.vishaal, t))) * k); }
    const io = t < c.vishaal - M ? 1 : 1 - inv(c.vishaal - M, c.vishaal - M + .2, t);
    pp(mt, 540, 505, t, c.mann, c.vishaal - M + .1, 1);
    pp(wheel, 0, 0, t, c.poora, 1e9, io); pp(bow, 0, 0, t, c.poora + .25, 1e9, io); pp(crown, 0, 0, t, c.poora + .5, 1e9, io);
    pp(bk, 540, 560, t, c.vishaal, 1e9, 1); pp(qm, 820, 420, t, c.kaun - .1, 1e9, .8, 12); pp(lk, 540, 1500, t, c.kaun - .3, 1e9, 1); };
}
// S2: Brahma ji's advice — bubble morphs to quill
{ const s = scene('url(#skyDev)', 540, 700); const p = s.g; const R = rays(p, 540, 900, '#FFFFFF', .35);
  for (const [x, y, k] of [[150, 1280, 1], [930, 1300, 1.2], [540, 1380, 1.6]]) { const cl = G(p); el('path', { d: SH.cloud, fill: '#FFFFFF' }, cl); tf(cl, x, y, k * 1.2, k * .7); }
  const b = Brahma(G(p)); const mk = mkMorph(p, ['circle', 'bubble', 'quill'], [0, c.salaah, c.banaiye], '#FFFFFF', { stroke: '#2E6FD8', sw: 7 });
  const bt = G(p); TX(bt, 0, -18, 'LEKHAK', 52, '#2E6FD8'); TX(bt, 0, 42, 'GANESH JI', 50, '#B8323F');
  const sl = pill(p, 'BRAHMA JI KI SALAAH', 46, INK, '#FFD400');
  s.upd = t => { R(t); divine(b.g, 540, 1300, t, c.sc[2] + .1, 1e9, .8); b.upd(t);
    const on = t >= c.salaah - M - .1; vis(mk.e, on); mk.upd(t); mk.e.setAttribute('fill', t > c.banaiye - M ? cmix('#FFFFFF', GOLD, inv(c.banaiye - M, c.banaiye, t)) : '#FFFFFF');
    if (on) tf(mk.e, 540 + 260 * inv(c.banaiye - M, c.banaiye, t) * 0, 545, Math.min(1, E.outB(inv(c.salaah - M - .1, c.salaah - M + .3, t))) * (t > c.banaiye - M ? lerp(1.55, 1.25, inv(c.banaiye - M, c.banaiye, t)) : 1.55), undefined, 15 * inv(c.banaiye - M, c.banaiye, t));
    pp(bt, 540, 540, t, c.g2, c.banaiye - M, 1); pp(sl, 540, 1500, t, c.brahma, 1e9, .9); };
}
// S3: the two conditions + kathin shlok (Vyas left, Ganesh right; one icon morphs through)
{ const s = scene('#FFF1D8', 540, 900); const p = s.g; const R = rays(p, 540, 640, '#FFE0A0', .3);
  el('path', { d: 'M-60 1100 Q120 760 300 880 Q460 640 640 860 Q820 700 1140 980 L1140 2000 L-60 2000Z', fill: '#E9D5B2' }, p); el('path', { d: 'M-60 1240 Q540 1150 1140 1240 L1140 2000 L-60 2000Z', fill: '#D9BE8E' }, p);
  const v = Vyas(G(p)); const gn = Ganesh(G(p));
  const scr = G(p); const scrBody = el('rect', { x: -6, y: -22, width: 10, height: 44, fill: '#FFF8E6', stroke: '#D9C59B', 'stroke-width': 3 }, scr); const scrLines = G(scr); el('rect', { x: -14, y: -26, width: 18, height: 52, rx: 8, fill: '#B07A45' }, scr);
  const mk = mkMorph(p, ['quill', 'ring', 'inf', 'bulb', 'knot', 'hourglass', 'scroll'], [0, c.main, c.ruk, c.arth, c.kathin, c.samay, c.agle], GOLD, { stroke: '#FFFFFF', sw: 8 });
  const dot = el('circle', { r: 16, fill: RUBY, stroke: '#FFFFFF', 'stroke-width': 5 }, p);
  const s1 = pill(p, 'SHART 1: NON-STOP', 50, RUBY, '#FFFFFF'), s2 = pill(p, 'SHART 2: ARTH SAMJHO', 48, '#2E6FD8', '#FFFFFF'), s3 = pill(p, 'KATHIN SHLOK', 52, INK, '#FFD400'), s4 = pill(p, 'VYAS: AGLA SHLOK', 48, '#E8762B', '#FFFFFF');
  const tb = G(p); const vb = G(tb); el('path', { d: SH.cloud, fill: '#FFFFFF', stroke: '#E8762B', 'stroke-width': 5, transform: 'scale(.7 .55)' }, vb); TX(vb, 0, 14, 'NEXT...', 34, '#E8762B');
  s.upd = t => { R(t);
    divine(v.g, 270, 1290, t, c.sc[3] + .05, 1e9, .62); const vt = (t > c.l4 && t < c.likhenge + .3) || (t > c.l5 && t < c.jinhe);
    v.upd(t, { talk: vt, look: .5 });
    divine(gn.g, 800, 1290, t, c.sc[3] + .15, 1e9, .6); const wr = t > c.aapko && t < c.l4 || t > c.likhenge && t < c.kathin || t > c.agle;
    gn.upd(t, { write: wr, nod: t > c.sh1 && t < c.aapko - .2, look: -.5, closed: t > c.jinhe && t < c.samay + .6 ? .6 : 0 });
    // scroll grows while writing non-stop
    const len = 30 + 200 * inv(c.aapko, c.l4, t) + 100 * inv(c.likhenge, c.kathin, t); scrBody.setAttribute('width', f3(len)); pp(scr, 640, 1225, t, c.aapko - .2, 1e9, 1);
    // icon morph chain
    const on = t >= c.main - M - .2; vis(mk.e, on); mk.upd(t);
    const col = t < c.arth - M ? RUBY : t < c.kathin - M ? GOLD : t < c.samay - M ? '#5A4A8A' : t < c.agle - M ? '#2E9C6B' : '#E8762B'; mk.e.setAttribute('fill', col);
    if (on) tf(mk.e, 540, 640, Math.min(1, E.outB(inv(c.main - M - .2, c.main - M + .2, t))) * 1.25, undefined, t > c.kathin && t < c.samay - M ? 4 * Math.sin(t * 20) : 0);
    // dot running round the infinity loop
    const dOn = t > c.ruk && t < c.arth - M; vis(dot, dOn); if (dOn) { const a = (t - c.ruk) * 4 + Math.PI / 2, d = 1 + Math.sin(a) ** 2; tf(dot, 540 + 1.25 * 150 * Math.cos(a) / d, 640 + 1.25 * 150 * Math.sin(a) * Math.cos(a) / d, 1); }
    pp(s1, 540, 450, t, c.main, c.l4, 1); pp(s2, 540, 450, t, c.sh2, c.l5, 1); pp(s3, 540, 450, t, c.kathin, c.aur5, 1); pp(s4, 540, 450, t, c.aur5, 1e9, 1);
    pp(tb, 245, 770, t, c.aur5 + .1, 1e9, 1); };
}
// S4: research note — editions vs BORI Critical Edition
{ const s = scene('#1E2A44', 540, 960); const p = s.g; for (let i = 0; i < 40; i++) { const r = rng(i + 3); el('circle', { cx: r() * 1080, cy: r() * 1920, r: 2 + r() * 3, fill: '#FFFFFF', opacity: .12 }, p); }
  const st = stamp(p, 'EK ZAROORI BAAT', 56, '#E23B3B');
  const stack = G(p); const cols = ['#C0392B', '#2E6FD8', '#2E9C6B', '#E8762B', '#7A4FB5'];
  cols.forEach((col, i) => BOOKD(stack, (i % 2 ? 8 : -8), -i * 62, 300, 56, col, i === 2 ? 'ADI PARV' : ''));
  const sl = pill(p, 'KAI SANSKARAN', 40, '#FFFFFF', INK);
  const bori = G(p); el('rect', { x: -190, y: -240, width: 380, height: 480, rx: 18, fill: '#F4E9D0' }, bori); el('rect', { x: -190, y: -240, width: 34, height: 480, rx: 12, fill: '#B8323F' }, bori);
  TX(bori, 20, -170, 'BORI', 60, '#B8323F'); TX(bori, 20, -120, 'CRITICAL', 38, INK); TX(bori, 20, -80, 'EDITION', 38, INK);
  for (let i = 0; i < 6; i++) el('rect', { x: -130, y: -40 + i * 40, width: 290 - (i % 3) * 30, height: 14, rx: 7, fill: '#CDBF9F' }, bori);
  const frame = el('rect', { x: -230, y: -280, width: 460, height: 560, rx: 26, fill: 'none', stroke: '#FFD400', 'stroke-width': 7, 'stroke-dasharray': '22 14' }, p);
  const ml = pill(p, 'MOOL PAATH', 40, '#FFD400', INK);
  const card = mkMorph(p, ['card', 'note'], [0, c.baahar], '#FFD400', { stroke: '#FFFFFF', sw: 5 }); const ct = G(p); TX(ct, 0, -6, 'GANESH-LEKHAK', 25, INK); TX(ct, 0, 30, 'PRASANG', 27, INK);
  const out = pill(p, 'BAAHAR', 48, '#E23B3B', '#FFFFFF');
  s.upd = t => { pp(st, 540, 470, t, c.l6, 1e9, 1, -4);
    pp(stack, 260, 1000, t, c.prasang - .2, 1e9, 1); pp(sl, 260, 1090, t, c.prasang + .2, 1e9, 1);
    pp(bori, 760, 900, t, c.bori, 1e9, .82); vis(frame, t > c.mool); frame.setAttribute('opacity', f3(inv(c.mool, c.mool + .3, t))); Tf(frame, `translate(760 900) scale(.82)`); pp(ml, 760, 640, t, c.mool + .1, 1e9, 1);
    // passage card: pops out of ADI PARV, flies into BORI, then is moved outside the frame
    const k0 = E.outB(inv(c.adi, c.adi + .4, t)); const a = E.ioC(inv(c.jabki + .3, c.bori + .6, t)), b = E.ioC(inv(c.baahar - .9, c.baahar - .1, t));
    let x = lerp(lerp(260, 770, a), 390, b), y = lerp(lerp(800, 960, a), 1230, b); const sc = t < c.adi ? 0 : k0 * lerp(1, .75, a) * lerp(1, 1.05, b);
    vis(card.e, t >= c.adi); vis(ct, t >= c.adi); card.upd(t); tf(card.e, x, y, sc, sc, lerp(-6, 0, a) + b * -5); tf(ct, x, y, sc, sc, lerp(-6, 0, a) + b * -5);
    pp(out, 760, 1235, t, c.baahar, 1e9, .9); };
}
// S5: tusk -> kalam, later lok parampara
{ const s = scene('#FFF1D6', 540, 860); const p = s.g; const R = rays(p, 540, 880, '#FFD98A', .4); hills(p, 1430, '#F2D7A0', '#E9C584');
  const gn = Ganesh(G(p)); const GX = 540, GY = 1290, GS = .82;
  const mk = mkMorph(p, ['tusk', 'quill'], [0, c.kalam], IVORY, { stroke: '#D6C59C', sw: 4 }); const glow = hl(p, 0, 0, 120, 'haloW');
  const bn = pill(p, 'BAAD KI LOK PARAMPARA', 46, '#7A4FB5', '#FFFFFF'); const nt = G(p); TX(nt, 0, 0, 'mool granth mein nahi', 36, '#7A4FB5', 'Poppins', 700);
  const lbl = pill(p, 'DAANT  →  KALAM', 50, INK, '#FFD400');
  s.upd = t => { R(t); divine(gn.g, GX, GY, t, c.sc[5] + .05, 1e9, GS);
    const gone = t >= c.todkar; vis(gn.tuskR, !gone); vis(gn.stub, gone); Tf(gn.quill, t < c.kalam + .7 ? 'scale(0)' : 'translate(-150 -258) rotate(24) scale(.62)');
    gn.upd(t, { look: t > c.todkar ? -.6 : 0, write: t > c.kalam + .7 && t < c.baad, closed: t > c.daant && t < c.todkar ? .6 : 0 });
    // tusk (head-local -44,96) -> world
    const tx0 = GX + GS * -44, ty0 = GY + GS * (-455 + 96);
    const lift = E.ioC(inv(c.todkar, c.todkar + .5, t)), fly = E.ioC(inv(c.kalam + .1, c.kalam + .7, t));
    const x = lerp(lerp(tx0, 300, lift), GX + GS * -150 + 5, fly), y = lerp(lerp(ty0, 700, lift), GY + GS * -230, fly), sc = lerp(lerp(.46 * GS, 1.3, lift), .55 * GS, fly);
    vis(mk.e, gone && t < c.kalam + .7); mk.upd(t); tf(mk.e, x, y, sc, sc, lerp(lerp(-20, 0, lift), 24, fly));
    vis(glow, t > c.daant && t < c.kalam + .7); glow.setAttribute('opacity', f3(.9 * Math.min(inv(c.daant, c.daant + .3, t), 1 - inv(c.kalam + .4, c.kalam + .7, t)))); Tf(glow, `translate(${f3(gone ? x : tx0)} ${f3(gone ? y : ty0)})`);
    pp(lbl, 540, 470, t, c.daant, c.baad - .1, 1); pp(bn, 540, 470, t, c.baad, 1e9, 1); pp(nt, 540, 560, t, c.lok + .2, 1e9, 1); };
}
// S6: next episode — Janamejay's sarp-yagya
{ const s = scene('url(#skyNight)', 540, 960); const p = s.g; for (let i = 0; i < 60; i++) { const r = rng(i + 77); el('circle', { cx: r() * 1080, cy: r() * 1100, r: 1.5 + r() * 3, fill: '#FFFFFF', opacity: .3 + r() * .6 }, p); }
  el('path', { d: 'M-60 1250 Q540 1170 1140 1250 L1140 2000 L-60 2000Z', fill: '#241E46' }, p);
  const jg = hl(p, 760, 1080, 330, 'haloR'); const j = Janamejay(G(p)); const kd = Kund(G(p));
  const smoke = mkMorph(p, ['cloud', 'cobra'], [0, c.sarp], '#6E6A9E', { stroke: '#A9A6D6', sw: 5 });
  const ae = pill(p, 'AGLA EPISODE', 54, '#FFD400', INK); const sy = pill(p, 'SARP-YAGYA', 46, '#E8762B', '#FFFFFF'); const kq = pill(p, 'KATHA PEHLI BAAR?', 44, '#FFFFFF', INK);
  const rj = pill(p, 'RAJA JANAMEJAY', 36, '#2C4A9E', '#FFFFFF');
  s.upd = t => { pp(ae, 540, 450, t, c.l8, 1e9, 1); divine(j.g, 300, 1290, t, c.sc[6] + .05, 1e9, .62); j.upd(t); pp(rj, 300, 1500, t, c.raja, 1e9, .9);
    pp(kd.g, 780, 1290, t, c.sc[6] + .3, 1e9, 1); kd.upd(t); jg.setAttribute('opacity', f3(.7 + .3 * Math.sin(t * 9) * Math.sin(t * 5.3)));
    const on = t > c.sarp - M - .5; vis(smoke.e, on); smoke.upd(t); smoke.e.setAttribute('fill', cmix('#6E6A9E', '#2E9C6B', inv(c.sarp - M, c.sarp, t)));
    if (on) tf(smoke.e, 790, lerp(1000, 900, inv(c.sarp - M - .5, c.sarp, t)), Math.min(1, E.outC(inv(c.sarp - M - .5, c.sarp - M, t))) * 1.3, undefined, 4 * Math.sin(t * 2));
    pp(sy, 790, 680, t, c.sarp + .1, 1e9, 1); pp(kq, 540, 560, t, c.katha8, 1e9, 1); };
}
// S7: CTA
{ const s = scene('#FFD400', 540, 1000); const p = s.g; const R = rays(p, 540, 960, '#FFFFFF', .3);
  const ky = G(p); big(ky, 'WHYSPLAINED', 104, INK, '#FFFFFF'); const qq = G(p); big(qq, 'KYUN? KAISE?', 56, RUBY, '#FFFFFF');
  const bt = mkMorph(p, ['circle', 'button'], [0, c.sub], RUBY, { stroke: '#FFFFFF', sw: 8 }); const btx = G(p); TX(btx, 0, 20, 'SUBSCRIBE', 54, '#FFFFFF');
  const hand = G(p); el('path', { d: 'M0 0 L0 -70 Q0 -88 16 -88 Q32 -88 32 -70 L32 -20 L80 -14 Q104 -10 100 16 L92 80 Q88 100 66 100 L18 100 Q0 100 -10 84 L-46 24 Q-56 6 -40 -2 Q-26 -8 -14 6Z', fill: '#FFFFFF', stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' }, hand);
  s.upd = t => { R(t); pp(ky, 540, 700, t, c.brand, 1e9, 1); pp(qq, 540, 800, t, c.brand + .25, 1e9, 1);
    const on = t > c.sub - M - .2; vis(bt.e, on); bt.upd(t); const press = t > c.tap && t < c.tap + .18 ? .92 : 1; if (on) tf(bt.e, 540, 1060, Math.min(1, E.outB(inv(c.sub - M - .2, c.sub - M + .2, t))) * press);
    bt.e.setAttribute('fill', t > c.tap ? '#8A8A8A' : RUBY); pp(btx, 540, 1060, t, c.sub, 1e9, press); btx.firstChild.textContent = t > c.tap ? 'SUBSCRIBED' : 'SUBSCRIBE';
    const hx = lerp(860, 640, E.ioC(inv(c.sub, c.tap, t))), hy = lerp(1300, 1100, E.ioC(inv(c.sub, c.tap, t))); pp(hand, hx, hy, t, c.sub, 1e9, 1); };
}
// S8: closing — shraddha & shodh in balance
{ const s = scene('#FFF6E5', 540, 900); const p = s.g; const R = rays(p, 540, 760, '#FFE3A6', .35);
  const sc = G(p); el('rect', { x: -14, y: -520, width: 28, height: 520, fill: '#8C5A34' }, sc); el('path', { d: 'M-110 0 L110 0 L80 -40 L-80 -40Z', fill: '#6E4426' }, sc);
  const beam = G(sc); el('rect', { x: -340, y: -12, width: 680, height: 24, rx: 12, fill: '#B07A45' }, beam); el('circle', { r: 26, fill: GOLD }, beam);
  const pans = [-1, 1].map(sd => { const pg = G(beam); el('path', { d: `M${sd * 320} 0 L${sd * 320 - 110} 230 M${sd * 320} 0 L${sd * 320 + 110} 230`, stroke: '#7A5236', 'stroke-width': 5 }, pg); const bowl = G(pg); el('path', { d: 'M-130 0 Q0 80 130 0Z', fill: GOLD, stroke: GOLDD, 'stroke-width': 5 }, bowl); Tf(bowl, `translate(${sd * 320} 230)`); return { pg, bowl }; });
  const diya = G(pans[0].bowl); el('path', { d: 'M-70 -10 Q0 40 70 -10 Q60 -40 0 -40 Q-60 -40 -70 -10Z', fill: '#C96A3F' }, diya); const fl = el('path', { d: SH.flame1, fill: '#FFB020', transform: 'translate(0 -70) scale(.45)' }, diya);
  const mag = G(pans[1].bowl); BOOKD(mag, -10, -40, 150, 46, '#2E6FD8'); el('circle', { cx: 40, cy: -110, r: 42, fill: '#CFEFFF', stroke: INK, 'stroke-width': 9 }, mag); el('path', { d: 'M70 -80 L110 -40', stroke: INK, 'stroke-width': 14, 'stroke-linecap': 'round' }, mag);
  const l1 = pill(p, 'SHRADDHA', 46, '#E8762B', '#FFFFFF'), l2 = pill(p, 'SHODH', 46, '#2E6FD8', '#FFFFFF');
  const mk = mkMorph(p, ['flame1', 'heart'], [0, c.samman], RUBY, { stroke: '#FFFFFF', sw: 7 });
  const fin = G(p); big(fin, 'SAHI TAREEKA', 70, INK, '#FFD400');
  s.upd = t => { R(t); pp(sc, 540, 1300, t, c.sc[8] + .05, 1e9, 1);
    const tilt = t < c.shodh ? -9 * inv(c.l9, c.l9 + .5, t) : t < c.dono ? lerp(-9, 7, E.outB(inv(c.shodh, c.shodh + .5, t))) : lerp(7, 0, E.outE(inv(c.dono, c.dono + .9, t)));
    Tf(beam, `translate(0 -520) rotate(${f3(tilt + (t > c.dono + .9 ? .6 * Math.sin(t * 2) : 0))})`); pans.forEach((q, i) => Tf(q.pg, `rotate(${f3(-tilt - (t > c.dono + .9 ? .6 * Math.sin(t * 2) : 0))} ${(i ? 1 : -1) * 320} 0)`));
    pp(diya, 0, -10, t, c.l9 + .1, 1e9, 1); fl.setAttribute('transform', `translate(0 -70) scale(${f3(.45 + .03 * Math.sin(t * 11))} ${f3(.45 + .05 * Math.sin(t * 7))})`); pp(mag, 0, -10, t, c.shodh, 1e9, 1);
    pp(l1, 220, 1100, t, c.l9 + .2, 1e9, 1); pp(l2, 860, 1100, t, c.shodh + .1, 1e9, 1);
    const on = t > c.samman - M - .3; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 560, Math.min(1, E.outB(inv(c.samman - M - .3, c.samman - M + .1, t))) * (.75 + .03 * Math.sin(t * 6)));
    pp(fin, 540, 1550, t, c.sahi, 1e9, 1); };
}

// ---------- captions
const CAP = G(S, { opacity: .9 }); const pages = []; { let cur = []; const W = c.words;
  const flush = () => { if (cur.length) pages.push(cur); cur = []; };
  W.forEach((w, i) => { const s = cur.map(x => x.w).join(' '); if (cur.length && (cur.length >= 3 || (s + ' ' + w.w).length > 16 || cur[cur.length - 1].line !== w.line)) flush(); cur.push(w); if (/[,.?!:]$/.test(w.w)) flush(); }); flush(); }
const capEls = pages.map(pg => { const g = G(CAP); const str = pg.map(w => w.w.replace(/\.\.\.$/, '').toUpperCase()); const sz = 44; const ws = str.map(s => meas(`900 ${sz}px Poppins`, s)); const gap = 14, tot = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  el('rect', { x: -tot / 2 - 22, y: -sz * .95, width: tot + 44, height: sz * 1.5, rx: 18, fill: '#000000', opacity: .38 }, g); let x = -tot / 2; const ts = str.map((s, i) => { const e = TX(g, x + ws[i] / 2, 0, s, sz, '#FFFFFF'); e.setAttribute('stroke', '#000000'); e.setAttribute('stroke-width', 2); x += ws[i] + gap; return e; }); return { g, ts }; });
const CAPY = 1385;
function caps(t) { pages.forEach((pg, i) => { const t0 = pg[0].s, t1 = i + 1 < pages.length ? Math.min(pages[i + 1][0].s - .05, pg[pg.length - 1].e + .6) : pg[pg.length - 1].e + .6; const on = t >= t0 - .05 && t < t1 && !THUMB; vis(capEls[i].g, on);
  if (on) { Tf(capEls[i].g, `translate(540 ${CAPY})`); pg.forEach((w, k) => capEls[i].ts[k].setAttribute('fill', t >= w.s && t < (pg[k + 1] ? pg[k + 1].s : t1) ? '#FFD400' : '#FFFFFF')); } }); }

let TH = null;
if (THUMB) { const p = G(S); el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#FFD400' }, p); const R = rays(p, 540, 1150, '#FFFFFF', .35, 20); R(0);
  el('path', { d: 'M-60 1470 Q540 1380 1140 1470 L1140 2000 L-60 2000Z', fill: '#F2B92B' }, p);
  hl(p, 600, 1120, 380, 'haloW');
  const v = Vyas(G(p)); tf(v.g, 205, 1450, .5); v.upd(2, { talk: false, look: .6 });
  const gn = Ganesh(G(p)); tf(gn.g, 610, 1450, .74); gn.upd(2.2, { look: -.2 });
  const scr = G(p); el('rect', { x: -150, y: -22, width: 300, height: 44, rx: 6, fill: '#FFF8E6', stroke: '#D9C59B', 'stroke-width': 3 }, scr); for (let i = 0; i < 3; i++) el('path', { d: `M${-125} ${-8 + i * 9} L${90 - i * 30} ${-8 + i * 9}`, stroke: '#B08A4E', 'stroke-width': 3 }, scr); el('rect', { x: -164, y: -28, width: 22, height: 56, rx: 9, fill: '#B07A45' }, scr); tf(scr, 560, 1418, 1, 1, -3);
  const q = G(p); big(q, '?', 300, RUBY, INK); tf(q, 935, 1180, 1, 1, 12);
  const h1 = G(p); big(h1, 'KYA GANESH JI NE', 68, INK, '#FFFFFF'); tf(h1, 540, 600, 1);
  const h2 = G(p); big(h2, 'MAHABHARAT', 128, RUBY, INK); tf(h2, 540, 735, 1);
  const h3 = G(p); big(h3, 'LIKHI THI?', 80, INK, '#FFFFFF'); tf(h3, 540, 835, 1);
  const ep = G(p); el('rect', { x: -110, y: -52, width: 220, height: 104, rx: 18, fill: RUBY, stroke: '#FFFFFF', 'stroke-width': 8 }, ep); TX(ep, 0, 24, 'EP-3', 66, '#FFFFFF'); tf(ep, 170, 485, 1, 1, -8);
  const sr = G(p); TX(sr, 0, 0, 'MAHABHARAT SERIES', 34, INK); tf(sr, 650, 498, 1);
  const br = G(p); big(br, 'WHYSPLAINED', 64, INK, '#FFFFFF'); tf(br, 540, 1720, 1);
  TH = p; }
window.renderAt = t => { if (THUMB) { SC.forEach(s => vis(s.g, false)); caps(-9); return; } SC.forEach((s, i) => { const t0 = c.sc[i], t1 = i + 1 < SC.length ? c.sc[i + 1] + WIPE : 1e9; const on = t >= t0 && t < t1; vis(s.g, on);
    if (!on) return; if (i > 0) { s.g.setAttribute('clip-path', `url(#${s.id})`); s.circ.setAttribute('r', f3(2300 * E.ioC(inv(t0, t0 + WIPE, t)))); }
    s.upd(t); });
  caps(t); };
await document.fonts.ready; window.renderAt(0); window.__ready = true;
})();
