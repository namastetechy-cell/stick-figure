// Gogaji episode cast (needs felt.part.js + felt-cast.part.js + markandeya-cast.part.js for feltFig).
// goFig(p, o) = feltFig + Rajasthani extras, all in head-local coords (head centre 0,0):
//   pagdi: { col, band, tail, plume }   Rajasthani safa with kalangi plume and turra tail
//   odhni: { col, border }              veil over the head (women), pairs with saree pallu
//   topi: col                           skull cap
//   kundal: col                         big Nath-yogi hoop earrings
//   nath, borla                         nose ring, forehead ornament
//   sleeve: col                         recolours both arms (angarkha sleeves; hands stay skin)
//   jama: col                           angarkha skirt flaring to the knee
//   seli: true                          black woollen cord with the singi naad horn (Nath yogi)
// Returns feltFig's { g, head, arms, B, upd }.

function goFig(p, o = {}) { const r = feltFig(p, o), B = r.B, hs = o.headScale || 1, hx = o.build === 'old' ? 18 : 0, skin = o.skin || '#E8B48A';
  const back = r.g.childNodes[1], at_ = par => G(par, { transform: `translate(${hx} ${B.hy}) scale(${hs})` });
  const hb = at_(back), hf = at_(r.head);
  if (o.jama) { const gw = B.gw, top = B.waist, hem = B.hem - 40; const j = G(r.g); r.g.insertBefore(j, r.arms.R.sh);
    felt(j, `M${-gw - 4} ${top - 10} L${gw + 4} ${top - 10} Q${gw * 1.5} ${hem - 60} ${gw * 1.75} ${hem} Q0 ${hem + 30} ${-gw * 1.75} ${hem} Q${-gw * 1.5} ${hem - 60} ${-gw - 4} ${top - 10}Z`, o.jama, { inset: 9, stitch: '#FFE09A' });
    felt(j, `M${-gw * 1.72} ${hem - 22} Q0 ${hem + 8} ${gw * 1.72} ${hem - 22} L${gw * 1.75} ${hem} Q0 ${hem + 30} ${-gw * 1.75} ${hem}Z`, FELT.gold, { stitch: false, inset: 2 });
    for (const x of [-.6, 0, .6]) seam(j, `M${x * gw * .6} ${top + 10} L${x * gw * 1.4} ${hem - 30}`, shade(o.jama, -.25), { sw: 3, op: .6 });
    feltRect(j, -gw - 6, top - 22, 2 * gw + 12, 34, 10, o.kamar || FELT.gold, { inset: 4, sw: 2.4, stitch: '#FFF1C4' });
    if (o.kamarTail) felt(j, `M${gw * .3} ${top + 10} L${gw * .55} ${top + 10} L${gw * .7} ${top + 190} L${gw * .35} ${top + 200}Z`, o.kamar || FELT.gold, { inset: 3, sw: 2, stitch: '#FFF1C4' }); }
  if (o.seli) { const cord = G(r.g); r.g.insertBefore(cord, r.arms.R.sh);
    feltStroke(cord, bez([-B.sx + 30, B.sy + 4], [-20, B.sy + 110], [10, B.sy + 140], [20, B.sy + 150], 20), () => 6, '#1E1414', { stitch: false, edge: false });
    feltStroke(cord, bez([B.sx - 30, B.sy + 4], [40, B.sy + 110], [30, B.sy + 140], [20, B.sy + 150], 20), () => 6, '#1E1414', { stitch: false, edge: false });
    felt(cord, `M8 ${B.sy + 150} Q20 ${B.sy + 200} 46 ${B.sy + 214} L52 ${B.sy + 202} Q34 ${B.sy + 190} 32 ${B.sy + 150}Z`, '#F2EAD8', { inset: 2, sw: 1.6, stitch: false }); }
  if (o.sleeve) for (const a of [r.arms.L, r.arms.R]) for (const part of [a.up, a.fore]) for (const ch of part.childNodes) if (ch.tagName !== 'g' && (ch.getAttribute('fill') || '').toLowerCase() === skin.toLowerCase()) ch.setAttribute('fill', o.sleeve);
  if (o.odhni) { const { col, border = FELT.gold } = o.odhni;
    felt(hb, 'M-112 -30 Q-124 -134 0 -144 Q124 -134 112 -30 L168 200 Q0 226 -168 200Z', col, { inset: 9, stitch: border });
    felt(hf, 'M-72 -26 Q-74 -80 0 -84 Q74 -80 72 -26 Q44 -58 4 -62 L0 -50 L-4 -62 Q-44 -58 -72 -26Z', '#1E1414', { inset: 3, sw: 1.6, stitch: false });
    felt(hf, 'M-100 -10 Q-108 -118 0 -126 Q108 -118 100 -10 Q86 -86 0 -94 Q-86 -86 -100 -10Z', col, { inset: 6, stitch: border });
    seam(hf, 'M-94 -20 Q-98 -108 0 -114 Q98 -108 94 -20', border, { sw: 7, dash: '2 9', op: 1 }); }
  if (o.hood) { const hc = o.hood; const hood = G(hb, { transform: 'translate(0 -40)' });
    felt(hood, 'M0 -270 Q130 -262 150 -120 Q152 -20 110 40 L-110 40 Q-152 -20 -150 -120 Q-130 -262 0 -270Z', hc, { inset: 10, stitch: '#6A7A6A' });
    felt(hood, 'M0 -220 Q90 -200 104 -100 Q104 -30 80 20 L-80 20 Q-104 -30 -104 -100 Q-90 -200 0 -220Z', shade(hc, .18), { inset: 6, stitch: false, tex: .5 });
    for (const s of [-1, 1]) el('path', { d: `M${s * 70} -150 q${s * 26} -6 ${s * 30} 20 q${s * -20} 14 ${s * -30} -20Z`, fill: '#F6F0E6', stroke: '#1A1A1A', 'stroke-width': 2.5 }, hood);
    felt(hood, 'M0 -320 Q40 -318 42 -286 Q40 -258 0 -254 Q-40 -258 -42 -286 Q-40 -318 0 -320Z', hc, { inset: 4, sw: 2, stitch: '#6A7A6A' });
    for (const s of [-1, 1]) { el('circle', { cx: s * 16, cy: -292, r: 7, fill: '#F2D040', stroke: '#1A1A1A', 'stroke-width': 2 }, hood); el('circle', { cx: s * 16, cy: -292, r: 3, fill: '#1A0A0A' }, hood); } }
  if (o.pagdi) { const { col, band = shade(col, -.2), tail = true, plume = true } = o.pagdi;
    if (tail) feltStroke(hb, bez([60, -60], [120, -30], [130, 60], [116, 150], 20), u => 30 - 10 * u, col, { inset: 4, sw: 2, stitch: '#FFF1C4' });
    felt(hf, 'M-98 -26 Q-118 -120 -50 -156 Q0 -176 56 -158 Q122 -130 100 -26 Q60 -54 0 -56 Q-60 -54 -98 -26Z', col, { inset: 8, stitch: '#FFF1C4' });
    for (const k of [0, 1, 2, 3]) seam(hf, `M${-92 + k * 8} ${-46 - k * 26} Q${-10} ${-70 - k * 30} ${94 - k * 10} ${-60 - k * 22}`, band, { sw: 6, op: .8 });
    feltRect(hf, -96, -50, 192, 26, 10, band, { inset: 3, sw: 2, stitch: FELT.goldL });
    if (plume) { feltStroke(hf, bez([22, -150], [30, -200], [60, -240], [96, -250], 16), u => 12 - 8 * u, '#FFFFFF', { inset: 2, sw: 1.4, stitch: false });
      for (let i = 0; i < 5; i++) feltCirc(hf, 30 + i * 14, -190 - i * 12, 6, i % 2 ? '#D7263D' : '#FFFFFF', { stitch: false, inset: 1 });
      gem(hf, 20, -128, 15, '#D7263D'); for (let i = 0; i < 6; i++) feltCirc(hf, 20 + 20 * Math.cos(i), -128 + 20 * Math.sin(i), 4, '#FFFFFF', { stitch: false }); } }
  if (o.topi) { felt(hf, 'M-76 -36 Q-78 -100 0 -104 Q78 -100 76 -36 Q0 -54 -76 -36Z', o.topi, { inset: 5, stitch: shade(o.topi, -.25) });
    for (let i = 0; i < 4; i++) seam(hf, `M${-60 + i * 4} ${-46 - i * 14} Q0 ${-64 - i * 14} ${60 - i * 4} ${-46 - i * 14}`, shade(o.topi, -.2), { sw: 2.5, dash: '3 6', op: .9 }); }
  const earX = o.head === 'wide' ? 110 : o.head === 'round' ? 88 : 72;
  if (o.kundal) for (const s of [-1, 1]) { el('circle', { cx: s * (earX + 2), cy: 40, r: 24, fill: 'none', stroke: '#5A4A3A', 'stroke-width': 15 }, hf); el('circle', { cx: s * (earX + 2), cy: 40, r: 24, fill: 'none', stroke: o.kundal, 'stroke-width': 10 }, hf); }
  if (o.borla) { el('path', { d: 'M0 -84 L0 -70', stroke: FELT.gold, 'stroke-width': 3 }, hf); gem(hf, 0, -62, 11, FELT.gold); feltCirc(hf, 0, -62, 5, '#D7263D', { stitch: false }); }
  if (o.nath) { el('circle', { cx: 14, cy: 40, r: 15, fill: 'none', stroke: FELT.gold, 'stroke-width': 3.5 }, hf); feltCirc(hf, 26, 46, 4, '#D7263D', { stitch: false }); el('path', { d: `M28 34 Q56 20 ${earX - 4} 10`, fill: 'none', stroke: FELT.gold, 'stroke-width': 2, 'stroke-dasharray': '3 3' }, hf); }
  return r; }

