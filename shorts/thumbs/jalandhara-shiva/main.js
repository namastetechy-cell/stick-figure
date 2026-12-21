// Thumbnail 9:16: "The Demon SHIVA Couldn't Defeat" (Jalandhara). English text, no vignette.
(async function () {
await Promise.all([['900 40px Poppins', 'A'], ['700 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, g)); };
const rg = (id, stops) => { const g = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([o, c_, a = 1]) => el('stop', { offset: o, 'stop-color': c_, 'stop-opacity': a }, g)); };
lg('tSky', [['0', '#12081E'], ['.5', '#4A1430'], ['.85', '#A8301E'], ['1', '#3A1418']]);
rg('tFire', [['0', '#FFE6A0', .95], ['.45', '#F2702A', .65], ['1', '#8A1A0A', 0]]);
rg('tBlue', [['0', '#BFE0FF', .7], ['.6', '#6A7AE0', .3], ['1', '#3A2A8A', 0]]);
rg('tShield', [['0', '#FFF4C0', 0], ['.72', '#FFD678', .15], ['.94', '#FFE9A0', .6], ['1', '#FFD678', 0]]);
rg('tFlash', [['0', '#FFFFFF', 1], ['.3', '#FFF0B0', .8], ['1', '#FFB04A', 0]]);
el('rect', { width: 1080, height: 1920, fill: 'url(#tSky)' }, S);
const R = rayFan(S, 540, 1180, { op: .22, n: 26, len: 1600, col: '#FFC890' }); R(0);
felt(S, 'M-100 1150 L120 820 L300 1000 L520 700 L760 1010 L960 840 L1200 1150Z', '#2A1428', { inset: 0, stitch: '#4A2A3A' });
felt(S, 'M-100 1640 Q540 1590 1200 1640 L1200 2000 L-100 2000Z', '#2A1A22', { inset: 0, stitch: '#4A3040' });
// Shiva (left) in fury with fire aura, trishul raised
el('circle', { cx: 300, cy: 1150, r: 470, fill: 'url(#tFire)' }, S);
const sh = setuFig(S, SHIVA); tf(sh.g, 270, 1700, .72); sh.upd(1.2, { mood: 'fury', fury: 1, third: 1, look: 1, aR: 140, bR: 30, aL: 30, bL: 60 });
// Jalandhara (right) inside the golden shield of Vrinda's vow
el('circle', { cx: 790, cy: 1260, r: 420, fill: 'url(#tBlue)' }, S);
const jal = setuFig(S, JALANDHAR); tf(jal.g, 820, 1710, -.74, .74); jal.upd(1.2, { mood: 'happy', look: 1, aR: 40, bR: 40, aL: 14, bL: 20 });
el('circle', { cx: 820, cy: 1270, r: 390, fill: 'url(#tShield)' }, S);
el('circle', { cx: 820, cy: 1270, r: 376, fill: 'none', stroke: '#FFE9A0', 'stroke-width': 7, 'stroke-dasharray': '22 14', opacity: .85 }, S);
// impact flash where the trishul hits the shield
el('circle', { cx: 470, cy: 1060, r: 150, fill: 'url(#tFlash)' }, S);
const sp = (x, y, s) => felt(G(S, { transform: `translate(${x} ${y}) scale(${s})` }), 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', '#FFF4C0', { stitch: false, inset: 2 });
[[440, 980, 1.3], [500, 1120, 1], [420, 1150, .8], [520, 990, .8]].forEach(a => sp(...a));
// text
const fit = (str, size, maxW) => Math.min(size, size * maxW / meas(`900 ${size}px Poppins`, str));
const line = (str, y, size, fill) => { const sz = fit(str, size, 980); const t = el('text', { x: 540, y, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': sz, fill, stroke: '#14060E', 'stroke-width': sz * .13, 'stroke-linejoin': 'round', 'paint-order': 'stroke', filter: 'url(#fSh)' }, S); t.textContent = str; return t; };
const rb = ribbonTitle(S, 'JALANDHARA', { size: 104, fill: '#5A1420', stitch: '#FFE0B8' }); Tf(rb, 'translate(540 190)');
line('THE DEMON', 420, 120, '#FFF4DC');
line('SHIVA', 600, 190, '#FFD84A');
line("COULDN'T DEFEAT", 740, 118, '#FFF4DC');
const ch = G(S, { filter: 'url(#fShS)' }); const cs = "Born from Shiva's anger"; const cw = meas('700 50px Poppins', cs) + 90;
feltRect(ch, 540 - cw / 2, 1760, cw, 92, 46, '#1E3A7A', { inset: 8, stitch: '#FFF1C4' }); TX(ch, 540, 1822, cs, 50, '#FFFFFF');
const lo = G(S, { transform: 'translate(985 1855) scale(.13)' }); mythoLogo(lo);
el('rect', { width: 1080, height: 1920, fill: 'url(#grainN)', opacity: .3 }, S);
window.__ready = true;
})();
