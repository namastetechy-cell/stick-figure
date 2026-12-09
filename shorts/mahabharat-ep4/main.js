// Mahabharat EP-4: the sarp-yagya where the katha was first told — flat vector + shape morph
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const J = await (await fetch('/demos/vyas4/words.json')).json();
const { buildCues } = await import('/demos/vyas4/cues.mjs');
const c = buildCues(J);
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };
const THUMB = new URLSearchParams(location.search).get('thumb') === '1';

Object.assign(SH, {
  crown: 'M-95 55 L-95 -25 L-50 15 L0 -65 L50 15 L95 -25 L95 55Z',
  bow: ribbon(fnPts(u => [55 * Math.sin(Math.PI * u) - 25, -115 + 230 * u]), u => 10 + 18 * Math.sin(Math.PI * u)),
  lotus: polar(a => 58 + 50 * Math.abs(Math.cos(2.5 * (a + Math.PI / 2))), 1.15, .85),
  wave: ribbon(fnPts(u => [-180 + 360 * u, 30 * Math.sin(u * Math.PI * 4)]), () => 36),
  drape: ribbon(fnPts(u => [-80 + 160 * u, 125 * Math.sin(Math.PI * u) + 18 * Math.sin(u * Math.PI * 6)], 120), u => 22 * (u > .9 ? 1.5 : 1)),
  snakeS: ribbon(fnPts(u => [-90 + 180 * u, 18 * Math.sin(u * Math.PI * 2.5)], 60), u => 16 - 6 * Math.abs(u - .6), 14),
});