// ---------- weapons / props
function bhala(p) { const g = G(p); feltRect(g, -7, -330, 14, 480, 5, '#6A3A1C', { inset: 2, sw: 1.6 }); for (const y of [-200, -60, 80]) feltRect(g, -9, y, 18, 12, 4, FELT.gold, { stitch: false });
  felt(g, 'M0 -440 Q24 -390 12 -334 L-12 -334 Q-24 -390 0 -440Z', FELT.silver, { inset: 4, sw: 2, stitch: '#FFFFFF' }); feltRect(g, -14, -338, 28, 14, 5, FELT.gold, { stitch: false });
  felt(g, 'M8 -330 Q40 -320 30 -280 Q22 -306 8 -300Z', '#D7263D', { stitch: false, inset: 1 }); return g; }
function dhal(p) { const g = G(p); felt(g, ellD(0, 0, 74), '#5A3A1E', { inset: 8, stitch: '#C99A5A' }); felt(g, ellD(0, 0, 54), '#7A4A22', { inset: 5, stitch: false });
  for (let i = 0; i < 4; i++) { const a = i / 4 * 6.28 + .78; gem(g, Math.cos(a) * 34, Math.sin(a) * 34, 8, FELT.gold); } gem(g, 0, 0, 11, '#D7263D'); return g; }
