// Mahabharat EP-5: Mahabhish, the curse, and how Shantanu met Ganga ji — flat vector + shape morph
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const J = await (await fetch('/demos/vyas5/words.json')).json();
const { buildCues } = await import('/demos/vyas5/cues.mjs');
const c = buildCues(J);
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };
const THUMB = new URLSearchParams(location.search).get('thumb') === '1';

Object.assign(SH, {
  eye: 'M-140 0 Q0 -120 140 0 Q0 120 -140 0Z',
  drop: 'M0 125 Q34 62 58 12 Q74 -52 0 -74 Q-74 -52 -58 12 Q-34 62 0 125Z',
  star: ptsD2(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 48 : 110; return [r * Math.cos(a), r * Math.sin(a)]; })),
  arch: 'M-130 150 L-130 -20 A130 130 0 0 1 130 -20 L130 150 L84 150 L84 -20 A84 84 0 0 0 -84 -20 L-84 150Z',
});
const MOODY = { skin: '#C98B5E' };
// a little earth: blue disc + green land
function Earth(p) { const g = G(p); el('circle', { r: 100, fill: '#3A8DDE' }, g); el('path', { d: 'M-70 -60 Q-30 -90 0 -60 Q30 -40 10 -10 Q-20 10 -50 0 Q-90 -20 -70 -60Z M20 20 Q60 0 80 30 Q70 70 30 80 Q0 60 20 20Z', fill: '#4FB06D' }, g); el('circle', { r: 100, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 6 }, g); return g; }
function cloudRow(p, y, n, seed, col = '#FFFFFF', op = 1) { for (let i = 0; i < n; i++) { const r = rng(seed + i); const cl = G(p, { opacity: op }); el('path', { d: SH.cloud, fill: col }, cl); tf(cl, r() * 1080, y + r() * 60, 1 + r() * .8, .5 + r() * .3); } }
const orbs = (p, n, col) => Array.from({ length: n }, () => { const g = G(p); el('circle', { r: 26, fill: 'url(#haloW)' }, g); el('circle', { r: 11, fill: col }, g); return g; });

