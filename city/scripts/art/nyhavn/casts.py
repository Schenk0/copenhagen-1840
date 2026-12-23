"""Rescale the Public Domain Mark 1.0 scans from Statens Museum for Kunst.

Run in city with Blender and gltfpack on PATH. The cache keeps the unmodified
STLs and intermediate mesh. See src/nyhavn/REFERENCE.md for the museum links.
"""
import math
from pathlib import Path
import subprocess
import sys

import bpy
import numpy as np
from mathutils import Matrix

sys.path.insert(0,str(Path(__file__).parents[1]))
from sewing import occlude


# SMK's small files are scaled for printing. Recover the height of each
# work in metres. The horse includes a block under the 50 cm fragment.
studies = [
    ('pz50h152p_KAS255', 2.19, 13200),
    ('gt54ks43p_KAS35', 1.61, 12400),
    ('qz20sz34f_KAS199', 2.06, 11000),
    ('6t053m586_KAS838', 2.35, 10900),
    ('hh63t193x_KAS2118', 1.41, 10100),
    ('mc87pw000_KAS518', 1.45, 8700),
    ('zc77sv66n_KAS2120-with-base', .695, 8300),
    ('sx61dr885_KAS1513a', .97, 8100),
    ('6682x858f_KAS275', .66, 6900),
    ('2z10wv81z_KAS615', .61, 6400),
    ('5d86p5047_KAS335', .50, 5800),
    ('4j03d432t_DEP457', .64, 7200),
    ('05741x193_KAS27', .20, 4100)
]

bpy.ops.wm.read_factory_settings(use_empty=True)
cache=Path(sys.argv[sys.argv.index('--')+1]).resolve()
cache.mkdir(parents=True,exist_ok=True)
for source,height,faces in studies:
    path=cache/(source+'_small.stl')
    if not path.exists():
        url='https://api.smk.dk/api/v1/download-3d/'+path.name
        subprocess.run(['curl','-fsSL','--remove-on-error',url,'-o',path],check=True)
    name=source.split('_')[1].split('-')[0].removesuffix('a')
    bpy.ops.wm.stl_import(filepath=str(path))
    obj=bpy.context.object
    obj.name=name
    if name=='DEP457':
        obj.data.transform(Matrix.Rotation(math.pi/2,4,'X'))
    if name in ('KAS35','KAS2118','KAS518'):
        obj.data.transform(Matrix.Rotation(math.pi/2,4,'Z'))
    bpy.context.view_layer.update()
    mod=obj.modifiers.new('Study','DECIMATE')
    mod.ratio=faces/len(obj.data.polygons)
    bpy.ops.object.modifier_apply(modifier=mod.name)

    data=obj.data
    data.name=name
    bpy.context.view_layer.update()
    x,y,z=(sum(c)/8 for c in zip(*obj.bound_box))
    origin=(-x,-y,obj.dimensions.z/2-z)
    data.transform(Matrix.Scale(height/obj.dimensions.z,4)@Matrix.Translation(origin))
    data.polygons.foreach_set('use_smooth',np.ones(len(data.polygons),dtype=bool))
    data.update()
    # Local shadows under the chin and within drapery remain readable
    # when the principal room receives almost entirely reflected light.
    rgba=data.color_attributes.new(name='Plaster',type='BYTE_COLOR',domain='POINT')
    data.color_attributes.active_color=rgba
    shade=np.ones((len(data.vertices),4),dtype=np.float32)
    shade[:,:3]*=occlude(data,28)[:,None]**1.72
    rgba.data.foreach_set('color',shade.ravel())
    bpy.context.view_layer.update()
    print(name,len(data.polygons),[round(a,3)for a in obj.dimensions],flush=True)

file=cache/'casts.glb'
bpy.ops.export_scene.gltf(filepath=str(file),export_materials='NONE',export_vertex_color='ACTIVE',
    export_normals=True,export_animations=False,export_yup=True,export_texcoords=False)
subprocess.run(['gltfpack','-i',str(file),'-o','assets/nyhavn/casts.glb','-kn','-cc','-kv','-vn','11'],check=True)
