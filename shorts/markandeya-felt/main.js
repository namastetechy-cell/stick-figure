// "Rishi Markandeya: the boy who sent back Yama" felt style, Hindi (Devanagari) captions.
// Uses _lib/felt.part.js + _lib/felt-cast.part.js + _lib/markandeya-cast.part.js (feltFig characters).
(async function () {
await Promise.all([['900 40px Poppins', 'शिव'], ['700 40px Poppins', 'शिव'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const BASE = location.pathname.replace(/[^/]*$/, '');
const J = await (await fetch(BASE + 'words.json')).json();
const { buildCues } = await import(BASE + 'cues.mjs');
const c = buildCues(J); window.CUES = c;
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };
const THUMB = new URLSearchParams(location.search).get('thumb') === '1';

// ---------- defs
{ const rg = (id, stops, o = {}) => { const g = el('radialGradient', { id, cx: o.cx || .5, cy: o.cy || .5, r: o.r || .6 }, defs); stops.forEach(([of, col, a = 1]) => el('stop', { offset: of, 'stop-color': col, 'stop-opacity': a }, g)); };
  const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  rg('gRev', [['0', '#F6C86A'], ['.45', '#C8662A'], ['1', '#3E140E']], { cy: .42, r: .7 });
  rg('gAura', [['0', '#FFF6D0'], ['.5', '#FFD678', .45], ['1', '#FFBE5A', 0]]);
  rg('gLing', [['0', '#FFFFFF', .95], ['.35', '#BFE6FF', .6], ['1', '#6AA0E0', 0]]);
  rg('gRedGlow', [['0', '#FF6A3A', .7], ['.5', '#B8202E', .35], ['1', '#5A0A10', 0]]);
  lg('skyNight', [['0', '#0E0A2A'], ['.55', '#2A1E5A'], ['1', '#5A3A6A']]);
  lg('skyStorm', [['0', '#140814'], ['.55', '#4A1424'], ['1', '#7A2A2A']]);
  lg('skyForest', [['0', '#7FCBE8'], ['.6', '#CDEFD8'], ['1', '#F6F0C8']]);
  lg('skyDusk', [['0', '#2A1A4A'], ['.5', '#A84A5A'], ['.8', '#F0905A'], ['1', '#FFD49A']]);
  lg('skyCosmic', [['0', '#060A24'], ['.5', '#1E2A6A'], ['1', '#4A6AB0']]);
  lg('skyFury', [['0', '#1A0606'], ['.5', '#6A1410'], ['1', '#E2602A']]);
  lg('skyDawn', [['0', '#3A3A7A'], ['.5', '#E8866A'], ['1', '#FFD9A0']]); }
const at = (p, x, y, s = 1, r = 0) => G(p, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s} ${Math.abs(s)})` });
const appear = (t, t0, d = .45) => t < t0 ? 0 : E.outB(inv(t0, t0 + d, t), 2);
const fadeIO = (t, t0, t1 = 1e9, d = .3) => t < t0 || t > t1 ? 0 : clamp((t - t0) / d) * (1 - clamp((t - t1 + d) / d));
const show = (e, t, t0, t1 = 1e9, d = .3) => { const u = fadeIO(t, t0, t1, d); vis(e, u > .002); e.setAttribute('opacity', f3(u)); return u; };
const tag = (p, str, fill = '#4A1E10') => ribbonTitle(p, str, { size: 42, fill });
function stars(p, n, seed, h = 900) { const r = rng(seed), S2 = []; for (let i = 0; i < n; i++) { const x = r() * 1500 - 210, y = r() * h - 300, s = 2 + r() * 4;
    S2.push([el('path', { d: `M${f3(x)} ${f3(y - s * 2)} L${f3(x + s * .6)} ${f3(y - s * .6)} L${f3(x + s * 2)} ${f3(y)} L${f3(x + s * .6)} ${f3(y + s * .6)} L${f3(x)} ${f3(y + s * 2)} L${f3(x - s * .6)} ${f3(y + s * .6)} L${f3(x - s * 2)} ${f3(y)} L${f3(x - s * .6)} ${f3(y - s * .6)}Z`, fill: '#FFF4D0' }, p), r() * 6]); }
  return t => S2.forEach(([e, ph]) => e.setAttribute('opacity', f3(.45 + .55 * Math.abs(Math.sin(t * 1.4 + ph))))); }
function sparkles(p, n, seed, col = '#FFF4C0') { const r = rng(seed), P = []; for (let i = 0; i < n; i++) { const g = G(p); felt(g, 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', col, { stitch: false, inset: 2 }); P.push({ g, a: r() * 6.28, d: .5 + r() * .7, ph: r() * 3 }); }
  return (t, cx, cy, R = 200, on = 1) => P.forEach(q => { const k = Math.abs(Math.sin(t * 2.2 + q.ph)); vis(q.g, on > .01); Tf(q.g, `translate(${f3(cx + Math.cos(q.a + t * .3) * R * q.d)} ${f3(cy + Math.sin(q.a + t * .3) * R * q.d)}) scale(${f3(on * (.4 + .8 * k))})`); }); }
function puff(p) { const g = G(p), B = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; B.push([feltCirc(g, 0, 0, 60, '#FFFFFF', { inset: 6, stitch: '#DDE6F0', tex: .6 }), a]); }
  return (t, t0, x, y, s = 1) => { const u = (t - t0) / .7; vis(g, u > 0 && u < 1); if (u <= 0 || u >= 1) return; B.forEach(([e, a]) => Tf(e, `translate(${f3(x + Math.cos(a) * 110 * s * E.outC(u))} ${f3(y + Math.sin(a) * 90 * s * E.outC(u))}) scale(${f3(s * (1 - u) * 1.3)})`)); }; }
function qmark(p) { const g = G(p, { filter: 'url(#fShS)' }); const e = TX(g, 0, 0, '?', 220, '#FFD84A'); e.setAttribute('stroke', '#5A1420'); e.setAttribute('stroke-width', 14); e.setAttribute('paint-order', 'stroke'); return g; }
function outlined(e, col = '#3A1410', w = 10) { e.setAttribute('stroke', col); e.setAttribute('stroke-width', w); e.setAttribute('paint-order', 'stroke'); e.setAttribute('stroke-linejoin', 'round'); return e; }
// a felt choice card: big line + small line
function card(p, big, small, col, w = 460) { const g = G(p, { filter: 'url(#fShS)' }); feltRect(g, -w / 2, -140, w, 280, 34, col, { inset: 11, stitch: '#FFF1C4' });
  outlined(TX(g, 0, -12, big, 66, '#FFFFFF'), shade(col, -.45), 8); outlined(TX(g, 0, 80, small, 46, '#FFE9B0'), shade(col, -.45), 7); return g; }
function check(p) { const g = G(p, { filter: 'url(#fShS)' }); feltCirc(g, 0, 0, 70, '#2E9A4A', { inset: 8, stitch: '#C8F0C8' }); felt(g, 'M-38 0 L-12 28 L40 -30 L28 -42 L-12 4 L-26 -12Z', '#FFFFFF', { stitch: false, inset: 2 }); return g; }
function crossX(p) { const g = G(p, { filter: 'url(#fShS)' }); for (const r of [45, -45]) felt(at(g, 0, 0, 1, r), rrD(-16, -80, 32, 160, 12), '#D7263D', { inset: 5, stitch: '#FFD6D6' }); return g; }
function badge(p, col = '#7A1824') { const g = G(p, { filter: 'url(#fShS)' }); felt(g, fPolar(a => 150 + 14 * (Math.abs(Math.cos(a * 8)) ** 3)), FELT.gold, { inset: 10, stitch: '#FFF1C4' });
  feltCirc(g, 0, 0, 122, col, { inset: 10, stitch: '#F6D98A' }); const num = outlined(TX(g, 0, 40, '13', 130, '#FFE9B0'), '#3A0A10', 8); TX(g, 0, -62, 'वर्ष', 40, '#F6D98A'); return { g, num }; }
function scroll(p) { const g = G(p, { filter: 'url(#fShS)' }); feltRect(g, -300, -170, 600, 340, 18, '#F6E6C0', { inset: 10, stitch: '#C9A46A' });
  for (const y of [-175, 175]) { feltRect(g, -330, y - 26, 660, 52, 26, '#A8662A', { inset: 6, stitch: '#F2C07A' }); for (const s of [-1, 1]) feltCirc(g, s * 340, y, 30, '#7A3A1A', { inset: 5, stitch: '#E8A860' }); }
  const l1 = TX(G(g), 0, -40, 'मार्कंडेय पुराण', 64, '#7A1824'), l2g = G(g); TX(l2g, 0, 70, 'देवी महात्म्य', 56, '#1E3A7A'); seam(g, 'M-220 0 L220 0', '#C9A46A', { sw: 4 }); return { g, l2: l2g }; }
// arms drawn above a prop (the hug): moves both arms into a layer that copies the figure's transform
function armLayer(p, fig) { const L = G(p, { filter: 'url(#fSh)' }); let up = false;
  return on => { if (on !== up) { up = on; if (on) { L.appendChild(fig.arms.L.sh); L.appendChild(fig.arms.R.sh); } else { fig.g.appendChild(fig.arms.L.sh); fig.g.appendChild(fig.arms.R.sh); } }
    L.setAttribute('transform', fig.g.getAttribute('transform') || ''); }; }
// screen position of an element's origin (for ropes/noose in the hud layer)
const scr = e => { const m = S.getScreenCTM().inverse().multiply(e.getScreenCTM()); return [m.e, m.f, Math.hypot(m.a, m.b)]; };
// a figure sitting on a mat: clipped at the floor line, lowered so only the body above the thighs shows
let KC = 0; function kneeler(p, o, s = .62) { const id = 'kc' + (++KC), cp = el('clipPath', { id }, defs), r = el('rect', { x: -3000, y: -3000, width: 6000, height: 3000 }, cp);
  const w = G(p, { 'clip-path': `url(#${id})` }), fig = feltFig(w, o), mat = G(p); felt(mat, 'M-170 0 Q-180 -46 -120 -52 L120 -52 Q180 -46 170 0 Q0 18 -170 0Z', '#9A3A2A', { inset: 6, stitch: '#F2B07A' });
  return { fig, mat, place(x, floor) { r.setAttribute('y', f3(floor - 3010)); tf(fig.g, x, floor + 150, s); Tf(mat, `translate(${f3(x)} ${f3(floor + 4)})`); } }; }

// ---------- sets
function nightTemple(p, sky = 'url(#skyNight)') { el('rect', { x: -900, y: -600, width: 2880, height: 3120, fill: sky }, p); const ST = stars(p, 40, 5, 800);
  const moon = G(p); el('circle', { cx: 0, cy: 0, r: 170, fill: 'url(#gWhite)', opacity: .5 }, moon); felt(moon, ellD(0, 0, 70), '#FFF4D6', { inset: 7, stitch: '#FFFFFF' }); Tf(moon, 'translate(860 300)');
  // distant shikhara silhouette
  felt(p, 'M140 1180 L240 760 L280 700 L320 600 L360 700 L400 760 L500 1180Z', '#2A1A3E', { inset: 0, stitch: '#4A3A6A' }); feltCirc(p, 320, 590, 22, '#E2A93B', { stitch: false });
  felt(p, 'M-200 1180 L1300 1180 L1300 1250 L-200 1250Z', '#22183A', { inset: 0, stitch: false });
  for (const x of [-60, 1140]) { feltRect(p, x - 70, 300, 140, 1300, 14, '#5A3A5A', { inset: 10, stitch: '#9A7A9A' }); feltRect(p, x - 96, 280, 192, 60, 12, '#7A5A6A', { inset: 6, stitch: '#C9A4B4' }); for (let y = 420; y < 1500; y += 180) felt(p, ellD(x, y, 30, 16), '#7A5A6A', { inset: 4, stitch: false }); }
  felt(p, 'M-900 1600 L1980 1600 L1980 2600 L-900 2600Z', '#3A2A3A', { inset: 0, stitch: false });
  for (let x = -600; x < 1700; x += 160) seam(p, `M${x} 1600 L${x * 1.3 - 160} 2400`, '#5A4A5A', { sw: 3, op: .6 }); seam(p, 'M-900 1700 L1980 1700 M-900 1830 L1980 1830', '#5A4A5A', { sw: 3, op: .6 });
  return t => ST(t); }
function lampRow(p, xs, y, s = 1.1, seed = 50) { const L = xs.map((x, i) => { const l = lamp(p, { scale: s, seed: seed + i, glow: 150 }); Tf(l.g, `translate(${x} ${y + (i % 2) * 24})`); return l; }); return (t, on = 1) => L.forEach(l => { vis(l.g, on > .01); l.g.setAttribute('opacity', f3(on)); l.upd(t, 1); }); }
function tree(p, x, y, s, col = '#3E9A4A', seed = 1) { const g = at(p, x, y, s); feltRect(g, -26, -300, 52, 300, 14, '#7A4A2A', { inset: 5, stitch: '#C99A6A' });
  const r = rng(seed); for (const [dx, dy, rr] of [[-90, -330, 110], [90, -340, 110], [0, -440, 130], [0, -300, 100]]) felt(g, fPolar(a => rr * (1 + .06 * Math.sin(a * 7 + r() * 6))), shade(col, (r() - .5) * .25), { inset: 9, stitch: '#BFF0B8' }).setAttribute('transform', `translate(${dx} ${dy})`);
  return g; }
function hut(p, x, y, s = 1) { const g = at(p, x, y, s); feltRect(g, -170, -230, 340, 230, 10, '#C9945A', { inset: 8, stitch: '#F2D0A0' }); feltRect(g, -50, -150, 100, 150, 40, '#5A3A1E', { inset: 5, stitch: false });
  felt(g, 'M-230 -210 L0 -400 L230 -210 Q0 -180 -230 -210Z', '#C9A040', { inset: 9, stitch: '#F2DA8A' }); for (let i = -4; i <= 4; i++) seam(g, `M${i * 22} -380 L${i * 52} -205`, '#9A7420', { sw: 3, op: .6 }); return g; }
function ashram(p, sky = 'url(#skyForest)') { el('rect', { x: -900, y: -600, width: 2880, height: 3120, fill: sky }, p);
  for (const [x, y, s] of [[160, 260, .9], [860, 200, .7]]) felt(at(p, x, y, s), fPolar(a => 70 + 22 * Math.abs(Math.sin(a * 2.5)), 80, 1.8, .7), '#FFFFFF', { inset: 7, stitch: '#BFE0F0', tex: .6 });
  felt(p, 'M-900 1100 Q0 960 540 1030 Q1100 960 1980 1100 L1980 2600 L-900 2600Z', '#7FBF5A', { inset: 0, stitch: '#B8E89A' });
  [[-60, 1120, 1.2, '#2E7A3E'], [1120, 1110, 1.25, '#2E7A3E'], [900, 1070, .75, '#4EA85A']].forEach(([x, y, s, col], i) => tree(p, x, y, s, col, i + 3)); hut(p, 250, 1110, .75);
  felt(p, 'M-900 1300 Q540 1220 1980 1300 L1980 2600 L-900 2600Z', '#5EA846', { inset: 0, stitch: false });
  const r = rng(9); for (let i = 0; i < 26; i++) { const x = r() * 1300 - 110, y = 1340 + r() * 600; felt(p, `M${f3(x - 14)} ${f3(y)} Q${f3(x - 4)} ${f3(y - 40)} ${f3(x)} ${f3(y - 50)} Q${f3(x + 4)} ${f3(y - 40)} ${f3(x + 14)} ${f3(y)}Z`, '#3E8A36', { stitch: false, inset: 2 }); }
  for (let i = 0; i < 8; i++) { const x = r() * 1200 - 60, y = 1400 + r() * 500; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28; feltCirc(p, x + Math.cos(a) * 12, y + Math.sin(a) * 12, 10, i % 2 ? '#FFFFFF' : '#F28AB2', { stitch: false, inset: 2 }); } feltCirc(p, x, y, 7, '#F2C230', { stitch: false }); }
  const BF = sparkles(p, 6, 31, '#F2E04A'); return t => BF(t, 540, 900, 520); }
function yagna(p, x, y, s = 1) { const g = at(p, x, y, s); felt(g, 'M-130 0 L130 0 L100 -70 L-100 -70Z', '#B5562C', { inset: 6, stitch: '#F2B07A' }); feltRect(g, -120, -90, 240, 30, 8, '#8A3A1A', { inset: 4, stitch: '#E8A060' });
  const l = lamp(g, { scale: 2.2, seed: 7, glow: 160 }); Tf(l.g, 'translate(0 -40)'); const EM = embers(g, 12, 17, { col: '#FFD27A', r: 4, h: 500, w: 200, x0: -100, y0: -560 }); return t => { l.upd(t, 1.3); EM(t); }; }
function kailash(p, sky = 'url(#skyCosmic)') { el('rect', { x: -900, y: -600, width: 2880, height: 3120, fill: sky }, p); const ST = stars(p, 60, 8, 1100);
  felt(p, 'M-600 1400 L-100 820 L120 1000 L540 560 L960 1000 L1180 820 L1680 1400Z', '#3A4A7A', { inset: 0, stitch: '#7A8AC0' });
  felt(p, 'M540 560 L430 680 L480 670 L520 720 L560 680 L610 700 L650 680Z', '#F2F6FF', { inset: 3, stitch: false }); felt(p, 'M-100 820 L-170 900 L-120 890 L-60 920 L-40 880Z', '#F2F6FF', { stitch: false }); felt(p, 'M1180 820 L1110 900 L1160 890 L1220 920 L1250 880Z', '#F2F6FF', { stitch: false });
  felt(p, 'M-900 1500 Q540 1380 1980 1500 L1980 2600 L-900 2600Z', '#2A3460', { inset: 0, stitch: '#5A6AA0' });
  const cl = []; for (const [x, y, s] of [[-40, 1480, 1.4], [1120, 1500, 1.5], [300, 1560, 1.1], [820, 1580, 1.2]]) { const g = at(p, x, y, s); felt(g, fPolar(a => 90 + 26 * Math.abs(Math.sin(a * 2.5)), 80, 1.9, .6), '#E8EEFF', { inset: 8, stitch: '#FFFFFF', tex: .6 }); cl.push([g, x, y, s]); }
  return t => { ST(t); cl.forEach(([g, x, y, s], i) => Tf(g, `translate(${f3(x + 20 * Math.sin(t * .4 + i))} ${y}) scale(${s})`)); }; }
function warmSet(p, bg = 'url(#gRev)') { el('rect', { x: -900, y: -600, width: 2880, height: 3120, fill: bg }, p); const R = rayFan(p, 540, 900, { op: .2, n: 20, len: 1800 });
  felt(p, 'M-900 1630 L1980 1630 L1980 2600 L-900 2600Z', '#2E1216', { inset: 0, stitch: false }); seam(p, 'M-400 1650 L1500 1650', '#E2A93B', { sw: 3 });
  const EM = embers(p, 26, 21, { col: '#FFE3A0', r: 3.5, h: 1700 }); return t => { R(t); EM(t); }; }

// ---------- scenes
// every camera key is pushed down and in, so the puppets sit higher and larger and the captions fall on their legs
const cam = (p, t, keys) => camAt(p, t, keys.map(([a, x, y, z, r]) => [a, x, y + 170, z * 1.15, r || 0]));
const SCN = []; function mk(t0) { const g = G(S), cam = G(g), hud = G(g), s = { g, cam, hud, t0, upd: null }; SCN.push(s); return s; }
const JOIN = { aL: -4, bL: -115, aR: -4, bR: -115 };        // palms joined at the chest
const HUG = { aL: -4, bL: -115, aR: 70, bR: -40 };        // one arm round the lingam, other hand on the heart
const HEART1 = { aL: -4, bL: -115 };                     // back hand on the heart (Mrikandu keeps his kamandal)
const BLESS = { aL: 22, bL: 112, aR: 14, bR: 20 };        // abhaya mudra, trishul upright
const RAGE = { aL: 24, bL: 40, aR: 165, bR: -25 };        // trishul overhead
const shake = (t, t0, d = 1, a = 3) => t > t0 && t < t0 + d ? a * Math.sin(t * 60) * (1 - (t - t0) / d) : 0;

// A: hook. A sixteen-year-old boy who sent back even Yamraj, the god of death. Who was Rishi Markandeya?
{ const s = mk(c.sc[0]); const p = s.cam; const N = nightTemple(p, 'url(#skyStorm)');
  const red = el('circle', { r: 520, fill: 'url(#gRedGlow)' }, p); const yamG = G(p); const yama = feltFig(yamG, YAMA);
  const lg = el('ellipse', { rx: 300, ry: 330, fill: 'url(#gLing)' }, p); const kn = kneeler(p, MARK_YOUNG), mk_ = kn.fig; const sl = shivling(p); const hug = armLayer(p, mk_);
  const L = lampRow(p, [80, 620, 980], 1820, 1, 60); const q = qmark(s.hud);
  const t1 = ribbonTitle(s.hud, '16 साल का बालक', { size: 66, fill: '#7A4A10' }), t2 = ribbonTitle(s.hud, 'यमराज को लौटा दिया!', { size: 62, fill: '#7A1824' }), t3 = ribbonTitle(s.hud, 'ऋषि मार्कंडेय', { size: 76, fill: '#A8202E', sub: 'कौन थे?' });
  s.upd = t => { cam(p, t, [[0, 340, 1250, 1.4], [c.yam0 - .3, 340, 1250, 1.3], [c.yam0 + .4, 560, 1080, .95, shake(t, c.yam0, .8)], [c.l1, 560, 1080, .95], [c.sc[1] + .5, 480, 1150, 1.1]]); N(t);
    tf(sl.g, 430, 1760, .95); kn.place(240, 1760); mk_.upd(t, { ...HUG, mood: 'pray' }); hug(true); Tf(lg, `translate(340 1500) scale(${f3(1 + .06 * Math.sin(t * 3))})`);
    const yu = clamp((t - c.yam0 + .4) / .6); vis(yamG, yu > .01); yamG.setAttribute('opacity', f3(yu)); tf(yama.g, 830, 1760 + 30 * (1 - yu), -.64, .64);
    yama.upd(t, { mood: 'stern', look: 1, aR: 120 + 8 * Math.sin(t * 3), bR: 30, aL: 20, bL: 30 }); Tf(red, `translate(830 1200) scale(${f3(yu)})`); red.setAttribute('opacity', f3(yu));
    L(t); const qu = appear(t, c.mark1 + .2, .5); vis(q, qu > .002); Tf(q, `translate(${900} ${560}) scale(${f3(qu)}) rotate(${f3(8 * Math.sin(t * 3))})`);
    titleAt(t1, t, c.l0, c.yam0 - .1); titleAt(t2, t, c.yam0 - .1, c.l1 - .1); titleAt(t3, t, c.l1 - .1, 1e9); }; }

// B: Rishi Mrikandu and his wife Marudvati did tapasya of Shiva for a child.
{ const s = mk(c.sc[1]); const p = s.cam; const A = ashram(p);
  const Y = yagna(p, 540, 1560, .8); const mr = feltFig(p, MRIKANDU), ma = feltFig(p, MARUDVATI);
  const tM = tag(s.hud, 'ऋषि मृकंडु', '#5A3A1A'), tW = tag(s.hud, 'माता मरुद्वती', '#8A5A10');
  const t1 = ribbonTitle(s.hud, 'कथा के अनुसार', { size: 64, fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'संतान के लिए तपस्या', { size: 60, fill: '#2E6A3E' });
  s.upd = t => { cam(p, t, [[c.sc[1], 540, 1050, .95], [c.mrik2, 400, 1120, 1.1], [c.maru2, 680, 1120, 1.1], [c.santan, 540, 1080, 1.0], [c.sc[2] + .5, 540, 1040, .95]]); A(t); Y(t);
    tf(mr.g, 270, 1720, .62); mr.upd(t, { ...HEART1, mood: 'pray' }); tf(ma.g, 810, 1720, .62); ma.upd(t, { ...JOIN, mood: 'pray' });
    titleAt(tM, t, c.mrik2, 1e9, 270, 720, 1); titleAt(tW, t, c.maru2, 1e9, 810, 720, 1);
    titleAt(t1, t, c.l2, c.santan - .2); titleAt(t2, t, c.santan - .2, 1e9); }; }

// C: Shiva was pleased, but gave a hard choice. "What kind of son do you want?"
{ const s = mk(c.sc[2]); const p = s.cam; const K = kailash(p);
  const sb = G(p); const SB = sunburst(sb, { r: 380, c1: '#7AA8E8', c2: '#BFD8F6' }); const RF = rayFan(p, 540, 1150, { op: .25, n: 22, len: 1600, col: '#DDEEFF' });
  const sh = feltFig(p, SHIVA); const SP = sparkles(p, 12, 77, '#DFF4FF'); const q = qmark(p);
  const t1 = ribbonTitle(s.hud, 'महादेव प्रसन्न हुए', { size: 62, fill: '#1E3A7A' }), t2 = ribbonTitle(s.hud, 'पर एक कठिन विकल्प', { size: 58, fill: '#7A1824' }), t3 = ribbonTitle(s.hud, 'कैसा पुत्र चाहिए?', { size: 66, fill: '#4A1E10', sub: 'महादेव' });
  s.upd = t => { cam(p, t, [[c.sc[2], 540, 1000, .9], [c.prasann + .5, 540, 1050, 1.0], [c.l4, 540, 960, 1.15], [c.sc[3] + .5, 540, 960, 1.15]]); K(t);
    const u = E.outC(clamp((t - c.sc[2] - .2) / 1.2)); sb.setAttribute('opacity', f3(u)); Tf(sb, `translate(540 1150) rotate(${f3(t * 6)}) scale(${f3(.4 + .6 * u)})`); RF(t);
    vis(sh.g, u > .01); sh.g.setAttribute('opacity', f3(u)); tf(sh.g, 540, 1760 + 120 * (1 - u), .62); sh.upd(t, { ...BLESS, mood: t > c.prasann ? 'happy' : 'calm', glow: .9, talk: t > c.l4 && t < c.le4 }); SP(t, 540, 1200, 360, u);
    const qu = appear(t, c.l4 + .3, .5); vis(q, qu > .002); Tf(q, `translate(860 920) scale(${f3(qu * .9)}) rotate(${f3(8 * Math.sin(t * 3))})`);
    titleAt(t1, t, c.prasann - .4, c.kathin - .3); titleAt(t2, t, c.kathin - .3, c.l4 - .1); titleAt(t3, t, c.l4 - .1, 1e9); }; }

// D: Long life but without virtue... or very wise and righteous, but only sixteen years of life?
{ const s = mk(c.sc[3]); const p = s.cam; const K = kailash(p);
  const sh = feltFig(p, SHIVA); const cL = card(p, 'लंबी आयु', 'पर गुणहीन', '#6A5A6A'), cR = card(p, 'ज्ञानी, धर्मात्मा', 'पर केवल 16 वर्ष', '#C8762A', 500);
  const b16 = G(p); felt(b16, ellD(0, 0, 90), '#D7263D', { inset: 9, stitch: '#FFD6D6' }); outlined(TX(b16, 0, 34, '16', 96, '#FFFFFF'), '#5A0A10', 8);
  const t1 = ribbonTitle(s.hud, 'दो रास्ते', { size: 68, fill: '#1E3A7A', sub: 'महादेव का प्रश्न' });
  s.upd = t => { cam(p, t, [[c.sc[3], 540, 1080, .95], [c.lambi + .2, 400, 1030, 1.05], [c.ya, 540, 1060, .95], [c.atyant ?? c.ya + .5, 660, 1030, 1.05], [c.kewal, 660, 1030, 1.05], [c.sc[4] + .5, 560, 1060, .95]]); K(t);
    tf(sh.g, 540, 1780, .5); sh.upd(t, { mood: 'calm', glow: .7, talk: t < c.le5, aL: t > c.lambi && t < c.ya ? 120 : 22, bL: t > c.lambi && t < c.ya ? 10 : 112, aR: t > c.ya ? 110 : 14, bR: t > c.ya ? 10 : 20, look: t > c.ya ? 1 : t > c.lambi ? -1 : 0 });
    const lu = appear(t, c.lambi - .1, .5), ru = appear(t, c.ya - .05, .5); vis(cL, lu > .002); vis(cR, ru > .002);
    Tf(cL, `translate(250 ${f3(830 + 6 * Math.sin(t * 2))}) rotate(-4) scale(${f3(lu * .85)})`); Tf(cR, `translate(810 ${f3(830 + 6 * Math.sin(t * 2 + 1))}) rotate(4) scale(${f3(ru * .85)})`);
    if (t > c.gunheen) cL.setAttribute('opacity', f3(1 - .35 * clamp((t - c.gunheen) / .5)));
    const bu = appear(t, c.kewal + .4, .5); vis(b16, bu > .002); Tf(b16, `translate(960 640) scale(${f3(bu * (1 + .05 * Math.sin(t * 6)))})`);
    titleAt(t1, t, c.l5 - .1, 1e9); }; }

// E: Mrikandu: "Prabhu, we want a virtuous son, even if his life is short."
{ const s = mk(c.sc[4]); const p = s.cam; const A = ashram(p, 'url(#skyDawn)');
  const mr = feltFig(p, MRIKANDU), ma = feltFig(p, MARUDVATI); const cR = card(p, 'ज्ञानी, धर्मात्मा', 'पर केवल 16 वर्ष', '#C8762A', 500); const ck = check(p);
  const t1 = ribbonTitle(s.hud, 'प्रभु, गुणवान पुत्र चाहिए', { size: 54, fill: '#5A3A1A', sub: 'ऋषि मृकंडु' }), t2 = ribbonTitle(s.hud, 'चाहे आयु छोटी हो', { size: 60, fill: '#7A1824' });
  s.upd = t => { cam(p, t, [[c.sc[4], 480, 1080, 1.05], [c.gunvan, 540, 1080, 1.0], [c.chahe, 540, 1060, 1.0], [c.sc[5] + .5, 540, 1060, 1.0]]); A(t);
    tf(mr.g, 260, 1720, .64); mr.upd(t, { ...HEART1, talk: t > c.prabhu - .1 && t < c.le6, mood: 'calm', look: 1, tilt: 6 }); tf(ma.g, 520, 1730, .58); ma.upd(t, { ...JOIN, mood: 'worry', look: -1 });
    const cu = appear(t, c.gunvan - .2, .5); vis(cR, cu > .002); Tf(cR, `translate(790 ${f3(1010 + 6 * Math.sin(t * 2))}) scale(${f3(cu * .62)})`);
    const ku = appear(t, c.gunvan + .3, .4); vis(ck, ku > .002); Tf(ck, `translate(940 930) scale(${f3(ku * .8)})`);
    titleAt(t1, t, c.prabhu - .2, c.chahe - .2); titleAt(t2, t, c.chahe - .2, 1e9); }; }

// F: So Markandeya was born. From childhood he was a great devotee of Shiva.
{ const s = mk(c.sc[5]); const p = s.cam; const A = ashram(p);
  const mr = feltFig(p, MRIKANDU), ma = feltFig(p, MARUDVATI); const aura = el('circle', { r: 260, fill: 'url(#gAura)' }, p); const ch = feltFig(p, MARK_CHILD); const SP = sparkles(p, 12, 91); const PF = puff(p);
  const lg = el('ellipse', { rx: 170, ry: 220, fill: 'url(#gLing)' }, p); const sl = shivling(p);
  const t1 = ribbonTitle(s.hud, 'मार्कंडेय का जन्म', { size: 66, fill: '#A86F16' }), t2 = ribbonTitle(s.hud, 'शिव के परम भक्त', { size: 64, fill: '#1E3A7A' });
  s.upd = t => { const late = t > c.bachpan - .2; cam(p, t, [[c.sc[5], 540, 1060, 1.0], [c.janme + .3, 540, 1120, 1.1], [c.bachpan - .3, 540, 1120, 1.1], [c.bachpan + .4, 640, 1180, 1.2], [c.sc[6] + .5, 640, 1180, 1.2]]); A(t);
    tf(mr.g, 230, 1720, .6); mr.upd(t, { mood: 'happy', look: 1, aR: 30, bR: 60, aL: 10 }); tf(ma.g, 850, 1720, .6); ma.upd(t, { mood: 'happy', look: -1, aL: 30, bL: 60, aR: 10, bR: 10 });
    const u = appear(t, c.janme - .1, .6); vis(ch.g, u > .002); PF(t, c.janme - .15, 540, 1500, .8);
    if (!late) { tf(ch.g, 540, 1740, .55 * u); ch.upd(t, { mood: 'happy', aL: 30, bL: 30, aR: 30, bR: 30 }); }
    else { const w = E.ioQ(clamp((t - c.bachpan + .2) / .8)); tf(ch.g, lerp(540, 700, w), 1740, .55); ch.upd(t, { ...JOIN, mood: w > .9 ? 'pray' : 'happy', look: 1 }); }
    Tf(aura, `translate(540 1380) scale(${f3(u * (1 + .05 * Math.sin(t * 3)))})`); aura.setAttribute('opacity', f3(late ? .4 : u)); SP(t, 540, 1380, 260, late ? 0 : u);
    const su = appear(t, c.bachpan - .1, .5); vis(sl.g, su > .002); vis(lg, su > .002); tf(sl.g, 930, 1760, .8 * su); Tf(lg, `translate(930 1560) scale(${f3(su)})`);
    titleAt(t1, t, c.janme - .2, c.bachpan - .2); titleAt(t2, t, c.bachpan - .2, 1e9); }; }

// G: As the sixteenth year came near, the parents grew sad.
{ const s = mk(c.sc[6]); const p = s.cam; const A = ashram(p, 'url(#skyDusk)');
  const mr = feltFig(p, MRIKANDU), ma = feltFig(p, MARUDVATI); const bd = badge(p);
  const t1 = ribbonTitle(s.hud, 'सोलहवाँ वर्ष', { size: 70, fill: '#7A1824' }), t2 = ribbonTitle(s.hud, 'माता-पिता उदास', { size: 64, fill: '#2A1E5A' });
  s.upd = t => { cam(p, t, [[c.sc[6], 540, 1000, .95], [c.mata8, 540, 1100, 1.1], [c.sc[7] + .5, 540, 1150, 1.15]]); A(t);
    tf(mr.g, 300, 1720, .64); mr.upd(t, { mood: t > c.mata8 ? 'sad' : 'worry', look: .3, tilt: 8, aR: 40, bR: 110, aL: 6 }); tf(ma.g, 760, 1720, .62); ma.upd(t, { mood: 'worry', look: -.3, aL: 2, bL: -150, aR: 40, bR: 130, tilt: -6 });
    const k = clamp((t - c.solah8 + .2) / 1.2), n = 13 + Math.min(3, Math.floor(k * 3.999)); bd.num.textContent = String(n);
    const bu = appear(t, c.sc[6] + .2, .5); vis(bd.g, bu > .002); Tf(bd.g, `translate(540 ${f3(1020 + 8 * Math.sin(t * 2))}) scale(${f3(bu * .8 * (n === 16 ? 1 + .06 * Math.sin(t * 8) : 1))})`);
    titleAt(t1, t, c.l8, c.mata8 - .1); titleAt(t2, t, c.mata8 - .1, 1e9); }; }

// H: When Markandeya learnt the truth he did not panic... he sat before the Shivling, lost in worship.
{ const s = mk(c.sc[7]); const p = s.cam; const N = nightTemple(p);
  const lg = el('ellipse', { rx: 300, ry: 300, fill: 'url(#gLing)' }, p); const kn = kneeler(p, MARK_YOUNG), mkK = kn.fig; const sl = shivling(p); const L = lampRow(p, [180, 380, 700, 900], 1830, .9, 70);
  const mkS = feltFig(p, MARK_YOUNG); const PF = puff(p); const SP = sparkles(p, 10, 33, '#DFF4FF');
  const t1 = ribbonTitle(s.hud, 'सच पता चला', { size: 66, fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'पर वे घबराए नहीं', { size: 62, fill: '#2E6A3E' }), t3 = ribbonTitle(s.hud, 'शिव पूजा में लीन', { size: 64, fill: '#1E3A7A' });
  s.upd = t => { const sit = t > c.ling9 - .1; cam(p, t, [[c.sc[7], 480, 1060, 1.15], [c.ghabra, 400, 1000, 1.3], [c.ling9 - .2, 500, 1080, 1.1], [c.puja, 540, 1120, 1.2], [c.sc[8] + .5, 540, 1100, 1.15]]); N(t);
    tf(sl.g, 640, 1760, .95); vis(mkS.g, !sit); vis(mkK.g, sit); vis(kn.mat, sit); PF(t, c.ling9 - .15, 450, 1450, .9);
    tf(mkS.g, 360, 1720, .62); mkS.upd(t, { mood: t > c.ghabra ? 'happy' : 'calm', look: 1, aL: 10, aR: 10 });
    kn.place(450, 1760); mkK.upd(t, { ...JOIN, mood: 'pray' });
    const lu = clamp((t - c.puja + .3) / .8); L(t, sit ? Math.max(.25, lu) : .25); lg.setAttribute('opacity', f3(sit ? .5 + .5 * lu : .3)); Tf(lg, `translate(560 1500) scale(${f3(1 + .05 * Math.sin(t * 3))})`); SP(t, 560, 1400, 300, sit ? lu : 0);
    titleAt(t1, t, c.sach - .2, c.ghabra - .2); titleAt(t2, t, c.ghabra - .2, c.ling9 - .1); titleAt(t3, t, c.ling9 - .1, 1e9); }; }

// I: On the fixed day Yamraj came and threw his noose. Markandeya held the Shivling tight... and the noose fell on the Shivling too!
{ const s = mk(c.sc[8]); const p = s.cam; const N = nightTemple(p, 'url(#skyStorm)');
  const red = el('circle', { r: 560, fill: 'url(#gRedGlow)' }, p);
  const rideG = G(p); const yama = feltFig(rideG, YAMA); const buf = feltBuffalo(rideG);
  const lg = el('ellipse', { rx: 300, ry: 300, fill: 'url(#gLing)' }, p); const kn = kneeler(p, MARK_YOUNG), mk_ = kn.fig; const sl = shivling(p); const hug = armLayer(p, mk_);
  const loopB = G(p); for (let i = 0; i < 2; i++) el('ellipse', { cx: 0, cy: i * 10, rx: 250, ry: 60, fill: 'none', stroke: '#B8862E', 'stroke-width': 10 }, loopB);
  const rope = el('path', { d: '', fill: 'none', stroke: '#B8862E', 'stroke-width': 7, 'stroke-linecap': 'round' }, s.hud); const fly = G(s.hud); paash(fly);
  const flash = el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: '#FFFFFF', opacity: 0 }, s.hud);
  const t1 = ribbonTitle(s.hud, 'यमराज स्वयं आए', { size: 64, fill: '#3A1A20' }), t2 = ribbonTitle(s.hud, 'पाश फेंका!', { size: 76, fill: '#7A1824' }), t3 = ribbonTitle(s.hud, 'शिवलिंग को कसकर पकड़ा', { size: 54, fill: '#1E3A7A' }), t4 = ribbonTitle(s.hud, 'पाश शिवलिंग पर गिरा!', { size: 60, fill: '#A8202E' });
  const T0 = c.phenka - .1, T1 = c.gira;   // noose flight (slow motion)
  s.upd = t => { cam(p, t, [[c.sc[8], 540, 1080, 1.0], [c.yam10 + .8, 580, 1060, .92, shake(t, c.yam10, 1.2, 2)], [c.phenka, 580, 1060, .92], [c.kaskar - .1, 320, 1180, 1.3], [c.paash11, 340, 1180, 1.2], [c.gira, 520, 1100, 1.0, shake(t, c.gira, .6, 2)], [c.sc[9] + .5, 520, 1100, 1.0]]); N(t);
    const w = E.outC(clamp((t - c.yam10 + .9) / 1.6)), run = t < c.yam10 + .7 ? 1 : 0; Tf(rideG, `translate(${f3(lerp(1600, 840, w))} ${f3(1760 - (run ? Math.abs(Math.sin(t * 6)) * 14 : 0))})`);
    tf(yama.g, 40, -60, -.6, .6); tf(buf.g, 0, 0, -.82, .82); buf.upd(t, run);
    const throwing = t > c.paash10 - .2 && t < T0, thrown = t >= T0; const swing = throwing ? 150 + 20 * Math.sin(t * 9) : thrown ? lerp(150, 70, clamp((t - T0) / .3)) : 40;
    yama.upd(t, { mood: thrown ? 'fury' : 'stern', look: 1, aR: swing, bR: thrown ? 10 : 40, aL: 20, bL: 30, talk: t > c.yam10 && t < c.yam10 + .4 });
    vis(yama.arms.R.item, !thrown); red.setAttribute('opacity', f3(.4 + .6 * w)); Tf(red, 'translate(840 1250)');
    const hugging = t > c.kaskar - .2; tf(sl.g, 420, 1760, .95); kn.place(230, 1760); mk_.upd(t, hugging ? { ...HUG, mood: 'pray' } : { ...JOIN, mood: t > c.yam10 ? 'worry' : 'pray' }); hug(hugging);
    lg.setAttribute('opacity', f3(.4 + .2 * Math.sin(t * 4))); Tf(lg, 'translate(330 1500)');
    // the noose: flies from Yama's hand (screen coords) to the lingam, lands as a loop round boy + lingam
    const [hx, hy] = scr(yama.arms.R.hand), [lx, ly, lz] = scr(sl.lingam), tx = lx, ty = ly - 170 * lz;
    const fu = clamp((t - T0) / (T1 - T0)), fe = E.ioQ(fu), landed = t >= T1;
    vis(fly, thrown && !landed); if (thrown && !landed) Tf(fly, `translate(${f3(lerp(hx, tx, fe))} ${f3(lerp(hy, ty, fe) - 260 * Math.sin(Math.PI * fe))}) rotate(${f3(t * 160)}) scale(${f3(lz * 1.2)})`);
    vis(loopB, landed); if (landed) { const k = E.outB(clamp((t - T1) / .35), 2); Tf(loopB, `translate(325 ${f3(1590 + 40 * (1 - k))}) scale(${f3(.6 + .4 * k)})`); }
    vis(rope, thrown); if (thrown) { const ex = landed ? scr(loopB) : [lerp(hx, tx, fe), lerp(hy, ty, fe) - 260 * Math.sin(Math.PI * fe)]; const ey = landed ? ex[1] : ex[1];
      rope.setAttribute('d', `M${f3(hx)} ${f3(hy)} Q${f3((hx + ex[0]) / 2)} ${f3(Math.max(hy, ey) + (landed ? 60 : -40))} ${f3(ex[0] + (landed ? 240 * lz : 0))} ${f3(ey)}`); }
    const fl = fadeIO(t, T1 - .02, T1 + .25, .08); flash.setAttribute('opacity', f3(fl * .35)); vis(flash, fl > .01);
    titleAt(t1, t, c.yam10 - .2, c.phenka - .2); titleAt(t2, t, c.phenka - .2, c.l11 + .3); titleAt(t3, t, c.l11 + .3, c.gira - .5); titleAt(t4, t, c.gira - .5, 1e9); }; }

// J: In that instant Mahadev appeared from the Shivling and, in fury, stopped Yamraj.
{ const s = mk(c.sc[9]); const p = s.cam; const N = nightTemple(p, 'url(#skyFury)');
  const RF = rayFan(p, 440, 1300, { op: .35, n: 24, len: 1900, col: '#FFD8A0', spin: 8 });
  const rideG = G(p); const yama = feltFig(rideG, YAMA); const buf = feltBuffalo(rideG);
  const shG = G(p); const sh = feltFig(shG, SHIVA); const kn = kneeler(p, MARK_YOUNG), mk_ = kn.fig; const sl = shivling(p); const hug = armLayer(p, mk_);
  const loopB = G(p); for (let i = 0; i < 2; i++) el('ellipse', { cx: 0, cy: i * 10, rx: 250, ry: 60, fill: 'none', stroke: '#B8862E', 'stroke-width': 10 }, loopB);
  const PF = puff(p); const flash = el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: '#FFF6D6', opacity: 0 }, s.hud); const EM = embers(p, 30, 41, { col: '#FFB04A', r: 5, h: 1700, y0: 200 });
  const t1 = ribbonTitle(s.hud, 'महादेव प्रकट हुए!', { size: 66, fill: '#1E3A7A' }), t2 = ribbonTitle(s.hud, 'क्रोध में यमराज को रोका', { size: 54, fill: '#7A1824' });
  s.upd = t => { cam(p, t, [[c.sc[9], 480, 1150, 1.1, shake(t, c.sc[9], 1, 4)], [c.prakat, 480, 1000, .95], [c.krodh, 540, 980, .9], [c.rok, 620, 1060, .95, shake(t, c.rok, .7, 3)], [c.sc[10] + .5, 620, 1060, .95]]); N(t); RF(t); EM(t);
    const su = E.outB(clamp((t - c.sc[9] - .3) / 1.2), 1.6); vis(shG, su > .01); tf(shG, 440, lerp(2300, 1640, su), 1); tf(sh.g, 0, 0, .66 * Math.max(.3, su));
    const third = clamp((t - c.krodh) / .4); sh.upd(t, { ...(t > c.krodh - .3 ? RAGE : BLESS), mood: 'fury', fury: Math.min(1, su), third, look: 1 });
    tf(sl.g, 420, 1760, .95); kn.place(230, 1760); mk_.upd(t, { ...HUG, mood: t > c.prakat + .5 ? 'shock' : 'pray', look: 1 }); hug(true);
    const lu = 1 - clamp((t - c.prakat) / .4); vis(loopB, lu > .01); Tf(loopB, `translate(325 1590) scale(${f3(Math.max(.01, lu))})`); PF(t, c.prakat, 325, 1590, .9);
    const back = E.outC(clamp((t - c.rok + .1) / .6)); Tf(rideG, `translate(${f3(840 + 120 * back)} 1760) rotate(${f3(8 * back)})`); tf(yama.g, 40, -60, -.6, .6); tf(buf.g, 0, 0, -.82, .82); buf.upd(t, 0);
    yama.upd(t, { mood: t > c.prakat ? 'shock' : 'stern', look: -1, aR: t > c.rok ? 120 : 40, bR: t > c.rok ? 60 : 40, aL: 20, bL: 30, tilt: -8 * back }); vis(yama.arms.R.item, false);
    const fl = fadeIO(t, c.sc[9], c.sc[9] + .5, .1) + fadeIO(t, c.prakat - .1, c.prakat + .3, .1); flash.setAttribute('opacity', f3(Math.min(1, fl) * .45)); vis(flash, fl > .01);
    titleAt(t1, t, c.sc[9] + .2, c.krodh - .2); titleAt(t2, t, c.krodh - .2, 1e9); }; }

