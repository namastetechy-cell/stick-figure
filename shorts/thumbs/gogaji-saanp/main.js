// Thumbnail 16:9: "गोगाजी साँपों के देवता क्यों?"
(async function () {
await Promise.all([['900 40px Poppins', 'गोगाजी'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, g)); };
const rg = (id, stops) => { const g = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([o, c_, a = 1]) => el('stop', { offset: o, 'stop-color': c_, 'stop-opacity': a }, g)); };
lg('tSky', [['0', '#1E0E3A'], ['.45', '#6A1E4A'], ['.75', '#D0502A'], ['1', '#F6A040']]);
rg('tGold', [['0', '#FFF6D0', 1], ['.4', '#FFD678', .7], ['1', '#FFB04A', 0]]);
rg('tGreen', [['0', '#9AF0A0', .55], ['.5', '#2E8A4A', .3], ['1', '#0E3A1E', 0]]);
el('rect', { width: 1920, height: 1080, fill: 'url(#tSky)' }, S);
const R = rayFan(S, 560, 470, { op: .28, n: 28, len: 1800, col: '#FFE0A8' }); R(0);
el('circle', { cx: 560, cy: 470, r: 560, fill: 'url(#tGold)' }, S);
// giant cobra behind the hero
const big = naag(S, { col: '#1E2A22', belly: '#D8B868' }); tf(big.g, 300, 1010, 2.5); big.upd(.6);
el('circle', { cx: 300, cy: 450, r: 260, fill: 'url(#tGreen)' }, S); S.appendChild(big.g);
// dunes
felt(S, 'M-20 840 Q400 760 900 820 Q1400 760 1940 830 L1940 1100 L-20 1100Z', '#C9803A', { inset: 0, stitch: '#E8A860' });
felt(S, 'M-20 930 Q700 880 1940 940 L1940 1100 L-20 1100Z', '#E8A85A', { inset: 0, stitch: '#F6C88A' });
// Gogaji on the blue horse
const rd = rider(S, GOGA); rd.place(600, 640, 1.18); rd.upd(.3, 0, { aR: 14, bR: 20, aL: 30, bL: 60, mood: 'calm', look: 1 });
// two cobras bowing at the front
const n1 = naag(S); tf(n1.g, 1020, 1050, .8); n1.upd(1.2); const n2 = naag(S, { col: '#3A2A22' }); tf(n2.g, 120, 1060, .7, .7); n2.upd(2.4);
const sp = (x, y, s) => felt(G(S, { transform: `translate(${x} ${y}) scale(${s})` }), 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', '#FFF4C0', { stitch: false, inset: 2 });
[[900, 180, 1.6], [180, 640, 1.2], [960, 520, 1.1], [760, 90, 1]].forEach(a => sp(...a));
// text block (right)
const fit = (str, size, maxW) => Math.min(size, size * maxW / meas(`900 ${size}px Poppins`, str));
const line = (str, x, y, size, fill) => { const sz = fit(str, size, 800); const t = el('text', { x, y, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': sz, fill, stroke: '#1A0A14', 'stroke-width': sz * .13, 'stroke-linejoin': 'round', 'paint-order': 'stroke', filter: 'url(#fSh)' }, S); t.textContent = str; return t; };
const rb = ribbonTitle(S, 'गोगाजी', { size: 140, fill: '#C2561A', stitch: '#FFE0B8' }); Tf(rb, 'translate(1480 190)');
line('साँपों के', 1480, 480, 170, '#FFF4DC');
line('देवता क्यों?', 1480, 690, 190, '#FFD84A');
const ch = G(S, { filter: 'url(#fShS)' }); const cw = meas('900 52px Poppins', 'राजस्थान के लोक देवता') + 90;
feltRect(ch, 1480 - cw / 2, 780, cw, 96, 48, '#2E6A3E', { inset: 8, stitch: '#FFF1C4' }); const ct = TX(ch, 1480, 846, 'राजस्थान के लोक देवता', 52, '#FFFFFF');
const lo = G(S, { transform: 'translate(1800 990) scale(.15)' }); mythoLogo(lo);
const vg = el('radialGradient', { id: 'vgT', r: .8 }, defs); [['0', 0], ['.7', 0], ['1', .5]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, vg));
el('rect', { width: 1920, height: 1080, fill: 'url(#vgT)' }, S); el('rect', { width: 1920, height: 1080, fill: 'url(#grainN)', opacity: .3 }, S);
window.__ready = true;
})();