function chimta(p) { const g = G(p); el('circle', { cx: 0, cy: -10, r: 14, fill: 'none', stroke: '#8A8E96', 'stroke-width': 6 }, g);
  for (const s of [-1, 1]) felt(g, `M${s * 4} 0 L${s * 16} 230 L${s * 8} 232 L${s * 1} 0Z`, '#9AA0AA', { stitch: false, inset: 1 });
  for (const y of [70, 130, 190]) for (const s of [-1, 1]) el('circle', { cx: s * (6 + y * .04) + s * 10, cy: y, r: 6, fill: 'none', stroke: FELT.gold, 'stroke-width': 2.5 }, g); return g; }
function dhuni(p) { const g = G(p); felt(g, 'M-150 0 Q-150 -60 0 -64 Q150 -60 150 0 Q0 26 -150 0Z', '#7A6A5A', { inset: 6, stitch: '#B8A898' }); felt(g, 'M-120 -24 Q0 -50 120 -24 Q0 -6 -120 -24Z', '#C8C0B4', { stitch: false });
  for (const [x, r] of [[-60, -30], [0, 0], [60, 30]]) feltRect(at_(g, x, -40, r), -12, -10, 24, 90, 8, '#6A3A1C', { inset: 3, sw: 1.6, stitch: false });
  const l = lamp(g, { scale: 2.4, seed: 11, glow: 170, clay: 'none' }); l.g.querySelector('g').setAttribute('opacity', 0); Tf(l.g, 'translate(0 -20)'); return { g, upd: t => l.upd(t, 1.3) }; }
