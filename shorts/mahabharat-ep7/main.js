// Mahabharat EP-7: Devavrat gives up the throne and takes the vow -> Bhishm. Uses the fixed CAST (cast.part.js).
(async function () {
await Promise.all(['900 40px Poppins', '700 40px Poppins'].map(f => document.fonts.load(f)));
const J = await (await fetch('/demos/vyas7/words.json')).json();
const { buildCues } = await import('/demos/vyas7/cues.mjs');
const c = buildCues(J);
window.DEMO = { width: 1080, height: 1920, fps: 30, duration: c.D };
const THUMB = new URLSearchParams(location.search).get('thumb') === '1';

Object.assign(SH, {
  tear: 'M0 -125 Q34 -62 58 -12 Q74 52 0 74 Q-74 52 -58 -12 Q-34 -62 0 -125Z',
});
function stars(p, n, seed, h = 1100) { for (let i = 0; i < n; i++) { const r = rng(seed + i); el('circle', { cx: r() * 1080, cy: r() * h, r: 1.5 + r() * 3, fill: '#FFFFFF', opacity: .3 + r() * .6 }, p); } }
function river(p, y, col = '#3E7FC0', col2 = '#6FA6DA') { el('path', { d: `M-60 ${y} Q540 ${y - 40} 1140 ${y} L1140 ${y + 220} L-60 ${y + 220}Z`, fill: col }, p); const w = [0, 1, 2].map(() => el('path', { d: SH.wave, fill: col2, opacity: .8 }, p)); return t => w.forEach((e, i) => Tf(e, `translate(${f3(200 + i * 330 + 20 * Math.sin(t * 1.5 + i))} ${y + 50 + i * 45}) scale(.8 .45)`)); }
function bank(p, col) { el('path', { d: 'M-60 1300 Q300 1270 560 1300 L560 2000 L-60 2000Z', fill: col }, p); }
function boat(p) { const g = G(p); el('path', { d: 'M-190 -40 Q0 50 190 -40 L170 -70 Q0 -20 -170 -70Z', fill: '#8C5A34', stroke: '#5E3A20', 'stroke-width': 6, 'stroke-linejoin': 'round' }, g); el('path', { d: 'M-150 -50 Q0 -6 150 -50', fill: 'none', stroke: '#B07A45', 'stroke-width': 6 }, g); return g; }
function hut(p, x, y, s) { const g = G(p); el('rect', { x: -110, y: -150, width: 220, height: 150, fill: '#B98A55' }, g); el('path', { d: 'M-150 -140 L0 -260 L150 -140Z', fill: '#7A5236' }, g); el('rect', { x: -30, y: -90, width: 60, height: 90, fill: '#4A2E1A' }, g); tf(g, x, y, s); return g; }
function hall(p) { for (const x of [90, 990]) { el('rect', { x: x - 40, y: 300, width: 80, height: 1000, fill: '#5A3560' }, p); el('rect', { x: x - 56, y: 300, width: 112, height: 36, fill: GOLDD }, p); }
  el('path', { d: 'M130 360 Q540 140 950 360', fill: 'none', stroke: GOLDD, 'stroke-width': 18 }, p); el('rect', { x: -60, y: 1290, width: 1200, height: 700, fill: '#2A1830' }, p); }
const orb = (p, col = '#FFE7A3', r = 1) => { const g = G(p); el('circle', { r: 40 * r, fill: 'url(#haloG)' }, g); el('circle', { r: 15 * r, fill: col }, g); return g; };
const mtag = (p, k) => tag(p, CAST[k].name, CAST[k].col);
const pop1 = (t, a, b) => Math.min(1, E.outB(inv(a, b, t)));

// ---------- SCENES
// S0 hook: a prince gave up his kingdom… and every comfort. Why?
{ const s = scene('url(#skyDusk)'); const p = s.g; const R = rays(p, 540, 900, '#FFE3A6', .25); hall(p); hl(p, 540, 900, 380);
  const dv = cast('devavrat', p); const x1 = redX(p, 1.1), x2 = redX(p, 1.1);
  const mk = mkMorph(p, ['crown', 'heart', 'qmark'], [0, c.sukh, c.kyun0], GOLD, { stroke: '#FFFFFF', sw: 7 }); const qd = el('circle', { r: 20, fill: RUBY, stroke: '#FFFFFF', 'stroke-width': 6 }, p);
  const p0 = pill(p, 'EK RAAJKUMAR', 52, '#FFD400', INK), p1 = pill(p, 'RAAJYA CHHODA', 52, '#FFFFFF', INK), p2 = pill(p, 'SUKH BHI!', 56, RUBY, '#FFFFFF'), p3 = pill(p, 'KYUN?', 64, '#FFD400', INK);
  s.upd = t => { R(t); pp(dv.g, 540, 1300, t, .05, 1e9, .62, 0, 1.6, .2); dv.upd(t, { closed: t > c.chhoda ? .6 : 0 });
    const on = t > c.raajya - .3; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 640, pop1(t, c.raajya - .3, c.raajya + .1) * (t < c.kyun0 - M ? .75 : .95));
    mk.e.setAttribute('fill', t < c.sukh - M ? GOLD : t < c.kyun0 - M ? cmix(GOLD, '#F48FB1', inv(c.sukh - M, c.sukh, t)) : RUBY);
    pp(x1, 540, 640, t, c.chhoda, c.sukh - M, 1); pp(x2, 540, 640, t, c.sukh + .3, c.kyun0 - M, 1);
    vis(qd, t > c.kyun0 - .1); tf(qd, 540, 640 + 95 * .95, E.outB(inv(c.kyun0 - .1, c.kyun0 + .3, t)) * .95);
    pp(p0, 540, 450, t, .1, c.chhoda - .1, 1); pp(p1, 540, 450, t, c.chhoda, c.sukh - .1, 1); pp(p2, 540, 450, t, c.sukh, c.kyun0 - .1, 1); pp(p3, 540, 450, t, c.kyun0, 1e9, 1); };
}
// S1 who: Devavrat, son of Shantanu and Ganga, crown prince of Hastinapur
{ const s = scene('#3A2340', 540, 900); const p = s.g; hall(p); hl(p, 540, 800, 360);
  const sh = cast('shantanu', p), gg = cast('ganga', p), dv = cast('devavrat', p); const ts = mtag(p, 'shantanu'), tg = mtag(p, 'ganga'), td = mtag(p, 'devavrat');
  const mk = mkMorph(p, ['circle', 'crown'], [0, c.yuvraaj1], GOLD, { stroke: '#FFFFFF', sw: 7 });
  const p1 = pill(p, 'HASTINAPUR KE YUVRAAJ', 46, '#FFD400', INK);
  s.upd = t => { pp(dv.g, 540, 1300, t, c.devavrat1 - .3, 1e9, .55, 0, 1.6, .2); dv.upd(t); pp(td, 540, 1480, t, c.devavrat1, 1e9, .9);
    pp(sh.g, 190, 1300, t, c.shantanu1 - .2, 1e9, .45, 0, 1.6, .2); sh.upd(t, { look: .6 }); pp(ts, 190, 1560, t, c.shantanu1, 1e9, .8);
    divine(gg.g, 890, 1300, t, c.ganga1 - .2, 1e9, .45); gg.upd(t); pp(tg, 890, 1560, t, c.ganga1, 1e9, .8);
    pp(p1, 540, 450, t, c.hast1, 1e9, 1);
    const on = t > c.hast1 - .1; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 620, pop1(t, c.hast1 - .1, c.hast1 + .3) * .6, undefined, t > c.yuvraaj1 ? 0 : 10 * Math.sin(t * 3)); };
}
// S2 Yamuna bank: Shantanu meets Satyavati, wishes to marry her
{ const s = scene('url(#skyDawn)', 540, 900); const p = s.g; const R = rays(p, 760, 800, '#FFE3A6', .3); const rv = river(p, 1150); bank(p, '#D9C08A');
  const sh = cast('shantanu', p); const sv = cast('satyavati', p, { oar: true }); const bt = boat(p); const tsh = mtag(p, 'shantanu'), tsv = mtag(p, 'satyavati');
  const mk = mkMorph(p, ['wave', 'heart'], [0, c.vivaah2], '#3A8DDE', { stroke: '#FFFFFF', sw: 7 });
  const p0 = pill(p, 'ADI PARV', 48, '#FFD400', INK), p1 = pill(p, 'YAMUNA KA KINAARA', 48, '#3A8DDE', '#FFFFFF'), p2 = pill(p, 'VIVAAH KI ICHHA', 50, RUBY, '#FFFFFF');
  s.upd = t => { R(t); rv(t); pp(sh.g, 260, 1300, t, c.sc[2] + .1, 1e9, .55, 0, 1.6, .2); sh.upd(t, { look: .8 }); pp(tsh, 260, 1480, t, c.l2 + .4, 1e9, .9);
    const bx = lerp(1300, 790, E.outC(inv(c.yamuna - .4, c.mulaqat, t))), by = 1225 + 6 * Math.sin(t * 2);
    tf(sv.g, bx, by - 30, .48); sv.upd(t, { look: -.6 }); tf(bt, bx, by + 10, .85); pp(tsv, 790, 1480, t, c.satya2, 1e9, .9);
    pp(p0, 540, 450, t, c.l2, c.yamuna - .1, 1); pp(p1, 540, 450, t, c.yamuna, c.vivaah2 - .1, 1); pp(p2, 540, 450, t, c.vivaah2, 1e9, 1);
    mk.upd(t); tf(mk.e, 540, 640, pop1(t, c.yamuna, c.yamuna + .4) * .75); mk.e.setAttribute('fill', cmix('#3A8DDE', RUBY, inv(c.vivaah2 - M, c.vivaah2, t))); };
}
// S3 Nishadraj's condition: Satyavati's son must be king
{ const s = scene('url(#skyDusk)', 540, 900); const p = s.g; const rv = river(p, 1150, '#4A6FA8', '#6D8FC4'); el('rect', { x: -60, y: 1290, width: 1200, height: 700, fill: '#8C7A5A' }, p); hut(p, 900, 1180, .9);
  const nr = cast('nishadraj', p), sv = cast('satyavati', p); const tn = mtag(p, 'nishadraj'), tsv = mtag(p, 'satyavati'); const bb = orb(p, '#FFE7A3', 1.1);
  const mk = mkMorph(p, ['scroll', 'crown'], [0, c.raja3], '#FFFFFF', { stroke: GOLD, sw: 7 }); const st = G(p); TX(st, 0, 16, 'SHART', 48, RUBY);
  const p1 = pill(p, 'NISHADRAJ KI SHART', 48, '#3B4A8C', '#FFFFFF'), p2 = pill(p, 'SATYAVATI KA PUTRA = RAJA', 42, '#FFD400', INK);
  s.upd = t => { rv(t); pp(nr.g, 300, 1300, t, c.l3 + .2, 1e9, .58, 0, 1.6, .2); nr.upd(t, { look: .6 }); pp(tn, 300, 1480, t, c.nishad3, 1e9, .9);
    pp(sv.g, 760, 1300, t, c.sc[3] + .1, 1e9, .52, 0, 1.6, .2); sv.upd(t, { look: -.5 }); pp(tsv, 760, 1480, t, c.l3 + .3, 1e9, .9);
    pp(bb, 600, 1060, t, c.putra3, 1e9, 1); pp(p1, 540, 450, t, c.shart3 - .1, c.putra3 - .1, 1); pp(p2, 540, 450, t, c.putra3, 1e9, 1);
    const on = t > c.shart3 - .2; vis(mk.e, on); mk.upd(t); const mv = E.ioC(inv(c.raja3 - M, c.raja3 + .2, t));
    if (on) tf(mk.e, lerp(540, 600, mv), lerp(650, 960, mv), pop1(t, c.shart3 - .2, c.shart3 + .2) * lerp(.8, .4, mv)); mk.e.setAttribute('fill', t > c.raja3 - M ? cmix('#FFFFFF', GOLD, inv(c.raja3 - M, c.raja3, t)) : '#FFFFFF');
    pp(st, 540, 650, t, c.shart3, c.raja3 - M, .8); };
}
// S4 Shantanu can't accept — Devavrat is the heir — and grows silently sad
{ const s = scene('#1E2440', 540, 900); const p = s.g; hl(p, 540, 1000, 420, 'haloB'); stars(p, 30, 41, 900);
  el('path', { d: 'M-60 1300 Q540 1250 1140 1300 L1140 2000 L-60 2000Z', fill: '#151A30' }, p);
  const sh = cast('shantanu', p); const ts = mtag(p, 'shantanu');
  const mk = mkMorph(p, ['scroll', 'crown', 'tear'], [0, c.devavrat4, c.udaas], '#FFFFFF', { stroke: GOLD, sw: 7 }); const x = redX(p, .9); const dt = G(p); TX(dt, 0, 120, 'DEVAVRAT', 40, '#FFFFFF');
  const p1 = pill(p, 'SHART NAHI MAANI', 50, '#FFFFFF', INK), p2 = pill(p, 'YUVRAAJ TOH DEVAVRAT', 46, '#B23A2E', '#FFFFFF'), p3 = pill(p, 'CHUP-CHAAP UDAAS', 50, '#9FD3FF', INK);
  s.upd = t => { pp(sh.g, 540, 1310, t, c.sc[4] + .05, 1e9, .72, 0, 1.6, .2); sh.upd(t, { closed: t > c.chup4 ? .85 : 0, bow: t > c.chup4 ? 6 : 0 }); pp(ts, 540, 1480, t, c.l4 + .2, 1e9, .9);
    const on = t > c.l4 - .1; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 575, pop1(t, c.l4 - .1, c.l4 + .3) * .6);
    mk.e.setAttribute('fill', t < c.devavrat4 - M ? '#FFFFFF' : t < c.udaas - M ? GOLD : cmix(GOLD, '#9FD3FF', inv(c.udaas - M, c.udaas, t)));
    pp(x, 540, 575, t, c.maan, c.devavrat4 - M, .9); pp(dt, 540, 575, t, c.devavrat4, c.udaas - M, .9);
    pp(p1, 540, 450, t, c.maan, c.devavrat4 - .1, 1); pp(p2, 540, 450, t, c.devavrat4, c.chup4 - .1, 1); pp(p3, 540, 450, t, c.chup4, 1e9, 1); };
}
// S5 Devavrat learns why, goes to Nishadraj himself: "I give up my right to the throne"
{ const s = scene('url(#skyDusk)', 540, 900); const p = s.g; const rv = river(p, 1150, '#4A6FA8', '#6D8FC4'); el('rect', { x: -60, y: 1290, width: 1200, height: 700, fill: '#8C7A5A' }, p); hut(p, 950, 1180, .8);
  const dv = cast('devavrat', p), nr = cast('nishadraj', p); const td = mtag(p, 'devavrat'), tn = mtag(p, 'nishadraj');
  const mk = mkMorph(p, ['bulb', 'bubble', 'crown'], [0, c.kaha5, c.gaddi], '#FFFFFF', { stroke: GOLD, sw: 7 }); const x = redX(p, 1);
  const p1 = pill(p, 'KAARAN PATA CHALA', 48, '#FFD400', INK), p2 = pill(p, 'KHUD NISHADRAJ KE PAAS', 44, '#3B4A8C', '#FFFFFF'), p3 = pill(p, 'RAAJGADDI KA TYAAG', 48, RUBY, '#FFFFFF');
  s.upd = t => { rv(t); const walk = E.ioC(inv(c.khud, c.nishad5 + .3, t)); const bob = walk > 0 && walk < 1 ? 8 * Math.abs(Math.sin(t * 9)) : 0;
    pp(dv.g, lerp(200, 330, walk), 1300 - bob, t, c.sc[5] + .05, 1e9, .58, 0, 1.6, .2); dv.upd(t, { look: walk > .5 ? .7 : 0 }); pp(td, lerp(200, 330, walk), 1480, t, c.l5 + .3, 1e9, .9);
    pp(nr.g, 790, 1300, t, c.nishad5 - .2, 1e9, .58, 0, 1.6, .2); nr.upd(t, { look: -.6 }); pp(tn, 790, 1480, t, c.nishad5, 1e9, .9);
    const on = t > c.kaaran - .3; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 640, pop1(t, c.kaaran - .3, c.kaaran + .1) * .7); mk.e.setAttribute('fill', t > c.gaddi - M ? cmix('#FFFFFF', GOLD, inv(c.gaddi - M, c.gaddi, t)) : t < c.kaha5 - M ? '#FFE07A' : '#FFFFFF');
    pp(x, 540, 640, t, c.chhodta, 1e9, 1);
    pp(p1, 540, 450, t, c.kaaran, c.khud - .1, 1); pp(p2, 540, 450, t, c.khud, c.chhodta - .1, 1); pp(p3, 540, 450, t, c.chhodta, 1e9, 1); };
}
// S6 "And your sons? Will they never claim it?"
{ const s = scene('#3B3350', 540, 900); const p = s.g; hl(p, 540, 900, 400); el('rect', { x: -60, y: 1290, width: 1200, height: 700, fill: '#6E5C46' }, p);
  const nr = cast('nishadraj', p), dv = cast('devavrat', p); const tn = mtag(p, 'nishadraj'), td = mtag(p, 'devavrat'); const fut = [0, 1, 2].map(() => orb(p, '#9FD3FF', .9));
  const mk = mkMorph(p, ['bubble', 'qmark'], [0, c.putra6], '#FFFFFF', { stroke: '#3B4A8C', sw: 7 }); const qd = el('circle', { r: 20, fill: '#FFFFFF', stroke: '#3B4A8C', 'stroke-width': 6 }, p);
  const p1 = pill(p, 'AUR AAPKE PUTRA?', 52, '#FFD400', INK), p2 = pill(p, 'WOH ADHIKAAR MAANGENGE?', 44, '#3B4A8C', '#FFFFFF');
  s.upd = t => { pp(nr.g, 290, 1300, t, c.sc[6] + .05, 1e9, .6, 0, 1.6, .2); nr.upd(t, { look: .7, angry: t > c.kya6 }); pp(tn, 290, 1480, t, c.l6 + .2, 1e9, .9);
    pp(dv.g, 790, 1300, t, c.sc[6] + .1, 1e9, .6, 0, 1.6, .2); dv.upd(t, { look: -.6 }); pp(td, 790, 1480, t, c.l6 + .4, 1e9, .9);
    fut.forEach((o, i) => pp(o, 680 + i * 110, 820 + 10 * Math.sin(t * 3 + i), t, c.putra6 + i * .12, 1e9, 1));
    const on = t > c.l6 - .1; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 400, 640, pop1(t, c.l6 - .1, c.l6 + .3) * .75); vis(qd, t > c.putra6 - .1); tf(qd, 400, 640 + 95 * .75, E.outB(inv(c.putra6 - .1, c.putra6 + .3, t)) * .75);
    pp(p1, 540, 450, t, c.putra6 - .1, c.kya6 - .1, 1); pp(p2, 540, 450, t, c.kya6, 1e9, 1); };
}
// S7 the vow that shook the three worlds: lifelong brahmacharya
{ const s = scene('url(#skyWar)', 540, 900); const p = s.g; const W = G(p);
  const sw = G(W); for (let i = 0; i < 7; i++) { const cl = el('path', { d: SH.cloud, fill: '#F2D7E8' }, sw); tf(cl, 80 + i * 160, 250 + (i % 2) * 40, 1.1, .6); }
  el('path', { d: 'M-60 1300 Q540 1230 1140 1300 L1140 1560 L-60 1560Z', fill: '#5A3A2A' }, W); el('rect', { x: -60, y: 1560, width: 1200, height: 400, fill: '#1E0E14' }, W);
  for (let i = 0; i < 6; i++) el('path', { d: `M${100 + i * 180} 1600 l30 60 l-20 40 l40 70`, fill: 'none', stroke: '#E2572B', 'stroke-width': 6 }, W);
  const l1 = pill(W, 'SWARG', 34, '#FFFFFF', INK), l2 = pill(W, 'PRITHVI', 34, '#4FB06D', '#FFFFFF'), l3 = pill(W, 'PAATAL', 34, '#E2572B', '#FFFFFF');
  const dv = cast('devavrat', p); const td = mtag(p, 'devavrat'); const glow = hl(p, 540, 1000, 1, 'haloG');
  const mk = mkMorph(p, ['circle', 'flame1'], [0, c.pratigya7], '#FFB23A', { stroke: '#FFFFFF', sw: 7 }); const flash = el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#FFFFFF' }, p);
  const p1 = pill(p, 'BHEESHAN PRATIGYA', 50, '#FFD400', INK), p2 = pill(p, 'AAJEEVAN BRAHMACHARYA!', 46, RUBY, '#FFFFFF');
  s.upd = t => { const sh = t > c.kaanp - .1 ? Math.exp(-(t - c.kaanp) * 1.2) : 0; Tf(W, `translate(${f3(14 * sh * Math.sin(t * 47))} ${f3(10 * sh * Math.sin(t * 61))})`);
    pp(l1, 140, 330, t, c.teeno, 1e9, 1); pp(l2, 140, 1360, t, c.teeno + .15, 1e9, 1); pp(l3, 140, 1820, t, c.teeno + .3, 1e9, 1);
    glow.setAttribute('r', f3(1 + 420 * inv(c.main7 - .3, c.aajeevan + .3, t))); glow.setAttribute('opacity', .45);
    pp(dv.g, 540, 1300, t, c.sc[7] + .05, 1e9, .6, 0, 1.6, .2); dv.upd(t, { closed: t > c.main7 && t < c.brahm + .6 ? .7 : 0 }); pp(td, 540, 1480, t, c.l7 + .2, 1e9, .9);
    const on = t > c.pratigya7 - M - .2; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 620, pop1(t, c.pratigya7 - M - .2, c.pratigya7 - M + .2) * (t > c.aajeevan ? .7 : .55) * (1 + .05 * Math.sin(t * 14)));
    flash.setAttribute('opacity', f3(t > c.aajeevan ? .55 * Math.exp(-(t - c.aajeevan) * 4) : 0));
    pp(p1, 540, 450, t, c.pratigya7, c.aajeevan - .1, 1); pp(p2, 540, 450, t, c.aajeevan, 1e9, 1); };
}
// S8 flowers from the gods; the name Bhishm
{ const s = scene('url(#skyDawn)', 540, 900); const p = s.g; const R = rays(p, 540, 300, '#FFFFFF', .35); for (let i = 0; i < 7; i++) { const cl = el('path', { d: SH.cloud, fill: '#FFFFFF' }, p); tf(cl, 80 + i * 160, 230 + (i % 2) * 40, 1.1, .6); }
  el('path', { d: 'M-60 1300 Q540 1240 1140 1300 L1140 2000 L-60 2000Z', fill: '#E9C584' }, p);
  const dv = cast('devavrat', p); const td = mtag(p, 'devavrat'); const tb = tag(p, 'BHISHM', '#B23A2E');
  const pet = Array.from({ length: 34 }, (_, i) => { const g = G(p); const col = ['#F48FB1', '#FFD400', '#FFFFFF', '#FF8A65'][i % 4]; for (let k = 0; k < 5; k++) el('ellipse', { cx: 0, cy: -9, rx: 6, ry: 10, fill: col, transform: `rotate(${k * 72})` }, g); el('circle', { r: 5, fill: '#FFB300' }, g); return g; });
  const bh = G(p); big(bh, 'BHISHM', 130, '#FFD400', RUBY);
  const p1 = pill(p, 'PUSHP VARSHA', 52, '#F48FB1', INK), p2 = pill(p, 'BHEESHAN PRATIGYA LENE WAALE', 40, '#FFFFFF', INK);
  s.upd = t => { R(t); pp(dv.g, 540, 1300, t, c.sc[8] + .05, 1e9, .6, 0, 1.6, .2); dv.upd(t, { look: Math.sin(t) * .3 }); pp(td, 540, 1480, t, c.l8 + .2, c.bhishm, .9); pp(tb, 540, 1480, t, c.bhishm, 1e9, 1);
    pet.forEach((e, i) => { const r = rng(i * 7 + 3); const t0 = c.pushp - .3 + r() * 2, sp = 260 + r() * 160; const y = 250 + ((t - t0) * sp) % 1100; vis(e, t > t0); tf(e, r() * 1080 + 30 * Math.sin(t * 2 + i), y, .9 + r() * .8, undefined, t * 90 + i * 30); });
    pp(p1, 540, 450, t, c.pushp - .1, c.bheeshan - .1, 1); pp(p2, 540, 450, t, c.bheeshan, 1e9, 1); pp(bh, 540, 640, t, c.bhishm, 1e9, 1); };
}
// S9 father's boon: ichha-mrityu
{ const s = scene('url(#skyDusk)', 540, 900); const p = s.g; const R = rays(p, 540, 760, '#FFE3A6', .3); hall(p);
  const sh = cast('shantanu', p), dv = cast('devavrat', p); const ts = mtag(p, 'shantanu'), tb = tag(p, 'BHISHM', '#B23A2E');
  const beam = drawLine(p, 'M330 900 Q540 700 750 900', '#FFE07A', 10); const sp = [0, 1, 2, 3, 4].map(() => orb(p, GOLD, .6));
  const mk = mkMorph(p, ['lotus', 'hourglass'], [0, c.ichha], GOLD, { stroke: '#FFFFFF', sw: 7 });
  const p1 = pill(p, 'PITA KA VARDAAN', 50, '#FFD400', INK), p2 = pill(p, 'ICHHA-MRITYU', 60, RUBY, '#FFFFFF');
  s.upd = t => { R(t); pp(sh.g, 270, 1300, t, c.sc[9] + .05, 1e9, .58, 0, 1.6, .2); sh.upd(t, { look: .7 }); pp(ts, 270, 1480, t, c.pita8, 1e9, .9);
    pp(dv.g, 810, 1300, t, c.sc[9] + .1, 1e9, .58, 0, 1.6, .2); dv.upd(t, { look: -.6, bow: t > c.vardaan ? 8 : 0, closed: t > c.vardaan ? .7 : 0 }); pp(tb, 810, 1480, t, c.sc[9] + .3, 1e9, .9);
    drawAt(beam, t, c.vardaan - .2, .6); vis(beam, t > c.vardaan - .2);
    sp.forEach((o, i) => { const u = ((t - c.vardaan) * .7 + i / 5) % 1; vis(o, t > c.vardaan); const x = lerp(330, 750, u); tf(o, x, 900 - 800 * u * (1 - u), 1); });
    pp(p1, 540, 450, t, c.vardaan - .1, c.ichha - .1, 1); pp(p2, 540, 450, t, c.ichha, 1e9, 1);
    const on = t > c.vardaan; vis(mk.e, on); mk.upd(t); if (on) tf(mk.e, 540, 620, pop1(t, c.vardaan, c.vardaan + .4) * .6, undefined, t > c.ichha ? 180 * E.ioC(inv(c.ichha + .3, c.ichha + 1.1, t)) : 0); };
}
// S10 thought: one sacrifice can turn a person into history
{ const s = scene('url(#skyDusk)', 540, 900); const p = s.g; const R = rays(p, 540, 760, '#FFE3A6', .25); hl(p, 540, 760, 380);
  el('path', { d: 'M-60 1290 Q540 1230 1140 1290 L1140 2000 L-60 2000Z', fill: '#2E2347' }, p);
  const dv = cast('devavrat', p);
  const mk = mkMorph(p, ['heart', 'bigbook'], [0, c.itihaas], RUBY, { stroke: '#FFFFFF', sw: 7 }); const bt = G(p); TX(bt, 0, 14, 'ITIHAAS', 40, INK);
  const p1 = pill(p, 'EK TYAAG...', 54, '#FFFFFF', INK), p2 = pill(p, '= ITIHAAS', 58, GOLD, INK);
  s.upd = t => { R(t); pp(dv.g, 540, 1300, t, c.sc[10] + .05, 1e9, .55, 0, 1.6, .2); dv.upd(t, { closed: .3 });
    mk.upd(t); tf(mk.e, 540, 640, pop1(t, c.sc[10], c.sc[10] + .5) * .75); mk.e.setAttribute('fill', t > c.itihaas - M ? cmix(RUBY, '#F4E3C1', inv(c.itihaas - M, c.itihaas, t)) : RUBY);
    pp(bt, 540, 640, t, c.itihaas + .05, 1e9, 1);
    pp(p1, 540, 450, t, c.tyaag - .2, c.itihaas - .1, 1); pp(p2, 540, 450, t, c.itihaas, 1e9, 1); };
}
// S11 teaser: how did this vow change the Kuru dynasty's future?
{ const s = scene('#2B2A4A', 540, 900); const p = s.g; stars(p, 50, 77); el('path', { d: 'M-60 1300 Q540 1250 1140 1300 L1140 2000 L-60 2000Z', fill: '#1E1A30' }, p);
  const tr = tree(p, 540, 1300, 2.6, '#3E8E5A', '#2E7048');
  const mk = mkMorph(p, ['crown', 'qmark'], [0, c.badla], GOLD, { stroke: '#FFFFFF', sw: 7 }); const qd = el('circle', { r: 20, fill: GOLD, stroke: '#FFFFFF', 'stroke-width': 6 }, p);
  const p1 = pill(p, 'AGLA SHORT', 52, '#FFD400', INK), k1 = G(p); big(k1, 'KURU VANSH KA', 66, '#FFFFFF', RUBY); const k2 = G(p); big(k2, 'BHAVISHYA?', 80, '#FFD400', RUBY);
  s.upd = t => { pp(tr, 540, 1300, t, c.sc[11] + .05, 1e9, 2.6);
    pp(p1, 540, 450, t, c.agle, 1e9, 1); pp(k1, 540, 570, t, c.kuru, 1e9, 1); pp(k2, 540, 670, t, c.kuru + .3, 1e9, 1);
    mk.upd(t); tf(mk.e, 540, 880, pop1(t, c.sc[11], c.sc[11] + .5) * .65, undefined, 6 * Math.sin(t * 2)); vis(qd, t > c.badla - .1); tf(qd, 540, 880 + 95 * .65, E.outB(inv(c.badla - .1, c.badla + .3, t)) * .65); };
}
// S12 CTA + series title
{ const s = scene('#FFD400', 540, 1000); const p = s.g; const R = rays(p, 540, 960, '#FFFFFF', .3);
  const ky = G(p); big(ky, 'WHYSPLAINED', 104, INK, '#FFFFFF');
  const bt = mkMorph(p, ['circle', 'button'], [0, c.sub], RUBY, { stroke: '#FFFFFF', sw: 8 }); const btx = G(p); TX(btx, 0, 20, 'SUBSCRIBE', 54, '#FFFFFF');
  const hand = G(p); el('path', { d: 'M0 0 L0 -70 Q0 -88 16 -88 Q32 -88 32 -70 L32 -20 L80 -14 Q104 -10 100 16 L92 80 Q88 100 66 100 L18 100 Q0 100 -10 84 L-46 24 Q-56 6 -40 -2 Q-26 -8 -14 6Z', fill: '#FFFFFF', stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' }, hand);
  const s1 = G(p); big(s1, 'MAHABHARAT:', 64, RUBY, '#FFFFFF'); const s2 = G(p); big(s2, 'KAHANI, KIRDAAR', 54, INK, '#FFFFFF'); const s3 = G(p); big(s3, 'AUR KARMA', 54, INK, '#FFFFFF'); const ep = pill(p, 'EP-7', 40, INK, '#FFD400');
  s.upd = t => { R(t); pp(ky, 540, 600, t, c.brand, 1e9, 1);
    const on = t > c.sub - M - .2; vis(bt.e, on); bt.upd(t); const press = t > c.tap && t < c.tap + .18 ? .92 : 1; if (on) tf(bt.e, 540, 800, pop1(t, c.sub - M - .2, c.sub - M + .2) * press);
    bt.e.setAttribute('fill', t > c.tap ? '#8A8A8A' : RUBY); pp(btx, 540, 800, t, c.sub, 1e9, press); btx.firstChild.textContent = t > c.tap ? 'SUBSCRIBED' : 'SUBSCRIBE';
    const hx = lerp(860, 640, E.ioC(inv(c.sub, c.tap, t))), hy = lerp(1040, 840, E.ioC(inv(c.sub, c.tap, t))); pp(hand, hx, hy, t, c.sub, c.maha + .2, 1);
    pp(s1, 540, 1020, t, c.maha, 1e9, 1); pp(s2, 540, 1110, t, c.kahani, 1e9, 1); pp(s3, 540, 1195, t, c.karma - .3, 1e9, 1); pp(ep, 540, 1560, t, c.end, 1e9, 1); };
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
  hl(p, 540, 1150, 440, 'haloG');
  el('path', { d: 'M-60 1420 Q540 1380 1140 1420 L1140 2000 L-60 2000Z', fill: '#2A1E3A' }, p);
  const hg = el('path', { d: SH.hourglass, fill: GOLD, stroke: '#FFFFFF', 'stroke-width': 8 }, p); tf(hg, 850, 1160, .75, undefined, 12);
  const dv = cast('devavrat', p); tf(dv.g, 470, 1440, .6); dv.upd(.3, { closed: .4 });
  const ep = pill(p, 'EP-7', 40, RUBY, '#FFFFFF'); tf(ep, 540, 470, 1);
  TX(p, 540, 590, 'BHISHM PITAMAH KA', 62, '#FFFFFF');
  TX(p, 540, 725, 'ICCHA MRITYU', 118, '#FFD400');
  TX(p, 540, 840, 'KA RAAZ', 84, '#F48FB1');
  TX(p, 540, 1700, 'WHYSPLAINED', 48, '#FFFFFF').setAttribute('opacity', .8); }
window.renderAt = t => { if (THUMB) { SC.forEach(s => vis(s.g, false)); caps(-9); return; } SC.forEach((s, i) => { const t0 = c.sc[i], t1 = i + 1 < SC.length ? c.sc[i + 1] + WIPE : 1e9; const on = t >= t0 && t < t1; vis(s.g, on);
    if (!on) return; if (i > 0) { s.g.setAttribute('clip-path', `url(#${s.id})`); s.circ.setAttribute('r', f3(2300 * E.ioC(inv(t0, t0 + WIPE, t)))); }
    s.upd(t); });
  caps(t); };
window.renderAt(0); window.__ready = true;
})();
