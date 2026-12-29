// Tuk + Pip: the character rig. One design, used by both the film and the character sheet.
const NS = 'http://www.w3.org/2000/svg';
function h(tag, a, p) { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
function at(e, a) { for (const k in a) e.setAttribute(k, a[k]); }
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const f1 = v => v.toFixed(2);
function mix(a, b, k) { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',') + ')'; }
const C = { teal: '#2fb3a6', tealD: '#1c8387', tealDD: '#125f6b', cream: '#ffe6c7', coral: '#ff6f4e', coralD: '#d94c3c', must: '#ffc247', plum: '#2a1238', pink: '#ff9d94', light: '#ffe27a', chair: '#8d3f74', chairD: '#6b2b5c', chairL: '#a85289' };
let uid = 0;
const TUK0 = { headR: 0, headX: 0, headY: 0, eL: 62, eR: 62, cL: 0, cR: 0, open: 1, px: 0, py: 0, brow: 0, browY: 0, mouth: 0, mo: 0, hLx: -165, hLy: 372, hRx: 165, hRy: 372, finger: 0, bookX: 0, bookY: 0, bookR: 0, book: 1, L: 1, slump: 0, squash: 0, dark: 0 };

function ear(side, ang, curl, k) { // floppy tapered ear: 0=straight out, 90=hanging, -60=perked
  const n = 12, len = 330, w = 66 * k, L = [], R = []; let x = 150, y = -112, a = ang * Math.PI / 180;
  const st = len / n;
  for (let i = 0; i <= n; i++) {
    const u = i / n, r = w * (0.42 + 0.78 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.06))) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 7)));
    const nx = -Math.sin(a), ny = Math.cos(a);
    if (k === 1 || (u > .16 && u < .93)) { L.push([x + nx * r, y + ny * r]); R.unshift([x - nx * r, y - ny * r]); }
    x += Math.cos(a) * st; y += Math.sin(a) * st; a += curl * Math.PI / 180 / n;
  }
  const P = L.concat(R).map(p => [p[0] * side, p[1]]); const m = (p, q) => f1((p[0] + q[0]) / 2) + ',' + f1((p[1] + q[1]) / 2);
  let d = 'M' + m(P[P.length - 1], P[0]);
  P.forEach((p, i) => { d += 'Q' + f1(p[0]) + ',' + f1(p[1]) + ' ' + m(p, P[(i + 1) % P.length]); });
  return d + 'Z';
}

