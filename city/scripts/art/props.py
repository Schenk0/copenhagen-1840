"""Blender 5, run in background with -- <download directory> <work directory>."""
from pathlib import Path
import math
import sys
import json

import bpy
from mathutils import Vector

source, output = (Path(arg).resolve() for arg in sys.argv[sys.argv.index("--") + 1 :])
stock = json.loads(Path(__file__).with_name("props.json").read_text())
output.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
catalogue = {}


def simplify(obj, budget):
    mesh = obj.data
    mesh.calc_loop_triangles()
    faces = len(mesh.loop_triangles)
    if faces < budget * 1.15:
        return
    dec = obj.modifiers.new("Reduce", "DECIMATE")
    dec.ratio = budget / faces
    dec.use_collapse_triangulate = True
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=dec.name)


def prepare(key, asset, budget, size):
    p = source / asset / "1k" / (asset + "_1k.gltf")
    orig = set(bpy.data.objects)
    images = set(bpy.data.images)
    bpy.ops.import_scene.gltf(filepath=str(p))
    parts = sorted(set(bpy.data.objects) - orig, key=lambda x: x.name)
    keep = []
    for o in parts:
        if o.type != "MESH":
            continue
        if key == "hamper" and "lid" in o.name:
            continue
        if key == "sconce" and "01" not in o.name:
            continue
        if key == "sorrel" and not o.name.endswith(("_a", "_d", "_b")):
            continue
        keep.append(o)
    bpy.context.view_layer.update()
    world = {o: o.matrix_world.copy() for o in keep}
    bpy.ops.object.select_all(action="DESELECT")
    for obj in keep:
        obj.parent = None
        obj.matrix_world = world[obj]
        obj.select_set(True)
    for o in parts:
        if o not in keep:
            bpy.data.objects.remove(o, do_unlink=True)
    obj = keep[0]
    bpy.context.view_layer.objects.active = obj
    if len(keep) > 1:
        bpy.ops.object.join()
    obj.name = key
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if key in ("axe", "knife", "saw"):
        obj.rotation_mode = "XYZ"
        if key == "saw":
            obj.rotation_euler.z = math.pi / 2
        obj.rotation_euler.y = math.pi / 2
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    bpy.context.view_layer.update()
    low = Vector(map(min, zip(*obj.bound_box)))
    high = Vector(map(max, zip(*obj.bound_box)))
    centre = (low + high) * .5
    centre.z = low.z
    for v in obj.data.vertices:
        v.co -= centre
    obj.data.update()
    # Blender exports maps shared by both meshes only once.
    for image in set(bpy.data.images) - images:
        w, h = image.size
        if max(w, h) > size:
            image.scale(round(w * size / max(w, h)), round(h * size / max(w, h)))
    simplify(obj, budget)
    if key not in ("ship", "rat"):
        reduced = obj.copy()
        reduced.data = obj.data.copy()
        reduced.name = key + "_far"
        sc.collection.objects.link(reduced)
        simplify(reduced, max(80, min(1600, int(budget * .17))))
    catalogue[key] = [round(v, 4) for v in (high - low).xzy]
    print(key, catalogue[key], flush=True)


for key, spec in stock.items():
    prepare(key, *spec)
bpy.ops.export_scene.gltf(
    filepath=str(output / "portable.glb"), export_format="GLB",
    export_texcoords=True, export_normals=True, export_tangents=False,
    export_animations=False, export_yup=True, export_image_format="AUTO",
)
(output / "sizes.json").write_text(json.dumps(catalogue, indent=2) + "\n")
