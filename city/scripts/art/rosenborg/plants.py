"""Use Poly Haven's 1k glTF folders. Pass the downloads and a working
directory after --. The same stems and grass are seen in the distance
cards and on the walk. Bake on a neutral sky so the sun can move freely.
"""
from pathlib import Path
import math
import random
import sys
import bpy
from mathutils import Vector

src, dest = map(Path, sys.argv[sys.argv.index('--')+1:])
dest.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.world = bpy.data.worlds.new('Garden sky')
scene.world.use_nodes = True
sky = scene.world.node_tree.nodes.get('Background')
sky.inputs['Color'].default_value=(.94,.968,1,1)
sky.inputs['Strength'].default_value=1.38
scene.render.engine='CYCLES'
scene.cycles.samples=12
scene.cycles.max_bounces=2
scene.cycles.transparent_max_bounces=14
scene.cycles.diffuse_bounces=2
scene.cycles.use_denoising=False
scene.render.resolution_percentage=100
scene.render.resolution_x=scene.render.resolution_y=640
scene.render.film_transparent=True
scene.view_settings.view_transform='Standard'
cam=bpy.data.objects.new('Garden view',bpy.data.cameras.new('Architectural elevation'))
scene.collection.objects.link(cam)
scene.camera=cam
cam.data.type='ORTHO'
rng=random.Random(1838)

def plants(name, indices):
    bpy.ops.object.select_all(action='DESELECT')
    bpy.ops.import_scene.gltf(filepath=str(src/name/'1k'/f'{name}_1k.gltf'))
    plants=list(bpy.context.selected_objects)
    # Poly Haven supplies the alpha as a separate channel.
    for mat in {o.active_material for o in plants}:
        graph=mat.node_tree
        alpha=graph.nodes.new("ShaderNodeTexImage")
        alpha.image=bpy.data.images.load(str(src/name/'1k'/f'{name}_alpha_1k.jpg'))
        alpha.image.colorspace_settings.name='Non-Color'
        surface=next(node for node in graph.nodes if node.type=='BSDF_PRINCIPLED')
        graph.links.new(alpha.outputs['Color'],surface.inputs['Alpha'])
    ordered=sorted(plants,key=lambda o:o.name)
    keep=[]
    for i, plant in enumerate(ordered):
        if i not in indices:
            bpy.data.objects.remove(plant,do_unlink=True)
            continue
        plant.location=(0,0,0)
        plant.hide_render=True
        plant.name=plant.data.name=indices[i]
        keep.append(plant)
    bpy.context.view_layer.update()
    return keep

bushes=plants('shrub_02',{0:'osier',1:'willow',2:'withe',3:'switch'})
flowers=plants('dandelion_01',{0:'dandelion',3:'rosette'})
grasses=plants('grass_medium_01',{i:f'sward{j}' for j,i in enumerate((6,7,8,9,10,11))})
for obj in grasses:
    print('Grass',obj.name,len(obj.data.polygons))
bpy.context.view_layer.update()
for obj in bushes+grasses+flowers:
    print('Plant',obj.name,list(round(x,3)for x in obj.dimensions))

def shoot(objects,centre,width,name,angle=.0,count=1):
    for obj in objects:obj.hide_render=False
    cam.data.ortho_scale=width
    for i in range(count):
        theta=.23+i*math.pi*.5
        cam.location=Vector(centre)+8*Vector((math.sin(theta),-math.cos(theta),angle))
        cam.rotation_euler=(Vector(centre)-cam.location).to_track_quat('-Z','Y').to_euler()
        scene.render.filepath=str(dest/f'{name}{i}.png')
        bpy.ops.render.render(write_still=True)
    for obj in objects:obj.hide_render=True

def cluster(objects,n,spread):
    extra=[]
    for j in range(n):
        seed=objects[j%len(objects)]
        obj=seed.copy()
        scene.collection.objects.link(obj)
        theta=2.4*j
        r=spread*math.sqrt(j/n)
        obj.location=(r*math.cos(theta),r*math.sin(theta),0)
        obj.rotation_mode='XYZ'
        obj.rotation_euler.z+=rng.uniform(0,6.283)
        obj.scale*=rng.uniform(.72,1.08)
        extra.append(obj)
    return extra

sylvan=cluster(bushes,18,.416)
shoot(sylvan,(0,0,.82),2.472,'hedgerow',.028,2)
for obj in sylvan:bpy.data.objects.remove(obj,do_unlink=True)
for obj in bushes+grasses+flowers:
    obj.hide_render=False
    obj.data.materials.clear()
    if obj.name=='dandelion':
        # Keep the ray florets separate while reducing the stem and rosette.
        mod=obj.modifiers.new('Far side','DECIMATE')
        mod.ratio=.236
        bpy.context.view_layer.objects.active=obj
        bpy.ops.object.modifier_apply(modifier=mod.name)
bpy.ops.export_scene.gltf(filepath=str(dest/'plants.glb'),export_materials='NONE',
    export_normals=True,export_animations=False,export_yup=True,export_texcoords=True)
