import sys, json, os
import soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../lib/audio'))
import mgaudio as mg
from mgaudio import recipes, sfx
from mgaudio.core import Sound
C = json.load(open(os.path.join(HERE, 'cues.json'))); D = C['D']
vo, sr = sf.read(os.path.join(HERE, 'out/vo_tight.wav')); assert sr == 48000
m = recipes.ambient(duration=D, key='D', flavor='piano', outro=D - 2.4, music_level=-34, sfx_duck=2.0)
m.track('voice', level=-15.5, group='vo', hp=80).add(Sound(vo), at=0)
m.group('music').duck(by='voice', mode='env', depth=6, attack=.02, hold=.08, release=.35, thresh=-38)
K = {'shimmer': lambda: sfx.shimmer_hit('E5'), 'morph': lambda: sfx.morph(.45, True, 'D4'), 'morphD': lambda: sfx.morph(.45, False, 'A3'),
     'magic': lambda: sfx.magic(1.0, key='D'), 'paper': lambda: sfx.paper('rustle', .5), 'pop': lambda: sfx.pop('mouth'), 'whoosh': lambda: sfx.whoosh(.5, 'soft'),
     'chime': lambda: sfx.chime(('D6', 'F#6', 'A6', 'D7')), 'ding': lambda: sfx.ding('A6'), 'pen': lambda: sfx.pen('quill', 1.2) if False else sfx.pen('pen', 1.2),
     'tick': lambda: sfx.click('soft'), 'sparkle': lambda: sfx.sparkle(1.0, key='D'), 'stamp': lambda: sfx.stamp('seal'), 'swish': lambda: sfx.swish(.3), 'click': lambda: sfx.click('soft')}
for t, k, g, pan in C['sfx']: m.sfx(K[k](), at=max(0, t), gain=g, pan=pan)
m.export(os.path.join(HERE, 'out/audio.wav'), lufs=-14, tp=-1.5)
