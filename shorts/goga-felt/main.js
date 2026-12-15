// "Gogaji: naagon ke rakshak" felt style, 16:9 (1920x1080), Hindi (Devanagari) captions.
// Uses _lib/felt.part.js + felt-cast.part.js + markandeya-cast.part.js (feltFig) + goga-cast.part.js (goFig, props).
(async function () {
await Promise.all([['900 40px Poppins', 'गोगाजी'], ['700 40px Poppins', 'गोगाजी'], ['600 40px Poppins', 'गोगाजी'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const BASE = location.pathname.replace(/[^/]*$/, '');
const J = await (await fetch(BASE + 'words.json')).json();
const { buildCues } = await import(BASE + 'cues.mjs');
const c = buildCues(J); window.CUES = c;
window.DEMO = { width: 1920, height: 1080, fps: 30, duration: c.D };
const PHOTO = BASE + 'assets/gogamedi.jpg';
await new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = PHOTO; });

// ---------- defs
{ const rg = (id, stops, o = {}) => { const g = el('radialGradient', { id, cx: o.cx || .5, cy: o.cy || .5, r: o.r || .6 }, defs); stops.forEach(([of, col, a = 1]) => el('stop', { offset: of, 'stop-color': col, 'stop-opacity': a }, g)); };
  const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  rg('gAura', [['0', '#FFF6D0'], ['.5', '#FFD678', .45], ['1', '#FFBE5A', 0]]);
  rg('gSun', [['0', '#FFF6D0'], ['.3', '#FFD27A', .8], ['1', '#FF9A3A', 0]]);
  rg('gBlue', [['0', '#FFFFFF', .9], ['.4', '#BFE0FF', .5], ['1', '#6AA0E0', 0]]);
  rg('gFire', [['0', '#FFE6A0', .9], ['.45', '#F2702A', .5], ['1', '#8A1A0A', 0]]);
  lg('skyDay', [['0', '#6FB8E8'], ['.6', '#CFE8F0'], ['1', '#FFE9B8']]);
  lg('skyDusk', [['0', '#2A1A4A'], ['.45', '#A84A5A'], ['.75', '#F0905A'], ['1', '#FFD49A']]);
  lg('skyNight', [['0', '#0E0A2A'], ['.6', '#2A1E5A'], ['1', '#5A3A6A']]);
  lg('skyGold', [['0', '#E8762A'], ['.5', '#F6B05A'], ['1', '#FFE6A8']]);
  lg('hall', [['0', '#E8B870'], ['1', '#C98A4A']]); }
const at = (p, x, y, s = 1, r = 0) => G(p, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s} ${Math.abs(s)})` });
const appear = (t, t0, d = .45) => t < t0 ? 0 : E.outB(inv(t0, t0 + d, t), 2);
const fadeIO = (t, t0, t1 = 1e9, d = .3) => t < t0 || t > t1 ? 0 : clamp((t - t0) / d) * (1 - clamp((t - t1 + d) / d));
const tag = (p, str, fill = '#4A1E10', sub) => ribbonTitle(p, str, { size: 40, fill, sub });
function stars(p, n, seed, w = 2600, h = 700) { const r = rng(seed), S2 = []; for (let i = 0; i < n; i++) { const x = r() * w - 340, y = r() * h - 200, s = 2 + r() * 4;
    S2.push([el('path', { d: `M${f3(x)} ${f3(y - s * 2)} L${f3(x + s * .6)} ${f3(y - s * .6)} L${f3(x + s * 2)} ${f3(y)} L${f3(x + s * .6)} ${f3(y + s * .6)} L${f3(x)} ${f3(y + s * 2)} L${f3(x - s * .6)} ${f3(y + s * .6)} L${f3(x - s * 2)} ${f3(y)} L${f3(x - s * .6)} ${f3(y - s * .6)}Z`, fill: '#FFF4D0' }, p), r() * 6]); }
  return t => S2.forEach(([e, ph]) => e.setAttribute('opacity', f3(.45 + .55 * Math.abs(Math.sin(t * 1.4 + ph))))); }
function sparkles(p, n, seed, col = '#FFF4C0') { const r = rng(seed), P = []; for (let i = 0; i < n; i++) { const g = G(p); felt(g, 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', col, { stitch: false, inset: 2 }); P.push({ g, a: r() * 6.28, d: .5 + r() * .7, ph: r() * 3 }); }
  return (t, cx, cy, R = 200, on = 1) => P.forEach(q => { const k = Math.abs(Math.sin(t * 2.2 + q.ph)); vis(q.g, on > .01); Tf(q.g, `translate(${f3(cx + Math.cos(q.a + t * .3) * R * q.d)} ${f3(cy + Math.sin(q.a + t * .3) * R * q.d)}) scale(${f3(on * (.4 + .8 * k))})`); }); }
function qmark(p, col = '#FFD84A') { const g = G(p, { filter: 'url(#fShS)' }); const e = TX(g, 0, 0, '?', 200, col); e.setAttribute('stroke', '#5A1420'); e.setAttribute('stroke-width', 14); e.setAttribute('paint-order', 'stroke'); return g; }
function bubble(p, str, size = 46) { const g = G(p, { filter: 'url(#fShS)' }), w = meas(`900 ${size}px Poppins`, str) + 70;
  felt(g, `M${-w / 2} -60 Q${-w / 2} -100 ${-w / 2 + 40} -100 L${w / 2 - 40} -100 Q${w / 2} -100 ${w / 2} -60 L${w / 2} -20 Q${w / 2} 20 ${w / 2 - 40} 20 L-10 20 L-40 60 L-36 20 L${-w / 2 + 40} 20 Q${-w / 2} 20 ${-w / 2} -20Z`, '#FFF8EA', { inset: 7, stitch: '#E2C08A' });
  const e = TX(g, 0, -40 + size * .35, str, size, '#7A1824'); return g; }
function chip(p, str, col) { const g = G(p, { filter: 'url(#fShS)' }), w = meas('900 46px Poppins', str) + 80; feltRect(g, -w / 2, -42, w, 84, 42, col, { inset: 8, stitch: '#FFF1C4' });
  const e = TX(g, 0, 16, str, 46, '#FFFFFF'); e.setAttribute('stroke', shade(col, -.45)); e.setAttribute('stroke-width', 7); e.setAttribute('paint-order', 'stroke'); return g; }
function cradle(p) { const g = G(p, { filter: 'url(#fShS)' }); felt(g, 'M-120 -40 Q0 70 120 -40 Q100 40 0 50 Q-100 40 -120 -40Z', '#C2561A', { inset: 6, stitch: '#F2B07A' });
  for (const s of [-1, 1]) feltRect(g, s * 120 - 6, -160, 12, 150, 4, '#6A3A1C', { stitch: false }); feltRect(g, -126, -170, 252, 14, 6, '#6A3A1C', { stitch: false });
  felt(g, 'M-90 -40 Q0 -70 90 -40 Q60 10 0 14 Q-60 10 -90 -40Z', '#F6E6C0', { inset: 4, stitch: false }); feltCirc(g, -40, -48, 30, '#E2AE86', { inset: 4, sw: 2 });
  for (const s of [-1, 1]) el('path', { d: `M${-40 + s * 10 - 5} -52 q5 4 10 0`, stroke: FELT.ink, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, g); el('ellipse', { cx: -54, cy: -38, rx: 7, ry: 4, fill: '#FF8A8A', opacity: .6 }, g); return g; }
function arrow(p) { const g = G(p, { filter: 'url(#fShS)' }); felt(g, 'M-90 -20 L40 -20 L40 -50 L100 0 L40 50 L40 20 L-90 20Z', '#F2C230', { inset: 6, stitch: '#FFF1C4' }); return g; }

// ---------- sets (world coords; the camera frames 1920x1080 around (x, y) at zoom z)
const BG = (p, fill) => el('rect', { x: -1200, y: -900, width: 4400, height: 3000, fill }, p);
function khejri(p, x, y, s = 1, seed = 1) { const g = at(p, x, y, s); feltStroke(g, bez([0, 0], [-10, -120], [20, -220], [0, -320], 20), u => 30 - 12 * u, '#7A4A2A', { inset: 4, sw: 2, stitch: '#C99A6A' });
  for (const [dx, dy] of [[-60, -280], [70, -300]]) feltStroke(g, bez([0, -200], [dx * .4, dy + 40], [dx * .8, dy], [dx, dy - 20], 10), () => 12, '#7A4A2A', { stitch: false });
  const r = rng(seed); for (const [dx, dy, rr] of [[-90, -330, 90], [90, -350, 90], [0, -420, 110], [-20, -310, 80]]) felt(g, fPolar(a => rr * (1 + .08 * Math.sin(a * 9 + r() * 6)), 80, 1, .6), shade('#6A9A3A', (r() - .5) * .2), { inset: 8, stitch: '#C8E89A' }).setAttribute('transform', `translate(${dx} ${dy})`); return g; }
function desert(p, sky = 'url(#skyDay)', o = {}) { BG(p, sky); const sun = G(p); el('circle', { r: 300, fill: 'url(#gSun)' }, sun); felt(sun, ellD(0, 0, 90), '#FFE09A', { inset: 9, stitch: '#FFF4D6' }); Tf(sun, `translate(${o.sunX || 1500} ${o.sunY || 260})`);
  const ST = o.night ? stars(p, 50, 7) : null;
  felt(p, 'M-1200 780 Q-400 620 300 720 Q900 600 1500 700 Q2200 620 3200 760 L3200 2100 L-1200 2100Z', o.far || '#E8A85A', { inset: 0, stitch: '#F6C88A' });
  if (o.trees !== false) [[-100, 760, .9, 1], [1780, 740, 1, 2], [2400, 760, .8, 3]].forEach(([x, y, s, k]) => khejri(p, x, y, s, k));
  felt(p, 'M-1200 900 Q0 800 900 870 Q1700 790 3200 880 L3200 2100 L-1200 2100Z', o.mid || '#F2BE6A', { inset: 0, stitch: '#FBD99A' });
  const r = rng(5); for (let i = 0; i < 24; i++) { const x = r() * 3000 - 600, y = 930 + r() * 300; seam(p, `M${f3(x)} ${f3(y)} q60 -14 120 0`, '#D89A4A', { sw: 3, op: .6 }); }
  return t => { if (ST) ST(t); }; }
function palace(p) { BG(p, 'url(#skyDay)'); felt(p, 'M-1200 880 L3200 880 L3200 2100 L-1200 2100Z', '#E8B870', { inset: 0, stitch: false });
  const W = '#E8A85A', st = '#F6D490';
  feltRect(p, -400, 200, 2700, 700, 14, W, { inset: 10, stitch: st });
  for (let x = -350; x < 2300; x += 110) felt(p, `M${x} 200 L${x} 160 Q${x + 30} 130 ${x + 60} 160 L${x + 60} 200Z`, W, { inset: 4, stitch: st });
  for (const x of [200, 760, 1160, 1720]) { feltRect(p, x - 90, 330, 180, 160, 12, '#D08A3A', { inset: 6, stitch: st }); felt(p, `M${x - 70} 490 L${x - 70} 380 Q${x} 330 ${x + 70} 380 L${x + 70} 490Z`, '#6A3A2A', { inset: 4, stitch: false });
    felt(p, `M${x - 110} 330 Q${x} 230 ${x + 110} 330Z`, '#F2C07A', { inset: 5, stitch: st }); gem(p, x, 260, 9, '#D7263D'); }
  for (const x of [-200, 2100]) { feltRect(p, x - 120, 60, 240, 840, 14, '#D08A3A', { inset: 9, stitch: st }); felt(p, `M${x - 140} 60 Q${x} -100 ${x + 140} 60Z`, '#F6D490', { inset: 7, stitch: '#FFF1C4' }); gem(p, x, -60, 12, FELT.gold); }
  felt(p, 'M780 900 L780 600 Q960 440 1140 600 L1140 900Z', '#5A2A1E', { inset: 8, stitch: '#C98A4A' }); for (const x of [-120, 2040]) { const n = nishan(p, '#F2702A', 420); Tf(n.g, `translate(${x} 60)`); n.upd(0); }
  for (let i = 0; i < 14; i++) seam(p, `M${-300 + i * 200} 940 L${-340 + i * 220} 1500`, '#D09A5A', { sw: 3, op: .5 }); }
function nightAshram(p) { BG(p, 'url(#skyNight)'); const ST = stars(p, 60, 3); const moon = G(p); el('circle', { r: 170, fill: 'url(#gWhite)', opacity: .5 }, moon); felt(moon, ellD(0, 0, 66), '#FFF4D6', { inset: 7, stitch: '#FFFFFF' }); Tf(moon, 'translate(1560 220)');
  felt(p, 'M-1200 820 Q-200 520 500 560 Q1100 420 1500 640 Q2200 520 3200 760 L3200 2100 L-1200 2100Z', '#3A2A4A', { inset: 0, stitch: '#5A4A6A' });
  felt(p, 'M-1200 900 Q900 840 3200 900 L3200 2100 L-1200 2100Z', '#5A4232', { inset: 0, stitch: '#7A624A' }); khejri(p, 1700, 920, 1.1, 9);
  const EM = embers(p, 30, 13, { col: '#FFB04A', r: 4, w: 2400, x0: -200, h: 1100, y0: 0 }); return t => { ST(t); EM(t); }; }
function village(p, sky = 'url(#skyGold)') { const D = desert(p, sky, { sunX: 300, sunY: 300, trees: false });
  for (const [x, y, s] of [[-200, 880, 1], [2150, 870, .9]]) { const g = at(p, x, y, s); felt(g, 'M-160 0 L-160 -200 L160 -200 L160 0Z', '#E8D2A8', { inset: 7, stitch: '#C9A878' }); felt(g, 'M-200 -190 Q0 -340 200 -190Z', '#C9A040', { inset: 7, stitch: '#F2DA8A' }); felt(g, 'M-40 0 L-40 -110 Q0 -150 40 -110 L40 0Z', '#6A3A1C', { inset: 3, stitch: false }); }
  khejri(p, 1400, 900, 1.2, 4); return D; }

// ---------- scenes
const cam = (p, t, keys) => camAt(p, t, keys);
const SCN = []; function mk(t0) { const g = G(S), cam = G(g), hud = G(g), s = { g, cam, hud, t0, upd: null }; SCN.push(s); return s; }
const JOIN = { aL: -4, bL: -115, aR: -4, bR: -115 };
const HOLD = { aR: 14, bR: 20, aL: 30, bL: 60 };          // spear upright, shield out
const GROUND = 1000;
const ride = (r, x, s = .9) => r.place(x, GROUND - 280 * s, s);
const walk = (t, t0, t1, x0, x1) => { const u = E.ioQ(inv(t0, t1, t)), mv = t > t0 && t < t1; return { x: lerp(x0, x1, u), bob: mv ? -Math.abs(Math.sin(t * 7)) * 12 : 0, run: mv ? 1 : 0 }; };
const TY = 92;   // titles row

// A: hook. A brave warrior... worshipped today as the god of snakes. Why do people call Rajasthan's Gogaji the protector of snakes?
{ const s = mk(c.sc[0]); const p = s.cam; const D = desert(p, 'url(#skyDusk)', { sunX: 1450, sunY: 520 });
  const halo = el('circle', { r: 420, fill: 'url(#gAura)' }, p); const rd = rider(p, GOGA); const n1 = naag(p), n2 = naag(p); const SP = sparkles(p, 12, 21);
  const t1 = ribbonTitle(s.hud, 'एक वीर योद्धा', { size: 60, fill: '#7A1824' }), t2 = ribbonTitle(s.hud, 'साँपों के देवता?', { size: 64, fill: '#2E4A2E' }), t3 = ribbonTitle(s.hud, 'गोगाजी', { size: 84, fill: '#C2561A', sub: 'नागों के रक्षक क्यों?' });
  s.upd = t => { cam(p, t, [[0, 960, 520, 1.35], [c.saanp0 - .4, 960, 560, 1.2], [c.l1, 960, 560, 1.0], [c.sc[1] + .5, 960, 560, 1.0]]); D(t);
    const w = walk(t, 0, 2.2, 400, 820); ride(rd, w.x); rd.upd(t, w.run, { ...HOLD, mood: 'calm', look: 1 }); Tf(halo, `translate(${f3(w.x + 40)} 420) scale(${f3(1 + .04 * Math.sin(t * 3))})`);
    const nu = E.outB(clamp((t - c.saanp0 + .1) / .6), 1.6); [[n1, 1330, 1], [n2, 1560, .85]].forEach(([n, x, k]) => { vis(n.g, nu > .01); tf(n.g, x, GROUND - 10, .9 * k * nu, .9 * k * Math.max(.01, nu)); n.upd(t); });
    SP(t, w.x + 40, 420, 380, clamp((t - c.l1) / .6));
    titleAt(t1, t, c.l0, c.saanp0 - .3, 960, TY); titleAt(t2, t, c.saanp0 - .3, c.l1 - .1, 960, TY); titleAt(t3, t, c.l1 - .1, 1e9, 960, TY + 10); }; }

// B: born in Dadrewa, Rajasthan, in the Chauhan clan. Father Jewar Singh, mother Bachhal.
{ const s = mk(c.sc[1]); const p = s.cam; palace(p);
  const jw = goFig(p, JEWAR), ba = goFig(p, BACHHAL); const glow = el('circle', { r: 220, fill: 'url(#gAura)' }, p); const cr = cradle(p); const SP = sparkles(p, 10, 31);
  const tJ = tag(s.hud, 'राजा जेवर सिंह', '#7A1420'), tB = tag(s.hud, 'माता बाछल', '#8A2A4A');
  const t1 = ribbonTitle(s.hud, 'लोक परंपरा के अनुसार', { size: 56, fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'दादरेवा, राजस्थान', { size: 60, fill: '#7A4A10', sub: 'चौहान वंश' });
  s.upd = t => { cam(p, t, [[c.sc[1], 960, 520, .95], [c.dadreva, 960, 560, 1.0], [c.jewar, 760, 600, 1.15], [c.bachhal3, 1160, 600, 1.15], [c.sc[2] + .5, 1160, 600, 1.15]]);
    tf(jw.g, 640, GROUND, .56); jw.upd(t, { mood: 'happy', look: 1, aR: 14, bR: 10, aL: 10 }); tf(ba.g, 1280, GROUND, .54); ba.upd(t, { mood: 'happy', look: -1, ...JOIN });
    const cu = appear(t, c.janm - .2, .6); vis(cr, cu > .002); Tf(cr, `translate(960 ${f3(880 + 6 * Math.sin(t * 2))}) rotate(${f3(5 * Math.sin(t * 1.6))}) scale(${f3(cu * 1.1)})`);
    Tf(glow, `translate(960 840) scale(${f3(cu)})`); glow.setAttribute('opacity', f3(cu)); SP(t, 960, 820, 220, cu);
    titleAt(tJ, t, c.jewar, 1e9, 640, 330, 1); titleAt(tB, t, c.bachhal3, 1e9, 1280, 330, 1);
    titleAt(t1, t, c.l2, c.dadreva - .3, 960, TY); titleAt(t2, t, c.dadreva - .3, 1e9, 960, TY); }; }

// C: Mata Bachhal received the blessing of a child from Guru Gorakhnath.
{ const s = mk(c.sc[2]); const p = s.cam; const N = nightAshram(p);
  const fire = el('circle', { r: 360, fill: 'url(#gFire)' }, p); const gk = goFig(p, GORAKH); const dh = dhuni(p); const ba = goFig(p, BACHHAL); const orb = G(p); el('circle', { r: 90, fill: 'url(#gAura)' }, orb); feltCirc(orb, 0, 0, 22, '#FFF6D0', { stitch: false });
  const SP = sparkles(p, 12, 41); const tG = tag(s.hud, 'गुरु गोरखनाथ', '#7A3A10', 'नाथ योगी');
  const t1 = ribbonTitle(s.hud, 'मान्यता है', { size: 60, fill: '#2A1E5A' }), t2 = ribbonTitle(s.hud, 'संतान का आशीर्वाद', { size: 60, fill: '#A86F16' });
  s.upd = t => { cam(p, t, [[c.sc[2], 860, 560, 1.05], [c.ashirvad, 960, 560, 1.0], [c.sc[3] + .5, 960, 560, 1.0]]); N(t); dh.upd(t);
    Tf(dh.g, `translate(1000 ${GROUND})`); Tf(fire, `translate(1000 860) scale(${f3(1 + .05 * Math.sin(t * 7))})`);
    tf(gk.g, 640, GROUND, .58); gk.upd(t, { mood: 'calm', glow: .5, aL: t > c.ashirvad - .4 ? 22 : 10, bL: t > c.ashirvad - .4 ? 112 : 10, aR: 10, bR: 10, look: 1 });
    tf(ba.g, 1380, GROUND, .54); ba.upd(t, { ...JOIN, mood: t > c.ashirvad + .6 ? 'happy' : 'calm', look: -1, tilt: 6 });
    const ou = clamp((t - c.ashirvad) / 1.1), oe = E.ioQ(ou); vis(orb, ou > 0 && ou < 1); Tf(orb, `translate(${f3(lerp(560, 1380, oe))} ${f3(lerp(560, 640, oe) - 140 * Math.sin(Math.PI * oe))}) scale(${f3(1 + .2 * Math.sin(t * 9))})`);
    SP(t, 1380, 620, 240, clamp((t - c.ashirvad - 1) / .5));
    titleAt(tG, t, c.gorakh4 - .2, 1e9, 640, 300, 1);
    titleAt(t1, t, c.l4, c.santan - .2, 960, TY); titleAt(t2, t, c.santan - .2, 1e9, 960, TY); }; }

// D: so Gogaji is also called a disciple of Gorakhnath.
{ const s = mk(c.sc[3]); const p = s.cam; const N = nightAshram(p);
  const fire = el('circle', { r: 300, fill: 'url(#gFire)' }, p); const dh = dhuni(p); const gk = goFig(p, GORAKH), go = goFig(p, GOGA); const SP = sparkles(p, 10, 51);
  const t1 = ribbonTitle(s.hud, 'गुरु और शिष्य', { size: 64, fill: '#7A3A10', sub: 'गोरखनाथ जी · गोगाजी' });
  s.upd = t => { cam(p, t, [[c.sc[3], 960, 560, 1.1], [c.shishya, 960, 600, 1.2], [c.sc[4] + .5, 960, 600, 1.2]]); N(t); dh.upd(t);
    Tf(dh.g, `translate(960 ${GROUND + 10}) scale(.8)`); Tf(fire, 'translate(960 900)');
    tf(gk.g, 700, GROUND, .58); gk.upd(t, { mood: 'happy', glow: .5, aL: 22, bL: 112, aR: 10, bR: 10, look: 1 });
    tf(go.g, 1240, GROUND, .58); go.upd(t, { ...JOIN, mood: 'calm', look: -1, tilt: 8 }); vis(go.arms.R.item, false); vis(go.arms.L.item, false);
    SP(t, 960, 560, 300, clamp((t - c.shishya) / .6)); titleAt(t1, t, c.l5 - .1, 1e9, 960, TY); }; }

// E: remembered as a hero who gave his life to protect his people and his cows.
{ const s = mk(c.sc[4]); const p = s.cam; const D = desert(p, 'url(#skyDay)');
  const cows = [0, 1, 2].map(() => feltCow(p)); const fa = goFig(p, FARMER), vw = goFig(p, VILLAGER_W); const halo = el('circle', { r: 380, fill: 'url(#gAura)' }, p); const rd = rider(p, GOGA);
  const DU = embers(p, 18, 61, { col: '#E8C890', r: 10, w: 600, x0: 300, h: 260, y0: 820 });
  const t1 = ribbonTitle(s.hud, 'वीर गोगाजी', { size: 64, fill: '#C2561A' }), t2 = ribbonTitle(s.hud, 'प्रजा और गायों के रक्षक', { size: 58, fill: '#2E6A3E' });
  s.upd = t => { cam(p, t, [[c.sc[4], 700, 560, 1.1], [c.praja, 960, 560, 1.0], [c.samarpit, 960, 560, 1.0], [c.sc[5] + .5, 1060, 580, 1.08]]); D(t);
    const w = walk(t, c.sc[4], c.veer6 + 1.2, -200, 780); ride(rd, w.x); rd.upd(t, w.run, { ...HOLD, mood: 'calm', look: 1 }); DU(t); Tf(halo, `translate(${f3(w.x + 40)} 420)`); halo.setAttribute('opacity', f3(clamp((t - c.praja) / .6)));
    cows.forEach((cw, i) => { tf(cw.g, 1240 + i * 230, GROUND - 120 + (i % 2) * 30, .75 * (i % 2 ? -1 : 1), .75); });
    tf(fa.g, 1180, GROUND + 20, .5); fa.upd(t, { mood: 'happy', look: -1, ...JOIN }); tf(vw.g, 1760, GROUND + 20, .5); vw.upd(t, { mood: 'happy', look: -1, ...JOIN });
    titleAt(t1, t, c.l6, c.praja - .2, 960, TY); titleAt(t2, t, c.praja - .2, 1e9, 960, TY); }; }

// F: but how did a warrior become a snake god? The answer is hidden in desert life.
{ const s = mk(c.sc[5]); const p = s.cam; const D = desert(p, 'url(#skyDusk)', { sunX: 2300, sunY: 560 });
  const go = goFig(p, GOGA); const n = naag(p); const ar = arrow(p); const q = qmark(p); const heat = G(p, { opacity: .35 }); for (let i = 0; i < 6; i++) seam(heat, `M${1900 + i * 90} 700 q20 -30 0 -60 q-20 -30 0 -60`, '#FFF4D6', { sw: 5 });
  const t1 = ribbonTitle(s.hud, 'योद्धा से नाग देवता?', { size: 62, fill: '#2E4A2E' }), t2 = ribbonTitle(s.hud, 'उत्तर: रेगिस्तान का जीवन', { size: 56, fill: '#7A4A10' });
  s.upd = t => { cam(p, t, [[c.sc[5], 960, 560, 1.05], [c.l8 - .2, 960, 560, 1.05], [c.registan, 1900, 560, 1.0], [c.sc[6] + .5, 2000, 560, 1.0]]); D(t);
    tf(go.g, 600, GROUND, .58); go.upd(t, { ...HOLD, mood: 'calm', look: 1 }); const nu = appear(t, c.naag7 - .2, .5); vis(n.g, nu > .002); tf(n.g, 1340, GROUND - 10, 1.1 * nu, 1.1 * Math.max(.01, nu)); n.upd(t);
    const au = appear(t, c.naag7, .4); vis(ar, au > .002); Tf(ar, `translate(970 640) scale(${f3(au * 1.3)})`);
    const qu = appear(t, c.l7 + 1.8, .4); vis(q, qu > .002); Tf(q, `translate(970 ${f3(470 + 6 * Math.sin(t * 3))}) scale(${f3(qu * .8)})`);
    Tf(heat, `translate(0 ${f3(-((t * 40) % 60))})`);
    titleAt(t1, t, c.l7, c.l8 - .1, 960, TY); titleAt(t2, t, c.l8 - .1, 1e9, 960, TY); }; }

// G: in the fields and sand of Rajasthan, the fear of snakes was always there.
{ const s = mk(c.sc[6]); const p = s.cam; const D = desert(p, 'url(#skyDusk)', { sunX: 300, sunY: 560, mid: '#E8B060' });
  const rows = G(p); for (let i = 0; i < 9; i++) for (let k = 0; k < 18; k++) { const x = -300 + k * 150 + (i % 2) * 70, y = 860 + i * 24; feltStroke(rows, bez([x, y], [x - 4, y - 40], [x + 6, y - 80], [x, y - 120], 8), () => 5, '#7A9A3A', { stitch: false, edge: false }); feltEll(rows, x, y - 128, 8, 20, '#C9A040', { stitch: false }); }
  const fa = goFig(p, FARMER), vw = goFig(p, VILLAGER_W); const n1 = naag(p), n2 = naag(p, { col: '#4A3A2A' });
  const t1 = ribbonTitle(s.hud, 'खेत और रेत', { size: 62, fill: '#7A4A10' }), t2 = ribbonTitle(s.hud, 'साँपों का डर', { size: 66, fill: '#7A1824' });
  s.upd = t => { const sh = t > c.saanp9; cam(p, t, [[c.sc[6], 960, 540, 1.0], [c.saanp9 - .2, 960, 540, 1.0], [c.dar9, 960, 600, 1.15, 0], [c.sc[7] + .5, 960, 600, 1.15]]); D(t);
    const w = walk(t, c.sc[6], c.saanp9 - .3, 400, 760); tf(fa.g, w.x, GROUND + 30 + w.bob, .56); fa.upd(t, sh ? { mood: 'shock', look: 1, aL: 120, bL: 30, aR: 120, bR: 30, tilt: -6 } : { mood: 'calm', look: 1, aR: 30, bR: 20 });
    tf(vw.g, w.x - 260, GROUND + 30 + w.bob, .52); vw.upd(t, sh ? { mood: 'worry', look: 1, ...JOIN } : { mood: 'calm', look: 1 });
    const nu = E.outB(clamp((t - c.saanp9 + .1) / .5), 1.6); [[n1, 1180, 1], [n2, 1420, .8]].forEach(([n, x, k]) => { vis(n.g, nu > .01); tf(n.g, x, GROUND + 20, k * nu, k * Math.max(.01, nu)); n.upd(t); });
    titleAt(t1, t, c.l9, c.saanp9 - .2, 960, TY); titleAt(t2, t, c.saanp9 - .2, 1e9, 960, TY); }; }

// H: people called out for a protector who would save them from this fear.
{ const s = mk(c.sc[7]); const p = s.cam; const D = desert(p, 'url(#skyNight)', { night: true, sunX: 1500, sunY: 200, far: '#7A5A6A', mid: '#9A7262' });
  const people = [FARMER, VILLAGER_W, DEVOTEE_H].map(o => goFig(p, o)); const sky = G(p); const halo = el('circle', { r: 460, fill: 'url(#gBlue)', transform: 'translate(1330 300)' }, sky); const rd = rider(sky, GOGA); const SP = sparkles(p, 14, 71, '#DFF4FF');
  const t1 = ribbonTitle(s.hud, 'लोगों ने पुकारा', { size: 62, fill: '#2A1E5A' }), t2 = ribbonTitle(s.hud, 'एक रक्षक', { size: 70, fill: '#1E3A7A' });
  s.upd = t => { cam(p, t, [[c.sc[7], 960, 640, 1.1], [c.rakshak10, 960, 520, .95], [c.sc[8] + .5, 960, 520, .95]]); D(t);
    people.forEach((f, i) => { tf(f.g, 560 + i * 260, GROUND + 40, .5); f.upd(t, { ...JOIN, mood: t > c.rakshak10 + .4 ? 'happy' : 'pray', look: 1, tilt: -4 }); });
    const su = E.outC(clamp((t - c.rakshak10 + .3) / 1.2)); vis(sky, su > .01); sky.setAttribute('opacity', f3(su)); Tf(sky, `translate(0 ${f3(60 * (1 - su) + 8 * Math.sin(t * 2))})`);
    rd.place(1340, 330, .7); rd.upd(t, .4, { ...HOLD, mood: 'calm', look: -1 });
    SP(t, 1360, 320, 360, su);
    titleAt(t1, t, c.l10, c.rakshak10 - .2, 960, TY); titleAt(t2, t, c.rakshak10 - .2, 1e9, 960, TY); }; }

// I: the belief grew that taking Gogaji's name removes the fear of snakebite.
{ const s = mk(c.sc[8]); const p = s.cam; const D = desert(p, 'url(#skyGold)', { sunX: 1700, sunY: 300 });
  const fa = goFig(p, FARMER); const n = naag(p); const b = bubble(p, 'जय गोगाजी!'); const aura = el('circle', { r: 280, fill: 'url(#gAura)' }, p); fa.g.parentNode.insertBefore(aura, fa.g);
  const t1 = ribbonTitle(s.hud, 'गोगाजी का नाम', { size: 64, fill: '#C2561A' }), t2 = ribbonTitle(s.hud, 'सर्पदंश का भय दूर', { size: 62, fill: '#2E6A3E' });
  s.upd = t => { cam(p, t, [[c.sc[8], 960, 560, 1.05], [c.naam, 900, 600, 1.15], [c.door, 1000, 560, 1.0], [c.sc[9] + .5, 1000, 560, 1.0]]); D(t);
    tf(fa.g, 720, GROUND + 20, .58); fa.upd(t, t > c.naam - .2 ? { ...JOIN, mood: 'happy', look: 1, talk: t < c.sarp } : { mood: 'worry', look: 1, aL: 60, bL: 30, aR: 60, bR: 30 });
    const bu = appear(t, c.naam - .2, .4); vis(b, bu > .002); Tf(b, `translate(900 ${f3(380)}) scale(${f3(bu)})`); Tf(aura, `translate(720 650) scale(${f3(clamp((t - c.naam) / .6))})`);
    const away = E.inQ(clamp((t - c.door + .3) / 1.6)), bow = clamp((t - c.sarp) / .8); tf(n.g, lerp(1220, 2300, away), GROUND + 10, .95, .95 * (1 - .45 * bow)); n.upd(t);
    titleAt(t1, t, c.l11, c.sarp - .2, 960, TY); titleAt(t2, t, c.sarp - .2, 1e9, 960, TY); }; }

// J: his thaan often has a naag figure, and many tie Gogaji's rakhi with faith.
{ const s = mk(c.sc[9]); const p = s.cam; const V = village(p);
  const th = thaan(p); const vw = goFig(p, VILLAGER_W), dv = goFig(p, DEVOTEE_H); const rk = rakhi(p); const glow = el('circle', { r: 200, fill: 'url(#gAura)' }, p); p.insertBefore(glow, rk); const SP = sparkles(p, 10, 81);
  const t1 = ribbonTitle(s.hud, 'गोगाजी का थान', { size: 62, fill: '#7A4A10', sub: 'नाग की आकृति' }), t2 = ribbonTitle(s.hud, 'गोगाजी की राखी', { size: 64, fill: '#A8202E' });
  s.upd = t => { cam(p, t, [[c.sc[9], 960, 560, 1.0], [c.naag12, 960, 620, 1.25], [c.l12 + 3.4, 960, 560, 1.0], [c.rakhi, 1260, 600, 1.15], [c.sc[10] + .5, 1260, 600, 1.15]]); V(t);
    Tf(th.g, `translate(960 ${GROUND}) scale(.9)`); th.n.upd(t);
    tf(vw.g, 600, GROUND + 30, .52); vw.upd(t, { ...JOIN, mood: 'happy', look: 1 }); tf(dv.g, 1520, GROUND + 30, .54); dv.upd(t, { mood: 'happy', look: -1, aL: 30, bL: 80, aR: 10 });
    const ru = appear(t, c.rakhi - .3, .5); vis(rk, ru > .002); vis(glow, ru > .002); Tf(rk, `translate(1250 ${f3(520 + 5 * Math.sin(t * 2))}) scale(${f3(ru * .8)})`); Tf(glow, `translate(1250 540) scale(${f3(ru)})`); SP(t, 1250, 540, 200, ru);
    titleAt(t1, t, c.thaan - .4, c.rakhi - .4, 960, TY); titleAt(t2, t, c.rakhi - .4, 1e9, 960, TY); }; }

// K: his famous dham at Gogamedi (Hanumangarh), with a huge fair on Goga Navami in Bhadrapad. (real photo)
{ const s = mk(c.sc[10]); const p = s.cam; const V = desert(p, 'url(#skyGold)', { sunX: 1800, sunY: 260, trees: false });
  const flags = [['#F2702A', 1200], ['#D7263D', 1500], ['#F2C230', 1800], ['#2E7A4A', 2050]].map(([col, x], i) => { const n = nishan(p, col, 480 + (i % 2) * 80); return [n, x]; });
  const crowd = [FARMER, VILLAGER_W, DEVOTEE_H, VILLAGER_W, FARMER].map(o => goFig(p, o));
  const ph = photoFrame(s.hud, PHOTO, 450);
  const t1 = ribbonTitle(s.hud, 'गोगामेड़ी धाम', { size: 60, fill: '#7A1824', sub: 'हनुमानगढ़, राजस्थान' }), t2 = ribbonTitle(s.hud, 'गोगा नवमी मेला', { size: 62, fill: '#C2561A', sub: 'भाद्रपद' });
  s.upd = t => { cam(p, t, [[c.sc[10], 1500, 560, 1.0], [c.sc[11] + .5, 1600, 560, 1.0]]); V(t);
    flags.forEach(([n, x]) => { Tf(n.g, `translate(${x} ${GROUND})`); n.upd(t); });
    const dance = t > c.mela - .3; crowd.forEach((f, i) => { tf(f.g, 1300 + i * 180, GROUND + 40 - (dance ? Math.abs(Math.sin(t * 6 + i)) * 16 : 0), .46); f.upd(t, dance ? { mood: 'happy', look: 0, aL: 150 + 15 * Math.sin(t * 6 + i), bL: 20, aR: 150 + 15 * Math.sin(t * 6 + i + 1), bR: 20 } : { ...JOIN, mood: 'happy', look: -1 }); });
    const pu = E.outC(clamp((t - c.sc[10] - .2) / .7)); Tf(ph, `translate(${f3(lerp(-300, 470, pu))} ${f3(520)}) rotate(${f3(-3 + 1 * Math.sin(t))}) scale(${f3(.92 + .04 * clamp((t - c.sc[10]) / 7))})`);
    titleAt(t1, t, c.gogamedi - .4, c.bhadrapad - .3, 1280, TY); titleAt(t2, t, c.bhadrapad - .3, 1e9, 1280, TY); }; }

// L: not just Rajasthan: Punjab, Haryana, Himachal and Uttar Pradesh too.
{ const s = mk(c.sc[11]); const p = s.cam; const D = desert(p, 'url(#skyDay)');
  const halo = el('circle', { r: 420, fill: 'url(#gAura)' }, p); const rd = rider(p, GOGA); const SP = sparkles(p, 12, 91);
  const CH = [['राजस्थान', '#C2561A', 'rj14', 420, 330], ['पंजाब', '#2E7A4A', 'punjab', 1500, 260], ['हरियाणा', '#1E5A8A', 'haryana', 1560, 470], ['हिमाचल', '#5A3A8A', 'himachal', 380, 560], ['उत्तर प्रदेश', '#A8202E', 'up', 1520, 680]].map(([str, col, k, x, y]) => [chip(p, str, col), c[k], x, y]);
  const t1 = ribbonTitle(s.hud, 'दूर-दूर तक पूजा', { size: 62, fill: '#7A1824' });
  s.upd = t => { cam(p, t, [[c.sc[11], 960, 560, 1.15], [c.punjab, 960, 540, 1.0], [c.sc[12] + .5, 960, 540, 1.0]]); D(t);
    ride(rd, 840); rd.upd(t, 0, { ...HOLD, mood: 'happy', look: 0 }); Tf(halo, `translate(880 430) scale(${f3(1 + .04 * Math.sin(t * 3))})`); SP(t, 880, 430, 360, 1);
    CH.forEach(([g, t0, x, y], i) => { const u = appear(t, t0 - .1, .4); vis(g, u > .002); Tf(g, `translate(${x} ${f3(y + 6 * Math.sin(t * 2 + i))}) scale(${f3(u)})`); });
    titleAt(t1, t, c.l14 - .1, 1e9, 960, TY); }; }

// M: folk gods are those who become people's support in fear, and unite everyone.
{ const s = mk(c.sc[12]); const p = s.cam; const D = desert(p, 'url(#skyGold)', { sunX: 960, sunY: 560 });
  const R = rayFan(p, 960, 560, { op: .22, n: 26, len: 1600, col: '#FFF0C0' }); const halo = el('circle', { r: 460, fill: 'url(#gAura)' }, p);
  const cows = [0, 1].map(() => feltCow(p)); const people = [FARMER, VILLAGER_W, DEVOTEE_H, BACHHAL].map(o => goFig(p, o)); const rd = rider(p, GOGA); const SP = sparkles(p, 16, 101);
  const t1 = ribbonTitle(s.hud, 'लोक देवता', { size: 70, fill: '#C2561A' }), t2 = ribbonTitle(s.hud, 'डर में सहारा, सबको जोड़ें', { size: 56, fill: '#2E6A3E' }), t3 = ribbonTitle(s.hud, 'गोगाजी', { size: 92, fill: '#C2561A', sub: 'MYTHOCHAPTERS' });
  s.upd = t => { cam(p, t, [[c.sc[12], 960, 560, 1.15], [c.sahara, 960, 540, 1.0], [c.D, 960, 520, .92]]); D(t); R(t);
    ride(rd, 900); rd.upd(t, 0, { ...HOLD, mood: 'happy', look: 0 }); Tf(halo, `translate(940 430) scale(${f3(1 + .05 * Math.sin(t * 2))})`); SP(t, 940, 430, 420, 1);
    cows.forEach((cw, i) => tf(cw.g, [300, 1620][i], GROUND - 110, .7 * (i ? -1 : 1), .7));
    people.forEach((f, i) => { tf(f.g, [520, 680, 1240, 1400][i], GROUND + 40, .46); f.upd(t, { ...JOIN, mood: 'happy', look: i < 2 ? 1 : -1 }); });
    titleAt(t1, t, c.l15 - .1, c.sahara - .5, 960, TY); titleAt(t2, t, c.sahara - .5, c.vend + .3, 960, TY); titleAt(t3, t, c.vend + .3, 1e9, 960, TY + 20); }; }

// ---------- overlays, captions, frame driver
vignette(); const GR = grain(); const caps = karaoke(c.words, { y: 1000, size: 54, chars: 36, max: 7 });
const XF = .45;
window.renderAt = t => { SCN.forEach((s, i) => { const t0 = s.t0, t1 = i + 1 < SCN.length ? SCN[i + 1].t0 + XF : 1e9, on = t >= t0 && t < t1; vis(s.g, on); if (!on) return;
    const u = i > 0 ? clamp((t - t0) / XF) : 1; s.g.setAttribute('opacity', f3(E.ioQ(u))); setBlur(s.g, 1 - u); s.upd(t); });
  GR(t); caps(t); };
window.renderAt(0); window.__ready = true;
})();