const at_ = (p, x, y, r = 0, s = 1) => G(p, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s})` });
// cobra, upright with spread hood, facing viewer; upd(t) sways
function naag(p, o = {}) { const g = G(p, { filter: 'url(#fShS)' }), col = o.col || '#2A2A30', bel = o.belly || '#C9B070', sway = G(g);
  felt(g, 'M-110 0 Q-130 -50 -40 -56 Q60 -60 110 -30 Q130 0 60 10 Q-40 18 -110 0Z', col, { inset: 6, stitch: '#6A6A78' }); felt(g, 'M-70 -10 Q0 -30 80 -16 Q0 0 -70 -10Z', shade(col, .2), { stitch: false });
  feltStroke(sway, bez([0, -40], [-20, -120], [20, -180], [0, -240], 20), u => 26 - 4 * u, col, { inset: 4, sw: 1.8, stitch: '#6A6A78' });
  const hd = G(sway, { transform: 'translate(0 -260)' });
  felt(hd, 'M0 -40 Q76 -36 80 30 Q72 84 24 94 L0 100 L-24 94 Q-72 84 -80 30 Q-76 -36 0 -40Z', col, { inset: 7, stitch: '#6A6A78' }); felt(hd, 'M0 0 Q36 20 28 76 Q0 90 -28 76 Q-36 20 0 0Z', bel, { inset: 4, sw: 1.6, stitch: false });
  for (const s of [-1, 1]) el('path', { d: `M${s * 30} 24 q${s * 18} -4 ${s * 22} 14 q${s * -14} 10 ${s * -22} -14Z`, fill: '#F6F0E6', stroke: '#1A1A1A', 'stroke-width': 2 }, hd);
  felt(hd, 'M0 -74 Q30 -72 32 -48 Q30 -26 0 -22 Q-30 -26 -32 -48 Q-30 -72 0 -74Z', col, { inset: 4, sw: 1.8, stitch: '#6A6A78' });
  for (const s of [-1, 1]) { el('circle', { cx: s * 13, cy: -52, r: 6, fill: '#F2D040', stroke: '#1A1A1A', 'stroke-width': 2 }, hd); el('circle', { cx: s * 13, cy: -52, r: 2.6, fill: '#1A0A0A' }, hd); }
  const tg = el('path', { d: 'M0 -22 L0 -6 M0 -6 L-6 2 M0 -6 L6 2', stroke: '#D7263D', 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none' }, hd);
  return { g, upd(t) { Tf(sway, `rotate(${f3(5 * Math.sin(t * 1.6))} 0 -20)`); vis(tg, Math.sin(t * 7) > .3); } }; }
// small village shrine (thaan): white platform, niche with a naag relief, red flag
function thaan(p) { const g = G(p, { filter: 'url(#fShS)' });
  feltRect(g, -170, -70, 340, 70, 10, '#EDE4D2', { inset: 7, stitch: '#C9B898' }); feltRect(g, -120, -300, 240, 236, 16, '#F6EFE0', { inset: 8, stitch: '#C9B898' });
  felt(g, 'M-140 -300 Q0 -380 140 -300Z', '#E8DCC4', { inset: 5, stitch: '#C9B898' }); felt(g, 'M-70 -80 L-70 -220 Q0 -290 70 -220 L70 -80Z', '#C2561A', { inset: 6, stitch: '#F2B07A' });
  const n = naag(g, { col: '#1E1A20' }); Tf(n.g, 'translate(0 -96) scale(.55)'); n.upd(0);
  for (const [x, c_] of [[-140, '#D7263D'], [140, '#F2A02A']]) { feltRect(g, x - 5, -560, 10, 500, 4, '#6A3A1C', { stitch: false }); felt(g, `M${x + 5} -560 L${x + 110} -520 L${x + 5} -480Z`, c_, { inset: 4, sw: 2, stitch: '#FFE09A' }); }
  for (const x of [-60, 60]) { const l = lamp(g, { scale: .6, seed: x, glow: 60 }); Tf(l.g, `translate(${x} -72)`); l.upd(0, 1); }
  return { g, n }; }
// Goga rakhi: red-yellow thread with a small medallion
function rakhi(p) { const g = G(p); feltStroke(g, bez([-160, 0], [-60, 30], [60, 30], [160, 0], 24), () => 9, '#E8402A', { stitch: false }); feltStroke(g, bez([-160, 8], [-60, 38], [60, 38], [160, 8], 24), () => 4, '#F2C230', { stitch: false, edge: false });
  felt(g, fPolar(a => 46 + 6 * Math.abs(Math.cos(a * 6))), '#F2C230', { inset: 5, stitch: '#FFF1C4' }).setAttribute('transform', 'translate(0 26)'); const n = naag(G(g, { transform: 'translate(0 46) scale(.17)' }), { col: '#2A1A1A' }); n.upd(0); return g; }
// nishan: tall pole with a long triangular pennant
function nishan(p, col = '#F2702A', h = 600) { const g = G(p); feltRect(g, -6, -h, 12, h, 4, '#6A3A1C', { stitch: false }); feltCirc(g, 0, -h - 8, 10, FELT.gold, { stitch: false });
  const fl = G(g, { transform: `translate(6 ${-h})` }); const f = felt(fl, 'M0 0 Q90 20 200 50 Q90 80 0 110Z', col, { inset: 5, sw: 2, stitch: '#FFE09A' });
  return { g, upd(t) { f.setAttribute('d', `M0 0 Q90 ${f3(20 + 10 * Math.sin(t * 4))} 200 ${f3(50 + 16 * Math.sin(t * 3))} Q90 ${f3(80 + 10 * Math.sin(t * 4 + 1))} 0 110Z`); } }; }
// the real Gogamedi dham photo (goga-felt/assets/gogamedi.jpg, CC BY-SA 4.0, Sharmaji8 / Wikimedia Commons) in a stitched felt frame.
// photoFrame(p, href, w) -> group centred on the photo; credit text sits under it.
function photoFrame(p, href, w = 520, credit = 'फोटो: Sharmaji8 / Wikimedia Commons, CC BY-SA 4.0') { const h = w * 1708 / 1280, g = G(p, { filter: 'url(#fShS)' });
  feltRect(g, -w / 2 - 30, -h / 2 - 30, w + 60, h + 60, 22, '#8A5A2A', { inset: 10, stitch: '#F2C07A' }); feltRect(g, -w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 10, '#F6E6C0', { stitch: false, inset: 2 });
  const id = 'pf' + Math.round(Math.random() * 1e9), cp = el('clipPath', { id }, defs); el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6 }, cp);
  el('image', { href, x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${id})` }, g);
  if (credit) { const cw = meas('600 20px Poppins', credit) + 28; el('rect', { x: -cw / 2, y: h / 2 + 40, width: cw, height: 32, rx: 16, fill: '#2A1418', opacity: .85 }, g); const t = TX(g, 0, h / 2 + 62, credit, 20, '#FFF4DC', 'Poppins', 600); t.setAttribute('stroke', '#3A1A10'); t.setAttribute('stroke-width', 4); t.setAttribute('paint-order', 'stroke'); }
  return g; }
