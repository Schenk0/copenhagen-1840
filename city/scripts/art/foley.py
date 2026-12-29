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
# Avoid the conspicuous knocks at 19–26 seconds. Ripples at the
# landing and the wake farther out have independent lengths and speeds.
sound('lap', cut(574869, .982, 15.639, 111, 9340), loop=.986)
sound('wash', cut(574869, 27.792, 16.03, 77, 4720), loop=1.283)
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

# Keep voices unintelligible. Cross two crowds at unrelated phases and
# band-limit the distant market. Foreground bursts follow visible gestures.
wall = scaled(cut(212779, 34.102, 24.5, 147, 1680))
distant = .47*wall + .52*np.roll(wall, int(9.49*rate))
sound('distant', distant, loop=2.103)
for i, (start, width) in enumerate([(6.188, 1.418), (11.93, 1.852), (15.623, 2.118), (18.946, 1.112)]):
    burst = scaled(cut(653920, start, width, 188, 3005))
    answer = scaled(cut(244946, i*3.851, width, 183, 1669))
    sound(f'talk{i}', .57*burst + .42*answer, fade=.173, end=.271)

sound('wagon', cut(538438, 3.13, 23.41, 126, 1160), fade=2.86, end=3.781)
sound('hull', cut(483355, 44.62, 7.864, 91, 3600), fade=.862, end=1.179)
sound('mooring', cut(91912, 72.694, 21.83, 115, 6988), loop=2.352)
sound('hens', cut(824569, 21.329, 4.823, 277, 5100), fade=.24, end=.425)
sound('pigeon', cut(690575, 304.68, 5.86, 220, 5500), fade=.218, end=.47)
sound('roofs', cut(690575, 23.379, 17.877, 407, 9800), loop=2.019)

# Impact transients with independent, inharmonic decays. Render these
# once into the bank rather than starting an oscillator for every partial.
rng = np.random.default_rng(349)
def strike(length, partials, snap, snap_time):
    t = np.arange(round(length*rate))/rate
    y = snap * rng.normal(size=len(t)) * np.exp(-t/snap_time)
    for freq, weight, decay in partials:
        y += weight * np.sin(2*np.pi*t*freq) * np.exp(-t/decay)
    return y


sound('maul', strike(.417, [(120, .73, .048), (328, .54, .034), (749, .44, .016),
                           (1153, .24, .047), (2156, .13, .022)], .6, .009), fade=.0007)
sound('ram', strike(.496, [(81, .76, .073), (141, .52, .059), (277, .61, .028),
                          (651, .14, .037), (1786, .103, .197)], .384, .013), fade=.001)
sound('buckle', strike(.465, [(914, .32, .031), (1634, .58, .048), (3711, .53, .072),
                             (6177, .33, .031), (7193, .14, .047)], .275, .007), fade=.001)
# A single clock bell. Slightly split modes make the bronze shimmer as it decays.
bronze = [(158.1, .68, 1.438), (316.72, .89, 1.194), (379.91, .369, 1.249),
          (471.13, .231, .633), (636.17, .737, .824), (848.42, .319, .651),
          (1276.6, .212, .303), (1744.2, .085, .267), (2092.7, .069, .25)]
sound('bell', strike(6.817, bronze + [(f*1.0037, a*.621, d*1.13) for f,a,d in bronze],
                     .146, .017), fade=.004, end=.591)
# Swish of a sail rounding the bottom of its travel.
t = np.arange(round(rate*1.42))/rate
sail = sosfilt(butter(3, [83, 880], btype='bandpass', fs=rate, output='sos'), rng.normal(size=len(t)))
sound('sail', sail * np.exp(-((t-.623)/.24)**2))

# Separated calls so that one animal can answer another across a field.
sound('ewe', cut(362283, 4.24, 1.99, 121, 7200), fade=.056, end=.154)
sound('flock', cut(362283, 11.46, 1.47, 166, 7350), fade=.097, end=.188)
sound('lamb', cut(414541, 1.231, 1.989, 214, 8350), fade=.156, end=.211)
sound('cow', cut(233129, .01, 2.071, 53, 5150), fade=.096, end=.23)
sound('bellow', cut(233134, .393, 2.421, 57, 5170), fade=.138, end=.235)

