// Thumbnail 9:16: "रावण की पत्नी / मंदोदरी का राज"
(async function () {
await Promise.all([['900 40px Poppins', 'मंदोदरी'], ['900 40px Poppins', 'A']].map(([f, s]) => document.fonts.load(f, s)));
const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, g)); };
const rg = (id, stops) => { const g = el('radialGradient', { id, r: .5 }, defs); stops.forEach(([o, c_, a = 1]) => el('stop', { offset: o, 'stop-color': c_, 'stop-opacity': a }, g)); };
lg('tSky', [['0', '#12082E'], ['.4', '#3E1A5E'], ['.7', '#9A3A6A'], ['1', '#F08A5A']]);
rg('tAura', [['0', '#FFF2C8', 1], ['.45', '#FFC870', .55], ['1', '#FF9A60', 0]]);
el('rect', { width: 1080, height: 1920, fill: 'url(#tSky)' }, S);
const R = rayFan(S, 640, 1150, { op: .14, n: 24, len: 1600, col: '#FFE3C0' }); R(0);
// stars + moon
const r = rng(4); for (let i = 0; i < 46; i++) { const x = r() * 1080, y = 680 + r() * 520, s = 2 + r() * 4; el('circle', { cx: x, cy: y, r: s, fill: '#FFF4D0', opacity: .5 + r() * .5 }, S); }
el('circle', { cx: 900, cy: 820, r: 200, fill: 'url(#gWhite)', opacity: .5 }, S); felt(S, ellD(900, 820, 80), '#FFF1C8', { inset: 8, stitch: '#FFFFFF' });
// Lanka palace silhouette
const pal = G(S, { opacity: .9 });
for (const [x, w, h] of [[300, 130, 300], [540, 220, 440], [780, 130, 300]]) felt(pal, `M${x - w / 2} 1300 Q${x - w / 2} ${1300 - h * .6} ${x} ${1300 - h} Q${x + w / 2} ${1300 - h * .6} ${x + w / 2} 1300Z`, '#D99A3A', { inset: 8, stitch: '#FFE09A' });
feltRect(pal, 180, 1250, 720, 300, 10, '#C9862E', { inset: 10, stitch: '#FFE09A' });
for (let i = 0; i < 5; i++) { const x = 250 + i * 145; felt(pal, `M${x - 26} 1420 L${x - 26} 1340 Q${x} 1300 ${x + 26} 1340 L${x + 26} 1420Z`, '#FFE79A', { stitch: false }); }
felt(S, 'M-20 1560 Q540 1480 1100 1560 L1100 1940 L-20 1940Z', '#2A1430', { inset: 0, stitch: '#5A2A4A' });
// Ravan: big, dark, looming behind
const rv = feltRavan(S, {}); tf(rv.g, 250, 2250, 1.25); rv.upd(.4, { mood: 'angry', look: 1, aR: 14, bR: 24 });
const shadow = el('rect', { width: 1080, height: 1920, fill: '#1A0A2A', opacity: .0 }, S);
rv.g.setAttribute('opacity', .92); rv.g.setAttribute('style', 'filter:brightness(.55) saturate(.8) drop-shadow(0 10px 20px rgba(0,0,0,.5))');
// Mandodari, large, glowing, cute
el('circle', { cx: 690, cy: 1180, r: 520, fill: 'url(#tAura)' }, S);
const md = feltHuman(S, MANDO); tf(md.g, 690, 2330, 1.42); md.upd(.6, { mood: 'calm', look: -.7, tilt: -5, aL: 6, bL: 14, aR: 12, bR: 20 });
// sparkles
const sp = (x, y, s) => felt(G(S, { transform: `translate(${x} ${y}) scale(${s})` }), 'M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22Z', '#FFF4C0', { stitch: false, inset: 2 });
[[470, 900, 1.6], [960, 1060, 1.2], [880, 1500, 1.4], [430, 1350, 1], [1000, 1700, 1.1], [560, 760, 1]].forEach(a => sp(...a));
// the secret: crowned frog + question mark
const fr = feltFrog(S, { crown: true }); tf(fr.g, 900, 1850, .95); fr.upd(.5, { happy: true, look: -1 });
const q = el('text', { x: 980, y: 1560, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': 260, fill: '#FFD84A', stroke: '#3A0A2A', 'stroke-width': 18, 'paint-order': 'stroke', transform: 'rotate(12 980 1460)', filter: 'url(#fSh)' }, S); q.textContent = '?';
// caption
const fit = (str, size, maxW) => Math.min(size, size * maxW / meas(`900 ${size}px Poppins`, str));
const line = (str, y, size, fill) => { const sz = fit(str, size, 980); const t = el('text', { x: 540, y, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 900, 'font-size': sz, fill, stroke: '#2A0A1A', 'stroke-width': sz * .12, 'stroke-linejoin': 'round', 'paint-order': 'stroke', filter: 'url(#fSh)' }, S); t.textContent = str; return t; };
line('रावण की पत्नी', 250, 140, '#FFF4DC');
const rb = ribbonTitle(S, 'मंदोदरी', { size: 170, fill: '#B0185A', color: '#FFD84A', stitch: '#FFE7A8' }); Tf(rb, 'translate(540 430)');
line('का राज़', 680, 170, '#FFD84A');
// brand
const lo = G(S, { transform: 'translate(120 1800) scale(.19)' }); mythoLogo(lo);
// finish
const vg = el('radialGradient', { id: 'vgT', r: .8 }, defs); [['0', 0], ['.7', 0], ['1', .5]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, vg));
el('rect', { width: 1080, height: 1920, fill: 'url(#vgT)' }, S); el('rect', { width: 1080, height: 1920, fill: 'url(#grainN)', opacity: .3 }, S);
window.__ready = true;
})();
