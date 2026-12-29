"""Elevations of the 643 m tree meshes. See assets/treeline/README.md."""
import bpy
from math import pi
from pathlib import Path
import subprocess
import sys
import tempfile


def surface(spray=None):
    mat=bpy.data.materials.new('Foliage' if spray else 'Bark')
    mat.use_nodes=True
    graph=mat.node_tree
    graph.nodes.clear()
    node,link=graph.nodes.new,graph.links.new
    output=node('ShaderNodeOutputMaterial')
    colour=node('ShaderNodeVertexColor')
    light=node('ShaderNodeEmission')
    if spray:
        image=node('ShaderNodeTexImage')
        image.image=bpy.data.images.load(str(spray))
        pigment=node('ShaderNodeMixRGB')
        pigment.blend_type='MULTIPLY'
        pigment.inputs[0].default_value=1
        link(colour.outputs[0],pigment.inputs[1])
        link(image.outputs[0],pigment.inputs[2])
        link(pigment.outputs[0],light.inputs[0])
        cut=node('ShaderNodeMath')
        cut.operation='GREATER_THAN'
        cut.inputs[1].default_value=.342
        link(image.outputs[1],cut.inputs[0])
        mask=node('ShaderNodeMixShader')
        link(cut.outputs[0],mask.inputs[0])
        link(node('ShaderNodeBsdfTransparent').outputs[0],mask.inputs[1])
        link(light.outputs[0],mask.inputs[2])
        link(mask.outputs[0],output.inputs[0])
    else:
        link(colour.outputs[0],light.inputs[0])
        light.inputs[1].default_value=.143
        link(light.outputs[0],output.inputs[0])
    return mat


bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
assets=Path(__file__).resolve().parents[2]/'assets'
width=11.6
bark=surface()
with tempfile.TemporaryDirectory() as work:
    for book,name in [('trees','grove'),('pil','pil')]:
        # Blender's importer expects uncompressed glTF.
        glb=Path(work)/(name+'.glb')
        subprocess.run(['gltfpack','-i',assets/book/glb.name,'-o',glb,'-kn','-kv','-vpf','-vtf'],check=True)
        bpy.ops.import_scene.gltf(filepath=str(glb))
        leaf=surface(assets/book/'spray.webp')
        for obj in list(bpy.context.selected_objects):
            if not obj.name.startswith(('crown','post')):
                obj.hide_render=True
                continue
            row=int(obj.name[-1])
            assert obj.data.color_attributes.active_color
            obj.data.materials.clear()
            obj.data.materials.append(leaf if obj.name.startswith('crown') else bark)
            for i in range(4):
                copy=obj.copy()
                scene.collection.objects.link(copy)
                copy.rotation_mode='XYZ'
                copy.rotation_euler=(0,0,-i*pi/4)
                copy.location=((i-1.5)*width,0,(1-row)*width-4)
            obj.hide_render=True
bpy.ops.object.camera_add(location=(0,-40,0),rotation=(pi/2,0,0))
scene.camera=bpy.context.object
scene.camera.data.type='ORTHO'
scene.camera.data.ortho_scale=width*4
scene.view_settings.view_transform='Standard'
scene.render.engine='CYCLES'
scene.cycles.samples=6
scene.cycles.use_denoising=False
scene.cycles.transparent_max_bounces=36
scene.render.film_transparent=True
scene.render.resolution_x,scene.render.resolution_y=1024,768
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGBA'
scene.render.filepath=str(Path(sys.argv[-1]).resolve())
bpy.ops.render.render(write_still=True)
