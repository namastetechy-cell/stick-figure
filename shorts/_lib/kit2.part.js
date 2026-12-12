// Shared kit 2: extra shapes + Boy, King, Ganga, snakeRain, tag, sage colour sets (from EP-4)
Object.assign(SH, {
  crown: 'M-95 55 L-95 -25 L-50 15 L0 -65 L50 15 L95 -25 L95 55Z',
  bow: ribbon(fnPts(u => [55 * Math.sin(Math.PI * u) - 25, -115 + 230 * u]), u => 10 + 18 * Math.sin(Math.PI * u)),
  lotus: polar(a => 58 + 50 * Math.abs(Math.cos(2.5 * (a + Math.PI / 2))), 1.15, .85),
  wave: ribbon(fnPts(u => [-180 + 360 * u, 30 * Math.sin(u * Math.PI * 4)]), () => 36),
  drape: ribbon(fnPts(u => [-80 + 160 * u, 125 * Math.sin(Math.PI * u) + 18 * Math.sin(u * Math.PI * 6)], 120), u => 22 * (u > .9 ? 1.5 : 1)),
  snakeS: ribbon(fnPts(u => [-90 + 180 * u, 18 * Math.sin(u * Math.PI * 2.5)], 60), u => 16 - 6 * Math.abs(u - .6), 14),
});

