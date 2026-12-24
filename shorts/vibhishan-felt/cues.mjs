// Cue times, scenes and SFX for "Vibhishan" (felt style, 9:16, English captions). Voiceover pauses were tightened (tighten.py).
export function buildCues(J) {
  const W = J.words, nz = s => s.toLowerCase().replace(/[^a-z']/g, '');
  const T = (line, needle, k = 0) => { const m = W.filter(w => w.line === line && nz(w.w).startsWith(nz(needle))); if (!m[k]) throw new Error('cue ' + line + ' ' + needle); return m[k].s; };
  const ls = l => W.find(w => w.line === l).s;
  const c = { D: J.duration, vend: J.voice_end, words: W };
  for (let i = 0; i < 12; i++) c['l' + i] = ls(i);
  Object.assign(c, {
    vib0: T(0, 'vibhishan'), switched: T(0, 'switched'), sides: T(0, 'sides'), know: T(1, 'know'),
    one: T(2, 'one'), brahma2: T(2, 'brahma'), boon: T(2, 'boon'), power: T(2, 'power'), mind: T(3, 'mind'), dharma3: T(3, 'dharma'), worst: T(3, 'worst'),
    pleased: T(4, 'pleased'), immortal: T(4, 'immortal'), counted: T(5, 'counted'), seven: T(5, 'seven'), chir: T(5, 'chiranjeevis'),
    two: T(6, 'two'), crowned: T(6, 'crowned'), king: T(6, 'king'), seashore: T(6, 'seashore'), war: T(6, 'war'), began: T(6, 'began'),
    three: T(7, 'three'), wife: T(7, 'wife'), sarama: T(7, 'sarama'), secretly: T(7, 'secretly'), comforted: T(7, 'comforted'), vatika: T(7, 'vatika'), news: T(7, 'news'), ram7: T(7, 'ram'),
    four: T(8, 'four'), indrajit: T(8, 'indrajit'), magic: T(8, 'magic'), fake: T(8, 'fake'), death: T(8, 'death'), vib8: T(8, 'vibhishan'), told: T(8, 'told'), illusion: T(8, 'illusion'),
    traitor: T(9, 'traitor'), simply: T(10, 'simply'), person: T(10, 'person'), never: T(10, 'never'), dharma10: T(10, 'dharma'), think: T(11, 'think'),
  });
  c.sc = [0, c.l2 - .3, c.l5 - .3, c.l6 - .3, c.l7 - .3, c.l8 - .3, c.l9 - .3];
  c.moods = [[0, 'mystery'], [c.sc[1], 'divine'], [c.sc[2], 'rise'], [c.sc[3], 'fair'], [c.sc[4], 'sad'], [c.sc[5], 'tension'], [c.sc[6], 'soft']];
  const WH = -30;
  c.sfx = [
    [.05, 'swell', -18], [c.switched, 'whoosh', WH], [c.know, 'drum', -16],
    [c.sc[1], 'whoosh', WH], [c.one, 'stamp', -15], [c.brahma2, 'bell', -18], [c.boon, 'shimmer', -16], [c.power, 'knock', -14], [c.dharma3, 'swell', -16], [c.immortal, 'shimmer', -14], [c.immortal, 'conch', -16],
    [c.sc[2], 'whoosh', WH], [c.seven, 'bell', -18], [c.chir, 'title', -17],
    [c.sc[3], 'whoosh', WH], [c.two, 'stamp', -15], [c.crowned, 'shimmer', -15], [c.king, 'conch', -15], [c.war, 'drum', -16],
    [c.sc[4], 'whoosh', WH], [c.three, 'stamp', -15], [c.comforted, 'bell', -20], [c.news, 'shimmer', -15],
    [c.sc[5], 'whoosh', WH], [c.four, 'stamp', -15], [c.magic, 'swell', -16], [c.death, 'clang', -13], [c.death, 'thunder', -16], [c.illusion, 'shatter', -14],
    [c.sc[6], 'whoosh', WH], [c.traitor, 'drum', -14], [c.dharma10, 'swell', -16], [c.think, 'title', -16], [c.vend + .4, 'conch', -15],
  ];
  return c;
}
