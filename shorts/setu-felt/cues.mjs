// Cue times, scenes and SFX for "Nal aur Neel" (felt style, 16:9). Words are Devanagari (see script.txt).
export function buildCues(J) {
  const W = J.words, nz = s => s.replace(/[\s.,?!।…:\-]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s;
  const c = { D: J.duration, vend: J.voice_end, words: W };
  for (let i = 0; i < 17; i++) c['l' + i] = ls(i);
  Object.assign(c, {
    tair0: T(0, 'तैरे'), kisne: T(0, 'किसने'), nal1: T(1, 'नल'), rochak: T(1, 'रोचक'),
    yuddh: T(2, 'युद्ध'), teen: T(2, 'तीन'), din2: T(2, 'दिन'), raasta2: T(2, 'रास्ता'), uttar: T(3, 'उत्तर'), dhanush: T(3, 'धनुष'), uthaya: T(3, 'उठाया'),
    prakat: T(4, 'प्रकट'), bole: T(4, 'बोले'), prabhu: T(5, 'प्रभु'), nal5: T(5, 'नल'), vishwa: T(5, 'विश्वकर्मा'),
    kushal: T(6, 'कुशल'), setu6: T(6, 'सेतु'), thaame: T(6, 'थामे'),
    vanar7: T(7, 'वानर'), ped: T(7, 'पेड़'), chattan: T(7, 'चट्टानें'), shila: T(7, 'शिलाएँ'), nal7: T(7, 'नल'), jodte: T(7, 'जोड़ते'), banaya: T(7, 'बनाया'),
    likhte8: T(8, 'लिखते'), paanch: T(8, 'पाँच'), poora: T(8, 'पूरा'),
    neel9: T(9, 'नील'), agni: T(10, 'अग्निदेव'), senapati: T(10, 'सेनापति'),
    tulsi: T(11, 'तुलसीदास'), manas11: T(11, 'रामचरितमानस'), samudra11: T(11, 'समुद्र'), nal11: T(11, 'नल'), bachpan: T(11, 'बचपन'), rishi11: T(11, 'ऋषि'), ashir11: T(11, 'आशीर्वाद'),
    chhoone: T(12, 'छूने'), parvat: T(12, 'पर्वत'), tairenge: T(12, 'तैरेंगे'),
    lok13: T(13, 'लोक'), ramnaam13: T(13, 'राम'), likha: T(13, 'लिखा'), tair13: T(13, 'तैर'),
    kaushal14: T(14, 'कौशल'), manas14: T(14, 'मानस'), ashir14: T(14, 'आशीर्वाद'), lok14: T(14, 'लोक'), aastha14: T(14, 'आस्था'),
    teeno15: T(15, 'तीनों'), ek15: T(15, 'एक'), kaushal16: T(16, 'कौशल'), ashir16: T(16, 'आशीर्वाद'), aastha16: T(16, 'आस्था'), samudra16: T(16, 'समुद्र'), raasta16: T(16, 'रास्ता'),
  });
  c.sc = [0, c.l2 - .3, c.l4 - .3, c.l5 - .3, c.l7 - .3, c.l9 - .3, c.l11 - .3, c.l12 - .3, c.l13 - .3, c.l14 - .3, c.l15 - .3];
  c.moods = [[0, 'mystery'], [c.sc[1], 'soft'], [c.l3 - .2, 'tension'], [c.sc[2], 'divine'], [c.sc[3], 'warm'], [c.sc[4], 'fair'], [c.sc[5], 'battle'],
    [c.sc[6], 'soft'], [c.sc[7], 'divine'], [c.sc[8], 'mystery'], [c.sc[9], 'warm'], [c.sc[10], 'rise']];
  const WH = -30;   // soft whooshes
  c.sfx = [
    [.05, 'waves', -16], [c.tair0, 'splash', -20], [c.kisne, 'bell', -20], [c.nal1, 'title', -20],
    [c.sc[1], 'whoosh', WH], [c.yuddh, 'title', -22], [c.din2, 'bell', -22], [c.dhanush, 'swell', -18], [c.uthaya, 'thunder', -16], [c.uthaya, 'waves', -14],
    [c.sc[2], 'whoosh', WH], [c.prakat, 'splash', -14], [c.prakat, 'conch', -15], [c.prakat + .2, 'shimmer', -16],
    [c.sc[3], 'whoosh', WH], [c.vishwa, 'shimmer', -16], [c.kushal, 'knock', -16], [c.setu6, 'knock', -18], [c.thaame, 'swell', -18],
    [c.sc[4], 'whoosh', WH], [c.ped, 'stamp', -20], [c.chattan, 'stamp', -19], [c.shila, 'splash', -20], [c.jodte, 'knock', -16], [c.jodte + .45, 'knock', -18], [c.banaya, 'splash', -18], [c.paanch, 'drum', -16], [c.poora, 'title', -18],
    [c.sc[5], 'whoosh', WH], [c.neel9, 'pop', -18], [c.agni, 'fire', -15], [c.senapati, 'drum', -14],
    [c.sc[6], 'whoosh', WH], [c.tulsi, 'bell', -18], [c.bachpan, 'shimmer', -18], [c.ashir11, 'swell', -15], [c.ashir11, 'shimmer', -16],
    [c.sc[7], 'whoosh', WH], [c.chhoone, 'shimmer', -16], [c.tairenge, 'splash', -14],
    [c.sc[8], 'whoosh', WH], [c.ramnaam13, 'bell', -17], [c.tair13, 'splash', -15],
    [c.sc[9], 'whoosh', WH], [c.kaushal14, 'pop', -18], [c.ashir14, 'pop', -18], [c.aastha14, 'pop', -18],
    [c.sc[10], 'whoosh', WH], [c.kaushal16, 'pop', -20], [c.ashir16, 'pop', -20], [c.aastha16, 'pop', -20], [c.raasta16, 'swell', -15], [c.vend + .2, 'conch', -14],
  ];
  return c;
}