// ---------- new characters
function Boy(p, o = {}) { const g = G(p); const sk = o.skin || '#C98B5E', rb = o.robe || '#E8762B';
  for (const s of [-1, 1]) { el('path', { d: `M${s * 30} -200 L${s * 36} -18`, stroke: sk, 'stroke-width': 34, 'stroke-linecap': 'round' }, g); el('ellipse', { cx: s * 44, cy: -10, rx: 32, ry: 13, fill: sk }, g); }
  el('path', { d: 'M-80 -262 L80 -262 L96 -140 Q50 -118 0 -150 Q-50 -118 -96 -140Z', fill: rb }, g); el('path', { d: 'M-80 -262 L80 -262 L82 -246 L-82 -246Z', fill: '#C95F1C' }, g);
  const pose = o.pose || 'namaste'; const arms = G(g);
  if (pose === 'curse') { el('path', { d: 'M-60 -385 L-122 -462 L-112 -552', fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, arms); el('ellipse', { cx: -112, cy: -575, rx: 24, ry: 32, fill: sk }, arms); el('path', { d: 'M62 -385 Q96 -320 86 -252', fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round' }, arms); el('circle', { cx: 86, cy: -244, r: 20, fill: sk }, arms); }
  el('path', { d: 'M-70 -400 Q-86 -330 -78 -258 L78 -258 Q86 -330 70 -400 Q0 -420 -70 -400Z', fill: sk }, g);
  el('path', { d: 'M-55 -402 Q0 -330 72 -262', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4 }, g);
  for (let i = 0; i < 9; i++) { const q = cub([-48, -404], [-20, -350], [20, -350], [48, -404])(i / 8); el('circle', { cx: q[0], cy: q[1], r: 6, fill: '#6B3A22' }, g); }
  if (pose === 'namaste') { for (const s of [-1, 1]) el('path', { d: `M${s * 62} -385 Q${s * 98} -318 ${s * 14} -322`, fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round' }, g); el('ellipse', { cx: 0, cy: -345, rx: 17, ry: 38, fill: sk, stroke: '#A86F48', 'stroke-width': 3 }, g); }
  const glow = hl(g, -112, -580, 110, 'haloR'); vis(glow, pose === 'curse');
  const head = G(g);
  for (const s of [-1, 1]) el('ellipse', { cx: s * 64, cy: 0, rx: 12, ry: 20, fill: sk }, head);
  el('ellipse', { cx: 0, cy: 0, rx: 66, ry: 74, fill: sk }, head);
  el('path', { d: 'M-70 -6 Q-74 -84 0 -86 Q74 -84 70 -6 Q58 -58 0 -60 Q-58 -58 -70 -6Z', fill: '#1E1414' }, head); el('circle', { cx: 0, cy: -88, r: 28, fill: '#1E1414' }, head);
  const eyes = eyePair(head, 25, -4, 12, 11);
  const ang = o.angry; for (const s of [-1, 1]) el('path', { d: ang ? `M${s * 12} -22 L${s * 40} -32` : `M${s * 12} -28 Q${s * 26} -36 ${s * 40} -28`, fill: 'none', stroke: '#1E1414', 'stroke-width': 6, 'stroke-linecap': 'round' }, head);
  el('path', { d: 'M-14 -48 L14 -48', stroke: '#FFFFFF', 'stroke-width': 4 }, head); el('circle', { cx: 0, cy: -40, r: 5, fill: RUBY }, head);
  const smile = el('path', { d: 'M-16 32 Q0 44 16 32', fill: 'none', stroke: '#6E3A2A', 'stroke-width': 5, 'stroke-linecap': 'round' }, head);
  const mo = el('ellipse', { cx: 0, cy: 36, rx: 12, ry: 6, fill: '#5A2222' }, head);
  const o2 = { g, head, glow }; o2.upd = (t, s = {}) => { eyes(t + .4, s.look || 0); vis(smile, !s.talk); vis(mo, !!s.talk); mo.setAttribute('ry', f3(4 + 8 * Math.abs(Math.sin(t * 12)))); Tf(head, `translate(0 ${f3(-470 + 3 * Math.sin(t * 1.8))})`); glow.setAttribute('opacity', f3(.6 + .4 * Math.sin(t * 9))); };
  return o2; }

function King(p, o = {}) { const g = G(p); const sk = o.skin || '#C98B5E', rb = o.robe || '#7A1E3A';
  for (const s of [-1, 1]) el('ellipse', { cx: s * 70, cy: -18, rx: 46, ry: 18, fill: '#8C5A34' }, g);
  el('path', { d: 'M-92 -335 L92 -335 L108 -30 L36 -30 L0 -210 L-36 -30 L-108 -30Z', fill: '#F1E3C6' }, g); el('path', { d: 'M-92 -335 L92 -335 L94 -312 L-94 -312Z', fill: GOLD }, g);
  const bow = G(g); if (o.bow) { el('path', { d: 'M-175 -640 Q-95 -420 -175 -200', fill: 'none', stroke: '#7A4A22', 'stroke-width': 14, 'stroke-linecap': 'round' }, bow); el('path', { d: 'M-175 -640 L-175 -200', stroke: '#DDD', 'stroke-width': 3 }, bow); }
  el('path', { d: 'M-106 -565 Q-122 -440 -100 -330 L100 -330 Q122 -440 106 -565 Q0 -590 -106 -565Z', fill: rb }, g);
  el('path', { d: 'M-104 -350 L104 -350', stroke: GOLD, 'stroke-width': 18 }, g); el('path', { d: 'M-86 -560 Q0 -470 86 -560', fill: 'none', stroke: GOLD, 'stroke-width': 12 }, g); el('circle', { cx: 0, cy: -495, r: 14, fill: RUBY, stroke: GOLD, 'stroke-width': 4 }, g);
  for (const s of [-1, 1]) { el('path', { d: `M${s * 104} -548 Q${s * 150} -450 ${s * 150} -360`, fill: 'none', stroke: sk, 'stroke-width': 36, 'stroke-linecap': 'round' }, g); el('circle', { cx: s * 150, cy: -350, r: 23, fill: sk }, g); el('ellipse', { cx: s * 132, cy: -500, rx: 20, ry: 8, fill: GOLD }, g); }
  const head = G(g);
  el('ellipse', { cx: 0, cy: -20, rx: 76, ry: 72, fill: o.hair || '#1E1414' }, head);
  el('ellipse', { cx: 0, cy: 0, rx: 66, ry: 78, fill: sk }, head);
  for (const s of [-1, 1]) { el('ellipse', { cx: s * 66, cy: 6, rx: 11, ry: 19, fill: sk }, head); el('circle', { cx: s * 68, cy: 32, r: 10, fill: GOLD }, head); }
  const eyes = eyePair(head, 26, -8, 12, 10);
  const bN = G(head), bA = G(head); for (const s of [-1, 1]) { el('path', { d: `M${s * 12} -28 Q${s * 28} -36 ${s * 44} -28`, fill: 'none', stroke: '#1E1414', 'stroke-width': 6, 'stroke-linecap': 'round' }, bN); el('path', { d: `M${s * 10} -22 L${s * 44} -36`, fill: 'none', stroke: '#1E1414', 'stroke-width': 7, 'stroke-linecap': 'round' }, bA); }
  if (o.mustache !== false && !o.beard) el('path', { d: 'M-38 32 Q-18 20 0 30 Q18 20 38 32 Q46 24 50 16 Q42 40 18 38 Q0 42 -18 38 Q-42 40 -50 16 Q-46 24 -38 32Z', fill: '#1E1414' }, head);
  if (o.beard) { el('path', { d: 'M-66 10 Q-74 110 0 140 Q74 110 66 10 Q48 44 0 48 Q-48 44 -66 10Z', fill: o.beard }, head); el('path', { d: 'M-40 34 Q-20 22 0 32 Q20 22 40 34 Q20 42 0 38 Q-20 42 -40 34Z', fill: o.beard }, head); }
  const mo = el('path', { d: 'M-12 52 Q0 58 12 52', fill: 'none', stroke: '#6E3A2A', 'stroke-width': 4, 'stroke-linecap': 'round' }, head);
  if (o.turban) { const tc = o.turban, td = cmix(tc, '#000000', .25);
    el('path', { d: 'M-80 -36 Q-96 -120 -40 -150 Q0 -168 40 -150 Q96 -120 80 -36 Q0 -70 -80 -36Z', fill: tc }, head);
    for (const k of [0, 1, 2]) el('path', { d: `M-82 ${-50 - k * 30} Q0 ${-96 - k * 26} 82 ${-50 - k * 30}`, fill: 'none', stroke: td, 'stroke-width': 6, 'stroke-linecap': 'round' }, head);
    el('circle', { cx: 0, cy: -98, r: 15, fill: o.gem || '#2E9C6B', stroke: GOLD, 'stroke-width': 5 }, head); el('path', { d: 'M0 -112 Q-14 -170 18 -196 Q6 -160 10 -112Z', fill: '#F2EFE8' }, head);
  } else { el('rect', { x: -72, y: -82, width: 144, height: 24, rx: 10, fill: GOLDD }, head);
  el('path', { d: 'M-68 -72 L-52 -200 Q0 -240 52 -200 L68 -72Z', fill: GOLD }, head); el('circle', { cx: 0, cy: -132, r: 15, fill: o.gem || '#2E9C6B', stroke: GOLDL, 'stroke-width': 4 }, head); el('circle', { cx: 0, cy: -232, r: 11, fill: GOLD }, head); }
  const o2 = { g, head }; o2.upd = (t, s = {}) => { eyes(t + .9, s.look || 0, s.closed || 0); vis(bN, !s.angry); vis(bA, !!s.angry); mo.setAttribute('d', s.angry ? 'M-12 56 Q0 48 12 56' : 'M-12 52 Q0 58 12 52'); Tf(head, `translate(0 ${f3(-645 + 2 * Math.sin(t * 1.6))}) rotate(${f3(s.bow || 0)})`); };
  return o2; }

function Ganga(p) { const g = G(p); const sk = '#F2C29B';
  const halo = hl(g, 0, -600, 330, 'haloB');
  el('path', { d: SH.wave, fill: '#3A8DDE', transform: 'translate(0 8) scale(.9 .8)' }, g); el('ellipse', { cx: 0, cy: 10, rx: 170, ry: 22, fill: '#5AA9F0' }, g);
  el('path', { d: 'M-80 -640 Q-120 -520 -100 -420 L100 -420 Q120 -520 80 -640Z', fill: '#1E1414' }, g);
  el('path', { d: 'M-124 -10 Q-112 -250 -82 -385 L82 -385 Q112 -250 124 -10Z', fill: '#EAF5FF' }, g); el('path', { d: 'M-124 -10 L124 -10 L120 -40 L-120 -40Z', fill: '#3A8DDE' }, g);
  for (const x of [-40, 0, 40]) el('path', { d: `M${x} -370 L${x * 1.4} -50`, stroke: '#C9E2F7', 'stroke-width': 5 }, g);
  el('path', { d: 'M-72 -560 Q-80 -470 -80 -385 L80 -385 Q80 -470 72 -560 Q0 -578 -72 -560Z', fill: sk }, g);
  el('path', { d: 'M-74 -555 Q0 -530 74 -555 L76 -470 Q0 -450 -78 -470Z', fill: '#3A8DDE' }, g);
  el('path', { d: 'M-80 -560 Q10 -480 96 -300 Q110 -200 86 -60 L120 -60 Q130 -250 100 -420 Q40 -560 -40 -580Z', fill: '#5AA9F0', opacity: .9 }, g);
  el('path', { d: 'M-70 -548 Q-130 -470 -110 -400', fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round' }, g); el('ellipse', { cx: -112, cy: -420, rx: 20, ry: 26, fill: sk }, g);
  const kal = G(g); el('path', { d: 'M-34 -10 Q-44 -60 0 -66 Q44 -60 34 -10 Q0 6 -34 -10Z', fill: GOLD }, kal); el('rect', { x: -16, y: -84, width: 32, height: 20, rx: 6, fill: GOLDD }, kal); el('path', { d: 'M-10 -84 Q0 -120 10 -84', fill: '#2E9C6B' }, kal); Tf(kal, 'translate(-112 -400)');
  el('path', { d: 'M70 -548 Q140 -500 150 -580', fill: 'none', stroke: sk, 'stroke-width': 30, 'stroke-linecap': 'round' }, g); el('ellipse', { cx: 150, cy: -600, rx: 22, ry: 28, fill: sk }, g);
  const head = G(g);
  el('ellipse', { cx: 0, cy: -10, rx: 72, ry: 78, fill: '#1E1414' }, head);
  el('ellipse', { cx: 0, cy: 0, rx: 58, ry: 68, fill: sk }, head);
  for (const s of [-1, 1]) { el('circle', { cx: s * 58, cy: 26, r: 10, fill: GOLD }, head); el('path', { d: `M${s * 30 - 12} -6 Q${s * 30} 4 ${s * 30 + 12} -6`, fill: 'none', stroke: '#3A2418', 'stroke-width': 5, 'stroke-linecap': 'round' }, head); }
  el('circle', { cx: 0, cy: -30, r: 6, fill: RUBY }, head); el('path', { d: 'M-14 32 Q0 42 14 32', fill: 'none', stroke: '#B0504A', 'stroke-width': 5, 'stroke-linecap': 'round' }, head);
  el('path', { d: 'M-60 -50 Q0 -80 60 -50 L52 -66 Q0 -92 -52 -66Z', fill: GOLD }, head); el('path', { d: 'M-40 -62 L-30 -118 L-12 -80 L0 -132 L12 -80 L30 -118 L40 -62Z', fill: GOLD }, head); el('circle', { cx: 0, cy: -86, r: 9, fill: '#3A8DDE' }, head);
  const o2 = { g, halo, head }; o2.upd = t => { halo.setAttribute('opacity', f3(.8 + .2 * Math.sin(t * 2))); Tf(head, `translate(0 ${f3(-640 + 3 * Math.sin(t * 1.4))})`); }; return o2; }

// falling snakes into a fire (stylised, they dissolve into the glow)
function snakeRain(p, n, tx, ty, seed) { const S_ = []; for (let i = 0; i < n; i++) { const r = rng(seed + i); const e = G(p); el('path', { d: SH.snakeS, fill: r() > .5 ? '#3FA45B' : '#2E8A6E', stroke: '#1E5A3A', 'stroke-width': 3 }, e); el('circle', { cx: 92, cy: -2, r: 3.5, fill: '#FFD400' }, e);
    S_.push({ e, x0: 120 + r() * 840, y0: 380 + r() * 160, ph: r(), sp: 1.3 + r() * .6, dx: (r() - .5) * 120 }); }
  return (t, on) => S_.forEach(s => { if (!on) { vis(s.e, false); return; } const u = ((t / s.sp) + s.ph) % 1; const x = lerp(s.x0, tx + s.dx, u), y = lerp(s.y0, ty, E.inQ(u)) - 120 * Math.sin(Math.PI * u) * .4;
    const a = Math.atan2(ty - s.y0 + 1, tx + s.dx - s.x0) * 180 / Math.PI; vis(s.e, true); s.e.setAttribute('opacity', f3(Math.min(1, u * 6) * (1 - inv(.8, 1, u)))); tf(s.e, x, y, .55, .55 * (1 + .15 * Math.sin(t * 14 + s.ph * 9)), a); }); }
const tag = (p, s, col = INK, fg = '#FFFFFF') => pill(p, s, 32, col, fg);
const sageO = { shamik: { skin: '#A8714E', robe: '#C9762E', robeL: '#DE9450', beard: '#E9E5DC', hair: '#D9D3C7' }, vaish: { skin: '#8A5A3C', robe: '#E39A3B', robeL: '#F2B860', beard: '#2B2222', hair: '#2B2222' } };