function makeTuk(parent, eyeParent, opt = {}) {
  const id = 'tk' + (uid++), g = h('g', {}, parent), defs = h('defs', {}, g);
  const gr = h('radialGradient', { id: id + 'h', cx: .5, cy: .18, r: .95 }, defs);
  h('stop', { offset: 0, 'stop-color': '#5fd6bd' }, gr); h('stop', { offset: .5, 'stop-color': C.teal }, gr); h('stop', { offset: 1, 'stop-color': C.tealD }, gr);
  const TORSO = 'M-120,118 C-215,170 -262,330 -248,540 L248,540 C262,330 215,170 120,118 Z';
  h('path', { d: TORSO }, h('clipPath', { id: id + 't' }, defs));
  if (opt.chair !== false) {
    h('rect', { x: -330, y: -30, width: 660, height: 610, rx: 150, fill: C.chair }, g);
    h('rect', { x: -285, y: 15, width: 570, height: 500, rx: 115, fill: C.chairD, opacity: .55 }, g);
    [[-110, 230], [110, 230]].forEach(p => h('circle', { cx: p[0], cy: p[1], r: 9, fill: C.chairL }, g));
    h('path', { d: 'M-270,570l-14,52h34l18,-52zM270,570l14,52h-34l-18,-52z', fill: '#c98a4b' }, g);
  }
  const body = h('g', {}, g);
  h('path', { d: TORSO, fill: C.coral }, body);
  const st = h('g', { 'clip-path': `url(#${id}t)` }, body);
  [205, 300, 395, 490].forEach(y => h('path', { d: `M-300,${y} Q0,${y + 46} 300,${y} v34 Q0,${y + 80} -300,${y + 34}z`, fill: C.must }, st));
  h('path', { d: 'M150,100 C270,200 280,380 250,560 L170,560 C205,380 200,220 120,120z', fill: C.coralD, opacity: .45 }, st);
  h('ellipse', { cx: 0, cy: 150, rx: 128, ry: 40, fill: C.coralD }, body);
  if (opt.chair !== false) h('rect', { x: -300, y: 478, width: 600, height: 118, rx: 50, fill: C.chairL }, g);
  const foot = s => { const q = h('g', { transform: `translate(${s * 112},520) rotate(${s * 10})` }, g);
    h('ellipse', { rx: 74, ry: 88, fill: C.teal }, q); h('ellipse', { cy: 22, rx: 40, ry: 36, fill: C.cream }, q);
    [-36, 0, 36].forEach(x => h('circle', { cx: x, cy: -34 - (x ? 0 : 12), r: 14, fill: C.cream }, q)); };
  foot(-1); foot(1);
  if (opt.chair !== false) [-1, 1].forEach(s => { h('rect', { x: s * 312 - 62, y: 300, width: 124, height: 292, rx: 60, fill: C.chair }, g); h('ellipse', { cx: s * 312, cy: 352, rx: 44, ry: 38, fill: C.chairL }, g); });
  const head = h('g', {}, g);
  const stalk = h('path', { fill: 'none', stroke: C.tealD, 'stroke-width': 17, 'stroke-linecap': 'round' }, head);
  h('path', { d: 'M-204,10 C-210,-122 -112,-178 0,-178 C112,-178 210,-122 204,10 C200,124 112,170 0,170 C-112,170 -200,124 -204,10Z', fill: `url(#${id}h)` }, head);
  h('path', { d: 'M-34,-172 C-26,-196 26,-196 34,-172 C20,-160 -20,-160 -34,-172Z', fill: C.tealD }, head);
  [[-150, 48], [-168, 28], [-136, 26], [150, 48], [168, 28], [136, 26]].forEach(p => h('circle', { cx: p[0], cy: p[1], r: 7.5, fill: C.coral, opacity: .85 }, head));
  h('ellipse', { cx: 0, cy: 78, rx: 112, ry: 74, fill: C.cream }, head);
  const mouthP = h('path', { fill: C.plum, stroke: C.plum, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, head);
  h('path', { d: 'M-27,28 C-27,12 27,12 27,28 C27,46 8,54 0,54 C-8,54 -27,46 -27,28Z', fill: C.plum }, head);
  h('ellipse', { cx: -8, cy: 27, rx: 8, ry: 4, fill: '#fff', opacity: .55 }, head);
  const ears = [-1, 1].map(s => [h('path', { fill: C.tealD }, head), h('path', { fill: C.pink }, head), s]);
  const bulbHalo = h('circle', { r: 74, fill: C.light, opacity: .25 }, head);
  const bulb = h('path', { d: 'M0,46 C-34,46 -48,20 -44,-4 C-38,-34 -14,-44 0,-60 C14,-44 38,-34 44,-4 C48,20 34,46 0,46Z' }, head);
  const core = h('ellipse', { rx: 17, ry: 22, cy: 8, fill: '#fff' }, head);
  // eyes go in their own layer so they can shine through the dark
  const eg = h('g', {}, eyeParent || g), eyes = [-1, 1].map((s, i) => {
    const q = h('g', { transform: `translate(${s * 84},-34)` }, eg);
    h('ellipse', { rx: 47, ry: 52 }, h('clipPath', { id: id + 'e' + i }, q));
    const w = h('ellipse', { rx: 47, ry: 52, fill: '#fffaf0' }, q), c = h('g', { 'clip-path': `url(#${id}e${i})` }, q), p = h('g', {}, c);
    h('circle', { r: 28, fill: C.plum }, p); h('circle', { cx: 10, cy: -11, r: 9, fill: '#fff' }, p); h('circle', { cx: -9, cy: 11, r: 4.5, fill: '#fff', opacity: .8 }, p);
    const lid = h('path', {}, c), low = h('path', {}, c);
    return { s, p, lid, low, br: h('path', { fill: 'none', 'stroke-width': 15, 'stroke-linecap': 'round' }, eg) };
  });
  const front = h('g', {}, g), book = h('g', {}, front);
  h('path', { d: 'M0,18 C-60,-14 -130,-10 -178,0 L-178,214 C-130,204 -60,200 0,230 C60,200 130,204 178,214 L178,0 C130,-10 60,-14 0,18Z', fill: '#3d58c9' }, book);
  h('path', { d: 'M0,18 C-60,-14 -130,-10 -178,0 L-178,-12 C-130,-24 -60,-28 0,4 C60,-28 130,-24 178,-12 L178,0 C130,-10 60,-14 0,18Z', fill: '#fff3dc' }, book);
  h('path', { d: 'M-10,14 L0,18 L10,14 L10,225 L0,230 L-10,225Z', fill: '#2a3f9c' }, book);
  h('path', { d: 'M104,60 a44,44 0 1 0 30,74 a36,36 0 0 1 -30,-74Z', fill: C.must }, book);
  [[-120, 70], [-70, 120], [-130, 150]].forEach(p => h('path', { d: `M${p[0]},${p[1] - 14}l5,9 9,5 -9,5 -5,9 -5,-9 -9,-5 9,-5z`, fill: C.must }, book));
  const arms = [-1, 1].map(s => { const q = h('g', {}, front); return { s, sl: h('path', { fill: 'none', stroke: C.coral, 'stroke-width': 82, 'stroke-linecap': 'round' }, q), cu: h('circle', { r: 45, fill: C.must }, q), fi: h('path', { fill: 'none', stroke: C.teal, 'stroke-width': 31, 'stroke-linecap': 'round' }, q), ha: h('ellipse', { rx: 45, ry: 41, fill: C.teal }, q), kn: h('path', { fill: 'none', stroke: C.tealD, 'stroke-width': 6, 'stroke-linecap': 'round' }, q) }; });
  return function (o, t = 0) {
    o = Object.assign({}, TUK0, o); const br = Math.sin(t * 2.4) * 4;
    at(body, { transform: `translate(0,${f1(br * .4 + o.slump * 16)}) translate(0,540) scale(${1 + o.slump * .03},${f1(1 - o.slump * .05 + br * .0012)}) translate(0,-540)` });
    const HT = `translate(${f1(o.headX)},${f1(o.headY + br + o.slump * 46)}) rotate(${f1(o.headR)},0,150) scale(${f1(1 + o.squash * .06)},${f1(1 - o.squash * .06)})`;
    at(head, { transform: HT }); at(eg, { transform: HT });
    ears.forEach(e => { const L = e[2] < 0, a = (L ? o.eL : o.eR) + Math.sin(t * 2.4 + 1) * 1.5, c = L ? o.cL : o.cR; at(e[0], { d: ear(e[2], a, c + 30, 1) }); at(e[1], { d: ear(e[2], a, c + 30, .52) }); });
    const sw = Math.sin(t * 1.9) * 9 - o.headR * 1.4 - o.headX * .25, bx = 34 + sw + o.slump * 85, by = -322 + o.slump * 95;
    at(stalk, { d: `M0,-172 C-14,-240 ${f1(bx - 40)},${f1(by - 10 - o.slump * 30)} ${f1(bx)},${f1(by + 44)}` });
    const bt = `translate(${f1(bx)},${f1(by)}) rotate(${f1(sw * .8 + o.slump * 40)})`;
    at(bulb, { transform: bt, fill: mix('#5d4a70', C.light, o.L) }); at(core, { transform: bt, opacity: f1(clamp(o.L)) }); at(bulbHalo, { transform: bt, opacity: f1(.28 * clamp(o.L)) });
    const m = o.mouth, w = 34 + m * 12, y0 = 88;
    at(mouthP, { d: `M${-w},${f1(y0 - m * 9)} Q0,${f1(y0 + m * 20)} ${w},${f1(y0 - m * 9)} Q0,${f1(y0 + m * 20 + o.mo * 74)} ${-w},${f1(y0 - m * 9)}Z` });
    const lidC = mix(C.tealD, '#0b0716', o.dark);
    eyes.forEach(e => {
      at(e.p, { transform: `translate(${f1(o.px * 20)},${f1(o.py * 20)})` });
      const y = -56 + (1 - o.open) * 92, tl = o.brow * 16 * e.s;
      at(e.lid, { d: `M-60,-70H60V${f1(y - tl)}Q0,${f1(y + 12)} -60,${f1(y + tl)}Z`, fill: lidC });
      const yl = 56 - (1 - o.open) * 20; at(e.low, { d: `M-60,70H60V${f1(yl)}Q0,${f1(yl - 8)} -60,${f1(yl)}Z`, fill: lidC });
      const bx = e.s * 84, byy = -112 - o.browY * 22; at(e.br, { d: `M${bx - 30},${f1(byy + tl)}Q${bx},${f1(byy - 10)} ${bx + 30},${f1(byy - tl)}`, stroke: C.tealDD, opacity: f1(1 - o.dark) });
    });
    at(book, { transform: `translate(${f1(o.bookX)},${f1(262 + o.bookY)}) rotate(${f1(o.bookR)},0,110)`, opacity: o.book });
    arms.forEach(a => { const L = a.s < 0, x = L ? o.hLx : o.hRx, y = L ? o.hLy : o.hRy, sx = a.s * 176, sy = 218 + o.slump * 22;
      const ex = a.s * 262 + (x - a.s * 165) * .25, ey = Math.max(sy, y) * .55 + 210;
      at(a.sl, { d: `M${sx},${f1(sy)}Q${f1(ex)},${f1(ey)} ${f1(x)},${f1(y)}` });
      const dx = x - ex, dy = y - ey, l = Math.hypot(dx, dy) || 1; at(a.cu, { cx: f1(x), cy: f1(y) });
      const hx = x + dx / l * 34, hy = y + dy / l * 34; at(a.ha, { cx: f1(hx), cy: f1(hy) });
      const fl = L ? 0 : o.finger; at(a.fi, { d: `M${f1(hx)},${f1(hy)}L${f1(hx - 4 * fl)},${f1(hy - 92 * fl)}` });
      at(a.kn, { d: `M${f1(hx - 14)},${f1(hy - 12)}v18M${f1(hx + 4)},${f1(hy - 15)}v20M${f1(hx + 21)},${f1(hy - 12)}v17` }); });
  };
}

// Pip: the night-shift clerk inside Tuk's head
function makePip(parent) {
  const g = h('g', {}, parent), N = '#2c2f73', sh = h('g', {}, g);
  h('path', { d: 'M-88,190 C-104,40 -70,-20 0,-20 C70,-20 104,40 88,190Z', fill: N }, sh);
  h('path', { d: 'M-20,40 L0,52 L20,40 L20,68 L0,56 L-20,68Z', fill: C.must }, sh);
  const hd = h('g', {}, sh);
  h('ellipse', { cy: -70, rx: 92, ry: 80, fill: '#fff0d6' }, hd);
  h('path', { d: 'M-10,-146 q-8,-34 14,-46 M6,-148 q6,-22 26,-26', stroke: N, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, hd);
  const ey = [-34, 34].map(x => { const q = h('g', { transform: `translate(${x},-62)` }, hd); h('circle', { r: 23, fill: '#fff' }, q); return { p: h('circle', { r: 11, fill: C.plum }, q), bag: h('path', { d: 'M-17,28 q17,12 34,0', fill: 'none', stroke: '#c98fa0', 'stroke-width': 6, 'stroke-linecap': 'round' }, q) }; });
  const mo = h('path', { fill: 'none', stroke: C.plum, 'stroke-width': 7, 'stroke-linecap': 'round' }, hd);
  h('path', { d: 'M-94,-86 C-88,-160 88,-160 94,-86 C40,-102 -40,-102 -94,-86Z', fill: '#19a974' }, hd);
  h('path', { d: 'M-108,-80 C-60,-112 60,-112 108,-80 C60,-88 -60,-88 -108,-80Z', fill: '#0f7f57' }, hd);
  const sw = [0, 1, 2].map(i => h('path', { d: 'M0,-12 C10,2 10,14 0,14 C-10,14 -10,2 0,-12Z', fill: '#7fd8ff' }, hd));
  const arm = () => { const p = h('path', { fill: 'none', stroke: N, 'stroke-width': 36, 'stroke-linecap': 'round' }, g), c = h('circle', { r: 23, fill: '#fff0d6' }, g); return (sx, x, y) => { at(p, { d: `M${sx},40Q${f1((sx + x) / 2 + Math.sign(sx) * 46)},${f1((40 + y) / 2 + 20)} ${f1(x)},${f1(y)}` }); at(c, { cx: f1(x), cy: f1(y) }); }; };
  const aL = arm(), aR = arm(), top = h('g', {}, g);
  return { top, draw(o, t = 0) {
    const s = o.stress || 0; at(sh, { transform: `translate(0,${f1((o.dip || 0) * 14)}) scale(${f1(1 + (o.dip || 0) * .05)},${f1(1 - (o.dip || 0) * .06)})` });
    at(hd, { transform: `rotate(${f1((o.tilt || 0) + Math.sin(t * 23) * s * 2)})` });
    ey.forEach(e => { at(e.p, { cx: f1((o.px || 0) * 10), cy: f1((o.py || 0) * 9), r: f1(11 - s * 4) }); at(e.bag, { opacity: f1(s) }); });
    at(mo, { d: s > .5 ? 'M-26,-16 q9,-12 17,0 t17,0 t17,0' : 'M-18,-20 q18,14 36,0' });
    sw.forEach((d, i) => { const k = ((t * 1.7 + i / 3) % 1), sd = i % 2 ? 1 : -1; at(d, { transform: `translate(${f1(sd * (96 + k * 46))},${f1(-120 - Math.sin(k * 3.1) * 40 + i * 12)}) rotate(${sd * 50})`, opacity: f1(s * (1 - k)) }); });
    aL(-70, o.lx ?? -96, o.ly ?? 120); aR(70, o.rx ?? 96, o.ry ?? 120);
  } };
}
// The three sounds keep one colour + one wave shape all the way from source to parcel
const SND = { hum: { c: '#5b8cff', g: 'M-34,0 q8.5,-22 17,0 t17,0 t17,0 t17,0' }, whirr: { c: '#25c998', g: 'M-34,6 c6,-26 26,-26 20,0 c-4,16 -16,8 -8,-8 c10,-18 28,-14 24,8 c-4,16 -16,8 -8,-8 c10,-18 26,-10 30,4' }, mumble: { c: '#ff5fa2', g: 'M-34,0 l10,-12 8,20 10,-28 9,34 9,-24 8,14 12,-6' } };
function makeParcel(parent, kind) {
  const g = h('g', {}, parent); h('path', { d: 'M-62,-34 C-60,-58 60,-60 62,-32 C70,0 68,28 58,46 C30,60 -34,60 -58,46 C-68,26 -70,-6 -62,-34Z', fill: SND[kind].c }, g);
  h('path', { d: 'M-46,-38 C-20,-48 20,-48 44,-38', fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .4 }, g);
  h('path', { d: SND[kind].g, transform: 'translate(0,8) scale(1.15)', fill: 'none', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  return g;
}