// ---------- new characters
function Boy(p, o = {}) { const g = G(p); const sk = o.skin || '#C98B5E', rb = o.robe || '#E8762B';
  for (const s of [-1, 1]) { el('path', { d: `M${s * 30} -200 L${s * 36} -18`, stroke: sk, 'stroke-width': 34, 'stroke-linecap': 'round' }, g); el('ellipse', { cx: s * 44, cy: -10, rx: 32, ry: 13, fill: sk }, g); }
  el('path', { d: 'M-80 -262 L80 -262 L96 -140 Q50 -118 0 -150 Q-50 -118 -96 -140Z', fill: rb }, g); el('path', { d: 'M-80 -262 L80 -262 L82 -246 L-82 -246Z', fill: '#C95F1C' }, g);
  const pose = o.pose || 'namaste'; const arms = G(g);
  if (pose === 'curse') { el('path', { d: 'M-60 -385 L-122 -462 L-112 -552', fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, arms); el('ellipse', { cx: -112, cy: -575, rx: 24, ry: 32, fill: sk }, arms); el('path', { d: 'M62 -385 Q96 -320 86 -252', fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round' }, arms); el('circle', { cx: 86, cy: -244, r: 20, fill: sk }, arms); }
  el('path', { d: 'M-70 -400 Q-86 -330 -78 -258 L78 -258 Q86 -330 70 -400 Q0 -420 -70 -400Z', fill: sk }, g);
  el('path', { d: 'M-55 -402 Q0 -330 72 -262', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4 }, g);
  for (let i = 0; i < 9; i++) { const q = cub([-48, -404], [-20, -350], [20, -350], [48, -404])(i / 8); el('circle', { cx: q[0], cy: q[1], r: 6, fill: '#6B3A22' }, g); }
  if (pose === 'namaste') { for (const s of [-1, 1]) el('path', { d: `M${s * 62} -385 Q${s * 98} -318 ${s * 14} -322`, fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round' }, g); el('ellipse', { cx: 0, cy: -345, rx: 17, ry: 38, fill: sk, stroke: '#A86F48', 'stroke-width': 3 }, g); }
  const glow = hl(g, -112, -580, 110, 'haloR'); vis(glow, pose === 'curse');
  const head = G(g);
  for (const s of [-1, 1]) el('ellipse', { cx: s * 64, cy: 0, rx: 12, ry: 20, fill: sk }, head);
  el('ellipse', { cx: 0, cy: 0, rx: 66, ry: 74, fill: sk }, head);
  el('path', { d: 'M-70 -6 Q-74 -84 0 -86 Q74 -84 70 -6 Q58 -58 0 -60 Q-58 -58 -70 -6Z', fill: '#1E1414' }, head); el('circle', { cx: 0, cy: -88, r: 28, fill: '#1E1414' }, head);
  const eyes = eyePair(head, 25, -4, 12, 11);
  const ang = o.angry; for (const s of [-1, 1]) el('path', { d: ang ? `M${s * 12} -22 L${s * 40} -32` : `M${s * 12} -28 Q${s * 26} -36 ${s * 40} -28`, fill: 'none', stroke: '#1E1414', 'stroke-width': 6, 'stroke-linecap': 'round' }, head);
  el('path', { d: 'M-14 -48 L14 -48', stroke: '#FFFFFF', 'stroke-width': 4 }, head); el('circle', { cx: 0, cy: -40, r: 5, fill: RUBY }, head);
  const smile = el('path', { d: 'M-16 32 Q0 44 16 32', fill: 'none', stroke: '#6E3A2A', 'stroke-width': 5, 'stroke-linecap': 'round' }, head);
  const mo = el('ellipse', { cx: 0, cy: 36, rx: 12, ry: 6, fill: '#5A2222' }, head);
  const o2 = { g, head, glow }; o2.upd = (t, s = {}) => { eyes(t + .4, s.look || 0); vis(smile, !s.talk); vis(mo, !!s.talk); mo.setAttribute('ry', f3(4 + 8 * Math.abs(Math.sin(t * 12)))); Tf(head, `translate(0 ${f3(-470 + 3 * Math.sin(t * 1.8))})`); glow.setAttribute('opacity', f3(.6 + .4 * Math.sin(t * 9))); };
  return o2; }

function King(p, o = {}) { const g = G(p); const sk = o.skin || '#C98B5E', rb = o.robe || '#7A1E3A';
  for (const s of [-1, 1]) el('ellipse', { cx: s * 70, cy: -18, rx: 46, ry: 18, fill: '#8C5A34' }, g);
  el('path', { d: 'M-92 -335 L92 -335 L108 -30 L36 -30 L0 -210 L-36 -30 L-108 -30Z', fill: '#F1E3C6' }, g); el('path', { d: 'M-92 -335 L92 -335 L94 -312 L-94 -312Z', fill: GOLD }, g);
  const bow = G(g); if (o.bow) { el('path', { d: 'M-175 -640 Q-95 -420 -175 -200', fill: 'none', stroke: '#7A4A22', 'stroke-width': 14, 'stroke-linecap': 'round' }, bow); el('path', { d: 'M-175 -640 L-175 -200', stroke: '#DDD', 'stroke-width': 3 }, bow); }
  el('path', { d: 'M-106 -565 Q-122 -440 -100 -330 L100 -330 Q122 -440 106 -565 Q0 -590 -106 -565Z', fill: rb }, g);
  el('path', { d: 'M-104 -350 L104 -350', stroke: GOLD, 'stroke-width': 18 }, g); el('path', { d: 'M-86 -560 Q0 -470 86 -560', fill: 'none', stroke: GOLD, 'stroke-width': 12 }, g); el('circle', { cx: 0, cy: -495, r: 14, fill: RUBY, stroke: GOLD, 'stroke-width': 4 }, g);
  for (const s of [-1, 1]) { el('path', { d: `M${s * 104} -548 Q${s * 150} -450 ${s * 150} -360`, fill: 'none', stroke: sk, 'stroke-width': 36, 'stroke-linecap': 'round' }, g); el('circle', { cx: s * 150, cy: -350, r: 23, fill: sk }, g); el('ellipse', { cx: s * 132, cy: -500, rx: 20, ry: 8, fill: GOLD }, g); }
  const head = G(g);
  el('ellipse', { cx: 0, cy: -20, rx: 76, ry: 72, fill: '#1E1414' }, head);
  el('ellipse', { cx: 0, cy: 0, rx: 66, ry: 78, fill: sk }, head);
  for (const s of [-1, 1]) { el('ellipse', { cx: s * 66, cy: 6, rx: 11, ry: 19, fill: sk }, head); el('circle', { cx: s * 68, cy: 32, r: 10, fill: GOLD }, head); }
  const eyes = eyePair(head, 26, -8, 12, 10);
  const bN = G(head), bA = G(head); for (const s of [-1, 1]) { el('path', { d: `M${s * 12} -28 Q${s * 28} -36 ${s * 44} -28`, fill: 'none', stroke: '#1E1414', 'stroke-width': 6, 'stroke-linecap': 'round' }, bN); el('path', { d: `M${s * 10} -22 L${s * 44} -36`, fill: 'none', stroke: '#1E1414', 'stroke-width': 7, 'stroke-linecap': 'round' }, bA); }
  if (o.mustache !== false) el('path', { d: 'M-38 32 Q-18 20 0 30 Q18 20 38 32 Q46 24 50 16 Q42 40 18 38 Q0 42 -18 38 Q-42 40 -50 16 Q-46 24 -38 32Z', fill: '#1E1414' }, head);
  const mo = el('path', { d: 'M-12 52 Q0 58 12 52', fill: 'none', stroke: '#6E3A2A', 'stroke-width': 4, 'stroke-linecap': 'round' }, head);
  el('rect', { x: -72, y: -82, width: 144, height: 24, rx: 10, fill: GOLDD }, head);
  el('path', { d: 'M-68 -72 L-52 -200 Q0 -240 52 -200 L68 -72Z', fill: GOLD }, head); el('circle', { cx: 0, cy: -132, r: 15, fill: o.gem || '#2E9C6B', stroke: GOLDL, 'stroke-width': 4 }, head); el('circle', { cx: 0, cy: -232, r: 11, fill: GOLD }, head);
  const o2 = { g, head }; o2.upd = (t, s = {}) => { eyes(t + .9, s.look || 0); vis(bN, !s.angry); vis(bA, !!s.angry); mo.setAttribute('d', s.angry ? 'M-12 56 Q0 48 12 56' : 'M-12 52 Q0 58 12 52'); Tf(head, `translate(0 ${f3(-645 + 2 * Math.sin(t * 1.6))})`); };
  return o2; }

function Ganga(p) { const g = G(p); const sk = '#F2C29B';
  const halo = hl(g, 0, -600, 330, 'haloB');
  el('path', { d: SH.wave, fill: '#3A8DDE', transform: 'translate(0 8) scale(.9 .8)' }, g); el('ellipse', { cx: 0, cy: 10, rx: 170, ry: 22, fill: '#5AA9F0' }, g);
  el('path', { d: 'M-80 -640 Q-120 -520 -100 -420 L100 -420 Q120 -520 80 -640Z', fill: '#1E1414' }, g);
  el('path', { d: 'M-124 -10 Q-112 -250 -82 -385 L82 -385 Q112 -250 124 -10Z', fill: '#EAF5FF' }, g); el('path', { d: 'M-124 -10 L124 -10 L120 -40 L-120 -40Z', fill: '#3A8DDE' }, g);
  for (const x of [-40, 0, 40]) el('path', { d: `M${x} -370 L${x * 1.4} -50`, stroke: '#C9E2F7', 'stroke-width': 5 }, g);
  el('path', { d: 'M-72 -560 Q-80 -470 -80 -385 L80 -385 Q80 -470 72 -560 Q0 -578 -72 -560Z', fill: sk }, g);
  el('path', { d: 'M-74 -555 Q0 -530 74 -555 L76 -470 Q0 -450 -78 -470Z', fill: '#3A8DDE' }, g);
  el('path', { d: 'M-80 -560 Q10 -480 96 -300 Q110 -200 86 -60 L120 -60 Q130 -250 100 -420 Q40 -560 -40 -580Z', fill: '#5AA9F0', opacity: .9 }, g);
  el('path', { d: 'M-70 -548 Q-130 -470 -110 -400', fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round' }, g); el('ellipse', { cx: -112, cy: -420, rx: 20, ry: 26, fill: sk }, g);
  const kal = G(g); el('path', { d: 'M-34 -10 Q-44 -60 0 -66 Q44 -60 34 -10 Q0 6 -34 -10Z', fill: GOLD }, kal); el('rect', { x: -16, y: -84, width: 32, height: 20, rx: 6, fill: GOLDD }, kal); el('path', { d: 'M-10 -84 Q0 -120 10 -84', fill: '#2E9C6B' }, kal); Tf(kal, 'translate(-112 -400)');
  el('path', { d: 'M70 -548 Q140 -500 150 -580', fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round' }, g); el('ellipse', { cx: 150, cy: -600, rx: 22, ry: 28, fill: sk }, g);
  const head = G(g);
  el('ellipse', { cx: 0, cy: -10, rx: 72, ry: 78, fill: '#1E1414' }, head);
  el('ellipse', { cx: 0, cy: 0, rx: 58, ry: 68, fill: sk }, head);
  for (const s of [-1, 1]) { el('circle', { cx: s * 58, cy: 26, r: 10, fill: GOLD }, head); el('path', { d: `M${s * 30 - 12} -6 Q${s * 30} 4 ${s * 30 + 12} -6`, fill: 'none', stroke: '#3A2418', 'stroke-width': 5, 'stroke-linecap': 'round' }, head); }
  el('circle', { cx: 0, cy: -30, r: 6, fill: RUBY }, head); el('path', { d: 'M-14 32 Q0 42 14 32', fill: 'none', stroke: '#B0504A', 'stroke-width': 5, 'stroke-linecap': 'round' }, head);
  el('path', { d: 'M-60 -50 Q0 -80 60 -50 L52 -66 Q0 -92 -52 -66Z', fill: GOLD }, head); el('path', { d: 'M-40 -62 L-30 -118 L-12 -80 L0 -132 L12 -80 L30 -118 L40 -62Z', fill: GOLD }, head); el('circle', { cx: 0, cy: -86, r: 9, fill: '#3A8DDE' }, head);
  const o2 = { g, halo, head }; o2.upd = t => { halo.setAttribute('opacity', f3(.8 + .2 * Math.sin(t * 2))); Tf(head, `translate(0 ${f3(-640 + 3 * Math.sin(t * 1.4))})`); }; return o2; }

// falling snakes into a fire (stylised, they dissolve into the glow)
function snakeRain(p, n, tx, ty, seed) { const S_ = []; for (let i = 0; i < n; i++) { const r = rng(seed + i); const e = G(p); el('path', { d: SH.snakeS, fill: r() > .5 ? '#3FA45B' : '#2E8A6E', stroke: '#1E5A3A', 'stroke-width': 3 }, e); el('circle', { cx: 92, cy: -2, r: 3.5, fill: '#FFD400' }, e);
    S_.push({ e, x0: 120 + r() * 840, y0: 380 + r() * 160, ph: r(), sp: 1.3 + r() * .6, dx: (r() - .5) * 120 }); }
  return (t, on) => S_.forEach(s => { if (!on) { vis(s.e, false); return; } const u = ((t / s.sp) + s.ph) % 1; const x = lerp(s.x0, tx + s.dx, u), y = lerp(s.y0, ty, E.inQ(u)) - 120 * Math.sin(Math.PI * u) * .4;
    const a = Math.atan2(ty - s.y0 + 1, tx + s.dx - s.x0) * 180 / Math.PI; vis(s.e, true); s.e.setAttribute('opacity', f3(Math.min(1, u * 6) * (1 - inv(.8, 1, u)))); tf(s.e, x, y, .55, .55 * (1 + .15 * Math.sin(t * 14 + s.ph * 9)), a); }); }
const tag = (p, s, col = INK, fg = '#FFFFFF') => pill(p, s, 32, col, fg);
const sageO = { shamik: { skin: '#A8714E', robe: '#C9762E', robeL: '#DE9450', beard: '#E9E5DC', hair: '#D9D3C7' }, vaish: { skin: '#8A5A3C', robe: '#E39A3B', robeL: '#F2B860', beard: '#2B2222', hair: '#2B2222' } };

// ---------- SCENES
// S0: the katha first told — at a yagya where serpents fell into the fire
{ const s = scene('url(#skyNight)'); const p = s.g; for (let i = 0; i < 60; i++) { const r = rng(i + 5); el('circle', { cx: r() * 1080, cy: r() * 1200, r: 1.5 + r() * 3, fill: '#FFFFFF', opacity: .3 + r() * .6 }, p); }
  el('path', { d: 'M-60 1280 Q540 1200 1140 1280 L1140 2000 L-60 2000Z', fill: '#241E46' }, p);
  const gl = hl(p, 540, 1150, 420, 'haloR'); const kd = Kund(G(p)); const rain = snakeRain(G(p), 12, 540, 1060, 11);
  const mk = mkMorph(p, ['book', 'flame1', 'qmark'], [0, c.yagya0, c.kyun], GOLD, { stroke: '#FFFFFF', sw: 7 }); const bt = G(p); TX(bt, 0, 12, 'MAHABHARAT', 30, '#5A1420');
  const qd = el('circle', { r: 24, fill: RUBY, stroke: '#FFFFFF', 'stroke-width': 7 }, p);
  const ph = pill(p, 'PEHLI BAAR KATHA', 50, '#FFD400', INK), sy = pill(p, 'HAZAARON NAAG!', 50, RUBY, '#FFFFFF');
  s.upd = t => { kd.upd(t); pp(kd.g, 540, 1290, t, .2, 1e9, 1.45); gl.setAttribute('opacity', f3(.6 + .3 * Math.sin(t * 8) * Math.sin(t * 5.1)));
    rain(t, t > c.jahan - .2);
    mk.upd(t); const k = Math.min(1, E.outB(inv(0, .45, t))); mk.e.setAttribute('fill', t < c.yagya0 - M ? GOLD : t < c.kyun - M ? cmix(GOLD, '#FF8A3D', inv(c.yagya0 - M, c.yagya0, t)) : cmix('#FF8A3D', RUBY, inv(c.kyun - M, c.kyun, t)));
    tf(mk.e, 540, 650, 1.35 * k * (t > c.kyun - M ? lerp(1, 1.4, inv(c.kyun - M, c.kyun, t)) : 1));
    pp(bt, 540, 650, t, .3, c.yagya0 - M, 1.25); vis(qd, t > c.kyun - .1); tf(qd, 540, 650 + 95 * 1.35 * 1.4, E.outB(inv(c.kyun - .1, c.kyun + .3, t)) * 1.35);
    pp(ph, 540, 460, t, c.pehli0, c.jahan, 1); pp(sy, 540, 460, t, c.naag, c.kyun - M, 1); };
}
// S1: lineage — Arjun -> Parikshit -> Janamejay
{ const s = scene('#1B1035', 540, 900); const p = s.g; for (let i = 0; i < 9; i++) { const r = rng(i + 40); el('circle', { cx: r() * 1080, cy: 300 + r() * 1100, r: 120 + r() * 160, fill: '#2A1B52', opacity: .5 }, p); }
  el('path', { d: 'M-60 1290 Q540 1240 1140 1290 L1140 2000 L-60 2000Z', fill: '#140B28' }, p);
  const j = Janamejay(G(p)); const jt = tag(p, 'RAJA JANAMEJAY', '#2C4A9E');
  const MY = [540, 820, 1100], MX = 230; const med = MY.map(y => { const g = G(p); el('circle', { r: 92, fill: '#2A1B52', stroke: GOLD, 'stroke-width': 8 }, g); return g; });
  const links = [drawLine(p, `M${MX} 632 L${MX} 728`, GOLD, 6), drawLine(p, `M${MX} 912 L${MX} 1008`, GOLD, 6)]; const arc = drawLine(p, 'M150 560 Q20 820 150 1080', '#FFD400', 5); arc.setAttribute('stroke-dasharray', '1 1');
  const names = ['ARJUN', 'PARIKSHIT', 'JANAMEJAY'].map((n, i) => tag(p, n, i === 2 ? RUBY : '#4A3A80')); const rel = [tag(p, 'POTA', '#FFD400', INK), tag(p, 'PUTRA', '#FFD400', INK)]; const pp3 = pill(p, 'ARJUN KE PARPOTE', 40, '#FFD400', INK);
  const statics = ['bow', 'crown'].map((n, i) => el('path', { d: SH[n], fill: GOLD, opacity: .55, transform: `translate(${MX} ${MY[i]}) scale(.62)` }, p));
  const tok = mkMorph(p, ['bow', 'crown', 'flame1'], [0, c.parik1, c.putra1], GOLD, { stroke: '#FFFFFF', sw: 6 });
  s.upd = t => { divine(j.g, 770, 1290, t, c.janam1 - .3, 1e9, .6); j.upd(t); pp(jt, 770, 1480, t, c.janam1, 1e9, 1);
    med.forEach((m, i) => pp(m, MX, MY[i], t, [c.arjun, c.parik1, c.putra1][i] - .35, 1e9, 1)); names.forEach((n, i) => pp(n, MX, MY[i] + 128, t, [c.arjun, c.parik1, c.putra1][i] - .2, 1e9, .9));
    drawAt(links[0], t, c.parik1 - .5, .4); drawAt(links[1], t, c.putra1 - .5, .4); pp(rel[0], MX + 130, 680, t, c.parik1, 1e9, .85); pp(rel[1], MX + 130, 960, t, c.putra1, 1e9, .85);
    drawAt(arc, t, c.parpote - .2, .6); pp(pp3, 560, 470, t, c.parpote, 1e9, 1);
    vis(statics[0], t > c.parik1 - .1); vis(statics[1], t > c.putra1 - .1);
    const on = t > c.arjun; vis(tok.e, on); tok.upd(t); const a = E.ioC(inv(c.parik1 - M, c.parik1, t)), b = E.ioC(inv(c.putra1 - M, c.putra1, t));
    tf(tok.e, MX, lerp(lerp(MY[0], MY[1], a), MY[2], b), .62 * Math.min(1, E.outB(inv(c.arjun, c.arjun + .35, t)))); tok.e.setAttribute('fill', t > c.putra1 - M ? cmix(GOLD, '#FF8A3D', b) : GOLD); };
}
// S2: Parikshit, in anger, drapes a dead snake on the silent Rishi Shamik
{ const s = scene('#2F4A33', 540, 900); const p = s.g; for (const [x, y, k] of [[90, 1250, 1.3], [990, 1230, 1.4], [600, 1200, .9]]) tree(p, x, y, k, '#2E6B3E', '#245A33');
  el('path', { d: 'M-60 1270 Q540 1200 1140 1270 L1140 2000 L-60 2000Z', fill: '#3E5E36' }, p);
  const sh = Vyas(G(p), sageO.shamik); const pk = King(G(p), { bow: true, robe: '#7A1E3A' }); const ra = hl(p, 0, 0, 260, 'haloR');
  const mk = mkMorph(p, ['knot', 'drape'], [0, c.saanp], RUBY, { stroke: '#FFFFFF', sw: 5 });
  const ap = pill(p, 'ADI PARV', 50, '#FFD400', INK), kr = pill(p, 'KRODH', 54, RUBY, '#FFFFFF'), mv = tag(p, 'MAUN VRAT', '#FFFFFF', INK), ms = pill(p, 'MARA HUA SAANP', 48, '#7D8C6A', '#FFFFFF');
  const t1 = tag(p, 'RISHI SHAMIK', '#C9762E'), t2 = tag(p, 'RAJA PARIKSHIT', '#7A1E3A');
  s.upd = t => { divine(sh.g, 330, 1300, t, c.sc[2] + .05, 1e9, .68); sh.upd(t, { closed: 1 }); pp(t1, 330, 1480, t, c.shamik, 1e9, 1);
    const ent = E.outC(inv(c.parik2 - .3, c.parik2 + .4, t)); vis(pk.g, t > c.parik2 - .3); tf(pk.g, lerp(1180, 820, ent), 1300, .6); pk.upd(t, { angry: t > c.krodh - .2, look: -.6 }); pp(t2, 820, 1480, t, c.parik2 + .1, 1e9, 1);
    vis(ra, t > c.krodh - .2 && t < c.daal + .4); ra.setAttribute('opacity', f3(.7 * inv(c.krodh - .2, c.krodh + .2, t) * (.8 + .2 * Math.sin(t * 12)))); Tf(ra, 'translate(820 1000)');
    pp(ap, 540, 470, t, c.l2, c.krodh - .1, 1); pp(kr, 540, 470, t, c.krodh, c.mara - .1, 1); pp(ms, 540, 470, t, c.mara, 1e9, 1); pp(mv, 330, 790, t, c.maun, 1e9, 1);
    const on = t > c.krodh - M - .1; vis(mk.e, on); mk.upd(t); mk.e.setAttribute('fill', cmix(RUBY, '#7D8C6A', inv(c.saanp - M, c.saanp, t)));
    const mv2 = E.ioC(inv(c.saanp, c.daal, t)); if (on) tf(mk.e, lerp(820, 330, mv2), lerp(690, 1300 - .68 * 400, mv2), Math.min(1, E.outB(inv(c.krodh - M - .1, c.krodh - M + .3, t))) * lerp(.85, .62, mv2), undefined, 6 * Math.sin(t * 18) * (t < c.saanp - M ? 1 : 0)); };
}
// S3: Shringi's curse — seven days, Takshak, and it came true
{ const s = scene('url(#skyWar)', 300, 900); const p = s.g; el('path', { d: 'M-60 1270 Q540 1210 1140 1270 L1140 2000 L-60 2000Z', fill: '#3A1220' }, p);
  const b = Boy(G(p), { pose: 'curse', angry: true, skin: '#B9784F' }); const bt = tag(p, 'SHRINGI (RISHI PUTRA)', '#E8762B');
  const dial = G(p); const segs = []; for (let i = 0; i < 7; i++) { const a0 = -Math.PI / 2 + i / 7 * Math.PI * 2 + .04, a1 = -Math.PI / 2 + (i + 1) / 7 * Math.PI * 2 - .04; segs.push(el('path', { d: `M0 0 L${f3(80 * Math.cos(a0))} ${f3(80 * Math.sin(a0))} A80 80 0 0 1 ${f3(80 * Math.cos(a1))} ${f3(80 * Math.sin(a1))}Z`, fill: '#FF6B6B' }, dial)); }
  const dt = G(dial); TX(dt, 0, 14, '7 DIN', 38, '#FFFFFF');
  const mk = mkMorph(p, ['ring', 'cobra'], [0, c.takshak], '#E23B3B', { stroke: '#FFFFFF', sw: 5 }); const eyes = G(p); for (const x of [-16, 20]) el('circle', { cx: x, cy: -110, r: 7, fill: '#FFD400' }, eyes);
  const crown = el('path', { d: SH.crown, fill: GOLD, stroke: GOLDD, 'stroke-width': 6 }, p);
  const sp = pill(p, 'SHRAAP!', 56, RUBY, '#FFFFFF'), tk = pill(p, 'NAGRAJ TAKSHAK', 44, '#1E5A3A', '#FFFFFF'), wh = pill(p, 'AUR WAHI HUA', 52, '#FFFFFF', INK);
  const flash = el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#000000' }, p);
  s.upd = t => { pp(b.g, 290, 1300, t, c.sc[3] + .1, 1e9, .92, 0, 1.6, .2); b.upd(t, { talk: t > c.shraap - .2 && t < c.mrityu3 + .6, look: .5 }); pp(bt, 290, 1480, t, c.shringi, 1e9, 1);
    pp(sp, 540, 470, t, c.shraap, c.nagraj, 1); pp(tk, 780, 470, t, c.takshak + .1, c.aur3, 1);
    const on = t > c.shraap - .1; vis(mk.e, on); mk.upd(t); mk.e.setAttribute('fill', cmix('#E23B3B', '#1E6B45', inv(c.takshak - M, c.takshak, t)));
    const mv = E.ioC(inv(c.takshak - M, c.takshak + .2, t)); const ms = lerp(1.1, 2.1, mv); if (on) tf(mk.e, lerp(620, 790, mv), lerp(700, 990, mv), ms * Math.min(1, E.outB(inv(c.shraap - .1, c.shraap + .3, t))), undefined, 3 * Math.sin(t * 3));
    vis(eyes, t > c.takshak); Tf(eyes, `translate(${f3(lerp(620, 790, mv))} ${f3(lerp(700, 990, mv))}) scale(${f3(ms)}) rotate(${f3(3 * Math.sin(t * 3))})`);
    pp(dial, 620, 700, t, c.saat - .1, c.takshak - M, 1); segs.forEach((g_, i) => vis(g_, t > c.saat + i * (c.nagraj - c.saat) / 7));
    const fall = inv(c.aur3, c.aur3 + .9, t); vis(crown, t > c.mrityu3 - .1); crown.setAttribute('opacity', f3(1 - inv(c.aur3 + .5, c.aur3 + 1.1, t))); crown.setAttribute('fill', cmix(GOLD, '#777777', fall));
    tf(crown, 540, lerp(600, 1180, E.inQ(fall)), .9 * E.outB(inv(c.mrityu3 - .1, c.mrityu3 + .3, t)), undefined, 80 * E.inQ(fall));
    pp(wh, 540, 470, t, c.wahi - .1, 1e9, 1);
    flash.setAttribute('opacity', f3(t > c.aur3 ? .45 * Math.exp(-(t - c.aur3) * 3) + .18 * inv(c.aur3, c.aur3 + .6, t) : 0)); };
}
// S4: Janamejay grows up — revenge, the sarp-yagya begins
{ const s = scene('#2A0F1F', 540, 900); const p = s.g; el('path', { d: 'M-60 1280 Q540 1230 1140 1280 L1140 2000 L-60 2000Z', fill: '#1A0812' }, p);
  const gl = hl(p, 770, 1100, 430, 'haloR'); const j = Janamejay(G(p)); const brows = G(j.head); for (const sd of [-1, 1]) el('path', { d: `M${sd * 10} -24 L${sd * 46} -38`, stroke: '#1E1414', 'stroke-width': 8, 'stroke-linecap': 'round' }, brows);
  const kd = Kund(G(p)); const rain = snakeRain(G(p), 8, 770, 1070, 61);
  const mk = mkMorph(p, ['crown', 'flame1', 'cobra'], [0, c.badla, c.sarp4], '#888888', { stroke: '#FFFFFF', sw: 6 });
  const bh = pill(p, 'BADE HOKAR...', 46, '#FFFFFF', INK), pm = pill(p, 'PITA KI MRITYU', 48, '#555555', '#FFFFFF'), bd = pill(p, 'BADLA', 60, RUBY, '#FFFFFF'), sy = pill(p, 'SARP-YAGYA', 56, '#FF8A3D', INK);
  s.upd = t => { divine(j.g, 280, 1290, t, c.sc[4] + .05, 1e9, .6); j.upd(t); vis(brows, t > c.pita);
    pp(kd.g, 770, 1290, t, c.sc[4] + .2, 1e9, 1.15); kd.upd(t); gl.setAttribute('opacity', f3((.4 + .5 * inv(c.badla - .3, c.badla + .4, t)) * (.85 + .15 * Math.sin(t * 9))));
    rain(t, t > c.sarp4);
    pp(bh, 540, 470, t, c.l4, c.pita - .1, 1); pp(pm, 540, 470, t, c.pita, c.badla - .1, 1); pp(bd, 540, 470, t, c.badla, c.sarp4 - .1, 1); pp(sy, 540, 470, t, c.sarp4, 1e9, 1);
    const on = t > c.pita - .2; vis(mk.e, on); mk.upd(t); mk.e.setAttribute('fill', t < c.sarp4 - M ? cmix('#888888', '#FF8A3D', inv(c.badla - M, c.badla, t)) : cmix('#FF8A3D', '#2E8A6E', inv(c.sarp4 - M, c.sarp4, t)));
    if (on) tf(mk.e, 560, 700, Math.min(1, E.outB(inv(c.pita - .2, c.pita + .2, t))) * 1.15, undefined, 3 * Math.sin(t * 4)); };
}
// S5: the boy sage Aastik stops the yagya with a boon
{ const s = scene('url(#skyDawn)', 300, 900); const p = s.g; const R = rays(p, 540, 980, '#FFD98A', .3); hills(p, 1300, '#F2D7A0', '#E9C584');
  const a = Boy(G(p), { pose: 'namaste', skin: '#C98B5E', robe: '#F2A33A' }); const j = Janamejay(G(p)); const kd = Kund(G(p));
  const mk = mkMorph(p, ['flame1', 'bubble', 'lotus'], [0, c.vardaan, c.rukwa], '#FF8A3D', { stroke: '#FFFFFF', sw: 6 }); const vt = G(p); TX(vt, 0, 4, 'VARDAAN', 40, '#2E6FD8'); TX(vt, 0, 46, 'YAGYA ROKO', 30, INK);
  const ap = pill(p, 'BAALAK RISHI AASTIK', 46, '#F2A33A', INK), yr = pill(p, 'YAGYA RUKA', 54, '#2E9C6B', '#FFFFFF');
  s.upd = t => { R(t); divine(a.g, 300, 1300, t, c.baalak - .2, 1e9, .88); a.upd(t, { look: .6 }); divine(j.g, 800, 1290, t, c.sc[5] + .05, 1e9, .55); j.upd(t);
    pp(kd.g, 560, 1310, t, c.sc[5] + .1, 1e9, .55); kd.upd(t); kd.g.lastChild.style.display = ''; const dim = 1 - .9 * inv(c.rukwa, c.rukwa + .8, t); for (const e of kd.g.querySelectorAll('path')) if (e.getAttribute('fill') === '#F2994A' || e.getAttribute('fill') === '#FFD34D') e.setAttribute('opacity', f3(dim));
    pp(ap, 540, 470, t, c.aastik, c.rukwa - .1, 1); pp(yr, 540, 470, t, c.rukwa, 1e9, 1);
    mk.upd(t); mk.e.setAttribute('fill', t < c.vardaan - M ? '#FF8A3D' : t < c.rukwa - M ? cmix('#FF8A3D', '#FFFFFF', inv(c.vardaan - M, c.vardaan, t)) : cmix('#FFFFFF', '#F48FB1', inv(c.rukwa - M, c.rukwa, t)));
    mk.e.setAttribute('stroke', t < c.vardaan - M ? '#FFFFFF' : '#2E6FD8'); tf(mk.e, 560, 700, Math.min(1, E.outB(inv(c.sc[5] + .2, c.sc[5] + .6, t))) * 1.4); pp(vt, 560, 690, t, c.vardaan, c.rukwa - M, 1); };
}
// S6: Vyas ji arrives; at his word Vaishampayan ji tells the whole Mahabharat for the first time
{ const s = scene('#1A2350', 540, 900); const p = s.g; for (const x of [80, 1000]) { el('rect', { x: x - 40, y: 300, width: 80, height: 1000, fill: '#2A3570' }, p); el('rect', { x: x - 56, y: 300, width: 112, height: 36, fill: GOLDD }, p); }
  el('path', { d: 'M120 360 Q540 120 960 360', fill: 'none', stroke: GOLDD, 'stroke-width': 18 }, p); el('path', { d: 'M-60 1290 L1140 1290 L1140 2000 L-60 2000Z', fill: '#3A2A60' }, p);
  const vh = hl(p, 200, 1050, 300); const v = Vyas(G(p)); const va = Vyas(G(p), sageO.vaish); const j = Janamejay(G(p));
  const tv = tag(p, 'VED VYAS JI', '#E8762B'), tva = tag(p, 'VAISHAMPAYAN JI', '#C9762E', '#FFFFFF'), tj = tag(p, 'JANAMEJAY', '#2C4A9E');
  const mk = mkMorph(p, ['qmark', 'scroll', 'bigbook'], [0, c.vaish + .3, c.poora6], '#FFFFFF', { stroke: GOLD, sw: 7 }); const bk = G(p); TX(bk, 0, -10, 'MAHABHARAT', 38, '#FFFFFF'); TX(bk, 0, 46, 'PEHLI BAAR', 32, '#FFD400');
  const pk = pill(p, 'POORVAJON KI KATHA?', 44, '#FFD400', INK), arcs = [0, 1, 2].map(i => el('path', { d: `M0 ${-30 - i * 22} Q${30 + i * 22} 0 0 ${30 + i * 22}`, fill: 'none', stroke: '#FFD400', 'stroke-width': 6, 'stroke-linecap': 'round' }, p));
  s.upd = t => { divine(v.g, 200, 1290, t, c.vyas6 - .2, 1e9, .52); v.upd(t, { talk: t > c.kehne - .3 && t < c.vaish, look: .5 }); vh.setAttribute('opacity', f3(.8 * inv(c.vyas6 - .2, c.vyas6 + .5, t))); pp(tv, 200, 1480, t, c.vyas6, 1e9, .9);
    divine(j.g, 875, 1290, t, c.sc[6] + .05, 1e9, .5); j.upd(t); pp(tj, 875, 1480, t, c.janam6, 1e9, .9);
    divine(va.g, 540, 1290, t, c.vaish - .3, 1e9, .55); va.upd(t, { talk: t > c.vaish + .2 && t < c.sunaaya + .6, look: .2 }); pp(tva, 540, 1480, t, c.vaish, 1e9, .9);
    pp(pk, 540, 470, t, c.poorvajon, c.vaish - .2, 1);
    const on = t > c.poorvajon - .1; vis(mk.e, on); mk.upd(t); const mv = E.ioC(inv(c.vaish - .2, c.vaish + .3, t)); mk.e.setAttribute('fill', t < c.vaish ? '#FFFFFF' : cmix('#FFFFFF', '#B8323F', inv(c.poora6 - M, c.poora6, t)));
    if (on) tf(mk.e, lerp(840, 540, mv), lerp(760, 680, mv), Math.min(1, E.outB(inv(c.poorvajon - .1, c.poorvajon + .3, t))) * lerp(.9, t > c.poora6 - M ? lerp(1.1, 1.05, inv(c.poora6 - M, c.poora6, t)) : 1.1, mv));
    pp(bk, 540, 680, t, c.poora6, 1e9, 1);
    arcs.forEach((a_, i) => { const on2 = t > c.vaish + .3 && t < c.sunaaya + .6; vis(a_, on2); a_.setAttribute('opacity', f3(on2 ? .5 + .5 * Math.sin(t * 6 - i) : 0)); Tf(a_, 'translate(610 1040)'); }); };
}
// S7: next episode — Raja Shantanu and Ganga ji
{ const s = scene('url(#skyDawn)', 540, 900); const p = s.g; const R = rays(p, 540, 900, '#FFE3A6', .3);
  el('path', { d: 'M-60 1150 Q540 1100 1140 1150 L1140 2000 L-60 2000Z', fill: '#7CC2F0' }, p); const wl = [0, 1, 2].map(i => el('path', { d: SH.wave, fill: '#A8DBFA', opacity: .8 }, p)); el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: '#D9C08A' }, p);
  const sh = King(G(p), { robe: '#2E7D5B', gem: RUBY }); const gg = Ganga(G(p));
  const mk = mkMorph(p, ['wave', 'heart', 'qmark'], [0, c.mulaqat, c.kaise + .3], '#3A8DDE', { stroke: '#FFFFFF', sw: 7 });
  const ae = pill(p, 'AGLA EPISODE', 54, '#FFD400', INK), t1 = tag(p, 'RAJA SHANTANU', '#2E7D5B'), t2 = tag(p, 'GANGA JI', '#3A8DDE');
  s.upd = t => { R(t); wl.forEach((w, i) => Tf(w, `translate(${f3(200 + i * 330 + 20 * Math.sin(t * 2 + i))} ${1190 + i * 30}) scale(.8 .5)`));
    pp(ae, 540, 470, t, c.l7, 1e9, 1); pp(sh.g, 290, 1300, t, c.shantanu - .2, 1e9, .6, 0, 1.6, .2); sh.upd(t, { look: .6 }); pp(t1, 290, 1480, t, c.shantanu, 1e9, .9);
    divine(gg.g, 790, 1300, t, c.ganga - .3, 1e9, .6); gg.upd(t); pp(t2, 790, 1480, t, c.ganga, 1e9, .9);
    mk.upd(t); mk.e.setAttribute('fill', t < c.mulaqat - M ? '#3A8DDE' : t < c.kaise + .3 - M ? cmix('#3A8DDE', RUBY, inv(c.mulaqat - M, c.mulaqat, t)) : RUBY); tf(mk.e, 540, 700, Math.min(1, E.outB(inv(c.l7, c.l7 + .4, t))) * .95); };
}
// S8: closing — a yagya born of revenge ends with the katha of dharma
{ const s = scene('#2A0F1F', 540, 900); const p = s.g; const bg = el('rect', { x: -50, y: -50, width: 1180, height: 2020, fill: '#2A0F1F' }, p); const R = rays(p, 540, 820, '#FFE3A6', .35); const rg = p.lastChild;
  const gl = hl(p, 540, 820, 420); const mk = mkMorph(p, ['flame1', 'bigbook'], [0, c.dharm], '#FF6B2B', { stroke: '#FFFFFF', sw: 6 }); const bk = G(p); TX(bk, 0, -40, 'DHARM', 64, '#FFFFFF'); TX(bk, 0, 30, 'KI KATHA', 50, '#FFD400');
  const ba = pill(p, 'BADLE KI AAG', 52, RUBY, '#FFFFFF'), dk = pill(p, 'MAHABHARAT', 52, '#FFD400', INK);
  const br = G(p); big(br, 'WHYSPLAINED', 64, INK, '#FFFFFF'); const ep = pill(p, 'EP-4', 44, RUBY, '#FFFFFF');
  s.upd = t => { const u = inv(c.dharm - M, c.dharm + .3, t); bg.setAttribute('fill', cmix('#2A0F1F', '#FFF3D6', u)); rg.setAttribute('opacity', f3(.35 * u)); R(t);
    gl.setAttribute('opacity', f3(.5 + .4 * u)); mk.upd(t); mk.e.setAttribute('fill', cmix('#FF6B2B', '#B8323F', u)); mk.e.setAttribute('stroke', u > .5 ? GOLD : '#FFFFFF');
    tf(mk.e, 540, 820, Math.min(1, E.outB(inv(c.sc[8], c.sc[8] + .5, t))) * lerp(1.9, 1.25, u) * (1 + (u < .1 ? .03 * Math.sin(t * 12) : 0)));
    pp(bk, 540, 820, t, c.dharm + .1, 1e9, 1); pp(ba, 540, 470, t, c.aag - .1, c.dharm - .1, 1); pp(dk, 540, 470, t, c.dharm, 1e9, 1);
    pp(br, 540, 1600, t, c.end + .3, 1e9, 1); pp(ep, 540, 1700, t, c.end + .5, 1e9, 1); };
}

// ---------- captions (small, semi-transparent, current word yellow)
const CAP = G(S, { opacity: .9 }); const pages = []; { let cur = []; const W = c.words;
  const flush = () => { if (cur.length) pages.push(cur); cur = []; };
  W.forEach(w => { const s = cur.map(x => x.w).join(' '); if (cur.length && (cur.length >= 3 || (s + ' ' + w.w).length > 16 || cur[cur.length - 1].line !== w.line)) flush(); cur.push(w); if (/[,.?!:]$/.test(w.w)) flush(); }); flush(); }
const capEls = pages.map(pg => { const g = G(CAP); const str = pg.map(w => w.w.replace(/\.\.\.$/, '').toUpperCase()); const sz = 44; const ws = str.map(s => meas(`900 ${sz}px Poppins`, s)); const gap = 14, tot = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  el('rect', { x: -tot / 2 - 22, y: -sz * .95, width: tot + 44, height: sz * 1.5, rx: 18, fill: '#000000', opacity: .38 }, g); let x = -tot / 2; const ts = str.map((s, i) => { const e = TX(g, x + ws[i] / 2, 0, s, sz, '#FFFFFF'); e.setAttribute('stroke', '#000000'); e.setAttribute('stroke-width', 2); x += ws[i] + gap; return e; }); return { g, ts }; });
function caps(t) { pages.forEach((pg, i) => { const t0 = pg[0].s, t1 = i + 1 < pages.length ? Math.min(pages[i + 1][0].s - .05, pg[pg.length - 1].e + .6) : pg[pg.length - 1].e + .6; const on = t >= t0 - .05 && t < t1 && !THUMB; vis(capEls[i].g, on);
  if (on) { Tf(capEls[i].g, 'translate(540 1385)'); pg.forEach((w, k) => capEls[i].ts[k].setAttribute('fill', t >= w.s && t < (pg[k + 1] ? pg[k + 1].s : t1) ? '#FFD400' : '#FFFFFF')); } }); }

if (THUMB) { const p = G(S); el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#skyNight)' }, p); for (let i = 0; i < 70; i++) { const r = rng(i + 9); el('circle', { cx: r() * 1080, cy: r() * 1400, r: 1.5 + r() * 3, fill: '#FFFFFF', opacity: .3 + r() * .6 }, p); }
  hl(p, 680, 1180, 520, 'haloR'); el('path', { d: 'M-60 1450 Q540 1390 1140 1450 L1140 2000 L-60 2000Z', fill: '#241E46' }, p);
  const kd = Kund(G(p)); tf(kd.g, 700, 1450, 1.35); kd.upd(.4);
  const cb = el('path', { d: SH.cobra, fill: '#2E8A6E', stroke: '#FFFFFF', 'stroke-width': 5 }, p); tf(cb, 740, 1150, 1.5, 1.5, 4); const ey = G(p); for (const x of [-16, 20]) el('circle', { cx: x, cy: -110, r: 7, fill: '#FFD400' }, ey); Tf(ey, 'translate(740 1150) scale(1.5) rotate(4)');
  for (const [x, y, r] of [[470, 990, 35], [960, 960, -40], [540, 1150, 60], [960, 1200, -70]]) { const sn = G(p); el('path', { d: SH.snakeS, fill: '#3FA45B', stroke: '#1E5A3A', 'stroke-width': 3 }, sn); tf(sn, x, y, .6, .6, r); }
  const j = Janamejay(G(p)); tf(j.g, 230, 1450, .5); j.upd(1.1); const brows = G(j.head); for (const sd of [-1, 1]) el('path', { d: `M${sd * 10} -24 L${sd * 46} -38`, stroke: '#1E1414', 'stroke-width': 8, 'stroke-linecap': 'round' }, brows);
  const h1 = G(p); big(h1, 'MAHABHARAT', 128, '#FFD400', '#B8323F'); tf(h1, 540, 690, 1);
  const h2 = G(p); big(h2, 'PEHLI BAAR KAHAN', 66, '#FFFFFF', '#000000'); tf(h2, 540, 785, 1);
  const h3 = G(p); big(h3, 'SUNAAYI GAYI?', 74, '#FFD400', '#B8323F'); tf(h3, 540, 872, 1);
  const ep = G(p); el('rect', { x: -110, y: -52, width: 220, height: 104, rx: 18, fill: RUBY, stroke: '#FFFFFF', 'stroke-width': 8 }, ep); TX(ep, 0, 24, 'EP-4', 66, '#FFFFFF'); tf(ep, 170, 490, 1, 1, -8);
  const sr = G(p); TX(sr, 0, 0, 'MAHABHARAT SERIES', 34, '#FFFFFF'); tf(sr, 650, 505, 1);
  const tg = pill(p, 'SARP-YAGYA', 44, '#FF8A3D', INK); tf(tg, 720, 1405, 1);
  const br = G(p); big(br, 'WHYSPLAINED', 64, '#FFD400', '#000000'); tf(br, 540, 1720, 1); }
window.renderAt = t => { if (THUMB) { SC.forEach(s => vis(s.g, false)); caps(-9); return; } SC.forEach((s, i) => { const t0 = c.sc[i], t1 = i + 1 < SC.length ? c.sc[i + 1] + WIPE : 1e9; const on = t >= t0 && t < t1; vis(s.g, on);
    if (!on) return; if (i > 0) { s.g.setAttribute('clip-path', `url(#${s.id})`); s.circ.setAttribute('r', f3(2300 * E.ioC(inv(t0, t0 + WIPE, t)))); }
    s.upd(t); });
  caps(t); };
window.renderAt(0); window.__ready = true;
})();
