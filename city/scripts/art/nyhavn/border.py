"""Pack four Poly Haven plants. Call with the download and temporary folders.

Each colour map is supplied separately and paired with its opacity image
in pack.sh. The distance silhouettes are two orthogonal projections of a
small group of plants lit by an overcast sky.
"""
from pathlib import Path
import math
import random
import sys
import bpy
from mathutils import Vector

src, dest = map(Path, sys.argv[sys.argv.index('--')+1:])
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.world = bpy.data.worlds.new('Sky')
scene.world.use_nodes = True
sky = scene.world.node_tree.nodes.get('Background')
sky.inputs['Color'].default_value=(.94,.968,1,1)
sky.inputs['Strength'].default_value=1.38
scene.render.engine='CYCLES'
scene.cycles.samples=10
scene.cycles.max_bounces=2
scene.cycles.transparent_max_bounces=16
scene.cycles.diffuse_bounces=2
scene.cycles.use_denoising=False
scene.render.resolution_percentage=100
scene.render.resolution_x=scene.render.resolution_y=480
scene.render.film_transparent=True
scene.view_settings.view_transform='Standard'
cam=bpy.data.objects.new('Garden view',bpy.data.cameras.new('Elevation'))
scene.collection.objects.link(cam)
scene.camera=cam
cam.data.type='ORTHO'
cam.data.ortho_scale=1.18
rng=random.Random(632)

def cluster(name,keep,parts,n,spread,stretch):
    bpy.ops.object.select_all(action='DESELECT')
    folder=src/name/'1k'
    bpy.ops.import_scene.gltf(filepath=str(folder/f'{name}_1k.gltf'))
    plants=sorted(bpy.context.selected_objects,key=lambda o:o.name)
    mat=plants[0].active_material
    graph=mat.node_tree
    alpha=graph.nodes.new("ShaderNodeTexImage")
    files=list(folder.glob('*_alpha_1k.jpg')) or list(folder.glob('*_opacity_1k.jpg'))
    alpha.image=bpy.data.images.load(str(files[0]))
    alpha.image.colorspace_settings.name='Non-Color'
    surface=next(node for node in graph.nodes if node.type=='BSDF_PRINCIPLED')
    graph.links.new(alpha.outputs['Color'],surface.inputs['Alpha'])
    for plant in plants:plant.hide_render=True
    all_plants=[]
    for j in range(n):
        seed=plants[parts[j%len(parts)]]
        obj=seed.copy()
        scene.collection.objects.link(obj)
        theta=2.4*j
        r=spread*math.sqrt(j/n)
        obj.location=(r*math.cos(theta),r*math.sin(theta),.01)
        obj.rotation_mode='XYZ'
        obj.rotation_euler.z+=rng.uniform(0,6.283)
        obj.scale*=rng.uniform(.73,1.05)*stretch
        obj.hide_render=False
        all_plants.append(obj)
    centre=Vector((0.,0.,.372))
    for j in range(2):
        theta=.29+j*math.pi*.5
        cam.location=centre+6*Vector((math.sin(theta),-math.cos(theta),.126))
        cam.rotation_euler=(centre-cam.location).to_track_quat('-Z','Y').to_euler()
        scene.render.filepath=str(dest/f'{name}{j}.png')
        bpy.ops.render.render(write_still=True)
    for obj in all_plants:bpy.data.objects.remove(obj,do_unlink=True)
    for i,plant in enumerate(plants):
        if i!=keep:
            bpy.data.objects.remove(plant,do_unlink=True)
            continue
        plant.location=(0,0,0)
        plant.scale*=stretch
        plant.data.materials.clear()
        plant.name=plant.data.name=name
    return plants[keep]

selected=[
    cluster('fern_02',0,[0,3,2],5,.211,1.021),
    cluster('flower_ursinia',3,[0,1,2,3],12,.315,1.37),
    cluster('flower_gazania',5,[4,5,6,7],9,.333,1.493),
    cluster('periwinkle_plant',4,[0,1,2,3],11,.248,1.371)
]
for i,obj in enumerate(selected):
    obj.hide_render=False
    if len(obj.data.polygons)>950:
        mod=obj.modifiers.new('Distance','DECIMATE')
        mod.ratio=950/len(obj.data.polygons)
        bpy.context.view_layer.objects.active=obj
        bpy.ops.object.modifier_apply(modifier=mod.name)
    print(obj.name,len(obj.data.polygons),list(obj.dimensions))
bpy.ops.export_scene.gltf(filepath=str(dest/'botany.glb'),export_materials='NONE',
    export_normals=True,export_animations=False,export_yup=True,export_texcoords=True)
