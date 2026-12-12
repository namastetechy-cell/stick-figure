// Cue times, scene starts, moods and SFX for EP-7: Devavrat's vow -> Bhishm
export function buildCues(J) {
  const W = J.words, nz = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: +(J.duration + 1.6).toFixed(2), words: W, M: .45 };
  Object.assign(c, {
    raajya: T(0, 'raajya'), chhoda: T(0, 'chhoda'), sukh: T(0, 'sukh'), kyun0: T(0, 'Kyun'),
    l1: ls(1), devavrat1: T(1, 'Devavrat'), shantanu1: T(1, 'Shantanu'), ganga1: T(1, 'Ganga'), hast1: T(1, 'Hastinapur'), yuvraaj1: T(1, 'yuvraaj'),
    l2: ls(2), yamuna: T(2, 'Yamuna'), mulaqat: T(2, 'mulaqat'), satya2: T(2, 'Satyavati'), vivaah2: T(2, 'vivaah'),
    l3: ls(3), nishad3: T(3, 'Nishadraj'), shart3: T(3, 'shart'), putra3: T(3, 'putra'), raja3: T(3, 'raja'),
    l4: ls(4), maan: T(4, 'maan'), devavrat4: T(4, 'Devavrat'), chup4: T(4, 'chup'), udaas: T(4, 'udaas'),
    l5: ls(5), kaaran: T(5, 'kaaran'), khud: T(5, 'khud'), nishad5: T(5, 'Nishadraj'), kaha5: T(5, 'kaha'), gaddi: T(5, 'raajgaddi'), chhodta: T(5, 'chhodta'),
    l6: ls(6), putra6: T(6, 'putra'), kya6: T(6, 'Kya'), maangenge: T(6, 'maangenge'),
    l7: ls(7), pratigya7: T(7, 'pratigya'), teeno: T(7, 'teeno'), kaanp: T(7, 'kaanp'), main7: T(7, 'main'), aajeevan: T(7, 'aajeevan'), brahm: T(7, 'brahmachaari'),
    l8: ls(8), pushp: T(8, 'pushp'), naam: T(8, 'naam'), bhishm: T(8, 'Bhishm'), bheeshan: T(8, 'bheeshan'), pita8: T(8, 'pita'), vardaan: T(8, 'vardaan'), ichha: T(8, 'ichha'),
    l9: ls(9), tyaag: T(9, 'tyaag'), insaan: T(9, 'insaan'), itihaas: T(9, 'itihaas'), agle: T(9, 'Agle'), kuru: T(9, 'Kuru'), badla: T(9, 'badla'),
    brand: T(9, 'Whysplained'), sub: T(9, 'subscribe'), maha: T(9, 'Mahabharat'), kahani: T(9, 'Kahani'), karma: T(9, 'Karma'), end: le(9),
  });
  c.tap = c.sub + .3;
  c.sc = [0, ls(1) - .25, ls(2) - .25, ls(3) - .25, ls(4) - .25, ls(5) - .25, ls(6) - .25, ls(7) - .2, ls(8) - .2, c.pita8 - .25, ls(9) - .25, c.agle - .2, c.brand - .2];
  c.moods = [[0, 'curious'], [c.sc[1], 'mysterious'], [c.sc[2], 'warm'], [c.sc[3], 'serious'], [c.sc[4], 'sad'], [c.sc[5], 'mysterious'], [c.sc[6], 'serious'], [c.sc[7], 'dramatic'], [c.sc[8], 'warm'], [c.sc[10], 'thoughtful'], [c.sc[11], 'warm']];
  c.drops = { 7: c.aajeevan };
  const M = c.M;
  c.sfx = [
    [.05, 'chime', -16, 0], [c.raajya, 'pop', -14, 0], [c.chhoda, 'stamp', -14, 0], [c.sukh - M, 'morph', -12, 0], [c.sukh + .3, 'stamp', -15, 0], [c.kyun0 - M, 'morph', -12, 0], [c.kyun0, 'ding', -15, 0],
    [c.sc[1], 'whoosh', -13, 0], [c.devavrat1, 'pop', -14, 0], [c.shantanu1, 'pop', -15, -.4], [c.ganga1, 'shimmer', -15, .4], [c.yuvraaj1 - M, 'morph', -12, 0], [c.yuvraaj1, 'sparkle', -16, 0],
    [c.sc[2], 'whoosh', -13, 0], [c.yamuna, 'water', -16, .3], [c.satya2, 'pop', -14, .3], [c.vivaah2 - M, 'morph', -12, 0], [c.vivaah2, 'chime', -17, 0],
    [c.sc[3], 'whoosh', -13, 0], [c.nishad3, 'pop', -14, 0], [c.shart3, 'paper', -12, 0], [c.putra3, 'pop', -14, .3], [c.raja3 - M, 'morph', -12, 0], [c.raja3, 'ding', -16, 0],
    [c.sc[4], 'whoosh', -13, 0], [c.maan, 'stamp', -14, 0], [c.devavrat4 - M, 'morph', -12, 0], [c.udaas - M, 'morphD', -12, 0], [c.udaas, 'drip', -14, 0],
    [c.sc[5], 'whoosh', -13, 0], [c.khud, 'whoosh', -16, -.3], [c.nishad5, 'pop', -14, .3], [c.gaddi - M, 'morph', -12, 0], [c.chhodta, 'stamp', -12, 0],
    [c.sc[6], 'whoosh', -13, 0], [c.putra6 - M, 'morph', -12, 0], [c.putra6, 'sparkle', -16, .3], [c.kya6, 'ding', -16, 0],
    [c.sc[7], 'whoosh', -12, 0], [c.pratigya7 - M, 'morph', -12, 0], [c.kaanp, 'thud', -10, 0], [c.aajeevan, 'impact', -10, 0],
    [c.sc[8], 'whoosh', -13, 0], [c.pushp, 'sparkle', -14, 0], [c.bhishm, 'shimmer', -12, 0], [c.bheeshan, 'pop', -14, 0],
    [c.sc[9], 'whoosh', -13, 0], [c.vardaan, 'magic', -14, 0], [c.ichha - M, 'morph', -12, 0], [c.ichha, 'chime', -16, 0],
    [c.sc[10], 'whoosh', -13, 0], [c.tyaag, 'pop', -14, 0], [c.itihaas - M, 'morph', -12, 0], [c.itihaas, 'paper', -13, 0],
    [c.sc[11], 'whoosh', -13, 0], [c.agle, 'pop', -13, 0], [c.kuru, 'pop', -14, 0], [c.badla - M, 'morph', -12, 0], [c.badla, 'ding', -15, 0],
    [c.sc[12], 'whoosh', -12, 0], [c.brand, 'pop', -12, 0], [c.tap, 'click', -8, 0], [c.tap + .05, 'ding', -14, 0], [c.maha, 'pop', -13, 0],
  ];
  return c;
}
