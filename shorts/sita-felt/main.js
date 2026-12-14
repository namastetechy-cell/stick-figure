// "Mata Sita ne dharti mein sama jana kyun chuna?" felt style, Hindi (Devanagari) captions.
// Uses _lib/felt.part.js + _lib/felt-cast.part.js + _lib/sita-cast.part.js.
(async function () {
await Promise.all([['900 40px Poppins', 'सीता'], ['700 40px Poppins', 'सीता'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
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
  rg('gFire', [['0', '#FFE6A0'], ['.4', '#E8541E'], ['1', '#2A0806']], { cy: .55, r: .75 });
  rg('gEarth', [['0', '#FFF2C0'], ['.35', '#F2B03A'], ['1', 'rgba(200,110,30,0)']]);
  rg('gAura', [['0', '#FFF6D0'], ['.5', 'rgba(255,214,120,.45)'], ['1', 'rgba(255,190,90,0)']]);
  lg('skyDusk', [['0', '#2A1A4A'], ['.5', '#A84A5A'], ['.8', '#F0905A'], ['1', '#FFD49A']]);
  lg('skyForest', [['0', '#7FCBE8'], ['.6', '#CDEFD8'], ['1', '#F6F0C8']]);
  lg('skyField', [['0', '#5FB2E2'], ['.7', '#CFEAF2'], ['1', '#FFF0C8']]);
  lg('skyDawn', [['0', '#3A3A7A'], ['.5', '#E8866A'], ['1', '#FFD9A0']]);
  lg('hall', [['0', '#5A1420'], ['1', '#8A2A2A']]); }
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
function forestSetS(p, sky) { const r0 = p.childNodes.length; const F = forestSet(p); if (sky) p.childNodes[r0].setAttribute('fill', sky); return F; }
function courtSet(p) { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#hall)' }, p);
  for (const x of [-40, 260, 820, 1120]) { feltRect(p, x - 44, 220, 88, 1200, 12, '#E2A93B', { inset: 8, stitch: '#FFF1C4' }); feltRect(p, x - 66, 200, 132, 56, 10, FELT.goldD, { inset: 5, stitch: '#FFE09A' }); for (let y = 330; y < 1400; y += 160) gem(p, x, y, 10, '#D7263D'); }
  felt(p, 'M-100 120 L1180 120 L1180 230 Q540 320 -100 230Z', '#A8202E', { inset: 10, stitch: '#F6C86A' });
  for (let i = 0; i < 10; i++) { const x = -40 + i * 130; felt(p, `M${x} 250 Q${x + 65} 330 ${x + 130} 250`, 'none', { stitch: false }); seam(p, `M${x} 250 Q${x + 65} 330 ${x + 130} 250`, '#F6C230', { sw: 6, dash: '2 10', op: 1 }); }
  felt(p, 'M-600 1420 L1680 1420 L1680 2600 L-600 2600Z', '#3E1A1A', { inset: 0, stitch: false });
  felt(p, 'M-600 1420 L1680 1420 L1680 1470 L-600 1470Z', '#C98A2E', { inset: 0, stitch: false }); for (let x = -60; x < 1200; x += 120) felt(p, `M${x} 1520 L${x + 40} 1580 L${x} 1640 L${x - 40} 1580Z`, '#7A2A2A', { inset: 4, sw: 2, stitch: '#E2A93B' });
  feltRect(p, 300, 1300, 480, 130, 12, '#C98A2E', { inset: 8, stitch: '#FFE09A' }); feltRect(p, 260, 1400, 560, 40, 10, FELT.goldD, { inset: 4, stitch: '#FFE09A' }); }
function crackD(k) { const P = [[-420, 0], [-300, -18], [-220, 10], [-120, -26], [-40, 14], [40, -20], [130, 16], [230, -14], [320, 12], [420, 0]];
  const top = P.map(([x, y]) => `${x} ${f3(y * (1 + 2 * k) - 60 * k)}`), bot = P.slice().reverse().map(([x, y]) => `${x} ${f3(-y * (1 + 2 * k) + 60 * k)}`);
  return 'M' + top.join(' L') + ' L' + bot.join(' L') + 'Z'; }
function fieldSet(p) { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#skyField)' }, p); const sun = G(p); el('circle', { cx: 0, cy: 0, r: 300, fill: 'url(#gWarm)' }, sun); felt(sun, ellD(0, 0, 110), '#FFD27A', { inset: 10, stitch: '#FFF4D6' }); Tf(sun, 'translate(820 420)');
  for (const [x, y, s] of [[150, 300, 1], [520, 230, .7]]) felt(at(p, x, y, s), fPolar(a => 70 + 22 * Math.abs(Math.sin(a * 2.5)), 80, 1.8, .7), '#FFFFFF', { inset: 7, stitch: '#BFE0F0', tex: .6 });
  felt(p, 'M-600 1080 Q0 980 540 1030 Q1100 980 1680 1080 L1680 2600 L-600 2600Z', '#8ABF5A', { inset: 0, stitch: '#C8E89A' }); [[80, 1070, .8], [1000, 1060, .7]].forEach(([x, y, s], i) => tree(p, x, y, s, '#4EA85A', i + 11));
  felt(p, 'M-600 1250 Q540 1180 1680 1250 L1680 2600 L-600 2600Z', '#A8743E', { inset: 0, stitch: false });
  for (let i = 0; i < 8; i++) { const y = 1290 + i * i * 14 + i * 30; seam(p, `M-400 ${y} Q540 ${y - 40} 1500 ${y}`, '#7A4A22', { sw: 6 + i, dash: '1 0', op: .55 }); } }

// ---------- scenes
// every camera key is pushed down and in, so the puppets sit higher and larger and the captions fall on their legs
const cam = (p, t, keys) => camAt(p, t, keys.map(([a, x, y, z, r]) => [a, x, y + 170, z * 1.15, r || 0]));
const SCN = []; function mk(t0) { const g = G(S), cam = G(g), hud = G(g), s = { g, cam, hud, t0, upd: null }; SCN.push(s); return s; }
const PRAY = { aR: 0, bR: -150, aL: 6, bL: 10 };     // hand on heart
const shake = (t, t0, d = 1) => t > t0 && t < t0 + d ? 3 * Math.sin(t * 60) * (1 - (t - t0) / d) : 0;

// A: hook. Why did Sita choose to go into the earth, when she could have gone back to Ram?
{ const s = mk(c.sc[0]); const p = s.cam; const F = forestSetS(p, 'url(#skyDusk)');
  const glow = el('ellipse', { rx: 360, ry: 90, fill: 'url(#gEarth)' }, p); const sita = feltHuman(p, SITA);
  const ramG = G(p); const ram = feltHuman(ramG, RAM); const halo = el('circle', { r: 240, fill: 'url(#gAura)' }, ramG); ramG.insertBefore(halo, ram.g);
  const t1 = ribbonTitle(s.hud, 'धरती में क्यों समाईं?', { size: 62, fill: '#7A1824', sub: 'माता सीता' }), t2 = ribbonTitle(s.hud, 'श्रीराम के पास लौट सकती थीं', { size: 48, fill: '#1E3A7A' });
  s.upd = t => { cam(p, t, [[0, 520, 1050, 1.12], [c.dharti0, 500, 1100, 1.05], [c.l1, 560, 1060, 1.0], [c.sc[1] + .5, 560, 1060, 1.0]]); F(t);
    const gu = clamp((t - c.dharti0 + .2) / .8); Tf(glow, `translate(380 1720) scale(${f3(gu * (1 + .06 * Math.sin(t * 4)))})`); glow.setAttribute('opacity', f3(gu));
    tf(sita.g, 380, 1720, .62); sita.upd(t, { mood: 'sad', look: t > c.ram1 ? 1 : 0, ...PRAY, tilt: t > c.ram1 ? 3 : -4 });
    const ru = clamp((t - c.ram1 + .2) / .7); vis(ramG, ru > .01); ramG.setAttribute('opacity', f3(ru * .85)); tf(ram.g, 0, 0, .5); Tf(halo, 'translate(0 -440)'); Tf(ramG, 'translate(820 1600)'); ram.upd(t, { mood: 'sad', look: -1 });
    titleAt(t1, t, c.l0 - .1, c.l1 - .1); titleAt(t2, t, c.l1 - .1, 1e9); }; }

// B: years later, Valmiki brings Sita and Lav-Kush to the royal court of Ayodhya.
{ const s = mk(c.sc[1]); const p = s.cam; courtSet(p);
  const th = feltThrone(p); const ram = feltHuman(p, RAM); const val = feltHuman(p, VALMIKI), sita = feltHuman(p, SITA), lav = feltHuman(p, LAV), kush = feltHuman(p, KUSH);
  const crowd = prajaRow(p, 9, 2050, .9, 5);
  const tV = tag(s.hud, 'महर्षि वाल्मीकि', '#8A4A10'), tL = tag(s.hud, 'लव-कुश', '#2E6A56');
  const t1 = ribbonTitle(s.hud, 'उत्तर कांड', { sub: 'वाल्मीकि रामायण' }), t2 = ribbonTitle(s.hud, 'वर्षों बाद', { fill: '#4A1E10' }), t3 = ribbonTitle(s.hud, 'अयोध्या की राजसभा', { size: 58, fill: '#7A1824' });
  s.upd = t => { cam(p, t, [[c.sc[1], 540, 1050, 1.0], [c.varsh, 540, 1080, .95], [c.ayodhya, 540, 1080, .95], [c.sc[2] + .5, 500, 1100, 1.0]]);
    tf(th, 540, 1310, .62); tf(ram.g, 540, 1330, .44); ram.upd(t, { mood: 'calm', look: t > c.val2 ? -1 : 0 });
    const w = walk(t, c.val2 - .4, c.l3 - .4, -500, 140); const X = [0, 150, 260, 340];
    [[val, .6, 1720], [sita, .58, 1730], [lav, .36, 1740], [kush, .36, 1740]].forEach(([r, sc, y], i) => { const ww = walk(t, c.val2 - .4 + i * .15, c.l3 - .3 + i * .15, -500 - X[i], 210 + X[i] * 1.3);
      tf(r.g, ww.x, y + ww.bob * (i > 1 ? .7 : 1), sc); r.upd(t, i === 1 ? { mood: 'sad', look: .3, aL: 8 + ww.sw, aR: 8 - ww.sw } : { mood: 'calm', look: 1, aL: 8 + ww.sw, aR: 10 - ww.sw, bR: i === 0 ? 20 : 6 }); });
    titleAt(tV, t, c.val2 + .4, c.l3, 330, 760, 1); titleAt(tL, t, c.lavkush, c.l3, 780, 900, 1);
    titleAt(t1, t, c.l2, c.varsh - .1); titleAt(t2, t, c.varsh - .1, c.ayodhya - .3); titleAt(t3, t, c.ayodhya - .3, 1e9); }; }

// C: Valmiki: "I swear by truth, Sita is pure. These two boys are your sons."
{ const s = mk(c.sc[2]); const p = s.cam; courtSet(p);
  const th = feltThrone(p); const ram = feltHuman(p, RAM); const glow = el('circle', { r: 260, fill: 'url(#gAura)' }, p); const sita = feltHuman(p, SITA); const val = feltHuman(p, VALMIKI), lav = feltHuman(p, LAV), kush = feltHuman(p, KUSH);
  const t1 = ribbonTitle(s.hud, 'सत्य की शपथ', { size: 64, fill: '#8A4A10', sub: 'महर्षि वाल्मीकि' }), t2 = ribbonTitle(s.hud, 'सीता पवित्र हैं', { size: 66, fill: '#A8202E' }), t3 = ribbonTitle(s.hud, 'ये तुम्हारे ही पुत्र हैं', { size: 56, fill: '#1E3A7A' });
  s.upd = t => { cam(p, t, [[c.sc[2], 380, 1080, 1.25], [c.pavitra - .3, 380, 1080, 1.25], [c.pavitra + .2, 600, 1100, 1.05], [c.l4, 700, 1150, 1.15], [c.sc[3] + .5, 700, 1150, 1.15]]);
    tf(th, 840, 1310, .62); tf(ram.g, 840, 1330, .44); ram.upd(t, { mood: t > c.l4 ? 'calm' : 'sad', look: t > c.l4 ? .3 : -1 });
    const vTalk = t > c.ram3 && t < c.le4; tf(val.g, 250, 1720, .62); val.upd(t, { talk: vTalk, mood: 'calm', look: 1, aL: t > c.ram3 && t < c.pavitra ? 150 : 10, bL: 10, aR: 20, bR: 20 });
    tf(sita.g, 470, 1730, .58); sita.upd(t, { mood: 'sad', look: 1, ...PRAY, tilt: -4 }); const gu = clamp((t - c.pavitra + .2) / .5); Tf(glow, `translate(470 1140) scale(${f3(gu)})`); glow.setAttribute('opacity', f3(gu));
    const ku = clamp((t - c.l4 + .2) / .5); tf(lav.g, lerp(560, 640, ku), 1740, .36); tf(kush.g, lerp(640, 740, ku), 1740, .36); lav.upd(t, { look: 1, mood: 'calm' }); kush.upd(t, { look: 1, mood: 'calm' });
    titleAt(t1, t, c.l3, c.pavitra - .1); titleAt(t2, t, c.pavitra - .1, c.l4 - .1); titleAt(t3, t, c.l4 - .1, 1e9); }; }

// D: Ram: "Munivar, I trust Sita. But before the people, let Sita herself swear to her purity."
{ const s = mk(c.sc[3]); const p = s.cam; courtSet(p);
  const th = feltThrone(p); const ram = feltHuman(p, RAM); const sita = feltHuman(p, SITA); const spot = el('circle', { r: 260, fill: 'url(#gWhite)' }, p);
  const crowd1 = prajaRow(p, 8, 1900, .8, 9), crowd2 = prajaRow(p, 7, 2080, 1, 10);
  const t1 = ribbonTitle(s.hud, 'मुझे सीता पर विश्वास है', { size: 52, fill: '#1E3A7A', sub: 'श्रीराम' }), t2 = ribbonTitle(s.hud, 'प्रजा के सामने', { size: 64, fill: '#4A1E10' }), t3 = ribbonTitle(s.hud, 'सीता स्वयं शपथ लें', { size: 60, fill: '#7A1824', sub: 'श्रीराम' });
  s.upd = t => { cam(p, t, [[c.sc[3], 540, 1050, 1.25], [c.l6 - .2, 540, 1050, 1.25], [c.praja, 540, 1250, .95], [c.sita6 - .1, 540, 1250, .95], [c.shapath6, 300, 1150, 1.15], [c.sc[4] + .5, 300, 1150, 1.15]]);
    const rTalk = (t > c.l5 && t < c.le5) || (t > c.l6 && t < c.le6); tf(th, 540, 1310, .62); tf(ram.g, 540, 1340, .46);
    ram.upd(t, { talk: rTalk && t > c.munivar - .2, mood: 'sad', look: t > c.sita6 ? -1 : 0, aR: rTalk ? 40 + 10 * Math.sin(t * 2) : 10, bR: rTalk ? 60 : 20, tilt: t < c.l6 ? -4 : 0 });
    tf(sita.g, 220, 1700, .58); sita.upd(t, { mood: 'sad', look: 1, aL: 6, aR: 8 });
    const su = clamp((t - c.sita6 + .1) / .5); vis(spot, su > .01); spot.setAttribute('opacity', f3(su * .6)); Tf(spot, 'translate(220 1300)');
    [crowd1, crowd2].forEach((g, i) => Tf(g, `translate(0 ${f3(Math.sin(t * 5 + i) * 4 * clamp((t - c.praja) / .5))})`));
    titleAt(t1, t, c.munivar - .2, c.l6 - .1); titleAt(t2, t, c.l6 - .1, c.sita6 - .1); titleAt(t3, t, c.sita6 - .1, 1e9); }; }

// E: Sita looks at the assembly. Once, the fire test in Lanka... and now, another test.
{ const s = mk(c.sc[4]); const p = s.cam; courtSet(p);
  const crowd = prajaRow(p, 8, 1950, .9, 13); const sita = feltHuman(p, SITA);
  const fire = G(p); el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#gFire)' }, fire);
  const FL = []; for (let i = 0; i < 7; i++) { const l = lamp(fire, { scale: 2.6 + (i % 3) * .5, stand: 0, seed: 70 + i, glow: 200 }); FL.push([l, 60 + i * 160, 1900 - (i % 2) * 60]); } const EM = embers(fire, 30, 71, { col: '#FFC27A', r: 4, h: 1700, y0: 300 });
  const sita2 = feltHuman(fire, SITA);
  const t1 = ribbonTitle(s.hud, 'सीता ने सभा को देखा', { size: 54, fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'लंका में अग्नि परीक्षा', { size: 56, fill: '#A8202E' }), t3 = ribbonTitle(s.hud, 'फिर से परीक्षा?', { size: 70, fill: '#7A1824' });
  s.upd = t => { cam(p, t, [[c.sc[4], 540, 1100, 1.1], [c.dekha, 540, 1050, 1.3], [c.ekbaar, 540, 1100, 1.0], [c.ab, 540, 1100, 1.0], [c.sc[5] + .5, 540, 1060, 1.3]]);
    tf(sita.g, 540, 1720, .6); sita.upd(t, { mood: 'sad', look: Math.sin(t * .8) * .8, tilt: -3, aL: 6, aR: 8 });
    const fu = fadeIO(t, c.ekbaar - .1, c.ab + .1, .4); vis(fire, fu > .01); fire.setAttribute('opacity', f3(fu));
    if (fu > .01) { FL.forEach(([l, x, y]) => { Tf(l.g, `translate(${x} ${y})`); l.upd(t, 1.4); }); EM(t); tf(sita2.g, 540, 1720, .6); sita2.upd(t, { mood: 'calm', ...PRAY }); }
    titleAt(t1, t, c.l7, c.ekbaar - .1); titleAt(t2, t, c.ekbaar - .1, c.ab - .1); titleAt(t3, t, c.ab - .1, 1e9); }; }

// F: Sita's oath: "If in mind, word and deed I have thought of none but Ram... Mother Earth, give me a place in your lap."
{ const s = mk(c.sc[5]); const p = s.cam; courtSet(p);
  const aura = el('circle', { r: 330, fill: 'url(#gAura)' }, p); const glow = el('ellipse', { rx: 460, ry: 110, fill: 'url(#gEarth)' }, p); const sita = feltHuman(p, SITA);
  const SP = sparkles(p, 10, 91); const tags = [['मन', 'man'], ['वचन', 'vachan'], ['कर्म', 'karm']].map(([w]) => tag(s.hud, w, '#A8202E'));
  const t1 = ribbonTitle(s.hud, 'सीता की शपथ', { size: 70, fill: '#7A1824' }), t2 = ribbonTitle(s.hud, 'माता पृथ्वी, स्थान दो', { size: 58, fill: '#2E6A3E', sub: 'माता सीता' });
  s.upd = t => { cam(p, t, [[c.sc[5], 540, 1100, 1.15], [c.man, 540, 1050, 1.3], [c.l10, 540, 1150, 1.1], [c.sc[6] + .5, 540, 1200, 1.0]]);
    tf(sita.g, 540, 1720, .64); sita.upd(t, { mood: 'calm', look: 0, ...PRAY, talk: t > c.yadi && t < c.vend10, tilt: t > c.l10 ? 0 : -3 });
    const au = clamp((t - c.l9) / 1.5); Tf(aura, `translate(540 1140) scale(${f3(.6 + .5 * au + .03 * Math.sin(t * 3))})`); aura.setAttribute('opacity', f3(au));
    const gu = clamp((t - c.prithvi10 + .2) / .8); Tf(glow, `translate(540 1730) scale(${f3(gu * (1 + .05 * Math.sin(t * 5)))})`); glow.setAttribute('opacity', f3(gu));
    SP(t, 540, 1150, 280, au);
    [c.man, c.vachan, c.karm].forEach((t0, i) => titleAt(tags[i], t, t0, c.l10, [230, 540, 850][i], [820, 720, 820][i], 1.3));
    titleAt(t1, t, c.l9, c.l10 - .1); titleAt(t2, t, c.l10 - .1, 1e9); }; }

// G: the earth splits; a divine throne rises; Mother Earth takes Sita into her lap.
{ const s = mk(c.sc[6]); const p = s.cam; courtSet(p);
  const crowd = prajaRow(p, 8, 2000, .9, 17);
  const crack = el('path', { d: crackD(0), fill: '#1A0806', stroke: '#F2B03A', 'stroke-width': 8 }, p); const cg = el('ellipse', { rx: 500, ry: 200, fill: 'url(#gEarth)' }, p);
  const RF = rayFan(p, 540, 1500, { op: 0, n: 18, len: 1400, col: '#FFF0C0' }); const rays = p.lastChild;
  const rise = G(p); const th = feltThrone(rise); const bd = feltHuman(rise, BHUDEVI); const sita = feltHuman(rise, SITA);
  const sitaC = feltHuman(p, SITA); const flash = el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: '#FFF6D6', opacity: 0 }, p); const PET = embers(p, 30, 19, { col: '#F28AB2', r: 6, h: 1600, y0: 200 });
  const t1 = ribbonTitle(s.hud, 'धरती फटी!', { size: 80, fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'दिव्य सिंहासन', { size: 70, fill: '#A86F16' }), t3 = ribbonTitle(s.hud, 'माता पृथ्वी की गोद', { size: 62, fill: '#2E6A3E' });
  s.upd = t => { cam(p, t, [[c.sc[6], 540, 1150, 1.1, 0], [c.phati, 540, 1150, 1.0, shake(t, c.phati, 1.2)], [c.phati + 1.2, 540, 1150, 1.0, 0], [c.sinhasan, 540, 1050, .95, 0], [c.sc[7] + .5, 540, 1050, .95, 0]]);
    const k = E.outC(clamp((t - c.phati + .3) / .8)); crack.setAttribute('d', crackD(k)); Tf(crack, `translate(540 1730) scale(${f3(k * 1.3)} ${f3(.6 + .8 * k)})`); vis(crack, k > .01);
    Tf(cg, `translate(540 1720) scale(${f3(k)})`); cg.setAttribute('opacity', f3(k * (.8 + .2 * Math.sin(t * 6))));
    const fl = fadeIO(t, c.phati - .05, c.phati + .4, .1); flash.setAttribute('opacity', f3(fl * .3)); vis(flash, fl > .01);
    const ru = E.outC(clamp((t - c.sinhasan + .3) / 1.2)); rays.setAttribute('opacity', f3(ru * .45)); RF(t);
    vis(rise, ru > .01); Tf(rise, `translate(540 ${f3(lerp(2300, 1760, ru))})`); tf(th, 0, 0, .9);
    const bu = clamp((t - c.prithvi12 + .2) / .6); vis(bd.g, bu > .01); bd.g.setAttribute('opacity', f3(bu)); tf(bd.g, -80, -110, .55); bd.upd(t, { mood: 'happy', look: 1, aR: 80 * clamp((t - c.bitha) / .6), bR: 60, aL: 30, bL: 40 });
    const on = t > c.bitha - .3; vis(sita.g, on); vis(sitaC.g, !on);
    tf(sitaC.g, lerp(540, 700, clamp((t - c.prithvi12) / 1.5)), 1720, .58); sitaC.upd(t, { mood: 'calm', look: -.5, ...PRAY });
    tf(sita.g, 110, -110, .5); sita.upd(t, { mood: 'happy', look: -1, ...PRAY }); if (on) PET(t);
    titleAt(t1, t, c.l11 - .1, c.sinhasan - .1); titleAt(t2, t, c.sinhasan - .1, c.prithvi12 - .1); titleAt(t3, t, c.prithvi12 - .1, 1e9); }; }

// H: flashback: Sita was born of the earth; King Janak found her in the soil while ploughing.
{ const s = mk(c.sc[7]); const p = s.cam; fieldSet(p);
  const jan = feltHuman(p, JANAK); const pl = plough(p); const bb = babyBundle(p); const SP = sparkles(p, 10, 101);
  const tJ = tag(s.hud, 'राजा जनक', '#7A1420');
  const t1 = ribbonTitle(s.hud, 'धरती की बेटी', { size: 70, fill: '#2E6A3E' }), t2 = ribbonTitle(s.hud, 'हल चलाते समय', { size: 62, fill: '#7A4A10' }), t3 = ribbonTitle(s.hud, 'मिट्टी में मिलीं सीता', { size: 58, fill: '#A8202E' });
  s.upd = t => { cam(p, t, [[c.sc[7], 540, 1000, 1.0], [c.janak, 480, 1100, 1.05], [c.mitti, 560, 1250, 1.2], [c.sc[8] + .5, 560, 1250, 1.2]]);
    const w = walk(t, c.janak - .4, c.mitti - .3, -100, 360); tf(jan.g, w.x, 1700 + w.bob, .6); jan.upd(t, { mood: t > c.mitti ? 'happy' : 'calm', look: t > c.mitti ? 1 : .4, aR: t > c.mitti ? 60 : 50, bR: t > c.mitti ? 80 : 60, aL: 8 + w.sw });
    tf(pl, w.x + 190, 1720 + w.bob * .5, .8);
    const bu = appear(t, c.mitti - .1, .6); vis(bb, bu > .002); Tf(bb, `translate(760 1760) scale(${f3(bu * .9)})`); SP(t, 760, 1700, 200, clamp(bu));
    titleAt(tJ, t, c.janak, 1e9, 360, 560, 1);
    titleAt(t1, t, c.l13, c.hal - .3); titleAt(t2, t, c.hal - .3, c.mitti - .1); titleAt(t3, t, c.mitti - .1, 1e9); }; }

// I: she returned to that same earth. Ram drowned in grief. Instead of another test, Sita chose her dignity.
{ const s = mk(c.sc[8]); const p = s.cam; courtSet(p);
  const crack = el('path', { d: crackD(1), fill: '#1A0806', stroke: '#F2B03A', 'stroke-width': 8 }, p); const cg = el('ellipse', { rx: 500, ry: 200, fill: 'url(#gEarth)' }, p);
  const sink = G(p); const th = feltThrone(sink); const bd = feltHuman(sink, BHUDEVI); const sita = feltHuman(sink, SITA);
  const ram = feltHuman(p, RAM); const lav = feltHuman(p, LAV), kush = feltHuman(p, KUSH); const lotus = G(p); itemShape(lotus, 'lotus'); const lg = el('circle', { r: 200, fill: 'url(#gAura)' }, lotus); lotus.insertBefore(lg, lotus.firstChild);
  const PET = embers(p, 22, 23, { col: '#F28AB2', r: 6, h: 1600, y0: 200 });
  const t1 = ribbonTitle(s.hud, 'उसी धरती में वापसी', { size: 58, fill: '#2E6A3E' }), t2 = ribbonTitle(s.hud, 'श्रीराम का शोक', { size: 66, fill: '#1E3A7A' }), t3 = ribbonTitle(s.hud, 'परीक्षा नहीं, सम्मान', { size: 62, fill: '#A8202E' });
  s.upd = t => { cam(p, t, [[c.sc[8], 540, 1050, .95], [c.laut - .2, 540, 1100, 1.0], [c.l16, 600, 1150, 1.15], [c.l17, 540, 1150, 1.05], [c.sc[9] + .5, 540, 1100, 1.0]]); PET(t);
    const sk = E.ioQ(clamp((t - c.l15) / 2)); Tf(sink, `translate(540 ${f3(lerp(1760, 2500, sk))})`); vis(sink, sk < .99); tf(th, 0, 0, .9); tf(bd.g, -80, -110, .55); bd.upd(t, { mood: 'happy', look: 1, aR: 80, bR: 60 }); tf(sita.g, 110, -110, .5); sita.upd(t, { mood: 'calm', look: -1, ...PRAY });
    const ck = 1 - E.ioQ(clamp((t - c.l15 - 1.6) / 1)); crack.setAttribute('d', crackD(ck)); Tf(crack, `translate(540 1760) scale(${f3(Math.max(.01, ck))} 1)`); vis(crack, ck > .02); Tf(cg, `translate(540 1720) scale(${f3(.3 + .7 * ck)})`); cg.setAttribute('opacity', f3(.4 + .6 * ck));
    const ru = clamp((t - c.l16 + .4) / .6); vis(ram.g, ru > .01); ram.g.setAttribute('opacity', f3(ru)); tf(ram.g, 300, 1730, .6); ram.upd(t, { mood: 'sad', look: 1, tilt: 10, aL: 40, bL: 110, aR: 30, bR: 60 });
    vis(lav.g, ru > .01); vis(kush.g, ru > .01); tf(lav.g, 120, 1760, .36); tf(kush.g, 470, 1760, .36); lav.upd(t, { mood: 'sad', look: 1 }); kush.upd(t, { mood: 'sad', look: 1 });
    const lu = appear(t, c.samman - .2, .6); vis(lotus, lu > .002); Tf(lotus, `translate(740 ${f3(1560 + 8 * Math.sin(t * 2))}) scale(${f3(lu * 1.3)})`);
    titleAt(t1, t, c.l15 - .1, c.l16 - .1); titleAt(t2, t, c.l16 - .1, c.l17 - .1); titleAt(t3, t, c.samman - .3, 1e9); }; }

// J: if truth has to be proven again and again... sometimes silence is the greatest answer.
{ const s = mk(c.sc[9]); const p = s.cam; const W = warmSet(p, 'url(#gRev)');
  const aura = el('circle', { r: 400, fill: 'url(#gAura)' }, p); const sita = feltHuman(p, SITA); const SP = sparkles(p, 14, 111); const fl = G(p); for (let i = 0; i < 12; i++) { const g = at(fl, 100 + i * 80, 1660 + (i % 2) * 20, .45 + (i % 3) * .1); itemShape(g, 'lotus'); }
  const t1 = ribbonTitle(s.hud, 'अंतिम यात्रा', { size: 70, fill: '#7A1824' }), t2 = ribbonTitle(s.hud, 'मौन ही सबसे बड़ा उत्तर', { size: 54, fill: '#2A1E5A' }), t3 = ribbonTitle(s.hud, 'माता सीता', { size: 92, fill: '#A8202E', sub: 'MYTHOCHAPTERS' });
  s.upd = t => { cam(p, t, [[c.sc[9], 540, 1150, 1.2], [c.l19, 540, 1100, 1.05], [c.D, 540, 1050, .98]]); W(t);
    tf(sita.g, 540, 1720, .66); sita.upd(t, { mood: t > c.maun ? 'sleep' : 'calm', ...PRAY, look: 0 });
    Tf(aura, `translate(540 1130) scale(${f3(1 + .05 * Math.sin(t * 2) + .3 * clamp((t - c.maun) / 1))})`); SP(t, 540, 1150, 320, 1);
    fl.setAttribute('opacity', f3(clamp((t - c.l19) / 1)));
    titleAt(t1, t, c.l18, c.l19 - .1); titleAt(t2, t, c.l19 - .1, c.vend + .3); titleAt(t3, t, c.vend + .3, 1e9); }; }

// ---------- overlays, captions, frame driver
vignette(); const GR = grain(); const caps = karaoke(c.words, { y: 1330, size: 64, chars: 22 });
const XF = .45;
window.renderAt = t => { SCN.forEach((s, i) => { const t0 = s.t0, t1 = i + 1 < SCN.length ? SCN[i + 1].t0 + XF : 1e9, on = t >= t0 && t < t1; vis(s.g, on); if (!on) return;
    const u = i > 0 ? clamp((t - t0) / XF) : 1; s.g.setAttribute('opacity', f3(E.ioQ(u))); setBlur(s.g, 1 - u); s.upd(t); });
  GR(t); caps(t, THUMB); };
window.renderAt(0); window.__ready = true;
})();
