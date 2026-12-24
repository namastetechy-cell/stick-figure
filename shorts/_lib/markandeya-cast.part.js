// Markandeya episode cast (needs felt.part.js + felt-cast.part.js).
// Unlike feltHuman (one shared face/body), feltFig builds each character from its own parts:
//   build: 'slim' | 'broad' (Shiva) | 'fat' (Yama) | 'old' (stooped sage) | 'child'
//   head:  'oval' | 'long' | 'round' | 'wide' | 'gaunt'
//   eyes:  'half' (meditative lids) | 'almond' | 'round' (child, shiny) | 'bulge' (red-rimmed) | 'kind' (crow's feet) | 'worried'
//   hair:  'jata' (Shiva) | 'jataGrey' | 'youngJata' | 'shikha' | 'bun' | 'cap'
//   beard: 'forked' | 'short';  mous: 'curl' | 'thin' | 'neat' | 'droop';  crown: 'thorn'
// Feet at y=0. upd(t, { aL, bL, aR, bR, look, mood, tilt, talk, third (0..1 third-eye open), fury (0..1) }).

{ const rg = (id, stops) => { const e = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([o, c_, a = 1]) => el('stop', { offset: o, 'stop-color': c_, 'stop-opacity': a }, e)); };
  rg('gFury', [['0', '#FFE0A0', .9], ['.4', '#E8401E', .6], ['1', '#8A0A0A', 0]]); rg('gCalm', [['0', '#E8F6FF', .9], ['.45', '#9FD0F0', .45], ['1', '#6AA0E0', 0]]); }
const BUILD = {
  slim:  { sx: 104, sy: -690, hy: -800, k: 1, legTop: -200, legIn: 22, legOut: 60, torso: 'M-104 -700 Q-114 -560 -80 -450 L80 -450 Q114 -560 104 -700 Q0 -726 -104 -700Z', waist: -470, hem: -180, gw: 96 },
  old:   { sx: 96, sy: -670, hy: -770, k: .9, legTop: -200, legIn: 22, legOut: 54, torso: 'M-96 -680 Q-108 -560 -78 -450 L78 -450 Q108 -560 96 -680 Q0 -704 -96 -680Z', waist: -470, hem: -190, gw: 90 },
  broad: { sx: 150, sy: -715, hy: -830, k: 1.32, legTop: -210, legIn: 26, legOut: 72, torso: 'M-156 -724 Q-176 -640 -104 -450 L104 -450 Q176 -640 156 -724 Q0 -760 -156 -724Z', waist: -470, hem: -170, gw: 112 },
  fat:   { sx: 158, sy: -650, hy: -770, k: 1.5, legTop: -250, legIn: 30, legOut: 100, torso: 'M-150 -668 Q-250 -530 -206 -360 Q-130 -262 0 -262 Q130 -262 206 -360 Q250 -530 150 -668 Q0 -706 -150 -668Z', waist: -330, hem: -130, gw: 190, L1: 138, L2: 128 },
  child: { sx: 84, sy: -560, hy: -690, k: .85, legTop: -170, legIn: 18, legOut: 50, torso: 'M-84 -570 Q-92 -450 -66 -360 L66 -360 Q92 -450 84 -570 Q0 -590 -84 -570Z', waist: -380, hem: -150, gw: 78, L1: 128, L2: 118 },
};
const HEAD = {
  oval:  'M0 -88 Q74 -88 74 0 Q74 88 0 88 Q-74 88 -74 0 Q-74 -88 0 -88Z',
  long:  'M0 -100 Q64 -100 66 -18 Q66 52 40 86 Q20 106 0 106 Q-20 106 -40 86 Q-66 52 -66 -18 Q-64 -100 0 -100Z',
  round: 'M0 -86 Q88 -86 88 0 Q88 86 0 86 Q-88 86 -88 0 Q-88 -86 0 -86Z',
  wide:  'M0 -96 Q104 -96 110 -10 Q114 62 82 92 Q42 114 0 114 Q-42 114 -82 92 Q-114 62 -110 -10 Q-104 -96 0 -96Z',
  gaunt: 'M0 -102 Q60 -102 62 -20 Q62 40 44 80 Q24 110 0 112 Q-24 110 -44 80 Q-62 40 -62 -20 Q-60 -102 0 -102Z',
};
function figArm(p, side, skin, k = 1, o = {}) { const L1 = o.L1 || 162, L2 = o.L2 || 150, sh = G(p), up = G(sh), fore = G(up), hand = G(fore);
  const a = 24 * k, b = 21 * k, c = 17 * k;
  felt(up, `M${-a} 0 Q${-a - 5} ${L1 * .55} ${-b} ${L1 + 6} L${b} ${L1 + 6} Q${a + 5} ${L1 * .55} ${a} 0 Q0 ${-26 * k} ${-a} 0Z`, skin, { inset: 6, sw: 2.6 });
  if (o.muscle) seam(up, `M${-a * .4} 20 Q${a * .6} ${L1 * .4} ${-a * .2} ${L1 * .8}`, shade(skin, -.3), { sw: 3, op: .5 });
  if (o.band) feltRect(up, -a - 3, 30, 2 * a + 6, 16, 5, o.band, { inset: 3, sw: 2, stitch: '#FFF1C4' });
  if (o.rudra) for (let i = 0; i < 5; i++) feltCirc(up, -a + i * a / 2, 40, 6, '#6A3418', { stitch: false, inset: 1 });
  Tf(fore, `translate(0 ${L1})`); felt(fore, `M${-b} 0 L${-c} ${L2} L${c} ${L2} L${b} 0 Q0 -10 ${-b} 0Z`, skin, { inset: 6, sw: 2.6 });
  if (o.cuff) feltRect(fore, -b, L2 - 34, 2 * b, 14, 5, o.cuff, { inset: 3, sw: 2, stitch: false });
  Tf(hand, `translate(0 ${L2 + 6})`); const item = G(hand); feltEll(hand, 0, 16, 25 * Math.sqrt(k), 28 * Math.sqrt(k), skin, { inset: 5, sw: 2.2 });
  return { sh, up, fore, hand, item, set(x, y, A, B) { Tf(sh, `translate(${f3(x)} ${f3(y)})`); Tf(up, `rotate(${f3(-side * A)})`); Tf(fore, `translate(0 ${L1}) rotate(${f3(-side * B)})`); } }; }