// K: Since then Shiva is called Kalantaka... the one who ends even Kaal (time / death).
{ const s = mk(c.sc[10]); const p = s.cam; const K = kailash(p, 'url(#skyFury)');
  const sb = G(p); sunburst(sb, { r: 420, c1: '#E8602A', c2: '#F6B05A' }); const sh = feltFig(p, SHIVA); const yama = feltFig(p, YAMA); const EM = embers(p, 30, 43, { col: '#FFB04A', r: 5, h: 1700, y0: 200 });
  const t1 = ribbonTitle(s.hud, 'कालांतक', { size: 96, fill: '#A8202E', sub: 'महादेव' }), t2 = ribbonTitle(s.hud, 'काल का भी अंत करने वाले', { size: 54, fill: '#3A1A20' });
  s.upd = t => { cam(p, t, [[c.sc[10], 500, 1100, 1.0], [c.kalantak, 500, 1020, .95], [c.kaal, 560, 1060, .95], [c.sc[11] + .5, 560, 1060, .95]]); K(t); EM(t);
    Tf(sb, `translate(420 1180) rotate(${f3(t * 8)}) scale(${f3(.9 + .04 * Math.sin(t * 4))})`);
    tf(sh.g, 420, 1760, .68); sh.upd(t, { ...RAGE, aR: 165 + 4 * Math.sin(t * 5), mood: 'fury', fury: 1, third: 1, look: 1 });
    const bow = E.ioQ(clamp((t - c.kaal + .3) / 1)); tf(yama.g, 830, 1800, -.46, .46, 0); yama.upd(t, { mood: 'sad', look: -1, tilt: 14 * bow, ...(bow > .3 ? JOIN : { aL: 20, aR: 30, bR: 40 }) }); vis(yama.arms.R.item, false); vis(yama.arms.L.item, bow < .3);
    titleAt(t1, t, c.l13 - .1, c.kaal - .2); titleAt(t2, t, c.kaal - .2, 1e9); }; }

