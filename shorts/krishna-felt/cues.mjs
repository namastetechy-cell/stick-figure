// Cue times, scenes and SFX for "Krishna ne shastra kyun nahi uthaya" (felt style)
export function buildCues(J) {
  const W = J.words, nz = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: J.duration, vend: J.voice_end, words: W };
  Object.assign(c, {
    maha: T(0, 'Mahabharat'), krishna0: T(0, 'Krishna'), shastra0: T(0, 'shastra'), kyun0: T(0, 'kyun'), nahi0: T(0, 'nahi'),
    l1: ls(1), shakti1: T(1, 'shaktishaali'), yoddha: T(1, 'yoddha'),
    l2: ls(2), udyog: T(2, 'Udyog'), dur2: T(2, 'Duryodhan'), arj2: T(2, 'Arjun'), sahay2: T(2, 'sahayata'), dwarka: T(2, 'Dwarka'), le2: le(2),
    l3: ls(3), so3: T(3, 'so'), dur3: T(3, 'Duryodhan'), sirhane: T(3, 'sirhane'), arj3: T(3, 'Arjun'), charan: T(3, 'charanon'), jaage: T(3, 'jaage'), nazar: T(3, 'nazar'), arj3b: T(3, 'Arjun', 1),
    l4: ls(4), adhikaar: T(4, 'adhikaar'), le4: le(4),
    l5: ls(5), sach: T(5, 'sach'), dekha: T(5, 'dekha'), isliye5: T(5, 'Isliye'), dono5: T(5, 'dono'), le5: le(5),
    l6: ls(6), narayani: T(6, 'Narayani'), doosri: T(6, 'doosri'), akela: T(6, 'akela'), shastra6: T(6, 'shastra'), uthaunga: T(6, 'uthaunga'),
    l7: ls(7), chhote: T(7, 'chhote'), chunenge: T(7, 'chunenge'),
    l8: ls(8), mujhe: T(8, 'mujhe'), aap: T(8, 'aap'),
    l9: ls(9), khushi: T(9, 'khushi'), sena9: T(9, 'sena'), laut: T(9, 'laut'),
    l10: ls(10), nyay: T(10, 'nyay'), chunaav: T(10, 'chunaav'), kise1: T(10, 'kise'), shakti10: T(10, 'shakti'), kise2: T(10, 'kise', 1), maarg: T(10, 'maargdarshan'),
    l11: ls(11), shastra11: T(11, 'shastra'), saarthi: T(11, 'saarthi'), rath: T(11, 'rath'), gita: T(11, 'Gita'), updesh: T(11, 'updesh'),
    l12: ls(12), shastra12: T(12, 'shastra'), sahi: T(12, 'sahi'), disha: T(12, 'disha'), jeeta: T(12, 'jeeta'), end: le(12),
  });
  c.sc = [0, c.l2 - .3, c.l3 - .3, c.l6 - .3, c.l8 - .3, c.l9 - .25, c.l10 - .25, c.l11 - .25];
  // music moods: [start, mood]
  c.moods = [[0, 'mystery'], [c.sc[1], 'warm'], [c.sc[2], 'soft'], [c.sc[3], 'tension'], [c.sc[4], 'warm'], [c.sc[5], 'warm'], [c.sc[6], 'soft'], [c.sc[7], 'rise']];
  c.sfx = [
    [.05, 'bell', -16], [c.maha, 'title', -18], [c.shastra0, 'shimmer', -17], [c.nahi0, 'stamp', -15], [c.shakti1, 'swell', -17], [c.shakti1, 'title', -18],
    [c.sc[1], 'whoosh', -16], [c.udyog, 'title', -18], [c.dwarka, 'conch', -16],
    [c.sc[2], 'whoosh', -16], [c.jaage, 'shimmer', -17], [c.nazar, 'pop', -18], [c.adhikaar, 'title', -18], [c.dono5, 'title', -18],
    [c.sc[3], 'whoosh', -16], [c.narayani, 'drum', -14], [c.akela, 'bell', -16], [c.shastra6 + .3, 'stamp', -15], [c.chhote, 'title', -18],
    [c.sc[4], 'whoosh', -16], [c.l8, 'title', -18], [c.aap, 'shimmer', -15],
    [c.sc[5], 'whoosh', -16], [c.sena9, 'drum', -15], [c.laut, 'title', -18],
    [c.sc[6], 'whoosh', -16], [c.nyay, 'title', -17], [c.shakti10, 'pop', -16], [c.maarg, 'shimmer', -15],
    [c.sc[7], 'whoosh', -15], [c.saarthi, 'title', -17], [c.gita, 'swell', -15], [c.gita, 'bell', -16], [c.sahi, 'title', -17], [c.vend + .1, 'conch', -13],
  ];
  return c;
}
