// Mahabharat EP-6: Ganga's seven children, the eighth, and Devavrat — flat vector + shape morph (gentle, non-graphic)
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const J = await (await fetch('/demos/vyas6/words.json')).json();
const { buildCues } = await import('/demos/vyas6/cues.mjs');
const c = buildCues(J);
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };
const THUMB = new URLSearchParams(location.search).get('thumb') === '1';

Object.assign(SH, {
  drop: 'M0 125 Q34 62 58 12 Q74 -52 0 -74 Q-74 -52 -58 12 Q-34 62 0 125Z',
  tear: 'M0 -125 Q34 -62 58 -12 Q74 52 0 74 Q-74 52 -58 -12 Q-34 -62 0 -125Z',
  star: ptsD2(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 48 : 110; return [r * Math.cos(a), r * Math.sin(a)]; })),
  lock: 'M-100 120 L-100 -10 L-78 -10 L-78 -45 A78 78 0 0 1 78 -45 L78 -10 L100 -10 L100 120Z',
  hand: 'M-60 110 L-60 -10 L-80 -40 Q-90 -60 -70 -66 L-48 -30 L-48 -110 Q-48 -126 -32 -126 Q-16 -126 -16 -110 L-16 -50 L-16 -140 Q-16 -156 0 -156 Q16 -156 16 -140 L16 -50 L16 -126 Q16 -142 32 -142 Q48 -142 48 -126 L48 -40 L48 -96 Q48 -112 64 -112 Q80 -112 80 -96 L80 40 Q80 110 20 110Z',
});
const SAD = { robe: '#2E7D5B', gem: RUBY, mustache: false };
function orb(p, r = 1) { const g = G(p); el('circle', { r: 46 * r, fill: 'url(#haloG)' }, g); el('circle', { r: 16 * r, fill: '#FFE7A3' }, g); return g; }
function boat(p) { const g = G(p); el('path', { d: 'M-60 0 Q0 40 60 0 Q0 18 -60 0Z', fill: '#4FB06D', stroke: '#2E7D45', 'stroke-width': 3 }, g); const o = orb(g, .8); Tf(o, 'translate(0 -16)'); return g; }
function river(p, y, col = '#3E5F9E', col2 = '#5A7DBA') { el('path', { d: `M-60 ${y} Q540 ${y - 40} 1140 ${y} L1140 ${y + 220} L-60 ${y + 220}Z`, fill: col }, p); const w = [0, 1, 2].map(() => el('path', { d: SH.wave, fill: col2, opacity: .8 }, p)); return t => w.forEach((e, i) => Tf(e, `translate(${f3(200 + i * 330 + 20 * Math.sin(t * 1.5 + i))} ${y + 50 + i * 45}) scale(.8 .45)`)); }
function stars(p, n, seed, h = 1100) { for (let i = 0; i < n; i++) { const r = rng(seed + i); el('circle', { cx: r() * 1080, cy: r() * h, r: 1.5 + r() * 3, fill: '#FFFFFF', opacity: .3 + r() * .6 }, p); } }
// a light floats away on the river then rises to the sky as a star (mukti)
function drift(e, t, t0, x0, y0, x1, y1) { if (t < t0) { vis(e, false); return; } const u = inv(t0, t0 + 2.2, t), up = inv(t0 + 1.6, t0 + 3.4, t); vis(e, up < 1); e.setAttribute('opacity', f3(Math.min(1, inv(t0, t0 + .3, t)) * (1 - up)));
  tf(e, lerp(x0, x1, E.ioQ(u)), lerp(y0, y1, E.ioQ(u)) - 520 * E.inQ(up) + 6 * Math.sin(t * 3), 1 - .4 * up); }