// L: Mahadev blessed Markandeya: "You will always remain sixteen... Chiranjeevi."
{ const s = mk(c.sc[11]); const p = s.cam; const W = warmSet(p);
  const aura = el('circle', { r: 360, fill: 'url(#gAura)' }, p); const sh = feltFig(p, SHIVA); const mk_ = feltFig(p, MARK_YOUNG); const SP = sparkles(p, 16, 111);
  const beam = el('path', { d: 'M560 1060 L300 1150 L300 1290 Z', fill: '#FFF4C0', opacity: .0 }, p);
  const t1 = ribbonTitle(s.hud, 'महादेव का वरदान', { size: 64, fill: '#1E3A7A' }), t2 = ribbonTitle(s.hud, 'सदा 16 वर्ष के रहोगे', { size: 60, fill: '#7A4A10', sub: 'महादेव' }), t3 = ribbonTitle(s.hud, 'चिरंजीवी', { size: 100, fill: '#A86F16' });
  s.upd = t => { cam(p, t, [[c.sc[11], 540, 1080, 1.0], [c.sada, 480, 1060, 1.1], [c.chiran14, 380, 1100, 1.2], [c.sc[12] + .5, 380, 1100, 1.2]]); W(t);
    tf(sh.g, 720, 1740, .62); sh.upd(t, { ...BLESS, mood: 'happy', glow: 1, talk: t > c.sada - .2 && t < c.vend }); tf(mk_.g, 300, 1740, .6); mk_.upd(t, { ...JOIN, mood: t > c.chiran14 ? 'happy' : 'pray', look: 1 });
    const cu = clamp((t - c.chiran14 + .2) / .6); Tf(aura, `translate(300 1300) scale(${f3(.4 + .7 * cu + .04 * Math.sin(t * 3))})`); aura.setAttribute('opacity', f3(.3 + .7 * cu)); SP(t, 300, 1300, 300, cu);
    beam.setAttribute('opacity', f3(.35 * clamp((t - c.vardan) / .5)));
    titleAt(t1, t, c.l14 - .1, c.sada - .2); titleAt(t2, t, c.sada - .2, c.chiran14 - .1); titleAt(t3, t, c.chiran14 - .1, 1e9); }; }

