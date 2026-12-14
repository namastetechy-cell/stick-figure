// Cue times, scenes and SFX for "Sita ne dharti mein sama jana kyun chuna?" (felt style). Words are Devanagari (see script.txt).
export function buildCues(J) {
  const W = J.words, nz = s => s.replace(/[\s.,?!।…:\-]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: J.duration, vend: J.voice_end, words: W };
  Object.assign(c, {
    l0: ls(0), dharti0: T(0, 'धरती'), l1: ls(1), ram1: T(1, 'श्रीराम'),
    l2: ls(2), varsh: T(2, 'वर्षों'), val2: T(2, 'वाल्मीकि', 1), lavkush: T(2, 'लव'), ayodhya: T(2, 'अयोध्या'),
    l3: ls(3), ram3: T(3, 'राम'), pavitra: T(3, 'पवित्र'), l4: ls(4), le4: le(4),
    l5: ls(5), munivar: T(5, 'मुनिवर'), le5: le(5), l6: ls(6), praja: T(6, 'प्रजा'), sita6: T(6, 'सीता'), shapath6: T(6, 'शपथ'), le6: le(6),
    l7: ls(7), dekha: T(7, 'देखा'), l8: ls(8), ekbaar: T(8, 'एक'), ab: T(8, 'अब'),
    l9: ls(9), yadi: T(9, 'यदि'), man: T(9, 'मन'), vachan: T(9, 'वचन'), karm: T(9, 'कर्म'), l10: ls(10), prithvi10: T(10, 'पृथ्वी'), vend10: le(10),
    l11: ls(11), phati: T(11, 'फटी'), l12: ls(12), sinhasan: T(12, 'सिंहासन'), prithvi12: T(12, 'पृथ्वी'), bitha: T(12, 'बिठा'),
    l13: ls(13), l14: ls(14), janak: T(14, 'जनक'), hal: T(14, 'हल'), mitti: T(14, 'मिट्टी'),
    l15: ls(15), laut: T(15, 'लौट'), l16: ls(16), l17: ls(17), samman: T(17, 'सम्मान'),
    l18: ls(18), l19: ls(19), maun: T(19, 'मौन'),
  });
  c.sc = [0, c.l2 - .3, c.l3 - .3, c.l5 - .3, c.l7 - .3, c.l9 - .3, c.l11 - .3, c.l13 - .3, c.l15 - .3, c.l18 - .3];
  c.moods = [[0, 'mystery'], [c.sc[1], 'warm'], [c.sc[2], 'soft'], [c.sc[3], 'soft'], [c.sc[4], 'tension'], [c.sc[5], 'soft'], [c.sc[6], 'magic'], [c.sc[7], 'warm'], [c.sc[8], 'soft'], [c.sc[9], 'rise']];
  c.sfx = [
    [.05, 'bell', -16], [c.dharti0, 'swell', -17], [c.ram1, 'shimmer', -17],
    [c.sc[1], 'whoosh', -16], [c.l2, 'title', -18], [c.ayodhya, 'conch', -16],
    [c.sc[2], 'whoosh', -16], [c.pavitra, 'shimmer', -15], [c.l4, 'title', -18],
    [c.sc[3], 'whoosh', -16], [c.munivar, 'title', -19], [c.praja, 'drum', -15], [c.shapath6, 'stamp', -16],
    [c.sc[4], 'whoosh', -16], [c.ekbaar, 'fire', -12], [c.ab, 'stamp', -15],
    [c.sc[5], 'whoosh', -16], [c.man, 'bell', -18], [c.vachan, 'bell', -18], [c.karm, 'bell', -18], [c.prithvi10, 'swell', -15],
    [c.sc[6], 'whoosh', -16], [c.phati - .1, 'thunder', -10], [c.sinhasan, 'swell', -13], [c.sinhasan, 'shimmer', -14], [c.bitha, 'bell', -15],
    [c.sc[7], 'whoosh', -16], [c.janak, 'title', -18], [c.mitti, 'shimmer', -14],
    [c.sc[8], 'whoosh', -16], [c.laut, 'thunder', -18], [c.l16, 'bell', -18], [c.samman, 'shimmer', -15],
    [c.sc[9], 'whoosh', -16], [c.maun, 'swell', -15], [c.vend + .2, 'conch', -13],
  ];
  return c;
}
