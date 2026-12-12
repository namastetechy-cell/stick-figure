// Cue times, scene starts and SFX for the felt test episode: Panchmukhi Hanuman vs Ahiravan
export function buildCues(J) {
  const W = J.words, nz = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: +(J.duration + 1.2).toFixed(2), words: W, estimated: !!J.estimated };
  Object.assign(c, {
    paatal: T(0, 'Paatal'), vedi: T(0, 'vedi'), ram: T(0, 'Ram'), bandhe: T(0, 'bandhe'),
    ahi1: T(1, 'Ahiravan'), talwaar: T(1, 'talwaar'), uthi: T(1, 'uthi'), par1: T(1, 'par'), hanu1: T(1, 'Hanuman'), pahunch: T(1, 'pahunch'),
    l2: ls(2), jaan: T(2, 'jaan'), p1: T(2, 'paanch', 0), deepak: T(2, 'deepakon'), p2: T(2, 'paanch', 1), dishaon: T(2, 'dishaon'), p3: T(2, 'paanch', 2), diye: T(2, 'diye'),
    l3: ls(3), ek3: T(3, 'ek'), saath: T(3, 'saath'), tab: T(3, 'Tab'), panch3: T(3, 'Panchmukhi'), roop3: T(3, 'roop'),
    dakshin: T(4, 'Dakshin'), nara: T(4, 'Narasimha'), paschim: T(4, 'Paschim'), garud: T(4, 'Garud'), uttar: T(4, 'Uttar'), varaah: T(4, 'Varaah'),
    aakaash: T(4, 'Aakaash'), haya: T(4, 'Hayagreev'), aur4: T(4, 'Aur'), purv: T(4, 'Purv'), hanu4: T(4, 'Hanuman'),
    ek5: T(5, 'Ek'), phoonk: T(5, 'phoonk'), paanchon: T(5, 'paanchon'), bujhe: T(5, 'bujhe'), aur5: T(5, 'aur'), ahi5: T(5, 'Ahiravan'), ant: T(5, 'ant'),
    l6: ls(6), raksha: T(6, 'raksha'), follow: T(6, 'Follow'), jai: T(6, 'Jai'), end: le(6),
  });
  c.sc = [0, c.l2 - .3, c.tab - .25, c.aur5 - .2, c.l6 - .3];
  c.sfx = [
    [.05, 'bell', -14], [c.paatal, 'title', -16], [c.ram, 'pop', -18], [c.ahi1, 'drum', -12], [c.uthi - .15, 'clang', -13], [c.hanu1 - .15, 'boom', -11], [c.hanu1 - .1, 'shimmer', -15],
    [c.sc[1], 'whoosh', -14], [c.p1, 'title', -16], ...[0, 1, 2, 3, 4].map(i => [c.p1 + .1 + i * .28, 'lamp', -17]), [c.ek3, 'title', -16], [c.saath, 'drum', -13],
    [c.sc[2] - .4, 'riser', -14], [c.tab, 'boom', -9], [c.tab, 'shimmer', -13], [c.panch3, 'swell', -15], [c.panch3, 'title', -16],
    [c.nara, 'roar', -12], [c.dakshin, 'title', -17], [c.paschim, 'title', -17], [c.garud, 'shimmer', -15], [c.uttar, 'title', -17], [c.varaah, 'drum', -13],
    [c.aakaash, 'title', -17], [c.haya, 'shimmer', -15], [c.aur4, 'title', -17], [c.hanu4, 'bell', -13],
    ...[0, 1, 2, 3, 4].map(i => [c.ek5 + i * .12, 'lamp', -18]), [c.phoonk, 'blow', -10], ...[0, 1, 2, 3, 4].map(i => [c.bujhe + i * .08, 'puff', -15]),
    [c.sc[3], 'whoosh', -13], [c.ahi5 + .2, 'thud', -9], [c.ant - .2, 'title', -15], [c.ant, 'drum', -12],
    [c.sc[4], 'whoosh', -14], [c.l6, 'swell', -15], [c.follow, 'pop', -13], [c.follow + .6, 'click', -10], [c.jai, 'bell', -12],
  ];
  return c;
}
