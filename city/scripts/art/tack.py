"""Edit the horse recordings. See assets/sound/tack for credits. Run from city with an external cache directory."""
from functools import lru_cache
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import urllib.request
from urllib.parse import urlparse

from riding import rides

import numpy as np
from scipy.signal import butter, sosfiltfilt


here = Path(__file__).parent
manifest = json.loads((here / 'tack.json').read_text())
cache = Path(sys.argv[1])
cache.mkdir(parents=True, exist_ok=True)
city = here.parent.parent
output = city / 'assets/sound/tack'
output.mkdir(parents=True, exist_ok=True)
rate = 32000


@lru_cache(maxsize=None)
def recording(number):
    item = manifest[str(number)]
    suffix = Path(urlparse(item['media']).path).suffix
    path = cache / f'{number}{suffix}'
    if not path.exists():
        req = urllib.request.Request(item['media'], headers={'User-Agent': 'Copenhagen1840/1.0'})
        with urllib.request.urlopen(req, timeout=90) as r:
            path.write_bytes(r.read())
    if hashlib.sha256(path.read_bytes()).hexdigest() != item['sha256']:
        raise ValueError(f'Check the file and rights on {item["source"]} before rebuilding')
    raw = subprocess.check_output(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', str(path),
        '-ar', str(rate), '-ac', '1', '-f', 'f32le', '-'])
    return np.frombuffer(raw, '<f4')


def cut(number, start, duration, low=76, high=13000):
    i, n = round(start * rate), round(duration * rate)
    wave = recording(number)[i:i+n]
    if len(wave) != n:
        raise ValueError(f'Not enough sound in {number} at {start}')
    # Keep the low body of each strike but leave out the optical track hum.
    band = butter(3, [low, high], btype='bandpass', fs=rate, output='sos')
    return sosfiltfilt(band, wave)


def rms(wave):
    return np.mean(wave**2)**.5


# Space out the edits to keep MP3 transients out of neighbouring cues.
silence = np.zeros(round(rate*.076))
tape = [silence]
cuts = {}


def sound(group, wave, fade, release, level=.093):
    n, m = round(rate * fade), round(rate * release)
    wave[:n] *= np.linspace(0, 1, n)
    wave[-m:] *= np.linspace(1, 0, m)
    wave *= min(level / rms(wave), .81 / np.max(np.abs(wave)))
    start = sum(map(len, tape))
    tape.extend([wave, silence])
    cuts.setdefault(group, []).append([start/rate, len(wave)/rate])


def pair(group, a, b, weight, fade=.002, release=.084):
    # A single hoof landing carries both the shoe and the ground beneath.
    sound(group, a/rms(a) + weight*b/rms(b), fade, release)


# Times mark the first strong attack in each recording. Line up two
# perspectives on the strike rather than adding a second hoof in play.
for stone, iron in [(9.583, 17.097), (11.753, 15.860), (12.100, 19.017), (12.833, 17.417),
                    (15.423, 20.227), (16.143, 19.927), (18.453, 16.783), (19.860, 21.163)]:
    pair('stone', cut(479701, stone-.013, .174, 85, 3700),
         cut(437103, iron-.013, .174, 630, 7410), .78)

for turf, grit in [(5.470, 6.953), (6.173, 7.540), (6.513, 8.317), (6.917, 8.990),
                   (7.270, 11.003), (11.300, 13.027), (15.723, 18.483), (17.197, 19.813)]:
    pair('earth', cut(479739, turf-.023, .204, 79, 2280),
         cut(479693, grit-.019, .204, 543, 5910), .39, .009, .126)

for boards, deck in [(13.407, 3.067), (14.977, 3.307), (15.787, 3.697), (18.303, 4.040),
                     (21.597, 4.340), (22.977, 4.467), (23.497, 6.593), (27.660, 6.813)]:
    pair('bridge', cut(437102, boards-.014, .188, 98, 7510),
         cut(479700, deck-.014, .188, 71, 2370), .87, release=.118)

# Separate the bridle moving overhead from the rider's weight on the seat.
for rings, belt in [(8.080, .268), (9.754, .599), (12.768, .905),
                    (13.458, 1.17), (16.178, 1.437), (17.143, 1.762)]:
    pair('harness', cut(481830, rings, .218, 875, 8800),
         cut(493154, belt, .218, 1740, 9910), .28, .024, .061)

for seat, fold in [(8.264, .98), (10.521, 1.887), (12.183, 4.322),
                   (15.745, 4.54), (16.347, 6.421)]:
    pair('saddle', cut(481830, seat, .337, 172, 2010),
         cut(454624, fold, .337, 740, 3910), .58, .047, .098)

# Quiet nasal puffs and longer blows are separate from an animal calling out.
for offset in (2.79, 3.43, 4.684, 5.897):
    sound('breath', cut(531429, offset, .276, 119, 3650), .041, .066)
for offset in (9.707, 13.182):
    sound('breath', cut(479792, offset, .507, 131, 3440), .051, .112)
for offset, duration in [(.138, .602), (1.51, .621), (4.871, .68), (7.704, .666)]:
    sound('snort', cut(538697, offset, duration, 97, 6900), .037, .059)
sound('snort', cut(531429, .084, .73, 78, 9600), .056, .076)
for offset, duration in [(5.084, 1.53), (15.744, 1.824)]:
    sound('whinny', cut(416873, offset, duration, 197, 4900), .173, .132)

def write(stem, bitrate):
    subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-f', 'f32le',
        '-ar', str(rate), '-ac', '1', '-i', '-', '-codec:a', 'libmp3lame', '-b:a', bitrate,
        '-map_metadata', '-1', str(output / f'{stem}.mp3')],
        check=True, input=np.concatenate(tape).astype('<f4').tobytes())

    with (city / f'src/soundscape/{stem}.ts').open('w') as f:
        print('// Generated by scripts/art/tack.py. Each pair is [start, duration] in seconds.', file=f)
        print(f"export {{default as {stem}}} from '../../assets/sound/tack/{stem}.mp3'", file=f)
        print(f'export const {stem}Cuts={{', file=f)
        for name, spans in cuts.items():
            print(f'  {name}:{json.dumps(spans, separators=(",", ":"))},', file=f)
        print('} as const', file=f)
    print(f"{stem}: {sum(map(len, cuts.values()))} sounds, {sum(map(len, tape))/rate:.2f} seconds")


# Keep the original CC0 effects separate from the attributed riding edits.
write('tack', '112k')
tape, cuts = [silence], {}
rides(cut, sound, rms, rate)
write('riding', '128k')
