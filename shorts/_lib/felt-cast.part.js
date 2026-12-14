// ============================================================ FELT CAST: jointed felt puppets (needs base.part.js + felt.part.js)
// Local coords: feet at y=0, head centre near y=-800, ~1000 units tall. Place with tf(rig.g, x, y, scale).
// Every rig: { g, arms:{L,R}, head, upd(t, pose) }  pose: { aL, bL, aR, bR (deg; 0 = hanging), look (-1..1), tilt, mood }
// arm angles: a = shoulder (positive swings the hand outward/up), b = elbow.

// ---------- shared parts
function feltArm(p, side, skin, o = {}) { const sh = G(p), up = G(sh), fore = G(up), hand = G(fore);
  felt(up, 'M-24 0 Q-28 90 -21 168 L21 168 Q28 90 24 0 Q0 -26 -24 0Z', skin, { inset: 6, sw: 2.6 });
  if (o.band) feltRect(up, -26, 34, 52, 16, 5, FELT.gold, { inset: 3, sw: 2, stitch: '#FFF1C4' });
  Tf(fore, 'translate(0 162)'); felt(fore, 'M-21 0 L-17 150 L17 150 L21 0 Q0 -10 -21 0Z', skin, { inset: 6, sw: 2.6 });
  if (o.band) feltRect(fore, -20, 118, 40, 14, 5, FELT.gold, { inset: 3, sw: 2, stitch: '#FFF1C4' });
  Tf(hand, 'translate(0 156)'); const item = G(hand); feltEll(hand, 0, 16, 25, 28, skin, { inset: 5, sw: 2.2 });
  return { sh, up, fore, hand, item, set(x, y, a, b) { Tf(sh, `translate(${x} ${y})`); Tf(up, `rotate(${f3(-side * a)})`); Tf(fore, `translate(0 162) rotate(${f3(-side * b)})`); } }; }
