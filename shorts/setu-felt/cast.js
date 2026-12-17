// Nal-Neel / Ram Setu character sheets: cast.html?sheet=1..6 ; node _lib/still.mjs "setu-felt/cast.html?sheet=1" out.png 1080 1920
(async function () { await document.fonts.load('900 40px Poppins', 'राम सेतु');
const sheet = +(new URLSearchParams(location.search).get('sheet') || 1);
const lg = (id, stops) => { const e = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c_]) => el('stop', { offset: o, 'stop-color': c_ }, e)); };
lg('shBg', [['0', '#F6E6C4'], ['1', '#E8C894']]); lg('seaSky', [['0', '#F6C46A'], ['.55', '#FBE2A8'], ['1', '#BFE6F0']]);
el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: sheet === 1 || sheet === 5 ? 'url(#seaSky)' : 'url(#shBg)' }, S);
const label = (x, y, str, sub) => { const r = ribbonTitle(S, str, { size: 44, fill: '#5A1420', sub }); Tf(r, `translate(${x} ${y})`); };
const put = (o, x, y, s, q, flip = 1, par = S) => { const r = setuFig(par, o); tf(r.g, x, y, s * flip, s); r.upd(1.3, q); return r; };
const JOIN = { aL: -4, bL: -115, aR: -4, bR: -115 }, BLESS = { aL: 22, bL: 112, aR: 14, bR: 20 };
if (sheet === 1) { // Shri Ram + Samudra Dev
  const t = ribbonTitle(S, 'श्रीराम और समुद्र देव', { size: 62, sub: 'युद्ध कांड · वाल्मीकि रामायण' }); Tf(t, 'translate(540 110)');
  const sm = put(SAMUDRA, 820, 1560, .74, { mood: 'calm', aL: 30, bL: 60, aR: -4, bR: -115, look: -1 });
  const w = waves(S, 900, 300, { h: 600 }); Tf(w.g, 'translate(0 1330)'); w.upd(1.3);
  felt(S, 'M-20 1460 Q300 1420 470 1470 Q560 1560 600 1940 L-20 1940Z', '#E8C88A', { inset: 0, stitch: '#F6E0B0' });
  put(RAMA, 250, 1640, .8, { mood: 'angry', aR: 40, bR: 30, aL: 10, bL: 10, look: 1 });
  label(250, 1720, 'श्रीराम', 'धनुष उठाते हुए'); label(820, 1720, 'समुद्र देव', 'जल से प्रकट'); }
if (sheet === 2) { // Nal and Neel
  const t = ribbonTitle(S, 'नल और नील', { size: 76, sub: 'वानर सेना के दो भाई' }); Tf(t, 'translate(540 110)');
  put(NAL, 290, 1250, .78, { mood: 'happy', aL: 20, bL: 40, aR: 20, bR: 30, look: 1 }); label(290, 1320, 'नल', 'विश्वकर्मा के पुत्र · शिल्पी');
  put(NEEL, 790, 1250, .74, { mood: 'calm', aL: 14, bL: 20, aR: 14, bR: 20, look: -1 }); label(790, 1320, 'नील', 'अग्निदेव के पुत्र · सेनापति');
  const s1 = shila(S, { w: 130 }); Tf(s1, 'translate(300 1650)'); const s2 = shila(S, { w: 110, seed: 9 }); Tf(s2, 'translate(780 1680)');
  const w = waves(S, 1300, -100, { cols: ['#2E7AAE', '#4A9ACC'] }); Tf(w.g, 'translate(0 1700)'); w.upd(2); label(540, 1850, 'तैरती शिलाएँ', 'राम नाम'); }
if (sheet === 3) { // the fathers
  const t = ribbonTitle(S, 'नल-नील के पिता', { size: 66, sub: 'वाल्मीकि रामायण के अनुसार' }); Tf(t, 'translate(540 110)');
  put(VISHWAKARMA, 300, 1380, .78, { mood: 'happy', aL: 20, bL: 40, aR: 20, bR: 30, look: 1 }); label(300, 1450, 'विश्वकर्मा', 'देवशिल्पी');
  put(AGNI, 770, 1380, .72, { mood: 'calm', aL: 10, bL: 10, aR: 20, bR: 50, look: -1 }); label(790, 1450, 'अग्निदेव', 'अग्नि के देवता'); }
