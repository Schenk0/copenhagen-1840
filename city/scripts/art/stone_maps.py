"""Convert the relief from piksten.py into the street material's maps."""
from pathlib import Path
import subprocess
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

assets = Path(__file__).resolve().parents[2] / "assets/stone"
rng = np.random.default_rng(18400610)


def blur(values, radius):
    return gaussian_filter(values, radius, mode='wrap')


def rgb(values):
    return Image.fromarray(values.round().clip(0, 255).astype(np.uint8))


def texture(name, component):
    return np.asarray(Image.open(assets / name), dtype=np.float32)[:, :, component]


def field(frequency, shape):
    grain = blur(rng.standard_normal(shape, dtype=np.float32), frequency)
    return grain / grain.std()


def bake(directory):
    z, stone = np.load(directory / 'relief.npy').transpose(2, 0, 1)
    ids = stone.round().astype(np.int32)
    count = ids.max()+1
    # A thin bed of sand runs up to the shoulder. Keep both derivatives
    # periodic, and convert from the camera's down to the normal map's up.
    sand = field(3, z.shape)
    height = blur(np.maximum(z, .0155 + .0013*sand), 1.24)
    dx, dy = [((np.roll(height, -1, axis=a) - np.roll(height, 1, axis=a))
               * (len(height)/7.2)) for a in (1, 0)]
    # Only the very fine grain of the scan, so the two sets of stones
    # don't leave competing outlines when the light catches the surface.
    for slope, i, sign in [(dx, 0, -1), (dy, 1, 1)]:
        fine = texture('rounded-n.webp', i)
        slope *= sign
        slope += (fine - blur(fine, 2.1)) * .0073
    normal = np.stack((dx, dy, np.ones_like(dx)), axis=2)
    normal /= np.linalg.norm(normal, axis=2, keepdims=True)
    rgb(127.5 * (1 + normal)).save(directory/'piksten-n.webp', quality=90)

    # Granite, muted ochres, iron red and the occasional dark flint.
    palette = np.array([[105,102,97], [123,121,112], [86,88,87], [136,127,113],
                        [124,99,87], [103,93,85], [78,74,71], [144,137,123],
                        [98,101,93], [105,102,97]], dtype=np.float32)
    stone_color = palette[rng.integers(len(palette), size=count)]
    stone_color[0] = [95,81,69]
    stone_color *= rng.normal(1, .084, (count,1))
    scan = texture('rounded.webp', 1)
    grit = texture('setts.webp', 1)
    quartz = field(6, z.shape)
    color = (scan - blur(scan, 4)) * 1.65 + (grit - blur(grit, 2)) * .655
    color += 4.1*sand + 3.75*quartz + 4.2*field(.54, z.shape)
    color += np.maximum(0, -quartz-1.6) * rng.uniform(.0, 31., count).astype('f')[ids]
    rgb(stone_color[ids] + color[:, :, None]).save(directory/'piksten.webp', quality=87)

    # The red and blue channels are the other pavement's height and AO.
    # Green carries the height in metres with a 44% mean for the road shader.
    relief = (height - height.mean()) * 13.42 + .441
    beds = Image.merge("RGB", (
        Image.open(assets/'setts-h.jpg').convert('L'),
        rgb(relief*255).resize((1024, 1024), Image.Resampling.BOX),
        Image.open(assets/'setts-ao.jpg').convert('L').resize((1024, 1024))))
    # Keep the three fields independent. Chroma subsampling would leak the
    # other surface's relief into this tile, especially at grazing angles.
    subprocess.run(['magick', '-size', '1024x1024', '-depth', '8', 'rgb:-',
                    '-define', 'webp:lossless=true', '-quality', '78', '-strip',
                    directory/'beds.webp'], input=beds.tobytes(), check=True)


if __name__ == '__main__':
    bake(Path(sys.argv[-1]))