// M: Even today Rishi Markandeya is counted among the Chiranjeevis. The Markandeya Purana, with the Devi Mahatmya, is linked to his name.
{ const s = mk(c.sc[12]); const p = s.cam; const A = ashram(p, 'url(#skyDawn)');
  const aura = el('circle', { r: 300, fill: 'url(#gAura)' }, p); const mk_ = feltFig(p, MARK_YOUNG); const sc_ = scroll(p); const lot = G(p); itemShape(lot, 'lotus'); const SP = sparkles(p, 10, 121);
  const t1 = ribbonTitle(s.hud, 'आज भी चिरंजीवी', { size: 66, fill: '#A86F16' }), t2 = ribbonTitle(s.hud, 'उनके नाम से', { size: 62, fill: '#4A1E10' });
  s.upd = t => { cam(p, t, [[c.sc[12], 540, 1100, 1.05], [c.l16, 540, 1000, .95], [c.sc[13] + .5, 540, 1000, .95]]); A(t);
    tf(mk_.g, 540, 1730, .62); mk_.upd(t, { ...JOIN, mood: 'pray' }); Tf(aura, `translate(540 1300) scale(${f3(1 + .05 * Math.sin(t * 2))})`); SP(t, 540, 1300, 300, 1);
    const su = appear(t, c.puran - .4, .6); vis(sc_.g, su > .002); Tf(sc_.g, `translate(540 ${f3(760 + 6 * Math.sin(t * 2))}) scale(${f3(su * .85)})`);
    const du = clamp((t - c.devi + .1) / .4); sc_.l2.setAttribute('opacity', f3(du)); const lu = appear(t, c.devi, .5); vis(lot, lu > .002); Tf(lot, `translate(840 860) scale(${f3(lu * 1.1)})`);
    titleAt(t1, t, c.l15 - .1, c.l16 - .2); titleAt(t2, t, c.l16 - .2, 1e9); }; }

