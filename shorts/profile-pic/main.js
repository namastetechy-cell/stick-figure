// Channel profile picture options in the felt style. ?v=A|B|C ; 1080x1080, everything important inside the centre circle (r ~ 470).
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const v = new URLSearchParams(location.search).get('v') || 'A';
const rg = (id, stops, o = {}) => { const g = el('radialGradient', { id, cx: o.cx || .5, cy: o.cy || .5, r: o.r || .6 }, defs); stops.forEach(([of, col]) => el('stop', { offset: of, 'stop-color': col }, g)); };
rg('pBlue', [['0', '#3C5FB8'], ['.6', '#1C2A66'], ['1', '#0C1236']]); rg('pMaroon', [['0', '#9A2234'], ['.65', '#5A1020'], ['1', '#2A060E']]); rg('pYel', [['0', '#FFE14D'], ['.7', '#FFD400'], ['1', '#E0B400']]);
const ring = (p, col, st) => felt(p, 'M40 540 A500 500 0 1 1 1040 540 A500 500 0 1 1 40 540Z M76 540 A464 464 0 1 0 1004 540 A464 464 0 1 0 76 540Z', col, { inset: 6, stitch: st, sw: 4 });
if (v === 'A') {          // Krishna portrait on a golden sunburst
  el('rect', { width: 1080, height: 1080, fill: 'url(#pBlue)' }, S); el('circle', { cx: 540, cy: 470, r: 520, fill: 'url(#gWarm)', opacity: .55 }, S);
  const sb = sunburst(S, { r: 330, spin: 0 }); Tf(sb.g, 'translate(540 600)');
  const k = feltHuman(S, { skin: '#3E6CC8', dhoti: '#F2B52A', sash: '#E2602A', crown: true, crownH: 120, feather: true, garland: true, tilak: true, band: true, seed: 3 });
  tf(k.g, 540, 2340, 2.0); k.upd(.5, { mood: 'happy', aL: 4, aR: 4 }); ring(S, '#E2A93B', '#FFF1C4');
}
if (v === 'B') {          // just the peacock feather: reads at any size
  el('rect', { width: 1080, height: 1080, fill: 'url(#pMaroon)' }, S); el('circle', { cx: 540, cy: 460, r: 420, fill: 'url(#gWarm)', opacity: .5 }, S);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; felt(G(S, { transform: `translate(540 540) rotate(${a * 180 / Math.PI})` }), 'M0 -300 Q30 -380 0 -470 Q-30 -380 0 -300Z', '#C98A2E', { inset: 4, sw: 2, stitch: '#FFE09A', op: .55 }); }
  const g = G(S, { filter: 'url(#fSh)' }); peacockFeather(g, 0, 0, 1, 0); Tf(g, 'translate(570 800) rotate(14) scale(3.6)');
  const fl = G(S, { filter: 'url(#fSh)' }); flute(fl); Tf(fl, 'translate(300 800) rotate(-62) scale(2.2)'); ring(S, '#E2A93B', '#FFF1C4');
}
if (v === 'C') {          // Whysplained-yellow brand mark: a stitched "?" with the feather
  el('rect', { width: 1080, height: 1080, fill: 'url(#pYel)' }, S);
  const q = G(S, { filter: 'url(#fSh)' });
  felt(q, 'M-150 -170 Q-150 -330 0 -330 Q160 -330 160 -170 Q160 -70 60 -20 Q20 0 20 60 L20 100 L-70 100 L-70 40 Q-70 -50 10 -100 Q70 -130 70 -175 Q70 -240 0 -240 Q-60 -240 -64 -170Z', '#141218', { inset: 9, stitch: '#FFD400', sw: 4 });
  felt(q, 'M-25 150 A50 50 0 1 1 -24.9 150Z', '#141218', { inset: 7, stitch: '#FFD400', sw: 4 }); Tf(q, 'translate(500 600) scale(1.25)');
  const f = G(S, { filter: 'url(#fSh)' }); peacockFeather(f, 0, 0, 1, 0); Tf(f, 'translate(700 520) rotate(28) scale(2.6)'); ring(S, '#141218', '#FFD400');
}
if (v === 'D') {          // MythoChapters: Sudarshan chakra x antique clock, yellow-gold felt
  rg('pGold', [['0', '#FFF0B8'], ['.6', '#F4C860'], ['1', '#D99A30']]);
  el('rect', { width: 1080, height: 1080, fill: 'url(#pGold)' }, S); el('circle', { cx: 540, cy: 540, r: 540, fill: 'url(#gWarm)', opacity: .5 }, S);
  const C = G(S, { transform: 'translate(540 540)' });
  // chakra blades
  const bl = G(C, { filter: 'url(#fSh)' }); const blade = (n, R, L, ph) => fPolar(a => { const u = ((a + ph) / (Math.PI * 2) * n % 1 + 1) % 1; return R + L * u ** 2.2; }, 720);
  felt(bl, blade(16, 448, 64, Math.PI / 16), '#C98A2E', { inset: 8, stitch: '#FFE09A', sw: 3 }); felt(bl, blade(16, 446, 50, 0), '#F0B840', { inset: 8, stitch: '#FFF4D6', sw: 3 });
  // brass bezel + text band
  const bz = G(C, { filter: 'url(#fSh)' });
  felt(bz, ringD2(0, 0, 452, 424), '#B8741E', { inset: 5, stitch: '#FFE09A', sw: 3 });
  felt(bz, ringD2(0, 0, 424, 318), '#5A2A14', { inset: 7, stitch: '#E8B450', sw: 3 });
  for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; gem(bz, Math.cos(a) * 438, Math.sin(a) * 438, i % 4 ? 3.5 : 6, i % 4 ? '#F2C76A' : '#D7263D'); }
  const arcTop = el('path', { id: 'arcT', d: 'M-371 0 A371 371 0 0 1 371 0', fill: 'none' }, defs), arcBot = el('path', { id: 'arcB', d: 'M-371 0 A371 371 0 0 0 371 0', fill: 'none' }, defs);
  const curved = (id, str, dy) => { const tx = el('text', { 'font-family': 'Poppins', 'font-weight': 900, 'font-size': 76, fill: '#FBE3A0', 'letter-spacing': 10, 'text-anchor': 'middle', dy, stroke: '#2A1006', 'stroke-width': 3, 'paint-order': 'stroke' }, C);
    const tp = el('textPath', { href: '#' + id, startOffset: '50%' }, tx); tp.textContent = str; return tx; };
  curved('arcT', 'MYTHO', 27); curved('arcB', 'CHAPTERS', 27);
  for (const s of [-1, 1]) { const st = G(C, { transform: `translate(${s * 371} 0) rotate(45)` }); felt(st, 'M0 -22 L8 -8 L22 0 L8 8 L0 22 L-8 8 L-22 0 L-8 -8Z', '#E8B450', { stitch: false }); }
  // parchment dial
  const dl = G(C, { filter: 'url(#fShS)' }); felt(dl, ellD(0, 0, 318), '#F6E7C2', { inset: 12, stitch: '#B8945A', sw: 3 });
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r0 = i % 5 ? 286 : 274; el('path', { d: `M${f3(Math.cos(a) * r0)} ${f3(Math.sin(a) * r0)} L${f3(Math.cos(a) * 298)} ${f3(Math.sin(a) * 298)}`, stroke: '#7A4A1E', 'stroke-width': i % 5 ? 3 : 7, 'stroke-linecap': 'round' }, C); }
  const RN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  RN.forEach((n, i) => { const a = i / 12 * Math.PI * 2 - Math.PI / 2; const tx = TX(C, 0, 0, n, 42, '#5A2A14', 'Poppins', 700); tx.setAttribute('transform', `translate(${f3(Math.cos(a) * 232)} ${f3(Math.sin(a) * 232 + 15)})`); });
  // chakra inside the dial: spokes + rings
  felt(C, ringD2(0, 0, 186, 172), '#E2A93B', { inset: 3, stitch: false });
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; seam(C, `M${f3(Math.cos(a) * 62)} ${f3(Math.sin(a) * 62)} L${f3(Math.cos(a) * 172)} ${f3(Math.sin(a) * 172)}`, '#C98A2E', { sw: 3, op: .7 }); }
  felt(C, fPolar(a => 70 + 12 * (Math.abs(Math.sin(a * 6)) ** 2), 120), '#E8B450', { inset: 6, stitch: '#FFF1C4' });
  // hands at 10:10
  const hand = (len, w, ang, col) => { const h = G(C, { filter: 'url(#fShS)', transform: `rotate(${ang})` });
    felt(h, `M${-w / 2} 30 L${-w / 2} ${-len * .62} Q${-w * 2.2} ${-len * .74} 0 ${-len} Q${w * 2.2} ${-len * .74} ${w / 2} ${-len * .62} L${w / 2} 30Z`, col, { inset: 4, sw: 2, stitch: '#E8B450' }); feltCirc(h, 0, -len * .7, w * .7, '#F6E7C2', { stitch: false }); return h; };
  hand(170, 22, -60, '#3A1A0C'); hand(250, 16, 60, '#3A1A0C');
  feltCirc(C, 0, 0, 34, '#B8741E', { inset: 5, stitch: '#FFE09A' }); gem(C, 0, 0, 14, '#D7263D');
}
const vg = el('radialGradient', { id: 'vg2' }, defs); [['0', 0], ['.7', 0], ['1', .45]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, vg));
el('rect', { width: 1080, height: 1080, fill: 'url(#vg2)', opacity: v === 'D' ? .45 : 1 }, S); const gr = el('rect', { width: 1080, height: 1080, fill: 'url(#grainN)', opacity: .35 }, S);
window.__ready = true;
})();
