// quick cast check (16:9): cast.html
(async function () { await document.fonts.load('900 40px Poppins', 'A');
el('rect', { width: 1920, height: 1080, fill: '#F2E2C0' }, S);
const L = [[VIB, 'Vibhishan', .5], [VIB_K, 'King', .5], [RAM_V, 'Ram', .5], [BRAHMA, 'Brahma', .5], [SARAMA, 'Sarama', .5], [SITA_V, 'Sita', .5], [MAYA_SITA, 'Maya Sita', .5], [INDRAJIT, 'Indrajit', .5]];
L.forEach(([o, n, s], i) => { const f = setuFig(S, o); tf(f.g, 130 + i * 235, 960, s); f.upd(1.3, { mood: 'calm', aL: 14, bL: 20, aR: 20, bR: 30 }); const r = ribbonTitle(S, n, { size: 30 }); Tf(r, `translate(${130 + i * 235} 1020)`); });
Tf(lotus(S), 'translate(1840 500) scale(.6)'); Tf(ashokTree(S), 'translate(1800 1000) scale(.5)'); Tf(crownP(S), 'translate(1840 200)');
window.renderAt = () => {}; window.DEMO = { width: 1920, height: 1080, fps: 30, duration: 1 }; window.__ready = true; })();
