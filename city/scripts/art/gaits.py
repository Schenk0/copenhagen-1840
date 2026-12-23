"""Fit movement to a clothed figure. Run python scripts/art/gaits.py CACHE.

Only aggregate, periodic curves in the Copenhagen rig's units are exported.
The data used in this project was obtained from mocap.cs.cmu.edu.
The database was created with funding from NSF EIA-0196217.
"""
import json
import struct
import sys
import urllib.request
from pathlib import Path

import numpy as np
from scipy.signal import find_peaks
from scipy.spatial.transform import Rotation

# Unretargeted joint tracks, no performer meshes.
BASE = ('https://huggingface.co/datasets/codepawl/cmu-mocap-glb/resolve/'
        'acfbd6e18d3f928a83767fa677de1b390f52291d/skeleton/')
PERIOD = 32
TAKES = {
    'stroll': ['16_16-walk', '35_29-walk', '07_05-slow-walk'],
    'walk': ['39_09-walk', '08_01-walk', '07_05-slow-walk'],
    'run': ['09_01-run', '09_04-run', '35_19-run-jog', '16_35-run-jog', '16_55-run'],
}


def capture(cache, take):
    """Expand a CMU skeleton GLB into joint locations, in metres."""
    source = cache / (take[:5] + '.glb')
    if not source.exists():
        url = f'{BASE}{take}/{take}_skeleton.glb'
        with urllib.request.urlopen(url, timeout=60) as response:
            source.write_bytes(response.read())
    raw = source.read_bytes()
    end = 20 + struct.unpack_from('<I', raw, 12)[0]
    model = json.loads(raw[20:end])
    action = model['animations'][0]
    data = memoryview(raw)[end+8:]

    def values(k):
        accessor = model['accessors'][k]
        view = model['bufferViews'][accessor['bufferView']]
        start = view['byteOffset']
        block = data[start:start+view['byteLength']]
        return np.frombuffer(block, '<f4').reshape(accessor['count'], -1)

    nodes = model['nodes']
    keys = {}
    for channel in action['channels']:
        sampler = action['samplers'][channel['sampler']]
        target = channel['target']
        keys[target['node'], target['path']] = values(sampler['output'])
    frames = len(keys[0, 'rotation'])
    pos = np.zeros((frames, len(nodes), 3))

    def apply(i, parent, rotation):
        node = nodes[i]
        offset = keys.get((i, 'translation'), node.get('translation', [0, 0, 0]))
        pos[:, i] = parent + rotation.apply(np.broadcast_to(offset, (frames, 3)))
        local = keys.get((i, 'rotation'), node.get('rotation', [0, 0, 0, 1]))
        world = rotation * Rotation.from_quat(local)
        for child in node.get('children', []):
            apply(child, pos[:, i], world)

    apply(0, np.zeros(3), Rotation.identity())
    # Walking direction is +Z, the figure's left is +X.
    dx, _, dz = pos[-1, 0] - pos[0, 0]
    x, z = np.array([dx, dz]) / np.hypot(dx, dz)
    return pos @ np.array([[z, 0, x], [0, 1, 0], [-x, 0, z]])


def pitch(v):
    return np.arctan2(v[:, 2], v[:, 1])


def spread(v):
    return np.arctan2(v[:, 0], np.hypot(v[:, 1], v[:, 2]))


def cycles(pos, running):
    """Align the feet at heel strike, then match the actor's leg length."""
    leg = np.linalg.norm(pos[0, 2]-pos[0, 3]) + np.linalg.norm(pos[0, 3]-pos[0, 4])
    scale = .846 / leg
    hips = (pos[:, 2] + pos[:, 8]) * .5
    strikes = find_peaks(pos[:, 4, 2] - hips[:, 2], prominence=.12)[0]
    # The ankle is furthest ahead 2–3 frames before loading (at 60 Hz).
    strikes += 3 if running else 2
    for start, end in zip(strikes, strikes[1:]):
        if end >= len(pos):
            continue
        p = pos[start:end]
        h = hips[start:end]
        u = np.arange(len(p)) / len(p)
        hip = p[:, 2] - p[:, 8]
        shoulder = p[:, 21] - p[:, 30]
        back = (p[:, 21] + p[:, 30]) * .5 - h
        head = pitch(p[:, 19]-p[:, 18])
        upper = p[:, 22] - p[:, 21]
        lower = p[:, 23] - p[:, 22]
        ankle = p[:, 4]
        toe = p[:, 5] - ankle
        sole = np.arctan2(-toe[:, 1], toe[:, 2])
        grounded = (.066, .154) if running else (.125, .316)
        sole -= np.median(sole[(u > grounded[0]) & (u < grounded[1])])
        floor = np.percentile(ankle[:, 1], 9)
        sway = h[:, 0] - (hips[end, 0] - hips[start, 0]) * u
        yield dict(
            rise=(h[:, 1]-floor)*scale + .093,
            sway=(sway-sway.mean())*scale,
            yaw=np.arctan2(-hip[:, 2], hip[:, 0]),
            roll=np.arctan2(hip[:, 1], hip[:, 0]),
            twist=np.arctan2(-shoulder[:, 2], shoulder[:, 0]),
            slant=np.arctan2(shoulder[:, 1], shoulder[:, 0]),
            lean=pitch(back), side=np.arctan2(-back[:, 0], back[:, 1]),
            head=head-head.mean(),
            upper=pitch(-upper), lower=pitch(-lower),
            upperOut=spread(upper), lowerOut=spread(lower),
            forward=(ankle[:, 2]-h[:, 2])*scale,
            lift=(ankle[:, 1]-floor)*scale, foot=sole,
            track=(ankle[:, 0]-h[:, 0])*scale,
        )


def fit(cache, gait, takes):
    curves = []
    for take in takes:
        data = capture(cache, take)
        curves.extend(cycles(data, gait == 'run'))
        # Measure the other half of the gait reflected across the centre.
        data[:, :, 0] *= -1
        data[:, 1:7], data[:, 7:13] = data[:, 7:13].copy(), data[:, 1:7].copy()
        data[:, 20:29], data[:, 29:38] = data[:, 29:38].copy(), data[:, 20:29].copy()
        curves.extend(cycles(data, gait == 'run'))
    profile = {}
    for key in curves[0]:
        rows = [c[key] for c in curves]
        mean = np.mean([np.interp(np.arange(PERIOD)/PERIOD, np.arange(len(r))/len(r),
                                  r, period=1) for r in rows], axis=0)
        # Keep the first five harmonics and close the loop at the seam.
        # Lateral shifts reverse every step, the rise and fall repeats.
        spectrum = np.fft.rfft(mean)
        spectrum[6:] = 0
        if key in ['rise', 'head', 'lean']:
            spectrum[1::2] = 0
        if key in ['sway', 'yaw', 'roll', 'twist', 'slant', 'side']:
            spectrum[::2] = 0
        profile[key] = (np.fft.irfft(spectrum)*10000).round().astype(int).tolist()
    print(gait, len(curves), 'complete cycles')
    return profile


if __name__ == '__main__':
    cache = Path(sys.argv[1])
    cache.mkdir(parents=True, exist_ok=True)
    profiles = {gait: fit(cache, gait, takes) for gait, takes in TAKES.items()}
    Path('assets/cast/gaits.json').write_text(json.dumps(profiles, separators=(',', ':'))+'\n')