// N: A short life... but unbroken devotion. Before true faith even death stops.
{ const s = mk(c.sc[13]); const p = s.cam; const N = nightTemple(p);
  const sky = G(p); const sh = feltFig(sky, SHIVA); const lg = el('ellipse', { rx: 300, ry: 330, fill: 'url(#gLing)' }, p); const kn = kneeler(p, MARK_YOUNG), mk_ = kn.fig; const sl = shivling(p); const hug = armLayer(p, mk_);
  const L = lampRow(p, [90, 900, 1040], 1840, .95, 80); const SP = sparkles(p, 14, 131, '#DFF4FF');
  const t1 = ribbonTitle(s.hud, 'छोटी आयु...', { size: 66, fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'पर अटूट भक्ति', { size: 70, fill: '#1E3A7A' }), t3 = ribbonTitle(s.hud, 'मृत्यु भी रुक जाती है', { size: 60, fill: '#7A1824', sub: 'सच्ची श्रद्धा के आगे' }),
    t4 = ribbonTitle(s.hud, 'ऋषि मार्कंडेय', { size: 84, fill: '#A8202E', sub: 'MYTHOCHAPTERS' });
  s.upd = t => { cam(p, t, [[c.sc[13], 540, 1150, 1.25], [c.atoot, 540, 1080, 1.05], [c.sachchi, 540, 1020, .95], [c.D, 540, 990, .9]]); N(t); L(t);
    const su = clamp((t - c.atoot) / 1.5); sky.setAttribute('opacity', f3(.75 * su)); tf(sky, 540, 1300, 1); tf(sh.g, 0, 0, .5); sh.upd(t, { ...BLESS, mood: 'happy', glow: 1 });
    tf(sl.g, 640, 1760, .95); kn.place(450, 1760); const hugging = t > c.mrityu18; mk_.upd(t, hugging ? { ...HUG, mood: 'pray' } : { ...JOIN, mood: 'pray' }); hug(hugging);
    Tf(lg, `translate(560 1500) scale(${f3(1 + .06 * Math.sin(t * 3))})`); SP(t, 560, 1450, 320, su);
    titleAt(t1, t, c.l17 - .1, c.atoot - .2); titleAt(t2, t, c.atoot - .2, c.l18 - .1); titleAt(t3, t, c.l18 - .1, c.vend + .3); titleAt(t4, t, c.vend + .3, 1e9); }; }

// ---------- overlays, captions, frame driver
vignette(); const GR = grain(); const caps = karaoke(c.words, { y: 1330, size: 64, chars: 22 });
const XF = .45;
window.renderAt = t => { SCN.forEach((s, i) => { const t0 = s.t0, t1 = i + 1 < SCN.length ? SCN[i + 1].t0 + XF : 1e9, on = t >= t0 && t < t1; vis(s.g, on); if (!on) return;
    const u = i > 0 ? clamp((t - t0) / XF) : 1; s.g.setAttribute('opacity', f3(E.ioQ(u))); setBlur(s.g, 1 - u); s.upd(t); });
  GR(t); caps(t, THUMB); };
window.renderAt(0); window.__ready = true;
})();
