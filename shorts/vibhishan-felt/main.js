// "Vibhishan: 4 facts" felt style, 9:16 (1080x1920), English captions. No vignette; the camera keeps breathing in and out.
// Uses _lib/felt + felt-cast + markandeya-cast + goga-cast + setu-cast (setuFig, waves) + vibhishan-cast (all male characters have moustaches).
(async function () {
await Promise.all([['900 40px Poppins', 'Vibhishan'], ['700 40px Poppins', 'A'], ['600 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const BASE = location.pathname.replace(/[^/]*$/, '');
const J = await (await fetch(BASE + 'words.json')).json();
const { buildCues } = await import(BASE + 'cues.mjs');
const c = buildCues(J); window.CUES = c;
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };

// ---------- defs
{ const rg = (id, stops) => { const g = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([of, col, a = 1]) => el('stop', { offset: of, 'stop-color': col, 'stop-opacity': a }, g)); };
  const lg = (id, stops, x2 = 0, y2 = 1) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  rg('gAura', [['0', '#FFF6D0'], ['.5', '#FFD678', .45], ['1', '#FFBE5A', 0]]);
  rg('gRed', [['0', '#FF6A3A', .8], ['.5', '#B8202E', .45], ['1', '#5A0A10', 0]]);
  rg('gBlue', [['0', '#FFFFFF', .95], ['.4', '#BFE0FF', .6], ['1', '#6AA0E0', 0]]);
  rg('gMagic', [['0', '#E8D0FF', .9], ['.45', '#8A4AD0', .5], ['1', '#3A1A6A', 0]]);
  lg('skySplit', [['0', '#3A0A14'], ['.45', '#6A1A20'], ['.55', '#F2A86A'], ['1', '#FFE6B0']], 1, 0);
  lg('skyHeaven', [['0', '#F6D27A'], ['.6', '#FBE8B8'], ['1', '#FFF6E0']]);
  lg('skyNight', [['0', '#0E0A2A'], ['.6', '#2A1E5A'], ['1', '#5A3A6A']]);
  lg('skySea', [['0', '#F2A86A'], ['.5', '#F8D4A0'], ['1', '#FFF0D0']]);
  lg('skyGarden', [['0', '#0E1E1A'], ['.6', '#1E3A2E'], ['1', '#3A5A3A']]);
  lg('skyStorm', [['0', '#140A20'], ['.6', '#3A1A3A'], ['1', '#7A2A2A']]);
  lg('skyDusk', [['0', '#2A1A4A'], ['.45', '#A84A5A'], ['.75', '#F0905A'], ['1', '#FFD49A']]); }
const BG = (p, fill) => el('rect', { x: -1400, y: -1200, width: 4400, height: 4400, fill }, p);
const floor = (p, y, col, st) => felt(p, `M-1400 ${y} Q540 ${y - 40} 2600 ${y} L2600 3200 L-1400 3200Z`, col, { inset: 0, stitch: st });
function sparkles(p, n, seed, col = '#FFF4C0') { const r = rng(seed), P = []; for (let i = 0; i < n; i++) { const g = G(p); felt(g, 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', col, { stitch: false, inset: 2 }); P.push({ g, a: r() * 6.28, d: .5 + r() * .7, ph: r() * 3 }); }
  return (t, cx, cy, R = 200, on = 1) => P.forEach(q => { const k = Math.abs(Math.sin(t * 2.2 + q.ph)); vis(q.g, on > .01); Tf(q.g, `translate(${f3(cx + Math.cos(q.a + t * .3) * R * q.d)} ${f3(cy + Math.sin(q.a + t * .3) * R * q.d)}) scale(${f3(on * (.4 + .8 * k))})`); }); }
function clouds(p, y, seed, col = '#FFF6E6') { const r = rng(seed); for (let i = 0; i < 6; i++) { const x = -300 + i * 330 + r() * 80; felt(p, fPolar(a => 120 * (1 + .12 * Math.sin(a * 5 + r() * 6)), 80, 1.6, .55), col, { inset: 8, stitch: '#E8D8B8' }).setAttribute('transform', `translate(${f3(x)} ${f3(y + r() * 40)})`); } }
function lanka(p, x0, y, n, col = '#C9922E') { const r = rng(5); for (let i = 0; i < n; i++) { const x = x0 + i * 120, h = 260 + r() * 260, w = 80 + r() * 30;
  felt(p, `M${x - w / 2} ${y} L${x - w / 2} ${y - h} Q${x} ${y - h - w * .9} ${x + w / 2} ${y - h} L${x + w / 2} ${y}Z`, shade(col, (r() - .5) * .3), { inset: 6, stitch: '#FFE0A0' });
  feltRect(p, x - 3, y - h - w * .9 - 40, 6, 44, 2, FELT.goldD, { stitch: false }); feltRect(p, x - 14, y - h + 60, 28, 40, 12, '#3A1A10', { inset: 2, stitch: false }); } }
function card(p, str, col) { const g = G(p, { filter: 'url(#fSh)' }); const w = meas('900 58px Poppins', str) + 80; feltRect(g, -w / 2, -56, w, 112, 22, col, { inset: 9, stitch: '#FFF1C4' }); TX(g, 0, 20, str, 58, '#FFFFFF'); return g; }
function badge(p, n) { const g = G(p, { filter: 'url(#fSh)' }); feltCirc(g, 0, 0, 82, '#C2243A', { inset: 9, stitch: '#FFE0A0' }); feltCirc(g, 0, 0, 62, '#F2C230', { inset: 6, stitch: '#FFF6D0' }); TX(g, 0, 34, String(n), 96, '#5A1420'); return g; }
const badgeAt = (g, t, t0) => { const u = E.outB(clamp((t - t0) / .45), 2.4); vis(g, u > .01); Tf(g, `translate(140 470) scale(${f3(Math.max(.01, u))}) rotate(${f3(-14 * (1 - u))})`); };
const arcP = (x1, y1, x2, y2, h = 200) => `M${f3(x1)} ${f3(y1)} Q${f3((x1 + x2) / 2)} ${f3(Math.min(y1, y2) - h)} ${f3(x2)} ${f3(y2)}`;

// ---------- scene framework: g > zoom (always breathing) > cam (keyed moves); hud stays still
const SCN = []; function mk(t0) { const g = G(S), z = G(g), cam = G(z), hud = G(g), s = { g, z, cam, hud, t0, upd: null }; SCN.push(s); return s; }
const cam = camAt;
const JOIN = { aL: -4, bL: -115, aR: -4, bR: -115 }, BLESS = { aL: 22, bL: 112, aR: 14, bR: 20 }, REST = { aR: 20, bR: 20, aL: 14, bL: 20 };
const GROUND = 1420, TY = 250;
const walk = (t, on) => on ? Math.abs(Math.sin(t * 9)) * 14 : 0;

// 0: everyone calls him the brother who switched sides; here's what most people don't know.
{ const s = mk(c.sc[0]); const p = s.cam; BG(p, 'url(#skySplit)'); lanka(p, -220, GROUND - 40, 5); floor(p, GROUND, '#4A2A2A', '#6A4A4A');
  const rr = el('circle', { r: 360, fill: 'url(#gRed)' }, p); const rv = setuFig(p, RAVANA_S); const ga = el('circle', { r: 360, fill: 'url(#gAura)' }, p); const rm = setuFig(p, RAM_V); const vb = setuFig(p, VIB);
  const t1 = ribbonTitle(s.hud, 'The Brother Who Switched Sides?', { size: 48, fill: '#5A1420' }), t2 = ribbonTitle(s.hud, "What Most People Don't Know", { size: 50, fill: '#3A2A6A' });
  s.upd = t => { const u = E.ioQ(clamp((t - c.switched + .3) / 1.4));
    cam(p, t, [[0, 540, 900, 1.25], [c.switched, 540, 960, 1.0], [c.l1, 600, 940, 1.1], [c.sc[1] + .5, 640, 920, 1.2]]);
    Tf(rr, 'translate(140 960)'); tf(rv.g, 140, GROUND + 20, .62); rv.upd(t, { mood: 'angry', look: 1, aR: 40, bR: 30, aL: 14, bL: 20 });
    Tf(ga, 'translate(930 960)'); tf(rm.g, 930, GROUND + 20, -.62, .62); rm.upd(t, { mood: 'calm', look: 1, ...BLESS });
    tf(vb.g, lerp(380, 640, u), GROUND + 20 - walk(t, u > 0 && u < 1), .62); vb.upd(t, { mood: t > c.l1 ? 'happy' : 'calm', look: u > 0 ? 1 : -1, ...REST });
    titleAt(t1, t, .2, c.l1 - .1, 540, TY); titleAt(t2, t, c.l1 - .1, 1e9, 540, TY); }; }

// 1: One. Brahma's boon: not power but a mind fixed on dharma; Brahma made him immortal.
{ const s = mk(c.sc[1]); const p = s.cam; BG(p, 'url(#skyHeaven)'); const R = rayFan(p, 760, 760, { op: .2, n: 24, len: 1600, col: '#FFFFFF' }); clouds(p, 1500, 4); floor(p, GROUND + 40, '#F2E6CC', '#D8C8A8');
  const bh = G(p); el('circle', { r: 330, cy: -420, fill: 'url(#gAura)' }, bh); const lo = lotus(bh, 1.2); const br = setuFig(bh, BRAHMA); tf(br.g, 0, -10, .5);
  const au = el('circle', { r: 420, fill: 'url(#gAura)', opacity: 0 }, p); const vb = setuFig(p, VIB); const SP = sparkles(p, 14, 21);
  const pw = card(p, 'POWER', '#8A1A2A'), dh = card(p, 'DHARMA', '#C2780A'); const X = G(pw); for (const a of [45, -45]) { const e = feltRect(X, -90, -12, 180, 24, 8, '#E8202A', { stitch: false }); e.setAttribute('transform', `rotate(${a})`); }
  const bd = badge(s.hud, 1);
  const t1 = ribbonTitle(s.hud, "Brahma's Boon", { size: 62, fill: '#A86F16' }), t2 = ribbonTitle(s.hud, 'He Chose Dharma', { size: 62, fill: '#3A2A6A', sub: 'even in the worst times' }), t3 = ribbonTitle(s.hud, 'Blessed: Immortal', { size: 62, fill: '#8A1A0A' });
  s.upd = t => { R(t); badgeAt(bd, t, c.one);
    cam(p, t, [[c.sc[1], 540, 960, 1.0], [c.boon, 560, 860, 1.1], [c.mind, 420, 960, 1.15], [c.pleased, 600, 920, 1.0], [c.immortal, 340, 1000, 1.25], [c.sc[2] + .5, 340, 1000, 1.3]]);
    Tf(bh, `translate(780 ${f3(1260 + 14 * Math.sin(t * 1.6))})`); br.upd(t, { mood: t > c.pleased - .3 ? 'happy' : 'calm', look: -1, ...(t > c.pleased - .3 ? BLESS : REST) });
    tf(vb.g, 320, GROUND + 20, .64); vb.upd(t, { ...JOIN, mood: t > c.immortal ? 'happy' : 'pray', look: 0 });
    const cu = E.outB(clamp((t - c.boon + .2) / .45), 2), xo = clamp((t - c.power) / .3), fall = clamp((t - c.power - .6) / .8);
    vis(pw, cu > .01 && fall < 1); Tf(pw, `translate(320 ${f3(620 + 500 * E.inQ(fall))}) rotate(${f3(-6 - 30 * fall)}) scale(${f3(cu)})`); pw.setAttribute('opacity', f3(1 - fall)); X.setAttribute('opacity', f3(xo)); Tf(X, `scale(${f3(.4 + .6 * xo)})`);
    const fly = E.ioQ(clamp((t - c.dharma3 - .2) / 1.2)); vis(dh, cu > .01 && fly < 1); Tf(dh, `translate(${f3(lerp(760, 330, fly))} ${f3(lerp(620, 900, fly))}) scale(${f3(cu * (1 + .08 * Math.sin(t * 6)) * (1 - .8 * fly))})`); dh.setAttribute('opacity', f3(1 - fly * .9));
    const a = clamp((t - c.dharma3 - 1.2) / .6) * .6 + clamp((t - c.immortal + .2) / .5) * .4; au.setAttribute('opacity', f3(a)); Tf(au, `translate(320 1000) scale(${f3(1 + .05 * Math.sin(t * 3))})`); SP(t, 320, 980, 280, clamp((t - c.immortal + .2) / .5));
    titleAt(t1, t, c.l2 + .4, c.l3 - .3, 540, TY); titleAt(t2, t, c.l3 - .3, c.l4 + .6, 540, TY); titleAt(t3, t, c.l4 + .6, 1e9, 540, TY); }; }

// 2: that's why he's one of the seven Chiranjeevis.
{ const s = mk(c.sc[2]); const p = s.cam; BG(p, 'url(#skyNight)'); const ST = embers(p, 40, 8, { col: '#FFF6D0', r: 3, w: 1600, x0: -260, h: 1300, y0: 0 }); floor(p, GROUND, '#2A1E3A', '#4A3A5A');
  const L = Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1.08 + i * .14); return { x: 540 + Math.cos(a) * 440, y: 1050 + Math.sin(a) * 520, l: lamp(p, { scale: 1.1, seed: 30 + i, glow: 150 }) }; });
  const au = el('circle', { r: 380, fill: 'url(#gAura)' }, p); const vb = setuFig(p, VIB);
  const big = G(s.hud, { filter: 'url(#fSh)' }); TX(big, 0, 0, '7', 300, '#FFD84A'); const t1 = ribbonTitle(s.hud, 'One of the 7 Chiranjeevis', { size: 54, fill: '#3A2A6A', sub: 'the immortals' });
  s.upd = t => { ST(t); cam(p, t, [[c.sc[2], 540, 1000, 1.25], [c.seven, 540, 920, .95], [c.sc[3] + .5, 540, 920, 1.0]]);
    L.forEach((q, i) => { const on = clamp((t - (c.counted - .2 + i * (c.chir - c.counted + .2) / 7)) / .25); Tf(q.l.g || q.l, `translate(${f3(q.x)} ${f3(q.y)})`); q.l.upd(t, on); });
    Tf(au, `translate(540 1060) scale(${f3(1 + .05 * Math.sin(t * 3))})`); tf(vb.g, 540, GROUND + 20, .66); vb.upd(t, { mood: 'happy', look: 0, ...BLESS });
    const u = E.outB(clamp((t - c.seven + .1) / .4), 2); vis(big, u > .01); Tf(big, `translate(540 640) scale(${f3(u)})`);
    titleAt(t1, t, c.l5, 1e9, 540, TY); }; }

// 3: Two. Ram crowned him King of Lanka on the seashore, before the war even began.
{ const s = mk(c.sc[3]); const p = s.cam; BG(p, 'url(#skySea)'); const W = waves(p, 3000, -1000, { h: 600 }); Tf(W.g, 'translate(0 1080)'); floor(p, GROUND - 60, '#E8C890', '#C9A86A');
  const lk = G(p, { transform: 'translate(0 1080) scale(.35)' }); lanka(lk, 200, 0, 4, '#9A6A3A');
  const vb = setuFig(p, VIB), vk = setuFig(p, VIB_K), rm = setuFig(p, RAM_NB); const cr = crownP(p, { gem: '#2E9C6A', h: 140 }); const SP = sparkles(p, 12, 31);
  const bd = badge(s.hud, 2);
  const t1 = ribbonTitle(s.hud, 'Crowned King of Lanka', { size: 56, fill: '#A86F16', sub: 'on the seashore' }), t2 = ribbonTitle(s.hud, '...Before the War Began', { size: 56, fill: '#8A1A0A' });
  s.upd = t => { W.upd(t); badgeAt(bd, t, c.two);
    cam(p, t, [[c.sc[3], 540, 960, 1.0], [c.crowned, 420, 880, 1.3], [c.king + .6, 420, 860, 1.4], [c.war, 540, 960, 1.0], [c.sc[4] + .5, 540, 940, 1.05]]);
    const on = t > c.king + .35, fly = E.ioQ(clamp((t - c.crowned) / (c.king + .35 - c.crowned)));
    for (const f of [vb, vk]) { tf(f.g, 360, GROUND - 40, .64); f.upd(t, { ...JOIN, mood: t > c.king ? 'happy' : 'pray', look: 0 }); } vis(vb.g, !on); vis(vk.g, on);
    tf(rm.g, 760, GROUND - 40, -.64, .64); rm.upd(t, t < c.king + .6 ? { mood: 'happy', look: 1, aR: 150 - 40 * fly, bR: 20, aL: 14, bL: 20 } : { mood: 'happy', look: 1, ...BLESS });
    vis(cr, t > c.crowned - .5 && !on); const hx = 360, hy = 738; Tf(cr, `translate(${f3(lerp(640, hx, fly))} ${f3(lerp(620, hy, fly) - 120 * Math.sin(Math.PI * fly))}) scale(.62)`);
    SP(t, 360, 760, 160, clamp((t - c.king) / .4) * (1 - clamp((t - c.war) / .6)));
    titleAt(t1, t, c.crowned - .2, c.seashore + .9, 540, TY); titleAt(t2, t, c.seashore + .9, 1e9, 540, TY); }; }

// 4: Three. His wife Sarama secretly comforted Sita in Ashok Vatika and brought her news of Ram.
{ const s = mk(c.sc[4]); const p = s.cam; BG(p, 'url(#skyGarden)'); const ST = embers(p, 24, 17, { col: '#E8FFD0', r: 3, w: 1400, x0: -160, h: 1300, y0: 100 });
  const tr = ashokTree(p); floor(p, GROUND, '#2E4A2A', '#4E6A3E'); const si = setuFig(p, SITA_V); const sa = setuFig(p, SARAMA);
  const bub = G(p); el('circle', { r: 150, fill: 'url(#gBlue)' }, bub); const rm = setuFig(bub, RAM_NB); tf(rm.g, 0, 120, .22); const SP = sparkles(p, 10, 41, '#DFF4FF');
  const bd = badge(s.hud, 3);
  const t1 = ribbonTitle(s.hud, 'His Wife, Sarama', { size: 60, fill: '#1E6A6A' }), t2 = ribbonTitle(s.hud, 'Comforted Sita', { size: 60, fill: '#C2561A', sub: 'in the Ashok Vatika' }), t3 = ribbonTitle(s.hud, 'Brought News of Ram', { size: 58, fill: '#1E3A7A' });
  s.upd = t => { ST(t); badgeAt(bd, t, c.three);
    cam(p, t, [[c.sc[4], 360, 960, 1.15], [c.sarama, 300, 920, 1.3], [c.comforted, 560, 960, 1.05], [c.news, 640, 900, 1.2], [c.sc[5] + .5, 640, 900, 1.25]]);
    Tf(tr, 'translate(780 1460) scale(.95)');
    tf(si.g, 760, GROUND + 20, -.64, .64); const hap = t > c.news; si.upd(t, { mood: hap ? 'happy' : 'sad', look: -1, aL: 30, bL: 60, aR: 30, bR: 60 });
    const u = E.ioQ(clamp((t - c.l7) / (c.comforted - c.l7))); tf(sa.g, lerp(200, 470, u), GROUND + 20 - walk(t, u > 0 && u < 1), .64);
    sa.upd(t, t > c.comforted - .2 ? { mood: 'calm', look: 1, aR: 60, bR: 20, aL: 14, bL: 20 } : { mood: 'calm', look: t < c.secretly ? -1 : 1, ...REST });
    const b = E.outB(clamp((t - c.news + .2) / .5), 2); vis(bub, b > .01); Tf(bub, `translate(640 ${f3(640 + 10 * Math.sin(t * 2))}) scale(${f3(b)})`); SP(t, 640, 640, 220, b);
    titleAt(t1, t, c.wife - .3, c.comforted - .3, 540, TY); titleAt(t2, t, c.comforted - .3, c.news - .4, 540, TY); titleAt(t3, t, c.news - .4, 1e9, 540, TY); }; }

// 5: Four. Indrajit faked Sita's death with magic; Vibhishan told Ram it was an illusion.
{ const s = mk(c.sc[5]); const p = s.cam; BG(p, 'url(#skyStorm)'); lanka(p, -300, GROUND - 40, 4, '#6A3A2A'); floor(p, GROUND, '#3A2430', '#5A3A4A');
  const mg = el('circle', { r: 460, fill: 'url(#gMagic)' }, p); const ij = setuFig(p, INDRAJIT); const ms = setuFig(p, MAYA_SITA); const SPm = sparkles(p, 18, 51, '#E8D0FF');
  const vb = setuFig(p, VIB_K), rm = setuFig(p, RAM_V); const flash = el('rect', { x: -10, y: -10, width: 1100, height: 1940, fill: '#FFE0F0', opacity: 0 }, s.hud);
  const bd = badge(s.hud, 4);
  const t1 = ribbonTitle(s.hud, "Indrajit's Magic", { size: 62, fill: '#3A1E6A', sub: "a fake Sita's death" }), t2 = ribbonTitle(s.hud, "\u201CIt's an Illusion!\u201D", { size: 62, fill: '#A86F16' });
  s.upd = t => { badgeAt(bd, t, c.four);
    cam(p, t, [[c.sc[5], 360, 960, 1.15], [c.magic, 360, 920, 1.3], [c.death, 380, 960, 1.15], [c.vib8 - .1, 980, 940, 1.15], [c.illusion - .3, 700, 960, .85], [c.sc[6] + .5, 700, 960, .9]]);
    const k = clamp((t - c.death) / .6), gone = clamp((t - c.illusion) / .8);
    mg.setAttribute('opacity', f3((.6 + .3 * Math.sin(t * 5)) * (1 - gone))); Tf(mg, 'translate(380 1000)');
    tf(ij.g, 220, GROUND + 20, .66); ij.upd(t, { mood: 'angry', look: 1, aR: t > c.death - .1 ? 90 : 150, bR: t > c.death - .1 ? -10 : 30, aL: 14, bL: 20 });
    vis(ms.g, gone < 1); ms.g.setAttribute('opacity', f3((.85 + .1 * Math.sin(t * 8)) * (1 - gone))); Tf(ms.g, `translate(${f3(500 + 40 * k)} ${GROUND + 20}) rotate(${f3(-70 * E.inQ(k))} 0 -60) scale(-.6 .6)`);
    ms.upd(t, { mood: 'shock', look: -1, aL: 60, bL: 60, aR: 60, bR: 60 }); SPm(t, 520, 1200, 260, gone > 0 ? Math.sin(Math.PI * gone) * 1.4 : .3);
    flash.setAttribute('opacity', f3(.6 * Math.exp(-Math.max(0, t - c.death) * 5) * (t > c.death ? 1 : 0)));
    const told = t > c.told - .2; tf(vb.g, 900, GROUND + 20, -.64, .64); vb.upd(t, told ? { mood: 'calm', look: -1, aR: 85, bR: 0, aL: 14, bL: 20, talk: t < c.illusion + .6 } : { mood: 'worry', look: -1, ...REST });
    tf(rm.g, 1140, GROUND + 20, -.64, .64); rm.upd(t, { mood: t < c.illusion ? (t > c.death ? 'sad' : 'shock') : 'calm', look: -1, ...REST });
    titleAt(t1, t, c.indrajit - .2, c.vib8 - .2, 540, TY); titleAt(t2, t, c.vib8 - .2, 1e9, 540, TY); }; }

// 6: Traitor? Or the one person in Lanka who never left dharma? What do you think?
{ const s = mk(c.sc[6]); const p = s.cam; BG(p, 'url(#skyDusk)'); const R = rayFan(p, 540, 960, { op: .25, n: 26, len: 1700, col: '#FFE0A8' }); floor(p, GROUND, '#5A3A4A', '#8A6A7A');
  const au = el('circle', { r: 460, fill: 'url(#gAura)' }, p); const vb = setuFig(p, VIB_K); const SP = sparkles(p, 14, 61);
  const stp = G(p, { filter: 'url(#fSh)' }); { const w = meas('900 90px Poppins', 'TRAITOR?') + 70; el('rect', { x: -w / 2, y: -70, width: w, height: 140, rx: 18, fill: '#FFF6E6', opacity: .85 }, stp); el('rect', { x: -w / 2, y: -70, width: w, height: 140, rx: 18, fill: 'none', stroke: '#D7263D', 'stroke-width': 12 }, stp); TX(stp, 0, 32, 'TRAITOR?', 90, '#D7263D'); }
  const bub = G(s.hud, { filter: 'url(#fSh)' }); felt(bub, 'M-150 -90 Q-150 -130 -110 -130 L110 -130 Q150 -130 150 -90 L150 30 Q150 70 110 70 L-30 70 L-80 130 L-70 70 L-110 70 Q-150 70 -150 30Z', '#FFFFFF', { inset: 8, stitch: '#C8C0D0' });
  for (const x of [-60, 0, 60]) feltCirc(bub, x, -30, 18, '#5A1420', { stitch: false });
  const t1 = ribbonTitle(s.hud, 'A Traitor?', { size: 66, fill: '#8A1A2A' }), t2 = ribbonTitle(s.hud, 'Or Keeper of Dharma?', { size: 60, fill: '#A86F16' }), t3 = ribbonTitle(s.hud, 'What Do YOU Think?', { size: 62, fill: '#1E3A7A' }), t4 = ribbonTitle(s.hud, 'VIBHISHAN', { size: 90, fill: '#5A1420', sub: 'MYTHOCHAPTERS' });
  s.upd = t => { R(t); const st = E.outB(clamp((t - c.traitor + .1) / .35), 2.6), dg = clamp((t - c.simply) / .8);
    cam(p, t, [[c.sc[6], 540, 1000, 1.0], [c.traitor, 540, 960, 1.15], [c.simply, 540, 1000, .95], [c.dharma10, 540, 960, 1.15], [c.think, 540, 980, 1.0], [c.D, 540, 960, 1.1]]);
    au.setAttribute('opacity', f3(dg)); Tf(au, `translate(540 1000) scale(${f3(1 + .05 * Math.sin(t * 3))})`); SP(t, 540, 980, 320, clamp((t - c.dharma10 + .3) / .5));
    tf(vb.g, 540, GROUND + 20, .74); vb.upd(t, t < c.simply ? { mood: 'sad', look: 0, ...REST } : { mood: 'happy', look: 0, ...JOIN });
    vis(stp, st > .01 && dg < 1); stp.setAttribute('opacity', f3(1 - dg)); Tf(stp, `translate(540 540) rotate(-10) scale(${f3(st > .01 ? 1 + (1 - st) * 1.5 : 0)})`);
    const b = E.outB(clamp((t - c.think + .1) / .45), 2); vis(bub, b > .01); Tf(bub, `translate(860 520) scale(${f3(b * .9)})`);
    titleAt(t1, t, c.l9 - .1, c.l10, 540, TY); titleAt(t2, t, c.l10, c.think - .3, 540, TY); titleAt(t3, t, c.think - .3, c.vend + 1.0, 540, TY); titleAt(t4, t, c.vend + 1.0, 1e9, 540, TY); }; }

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
