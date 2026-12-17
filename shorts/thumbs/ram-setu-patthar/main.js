// Thumbnail 16:9: "समुद्र में पत्थर कैसे तैरे?"
(async function () {
await Promise.all([['900 40px Poppins', 'समुद्र'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, g)); };
const rg = (id, stops) => { const g = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([o, c_, a = 1]) => el('stop', { offset: o, 'stop-color': c_, 'stop-opacity': a }, g)); };
lg('tSky', [['0', '#1E0E3A'], ['.45', '#6A1E4A'], ['.75', '#D0502A'], ['1', '#F6A040']]);
rg('tGold', [['0', '#FFF6D0', 1], ['.4', '#FFD678', .75], ['1', '#FFB04A', 0]]);
el('rect', { width: 1920, height: 1080, fill: 'url(#tSky)' }, S);
const R = rayFan(S, 560, 520, { op: .28, n: 28, len: 1800, col: '#FFE0A8' }); R(0);
el('circle', { cx: 560, cy: 560, r: 600, fill: 'url(#tGold)' }, S);
const W = waves(S, 2200, -100, { h: 500 }); Tf(W.g, 'translate(0 720)'); W.upd(1.2);
// Nal and Neel standing on floating stones, reaching to the big glowing "राम" stone between them
const nal = setuFig(S, NAL); tf(nal.g, 210, 830, .56); nal.upd(1.3, { mood: 'happy', look: 1, aR: 70, bR: 10, aL: 20, bL: 40 });
const neel = setuFig(S, NEEL); tf(neel.g, 1040, 840, -.54, .54); neel.upd(1.3, { mood: 'happy', look: 1, aR: 70, bR: 10, aL: 14, bL: 20 }); vis(neel.arms.R.item, false); vis(neel.arms.L.item, false);
[[210, 850, 120, 31], [1040, 860, 115, 32]].forEach(([x, y, w, k]) => { const g = shila(S, { w, seed: k, text: false }); Tf(g, `translate(${x} ${y})`); });
el('circle', { cx: 625, cy: 700, r: 340, fill: 'url(#tGold)' }, S);
const big = shila(S, { w: 250, seed: 77 }); Tf(big, 'translate(625 735) rotate(-4)');
const fw = waves(S, 2200, -100, { h: 400, cols: ['#4A9ACC'] }); Tf(fw.g, 'translate(0 900)'); fw.upd(2.4);
const sp = (x, y, s) => felt(G(S, { transform: `translate(${x} ${y}) scale(${s})` }), 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', '#FFF4C0', { stitch: false, inset: 2 });
[[440, 430, 1.6], [830, 450, 1.3], [625, 360, 1.1], [400, 620, 1], [870, 640, 1.1]].forEach(a => sp(...a));
// text block (right)
const fit = (str, size, maxW) => Math.min(size, size * maxW / meas(`900 ${size}px Poppins`, str));
const line = (str, x, y, size, fill) => { const sz = fit(str, size, 800); const t = el('text', { x, y, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': sz, fill, stroke: '#1A0A14', 'stroke-width': sz * .13, 'stroke-linejoin': 'round', 'paint-order': 'stroke', filter: 'url(#fSh)' }, S); t.textContent = str; return t; };
const rb = ribbonTitle(S, 'राम सेतु', { size: 120, fill: '#C2561A', stitch: '#FFE0B8' }); Tf(rb, 'translate(1490 180)');
line('समुद्र में पत्थर', 1490, 450, 150, '#FFF4DC');
line('कैसे तैरे?', 1490, 670, 200, '#FFD84A');
const ch = G(S, { filter: 'url(#fShS)' }); const cw = meas('900 52px Poppins', 'नल और नील का रहस्य') + 90;
feltRect(ch, 1490 - cw / 2, 770, cw, 96, 48, '#1E5C8A', { inset: 8, stitch: '#FFF1C4' }); TX(ch, 1490, 836, 'नल और नील का रहस्य', 52, '#FFFFFF');
const lo = G(S, { transform: 'translate(1800 990) scale(.15)' }); mythoLogo(lo);
const vg = el('radialGradient', { id: 'vgT', r: .8 }, defs); [['0', 0], ['.7', 0], ['1', .5]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, vg));
el('rect', { width: 1920, height: 1080, fill: 'url(#vgT)' }, S); el('rect', { width: 1920, height: 1080, fill: 'url(#grainN)', opacity: .3 }, S);
window.__ready = true;
})();
