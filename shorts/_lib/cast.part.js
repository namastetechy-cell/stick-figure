// ===== Mahabharat series CAST — fixed character designs. Reuse these in every episode so each character always looks the same.
// Each builder returns {g, head?, upd(t, state)} like King/Ganga.  state: {look, closed, angry, bow}
// Satyavati: a fisher-princess of the Yamuna — darker skin, saffron saree with magenta border, long braid with jasmine, nose ring, no crown, optional oar
function Satyavati(p, o = {}) { const g = G(p); const sk = '#B47548', sa = '#E8743B', bd = '#C2185B';
  const oar = G(g); if (o.oar) { el('path', { d: 'M-118 -660 L-118 -60', stroke: '#8C5A34', 'stroke-width': 12, 'stroke-linecap': 'round' }, oar); el('ellipse', { cx: -118, cy: -40, rx: 22, ry: 62, fill: '#A86F3E', stroke: '#6E4426', 'stroke-width': 4 }, oar); }
  for (const s of [-1, 1]) el('ellipse', { cx: s * 40, cy: -8, rx: 34, ry: 14, fill: sk }, g);
  el('path', { d: 'M-112 -12 Q-102 -230 -76 -372 L76 -372 Q102 -230 112 -12Z', fill: sa }, g); el('path', { d: 'M-112 -12 L112 -12 L110 -42 L-110 -42Z', fill: bd }, g);
  for (const x of [-30, 0, 30]) el('path', { d: `M${x} -360 L${x * 1.5} -50`, stroke: '#D0612A', 'stroke-width': 5 }, g);
  el('path', { d: 'M-68 -548 Q-78 -462 -76 -372 L76 -372 Q78 -462 68 -548 Q0 -566 -68 -548Z', fill: sk }, g);
  el('path', { d: 'M-70 -544 Q0 -518 70 -544 L72 -472 Q0 -454 -74 -472Z', fill: bd }, g);
  el('path', { d: 'M72 -548 Q-6 -470 -84 -330 L-56 -318 Q24 -440 94 -496Z', fill: sa, stroke: bd, 'stroke-width': 8, 'stroke-linejoin': 'round' }, g);
  for (const s of [-1, 1]) { el('path', { d: `M${s * 66} -536 Q${s * 116} -462 ${s * 108} -380`, fill: 'none', stroke: sk, 'stroke-width': 28, 'stroke-linecap': 'round' }, g); el('circle', { cx: s * 108, cy: -370, r: 20, fill: sk }, g); for (const k of [0, 1]) el('ellipse', { cx: s * 108, cy: -392 - k * 10, rx: 17, ry: 5, fill: k ? '#2E9C6B' : bd }, g); }
  if (o.oar) el('circle', { cx: -118, cy: -380, r: 20, fill: sk }, g);
  const head = G(g);
  el('ellipse', { cx: 0, cy: -10, rx: 70, ry: 76, fill: '#1E1414' }, head);
  for (let i = 0; i < 7; i++) { el('circle', { cx: 54 + i * 4, cy: 50 + i * 34, r: 18 - i, fill: '#1E1414' }, head); if (i % 2) el('circle', { cx: 46 + i * 4, cy: 50 + i * 34, r: 6, fill: '#FFFFFF' }, head); }
  el('ellipse', { cx: 0, cy: 2, rx: 58, ry: 68, fill: sk }, head);
  for (const s of [-1, 1]) { el('ellipse', { cx: s * 58, cy: 8, rx: 9, ry: 16, fill: sk }, head); el('circle', { cx: s * 60, cy: 30, r: 9, fill: GOLD }, head); }
  const eyes = eyePair(head, 24, -4, 11, 10);
  for (const s of [-1, 1]) el('path', { d: `M${s * 12} -22 Q${s * 25} -30 ${s * 38} -22`, fill: 'none', stroke: '#1E1414', 'stroke-width': 5, 'stroke-linecap': 'round' }, head);
  el('circle', { cx: 0, cy: -30, r: 6, fill: RUBY }, head); el('circle', { cx: 13, cy: 22, r: 7, fill: 'none', stroke: GOLD, 'stroke-width': 3 }, head);
  const mo = el('path', { d: 'M-12 40 Q0 48 12 40', fill: 'none', stroke: '#8E3A30', 'stroke-width': 4, 'stroke-linecap': 'round' }, head);
  el('path', { d: 'M-62 -40 Q-50 -86 0 -86 Q50 -86 62 -40 Q30 -70 0 -66 Q-30 -70 -62 -40Z', fill: '#1E1414' }, head);
  el('path', { d: 'M0 -84 L0 -50', stroke: GOLD, 'stroke-width': 4 }, head); el('circle', { cx: 0, cy: -48, r: 7, fill: GOLD }, head);
  for (let i = 0; i < 5; i++) el('circle', { cx: -62 + i * 5, cy: -50 + i * 14, r: 7, fill: '#FFFFFF', stroke: '#E8E0C8', 'stroke-width': 2 }, head);
  const o2 = { g, head }; o2.upd = (t, s = {}) => { eyes(t + .4, s.look || 0, s.closed || 0); mo.setAttribute('d', s.sad ? 'M-12 46 Q0 38 12 46' : 'M-12 40 Q0 48 12 40'); Tf(head, `translate(0 ${f3(-620 + 2 * Math.sin(t * 1.5))}) rotate(${f3(s.bow || 0)})`); };
  return o2; }
// Registry: name -> builder, with the tag colour used for name tags
const CAST = {
  shantanu:  { name: 'RAJA SHANTANU', col: '#2E7D5B', mk: p => King(p, { robe: '#2E7D5B', gem: RUBY, skin: '#C98B5E' }) },                 // green robe, ruby, black mustache
  devavrat:  { name: 'DEVAVRAT', col: '#B23A2E', mk: p => King(p, { robe: '#B23A2E', gem: '#2E6FD8', skin: '#B87A4E', mustache: false, bow: true }) }, // red robe, blue gem, bow, clean-shaven
  ganga:     { name: 'DEVI GANGA', col: '#3A8DDE', mk: p => Ganga(p), divine: true },                                                       // white+blue, kalash, halo
  satyavati: { name: 'SATYAVATI', col: '#E8743B', mk: (p, o) => Satyavati(p, o) },                                                         // saffron saree, braid
  nishadraj: { name: 'NISHADRAJ', col: '#3B4A8C', mk: p => King(p, { turban: '#E0892B', robe: '#3B4A8C', skin: '#8A5636', beard: '#EDEAE2', hair: '#BDB6AA', gem: '#2E9C6B' }) }, // saffron turban, indigo robe, white beard
};
const cast = (k, p, o) => CAST[k].mk(G(p), o);
