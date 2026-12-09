// Shared kit: shape morph library + flat-vector characters (Ganesh, Vyas, Brahma, Janamejay, Kund)
var M = .45;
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

function Vyas(p, o_ = {}) { const g = G(p); const VS = o_.skin || '#7A5238', RB = o_.robe || '#E8762B', RL = o_.robeL || '#F39A4A', BD = o_.beard || '#F2EFE8', HR = o_.hair || '#E2DDD2';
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

function Janamejay(p, o_ = {}) { const g = G(p); const JS = o_.skin || '#C98B5E', RB = o_.robe || '#2C4A9E';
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

