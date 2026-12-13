// "Mandodari: Ravan se vivah se pehle kaun thin?" felt style, Hindi (Devanagari) captions.
// Uses _lib/felt.part.js + _lib/felt-cast.part.js + _lib/mandodari-cast.part.js.
(async function () {
await Promise.all([['900 40px Poppins', 'मंदोदरी'], ['700 40px Poppins', 'मंदोदरी'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const BASE = location.pathname.replace(/[^/]*$/, '');
const J = await (await fetch(BASE + 'words.json')).json();
const { buildCues } = await import(BASE + 'cues.mjs');
const c = buildCues(J); window.CUES = c;
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };
const THUMB = new URLSearchParams(location.search).get('thumb') === '1';

// ---------- defs
{ const rg = (id, stops, o = {}) => { const g = el('radialGradient', { id, cx: o.cx || .5, cy: o.cy || .5, r: o.r || .6 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  rg('gRev', [['0', '#F6C86A'], ['.45', '#C8662A'], ['1', '#3E140E']], { cy: .42, r: .7 });
  rg('gPink', [['0', '#FFE0C8'], ['.5', '#E8708A'], ['1', '#5A1A3A']], { cy: .4, r: .75 });
  rg('gMagic', [['0', '#9FE8D8'], ['.5', '#2E7A8A'], ['1', '#0E1E3A']], { cy: .45, r: .75 });
  rg('gAura', [['0', '#FFF6D0'], ['.5', 'rgba(255,214,120,.45)'], ['1', 'rgba(255,190,90,0)']]);
  lg('skyNight', [['0', '#140E36'], ['.55', '#4A2466'], ['.85', '#B2506A'], ['1', '#F09A6A']]);
  lg('skyGold', [['0', '#3A1A4A'], ['.5', '#C8603A'], ['.8', '#F2A84A'], ['1', '#FFE0A0']]);
  lg('skyForest', [['0', '#7FCBE8'], ['.6', '#CDEFD8'], ['1', '#F6F0C8']]);
  lg('room', [['0', '#1E1640'], ['1', '#3E2656']]); }
const at = (p, x, y, s = 1, r = 0) => G(p, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s} ${Math.abs(s)})` });
const appear = (t, t0, d = .45) => t < t0 ? 0 : E.outB(inv(t0, t0 + d, t), 2);
const fadeIO = (t, t0, t1 = 1e9, d = .3) => t < t0 || t > t1 ? 0 : clamp((t - t0) / d) * (1 - clamp((t - t1 + d) / d));
const show = (e, t, t0, t1 = 1e9) => { const u = fadeIO(t, t0, t1); vis(e, u > .002); e.setAttribute('opacity', f3(u)); return u; };
function walk(t, t0, t1, x0, x1) { const u = E.ioQ(inv(t0, t1, t)), mv = t > t0 && t < t1; return { x: lerp(x0, x1, u), bob: mv ? -Math.abs(Math.sin(t * 7)) * 14 : 0, sw: mv ? 22 * Math.sin(t * 7) : 0 }; }
function feltX(p, s = 1) { const g = G(p, { filter: 'url(#fShS)' }); for (const r of [45, -45]) felt(at(g, 0, 0, s, r), rrD(-22, -120, 44, 240, 18), '#D7263D', { inset: 6, stitch: '#FFD6D6' }); return g; }
const tag = (p, str, fill = '#4A1E10') => ribbonTitle(p, str, { size: 42, fill });
const HEART = 'M0 34 C-70 -8 -46 -66 0 -34 C46 -66 70 -8 0 34Z';
function hearts(p, n, seed) { const r = rng(seed), H = []; for (let i = 0; i < n; i++) { const g = G(p); felt(g, HEART, i % 3 ? '#E8466A' : '#FF8AA8', { inset: 5, sw: 2, stitch: '#FFE0E8' }); H.push({ g, x: r() * 2 - 1, d: r(), s: .4 + r() * .5 }); }
  return (t, t0, cx, cy, spread = 260) => H.forEach(h => { const u = t - t0 - h.d * .8; vis(h.g, u > 0 && u < 3); if (u <= 0) return; const k = clamp(u / 3);
    Tf(h.g, `translate(${f3(cx + h.x * spread + 20 * Math.sin(u * 3 + h.d * 6))} ${f3(cy - u * 160)}) scale(${f3(h.s * Math.min(1, u * 4))})`); h.g.setAttribute('opacity', f3(1 - k * k)); }); }
function stars(p, n, seed, h = 900) { const r = rng(seed), S2 = []; for (let i = 0; i < n; i++) { const x = r() * 1500 - 210, y = r() * h - 300, s = 2 + r() * 4;
    S2.push([el('path', { d: `M${f3(x)} ${f3(y - s * 2)} L${f3(x + s * .6)} ${f3(y - s * .6)} L${f3(x + s * 2)} ${f3(y)} L${f3(x + s * .6)} ${f3(y + s * .6)} L${f3(x)} ${f3(y + s * 2)} L${f3(x - s * .6)} ${f3(y + s * .6)} L${f3(x - s * 2)} ${f3(y)} L${f3(x - s * .6)} ${f3(y - s * .6)}Z`, fill: '#FFF4D0' }, p), r() * 6]); }
  return t => S2.forEach(([e, ph]) => e.setAttribute('opacity', f3(.45 + .55 * Math.abs(Math.sin(t * 1.4 + ph))))); }
function sparkles(p, n, seed, col = '#FFF4C0') { const r = rng(seed), P = []; for (let i = 0; i < n; i++) { const g = G(p); felt(g, 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', col, { stitch: false, inset: 2 }); P.push({ g, a: r() * 6.28, d: .5 + r() * .7, ph: r() * 3 }); }
  return (t, cx, cy, R = 200, on = 1) => P.forEach(q => { const k = Math.abs(Math.sin(t * 2.2 + q.ph)); vis(q.g, on > .01); Tf(q.g, `translate(${f3(cx + Math.cos(q.a + t * .3) * R * q.d)} ${f3(cy + Math.sin(q.a + t * .3) * R * q.d)}) scale(${f3(on * (.4 + .8 * k))})`); }); }
function puff(p) { const g = G(p), B = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; B.push([feltCirc(g, 0, 0, 60, '#FFFFFF', { inset: 6, stitch: '#DDE6F0', tex: .6 }), a]); }
  return (t, t0, x, y, s = 1) => { const u = (t - t0) / .7; vis(g, u > 0 && u < 1); if (u <= 0 || u >= 1) return; B.forEach(([e, a]) => Tf(e, `translate(${f3(x + Math.cos(a) * 110 * s * E.outC(u))} ${f3(y + Math.sin(a) * 90 * s * E.outC(u))}) scale(${f3(s * (1 - u) * 1.3)})`)); }; }
function qmark(p) { const g = G(p, { filter: 'url(#fShS)' }); const e = TX(g, 0, 0, '?', 220, '#FFD84A'); e.setAttribute('stroke', '#5A1420'); e.setAttribute('stroke-width', 14); e.setAttribute('paint-order', 'stroke'); return g; }
function vajra(p) { const g = G(p, { filter: 'url(#fShS)' }); el('circle', { r: 170, fill: 'url(#gWhite)' }, g); feltRect(g, -16, -70, 32, 140, 10, FELT.goldD, { inset: 3, sw: 2 });
  for (const s of [-1, 1]) { felt(g, `M-18 ${s * 70} Q-70 ${s * 130} -30 ${s * 190} Q-36 ${s * 130} 0 ${s * 110} Q36 ${s * 130} 30 ${s * 190} Q70 ${s * 130} 18 ${s * 70}Z`, FELT.gold, { inset: 4, sw: 2, stitch: '#FFF1C4' });
    felt(g, `M-8 ${s * 100} L0 ${s * 200} L8 ${s * 100}Z`, FELT.gold, { stitch: false }); gem(g, 0, s * 80, 9, '#2E7AD8'); } return g; }
function bolt(p) { const g = G(p, { filter: 'url(#fGlow)' }); felt(g, 'M20 -300 L-50 -60 L10 -60 L-40 160 L80 -110 L20 -110 L70 -300Z', '#FFE04A', { inset: 6, sw: 2, stitch: '#FFFFFF' }); return g; }

// ---------- sets
function lankaSet(p, sky = 'url(#skyNight)') { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: sky }, p); const ST = stars(p, 40, 5);
  const moon = G(p); el('circle', { cx: 0, cy: 0, r: 220, fill: 'url(#gWhite)', opacity: .6 }, moon); felt(moon, ellD(0, 0, 90), '#FFF1C8', { inset: 8, stitch: '#FFFFFF' }); Tf(moon, 'translate(820 300)');
  felt(p, 'M-600 1060 L1680 1060 L1680 1300 L-600 1300Z', '#2A3A7A', { inset: 0, stitch: false }); for (const y of [1090, 1150, 1220]) seam(p, `M-400 ${y} Q-200 ${y - 12} 0 ${y} Q200 ${y + 12} 400 ${y} Q600 ${y - 12} 800 ${y} Q1000 ${y + 12} 1200 ${y} Q1400 ${y - 12} 1600 ${y}`, '#8AA6E8', { sw: 3 });
  felt(p, 'M-100 1100 Q300 860 540 880 Q800 860 1180 1100Z', '#5A2E3A', { inset: 0, stitch: '#8A4A5A' });
  const pal = G(p); const gold = '#F2B03A', goldD = '#D9862A';
  feltRect(pal, 250, 700, 580, 300, 10, gold, { inset: 10, stitch: '#FFF1C4' }); feltRect(pal, 220, 670, 640, 50, 10, goldD, { inset: 6, stitch: '#FFF1C4' });
  for (const [x, w, h] of [[340, 110, 220], [540, 200, 340], [740, 110, 220]]) { felt(pal, `M${x - w / 2} 670 Q${x - w / 2} ${670 - h * .6} ${x} ${670 - h} Q${x + w / 2} ${670 - h * .6} ${x + w / 2} 670Z`, '#F6C24A', { inset: 8, stitch: '#FFF1C4' });
    el('path', { d: `M${x} ${670 - h} L${x} ${670 - h - 60}`, stroke: '#6A3A1C', 'stroke-width': 4 }, pal); felt(pal, `M${x} ${670 - h - 60} L${x + 44} ${670 - h - 48} L${x} ${670 - h - 36}Z`, '#D7263D', { stitch: false }); }
  for (let i = 0; i < 4; i++) { const x = 320 + i * 150; felt(pal, `M${x - 26} 900 L${x - 26} 820 Q${x} 780 ${x + 26} 820 L${x + 26} 900Z`, '#FFE79A', { inset: 4, sw: 2, stitch: false }); }
  felt(p, 'M-600 1300 L1680 1300 L1680 2600 L-600 2600Z', '#3A1E2E', { inset: 0, stitch: false }); felt(p, 'M-600 1300 Q540 1250 1680 1300 L1680 1340 Q540 1290 -600 1340Z', '#C98A2E', { inset: 0, stitch: false });
  return { moon, pal, upd: t => ST(t) }; }
function warmSet(p, bg = 'url(#gRev)') { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: bg }, p); const R = rayFan(p, 540, 900, { op: .2, n: 20, len: 1800 });
  felt(p, 'M-600 1630 L1680 1630 L1680 2600 L-600 2600Z', '#2E1216', { inset: 0, stitch: false }); seam(p, 'M-400 1650 L1500 1650', '#E2A93B', { sw: 3 });
  const EM = embers(p, 26, 21, { col: '#FFE3A0', r: 3.5, h: 1700 }); return t => { R(t); EM(t); }; }
function tree(p, x, y, s, col = '#3E9A4A', seed = 1) { const g = at(p, x, y, s); feltRect(g, -26, -300, 52, 300, 14, '#7A4A2A', { inset: 5, stitch: '#C99A6A' });
  const r = rng(seed); for (const [dx, dy, rr] of [[-90, -330, 110], [90, -340, 110], [0, -440, 130], [0, -300, 100]]) felt(g, fPolar(a => rr * (1 + .06 * Math.sin(a * 7 + r() * 6))), shade(col, (r() - .5) * .25), { inset: 9, stitch: '#BFF0B8' }).setAttribute('transform', `translate(${dx} ${dy})`);
  return g; }
function forestSet(p) { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#skyForest)' }, p);
  for (const [x, y, s] of [[160, 260, .9], [860, 200, .7]]) felt(at(p, x, y, s), fPolar(a => 70 + 22 * Math.abs(Math.sin(a * 2.5)), 80, 1.8, .7), '#FFFFFF', { inset: 7, stitch: '#BFE0F0', tex: .6 });
  felt(p, 'M-600 1100 Q0 960 540 1030 Q1100 960 1680 1100 L1680 2600 L-600 2600Z', '#7FBF5A', { inset: 0, stitch: '#B8E89A' });
  [[-60, 1120, 1.2, '#2E7A3E'], [1120, 1110, 1.25, '#2E7A3E'], [180, 1080, .8, '#4EA85A'], [900, 1070, .75, '#4EA85A'], [540, 1040, .55, '#3E9A4A']].forEach(([x, y, s, col], i) => tree(p, x, y, s, col, i + 3));
  felt(p, 'M-600 1300 Q540 1220 1680 1300 L1680 2600 L-600 2600Z', '#5EA846', { inset: 0, stitch: false });
  const r = rng(9); for (let i = 0; i < 26; i++) { const x = r() * 1300 - 110, y = 1340 + r() * 600; felt(p, `M${f3(x - 14)} ${f3(y)} Q${f3(x - 4)} ${f3(y - 40)} ${f3(x)} ${f3(y - 50)} Q${f3(x + 4)} ${f3(y - 40)} ${f3(x + 14)} ${f3(y)}Z`, '#3E8A36', { stitch: false, inset: 2 }); }
  for (let i = 0; i < 10; i++) { const x = r() * 1200 - 60, y = 1400 + r() * 500; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28; feltCirc(p, x + Math.cos(a) * 12, y + Math.sin(a) * 12, 10, i % 2 ? '#FFFFFF' : '#F28AB2', { stitch: false, inset: 2 }); } feltCirc(p, x, y, 7, '#F2C230', { stitch: false }); }
  for (const [x, y, s] of [[60, 1420, 1], [1020, 1440, 1.1]]) felt(at(p, x, y, s), fPolar(a => 90 * (1 + .1 * Math.sin(a * 6)), 80, 1.4, .8), '#3E8A36', { inset: 8, stitch: '#A8E08A' });
  const BF = sparkles(p, 6, 31, '#F2E04A'); return t => BF(t, 540, 900, 520); }
function mandapSet(p) { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#gPink)' }, p); const R = rayFan(p, 540, 1000, { op: .16, n: 22, len: 1800, col: '#FFF0D0' });
  felt(p, 'M-600 1500 L1680 1500 L1680 2600 L-600 2600Z', '#7A1E3A', { inset: 0, stitch: false }); for (let x = -60; x < 1200; x += 120) felt(p, `M${x} 1540 L${x + 40} 1600 L${x} 1660 L${x - 40} 1600Z`, '#F2B03A', { inset: 4, sw: 2, stitch: '#FFE09A' });
  for (const x of [90, 990]) { feltRect(p, x - 32, 420, 64, 1100, 12, '#F2B03A', { inset: 7, stitch: '#FFE09A' }); for (let y = 480; y < 1500; y += 120) feltCirc(p, x, y, 18, '#E8608A', { stitch: false, inset: 3 }); }
  felt(p, 'M40 420 L1040 420 L980 300 Q540 200 100 300Z', '#D7263D', { inset: 10, stitch: '#FFE09A' }); felt(p, 'M40 420 L1040 420 L1040 470 L40 470Z', '#F2B03A', { inset: 5, stitch: '#FFF1C4' });
  for (let i = 0; i < 9; i++) { const x = 120 + i * 105, n = 5 + (i % 2) * 2; for (let k = 0; k < n; k++) feltCirc(p, x, 490 + k * 30, 15, k % 2 ? '#F28A1A' : '#F6C230', { stitch: false, inset: 2 }); }
  const L = lamp(p, { scale: 1.5, stand: 0, seed: 61, glow: 260 }); Tf(L.g, 'translate(540 1500)');
  feltRect(p, 420, 1480, 240, 70, 12, '#8A4A20', { inset: 6, stitch: '#F2C76A' });
  return { upd: t => { R(t); L.upd(t, 1.2); } }; }
function pondSet(p) { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#gMagic)' }, p); const ST = stars(p, 30, 8, 800);
  felt(p, 'M-600 1150 Q540 1060 1680 1150 L1680 2600 L-600 2600Z', '#2E6A4A', { inset: 0, stitch: '#6AAA7A' });
  felt(p, ellD(540, 1560, 620, 210), '#2E7AB0', { inset: 12, stitch: '#9FD8F0' }); for (const r of [140, 300, 460]) seam(p, `M${540 - r} 1560 Q540 ${1560 + r * .3} ${540 + r} 1560`, '#9FD8F0', { sw: 3, op: .5 });
  for (const [x, y, s] of [[260, 1600, 1], [820, 1520, .8], [560, 1640, 1.25]]) { felt(at(p, x, y, s), 'M0 0 L60 -16 A70 40 0 1 1 60 16Z', '#4EAA4A', { inset: 6, stitch: '#BFF0B8' }); }
  for (const [x, y] of [[170, 1500], [930, 1610]]) { const g = at(p, x, y, .8); itemShape(g, 'lotus'); }
  for (const x of [-40, 1120]) for (let i = 0; i < 6; i++) feltStroke(p, bez([x + i * 14 - 40, 1300], [x + i * 10 - 30, 1150], [x + i * 18 - 40, 1050], [x + i * 22 - 60, 960 + i * 12], 20), u => 9 - 6 * u, '#3E8A36', { stitch: false });
  return t => ST(t); }
function chamberSet(p) { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#room)' }, p);
  for (const x of [120, 960]) { feltRect(p, x - 40, 300, 80, 1000, 10, '#C98A2E', { inset: 7, stitch: '#FFE09A' }); feltRect(p, x - 60, 280, 120, 50, 10, FELT.goldD, { inset: 5, stitch: '#FFE09A' }); }
  for (const s of [-1, 1]) felt(p, s < 0 ? 'M-100 200 Q300 260 520 220 Q300 520 140 900 Q60 700 -100 760Z' : 'M1180 200 Q780 260 560 220 Q780 520 940 900 Q1020 700 1180 760Z', '#5A2A7A', { inset: 12, stitch: '#F6C86A' });
  felt(p, 'M-100 160 L1180 160 L1180 250 Q540 330 -100 250Z', '#3A1A5A', { inset: 9, stitch: '#F6C86A' });
  const win = G(p); felt(win, 'M400 900 L400 560 Q400 420 540 420 Q680 420 680 560 L680 900Z', '#1E2A5A', { inset: 9, stitch: '#9FC0F0' }); el('circle', { cx: 600, cy: 540, r: 34, fill: '#FFF4D6' }, win);
  felt(p, 'M-600 1300 L1680 1300 L1680 2600 L-600 2600Z', '#24162E', { inset: 0, stitch: false });
  felt(p, 'M-100 1300 L1180 1300 L1180 1500 L-100 1500Z', '#4A2A5A', { inset: 0, stitch: false }); for (let x = -60; x < 1200; x += 120) felt(p, `M${x} 1330 L${x + 40} 1390 L${x} 1450 L${x - 40} 1390Z`, '#C98A2E', { inset: 4, sw: 2, stitch: '#FFE09A' });
  const L = [[120, 1300], [960, 1300]].map(([x, y], i) => { const l = lamp(p, { scale: .9, stand: 0, seed: i + 40 }); Tf(l.g, `translate(${x} ${y - 700})`); return l; });
  return { upd: t => L.forEach(l => l.upd(t)) }; }
function couch(p) { const g = G(p, { filter: 'url(#fSh)' }); feltRect(g, 160, 1180, 760, 120, 26, '#8A2E6A', { inset: 9, stitch: '#F2C8E2' }); feltRect(g, 160, 1260, 760, 70, 14, FELT.goldD, { inset: 6, stitch: '#FFE09A' });
  for (const x0 of [180, 870]) feltRect(g, x0, 1320, 30, 60, 8, FELT.goldD, { inset: 3, sw: 1.6 }); feltEll(g, 850, 1170, 80, 40, '#F2B03A', { inset: 6, stitch: '#FFF1C4' }); return g; }

// ---------- scenes
// every camera key is pushed down and in, so the puppets sit higher and larger and the captions fall on their legs
const cam = (p, t, keys) => camAt(p, t, keys.map(([a, x, y, z]) => [a, x, y + 170, z * 1.15]));
const SCN = []; function mk(t0) { const g = G(S), cam = G(g), hud = G(g), s = { g, cam, hud, t0, upd: null }; SCN.push(s); return s; }
const MANDO_CHILD = { ...MANDO, headScale: 1.45, nath: false, pallu: null, seed: 26 };

// A: hook. Ravan's chief queen, Mandodari... but who was she before?
{ const s = mk(c.sc[0]); const p = s.cam; const L = lankaSet(p);
  const rv = feltRavan(p, RAVAN_O); const aura = el('circle', { r: 330, fill: 'url(#gAura)' }, p); const md = feltHuman(p, MANDO);
  const SP = sparkles(p, 10, 3); const Q = [0, 1, 2].map(() => qmark(p)); const PET = embers(p, 24, 13, { col: '#F28AB2', r: 6, h: 1600, y0: 200 });
  const t1 = ribbonTitle(s.hud, 'मंदोदरी', { size: 80, sub: 'रावण की पटरानी' }), t2 = ribbonTitle(s.hud, 'विवाह से पहले कौन?', { size: 62, fill: '#4A1E5A' }), t3 = ribbonTitle(s.hud, 'सुंदर और अनोखी कहानी', { size: 56, fill: '#7A1824' });
  s.upd = t => { cam(p, t, [[0, 540, 1050, 1.0], [c.mando0, 600, 1050, 1.0], [c.par0, 620, 1050, 1.0], [c.kaun0, 620, 1100, 1.25], [c.l1, 620, 1100, 1.25], [c.sc[1] + .5, 600, 1000, 1.05]]); L.upd(t);
    const ru = appear(t, c.ravan0 - .1, .6) * (1 - clamp((t - c.par0 - .6) / .6)); vis(rv.g, ru > .002); rv.g.setAttribute('opacity', f3(clamp(ru))); tf(rv.g, 300, 1700, .62 * (.85 + .15 * clamp(ru))); rv.upd(t, { mood: 'calm', look: 1, aR: 12, bR: 20 });
    const mu = appear(t, c.mando0 - .1, .6); vis(md.g, mu > .002); vis(aura, mu > .002); tf(md.g, 700, 1700, .64 * mu, .64 * mu); Tf(aura, `translate(700 1120) scale(${f3(mu * (1 + .05 * Math.sin(t * 3)))})`);
    md.upd(t, { mood: t > c.kaun0 && t < c.l1 ? 'calm' : 'happy', look: t < c.par0 ? -.6 : 0, aR: t > c.l1 ? 40 + 6 * Math.sin(t * 2) : 10, bR: t > c.l1 ? 60 : 20, aL: 10, bL: 24, tilt: t > c.kaun0 && t < c.l1 ? -6 : 0 });
    SP(t, 700, 1100, 260, clamp(mu)); PET(t);
    Q.forEach((q, i) => { const u = appear(t, c.kaun0 + i * .12) * (1 - clamp((t - c.l1 - .2) / .3)); vis(q, u > .002); Tf(q, `translate(${[420, 980, 880][i]} ${f3([900, 960, 760][i] + 12 * Math.sin(t * 3 + i))}) rotate(${[-14, 12, 4][i]}) scale(${f3(u * [.8, .7, .55][i])})`); });
    titleAt(t1, t, c.mando0 - .1, c.vivah0 - .1); titleAt(t2, t, c.vivah0 - .1, c.l1 - .1); titleAt(t3, t, c.l1, 1e9); }; }

// B: Valmiki Ramayan, Uttar Kand. Father Maya, the asura architect; mother, the apsara Hema.
{ const s = mk(c.sc[1]); const p = s.cam; const W = warmSet(p, 'url(#gRev)');
  const bk = feltBook(p, 'वाल्मीकि रामायण', 'उत्तर कांड');
  const plan = G(p); { felt(plan, rrD(-170, -120, 340, 240, 10), '#2E5A9A', { inset: 8, stitch: '#BFE0FF' }); for (const d of ['M-110 70 L-110 -10 L-60 -60 L-10 -10 L-10 70', 'M10 70 L10 -30 Q60 -100 110 -30 L110 70', 'M-140 70 L140 70']) seam(plan, d, '#E8F4FF', { sw: 4, dash: '1 0', op: .95 }); }
  const may = feltHuman(p, MAYA); const hm = feltHuman(p, HEMA); const SP = sparkles(p, 10, 17, '#E8FFFF'); const girl = feltHuman(p, MANDO_CHILD); const heart = G(p); felt(heart, HEART, '#E8466A', { inset: 5, stitch: '#FFE0E8' });
  const tM = tag(s.hud, 'मय दानव', '#3E2A6A'), tH = tag(s.hud, 'अप्सरा हेमा', '#1E6A6A');
  const t1 = ribbonTitle(s.hud, 'उत्तर कांड', { sub: 'वाल्मीकि रामायण' }), t2 = ribbonTitle(s.hud, 'पिता: मय दानव', { size: 60, fill: '#3E2A6A', sub: 'असुरों के महान शिल्पी' }), t3 = ribbonTitle(s.hud, 'माता: अप्सरा हेमा', { size: 60, fill: '#1E6A6A' });
  s.upd = t => { cam(p, t, [[c.sc[1], 540, 1000, 1.15], [c.l2 + .8, 540, 1000, 1.05], [c.pita - .2, 540, 1080, 1.0], [c.l3, 540, 1100, 1.0]]); W(t);
    const bu = appear(t, c.l2 - .1, .6), bm = E.ioQ(inv(c.pita - .3, c.pita + .4, t)); vis(bk, bu > .002); Tf(bk, `translate(${f3(540)} ${f3(lerp(940, 860, bm) + 8 * Math.sin(t * 2))}) scale(${f3(bu * lerp(1.15, .62, bm))})`);
    const mu = appear(t, c.may2 - .2, .6); vis(may.g, mu > .002); tf(may.g, 280, 1700, .6 * mu, .6 * mu); may.upd(t, { mood: 'happy', look: t > c.l3 ? 1 : .3, aR: 50 + 8 * Math.sin(t * 1.5), bR: 50, aL: 10 });
    const pu = appear(t, c.asur2 - .1, .5) * (1 - clamp((t - c.mata) / .4)); vis(plan, pu > .002); Tf(plan, `translate(320 ${f3(950 + 8 * Math.sin(t * 2))}) rotate(-6) scale(${f3(pu * .9)})`);
    const hu = appear(t, c.apsara3 - .2, .7); vis(hm.g, hu > .002); const fl = -16 * Math.sin(t * 2); tf(hm.g, 800, 1650 + fl - (1 - clamp(hu)) * 120, .58 * clamp(hu)); hm.g.setAttribute('opacity', f3(clamp(hu))); hm.upd(t, { mood: 'happy', look: -.6, aL: 40 + 10 * Math.sin(t * 1.7), bL: 40, aR: 20, bR: 30 });
    SP(t, 800, 1150, 240, clamp(hu));
    const gu = appear(t, c.hema, .5); vis(girl.g, gu > .002); tf(girl.g, 540, 1720, .4 * gu, .4 * gu); girl.upd(t, { mood: 'happy', look: Math.sin(t * 1.3), aL: 30, bL: 20, aR: 30, bR: 20 });
    const hh = appear(t, c.hema + .3, .5); vis(heart, hh > .002); Tf(heart, `translate(540 ${f3(1190 + 8 * Math.sin(t * 4))}) scale(${f3(hh * .9)})`);
    titleAt(tM, t, c.may2 + .3, c.mata, 280, 790, 1); titleAt(tH, t, c.hema - .1, 1e9, 800, 760, 1);
    titleAt(t1, t, c.l2, c.pita - .1); titleAt(t2, t, c.pita - .1, c.l3 - .1); titleAt(t3, t, c.l3 - .1, 1e9); }; }

// C: one day, hunting in the forest, Ravan meets Maya, with a very beautiful girl.
{ const s = mk(c.sc[2]); const p = s.cam; const F = forestSet(p);
  const rv = feltRavan(p, RAVAN_O); const glow = el('circle', { r: 280, fill: 'url(#gAura)' }, p); const md = feltHuman(p, MANDO); const may = feltHuman(p, MAYA);
  const SP = sparkles(p, 12, 23); const H = hearts(p, 6, 41);
  const tR = tag(s.hud, 'रावण', '#2E1A40'), tY = tag(s.hud, 'मय दानव', '#3E2A6A'), tK = tag(s.hud, 'मंदोदरी', '#A8205A');
  const t1 = ribbonTitle(s.hud, 'वन में शिकार', { fill: '#2E6A3E' }), t2 = ribbonTitle(s.hud, 'मय दानव से भेंट', { size: 60, fill: '#3E2A6A' }), t3 = ribbonTitle(s.hud, 'अत्यंत सुंदर कन्या', { size: 60, fill: '#A8205A' });
  s.upd = t => { cam(p, t, [[c.sc[2], 540, 1000, 1.1], [c.shikar, 540, 1080, 1.0], [c.l5, 560, 1080, 1.0], [c.kanya5, 700, 1100, 1.2], [c.sc[3] + .5, 700, 1100, 1.25]]); F(t);
    const wr = walk(t, c.van - .2, c.ravan4 + .8, -260, 270); tf(rv.g, wr.x, 1700 + wr.bob, .6); rv.upd(t, { mood: t > c.kanya5 ? 'shock' : 'calm', look: 1, aL: 8 + wr.sw, aR: 12 - wr.sw, bR: 20 });
    const wm = walk(t, c.may4 - .6, c.may4 + .6, 1340, 830); tf(may.g, wm.x, 1690 + wm.bob, .58); may.upd(t, { mood: 'happy', look: -1, aL: 8 + wm.sw, aR: 10 - wm.sw });
    const mu = clamp((t - c.l5 - .1) / .6), mx = lerp(870, 640, E.ioQ(mu)); vis(md.g, mu > .002); vis(glow, mu > .002); tf(md.g, mx, 1720, .56); Tf(glow, `translate(${f3(mx)} 1180)`); glow.setAttribute('opacity', f3(mu));
    md.upd(t, { mood: 'happy', look: -1, tilt: -5, aL: 10, aR: 60, bR: 120 });
    SP(t, mx, 1160, 230, clamp((t - c.sundar5 + .2) / .4)); H(t, c.kanya5 + .1, 270, 1000, 120);
    titleAt(tR, t, c.ravan4, c.l5, 270, 720, 1); titleAt(tY, t, c.may4 + .2, c.l5, 830, 780, 1); titleAt(tK, t, c.kanya5 + .2, 1e9, 640, 760, 1);
    titleAt(t1, t, c.l4, c.bhent - .1); titleAt(t2, t, c.bhent - .1, c.l5 - .1); titleAt(t3, t, c.sundar5 - .1, 1e9); }; }

// D: dialogue. "Aap kaun hain?" / "Main Maya hoon... meri putri Mandodari... patni ke roop mein sweekar karein."
{ const s = mk(c.sc[3]); const p = s.cam; const F = forestSet(p);
  const rv = feltRavan(p, RAVAN_O); const may = feltHuman(p, MAYA); const md = feltHuman(p, MANDO); const H = hearts(p, 9, 77);
  const t1 = ribbonTitle(s.hud, 'आप कौन हैं?', { size: 66, fill: '#2E1A40', sub: 'रावण' }), t2 = ribbonTitle(s.hud, 'मैं मय हूँ', { size: 66, fill: '#3E2A6A', sub: 'दानवों का शिल्पी' });
  const t3 = ribbonTitle(s.hud, 'मेरी पुत्री मंदोदरी', { size: 60, fill: '#A8205A', sub: 'मय दानव' }), t4 = ribbonTitle(s.hud, 'पत्नी रूप में स्वीकार करें', { size: 52, fill: '#7A1824', sub: 'मय दानव' });
  s.upd = t => { cam(p, t, [[c.sc[3], 420, 1080, 1.3], [c.le6, 420, 1080, 1.3], [c.l7 - .1, 720, 1080, 1.3], [c.putri - .2, 720, 1080, 1.25], [c.mando8, 640, 1080, 1.15], [c.patni - .3, 540, 1080, 1.0], [c.sc[4] + .5, 540, 1060, 1.05]]); F(t);
    const rTalk = t > c.l6 && t < c.le6; tf(rv.g, 270, 1700, .6); rv.upd(t, { talk: rTalk, mood: t > c.patni ? 'happy' : 'calm', look: t > c.l7 && t < c.mando8 ? 1 : t > c.mando8 ? .6 : 1, aR: rTalk ? 60 + 12 * Math.sin(t * 3) : 12, bR: rTalk ? 60 : 20 });
    const mTalk = t > c.l7 && t < c.le8; tf(may.g, 760, 1690, .58);
    may.upd(t, { talk: mTalk, mood: 'happy', look: -1, aL: t > c.putri && t < c.chahta ? 70 : mTalk ? 30 + 10 * Math.sin(t * 2) : 10, bL: t > c.putri && t < c.chahta ? 30 : 30, aR: t > c.chahta ? 50 : 10, bR: t > c.chahta ? 60 : 20 });
    tf(md.g, 1000, 1720, .54); md.upd(t, { mood: 'happy', look: t > c.patni ? -1 : -.4, tilt: t > c.mando8 ? -8 : -3, aL: 30, bL: 110, aR: 30, bR: 110 });
    H(t, c.patni, 640, 1000, 360);
    titleAt(t1, t, c.l6, c.l7 - .1); titleAt(t2, t, c.l7 - .1, c.l8 - .1); titleAt(t3, t, c.l8 - .1, c.chahta - .1); titleAt(t4, t, c.chahta - .1, 1e9); }; }

// E: the wedding, and Maya's gift: a divine shakti.
{ const s = mk(c.sc[4]); const p = s.cam; const M = mandapSet(p);
  const rv = feltRavan(p, { ...RAVAN_O, weapon: null }); const md = feltHuman(p, MANDO); const may = feltHuman(p, MAYA);
  const gar = [0, 1].map(() => { const g = G(p); garland(g); return g; }); const PET = embers(p, 34, 51, { col: '#F28A1A', r: 7, h: 1600, y0: 100 }); const PET2 = embers(p, 20, 52, { col: '#E8466A', r: 6, h: 1600, y0: 100 });
  const sp = shaktiSpear(p); const RF = rayFan(p, 540, 640, { op: 0, n: 16, len: 900, col: '#FFF4D6' }); const rays = p.lastChild; p.insertBefore(rays, rv.g); p.insertBefore(sp, rv.g);
  const t1 = ribbonTitle(s.hud, 'रावण - मंदोदरी विवाह', { size: 56, fill: '#A8205A' }), t2 = ribbonTitle(s.hud, 'दिव्य शक्ति की भेंट', { size: 58, fill: '#1E3A7A', sub: 'मय दानव' });
  s.upd = t => { cam(p, t, [[c.sc[4], 540, 1150, 1.15], [c.vivah9, 540, 1150, 1.0], [c.l10, 540, 1100, 1.0], [c.shakti, 540, 1000, 1.05], [c.sc[5] + .5, 540, 1000, 1.1]]); M.upd(t); PET(t); PET2(t);
    const ga = appear(t, c.vivah9, .5); tf(rv.g, 330, 1700, .58); rv.upd(t, { mood: 'happy', look: t > c.shakti ? .3 : 1, aR: t > c.shakti ? 120 * clamp((t - c.shakti) / .6) : 30, bR: t > c.shakti ? 30 : 60, aL: 10 });
    tf(md.g, 760, 1720, .56); md.upd(t, { mood: 'happy', look: -1, tilt: -6, aL: 30, bL: 110, aR: 10 });
    gar.forEach((g, i) => { vis(g, ga > .002); Tf(g, i ? `translate(760 ${f3(1720 - .56 * 0)}) scale(${f3(.56 * ga)})` : `translate(330 1700) scale(${f3(.58 * ga)})`); });
    const yu = appear(t, c.l10 - .2, .6); vis(may.g, yu > .002); tf(may.g, 1040 - (1 - clamp(yu)) * -200, 1640, .46); may.upd(t, { mood: 'happy', look: -1, aL: 110, bL: 20 });
    const su = appear(t, c.divya - .1, .7); vis(sp, su > .002); Tf(sp, `translate(540 ${f3(lerp(400, 820, E.outC(clamp(su))) + 10 * Math.sin(t * 2.4))}) rotate(${f3(8 * Math.sin(t * 1.3))}) scale(${f3(su)})`);
    rays.setAttribute('opacity', f3(clamp(su) * .4)); RF(t);
    titleAt(t1, t, c.l9, c.l10 - .1); titleAt(t2, t, c.divya - .2, 1e9); }; }

// F: her son Meghnad, whom the world knows as Indrajit.
{ const s = mk(c.sc[5]); const p = s.cam; const L = lankaSet(p, 'url(#skyGold)');
  const md = feltHuman(p, MANDO); const mg = feltHuman(p, MEGH); const vj = vajra(p); const SP = sparkles(p, 8, 61);
  const t1 = ribbonTitle(s.hud, 'पुत्र: मेघनाद', { size: 64, fill: '#1E2E7A' }), t2 = ribbonTitle(s.hud, 'इंद्रजीत', { size: 84, fill: '#7A1824', sub: 'इंद्र को जीतने वाला' });
  s.upd = t => { cam(p, t, [[c.sc[5], 540, 1150, 1.15], [c.megh, 600, 1150, 1.05], [c.indra, 600, 1050, 1.0], [c.sc[6] + .5, 600, 1050, 1.0]]); L.upd(t);
    tf(md.g, 380, 1720, .6); md.upd(t, { mood: 'happy', look: .8, aR: 40, bR: 20, aL: 10 });
    const gu = appear(t, c.putra - .1, .5), hop = -Math.abs(Math.sin(t * 4)) * 18 * clamp(gu); vis(mg.g, gu > .002); tf(mg.g, 700, 1730 + hop, .5 * gu, .5 * gu); mg.upd(t, { mood: 'happy', look: -.5, aR: t > c.indra ? 140 : 30, bR: 20, aL: 30 });
    const vu = appear(t, c.indra - .1, .6); vis(vj, vu > .002); Tf(vj, `translate(860 ${f3(820 + 10 * Math.sin(t * 2))}) rotate(${f3(30 + 10 * Math.sin(t))}) scale(${f3(vu * .8)})`);
    SP(t, 700, 1300, 220, clamp(gu));
    titleAt(t1, t, c.megh - .2, c.indra - .1); titleAt(t2, t, c.indra - .1, 1e9); }; }

// G: a later folk tale: an apsara, cursed into a frog, returns to a girl through tapasya. Not in Valmiki.
{ const s = mk(c.sc[6]); const p = s.cam; const P = pondSet(p);
  const aps = feltHuman(p, { ...MANDO, veil: '#DDF2FA', seed: 27 }); const fr = feltFrog(p, {}); const halo = el('circle', { r: 220, fill: 'url(#gAura)' }, p); const girl = feltHuman(p, MANDO);
  const bl = bolt(p); const flash = el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: '#FFFFFF', opacity: 0 }, p); const PF = puff(p); const SP = sparkles(p, 12, 71, '#E8FFFF');
  const bk = feltBook(p, 'वाल्मीकि रामायण', 'मूल कथा'); const X = feltX(p, 1.1);
  const t1 = ribbonTitle(s.hud, 'लोक कथा', { size: 72, fill: '#1E5A6A', sub: 'बाद की कहानियाँ' }), t2 = ribbonTitle(s.hud, 'शाप से मेंढकी', { size: 62, fill: '#2E7A3E' }), t3 = ribbonTitle(s.hud, 'तपस्या से कन्या', { size: 62, fill: '#A8205A' });
  const t4 = ribbonTitle(s.hud, 'वाल्मीकि रामायण में नहीं', { size: 54, fill: '#7A1824' });
  s.upd = t => { cam(p, t, [[c.sc[6], 540, 1150, 1.1], [c.apsara12, 540, 1200, 1.0], [c.mendhki, 540, 1350, 1.25], [c.kanya13 - .2, 540, 1350, 1.25], [c.kanya13 + .3, 540, 1200, 1.0], [c.l14, 540, 1100, 1.0]]); P(t);
    const au = appear(t, c.mando12 - .1, .6) * (t < c.mendhki ? 1 : 0); vis(aps.g, au > .002); tf(aps.g, 540, 1660 - 20 * Math.sin(t * 2), .58 * clamp(au)); aps.upd(t, { mood: t > c.shaap ? 'shock' : 'happy', aL: 40 + 10 * Math.sin(t * 1.7), bL: 40, aR: 40 + 10 * Math.sin(t * 1.5), bR: 40 });
    SP(t, 540, 1150, 260, clamp(au) * (t < c.shaap ? 1 : 0));
    const bu = fadeIO(t, c.shaap - .05, c.shaap + .45, .08); vis(bl, bu > .01); bl.setAttribute('opacity', f3(bu)); Tf(bl, 'translate(560 900)'); flash.setAttribute('opacity', f3(bu * .5)); vis(flash, bu > .01);
    PF(t, c.mendhki - .05, 540, 1380, 1.2); PF(t, c.kanya13 - .05, 540, 1450, 1.4);
    const fu = t >= c.mendhki && t < c.kanya13 ? appear(t, c.mendhki, .4) : 0; vis(fr.g, fu > .002); tf(fr.g, 540, 1470 - Math.abs(Math.sin(t * 3)) * 20 * (t < c.tapasya ? 1 : 0), .85 * fu); fr.upd(t, { closed: t > c.tapasya, happy: t < c.tapasya });
    const hu = t >= c.tapasya && t < c.kanya13 ? clamp((t - c.tapasya) / .5) : 0; vis(halo, hu > .01); Tf(halo, `translate(540 1360) scale(${f3(hu * (1 + .08 * Math.sin(t * 5)))})`);
    const gu = appear(t, c.kanya13, .5) * (1 - clamp((t - c.l14 + .2) / .4)); vis(girl.g, gu > .002); tf(girl.g, 540, 1680, .6 * gu, .6 * gu); girl.upd(t, { mood: 'happy', aL: 50, bL: 40, aR: 50, bR: 40 });
    const ku = appear(t, c.l14 - .1, .6); vis(bk, ku > .002); Tf(bk, `translate(540 ${f3(1150 + 8 * Math.sin(t * 2))}) scale(${f3(ku * 1.1)})`);
    const xu = appear(t, c.nahi14 - .1); vis(X, xu > .002); Tf(X, `translate(540 1150) scale(${f3(xu * 1.2)})`);
    titleAt(t1, t, c.lok - .2, c.shaap - .1); titleAt(t2, t, c.shaap - .1, c.tapasya - .1); titleAt(t3, t, c.tapasya - .1, c.l14 - .1); titleAt(t4, t, c.l14 - .1, 1e9); }; }

// H: Sundar Kand. Hanuman sees her for the first time and, dazzled by her radiance, takes her for Sita.
{ const s = mk(c.sc[7]); const p = s.cam; const R = chamberSet(p); couch(p);
  const aura = el('circle', { r: 360, fill: 'url(#gAura)' }, p); const md = feltHuman(p, MANDO); const hn = feltHanuman(p, {}); const th = thought(p, 'सीता?'); const SP = sparkles(p, 10, 81);
  const t1 = ribbonTitle(s.hud, 'सुंदर कांड', { size: 72, fill: '#2A1E5A' }), t2 = ribbonTitle(s.hud, 'मंदोदरी का तेज', { size: 62, fill: '#A8205A' }), t3 = ribbonTitle(s.hud, 'सीता समझ बैठे', { size: 62, fill: '#7A1824', sub: 'हनुमान' });
  s.upd = t => { cam(p, t, [[c.sc[7], 540, 1100, 1.1], [c.hanuman, 600, 1100, 1.0], [c.tej, 480, 1150, 1.2], [c.sita - .4, 640, 1100, 1.05], [c.sc[8] + .5, 640, 1100, 1.05]]); R.upd(t);
    tf(md.g, 260, 1210, .5, .5, 90); md.upd(t, { mood: 'sleep', aL: 0, aR: 0 });
    const au = .35 + .65 * clamp((t - c.dekha) / .8); Tf(aura, `translate(470 1150) scale(${f3(au * (1 + .05 * Math.sin(t * 3)))})`); aura.setAttribute('opacity', f3(au));
    SP(t, 470, 1150, 300, clamp((t - c.tej) / .5));
    const hu = clamp((t - c.hanuman + .3) / .7), hx = lerp(1300, 860, E.ioQ(hu)); tf(hn.g, hx, 1720, .6); hn.upd(t, { mood: t > c.sita ? 'shock' : 'calm', look: -1, aR: 14, bR: 70, aL: t > c.tej ? 60 : 10, bL: t > c.tej ? 90 : 30, tilt: t > c.dekha ? -8 : 0 });
    const tu = appear(t, c.sita - .3, .4); vis(th, tu > .002); Tf(th, `translate(${f3(hx - 200)} ${f3(1000 + 6 * Math.sin(t * 3))}) scale(${f3(tu * -.85)} ${f3(tu * .85)})`); th.lastChild.setAttribute('transform', 'scale(-1 1)');
    titleAt(t1, t, c.l15, c.tej - .1); titleAt(t2, t, c.tej - .1, c.sita - .1); titleAt(t3, t, c.sita - .1, 1e9); }; }

// I: the asura architect's daughter, the apsara's child, the queen of Lanka, who kept showing Ravan the path of dharma.
{ const s = mk(c.sc[8]); const p = s.cam; const L = lankaSet(p, 'url(#skyGold)');
  const path = G(p); felt(path, 'M380 2600 L700 2600 L580 1310 L500 1310Z', '#FFE3A0', { inset: 10, stitch: '#FFFFFF' }); const pglow = el('circle', { cx: 540, cy: 1300, r: 420, fill: 'url(#gWhite)' }, path);
  const rv = feltRavan(p, RAVAN_O); const aura = el('circle', { r: 340, fill: 'url(#gAura)' }, p); const md = feltHuman(p, { ...MANDO, crown: true, tiara: false, crownH: 110 }); const may = feltHuman(p, MAYA), hm = feltHuman(p, HEMA);
  const SP = sparkles(p, 12, 91); const PET = embers(p, 20, 93, { col: '#F28AB2', r: 6, h: 1600, y0: 200 });
  const tA = tag(s.hud, 'शिल्पी की बेटी', '#3E2A6A'), tB = tag(s.hud, 'अप्सरा की संतान', '#1E6A6A');
  const t1 = ribbonTitle(s.hud, 'लंका की रानी', { size: 70, fill: '#7A1824' }), t2 = ribbonTitle(s.hud, 'धर्म का मार्ग', { size: 72, fill: '#1E5A3A', sub: 'मंदोदरी की सीख' }), t3 = ribbonTitle(s.hud, 'मंदोदरी', { size: 92, fill: '#A8205A', sub: 'MYTHOCHAPTERS' });
  s.upd = t => { cam(p, t, [[c.sc[8], 540, 1050, 1.0], [c.lanka, 540, 1100, 1.05], [c.ravan17, 540, 1100, 1.0], [c.dharm, 540, 1080, .98], [c.D, 540, 1040, .94]]); L.upd(t); PET(t);
    const iu = 1 - clamp((t - c.lanka + .2) / .5);
    const yu = appear(t, c.shilpi16 - .2, .5) * iu; vis(may.g, yu > .002); tf(may.g, 270, 1720, .54 * yu, .54 * yu); may.upd(t, { mood: 'happy', look: 1, aR: 40, bR: 40 });
    const hu = appear(t, c.apsara16 - .2, .5) * iu; vis(hm.g, hu > .002); tf(hm.g, 810, 1700 - 14 * Math.sin(t * 2), .52 * hu, .52 * hu); hm.upd(t, { mood: 'happy', look: -1, aL: 40, bL: 40 });
    const mu = appear(t, c.lanka - .1, .6); vis(md.g, mu > .002); vis(aura, mu > .002); const mx = lerp(540, 700, E.ioQ(inv(c.ravan17 - .2, c.ravan17 + .6, t)));
    tf(md.g, mx, 1730, .64 * mu, .64 * mu); Tf(aura, `translate(${f3(mx)} 1120) scale(${f3(mu)})`);
    const point = clamp((t - c.dharm + .2) / .5); md.upd(t, { mood: t > c.ravan17 ? 'calm' : 'happy', look: t > c.ravan17 ? -1 : 0, aL: 20 + 100 * point, bL: 10, aR: 12, talk: t > c.ravan17 + .2 && t < c.vend });
    const ru = appear(t, c.ravan17 - .2, .6); vis(rv.g, ru > .002); tf(rv.g, 280, 1700, .6 * clamp(ru)); rv.g.setAttribute('opacity', f3(clamp(ru))); rv.upd(t, { mood: 'angry', look: t > c.marg ? -.5 : 1, aR: 12, bR: 20, tilt: t > c.marg ? 6 : 0 });
    const pu = clamp((t - c.dharm + .1) / .8); vis(path, pu > .01); path.setAttribute('opacity', f3(pu)); pglow.setAttribute('opacity', f3(.5 + .3 * Math.sin(t * 2)));
    SP(t, mx, 1100, 260, clamp(mu));
    titleAt(tA, t, c.shilpi16, c.lanka - .2, 270, 820, 1); titleAt(tB, t, c.apsara16, c.lanka - .2, 810, 800, 1);
    titleAt(t1, t, c.lanka - .1, c.dharm - .1); titleAt(t2, t, c.dharm - .1, c.vend + .3); titleAt(t3, t, c.vend + .3, 1e9); }; }

// ---------- overlays, captions, frame driver
vignette(); const GR = grain(); const caps = karaoke(c.words, { y: 1330, size: 64, chars: 22 });
const XF = .45;
window.renderAt = t => { SCN.forEach((s, i) => { const t0 = s.t0, t1 = i + 1 < SCN.length ? SCN[i + 1].t0 + XF : 1e9, on = t >= t0 && t < t1; vis(s.g, on); if (!on) return;
    const u = i > 0 ? clamp((t - t0) / XF) : 1; s.g.setAttribute('opacity', f3(E.ioQ(u))); setBlur(s.g, 1 - u); s.upd(t); });
  GR(t); caps(t, THUMB); };
window.renderAt(0); window.__ready = true;
})();