// ---------- SCENES
// S0 hook: seven lights given to the river, one by one; the father silent
{ const s = scene('url(#skyNight)'); const p = s.g; stars(p, 60, 3); el('circle', { cx: 830, cy: 380, r: 60, fill: '#F4EFD8' }, p); el('circle', { cx: 806, cy: 368, r: 60, fill: '#1A2050' }, p);
  const rv = river(p, 1150); el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: '#2A2448' }, p);
  const sh = King(G(p), SAD); const gg = Ganga(G(p)); const bs = Array.from({ length: 7 }, () => boat(p));
  const mk = mkMorph(p, ['lotus', 'tear', 'qmark'], [0, c.pita, c.kyun0], '#F48FB1', { stroke: '#FFFFFF', sw: 6 }); const qd = el('circle', { r: 22, fill: RUBY, stroke: '#FFFFFF', 'stroke-width': 6 }, p);
  const p1 = pill(p, '7 NAVJAAT', 52, '#FFD400', INK), p2 = pill(p, 'PITA CHUP...', 50, '#FFFFFF', INK);
  s.upd = t => { rv(t); divine(gg.g, 790, 1300, t, .1, 1e9, .58); gg.upd(t); pp(sh.g, 260, 1310, t, c.pita - .6, 1e9, .55, 0, 1.6, .2); sh.upd(t, { closed: .8, bow: 6 });
    bs.forEach((b, i) => drift(b, t, c.ekek - .3 + i * .55, 720, 1180, 120 + i * 30, 1220));
    mk.upd(t); tf(mk.e, 540, 650, Math.min(1, E.outB(inv(.2, .6, t))) * (t < c.pita - M ? .9 : t < c.kyun0 - M ? .7 : 1.15)); mk.e.setAttribute('fill', t < c.pita - M ? '#F48FB1' : t < c.kyun0 - M ? '#9FD3FF' : RUBY);
    vis(qd, t > c.kyun0 - .1); tf(qd, 540, 650 + 95 * 1.15, E.outB(inv(c.kyun0 - .1, c.kyun0 + .3, t)) * 1.15);
    pp(p1, 540, 450, t, c.saat0, c.pita - .1, 1); pp(p2, 540, 450, t, c.pita, c.kyun0 - .2, 1); };
}
// S1 the marriage condition
{ const s = scene('url(#skyDusk)', 540, 900); const p = s.g; const rv = river(p, 1150, '#4A6FA8', '#6D8FC4'); el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: '#6E5C46' }, p);
  const sh = King(G(p), SAD); const gg = Ganga(G(p));
  const mk = mkMorph(p, ['ring', 'scroll'], [0, c.shart1], GOLD, { stroke: '#FFFFFF', sw: 7 }); const st = G(p); TX(st, 0, 16, 'SHART', 48, RUBY);
  const ic1 = G(p); el('path', { d: SH.hand, fill: '#FFFFFF', stroke: INK, 'stroke-width': 5, transform: 'scale(.55)' }, ic1); const x1 = redX(ic1, .7); TX(ic1, 0, 130, 'ROKNA', 34, '#FFFFFF');
  const ic2 = G(p); big(ic2, '?', 130, '#FFFFFF', INK); Tf(ic2.firstChild, 'translate(0 40)'); Tf(ic2.lastChild, 'translate(0 40)'); const x2 = redX(ic2, .7); TX(ic2, 0, 130, 'PRASHN', 34, '#FFFFFF');
  const p1 = pill(p, 'GANGA + SHANTANU', 50, '#FFD400', INK), t1 = tag(p, 'RAJA SHANTANU', '#2E7D5B'), t2 = tag(p, 'DEVI GANGA', '#3A8DDE');
  s.upd = t => { rv(t); pp(sh.g, 270, 1300, t, c.sc[1] + .1, 1e9, .58, 0, 1.6, .2); sh.upd(t, { look: .7 }); pp(t1, 270, 1480, t, c.shantanu1, 1e9, .9);
    divine(gg.g, 800, 1300, t, c.sc[1] + .1, 1e9, .58); gg.upd(t); pp(t2, 800, 1480, t, c.l1 + .3, 1e9, .9);
    pp(p1, 540, 450, t, c.l1, c.vivaah1, 1); const on = t > c.vivaah1 - .2; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 450 + 160 * inv(c.shart1 - M, c.shart1, t), Math.min(1, E.outB(inv(c.vivaah1 - .2, c.vivaah1 + .2, t))) * .9);
    pp(st, 540, 610, t, c.shart1, 1e9, .9); pp(ic1, 330, 820, t, c.rokenge, 1e9, 1); pp(ic2, 750, 820, t, c.prashn1, 1e9, 1); };
}
// S2 seven times: each light goes to the river and rises as a star
{ const s = scene('#2B2A4A', 540, 900); const p = s.g; stars(p, 40, 33, 900); const rv = river(p, 1150); el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: '#2A2448' }, p);
  const gg = Ganga(G(p)); const slots = Array.from({ length: 7 }, (_, i) => { const g = G(p); el('circle', { r: 26, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4, opacity: .5 }, g); const o = orb(g, .7); return { g, o }; });
  const bs = Array.from({ length: 7 }, () => boat(p)); const T7 = [c.pehla, c.doosra, c.teesra, c.saat2, c.saat2 + .35, c.saat2 + .7, c.yahi];
  const mk = mkMorph(p, ['lotus', 'tear'], [0, c.yahi], '#F48FB1', { stroke: '#FFFFFF', sw: 6 }); const num = G(p); const nt = TX(num, 0, 26, '1', 80, '#FFFFFF');
  const p1 = pill(p, 'ADI PARV', 48, '#FFD400', INK), p2 = pill(p, '7 BAAR YAHI HUA', 50, '#FFFFFF', INK);
  s.upd = t => { rv(t); divine(gg.g, 800, 1300, t, c.sc[2] + .05, 1e9, .58); gg.upd(t);
    slots.forEach((sl, i) => { pp(sl.g, 180 + i * 120, 820, t, c.pehla - .4, 1e9, 1); vis(sl.o, t > T7[i] + .2); });
    bs.forEach((b, i) => drift(b, t, T7[i], 720, 1180, 140 + i * 25, 1220));
    let n = 0; T7.forEach(x => { if (t >= x) n++; }); nt.textContent = String(Math.max(1, n)); pp(num, 540, 650, t, c.pehla, c.yahi - M, 1);
    const on = t > c.yahi - M - .2; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 650, Math.min(1, E.outB(inv(c.yahi - M - .2, c.yahi - M + .2, t))) * .8); mk.e.setAttribute('fill', cmix('#F48FB1', '#9FD3FF', inv(c.yahi - M, c.yahi, t)));
    pp(p1, 540, 450, t, c.l2, c.saat2 - .1, 1); pp(p2, 540, 450, t, c.saat2, 1e9, 1); };
}
// S3 Shantanu's heart weeps, but the promise keeps his lips shut
{ const s = scene('#1E2440', 540, 900); const p = s.g; hl(p, 540, 1000, 420, 'haloB');
  el('path', { d: 'M-60 1300 Q540 1250 1140 1300 L1140 2000 L-60 2000Z', fill: '#151A30' }, p);
  const sh = King(G(p), SAD); const tears = [0, 1].map(() => el('path', { d: SH.tear, fill: '#9FD3FF', transform: 'scale(.1)' }, p));
  const mk = mkMorph(p, ['bubble', 'lock'], [0, c.band], '#FFFFFF', { stroke: GOLD, sw: 7 }); const kh = G(p); el('circle', { cx: 0, cy: 30, r: 16, fill: INK }, kh); el('rect', { x: -6, y: 36, width: 12, height: 34, fill: INK }, kh);
  const p1 = pill(p, 'MANN ROTA RAHA', 50, '#9FD3FF', INK), p2 = pill(p, 'VACHAN = CHUP', 52, GOLD, INK);
  s.upd = t => { pp(sh.g, 540, 1310, t, c.sc[3] + .05, 1e9, .72, 0, 1.6, .2); sh.upd(t, { closed: t > c.rota ? .85 : 0, bow: 4 });
    tears.forEach((e, i) => { const on = t > c.rota + i * .4; vis(e, on); const u = ((t - c.rota - i * .4) / 1.4) % 1; e.setAttribute('opacity', f3(1 - u)); Tf(e, `translate(${540 + (i ? 1 : -1) * 23 * .72} ${f3(1310 - .72 * 653 + 200 * u)}) scale(.1)`); });
    pp(p1, 540, 450, t, c.l3, c.vachan3 - .1, 1); pp(p2, 540, 450, t, c.vachan3, 1e9, 1);
    const on = t > c.vachan3 - M - .1; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 585, Math.min(1, E.outB(inv(c.vachan3 - M - .1, c.vachan3 - M + .3, t))) * .7); mk.e.setAttribute('fill', t > c.band - M ? cmix('#FFFFFF', GOLD, inv(c.band - M, c.band, t)) : '#FFFFFF');
    pp(kh, 540, 585, t, c.band, 1e9, .7); };
}
// S4 the eighth child: he could not hold back — "Ruko!"
{ const s = scene('url(#skyWar)', 540, 900); const p = s.g; const rv = river(p, 1150, '#4A3A6A', '#6A5A8A'); el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: '#3A1E2A' }, p);
  const sh = King(G(p), SAD); const gg = Ganga(G(p)); const o8 = orb(p, 1.2);
  const mk = mkMorph(p, ['circle', 'hand'], [0, c.rokliya], '#FFFFFF', { stroke: RUBY, sw: 8 }); const flash = el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#FFFFFF' }, p);
  const p1 = pill(p, 'AATHVA PUTRA', 50, '#FFD400', INK), p2 = pill(p, 'RUKO!', 70, RUBY, '#FFFFFF');
  s.upd = t => { rv(t); pp(sh.g, 270, 1300, t, c.sc[4] + .05, 1e9, .6, 0, 1.6, .2); sh.upd(t, { look: .9 });
    divine(gg.g, 800, 1300, t, c.sc[4] + .05, 1e9, .58); gg.upd(t); pp(o8, 720, 1040, t, c.aathve4, 1e9, 1.1);
    pp(p1, 540, 450, t, c.aathve4, c.unhone4 - .1, 1); pp(p2, 540, 450, t, c.rokliya, 1e9, 1);
    const on = t > c.rok4 - .2; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 470, 700, Math.min(1, E.outB(inv(c.rok4 - .2, c.rok4 + .2, t))) * (t > c.rokliya - M ? 1.25 : .6) * (1 + .04 * Math.sin(t * 20) * (t < c.rokliya - M ? 1 : 0)));
    mk.e.setAttribute('fill', t > c.rokliya - M ? cmix('#FFFFFF', '#FFE0D6', inv(c.rokliya - M, c.rokliya, t)) : '#FFFFFF');
    flash.setAttribute('opacity', f3(t > c.rokliya ? .5 * Math.exp(-(t - c.rokliya) * 4) : 0)); };
}
// S5 the secret: the seven were the cursed Vasus — she gave them mukti, as they asked
{ const s = scene('#1B1035', 540, 900); const p = s.g; stars(p, 50, 55); hl(p, 540, 700, 460);
  const rv = river(p, 1150, '#2E3A7A', '#46559A'); el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: '#2A1D44' }, p);
  const gg = Ganga(G(p)); const sts = Array.from({ length: 7 }, () => el('path', { d: SH.star, fill: GOLD, stroke: '#FFFFFF', 'stroke-width': 6 }, p));
  const mk = mkMorph(p, ['circle', 'star', 'lotus'], [0, c.vasu, c.mukti], '#FFE7A3', { stroke: '#FFFFFF', sw: 6 });
  const p1 = pill(p, 'GANGA KA RAAZ', 50, '#FFD400', INK), p2 = pill(p, '7 SHRAAPIT VASU', 48, GOLD, INK), p3 = pill(p, 'MUKTI', 60, '#F48FB1', INK);
  s.upd = t => { rv(t); divine(gg.g, 760, 1300, t, c.sc[5] + .05, 1e9, .62); gg.upd(t);
    sts.forEach((e, i) => { const a = Math.PI * (1.08 + i * .14); pp(e, 540 + 400 * Math.cos(a), 900 + 300 * Math.sin(a), t, c.saaton + i * .12, 1e9, .32, t * 20); });
    const on = t > c.raaz - .2; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 380, 880, Math.min(1, E.outB(inv(c.raaz - .2, c.raaz + .2, t))) * .9, undefined, t > c.vasu ? 8 * Math.sin(t * 2) : 0);
    mk.e.setAttribute('fill', t < c.vasu - M ? '#FFE7A3' : t < c.mukti - M ? GOLD : cmix(GOLD, '#F48FB1', inv(c.mukti - M, c.mukti, t)));
    pp(p1, 540, 450, t, c.raaz - .1, c.saaton, 1); pp(p2, 540, 450, t, c.saaton, c.mukti - .1, 1); pp(p3, 540, 450, t, c.mukti, 1e9, 1); };
}
// S6 the promise broke, Ganga left with the eighth — years later she returned him: Devavrat
{ const s = scene('url(#skyDawn)', 540, 900); const p = s.g; const R = rays(p, 540, 900, '#FFD98A', .3); const rv = river(p, 1150, '#7CC2F0', '#A8DBFA'); el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: '#D9C08A' }, p);
  const sh = King(G(p), SAD); const gg = Ganga(G(p)); const o8 = orb(p, 1.1); const dv = King(G(p), { robe: '#B23A2E', gem: '#2E6FD8', mustache: false, bow: true });
  const mk = mkMorph(p, ['hourglass', 'bow'], [0, c.yoddha], '#FFFFFF', { stroke: GOLD, sw: 7 });
  const p1 = pill(p, 'VACHAN TOOTA', 50, '#FFFFFF', INK), p2 = pill(p, 'SAALON BAAD...', 50, '#FFD400', INK), p3 = pill(p, 'DEVAVRAT', 64, RUBY, '#FFFFFF'), t1 = tag(p, 'SHANTANU', '#2E7D5B'), t3 = tag(p, 'DEVAVRAT', '#B23A2E');
  s.upd = t => { R(t); rv(t); pp(sh.g, 230, 1300, t, c.sc[6] + .05, 1e9, .55, 0, 1.6, .2); sh.upd(t, { look: .8, closed: t > c.jaana && t < c.saalon ? .7 : 0 }); pp(t1, 230, 1480, t, c.l6 + .3, 1e9, .9);
    const away = inv(c.jaana, c.saath + .4, t), back = inv(c.laut - .3, c.laut + .5, t);
    divine(gg.g, 820, 1300, t, c.sc[6] + .05, 1e9, .55); gg.g.setAttribute('opacity', f3(+gg.g.getAttribute('opacity') * Math.max(1 - .9 * away, back))); gg.upd(t);
    vis(o8, t < c.saalon); o8.setAttribute('opacity', f3(1 - away)); tf(o8, 760, 1000 + 120 * away, 1);
    pp(dv.g, 560, 1300, t, c.laut, 1e9, .6, 0, 1.6, .2); dv.upd(t, { look: -.3 }); pp(t3, 560, 1480, t, c.devavrat6, 1e9, .9);
    pp(p1, 540, 450, t, c.l6, c.saalon - .1, 1); pp(p2, 540, 450, t, c.saalon, c.devavrat6 - .1, 1); pp(p3, 540, 450, t, c.devavrat6, 1e9, 1);
    const on = t > c.saalon - M - .1 && t < c.devavrat6 + .8; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 660, Math.min(1, E.outB(inv(c.saalon - M - .1, c.saalon - M + .3, t))) * (1 - inv(c.devavrat6 + .4, c.devavrat6 + .8, t)) * .8, undefined, t < c.yoddha - M ? 180 * E.ioC(inv(c.saalon, c.saalon + 1, t)) : 0); };
}
// S7 teaser: why did this Devavrat take the Bhishm pratigya?
{ const s = scene('#3A1F2E', 540, 900); const p = s.g; hl(p, 540, 1000, 440); el('path', { d: 'M-60 1300 Q540 1250 1140 1300 L1140 2000 L-60 2000Z', fill: '#24121C' }, p);
  const dv = King(G(p), { robe: '#B23A2E', gem: '#2E6FD8', mustache: false, bow: true }); const mk = mkMorph(p, ['bow', 'qmark'], [0, c.kyun7], GOLD, { stroke: '#FFFFFF', sw: 7 }); const qd = el('circle', { r: 20, fill: GOLD, stroke: '#FFFFFF', 'stroke-width': 6 }, p);
  const p1 = pill(p, 'AGLA SHORT', 52, '#FFD400', INK), p2 = G(p); big(p2, 'BHISHM PRATIGYA', 72, '#FFFFFF', RUBY);
  s.upd = t => { pp(dv.g, 540, 1300, t, c.sc[7] + .05, 1e9, .72, 0, 1.6, .2); dv.upd(t);
    pp(p1, 540, 450, t, c.l7, 1e9, 1); pp(p2, 540, 560, t, c.bhishm, 1e9, 1);
    mk.upd(t); tf(mk.e, 860, 760, Math.min(1, E.outB(inv(c.devavrat7 - .2, c.devavrat7 + .2, t))) * .9, undefined, 10); vis(qd, t > c.kyun7 - .1); tf(qd, 860 + 20, 760 + 95 * .9, E.outB(inv(c.kyun7 - .1, c.kyun7 + .3, t)) * .9); };
}
// S8 closing: silence can keep a promise; speaking can be dharma
{ const s = scene('url(#skyDusk)', 540, 900); const p = s.g; const R = rays(p, 540, 760, '#FFE3A6', .25);
  const sc = G(p); el('rect', { x: -14, y: -520, width: 28, height: 520, fill: '#8C5A34' }, sc); el('path', { d: 'M-110 0 L110 0 L80 -40 L-80 -40Z', fill: '#6E4426' }, sc);
  const beam = G(sc); el('rect', { x: -340, y: -12, width: 680, height: 24, rx: 12, fill: '#B07A45' }, beam); el('circle', { r: 26, fill: GOLD }, beam);
  const pans = [-1, 1].map(sd => { const pg = G(beam); el('path', { d: `M${sd * 320} 0 L${sd * 320 - 110} 230 M${sd * 320} 0 L${sd * 320 + 110} 230`, stroke: '#7A5236', 'stroke-width': 5 }, pg); const bowl = G(pg); el('path', { d: 'M-130 0 Q0 80 130 0Z', fill: GOLD, stroke: GOLDD, 'stroke-width': 5 }, bowl); Tf(bowl, `translate(${sd * 320} 230)`); return { pg, bowl }; });
  const lk = G(pans[0].bowl); el('path', { d: SH.lock, fill: '#FFFFFF', stroke: GOLDD, 'stroke-width': 8, transform: 'translate(0 -70) scale(.5)' }, lk);
  const bb = G(pans[1].bowl); el('path', { d: SH.bubble, fill: '#FFFFFF', stroke: '#2E6FD8', 'stroke-width': 8, transform: 'translate(0 -80) scale(.5)' }, bb);
  const l1 = pill(p, 'CHUP = VACHAN', 40, '#FFFFFF', INK), l2 = pill(p, 'BOLNA = DHARM', 40, '#FFD400', INK);
  const mk = mkMorph(p, ['ring', 'star'], [0, c.dharm], GOLD, { stroke: '#FFFFFF', sw: 6 });
  s.upd = t => { R(t); pp(sc, 540, 1300, t, c.sc[8] + .05, 1e9, 1);
    const tilt = t < c.bolna ? -9 * inv(c.chup, c.chup + .5, t) : t < c.dharm ? lerp(-9, 8, E.outB(inv(c.bolna, c.bolna + .5, t))) : lerp(8, 0, E.outE(inv(c.dharm, c.dharm + .9, t)));
    Tf(beam, `translate(0 -520) rotate(${f3(tilt)})`); pans.forEach((q, i) => Tf(q.pg, `rotate(${f3(-tilt)} ${(i ? 1 : -1) * 320} 0)`));
    pp(lk, 0, -10, t, c.chup, 1e9, 1); pp(bb, 0, -10, t, c.bolna, 1e9, 1); pp(l1, 220, 1100, t, c.chup + .2, 1e9, 1); pp(l2, 860, 1100, t, c.bolna + .1, 1e9, 1);
    mk.upd(t); tf(mk.e, 540, 560, Math.min(1, E.outB(inv(c.sc[8], c.sc[8] + .5, t))) * .6, undefined, t > c.dharm ? 20 * Math.sin(t) : 0); };
}
// S9 CTA + series title
{ const s = scene('#FFD400', 540, 1000); const p = s.g; const R = rays(p, 540, 960, '#FFFFFF', .3);
  const ky = G(p); big(ky, 'WHYSPLAINED', 104, INK, '#FFFFFF');
  const bt = mkMorph(p, ['circle', 'button'], [0, c.sub], RUBY, { stroke: '#FFFFFF', sw: 8 }); const btx = G(p); TX(btx, 0, 20, 'SUBSCRIBE', 54, '#FFFFFF');
  const hand = G(p); el('path', { d: 'M0 0 L0 -70 Q0 -88 16 -88 Q32 -88 32 -70 L32 -20 L80 -14 Q104 -10 100 16 L92 80 Q88 100 66 100 L18 100 Q0 100 -10 84 L-46 24 Q-56 6 -40 -2 Q-26 -8 -14 6Z', fill: '#FFFFFF', stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' }, hand);
  const s1 = G(p); big(s1, 'MAHABHARAT:', 64, RUBY, '#FFFFFF'); const s2 = G(p); big(s2, 'KAHANI, KIRDAAR', 54, INK, '#FFFFFF'); const s3 = G(p); big(s3, 'AUR KARMA', 54, INK, '#FFFFFF'); const ep = pill(p, 'EP-6', 40, INK, '#FFD400');
  s.upd = t => { R(t); pp(ky, 540, 600, t, c.brand, 1e9, 1);
    const on = t > c.sub - M - .2; vis(bt.e, on); bt.upd(t); const press = t > c.tap && t < c.tap + .18 ? .92 : 1; if (on) tf(bt.e, 540, 800, Math.min(1, E.outB(inv(c.sub - M - .2, c.sub - M + .2, t))) * press);
    bt.e.setAttribute('fill', t > c.tap ? '#8A8A8A' : RUBY); pp(btx, 540, 800, t, c.sub, 1e9, press); btx.firstChild.textContent = t > c.tap ? 'SUBSCRIBED' : 'SUBSCRIBE';
    const hx = lerp(860, 640, E.ioC(inv(c.sub, c.tap, t))), hy = lerp(1040, 840, E.ioC(inv(c.sub, c.tap, t))); pp(hand, hx, hy, t, c.sub, c.maha8 + .2, 1);
    pp(s1, 540, 1020, t, c.maha8, 1e9, 1); pp(s2, 540, 1110, t, c.kahani8, 1e9, 1); pp(s3, 540, 1195, t, c.karma - .3, 1e9, 1); pp(ep, 540, 1560, t, c.end, 1e9, 1); };
}

// ---------- captions
const CAP = G(S, { opacity: .9 }); const pages = []; { let cur = []; const W = c.words;
  const flush = () => { if (cur.length) pages.push(cur); cur = []; };
  W.forEach(w => { const s = cur.map(x => x.w).join(' '); if (cur.length && (cur.length >= 3 || (s + ' ' + w.w).length > 16 || cur[cur.length - 1].line !== w.line)) flush(); cur.push(w); if (/[,.?!:]$/.test(w.w)) flush(); }); flush(); }
const capEls = pages.map(pg => { const g = G(CAP); const str = pg.map(w => w.w.replace(/\.\.\.$/, '').toUpperCase()); const sz = 44; const ws = str.map(s => meas(`900 ${sz}px Poppins`, s)); const gap = 14, tot = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  el('rect', { x: -tot / 2 - 22, y: -sz * .95, width: tot + 44, height: sz * 1.5, rx: 18, fill: '#000000', opacity: .38 }, g); let x = -tot / 2; const ts = str.map((s, i) => { const e = TX(g, x + ws[i] / 2, 0, s, sz, '#FFFFFF'); e.setAttribute('stroke', '#000000'); e.setAttribute('stroke-width', 2); x += ws[i] + gap; return e; }); return { g, ts }; });
function caps(t) { pages.forEach((pg, i) => { const t0 = pg[0].s, t1 = i + 1 < pages.length ? Math.min(pages[i + 1][0].s - .05, pg[pg.length - 1].e + .6) : pg[pg.length - 1].e + .6; const on = t >= t0 - .05 && t < t1 && !THUMB; vis(capEls[i].g, on);
  if (on) { Tf(capEls[i].g, 'translate(540 1385)'); pg.forEach((w, k) => capEls[i].ts[k].setAttribute('fill', t >= w.s && t < (pg[k + 1] ? pg[k + 1].s : t1) ? '#FFD400' : '#FFFFFF')); } }); }

if (THUMB) { const p = G(S); el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#13244A' }, p); stars(p, 70, 9, 1920);
  hl(p, 540, 1120, 430, 'haloB');
  for (let i = 0; i < 7; i++) { const a = Math.PI * (1.1 + i * .133); const st = el('path', { d: SH.star, fill: GOLD, stroke: '#FFFFFF', 'stroke-width': 6 }, p); tf(st, 540 + 380 * Math.cos(a), 1180 + 260 * Math.sin(a), .3, undefined, i * 9); }
  el('path', { d: 'M-60 1330 Q540 1290 1140 1330 L1140 2000 L-60 2000Z', fill: '#2E4A86' }, p);
  const gg = Ganga(G(p)); tf(gg.g, 540, 1440, .62); gg.upd(.3); const o = orb(p, 1.3); tf(o, 452, 1085, 1);
  const ep = pill(p, 'EP-6', 40, RUBY, '#FFFFFF'); tf(ep, 540, 470, 1);
  TX(p, 540, 585, 'MAHABHARAT ME', 54, '#F48FB1'); TX(p, 540, 670, 'MAA NE 7 BACHCHE', 60, '#FFFFFF');
  TX(p, 540, 800, 'NADI MEIN KYUN?', 100, '#FFD400');
  TX(p, 540, 1700, 'WHYSPLAINED', 48, '#FFFFFF').setAttribute('opacity', .8); }
window.renderAt = t => { if (THUMB) { SC.forEach(s => vis(s.g, false)); caps(-9); return; } SC.forEach((s, i) => { const t0 = c.sc[i], t1 = i + 1 < SC.length ? c.sc[i + 1] + WIPE : 1e9; const on = t >= t0 && t < t1; vis(s.g, on);
    if (!on) return; if (i > 0) { s.g.setAttribute('clip-path', `url(#${s.id})`); s.circ.setAttribute('r', f3(2300 * E.ioC(inv(t0, t0 + WIPE, t)))); }
    s.upd(t); });
  caps(t); };
window.renderAt(0); window.__ready = true;
})();
