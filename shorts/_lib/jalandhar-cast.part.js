// Jalandhara episode cast (needs felt + felt-cast + markandeya-cast + goga-cast + setu-cast). All are setuFig/goFig figures.
// SHIVA comes from markandeya-cast. Extra props: vajra, tulsiChaura, diya (lamp), shield aura.
function vajra(p) { const g = G(p); feltRect(g, -8, -10, 16, 120, 6, FELT.goldD, { inset: 2, sw: 1.6, stitch: false });
  for (const s of [-1, 1]) felt(g, `M0 ${s > 0 ? 110 : -10} Q${-34} ${s > 0 ? 150 : -50} 0 ${s > 0 ? 200 : -100} Q34 ${s > 0 ? 150 : -50} 0 ${s > 0 ? 110 : -10}Z`, FELT.gold, { inset: 4, sw: 1.8, stitch: '#FFF1C4' }); return g; }
function swordH(p) { const g = G(p); itemShape(g, 'sword'); return g; }
function chakraP(p) { const g = G(p); const r = 46; felt(g, fPolar(a => r + 8 * (Math.cos(a * 12) > 0 ? 1 : 0), 96), FELT.gold, { inset: 5, sw: 2, stitch: '#FFF1C4' }); feltCirc(g, 0, 0, 20, '#F6D98A', { inset: 3, stitch: false }); gem(g, 0, 0, 8, '#D7263D'); g.spin = G(p); return g; }
// tulsi chaura: a whitewashed planter with a tulsi plant; tulsiChaura(p, {grow}) -> { g, plant, upd(t, grow 0..1) }
function tulsiChaura(p) { const g = G(p, { filter: 'url(#fShS)' });
  feltRect(g, -110, -200, 220, 200, 12, '#F2E6CC', { inset: 8, stitch: '#C9B490' }); felt(g, 'M-130 -200 L130 -200 L110 -230 L-110 -230Z', '#E8D8B4', { inset: 4, stitch: '#C9B490' });
  felt(g, 'M-40 -150 Q0 -190 40 -150 L40 -60 L-40 -60Z', '#C2561A', { inset: 4, stitch: '#F2B07A' }); feltCirc(g, 0, -105, 14, '#F2C230', { stitch: false });
  const plant = G(g, { transform: 'translate(0 -230)' }); feltRect(plant, -5, -200, 10, 200, 4, '#5A6A2A', { stitch: false });
  const r = rng(7); for (let i = 0; i < 16; i++) { const y = -40 - i * 11, s = i % 2 ? 1 : -1, l = 40 - i * 1.5; felt(plant, `M0 ${y} Q${s * l * .6} ${y - 22} ${s * l} ${y - 6} Q${s * l * .5} ${y + 8} 0 ${y}Z`, shade('#4E8A3A', (r() - .5) * .3), { inset: 2, sw: 1.4, stitch: false }); }
  for (let i = 0; i < 4; i++) feltEll(plant, 0, -200 - i * 14, 8, 12, '#7A3A6A', { stitch: false, inset: 1 });
  return { g, plant, upd(t, grow = 1) { Tf(plant, `translate(0 -230) scale(${f3(Math.max(.01, grow))} ${f3(Math.max(.01, grow))})`); } }; }
// small brass diya with flame; diya(p) -> { g, upd(t, on) }
function diya(p, s = 1) { const g = G(p); const l = lamp(g, { scale: s, seed: 9, glow: 150 }); return { g, upd: (t, on = 1) => l.upd(t, on) }; }

const VISHNU = { build: 'slim', skin: '#3A64B8', head: 'oval', eyes: 'almond', eyeOpt: { shine: true }, locks: '#14101A', mukut: { gem: '#2E9C6A', h: 160 }, earring: FELT.gold,
  dhoti: '#F2C230', pleat: '#F8DD7A', belt: '#C2561A', sash: '#D7263D', janeu: true, tilakU: true, arm: { band: FELT.gold, cuff: FELT.gold },
  weapon: p => { const c = chakraP(p); Tf(c, 'translate(0 40) scale(1.4)'); }, weaponB: p => { const s = G(p); itemShape(s, 'conch'); Tf(s, 'translate(0 30) scale(.9)'); }, seed: 81 };
const JALANDHAR = { build: 'broad', skin: '#4A5C7E', head: 'long', eyes: 'almond', eyeOpt: { thickBrow: true, browAng: .6, shine: true }, beard: 'short', beardCol: '#14101A', mous: 'curl',
  mukut: { gem: '#B8202E', h: 170, w: 72 }, locks: '#14101A', earring: FELT.gold, armor: '#2A1A3A', dhoti: '#5A1A7A', pleat: '#8A3AAA', belt: FELT.gold, arm: { band: FELT.gold, cuff: '#5A1A7A' },
  upright: true, weapon: p => { const s = G(p); itemShape(s, 'sword'); Tf(s, 'translate(0 20) rotate(180) scale(1.2)'); }, seed: 82 };
const JAL_CHILD = { build: 'child', skin: '#5A7AA0', head: 'round', eyes: 'round', locks: '#14101A', earring: false, dhoti: '#F2C230', pleat: '#F8DD7A', seed: 83 };
const VRINDA = { build: 'slim', skin: '#E8B48A', head: 'oval', eyes: 'almond', eyeOpt: { lashes: true, shine: true }, odhni: { col: '#C8102E', border: '#F2C230' }, nath: true, borla: true,
  top: '#F2B52A', sleeve: '#F2B52A', saree: '#B8102E', pallu: '#E8402A', border: '#F2C230', earring: FELT.gold, seed: 84 };
const INDRA = { build: 'slim', skin: '#E2AE86', head: 'oval', eyes: 'almond', mous: 'thin', mukut: { gem: '#3EC8C0', h: 150 }, earring: FELT.gold, dhoti: '#E8E0F0', pleat: '#C8C0E8', sash: '#3E7AC8', belt: FELT.gold,
  arm: { band: FELT.gold }, weapon: p => { const v = vajra(p); Tf(v, 'translate(0 -40)'); }, seed: 85 };
const DEVA = { build: 'slim', skin: '#E8C090', head: 'round', eyes: 'almond', mukut: { gem: '#2E9C6A', h: 110, w: 56 }, earring: FELT.gold, dhoti: '#F2A0C0', pleat: '#F6C8D8', sash: '#8A3AAA', seed: 86 };
