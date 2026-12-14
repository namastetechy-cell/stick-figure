// Thumbnail 9:16: "ऋषि मार्कंडेय ने यमराज को कैसे हराया?"
(async function () {
await Promise.all([['900 40px Poppins', 'मार्कंडेय'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const lg = (id, stops, x2 = 0, y2 = 1) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, g)); };
const rg = (id, stops) => { const g = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([o, c_, a = 1]) => el('stop', { offset: o, 'stop-color': c_, 'stop-opacity': a }, g)); };
lg('tSky', [['0', '#140A2E'], ['.45', '#3A1A5A'], ['.75', '#8A2A3A'], ['1', '#E2602A']]);
rg('tRed', [['0', '#FF6A3A', .8], ['.5', '#B8202E', .45], ['1', '#5A0A10', 0]]);
rg('tBlue', [['0', '#FFFFFF', 1], ['.35', '#BFE6FF', .7], ['1', '#6AA0E0', 0]]);
rg('tFury', [['0', '#FFE6A0', .95], ['.45', '#F2702A', .6], ['1', '#8A1A0A', 0]]);
el('rect', { width: 1080, height: 1920, fill: 'url(#tSky)' }, S);
// Yama's red side
el('circle', { cx: 900, cy: 1250, r: 620, fill: 'url(#tRed)' }, S);
// Shiva's fury burst behind the lingam
const R = rayFan(S, 420, 1300, { op: .3, n: 26, len: 1900, col: '#FFD8A0' }); R(0);
el('circle', { cx: 420, cy: 1150, r: 560, fill: 'url(#tFury)' }, S);
// floor
felt(S, 'M-20 1640 L1100 1640 L1100 1940 L-20 1940Z', '#2A1A2A', { inset: 0, stitch: '#5A3A4A' });
// Yama, huge, recoiling, noose arm up
const yama = feltFig(S, YAMA); tf(yama.g, 900, 1980, -.95, .95, 6); yama.upd(1.3, { mood: 'shock', look: -1, aR: 130, bR: 40, aL: 30, bL: 40, tilt: -6 });
// Shiva rising behind (fury, third eye, trishul)
const sh = feltFig(S, SHIVA); tf(sh.g, 430, 1660, .78); sh.upd(1.3, { aL: 24, bL: 40, aR: 165, bR: -25, mood: 'fury', fury: 1, third: 1, look: 1 });
// boy on a mat, one arm round the glowing lingam
el('ellipse', { cx: 330, cy: 1480, rx: 330, ry: 330, fill: 'url(#tBlue)' }, S);
const cp = el('clipPath', { id: 'kcT' }, defs); el('rect', { x: -3000, y: -3000, width: 6000, height: 4780 }, cp);
const w = G(S, { 'clip-path': 'url(#kcT)' }); const mk = feltFig(w, MARK_YOUNG); tf(mk.g, 220, 1780 + 190, .8);
mk.upd(1.3, { aL: -4, bL: -115, aR: 70, bR: -40, mood: 'pray' });
felt(G(S, { transform: 'translate(220 1786) scale(1.25)' }), 'M-170 0 Q-180 -46 -120 -52 L120 -52 Q180 -46 170 0 Q0 18 -170 0Z', '#9A3A2A', { inset: 6, stitch: '#F2B07A' });
const sl = shivling(S); tf(sl.g, 460, 1780, 1.2);
const arms = G(S, { filter: 'url(#fSh)', transform: mk.g.getAttribute('transform') }); arms.appendChild(mk.arms.L.sh); arms.appendChild(mk.arms.R.sh);
// the noose, around boy + lingam, rope to Yama's hand
const m = S.getScreenCTM().inverse().multiply(yama.arms.R.hand.getScreenCTM()); const hx = m.e, hy = m.f;
el('path', { d: `M${hx} ${hy} Q${(hx + 640) / 2} ${hy + 220} 640 1560`, fill: 'none', stroke: '#C8962E', 'stroke-width': 10, 'stroke-linecap': 'round' }, S);
for (let i = 0; i < 2; i++) el('ellipse', { cx: 340, cy: 1560 + i * 12, rx: 300, ry: 70, fill: 'none', stroke: '#C8962E', 'stroke-width': 12 }, S);
vis(yama.arms.R.item, false);
// sparkles
const sp = (x, y, s) => felt(G(S, { transform: `translate(${x} ${y}) scale(${s})` }), 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', '#FFF4C0', { stitch: false, inset: 2 });
[[110, 1230, 1.4], [640, 1260, 1.1], [80, 1600, 1], [560, 1450, 1.2]].forEach(a => sp(...a));
// caption
const fit = (str, size, maxW) => Math.min(size, size * maxW / meas(`900 ${size}px Poppins`, str));
const line = (str, y, size, fill) => { const sz = fit(str, size, 1000); const t = el('text', { x: 540, y, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': sz, fill, stroke: '#1A0A14', 'stroke-width': sz * .12, 'stroke-linejoin': 'round', 'paint-order': 'stroke', filter: 'url(#fSh)' }, S); t.textContent = str; return t; };
const rb = ribbonTitle(S, 'ऋषि मार्कंडेय', { size: 120, fill: '#C2561A', stitch: '#FFE0B8' }); Tf(rb, 'translate(540 210)');
line('ने यमराज को', 470, 140, '#FFF4DC');
line('कैसे हराया?', 650, 170, '#FFD84A');
// brand
const lo = G(S, { transform: 'translate(960 1820) scale(.17)' }); mythoLogo(lo);
// finish
const vg = el('radialGradient', { id: 'vgT', r: .8 }, defs); [['0', 0], ['.7', 0], ['1', .5]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, vg));
el('rect', { width: 1080, height: 1920, fill: 'url(#vgT)' }, S); el('rect', { width: 1080, height: 1920, fill: 'url(#grainN)', opacity: .3 }, S);
window.__ready = true;
})();
