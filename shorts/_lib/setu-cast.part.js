// Ram Setu / Nal-Neel episode cast (needs felt.part.js + felt-cast.part.js + markandeya-cast.part.js + goga-cast.part.js).
// Everyone is a goFig (feltFig + extras). Extras added here, in head-local coords:
//   mukut: {h, w, gem}   gold crown;  locks: colour   long hair falling behind the shoulders
//   flame: true          Agni's flame crown;  pearls: true   pearl string on the chest (Samudra)
//   vanar: {fur, face, muzzle, tail}   monkey face, pink ears and tail (Nal, Neel, the vanar sena)
//   shawl: {col, text}   a Ram-naam chadar over one shoulder (Tulsidas)
const at2 = (par, o) => { const B = BUILD[o.build || 'slim'], hx = o.build === 'old' ? 18 : 0; return G(par, { transform: `translate(${hx} ${B.hy}) scale(${o.headScale || 1})` }); };
function setuFig(p, o = {}) { const r = goFig(p, o), B = r.B, back = r.g.childNodes[1], hg = r.head.childNodes[0];
  const hb = at2(back, o), hf = at2(r.head, o);
  if (o.locks) { const L = G(hb); felt(L, 'M-84 -30 Q-104 110 -84 230 Q-40 250 0 236 Q40 250 84 230 Q104 110 84 -30 Q0 -70 -84 -30Z', o.locks, { inset: 6, stitch: shade(o.locks, .3) });
    felt(hf, 'M-80 -14 Q-84 -92 0 -96 Q84 -92 80 -14 Q60 -62 0 -66 Q-60 -62 -80 -14Z', o.locks, { inset: 4, stitch: shade(o.locks, .3) }); }
  if (o.flame) { const F = G(hb, { transform: 'translate(0 -40)' }); const fl = (s, h, col) => felt(F, `M${-60 * s} 0 Q${-70 * s} ${-h * .5} ${-20 * s} ${-h * .7} Q${-36 * s} ${-h} 0 ${-h * 1.1} Q${36 * s} ${-h} ${20 * s} ${-h * .7} Q${70 * s} ${-h * .5} ${60 * s} 0Z`, col, { inset: 6, stitch: '#FFE6A0' });
    fl(1.9, 240, '#E8401E'); fl(1.4, 200, '#F2802A'); fl(.9, 150, '#FFD040'); r.flame = F; }
  if (o.mukut) mukut(hf, -70, { h: 130, w: 64, ...o.mukut });
  if (o.pearls) { const pts = bez([-B.sx * .7, B.sy + 4], [-B.sx * .5, B.sy + 220], [B.sx * .5, B.sy + 220], [B.sx * .7, B.sy + 4], 26); const pg = G(r.g); r.g.insertBefore(pg, r.arms.R.sh);
    pts.forEach(([x, y], i) => feltCirc(pg, x, y, 9, i === 13 ? '#3EC8C0' : '#FFF8F0', { stitch: false, inset: 2, edge: '#B8B0A8' })); }
  if (o.shawl) { const sw = G(r.g); r.g.insertBefore(sw, r.arms.R.sh);
    feltStroke(sw, bez([-B.sx - 6, B.sy - 4], [-30, B.sy + 100], [50, B.waist - 50], [B.sx, B.waist + 40], 30), () => 64, o.shawl.col, { inset: 6, sw: 2.4, stitch: '#FFF1C4' });
    [[-60, B.sy + 60, -40], [10, B.sy + 170, -40], [70, B.waist - 10, -40]].forEach(([x, y, a]) => { const tx = TX(sw, x, y, o.shawl.text || 'राम', 30, '#C8102E', 'Poppins', 900); tx.setAttribute('transform', `rotate(${a + 80} ${x} ${y})`); }); }
  if (o.vanar) { const v = o.vanar, fur = o.skin, face = v.face || '#F2D2A4', muz = v.muzzle || '#E9BE8C';
    const kids = [...hg.childNodes], hi = kids.findIndex(e => e.base && e.base.getAttribute('d') === HEAD[o.head || 'oval']), after = kids[hi + 1];
    const ins = (fn) => { const tmp = G(hg); fn(tmp); hg.insertBefore(tmp, after); };
    ins(g => { felt(g, 'M-58 -4 Q-60 -62 -18 -60 Q0 -48 18 -60 Q60 -62 58 -4 Q70 40 46 66 L-46 66 Q-70 40 -58 -4Z', face, { inset: 6, stitch: shade(face, -.25) });
      feltStroke(g, bez([-66, -40], [-30, -64], [30, -64], [66, -40], 12), u => 8 + 8 * Math.sin(u * Math.PI), shade(fur, -.2), { stitch: false });   // brow ridge
      felt(g, 'M-54 22 Q0 40 54 22 Q70 84 32 108 Q0 120 -32 108 Q-70 84 -54 22Z', muz, { inset: 5, sw: 2.2, stitch: shade(muz, -.3) });
      for (const s of [-1, 1]) feltEll(g, s * 11, 44, 6, 4.5, '#4A1E10', { stitch: false, edge: false, tex: 0 }); });
    for (const e of hg.querySelectorAll('path')) { if (e.getAttribute('stroke') === '#6A2420') e.setAttribute('transform', 'translate(0 34) scale(1.1 1)');
      const d = e.getAttribute('d') || ''; if (/^M-6 22 Q0 32 6 22|^M-4 6 Q-10 30/.test(d)) e.style.display = 'none'; }
    const earX = o.head === 'wide' ? 110 : o.head === 'round' ? 88 : 72;
    const ears = G(hb); for (const s of [-1, 1]) { feltEll(ears, s * (earX + 8), 0, 28, 34, fur, { inset: 4, sw: 2 }); feltEll(ears, s * (earX + 10), 2, 14, 20, '#E59A8A', { stitch: false, inset: 1 }); }
    if (v.tail !== false) { const tl = G(back); back.insertBefore(tl, back.firstChild);
      feltStroke(tl, bez([30, -320], [200, -300], [230, -80], [330, -40], 30), u => 26 - 8 * u, fur, { inset: 4, sw: 2.2 });
      feltStroke(tl, bez([326, -40], [380, -20], [400, -110], [350, -150], 14), u => 18 - 6 * u, fur, { inset: 3, sw: 2 }); feltEll(tl, 350, -156, 18, 18, shade(fur, .25), { inset: 3, sw: 1.6 }); r.tail = tl; } }
  if (o.uprightB) { const u0 = r.upd; r.upd = (t, q = {}) => { u0(t, q); Tf(r.arms.L.item, `rotate(${f3(-((q.aL ?? 8) + (q.bL ?? 6)))})`); }; }
  return r; }

