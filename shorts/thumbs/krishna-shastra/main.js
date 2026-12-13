// Thumbnail 9:16: "Krishna ne shastra kyun nahi uthaye?"
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, g)); };
lg('tSky', [['0', '#2A0E22'], ['.35', '#7A1E2E'], ['.62', '#D9622A'], ['1', '#F6B85A']]);
el('rect', { width: 1080, height: 1920, fill: 'url(#tSky)' }, S);
const R = rayFan(S, 540, 1080, { op: .18, n: 24, len: 1600, col: '#FFE3A6' }); R(0);
el('circle', { cx: 540, cy: 1060, r: 620, fill: 'url(#gWarm)', opacity: .9 }, S);
const sb = sunburst(S, { r: 330, spin: 0 }); Tf(sb.g, 'translate(540 1060)'); sb.g.setAttribute('opacity', .8);
// battlefield: hills, banners both sides, ground
felt(S, 'M-20 1480 Q200 1380 420 1450 Q620 1360 820 1440 Q980 1380 1100 1430 L1100 1940 L-20 1940Z', '#5A2A3A', { inset: 0, stitch: '#8A4A5A' });
for (const side of [-1, 1]) for (let i = 0; i < 5; i++) { const x = side < 0 ? 20 + i * 62 : 1060 - i * 62, y = 1470 - (i % 2) * 14; el('path', { d: `M${x} ${y} L${x} ${y - 150}`, stroke: '#2A0E14', 'stroke-width': 5 }, S); felt(S, `M${x} ${y - 150} L${x - side * 58} ${y - 132} L${x} ${y - 114}Z`, side < 0 ? '#E2742E' : '#8A1A2A', { stitch: false }); }
// Krishna, large
const k = feltHuman(S, { skin: '#3E6CC8', dhoti: '#F2B52A', pleat: '#F7D36A', sash: '#E2602A', crown: true, crownH: 120, feather: true, garland: true, tilak: true, band: true, seed: 3, weapon: p => flute(p) });
tf(k.g, 540, 2120, 1.3); k.upd(.6, { mood: 'happy', aL: -22, bL: -125, aR: 10, bR: 20 });
// weapons he did not lift, each crossed out
const X = (p, s) => { const g = G(p, { filter: 'url(#fShS)' }); for (const r of [45, -45]) felt(G(g, { transform: `rotate(${r}) scale(${s})` }), rrD(-16, -95, 32, 190, 14), '#D7263D', { inset: 5, stitch: '#FFD6D6' }); return g; };
[['chakra', 170, 1010, -20, 1.05], ['sword', 905, 960, 25, .95], ['trishul', 150, 1400, -30, .85], ['axe', 935, 1390, 35, .9]].forEach(([kind, x, y, r, s]) => {
  const g = G(S, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s})`, filter: 'url(#fSh)' }); const it = G(g); itemShape(it, kind);
  if (kind === 'trishul' || kind === 'axe') Tf(it, 'translate(0 -130)'); else if (kind === 'chakra') Tf(it, 'translate(0 -70)'); else Tf(it, 'translate(0 150) rotate(180)');
  Tf(X(S, .8 * s), `translate(${x} ${y})`); });
// caption
const fit = (str, size, maxW) => Math.min(size, size * maxW / meas(`900 ${size}px Poppins`, str));
const line = (str, y, size, fill) => { const sz = fit(str, size, 980); const t = el('text', { x: 540, y, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': sz, fill, stroke: '#2A0A10', 'stroke-width': sz * .12, 'stroke-linejoin': 'round', 'paint-order': 'stroke', 'letter-spacing': sz * .01, filter: 'url(#fSh)' }, S); t.textContent = str; return t; };
line('KRISHNA NE', 250, 128, '#FFF4DC');
const rb = ribbonTitle(S, 'SHASTRA', { size: 150, fill: '#A8202E', color: '#FFD84A', stitch: '#FFE7A8' }); Tf(rb, 'translate(540 395)');
line('KYUN NAHI UTHAYE?', 610, 120, '#FFD84A');
// brand
const lo = G(S, { transform: 'translate(905 1760) scale(.2)' }); mythoLogo(lo);
// finish
const vg = el('radialGradient', { id: 'vgT', r: .8 }, defs); [['0', 0], ['.7', 0], ['1', .5]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, vg));
el('rect', { width: 1080, height: 1920, fill: 'url(#vgT)' }, S); el('rect', { width: 1080, height: 1920, fill: 'url(#grainN)', opacity: .3 }, S);
window.__ready = true;
})();
