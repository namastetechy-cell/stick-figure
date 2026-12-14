// character sheets: cast.html?sheet=1..4 ; node _lib/still.mjs "markandeya-felt/cast.html?sheet=1" out.png 1080 1920
(async function () { await document.fonts.load('900 40px Poppins', 'शिव');
const sheet = +(new URLSearchParams(location.search).get('sheet') || 1);
const lg = el('linearGradient', { id: 'shBg', x1: 0, y1: 0, x2: 0, y2: 1 }, defs); [['0', '#F6E6C4'], ['1', '#E8C894']].forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, lg));
el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#shBg)' }, S);
const label = (x, y, str, sub) => { const r = ribbonTitle(S, str, { size: 44, fill: '#5A1420', sub }); Tf(r, `translate(${x} ${y})`); };
const put = (o, x, y, s, q, flip = 1) => { const r = feltFig(S, o); tf(r.g, x, y, s * flip, s); r.upd(1.3, q); return r; };
if (sheet === 1) { // Shiva: calm and Kalantaka
  const t = ribbonTitle(S, 'महादेव शिव', { size: 70, sub: 'शांत रूप  ·  कालांतक रूप' }); Tf(t, 'translate(540 110)');
  put(SHIVA, 250, 1720, .7, { mood: 'calm', glow: .9, aL: 20, bL: 115, aR: 14, bR: 20 });
  put(SHIVA, 800, 1720, .7, { mood: 'fury', fury: 1, third: 1, aL: 20, bL: 40, aR: 165, bR: -25 });
  label(250, 1820, 'शांत', null); label(800, 1820, 'कालांतक', null); }
if (sheet === 2) { // Yamraj + buffalo
  const t = ribbonTitle(S, 'यमराज', { size: 70, sub: 'मृत्यु के देवता' }); Tf(t, 'translate(540 110)');
  put(YAMA, 470, 1730, .86, { mood: 'stern', aR: 40, bR: 40, aL: 20, bL: 30 });
  const b = feltBuffalo(S); tf(b.g, 540, 1720, 1.05); b.upd(0, 0); label(540, 1860, 'यमराज और उनका भैंसा', null); }
if (sheet === 3) { // Markandeya child + young, parents
  const t = ribbonTitle(S, 'ऋषि मार्कंडेय और माता-पिता', { size: 52 }); Tf(t, 'translate(540 100)');
  put(MRIKANDU, 270, 900, .62, { mood: 'worry', aR: 20, bR: 50 }); label(270, 960, 'ऋषि मृकंडु');
  put(MARUDVATI, 800, 900, .62, { mood: 'worry', aL: 6, bL: 10, aR: 0, bR: -150 }); label(800, 960, 'माता मरुद्वती');
  put(MARK_CHILD, 260, 1800, .62, { mood: 'happy', aL: 20, aR: 20 }); label(260, 1860, 'बाल मार्कंडेय');
  put(MARK_YOUNG, 780, 1800, .66, { mood: 'calm', aR: 0, bR: -150, aL: 6 }); label(780, 1860, 'ऋषि मार्कंडेय', '16 वर्ष'); }
if (sheet === 4) { // faces side by side, close
  const t = ribbonTitle(S, 'अलग-अलग चेहरे', { size: 60 }); Tf(t, 'translate(540 100)');
  [[SHIVA, 'शिव'], [YAMA, 'यमराज'], [MARK_YOUNG, 'मार्कंडेय'], [MARK_CHILD, 'बाल मार्कंडेय'], [MRIKANDU, 'मृकंडु'], [MARUDVATI, 'मरुद्वती']].forEach(([o, n], i) => {
    const x = 270 + (i % 2) * 540, y = 560 + Math.floor(i / 2) * 560, box = G(S); el('rect', { x: x - 250, y: y - 330, width: 500, height: 520, rx: 30, fill: '#FFF4DC', stroke: '#C9A46A', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, box);
    const clip = el('clipPath', { id: 'fc' + i }, defs); el('rect', { x: x - 250, y: y - 330, width: 500, height: 520, rx: 30 }, clip); const cg = G(S, { 'clip-path': `url(#fc${i})` });
    const r = feltFig(cg, o); const B = BUILD[o.build]; const sc = 1.35 / (o.headScale || 1), hy = y - (o === SHIVA ? 10 : 80); tf(r.g, x, hy - B.hy * sc, sc); r.upd(1.3, { mood: o === YAMA ? 'stern' : o === MARUDVATI ? 'worry' : 'calm' });
    label(x, y + 160, n); }); }
const p4 = ribbonTitle(S, 'MYTHOCHAPTERS', { size: 26, fill: '#3A2A1A' }); Tf(p4, 'translate(540 1880)'); vis(p4, sheet === 4);
window.renderAt = () => {}; window.DEMO = { width: 1080, height: 1920, fps: 30, duration: 1 }; window.__ready = true; })();
