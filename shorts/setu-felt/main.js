// "Nal aur Neel: Ram Setu" felt style, 16:9 (1920x1080), Hindi (Devanagari) captions.
// Uses _lib/felt.part.js + felt-cast + markandeya-cast (feltFig) + goga-cast (goFig) + setu-cast (setuFig, props).
(async function () {
await Promise.all([['900 40px Poppins', 'राम सेतु'], ['700 40px Poppins', 'राम'], ['600 40px Poppins', 'राम'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const BASE = location.pathname.replace(/[^/]*$/, '');
const J = await (await fetch(BASE + 'words.json')).json();
const { buildCues } = await import(BASE + 'cues.mjs');
const c = buildCues(J); window.CUES = c;
window.DEMO = { width: 1920, height: 1080, fps: 30, duration: c.D };

// ---------- defs
{ const rg = (id, stops) => { const g = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([of, col, a = 1]) => el('stop', { offset: of, 'stop-color': col, 'stop-opacity': a }, g)); };
  const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  rg('gAura', [['0', '#FFF6D0'], ['.5', '#FFD678', .45], ['1', '#FFBE5A', 0]]);
  rg('gSun', [['0', '#FFF6D0'], ['.3', '#FFD27A', .8], ['1', '#FF9A3A', 0]]);
  rg('gSea', [['0', '#FFFFFF', .9], ['.4', '#BFF0FF', .55], ['1', '#4AB0E0', 0]]);
  rg('gFire', [['0', '#FFE6A0', .95], ['.45', '#F2702A', .6], ['1', '#8A1A0A', 0]]);
  lg('skyDusk', [['0', '#2A1A4A'], ['.45', '#A84A5A'], ['.75', '#F0905A'], ['1', '#FFD49A']]);
  lg('skyDay', [['0', '#5FA8E0'], ['.6', '#BFE2F0'], ['1', '#FFE9B8']]);
  lg('skyGold', [['0', '#E8762A'], ['.5', '#F6B05A'], ['1', '#FFE6A8']]);
  lg('skyStorm', [['0', '#1A1428'], ['.6', '#4A2A3A'], ['1', '#8A3A2A']]);
  lg('skyNight', [['0', '#0E0A2A'], ['.6', '#2A1E5A'], ['1', '#5A3A6A']]);
  lg('forest', [['0', '#8AC89A'], ['1', '#E8F2C8']]);
  lg('paper', [['0', '#F6E6C4'], ['1', '#E8C894']]); }
const appear = (t, t0, d = .45) => t < t0 ? 0 : E.outB(inv(t0, t0 + d, t), 2);
const BG = (p, fill) => el('rect', { x: -1400, y: -1000, width: 5000, height: 3200, fill }, p);
function sparkles(p, n, seed, col = '#FFF4C0') { const r = rng(seed), P = []; for (let i = 0; i < n; i++) { const g = G(p); felt(g, 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', col, { stitch: false, inset: 2 }); P.push({ g, a: r() * 6.28, d: .5 + r() * .7, ph: r() * 3 }); }
  return (t, cx, cy, R = 200, on = 1) => P.forEach(q => { const k = Math.abs(Math.sin(t * 2.2 + q.ph)); vis(q.g, on > .01); Tf(q.g, `translate(${f3(cx + Math.cos(q.a + t * .3) * R * q.d)} ${f3(cy + Math.sin(q.a + t * .3) * R * q.d)}) scale(${f3(on * (.4 + .8 * k))})`); }); }
function qmark(p, col = '#FFD84A') { const g = G(p, { filter: 'url(#fShS)' }); const e = TX(g, 0, 0, '?', 200, col); e.setAttribute('stroke', '#5A1420'); e.setAttribute('stroke-width', 14); e.setAttribute('paint-order', 'stroke'); return g; }
function bubble(p, str, size = 44) { const g = G(p, { filter: 'url(#fShS)' }), w = meas(`900 ${size}px Poppins`, str) + 70;
  felt(g, `M${-w / 2} -60 Q${-w / 2} -100 ${-w / 2 + 40} -100 L${w / 2 - 40} -100 Q${w / 2} -100 ${w / 2} -60 L${w / 2} -20 Q${w / 2} 20 ${w / 2 - 40} 20 L-10 20 L-40 60 L-36 20 L${-w / 2 + 40} 20 Q${-w / 2} 20 ${-w / 2} -20Z`, '#FFF8EA', { inset: 7, stitch: '#E2C08A' });
  TX(g, 0, -40 + size * .35, str, size, '#7A1824'); return g; }
function chip(p, str, col, size = 46) { const g = G(p, { filter: 'url(#fShS)' }), w = meas(`900 ${size}px Poppins`, str) + 80; feltRect(g, -w / 2, -size * .92, w, size * 1.84, size * .92, col, { inset: 8, stitch: '#FFF1C4' });
  const e = TX(g, 0, size * .35, str, size, '#FFFFFF'); e.setAttribute('stroke', shade(col, -.45)); e.setAttribute('stroke-width', 7); e.setAttribute('paint-order', 'stroke'); return g; }
function tree(p) { const g = G(p, { filter: 'url(#fShS)' }); feltRect(g, -14, -20, 28, 240, 8, '#7A4A2A', { inset: 3, sw: 1.8, stitch: '#C99A6A' });
  for (const [x, y, r] of [[-60, -60, 70], [60, -70, 70], [0, -130, 84]]) felt(g, ellD(x, y, r, r * .85), '#4E8A3A', { inset: 7, stitch: '#C8E89A' }); return g; }
function sun(p, x, y, col = '#FFE09A') { const g = G(p); el('circle', { r: 300, fill: 'url(#gSun)' }, g); felt(g, ellD(0, 0, 90), col, { inset: 9, stitch: '#FFF4D6' }); Tf(g, `translate(${x} ${y})`); return g; }
// sea set: sky, sun, the sea (felt waves) and an optional shore on the left. returns upd(t)
const SEA = 740;
function seaSet(p, sky = 'url(#skyDusk)', o = {}) { BG(p, sky); const sn = o.sun !== false ? sun(p, o.sunX ?? 1500, o.sunY ?? 520, o.sunCol) : null;
  const far = felt(p, `M-1400 ${SEA - 20} L3600 ${SEA - 20} L3600 ${SEA + 40} L-1400 ${SEA + 40}Z`, '#14466E', { inset: 0, stitch: false });
  const W = waves(p, 5000, -1400, { h: 800, cols: o.cols }); Tf(W.g, `translate(0 ${SEA})`);
  if (o.shore) felt(p, `M-1400 ${SEA + 60} Q${o.shore - 400} ${SEA + 10} ${o.shore} ${SEA + 120} Q${o.shore + 160} ${SEA + 300} ${o.shore + 120} 2200 L-1400 2200Z`, '#E8C88A', { inset: 0, stitch: '#F6E0B0' });
  return t => W.upd(t); }
const bob = (t, ph = 0, a = 8) => a * Math.sin(t * 1.6 + ph);

// ---------- scene framework
const SCN = []; function mk(t0) { const g = G(S), cam = G(g), hud = G(g), s = { g, cam, hud, t0, upd: null }; SCN.push(s); return s; }
const cam = camAt;
const JOIN = { aL: -4, bL: -115, aR: -4, bR: -115 }, BLESS = { aL: 22, bL: 112, aR: 14, bR: 20 }, CARRY = { aL: 160, bL: 20, aR: 160, bR: 20 };
const GROUND = 1000, TY = 92;
const walk = (t, t0, t1, x0, x1) => { const u = E.ioQ(inv(t0, t1, t)), mv = t > t0 && t < t1; return { x: lerp(x0, x1, u), bob: mv ? -Math.abs(Math.sin(t * 7)) * 12 : 0 }; };
const NAL_C = { ...NAL, build: 'child', weapon: null, weaponB: null, seed: 61 }, NEEL_C = { ...NEEL, build: 'child', armor: null, weapon: null, seed: 62 };

// 0: Ram Setu stones float... but who held them on the water? The real story of Nal and Neel.
{ const s = mk(c.sc[0]); const p = s.cam; const SE = seaSet(p, 'url(#skyDusk)', { sunX: 960, sunY: 560 });
  const ST = Array.from({ length: 9 }, (_, i) => shila(p, { w: 110, seed: 3 + i, text: i % 2 ? 'राम' : 'राम' })); const SP = sparkles(p, 12, 7);
  const q = qmark(p); const nal = setuFig(p, NAL), neel = setuFig(p, NEEL); const halo = el('circle', { r: 520, fill: 'url(#gAura)', opacity: 0 }, p); p.insertBefore(halo, nal.g);
  const t1 = ribbonTitle(s.hud, 'राम सेतु', { size: 72, fill: '#7A1824' }), t2 = ribbonTitle(s.hud, 'पानी पर किसने टिकाया?', { size: 58, fill: '#1E3A6A' }), t3 = ribbonTitle(s.hud, 'नल और नील', { size: 80, fill: '#C2561A', sub: 'असली कहानी' });
  s.upd = t => { cam(p, t, [[0, 960, 620, 1.25], [c.kisne, 960, 600, 1.05], [c.nal1, 960, 560, 1.0], [c.sc[1] + .5, 960, 560, 1.0]]); SE(t);
    ST.forEach((g, i) => { const u = appear(t, .2 + i * .35, .5); vis(g, u > .002); Tf(g, `translate(${-200 + i * 290} ${f3(SEA + 10 + bob(t, i))}) rotate(${f3(3 * Math.sin(t + i))}) scale(${f3(u)})`); });
    const qu = appear(t, c.kisne - .1, .4) * (1 - clamp((t - c.nal1) / .3)); vis(q, qu > .002); Tf(q, `translate(960 ${f3(420 + 6 * Math.sin(t * 3))}) scale(${f3(qu * .9)})`);
    const nu = appear(t, c.nal1 - .1, .6); vis(nal.g, nu > .002); vis(neel.g, nu > .002); halo.setAttribute('opacity', f3(nu));
    tf(nal.g, 760, SEA + 20 + bob(t, 2), .52 * nu); nal.upd(t, { mood: 'happy', look: 1, aL: 20, bL: 40, aR: 20, bR: 30 }); tf(neel.g, 1170, SEA + 20 + bob(t, 4), .5 * nu); neel.upd(t, { mood: 'calm', look: -1, aL: 14, bL: 20, aR: 14, bR: 20 });
    Tf(halo, 'translate(960 450)'); SP(t, 960, 450, 420, nu);
    titleAt(t1, t, .3, c.kisne - .3, 960, TY); titleAt(t2, t, c.kisne - .3, c.nal1 - .2, 960, TY); titleAt(t3, t, c.nal1 - .2, 1e9, 960, TY + 10); }; }

// 1: Ram asked the sea for a path for three days. No answer: he raised his bow.
{ const s = mk(c.sc[1]); const p = s.cam; const SE = seaSet(p, 'url(#skyDay)', { shore: 700, sunX: 1500, sunY: 300 });
  const storm = el('rect', { x: -1400, y: -1000, width: 5000, height: 3200, fill: 'url(#skyStorm)', opacity: 0 }, p); p.insertBefore(storm, p.childNodes[2]);
  const rama = setuFig(p, RAMA); const ar = arrowV(G(p)); const ag = ar.parentNode; const glow = el('circle', { r: 260, fill: 'url(#gFire)', opacity: 0 }, p); p.insertBefore(glow, rama.g);
  const DAYS = ['दिन १', 'दिन २', 'दिन ३'].map(str => chip(s.hud, str, '#2E5A8A', 40)); const red = el('rect', { x: -10, y: -10, width: 1940, height: 1100, fill: '#8A1A0A', opacity: 0 }, s.hud);
  const t1 = ribbonTitle(s.hud, 'युद्ध कांड', { size: 60, fill: '#4A1E10', sub: 'वाल्मीकि रामायण' }), t2 = ribbonTitle(s.hud, 'तीन दिन की प्रार्थना', { size: 60, fill: '#1E3A6A' }), t3 = ribbonTitle(s.hud, 'उत्तर नहीं मिला', { size: 62, fill: '#7A1824' }), t4 = ribbonTitle(s.hud, 'श्रीराम ने धनुष उठाया', { size: 60, fill: '#8A1A0A' });
  s.upd = t => { const ang = t > c.l3 - .2, up = clamp((t - c.dhanush + .3) / .6);
    cam(p, t, [[c.sc[1], 700, 560, 1.0], [c.teen, 760, 580, 1.08], [c.l3, 700, 600, 1.12], [c.dhanush, 760, 560, 1.22, -1], [c.uthaya + .6, 820, 560, 1.12, 1], [c.sc[2] + .5, 820, 560, 1.12]]); SE(t * (ang ? 2.2 : 1));
    storm.setAttribute('opacity', f3(clamp((t - c.l3 + .2) / 1.2) * .85)); glow.setAttribute('opacity', f3(up)); Tf(glow, `translate(560 560) scale(${f3(1 + .06 * Math.sin(t * 9))})`);
    tf(rama.g, 560, GROUND + 10, .64); rama.upd(t, ang ? { mood: 'angry', look: 1, aR: lerp(20, 80, up), bR: lerp(20, 10, up), aL: lerp(10, 70, up), bL: lerp(10, 60, up) } : { ...JOIN, mood: 'pray', look: 1 });
    vis(rama.arms.R.item, ang); vis(ag, up > .5); Tf(ag, `translate(${f3(760 + 30 * up)} ${f3(520)}) rotate(90) scale(.8)`);
    DAYS.forEach((g, i) => { const t0 = [c.teen, c.din2, c.raasta2][i]; const u = appear(t, t0, .4) * (1 - clamp((t - c.l3) / .3)); vis(g, u > .002); Tf(g, `translate(${1260 + i * 210} 300) scale(${f3(u)})`); });
    red.setAttribute('opacity', f3(.18 * clamp((t - c.uthaya) / .3) * (1 - clamp((t - c.uthaya - .6) / .8))));
    titleAt(t1, t, c.l2, c.teen - .2, 960, TY); titleAt(t2, t, c.teen - .2, c.l3 - .2, 960, TY); titleAt(t3, t, c.l3 - .2, c.dhanush - .3, 960, TY); titleAt(t4, t, c.dhanush - .3, 1e9, 960, TY); }; }

// 2: then the sea god himself appeared and spoke.
{ const s = mk(c.sc[2]); const p = s.cam; const SE = seaSet(p, 'url(#skyDusk)', { shore: 640, sunX: 1700, sunY: 400 });
  const rama = setuFig(p, RAMA); const aura = el('circle', { r: 480, fill: 'url(#gSea)' }, p); const sm = setuFig(p, SAMUDRA);
  const front = waves(p, 1400, 900, { h: 500, cols: ['#2E7AAE', '#4A9ACC'] }); const SP = sparkles(p, 14, 21, '#DFF8FF');
  const t1 = ribbonTitle(s.hud, 'समुद्र देव प्रकट हुए', { size: 62, fill: '#1E5C8A' });
  s.upd = t => { cam(p, t, [[c.sc[2], 1000, 560, 1.0], [c.prakat, 1100, 540, 1.0], [c.sc[3] + .5, 1060, 560, 1.06]]); SE(t); front.upd(t + 1); Tf(front.g, `translate(0 ${SEA + 140})`);
    tf(rama.g, 420, GROUND + 10, .6); rama.upd(t, { mood: t > c.bole ? 'calm' : 'shock', look: 1, aR: 30, bR: 20, aL: 10, bL: 10 });
    const ru = E.outC(clamp((t - c.prakat + .4) / 1.4)); tf(sm.g, 1250, lerp(SEA + 900, SEA + 360, ru) + bob(t, 1, 6), .62); sm.upd(t, { ...JOIN, mood: 'calm', look: -1, talk: t > c.bole - .1 });
    aura.setAttribute('opacity', f3(ru)); Tf(aura, `translate(1250 ${f3(lerp(SEA + 400, SEA - 80, ru))})`); SP(t, 1250, SEA - 120, 380, ru);
    titleAt(t1, t, c.prakat - .3, 1e9, 960, TY); }; }

// 3: "Prabhu, Nal is in your army, son of the divine architect Vishwakarma. He will build the setu, and I will hold it."
{ const s = mk(c.sc[3]); const p = s.cam; BG(p, 'url(#paper)'); const R = rayFan(p, 820, 460, { op: .25, n: 24, len: 1500, col: '#FFE6B0' });
  felt(p, 'M-1400 900 Q900 840 3200 900 L3200 2100 L-1400 2100Z', '#C99A5A', { inset: 0, stitch: '#E8C08A' });
  const vk = setuFig(p, VISHWAKARMA); const halo = el('circle', { r: 460, fill: 'url(#gAura)' }, p); const nal = setuFig(p, NAL); const SP = sparkles(p, 12, 31);
  const sm = setuFig(p, SAMUDRA); const sw = waves(p, 900, 1180, { h: 400 }); const st = shila(p, { w: 130, seed: 5 });
  const tN = ribbonTitle(s.hud, 'नल', { size: 56, fill: '#7A4A10', sub: 'विश्वकर्मा के पुत्र' }), tV = ribbonTitle(s.hud, 'देवशिल्पी विश्वकर्मा', { size: 44, fill: '#5A1420' });
  const t1 = ribbonTitle(s.hud, 'प्रभु, आपकी सेना में नल हैं', { size: 54, fill: '#1E5C8A' }), t2 = ribbonTitle(s.hud, 'पिता जैसे ही कुशल', { size: 58, fill: '#7A4A10' }), t3 = ribbonTitle(s.hud, 'मैं सेतु को थामे रखूँगा', { size: 56, fill: '#1E5C8A', sub: 'समुद्र देव' });
  s.upd = t => { const end = t > c.setu6 - .3; cam(p, t, [[c.sc[3], 820, 560, 1.12], [c.vishwa, 820, 520, 1.0], [c.setu6 - .3, 820, 520, 1.0], [c.thaame - .2, 1100, 540, 1.0], [c.sc[4] + .5, 1150, 540, 1.04]]); R(t);
    const vu = E.outC(clamp((t - c.vishwa + .3) / .9)); vk.g.setAttribute('opacity', f3(.85 * vu)); vis(vk.g, vu > .01); tf(vk.g, 600, GROUND - 40 - 30 * vu, .62); vk.upd(t, { mood: 'happy', ...BLESS, look: 1 });
    Tf(halo, 'translate(820 480)'); tf(nal.g, 900, GROUND, .64); const hit = Math.max(0, Math.sin(t * 8)) * (t > c.kushal - .2 && t < c.kushal + 1.6 ? 1 : 0);
    nal.upd(t, { mood: 'happy', look: -1, aL: 20, bL: 40, aR: 40 + 40 * hit, bR: 20, talk: false }); SP(t, 900, 400, 320, clamp((t - c.kushal) / .5));
    const su = E.outC(clamp((t - c.thaame + .8) / .8)); vis(sm.g, su > .01); tf(sm.g, 1500, lerp(GROUND + 500, GROUND + 110, su), .5); sm.upd(t, { mood: 'happy', look: -1, aL: 150, bL: 20, aR: 150, bR: 20, talk: true });
    sw.upd(t); Tf(sw.g, 'translate(0 960)'); vis(sw.g, su > .01); vis(st, su > .01); Tf(st, `translate(1500 ${f3(lerp(1500, 470, su))}) scale(.9)`);
    titleAt(tV, t, c.vishwa - .2, c.setu6 - .3, 600, 250, 1); titleAt(tN, t, c.nal5 - .2, c.setu6 - .3, 900, 300, 1);
    titleAt(t1, t, c.l5 - .1, c.kushal - .3, 960, TY); titleAt(t2, t, c.kushal - .3, c.thaame - .4, 960, TY); titleAt(t3, t, c.thaame - .4, 1e9, 960, TY); }; }

// 4: the vanar army brought trees, rocks and stones; Nal joined them into the setu. Valmiki: done in only five days.
{ const s = mk(c.sc[4]); const p = s.cam; const SE = seaSet(p, 'url(#skyDay)', { shore: 200, sunX: 1800, sunY: 260 });
  const bridge = Array.from({ length: 22 }, (_, i) => shila(p, { w: 96, seed: 20 + i, text: false }));
  const vanars = [[VANAR_A, 'tree'], [VANAR_B, 'rock'], [VANAR_C, 'stone']].map(([o, kind], i) => { const f = setuFig(p, o), item = kind === 'tree' ? tree(p) : shila(p, { w: kind === 'rock' ? 110 : 90, seed: 40 + i, text: false }); return { f, item, kind, i }; });
  const nal = setuFig(p, NAL); const DAYS = [1, 2, 3, 4, 5].map(n => chip(s.hud, 'दिन ' + '०१२३४५'[n], '#C2561A', 38));
  const t1 = ribbonTitle(s.hud, 'वानर सेना', { size: 64, fill: '#2E6A3E', sub: 'पेड़ · चट्टानें · शिलाएँ' }), t2 = ribbonTitle(s.hud, 'नल ने सेतु बनाया', { size: 62, fill: '#7A4A10' }), t3 = ribbonTitle(s.hud, 'सिर्फ़ पाँच दिनों में!', { size: 66, fill: '#C2561A', sub: 'वाल्मीकि रामायण' });
  s.upd = t => { const prog = clamp((t - c.l7 + .3) / (c.poora - c.l7 + .3)); const n = Math.max(1, Math.floor(prog * bridge.length));
    cam(p, t, [[c.sc[4], 400, 560, 1.05], [c.nal7, 700, 560, 1.0], [c.paanch, 1300, 540, .85], [c.sc[5] + .5, 1400, 540, .85]]); SE(t);
    bridge.forEach((g, i) => { const u = i < n ? 1 : i === n ? (prog * bridge.length) % 1 : 0; vis(g, u > .01); Tf(g, `translate(${560 + i * 120} ${f3(SEA + 10 + bob(t, i, 3) - 60 * (1 - E.outB(u, 2)))}) scale(1 .8)`); });
    vanars.forEach(({ f, item, kind, i }) => { const w = walk(t, c.sc[4] + i * .4, c.sc[4] + 5 + i * .4, -400 - i * 260, 80 + i * 200); tf(f.g, w.x, GROUND + 40 + w.bob, .5); f.upd(t, { ...CARRY, mood: 'happy', look: 1 });
      if (kind === 'tree') Tf(item, `translate(${f3(w.x)} ${f3(GROUND + 40 + w.bob - 1130 * .5)}) rotate(90) scale(.7)`); else Tf(item, `translate(${f3(w.x)} ${f3(GROUND + 40 + w.bob - 1130 * .5)})`); });
    const nx = Math.min(1700, 560 + Math.max(0, n - 1) * 120); if (n === 0) tf(nal.g, 330, GROUND + 30, .5); else tf(nal.g, Math.max(620, nx), SEA + 40, .46); const hit = Math.max(0, Math.sin(t * 9)); nal.upd(t, { mood: 'happy', look: 1, aL: 20, bL: 40, aR: 40 + 50 * hit, bR: 20 });
    DAYS.forEach((g, i) => { const u = appear(t, c.paanch - .4 + i * .12, .35); vis(g, u > .002); Tf(g, `translate(${560 + i * 200} 260) scale(${f3(u)})`); });
    titleAt(t1, t, c.l7, c.nal7 - .2, 960, TY); titleAt(t2, t, c.nal7 - .2, c.l8, 960, TY); titleAt(t3, t, c.l8, 1e9, 960, TY); }; }

// 5: then where did Neel come from? In Valmiki, Neel is son of Agnidev and commander of the vanar army.
{ const s = mk(c.sc[5]); const p = s.cam; BG(p, 'url(#skyDusk)'); sun(p, 960, 620, '#FFC870');
  felt(p, 'M-1400 880 Q900 800 3200 880 L3200 2100 L-1400 2100Z', '#8A5A3A', { inset: 0, stitch: '#B8865A' });
  const fire = el('circle', { r: 520, fill: 'url(#gFire)', opacity: 0 }, p); const ag = setuFig(p, AGNI);
  const army = [VANAR_A, VANAR_B, VANAR_C, VANAR_A, VANAR_C].map((o, i) => setuFig(p, { ...o, seed: 70 + i })); const neel = setuFig(p, NEEL); const q = qmark(p);
  const tN = ribbonTitle(s.hud, 'नील', { size: 56, fill: '#3A4050', sub: 'अग्निदेव के पुत्र' });
  const t1 = ribbonTitle(s.hud, 'तो फिर नील कहाँ से आए?', { size: 58, fill: '#3A4050' }), t2 = ribbonTitle(s.hud, 'अग्निदेव के पुत्र', { size: 60, fill: '#A8202E' }), t3 = ribbonTitle(s.hud, 'वानर सेना के सेनापति', { size: 60, fill: '#7A1824' });
  s.upd = t => { cam(p, t, [[c.sc[5], 960, 560, 1.15], [c.agni - .2, 960, 520, 1.05], [c.agni + 1.0, 960, 560, .92], [c.sc[6] + .5, 960, 560, .92]]);
    const fu = E.outC(clamp((t - c.agni + .3) / .8)); fire.setAttribute('opacity', f3(fu)); Tf(fire, `translate(960 460) scale(${f3(1 + .05 * Math.sin(t * 7))})`);
    vis(ag.g, fu > .01); ag.g.setAttribute('opacity', f3(.75 * fu * (1 - .5 * clamp((t - c.agni - 1.0) / .6)))); tf(ag.g, 960, GROUND - 120 - 40 * fu, .66); ag.upd(t, { mood: 'happy', ...BLESS, look: 0 });
    const au = E.outC(clamp((t - c.agni - 1.0) / .7)); army.forEach((f, i) => { const x = [300, 520, 1400, 1620, 1840][i]; vis(f.g, au > .01); tf(f.g, x + (i < 2 ? -1 : 1) * 300 * (1 - au), GROUND + 40, .44); f.upd(t, { mood: 'happy', look: i < 2 ? 1 : -1, aR: 150, bR: 10, aL: 10, bL: 10 }); });
    tf(neel.g, 960, GROUND + 30, .62); neel.upd(t, { mood: t > c.agni + 1 ? 'happy' : 'calm', look: 0, aL: 14, bL: 20, aR: t > c.agni + 1 ? 140 : 14, bR: 20 });
    const qu = appear(t, c.neel9, .4) * (1 - clamp((t - c.l10) / .3)); vis(q, qu > .002); Tf(q, `translate(1220 ${f3(340 + 6 * Math.sin(t * 3))}) scale(${f3(qu * .8)})`);
    titleAt(tN, t, c.l10, c.agni - .3, 960, 300, 1);
    titleAt(t1, t, c.l9, c.l10 - .1, 960, TY); titleAt(t2, t, c.agni - .3, c.agni + 1.0, 960, TY); titleAt(t3, t, c.agni + 1.0, 1e9, 960, TY); }; }

// 6: in Tulsidas' Ramcharitmanas, the sea god says: as children, Nal and Neel were blessed by a rishi.
{ const s = mk(c.sc[6]); const p = s.cam;
  const A = G(p); BG(A, 'url(#paper)'); felt(A, 'M-1400 960 L3200 960 L3200 2100 L-1400 2100Z', '#B8865A', { inset: 0, stitch: '#D8A878' }); const lampL = lamp(A, { scale: 1.1, seed: 4 }); Tf(lampL.g, 'translate(760 990)');
  const tu = setuFig(A, TULSI); const bk = pothi(A); const kv = G(A);
  const B = G(p); BG(B, 'url(#forest)'); felt(B, 'M-1400 900 Q900 850 3200 900 L3200 2100 L-1400 2100Z', '#6AA04A', { inset: 0, stitch: '#A8D88A' }); [[-100, 0], [2100, 1]].forEach(([x, k]) => { const tr = tree(B); Tf(tr, `translate(${x} 900) scale(2.2)`); });
  const rs = setuFig(B, RISHI); const orb = G(B); el('circle', { r: 120, fill: 'url(#gAura)' }, orb); feltCirc(orb, 0, 0, 22, '#FFF6D0', { stitch: false });
  const ka = setuFig(B, NAL_C), kb = setuFig(B, NEEL_C); const SP = sparkles(B, 14, 41);
  const t1 = ribbonTitle(s.hud, 'रामचरितमानस', { size: 62, fill: '#C2561A', sub: 'गोस्वामी तुलसीदास' }), t2 = ribbonTitle(s.hud, 'बचपन में ऋषि का आशीर्वाद', { size: 56, fill: '#2E6A3E', sub: 'नल और नील' });
  s.upd = t => { const fb = t > c.bachpan - .4; vis(A, !fb); vis(B, fb); lampL.upd(t, 1);
    cam(p, t, fb ? [[c.bachpan - .4, 960, 560, 1.1], [c.ashir11, 960, 560, 1.0], [c.sc[7] + .5, 960, 560, 1.0]] : [[c.sc[6], 560, 560, 1.25], [c.samudra11, 620, 560, 1.12], [c.bachpan, 620, 560, 1.12]]);
    tf(tu.g, 460, GROUND, .62); tu.upd(t, { mood: 'happy', look: 1, aL: 20, bL: 30, aR: 10, bR: -100 + 8 * Math.sin(t * 6) });
    tf(rs.g, 600, GROUND, .6); rs.upd(t, { mood: 'happy', ...BLESS, look: 1 }); tf(ka.g, 1180, GROUND + 20, .55); ka.upd(t, { ...JOIN, mood: t > c.ashir11 ? 'happy' : 'calm', look: -1 });
    tf(kb.g, 1430, GROUND + 20, .55); kb.upd(t, { ...JOIN, mood: t > c.ashir11 ? 'happy' : 'calm', look: -1 });
    const ou = clamp((t - c.ashir11 + .3) / 1.1), oe = E.ioQ(ou); vis(orb, ou > 0 && ou < 1); Tf(orb, `translate(${f3(lerp(720, 1300, oe))} ${f3(lerp(500, 560, oe) - 160 * Math.sin(Math.PI * oe))})`);
    SP(t, 1300, 600, 300, clamp((t - c.ashir11 - .8) / .5));
    titleAt(t1, t, c.l11, c.bachpan - .4, 960, TY); titleAt(t2, t, c.bachpan - .4, 1e9, 960, TY); }; }

// 7: by their touch, even heavy mountains will float on water.
{ const s = mk(c.sc[7]); const p = s.cam; const SE = seaSet(p, 'url(#skyGold)', { shore: 500, sunX: 1600, sunY: 300 });
  const glow = el('circle', { r: 360, fill: 'url(#gAura)', opacity: 0 }, p); const big = shila(p, { w: 280, seed: 77, text: false }); const nal = setuFig(p, NAL), neel = setuFig(p, NEEL); const SP = sparkles(p, 14, 51);
  const t1 = ribbonTitle(s.hud, 'उनके छूने से', { size: 62, fill: '#7A4A10' }), t2 = ribbonTitle(s.hud, 'पर्वत भी तैरेंगे!', { size: 70, fill: '#1E5C8A' });
  s.upd = t => { cam(p, t, [[c.sc[7], 700, 600, 1.1], [c.parvat, 900, 560, 1.0], [c.sc[8] + .5, 1000, 560, 1.0]]); SE(t);
    tf(nal.g, 300, GROUND + 20, .56); tf(neel.g, 540, GROUND + 20, .56); const touch = t > c.chhoone - .2;
    nal.upd(t, { mood: 'happy', look: 1, aR: touch ? 80 : 20, bR: 10, aL: 10, bL: 10 }); neel.upd(t, { mood: 'happy', look: 1, aR: touch ? 80 : 14, bR: 10, aL: 14, bL: 20 });
    const mv = E.ioC(clamp((t - c.chhoone) / (c.tairenge - c.chhoone + .4))); const x = lerp(820, 1250, mv), y = lerp(GROUND - 140, SEA - 40, mv) - 160 * Math.sin(Math.PI * mv) + (mv >= 1 ? bob(t, 0, 10) : 0);
    Tf(big, `translate(${f3(x)} ${f3(y)}) rotate(${f3(6 * Math.sin(t))})`); glow.setAttribute('opacity', f3(clamp((t - c.chhoone) / .5))); Tf(glow, `translate(${f3(x)} ${f3(y)})`); SP(t, x, y, 260, clamp((t - c.chhoone) / .5));
    titleAt(t1, t, c.l12, c.parvat - .1, 960, TY); titleAt(t2, t, c.parvat - .1, 1e9, 960, TY); }; }

// 8: and in folk tales, Ram's name was written on the stones, and they floated.
{ const s = mk(c.sc[8]); const p = s.cam; const SE = seaSet(p, 'url(#skyNight)', { shore: 700, sunX: 1500, sunY: 240, sunCol: '#FFF4D6' });
  const va = setuFig(p, VANAR_C); const st = shila(p, { w: 170, seed: 88, text: false }); const name = G(p); const nm = TX(name, 0, 22, 'राम', 72, '#C8102E', 'Poppins', 900); nm.setAttribute('stroke', '#FFF4DC'); nm.setAttribute('stroke-width', 5); nm.setAttribute('paint-order', 'stroke');
  const mask = el('clipPath', { id: 'ramMask' }, defs); const mr = el('rect', { x: -80, y: -60, width: 0, height: 120 }, mask); nm.setAttribute('clip-path', 'url(#ramMask)');
  const rest = [0, 1, 2, 3].map(i => shila(p, { w: 110, seed: 90 + i })); const glow = el('circle', { r: 220, fill: 'url(#gAura)', opacity: 0 }, p); p.insertBefore(glow, st); const SP = sparkles(p, 12, 61);
  const t1 = ribbonTitle(s.hud, 'लोक कथा', { size: 62, fill: '#3A2A6A' }), t2 = ribbonTitle(s.hud, 'पत्थरों पर राम नाम', { size: 62, fill: '#A8202E' });
  s.upd = t => { cam(p, t, [[c.sc[8], 760, 600, 1.15], [c.likha, 760, 600, 1.15], [c.tair13, 1000, 560, 1.0], [c.sc[9] + .5, 1060, 560, 1.0]]); SE(t);
    tf(va.g, 460, GROUND + 20, .58); const wr = t > c.ramnaam13 - .4 && t < c.likha + .6; va.upd(t, { mood: 'happy', look: 1, aR: wr ? 60 + 10 * Math.sin(t * 12) : 30, bR: wr ? 40 : 20, aL: 10, bL: 10 });
    mr.setAttribute('width', f3(160 * clamp((t - c.ramnaam13 + .2) / 1.0)));
    const fl = E.ioC(clamp((t - c.likha - .4) / 1.2)); const x = lerp(820, 1180, fl), y = lerp(GROUND - 120, SEA, fl) - 120 * Math.sin(Math.PI * fl) + (fl >= 1 ? bob(t, 0, 8) : 0);
    Tf(st, `translate(${f3(x)} ${f3(y)})`); Tf(name, `translate(${f3(x)} ${f3(y)})`); glow.setAttribute('opacity', f3(clamp((t - c.tair13) / .4))); Tf(glow, `translate(${f3(x)} ${f3(y)})`); SP(t, x, y, 220, clamp((t - c.tair13) / .4));
    rest.forEach((g, i) => { const u = appear(t, c.tair13 + .2 + i * .2, .4); vis(g, u > .002); Tf(g, `translate(${1380 + i * 200} ${f3(SEA + bob(t, i + 1, 7))}) scale(${f3(u)})`); });
    titleAt(t1, t, c.l13, c.ramnaam13 - .3, 960, TY); titleAt(t2, t, c.ramnaam13 - .3, 1e9, 960, TY); }; }

// 9: Valmiki: an architect's skill. Manas: a rishi's blessing. Folk tradition: faith in Ram's name.
{ const s = mk(c.sc[9]); const p = s.cam; BG(p, 'url(#paper)'); const R = rayFan(p, 960, 560, { op: .18, n: 28, len: 1600, col: '#FFE6B0' });
  const card = (x, title, sub, col, draw) => { const g = G(p, { filter: 'url(#fShS)' }); feltRect(g, -250, -330, 500, 640, 34, '#FFF4DC', { inset: 12, stitch: col }); const icon = G(g, { transform: 'translate(0 -60)' }); draw(icon);
    const r = ribbonTitle(g, title, { size: 52, fill: col }); Tf(r, 'translate(0 190)'); const e = TX(g, 0, 270, sub, 30, '#4A2A1A', 'Poppins', 700); return g; };
  const C = [card(400, 'कौशल', 'वाल्मीकि · शिल्पी नल', '#7A4A10', g => { const f = setuFig(g, NAL); tf(f.g, 0, 180, .32); f.upd(1, { mood: 'happy', aL: 20, bL: 40, aR: 70, bR: 20 }); }),
    card(960, 'आशीर्वाद', 'मानस · ऋषि', '#2E6A3E', g => { el('circle', { r: 150, fill: 'url(#gAura)' }, g); const f = setuFig(g, RISHI); tf(f.g, 0, 180, .32); f.upd(1, { mood: 'happy', ...BLESS }); }),
    card(1520, 'आस्था', 'लोक परंपरा · राम नाम', '#A8202E', g => { el('circle', { r: 150, fill: 'url(#gAura)' }, g); const st = shila(g, { w: 150, seed: 99 }); })];
  const t1 = ribbonTitle(s.hud, 'तीन कहानियाँ', { size: 64, fill: '#5A1420' });
  s.upd = t => { cam(p, t, [[c.sc[9], 960, 560, 1.0], [c.sc[10] + .5, 960, 560, 1.0]]); R(t);
    [c.kaushal14, c.ashir14, c.aastha14].forEach((t0, i) => { const u = appear(t, t0 - .4, .5); vis(C[i], u > .002); const hi = t > t0 - .4 && (i === 2 || t < [c.ashir14, c.aastha14][i] - .4) ? 1.04 : 1; Tf(C[i], `translate(${[400, 960, 1520][i]} ${f3(600 + 8 * Math.sin(t * 2 + i))}) scale(${f3(u * hi)})`); });
    titleAt(t1, t, c.l14, 1e9, 960, TY); }; }

// 10: three different stories... one message: when skill, blessing and faith come together, a path forms even on the sea.
{ const s = mk(c.sc[10]); const p = s.cam; const SE = seaSet(p, 'url(#skyGold)', { shore: 100, sunX: 1500, sunY: 560 });
  const RF = rayFan(p, 1500, 560, { op: .2, n: 26, len: 1800, col: '#FFF0C0' }); p.insertBefore(p.lastChild, p.childNodes[2]);
  const bridge = Array.from({ length: 16 }, (_, i) => shila(p, { w: 96, seed: 120 + i, text: i % 3 === 1 ? 'राम' : false }));
  const walkers = [RAMA, NAL, NEEL, VANAR_A, VANAR_B].map((o, i) => setuFig(p, { ...o, seed: 130 + i }));
  const CH = [['कौशल', '#7A4A10'], ['आशीर्वाद', '#2E6A3E'], ['आस्था', '#A8202E']].map(([str, col]) => chip(s.hud, str, col, 44)); const plus = [0, 1].map(() => { const g = G(s.hud); const e = TX(g, 0, 18, '+', 64, '#FFF4DC'); e.setAttribute('stroke', '#5A1420'); e.setAttribute('stroke-width', 8); e.setAttribute('paint-order', 'stroke'); return g; });
  const t1 = ribbonTitle(s.hud, 'तीनों कहानियाँ, एक बात', { size: 58, fill: '#5A1420' }), t2 = ribbonTitle(s.hud, 'समुद्र पर भी रास्ता', { size: 66, fill: '#1E5C8A' }), t3 = ribbonTitle(s.hud, 'नल और नील', { size: 92, fill: '#C2561A', sub: 'MYTHOCHAPTERS' });
  s.upd = t => { cam(p, t, [[c.sc[10], 700, 560, 1.1], [c.l16, 1000, 540, .95], [c.D, 1100, 520, .9]]); SE(t); RF(t);
    bridge.forEach((g, i) => Tf(g, `translate(${300 + i * 120} ${f3(SEA + 10 + bob(t, i, 3))}) scale(1 .8)`));
    walkers.forEach((f, i) => { const x = 280 + ((t - c.sc[10]) * 70 + i * -190); tf(f.g, x, SEA + 20 - Math.abs(Math.sin(t * 6 + i)) * 8, i === 0 ? .42 : .38); f.upd(t, i === 0 ? { mood: 'happy', look: 1, aR: 20, bR: 10, aL: 10, bL: 10 } : { mood: 'happy', look: 1, aR: 20, bR: 30, aL: 20, bL: 30 }); });
    const out = clamp((t - c.raasta16 + .2) / .4); [c.kaushal16, c.ashir16, c.aastha16].forEach((t0, i) => { const u = appear(t, t0 - .1, .4) * (1 - out); vis(CH[i], u > .002); Tf(CH[i], `translate(${560 + i * 400} 290) scale(${f3(u)})`); });
    plus.forEach((g, i) => { const u = appear(t, [c.ashir16, c.aastha16][i] - .2, .3) * (1 - out); vis(g, u > .002); Tf(g, `translate(${760 + i * 400} 290) scale(${f3(u)})`); });
    titleAt(t1, t, c.l15 - .1, c.l16 - .1, 960, TY); titleAt(t2, t, c.raasta16 - .5, c.vend + .4, 960, TY); titleAt(t3, t, c.vend + .4, 1e9, 960, TY + 20); }; }

// ---------- overlays, captions, frame driver
vignette(); const GR = grain(); const caps = karaoke(c.words, { y: 1000, size: 54, chars: 36, max: 7 });
const XF = .45;
window.renderAt = t => { SCN.forEach((s, i) => { const t0 = s.t0, t1 = i + 1 < SCN.length ? SCN[i + 1].t0 + XF : 1e9, on = t >= t0 && t < t1; vis(s.g, on); if (!on) return;
    const u = i > 0 ? clamp((t - t0) / XF) : 1; s.g.setAttribute('opacity', f3(E.ioQ(u))); setBlur(s.g, 1 - u); s.upd(t); });
  GR(t); caps(t); };
window.renderAt(0); window.__ready = true;
})();
