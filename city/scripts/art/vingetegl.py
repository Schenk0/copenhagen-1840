"""A square of hand-formed Danish pantiles. Dimensions are in metres.
See assets/fronts/README.md for sources and export.
"""
import math
from pathlib import Path
import random
import sys

import bpy
import numpy as np


def lay(side):
    rng = random.Random(1807)
    jitter = rng.uniform
    # From the left upturn across the pan to the wing. Each wing covers
    # the edge of the next pan and each course laps the one below it.
    profile = [
        (-.022, .061), (-.015, .055), (-.006, .047), (.010, .037),
        (.029, .029), (.048, .024), (.069, .022), (.087, .024),
        (.103, .029), (.119, .038), (.138, .055), (.153, .073),
        (.166, .083), (.179, .088), (.192, .089), (.202, .087),
        (.214, .081), (.222, .073), (.222, .067), (.221, .059)
    ]
    courses, columns = 10, 16
    pitch = side/courses
    strip = side/columns
    vertices, faces, numbers = [], [], []
    for j in range(courses):
        # The roofer follows a line at the lower edge but the terracotta
        # warps during firing. Leave a small roll at the exposed lip.
        row = pitch*j + jitter(-.003, .003)
        for i in range(columns):
            origin = len(vertices)
            x = strip*i+jitter(-.002, .002)
            y = row+jitter(-.008, .008)
            offset = jitter(-.002, .002)
            tilt = jitter(-.027, .027)
            yaw = jitter(-.016, .016)
            bow = jitter(-.004, .004)
            roll = jitter(-.027, .027)
            drift = [jitter(-.0016, .0016) for _ in profile]
            for k, (v, lip) in enumerate([
                (0., -.016), (.0003, -.005), (.003, -.001),
                (.009, .0003), (.033, 0.), (.146, 0.), (.231, 0.), (.39, 0.)
            ]):
                for m, (u, h) in enumerate(profile):
                    wear = jitter(-.00065, .00065)
                    # Cut away the underlapping left corner of the foot.
                    notch = max(0., .012-u)*max(0., 1.-v/.033)
                    sy = v+notch+roll*u+drift[m]
                    z = offset+lip+h+tilt*u+bow*math.sin(9.*sy)-.068*sy
                    vertices.append((x+u+yaw*v, y+sy, z+wear))
                    numbers.append(j*columns+i+1)
                    if m and k:
                        a = origin+(k-1)*len(profile)+m-1
                        b = a+len(profile)
                        faces.append((a, a+1, b+1, b))
    mesh = bpy.data.meshes.new("Vingetegl")
    mesh.from_pydata(vertices, [], faces)
    ids = mesh.attributes.new("tile", 'FLOAT', 'POINT')
    ids.data.foreach_set("value", np.array(numbers, dtype=np.float32))
    obj = bpy.data.objects.new("Tagsten", mesh)
    bpy.context.collection.objects.link(obj)
    smooth = obj.modifiers.new("Soft clay", 'SUBSURF')
    smooth.levels = smooth.render_levels = 1
    deps = bpy.context.evaluated_depsgraph_get()
    result = bpy.data.meshes.new_from_object(obj.evaluated_get(deps))
    bpy.data.objects.remove(obj, do_unlink=True)
    print(courses*columns, "pantiles,", len(result.polygons), "subdivided faces")
    return result


if __name__ == '__main__':
    dest = Path(sys.argv[-1]).resolve()
    dest.mkdir(exist_ok=True, parents=True)
    sys.path.insert(0, str(Path(__file__).parent))
    from relief import bake
    bpy.ops.wm.read_factory_settings(use_empty=True)
    size = 3.28
    bake(dest, 3072, size, lay(size), "tile")