# Street acts and their onlookers. The clap samples are individual hands.
sound('gasp', cut(333396, .051, .883, 152, 9460), fade=.015, end=.092)
sound('surprise', cut(333412, .055, 2.162, 125, 8710), fade=.041, end=.295)
sound('laugh', cut(138112, .246, 2.817, 173, 6800), fade=.062, end=.428)
sound('chuckle', cut(324894, .505, 2.186, 152, 6134), fade=.059, end=.281)
sound('hand0', cut(452709, 1.032, .382, 140, 10347), fade=.001)
sound('hand1', cut(452709, 2.998, .385, 180, 11971), fade=.001)
sound('tap', strike(.22, [(116.7, .8, .017), (362, .44, .012), (765, .34, .011)],
                    .52, .0063), fade=.0007, end=.051)
sound('board', strike(.266, [(341, .71, .028), (720, .55, .013), (1883, .36, .039),
                             (3247, .32, .024)], .59, .0057), fade=.0006)

# Short touches of steel against the uneven edge of a revolving stone.
t = np.arange(round(rate*1.72))/rate
grain = rng.normal(size=len(t))
blade = sosfilt(butter(3, [1134, 7540], btype='bandpass', fs=rate, output='sos'), grain)
chatter = sosfilt(butter(2, [2272, 2311], btype='bandpass', fs=rate, output='sos'), grain)
slow = sosfilt(butter(2, 26, fs=rate, output='sos'), grain)
rub = np.clip(.569+4.9*slow+.182*np.cos(t*2*np.pi/.3625), .082, 1)
spark = (.44*blade + 2.21*chatter) * rub
sound('grind', spark, fade=.103, end=.226)
# Just the greeting. Street reflections and the passing man's direction
# come from the listener in the game.
sound('goddag', cut(553900, .406, .737, 123, 6870), fade=.021, end=.105)
sound('takeoff', cut(532180, .927, 2.329, 125, 9620), fade=.039, end=.264)
sound('flurry', cut(701283, .01, 1.079, 154, 7950), fade=.014, end=.217)
# Short breaths from the road horse, with no lead-in before the movement.
sound('snuffle', cut(437111, 2.013, .592, 121, 8580), fade=.019, end=.151)
sound('blow', cut(437111, 4.276, .636, 118, 8200), fade=.019, end=.129)

# Wood settling in the back of the oven. Keep the loudest snaps out of
# the looping bed so they can be placed at irregular intervals in play.
sound('embers', cut(508845, 34.288, 11.391, 92, 9460), loop=.774)
sound('settle', cut(508845, 9.131, .956, 120, 8340), fade=.109, end=.18)
for i, peak in enumerate([.043, 3.151, 11.15, 14.56]):
    sound(f'dough{i}', cut(172489, peak-.034, .256, 65, 3410), end=.092)
sound('leaf', cut(840192, .127, 1.164, 129, 9730), fade=.033, end=.137)
sound('paperEdge', cut(734547, 4.165, 1.06, 144, 8070), fade=.044, end=.082)

# A single mark per contact with the ledger. Lift the nib between words.
for i, (start,length) in enumerate([(1.087,.109), (1.193,.148), (1.335,.127), (1.667,.105),
                                     (2.095,.119), (2.215,.127), (2.724,.144), (3.647,.163)]):
    sound(f'nib{i}', cut(856167, start, length, 240, 6740), fade=.015, end=.024)
sound('strain', cut(724072, .219, 1.248, 72, 5240), fade=.075, end=.164)
sound('timber', cut(698824, .393, 1.228, 90, 4900), fade=.15, end=.24)
sound('turnscrew', cut(698824, 3.74, .782, 102, 3900), fade=.101, end=.15)

