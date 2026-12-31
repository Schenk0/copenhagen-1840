"""Simulate the drape between the laced edges and front cord of a market shade.

From city/ run blender -b -t 1 --factory-startup --python-exit-code 1 -P scripts/art/awnings.py
The game fits each cut to its own timber frame. Only the residual folds are stored.
"""
from math import sin, cos, pi
from pathlib import Path
import bpy
import numpy as np


def drape(columns, width, repeats, phase):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.fps = 24
    slope, hem = 12, 5
    depth, height, sag = 1.15, .20, .10
    stride = slope + hem + 1
    vertices, faces, pins, reference = [], [], [], []
    for i in range(columns + 1):
        u = i / columns
        span = sin(pi * u)
        for j in range(stride):
            v, a = min(1., j / slope), max(0., (j - slope) / hem)
            k = len(vertices)
            if i < columns and j < stride - 1:
                faces.append((k, k+stride, k+stride+1, k+1))
            if j == 0 or i in (0, columns) and j <= slope or j == slope and i % (columns//4) == 0:
                pins.append(k)
            x, y, z = (u - .5) * width, v * depth, -v * sag * span - a * height
            reference.append((x, y, z))
            # Set the extra material along the straight grain before loading.
            fold = sin(2*pi * repeats * u + phase + 1.26*v) + .43*sin(3.43*pi * repeats * u + phase*2 - 1.61*v)
            fullness = .049 * span * fold
            scallop = .025*sin(2*pi * repeats * u + phase) + .018*cos(4.27*pi*u + phase)
            vertices.append((x, y + a * fullness, z + fullness * sin(pi*v) + a * scallop * span))

    mesh = bpy.data.meshes.new("Linen")
    mesh.from_pydata(vertices, [], faces)
    obj = bpy.data.objects.new("Linen", mesh)
    scene.collection.objects.link(obj)
    group = obj.vertex_groups.new(name="Lacing")
    group.add(pins, 1., 'REPLACE')
    cloth = obj.modifiers.new(name="Linen", type='CLOTH')
    cfg = cloth.settings
    cfg.quality = 12
    cfg.mass = .021
    cfg.tension_stiffness = 80
    cfg.compression_stiffness = 20
    cfg.shear_stiffness = 5
    cfg.bending_stiffness = .09
    cfg.air_damping = 1
    cfg.vertex_group_mass = group.name
    cfg.pin_stiffness = 1
    graph = bpy.context.evaluated_depsgraph_get()
    for frame in range(1, 49):
        scene.frame_set(frame)
    final = np.array([v.co[:] for v in obj.evaluated_get(graph).data.vertices])
    mm = np.rint((final - reference) * 1000)
    assert np.abs(mm).max() < 128 and not np.any(mm[pins])
    print("Baked", columns, len(final), "vertices",mm.min(axis=0),mm.max(axis=0), flush=True)
    return bytes([columns, slope, hem]) + mm.astype(np.int8).tobytes()


# Long shopfronts and narrower returns.
swatches = [drape(64, 4.1, 7.24, 1.34), drape(44, 2.58, 4.79, 3.61)]
dest = Path(__file__).resolve().parents[2] / "assets" / "market" / "awnings.bin"
dest.write_bytes(b"".join(swatches))
