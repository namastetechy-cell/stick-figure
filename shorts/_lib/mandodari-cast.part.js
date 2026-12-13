// Mandodari episode cast + props (needs felt.part.js + felt-cast.part.js)
const MANDO = { skin: '#F2C7A0', top: '#8A2E9C', skirt: '#E8608A', border: '#F2B52A', pallu: '#F6B02E', palluStitch: '#FFF1C4', hair: 'long', tiara: true, gem: '#D7263D',
  bindi: '#D7263D', nath: true, jhumka: true, blush: '#FF6F8A', cute: true, lashes: true, headScale: 1.3, band: true, flower: '#FFFFFF', seed: 21 };
const HEMA = { skin: '#F4D2AE', top: '#1E8C8A', skirt: '#7FD1C8', border: '#F8D77A', pallu: '#F6F2FF', palluStitch: '#BFE6F8', hair: 'long', hairCol: '#2A1A14', tiara: true, gem: '#2E9C6A',
  bindi: '#2E9C6A', jhumka: true, blush: '#FF8A9A', cute: true, lashes: true, headScale: 1.08, band: true, veil: '#DDF2FA', seed: 22 };
const MAYA = { skin: '#7E6CA8', top: null, dhoti: '#2E6A56', pleat: '#4E9A7E', sash: '#D99A3A', hair: 'bun', hairCol: '#EDE8DE', beard: '#EDE8DE', horns: '#F2E6C8', band: true, tilak: false, seed: 23,
  weapon: p => divider(p) };
const RAVAN_O = { seed: 24 };
const MEGH = { skin: '#B98258', dhoti: '#2E3A8A', pleat: '#4E5AB0', sash: '#D7263D', crown: true, crownH: 110, gem: '#2E3A8A', cute: true, blush: '#FF7A6A', headScale: 1.4, band: true, seed: 25,
  weapon: p => { const b = G(p); feltStroke(b, bez([0, -80], [60, -20], [60, 120], [0, 180], 30), u => 12 - 4 * Math.abs(u - .5), '#8A4A20', { inset: 2, sw: 1.6, stitch: false }); el('path', { d: 'M0 -80 L0 180', stroke: '#F2E6C8', 'stroke-width': 3 }, b); } };

// architect's divider (Maya, the asura shilpi)
function divider(p) { const g = G(p, { transform: 'translate(0 30)' });
  for (const s of [-1, 1]) { const l = G(g, { transform: `rotate(${s * 14})` }); feltRect(l, -7, 0, 14, 200, 5, FELT.gold, { inset: 2, sw: 1.6, stitch: false }); felt(l, 'M-7 200 L0 236 L7 200Z', FELT.silver, { stitch: false }); }
  feltCirc(g, 0, 0, 16, FELT.goldD, { inset: 3, sw: 1.6 }); return g; }
