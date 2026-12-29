"""Project a periodic Blender mesh to a square map of height and part ID."""
import bpy
import numpy as np


def bake(directory, resolution, side, sculpt, attribute):
    scene = bpy.context.scene
    # Read height and identity with one orthographic pass. Lighting and
    # shadow direction come from the game, including at the tile seam.
    mat = bpy.data.materials.new("Height and index")
    nodes, wire = mat.node_tree.nodes, mat.node_tree.links.new
    pos = nodes.new("ShaderNodeSeparateXYZ")
    wire(nodes.new("ShaderNodeNewGeometry").outputs["Position"], pos.inputs[0])
    idx = nodes.new("ShaderNodeAttribute")
    idx.attribute_name = attribute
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
