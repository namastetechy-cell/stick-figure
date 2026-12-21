// "Jalandhara" felt style, 9:16 (1080x1920), English captions. No vignette; the camera keeps breathing in and out.
// Uses _lib/felt + felt-cast + markandeya-cast (SHIVA, feltFig) + goga-cast + setu-cast (setuFig, waves, shila) + jalandhar-cast.
(async function () {
await Promise.all([['900 40px Poppins', 'Jalandhara'], ['700 40px Poppins', 'A'], ['600 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const BASE = location.pathname.replace(/[^/]*$/, '');
const J = await (await fetch(BASE + 'words.json')).json();
const { buildCues } = await import(BASE + 'cues.mjs');
const c = buildCues(J); window.CUES = c;
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };

// ---------- defs
{ const rg = (id, stops) => { const g = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([of, col, a = 1]) => el('stop', { offset: of, 'stop-color': col, 'stop-opacity': a }, g)); };
  const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  rg('gAura', [['0', '#FFF6D0'], ['.5', '#FFD678', .45], ['1', '#FFBE5A', 0]]);
  rg('gFire', [['0', '#FFE6A0', .95], ['.45', '#F2702A', .6], ['1', '#8A1A0A', 0]]);
  rg('gRed', [['0', '#FF6A3A', .8], ['.5', '#B8202E', .45], ['1', '#5A0A10', 0]]);
  rg('gBlue', [['0', '#FFFFFF', .95], ['.4', '#BFE0FF', .6], ['1', '#6AA0E0', 0]]);
  rg('gShield', [['0', '#FFF4C0', 0], ['.75', '#FFD678', .18], ['.95', '#FFE9A0', .55], ['1', '#FFD678', 0]]);
  lg('skyStorm', [['0', '#140A20'], ['.6', '#3A1A3A'], ['1', '#7A2A2A']]);
  lg('skyNight', [['0', '#0E0A2A'], ['.6', '#2A1E5A'], ['1', '#5A3A6A']]);
  lg('skyHeaven', [['0', '#F6D27A'], ['.6', '#FBE8B8'], ['1', '#FFF6E0']]);
  lg('skyDusk', [['0', '#2A1A4A'], ['.45', '#A84A5A'], ['.75', '#F0905A'], ['1', '#FFD49A']]);
  lg('skyDawn', [['0', '#F2A86A'], ['.5', '#F8D4A0'], ['1', '#FFF0D0']]);
  lg('room', [['0', '#5A2A1E'], ['1', '#8A4A2A']]); }
const appear = (t, t0, d = .45) => t < t0 ? 0 : E.outB(inv(t0, t0 + d, t), 2);
const BG = (p, fill) => el('rect', { x: -1400, y: -1200, width: 4000, height: 4400, fill }, p);
const floor = (p, y, col, st) => felt(p, `M-1400 ${y} Q540 ${y - 40} 2400 ${y} L2400 3200 L-1400 3200Z`, col, { inset: 0, stitch: st });
function sparkles(p, n, seed, col = '#FFF4C0') { const r = rng(seed), P = []; for (let i = 0; i < n; i++) { const g = G(p); felt(g, 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', col, { stitch: false, inset: 2 }); P.push({ g, a: r() * 6.28, d: .5 + r() * .7, ph: r() * 3 }); }
  return (t, cx, cy, R = 200, on = 1) => P.forEach(q => { const k = Math.abs(Math.sin(t * 2.2 + q.ph)); vis(q.g, on > .01); Tf(q.g, `translate(${f3(cx + Math.cos(q.a + t * .3) * R * q.d)} ${f3(cy + Math.sin(q.a + t * .3) * R * q.d)}) scale(${f3(on * (.4 + .8 * k))})`); }); }
function mountains(p, col = '#3A2A4A', snow = '#E8E4F0', y = 1100) { felt(p, `M-600 ${y} L-200 ${y - 520} L80 ${y - 260} L360 ${y - 700} L700 ${y - 300} L980 ${y - 560} L1400 ${y - 120} L1700 ${y} Z`, col, { inset: 0, stitch: shade(col, .3) });
  for (const [x, h] of [[-200, 520], [360, 700], [980, 560]]) felt(p, `M${x - 90} ${y - h + 130} L${x} ${y - h} L${x + 90} ${y - h + 130} L${x + 40} ${y - h + 110} L${x} ${y - h + 140} L${x - 40} ${y - h + 110}Z`, snow, { inset: 3, stitch: false }); }
function clouds(p, y, seed, col = '#FFF6E6') { const r = rng(seed); for (let i = 0; i < 6; i++) { const x = -300 + i * 330 + r() * 80; felt(p, fPolar(a => 120 * (1 + .12 * Math.sin(a * 5 + r() * 6)), 80, 1.6, .55), col, { inset: 8, stitch: '#E8D8B8' }).setAttribute('transform', `translate(${f3(x)} ${f3(y + r() * 40)})`); } }
function pillars(p, y) { for (const x of [-120, 1200]) { feltRect(p, x - 60, y - 900, 120, 900, 12, '#F2DEA8', { inset: 8, stitch: '#C9A85A' }); feltRect(p, x - 90, y - 940, 180, 50, 10, '#E2A93B', { inset: 5, stitch: '#FFF1C4' }); } }
function shield(p) { const g = G(p); el('circle', { r: 330, fill: 'url(#gShield)' }, g); el('circle', { r: 318, fill: 'none', stroke: '#FFE9A0', 'stroke-width': 6, 'stroke-dasharray': '18 12', opacity: .8 }, g); return g; }
function thread(p) { return el('path', { d: '', fill: 'none', stroke: '#FFD84A', 'stroke-width': 7, 'stroke-dasharray': '16 10', 'stroke-linecap': 'round', filter: 'url(#fShS)' }, p); }
const arc = (x1, y1, x2, y2, h = 200) => `M${f3(x1)} ${f3(y1)} Q${f3((x1 + x2) / 2)} ${f3(Math.min(y1, y2) - h)} ${f3(x2)} ${f3(y2)}`;

// ---------- scene framework: g > zoom (always breathing) > cam (keyed moves); hud stays still
const SCN = []; function mk(t0) { const g = G(S), z = G(g), cam = G(z), hud = G(g), s = { g, z, cam, hud, t0, upd: null }; SCN.push(s); return s; }
const cam = camAt;
const JOIN = { aL: -4, bL: -115, aR: -4, bR: -115 }, BLESS = { aL: 22, bL: 112, aR: 14, bR: 20 };
const GROUND = 1420, TY = 250;

// 0: a demon born from Shiva's own anger; defeating him was hard even for Mahadev.
{ const s = mk(c.sc[0]); const p = s.cam; BG(p, 'url(#skyStorm)'); mountains(p, '#2A1A34', '#C8C0D8'); floor(p, GROUND, '#3A2430', '#5A3A4A');
  const fury = el('circle', { r: 560, fill: 'url(#gFire)', opacity: 0 }, p); const EM = embers(p, 40, 3, { col: '#FFB04A', r: 5, w: 1400, x0: -160, h: 1900, y0: 0 });
  const jr = el('circle', { r: 420, fill: 'url(#gRed)', opacity: 0 }, p); const jal = setuFig(p, JALANDHAR); const sh = setuFig(p, SHIVA);
  const t1 = ribbonTitle(s.hud, "Born from Shiva's Anger", { size: 62, fill: '#8A1A0A' }), t2 = ribbonTitle(s.hud, 'Even Mahadev Struggled', { size: 60, fill: '#3A2A6A' });
  s.upd = t => { const f = clamp((t - c.anger + .4) / .6); cam(p, t, [[0, 540, 760, 1.6], [c.anger, 540, 720, 1.8], [c.l1, 540, 980, 1.0], [c.sc[1] + .5, 540, 960, 1.05]]); EM(t);
    fury.setAttribute('opacity', f3(f)); Tf(fury, `translate(540 760) scale(${f3(1 + .06 * Math.sin(t * 8))})`);
    tf(sh.g, 540, GROUND, .78); sh.upd(t, { mood: f > .3 ? 'fury' : 'angry', fury: f, third: f, look: 0, aR: 20, bR: 20, aL: 30, bL: 60 });
    const ju = E.outC(clamp((t - c.l1 + .2) / .8)); vis(jal.g, ju > .01); vis(jr, ju > .01); jal.g.setAttribute('opacity', f3(ju)); jr.setAttribute('opacity', f3(ju));
    tf(jal.g, 880, GROUND + 20, -.62, .62); jal.upd(t, { mood: 'angry', look: 1, aR: 40, bR: 30, aL: 14, bL: 20 }); Tf(jr, 'translate(880 900)');
    if (ju > .01) tf(sh.g, 360, GROUND, .7);
    titleAt(t1, t, .2, c.l1 - .1, 540, TY); titleAt(t2, t, c.l1 - .1, 1e9, 540, TY); }; }

// 1: Shiva Purana: the fire of his third eye fell into the ocean; a child was born. He was named Jalandhara.
{ const s = mk(c.sc[1]); const p = s.cam; BG(p, 'url(#skyNight)'); mountains(p, '#2E2A4A', '#E8E4F0', 900);
  const W = waves(p, 3000, -1000, { h: 1400 }); Tf(W.g, 'translate(0 1150)');
  const sh = setuFig(p, SHIVA); const trail = el('path', { d: arc(330, 470, 760, 1180, 260), fill: 'none', stroke: '#F2702A', 'stroke-width': 26, 'stroke-linecap': 'round', opacity: .85 }, p);
  const ball = G(p); el('circle', { r: 120, fill: 'url(#gFire)' }, ball); feltCirc(ball, 0, 0, 30, '#FFE6A0', { stitch: false }); const glow = el('circle', { r: 420, fill: 'url(#gFire)', opacity: 0 }, p);
  const bub = G(p); el('circle', { r: 230, fill: 'url(#gBlue)' }, bub); const kid = setuFig(bub, JAL_CHILD); const SP = sparkles(p, 12, 11, '#DFF4FF');
  const t1 = ribbonTitle(s.hud, 'Shiva Purana', { size: 64, fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'Fire of the Third Eye', { size: 58, fill: '#8A1A0A' }), t3 = ribbonTitle(s.hud, 'JALANDHARA', { size: 84, fill: '#3A2A6A', sub: 'born from the ocean' });
  const L = trail.getTotalLength(); trail.setAttribute('stroke-dasharray', L);
  s.upd = t => { cam(p, t, [[c.sc[1], 420, 760, 1.35], [c.fell, 560, 900, 1.0], [c.child, 760, 1020, 1.25], [c.named, 760, 980, 1.1], [c.sc[2] + .5, 760, 960, 1.15]]); W.upd(t);
    tf(sh.g, 330, 860, .42); sh.upd(t, { mood: 'calm', third: clamp((t - c.third + .3) / .4), look: 1, aR: 20, bR: 20, aL: 30, bL: 60 });
    const u = E.inQ(clamp((t - c.third) / (c.ocean - c.third + .1))); trail.setAttribute('stroke-dashoffset', f3(L * (1 - u))); vis(trail, u > 0 && t < c.child); const pt = trail.getPointAtLength(L * u);
    vis(ball, u > 0 && u < 1); Tf(ball, `translate(${f3(pt.x)} ${f3(pt.y)}) scale(${f3(1 + .2 * Math.sin(t * 12))})`);
    const g2 = clamp((t - c.ocean) / .5) * (1 - .6 * clamp((t - c.child) / 1)); glow.setAttribute('opacity', f3(g2)); Tf(glow, 'translate(760 1180)');
    const ku = E.outC(clamp((t - c.child + .2) / 1.0)); vis(bub, ku > .01); Tf(bub, `translate(760 ${f3(lerp(1400, 1060, ku) + 10 * Math.sin(t * 2))}) scale(${f3(ku)})`); tf(kid.g, 0, 150, .3); kid.upd(t, { mood: 'happy', look: 0, aL: 30, bL: 40, aR: 30, bR: 40 });
    SP(t, 760, 1060, 260, ku);
    titleAt(t1, t, c.l2, c.fire - .2, 540, TY); titleAt(t2, t, c.fire - .2, c.named - .3, 540, TY); titleAt(t3, t, c.named - .3, 1e9, 540, TY); }; }

// 2: he grew up to defeat the gods and seize heaven itself.
{ const s = mk(c.sc[2]); const p = s.cam; BG(p, 'url(#skyHeaven)'); clouds(p, 1500, 4); pillars(p, 1420);
  const R = rayFan(p, 540, 700, { op: .2, n: 24, len: 1600, col: '#FFFFFF' }); const throne = G(p, { filter: 'url(#fShS)' }); felt(throne, 'M-200 0 L-200 -420 Q0 -520 200 -420 L200 0Z', '#E2A93B', { inset: 9, stitch: '#FFF1C4' }); gem(throne, 0, -420, 18, '#B8202E');
  const ind = setuFig(p, INDRA), dv = setuFig(p, DEVA); const jal = setuFig(p, JALANDHAR); clouds(p, 1640, 9, '#FFFFFF');
  const t1 = ribbonTitle(s.hud, 'He Defeated the Gods', { size: 60, fill: '#3A2A6A' }), t2 = ribbonTitle(s.hud, 'and Seized Heaven', { size: 62, fill: '#8A1A0A' });
  s.upd = t => { cam(p, t, [[c.sc[2], 540, 1000, 1.25], [c.gods, 540, 960, .95], [c.heaven, 540, 900, 1.2], [c.sc[3] + .5, 540, 900, 1.25]]); R(t);
    Tf(throne, 'translate(540 1420)');
    const run = clamp((t - c.gods + .2) / 1.4); [[ind, 760, 0], [dv, 940, .2]].forEach(([f, x, d]) => { const u = E.inQ(clamp(run - d)); tf(f.g, x + 700 * u, GROUND + 40 - Math.abs(Math.sin(t * 9)) * 14 * (u > 0 ? 1 : 0), -.5, .5); f.upd(t, { mood: 'shock', look: -1, aL: 120, bL: 30, aR: 120, bR: 30 }); });
    tf(jal.g, 420, GROUND + 30, .74); const win = t > c.heaven - .3; jal.upd(t, { mood: win ? 'happy' : 'angry', look: 1, aR: win ? 150 : 70, bR: 10, aL: 14, bL: 20 });
    titleAt(t1, t, c.l4, c.seize - .2, 540, TY); titleAt(t2, t, c.seize - .2, 1e9, 540, TY); }; }

// 3: his true strength was his wife Vrinda's devotion; while her vow stood, no one could defeat him.
{ const s = mk(c.sc[3]); const p = s.cam; BG(p, 'url(#room)'); floor(p, 1300, '#6A3A24', '#9A6A4A');
  const tc = tulsiChaura(p); const vr = setuFig(p, VRINDA); const dy = diya(p, 1.4); const th = thread(p);
  const jal = setuFig(p, JALANDHAR); const shd = shield(p); const SP = sparkles(p, 12, 21);
  const t1 = ribbonTitle(s.hud, 'His True Strength', { size: 62, fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'Vrinda', { size: 80, fill: '#B8102E', sub: 'his devoted wife' }), t3 = ribbonTitle(s.hud, 'Her Vow = His Shield', { size: 60, fill: '#A86F16' });
  s.upd = t => { const sv = E.outC(clamp((t - c.vow6 + .2) / .7));
    cam(p, t, [[c.sc[3], 300, 1000, 1.4], [c.devotion, 300, 960, 1.5], [c.l6, 540, 960, 1.0], [c.noone, 760, 900, 1.15], [c.sc[4] + .5, 760, 900, 1.2]]);
    Tf(tc.g, 'translate(120 1300) scale(.7)'); tc.upd(t, 1); tf(vr.g, 330, 1360, .7); vr.upd(t, { ...JOIN, mood: 'pray', look: 0 }); Tf(dy.g, 'translate(470 1300)'); dy.upd(t, 1);
    tf(jal.g, 800, GROUND + 40, .62); jal.upd(t, { mood: 'happy', look: -1, aR: 20, bR: 20, aL: 14, bL: 20 }); vis(jal.g, t > c.l6 - .5 || true);
    shd.setAttribute('opacity', f3(sv)); Tf(shd, `translate(800 1060) scale(${f3(.9 + .1 * sv + .02 * Math.sin(t * 4))})`);
    th.setAttribute('d', arc(470, 1200, 800, 1000, 260)); th.setAttribute('opacity', f3(sv)); th.setAttribute('stroke-dashoffset', f3(-t * 60)); SP(t, 470, 1180, 160, clamp((t - c.devotion) / .5));
    titleAt(t1, t, c.l5, c.vrinda5 - .2, 540, TY); titleAt(t2, t, c.vrinda5 - .2, c.vow6 - .3, 540, TY); titleAt(t3, t, c.vow6 - .3, 1e9, 540, TY); }; }

// 4: even Shiva's blows could not bring him down.
{ const s = mk(c.sc[4]); const p = s.cam; BG(p, 'url(#skyStorm)'); mountains(p, '#2A1A34', '#C8C0D8', 1150); floor(p, GROUND, '#3A2430', '#5A3A4A');
  const sh = setuFig(p, SHIVA); const jal = setuFig(p, JALANDHAR); const shd = shield(p); const flash = el('circle', { r: 160, fill: 'url(#gAura)', opacity: 0 }, p); const SP = sparkles(p, 10, 31, '#FFE9A0');
  const t1 = ribbonTitle(s.hud, "Even Shiva's Blows Failed", { size: 56, fill: '#3A2A6A' });
  s.upd = t => { const hits = [c.blows, c.blows + .45, c.down]; const h = Math.max(...hits.map(x => Math.exp(-Math.abs(t - x) * 8) * (t > x - .15 ? 1 : 0)));
    cam(p, t, [[c.sc[4], 540, 1000, 1.0], [c.blows, 600, 980, 1.25], [c.down, 560, 1000, 1.05], [c.sc[5] + .5, 540, 960, 1.15]]);
    tf(sh.g, 270 + 60 * h, GROUND, .64); sh.upd(t, { mood: 'fury', third: .6, look: 1, aR: 80 + 10 * h, bR: 10 - 30 * h, aL: 30, bL: 60 });
    tf(jal.g, 800, GROUND + 20, -.62, .62); jal.upd(t, { mood: 'angry', look: 1, aR: 70, bR: 20, aL: 14, bL: 20 });
    Tf(shd, `translate(800 1060) scale(${f3(1 + .05 * h)})`); flash.setAttribute('opacity', f3(h)); Tf(flash, `translate(560 1020) scale(${f3(1 + h)})`); SP(t, 580, 1020, 160, h);
    titleAt(t1, t, c.l7 - .1, 1e9, 540, TY); }; }

// 5: then Vishnu took Jalandhara's form, and Vrinda's vow was broken.
{ const s = mk(c.sc[5]); const p = s.cam; BG(p, 'url(#room)'); floor(p, 1300, '#6A3A24', '#9A6A4A');
  const vr = setuFig(p, VRINDA); const dy = diya(p, 1.4); const swirl = el('circle', { r: 360, fill: 'url(#gBlue)', opacity: 0 }, p); const vi = setuFig(p, VISHNU), fake = setuFig(p, JALANDHAR); const th = thread(p); const SP = sparkles(p, 14, 41, '#DFF4FF');
  const t1 = ribbonTitle(s.hud, 'Vishnu Took His Form', { size: 60, fill: '#1E3A7A' }), t2 = ribbonTitle(s.hud, 'The Vow Was Broken', { size: 62, fill: '#8A1A0A' });
  s.upd = t => { const m = clamp((t - c.form + .5) / .6), br = clamp((t - c.broken + .2) / .4);
    cam(p, t, [[c.sc[5], 760, 960, 1.2], [c.form, 760, 920, 1.35], [c.vow8, 420, 1000, 1.05], [c.broken, 360, 1040, 1.3], [c.sc[6] + .5, 360, 1040, 1.35]]);
    tf(vr.g, 280, 1360, .7); vr.upd(t, br > 0 ? { mood: 'shock', look: 1, aL: 60, bL: 60, aR: 60, bR: 60 } : { ...JOIN, mood: 'pray', look: 0 }); Tf(dy.g, 'translate(440 1300)'); dy.upd(t, 1 - br);
    swirl.setAttribute('opacity', f3(Math.sin(Math.PI * m))); Tf(swirl, `translate(780 1000) rotate(${f3(t * 90)})`);
    vis(vi.g, m < 1); vi.g.setAttribute('opacity', f3(1 - m)); tf(vi.g, 780, GROUND - 20, .64); vi.upd(t, { mood: 'calm', look: -1, aR: 20, bR: 20, aL: 14, bL: 20 });
    vis(fake.g, m > 0); fake.g.setAttribute('opacity', f3(m)); const wx = lerp(780, 620, clamp((t - c.form - .3) / 1.2)); tf(fake.g, wx, GROUND - 20, -.62, .62); fake.upd(t, { mood: 'happy', look: -1, aR: 20, bR: 20, aL: 14, bL: 20 });
    th.setAttribute('d', arc(440, 1200, 760, 900, 200)); th.setAttribute('opacity', f3(.9 * (1 - br))); th.setAttribute('stroke-dashoffset', f3(-t * 60)); SP(t, 780, 1000, 300, Math.sin(Math.PI * m));
    titleAt(t1, t, c.l8, c.vow8 - .3, 540, TY); titleAt(t2, t, c.vow8 - .3, 1e9, 540, TY); }; }

// 6: in that moment, Mahadev ended Jalandhara.
{ const s = mk(c.sc[6]); const p = s.cam; BG(p, 'url(#skyStorm)'); mountains(p, '#2A1A34', '#C8C0D8', 1150); floor(p, GROUND, '#3A2430', '#5A3A4A');
  const fury = el('circle', { r: 560, fill: 'url(#gFire)', opacity: 0 }, p); const sh = setuFig(p, SHIVA); const jal = setuFig(p, JALANDHAR); const flash = el('rect', { x: -10, y: -10, width: 1100, height: 1940, fill: '#FFF4D6', opacity: 0 }, s.hud);
  const EM = embers(p, 30, 13, { col: '#FFB04A', r: 5, w: 1400, x0: -160, h: 1900, y0: 0 });
  const t1 = ribbonTitle(s.hud, 'Mahadev Ended Jalandhara', { size: 56, fill: '#8A1A0A' });
  s.upd = t => { const k = clamp((t - c.ended) / .9); cam(p, t, [[c.sc[6], 540, 960, 1.0], [c.mahadev9, 400, 900, 1.3], [c.ended, 600, 1000, 1.1], [c.sc[7] + .5, 600, 1000, 1.25]]); EM(t);
    fury.setAttribute('opacity', f3(clamp((t - c.mahadev9 + .3) / .5))); Tf(fury, `translate(300 900) scale(${f3(1 + .06 * Math.sin(t * 9))})`);
    tf(sh.g, 300, GROUND, .74); sh.upd(t, { mood: 'fury', fury: 1, third: 1, look: 1, aR: t > c.ended - .2 ? 85 : 140, bR: t > c.ended - .2 ? -10 : 30, aL: 30, bL: 60 });
    vis(jal.g, k < 1); jal.g.setAttribute('opacity', f3(1 - k)); Tf(jal.g, `translate(${f3(820 + 60 * k)} ${f3(GROUND + 20)}) rotate(${f3(70 * E.inQ(k))} 0 -100) scale(-.62 .62)`); jal.upd(t, { mood: 'shock', look: 1, aR: 120, bR: 30, aL: 120, bL: 30 });
    flash.setAttribute('opacity', f3(.8 * Math.exp(-Math.max(0, t - c.ended) * 5) * (t > c.ended ? 1 : 0)));
    titleAt(t1, t, c.l9 - .1, 1e9, 540, TY); }; }

// 7: Vrinda learned the truth, cursed Vishnu; her memory lives on in the sacred Tulsi plant.
{ const s = mk(c.sc[7]); const p = s.cam; BG(p, 'url(#skyDawn)'); floor(p, 1360, '#C99A5A', '#E8C08A');
  const vr = setuFig(p, VRINDA); const vi = setuFig(p, VISHNU); const red = el('circle', { r: 420, fill: 'url(#gRed)', opacity: 0 }, p); p.insertBefore(red, vr.g);
  const halo = el('circle', { r: 380, fill: 'url(#gAura)', opacity: 0 }, p); const tc = tulsiChaura(p); const SP = sparkles(p, 14, 51, '#E8FFD0');
  const t1 = ribbonTitle(s.hud, 'Vrinda Learned the Truth', { size: 56, fill: '#3A2A6A' }), t2 = ribbonTitle(s.hud, "Vrinda's Curse", { size: 64, fill: '#8A1A0A' }), t3 = ribbonTitle(s.hud, 'The Sacred Tulsi', { size: 64, fill: '#2E6A3E', sub: 'her memory lives on' });
  s.upd = t => { const cu = clamp((t - c.cursed + .2) / .5), mem = clamp((t - c.memory + .2) / 1.0), tg = E.outB(clamp((t - c.tulsi + .6) / 1.0), 1.4);
    cam(p, t, [[c.sc[7], 520, 1000, 1.2], [c.truth, 560, 980, 1.25], [c.cursed, 540, 1000, 1.05], [c.memory, 400, 1000, 1.0], [c.tulsi, 380, 1080, 1.35], [c.sc[8] + .5, 380, 1080, 1.4]]);
    vis(vr.g, mem < 1); vr.g.setAttribute('opacity', f3(1 - mem)); tf(vr.g, 380, 1400, .72); vr.upd(t, cu > 0 && mem < .3 ? { mood: 'fury', look: 1, aR: 85, bR: 0, aL: 14, bL: 20 } : { mood: 'sad', look: 1, aL: 14, bL: 20, aR: 30, bR: 60 });
    red.setAttribute('opacity', f3(cu * (1 - mem))); Tf(red, 'translate(380 1000)');
    vis(vi.g, mem < 1); vi.g.setAttribute('opacity', f3(1 - mem)); tf(vi.g, 800, GROUND - 40, -.64, .64); vi.upd(t, cu > 0 ? { ...JOIN, mood: 'sad', look: 1, tilt: 8 } : { mood: 'calm', look: 1, aR: 20, bR: 20, aL: 14, bL: 20 });
    halo.setAttribute('opacity', f3(mem)); Tf(halo, 'translate(380 1000)'); Tf(tc.g, `translate(380 1400) scale(${f3(.95 * Math.max(.01, clamp(mem * 1.5)))})`); tc.upd(t, Math.max(.01, tg)); SP(t, 380, 1000, 300, mem);
    titleAt(t1, t, c.l10, c.cursed - .3, 540, TY); titleAt(t2, t, c.cursed - .3, c.memory, 540, TY); titleAt(t3, t, c.memory, 1e9, 540, TY); }; }

// 8: Jalandhara's power was never his own: it rested on someone else's faith.
{ const s = mk(c.sc[8]); const p = s.cam; BG(p, 'url(#skyDusk)'); floor(p, GROUND, '#5A3A4A', '#8A6A7A');
  const jr = el('circle', { r: 380, fill: 'url(#gRed)' }, p); const jal = setuFig(p, JALANDHAR); const vr = setuFig(p, VRINDA); const dy = diya(p, 1.6); const th = thread(p); const halo = el('circle', { r: 260, fill: 'url(#gAura)' }, p); p.insertBefore(halo, vr.g);
  const t1 = ribbonTitle(s.hud, 'Power Never His Own', { size: 60, fill: '#3A2A6A' }), t2 = ribbonTitle(s.hud, "It Rested on Another's Faith", { size: 50, fill: '#A86F16' }), t3 = ribbonTitle(s.hud, 'JALANDHARA', { size: 88, fill: '#5A1420', sub: 'MYTHOCHAPTERS' });
  s.upd = t => { const end = clamp((t - c.vend - .2) / 1.2);
    cam(p, t, [[c.sc[8], 300, 1000, 1.3], [c.never, 540, 980, 1.0], [c.rested, 780, 1020, 1.25], [c.faith, 540, 960, .95], [c.D, 540, 940, 1.05]]);
    Tf(jr, 'translate(300 960)'); tf(jal.g, 300, GROUND + 20, .66); jal.upd(t, { mood: t > c.never ? 'sad' : 'calm', look: 1, aR: 20, bR: 20, aL: 14, bL: 20 });
    tf(vr.g, 790, GROUND + 20, -.66, .66); vr.upd(t, { ...JOIN, mood: 'pray', look: 0 }); Tf(dy.g, `translate(640 ${GROUND - 20})`); dy.upd(t, 1);
    th.setAttribute('d', arc(640, GROUND - 150, 330, 900, 260)); th.setAttribute('stroke-dashoffset', f3(t * 60)); th.setAttribute('opacity', f3(clamp((t - c.l11) / .6)));
    halo.setAttribute('opacity', f3(clamp((t - c.rested) / .6))); Tf(halo, `translate(640 ${GROUND - 140})`);
    titleAt(t1, t, c.l11, c.rested - .3, 540, TY); titleAt(t2, t, c.rested - .3, c.vend + .3, 540, TY); titleAt(t3, t, c.vend + .3, 1e9, 540, TY); }; }

// ---------- overlays (no vignette), captions, frame driver
const GR = grain(); const caps = karaoke(c.words, { y: 1640, size: 62, chars: 24 });
const XF = .4;
window.renderAt = t => { SCN.forEach((s, i) => { const t0 = s.t0, t1 = i + 1 < SCN.length ? SCN[i + 1].t0 + XF : 1e9, on = t >= t0 && t < t1; vis(s.g, on); if (!on) return;
    const u = i > 0 ? clamp((t - t0) / XF) : 1; s.g.setAttribute('opacity', f3(E.ioQ(u))); setBlur(s.g, 1 - u);
    const k = 1.06 + .06 * Math.sin((t - t0) * 2 * Math.PI / 4.5 - Math.PI / 2);   // constant slow zoom in / out on top of the keyed moves
    Tf(s.z, `translate(540 960) scale(${f3(k)}) translate(-540 -960)`); s.upd(t); });
  GR(t); caps(t); };
window.renderAt(0); window.__ready = true;
})();
