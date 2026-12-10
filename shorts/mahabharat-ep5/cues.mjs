// Cue times, scene starts, moods and SFX for EP-5 (Shantanu & Ganga), built from words.json
export function buildCues(J) {
  const W = J.words, nz = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: +(J.duration + 1.6).toFixed(2), words: W, M: .45 };
  Object.assign(c, {
    swarg: T(0, 'swarg'), nazar0: T(0, 'nazar'), uth: T(0, 'uthaayi'), dharti0: T(0, 'dharti'), yahin: T(0, 'Yahin'), shantanu0: T(0, 'Shantanu'), ganga0: T(0, 'Ganga'),
    l1: ls(1), maharaj: T(1, 'Maharaj'), punya: T(1, 'punya'), brahmalok: T(1, 'Brahmalok'),
    l2: ls(2), sabha: T(2, 'sabha'), ganga2: T(2, 'Ganga'), hawa: T(2, 'Hawa'), vastra: T(2, 'vastra'), sab: T(2, 'Sab'), jhuka: T(2, 'jhuka'), par2: T(2, 'par'), mahab2: T(2, 'Mahabhish'), dekhte: T(2, 'dekhte'),
    l3: ls(3), shraap: T(3, 'shraap'), manushya: T(3, 'manushya'), dharti3: T(3, 'dharti'), janm3: T(3, 'janm'),
    l4: ls(4), prateep4: T(4, 'Prateep'), putra4: T(4, 'putra'), udhar: T(4, 'Udhar'), ganga4: T(4, 'Ganga'), vasuon: T(4, 'Vasuon'), vachan4: T(4, 'vachan'),
    l5: ls(5), shantanu5: T(5, 'Shantanu'), kaha: T(5, 'kaha'), divya: T(5, 'divya'), vivaah5: T(5, 'vivaah'), prashn5: T(5, 'prashn'), mat: T(5, 'mat'),
    l6: ls(6), kinaare: T(6, 'kinaare'), shantanu6: T(6, 'Shantanu'), mulaqat: T(6, 'mulaqat'), sundar: T(6, 'sundar'), devi6: T(6, 'Devi'),
    l7: ls(7), shart7: T(7, 'shart'), rokenge: T(7, 'rokenge'), prashn7: T(7, 'prashn'), toh: T(7, 'toh'), chali: T(7, 'chali'),
    brand: T(8, 'Whysplained'), sub: T(8, 'subscribe'), agle: T(8, 'Agle'), shart8: T(8, 'shart'), keemat: T(8, 'keemat'),
    l9: ls(9), kabhi9: T(9, 'Kabhi'), vachan9: T(9, 'vachan'), zindagi: T(9, 'zindagi'), pariksha: T(9, 'pariksha'), end: le(9),
  });
  c.tap = c.sub + .3;
  c.sc = [0, ls(1) - .25, ls(2) - .25, ls(3) - .25, ls(4) - .25, ls(5) - .25, ls(6) - .25, ls(7) - .25, ls(8) - .2, ls(9) - .2];
  c.moods = [[0, 'curious'], [c.sc[1], 'mysterious'], [c.sc[2], 'serious'], [c.sc[3], 'dramatic'], [c.sc[4], 'warm'], [c.sc[5], 'softly'], [c.sc[6], 'warm'], [c.sc[7], 'dramatic'], [c.sc[8], 'warm'], [c.sc[9], 'thoughtful']];
  c.drops = { 3: c.shraap, 7: c.chali };
  const M = c.M;
  c.sfx = [
    [.05, 'shimmer', -9, 0], [c.nazar0 - M, 'morph', -12, 0], [c.dharti0 - M, 'morphD', -11, 0], [c.dharti0, 'whoosh', -13, 0], [c.shantanu0 - M, 'morph', -12, 0], [c.ganga0, 'chime', -15, 0],
    [c.sc[1], 'whoosh', -12, 0], [c.l1, 'paper', -14, 0], [c.punya, 'sparkle', -14, 0], [c.brahmalok - M, 'morph', -11, 0], [c.brahmalok, 'shimmer', -12, 0],
    [c.sc[2], 'whoosh', -12, 0], [c.ganga2, 'shimmer', -12, -.3], [c.hawa, 'wind', -12, 0], [c.hawa - M + .3, 'morph', -13, 0], [c.jhuka, 'pop', -15, 0], [c.dekhte - M, 'morph', -12, .3],
    [c.sc[3], 'whoosh', -12, 0], [c.shraap, 'curse', -11, 0], [c.manushya - M, 'morphD', -11, 0], [c.dharti3, 'whoosh', -13, 0], [c.janm3 - M, 'morph', -12, 0],
    [c.sc[4], 'whoosh', -12, 0], [c.prateep4, 'pop', -14, -.3], [c.putra4 - M, 'morph', -12, -.2], [c.ganga4, 'shimmer', -13, .3], [c.vasuon, 'sparkle', -14, .3], [c.vachan4 - M, 'morph', -12, 0],
    [c.sc[5], 'whoosh', -13, 0], [c.kaha - M, 'morph', -12, 0], [c.divya - M, 'morph', -12, 0], [c.vivaah5 - M, 'morph', -12, 0], [c.prashn5 - M, 'morph', -12, 0], [c.mat, 'stamp', -12, 0],
    [c.sc[6], 'whoosh', -12, 0], [c.kinaare, 'wind', -16, 0], [c.mulaqat - M, 'morph', -12, 0], [c.sundar, 'sparkle', -14, .3], [c.devi6, 'shimmer', -11, .3],
    [c.sc[7], 'whoosh', -12, 0], [c.shart7 - M, 'morph', -11, 0], [c.prashn7 - M, 'morph', -11, 0], [c.chali - M, 'morphD', -10, .2], [c.chali, 'impact', -11, 0],
    [c.sc[8], 'whoosh', -11, 0], [c.brand, 'pop', -12, 0], [c.tap, 'click', -8, 0], [c.tap + .05, 'ding', -14, 0], [c.agle, 'pop', -13, 0],
    [c.sc[9], 'whoosh', -12, 0], [c.vachan9 - M, 'morph', -12, 0], [c.pariksha - M, 'morph', -12, 0], [c.end + .3, 'pop', -13, 0],
  ];
  return c;
}
