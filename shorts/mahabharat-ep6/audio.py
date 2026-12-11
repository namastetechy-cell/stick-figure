# Voice + mood-changing music bed (out/music_bed.wav, ducked under the voice) + SFX -> out/audio.wav
import sys, os, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../lib/audio'))
from mgaudio import sfx
from mgaudio.mix import Mix
from mgaudio.core import Sound
C = json.load(open(os.path.join(HERE, 'cues.json'))); D = C['D']
vo, _ = sf.read(os.path.join(HERE, 'out/vo_tight.wav')); bed, _ = sf.read(os.path.join(HERE, 'out/music_bed.wav'))
m = Mix(duration=D, bpm=80)
g = m.group('music'); g.level = -33
m.track('bed', group='music').add(Sound(bed), at=0)
m.track('voice', level=-15.5, group='vo', hp=80).add(Sound(vo), at=0)
g.duck(by='voice', mode='env', depth=6, attack=.02, hold=.08, release=.35, thresh=-38)
g.duck(by='sfx', mode='trigger', depth=2, attack=.006, hold=.05, release=.25)
K = {'shimmer': lambda: sfx.shimmer_hit('D5'), 'morph': lambda: sfx.morph(.45, True, 'D4'), 'morphD': lambda: sfx.morph(.45, False, 'A3'),
     'magic': lambda: sfx.magic(1.0, key='D'), 'paper': lambda: sfx.paper('rustle', .5), 'pop': lambda: sfx.pop('mouth'), 'whoosh': lambda: sfx.whoosh(.5, 'soft'),
     'chime': lambda: sfx.chime(('D6', 'F#6', 'A6', 'D7')), 'ding': lambda: sfx.ding('A6'), 'tick': lambda: sfx.click('soft'), 'sparkle': lambda: sfx.sparkle(1.0, key='D'),
     'fire': lambda: sfx.whoosh(1.1, 'air', peak=.3), 'thud': lambda: sfx.impact('soft', size=.6), 'curse': lambda: sfx.magic(.9, key='D', up=False),
     'riser': lambda: sfx.riser(1.0, 'hybrid', note='D3'), 'impact': lambda: sfx.impact('cinematic', size=.9), 'wind': lambda: sfx.whoosh(1.2, 'air', peak=.5), 'stamp': lambda: sfx.stamp('seal'), 'water': lambda: sfx.splash() if hasattr(sfx, 'splash') else sfx.bubbles(.8), 'drip': lambda: sfx.drip(), 'lock': lambda: sfx.click('hard') if False else sfx.stamp('seal'), 'click': lambda: sfx.click('soft')}
for t, k, gn, pan in C['sfx']: m.sfx(K[k](), at=max(0, t), gain=gn, pan=pan)
m.export(os.path.join(HERE, 'out/audio.wav'), lufs=-14, tp=-1.5)