// eyes centred at (±ex, 0) in head coords; returns upd(t, look, mood, seed)
function figEyes(p, type, o = {}) { const g = G(p), ex = o.ex || 30, skin = o.skin, W = [], I = [], lids = [];
  for (const s of [-1, 1]) { const w = G(g), x = s * ex; let iris;
    if (type === 'round') { el('circle', { cx: x, cy: 0, r: 19, fill: '#FFFDF4', stroke: FELT.ink, 'stroke-width': 3 }, w); iris = G(w); el('circle', { cx: 0, cy: 2, r: 11, fill: '#2A1A10' }, iris); el('circle', { cx: 4, cy: -3, r: 4, fill: '#FFF' }, iris); }
    else if (type === 'bulge') { el('circle', { cx: x, cy: 0, r: 23, fill: '#FFF6E0', stroke: '#B8202E', 'stroke-width': 5 }, w); el('circle', { cx: x, cy: 0, r: 23, fill: 'none', stroke: FELT.ink, 'stroke-width': 2 }, w); iris = G(w); el('circle', { cx: 0, cy: 0, r: 8, fill: '#140A06' }, iris); }
    else if (type === 'kind') { el('path', { d: `M${x - 18} 0 Q${x} -10 ${x + 18} 0 Q${x} 7 ${x - 18} 0Z`, fill: '#FFF8EC', stroke: FELT.ink, 'stroke-width': 3 }, w); iris = G(w); el('circle', { cx: 0, cy: 0, r: 6, fill: '#2A1A10' }, iris);
      for (const d of [-7, 0, 7]) el('path', { d: `M${x + s * 22} ${d} l${s * 10} ${d * .4}`, stroke: shade(skin, -.45), 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g); }
    else { const h = type === 'half' ? 13 : 14; el('path', { d: `M${x - 20} 0 Q${x} ${-h} ${x + 20} 0 Q${x} ${h * .8} ${x - 20} 0Z`, fill: '#FFF8EC', stroke: FELT.ink, 'stroke-width': 3 }, w); iris = G(w); el('circle', { cx: 0, cy: 1, r: 7.5, fill: o.iris || '#1E120E' }, iris); if (o.shine) el('circle', { cx: 3, cy: -2, r: 2.6, fill: '#FFF' }, iris); }
    if (type === 'half') { const lid = G(w); el('path', { d: `M${x - 23} 1 Q${x} -17 ${x + 23} 1 L${x + 23} -18 L${x - 23} -18Z`, fill: skin }, lid); el('path', { d: `M${x - 22} 1.5 Q${x} -5 ${x + 22} 1.5`, fill: 'none', stroke: FELT.ink, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, lid); lids.push(lid); }
    else if (type !== 'round' && type !== 'bulge') el('path', { d: `M${x - 21} -1 Q${x} -17 ${x + 21} -1`, fill: 'none', stroke: FELT.ink, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, w);
    if (o.lashes) el('path', { d: `M${x + s * 16} -8 l${s * 8} -6`, stroke: FELT.ink, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, w);
    W.push(w); I.push(iris); }
  const brows = [-1, 1].map(s => o.thickBrow ? felt(g, '', o.brow || FELT.ink, { stitch: false, edge: false, tex: 0 }) : el('path', { d: '', fill: 'none', stroke: o.brow || FELT.ink, 'stroke-width': o.browW || 7, 'stroke-linecap': 'round' }, g));
  const tears = o.tear ? [-1, 1].map(s => el('path', { d: `M${s * ex + s * 8} 16 Q${s * ex + s * 13} 28 ${s * ex + s * 8} 34 Q${s * ex + s * 3} 28 ${s * ex + s * 8} 16Z`, fill: '#9FD8F0', stroke: '#4A8AB0', 'stroke-width': 1.5 }, g)) : [];
  return (t, look = 0, mood = 'calm', seed = 1) => { const ph = (t + seed * 1.7) % 3.6, closed = mood === 'sleep' || mood === 'pray', bl = closed ? .08 : ph < .12 ? Math.max(.08, Math.abs(ph - .06) / .06) : 1;
    const wide = mood === 'fury' || mood === 'shock';
    W.forEach((w, k) => { const s = k ? 1 : -1; Tf(w, `scale(1 ${f3(bl * (wide && type !== 'bulge' ? 1.25 : 1))})`); Tf(I[k], `translate(${f3(s * ex + look * 7)} 0)`); });
    lids.forEach(l => vis(l, !wide));
    const ang = mood === 'fury' || mood === 'angry' ? 1 : mood === 'sad' || mood === 'worry' ? -1 : 0;
    brows.forEach((e, k) => { const s = k ? 1 : -1, a = o.browAng ?? 0, A = ang + a;
      if (o.thickBrow) e.setAttribute('d', `M${s * (ex - 26)} ${f3(-24 + A * 12)} Q${s * ex} ${f3(-44 - A * 2)} ${s * (ex + 30)} ${f3(-34 - A * 10)} L${s * (ex + 28)} ${f3(-24 - A * 10)} Q${s * ex} ${f3(-32)} ${s * (ex - 24)} ${f3(-14 + A * 12)}Z`);
      else e.setAttribute('d', `M${s * (ex - 18)} ${f3(-25 + A * 9)} Q${s * ex} ${f3(-33)} ${s * (ex + 20)} ${f3(-27 - A * 8)}`); });
    tears.forEach(e => vis(e, mood === 'sad' || mood === 'worry')); }; }
// hair / crowns, drawn into back (behind body) and front (over the head) groups; head-local coords (head centre 0,0)
function figHair(back, front, o, skin) { const hc = o.hairCol || '#1E1414', st = shade(hc, .3);
  if (o.hair === 'jata') {
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) feltStroke(back, bez([s * (50 + i * 14), -40], [s * (90 + i * 16), 60], [s * (100 + i * 12), 180], [s * (80 + i * 20), 300 + i * 30], 24), u => 20 - 10 * u, shade(hc, i * .06), { inset: 3, sw: 1.6, stitch: false });
    felt(back, 'M-84 10 Q-96 -90 0 -104 Q96 -90 84 10Z', hc, { inset: 6, stitch: st });
    const top = G(front); for (const [y, rx, ry] of [[-110, 62, 42], [-160, 50, 36], [-204, 38, 30], [-238, 24, 20]]) felt(top, ellD(0, y, rx, ry), hc, { inset: 5, sw: 2, stitch: st });
    for (const y of [-130, -182]) seam(top, `M${-40} ${y} Q0 ${y + 14} 40 ${y}`, st, { sw: 3 });
    for (let i = 0; i < 7; i++) feltCirc(top, -48 + i * 16, -96 + Math.abs(i - 3) * -2, 6, '#6A3418', { stitch: false, inset: 1 });
    felt(top, 'M-62 -200 Q-90 -150 -60 -116 Q-74 -150 -50 -190Z', '#F6F0D8', { inset: 2, sw: 1.6, stitch: false });   // crescent moon
    feltStroke(top, bez([18, -250], [60, -290], [90, -230], [70, -180], 16), () => 11, '#9FD8F8', { stitch: false });  // Ganga
    feltCirc(top, 20, -252, 8, '#DFF4FF', { stitch: false });
    felt(front, 'M-76 -24 Q-78 -92 0 -98 Q78 -92 76 -24 Q48 -64 0 -66 Q-48 -64 -76 -24Z', hc, { inset: 5, stitch: st }); }
  if (o.hair === 'jataGrey' || o.hair === 'youngJata') { const grey = o.hair === 'jataGrey';
    if (grey) for (const s of [-1, 1]) feltStroke(back, bez([s * 50, -30], [s * 84, 40], [s * 84, 120], [s * 70, 190], 20), u => 18 - 8 * u, hc, { inset: 3, sw: 1.6, stitch: false });
    felt(back, 'M-74 0 Q-84 -88 0 -98 Q84 -88 74 0Z', hc, { inset: 6, stitch: st });
    const k = grey ? 1 : .8; felt(front, ellD(0, -112 * k - 6, 40 * k, 34 * k), hc, { inset: 5, sw: 2, stitch: st }); seam(front, `M${-30 * k} ${-112 * k} Q0 ${-100 * k} ${30 * k} ${-112 * k}`, st, { sw: 3 });
    if (!grey) for (let i = 0; i < 5; i++) feltCirc(front, -24 + i * 12, -84, 5, '#6A3418', { stitch: false, inset: 1 });
    felt(front, 'M-70 -30 Q-70 -88 0 -92 Q70 -88 70 -30 Q40 -62 0 -62 Q-40 -62 -70 -30Z', hc, { inset: 4, stitch: st }); }
  if (o.hair === 'shikha') { feltStroke(front, bez([14, -84], [30, -120], [60, -130], [70, -96], 16), u => 12 - 6 * u, hc, { stitch: false });
    el('path', { d: 'M-70 -20 Q-70 -84 0 -88 Q70 -84 70 -20', fill: 'none', stroke: shade(skin, -.2), 'stroke-width': 3, 'stroke-dasharray': '2 6', opacity: .6 }, front); }
  if (o.hair === 'bun') { felt(back, ellD(0, -40, 92, 70), hc, { inset: 6, stitch: st }); feltCirc(back, 0, -100, 44, hc, { inset: 5, stitch: st }); for (let i = 0; i < 6; i++) feltCirc(back, -36 + i * 14, -124 + Math.abs(i - 2.5) * 3, 7, '#FFFFFF', { stitch: false, inset: 1 });
    felt(front, 'M-78 -10 Q-82 -94 0 -96 Q82 -94 78 -10 Q66 -60 4 -80 L0 -66 L-4 -80 Q-66 -60 -78 -10Z', hc, { inset: 5, stitch: st }); }
  if (o.hair === 'cap') felt(front, 'M-100 -24 Q-100 -100 0 -102 Q100 -100 100 -24 Q60 -70 0 -72 Q-60 -70 -100 -24Z', hc, { inset: 5, stitch: st });
  if (o.crown === 'thorn') { const c = G(front); const n = 9, w = 118, y0 = -64;
    let d = `M${-w} ${y0}`; for (let i = 0; i <= n; i++) { const x = -w + i * 2 * w / n, h = 150 - Math.abs(i - n / 2) * 18; if (i < n) d += ` L${f3(x + w / n)} ${f3(y0 - h)} L${f3(x + 2 * w / n)} ${y0}`; }
    felt(c, d + 'Z', '#2A1A24', { inset: 6, stitch: '#E2A93B' });
    for (let i = 0; i < n; i++) { const x = -w + (i + .5) * 2 * w / n, h = 150 - Math.abs(i + .5 - n / 2) * 18; felt(c, `M${f3(x - 9)} ${f3(y0 - h + 30)} L${f3(x)} ${f3(y0 - h)} L${f3(x + 9)} ${f3(y0 - h + 30)}Z`, FELT.gold, { stitch: false }); }
    feltRect(c, -w - 8, y0 - 20, 2 * w + 16, 40, 10, FELT.gold, { inset: 5, sw: 2.4, stitch: '#FFF1C4' });
    const sk = G(c, { transform: `translate(0 ${y0 - 70})` }); felt(sk, 'M-26 -10 Q-26 -40 0 -40 Q26 -40 26 -10 Q26 8 14 12 L14 22 L-14 22 L-14 12 Q-26 8 -26 -10Z', '#F2EAD8', { inset: 3, sw: 2, stitch: false });
    for (const s of [-1, 1]) el('circle', { cx: s * 10, cy: -14, r: 6, fill: '#2A0A0A' }, sk); el('path', { d: 'M-8 16 L-8 22 M0 16 L0 22 M8 16 L8 22', stroke: '#2A0A0A', 'stroke-width': 2 }, sk);
    for (const s of [-1, 1]) gem(c, s * 70, y0, 10, '#B8202E'); } }
// full figure
function feltFig(p, o = {}) { const B = BUILD[o.build || 'slim'], skin = o.skin || '#E8B48A', dk = shade(skin, -.25), k = B.k;
  const g = G(p, { filter: 'url(#fSh)' }), aura = G(g), back = G(g);
  const hx = o.build === 'old' ? 18 : 0;
  // legs + feet
  for (const s of [-1, 1]) { felt(g, `M${s * B.legIn} ${B.legTop} L${s * B.legOut} ${B.legTop} L${s * (B.legOut - 6)} -22 L${s * (B.legIn + 2)} -22Z`, skin, { inset: 5, sw: 2.4 }); feltEll(g, s * (B.legIn + B.legOut) / 2, -14, 36 * Math.sqrt(k), 16, o.shoe || dk, { inset: 4, sw: 2 }); }
  const armB = figArm(g, -1, skin, k, { ...o.arm, L1: B.L1, L2: B.L2 });
  // neck + torso
  felt(g, `M${-28 * k} ${B.hy + 60} L${28 * k} ${B.hy + 60} L${30 * k} ${B.sy} L${-30 * k} ${B.sy}Z`, skin, { stitch: false });
  felt(g, B.torso, o.top || skin, { inset: 9 });
  if (!o.top && o.build === 'broad') { seam(g, 'M-110 -640 Q-56 -596 -6 -640 M6 -640 Q56 -596 110 -640', shade(skin, -.3), { sw: 3.5, op: .6 }); for (const y of [-560, -515]) seam(g, `M-36 ${y} L-6 ${y} M6 ${y} L36 ${y}`, shade(skin, -.3), { sw: 3, op: .5 }); seam(g, 'M0 -600 L0 -480', shade(skin, -.3), { sw: 3, op: .4 }); }
  if (!o.top && o.build === 'old') for (const y of [-610, -580, -550]) seam(g, `M-60 ${y} Q-30 ${y + 10} -10 ${y} M10 ${y} Q30 ${y + 10} 60 ${y}`, shade(skin, -.3), { sw: 2.6, op: .5 });
  if (!o.top && (o.build === 'slim' || o.build === 'child')) seam(g, `M-54 ${B.sy + 50} Q-27 ${B.sy + 78} 0 ${B.sy + 60} Q27 ${B.sy + 78} 54 ${B.sy + 50}`, shade(skin, -.3), { sw: 3, op: .55 });
  if (o.build === 'fat') { feltEll(g, 0, -420, 120, 110, shade(o.top || skin, .12), { inset: 6, stitch: false, tex: .5 }); feltCirc(g, 0, -400, 7, shade(skin, -.4), { stitch: false }); }
  if (o.armor) { felt(g, `M${-B.sx + 10} ${B.sy - 6} Q0 ${B.sy + 70} ${B.sx - 10} ${B.sy - 6} L${B.sx - 20} ${B.sy + 40} Q0 ${B.sy + 120} ${-B.sx + 20} ${B.sy + 40}Z`, o.armor, { inset: 6, sw: 2.4, stitch: FELT.gold }); for (let i = 0; i < 5; i++) gem(g, -60 + i * 30, B.sy + 60 + Math.abs(i - 2) * -8, 7, '#B8202E'); }
  if (o.janeu) feltStroke(g, bez([-B.sx + 20, B.sy + 4], [-30, B.sy + 120], [40, B.sy + 220], [B.sx - 30, B.waist + 10], 30), () => 5, '#FFF8EC', { stitch: false, edge: false });
  if (o.sash) feltStroke(g, bez([-B.sx, B.sy + 10], [-40, B.sy + 80], [40, B.waist - 60], [B.sx - 10, B.waist + 10], 30), () => 34, o.sash, { inset: 5, sw: 2.4 });
  if (o.mala) { const pts = bez([-B.sx * .7, B.sy + 4], [-B.sx * .6, B.sy + 230], [B.sx * .6, B.sy + 230], [B.sx * .7, B.sy + 4], 24); pts.forEach(([x, y], i) => feltCirc(g, x, y, 8, i === 12 ? FELT.gold : '#6A3418', { stitch: false, inset: 2 })); }
  // lower garment
  const gw = B.gw, top = B.waist, hem = B.hem;
  if (o.saree) { felt(g, `M${-gw} ${top} L${gw} ${top} Q${gw * 1.5} ${top + 200} ${gw * 1.7} -30 Q0 -6 ${-gw * 1.7} -30 Q${-gw * 1.5} ${top + 200} ${-gw} ${top}Z`, o.saree, { inset: 10 });
    felt(g, `M${-gw * 1.66} -70 Q0 -44 ${gw * 1.66} -70 L${gw * 1.7} -30 Q0 -6 ${-gw * 1.7} -30Z`, o.border || '#FFFFFF', { inset: 3, sw: 2, stitch: false });
    for (const x of [-50, 0, 50]) seam(g, `M${x * .5} ${top + 20} Q${x * .9} ${top + 200} ${x * 1.6} -60`, shade(o.saree, -.2), { sw: 3, op: .6 });
    feltStroke(g, bez([-B.sx, B.sy + 6], [-30, B.sy + 90], [50, B.waist - 40], [B.sx, B.waist + 30], 30), () => 46, o.pallu || o.saree, { inset: 5, sw: 2.4, stitch: o.border || '#FFF' }); }
  else if (o.tiger) { const d = `M${-gw} ${top} L${gw} ${top} L${gw * 1.3} ${hem - 10} L${gw * .9} ${hem + 14} L${gw * .55} ${hem - 6} L${gw * .2} ${hem + 18} L${-gw * .2} ${hem - 4} L${-gw * .55} ${hem + 16} L${-gw * .9} ${hem - 6} L${-gw * 1.3} ${hem + 10}Z`;
    felt(g, d, '#E8902A', { inset: 8, stitch: '#FFE0A8' }); for (let i = 0; i < 7; i++) { const x = -gw + 20 + i * gw * .3, y = top + 50 + (i % 3) * 70; felt(g, `M${x} ${y} Q${x + 24} ${y + 10} ${x + 40} ${y + 34} Q${x + 18} ${y + 22} ${x - 4} ${y + 16}Z`, '#2A140A', { stitch: false, edge: false, tex: 0 }); }
    feltRect(g, -gw - 4, top - 8, 2 * gw + 8, 30, 8, '#7A4A20', { inset: 4, sw: 2.2, stitch: '#E8C08A' }); }
  else { const dh = o.dhoti || '#E2A12E'; felt(g, `M${-gw} ${top} L${gw} ${top} L${gw * 1.28} ${hem} L${30 * k} ${hem + 12} L0 ${hem - 70} L${-30 * k} ${hem + 12} L${-gw * 1.28} ${hem}Z`, dh, { inset: 9 });
    if (o.dhotiBorder) felt(g, `M${gw * 1.2} ${hem - 22} L${gw * 1.28} ${hem} L${30 * k} ${hem + 12} L${30 * k} ${hem - 10}Z M${-gw * 1.2} ${hem - 22} L${-gw * 1.28} ${hem} L${-30 * k} ${hem + 12} L${-30 * k} ${hem - 10}Z`, o.dhotiBorder, { stitch: false });
    feltRect(g, -gw - 2, top - 8, 2 * gw + 4, 30, 8, o.belt || shade(dh, -.3), { inset: 4, sw: 2.4, stitch: '#FFE09A' }); felt(g, `M${-22 * k} ${top + 22} L${22 * k} ${top + 22} L${30 * k} ${hem - 50} L0 ${hem - 25} L${-30 * k} ${hem - 50}Z`, o.pleat || shade(dh, .25), { inset: 4, sw: 2.2 });
    if (o.belt) for (const s of [-1, 0, 1]) gem(g, s * gw * .55, top + 7, 9, '#B8202E'); }
  // snake around the neck (Shiva)
  if (o.snake) { feltStroke(g, bez([-70, B.hy + 90], [-120, B.sy + 60], [120, B.sy + 60], [80, B.hy + 90], 30), () => 20, '#3E8C5A', { inset: 3, sw: 1.6, stitch: '#BFF0C8' });
    const sh = G(g, { transform: `translate(${B.sx - 40} ${B.sy - 20}) rotate(-20)` }); felt(sh, 'M0 -40 Q34 -34 34 0 Q28 30 0 34 Q-28 30 -34 0 Q-34 -34 0 -40Z', '#3E8C5A', { inset: 4, sw: 1.6, stitch: '#BFF0C8' }); feltEll(sh, 0, 4, 14, 22, '#D8F0C0', { stitch: false }); for (const s of [-1, 1]) el('circle', { cx: s * 12, cy: -12, r: 4.5, fill: '#D7263D' }, sh); }
  // head
  const head = G(g), hb = G(head), hg = G(head), hf = G(head); Tf(hb, `translate(${hx} ${B.hy})`); Tf(hg, `translate(${hx} ${B.hy})`); Tf(hf, `translate(${hx} ${B.hy})`);
  const hs = o.headScale || 1; [hb, hg, hf].forEach(e => e.setAttribute('transform', `translate(${hx} ${B.hy}) scale(${hs})`));
  back.appendChild(hb);   // long locks / bun sit behind the body
  const shape = HEAD[o.head || 'oval']; const ex = o.head === 'wide' ? 40 : o.head === 'round' ? 34 : 30;
  if (o.head === 'wide') feltEll(hg, 0, 104, 70, 26, skin, { inset: 4, sw: 2, stitch: false });   // double chin
  const earX = o.head === 'wide' ? 110 : o.head === 'round' ? 88 : 72; for (const s of [-1, 1]) feltEll(hg, s * earX, 4, 14, 22, skin, { inset: 3, sw: 2, stitch: false });
  felt(hg, shape, skin, { inset: 8 });
  if (o.head === 'gaunt') for (const s of [-1, 1]) seam(hg, `M${s * 44} 20 Q${s * 36} 50 ${s * 40} 70`, shade(skin, -.35), { sw: 3, op: .6 });
  if (o.blush) for (const s of [-1, 1]) el('ellipse', { cx: s * (ex + 14), cy: 36, rx: 18, ry: 10, fill: o.blush, opacity: .5 }, hg);
  figHair(hb, hf, o, skin);
  if (o.tripundra) { for (const dy of [-50, -40, -30]) el('path', { d: `M-44 ${dy} L44 ${dy}`, stroke: '#FFF6E6', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, hg); if (!o.thirdEye) feltCirc(hg, 0, -40, 5, '#C2243A', { stitch: false }); }
  if (o.tilakU) { el('path', { d: 'M-12 -66 L-6 -30 M12 -66 L6 -30', stroke: '#FFF6E6', 'stroke-width': 5, 'stroke-linecap': 'round' }, hg); el('path', { d: 'M0 -68 L0 -34', stroke: '#D7263D', 'stroke-width': 6, 'stroke-linecap': 'round' }, hg); }
  let third = null; if (o.thirdEye) { third = G(hg, { transform: 'translate(0 -48)' }); const glow = el('circle', { r: 40, fill: 'url(#gWarm)' }, third); const open = G(third);
    el('path', { d: 'M0 -18 Q11 0 0 18 Q-11 0 0 -18Z', fill: '#FFF8EC', stroke: FELT.ink, 'stroke-width': 3 }, open); el('circle', { r: 5, fill: '#C2243A' }, open); const shut = el('path', { d: 'M0 -16 L0 16', stroke: FELT.ink, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, third);
    third.parts = { glow, open, shut }; }
  const eyes = figEyes(hg, o.eyes || 'almond', { ex, skin, ...o.eyeOpt });
  // nose
  if (o.head === 'wide') el('path', { d: 'M-16 14 Q-24 40 -10 44 Q0 48 10 44 Q24 40 16 14', fill: 'none', stroke: shade(skin, -.45), 'stroke-width': 4.5, 'stroke-linecap': 'round' }, hg);
  else el('path', { d: o.head === 'round' ? 'M-6 22 Q0 32 6 22' : 'M-4 6 Q-10 30 0 38 Q8 36 10 30', fill: 'none', stroke: shade(skin, -.45), 'stroke-width': 4, 'stroke-linecap': 'round' }, hg);
  const my = o.head === 'wide' ? 72 : o.head === 'round' ? 52 : o.head === 'long' || o.head === 'gaunt' ? 66 : 62, mw = o.head === 'wide' ? 34 : 20;
  // beard / moustache go over the jaw, mouth stays on top of beard
  if (o.beard === 'forked') felt(hg, `M-66 30 Q-72 110 -40 180 L-26 250 L-8 190 L0 200 L8 190 L26 250 L40 180 Q72 110 66 30 Q50 ${my + 20} 0 ${my + 22} Q-50 ${my + 20} -66 30Z`, o.beardCol || '#D8D2C6', { inset: 6, stitch: shade(o.beardCol || '#D8D2C6', -.25) });
  if (o.beard === 'short') felt(hg, `M-70 14 Q-72 76 -36 102 Q0 122 36 102 Q72 76 70 14 Q60 ${my + 6} 0 ${my + 18} Q-60 ${my + 6} -70 14Z`, o.beardCol || '#2A1A14', { inset: 5, stitch: shade(o.beardCol || '#2A1A14', .3) });
  const mouth = el('path', { d: '', fill: 'none', stroke: '#6A2420', 'stroke-width': 5, 'stroke-linecap': 'round' }, hg);
  const fangs = o.fangs ? [-1, 1].map(s => felt(hg, `M${s * (mw - 6)} ${my + 2} L${s * (mw - 2)} ${my + 22} L${s * (mw - 12)} ${my + 4}Z`, '#FFF8EC', { stitch: false, edge: false, tex: 0 })) : [];
  if (o.mous === 'curl') felt(hg, `M0 ${my - 18} Q-40 ${my - 34} -70 ${my - 10} Q-92 ${my - 2} -96 ${my - 30} Q-88 ${my + 10} -66 ${my + 4} Q-36 ${my - 4} 0 ${my - 6} Q36 ${my - 4} 66 ${my + 4} Q88 ${my + 10} 96 ${my - 30} Q92 ${my - 2} 70 ${my - 10} Q40 ${my - 34} 0 ${my - 18}Z`, '#14100E', { stitch: false, edge: false });
  if (o.mous === 'thin') felt(hg, `M-36 ${my - 6} Q-18 ${my - 20} 0 ${my - 12} Q18 ${my - 20} 36 ${my - 6} Q18 ${my - 10} 0 ${my - 6} Q-18 ${my - 10} -36 ${my - 6}Z`, o.beardCol || '#2A1A14', { stitch: false, edge: false });
  if (o.mous === 'neat') felt(hg, `M0 ${my - 16} Q-30 ${my - 30} -56 ${my - 8} Q-64 ${my} -58 ${my + 4} Q-30 ${my - 8} 0 ${my - 4} Q30 ${my - 8} 58 ${my + 4} Q64 ${my} 56 ${my - 8} Q30 ${my - 30} 0 ${my - 16}Z`, o.beardCol || '#14100E', { stitch: false, edge: false });
  if (o.mous === 'droop') felt(hg, `M0 ${my - 14} Q-30 ${my - 20} -44 ${my + 30} Q-40 ${my - 2} 0 ${my - 6} Q40 ${my - 2} 44 ${my + 30} Q30 ${my - 20} 0 ${my - 14}Z`, o.beardCol || '#D8D2C6', { stitch: false, edge: false });
  for (const s of [-1, 1]) if (o.earring !== false) gem(hg, s * (earX + 4), 36, 8, o.earring || FELT.gold);
  const armF = figArm(g, 1, skin, k, { ...o.arm, L1: B.L1, L2: B.L2 }); if (o.weapon) o.weapon(armF.item); if (o.weaponB) o.weaponB(armB.item);
  // aura (fury) behind everything
  const fury = el('circle', { cx: 0, cy: B.hy, r: 420, fill: 'url(#gFury)', opacity: 0 }, aura); const calm = el('circle', { cx: 0, cy: B.hy + 100, r: 380, fill: 'url(#gCalm)', opacity: 0 }, aura);
  const seed = o.seed || 1;
  return { g, head, arms: { L: armB, R: armF }, B, upd(t, q = {}) { const br = Math.sin(t * 2.1 + seed) * 1.2, mood = q.mood || 'calm';
    armB.set(-B.sx, B.sy + br, q.aL ?? 8, q.bL ?? 6); armF.set(B.sx, B.sy + br, q.aR ?? 8, q.bR ?? 6);
    if (o.upright) Tf(armF.item, `rotate(${f3((q.aR ?? 8) + (q.bR ?? 6))})`);   // keep a held staff vertical
    Tf(head, `translate(0 ${f3(br * .6)}) rotate(${f3(q.tilt || (o.build === 'old' ? 4 : 0))} ${hx} ${B.hy + 60})`); eyes(t, q.look || 0, mood, seed);
    if (third) { const u = q.third || 0; vis(third.parts.open, u > .5); vis(third.parts.shut, u <= .5); third.parts.glow.setAttribute('opacity', f3(u)); }
    fury.setAttribute('opacity', f3(q.fury || 0)); calm.setAttribute('opacity', f3(q.glow || 0));
    const talk = q.talk && Math.sin(t * 19 + Math.sin(t * 7)) > .1;
    mouth.setAttribute('d', talk ? `M${-mw * .7} ${my} Q0 ${my + 24} ${mw * .7} ${my}Z` : mood === 'fury' ? `M${-mw} ${my + 8} Q0 ${my - 8} ${mw} ${my + 8} Q0 ${my + 22} ${-mw} ${my + 8}Z` : mood === 'happy' ? `M${-mw - 4} ${my - 2} Q0 ${my + 18} ${mw + 4} ${my - 2}` : mood === 'sad' || mood === 'worry' ? `M${-mw} ${my + 8} Q0 ${my - 4} ${mw} ${my + 8}` : mood === 'stern' ? `M${-mw} ${my + 2} Q0 ${my - 2} ${mw} ${my + 2}` : `M${-mw} ${my} Q0 ${my + 10} ${mw} ${my}`);
    mouth.setAttribute('fill', talk || mood === 'fury' ? '#5A1414' : 'none'); } }; }

// ---------- props
function paash(p, o = {}) { const g = G(p); const col = o.col || '#B8862E';   // coiled noose, held at its top
 for (let i = 0; i < 3; i++) el('ellipse', { cx: 0, cy: 60 + i * 8, rx: 44 - i * 4, ry: 52 - i * 4, fill: 'none', stroke: col, 'stroke-width': 9 }, g);
  for (let i = 0; i < 3; i++) el('ellipse', { cx: 0, cy: 60 + i * 8, rx: 44 - i * 4, ry: 52 - i * 4, fill: 'none', stroke: shade(col, -.3), 'stroke-width': 2, 'stroke-dasharray': '4 6' }, g);
  feltStroke(g, bez([0, 0], [10, 40], [30, 120], [20, 200], 20), () => 8, col, { stitch: false }); return g; }
function feltBuffalo(p, o = {}) { const g = G(p, { filter: 'url(#fSh)' }), col = o.col || '#2A2430', dk = shade(col, -.3), legs = [];
  for (let i = 0; i < 4; i++) { const lg = G(g); feltRect(lg, -16, 0, 32, 170, 10, i % 2 ? dk : col, { inset: 3, sw: 1.6, stitch: '#5A5060' }); feltRect(lg, -18, 158, 36, 18, 5, '#14101A', { stitch: false }); legs.push(lg); }
  feltStroke(g, bez([-220, -40], [-280, 0], [-270, 80], [-250, 120], 20), u => 10 - 6 * u, col, { stitch: false }); feltCirc(g, -250, 124, 14, '#14101A', { stitch: false });
  felt(g, 'M-230 -10 Q-240 -150 -60 -170 Q120 -190 210 -110 Q250 -40 210 50 Q0 90 -200 60 Q-240 40 -230 -10Z', col, { inset: 10, stitch: '#5A5060' });
  felt(g, 'M-120 -150 Q0 -170 100 -150 L110 -40 Q0 -20 -120 -40Z', '#A8202E', { inset: 6, stitch: FELT.goldL }); for (let i = 0; i < 5; i++) { feltCirc(g, -100 + i * 50, -30, 9, FELT.gold, { stitch: false }); }
  const hd = G(g, { transform: 'translate(250 -80)' });
  for (const s of [-1, 1]) feltStroke(hd, bez([s * 20, -50], [s * 90 - 10, -90], [s * 130, -40], [s * 110, 20], 24), u => 18 - 12 * u, '#E8E0D0', { inset: 2, sw: 1.6, stitch: false });
  felt(hd, 'M-60 -60 Q0 -84 60 -60 Q80 20 50 80 Q0 110 -50 80 Q-80 20 -60 -60Z', col, { inset: 7, stitch: '#5A5060' }); feltEll(hd, 0, 70, 46, 30, '#4A4250', { inset: 4, sw: 1.6, stitch: false });
  for (const s of [-1, 1]) { el('circle', { cx: s * 16, cy: 72, r: 6, fill: '#14101A' }, hd); el('circle', { cx: s * 30, cy: -10, r: 11, fill: '#F2D040' }, hd); el('circle', { cx: s * 30, cy: -10, r: 5, fill: '#8A1414' }, hd); }
  gem(hd, 0, -40, 10, FELT.gold); const XS = [-170, -130, 140, 180];
  return { g, upd(t, run = 0) { legs.forEach((lg, i) => Tf(lg, `translate(${XS[i]} 30) rotate(${f3(run * 22 * Math.sin(t * 6 + (i < 2 ? 0 : Math.PI) + (i % 2)))})`)); } }; }
function shivling(p, o = {}) { const g = G(p, { filter: 'url(#fSh)' });
  felt(g, 'M-170 0 L170 0 L150 -50 L-150 -50Z', '#5A5450', { inset: 6, stitch: '#9A948E' });
  felt(g, 'M-200 -50 Q-200 -110 0 -110 Q200 -110 200 -50 Q200 -20 0 -20 Q-200 -20 -200 -50Z', '#6A645E', { inset: 8, stitch: '#AAA49E' });
  felt(g, 'M180 -70 L300 -60 Q316 -50 300 -40 L180 -40Z', '#6A645E', { inset: 4, sw: 2, stitch: '#AAA49E' });
  const lg = G(g); felt(lg, 'M-80 -80 L-80 -240 Q-80 -330 0 -330 Q80 -330 80 -240 L80 -80Z', '#2A2628', { inset: 9, stitch: '#6A6468' });
  for (const dy of [-260, -248, -236]) el('path', { d: `M-56 ${dy} L56 ${dy}`, stroke: '#F6F0E6', 'stroke-width': 5, 'stroke-linecap': 'round' }, lg); feltCirc(lg, 0, -248, 7, '#C2243A', { stitch: false });
  for (const [x, r] of [[-40, -20], [0, 0], [40, 20]]) { const b = G(lg, { transform: `translate(${x} -316) rotate(${r})` }); felt(b, 'M0 0 Q14 -20 0 -44 Q-14 -20 0 0Z', '#3E9A4A', { stitch: false, inset: 2 }); }
  const pts = bez([-80, -150], [-40, -120], [40, -120], [80, -150], 9); pts.forEach(([x, y], i) => feltCirc(g, x, y, 11, i % 2 ? '#F2F2F2' : '#F28A1A', { stitch: false, inset: 2 }));
  return { g, lingam: lg }; }

// ---------- the cast
const SHIVA = { build: 'broad', skin: '#A9C4E2', head: 'long', eyes: 'half', hair: 'jata', hairCol: '#2A2030', tripundra: true, thirdEye: true, tiger: true, snake: true, mala: true, earring: '#E8E0D0',
  arm: { muscle: true, rudra: true }, seed: 41, upright: true, weapon: p => { const t = G(p); itemShape(t, 'trishul'); Tf(t, 'translate(0 150) rotate(180) scale(1.9)'); const d = damru(p); Tf(d, 'translate(-30 -190) scale(.8)'); } };
const YAMA = { build: 'fat', skin: '#4A5A4E', head: 'wide', eyes: 'bulge', eyeOpt: { thickBrow: true, browAng: .6 }, hair: 'cap', hairCol: '#14100E', crown: 'thorn', mous: 'curl', fangs: true,
  top: null, dhoti: '#1E1418', dhotiBorder: '#B8202E', belt: FELT.gold, armor: '#3A1A20', arm: { band: FELT.gold, cuff: FELT.gold }, earring: '#B8202E', seed: 42,
  weapon: p => { const r = paash(p); Tf(r, 'translate(0 20)'); }, weaponB: p => { const gd = gada(p); Tf(gd, 'translate(0 70) rotate(180) scale(.9)'); } };
const MARK_CHILD = { build: 'child', skin: '#E8B88E', head: 'round', eyes: 'round', hair: 'shikha', hairCol: '#1E1414', headScale: 1.3, dhoti: '#F08A24', pleat: '#F6B060', janeu: true, tripundra: true, blush: '#FF8A8A', earring: false, seed: 43 };
const MARK_YOUNG = { build: 'slim', skin: '#DDA67A', head: 'oval', eyes: 'almond', eyeOpt: { shine: true }, hair: 'youngJata', hairCol: '#1E1414', beard: 'short', mous: 'thin', beardCol: '#2A1A14',
  dhoti: '#E8762A', pleat: '#F2A050', janeu: true, mala: true, tripundra: true, arm: { rudra: true }, earring: false, seed: 44 };
const MRIKANDU = { build: 'old', skin: '#C9926A', head: 'gaunt', eyes: 'kind', eyeOpt: { brow: '#D8D2C6', browW: 9 }, hair: 'jataGrey', hairCol: '#D8D2C6', beard: 'forked', mous: 'droop', beardCol: '#E2DCD0',
  dhoti: '#F2EAD8', pleat: '#E2D6BE', janeu: true, tilakU: true, earring: false, seed: 45, weapon: p => kamandal(p) };
const MARUDVATI = { build: 'slim', skin: '#E2AE86', head: 'round', eyes: 'worried', eyeOpt: { tear: true, lashes: true }, hair: 'bun', hairCol: '#2A1A14', top: '#E8C24A', saree: '#F2D66A', pallu: '#F6E08A', border: '#FFFFFF',
  earring: FELT.gold, seed: 46 };
function kamandal(p) { const g = G(p, { transform: 'translate(0 30)' }); felt(g, 'M-40 20 Q-50 90 0 100 Q50 90 40 20 Q0 4 -40 20Z', '#8A5A2A', { inset: 4, sw: 2, stitch: '#E8C08A' });
  feltStroke(g, bez([40, 40], [70, 20], [80, -10], [70, -30], 10), () => 8, '#8A5A2A', { stitch: false }); el('path', { d: 'M-34 20 Q0 -40 34 20', fill: 'none', stroke: '#6A3A1C', 'stroke-width': 6 }, g); return g; }
