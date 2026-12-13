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
  mythoLogo(G(S, { transform: 'translate(540 540)' }));
}
const vg = el('radialGradient', { id: 'vg2' }, defs); [['0', 0], ['.7', 0], ['1', .45]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, vg));
el('rect', { width: 1080, height: 1080, fill: 'url(#vg2)', opacity: v === 'D' ? .45 : 1 }, S); const gr = el('rect', { width: 1080, height: 1080, fill: 'url(#grainN)', opacity: .35 }, S);
window.__ready = true;
})();