// side-view cow (faces +x)
function feltCow(p, o = {}) { const g = G(p, { filter: 'url(#fSh)' }), col = o.col || '#F2EEE6', sp = o.spot || '#8A5A3A';
  for (const x of [-90, -60, 70, 100]) { feltRect(g, x - 10, 0, 20, 110, 7, col, { inset: 3, sw: 1.6 }); feltRect(g, x - 11, 100, 22, 14, 4, '#3A2A20', { stitch: false }); }
  feltStroke(g, bez([-130, -30], [-160, 0], [-160, 60], [-150, 90], 16), () => 7, col, { stitch: false }); feltCirc(g, -150, 92, 10, sp, { stitch: false });
  felt(g, ellD(0, -10, 140, 64), col, { inset: 8, stitch: '#D8D0C0' }); felt(g, ellD(-40, -20, 34, 26), sp, { stitch: false, inset: 2 }); felt(g, ellD(50, 0, 26, 20), sp, { stitch: false, inset: 2 });
  const hd = G(g, { transform: 'translate(150 -50)' }); felt(hd, 'M-20 -30 Q30 -44 56 -4 Q66 30 40 40 Q0 44 -20 20Z', col, { inset: 5, stitch: '#D8D0C0' }); feltEll(hd, 50, 26, 18, 14, '#E8B0A0', { stitch: false });
  for (const s of [-1, 1]) feltStroke(hd, bez([0, -30], [s * 10, -60], [s * 26, -66], [s * 30, -54], 10), () => 6, '#D8C8A8', { stitch: false }); el('circle', { cx: 20, cy: -6, r: 5, fill: '#1A0A0A' }, hd);
  feltEll(hd, -18, -14, 16, 9, col, { stitch: false }); feltRect(g, 130, -40, 18, 40, 6, '#D7263D', { stitch: false }); return { g }; }