if (sheet === 4) { // the three tellings
  const t = ribbonTitle(S, 'तीन कहानियाँ', { size: 70, sub: 'वाल्मीकि · तुलसीदास · लोक कथा' }); Tf(t, 'translate(540 110)');
  put(VALMIKI_F, 290, 1000, .6, { mood: 'calm', aL: 20, bL: 30, aR: 10, bR: -100 }); label(290, 1060, 'महर्षि वाल्मीकि', 'रामायण');
  put(TULSI, 790, 1000, .62, { mood: 'happy', aL: 20, bL: 30, aR: 10, bR: -100 }); label(790, 1060, 'गोस्वामी तुलसीदास', 'रामचरितमानस');
  put(RISHI, 540, 1700, .6, { mood: 'happy', ...BLESS }); label(540, 1770, 'ऋषि', 'नल-नील को आशीर्वाद (मानस)'); }
if (sheet === 5) { // vanar sena building the setu
  const t = ribbonTitle(S, 'वानर सेना', { size: 76, sub: 'पेड़, चट्टानें और शिलाएँ' }); Tf(t, 'translate(540 110)');
  const carry = { aL: 160, bL: 20, aR: 160, bR: 20 };
  [[VANAR_A, 200, .56], [VANAR_B, 540, .54], [VANAR_C, 880, .56]].forEach(([o, x, s], i) => { const r = put(o, x, 1150, s, { mood: 'happy', ...carry, look: 0 });
    const sh = shila(S, { w: 120, seed: 4 + i, text: i === 1 ? 'राम' : false }); Tf(sh, `translate(${x} ${1150 - 1130 * s})`); });
  const w = waves(S, 1300, -100); Tf(w.g, 'translate(0 1380)'); w.upd(1);
  for (let i = 0; i < 5; i++) { const s = shila(S, { w: 100, seed: 11 + i }); Tf(s, `translate(${140 + i * 200} ${1420 + (i % 2) * 20})`); }
  label(540, 1250, 'वानर', 'सेतु निर्माण'); label(540, 1850, 'पानी पर तैरते पत्थर', 'राम नाम लिखे'); }
if (sheet === 6) { // faces
  const t = ribbonTitle(S, 'अलग-अलग चेहरे', { size: 60 }); Tf(t, 'translate(540 100)');
  [[RAMA, 'श्रीराम'], [SAMUDRA, 'समुद्र देव'], [NAL, 'नल'], [NEEL, 'नील'], [VISHWAKARMA, 'विश्वकर्मा'], [AGNI, 'अग्निदेव'], [VALMIKI_F, 'वाल्मीकि'], [TULSI, 'तुलसीदास'], [RISHI, 'ऋषि']].forEach(([o, n], i) => {
    const x = 190 + (i % 3) * 350, y = 470 + Math.floor(i / 3) * 520; el('rect', { x: x - 165, y: y - 290, width: 330, height: 460, rx: 30, fill: '#FFF4DC', stroke: '#C9A46A', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, S);
    const clip = el('clipPath', { id: 'fc' + i }, defs); el('rect', { x: x - 165, y: y - 290, width: 330, height: 460, rx: 30 }, clip); const cg = G(S, { 'clip-path': `url(#fc${i})` });
    const r = setuFig(cg, o); const B = BUILD[o.build]; const sc = .95, hy = y - 30; tf(r.g, x, hy - B.hy * sc, sc); r.upd(1.3, { mood: 'calm' }); const lb = ribbonTitle(S, n, { size: 34, fill: '#5A1420' }); Tf(lb, `translate(${x} ${y + 145})`); }); }
const p4 = ribbonTitle(S, 'MYTHOCHAPTERS', { size: 26, fill: '#3A2A1A' }); Tf(p4, 'translate(540 1905)');
window.renderAt = () => {}; window.DEMO = { width: 1080, height: 1920, fps: 30, duration: 1 }; window.__ready = true; })();
