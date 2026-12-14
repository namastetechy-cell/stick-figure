// Thumbnail 9:16: "सीता धरती में क्यों समाई?"
(async function () {
await Promise.all([['900 40px Poppins', 'सीता'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, g)); };
const rg = (id, stops) => { const g = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([o, c_, a = 1]) => el('stop', { offset: o, 'stop-color': c_, 'stop-opacity': a }, g)); };
lg('tSky', [['0', '#1E0A26'], ['.38', '#6A1A2E'], ['.66', '#C8502A'], ['1', '#F2A04A']]);
rg('tGlow', [['0', '#FFF6C8'], ['.4', '#FFC24A', .8], ['1', '#E8701A', 0]]);
rg('tAura', [['0', '#FFF2C8', 1], ['.45', '#FFD070', .5], ['1', '#FF9A60', 0]]);
el('rect', { width: 1080, height: 1920, fill: 'url(#tSky)' }, S);
const R = rayFan(S, 560, 1700, { op: .22, n: 26, len: 1900, col: '#FFE6B0' }); R(0);
// distant hills + ground
felt(S, 'M-20 1440 Q260 1330 520 1400 Q780 1320 1100 1410 L1100 1940 L-20 1940Z', '#4A1A2A', { inset: 0, stitch: '#7A3A4A' });
felt(S, 'M-20 1560 Q540 1500 1100 1560 L1100 1940 L-20 1940Z', '#6A3A22', { inset: 0, stitch: '#A8743E' });
// the crack, wide open and glowing
el('ellipse', { cx: 600, cy: 1790, rx: 640, ry: 320, fill: 'url(#tGlow)' }, S);
const P = [[-470, 0], [-360, -24], [-260, 14], [-150, -34], [-50, 18], [50, -26], [160, 20], [270, -18], [370, 14], [470, 0]];
const crack = 'M' + P.map(([x, y]) => `${600 + x * 1.1} ${1800 + y * 2.4 - 80}`).join(' L') + ' L' + P.slice().reverse().map(([x, y]) => `${600 + x * 1.1} ${1800 - y * 2.4 + 80}`).join(' L') + 'Z';
el('path', { d: crack, fill: '#FFE6A0', stroke: '#2A0A06', 'stroke-width': 10 }, S);
el('path', { d: crack, fill: 'url(#tGlow)', transform: 'translate(600 1800) scale(.8 .55) translate(-600 -1800)' }, S);
// Ram, reaching out in grief
const ram = feltHuman(S, RAM); tf(ram.g, 130, 1880, .7); ram.upd(.4, { mood: 'sad', look: 1, aR: 55, bR: 25, aL: 10, tilt: 8 });
// Sita, large, calm, sinking into the light
el('circle', { cx: 660, cy: 1150, r: 470, fill: 'url(#tAura)' }, S);
const sita = feltHuman(S, SITA); tf(sita.g, 660, 1960, 1.08); sita.upd(.6, { mood: 'calm', look: 0, aR: 0, bR: -150, aL: 6, bL: 10, tilt: -3 });
el('path', { d: crack, fill: 'url(#tGlow)', opacity: .75, transform: 'translate(600 1800) scale(.75 .7) translate(-600 -1800)' }, S);   // light washing over her feet
// sparkles + rising petals
const sp = (x, y, s) => felt(G(S, { transform: `translate(${x} ${y}) scale(${s})` }), 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', '#FFF4C0', { stitch: false, inset: 2 });
[[330, 980, 1.5], [900, 1010, 1.3], [960, 1400, 1.1], [300, 1320, 1], [780, 820, 1.1], [1000, 1700, 1.2]].forEach(a => sp(...a));
for (const [x, y, s, r] of [[190, 1760, .5, -30], [1000, 1640, .55, 25], [900, 1850, .45, 10]]) { const g = G(S, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s})` }); itemShape(g, 'lotus'); }
// caption
const fit = (str, size, maxW) => Math.min(size, size * maxW / meas(`900 ${size}px Poppins`, str));
const line = (str, y, size, fill) => { const sz = fit(str, size, 980); const t = el('text', { x: 540, y, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': sz, fill, stroke: '#2A0A10', 'stroke-width': sz * .12, 'stroke-linejoin': 'round', 'paint-order': 'stroke', filter: 'url(#fSh)' }, S); t.textContent = str; return t; };
const rb = ribbonTitle(S, 'सीता', { size: 190, fill: '#C2561A', color: '#FFF4DC', stitch: '#FFE0B8' }); Tf(rb, 'translate(540 240)');
line('धरती में', 520, 150, '#FFF4DC');
line('क्यों समाई?', 700, 170, '#FFD84A');
// brand
const lo = G(S, { transform: 'translate(960 1800) scale(.19)' }); mythoLogo(lo);
// finish
const vg = el('radialGradient', { id: 'vgT', r: .8 }, defs); [['0', 0], ['.7', 0], ['1', .5]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, vg));
el('rect', { width: 1080, height: 1920, fill: 'url(#vgT)' }, S); el('rect', { width: 1080, height: 1920, fill: 'url(#grainN)', opacity: .3 }, S);
window.__ready = true;
})();