for i, start in enumerate([.164, .941, 1.691, 2.562, 3.419, 4.196]):
    sound(f'sweep{i}', cut(831439, start, .506, 108, 9140), fade=.044, end=.106)

# Keep the first strike within 16 ms of the tankard touching the table.
for i, start in enumerate([1.143, 6.438, 12.35]):
    sound(f'mug{i}', cut(839346, start, .634, 91, 7700), fade=.009, end=.135)

# Brass touching the pan, then a short movement of its chain.
for i, start in enumerate([4.427, 5.087, 6.99]):
    sound(f'weight{i}', cut(432428, start, .443, 114, 9170), fade=.007, end=.136)
for i, start in enumerate([.091, .412, 1.307]):
    sound(f'links{i}', cut(431156, start, .223, 532, 10670), fade=.006, end=.061)

# The rim cuts into the tub. Separate the water that drains from the mesh.
for i, (start,length) in enumerate([(4.127, 1.297), (7.595, .998), (10.566, 1.294)]):
    sound(f'dip{i}', cut(443380, start, length, 137, 8350), fade=.048, end=.195)
for i, (start,length) in enumerate([(50.52, 1.202), (88.076, 1.479), (92.934, 1.421)]):
    sound(f'drain{i}', cut(388317, start, length, 152, 10830), fade=.046, end=.212)
for i, (start,length) in enumerate([(1.803, 1.846), (4.414, 2.45), (15.416, 1.326)]):
    sound(f'rope{i}', cut(145721, start, length, 92, 5860), fade=.15, end=.277)
for i, (start,length) in enumerate([(8.267, 2.36), (13.706, 1.874), (18.164, 1.93)]):
    sound(f'frame{i}', cut(750124, start, length, 128, 5340), fade=.108, end=.308)


# A tack meets a wooden last through a layer of folded leather.
# Leave a little steel in the attack and vary the weight of the knocks.
for i, (wood,iron) in enumerate([(.53,5.06),(.795,5.435),(1.335,5.825),
                                 (1.67,6.20),(2.035,6.575),(7.075,7.32)]):
    blow = scaled(cut(204946, wood-.014, .226, 115, 5270))
    nail = scaled(cut(594347, iron-.014, .226, 1840, 8130))
    sound(f'tack{i}', blow + (.128 if i<2 else .207)*nail, fade=.004, end=.088)
for i,(start,length) in enumerate([(.839,.711),(1.825,.659),(4.221,.758),(5.754,.562)]):
    sound(f'hide{i}', cut(454624, start, length, 173, 6540), fade=.047, end=.139)

# A wooden rail tapping the board before it settles.
for i, (start,length) in enumerate([(2.135,.391), (9.547,.486), (23.094,.549)]):
    sound(f'gilt{i}', cut(254343, start, length, 81, 6630), fade=.004, end=.088)

# Ladling soft soap. A short viscous pull, a quieter deposit, then
# the wooden lip of the spoon against the customer's earthenware pot.
for i, start in enumerate([.067, .795, 1.425]):
    sound(f'draw{i}', cut(221089, start, .49, 98, 3180), fade=.047, end=.112)
for i, start in enumerate([.123, .727, 3.927]):
    sound(f'dollop{i}', cut(583831, start, .251, 78, 4370), fade=.026, end=.087)
for i, start in enumerate([2.197, 4.251, 6.357]):
    knock = scaled(cut(618292, start, .282, 91, 5560))
    clay = scaled(cut(209014, .172, .282, 172, 5930))
    sound(f'crock{i}', knock+.186*clay, fade=.004, end=.106)

subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-f', 'f32le',
    '-ar', str(rate), '-ac', '1', '-i', '-', '-codec:a', 'libmp3lame', '-b:a', '112k',
    '-map_metadata', '-1', str(output / 'city.mp3')],
    check=True, input=np.concatenate(buffers).astype('<f4').tobytes())
(output / 'clips.json').write_text(json.dumps(clips, separators=(',', ':')) + '\n')
print(f"{len(clips)} sounds, {sum(map(len, buffers))/rate:.2f} seconds")
