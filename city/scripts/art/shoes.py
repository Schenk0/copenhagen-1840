"""Assemble the recorded shoe bank. Run with a local directory for the original CC0 files."""
from functools import lru_cache
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import urllib.request

import numpy as np
from scipy.signal import butter, sosfilt
from scipy.ndimage import maximum_filter1d, uniform_filter1d

here = Path(__file__).parent
manifest = json.loads((here / 'shoes.json').read_text())
cache = Path(sys.argv[1])
cache.mkdir(parents=True, exist_ok=True)
city = here.parent.parent
rate = 32000
ms = rate // 1000


@lru_cache(maxsize=3)
def recording(number):
    item = manifest[str(number)]
    path = cache / f'{number}.mp3'
    if not path.exists():
        req = urllib.request.Request(item['media'], headers={'User-Agent': 'Copenhagen1840/1.0'})
        with urllib.request.urlopen(req, timeout=90) as r:
            path.write_bytes(r.read())
    if hashlib.sha256(path.read_bytes()).hexdigest() != item['sha256']:
        raise ValueError(f'Check the file and rights on {item["source"]} before rebuilding')
    raw = subprocess.check_output(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', str(path),
        '-ar', str(rate), '-ac', '1', '-f', 'f32le', '-'])
    return np.frombuffer(raw, '<f4')


def cut(source, start, duration, low=60, high=13000):
    x = recording(source)[start*ms:(start+duration)*ms]
    if len(x) != duration*ms:
        raise ValueError((source, start, duration))
    return sosfilt(butter(3, [low, high], btype='bandpass', fs=rate, output='sos'), x)


# Compare energy over a fixed stride window, giving extra weight to the
# sharper tap of a hard shoe. Keep real differences in the heel-to-toe roll.
presence = butter(1, 1800, btype='high', fs=rate, output='sos')


def matched(x):
    y = x + .57*sosfilt(presence, x)
    return x * (400*ms / np.sum(y*y))**.5


groups = {}
pause = np.zeros(96*ms)
parts = [pause]


def roll(heel, sole, ms_later):
    # The first click lands at contact, the sole follows it onto the stone.
    shift = ms_later*ms
    return matched(heel) + .93*np.pad(matched(sole), (shift, 0))[:len(heel)]


def clip(name, x, db):
    length = len(x)//ms
    attack = 24 if name == 'cloth' else 5
    x[:attack*ms] *= np.linspace(0, 1, attack*ms)
    release = 142 if name in ('stone', 'run') else 84
    x[-release*ms:] *= np.linspace(1, 0, release*ms)**2
    sound = matched(x)*10**(db/20)
    # A few hard taps have very high crests. Duck the whole contact
    # briefly to leave room for MP3, without clipping individual samples.
    crest = maximum_filter1d(np.abs(sound), 6*ms)
    sound *= uniform_filter1d(.80/np.maximum(.80, crest), 5*ms)
    groups.setdefault(name, []).append([sum(map(len, parts))/rate, length/1000])
    parts.extend([sound, pause])


# Starts in milliseconds. Each cut contains a complete step. The boot on
# rock supplies the weight, the dress shoe on a hard floor the leather click.
# Keeping both in one sound lets them share a position, pitch and envelope.
walk = [1862, 2791, 3750, 4704, 6499, 7450, 8356, 9281, 10270, 11255, 13198, 14084]
clicks = [
    (637555, 401, 21), (560478, 7312, 17), (637555, 925, 13), (560478, 15403, 7),
    (637555, 1415, 5), (560478, 16700, 22), (637555, 2424, 3), (560478, 17970, 11),
    (637555, 2965, 18), (560478, 21340, 9), (637555, 3469, 6), (560478, 22367, 10),
]
for foot, (source, step, delay) in zip(walk, clicks, strict=True):
    sole = cut(558472, foot, 371, 55, 2540)
    heel = cut(source, step, 371, 189, 8900)
    clip('stone', roll(heel, sole, delay), -23.5)

run = [2215, 2614, 4462, 5221, 5980, 6359, 7117, 8256, 12162, 16338]
fast = [27864, 28300, 28806, 29350, 30341, 31912, 32385, 32878, 33412, 34507]
for foot, step, delay in zip(run, fast, [5, 4, 7, 3, 5, 9, 9, 11, 16, 18], strict=True):
    sole = cut(558471, foot, 284, 69, 1730)
    heel = cut(560478, step, 284, 205, 9800)
    clip('run', roll(heel, sole, delay), -22.5)

# The wood recording has separate takes in boots and town shoes.
for start in [7843, 8872, 10365, 11252, 12097, 21145, 22117, 23043]:
    clip('wood', cut(543685, start, 391), -24.5)
for start in [1016, 2136, 3319, 4238, 6342, 7351, 9402, 10380]:
    clip('dirt', cut(530589, start, 376, 60, 8900), -25.5)
for start in [1099, 4268, 5297, 8564, 9625, 10510, 12474, 13448, 14576, 16847, 17784, 18873]:
    # Keep the soft pressure of trampled grass under the higher rustle.
    leaf = cut(556042, start, 411, 52, 4600)
    body = sosfilt(butter(1, 255, btype='low', fs=rate, output='sos'), leaf)
    clip('grass', leaf + 1.65*body, -27)
for start in [8350, 8913, 9629, 10418, 11057, 12867, 13303, 14255]:
    clip('cloth', cut(555307, start, 279, 195, 10600), -25)

output = city / 'assets/sound/shoes'
output.mkdir(exist_ok=True, parents=True)
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-f', 'f32le',
    '-ar', str(rate), '-ac', '1', '-i', '-', '-codec:a', 'libmp3lame', '-b:a', '112k',
    '-map_metadata', '-1', str(output / 'shoes.mp3')],
    check=True, input=np.concatenate(parts).astype('<f4').tobytes())

lines = ["// Cut times in seconds, generated by scripts/art/shoes.py.",
         "export {default as shoes} from '../../assets/sound/shoes/shoes.mp3'", "",
         "export const shoeCuts={"]
for name, cuts in groups.items():
    lines.append(f'  {name}:[')
    for i in range(0, len(cuts), 6):
        lines.append('    ' + json.dumps(cuts[i:i+6], separators=(',', ':'))[1:-1] + ',')
    lines.append('  ],')
lines.append('} as const')
(city / 'src/soundscape/shoes.ts').write_text('\n'.join(lines)+'\n')
