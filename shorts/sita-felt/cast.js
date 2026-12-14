// cast line-up for checking designs: node _lib/still.mjs sita-felt/cast.html out.png 1080 1920
(async function () { await document.fonts.load('900 40px Poppins', 'सीता');
el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#F2D9A8' }, S);
const R = [[SITA, 200, 900, .72, { mood: 'calm', aL: -18, bL: -100, aR: -18, bR: -100 }], [RAM, 540, 900, .66, {}], [BHUDEVI, 880, 900, .68, { aR: 30, bR: 40 }],
  [VALMIKI, 180, 1850, .66, { aR: 20, bR: 20 }], [LAV, 420, 1850, .42, {}], [KUSH, 560, 1850, .42, {}], [JANAK, 860, 1850, .62, {}]];
R.forEach(([o, x, y, s, q]) => { const r = feltHuman(S, o); tf(r.g, x, y, s); r.upd(1, { mood: 'calm', ...q }); });
const th = feltThrone(S); tf(th, 700, 1300, .5); const pl = plough(S); tf(pl, 300, 1300, .6); const bb = babyBundle(S); tf(bb, 500, 1300, .8);
const pr = prajaRow(S, 8, 1920, .7, 3);
const ri = ribbonTitle(S, 'माता सीता', { sub: 'धरती की बेटी' }); Tf(ri, 'translate(540 110)');
window.renderAt = () => {}; window.DEMO = { width: 1080, height: 1920, fps: 30, duration: 1 }; window.__ready = true; })();
