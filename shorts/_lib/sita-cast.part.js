// Sita episode cast + props (needs felt.part.js + felt-cast.part.js)
// Sita: an ordinary woman of the forest: plain orange saree, a simple bindi, sindoor in the parting. No crown or jewels.
const SITA = { skin: '#EDC09A', top: '#D8641E', skirt: '#F0882A', border: '#C2561A', plain: true, pallu: '#F6A040', palluStitch: '#FFE0B8', hair: 'long', hairCol: '#1E1414',
  bindi: '#C8102E', sindoor: '#D7263D', neck: false, headScale: 1.08, flower: '#FFFFFF', seed: 31 };
const RAM = { skin: '#4A72BE', dhoti: '#F2B52A', pleat: '#F7D36A', sash: '#C2243A', crown: true, crownH: 120, gem: '#D7263D', garland: true, tilak: true, band: true, seed: 32, weaponBack: bowBack };
const VALMIKI = { skin: '#C98A5E', top: null, dhoti: '#E8862A', pleat: '#F2A850', sash: null, hair: 'bun', hairCol: '#EDE8DE', beard: '#EDE8DE', neck: false, tilak: true, seed: 33,
  weapon: p => { feltRect(p, -9, -320, 18, 560, 7, '#8A5A2A', { inset: 2, sw: 1.6, stitch: '#E8C08A' }); } };
const LAV = { skin: '#E6B48A', dhoti: '#F2EAD8', pleat: '#E2C27A', sash: '#E8862A', hair: 'bun', tilak: true, headScale: 1.42, neck: false, seed: 34, weaponBack: bowBack };
const KUSH = { ...LAV, sash: '#2E8C6A', seed: 35 };
const BHUDEVI = { skin: '#C98A5E', top: '#2E7A3E', skirt: '#3E9A4A', border: '#F2B52A', pallu: '#F2B52A', palluStitch: '#FFF1C4', hair: 'long', hairCol: '#2A1A10',
  tiara: true, gem: '#2E9C6A', flower: '#F28AB2', bindi: '#D7263D', jhumka: true, headScale: 1.1, band: true, seed: 36, weapon: p => itemShape(p, 'lotus') };
const JANAK = { skin: '#E2B088', dhoti: '#F2EAD8', pleat: '#E2C27A', sash: '#7A1420', crown: true, crownH: 110, gem: '#7A1420', beard: '#8A7A70', mustache: true, band: true, seed: 37 };
// golden throne (singhasan), base at y=0, ~420 tall
function feltThrone(p) { const g = G(p, { filter: 'url(#fSh)' });
  felt(g, 'M-200 -420 Q-210 -520 -120 -560 Q0 -620 120 -560 Q210 -520 200 -420 L180 -160 L-180 -160Z', '#E2A93B', { inset: 12, stitch: '#FFF1C4' });
  felt(g, 'M-150 -420 Q0 -500 150 -420 L140 -180 L-140 -180Z', '#A8202E', { inset: 9, stitch: '#F8D77A' });
  feltRect(g, -240, -190, 480, 70, 16, '#E2A93B', { inset: 6, stitch: '#FFF1C4' }); feltRect(g, -220, -130, 440, 130, 12, '#C98A2E', { inset: 8, stitch: '#FFE09A' });
  for (let i = 0; i < 5; i++) gem(g, -160 + i * 80, -64, 12, i % 2 ? '#2E9C6A' : '#D7263D'); gem(g, 0, -540, 16, '#2E9C6A');
  for (let i = 0; i < 8; i++) { const a = -Math.PI * (i + .5) / 8; feltCirc(g, Math.cos(a) * 230, -420 + Math.sin(a) * 160, 16, '#F28AB2', { stitch: false, inset: 2 }); }
  return g; }
// plough (hal), handle up-left, share at the right on the ground
function plough(p) { const g = G(p, { filter: 'url(#fShS)' }); feltStroke(g, bez([-200, -300], [-120, -200], [40, -60], [160, 0], 20), () => 22, '#8A5A2A', { inset: 3, sw: 2, stitch: '#E8C08A' });
  felt(g, 'M120 -20 L240 10 L130 20Z', FELT.silver, { inset: 3, sw: 2 }); feltRect(g, -40, -150, 16, 140, 6, '#6A3A1C', { stitch: false }); return g; }
// baby in a cloth, lying in the earth, with a soft glow
function babyBundle(p) { const g = G(p, { filter: 'url(#fShS)' }); el('circle', { cx: 0, cy: -40, r: 170, fill: 'url(#gWhite)' }, g);
  feltEll(g, 10, -30, 110, 52, '#F6E8D2', { inset: 6, stitch: '#C9B898' }); feltCirc(g, -80, -46, 44, '#F2C49A', { inset: 5, sw: 2 });
  for (const s of [-1, 1]) el('path', { d: `M${-80 + s * 14 - 7} -52 Q${-80 + s * 14} -46 ${-80 + s * 14 + 7} -52`, fill: 'none', stroke: FELT.ink, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-90 -30 Q-80 -24 -70 -30', fill: 'none', stroke: '#8A2A2A', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g); feltCirc(g, -80, -84, 10, '#2A1A14', { stitch: false });
  for (const s of [-1, 1]) el('ellipse', { cx: -80 + s * 26, cy: -36, rx: 8, ry: 5, fill: '#FF8A9A', opacity: .6 }, g); return g; }
// courtiers / praja seen from behind-ish: a row of simple felt busts; returns group
function prajaRow(p, n, y, s, seed) { const r = rng(seed), g = G(p); const cols = ['#7A1420', '#2E6A56', '#E8862A', '#3E4A8A', '#8A5A2A', '#C2243A', '#5A2A7A'];
  for (let i = 0; i < n; i++) { const x = (i + .5) / n * 1240 - 80 + (r() - .5) * 30, b = G(g, { transform: `translate(${f3(x)} ${f3(y + (r() - .5) * 20)}) scale(${s})` }), c = cols[Math.floor(r() * cols.length)];
    felt(b, 'M-80 0 Q-86 -110 -40 -130 L40 -130 Q86 -110 80 0Z', c, { inset: 6, sw: 2 }); feltCirc(b, 0, -180, 54, ['#E2B088', '#C98A5E', '#E8C09A', '#B07A50'][Math.floor(r() * 4)], { inset: 5, sw: 2 });
    if (r() < .6) felt(b, 'M-58 -196 Q-56 -250 0 -252 Q56 -250 58 -196 Q30 -220 0 -218 Q-30 -220 -58 -196Z', ['#F2EAD8', '#E8862A', '#C2243A', '#2A1A14'][Math.floor(r() * 4)], { inset: 3, sw: 1.6, stitch: false });
    else feltEll(b, 0, -214, 50, 26, '#2A1A14', { stitch: false }); }
  return g; }
