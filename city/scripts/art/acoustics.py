"""Trim and balance recorded room reflections for Web Audio convolution."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import urllib.request

import numpy as np
from scipy.io.wavfile import write
from scipy.signal import bilinear, butter, lfilter, sosfilt

here = Path(__file__).parent
sources = json.loads((here / 'acoustics.json').read_text())
cache = Path(sys.argv[1])
cache.mkdir(parents=True, exist_ok=True)
out = here.parents[1] / 'assets/sound/rooms'
out.mkdir(parents=True, exist_ok=True)
rate = 24000


def take(number, channels=2):
    source = sources[str(number)]
    path = cache / f'{number}.mp3'
    if not path.exists():
        req = urllib.request.Request(source['media'], headers={'User-Agent': 'Copenhagen1840/1.0'})
        with urllib.request.urlopen(req, timeout=90) as response:
            path.write_bytes(response.read())
    if hashlib.sha256(path.read_bytes()).hexdigest() != source['sha256']:
        raise ValueError(f'Check the file and rights on {source["source"]} before rebuilding')
    raw = subprocess.check_output(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', str(path),
                                   '-ac', str(channels), '-ar', str(rate), '-f', 'f32le', '-'])
    return np.frombuffer(raw, '<f4').reshape(-1, channels).astype(float)


clips = {}
tails = []


def response(name, sound, length, start, full, fade, centre, q, cut):
    # Keep propagation time relative to the dry signal. Gate the actual
    # pop to avoid playing every footstep twice. End above the noise floor.
    frames = round(length * rate)
    if len(sound) < frames:
        raise ValueError(f'Short response for {name}')
    t = np.arange(frames) / rate
    attack = np.clip((t - start) / (full - start), 0, 1)
    release = np.clip((length - t) / fade, 0, 1)
    tail = sound[:frames] * (.5 - .5*np.cos(np.pi*attack))[:, None]

    # Remove sub-bass and the broad midrange peak of the excitation.
    # Use one bell per space, leaving individual room resonances intact.
    tail = sosfilt(butter(2, 86, 'highpass', fs=rate, output='sos'), tail, axis=0)
    a = 10**(-cut/40)
    w = 2*np.pi*centre
    b, d = bilinear([1, w*a/q, w*w], [1, w/(q*a), w*w], fs=rate)
    tail = lfilter(b, d, tail, axis=0)
    tail *= (.5 - .5*np.cos(np.pi*release))[:, None]
    tail /= np.sqrt(np.mean(tail*tail, axis=0))
    if name == 'arch':
        # Two separate takes. Narrow the spread so the centre holds up
        # on mono speakers while retaining the two distinct reflections.
        tail = .72*tail + .28*tail.mean(axis=1, keepdims=True)
    clips[name] = [sum(map(len, tails))/rate, frames/rate]
    tails.append(np.rint(tail * (28000 / np.abs(tail).max())).astype('<i2'))


response('shop', take(585740), .61, .009, .014, .12, 440, .54, 10)
# Two takes with the source and microphone exchanged under the same span.
span = 1.53
bridge = np.column_stack([take(n, 1)[:round(span * rate)] for n in (860761, 860764)])
response('arch', bridge, span, .015, .026, .25, 400, .76, 4)
response('church', take(648945), 2.57, .012, .021, .196, 558, .75, 6)
write(out / 'rooms.wav', rate, np.concatenate(tails))
(out / 'rooms.json').write_text(json.dumps(clips) + '\n')
