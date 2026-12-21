// Cue times, scenes and SFX for "Jalandhara" (felt style, 16:9, English captions). Voiceover pauses were tightened (tighten.py).
export function buildCues(J) {
  const W = J.words, nz = s => s.toLowerCase().replace(/[^a-z']/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s;
  const c = { D: J.duration, vend: J.voice_end, words: W };
  for (let i = 0; i < 12; i++) c['l' + i] = ls(i);
  Object.assign(c, {
    demon: T(0, 'demon'), anger: T(0, 'anger'), difficult: T(1, 'difficult'), mahadev1: T(1, 'mahadev'),
    purana: T(2, 'purana'), fire: T(2, 'fire'), third: T(2, 'third'), fell: T(2, 'fell'), ocean: T(2, 'ocean'), child: T(2, 'child'), born: T(2, 'born'), named: T(3, 'named'),
    defeat4: T(4, 'defeat'), gods: T(4, 'gods'), seize: T(4, 'seize'), heaven: T(4, 'heaven'),
    strength: T(5, 'strength'), wife: T(5, 'wife'), vrinda5: T(5, 'vrinda'), devotion: T(5, 'devotion'), vow6: T(6, 'vow'), noone: T(6, 'no'),
    blows: T(7, 'blows'), down: T(7, 'down'), vishnu8: T(8, 'vishnu'), form: T(8, 'form'), vow8: T(8, 'vow'), broken: T(8, 'broken'),
    moment: T(9, 'moment'), mahadev9: T(9, 'mahadev'), ended: T(9, 'ended'),
    truth: T(10, 'truth'), cursed: T(10, 'cursed'), memory: T(10, 'memory'), tulsi: T(10, 'tulsi'),
    power: T(11, 'power'), never: T(11, 'never'), rested: T(11, 'rested'), faith: T(11, 'faith'),
  });
  c.sc = [0, c.l2 - .3, c.l4 - .3, c.l5 - .3, c.l7 - .3, c.l8 - .3, c.l9 - .3, c.l10 - .3, c.l11 - .3];
  c.moods = [[0, 'tension'], [c.sc[1], 'mystery'], [c.sc[2], 'battle'], [c.sc[3], 'divine'], [c.sc[4], 'battle'], [c.sc[5], 'mystery'], [c.sc[6], 'tension'], [c.sc[7], 'sad'], [c.sc[8], 'soft']];
  const WH = -30;
  c.sfx = [
    [.05, 'thunder', -16], [c.anger, 'fire', -15], [c.difficult, 'drum', -16],
    [c.sc[1], 'whoosh', WH], [c.purana, 'bell', -20], [c.fire, 'fire', -15], [c.fell, 'swell', -16], [c.ocean, 'splash', -13], [c.child, 'shimmer', -15], [c.named, 'title', -18],
    [c.sc[2], 'whoosh', WH], [c.defeat4, 'clang', -16], [c.gods, 'stamp', -16], [c.heaven, 'conch', -16],
    [c.sc[3], 'whoosh', WH], [c.devotion, 'bell', -18], [c.vow6, 'swell', -16], [c.vow6, 'shimmer', -17],
    [c.sc[4], 'whoosh', WH], [c.blows, 'clang', -12], [c.blows + .45, 'clang', -14], [c.down, 'clang', -13],
    [c.sc[5], 'whoosh', WH], [c.vishnu8, 'shimmer', -15], [c.form, 'swell', -16], [c.broken, 'shatter', -13],
    [c.sc[6], 'whoosh', WH], [c.mahadev9, 'thunder', -13], [c.ended, 'clang', -11], [c.ended + .1, 'fire', -14],
    [c.sc[7], 'whoosh', WH], [c.cursed, 'thunder', -18], [c.tulsi, 'shimmer', -15], [c.tulsi, 'bell', -19],
    [c.sc[8], 'whoosh', WH], [c.faith, 'swell', -16], [c.vend + .2, 'conch', -14],
  ];
  return c;
}
