// Cue times, scene starts, mood (music) changes and SFX for EP-4, built from words.json
export function buildCues(J) {
  const W = J.words, nz = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s, le = l => W.filter(w => w.line === l).pop().e;
  const c = { D: +(J.duration + 1.6).toFixed(2), words: W, M: .45 };
  Object.assign(c, {
    katha0: T(0, 'katha'), pehli0: T(0, 'pehli'), yagya0: T(0, 'yagya'), jahan: T(0, 'jahan'), naag: T(0, 'naag'), agni: T(0, 'agni'), kyun: T(0, 'Kyun'),
    l1: ls(1), janam1: T(1, 'Janamejay'), arjun: T(1, 'Arjun'), parpote: T(1, 'parpote'), parik1: T(1, 'Parikshit'), putra1: T(1, 'putra'),
    l2: ls(2), ekdin: T(2, 'din'), parik2: T(2, 'Parikshit'), krodh: T(2, 'krodh'), maun: T(2, 'maun'), shamik: T(2, 'Shamik'), gale: T(2, 'gale'), mara: T(2, 'mara'), saanp: T(2, 'saanp'), daal: T(2, 'daal'),
    l3: ls(3), shringi: T(3, 'Shringi'), shraap: T(3, 'shraap'), saat: T(3, 'saat'), nagraj: T(3, 'Nagraj'), takshak: T(3, 'Takshak'), mrityu3: T(3, 'mrityu'), aur3: T(3, 'Aur'), wahi: T(3, 'wahi'),
    l4: ls(4), janam4: T(4, 'Janamejay'), pita: T(4, 'pita'), badla: T(4, 'badla'), sarp4: T(4, 'sarp'), shuru4: T(4, 'shuru'),
    l5: ls(5), baalak: T(5, 'baalak'), aastik: T(5, 'Aastik'), vardaan: T(5, 'vardaan'), rukwa: T(5, 'rukwa'),
    l6: ls(6), vyas6: T(6, 'Vyas'), padhaare: T(6, 'padhaare'), janam6: T(6, 'Janamejay'), poorvajon: T(6, 'poorvajon'), poochhi: T(6, 'poochhi'), kehne: T(6, 'kehne'), vaish: T(6, 'Vaishampayan'), pehli6: T(6, 'pehli'), poora6: T(6, 'poora'), sunaaya: T(6, 'sunaaya'),
    l7: ls(7), shantanu: T(7, 'Shantanu'), ganga: T(7, 'Ganga'), mulaqat: T(7, 'mulaqat'), kaise: T(7, 'kaise'),
    l8: ls(8), aag: T(8, 'aag'), yagya8: T(8, 'yagya'), dharm: T(8, 'dharm'), khatam: T(8, 'khatam'), end: le(8),
  });
  c.sc = [0, ls(1) - .25, ls(2) - .25, ls(3) - .25, ls(4) - .25, ls(5) - .25, ls(6) - .25, ls(7) - .25, ls(8) - .25];
  c.drop = c.aur3;   // the dramatic hit: "Aur wahi hua"
  c.moods = [[0, 'curious'], [c.sc[1], 'mysterious'], [c.sc[2], 'serious'], [c.sc[3], 'dramatic'], [c.sc[4], 'serious'], [c.sc[5], 'warm'], [c.sc[6], 'mysterious'], [c.sc[7], 'warm'], [c.sc[8], 'thoughtful']];
  const M = c.M;
  c.sfx = [
    [.05, 'shimmer', -9, 0], [c.yagya0 - M, 'morph', -12, 0], [c.yagya0, 'fire', -14, 0], [c.naag, 'whoosh', -14, -.3], [c.naag + .5, 'whoosh', -15, .3], [c.kyun - M, 'morph', -11, 0], [c.kyun, 'ding', -14, 0],
    [c.sc[1], 'whoosh', -12, 0], [c.janam1, 'shimmer', -14, .2], [c.arjun, 'pop', -13, -.3], [c.parik1 - M, 'morph', -12, -.2], [c.putra1 - M, 'morph', -12, -.2],
    [c.sc[2], 'whoosh', -12, 0], [c.l2, 'paper', -14, 0], [c.parik2, 'pop', -13, .3], [c.krodh - M, 'morphD', -11, .3], [c.maun, 'chime', -18, -.3], [c.saanp - M, 'morphD', -11, 0], [c.daal, 'thud', -12, -.2],
    [c.sc[3], 'whoosh', -12, 0], [c.shraap, 'curse', -12, -.2], [c.saat, 'tick', -12, 0], [c.saat + .3, 'tick', -12, 0], [c.saat + .6, 'tick', -12, 0], [c.takshak - M, 'morphD', -10, .2], [c.mrityu3, 'riser', -16, 0], [c.aur3, 'impact', -9, 0],
    [c.sc[4], 'whoosh', -12, 0], [c.badla - M, 'morph', -11, 0], [c.badla, 'fire', -12, .2], [c.sarp4 - M, 'morphD', -11, .2],
    [c.sc[5], 'whoosh', -13, 0], [c.aastik, 'chime', -15, -.3], [c.vardaan - M, 'morph', -12, 0], [c.rukwa - M, 'morph', -12, 0], [c.rukwa, 'sparkle', -15, 0],
    [c.sc[6], 'whoosh', -12, 0], [c.vyas6, 'shimmer', -11, -.3], [c.poochhi - M, 'morph', -12, .3], [c.vaish, 'chime', -15, 0], [c.vaish + .1, 'morph', -12, 0], [c.poora6 - M, 'morph', -11, 0], [c.poora6, 'magic', -13, 0],
    [c.sc[7], 'whoosh', -12, 0], [c.l7, 'pop', -13, 0], [c.shantanu, 'pop', -14, -.3], [c.ganga, 'shimmer', -12, .3], [c.mulaqat - M, 'morph', -12, 0], [c.kaise, 'ding', -15, 0],
    [c.sc[8], 'whoosh', -12, 0], [c.aag, 'fire', -15, 0], [c.dharm - M, 'morph', -10, 0], [c.dharm, 'shimmer', -11, 0], [c.end + .3, 'pop', -13, 0],
  ];
  return c;
}