// ---------- SCENES
// S0 hook: one glance in heaven -> born on earth
{ const s = scene('url(#skyDev)'); const p = s.g; const R = rays(p, 540, 300, '#FFFFFF', .35); cloudRow(p, 900, 9, 3);
  el('path', { d: 'M-60 1260 Q540 1120 1140 1260 L1140 2000 L-60 2000Z', fill: '#8CC97A' }, p); el('path', { d: 'M-60 1330 Q540 1250 1140 1330 L1140 2000 L-60 2000Z', fill: '#74B464' }, p);
  const k = King(G(p), { robe: '#6A3FA0', gem: '#FFD400' }); const puff = el('path', { d: SH.cloud, fill: '#FFFFFF' }, p);
  const mk = mkMorph(p, ['circle', 'eye', 'drop', 'heart'], [0, c.nazar0, c.dharti0, c.shantanu0], '#FFFFFF', { stroke: '#2E6FD8', sw: 8 }); const iris = el('circle', { r: 34, fill: '#2E6FD8' }, p);
  const t1 = pill(p, 'SWARG', 50, '#FFFFFF', '#2E6FD8'), t2 = pill(p, 'SIRF EK NAZAR', 50, INK, '#FFD400'), t3 = pill(p, 'DHARTI PAR JANM!', 50, RUBY, '#FFFFFF'), t4 = pill(p, 'SHANTANU + GANGA', 52, '#FFD400', INK);
  s.upd = t => { R(t);
    const fall = E.ioC(inv(c.dharti0, c.dharti0 + .9, t)); vis(k.g, t > .15); tf(k.g, 540, lerp(1000, 1320, fall), .42 * Math.min(1, E.outB(inv(.15, .5, t)))); k.upd(t, { look: -.2 });
    vis(puff, t > .1); tf(puff, 540, lerp(1010, 1330, fall), 1.4 * (1 - .6 * fall), .55);
    vis(mk.e, t > c.swarg); mk.upd(t); tf(mk.e, 540, 620, Math.min(1, E.outB(inv(c.swarg, c.swarg + .4, t))) * (t < c.dharti0 - M ? 1.1 : t < c.shantanu0 - M ? .95 : 1.1));
    mk.e.setAttribute('fill', t < c.dharti0 - M ? '#FFFFFF' : t < c.shantanu0 - M ? '#9FD3FF' : cmix('#9FD3FF', RUBY, inv(c.shantanu0 - M, c.shantanu0, t)));
    vis(iris, t > c.nazar0 && t < c.dharti0 - M); Tf(iris, `translate(540 620) scale(${f3(E.outB(inv(c.nazar0, c.nazar0 + .3, t)))})`);
    pp(t1, 540, 450, t, .2, c.nazar0 - .1, 1); pp(t2, 540, 450, t, c.nazar0, c.dharti0 - .1, 1); pp(t3, 540, 450, t, c.dharti0, c.yahin, 1); pp(t4, 540, 450, t, c.shantanu0, 1e9, 1); };
}
// S1 Brahmalok: Mahabhish reaches by his punya
{ const s = scene('#2B1A55', 540, 900); const p = s.g; for (let i = 0; i < 50; i++) { const r = rng(i + 21); el('circle', { cx: r() * 1080, cy: r() * 1300, r: 1.5 + r() * 3, fill: '#FFE7A3', opacity: .3 + r() * .6 }, p); }
  hl(p, 540, 700, 420); cloudRow(p, 1180, 8, 40, '#C9B8F0', .9);
  const steps = G(p); for (let i = 0; i < 5; i++) el('rect', { x: -260 + i * 30, y: -i * 50, width: 520 - i * 60, height: 50, rx: 8, fill: i % 2 ? '#E8D8FF' : '#D8C4FA' }, steps); tf(steps, 540, 1290, 1);
  const k = King(G(p), { robe: '#6A3FA0', gem: '#FFD400' }); const st = orbs(p, 6, GOLD);
  const mk = mkMorph(p, ['star', 'arch'], [0, c.brahmalok], GOLD, { stroke: '#FFFFFF', sw: 7 });
  const ap = pill(p, 'ADI PARV', 48, '#FFD400', INK), mh = pill(p, 'MAHARAJ MAHABHISH', 46, '#6A3FA0', '#FFFFFF'), bl = pill(p, 'BRAHMALOK', 56, GOLD, INK);
  s.upd = t => { const up = E.ioC(inv(c.maharaj, c.brahmalok + .4, t)); pp(k.g, lerp(420, 560, up), lerp(1290, 1090, up), t, c.l1, 1e9, .5, 0, 1.6, .2); k.upd(t, { look: .3 });
    pp(ap, 540, 450, t, c.l1, c.maharaj, 1); pp(mh, 540, 450, t, c.maharaj, c.brahmalok - .1, 1); pp(bl, 540, 450, t, c.brahmalok, 1e9, 1);
    st.forEach((o, i) => { const a = i / 6 * Math.PI * 2 + t; pp(o, 540 + 230 * Math.cos(a), 720 + 90 * Math.sin(a), t, c.punya + i * .08, c.brahmalok, 1); });
    vis(mk.e, t > c.punya - .1); mk.upd(t); tf(mk.e, 540, 700, Math.min(1, E.outB(inv(c.punya - .1, c.punya + .3, t))) * lerp(.9, 1.6, inv(c.brahmalok - M, c.brahmalok, t)), undefined, t < c.brahmalok - M ? 10 * Math.sin(t * 2) : 0); };
}
// S2 Brahma's court: Ganga ji arrives, the wind, all lower their gaze — except Mahabhish
{ const s = scene('url(#skyDev)', 540, 900); const p = s.g; const R = rays(p, 540, 760, '#FFFFFF', .4); cloudRow(p, 1230, 9, 70);
  el('rect', { x: -60, y: 1290, width: 1200, height: 700, fill: '#E8DDF7' }, p);
  const b = Brahma(G(p)); const gg = Ganga(G(p)); const d1 = King(G(p), { robe: '#C0392B', gem: '#2E6FD8', mustache: false, skin: '#E0A878' }); const d2 = King(G(p), { robe: '#2E7D5B', gem: RUBY, skin: '#D69A6A' }); const mb = King(G(p), { robe: '#6A3FA0', gem: '#FFD400' });
  const wind = [0, 1, 2, 3].map(i => drawLine(p, `M${-40} ${1000 + i * 55} Q300 ${960 + i * 55} 560 ${1010 + i * 55}`, '#FFFFFF', 7));
  const mk = mkMorph(p, ['wave', 'eye'], [0, c.dekhte], '#FFFFFF', { stroke: '#2E6FD8', sw: 7 }); const iris = el('circle', { r: 30, fill: RUBY }, p);
  const pb = pill(p, 'BRAHMA KI SABHA', 46, '#FFD400', INK), ph = pill(p, 'HAWA CHALI...', 46, '#FFFFFF', '#2E6FD8'), pj = pill(p, 'SABNE NAZAR JHUKA LI', 44, INK, '#FFFFFF'), pm = pill(p, 'PAR MAHABHISH DEKHTE RAHE', 40, RUBY, '#FFFFFF');
  const tg = tag(p, 'DEVI GANGA', '#3A8DDE'), tm = tag(p, 'MAHABHISH', '#6A3FA0');
  s.upd = t => { R(t); divine(b.g, 540, 880, t, c.sc[2] + .05, 1e9, .38); b.upd(t);
    divine(gg.g, 210, 1300, t, c.ganga2 - .3, 1e9, .5); gg.upd(t); pp(tg, 210, 1480, t, c.ganga2, 1e9, .9);
    const bowd = t > c.jhuka - .2 ? 9 * inv(c.jhuka - .2, c.jhuka + .3, t) : 0;
    [[d1, 470], [d2, 660]].forEach(([d, x]) => { pp(d.g, x, 1300, t, c.sc[2] + .2, 1e9, .44, 0, 1.6, .2); d.upd(t, { closed: t > c.jhuka - .2 ? 1 : 0, bow: bowd, look: -.5 }); });
    pp(mb.g, 880, 1300, t, c.sc[2] + .3, 1e9, .44, 0, 1.6, .2); mb.upd(t, { look: -1 }); pp(tm, 880, 1480, t, c.mahab2, 1e9, .9);
    wind.forEach((w, i) => { const on = t > c.hawa - .1 && t < c.sab; vis(w, on); drawAt(w, t, c.hawa + i * .12, .5); w.setAttribute('opacity', f3(1 - inv(c.sab - .5, c.sab, t))); });
    const on = t > c.hawa - .1; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, lerp(300, 880, inv(c.dekhte - M, c.dekhte, t)), lerp(640, 600, inv(c.dekhte - M, c.dekhte, t)), Math.min(1, E.outB(inv(c.hawa - .1, c.hawa + .3, t))) * lerp(1, .8, inv(c.dekhte - M, c.dekhte, t)), undefined, t < c.dekhte - M ? 6 * Math.sin(t * 5) : 0);
    vis(iris, t > c.dekhte); Tf(iris, `translate(${f3(880 - 12)} 600) scale(${f3(E.outB(inv(c.dekhte, c.dekhte + .3, t)) * .8)})`);
    pp(pb, 540, 450, t, c.sabha - .1, c.hawa - .1, 1); pp(ph, 540, 450, t, c.hawa, c.sab - .1, 1); pp(pj, 540, 450, t, c.sab, c.par2 - .1, 1); pp(pm, 540, 450, t, c.par2, 1e9, 1); };
}
// S3 the curse: be born as a human on earth
{ const s = scene('url(#skyWar)', 540, 900); const p = s.g; hl(p, 540, 1000, 460, 'haloR');
  el('path', { d: 'M-60 1290 Q540 1220 1140 1290 L1140 2000 L-60 2000Z', fill: '#3A1220' }, p);
  const b = Brahma(G(p)); const mk = mkMorph(p, ['ring', 'drop'], [0, c.manushya], '#E23B3B', { stroke: '#FFFFFF', sw: 6 }); const ea = Earth(p); const k = King(G(p), { robe: '#6A3FA0', gem: '#FFD400' });
  const ps = pill(p, 'SHRAAP!', 58, RUBY, '#FFFFFF'), pm = pill(p, 'MANUSHYA BANKE JANM', 46, '#FFFFFF', INK);
  s.upd = t => { divine(b.g, 540, 1300, t, c.sc[3] + .05, 1e9, .66); b.upd(t);
    pp(ps, 540, 450, t, c.shraap - .1, c.manushya - .1, 1); pp(pm, 540, 450, t, c.manushya, 1e9, 1);
    const on = t > c.shraap - .1; vis(mk.e, on); mk.upd(t); const dn = E.inQ(inv(c.dharti3, c.janm3, t));
    if (on) tf(mk.e, 820, lerp(600, 760, dn), Math.min(1, E.outB(inv(c.shraap - .1, c.shraap + .3, t))) * .75 * (1 - .5 * dn)); mk.e.setAttribute('fill', cmix('#E23B3B', '#9FD3FF', inv(c.manushya - M, c.manushya, t)));
    vis(k.g, t > c.manushya - .1); tf(k.g, 220, lerp(640, 840, dn), .26 * Math.min(1, E.outB(inv(c.manushya - .1, c.manushya + .3, t))) * (1 - .4 * dn), undefined, 10 * Math.sin(t * 3)); k.upd(t);
    pp(ea, 820, 820, t, c.dharti3 - .2, 1e9, .9); };
}
// S4 Mahabhish chooses Raja Prateep as father; Ganga ji promises to mother the cursed Vasus
{ const s = scene('url(#skyDawn)', 540, 900); const p = s.g; const R = rays(p, 540, 900, '#FFD98A', .3); hills(p, 1300, '#F2D7A0', '#E9C584');
  const pr = King(G(p), { robe: '#8E2C48', gem: RUBY, beard: '#F2EFE8', hair: '#DCD6CA' }); const gg = Ganga(G(p)); const vs = orbs(p, 8, '#9FD3FF');
  const orb = G(p); el('circle', { r: 46, fill: 'url(#haloG)' }, orb); el('circle', { r: 18, fill: GOLD }, orb);
  const mk = mkMorph(p, ['circle', 'crown', 'scroll'], [0, c.putra4, c.vachan4], GOLD, { stroke: '#FFFFFF', sw: 7 }); const vt = G(p); TX(vt, 0, 14, 'VACHAN', 46, INK);
  const pp1 = pill(p, 'RAJA PRATEEP KA PUTRA', 44, '#8E2C48', '#FFFFFF'), pp2 = pill(p, '8 SHRAAPIT VASU', 46, '#3A8DDE', '#FFFFFF');
  const t1 = tag(p, 'RAJA PRATEEP', '#8E2C48'), t2 = tag(p, 'DEVI GANGA', '#3A8DDE');
  s.upd = t => { R(t); pp(pr.g, 260, 1300, t, c.prateep4 - .3, 1e9, .55, 0, 1.6, .2); pr.upd(t, { look: .4 }); pp(t1, 260, 1480, t, c.prateep4, 1e9, .9);
    const mv = E.ioC(inv(c.l4, c.prateep4 + .2, t)); vis(orb, t < c.putra4); tf(orb, lerp(540, 260, mv), lerp(560, 780, mv), 1 - inv(c.putra4 - .3, c.putra4, t));
    pp(pp1, 540, 450, t, c.putra4 - .1, c.udhar, 1); divine(gg.g, 800, 1300, t, c.udhar - .2, 1e9, .55); gg.upd(t); pp(t2, 800, 1480, t, c.ganga4, 1e9, .9);
    vs.forEach((o, i) => { const a = i / 8 * Math.PI * 2 + t * .8; pp(o, 800 + 200 * Math.cos(a), 1000 + 120 * Math.sin(a), t, c.vasuon + i * .06, 1e9, 1); }); pp(pp2, 540, 450, t, c.vasuon, 1e9, 1);
    const on = t > c.putra4 - M - .1; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, lerp(260, 540, inv(c.vachan4 - M, c.vachan4, t)), lerp(700, 640, inv(c.vachan4 - M, c.vachan4, t)), Math.min(1, E.outB(inv(c.putra4 - M - .1, c.putra4 - M + .3, t))) * (t > c.vachan4 - M ? lerp(.7, 1, inv(c.vachan4 - M, c.vachan4, t)) : .7));
    pp(vt, 540, 640, t, c.vachan4 + .05, 1e9, 1); };
}
// S5 Prateep's words to young Shantanu
{ const s = scene('#3A2340', 540, 900); const p = s.g; for (const x of [90, 990]) { el('rect', { x: x - 40, y: 300, width: 80, height: 1000, fill: '#5A3560' }, p); el('rect', { x: x - 56, y: 300, width: 112, height: 36, fill: GOLDD }, p); }
  el('path', { d: 'M130 360 Q540 140 950 360', fill: 'none', stroke: GOLDD, 'stroke-width': 18 }, p); el('rect', { x: -60, y: 1290, width: 1200, height: 700, fill: '#2A1830' }, p); hl(p, 540, 640, 330);
  const pr = King(G(p), { robe: '#8E2C48', gem: RUBY, beard: '#F2EFE8', hair: '#DCD6CA' }); const sh = King(G(p), { robe: '#2E7D5B', gem: RUBY, mustache: false });
  const mk = mkMorph(p, ['bubble', 'lotus', 'ring', 'qmark'], [0, c.divya, c.vivaah5, c.prashn5], '#FFFFFF', { stroke: GOLD, sw: 7 }); const x = redX(p, 1.1);
  const p1 = pill(p, 'DIVYA STRI MILEGI', 46, '#F48FB1', INK), p2 = pill(p, 'VIVAAH KARNA', 48, GOLD, INK), p3 = pill(p, 'KOI PRASHN NAHI!', 48, RUBY, '#FFFFFF');
  const t1 = tag(p, 'RAJA PRATEEP', '#8E2C48'), t2 = tag(p, 'SHANTANU', '#2E7D5B');
  s.upd = t => { pp(pr.g, 270, 1300, t, c.sc[5] + .1, 1e9, .56, 0, 1.6, .2); pr.upd(t, { look: .5 }); pp(t1, 270, 1480, t, c.l5, 1e9, .9);
    pp(sh.g, 810, 1300, t, c.shantanu5 - .3, 1e9, .54, 0, 1.6, .2); sh.upd(t, { look: -.5 }); pp(t2, 810, 1480, t, c.shantanu5, 1e9, .9);
    const on = t > c.kaha - M - .2; vis(mk.e, on); mk.upd(t); const col = t < c.divya - M ? '#FFFFFF' : t < c.vivaah5 - M ? '#F48FB1' : t < c.prashn5 - M ? GOLD : RUBY; mk.e.setAttribute('fill', col);
    if (on) tf(mk.e, 540, 650, Math.min(1, E.outB(inv(c.kaha - M - .2, c.kaha - M + .2, t))) * 1.15);
    pp(x, 540, 650, t, c.mat, 1e9, 1.1); pp(p1, 540, 450, t, c.divya, c.vivaah5 - .1, 1); pp(p2, 540, 450, t, c.vivaah5, c.prashn5 - .1, 1); pp(p3, 540, 450, t, c.prashn5, 1e9, 1); };
}
// S6 Ganga's bank: Shantanu meets a radiant woman — Devi Ganga
{ const s = scene('url(#skyDawn)', 540, 900); const p = s.g; const R = rays(p, 760, 800, '#FFE3A6', .35);
  el('path', { d: 'M-60 1150 Q540 1100 1140 1150 L1140 2000 L-60 2000Z', fill: '#7CC2F0' }, p); const wl = [0, 1, 2].map(() => el('path', { d: SH.wave, fill: '#A8DBFA', opacity: .8 }, p)); el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: '#D9C08A' }, p);
  const sh = King(G(p), { robe: '#2E7D5B', gem: RUBY, mustache: false }); const gg = Ganga(G(p)); const sp = orbs(p, 5, '#FFFFFF');
  const mk = mkMorph(p, ['wave', 'heart'], [0, c.mulaqat], '#3A8DDE', { stroke: '#FFFFFF', sw: 7 });
  const p1 = pill(p, 'GANGA KE KINAARE', 48, '#3A8DDE', '#FFFFFF'), p2 = pill(p, 'DEVI GANGA', 56, '#FFFFFF', '#3A8DDE'), t1 = tag(p, 'SHANTANU', '#2E7D5B');
  s.upd = t => { R(t); wl.forEach((w, i) => Tf(w, `translate(${f3(200 + i * 330 + 20 * Math.sin(t * 2 + i))} ${1190 + i * 30}) scale(.8 .5)`));
    pp(sh.g, 290, 1300, t, c.shantanu6 - .3, 1e9, .58, 0, 1.6, .2); sh.upd(t, { look: .8 }); pp(t1, 290, 1480, t, c.shantanu6, 1e9, .9);
    divine(gg.g, 790, 1300, t, c.mulaqat, 1e9, .6); gg.upd(t); sp.forEach((o, i) => pp(o, 700 + (i % 3) * 90, 760 + i * 55, t, c.sundar + i * .1, 1e9, .8 + .2 * Math.sin(t * 6 + i)));
    pp(p1, 540, 450, t, c.l6, c.devi6 - .1, 1); pp(p2, 540, 450, t, c.devi6, 1e9, 1);
    mk.upd(t); mk.e.setAttribute('fill', cmix('#3A8DDE', RUBY, inv(c.mulaqat - M, c.mulaqat, t))); tf(mk.e, 540, 640, Math.min(1, E.outB(inv(c.l6, c.l6 + .4, t))) * .9); };
}
// S7 Ganga ji's condition: stop me or question me and I leave that instant
{ const s = scene('url(#skyDusk)', 540, 900); const p = s.g;
  el('path', { d: 'M-60 1150 Q540 1100 1140 1150 L1140 2000 L-60 2000Z', fill: '#4A6FA8' }, p); el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: '#8C7A5A' }, p);
  const sh = King(G(p), { robe: '#2E7D5B', gem: RUBY, mustache: false }); const gg = Ganga(G(p));
  const mk = mkMorph(p, ['scroll', 'qmark', 'wave'], [0, c.prashn7, c.chali], '#FFFFFF', { stroke: GOLD, sw: 7 }); const st = G(p); TX(st, 0, 16, 'SHART', 50, RUBY);
  const ic = G(p); const hand = G(ic); el('path', { d: 'M-40 60 L-40 -30 L-24 -30 L-24 -70 L-8 -70 L-8 -80 L8 -80 L8 -70 L24 -70 L24 -40 L40 -40 L40 60Z', fill: '#FFFFFF', stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }, hand); TX(hand, 0, 110, 'ROKA', 34, '#FFFFFF');
  const p1 = pill(p, 'VIVAAH SE PEHLE: SHART', 44, '#FFD400', INK), p2 = pill(p, 'TOH USI KSHAN CHALI JAAUNGI!', 38, RUBY, '#FFFFFF');
  s.upd = t => { pp(sh.g, 280, 1300, t, c.sc[7] + .1, 1e9, .58, 0, 1.6, .2); sh.upd(t, { look: .8 });
    const fade = t > c.chali ? 1 - .7 * inv(c.chali, c.chali + .8, t) : 1; divine(gg.g, 790, 1300, t, c.sc[7] + .05, 1e9, .6); gg.g.setAttribute('opacity', f3(+gg.g.getAttribute('opacity') * fade)); gg.upd(t);
    pp(p1, 540, 450, t, c.l7, c.toh - .1, 1); pp(p2, 540, 450, t, c.toh, 1e9, 1);
    const on = t > c.shart7 - .3; vis(mk.e, on); mk.upd(t); mk.e.setAttribute('fill', t < c.prashn7 - M ? '#FFFFFF' : t < c.chali - M ? RUBY : cmix(RUBY, '#3A8DDE', inv(c.chali - M, c.chali, t)));
    if (on) tf(mk.e, t < c.rokenge ? 540 : 620, 660, Math.min(1, E.outB(inv(c.shart7 - .3, c.shart7, t))) * .95); pp(st, 540, 660, t, c.shart7, c.rokenge, 1);
    pp(hand, 300, 660, t, c.rokenge, c.chali, .9); if (t > c.chali - M) tf(mk.e, lerp(620, 790, inv(c.chali - M, c.chali + .4, t)), lerp(660, 1150, inv(c.chali - M, c.chali + .4, t)), .95 * (1 - .3 * inv(c.chali - M, c.chali + .4, t))); };
}
// S8 CTA + teaser: what did this condition cost?
{ const s = scene('#FFD400', 540, 1000); const p = s.g; const R = rays(p, 540, 960, '#FFFFFF', .3);
  const ky = G(p); big(ky, 'WHYSPLAINED', 104, INK, '#FFFFFF');
  const bt = mkMorph(p, ['circle', 'button'], [0, c.sub], RUBY, { stroke: '#FFFFFF', sw: 8 }); const btx = G(p); TX(btx, 0, 20, 'SUBSCRIBE', 54, '#FFFFFF');
  const hand = G(p); el('path', { d: 'M0 0 L0 -70 Q0 -88 16 -88 Q32 -88 32 -70 L32 -20 L80 -14 Q104 -10 100 16 L92 80 Q88 100 66 100 L18 100 Q0 100 -10 84 L-46 24 Q-56 6 -40 -2 Q-26 -8 -14 6Z', fill: '#FFFFFF', stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' }, hand);
  const tz = G(p); big(tz, 'AGLE SHORT MEIN:', 50, INK, '#FFFFFF'); const tz2 = G(p); big(tz2, 'IS SHART KI KEEMAT?', 60, RUBY, '#FFFFFF');
  s.upd = t => { R(t); pp(ky, 540, 640, t, c.brand, 1e9, 1);
    const on = t > c.sub - M - .2; vis(bt.e, on); bt.upd(t); const press = t > c.tap && t < c.tap + .18 ? .92 : 1; if (on) tf(bt.e, 540, 860, Math.min(1, E.outB(inv(c.sub - M - .2, c.sub - M + .2, t))) * press);
    bt.e.setAttribute('fill', t > c.tap ? '#8A8A8A' : RUBY); pp(btx, 540, 860, t, c.sub, 1e9, press); btx.firstChild.textContent = t > c.tap ? 'SUBSCRIBED' : 'SUBSCRIBE';
    const hx = lerp(860, 640, E.ioC(inv(c.sub, c.tap, t))), hy = lerp(1100, 900, E.ioC(inv(c.sub, c.tap, t))); pp(hand, hx, hy, t, c.sub, c.agle + .3, 1);
    pp(tz, 540, 1110, t, c.agle, 1e9, 1); pp(tz2, 540, 1210, t, c.shart8 - .1, 1e9, 1); };
}
// S9 closing: one promise becomes a lifelong test
{ const s = scene('url(#skyDusk)', 540, 900); const p = s.g; const R = rays(p, 540, 760, '#FFE3A6', .25); hl(p, 540, 760, 380);
  el('path', { d: 'M-60 1290 Q540 1230 1140 1290 L1140 2000 L-60 2000Z', fill: '#2E2347' }, p);
  const mk = mkMorph(p, ['ring', 'scroll', 'hourglass'], [0, c.vachan9, c.pariksha], GOLD, { stroke: '#FFFFFF', sw: 7 });
  const p1 = pill(p, 'EK VACHAN...', 52, '#FFFFFF', INK), p2 = pill(p, 'ZINDAGI KI PARIKSHA', 50, GOLD, INK);
  const br = G(p); big(br, 'WHYSPLAINED', 64, '#FFD400', '#000000'); const ep = pill(p, 'EP-5', 44, RUBY, '#FFFFFF');
  s.upd = t => { R(t); mk.upd(t); tf(mk.e, 540, 760, Math.min(1, E.outB(inv(c.sc[9], c.sc[9] + .5, t))) * 1.7, undefined, t > c.pariksha ? 180 * E.ioC(inv(c.pariksha + .4, c.pariksha + 1.2, t)) : 0);
    pp(p1, 540, 450, t, c.vachan9 - .2, c.zindagi - .1, 1); pp(p2, 540, 450, t, c.zindagi, 1e9, 1);
    pp(br, 540, 1600, t, c.end + .3, 1e9, 1); pp(ep, 540, 1700, t, c.end + .5, 1e9, 1); };
}

// ---------- captions
const CAP = G(S, { opacity: .9 }); const pages = []; { let cur = []; const W = c.words;
  const flush = () => { if (cur.length) pages.push(cur); cur = []; };
  W.forEach(w => { const s = cur.map(x => x.w).join(' '); if (cur.length && (cur.length >= 3 || (s + ' ' + w.w).length > 16 || cur[cur.length - 1].line !== w.line)) flush(); cur.push(w); if (/[,.?!:]$/.test(w.w)) flush(); }); flush(); }
const capEls = pages.map(pg => { const g = G(CAP); const str = pg.map(w => w.w.replace(/\.\.\.$/, '').toUpperCase()); const sz = 44; const ws = str.map(s => meas(`900 ${sz}px Poppins`, s)); const gap = 14, tot = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  el('rect', { x: -tot / 2 - 22, y: -sz * .95, width: tot + 44, height: sz * 1.5, rx: 18, fill: '#000000', opacity: .38 }, g); let x = -tot / 2; const ts = str.map((s, i) => { const e = TX(g, x + ws[i] / 2, 0, s, sz, '#FFFFFF'); e.setAttribute('stroke', '#000000'); e.setAttribute('stroke-width', 2); x += ws[i] + gap; return e; }); return { g, ts }; });
function caps(t) { pages.forEach((pg, i) => { const t0 = pg[0].s, t1 = i + 1 < pages.length ? Math.min(pages[i + 1][0].s - .05, pg[pg.length - 1].e + .6) : pg[pg.length - 1].e + .6; const on = t >= t0 - .05 && t < t1 && !THUMB; vis(capEls[i].g, on);
  if (on) { Tf(capEls[i].g, 'translate(540 1385)'); pg.forEach((w, k) => capEls[i].ts[k].setAttribute('fill', t >= w.s && t < (pg[k + 1] ? pg[k + 1].s : t1) ? '#FFD400' : '#FFFFFF')); } }); }

if (THUMB) { const p = G(S); el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#13244A' }, p);
  hl(p, 540, 1120, 430, 'haloB');
  const gg = Ganga(G(p)); tf(gg.g, 540, 1440, .66); gg.upd(.3);
  const ep = pill(p, 'EP-5', 40, RUBY, '#FFFFFF'); tf(ep, 540, 500, 1);
  TX(p, 540, 625, 'GANGA JI KI', 64, '#FFFFFF');
  TX(p, 540, 765, 'EK SHART', 150, '#FFD400');
  TX(p, 540, 1700, 'WHYSPLAINED', 48, '#FFFFFF').setAttribute('opacity', .8); }
window.renderAt = t => { if (THUMB) { SC.forEach(s => vis(s.g, false)); caps(-9); return; } SC.forEach((s, i) => { const t0 = c.sc[i], t1 = i + 1 < SC.length ? c.sc[i + 1] + WIPE : 1e9; const on = t >= t0 && t < t1; vis(s.g, on);
    if (!on) return; if (i > 0) { s.g.setAttribute('clip-path', `url(#${s.id})`); s.circ.setAttribute('r', f3(2300 * E.ioC(inv(t0, t0 + WIPE, t)))); }
    s.upd(t); });
  caps(t); };
window.renderAt(0); window.__ready = true;
})();
