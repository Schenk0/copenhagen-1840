"""Convert the geometry from vingetegl.py into the three roof maps."""
from pathlib import Path
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

assets = Path(__file__).resolve().parents[2] / 'assets/fronts'
rng = np.random.default_rng(1807)


def blur(values, radius):
    return gaussian_filter(values, radius, mode='wrap')


def save(path, values, quality):
    pixels = values.round().clip(0, 255).astype(np.uint8)
    Image.fromarray(pixels).save(path, quality=quality, method=5)


def field(scale, shape):
    grain = blur(rng.standard_normal(shape, dtype=np.float32), scale)
    return grain/grain.std()


def bake(directory):
    z, part = np.load(directory/'relief.npy').transpose(2, 0, 1)
    ids = part.round().astype(np.int32)
    assert ids.min() == 1 and len(np.unique(ids)) == 160
    scale = z.shape[0]//1024
    ids = ids[scale//2::scale, scale//2::scale]
    count = ids.max()+1
    height = z.reshape(1024, scale, 1024, scale).mean(axis=(1, 3))
    step = 3.28/height.shape[0]

    # Measure sky obstruction in both directions across a course. The
    # turned foot of the next row shelters a much narrower strip below.
    occlusion = np.zeros_like(height)
    for axis in (0, 1):
        for direction in (-1, 1):
            horizon = np.zeros_like(height)
            for radius in (2, 4, 8, 15, 23):
                dz = np.roll(height, radius*direction, axis) - height
                horizon = np.maximum(horizon, dz/(step*radius))
            occlusion += horizon / np.sqrt(1 + horizon*horizon)
    hollow = np.maximum(blur(height, 3.2)-height, 0.)/.02
    # Just downhill of the foot we see the sheltered part of the pan.
    # This survives even when the light shines straight up the slope.
    lip = np.clip((np.roll(height, 6, 0) - height)/.016, 0, 1)
    lip = blur(lip, 1.12)
    pocket = np.maximum(0., occlusion-.67)
    ao = .854-.213*pocket-.38*hollow-.248*lip

    # Keep only the very fine grain of the scan, so the two patterns
    # of overlapping edges do not compete. Colour comes from the
    # individual fired tile, mineral deposits and the building's roof.
    original = np.asarray(Image.open(assets/'pantile.webp'), dtype=np.float32)
    earth = original[:, :, 1]
    fine = earth-blur(earth, 2.73)
    staining = field(6, height.shape)
    ash = np.maximum(0., field(10, height.shape)-.862)
    burn = rng.normal(0, 13.4, count).astype('f')[ids]
    tone = 128+burn+fine*.61+staining*4.23+ash*9.39-10*pocket-26*hollow-32*lip
    tone += 164*(height-.047)+3.6*field(.672, height.shape)
    iron = rng.normal(0, 3.9, count).astype('f')[ids]
    colour = np.stack((tone+10+iron, tone, tone-7-iron*.67+ash*3), axis=2)
    save(directory/'vingetegl.webp', colour, 88)

    # Pack the height with occlusion and roughness. All three are linear.
    rough = .816+.047*staining+.062*pocket+.017*fine/10-burn*.002
    channels = np.stack((ao, rough, (height+.005)/.101), axis=2)
    save(directory/'vingetegl-arh.webp', 255*channels, 94)

    grain = np.asarray(Image.open(assets/'pantileNormal.webp'), dtype=np.float32)
    smooth = blur(height, .83)
    dx, dy = [(np.roll(smooth, -1, a) - np.roll(smooth, 1, a))/(2*step) for a in (1, 0)]
    dx *= -1
    for slope, i in [(dx, 0), (dy, 1)]:
        detail = grain[:, :, i]
        slope += (detail-blur(detail, 1.4))*.0038
    normal = np.stack((dx, dy, np.ones_like(dx)), axis=2)
    normal /= np.linalg.norm(normal, axis=2, keepdims=True)
    save(directory/'vingetegl-n.webp', 127.5*(1+normal), 95)


if __name__ == '__main__':
    bake(Path(sys.argv[-1]))
