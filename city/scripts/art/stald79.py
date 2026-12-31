"""Settle the leather cabriolet hood between its bows and a rug over a trestle.

Run blender -b --factory-startup -t 4 --python-exit-code 1 -P scripts/art/stald79.py
from city/. The game receives indexed cloth cuts in millimetres, no solver.
"""
from math import cos, sin, pi
from pathlib import Path
import bpy
import numpy as np


def settle(name, cols, rows, point, stiffness):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.fps = 24
    pins, vertices, faces = [], [], []
    for i in range(cols+1):
        for j in range(rows+1):
            x, y, z, fixed = point(i, j)
            k = len(vertices)
            if fixed:
                pins.append(k)
            vertices.append((x, y, z))
            if i and j:
                faces.append((k-rows-2, k-rows-1, k, k-1))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    grip = obj.vertex_groups.new(name="Contact")
    grip.add(pins, 1., 'REPLACE')
    cloth = obj.modifiers.new(name=name, type='CLOTH')
    cfg = cloth.settings
    cfg.quality = 9
    cfg.mass = .009
    cfg.tension_stiffness = 105.
    cfg.compression_stiffness = 38.
    cfg.shear_stiffness = 14.
    cfg.bending_stiffness = stiffness
    cfg.vertex_group_mass = grip.name
    cfg.pin_stiffness = 1.
    cfg.air_damping = 3.2
    graph = bpy.context.evaluated_depsgraph_get()
    for frame in range(1, 39):
        scene.frame_set(frame)
    final = np.array([v.co[:] for v in obj.evaluated_get(graph).data.vertices])
    assert np.isfinite(final).all() and np.abs(final).max() < 3.
    assert np.allclose(final[pins], np.array(vertices)[pins], atol=.0002)
    mm = np.rint(final*1000)
    print(name, mm.min(axis=0), mm.max(axis=0))
    return np.array([cols, rows, *mm.ravel()], dtype='<i2').tobytes()


def rug(i, j):
    x, side = .05*(i-14), -1 if j < 17 else 1
    run = abs(j-17)
    if run <= 3:
        a = run*pi/6
        return x, side*.096*sin(a), 1.083+.096*cos(a), True
    h = (run-3)*.05
    folds = .043*sin(23*x-.97*h)+.019*sin(41*x+1.24*h)+.013*sin(9*x+2.17*h)
    return x, side*(.096+.078*h+folds*min(1., 4*h)), 1.083-h, False


def hood(i, j):
    a = -.5*pi + 2.0944*j/24
    side = (i-12)/12
    radius = 1.076 + .059*(1-side*side) + .019*sin(j*pi/3)*sin(i*.578)
    return (.052+.754*sin(a)+.045*sin(a)*cos(a), .666*side,
            1.456+radius*cos(a), j % 6 == 0 or i in (0, 24))


dest = Path(__file__).resolve().parents[2] / "assets" / "stald79" / "kaleche.bin"
dest.parent.mkdir(exist_ok=True, parents=True)
dest.write_bytes(settle("Hestedækken", 28, 34, rug, .061) +
                 settle("Kaleche", 24, 24, hood, .239))
