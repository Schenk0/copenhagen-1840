"""Loose footing at Christiansborg. Bake one square of hoof impressions."""
import math
from pathlib import Path
import subprocess
import sys

import bpy
import numpy as np


side, grid, resolution = 4.8, 640, 1536


def worked_sand():
    rng = np.random.default_rng(18400610)
    step = side / grid
    bed = np.zeros((grid, grid), dtype=np.float32)
    pressure = np.zeros_like(bed)
    # Turned-up sand at the toe and a sharp crescent at the shoe. At
    # the heel the shoe opens out and the two ends sink independently.
    y, x = np.mgrid[-26:27, -26:27]
    tracks = 184
    for i in range(tracks):
        cx, cy = rng.uniform(0, grid, 2)
        patch = (y + int(cy)) % grid, (x + int(cx)) % grid
        angle = rng.uniform(-math.pi, math.pi)
        c, s = math.cos(angle), math.sin(angle)
        a = (x - cx % 1) * step
        b = (y - cy % 1) * step
        v = (s*a + c*b) / rng.uniform(.076, .093)
        u = (c*a - s*b) / (rng.uniform(.066, .078) * (1. - .037*v*v))
        r = np.hypot(u, v)
        r += .034*np.sin(6*u + v) + rng.normal(0., .028, r.shape)
        age = i / tracks
        force = rng.uniform(.41, 1.) * (.38 + .62*age)
        sole = np.clip((1.01-r)*3.9, 0., 1.)
        lip = np.exp(-((r-1.15)/.258)**2)
        shoe = np.exp(-((r-.809)/(.208-.083*age))**2) * np.clip((v+.554)*9., 0., 1.)
        heel = np.exp(-((np.abs(u)-.56)**2+(v+.59)**2)*44.)
        scuff = lip * (.53 + .352*v + rng.normal(0., .28, r.shape))
        # Loose earth falls back inside old prints, leaving only
        # the toe and a broken edge visible above the drag marks.
        kicked = np.clip(.55 + .53*v - rng.uniform(-.58,.58)*u + .5*age, 0., 1.)
        displaced = .0123*scuff - .0057*sole - .0181*shoe*kicked - .008*heel
        bed[patch] = bed[patch]*(1.-.52*sole) + force*displaced
        pressure[patch] = np.maximum(pressure[patch], force*(sole+.141*lip))
    # Duplicate the rim so that the last strip of faces spans the seam.
    y, x = np.mgrid[:grid+1, :grid+1]
    z = .072 + bed[y % grid, x % grid]
    vertices = np.stack((x*step, y*step, z), axis=2).reshape(-1, 3)
    a = (x + y*(grid+1))[:-1, :-1].ravel()
    b = a + grid + 1
    faces = np.stack((a, a+1, b+1, b), axis=1)
    mesh = bpy.data.meshes.new("Ridebanen")
    mesh.from_pydata(vertices.tolist(), [], faces.tolist())
    weight = mesh.attributes.new("pressure", 'FLOAT', 'POINT')
    weight.data.foreach_set("value", pressure[y % grid, x % grid].ravel())
    obj = bpy.data.objects.new("Hovspor", mesh)
    bpy.context.collection.objects.link(obj)
    smooth = obj.modifiers.new("Crumbling edges", 'SUBSURF')
    smooth.levels = smooth.render_levels = 1
    deps = bpy.context.evaluated_depsgraph_get()
    result = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
    bpy.data.objects.remove(obj, do_unlink=True)
    print(len(result.polygons), "subdivided quads")
    return result


def pack(folder):
    z, pressure = np.load(folder / 'relief.npy').transpose(2, 0, 1)
    assert .004 < z.min() < .058 and .074 < z.max() < .128
    # Average the noisy Cycles samples before taking the derivatives.
    for axis in (0, 1):
        z = (np.roll(z, 1, axis) + 2*z + np.roll(z, -1, axis)) * .25
    dr, du = [(np.roll(z, -1, a) - np.roll(z, 1, a)) * (resolution/(2*side))
              for a in (0, 1)]
    shade = .502 + (z-.072)*12.4 - .086*pressure
    data = np.stack((.502-.53*du, .502+.53*dr, shade), axis=2)
    pixels = (data*255).round().clip(0, 255).astype(np.uint8)
    subprocess.run(['magick', '-size', f'{resolution}x{resolution}', '-depth', '8', 'rgb:-',
                    '-quality', '92', str(folder / 'hovspor.webp')], input=pixels.tobytes(), check=True)


if __name__ == '__main__':
    dest = Path(sys.argv[-1])
    sys.path.insert(0, str(Path(__file__).parent))
    from relief import bake
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bake(dest, resolution, side, worked_sand(), "pressure")
    pack(dest)
