// Vibhishan episode cast (needs felt + felt-cast + markandeya-cast + goga-cast + setu-cast). Every male character wears a moustache.
// Props: lotus (Brahma's seat), ashokTree, crownP (a loose mukut to place on a head).
function lotus(p, s = 1) { const g = G(p, { transform: `scale(${s})` });
  for (const [a, col] of [[-70, '#E8609A'], [70, '#E8609A'], [-40, '#F28AB4'], [40, '#F28AB4'], [0, '#F6A8C8']]) { const e = felt(g, 'M0 0 Q-46 -60 0 -150 Q46 -60 0 0Z', col, { inset: 5, sw: 2, stitch: '#FFE0EC' }); e.setAttribute('transform', `rotate(${a})`); }
  feltEll(g, 0, 4, 150, 26, '#3E8A4A', { inset: 4, stitch: '#9AD08A' }); return g; }
function ashokTree(p) { const g = G(p, { filter: 'url(#fShS)' });
  felt(g, 'M-40 0 Q-30 -200 -60 -420 L-20 -430 Q10 -260 30 -420 L70 -410 Q30 -200 40 0Z', '#5A3A24', { inset: 6, stitch: '#8A6A4A' });
  const r = rng(12); for (let i = 0; i < 9; i++) { const x = -260 + r() * 520, y = -560 + r() * 240; felt(g, fPolar(a => 130 * (1 + .1 * Math.sin(a * 6 + i)), 60, 1, .8), shade('#3E7A3A', (r() - .5) * .3), { inset: 8, stitch: '#7AB86A' }).setAttribute('transform', `translate(${f3(x)} ${f3(y)})`); }
  for (let i = 0; i < 14; i++) feltCirc(g, -260 + r() * 520, -600 + r() * 300, 12, '#E8402A', { stitch: false, inset: 2 });
  return g; }
function crownP(p, o = {}) { const g = G(p); mukut(g, 0, { h: 130, w: 64, ...o }); return g; }

const MOUS = '#14101A';
const VIB = { build: 'slim', skin: '#5E7A70', head: 'long', eyes: 'kind', eyeOpt: { shine: true }, locks: '#14101A', mous: 'curl', earring: FELT.gold,
  dhoti: '#F2A02A', pleat: '#F8C860', belt: '#7A1420', sash: '#F6EFE2', janeu: true, tilakU: true, mala: true, arm: { band: FELT.gold }, seed: 91 };
const VIB_K = { ...VIB, mukut: { gem: '#2E9C6A', h: 140 }, sash: '#C2243A', seed: 91 };
const RAM_V = { ...RAMA, mous: 'neat', beardCol: MOUS, seed: 92 };
const RAM_NB = { ...RAM_V, weapon: undefined, upright: false };
const BRAHMA = { build: 'old', skin: '#E2A060', head: 'long', eyes: 'kind', eyeOpt: { brow: '#F2EEE6' }, beard: 'forked', beardCol: '#F2EEE6', mous: 'droop', locks: '#F2EEE6',
  mukut: { gem: '#D7263D', h: 150 }, earring: FELT.gold, dhoti: '#D7263D', pleat: '#F2605A', belt: FELT.gold, sash: '#F2C230', janeu: true, arm: { band: FELT.gold },
  weapon: p => { const b = pothi(p); Tf(b, 'translate(0 24) rotate(70)'); }, weaponB: p => kamandal(p), seed: 93 };
const SARAMA = { build: 'slim', skin: '#8A7AA0', head: 'oval', eyes: 'almond', eyeOpt: { lashes: true, shine: true }, odhni: { col: '#2E8C8A', border: '#F2C230' }, nath: true,
  top: '#F2C230', sleeve: '#F2C230', saree: '#1E6A6A', pallu: '#3EAAA0', border: '#F2C230', earring: FELT.gold, seed: 94 };
const SITA_V = { build: 'slim', skin: '#EDC09A', head: 'oval', eyes: 'almond', eyeOpt: { lashes: true }, odhni: { col: '#E8862A', border: '#F2C230' },
  top: '#D8641E', sleeve: '#D8641E', saree: '#E8862A', pallu: '#F6A040', border: '#C2561A', earring: FELT.gold, seed: 95 };
const MAYA_SITA = { ...SITA_V, skin: '#C8B8E8', odhni: { col: '#9A7AD0', border: '#E8D8FF' }, top: '#8A6AC0', sleeve: '#8A6AC0', saree: '#7A5AB8', pallu: '#B8A0E8', border: '#E8D8FF', seed: 96 };
const INDRAJIT = { build: 'broad', skin: '#6A4A3A', head: 'long', eyes: 'almond', eyeOpt: { thickBrow: true, browAng: .6, shine: true }, mous: 'curl', locks: '#14101A',
  mukut: { gem: '#7A2AAA', h: 160, w: 70 }, earring: FELT.gold, armor: '#1E1A3A', dhoti: '#3A1E6A', pleat: '#6A3AAA', belt: FELT.gold, arm: { band: FELT.gold, cuff: '#3A1E6A' },
  upright: true, weapon: p => { const s = G(p); itemShape(s, 'sword'); Tf(s, 'translate(0 20) rotate(180) scale(1.2)'); }, seed: 97 };
const RAVANA_S = { ...INDRAJIT, skin: '#4A3A3A', beard: 'short', beardCol: MOUS, mukut: { gem: '#D7263D', h: 190, w: 80 }, armor: '#3A0A14', dhoti: '#7A1420', pleat: '#B8202E', seed: 98 };
