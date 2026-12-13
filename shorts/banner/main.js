// MythoChapters YouTube banner, 2560x1440, felt puppet-stage. Desktop shows y 508..931 (full width); phones show the
// centre 1546x423 (x 507..2053). Faces sit in the desktop strip, the logo and name in the phone-safe centre.
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const W = 2560, H = 1440, rg = (id, stops, o = {}) => { const g = el('radialGradient', { id, cx: o.cx || .5, cy: o.cy || .5, r: o.r || .6 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
rg('bGold', [['0', '#FFF0B8'], ['.5', '#F4C860'], ['1', '#C98A2E']], { r: .75 });
el('rect', { width: W, height: H, fill: 'url(#bGold)' }, S); el('circle', { cx: 1280, cy: 700, r: 900, fill: 'url(#gWarm)', opacity: .45 }, S);
const rays = rayFan(S, 1280, 720, { op: .16, n: 28, len: 2000, col: '#FFF4D6' }); rays(0);
const sb = sunburst(S, { r: 560, spin: 0 }); Tf(sb.g, 'translate(1280 720)'); sb.g.setAttribute('opacity', .35);
const at = (p, x, y, s = 1, r = 0) => G(p, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s} ${Math.abs(s)})` });
const PAISLEY = 'M0 0 Q70 -6 80 -80 Q84 -150 22 -160 Q-46 -160 -56 -92 Q-62 -24 0 0Z';
for (const [x, y, s, r] of [[140, 300, 1.2, 20], [2420, 300, -1.2, -20], [660, 260, .9, -10], [1900, 260, -.9, 10], [1280, 200, 1, 0]]) felt(at(S, x, y, s, r), PAISLEY, '#E8B450', { inset: 9, stitch: '#FFF1C4', op: .7 });
// curtains (TV area) + valance
for (const s of [-1, 1]) felt(S, s < 0 ? 'M-20 -20 L520 -20 Q380 260 300 520 Q150 700 -20 760Z' : 'M2580 -20 L2040 -20 Q2180 260 2260 520 Q2410 700 2580 760Z', '#8E1B2A', { inset: 16, stitch: '#F0B66A', sw: 4 });
felt(S, 'M-20 -20 L2580 -20 L2580 150 Q2240 250 1920 150 Q1600 250 1280 150 Q960 250 640 150 Q320 250 -20 150Z', '#6A1420', { inset: 12, stitch: '#F0B66A', sw: 4 });
for (let i = 0; i < 9; i++) gem(S, 160 + i * 280, 150 + (i % 2) * 50, 12, i % 2 ? '#2E9C6A' : '#D7263D');
// ---------- cast (feet hidden behind the stage at y 1170)
const FEET = 1240, SC = .72;
const pose = (r, x, q, s = SC, flip = 1) => { tf(r.g, x, FEET, s * flip, s); r.upd(.6, q); return r; };
const rav = feltRavan(S); pose(rav, 200, { mood: 'angry', aR: 40, bR: 40, aL: 20, bL: 30, look: 1 }, .68);
const han = feltHanuman(S); pose(han, 470, { mood: 'calm', aR: 150, bR: 10, aL: -20, bL: -110, look: -.6 }, .7);
const ram = feltHuman(S, { skin: '#3F7F8A', dhoti: '#F2A23A', pleat: '#F7C86A', sash: '#C2243A', crown: true, crownH: 125, gem: '#D7263D', tilak: true, band: true, seed: 21, weaponBack: bowBack });
pose(ram, 2060, { mood: 'calm', aR: -24, bR: -120, aL: 10, look: -.3 });
const kr = feltHuman(S, { skin: '#3E6CC8', dhoti: '#F2B52A', pleat: '#F7D36A', sash: '#E2602A', crown: true, crownH: 120, feather: true, garland: true, tilak: true, band: true, seed: 3, weapon: p => flute(p) });
pose(kr, 2250, { mood: 'happy', aR: 10, bR: 20, aL: -18, bL: -110, look: -.4 });
const shiva = feltShiva(S); pose(shiva, 2430, { mood: 'calm', aR: 14, bR: 4, aL: -20, bL: -120, look: -.4 });
// ---------- stage front
felt(S, `M-20 1110 L2580 1110 L2580 1460 L-20 1460Z`, '#5A1420', { inset: 0, stitch: false });
feltRect(S, -20, 1100, 2600, 44, 10, '#B8741E', { inset: 5, stitch: '#FFE09A', sw: 3 });
for (let x = 40; x < W; x += 160) felt(S, `M${x} 1170 L${x + 50} 1240 L${x} 1310 L${x - 50} 1240Z`, '#C98A2E', { inset: 5, sw: 2, stitch: '#FFE09A' });
for (let i = 0; i < 7; i++) { const l = lamp(S, { scale: .8, seed: 70 + i }); Tf(l.g, `translate(${200 + i * 360} 1400)`); l.upd(.4, 1); }
// ---------- logo + name (phone-safe centre)
const lg = G(S, { transform: 'translate(880 690) scale(.37)' }); mythoLogo(lg);
const nm = G(S, { filter: 'url(#fSh)' });
const word = (str, y, size, col) => { const w = meas(`900 ${size}px Poppins`, str); const tx = el('text', { x: 1110, y, 'font-family': 'Poppins', 'font-weight': 900, 'font-size': size, fill: col, stroke: '#3A1A0C', 'stroke-width': size * .09, 'stroke-linejoin': 'round', 'paint-order': 'stroke', 'letter-spacing': size * .03 }, nm); tx.textContent = str; return w; };
word('MYTHO', 720, 150, '#FFF4D6'); word('CHAPTERS', 860, 150, '#FFD27A');
const tg = ribbonTitle(S, 'HAR KAHANI, EK ADHYAY', { size: 40, fill: '#7A1824' }); Tf(tg, 'translate(1280 1010)');
// finish
const vg = el('radialGradient', { id: 'vgB', r: .75 }, defs); [['0', 0], ['.75', 0], ['1', .35]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, vg));
el('rect', { width: W, height: H, fill: 'url(#vgB)' }, S); el('rect', { width: W, height: H, fill: 'url(#grainN)', opacity: .3 }, S);
if (new URLSearchParams(location.search).get('guides') === '1') { el('rect', { x: 0, y: 508, width: W, height: 423, fill: 'none', stroke: '#00E5FF', 'stroke-width': 6 }, S); el('rect', { x: 507, y: 508, width: 1546, height: 423, fill: 'none', stroke: '#FF2BD6', 'stroke-width': 6 }, S); }
window.__ready = true;
})();
