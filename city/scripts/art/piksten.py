"""Bake a repeatable field of worn paving stones. Blender units are metres.
Run inside Blender with an output directory after --. See assets/paving/README.md.
"""
import math
import os
from pathlib import Path
import random
import sys

import bpy
import numpy as np

side = 3.60
rng = random.Random(18400610)
uniform = rng.uniform


def intervals(n, spread):
    widths = [math.exp(rng.gauss(0, spread)) for _ in range(n)]
    length = sum(widths)
    at = 0
    for w in widths:
        yield (at + w / 2) * side / length, w * side / length
        at += w


def centres():
    # Short courses of differently gauged stones, loosening at their ends.
    for y, h in intervals(20, .176):
        drift = uniform(0, side)
        for x, w in intervals(rng.randint(15, 20), .314):
            offset = uniform(-.316, .316) + .21 * math.cos(2 * math.tau * x / side)
            yield (x + drift) % side, y + h * offset, .09 * w * h


def footprint(x, y, weight, places):
    # Clip the paving against equidistant planes, allowing the broadest
    # stones a little extra room. Wrap the neighbours at the tile edges.
    points = [(-.32, -.32), (.32, -.32), (.32, .32), (-.32, .32)]
    for u, v, w in places:
        a, b = math.remainder(u-x, side), math.remainder(v-y, side)
        d = a*a + b*b
        if d > .36 or d == 0:
            continue
        divider = .5 * (d + weight - w)
        poly, points = points, []
        px, py = poly[-1]
        prev = a*px + b*py - divider
        for qx, qy in poly:
            value = a*qx + b*qy - divider
            if (value > 0) != (prev > 0):
                t = prev / (prev - value)
                points.append((px + (qx-px)*t, py + (qy-py)*t))
            if value <= 0:
                points.append((qx, qy))
            prev, px, py = value, qx, qy
    return points


def paving():
    verts, faces, marks = [], [], []
    places = list(centres())
    for i, site in enumerate(places):
        x, y, _ = site
        hull = footprint(*site, places)
        edge = []
        hardness = uniform(.126, .88)
        for k, (u, v) in enumerate(hull):
            edge.append((u, v))
            a, b = hull[(k+1) % len(hull)]
            if math.hypot(u-a, v-b) > .068 and rng.random() < hardness:
                alpha = uniform(.22, .78)
                edge.append(((1-alpha)*u + alpha*a + uniform(-.009, .004),
                             (1-alpha)*v + alpha*b + uniform(-.009, .004)))
        outline = np.array(edge)
        center = outline.mean(axis=0)
        outline -= center
        # The uncut shoulders vary more than the broad face worn by traffic.
        scale = rng.triangular(.904, 1.049, 1.009)
        height = rng.triangular(.024, .058, .042)
        cut = uniform(.547, .887)
        tilt = [uniform(-.066, .066) for _ in range(2)]
        chips = np.array([uniform(-.006, .004) for _ in outline])
        shift = [uniform(-.014, .014) for _ in range(2)]
        m = len(outline)
        start = len(verts)
        for j, (radius, z) in enumerate([
            (.849, -.016), (.989, .011), (1, height*.662),
            (.95, height*.803), (cut, height-.002), (.328, height)
        ]):
            xy = outline * (scale * radius) + np.multiply(shift, 1-radius)
            top = z + xy @ tilt + chips * radius
            for (u, v), t in zip(xy + center, top):
                verts.append((x+u, y+v, t))
                marks.append(i+1)
            if j:
                for k in range(m):
                    a, b = start + (j-1)*m + k, start + (j-1)*m + (k+1)%m
                    faces.append((a, b, b+m, a+m))
        faces.append(tuple(range(len(verts)-m, len(verts))))

    mesh = bpy.data.meshes.new("Fieldstones")
    mesh.from_pydata(verts, [], faces)
    ids = mesh.attributes.new("stone", 'FLOAT', 'POINT')
    ids.data.foreach_set("value", np.array(marks, dtype=np.float32))
    obj = bpy.data.objects.new("Piksten", mesh)
    bpy.context.collection.objects.link(obj)
    sub = obj.modifiers.new("Round the shoulders", 'SUBSURF')
    sub.levels = sub.render_levels = 2
    grain = bpy.data.textures.new("Fracture", 'CLOUDS')
    grain.noise_scale, grain.noise_depth = .042, 2
    wear = obj.modifiers.new("Frost and wear", 'DISPLACE')
    wear.texture, wear.strength = grain, .009
    dg = bpy.context.evaluated_depsgraph_get()
    sculpt = bpy.data.meshes.new_from_object(obj.evaluated_get(dg))
    bpy.data.objects.remove(obj, do_unlink=True)
    print(len(places), "stones,", len(sculpt.polygons), "subdivided faces")
    return sculpt


if __name__ == '__main__':
    dest = Path(sys.argv[-1]).resolve()
    dest.mkdir(exist_ok=True, parents=True)
    sys.path.insert(0, str(Path(__file__).parent))
    from relief import bake
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bake(dest, int(os.environ.get("SIZE", "2048")), side, paving(), "stone")
