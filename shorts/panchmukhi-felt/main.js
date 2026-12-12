// Felt-style test episode: Panchmukhi Hanuman vs Ahiravan. Uses _lib/felt.part.js + _lib/felt-cast.part.js.
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const BASE = location.pathname.replace(/[^/]*$/, '');
const J = await (await fetch(BASE + 'words.json')).json();
const { buildCues } = await import(BASE + 'cues.mjs');
const c = buildCues(J); window.CUES = c;
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };
const THUMB = new URLSearchParams(location.search).get('thumb') === '1';

// ---------- extra defs
{ const rg = (id, stops, o = {}) => { const g = el('radialGradient', { id, cx: o.cx || .5, cy: o.cy || .5, r: o.r || .6 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  rg('gRev', [['0', '#F6B85A'], ['.45', '#C8662A'], ['1', '#3E140E']], { cy: .42, r: .7 });
  rg('gCave', [['0', '#1F5A58'], ['.6', '#0F3234'], ['1', '#061416']], { cy: .4, r: .75 });
  rg('gAltar', [['0', '#5A1222'], ['1', '#160409']], { cy: .35, r: .8 }); }

const ringD = (cx, cy, R, r) => `M${cx - R} ${cy} A${R} ${R} 0 1 1 ${cx + R} ${cy} A${R} ${R} 0 1 1 ${cx - R} ${cy}Z M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy}Z`;
const PAISLEY = 'M0 0 Q70 -6 80 -80 Q84 -150 22 -160 Q-46 -160 -56 -92 Q-62 -24 0 0Z';
const at = (p, x, y, s = 1, r = 0) => G(p, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s} ${Math.abs(s)})` });
const flameD = s => `M0 ${-60 * s} Q${16 * s} ${-30 * s} ${14 * s} ${-12 * s} Q${8 * s} 0 0 0 Q${-8 * s} 0 ${-14 * s} ${-12 * s} Q${-16 * s} ${-30 * s} 0 ${-60 * s}Z`;
const appear = (t, t0, d = .45) => t < t0 ? 0 : E.outB(inv(t0, t0 + d, t), 2);

// ---------- sets
function altarSet(p) {
  el('rect', { x: -500, y: -500, width: 2080, height: 2920, fill: 'url(#gAltar)' }, p);
  for (const [x, y, s, r] of [[-40, 300, 1.6, 20], [1120, 360, -1.6, -20], [-20, 1300, 1.3, 40], [1100, 1260, -1.3, -40]]) felt(at(p, x, y, s, r), PAISLEY, '#3A0A14', { inset: 10, stitch: '#6A1E2A' });
  felt(p, 'M40 1560 L40 560 Q40 140 540 140 Q1040 140 1040 560 L1040 1560Z', '#7E1626', { inset: 16, sw: 4, stitch: '#E9A35A' });
  felt(p, 'M120 1560 L120 600 Q120 240 540 240 Q960 240 960 600 L960 1560Z', '#9C1F30', { inset: 12, stitch: '#F0B66A' });
  for (const [x, y, s, r] of [[250, 560, 1, -10], [830, 600, -1, 10], [220, 900, .8, 30], [860, 940, -.8, -30]]) felt(at(p, x, y, s, r), PAISLEY, '#86182A', { inset: 9, stitch: '#C2485A' });
  const halo = el('circle', { cx: 540, cy: 640, r: 330, fill: 'url(#gRed)' }, p);
  felt(p, ringD(540, 640, 252, 222), FELT.gold, { inset: 5, stitch: '#FFF1C4', sw: 2.5 });
  for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI, x = 540 + Math.cos(a) * 272, y = 640 + Math.sin(a) * 272; const f = felt(at(p, x, y, 1, a * 180 / Math.PI + 90), flameD(1), i % 2 ? '#F0A42E' : '#E8641A', { inset: 3, sw: 1.8, stitch: '#FFF1C4' }); }
  const tr = at(p, 540, 870, 1.5, 180); itemShape(tr, 'trishul');
  for (const x of [190, 890]) { el('path', { d: `M${x} 250 L${x} 360`, stroke: FELT.goldD, 'stroke-width': 5 }, p); felt(p, `M${x - 34} 420 Q${x - 34} 360 ${x} 356 Q${x + 34} 360 ${x + 34} 420Z`, FELT.gold, { inset: 5, sw: 2.2, stitch: '#FFF1C4' }); feltCirc(p, x, 428, 9, FELT.goldD, { stitch: false }); }
  feltRect(p, 250, 1010, 580, 56, 10, '#6A2A20', { inset: 7, stitch: '#E9A35A' }); feltRect(p, 200, 1060, 680, 66, 10, '#55201A', { inset: 7, stitch: '#E9A35A' });
  felt(p, 'M-500 1120 L1580 1120 L1580 2420 L-500 2420Z', '#2E0A12', { inset: 0, stitch: false }); for (const y of [1180, 1400, 1650]) seam(p, `M-300 ${y} L1400 ${y}`, '#5A1A24', { sw: 3, op: .7 });
  const L = [[110, 1060, 1, 230], [970, 1060, 1, 230], [130, 1800, .7, 0], [400, 1840, .6, 0], [680, 1840, .6, 0], [950, 1800, .7, 0]].map(([x, y, s, st], i) => { const l = lamp(p, { scale: s, stand: st / s || 0, seed: i + 3 }); Tf(l.g, `translate(${x} ${y})`); return l; });
  return { halo, upd: (t, lit = 1) => { L.forEach(l => l.upd(t, lit)); halo.setAttribute('opacity', f3(.75 + .25 * Math.sin(t * 2))); } }; }
function caveSet(p) {
  el('rect', { x: -500, y: -500, width: 2080, height: 2920, fill: 'url(#gCave)' }, p);
  const r = rng(11); for (let i = 0; i < 9; i++) { const x = i % 2 ? 980 + r() * 160 : r() * 120 - 60, y = 150 + i * 190; felt(at(p, x, y, .9 + r() * .7), fPolar(a => 120 + 26 * Math.sin(a * 3 + i) + 14 * Math.sin(a * 5 + i * 2), 90), i % 3 ? '#14403F' : '#1B4E4C', { inset: 10, stitch: '#3E8C84' }); }
  felt(p, 'M300 1250 L300 640 Q300 420 540 420 Q780 420 780 640 L780 1250Z', '#2E4C58', { inset: 14, stitch: '#9FD8CF' });
  felt(p, 'M370 1250 L370 680 Q370 500 540 500 Q710 500 710 680 L710 1250Z', '#7A5A26', { inset: 10, stitch: '#F0C86A' });
  seam(p, 'M540 520 L540 1240', '#4A3410', { sw: 4, op: .9 }); for (const x of [450, 630]) feltCirc(p, x, 900, 14, FELT.gold, { stitch: false });
  for (const s of [-1, 1]) feltStroke(p, bez([540 + s * 300, 1240], [540 + s * 360, 1000], [540 + s * 250, 760], [540 + s * 300, 520]), u => 30 - 12 * u, '#2E8C6A', { inset: 4, sw: 2, stitch: '#9FF0C8' });
  felt(p, 'M-500 1250 Q540 1210 1580 1250 L1580 2420 L-500 2420Z', '#0B2224', { inset: 0, stitch: false }); seam(p, 'M-300 1300 Q540 1262 1400 1300', '#2A5A58', { sw: 3 });
  return embers(p, 26, 5, { col: '#8FF0DA', r: 4, y0: 200, h: 1600 }); }
function warmSet(p) { el('rect', { x: -500, y: -500, width: 2080, height: 2920, fill: 'url(#gRev)' }, p); const R = rayFan(p, 540, 900, { op: .22, n: 20, len: 1700 });
  const SB = sunburst(p, { r: 430 }); Tf(SB.g, 'translate(540 900)');
  felt(p, 'M-500 1630 L1580 1630 L1580 2420 L-500 2420Z', '#2E1216', { inset: 0, stitch: false }); seam(p, 'M-300 1650 L1400 1650', '#E2A93B', { sw: 3 });
  for (let x = 20; x < 1100; x += 130) feltRect(p, x, 1590, 18, 60, 5, '#5A2A1E', { inset: 3, sw: 1.8 });
  const EM = embers(p, 30, 21, { col: '#FFE3A0', r: 3.5, h: 1700 }); return t => { R(t); SB.upd(t); EM(t); }; }

// ---------- scenes
const SCN = []; function mk(t0) { const g = G(S), cam = G(g), hud = G(g), s = { g, cam, hud, t0, upd: null }; SCN.push(s); return s; }
const RAM = { skin: '#4C7BD0', dhoti: '#E8A42A', sash: '#E2602A', hair: 'bun', tilak: true, bound: true, band: true, seed: 2 };
const LAK = { skin: '#EBC096', dhoti: '#E07A2A', sash: '#3C9A5A', hair: 'bun', tilak: true, bound: true, band: true, seed: 5 };
const AHI = { skin: '#3E9A8E', dhoti: '#4A2A7A', sash: '#C2246A', pleat: '#6A3A9A', crown: true, crownH: 110, gem: '#2E9C6A', mustache: true, hood: true, band: true, seed: 7, weapon: p => { const s = sword(p); Tf(s, 'translate(0 40) rotate(180)'); } };

// A: Paatal altar. Ram & Lakshman bound, Ahiravan raises the sword, Hanuman arrives
{ const s = mk(c.sc[0]); const p = s.cam; const A = altarSet(p);
  const ram = feltHuman(p, RAM), lak = feltHuman(p, LAK), ahi = feltHuman(p, AHI), han = feltHanuman(p, {});
  const flash = el('circle', { r: 260, fill: 'url(#gWhite)' }, p);
  const t1 = ribbonTitle(s.hud, 'PAATAL LOK', { sub: 'BALI KI VEDI' }), t2 = ribbonTitle(s.hud, 'HANUMAN PAHUNCHE!', { fill: '#4A2A7A', size: 56 });
  s.upd = t => { camAt(p, t, [[0, 540, 1000, 1.0], [c.ram - .2, 540, 1040, 1.04], [c.ram + .6, 420, 1150, 1.22], [c.ahi1 - .25, 430, 1150, 1.22], [c.ahi1 + .5, 700, 1080, 1.3], [c.par1, 710, 1080, 1.32], [c.hanu1 + .5, 420, 1090, 1.04], [c.sc[1] + 1, 420, 1090, 1.07]]);
    A.upd(t); const here = t > c.hanu1 - .15;
    tf(ram.g, 330, 1580, .55); ram.upd(t, { aL: 6, aR: 6, bL: 4, bR: 4, look: here ? -1 : .8, mood: here ? 'calm' : 'sad', tilt: here ? -4 : 0 });
    tf(lak.g, 480, 1585, .53); lak.upd(t, { aL: 6, aR: 6, bL: 4, bR: 4, look: here ? -1 : .8, mood: here ? 'calm' : 'sad' });
    const up = E.outB(inv(c.uthi - .25, c.uthi + .3, t), 1.4); tf(ahi.g, 790, 1590, .66);
    ahi.upd(t, { aR: lerp(30, 168, up), bR: lerp(50, -8, up), aL: 14, bL: 30, mood: here ? 'shock' : 'angry', look: here ? -1 : -.6 });
    const hu = appear(t, c.hanu1 - .15, .5); vis(han.g, hu > .002); tf(han.g, 140, 1610, .6 * hu, .6 * hu); han.upd(t, { aR: 40, bR: 80, mood: 'angry', look: 1 });
    const fu = inv(c.hanu1 - .2, c.hanu1 + .6, t); vis(flash, fu > 0 && fu < 1); flash.setAttribute('opacity', f3(Math.sin(fu * Math.PI))); Tf(flash, `translate(140 1250) scale(${f3(.4 + 1.8 * fu)})`);
    titleAt(t1, t, c.paatal, c.ahi1 - .1); titleAt(t2, t, c.hanu1 + .1, 1e9); }; }

// B: Paatal cave. Five lamps in five directions; Hanuman must blow them out at once
{ const s = mk(c.sc[1]); const p = s.cam; const EM = caveSet(p);
  const POS = [[150, 1200], [330, 1030], [540, 960], [750, 1030], [930, 1200]], DIR = ['PURV', 'DAKSHIN', 'PASCHIM', 'UTTAR', 'AAKAASH'];
  const L = POS.map(([x, y], i) => { const g = G(p); const l = lamp(g, { scale: 1.15, seed: i + 9, glow: 230 }); const tag = G(g); const w = meas('700 26px Poppins', DIR[i]) + 34;
    feltRect(tag, -w / 2, 30, w, 46, 12, '#123A3A', { inset: 5, sw: 2, stitch: '#9FD8CF' }); TX(tag, 0, 62, DIR[i], 26, '#E6FFF8', 'Poppins', 700); return { g, l, tag }; });
  const han = feltHanuman(p, {});
  const t1 = ribbonTitle(s.hud, 'PAANCH DEEPAK', { sub: 'AHIRAVAN KI JAAN', fill: '#1E5C5A', stitch: '#BFF5E8' }), t2 = ribbonTitle(s.hud, 'EK SAATH!', { fill: '#7A1824' });
  s.upd = t => { camAt(p, t, [[c.sc[1], 540, 1000, 1.14], [c.p1 + .3, 540, 1020, 1.0], [c.l3, 540, 1180, 1.0], [c.sc[2] + .5, 540, 1300, 1.18]]); EM(t);
    L.forEach(({ g, l, tag }, i) => { const u = appear(t, c.p1 + .1 + i * .28); vis(g, u > .002); Tf(g, `translate(${POS[i][0]} ${POS[i][1]}) scale(${f3(u)})`);
      const pulse = t > c.saath ? 1 + .12 * Math.max(0, Math.sin((t - c.saath) * 7)) : 1; l.upd(t, pulse); vis(tag, t > c.dishaon - .1); tag.setAttribute('opacity', f3(clamp((t - c.dishaon + .1) / .3))); });
    const hu = appear(t, c.l3 - .1, .5); vis(han.g, hu > .002); tf(han.g, 540, 1800, .5 * hu, .5 * hu); han.upd(t, { look: 0, mood: t > c.saath ? 'angry' : 'calm', aR: 20, bR: 60 });
    titleAt(t1, t, c.p1, c.ek3 - .1); titleAt(t2, t, c.ek3, 1e9); }; }

// C: the Panchmukhi form. Each face arrives with its direction; five lamps out in one breath
{ const s = mk(c.sc[2]); const p = s.cam; const W = warmSet(p);
  const P = feltPanchmukhi(p, {});
  const LP = [140, 340, 540, 740, 940].map((x, i) => { const l = lamp(p, { scale: .85, seed: i + 30, glow: 160 }); return { x, l }; });
  const HEADW = [[360, 956], [720, 956], [432, 753], [666, 749], [540, 920]];
  const wind = LP.map(({ x }, i) => drawLine(p, `M${HEADW[i][0]} ${HEADW[i][1] + 40} Q${(HEADW[i][0] + x) / 2 + (i - 2) * 60} ${1350} ${x} ${1700}`, '#FFF6E0', 9));
  const flash = el('rect', { x: -10, y: -10, width: 1100, height: 1940, fill: '#FFF4D6' }, s.hud);
  const TT = [['PANCHMUKHI ROOP', null, c.panch3, c.dakshin - .1, '#7A1824'], ['DAKSHIN', 'NARASIMHA', c.dakshin, c.paschim - .05], ['PASCHIM', 'GARUD', c.paschim, c.uttar - .05], ['UTTAR', 'VARAAH', c.uttar, c.aakaash - .05],
    ['AAKAASH', 'HAYAGREEV', c.aakaash, c.aur4 - .05], ['PURV', 'HANUMAN', c.aur4, c.ek5 - .1], ['EK PHOONK!', null, c.phoonk, 1e9, '#7A1824']].map(([a, b, t0, t1, col]) => ({ g: ribbonTitle(s.hud, a, { sub: b, fill: col || '#4A1E10', size: 62 }), t0, t1 }));
  s.upd = t => { camAt(p, t, [[c.sc[2], 540, 1060, 1.12], [c.panch3, 540, 1000, 1.0], [c.dakshin - .2, 540, 1000, 1.0], [c.nara, 380, 980, 1.6], [c.paschim - .1, 390, 980, 1.6], [c.garud, 710, 980, 1.6], [c.uttar - .1, 700, 980, 1.6],
      [c.varaah, 440, 800, 1.65], [c.aakaash - .1, 450, 800, 1.65], [c.haya, 660, 790, 1.65], [c.aur4, 650, 800, 1.65], [c.hanu4, 540, 950, 1.75], [c.ek5 - .1, 540, 960, 1.7], [c.ek5 + .7, 540, 1160, 1.0], [c.sc[3] + 1, 540, 1160, 1.02]]);
    W(t); const pu = appear(t, c.tab - .05, .6); tf(P.g, 540, 1640, .9 * pu, .9 * pu); vis(P.g, pu > .002);
    P.upd(t, { aR: 16, bR: 60, mood: t > c.phoonk - .1 && t < c.bujhe + .8 ? 'angry' : 'calm' }); P.five(t, { arms: c.panch3, lion: c.nara - .05, eagle: c.garud - .05, boar: c.varaah - .05, horse: c.haya - .05 });
    LP.forEach(({ x, l }, i) => { const u = appear(t, c.ek5 + i * .12); vis(l.g, u > .002); Tf(l.g, `translate(${x} 1800) scale(${f3(u)})`); const off = c.bujhe + i * .08; l.upd(t, 1 - clamp((t - off) / .15), off); });
    wind.forEach((w, i) => { drawAt(w, t, c.phoonk + i * .03, .55); w.setAttribute('opacity', f3(t < c.phoonk ? 0 : 1 - clamp((t - c.bujhe - .3) / .4))); });
    const fu = inv(c.tab - .15, c.tab + .7, t); vis(flash, fu > 0 && fu < 1); flash.setAttribute('opacity', f3(1 - E.outC(fu)));
    TT.forEach(o => titleAt(o.g, t, o.t0, o.t1, 540, 250)); }; }

// D: back at the altar. Ahiravan falls
{ const s = mk(c.sc[3]); const p = s.cam; const A = altarSet(p);
  const ram = feltHuman(p, { ...RAM, bound: false }), lak = feltHuman(p, { ...LAK, bound: false }), ahi = feltHuman(p, { ...AHI, weapon: null }), han = feltHanuman(p, {});
  const sw = sword(p); const red = el('rect', { x: -10, y: -10, width: 1100, height: 1940, fill: '#FF3A2A' }, s.hud);
  const t1 = ribbonTitle(s.hud, 'AHIRAVAN · SAMAPT', { fill: '#4A2A7A', size: 58 });
  s.upd = t => { camAt(p, t, [[c.sc[3], 600, 1080, 1.15], [c.ahi5 + .4, 680, 1200, .92], [c.sc[4] + 1, 680, 1200, .94]]); A.upd(t, .9);
    tf(ram.g, 400, 1500, .45); ram.upd(t, { aL: 10, aR: 26, bR: 70, look: 1, mood: 'calm' }); tf(lak.g, 520, 1505, .43); lak.upd(t, { aL: 10, aR: 10, look: 1, mood: 'calm' });
    const fall = E.inQ(inv(c.ahi5 - .2, c.ahi5 + .35, t)), bounce = t > c.ahi5 + .35 ? 4 * Math.exp(-(t - c.ahi5 - .35) * 6) * Math.sin((t - c.ahi5) * 30) : 0;
    tf(ahi.g, 660, 1600, .56, .56, 84 * fall + bounce); ahi.upd(t, { aR: 40 + 60 * fall, aL: 30 + 50 * fall, bR: 20, mood: 'shock', look: -1 });
    tf(sw, lerp(680, 520, fall), lerp(1240, 1650, fall), .7, .7, lerp(-20, -100, fall));
    tf(han.g, 230, 1620, .6); han.upd(t, { aR: lerp(30, 150, E.outB(inv(c.sc[3], c.sc[3] + .6, t))), bR: lerp(70, 10, E.outB(inv(c.sc[3], c.sc[3] + .6, t))), mood: 'angry', look: 1 });
    const ru = inv(c.ahi5 + .3, c.ahi5 + .9, t); vis(red, ru > 0 && ru < 1); red.setAttribute('opacity', f3(.35 * (1 - ru)));
    titleAt(t1, t, c.ant - .2, 1e9); }; }

// E: end card. Panchmukhi in the golden frame, FOLLOW
{ const s = mk(c.sc[4]); const p = s.cam; const W = warmSet(p);
  felt(p, 'M140 1630 L140 520 L540 300 L940 520 L940 1630 L860 1630 L860 570 L540 400 L220 570 L220 1630Z', '#D9A23A', { inset: 10, stitch: '#FFF1C4', sw: 3.5 });
  for (let i = 0; i < 7; i++) gem(p, 230 + i * 103, 545 - Math.abs(i - 3) * 50, 10, i % 2 ? '#2E9C6A' : '#D7263D');
  const P = feltPanchmukhi(p, {}); const btn = feltButton(s.hud, 'FOLLOW', { fit: 'FOLLOWING' }); const sub = G(s.hud);
  TX(sub, 0, 0, 'JAI PANCHMUKHI HANUMAN', 38, '#FFE7A8').setAttribute('letter-spacing', 3); sub.firstChild.setAttribute('stroke', '#2A0E14'); sub.firstChild.setAttribute('stroke-width', 8); sub.firstChild.setAttribute('paint-order', 'stroke');
  const t1 = ribbonTitle(s.hud, 'PANCHMUKHI HANUMAN', { size: 54 });
  s.upd = t => { camAt(p, t, [[c.sc[4], 540, 1060, 1.1], [c.D, 540, 1000, 1.0]]); W(t); tf(P.g, 540, 1600, .74); P.upd(t, { aR: 16, bR: 60, mood: 'calm' });
    P.five(t, { arms: -9, lion: -9, eagle: -9, boar: -9, horse: -9 });
    titleAt(t1, t, c.l6, c.follow - .05); const bu = titleAt(btn, t, c.follow, 1e9, 540, 260, 1); if (bu) { const pr = t > c.follow + .6 && t < c.follow + .8 ? .9 : 1; tf(btn, 540, 260, pr, pr); btn.label.textContent = t > c.follow + .7 ? 'FOLLOWING' : 'FOLLOW'; }
    titleAt(sub, t, c.jai - .1, 1e9, 540, 380, 1); }; }

// ---------- overlays, captions, frame driver
vignette(); const GR = grain(); const caps = karaoke(c.words, { y: 1330 });
const XF = .5;
window.renderAt = t => { SCN.forEach((s, i) => { const t0 = s.t0, t1 = i + 1 < SCN.length ? SCN[i + 1].t0 + XF : 1e9, on = t >= t0 && t < t1; vis(s.g, on); if (!on) return;
    const u = i > 0 ? clamp((t - t0) / XF) : 1; s.g.setAttribute('opacity', f3(E.ioQ(u))); setBlur(s.g, 1 - u); s.upd(t); });
  GR(t); caps(t, THUMB); };
window.renderAt(0); window.__ready = true;
})();
