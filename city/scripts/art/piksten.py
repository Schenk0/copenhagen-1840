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


def bake(directory, resolution):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    sculpt = paving()
    # Read height and identity with one orthographic pass. Lighting and
    # shadow direction come from the game, including at the tile seam.
    mat = bpy.data.materials.new("Height and index")
    nodes, wire = mat.node_tree.nodes, mat.node_tree.links.new
    pos = nodes.new("ShaderNodeSeparateXYZ")
    wire(nodes.new("ShaderNodeNewGeometry").outputs["Position"], pos.inputs[0])
    idx = nodes.new("ShaderNodeAttribute")
    idx.attribute_name = "stone"
    channels = nodes.new("ShaderNodeCombineXYZ")
    wire(pos.outputs["Z"], channels.inputs["X"])
    wire(idx.outputs["Fac"], channels.inputs["Y"])
    surface = nodes.new("ShaderNodeEmission")
    wire(channels.outputs[0], surface.inputs[0])
    wire(surface.outputs[0], nodes.get("Material Output").inputs["Surface"])
    sculpt.materials.append(mat)
    for x in [-1, 0, 1]:
        for y in [-1, 0, 1]:
            obj = bpy.data.objects.new("Course", sculpt)
            bpy.context.collection.objects.link(obj)
            obj.location = (x*side, y*side, 0)
    bpy.ops.object.camera_add(location=(side/2, side/2, 1))
    scene.camera = bpy.context.object
    scene.camera.data.type = 'ORTHO'
    scene.camera.data.ortho_scale = side
    render = scene.render
    render.engine = 'CYCLES'
    scene.cycles.samples = 1
    scene.cycles.use_denoising = False
    scene.cycles.pixel_filter_type = 'BOX'
    render.film_transparent = True
    render.resolution_x = render.resolution_y = resolution
    render.resolution_percentage = 100
    render.image_settings.file_format = 'OPEN_EXR'
    render.image_settings.color_depth = '32'
    render.filepath = str(directory / 'relief.exr')
    bpy.ops.render.render(write_still=True)
    image = bpy.data.images.load(render.filepath)
    data = np.empty(resolution*resolution*4, np.float32)
    image.pixels.foreach_get(data)
    np.save(directory / 'relief.npy', data.reshape(resolution, resolution, 4)[::-1, :, :2])


if __name__ == '__main__':
    dest = Path(sys.argv[-1]).resolve()
    dest.mkdir(exist_ok=True, parents=True)
    bake(dest, int(os.environ.get("SIZE", "2048")))