// ---------- props
function dhanush(p, o = {}) { const g = G(p), h = o.h || 300;   // bow, held at the grip (0,0), string on the -x side
  feltStroke(g, bez([0, -h], [90, -h * .6], [90, h * .6], [0, h], 30), u => 16 - 6 * Math.abs(u - .5) * 2, '#8A4A1E', { inset: 3, sw: 1.8, stitch: '#E8C08A' });
  feltRect(g, 50, -34, 28, 68, 8, FELT.gold, { inset: 3, sw: 1.6, stitch: false }); el('path', { d: `M0 ${-h} L${o.draw || 0} 0 L0 ${h}`, stroke: '#F6EFE2', 'stroke-width': 3, fill: 'none' }, g); return g; }
function arrowV(p) { const g = G(p); feltRect(g, -5, -260, 10, 300, 3, '#8A5A2A', { stitch: false }); felt(g, 'M-16 -250 L0 -300 L16 -250Z', '#C9CED6', { inset: 2, sw: 1.4, stitch: false });
  for (const s of [-1, 1]) felt(g, `M0 20 L${s * 18} 50 L${s * 18} 10 L0 -20Z`, '#D7263D', { stitch: false, inset: 1 }); return g; }
function hathoda(p) { const g = G(p); feltRect(g, -8, -40, 16, 240, 6, '#8A5A2A', { inset: 2, sw: 1.6, stitch: '#E8C08A' }); feltRect(g, -54, -86, 108, 52, 10, '#8A8E96', { inset: 5, sw: 2, stitch: '#D8DCE2' }); return g; }
function gaj(p) { const g = G(p); feltRect(g, -12, -20, 24, 300, 4, '#E2B04A', { inset: 3, sw: 1.6, stitch: false }); for (let i = 0; i < 12; i++) el('path', { d: `M-12 ${-10 + i * 24} l${i % 2 ? 10 : 18} 0`, stroke: '#6A3A1C', 'stroke-width': 3 }, g); return g; }
function torch(p) { const g = G(p); feltRect(g, -10, -60, 20, 220, 7, '#6A3A1C', { inset: 3, sw: 1.6, stitch: false }); const l = lamp(g, { scale: 1.2, seed: 5, glow: 120, clay: 'none' }); l.g.querySelector('g').setAttribute('opacity', 0); Tf(l.g, 'translate(0 -50)'); g.upd = t => l.upd(t, 1); g.upd(1.3); return g; }
function shankh(p) { const g = G(p); felt(g, 'M-30 -40 Q30 -70 50 -10 Q56 40 10 60 Q-30 70 -44 30 Q-60 -10 -30 -40Z', '#FFF6EA', { inset: 6, stitch: '#E2C8A8' });
  for (let i = 0; i < 3; i++) seam(g, `M${-30 + i * 14} ${-30 + i * 10} Q${10 + i * 6} ${-20 + i * 14} ${30 - i * 4} ${10 + i * 12}`, '#E8A88A', { sw: 3, op: .8 }); return g; }