function feltEyes(p, o = {}) { const ex = o.ex || 30, ey = o.ey || 0, k = o.k || 1, g = G(p), W = [], I = [];
  for (const s of [-1, 1]) { const w = G(g); el('path', { d: `M${s * ex - 19 * k} ${ey} Q${s * ex} ${ey - 15 * k} ${s * ex + 19 * k} ${ey} Q${s * ex} ${ey + 12 * k} ${s * ex - 19 * k} ${ey}Z`, fill: o.white || '#FFF8EC', stroke: FELT.ink, 'stroke-width': 3 }, w);
    const i = o.shine ? G(w) : el('circle', { cx: s * ex, cy: ey, r: 7.5 * k, fill: o.iris || '#1E120E' }, w);
    if (o.shine) { el('circle', { cx: 0, cy: ey, r: 8 * k, fill: o.iris || '#1E120E' }, i); el('circle', { cx: 3 * k, cy: ey - 3.5 * k, r: 2.8 * k, fill: '#FFFFFF' }, i); i.setAttribute('cx', 0); }
    el('path', { d: `M${s * ex - 20 * k} ${ey - 1} Q${s * ex} ${ey - 17 * k} ${s * ex + 20 * k} ${ey - 1}`, fill: 'none', stroke: FELT.ink, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, w);
    if (o.lashes) for (const d of [0, 1]) el('path', { d: `M${s * (ex + 12 * k + d * 5 * k)} ${ey - 9 * k + d * 4 * k} l${s * 9 * k} ${-6 * k}`, stroke: FELT.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }, w);
    W.push(w); I.push(i); }
  const br = [-1, 1].map(s => el('path', { d: '', fill: 'none', stroke: o.brow || FELT.ink, 'stroke-width': 7, 'stroke-linecap': 'round' }, g));
  return (t, look = 0, mood = 'calm', seed = 1) => { const ph = (t + seed * 1.7) % 3.6, bl = mood === 'sleep' ? .08 : ph < .12 ? Math.max(.08, Math.abs(ph - .06) / .06) : 1;
    W.forEach((w, k) => { const s = k ? 1 : -1; Tf(w, `translate(0 ${ey}) scale(1 ${f3(bl)}) translate(0 ${-ey})`); if (o.shine) Tf(I[k], `translate(${f3(s * ex + look * 7)} 0)`); else I[k].setAttribute('cx', f3(s * ex + look * 7)); });
    const ang = mood === 'angry' ? 1 : mood === 'sad' ? -1 : mood === 'calm' ? .15 : 0;
    br.forEach((e, k) => { const s = k ? 1 : -1; e.setAttribute('d', `M${s * (ex - 18)} ${f3(ey - 24 + ang * 9)} Q${s * ex} ${f3(ey - 31)} ${s * (ex + 20)} ${f3(ey - 26 - ang * 8)}`); }); }; }
function mukut(p, y, o = {}) { const g = G(p), h = o.h || 150, w = o.w || 70;
  if (o.feather) peacockFeather(g, w * .35, y - h * .7, 1, 14);
  felt(g, `M${-w} ${y} L${-w * .78} ${y - h * .62} L${-w * .32} ${y - h * .78} L0 ${y - h} L${w * .32} ${y - h * .78} L${w * .78} ${y - h * .62} L${w} ${y}Z`, FELT.gold, { inset: 7, stitch: '#FFF1C4' });
  feltRect(g, -w - 6, y - 24, 2 * w + 12, 30, 8, FELT.goldD, { inset: 4, sw: 2.4, stitch: '#FFE09A' });
  gem(g, 0, y - h * .52, 13, o.gem || '#D7263D'); gem(g, -w * .55, y - h * .36, 8, '#2E9C6A'); gem(g, w * .55, y - h * .36, 8, '#2E9C6A'); return g; }
function rope(p, y, w, o = {}) { const g = G(p); for (let i = 0; i < (o.n || 2); i++) { const yy = y + i * 34; felt(g, `M${-w} ${yy - 9} Q0 ${yy + 10} ${w} ${yy - 9} L${w} ${yy + 9} Q0 ${yy + 28} ${-w} ${yy + 9}Z`, '#C79A5A', { inset: 3, sw: 2, dash: '5 6', stitch: '#7A5A2A' }); } return g; }
function sword(p, o = {}) { const g = G(p);
  felt(g, 'M-8 0 Q-30 -120 -10 -250 Q6 -300 30 -330 Q22 -250 26 -170 Q30 -80 12 0Z', FELT.silver, { inset: 5, sw: 2.2, stitch: '#FFFFFF', edge: '#6A707C' });
  feltRect(g, -34, -6, 68, 18, 8, FELT.gold, { inset: 3, sw: 2 }); feltRect(g, -10, 10, 20, 56, 6, '#6A3A1C', { inset: 3, sw: 2 }); gem(g, 0, 70, 9, '#D7263D'); return g; }
function gada(p) { const g = G(p); feltRect(g, -10, -40, 20, 230, 8, FELT.goldD, { inset: 3, sw: 2 });
  felt(g, ellD(0, -95, 62, 70), FELT.gold, { inset: 8, stitch: '#FFF1C4' }); for (const dx of [-30, 0, 30]) seam(g, `M${dx} -160 Q${dx * 1.6} -95 ${dx} -30`, '#A86F16', { sw: 3 });
  felt(g, 'M-14 -160 L0 -200 L14 -160Z', FELT.goldD, { stitch: false }); return g; }

// ---------- human puppet: Ram, Lakshman, Ahiravan, ...
// o: skin, top (null = bare chest), dhoti, sash, hair ('bun'|'none'), crown (bool), mustache, tilak, hood (snake crown), bound, band, seed
function feltHuman(p, o = {}) { const g = G(p, { filter: 'url(#fSh)' }), skin = o.skin || '#E8B48A', dk = shade(skin, -.25);
  const back = G(g);
  if (o.hood) { const hd = G(back); for (let i = 0; i < 5; i++) { const a = (-56 + i * 28) * Math.PI / 180, x = Math.sin(a) * 150, y = -830 - Math.cos(a) * 140;
      feltStroke(hd, bez([0, -700], [x * .3, -760], [x * .8, y + 60], [x, y]), u => 34 + 10 * u, '#3D4E86', { inset: 4, sw: 2 });
      const h = G(hd); felt(h, 'M0 -62 Q46 -50 50 -6 Q46 42 0 58 Q-46 42 -50 -6 Q-46 -50 0 -62Z', '#4A5E9C', { inset: 7, stitch: '#B9C6F0' });
      feltEll(h, 0, 6, 22, 34, '#E8E2C8', { inset: 4, sw: 2, dash: '4 5' }); for (const s of [-1, 1]) el('circle', { cx: s * 16, cy: -26, r: 5, fill: '#E2263A' }, h);
      Tf(h, `translate(${f3(x)} ${f3(y)}) rotate(${f3(a * 180 / Math.PI)})`); } }
  if (o.weaponBack) o.weaponBack(back);
  if (o.hair === 'long') { const hc = o.hairCol || '#1E1414'; felt(back, 'M-96 -840 Q-120 -700 -104 -560 Q-60 -520 0 -526 Q60 -520 104 -560 Q120 -700 96 -840Z', hc, { inset: 7, stitch: '#5A4040' });
    for (let i = 0; i < 5; i++) feltEll(back, 0, -560 + i * 46, 26 - i * 2, 28, hc, { inset: 4, sw: 2, stitch: '#5A4040' }); feltCirc(back, 0, -330, 12, o.flower || '#F2F2F2', { stitch: false }); }
  if (o.veil) felt(back, 'M-150 -940 Q0 -1010 150 -940 Q190 -600 150 -300 Q0 -260 -150 -300 Q-190 -600 -150 -940Z', o.veil, { inset: 9, stitch: '#FFFFFF', tex: .5 });
  const armB = feltArm(g, -1, skin, { band: o.band });
  // legs + feet
  for (const s of [-1, 1]) { felt(g, `M${s * 22} -200 L${s * 62} -200 L${s * 56} -22 L${s * 24} -22Z`, skin, { inset: 5, sw: 2.4 }); feltEll(g, s * 48, -14, 36, 16, o.shoe || dk, { inset: 4, sw: 2 }); }
  // torso
  felt(g, 'M-28 -742 L28 -742 L30 -690 L-30 -690Z', skin, { stitch: false });
  const torso = o.top || skin; felt(g, 'M-112 -700 Q-124 -560 -82 -440 L82 -440 Q124 -560 112 -700 Q0 -730 -112 -700Z', torso, { inset: 9 });
  if (!o.top) seam(g, 'M-60 -640 Q-30 -610 0 -630 Q30 -610 60 -640', shade(skin, -.3), { sw: 3, op: .6 });
  if (o.sash) feltStroke(g, bez([-112, -690], [-40, -620], [40, -520], [96, -440], 30), () => 34, o.sash, { inset: 5, sw: 2.4 });
  if (o.neck !== false) { for (let i = 0; i < 7; i++) gem(g, -50 + i * 16.6, -686 + Math.sin(i / 6 * Math.PI) * 22, 6, i % 2 ? '#D7263D' : FELT.gold); }
  // dhoti, or a long flared skirt (lehenga) when o.skirt is set
  if (o.skirt) { const sk = o.skirt; felt(g, 'M-96 -480 L96 -480 Q150 -250 170 -40 Q0 -10 -170 -40 Q-150 -250 -96 -480Z', sk, { inset: 10 });
    felt(g, 'M-166 -86 Q0 -56 166 -86 L170 -40 Q0 -10 -170 -40Z', o.border || FELT.gold, { inset: 4, sw: 2, stitch: '#FFF1C4' });
    for (const x of [-70, 0, 70]) seam(g, `M${x * .5} -460 Q${x * .9} -250 ${x * 1.5} -70`, shade(sk, -.25), { sw: 3, op: .7 });
    if (!o.plain) for (let i = 0; i < 9; i++) gem(g, -120 + i * 30, -66 + Math.abs(i - 4) * -2, 5, i % 2 ? '#FFFFFF' : '#D7263D');
    feltRect(g, -100, -486, 200, 28, 8, o.border || FELT.gold, { inset: 4, sw: 2.2, stitch: '#FFF1C4' });
  } else { const dh = o.dhoti || '#E2A12E'; felt(g, 'M-98 -470 L98 -470 L126 -180 L30 -168 L0 -250 L-30 -168 L-126 -180Z', dh, { inset: 9 });
  feltRect(g, -100, -478, 200, 30, 8, shade(dh, -.3), { inset: 4, sw: 2.4, stitch: '#FFE09A' }); felt(g, 'M-22 -448 L22 -448 L30 -230 L0 -205 L-30 -230Z', o.pleat || shade(dh, .25), { inset: 4, sw: 2.2 }); }
  if (o.pallu) { feltStroke(g, bez([-104, -700], [-30, -620], [50, -540], [100, -470], 30), () => 46, o.pallu, { inset: 5, sw: 2.4, stitch: o.palluStitch || FELT.goldL }); }
  const ropeG = o.bound ? rope(g, -650, 128, { n: 3 }) : null;
  if (o.garland) garland(g);
  // head
  const head = G(g), hg = G(head);
  if (o.hair !== 'none') feltEll(hg, 0, -830, 84, 96, o.hairCol || '#1E1414', { stitch: '#5A4040', inset: 8 });
  if (o.hair === 'bun') { feltEll(hg, 0, -935, 46, 40, o.hairCol || '#1E1414', { stitch: '#5A4040', inset: 6 }); feltEll(hg, 0, -905, 30, 10, FELT.gold, { stitch: false }); }
  felt(hg, ellD(0, -800, 74, 88), skin, { inset: 8 }); for (const s of [-1, 1]) feltEll(hg, s * 76, -796, 14, 22, skin, { inset: 3, sw: 2, stitch: false });
  if (o.hair === 'long') felt(hg, 'M-78 -800 Q-84 -900 0 -904 Q84 -900 78 -800 Q66 -850 4 -874 L0 -860 L-4 -874 Q-66 -850 -78 -800Z', o.hairCol || '#1E1414', { inset: 5, stitch: '#5A4040' });
  else if (o.hair !== 'none') felt(hg, 'M-76 -820 Q-70 -900 0 -902 Q70 -900 76 -820 Q40 -870 0 -866 Q-40 -870 -76 -820Z', o.hairCol || '#1E1414', { inset: 5, stitch: '#5A4040' });
  if (o.sindoor) el('path', { d: 'M0 -902 L0 -868', stroke: o.sindoor, 'stroke-width': 7, 'stroke-linecap': 'round' }, hg);
  if (o.horns) for (const s of [-1, 1]) feltStroke(hg, bez([s * 44, -880], [s * 70, -930], [s * 96, -960], [s * 84, -1010], 14), u => 16 - 12 * u, o.horns, { inset: 2, sw: 1.6, stitch: false });
  if (o.blush) for (const s of [-1, 1]) el('ellipse', { cx: s * 42, cy: -766, rx: 17, ry: 10, fill: o.blush, opacity: .55 }, hg);
  const eyes = feltEyes(hg, { ey: -800, ex: o.cute ? 32 : 30, k: o.cute ? 1.3 : 1, lashes: o.lashes, shine: o.cute, iris: o.iris }); el('path', { d: 'M-4 -790 Q-10 -768 0 -760 Q8 -762 10 -768', fill: 'none', stroke: shade(skin, -.45), 'stroke-width': 4, 'stroke-linecap': 'round' }, hg);
  const mouth = el('path', { d: 'M-22 -734 Q0 -722 22 -734', fill: 'none', stroke: '#6A2420', 'stroke-width': 5, 'stroke-linecap': 'round' }, hg);
  if (o.beard) felt(hg, 'M-68 -768 Q-72 -690 -40 -636 Q0 -588 40 -636 Q72 -690 68 -768 Q52 -716 0 -708 Q-52 -716 -68 -768Z', o.beard, { inset: 6, stitch: shade(o.beard, -.2) });
  if (o.bindi) feltCirc(hg, 0, -852, 7, o.bindi, { stitch: false, inset: 2 });
  if (o.nath) el('circle', { cx: 10, cy: -760, r: 9, fill: 'none', stroke: FELT.gold, 'stroke-width': 3.5 }, hg);
  if (o.jhumka) for (const s of [-1, 1]) { felt(hg, `M${s * 80 - 12} -750 Q${s * 80} -770 ${s * 80 + 12} -750 L${s * 80 + 10} -736 L${s * 80 - 10} -736Z`, FELT.gold, { stitch: false }); for (const d of [-8, 0, 8]) el('circle', { cx: s * 80 + d, cy: -730, r: 3.5, fill: '#D7263D' }, hg); }
  if (o.tiara) { const tg = G(hg); felt(tg, 'M-60 -880 Q0 -930 60 -880 L52 -868 Q0 -900 -52 -868Z', FELT.gold, { inset: 3, sw: 2, stitch: '#FFF1C4' }); felt(tg, 'M-14 -900 L0 -940 L14 -900Z', FELT.gold, { stitch: false }); gem(tg, 0, -906, 9, o.gem || '#D7263D');
    for (const s of [-1, 1]) { gem(tg, s * 32, -893, 6, '#2E9C6A'); feltCirc(tg, s * 70, -862, 10, o.flower || '#F2F2F2', { stitch: false, inset: 2 }); feltCirc(tg, s * 84, -846, 8, '#F28AB2', { stitch: false, inset: 2 }); } }
  if (o.mustache) felt(hg, 'M-48 -742 Q-26 -762 0 -748 Q26 -762 48 -742 Q30 -734 0 -738 Q-30 -734 -48 -742Z', '#14100E', { stitch: false, edge: false });
  if (o.tilak) { el('path', { d: 'M-12 -866 L-6 -830 M12 -866 L6 -830', stroke: '#FFF6E6', 'stroke-width': 5, 'stroke-linecap': 'round' }, hg); el('path', { d: 'M0 -868 L0 -834', stroke: '#D7263D', 'stroke-width': 6, 'stroke-linecap': 'round' }, hg); }
  for (const s of [-1, 1]) gem(hg, s * 80, -764, 8, FELT.gold);
  if (o.crown) mukut(hg, -872, { h: o.crownH || 130, w: 64, gem: o.gem, feather: o.feather });
  const armF = feltArm(g, 1, skin, { band: o.band });
  if (o.weapon) o.weapon(armF.item);
  const seed = o.seed || 1;
  return { g, head, rope: ropeG, arms: { L: armB, R: armF }, upd(t, q = {}) { const br = Math.sin(t * 2.1 + seed) * 1.2;
    armB.set(-112, -690 + br, q.aL ?? 8, q.bL ?? 6); armF.set(112, -690 + br, q.aR ?? 8, q.bR ?? 6);
    Tf(head, `translate(0 ${f3(br * .6)}) rotate(${f3(q.tilt || 0)} 0 -740)` + (o.headScale ? ` translate(0 -740) scale(${o.headScale}) translate(0 740)` : '')); eyes(t, q.look || 0, q.mood || 'calm', seed);
    mouth.setAttribute('d', q.talk && Math.sin(t * 19 + Math.sin(t * 7)) > .1 ? 'M-16 -738 Q0 -716 16 -738Z' : q.mood === 'happy' ? (o.cute ? 'M-16 -738 Q0 -720 16 -738Z' : 'M-24 -736 Q0 -716 24 -736') : q.mood === 'angry' ? 'M-22 -728 Q0 -740 22 -728' : q.mood === 'shock' ? 'M-14 -738 Q0 -714 14 -738Z' : 'M-22 -734 Q0 -722 22 -734'); } }; }

// ---------- Hanuman
function hanumanHead(p, o = {}) { const g = G(p), fur = o.fur || '#C2662A', face = '#F2D2A4';
  for (const s of [-1, 1]) { feltEll(g, s * 86, 4, 26, 32, fur, { inset: 4, sw: 2 }); feltEll(g, s * 86, 6, 13, 18, '#E59A8A', { stitch: false }); }
  felt(g, ellD(0, 0, 86, 92), fur, { inset: 9 });
  felt(g, 'M-58 -10 Q-60 -62 -18 -60 Q0 -48 18 -60 Q60 -62 58 -10 Q74 50 40 82 Q0 104 -40 82 Q-74 50 -58 -10Z', face, { inset: 7, stitch: '#C99A6A' });
  felt(g, 'M-50 30 Q0 56 50 30 Q56 74 30 92 Q0 104 -30 92 Q-56 74 -50 30Z', '#E9BE8C', { inset: 5, sw: 2.4, stitch: '#B07A4A' });
  el('path', { d: 'M-32 52 Q0 66 32 52', fill: 'none', stroke: '#6A2A1A', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-8 22 Q0 30 8 22', fill: 'none', stroke: '#6A2A1A', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  const eyes = feltEyes(g, { ey: -18, ex: 28, brow: '#5A2A10' }); if (o.crown !== false) mukut(g, -78, { h: 150, w: 66 });
  for (const s of [-1, 1]) gem(g, s * 90, 34, 9, FELT.gold); return { g, eyes }; }
function feltHanuman(p, o = {}) { const g = G(p, { filter: 'url(#fSh)' }), fur = '#C2662A', body = '#D27A36';
  const back = G(g);   // extra arms (Panchmukhi) go here
  const tail = feltStroke(g, bez([40, -330], [260, -300], [300, -760], [150, -900], 50), u => 40 - 14 * u, fur, { inset: 5, sw: 2.4 });
  feltEll(g, 150, -905, 26, 26, '#E9A25A', { inset: 4, sw: 2 });
  const armB = feltArm(g, -1, fur, { band: true });
  for (const s of [-1, 1]) { felt(g, `M${s * 22} -200 L${s * 64} -200 L${s * 58} -22 L${s * 24} -22Z`, fur, { inset: 5, sw: 2.4 }); feltEll(g, s * 50, -14, 38, 16, '#8A4420', { inset: 4, sw: 2 }); }
  felt(g, 'M-118 -700 Q-130 -560 -86 -440 L86 -440 Q130 -560 118 -700 Q0 -732 -118 -700Z', body, { inset: 9 });
  feltEll(g, 0, -600, 70, 70, '#E8B07A', { inset: 6, sw: 2.4, stitch: '#B5763E' });
  feltStroke(g, bez([-118, -690], [-40, -620], [40, -520], [100, -440], 30), () => 32, '#E8B92E', { inset: 5, sw: 2.4 });
  for (let i = 0; i < 9; i++) gem(g, -64 + i * 16, -688 + Math.sin(i / 8 * Math.PI) * 26, 6, i % 2 ? '#D7263D' : FELT.gold);
  feltCirc(g, 0, -598, 24, '#A8202E', { inset: 4, sw: 2, stitch: FELT.goldL });
  felt(g, 'M-102 -470 L102 -470 L128 -180 L30 -168 L0 -250 L-30 -168 L-128 -180Z', '#B8242E', { inset: 9, stitch: '#F6D98A' });
  feltRect(g, -104, -478, 208, 30, 8, FELT.gold, { inset: 4, sw: 2.4, stitch: '#FFF1C4' });
  felt(g, 'M-22 -448 L22 -448 L30 -230 L0 -205 L-30 -230Z', '#D94A3A', { inset: 4, sw: 2.2, stitch: '#F6D98A' });
  const heads = G(g);  // extra heads (Panchmukhi) go here, behind his own face
  const hd = G(g); const H = hanumanHead(hd, { fur });
  const armF = feltArm(g, 1, fur, { band: true }); if (o.gada !== false) gada(armF.item);
  return { g, back, heads, head: hd, arms: { L: armB, R: armF }, upd(t, q = {}) { const br = Math.sin(t * 2 + 3) * 1.4;
    armB.set(-118, -690 + br, q.aL ?? 10, q.bL ?? 30); armF.set(118, -690 + br, q.aR ?? 14, q.bR ?? 70);
    Tf(hd, `translate(0 ${f3(-800 + br * .6)}) rotate(${f3(q.tilt || 0)})`); H.eyes(t, q.look || 0, q.mood || 'calm', 4);
    Tf(tail, `rotate(${f3(3 * Math.sin(t * 1.3))} 40 -330)`); } }; }

// ---------- Panchmukhi faces (each centred at 0,0, ~ r 90). facing: +1 right, -1 left
function lionHead(p) { const g = G(p);
  felt(g, fPolar(a => 112 + 20 * (Math.abs(Math.sin(a * 7)) ** .6)), '#C9781E', { inset: 10, stitch: '#FFD27A' });
  felt(g, ellD(0, 6, 78, 80), '#E8A93E', { inset: 8, stitch: '#FFE3A0' }); feltEll(g, 0, 40, 44, 32, '#F6E2BC', { inset: 5, sw: 2.2 });
  felt(g, 'M-16 14 L16 14 L0 32Z', '#3A1E14', { stitch: false }); felt(g, 'M-34 52 Q0 44 34 52 Q30 92 0 96 Q-30 92 -34 52Z', '#9A1E2A', { stitch: false });
  for (const s of [-1, 1]) el('path', { d: `M${s * 24} 52 L${s * 18} 72 L${s * 12} 52Z`, fill: '#FFFFFF' }, g);
  const eyes = feltEyes(g, { ey: -20, ex: 30, iris: '#3A1E00', white: '#FFD95A' }); return { g, eyes }; }
function eagleHead(p, face = 1) { const g = G(p);
  for (let i = 0; i < 3; i++) felt(g, `M${-face * 30} -50 Q${-face * (70 + i * 20)} ${-110 + i * 30} ${-face * (120 + i * 16)} ${-80 + i * 34} Q${-face * 80} -40 ${-face * 40} -20Z`, ['#B8243E', '#7A2A8C', '#D8562A'][i], { inset: 4, sw: 2 });
  felt(g, ellD(0, 0, 74, 80), '#F2ECDF', { inset: 8, stitch: '#B8AE98' });
  felt(g, `M${face * 40} -14 Q${face * 120} -16 ${face * 128} 30 Q${face * 108} 22 ${face * 96} 34 Q${face * 70} 40 ${face * 44} 30Z`, '#F0B428', { inset: 5, sw: 2.2, stitch: '#FFF1C4' });
  feltCirc(g, face * 18, -20, 20, '#C81E2E', { inset: 4, sw: 2, stitch: false }); feltCirc(g, face * 20, -20, 9, '#1A0A0A', { stitch: false, tex: 0 }); el('circle', { cx: face * 16, cy: -24, r: 3.5, fill: '#FFFFFF' }, g);
  return { g }; }
function boarHead(p, face = -1) { const g = G(p);
  felt(g, `M-70 -40 Q0 -90 70 -40 Q86 30 50 64 Q0 84 -50 64 Q-86 30 -70 -40Z`, '#556486', { inset: 8, stitch: '#AFC0E0' });
  felt(g, `M${face * 40} -20 Q${face * 130} -24 ${face * 150} 20 Q${face * 130} 60 ${face * 40} 50Z`, '#62729A', { inset: 6, stitch: '#AFC0E0' });
  feltEll(g, face * 146, 18, 16, 26, '#C99AA8', { inset: 3, sw: 2, stitch: false });
  for (const dy of [0, 22]) felt(g, `M${face * 104} ${34 + dy * .2} Q${face * 96} ${-6 + dy * .2} ${face * 76} ${-14 + dy * .2} Q${face * 92} ${14} ${face * 92} ${40}Z`, '#FFF8EC', { stitch: false });
  felt(g, `M${-face * 30} -64 L${-face * 54} -116 L${-face * 2} -78Z`, '#46547A', { inset: 3, sw: 2 });
  feltCirc(g, face * 20, -14, 10, '#FFF4D6', { stitch: false }); el('circle', { cx: face * 22, cy: -14, r: 5, fill: '#1A0A0A' }, g); return { g }; }
function horseHead(p, face = 1) { const g = G(p);
  for (let i = 0; i < 4; i++) felt(g, `M${-face * 30} ${-80 + i * 30} Q${-face * 80} ${-70 + i * 34} ${-face * 92} ${-30 + i * 34} Q${-face * 60} ${-40 + i * 30} ${-face * 20} ${-50 + i * 30}Z`, i % 2 ? '#2F5DA8' : '#244A8A', { inset: 3, sw: 2 });
  felt(g, `M-46 -70 Q10 -96 52 -50 Q${face > 0 ? 150 : -150} 0 ${face * 150} 34 Q${face * 130} 70 ${face * 70} 60 Q0 70 -50 30 Q-70 -30 -46 -70Z`, '#EEEEF4', { inset: 8, stitch: '#A6A8BE' });
  feltEll(g, face * 128, 40, 30, 22, '#C9CAD8', { inset: 4, sw: 2, stitch: false }); el('circle', { cx: face * 136, cy: 34, r: 5, fill: '#4A4A5A' }, g);
  felt(g, `M${-face * 10} -78 L${-face * 2} -130 L${face * 26} -80Z`, '#E2E2EC', { inset: 3, sw: 2 });
  feltCirc(g, face * 26, -24, 10, '#2F5DA8', { stitch: false }); el('circle', { cx: face * 28, cy: -26, r: 4, fill: '#FFFFFF' }, g);
  gem(g, face * 6, -56, 9, '#2E9C6A'); return { g }; }
// extra arm holding a weapon, for the Panchmukhi form
function itemShape(p, k) { if (k === 'sword') { const s = sword(p); Tf(s, 'translate(0 40) rotate(180)'); return s; }
  const g = G(p);
  if (k === 'trishul') { feltRect(g, -7, -20, 14, 230, 5, FELT.goldD, { inset: 2, sw: 1.6 }); felt(g, 'M-60 160 Q-60 210 0 214 Q60 210 60 160 L44 180 Q40 196 8 198 L8 260 L0 290 L-8 260 L-8 198 Q-40 196 -44 180Z', FELT.silver, { inset: 5, sw: 2, stitch: '#FFFFFF' }); }
  if (k === 'axe') { feltRect(g, -7, -20, 14, 200, 5, '#6A3A1C', { inset: 2, sw: 1.6 }); felt(g, 'M6 140 Q80 120 96 170 Q80 220 6 200Z', FELT.silver, { inset: 5, sw: 2, stitch: '#FFFFFF' }); }
  if (k === 'lotus') { for (let i = 0; i < 5; i++) { const a = -60 + i * 30; const pe = felt(g, 'M0 0 Q22 -40 0 -80 Q-22 -40 0 0Z', i % 2 ? '#F28AB2' : '#E8609A', { inset: 3, sw: 1.6 }); Tf(pe, `translate(0 60) rotate(${180 + a})`); } }
  if (k === 'conch') { felt(g, 'M-30 30 Q-40 90 0 120 Q40 90 30 30 Q0 10 -30 30Z', '#F7F1E4', { inset: 5, sw: 2, stitch: '#C9B898' }); seam(g, 'M-20 50 Q0 70 20 50 M-16 76 Q0 94 16 76', '#C9B898', { sw: 2.5 }); }
  if (k === 'chakra') { felt(g, ellD(0, 70, 52), FELT.gold, { inset: 7, stitch: '#FFF1C4' }); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; seam(g, `M0 70 L${f3(Math.cos(a) * 44)} ${f3(70 + Math.sin(a) * 44)}`, FELT.goldD, { sw: 3, op: 1 }); } }
  if (k === 'mountain') { felt(g, 'M-70 120 L-20 30 L10 70 L40 20 L80 120Z', '#5E8C5A', { inset: 6, sw: 2, stitch: '#CFE8B8' }); felt(g, 'M-20 30 L-4 58 L-30 62Z', '#FFFFFF', { stitch: false }); }
  return g; }
function feltPanchmukhi(p, o = {}) { const H = feltHanuman(p, o);
  const items = ['sword', 'trishul', 'axe', 'lotus', 'conch', 'chakra', 'trishul', 'sword'];
  const X = items.map((k, i) => { const side = i % 2 ? 1 : -1, arm = feltArm(H.back, side, '#C2662A', { band: true }); itemShape(arm.item, k); return { arm, side, n: i >> 1 }; });
  const F = { boar: G(H.heads), horse: G(H.heads), lion: G(H.heads), eagle: G(H.heads) };
  boarHead(F.boar, -1); horseHead(F.horse, 1); const L = lionHead(F.lion); eagleHead(F.eagle, 1);
  const POS = { lion: [-200, -760], eagle: [200, -760], boar: [-120, -985], horse: [140, -990] };
  // on: { lion, eagle, boar, horse, arms } = appearance times
  H.five = (t, on = {}) => { for (const k in F) { const t0 = on[k] ?? 1e9; const u = t < t0 ? 0 : E.outB(inv(t0, t0 + .5, t), 2); vis(F[k], u > .002); const bob = 4 * Math.sin(t * 2 + k.length);
      Tf(F[k], `translate(${POS[k][0]} ${f3(POS[k][1] + bob + (1 - clamp(u)) * 60)}) scale(${f3(u)})`); }
    L.eyes(t, 0, 'angry', 2);
    X.forEach(({ arm, side, n }, i) => { const t0 = (on.arms ?? 1e9) + i * .07, u = t < t0 ? 0 : E.outB(inv(t0, t0 + .6, t), 1.6); vis(arm.sh, u > .002);
      arm.set(side * 96, -660 + n * 26, (40 + n * 32) * u + 4 * Math.sin(t * 1.6 + i), 26 * u); }); };
  return H; }

// ---------- Krishna / Mahabharat props
function peacockFeather(p, x, y, s = 1, rot = 10) { const g = G(p, { transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})` });
  feltStroke(g, bez([0, 60], [4, 10], [-2, -40], [0, -90], 20), u => 6 - 3 * u, '#6A7A3A', { stitch: false });
  felt(g, ellD(0, -110, 42, 62), '#2E8C5A', { inset: 6, sw: 2, stitch: '#B8F0C8' }); felt(g, ellD(0, -104, 26, 38), '#E2B23A', { inset: 4, sw: 1.8, stitch: false });
  felt(g, ellD(0, -100, 18, 26), '#1E5AA8', { stitch: false }); feltEll(g, 0, -96, 9, 12, '#0E1A3A', { stitch: false, tex: 0 }); return g; }
function garland(p) { const g = G(p); const pts = bez([-96, -690], [-80, -440], [80, -440], [96, -690], 22);
  pts.forEach(([x, y], i) => { if (i % 2) gem(g, x, y, 7, '#F2D24A'); else feltCirc(g, x, y, 11, ['#E8466A', '#F2F2F2', '#E8742A'][i / 2 % 3], { stitch: false, inset: 2 }); }); return g; }
function flute(p) { const g = G(p); feltRect(g, -10, -10, 20, 230, 9, '#8A5A2A', { inset: 3, sw: 2, stitch: '#E8C08A' });
  for (const y of [40, 80, 120, 160]) el('circle', { cx: 0, cy: y, r: 4, fill: '#2A1408' }, g); feltRect(g, -12, 190, 24, 14, 5, FELT.gold, { stitch: false }); return g; }
function bowBack(p) { const g = G(p, { transform: 'translate(40 -560) rotate(18)' });
  feltStroke(g, bez([0, -260], [110, -150], [110, 150], [0, 260], 40), u => 18 - 8 * Math.abs(u - .5), '#8A4A20', { inset: 3, sw: 2, stitch: '#E8B87A' });
  el('path', { d: 'M0 -258 L0 258', stroke: '#F2E6C8', 'stroke-width': 3 }, g);
  for (let i = 0; i < 4; i++) feltRect(g, -86 + i * 12, -300 + i * 6, 8, 230, 3, '#B07A3A', { stitch: false }); return g; }
// side-view soldier (one drawing, re-used with <use>), feet at 0, ~ 520 tall
function feltSoldier(p, o = {}) { const g = G(p), skin = o.skin || '#C98A5E', arm = o.armor || '#8A6A2A';
  feltRect(g, 116, -560, 10, 560, 4, '#6A3A1C', { stitch: false }); felt(g, 'M121 -610 L105 -555 L137 -555Z', FELT.silver, { stitch: false });
  for (const s of [-1, 1]) feltRect(g, s * 22 - 12, -170, 24, 160, 6, skin, { inset: 3, sw: 1.6 });
  felt(g, 'M-60 -360 L60 -360 L66 -170 L-66 -170Z', o.cloth || '#7A1420', { inset: 5, sw: 2 });
  felt(g, 'M-56 -420 Q0 -440 56 -420 L60 -300 L-60 -300Z', arm, { inset: 5, sw: 2, stitch: '#F2D58A' });
  feltEll(g, 0, -480, 46, 52, skin, { inset: 5, sw: 2 }); felt(g, 'M-50 -486 Q-50 -546 0 -548 Q50 -546 50 -486 L40 -500 L-40 -500Z', arm, { inset: 4, sw: 2, stitch: '#F2D58A' });
  felt(g, 'M0 -548 L-8 -580 L8 -580Z', '#C2243A', { stitch: false });
  for (const s of [-1, 1]) { el('circle', { cx: s * 16, cy: -478, r: 5, fill: '#1A0A0A' }, g); }
  el('path', { d: 'M-12 -456 Q0 -450 12 -456', stroke: '#2A0A0A', 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round' }, g);
  felt(g, ellD(-58, -300, 46, 60), o.shield || '#A8202E', { inset: 6, sw: 2, stitch: FELT.goldL }); gem(g, -58, -300, 10, FELT.gold);
  feltRect(g, 80, -400, 34, 120, 12, skin, { inset: 3, sw: 1.6 }); return g; }
// side-view horse, faces +x; upd(t, run 0..1)
function feltHorse(p, o = {}) { const g = G(p), col = o.col || '#F2F0EA', dk = shade(col, -.25), legs = [];
  for (let i = 0; i < 4; i++) { const lg = G(g); feltRect(lg, -9, 0, 18, 150, 7, i % 2 ? dk : col, { inset: 3, sw: 1.6 }); feltRect(lg, -11, 140, 22, 16, 4, '#5A4A40', { stitch: false }); legs.push(lg); }
  feltStroke(g, bez([-150, -40], [-200, -30], [-220, 40], [-200, 90], 24), u => 30 - 18 * u, o.mane || '#C9C2B2', { inset: 3, sw: 1.6 });
  felt(g, ellD(0, -10, 160, 70), col, { inset: 9 }); felt(g, 'M100 -50 Q150 -150 190 -190 L240 -160 Q180 -90 160 -10Z', col, { inset: 6 });
  felt(g, 'M180 -200 Q230 -230 290 -160 Q296 -132 270 -128 Q230 -140 200 -130Z', col, { inset: 5, sw: 2 });
  felt(g, 'M196 -206 L190 -250 L214 -212Z', col, { inset: 2, sw: 1.4 }); el('circle', { cx: 232, cy: -180, r: 6, fill: '#1A0A0A' }, g);
  feltStroke(g, bez([110, -80], [140, -150], [170, -190], [200, -214], 20), () => 22, o.mane || '#C9C2B2', { inset: 3, sw: 1.6 });
  feltRect(g, -20, -70, 90, 26, 8, '#C2243A', { inset: 3, sw: 1.6, stitch: FELT.goldL });
  const XS = [-110, -80, 90, 120];
  return { g, upd(t, run = 1) { legs.forEach((lg, i) => { const a = run * 28 * Math.sin(t * 9 + (i < 2 ? 0 : Math.PI) + (i % 2) * 1.2); Tf(lg, `translate(${XS[i]} 30) rotate(${f3(a)})`); }); } }; }
// chariot (side view, faces +x): body, wheel (spins), flag; returns { g, seat, upd(t, spin) }
function feltChariot(p) { const g = G(p);
  feltRect(g, 210, -40, 260, 18, 8, '#6A3A1C', { inset: 3, sw: 1.6 });
  const flag = G(g); feltRect(flag, -150, -720, 12, 520, 4, '#6A3A1C', { stitch: false }); felt(flag, 'M-138 -720 Q-60 -700 20 -690 Q-40 -650 10 -610 Q-60 -630 -138 -620Z', '#F08A1A', { inset: 5, sw: 2, stitch: '#FFE09A' });
  const seat = G(g);
  felt(g, 'M-200 -300 L180 -300 Q230 -300 230 -240 L210 -60 L-210 -60 Z', '#B8242E', { inset: 10, stitch: FELT.goldL });
  feltRect(g, -214, -320, 440, 34, 10, FELT.gold, { inset: 4, sw: 2, stitch: '#FFF1C4' }); for (let i = 0; i < 5; i++) gem(g, -150 + i * 80, -180, 12, i % 2 ? '#2E9C6A' : FELT.gold);
  const wh = G(g); felt(wh, ringD2(0, 0, 130, 104), FELT.goldD, { inset: 4, stitch: '#FFE09A' }); feltCirc(wh, 0, 0, 26, FELT.gold, { inset: 4 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; feltStroke(wh, [[Math.cos(a) * 24, Math.sin(a) * 24], [Math.cos(a) * 106, Math.sin(a) * 106]], () => 10, FELT.goldD, { stitch: false }); }
  return { g, seat, upd(t, spin = 1) { Tf(wh, `translate(-20 -60) rotate(${f3(t * 160 * spin)})`); Tf(flag, `skewY(${f3(2 * Math.sin(t * 4))})`); } }; }
const ringD2 = (cx, cy, R, r) => `M${cx - R} ${cy} A${R} ${R} 0 1 1 ${cx + R} ${cy} A${R} ${R} 0 1 1 ${cx - R} ${cy}Z M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy}Z`;
// balance scale (nyay): upd(t, tilt deg) ; pans: .L .R groups to put things in
function feltScale(p) { const g = G(p);
  feltRect(g, -16, -520, 32, 520, 8, FELT.goldD, { inset: 4, stitch: '#FFE09A' }); felt(g, 'M-120 0 L120 0 L80 -50 L-80 -50Z', FELT.gold, { inset: 5, stitch: '#FFF1C4' });
  const beam = G(g); feltRect(beam, -300, -14, 600, 28, 12, FELT.gold, { inset: 4, stitch: '#FFF1C4' }); feltCirc(beam, 0, 0, 30, FELT.goldD, { inset: 4 });
  const pans = [-1, 1].map(s => { const pg = G(g); for (const dx of [-80, 80]) el('path', { d: `M0 0 L${dx} 230`, stroke: FELT.goldD, 'stroke-width': 4 }, pg); const load = G(pg); felt(pg, 'M-110 230 Q0 300 110 230Z', FELT.gold, { inset: 5, stitch: '#FFF1C4' }); return { pg, load, s }; });
  return { g, L: pans[0].load, R: pans[1].load, upd(t, tilt = 0) { Tf(beam, `translate(0 -520) rotate(${f3(tilt)})`); pans.forEach(({ pg, s }) => { const a = tilt * Math.PI / 180; Tf(pg, `translate(${f3(s * 300 * Math.cos(a))} ${f3(-520 + s * 300 * Math.sin(a))})`); }); } }; }

// ---------- Shiva and Ravan (built on feltHuman)
function damru(p) { const g = G(p); felt(g, 'M-34 -40 L34 -40 L6 0 L34 40 L-34 40 L-6 0Z', '#B5562C', { inset: 4, sw: 1.6, stitch: '#FFE09A' }); for (const y of [-40, 40]) feltEll(g, 0, y, 34, 9, '#F2E6C8', { stitch: false }); return g; }
function feltShiva(p, o = {}) {
  const r = feltHuman(p, { skin: '#9DB6D6', dhoti: '#E8963A', pleat: '#F2B860', sash: null, hair: 'bun', hairCol: '#3A2A20', band: true, neck: false, seed: 12,
    weapon: q => { const t = G(q); itemShape(t, 'trishul'); Tf(t, 'translate(34 60) rotate(180) scale(1.7)'); const d = damru(t); Tf(d, 'translate(0 150) scale(.7)'); }, ...o });
  const under = G(r.g); r.g.insertBefore(under, r.arms.R.sh);
  for (const [x, y] of [[-70, -430], [10, -400], [70, -350], [-40, -300], [40, -240], [-90, -260]]) felt(under, `M${x - 22} ${y} Q${x} ${y - 14} ${x + 26} ${y + 4} Q${x} ${y + 4} ${x - 22} ${y}Z`, '#2A1408', { stitch: false, edge: false, tex: 0 });
  feltStroke(under, bez([-80, -705], [-110, -620], [110, -620], [80, -705], 30), () => 22, '#3E8C5A', { inset: 3, sw: 1.6, stitch: '#BFF0C8' });
  const sh = G(under, { transform: 'translate(86 -712) rotate(-30)' }); felt(sh, 'M0 -36 Q30 -30 30 0 Q24 26 0 30 Q-24 26 -30 0 Q-30 -30 0 -36Z', '#3E8C5A', { inset: 4, sw: 1.6, stitch: '#BFF0C8' }); for (const s of [-1, 1]) el('circle', { cx: s * 10, cy: -8, r: 3.5, fill: '#E2263A' }, sh);
  const mala = bez([-90, -690], [-70, -470], [70, -470], [90, -690], 20); mala.forEach(([x, y]) => feltCirc(under, x, y, 8, '#7A3A1C', { stitch: false, inset: 2 }));
  const hd = r.head.firstChild;   // head group
  for (const dy of [-850, -840, -830]) el('path', { d: `M-44 ${dy} L44 ${dy}`, stroke: '#FFF6E6', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, hd);
  felt(hd, 'M0 -866 Q8 -852 0 -836 Q-8 -852 0 -866Z', '#C2243A', { stitch: false, edge: false });
  felt(hd, 'M-30 -990 Q-46 -940 -10 -918 Q-34 -950 -16 -984Z', '#F6F0D8', { stitch: false });   // crescent moon on the jata
  feltStroke(hd, bez([20, -960], [60, -990], [70, -930], [40, -900], 16), () => 10, '#BFE6F8', { stitch: false, op: .9 });   // Ganga
  return r; }
function feltRavan(p, o = {}) {
  const r = feltHuman(p, { skin: '#9A6440', dhoti: '#2E1A40', pleat: '#4A2E66', sash: '#B8242E', crown: true, crownH: 140, gem: '#1E1A2E', mustache: true, band: true, seed: 15,
    weapon: q => { const s = sword(q); Tf(s, 'translate(0 40) rotate(180)'); }, ...o });
  const extra = G(r.head); r.head.insertBefore(extra, r.head.firstChild);
  for (const i of [0, 8, 1, 7, 2, 6, 3, 5, 4]) { const a = (-88 + i * 22) * Math.PI / 180, x = Math.sin(a) * 200, y = -770 - Math.cos(a) * 175; const h = G(extra, { transform: `translate(${f3(x)} ${f3(y + 800 * .64)}) scale(.64)` });
    feltEll(h, 0, -800, 70, 82, '#8A5636', { inset: 6, sw: 2 }); mukut(h, -868, { h: 100, w: 56, gem: '#1E1A2E' });
    for (const s of [-1, 1]) { el('ellipse', { cx: s * 26, cy: -805, rx: 14, ry: 9, fill: '#FFF8EC', stroke: FELT.ink, 'stroke-width': 3 }, h); el('circle', { cx: s * 26, cy: -805, r: 5, fill: '#1A0A0A' }, h); el('path', { d: `M${s * 12} -830 L${s * 42} -822`, stroke: FELT.ink, 'stroke-width': 6, 'stroke-linecap': 'round' }, h); }
    felt(h, 'M-40 -748 Q-22 -764 0 -752 Q22 -764 40 -748 Q24 -740 0 -744 Q-24 -740 -40 -748Z', '#14100E', { stitch: false, edge: false }); }
  return r; }
