// Cue times, scene starts, (sad) moods and SFX for EP-6: Ganga's seven children and Devavrat
export function buildCues(J) {
  const W = J.words, nz = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: +(J.duration + 1.6).toFixed(2), words: W, M: .45 };
  Object.assign(c, {
    saat0: T(0, 'saat'), ekek: T(0, 'ek-ek'), nadi0: T(0, 'nadi'), samarpit: T(0, 'samarpit'), pita: T(0, 'pita'), kyun0: T(0, 'Kyun'),
    l1: ls(1), shantanu1: T(1, 'Shantanu'), vivaah1: T(1, 'Vivaah'), shart1: T(1, 'shart'), rokenge: T(1, 'rokenge'), prashn1: T(1, 'prashn'),
    l2: ls(2), pehla: T(2, 'pehla'), nadi2: T(2, 'nadi'), doosra: T(2, 'doosra'), teesra: T(2, 'teesra'), saat2: T(2, 'saat'), yahi: T(2, 'yahi'),
    l3: ls(3), rota: T(3, 'rota'), vachan3: T(3, 'vachan'), hoth: T(3, 'hoth'), band: T(3, 'band'),
    l4: ls(4), aathve4: T(4, 'Aathve'), rok4: T(4, 'rok'), unhone4: T(4, 'Unhone'), rokliya: T(4, 'rok', 1),
    l5: ls(5), raaz: T(5, 'raaz'), saaton: T(5, 'saaton'), vasu: T(5, 'Vasu'), mukti: T(5, 'mukti'), maanga: T(5, 'maanga'),
    l6: ls(6), toota: T(6, 'toota'), jaana: T(6, 'jaana'), aathve6: T(6, 'aathve'), saath: T(6, 'saath'), saalon: T(6, 'saalon'), laut: T(6, 'laut'), yoddha: T(6, 'yoddha'), devavrat6: T(6, 'Devavrat'),
    l7: ls(7), devavrat7: T(7, 'Devavrat'), bhishm: T(7, 'Bhishm'), kyun7: T(7, 'kyun'),
    l8: ls(8), chup: T(8, 'chup'), nibhaana: T(8, 'nibhaana'), bolna: T(8, 'bolna'), dharm: T(8, 'dharm'), brand: T(8, 'Whysplained'), sub: T(8, 'subscribe'), maha8: T(8, 'Mahabharat'), kahani8: T(8, 'Kahani'), karma: T(8, 'Karma'), end: le(8),
  });
  c.tap = c.sub + .3;
  c.sc = [0, ls(1) - .25, ls(2) - .25, ls(3) - .25, ls(4) - .25, ls(5) - .25, ls(6) - .25, ls(7) - .2, ls(8) - .2, c.brand - .2];
  c.moods = [[0, 'sadCurious'], [c.sc[1], 'sadMyst'], [c.sc[2], 'sad'], [c.sc[3], 'sadSerious'], [c.sc[4], 'sadDramatic'], [c.sc[5], 'sadMyst'], [c.sc[6], 'sadWarm'], [c.sc[8], 'sadThought']];
  c.drops = { 4: c.rokliya };
  const M = c.M;
  c.sfx = [
    [.05, 'chime', -16, 0], [c.ekek, 'water', -16, -.2], [c.samarpit, 'water', -16, .2], [c.pita - M, 'morphD', -13, 0], [c.kyun0 - M, 'morph', -12, 0], [c.kyun0, 'ding', -15, 0],
    [c.sc[1], 'whoosh', -13, 0], [c.vivaah1 - M + .2, 'morph', -13, 0], [c.shart1 - M, 'morph', -12, 0], [c.rokenge, 'pop', -14, -.3], [c.prashn1, 'pop', -14, .3],
    [c.sc[2], 'whoosh', -13, 0], [c.pehla, 'chime', -17, .2], [c.nadi2, 'water', -15, .2], [c.doosra, 'chime', -17, 0], [c.teesra, 'chime', -17, 0], [c.saat2, 'sparkle', -17, 0], [c.yahi - M, 'morphD', -13, 0],
    [c.sc[3], 'whoosh', -13, 0], [c.rota, 'drip', -14, 0], [c.vachan3 - M, 'morph', -12, 0], [c.band - M, 'morphD', -12, 0], [c.band, 'lock', -12, 0],
    [c.sc[4], 'whoosh', -12, 0], [c.aathve4, 'chime', -16, .2], [c.rokliya - M, 'morph', -11, 0], [c.rokliya, 'impact', -10, 0],
    [c.sc[5], 'whoosh', -12, 0], [c.raaz, 'shimmer', -12, 0], [c.vasu - M, 'morph', -12, 0], [c.vasu, 'sparkle', -14, 0], [c.mukti - M, 'morph', -12, 0], [c.mukti, 'magic', -14, 0],
    [c.sc[6], 'whoosh', -13, 0], [c.jaana, 'water', -14, .3], [c.saalon - M, 'morph', -12, 0], [c.laut, 'shimmer', -13, .3], [c.yoddha - M, 'morph', -12, 0], [c.devavrat6, 'pop', -13, 0],
    [c.sc[7], 'whoosh', -12, 0], [c.l7, 'pop', -13, 0], [c.kyun7 - M, 'morph', -12, 0], [c.kyun7, 'ding', -15, 0],
    [c.sc[8], 'whoosh', -13, 0], [c.chup, 'lock', -13, -.3], [c.bolna, 'pop', -13, .3], [c.dharm, 'shimmer', -12, 0],
    [c.sc[9], 'whoosh', -12, 0], [c.brand, 'pop', -12, 0], [c.tap, 'click', -8, 0], [c.tap + .05, 'ding', -14, 0], [c.maha8, 'pop', -13, 0],
  ];
  return c;
}
