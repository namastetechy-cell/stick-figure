// Cue times, scenes and SFX for "Mandodari kaun thin?" (felt style). Words are Devanagari (see script.txt).
export function buildCues(J) {
  const W = J.words, nz = s => s.replace(/[\s.,?!।…\-]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: J.duration, vend: J.voice_end, words: W };
  Object.assign(c, {
    ravan0: T(0, 'रावण'), mando0: T(0, 'मंदोदरी'), par0: T(0, 'पर'), vivah0: T(0, 'विवाह'), kaun0: T(0, 'कौन'),
    l1: ls(1), sundar1: T(1, 'सुंदर'), anokhi: T(1, 'अनोखी'),
    l2: ls(2), uttar: T(2, 'उत्तर'), pita: T(2, 'पिता'), may2: T(2, 'मय'), asur2: T(2, 'असुरों'), shilpi2: T(2, 'शिल्पी'),
    l3: ls(3), mata: T(3, 'माता'), apsara3: T(3, 'अप्सरा'), hema: T(3, 'हेमा'),
    l4: ls(4), van: T(4, 'वन'), shikar: T(4, 'शिकार'), ravan4: T(4, 'रावण'), bhent: T(4, 'भेंट'), may4: T(4, 'मय'),
    l5: ls(5), sundar5: T(5, 'सुंदर'), kanya5: T(5, 'कन्या'),
    l6: ls(6), kanya6: T(6, 'कन्या'), le6: le(6),
    l7: ls(7), shilpi7: T(7, 'शिल्पी'),
    l8: ls(8), putri: T(8, 'पुत्री'), mando8: T(8, 'मंदोदरी'), chahta: T(8, 'चाहता'), patni: T(8, 'पत्नी'), sweekar: T(8, 'स्वीकार'), le8: le(8),
    l9: ls(9), vivah9: T(9, 'विवाह'),
    l10: ls(10), divya: T(10, 'दिव्य'), shakti: T(10, 'शक्ति'), bhent10: T(10, 'भेंट'),
    l11: ls(11), putra: T(11, 'पुत्र'), megh: T(11, 'मेघनाद'), indra: T(11, 'इंद्रजीत'),
    l12: ls(12), lok: T(12, 'लोक'), mando12: T(12, 'मंदोदरी'), apsara12: T(12, 'अप्सरा'),
    l13: ls(13), shaap: T(13, 'शाप'), mendhki: T(13, 'मेंढकी'), tapasya: T(13, 'तपस्या'), kanya13: T(13, 'कन्या'), lauti: T(13, 'लौटीं'),
    l14: ls(14), valmiki14: T(14, 'वाल्मीकि'), nahi14: T(14, 'नहीं'),
    l15: ls(15), hanuman: T(15, 'हनुमान'), dekha: T(15, 'देखा'), tej: T(15, 'तेज'), sita: T(15, 'सीता'), baithe: T(15, 'बैठे'),
    l16: ls(16), shilpi16: T(16, 'शिल्पी'), apsara16: T(16, 'अप्सरा'), santaan: T(16, 'संतान'),
    l17: ls(17), lanka: T(17, 'लंका'), rani: T(17, 'रानी'), ravan17: T(17, 'रावण'), dharm: T(17, 'धर्म'), marg: T(17, 'मार्ग'), koshish: T(17, 'कोशिश'),
  });
  c.sc = [0, c.l2 - .3, c.l4 - .3, c.l6 - .3, c.l9 - .3, c.l11 - .3, c.l12 - .3, c.l15 - .3, c.l16 - .3];
  // music moods: [start, mood]
  c.moods = [[0, 'mystery'], [c.sc[1], 'warm'], [c.sc[2], 'forest'], [c.sc[3], 'soft'], [c.sc[4], 'wedding'], [c.sc[5], 'warm'], [c.sc[6], 'magic'], [c.sc[7], 'mystery'], [c.sc[8], 'rise']];
  c.sfx = [
    [.05, 'bell', -16], [c.mando0, 'shimmer', -15], [c.kaun0, 'pop', -16], [c.anokhi, 'shimmer', -17],
    [c.sc[1], 'whoosh', -16], [c.l2, 'title', -18], [c.may2, 'pop', -16], [c.apsara3, 'shimmer', -15],
    [c.sc[2], 'whoosh', -16], [c.shikar, 'drum', -16], [c.may4, 'pop', -17], [c.sundar5, 'shimmer', -15],
    [c.sc[3], 'whoosh', -16], [c.l6, 'title', -19], [c.l7, 'title', -19], [c.patni, 'heart', -15],
    [c.sc[4], 'whoosh', -16], [c.vivah9, 'bell', -14], [c.vivah9 + .2, 'conch', -15], [c.shakti, 'swell', -14], [c.shakti, 'shimmer', -15],
    [c.sc[5], 'whoosh', -16], [c.megh, 'title', -17], [c.indra, 'thunder', -18],
    [c.sc[6], 'whoosh', -16], [c.lok, 'title', -18], [c.apsara12, 'shimmer', -15], [c.shaap, 'thunder', -12], [c.mendhki, 'puff', -13], [c.mendhki + .3, 'croak', -14],
    [c.tapasya, 'bell', -16], [c.kanya13, 'puff', -13], [c.kanya13 + .1, 'shimmer', -14], [c.nahi14, 'stamp', -14],
    [c.sc[7], 'whoosh', -16], [c.hanuman, 'pop', -17], [c.tej, 'swell', -16], [c.sita, 'pop', -14],
    [c.sc[8], 'whoosh', -16], [c.shilpi16, 'title', -18], [c.apsara16, 'title', -18], [c.rani, 'shimmer', -15], [c.marg, 'swell', -14], [c.vend + .2, 'conch', -13],
  ];
  return c;
}