// ---------- the cast
const GOGA = { build: 'slim', skin: '#D9A074', head: 'oval', eyes: 'almond', eyeOpt: { thickBrow: true, browAng: .3, shine: true }, mous: 'curl', beard: 'short', beardCol: '#1E1410',
  pagdi: { col: '#F08A1A', band: '#C8501A' }, top: '#F6EFE2', sleeve: '#F6EFE2', jama: '#F6EFE2', kamar: '#D7263D', kamarTail: true, dhoti: '#F6EFE2', pleat: '#EDE4D2',
  snake: true, hood: '#2E3A30', mala: false, earring: FELT.gold, tilakU: true, seed: 61, upright: true, weapon: p => bhala(p), weaponB: p => { const d = dhal(p); Tf(d, 'translate(0 40)'); } };
const JEWAR = { build: 'broad', skin: '#C98C62', head: 'long', eyes: 'almond', eyeOpt: { thickBrow: true }, mous: 'curl', beard: 'short', beardCol: '#3A2A22',
  pagdi: { col: '#C2243A', band: '#F2C230' }, top: '#8A1A2A', sleeve: '#8A1A2A', jama: '#8A1A2A', kamar: FELT.gold, kamarTail: true, dhoti: '#F2EAD8', pleat: '#E2D6BE', mala: false, seed: 62,
  arm: { band: FELT.gold }, weapon: p => { const s = sword(p); Tf(s, 'translate(0 40) rotate(180) scale(.9)'); } };
