// Named cue times + scene starts + SFX list, built from words.json (shared by the page and audio.py)
export function buildCues(J) {
  const W = J.words, nz = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: +(J.duration + 1.2).toFixed(2), words: W };
  Object.assign(c, {
    ganesh: T(0, 'Ganesh'), maha: T(0, 'Mahabharat'), jawab: T(0, 'Jawab'), seedha: T(0, 'seedha'), jitna: T(0, 'jitna'),
    katha: T(1, 'Katha'), vyas: T(1, 'Vyas'), mann: T(1, 'mann'), poora: T(1, 'poora'), par: T(1, 'par'), vishaal: T(1, 'vishaal'), kaun: T(1, 'kaun'),
    brahma: T(2, 'Brahma'), salaah: T(2, 'salaah'), g2: T(2, 'Ganesh'), lekhak: T(2, 'lekhak'), banaiye: T(2, 'banaiye'),
    l3: ls(3), sh1: T(3, 'shart'), main: T(3, 'main'), ruk: T(3, 'ruk'), aapko: T(3, 'Aapko'),
    l4: ls(4), sh2: T(4, 'shart'), arth: T(4, 'arth'), likhenge: T(4, 'likhenge'),
    l5: ls(5), kathin: T(5, 'kathin'), jinhe: T(5, 'jinhe'), samay: T(5, 'samay'), aur5: T(5, 'aur'), agle: T(5, 'agle'),
    l6: ls(6), prasang: T(6, 'prasang'), adi: T(6, 'Adi'), jabki: T(6, 'jabki'), bori: T(6, 'BORI'), mool: T(6, 'mool'), baahar: T(6, 'baahar'),
    l7: ls(7), daant: T(7, 'daant'), todkar: T(7, 'todkar'), kalam: T(7, 'kalam'), baad: T(7, 'baad'), lok: T(7, 'lok'),
    l8: ls(8), raja: T(8, 'Raja'), sarp: T(8, 'sarp'), katha8: T(8, 'katha'), brand: T(8, 'Whysplained'), sub: T(8, 'subscribe'),
    l9: ls(9), shodh: T(9, 'shodh'), dono: T(9, 'dono'), samman: T(9, 'samman'), yahi: T(9, 'yahi'), sahi: T(9, 'sahi'), end: le(9),
  });
  c.tap = c.sub + .3;
  c.sc = [0, ls(1) - .25, ls(2) - .25, ls(3) - .25, ls(6) - .25, ls(7) - .25, ls(8) - .25, c.brand - .2, ls(9) - .25];
  const M = .45;  // morph length
  c.M = M;
  c.sfx = [
    [.05, 'shimmer', -8, 0], [c.ganesh - M, 'morph', -12, 0], [c.ganesh, 'magic', -14, 0], [c.maha, 'paper', -14, .2], [c.seedha - M, 'morphD', -12, 0], [c.jitna, 'pop', -14, .2],
    [c.sc[1], 'whoosh', -12, 0], [c.vyas, 'chime', -16, 0], [c.mann - M, 'morph', -12, 0], [c.poora, 'pop', -14, -.3], [c.poora + .25, 'pop', -14, .3], [c.poora + .5, 'pop', -14, 0], [c.vishaal - M, 'morphD', -10, 0], [c.kaun, 'ding', -14, 0],
    [c.sc[2], 'whoosh', -12, 0], [c.brahma, 'shimmer', -10, 0], [c.salaah - M, 'morph', -12, 0], [c.banaiye - M, 'morph', -12, 0], [c.lekhak, 'chime', -14, 0],
    [c.sc[3], 'whoosh', -12, 0], [c.main, 'pop', -14, 0], [c.ruk - M, 'morph', -11, 0], [c.aapko, 'pen', -16, .3], [c.sh2, 'pop', -14, 0], [c.arth - M, 'morph', -11, 0], [c.likhenge, 'ding', -15, 0],
    [c.kathin - M, 'morphD', -11, 0], [c.samay - M, 'morph', -11, 0], [c.samay, 'tick', -12, 0], [c.agle - M, 'morph', -11, -.2], [c.agle, 'sparkle', -16, -.3],
    [c.sc[4], 'whoosh', -12, 0], [c.l6, 'stamp', -12, 0], [c.prasang, 'paper', -12, -.3], [c.adi, 'pop', -13, -.2], [c.bori, 'pop', -12, .3], [c.mool, 'swish', -12, 0], [c.baahar - M, 'morphD', -11, 0], [c.baahar, 'click', -10, 0],
    [c.sc[5], 'whoosh', -12, 0], [c.daant, 'shimmer', -11, 0], [c.kalam - M, 'morph', -10, 0], [c.kalam, 'magic', -14, 0], [c.baad, 'pop', -13, 0],
    [c.sc[6], 'whoosh', -12, 0], [c.l8, 'pop', -13, 0], [c.sarp - M, 'morph', -11, .2], [c.katha8, 'paper', -14, 0],
    [c.sc[7], 'whoosh', -11, 0], [c.brand, 'pop', -12, 0], [c.tap, 'click', -8, 0], [c.tap + .05, 'ding', -14, 0],
    [c.sc[8], 'whoosh', -12, 0], [c.l9, 'chime', -16, -.3], [c.shodh, 'pop', -14, .3], [c.samman - M, 'morph', -12, 0], [c.sahi, 'shimmer', -12, 0],
  ];
  return c;
}
