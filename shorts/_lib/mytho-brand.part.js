// MythoChapters brand mark: Sudarshan chakra x antique clock (felt). Needs base + felt + felt-cast (ringD2). Draws centred at 0,0, radius ~520.
function mythoLogo(C) {
  // chakra blades
  const bl = G(C, { filter: 'url(#fSh)' }); const blade = (n, R, L, ph) => fPolar(a => { const u = ((a + ph) / (Math.PI * 2) * n % 1 + 1) % 1; return R + L * u ** 2.2; }, 720);
  felt(bl, blade(16, 448, 64, Math.PI / 16), '#C98A2E', { inset: 8, stitch: '#FFE09A', sw: 3 }); felt(bl, blade(16, 446, 50, 0), '#F0B840', { inset: 8, stitch: '#FFF4D6', sw: 3 });
  // brass bezel + text band
  const bz = G(C, { filter: 'url(#fSh)' });
  felt(bz, ringD2(0, 0, 452, 424), '#B8741E', { inset: 5, stitch: '#FFE09A', sw: 3 });
  felt(bz, ringD2(0, 0, 424, 318), '#5A2A14', { inset: 7, stitch: '#E8B450', sw: 3 });
  for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; gem(bz, Math.cos(a) * 438, Math.sin(a) * 438, i % 4 ? 3.5 : 6, i % 4 ? '#F2C76A' : '#D7263D'); }
  const mcArcTop = el('path', { id: 'mcArcT', d: 'M-371 0 A371 371 0 0 1 371 0', fill: 'none' }, defs), mcArcBot = el('path', { id: 'mcArcB', d: 'M-371 0 A371 371 0 0 0 371 0', fill: 'none' }, defs);
  const curved = (id, str, dy) => { const tx = el('text', { 'font-family': 'Poppins', 'font-weight': 900, 'font-size': 76, fill: '#FBE3A0', 'letter-spacing': 10, 'text-anchor': 'middle', dy, stroke: '#2A1006', 'stroke-width': 3, 'paint-order': 'stroke' }, C);
    const tp = el('textPath', { href: '#' + id, startOffset: '50%' }, tx); tp.textContent = str; return tx; };
  curved('mcArcT', 'MYTHO', 27); curved('mcArcB', 'CHAPTERS', 27);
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

  return C;
}