const BACHHAL = { build: 'slim', skin: '#E2AE86', head: 'oval', eyes: 'almond', eyeOpt: { lashes: true, shine: true }, odhni: { col: '#D7263D', border: '#F2C230' }, borla: true, nath: true,
  top: '#2E7A4A', sleeve: '#2E7A4A', saree: '#F2A02A', pallu: '#D7263D', border: '#F2C230', earring: FELT.gold, blush: '#FF8A8A', seed: 63 };
const GORAKH = { build: 'slim', skin: '#C9B8A4', head: 'long', eyes: 'half', hair: 'youngJata', hairCol: '#1A1414', beard: 'short', mous: 'thin', beardCol: '#1A1414', kundal: '#F2EAD8',
  tripundra: true, mala: true, seli: true, dhoti: '#B8501A', pleat: '#D8742E', earring: false, arm: { rudra: true }, seed: 64, weapon: p => chimta(p), weaponB: p => kamandal(p) };
const FARMER = { build: 'slim', skin: '#B87A52', head: 'gaunt', eyes: 'kind', mous: 'droop', beardCol: '#E2DCD0', pagdi: { col: '#F2F0E8', band: '#D8D2C4', plume: false }, top: '#F2F0E8', sleeve: '#F2F0E8',
  dhoti: '#F2F0E8', pleat: '#E2DCD0', earring: FELT.gold, seed: 65 };
const VILLAGER_W = { build: 'slim', skin: '#C98C62', head: 'round', eyes: 'almond', eyeOpt: { lashes: true }, odhni: { col: '#E8609A', border: '#F2C230' }, borla: true, top: '#F2C230', sleeve: '#F2C230',
  saree: '#7A2A8A', pallu: '#E8609A', border: '#F2C230', earring: FELT.gold, seed: 66 };
const DEVOTEE_H = { build: 'slim', skin: '#C98C62', head: 'oval', eyes: 'almond', mous: 'curl', pagdi: { col: '#F2A02A', band: '#D7263D', plume: false }, top: '#F6EFE2', sleeve: '#F6EFE2', tilakU: true, dhoti: '#F6EFE2', earring: false, seed: 67 };
const BLUE_HORSE = { col: '#2E5AB8', mane: '#14244E' };
// rider helper: figure sits behind a side-view horse (faces +x). returns { g, fig, horse, upd(t, run, q) }
function rider(p, figO, horseO = BLUE_HORSE, flip = 1) { const g = G(p), cid = 'rc' + Math.round(Math.random() * 1e9), cp = el('clipPath', { id: cid }, defs); el('rect', { x: -800, y: -900, width: 1600, height: 960 }, cp);
  const fw = G(g, { 'clip-path': `url(#${cid})` }), fig = goFig(fw, figO), horse = feltHorse(g, horseO);
  // the near leg, astride, drawn over the horse (rider coords; the body is clipped above the belly line)
  const leg = G(g), pj = figO.dhoti || figO.top || '#F6EFE2'; feltStroke(leg, bez([20, -86], [70, -70], [86, -20], [70, 20], 16), () => 26, pj, { inset: 4, sw: 1.8 });
  feltStroke(leg, bez([70, 16], [66, 50], [58, 80], [54, 100], 12), () => 18, pj, { inset: 3, sw: 1.6 }); felt(leg, 'M40 96 Q60 90 92 100 Q96 112 80 114 L40 112Z', '#7A2A1A', { inset: 3, sw: 1.4, stitch: FELT.goldL });
  return { g, fig, horse, place(x, y, s) { tf(g, x, y, s * flip, s); tf(horse.g, 0, 0, 1.5); tf(fig.g, -30, 180, .62); }, upd(t, run = 0, q = {}) { horse.upd(t, run); fig.upd(t, q); } }; }
