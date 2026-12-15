// Cue times, scenes and SFX for "Gogaji: naagon ke rakshak" (felt style, 16:9). Words are Devanagari (see script.txt).
export function buildCues(J) {
  const W = J.words, nz = s => s.replace(/[\s.,?!।…:\-]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: J.duration, vend: J.voice_end, words: W };
  Object.assign(c, {
    l0: ls(0), saanp0: T(0, 'साँपों'), l1: ls(1), raksh1: T(1, 'रक्षक'),
    l2: ls(2), janm: T(2, 'जन्म'), dadreva: T(2, 'दादरेवा'), chauhan: T(2, 'चौहान'), l3: ls(3), jewar: T(3, 'जेवर'), bachhal3: T(3, 'बाछल'),
    l4: ls(4), santan: T(4, 'संतान'), ashirvad: T(4, 'आशीर्वाद'), gorakh4: T(4, 'गोरखनाथ'), l5: ls(5), shishya: T(5, 'शिष्य'),
    l6: ls(6), veer6: T(6, 'वीर'), praja: T(6, 'प्रजा'), gayon: T(6, 'गायों'), samarpit: T(6, 'समर्पित'),
    l7: ls(7), naag7: T(7, 'नाग'), l8: ls(8), registan: T(8, 'रेगिस्तान'),
    l9: ls(9), kheton: T(9, 'खेतों'), saanp9: T(9, 'साँपों'), dar9: T(9, 'डर'), l10: ls(10), rakshak10: T(10, 'रक्षक'), pukara: T(10, 'पुकारा'),
    l11: ls(11), naam: T(11, 'नाम'), sarp: T(11, 'सर्पदंश'), door: T(11, 'दूर'),
    l12: ls(12), thaan: T(12, 'थान'), naag12: T(12, 'नाग'), rakhi: T(12, 'राखी'),
    l13: ls(13), gogamedi: T(13, 'गोगामेड़ी'), dham: T(13, 'धाम'), bhadrapad: T(13, 'भाद्रपद'), navami: T(13, 'नवमी'), mela: T(13, 'मेला'),
    l14: ls(14), rj14: T(14, 'राजस्थान'), punjab: T(14, 'पंजाब'), haryana: T(14, 'हरियाणा'), himachal: T(14, 'हिमाचल'), up: T(14, 'उत्तर'),
    l15: ls(15), lok15: T(15, 'लोक'), sahara: T(15, 'सहारा'), jode: T(15, 'जोड़ें'),
  });
  c.sc = [0, c.l2 - .3, c.l4 - .3, c.l5 - .3, c.l6 - .3, c.l7 - .3, c.l9 - .3, c.l10 - .3, c.l11 - .3, c.l12 - .3, c.l13 - .3, c.l14 - .3, c.l15 - .3];
  c.moods = [[0, 'mystery'], [c.sc[1], 'warm'], [c.sc[2], 'divine'], [c.sc[3], 'soft'], [c.sc[4], 'battle'], [c.sc[5], 'mystery'], [c.sc[6], 'tension'], [c.sc[7], 'divine'],
    [c.sc[8], 'soft'], [c.sc[9], 'warm'], [c.sc[10], 'fair'], [c.sc[11], 'warm'], [c.sc[12], 'rise']];
  const WH = -30;   // soft whooshes, same as the Markandeya short
  c.sfx = [
    [.05, 'bell', -18], [c.saanp0, 'hiss', -20], [c.raksh1, 'shimmer', -18],
    [c.sc[1], 'whoosh', WH], [c.janm, 'shimmer', -16], [c.dadreva, 'title', -20], [c.jewar, 'drum', -18],
    [c.sc[2], 'whoosh', WH], [c.ashirvad, 'swell', -15], [c.ashirvad, 'shimmer', -16],
    [c.sc[3], 'whoosh', WH], [c.shishya, 'bell', -18],
    [c.sc[4], 'whoosh', WH], [c.veer6 - .3, 'hooves', -15], [c.gayon, 'moo', -19],
    [c.sc[5], 'whoosh', WH], [c.naag7, 'hiss', -18], [c.registan, 'wind', -16],
    [c.sc[6], 'whoosh', WH], [c.saanp9, 'hiss', -14], [c.dar9, 'stamp', -18],
    [c.sc[7], 'whoosh', WH], [c.rakshak10, 'swell', -14], [c.rakshak10, 'hooves', -18],
    [c.sc[8], 'whoosh', WH], [c.naam, 'bell', -17], [c.door, 'shimmer', -16],
    [c.sc[9], 'whoosh', WH], [c.thaan, 'bell', -18], [c.rakhi, 'shimmer', -16],
    [c.sc[10], 'whoosh', WH], [c.dham, 'conch', -16], [c.mela, 'drum', -15],
    [c.sc[11], 'whoosh', WH], [c.punjab, 'pop', -20], [c.haryana, 'pop', -20], [c.himachal, 'pop', -20], [c.up, 'pop', -20],
    [c.sc[12], 'whoosh', WH], [c.sahara, 'swell', -16], [c.vend + .2, 'conch', -14],
  ];
  return c;
}
