"""Cut, mix and loop the CC0 field sounds. Run with a local cache directory."""
from functools import lru_cache
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import urllib.request

import numpy as np
from scipy.signal import butter, sosfilt

here = Path(__file__).parent
manifest = json.loads((here / 'foley.json').read_text())
cache = Path(sys.argv[1])
cache.mkdir(parents=True, exist_ok=True)
output = here.parent.parent / 'assets' / 'sound'
rate = 32000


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


def cut(number, start, duration, low=60, high=13000):
    i, n = round(start * rate), round(duration * rate)
    y = recording(number)[i:i+n]
    if len(y) != n:
        raise ValueError(f'Not enough sound in {number} at {start}')
    return sosfilt(butter(3, [low, high], btype='bandpass', fs=rate, output='sos'), y)


def scaled(y):
    # Avoid a hard limiter on the very brief transients in the heel strikes.
    return y * min(.088 / np.mean(y*y)**.5, .82 / np.abs(y).max())


silence = np.zeros(4800)
buffers = [silence]
clips = {}


def sound(name, y, loop=0, fade=.005, end=.052):
    if loop:
        # The splice sits inside the clip. Last to first remains a continuous
        # segment of the original field recording, even at altered speed.
        n = round(rate * loop)
        angle = np.linspace(0, np.pi/2, n)
        y = np.r_[y[n:-n], y[-n:] * np.cos(angle) + y[:n] * np.sin(angle)]
    else:
        n, m = round(rate * fade), round(rate * end)
        y[:n] *= np.linspace(0, 1, n)
        y[-m:] *= np.linspace(1, 0, m)
    y = scaled(y)
    offset = sum(map(len, buffers))
    clips[name] = [round(offset/rate, 6), round(len(y)/rate, 6)]
    buffers.extend([y, silence])


for i, at in enumerate([18.04, 19.605, 24.55, 37.62, 45.77, 59.185, 71.95, 78.815]):
    sound(f'hoof{i}', cut(437103, at-.031, .259, 84, 8940), end=.092)
for i, at in enumerate([.098, .712, 1.267, 1.838, 2.40, 3.045]):
    sound(f'heel{i}', cut(521590, at-.063, .362, 63), end=.12)
sound('ring', cut(386129, 0, 1.27, 370), fade=.001, end=.28)
sound('rumble', cut(480042, 9.813, 9.62, 66, 3692), loop=.81)
sound('squeal', cut(438350, 28.36, 1.88, 97, 10200), fade=.143, end=.24)
sound('pulley', cut(438350, 39.271, 4.81, 150, 8800), fade=.164, end=.29)
sound('breathe', cut(479792, 2.378, 2.255, 116, 9400), fade=.11, end=.147)
sound('snort', cut(437111, 4.007, .996, 136), fade=.025, end=.096)
sound('bark', cut(581478, 0, 2.43, 220, 5200))
sound('sparrows', cut(517807, .155, 2.836, 1200), end=.342)
sound('chirp', cut(517807, 7.493, 1.115, 1240), fade=.082, end=.167)
sound('gulls', cut(616621, 1.424, 6.834, 480), fade=.49, end=.714)
sound('gull', cut(538016, 8.512, 4.957, 385), fade=.191, end=.91)
sound('lap', cut(574869, 18.643, 24.901, 83), loop=1.27)
sound('breeze', cut(352721, 25.836, 23.807, 113, 4330), loop=1.41)
sound('cloth', cut(481075, .471, .504, 254), fade=.048, end=.098)
sound('swirl', cut(316598, .011, 1.197, 127), end=.19)
sound('leaves', cut(751473, 45.824, 16.846, 235), loop=1.09)
# Make an indistinct background. No recordings represent specific conversations.
murmur = scaled(cut(653920, 2.938, 16.212, 161, 1970))
market = scaled(cut(244946, .78, 16.212, 177, 1742))
voices = .56*murmur + .54*np.roll(murmur, int(4.675*rate)) + .29*market
voices += .36*np.roll(voices, int(2.85*rate))
sound('market', voices, loop=1.866)
for i, at in enumerate([2.325, 10.909, 14.031]):
    sound(f'pump{i}', cut(815125, at, 1.316, 122, 7301), fade=.086, end=.192)
sound('water', cut(275370, 11.472, 8.91, 331), loop=.83)

subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-f', 'f32le',
    '-ar', str(rate), '-ac', '1', '-i', '-', '-codec:a', 'libmp3lame', '-b:a', '112k',
    '-map_metadata', '-1', str(output / 'city.mp3')],
    check=True, input=np.concatenate(buffers).astype('<f4').tobytes())
(output / 'clips.json').write_text(json.dumps(clips, separators=(',', ':')) + '\n')
print(f"{len(clips)} sounds, {sum(map(len, buffers))/rate:.2f} seconds")
