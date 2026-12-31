"""Settle linen from pegs and carve the hospital relief for the naval quarter.

From city/ run blender -b --factory-startup -t 2 --python-exit-code 1 -P scripts/art/raeve77.py
"""
from math import sin, cos
from pathlib import Path
import bpy
import numpy as np


def dry(name, panels, pegs, phase):
    """Join the rectangular cuts at shared seams. Export their curved shapes in millimetres."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.fps = 24
    lookup, vertices, faces, pins, runs = {}, [], [], [], []
    for left, right, top, hem in panels:
        stride = hem - top + 1
        indices = []
        for i in range(left, right + 1):
            for j in range(top, hem + 1):
                key = (i, j)
                if key not in lookup:
                    lookup[key] = len(vertices)
                    x, drop = i * .05, j * .05
                    # Start with more material in the hanging folds than
                    # the horizontal distance between the pegs.
                    fold = sin(17*x + phase + .73*drop) + .43*cos(31*x - 1.36*drop) + .27*sin(53*x + 1.4*phase)
                    ripple = .041*fold + .033*sin(6*x + phase)
                    if j == 0 and i in pegs:
                        pins.append(len(vertices))
                        ripple = 0.
                    vertices.append((x, ripple, -drop))
                a = len(indices)
                indices.append(lookup[key])
                if i > left and j > top:
                    faces.append(tuple(indices[k] for k in (a-stride-1, a-stride, a, a-1)))
        runs.append((right-left, hem-top, indices))

    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    group = obj.vertex_groups.new(name="Pins")
    group.add(pins, 1., 'REPLACE')
    cloth = obj.modifiers.new(name="Linen", type='CLOTH')
    cfg = cloth.settings
    cfg.quality = 10
    cfg.mass = .013
    cfg.tension_stiffness = 85
    cfg.compression_stiffness = 22
    cfg.shear_stiffness = 11
    cfg.bending_stiffness = .062
    cfg.air_damping = 2.
    cfg.vertex_group_mass = group.name
    cfg.pin_stiffness = 1.
    graph = bpy.context.evaluated_depsgraph_get()
    for frame in range(1, 49):
        scene.frame_set(frame)
    final = np.array([v.co[:] for v in obj.evaluated_get(graph).data.vertices])
    mm = np.rint(final*1000)
    assert np.isfinite(mm).all() and np.abs(mm).max() < 2000
    assert np.all(mm[pins, 1:] == 0) and np.all(mm[pins, 0] == np.array(pegs)*50)
    print(name, len(vertices), "vertices", mm.min(axis=0), mm.max(axis=0), flush=True)
    packed = [len(runs), len(pegs), *(50*i for i in pegs)]
    for cols, rows, indices in runs:
        packed.extend([cols, rows])
        packed.extend(mm[indices].ravel())
    return np.array(packed, dtype='<i2').tobytes()


# Long shirts are pegged at cuffs and shoulders. The two trouser legs
# separate below the seat. The broad sheet needs a third peg in the middle.
pieces = [
    dry("Lagen", [(-15, 15, 0, 23)], [-15, 0, 15], .37),
    dry("Skjorte", [(-14, -6, 0, 5), (-6, 6, 0, 17), (6, 14, 0, 5)], [-14, -6, 6, 14], 2.71),
    dry("Bukser", [(-5, 5, 0, 6), (-5, -1, 6, 19), (1, 5, 6, 19)], [-5, 5], 5.102),
]
dest = Path(__file__).resolve().parents[2] / "assets" / "raeve77" / "toerresnor.bin"
dest.write_bytes(b"".join(pieces))

def transport():
    """Carve the documented subject under a pediment rising 1.65 m at centre."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    # Work in the plane of the stone. The sailors are in profile, with a
    # reclining passenger wrapped in a blanket aft of the two oarsmen.
    x, y = np.meshgrid(np.linspace(-2.817, 2.817, 241), np.linspace(.004, 1.274, 55))
    stone = np.zeros_like(y)

    def cut(t):
        np.maximum(stone, t, out=stone)

    def oval(u, h, width, height, depth, angle=0, floor=0):
        a = (x-u)*cos(angle)+(y-h)*sin(angle)
        b = (y-h)*cos(angle)-(x-u)*sin(angle)
        z = 1 - (a/width)**2 - (b/height)**2
        cut(np.where(z>0, floor+depth*np.sqrt(np.maximum(z, 0)), 0))

    def stroke(u, h, v, k, radius, depth, floor=0):
        t = np.clip(((x-u)*(v-u)+(y-h)*(k-h))/((v-u)**2+(k-h)**2), 0, 1)
        z = 1-((x-u-(v-u)*t)**2+(y-h-(k-h)*t)**2)/radius**2
        cut(np.where(z>0, floor+depth*np.sqrt(np.maximum(z, 0)), 0))

    # A couple of curling waves, the sheer line and shaped gunwale.
    for i in range(-9, 10):
        u=i*.267
        oval(u, .046, .181, .032, .046, .112)
        oval(u+.137, .073, .09, .031, .049, -.21)
    a = np.abs(x)/2.604
    keel = .086+.39*a**7
    lip = .329+.148*a**3
    shape = np.clip((y-keel)/np.maximum(.001, lip-keel), 0, 1)
    cut(np.where((y>keel)&(y<lip), .036+.101*np.sin(shape*2.35)+.01*np.cos(92*y-9*a**3), 0))
    cut(np.where(a<1.014, .163*np.sqrt(np.clip(1-((y-lip)/.037)**2, 0, 1)), 0))

    def figure(u, h, lean, cap=True):
        head = u+lean
        oval(u+.5*lean, h-.241, .135, .211, .107, -lean*3.1)
        stroke(u, h-.243, head, h-.042, .054, .069)
        oval(head, h, .089, .112, .091)
        oval(head+.084, h-.021, .034, .041, .082, -.323)
        if cap:
            oval(head-.024, h+.072, .102, .065, .058, .134, .028)
            stroke(head-.102, h+.05, head+.108, h+.061, .016, .045, .052)

    for i, u in enumerate((-1.324, -.349)):
        h = .831+.119*i
        figure(u, h, -.091)
        stroke(u-.076, h-.154, u-.204, h-.359, .061, .058, .074)
        stroke(u-.204, h-.359, u+.21, h-.277, .047, .052, .081)
        oval(u+.211, h-.281, .06, .053, .023, .074, .131)
        stroke(u+.314, h-.234, u-.796, .107, .029, .028, .162)
        oval(u-.792, .117, .217, .054, .033, .41, .148)

    figure(.551, .894, .099, False)
    stroke(.522, .744, .697, .55, .066, .094, .035)
    stroke(.69, .547, .948, .534, .048, .049, .074)
    oval(1.202, .444, .851, .118, .097, -.139)
    oval(.981, .467, .396, .143, .095, -.073, .029)
    oval(.764, .617, .117, .102, .102, .35, .033)
    oval(.769, .719, .035, .031, .072)
    for i in range(6):
        stroke(1.015+i*.12, .51-.017*i, 1.103+i*.12, .365, .025, .02, .112)
    # Blend back into the limestone. There is no rectangular plaque propped
    # against the triangular face.
    stone *= np.clip((1.409-.352*np.abs(x)-y)*17.,0,1)
    mesh = bpy.data.meshes.new("Søtransport")
    n = x.shape[1]
    faces = [(a,a+1,a+n+1,a+n) for a in range(x.size-n) if a%n!=n-1]
    mesh.from_pydata(np.stack((x,y,stone), axis=-1).reshape((-1,3)).tolist(), [], faces)
    obj = bpy.data.objects.new("Søtransport", mesh)
    bpy.context.scene.collection.objects.link(obj)
    soften = obj.modifiers.new(name="Stone", type='SMOOTH')
    soften.factor = .524
    soften.iterations = 2
    simplify = obj.modifiers.new(name="Carving", type='DECIMATE')
    simplify.ratio = .106
    simplify.use_collapse_triangulate = True
    m = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    m.calc_loop_triangles()
    mm = np.rint(np.array([v.co[:] for v in m.vertices])*1000).astype('<i2')
    triangles = np.array([t.vertices[:] for t in m.loop_triangles], dtype='<u2')
    triangles = triangles[np.max(mm[triangles, 2], axis=1)>1]
    assert np.isfinite(mm).all() and len(mm)<65536
    print("Søtransport", len(mm), "vertices", len(triangles), "faces")
    return np.array([len(mm)],dtype='<u2').tobytes()+mm.tobytes()+triangles.tobytes()


dest.with_name("soetransport.bin").write_bytes(transport())