function pothi(p, o = {}) { const g = G(p); feltRect(g, -90, -26, 180, 52, 8, '#E8D2A0', { inset: 4, sw: 1.8, stitch: '#B8945A' }); for (const x of [-60, 60]) feltCirc(g, x, 0, 6, '#6A3A1C', { stitch: false });
  for (let i = 0; i < 3; i++) el('path', { d: `M-46 ${-10 + i * 10} L46 ${-10 + i * 10}`, stroke: '#7A4A2A', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, g); return g; }
function lekhni(p) { const g = G(p); feltStroke(g, bez([0, -120], [6, -60], [-4, 20], [0, 60], 12), u => 4 + 6 * (1 - u), '#F2EAD8', { stitch: false }); felt(g, 'M-4 56 L0 80 L4 56Z', '#2A1A14', { stitch: false }); return g; }
// a stone that floats: grey felt rock with "राम" in red; shila(p, {w, text})
function shila(p, o = {}) { const g = G(p, { filter: 'url(#fShS)' }), w = o.w || 160, r = rng(o.seed || 3);
  felt(g, fPolar(a => w * (1 + .1 * Math.sin(a * 5 + r() * 6) + .05 * Math.sin(a * 11)), 90, 1, .6), o.col || '#8E8A86', { inset: 8, stitch: '#C8C4BE' });
  felt(g, fPolar(a => w * .5 * (1 + .08 * Math.sin(a * 7)), 60, 1, .45), shade(o.col || '#8E8A86', .18), { stitch: false, tex: .6 }).setAttribute('transform', `translate(${-w * .2} ${-w * .12})`);
  if (o.text !== false) { const t = TX(g, 0, w * .12, o.text || 'राम', w * .42, '#C8102E', 'Poppins', 900); t.setAttribute('stroke', '#FFF4DC'); t.setAttribute('stroke-width', w * .03); t.setAttribute('paint-order', 'stroke'); }
  return g; }
// felt sea: layered wave bands; waves(p, w, y) -> { g, upd(t) }
function waves(p, w = 1400, x0 = -100, o = {}) { const g = G(p), L = []; const cols = o.cols || ['#1E5C8A', '#2E7AAE', '#4A9ACC'];
  cols.forEach((c_, i) => { const e = felt(g, '', c_, { inset: 0, stitch: '#BFE6FF', sw: 3 }); L.push([e, i]); });
  const d = (t, i) => { const y = i * 60, a = 18 - i * 3, k = .012 + i * .002; const H = o.h || 400; let s = `M${x0} ${y + H}`; for (let x = x0; x <= x0 + w; x += 40) s += ` L${x} ${f3(y + a * Math.sin(x * k + t * (1.2 + i * .4) + i))}`; return s + ` L${x0 + w} ${y + H}Z`; };
  return { g, upd(t) { L.forEach(([e, i]) => { const dd = d(t, i); e.querySelectorAll('path').forEach(pp => pp.setAttribute('d', dd)); e.querySelectorAll('path').forEach(pp => pp.removeAttribute('transform')); }); } }; }

// ---------- the cast
const RAMA = { build: 'slim', skin: '#4A72BE', head: 'oval', eyes: 'almond', eyeOpt: { shine: true, browAng: .1 }, locks: '#14101A', mukut: { gem: '#D7263D' }, earring: FELT.gold,
  dhoti: '#F2B52A', pleat: '#F7D36A', belt: '#C2561A', sash: '#C2243A', janeu: true, tilakU: true, arm: { band: FELT.gold, cuff: FELT.gold }, upright: true, weapon: p => { const b = dhanush(p); Tf(b, 'translate(0 20)'); }, seed: 41 };
const SAMUDRA = { build: 'broad', skin: '#3E8FA8', head: 'long', eyes: 'kind', eyeOpt: { brow: '#E8F4F6' }, beard: 'forked', beardCol: '#E8F4F6', mous: 'droop', locks: '#DDEFF2',
  mukut: { gem: '#3EC8C0', h: 150 }, pearls: true, earring: '#FFF8F0', dhoti: '#1E5C8A', pleat: '#4A9ACC', belt: '#C9A040', arm: { band: '#FFF8F0' },
  weapon: p => { const s = shankh(p); Tf(s, 'translate(0 20) scale(.8)'); }, seed: 42 };
const NAL = { build: 'slim', skin: '#9A5A2E', head: 'round', eyes: 'almond', eyeOpt: { shine: true }, vanar: { face: '#F2D2A4' }, earring: false,
  dhoti: '#E2862A', pleat: '#F2B060', belt: '#6A3A1C', sash: '#C9A040', arm: { band: '#C9A040' }, weapon: p => { const h = hathoda(p); Tf(h, 'translate(0 10)'); }, weaponB: p => { const s = gaj(p); Tf(s, 'translate(0 -20)'); }, seed: 43 };
const NEEL = { build: 'broad', skin: '#5A6070', head: 'round', eyes: 'almond', eyeOpt: { thickBrow: true, browAng: .3 }, vanar: { face: '#E8C8A0', muzzle: '#DDB488' }, earring: false,
  armor: '#B8242E', dhoti: '#A8202E', pleat: '#E8602A', belt: FELT.gold, arm: { band: FELT.gold, cuff: '#E8602A' }, weapon: p => gada(p), seed: 44 };
const VANAR_A = { build: 'slim', skin: '#B8743A', head: 'round', eyes: 'round', vanar: { face: '#F6DAB0' }, earring: false, dhoti: '#2E7A4A', pleat: '#4E9A6A', seed: 45 };
const VANAR_B = { build: 'broad', skin: '#7A5A3E', head: 'round', eyes: 'almond', vanar: { face: '#EAC9A0' }, earring: false, dhoti: '#5A3A8A', pleat: '#7A5AAA', seed: 46 };
const VANAR_C = { build: 'slim', skin: '#C9923E', head: 'round', eyes: 'almond', eyeOpt: { lashes: false }, vanar: { face: '#FBE6C0' }, earring: false, dhoti: '#C2243A', pleat: '#E8605A', seed: 47 };
const VISHWAKARMA = { build: 'old', skin: '#D9A074', head: 'long', eyes: 'kind', eyeOpt: { brow: '#F2EEE6' }, beard: 'forked', beardCol: '#F2EEE6', mous: 'droop', locks: '#F2EEE6', mukut: { gem: '#2E9C6A' },
  dhoti: '#E2A93B', pleat: '#F6D98A', belt: '#7A1420', sash: '#7A1420', janeu: true, arm: { band: FELT.gold }, weapon: p => { const h = hathoda(p); Tf(h, 'translate(0 10)'); }, weaponB: p => { const s = gaj(p); Tf(s, 'translate(0 -20)'); }, seed: 48 };
const AGNI = { build: 'broad', skin: '#C8402A', head: 'oval', eyes: 'almond', eyeOpt: { thickBrow: true, brow: '#5A0A0A', shine: true }, beard: 'short', beardCol: '#7A1A0A', mous: 'thin', flame: true,
  earring: FELT.gold, dhoti: '#F2802A', pleat: '#FFD040', belt: '#7A1A0A', janeu: true, arm: { band: FELT.gold }, upright: true, weapon: p => { const t = torch(p); Tf(t, 'translate(0 20)'); }, seed: 49 };
const RISHI = { build: 'old', skin: '#C9926A', head: 'gaunt', eyes: 'kind', eyeOpt: { brow: '#D8D2C6' }, hair: 'jataGrey', hairCol: '#D8D2C6', beard: 'forked', beardCol: '#D8D2C6', mous: 'droop', tripundra: true,
  mala: true, dhoti: '#E8862A', pleat: '#F2A850', weaponB: p => kamandal(p), seed: 50 };
const VALMIKI_F = { build: 'old', skin: '#B87E54', head: 'long', eyes: 'half', hair: 'bun', hairCol: '#EDE8DE', beard: 'forked', beardCol: '#EDE8DE', mous: 'droop', tilakU: true, mala: true,
  dhoti: '#D8641E', pleat: '#F2A850', weapon: p => { const b = pothi(p); Tf(b, 'translate(0 24) rotate(70)'); }, weaponB: p => { const l = lekhni(p); Tf(l, 'translate(0 -10)'); }, seed: 51 };
const TULSI = { build: 'slim', skin: '#D9A27A', head: 'oval', eyes: 'kind', hair: 'shikha', hairCol: '#9A948C', tilakU: true, mala: true, earring: false,
  top: '#F6EFE2', dhoti: '#F6EFE2', pleat: '#E8DCC4', shawl: { col: '#F2A02A', text: 'राम' }, weapon: p => { const b = pothi(p); Tf(b, 'translate(0 24) rotate(70)'); }, weaponB: p => { const l = lekhni(p); Tf(l, 'translate(0 -10)'); }, seed: 52 };
