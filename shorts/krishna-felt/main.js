// "Shri Krishna ne shastra kyun nahi uthaya?" (Udyog Parv): felt style. Uses _lib/felt.part.js + _lib/felt-cast.part.js.
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const BASE = location.pathname.replace(/[^/]*$/, '');
const J = await (await fetch(BASE + 'words.json')).json();
const { buildCues } = await import(BASE + 'cues.mjs');
const c = buildCues(J); window.CUES = c;
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };
const THUMB = new URLSearchParams(location.search).get('thumb') === '1';

// ---------- defs
{ const rg = (id, stops, o = {}) => { const g = el('radialGradient', { id, cx: o.cx || .5, cy: o.cy || .5, r: o.r || .6 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
  rg('gRev', [['0', '#F6B85A'], ['.45', '#C8662A'], ['1', '#3E140E']], { cy: .42, r: .7 });
  lg('skyWar', [['0', '#2A0E22'], ['.45', '#8A2A2E'], ['.75', '#E2742E'], ['1', '#F6B85A']]);
  lg('skyDawn', [['0', '#3A3A7A'], ['.5', '#E8866A'], ['1', '#FFD9A0']]);
  lg('skyDay', [['0', '#5FB2E2'], ['.7', '#BFE6F2'], ['1', '#F6EBC8']]);
  lg('room', [['0', '#2A1E4A'], ['1', '#4A2E5E']]); }
const at = (p, x, y, s = 1, r = 0) => G(p, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s} ${Math.abs(s)})` });
const appear = (t, t0, d = .45) => t < t0 ? 0 : E.outB(inv(t0, t0 + d, t), 2);
const show = (e, t, t0, t1 = 1e9) => { const u = t < t0 || t > t1 ? 0 : clamp((t - t0) / .3) * (1 - clamp((t - t1 + .3) / .3)); vis(e, u > .002); e.setAttribute('opacity', f3(u)); return u; };
function walk(t, t0, t1, x0, x1) { const u = E.ioQ(inv(t0, t1, t)), mv = t > t0 && t < t1; return { x: lerp(x0, x1, u), bob: mv ? -Math.abs(Math.sin(t * 7)) * 14 : 0, sw: mv ? 22 * Math.sin(t * 7) : 0 }; }
function feltX(p, s = 1) { const g = G(p, { filter: 'url(#fShS)' }); for (const r of [45, -45]) felt(at(g, 0, 0, s, r), rrD(-22, -120, 44, 240, 18), '#D7263D', { inset: 6, stitch: '#FFD6D6' }); return g; }
function tag(p, str, fill = '#4A1E10') { return ribbonTitle(p, str, { size: 40, fill }); }

// ---------- cast settings
const KRISHNA = { skin: '#3E6CC8', dhoti: '#F2B52A', pleat: '#F7D36A', sash: '#E2602A', crown: true, crownH: 120, feather: true, garland: true, tilak: true, band: true, seed: 3, weapon: p => flute(p) };
const ARJUN = { skin: '#E6B48A', dhoti: '#F2EAD8', pleat: '#E2C27A', sash: '#2E8C6A', crown: true, gem: '#2E8C6A', tilak: true, band: true, seed: 6, weaponBack: bowBack };
const DURYO = { skin: '#C98A5E', dhoti: '#7A1420', pleat: '#A8283A', sash: '#1E1A2E', crown: true, gem: '#1E1A2E', mustache: true, band: true, seed: 9, weapon: p => { const g = gada(p); Tf(g, 'translate(0 70) rotate(180) scale(.8)'); } };

// soldier drawn once, re-used with <use>
const SOL = feltSoldier(S, {}); SOL.setAttribute('id', 'sol'); defs.appendChild(SOL);
const soldier = (p, x, y, s = .5, flip = 1) => el('use', { href: '#sol', transform: `translate(${x} ${y}) scale(${s * flip} ${s})` }, p);

// ---------- sets
function kuruSet(p, sky = 'url(#skyWar)') { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: sky }, p);
  const sun = G(p); el('circle', { cx: 0, cy: 0, r: 330, fill: 'url(#gWarm)' }, sun); felt(sun, ellD(0, 0, 150), '#FFD27A', { inset: 10, stitch: '#FFF4D6' });
  felt(p, 'M-600 1180 Q-200 1020 200 1120 Q560 980 900 1100 Q1300 1000 1680 1120 L1680 2600 L-600 2600Z', '#5A2A3A', { inset: 0, stitch: '#8A4A5A' });
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) { const x = side < 0 ? -340 + i * 70 : 1080 + 340 - i * 70, y = 1130 - (i % 2) * 10; el('path', { d: `M${x} ${y} L${x} ${y - 120}`, stroke: '#2A0E14', 'stroke-width': 4 }, p); felt(p, `M${x} ${y - 120} L${x + side * -46} ${y - 106} L${x} ${y - 92}Z`, side < 0 ? '#E2742E' : '#8A1A2A', { stitch: false, inset: 2 }); }
  felt(p, 'M-600 1250 Q540 1200 1680 1250 L1680 2600 L-600 2600Z', '#7A4A2A', { inset: 0, stitch: false }); for (const y of [1320, 1500, 1720]) seam(p, `M-400 ${y} Q540 ${y - 30} 1500 ${y}`, '#A87A4A', { sw: 3, op: .6 });
  const EM = embers(p, 22, 17, { col: '#FFC27A', r: 3, h: 1500, y0: 300 }); return { sun, upd: t => EM(t) }; }
function dwarkaSet(p) { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#skyDay)' }, p);
  for (const [x, y, s] of [[150, 300, 1], [820, 220, .8], [560, 420, .6]]) felt(at(p, x, y, s), fPolar(a => 70 + 22 * Math.abs(Math.sin(a * 2.5)), 80, 1.8, .7), '#FFFFFF', { inset: 7, stitch: '#BFE0F0', tex: .6 });
  felt(p, 'M-600 980 L1680 980 L1680 1300 L-600 1300Z', '#2E7EB8', { inset: 0, stitch: false }); for (const y of [1020, 1080, 1150]) seam(p, `M-400 ${y} Q-200 ${y - 14} 0 ${y} Q200 ${y + 14} 400 ${y} Q600 ${y - 14} 800 ${y} Q1000 ${y + 14} 1200 ${y} Q1400 ${y - 14} 1600 ${y}`, '#BFE6F8', { sw: 3 });
  const pal = G(p); // palace
  feltRect(pal, 180, 640, 720, 560, 10, '#F2C76A', { inset: 12, stitch: '#FFF1C4' }); feltRect(pal, 150, 600, 780, 60, 10, '#D99A3A', { inset: 6, stitch: '#FFF1C4' });
  for (const [x, w, h] of [[300, 120, 260], [540, 190, 360], [780, 120, 260]]) { felt(pal, `M${x - w / 2} 600 Q${x - w / 2} ${600 - h * .6} ${x} ${600 - h} Q${x + w / 2} ${600 - h * .6} ${x + w / 2} 600Z`, '#E8A93E', { inset: 8, stitch: '#FFF1C4' }); el('path', { d: `M${x} ${600 - h} L${x} ${600 - h - 70}`, stroke: '#6A3A1C', 'stroke-width': 4 }, pal); felt(pal, `M${x} ${600 - h - 70} L${x + 50} ${600 - h - 56} L${x} ${600 - h - 42}Z`, '#E8466A', { stitch: false }); }
  for (let i = 0; i < 5; i++) feltRect(pal, 230 + i * 140, 760, 60, 120, 30, '#7A4A9A', { inset: 5, sw: 2, stitch: '#E2C8F2' });
  felt(pal, 'M440 1200 L440 980 Q440 900 540 900 Q640 900 640 980 L640 1200Z', '#8A4A20', { inset: 8, stitch: '#F2C76A' });
  felt(p, 'M-600 1200 L1680 1200 L1680 2600 L-600 2600Z', '#E8CF9A', { inset: 0, stitch: false }); felt(p, 'M420 1200 L660 1200 L900 2600 L180 2600Z', '#D9B87A', { inset: 0, stitch: false }); seam(p, 'M-400 1230 L1500 1230', '#B8945A', { sw: 3 });
  return pal; }
function chamberSet(p) { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#room)' }, p);
  for (const x of [120, 960]) { feltRect(p, x - 40, 300, 80, 1000, 10, '#C98A2E', { inset: 7, stitch: '#FFE09A' }); feltRect(p, x - 60, 280, 120, 50, 10, FELT.goldD, { inset: 5, stitch: '#FFE09A' }); }
  for (const s of [-1, 1]) felt(p, s < 0 ? 'M-100 200 Q300 260 520 220 Q300 520 140 900 Q60 700 -100 760Z' : 'M1180 200 Q780 260 560 220 Q780 520 940 900 Q1020 700 1180 760Z', '#A8202E', { inset: 12, stitch: '#F6C86A' });
  felt(p, 'M-100 160 L1180 160 L1180 250 Q540 330 -100 250Z', '#7A1420', { inset: 9, stitch: '#F6C86A' });
  const win = G(p); felt(win, 'M400 900 L400 560 Q400 420 540 420 Q680 420 680 560 L680 900Z', '#1E3A6A', { inset: 9, stitch: '#9FC0F0' }); el('circle', { cx: 600, cy: 540, r: 34, fill: '#FFF4D6' }, win); embers(win, 0, 1);
  felt(p, 'M-600 1300 L1680 1300 L1680 2600 L-600 2600Z', '#2A1A30', { inset: 0, stitch: false });
  felt(p, 'M-100 1300 L1180 1300 L1180 1500 L-100 1500Z', '#7A2A3A', { inset: 0, stitch: false }); for (let x = -60; x < 1200; x += 120) felt(p, `M${x} 1330 L${x + 40} 1390 L${x} 1450 L${x - 40} 1390Z`, '#C98A2E', { inset: 4, sw: 2, stitch: '#FFE09A' });
  const L = [[120, 1300], [960, 1300]].map(([x, y], i) => { const l = lamp(p, { scale: .9, stand: 0, seed: i + 40 }); Tf(l.g, `translate(${x} ${y - 1000 + 300})`); return l; });
  return { upd: t => L.forEach(l => l.upd(t)) }; }
function couch(p) { const g = G(p, { filter: 'url(#fSh)' }); feltRect(g, 160, 1180, 760, 120, 26, '#5A2A7A', { inset: 9, stitch: '#E2C8F2' }); feltRect(g, 160, 1260, 760, 70, 14, FELT.goldD, { inset: 6, stitch: '#FFE09A' });
  for (const x0 of [180, 870]) feltRect(g, x0, 1320, 30, 60, 8, FELT.goldD, { inset: 3, sw: 1.6 }); feltEll(g, 230, 1170, 80, 40, '#E8466A', { inset: 6, stitch: '#FFD0DC' }); return g; }
function warmSet(p) { el('rect', { x: -600, y: -600, width: 2280, height: 3120, fill: 'url(#gRev)' }, p); const R = rayFan(p, 540, 900, { op: .2, n: 20, len: 1800 });
  felt(p, 'M-600 1630 L1680 1630 L1680 2600 L-600 2600Z', '#2E1216', { inset: 0, stitch: false }); seam(p, 'M-400 1650 L1500 1650', '#E2A93B', { sw: 3 });
  const EM = embers(p, 26, 21, { col: '#FFE3A0', r: 3.5, h: 1700 }); return t => { R(t); EM(t); }; }

// ---------- scenes
const SCN = []; function mk(t0) { const g = G(S), cam = G(g), hud = G(g), s = { g, cam, hud, t0, upd: null }; SCN.push(s); return s; }

// A: hook. The strongest warrior, yet no weapon. Why?
{ const s = mk(c.sc[0]); const p = s.cam; const K = kuruSet(p); Tf(K.sun, 'translate(540 1010)');
  const halo = el('circle', { cx: 540, cy: 900, r: 360, fill: 'url(#gWhite)', opacity: 0 }, p);
  const kr = feltHuman(p, KRISHNA);
  const W = ['chakra', 'sword', 'trishul', 'axe'].map((k, i) => { const g = G(p, { filter: 'url(#fShS)' }); const it = G(g); itemShape(it, k); return g; });
  const WP = [[250, 760, -30], [830, 760, 30], [200, 1060, -60], [880, 1060, 60]]; const X = feltX(p, 1.1);
  const t1 = ribbonTitle(s.hud, 'MAHABHARAT', { sub: 'KURUKSHETRA' }), t2 = ribbonTitle(s.hud, 'SHASTRA KYUN NAHI?', { fill: '#7A1824', size: 56 }), t3 = ribbonTitle(s.hud, 'SABSE SHAKTISHAALI', { fill: '#1E3A7A', size: 56 });
  s.upd = t => { camAt(p, t, [[0, 540, 1080, 1.12], [c.shastra0, 540, 1000, 1.0], [c.l1, 540, 1000, 1.0], [c.sc[1] + .5, 540, 900, 1.18]]); K.upd(t);
    tf(kr.g, 540, 1660, .78); kr.upd(t, { aR: 10, bR: 20, aL: 20, bL: 40, mood: 'calm', look: t > c.kyun0 && t < c.l1 ? -.6 : 0 });
    W.forEach((g, i) => { const u = appear(t, c.shastra0 + i * .12), fade = 1 - clamp((t - c.nahi0 - .3) / .5); vis(g, u * fade > .002); g.setAttribute('opacity', f3(fade));
      Tf(g, `translate(${WP[i][0]} ${f3(WP[i][1] + 10 * Math.sin(t * 2 + i) + (1 - fade) * 120)}) rotate(${WP[i][2] + (1 - fade) * 40}) scale(${f3(u * .8)})`); });
    const xu = appear(t, c.nahi0) * (1 - clamp((t - c.l1 + .2) / .3)); vis(X, xu > .002); Tf(X, `translate(540 900) scale(${f3(xu)})`);
    halo.setAttribute('opacity', f3(clamp((t - c.shakti1 + .2) / .6) * (.8 + .2 * Math.sin(t * 3))));
    titleAt(t1, t, c.maha - .1, c.shastra0 - .1); titleAt(t2, t, c.shastra0, c.l1 - .1); titleAt(t3, t, c.shakti1 - .1, 1e9); }; }

// B: Dwarka. Duryodhan and Arjun both come to ask for help
{ const s = mk(c.sc[1]); const p = s.cam; dwarkaSet(p);
  const du = feltHuman(p, DURYO), ar = feltHuman(p, ARJUN);
  const t1 = ribbonTitle(s.hud, 'UDYOG PARV', { sub: 'YUDDH SE PEHLE' }), t2 = ribbonTitle(s.hud, 'DWARKA', { fill: '#1E5C8A', sub: 'SAHAYATA KI MAANG' });
  const tgD = tag(s.hud, 'DURYODHAN', '#7A1420'), tgA = tag(s.hud, 'ARJUN', '#1E6A4E');
  s.upd = t => { camAt(p, t, [[c.sc[1], 540, 800, 1.15], [c.dur2 - .2, 540, 1000, 1.0], [c.le2, 540, 1040, 1.02]]);
    const wd = walk(t, c.dur2 - .4, c.arj2 + .6, -260, 300), wa = walk(t, c.arj2 - .4, c.sahay2 + .5, 1340, 780);
    tf(du.g, wd.x, 1640 + wd.bob, .56); du.upd(t, { aL: 8 + wd.sw, aR: 10 - wd.sw, bR: 20, mood: 'angry', look: .8 });
    tf(ar.g, wa.x, 1640 + wa.bob, .56); ar.upd(t, { aL: 8 + wa.sw, aR: 8 - wa.sw, mood: 'calm', look: -.8 });
    titleAt(tgD, t, c.dur2 + .3, c.dwarka - .2, 300, 1080, 1); titleAt(tgA, t, c.arj2 + .4, c.dwarka - .2, 780, 1080, 1);
    titleAt(t1, t, c.udyog - .1, c.dwarka - .1); titleAt(t2, t, c.dwarka - .1, 1e9); }; }

// C: Krishna's chamber. Asleep; Duryodhan at the head, Arjun at the feet. He wakes, sees Arjun first. The dialogue.
{ const s = mk(c.sc[2]); const p = s.cam; const R = chamberSet(p); couch(p);
  const sleep = feltHuman(p, { ...KRISHNA, weapon: null }); const kr = feltHuman(p, KRISHNA);
  const du = feltHuman(p, DURYO), ar = feltHuman(p, ARJUN); const spot = el('circle', { r: 300, fill: 'url(#gWhite)' }, p); const sp2 = el('circle', { r: 160, fill: 'url(#gWhite)' }, p);
  const zz = G(p); [0, 1, 2].forEach(i => TX(zz, i * 40, -i * 50, 'z', 40 + i * 12, '#E6E0FF', 'Poppins', 900));
  const t1 = ribbonTitle(s.hud, 'SHRI KRISHNA SO RAHE THE', { size: 46, fill: '#2A1E5A' }), t2 = ribbonTitle(s.hud, 'PEHLI NAZAR: ARJUN', { size: 50, fill: '#1E6A4E' });
  const t3 = ribbonTitle(s.hud, 'PEHLA ADHIKAAR MERA!', { size: 50, fill: '#7A1420', sub: 'DURYODHAN' }), t4 = ribbonTitle(s.hud, 'DONO KI SAHAYATA', { size: 54, fill: '#1E3A7A', sub: 'SHRI KRISHNA' });
  const tgS = tag(s.hud, 'SIRHANE', '#7A1420'), tgC = tag(s.hud, 'CHARANON KE PAAS', '#1E6A4E');
  s.upd = t => { camAt(p, t, [[c.sc[2], 540, 1100, 1.1], [c.dur3, 540, 1150, 1.0], [c.jaage, 540, 1150, 1.0], [c.l4 - .1, 540, 1150, 1.0], [c.l4 + .6, 250, 1150, 1.35], [c.l5 - .3, 250, 1150, 1.35], [c.l5 + .4, 560, 1100, 1.3], [c.isliye5, 560, 1100, 1.3], [c.le5, 540, 1150, 1.05]]);
    R.upd(t); const awake = clamp((t - c.jaage) / .5);
    tf(sleep.g, 880, 1200, .52, .52, -90); sleep.upd(t, { mood: 'sleep', aR: 0, aL: 0 }); show(sleep.g, t, -1, c.jaage + .3);
    tf(kr.g, 560, 1660, .6 * (.9 + .1 * awake)); vis(kr.g, awake > .01); kr.g.setAttribute('opacity', f3(awake));
    const kTalk = t > c.l5 && t < c.le5; kr.upd(t, { look: t < c.l4 ? 1 : t < c.l5 ? -1 : t < c.dekha ? -1 : t < c.isliye5 ? 1 : 0, mood: 'calm', talk: kTalk, aL: kTalk ? 40 + 10 * Math.sin(t * 2) : 16, bL: kTalk ? 60 : 30 });
    vis(zz, t < c.jaage); zz.setAttribute('opacity', f3(.5 + .5 * Math.sin(t * 3))); Tf(zz, `translate(${f3(320 + 10 * Math.sin(t))} ${f3(1000 - (t * 30) % 60)})`);
    const dTalk = t > c.l4 && t < c.le4; tf(du.g, 180, 1650, .55); du.upd(t, { look: 1, mood: t > c.dekha && t < c.isliye5 ? 'sad' : 'angry', talk: dTalk, aL: dTalk ? -10 : 8, aR: dTalk ? 60 + 15 * Math.sin(t * 3) : 10, bR: dTalk ? 50 : 20 });
    tf(ar.g, 920, 1650, .55); ar.upd(t, { look: -1, mood: 'calm', aL: -14, bL: -70, aR: -14, bR: -70 });
    const su = clamp((t - c.nazar) / .4) * (1 - clamp((t - c.l4 + .3) / .4)); vis(spot, su > .01); spot.setAttribute('opacity', f3(su * .7)); Tf(spot, 'translate(920 1360)');
    show(sp2, t, c.so3 - .2, c.dur3); Tf(sp2, 'translate(560 1150)');
    titleAt(tgS, t, c.sirhane, c.jaage, 200, 1060, 1); titleAt(tgC, t, c.charan, c.jaage, 880, 1060, 1);
    titleAt(t1, t, c.l3, c.nazar - .1); titleAt(t2, t, c.nazar, c.l4 - .1); titleAt(t3, t, c.adhikaar - .4, c.l5 - .1); titleAt(t4, t, c.isliye5, 1e9); }; }

// D: the choice. A vast Narayani army, or Krishna alone, unarmed. Arjun, the younger, chooses first.
{ const s = mk(c.sc[3]); const p = s.cam; const W = warmSet(p);
  const army = G(p); for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) soldier(army, 40 + i * 105 + (r % 2) * 50, 1170 + r * 140, .42 + r * .05, 1);
  const SB = sunburst(p, { r: 260 }); Tf(SB.g, 'translate(800 980)'); const kr = feltHuman(p, KRISHNA);
  const sw = G(p, { filter: 'url(#fShS)' }); const swi = sword(sw); const X = feltX(p, .8); const ar = feltHuman(p, ARJUN); const glow = el('circle', { r: 260, fill: 'url(#gWhite)' }, p);
  const tN = tag(s.hud, 'NARAYANI SENA', '#7A1420'), tK = tag(s.hud, 'AKELA KRISHNA', '#1E3A7A');
  const t1 = ribbonTitle(s.hud, 'EK YA DOOSRA?', { fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'SHASTRA NAHI UTHAUNGA', { size: 50, fill: '#7A1824' }), t3 = ribbonTitle(s.hud, 'PEHLE CHUNEGA ARJUN', { size: 52, fill: '#1E6A4E' });
  s.upd = t => { camAt(p, t, [[c.sc[3], 540, 1100, 1.1], [c.narayani, 300, 1250, 1.3], [c.doosri - .1, 300, 1250, 1.3], [c.akela, 780, 1150, 1.3], [c.uthaunga + .3, 780, 1150, 1.3], [c.l7 + .3, 540, 1150, 1.0]]); W(t); SB.upd(t);
    const au = appear(t, c.narayani - .2, .6); army.setAttribute('opacity', f3(clamp(au))); Tf(army, `translate(0 ${f3((1 - clamp(au)) * 80 + Math.sin(t * 6) * 2)})`);
    const ku = appear(t, c.doosri, .6); vis(kr.g, ku > .002); vis(SB.g, ku > .002); tf(kr.g, 800, 1640, .62 * ku, .62 * ku); kr.upd(t, { mood: 'calm', aR: 10, bR: 20, look: t > c.l7 ? -1 : 0 });
    const su = appear(t, c.shastra6 - .2); vis(sw, su > .002); tf(sw, 960, 1250, .8 * su, .8 * su, 20); const xu = appear(t, c.shastra6 + .3); vis(X, xu > .002); Tf(X, `translate(960 1150) scale(${f3(xu * .8)})`);
    const aru = appear(t, c.l7, .5); vis(ar.g, aru > .002); vis(glow, aru > .002); tf(ar.g, 470, 1720, .5 * aru, .5 * aru); Tf(glow, 'translate(470 1450)'); glow.setAttribute('opacity', f3(.6 * aru)); ar.upd(t, { mood: 'calm', look: 1 });
    titleAt(tN, t, c.narayani, c.l7, 290, 1050, 1); titleAt(tK, t, c.akela - .2, c.l7, 800, 760, 1);
    titleAt(t1, t, c.sc[3] + .2, c.shastra6 - .1); titleAt(t2, t, c.shastra6, c.l7 - .1); titleAt(t3, t, c.chhote, 1e9); }; }

// E: Arjun: "Keshav, mujhe keval aap chahiye."
{ const s = mk(c.sc[4]); const p = s.cam; const R = chamberSet(p);
  const kr = feltHuman(p, KRISHNA), ar = feltHuman(p, ARJUN); const glow = el('circle', { cx: 700, cy: 1000, r: 420, fill: 'url(#gWhite)' }, p);
  const PET = embers(p, 30, 33, { col: '#F28AB2', r: 6, h: 1500, y0: 200 });
  const t1 = ribbonTitle(s.hud, 'KESHAV!', { fill: '#1E6A4E' }), t2 = ribbonTitle(s.hud, 'MUJHE KEVAL AAP CHAHIYE', { size: 46, fill: '#1E3A7A', sub: 'ARJUN' });
  s.upd = t => { camAt(p, t, [[c.sc[4], 540, 1150, 1.1], [c.aap, 560, 1180, 1.25], [c.sc[5] + .5, 560, 1180, 1.3]]); R.upd(t); PET(t);
    glow.setAttribute('opacity', f3(clamp((t - c.aap + .2) / .5) * .8)); tf(kr.g, 720, 1660, .6); kr.upd(t, { mood: t > c.aap ? 'happy' : 'calm', look: -1, aL: t > c.aap ? 60 : 16, bL: t > c.aap ? 30 : 30 });
    const bow = clamp((t - c.l8) / .5); tf(ar.g, 330, 1680, .56, .56, 8 * bow); ar.upd(t, { mood: 'calm', look: 1, talk: t < c.aap + .4, aL: -16 * bow, bL: -78 * bow, aR: -16 * bow, bR: -78 * bow, tilt: 6 * bow });
    titleAt(t1, t, c.l8, c.mujhe - .1); titleAt(t2, t, c.mujhe, 1e9); }; }

// F: Duryodhan happily leaves with the whole army
{ const s = mk(c.sc[5]); const p = s.cam; dwarkaSet(p);
  const kr = feltHuman(p, KRISHNA), ar = feltHuman(p, ARJUN), du = feltHuman(p, DURYO); const march = G(p); const S2 = [];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) S2.push(soldier(march, 0, 0, .44 + r * .06, -1));
  const t1 = ribbonTitle(s.hud, 'POORI SENA DURYODHAN KO', { size: 46, fill: '#7A1420' }), t2 = ribbonTitle(s.hud, 'KHUSHI KHUSHI WAPAS', { size: 50, fill: '#4A1E10' });
  s.upd = t => { camAt(p, t, [[c.sc[5], 600, 1100, 1.0], [c.l10, 420, 1150, 1.05]]);
    tf(kr.g, 900, 1500, .42); kr.upd(t, { mood: 'happy', look: -1 }); tf(ar.g, 1010, 1520, .42); ar.upd(t, { mood: 'calm', look: -1 });
    const w = walk(t, c.l9 + .1, c.l10 + 1, 640, -240); tf(du.g, w.x, 1680 + w.bob, -.58, .58); du.upd(t, { mood: 'happy', aL: 8 + w.sw, aR: 10 - w.sw, look: -1 });
    S2.forEach((e, i) => { const r = i / 6 | 0, k = i % 6; const st = c.l9 + k * .08; const x = lerp(1250 + k * 150, 380 + k * 150, E.ioQ(inv(st, st + 2.6, t))) - Math.max(0, t - st - 2.6) * 160; const bob = -Math.abs(Math.sin(t * 7 + k)) * 10;
      e.setAttribute('transform', `translate(${f3(x + r * 60)} ${f3(1560 + r * 110 + bob)}) scale(${f3(-(.44 + r * .06))} ${f3(.44 + r * .06)})`); });
    titleAt(t1, t, c.l9 + .2, c.laut - .1); titleAt(t2, t, c.laut - .1, 1e9); }; }

// G: justice to both sides. Who wanted power, who wanted guidance.
{ const s = mk(c.sc[6]); const p = s.cam; const W = warmSet(p); const SB = sunburst(p, { r: 300 }); Tf(SB.g, 'translate(540 860)');
  const kr = feltHuman(p, KRISHNA); const sc = feltScale(p);
  [0, 1, 2].forEach(i => soldier(sc.L, -70 + i * 60, 236, .2)); const swd = G(sc.L); sword(swd); Tf(swd, 'translate(-20 200) rotate(-70) scale(.5)');
  const lp = lamp(sc.R, { scale: .7, seed: 51, glow: 200 }); Tf(lp.g, 'translate(-30 236)'); const fl = G(sc.R); flute(fl); Tf(fl, 'translate(60 160) rotate(30) scale(.7)');
  const tS = tag(s.hud, 'SHAKTI', '#7A1420'), tM = tag(s.hud, 'MAARGDARSHAN', '#1E3A7A');
  const t1 = ribbonTitle(s.hud, 'DONO KE SAATH NYAY', { size: 54, fill: '#4A1E10' }), t2 = ribbonTitle(s.hud, 'CHUNAAV NE BATAYA', { size: 54, fill: '#1E3A7A' });
  s.upd = t => { camAt(p, t, [[c.sc[6], 540, 1050, 1.12], [c.nyay, 540, 1100, 1.0], [c.kise1, 540, 1150, 1.0], [c.kise2, 600, 1150, 1.05], [c.sc[7] + .5, 600, 1150, 1.1]]); W(t); SB.upd(t);
    tf(kr.g, 540, 1500, .5); kr.upd(t, { mood: 'calm', look: t > c.kise2 ? 1 : t > c.kise1 ? -1 : 0, aL: 70, bL: 20, aR: 70, bR: 20 });
    const tilt = t < c.nyay ? 8 * Math.sin(t * 3) * clamp((c.nyay - t) / 1.5) : t < c.shakti10 ? 0 : lerp(0, -6, E.ioC(inv(c.shakti10, c.maarg + .5, t)));
    tf(sc.g, 540, 1720, 1); sc.upd(t, tilt); lp.upd(t, t > c.maarg - .2 ? 1.2 : .7);
    titleAt(tS, t, c.shakti10 - .1, 1e9, 240, 1560, 1); titleAt(tM, t, c.maarg - .1, 1e9, 840, 1560, 1);
    titleAt(t1, t, c.l10, c.chunaav - .1); titleAt(t2, t, c.chunaav, 1e9); }; }

// H: no weapon, but Arjun's charioteer. The Gita, on that very chariot. Wars are won by the right direction.
{ const s = mk(c.sc[7]); const p = s.cam; const K = kuruSet(p, 'url(#skyDawn)');
  const ch = feltChariot(p); const ar = feltHuman(ch.seat, ARJUN), kr = feltHuman(ch.seat, KRISHNA);
  const h1 = feltHorse(p, { col: '#E8E4DA' }), h2 = feltHorse(p, {});
  const rein = el('path', { d: '', fill: 'none', stroke: '#6A3A1C', 'stroke-width': 4 }, p);
  const book = G(p, { filter: 'url(#fShS)' }); el('circle', { r: 200, fill: 'url(#gWhite)' }, book); felt(book, 'M-110 -60 Q-55 -84 0 -60 Q55 -84 110 -60 L110 70 Q55 50 0 74 Q-55 50 -110 70Z', '#F2E2B8', { inset: 8, stitch: '#B8945A' }); seam(book, 'M0 -60 L0 70', '#B8945A', { sw: 3 }); TX(book, 0, 18, 'GITA', 36, '#A8202E');
  const rays = rayFan(p, 540, 700, { op: 0, n: 16, len: 900, col: '#FFF4D6' }); const raysG = p.lastChild;
  const arrow = G(p); felt(arrow, 'M-40 0 L40 0 L40 -260 L100 -260 L0 -400 L-100 -260 L-40 -260Z', '#FFD27A', { inset: 8, stitch: '#FFF4D6' });
  const t1 = ribbonTitle(s.hud, 'ARJUN KE SAARTHI', { size: 54, fill: '#1E3A7A' }), t2 = ribbonTitle(s.hud, 'GITA KA UPDESH', { size: 56, fill: '#7A1824' }), t3 = ribbonTitle(s.hud, 'SAHI DISHA SE JEET', { size: 54, fill: '#1E6A4E' }), t4 = ribbonTitle(s.hud, 'JAI SHRI KRISHNA', { size: 60, fill: '#7A1824' });
  s.upd = t => { camAt(p, t, [[c.sc[7], 600, 1300, 1.2], [c.saarthi, 600, 1300, 1.12], [c.gita - .3, 580, 1200, 1.02], [c.l12, 560, 1180, 1.0], [c.sahi, 540, 1100, .96], [c.D, 540, 1080, .94]]); K.upd(t);
    const sunY = lerp(1200, 860, E.ioQ(inv(c.l12 - 1, c.disha + 1, t))); Tf(K.sun, `translate(540 ${f3(sunY)})`);
    const run = t > c.l12 ? .6 : .9;
    tf(h2.g, 770, 1500, .72); h2.upd(t + .3, run); tf(h1.g, 820, 1550, .78); h1.upd(t, run);
    const CX = 300, CY = 1700, CS = 1.08; tf(ch.g, CX, CY, CS); ch.upd(t, run * .8);
    tf(ar.g, -110, -230, .5); ar.upd(t, { mood: t > c.gita ? 'calm' : 'sad', look: 1, aR: 20, bR: 50, tilt: t > c.gita ? 0 : 6 });
    tf(kr.g, 110, -220, .44); kr.upd(t, { mood: 'calm', look: t > c.gita && t < c.l12 ? -1 : 1, aR: 70, bR: 30, aL: t > c.gita && t < c.l12 ? 80 : 30, bL: 40, talk: t > c.gita && t < c.l12 });
    rein.setAttribute('d', `M${f3(CX + CS * (110 + .44 * 150))} ${f3(CY + CS * (-220 - .44 * 420))} Q870 1330 1020 1400`);
    const bu = appear(t, c.gita - .2, .6) * (1 - clamp((t - c.l12 - .2) / .4)); vis(book, bu > .002); Tf(book, `translate(560 ${f3(860 + 10 * Math.sin(t * 2))}) scale(${f3(bu)})`);
    raysG.setAttribute('opacity', f3(bu * .35)); rays(t);
    const au = appear(t, c.sahi - .1, .6); vis(arrow, au > .002); Tf(arrow, `translate(540 ${f3(1140 - 20 * Math.sin(t * 3))}) scale(${f3(au * .9)})`);
    titleAt(t1, t, c.saarthi - .2, c.gita - .1); titleAt(t2, t, c.gita - .1, c.l12 - .1); titleAt(t3, t, c.sahi - .1, c.vend + .2); titleAt(t4, t, c.vend + .2, 1e9); }; }

// ---------- overlays, captions, frame driver
vignette(); const GR = grain(); const caps = karaoke(c.words, { y: 1330 });
const XF = .45;
window.renderAt = t => { SCN.forEach((s, i) => { const t0 = s.t0, t1 = i + 1 < SCN.length ? SCN[i + 1].t0 + XF : 1e9, on = t >= t0 && t < t1; vis(s.g, on); if (!on) return;
    const u = i > 0 ? clamp((t - t0) / XF) : 1; s.g.setAttribute('opacity', f3(E.ioQ(u))); setBlur(s.g, 1 - u); s.upd(t); });
  GR(t); caps(t, THUMB); };
window.renderAt(0); window.__ready = true;
})();