// cute felt frog, centred at its feet; upd(t, {blink, hop})
function feltFrog(p, o = {}) { const g = G(p, { filter: 'url(#fSh)' }), c = o.col || '#5DBB4A', d = shade(c, -.25);
  for (const s of [-1, 1]) feltEll(g, s * 70, -20, 54, 24, d, { inset: 4, sw: 2 });
  felt(g, 'M-110 -10 Q-130 -150 0 -170 Q130 -150 110 -10 Q0 10 -110 -10Z', c, { inset: 8, stitch: '#D8F5C8' });
  feltEll(g, 0, -50, 66, 40, '#E6F6C8', { inset: 5, sw: 2, stitch: false });
  const eyes = G(g); for (const s of [-1, 1]) { feltCirc(eyes, s * 52, -170, 38, c, { inset: 5, sw: 2, stitch: '#D8F5C8' }); feltCirc(eyes, s * 52, -172, 26, '#FFFDF4', { stitch: false, tex: 0 }); }
  const pup = [-1, 1].map(s => { const q = G(eyes); el('circle', { cx: 0, cy: 0, r: 13, fill: '#1A1410' }, q); el('circle', { cx: 4, cy: -5, r: 4.5, fill: '#FFFFFF' }, q); return [q, s]; });
  const lids = [-1, 1].map(s => el('path', { d: `M${s * 52 - 27} -172 Q${s * 52} -150 ${s * 52 + 27} -172`, fill: 'none', stroke: FELT.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, eyes));
  for (const s of [-1, 1]) el('ellipse', { cx: s * 70, cy: -100, rx: 16, ry: 9, fill: '#FF7A8A', opacity: .6 }, g);
  const mouth = el('path', { d: 'M-34 -112 Q0 -88 34 -112', fill: 'none', stroke: '#2A4A1A', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  if (o.crown) { const cg = G(g); felt(cg, 'M-34 -200 L-26 -236 L-12 -214 L0 -246 L12 -214 L26 -236 L34 -200Z', FELT.gold, { inset: 3, sw: 1.6, stitch: false }); Tf(cg, 'translate(0 -10)'); }
  return { g, upd(t, q = {}) { const shut = q.closed || ((t * 1.3 + 3) % 3.4 < .12);
    pup.forEach(([e, s]) => { vis(e, !shut); Tf(e, `translate(${s * 52 + (q.look || 0) * 6} -172)`); }); lids.forEach(e => vis(e, shut));
    mouth.setAttribute('d', q.happy ? 'M-30 -114 Q0 -84 30 -114Z' : 'M-34 -112 Q0 -88 34 -112'); } }; }
// thought bubble with a word inside
function thought(p, str, o = {}) { const g = G(p, { filter: 'url(#fShS)' }), w = Math.max(220, meas('900 64px Poppins', str) + 120);
  felt(g, fPolar(a => 1 + .08 * Math.abs(Math.sin(a * 5)), 120, w / 2, 100), '#FFFDF4', { inset: 9, stitch: '#C9B898' });
  for (const [x, y, r] of [[-w * .28, 120, 24], [-w * .4, 170, 14]]) feltCirc(g, x, y, r, '#FFFDF4', { inset: 3, sw: 2, stitch: false });
  TX(g, 0, 22, str, 64, o.col || '#A8202E'); return g; }
// sacred shakti (divine spear), glowing
function shaktiSpear(p) { const g = G(p); el('circle', { cx: 0, cy: -260, r: 160, fill: 'url(#gWhite)' }, g);
  feltRect(g, -9, -260, 18, 420, 6, FELT.goldD, { inset: 2, sw: 1.6, stitch: '#FFE09A' });
  felt(g, 'M0 -420 Q44 -330 18 -250 L-18 -250 Q-44 -330 0 -420Z', '#E8F2FF', { inset: 5, sw: 2, stitch: '#8AB6F0' }); gem(g, 0, -244, 12, '#D7263D');
  for (let i = 0; i < 3; i++) feltRect(g, -12, -200 + i * 20, 24, 8, 3, FELT.gold, { stitch: false }); return g; }
// open book with two lines of text
function feltBook(p, l1, l2, o = {}) { const g = G(p, { filter: 'url(#fShS)' });
  felt(g, 'M-250 -150 Q-125 -190 0 -150 Q125 -190 250 -150 L250 150 Q125 115 0 155 Q-125 115 -250 150Z', o.col || '#F2E2B8', { inset: 10, stitch: '#B8945A' });
  felt(g, 'M-262 140 Q-125 108 0 150 Q125 108 262 140 L262 166 Q125 132 0 172 Q-125 132 -262 166Z', o.cover || '#A8202E', { inset: 3, sw: 2, stitch: false });
  seam(g, 'M0 -150 L0 155', '#B8945A', { sw: 3 });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) seam(g, `M${s * 40} ${50 + i * 26} L${s * 210} ${46 + i * 26}`, '#D2BE90', { sw: 4, dash: '1 0', op: .7 });
  TX(g, 0, -60, l1, 54, '#7A1420'); if (l2) TX(g, 0, 10, l2, 40, '#4A2A10'); return g; }
