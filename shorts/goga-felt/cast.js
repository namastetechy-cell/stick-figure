// Gogaji character sheets: cast.html?sheet=1..4 ; node _lib/still.mjs "goga-felt/cast.html?sheet=1" out.png 1080 1920
(async function () { await document.fonts.load('900 40px Poppins', 'गोगाजी');
const sheet = +(new URLSearchParams(location.search).get('sheet') || 1);
const lg = (id, stops) => { const e = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, e)); };
lg('shBg', [['0', '#F6E6C4'], ['1', '#E8C894']]); lg('desert', [['0', '#F6C46A'], ['.6', '#FBE2A8'], ['1', '#FFF2D0']]);
el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: sheet === 3 ? 'url(#desert)' : 'url(#shBg)' }, S);
const label = (x, y, str, sub) => { const r = ribbonTitle(S, str, { size: 44, fill: '#5A1420', sub }); Tf(r, `translate(${x} ${y})`); };
const put = (o, x, y, s, q, flip = 1) => { const r = goFig(S, o); tf(r.g, x, y, s * flip, s); r.upd(1.3, q); return r; };
const JOIN = { aL: -4, bL: -115, aR: -4, bR: -115 };
if (sheet === 1) { // Gogaji: on the blue horse, and standing
  const t = ribbonTitle(S, 'गोगाजी', { size: 80, sub: 'जाहर वीर · नागों के रक्षक' }); Tf(t, 'translate(540 110)');
  const rd = rider(S, GOGA); rd.place(520, 840, .95); rd.upd(1.3, 0, { mood: 'calm', aR: 14, bR: 20, aL: 30, bL: 60, look: 1 });
  label(760, 940, 'नीले घोड़े पर');
  put(GOGA, 330, 1780, .62, { mood: 'calm', aR: 14, bR: 20, aL: 20, bL: 40 }); label(330, 1850, 'वीर गोगाजी');
  const n = naag(S); tf(n.g, 820, 1780, 1.1); n.upd(1); label(820, 1850, 'नाग'); }
if (sheet === 2) { // family + guru
  const t = ribbonTitle(S, 'परिवार और गुरु', { size: 64, sub: 'दादरेवा · चौहान वंश' }); Tf(t, 'translate(540 110)');
  put(JEWAR, 280, 1000, .6, { mood: 'calm', aR: 14, bR: 10, aL: 10 }); label(280, 1060, 'राजा जेवर सिंह');
  put(BACHHAL, 800, 1000, .6, { mood: 'happy', ...JOIN }); label(800, 1060, 'माता बाछल');
  const d = dhuni(S); Tf(d.g, 'translate(780 1790) scale(.9)'); d.upd(1);
  put(GORAKH, 420, 1790, .66, { mood: 'calm', glow: .6, aL: 22, bL: 112, aR: 10, bR: 10 }); label(540, 1840, 'गुरु गोरखनाथ'); }
if (sheet === 3) { // folk life: village, thaan, devotees, Gogamedi
  const t = ribbonTitle(S, 'लोक जीवन', { size: 70, sub: 'राजस्थान' }); Tf(t, 'translate(540 110)');
  const gm = gogamedi(S); Tf(gm, 'translate(540 760) scale(.8)'); label(540, 820, 'गोगामेड़ी धाम');
  for (const [x, c_] of [[120, '#F2702A'], [960, '#D7263D']]) { const n = nishan(S, c_, 520); Tf(n.g, `translate(${x} 800)`); n.upd(1); }
  felt(S, 'M-20 1000 Q300 940 540 990 Q800 940 1100 1000 L1100 1940 L-20 1940Z', '#E8B860', { inset: 0, stitch: '#F6D490' });
  put(FARMER, 140, 1440, .5, { mood: 'calm', aL: 20, aR: 30, bR: 60 }); put(VILLAGER_W, 330, 1440, .5, { mood: 'happy', ...JOIN });
  const th = thaan(S); Tf(th.g, 'translate(700 1440) scale(.62)'); const r_ = rakhi(S); Tf(r_, 'translate(930 1260) scale(.6)');
  label(240, 1520, 'गाँव के लोग'); label(760, 1520, 'थान और राखी');
  put(DEVOTEE_H, 390, 1790, .5, { mood: 'happy', ...JOIN }); put(DEVOTEE_M, 630, 1790, .5, { mood: 'happy', ...JOIN });
  const cw = feltCow(S); tf(cw.g, 900, 1700, .7); label(510, 1850, 'जाहर वीर · जाहर पीर'); }
if (sheet === 4) { // faces
  const t = ribbonTitle(S, 'अलग-अलग चेहरे', { size: 60 }); Tf(t, 'translate(540 100)');
  [[GOGA, 'गोगाजी'], [GORAKH, 'गुरु गोरखनाथ'], [JEWAR, 'राजा जेवर सिंह'], [BACHHAL, 'माता बाछल'], [DEVOTEE_H, 'भक्त'], [DEVOTEE_M, 'भक्त (पीर)']].forEach(([o, n], i) => {
    const x = 270 + (i % 2) * 540, y = 560 + Math.floor(i / 2) * 560; el('rect', { x: x - 250, y: y - 330, width: 500, height: 520, rx: 30, fill: '#FFF4DC', stroke: '#C9A46A', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, S);
    const clip = el('clipPath', { id: 'fc' + i }, defs); el('rect', { x: x - 250, y: y - 330, width: 500, height: 520, rx: 30 }, clip); const cg = G(S, { 'clip-path': `url(#fc${i})` });
    const r = goFig(cg, o); const B = BUILD[o.build]; const sc = 1.3, hy = y - 40; tf(r.g, x, hy - B.hy * sc, sc); r.upd(1.3, { mood: 'calm' }); label(x, y + 160, n); }); }
const p4 = ribbonTitle(S, 'MYTHOCHAPTERS', { size: 26, fill: '#3A2A1A' }); Tf(p4, 'translate(540 1905)');
window.renderAt = () => {}; window.DEMO = { width: 1080, height: 1920, fps: 30, duration: 1 }; window.__ready = true; })();
