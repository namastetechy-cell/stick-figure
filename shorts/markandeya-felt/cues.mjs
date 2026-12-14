// Cue times, scenes and SFX for "Rishi Markandeya: chiranjeevi" (felt style). Words are Devanagari (see script.txt).
export function buildCues(J) {
  const W = J.words, nz = s => s.replace(/[\s.,?!।…:\-]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: J.duration, vend: J.voice_end, words: W };
  Object.assign(c, {
    l0: ls(0), yam0: T(0, 'यमराज'), lauta: T(0, 'लौटा'), l1: ls(1), mark1: T(1, 'मार्कंडेय'),
    l2: ls(2), mrik2: T(2, 'मृकंडु'), maru2: T(2, 'मरुद्वती'), santan: T(2, 'संतान'), tapasya: T(2, 'तपस्या'),
    l3: ls(3), prasann: T(3, 'प्रसन्न'), kathin: T(3, 'कठिन'), l4: ls(4), le4: le(4),
    l5: ls(5), lambi: T(5, 'लंबी'), gunheen: T(5, 'गुणहीन'), ya: T(5, 'या'), kewal: T(5, 'केवल'), le5: le(5),
    l6: ls(6), prabhu: T(6, 'प्रभु'), gunvan: T(6, 'गुणवान'), chahe: T(6, 'चाहे'), le6: le(6),
    l7: ls(7), janme: T(7, 'जन्मे'), bachpan: T(7, 'बचपन'), bhakt: T(7, 'भक्त'),
    l8: ls(8), solah8: T(8, 'सोलहवाँ'), mata8: T(8, 'माता'), udas: T(8, 'उदास'),
    l9: ls(9), sach: T(9, 'सच'), ghabra: T(9, 'घबराए'), ling9: T(9, 'शिवलिंग'), puja: T(9, 'पूजा'),
    l10: ls(10), yam10: T(10, 'यमराज'), paash10: T(10, 'पाश'), phenka: T(10, 'फेंका'),
    l11: ls(11), kaskar: T(11, 'कसकर'), paash11: T(11, 'पाश'), gira: T(11, 'गिरा'),
    l12: ls(12), mahadev12: T(12, 'महादेव'), prakat: T(12, 'प्रकट'), krodh: T(12, 'क्रोध'), rok: T(12, 'रोक'),
    l13: ls(13), kalantak: T(13, 'कालांतक'), kaal: T(13, 'काल', 1), ant: T(13, 'अंत'),
    l14: ls(14), vardan: T(14, 'वरदान'), sada: T(14, 'सदा'), chiran14: T(14, 'चिरंजीवी'),
    l15: ls(15), aaj: T(15, 'आज'), chiran15: T(15, 'चिरंजीवियों'), l16: ls(16), puran: T(16, 'पुराण'), devi: T(16, 'देवी'),
    l17: ls(17), atoot: T(17, 'अटूट'), l18: ls(18), sachchi: T(18, 'सच्ची'), mrityu18: T(18, 'मृत्यु'), ruk: T(18, 'रुक'),
  });
  c.sc = [0, c.l2 - .3, c.l3 - .3, c.l5 - .3, c.l6 - .3, c.l7 - .3, c.l8 - .3, c.l9 - .3, c.l10 - .3, c.l12 - .3, c.l13 - .3, c.l14 - .3, c.l15 - .3, c.l17 - .3];
  c.moods = [[0, 'mystery'], [c.sc[1], 'forest'], [c.sc[2], 'divine'], [c.sc[3], 'soft'], [c.sc[4], 'soft'], [c.sc[5], 'warm'], [c.sc[6], 'sad'], [c.sc[7], 'soft'],
    [c.sc[8], 'tension'], [c.sc[9], 'battle'], [c.sc[10], 'divine'], [c.sc[11], 'divine'], [c.sc[12], 'warm'], [c.sc[13], 'rise']];
  // whooshes are kept low (-30 dB) as asked; everything else sits under the voice
  const WH = -30;
  c.sfx = [
    [.05, 'bell', -17], [c.yam0, 'drum', -15], [c.lauta, 'stamp', -17], [c.mark1, 'shimmer', -18],
    [c.sc[1], 'whoosh', WH], [c.mrik2, 'title', -20], [c.tapasya, 'bell', -19],
    [c.sc[2], 'whoosh', WH], [c.prasann - .3, 'swell', -15], [c.prasann, 'shimmer', -16], [c.kathin, 'drum', -17],
    [c.sc[3], 'whoosh', WH], [c.lambi, 'pop', -19], [c.ya, 'pop', -19], [c.kewal, 'heart', -19],
    [c.sc[4], 'whoosh', WH], [c.gunvan, 'bell', -18],
    [c.sc[5], 'whoosh', WH], [c.janme, 'shimmer', -15], [c.janme, 'conch', -17], [c.bhakt, 'bell', -19],
    [c.sc[6], 'whoosh', WH], [c.solah8, 'heart', -18], [c.udas, 'swell', -20],
    [c.sc[7], 'whoosh', WH], [c.ling9, 'bell', -17], [c.puja, 'bell', -19],
    [c.sc[8], 'whoosh', WH], [c.yam10 - .4, 'thunder', -14], [c.yam10, 'drum', -14], [c.phenka - .2, 'whoosh', -24], [c.kaskar, 'stamp', -18], [c.gira - .1, 'stamp', -14],
    [c.sc[9] - .1, 'thunder', -11], [c.prakat - .2, 'conch', -12], [c.prakat, 'shimmer', -14], [c.krodh, 'drum', -13], [c.rok, 'stamp', -13],
    [c.sc[10], 'whoosh', WH], [c.kalantak, 'swell', -14], [c.kalantak, 'bell', -16],
    [c.sc[11], 'whoosh', WH], [c.vardan, 'shimmer', -15], [c.chiran14, 'swell', -14], [c.chiran14, 'bell', -16],
    [c.sc[12], 'whoosh', WH], [c.puran, 'title', -19], [c.devi, 'bell', -18],
    [c.sc[13], 'whoosh', WH], [c.atoot, 'bell', -17], [c.ruk, 'swell', -15], [c.vend + .2, 'conch', -14],
  ];
  return c;
}
