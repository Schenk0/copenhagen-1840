"""Small modelling helpers. Units are metres. Blender +Y faces the street."""
import bpy
import bmesh
import json
from pathlib import Path
from math import cos, sin, tau, pi
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
catalogue = {}
parts = []


def srgb(code):
    return tuple(((int(code[i:i+2],16)/255+.055)/1.055)**2.4 for i in [0,2,4])+(1.,)


def material(name, metal, rough, alpha=1.):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs['Roughness'].default_value = rough
    p.inputs['Metallic'].default_value = metal
    p.inputs['Base Color'].default_value = (1,1,1,1)
    if alpha != 1.:
        p.inputs['Alpha'].default_value = alpha
        m.surface_render_method = 'BLENDED'
    return m


iron = material('Forge', .54, .42)
glass = material('Grey glass', .35, .15, .31)
matte = material('Distemper', .06, .82)
brass = material('Latten', .76, .31)


def piece(points, faces, colour, bevel=0, mat=iron, smooth=False):
    data=bpy.data.meshes.new("part")
    data.from_pydata(points,[],faces)
    data.materials.append(mat)
    mesh = bmesh.new()
    mesh.from_mesh(data)
    if bevel:
        bmesh.ops.bevel(mesh, geom=[e for e in mesh.edges if e.is_manifold and e.calc_face_angle(0)>.53],
              offset=bevel, segments=2,profile=.5,clamp_overlap=True,affect='EDGES')
    bmesh.ops.recalc_face_normals(mesh, faces=list(mesh.faces))
    mesh.to_mesh(data)
    mesh.free()
    if smooth:
        for poly in data.polygons: poly.use_smooth=True
    attr=data.color_attributes.new(name="Colour",type='BYTE_COLOR',domain='POINT')
    data.color_attributes.active_color=attr
    attr.data.foreach_set("color",srgb(colour)*len(data.vertices))
    obj=bpy.data.objects.new("part",data)
    scene.collection.objects.link(obj)
    parts.append(obj)
    return obj


def loft(rings, colour, bevel=0, mat=iron, smooth=False, closed=True):
    n=len(rings[0])
    faces=[]
    for j in range(len(rings)-1):
        for i in range(n):
            a=j*n+i
            b=j*n+(i+1)%n
            faces.append((a,b,b+n,a+n))
    if closed:
        k=(len(rings)-1)*n
        faces.extend([list(reversed(range(n))),list(range(k,k+n))])
    return piece([p for ring in rings for p in ring],faces,colour,bevel,mat,smooth)


def box(x,y,z,w,d,h,c,b=0,m=iron):
    return loft([[(x+i*w*.5,y+j*d*.5,z+k*h*.5) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
                 for k in [-1,1]],c,b,m)


def turn(x,y,z,profile,c,n=20,m=iron,smooth=True,theta=0,b=0):
    return loft([[(x+cos(i*tau/n+theta)*r,y+sin(i*tau/n+theta)*r,z+t) for i in range(n)]
                 for t,r in profile],c,b,m,smooth)


def orb(x,y,z,w,d,h,c,m=iron,n=12):
    return loft([[(x+cos(j*tau/n)*w*cos(v),y+sin(j*tau/n)*d*cos(v),z+h*sin(v))
                  for j in range(n)] for v in [(i/8-.5)*3.115 for i in range(9)]],c,0,m,True)


def tube(points,r,c,n=8,m=iron,smooth=True):
    pts=list(map(Vector,points))
    rings=[]
    last=None
    for i,p in enumerate(pts):
        tangent=(pts[min(len(pts)-1,i+1)]-pts[max(i-1,0)]).normalized()
        if last is None:
            last=Vector((1,0,0)) if abs(tangent.x)<.85 else Vector((0,1,0))
        v2=tangent.cross(last).normalized()
        last=v2.cross(tangent).normalized()
        rings.append([p+(last*cos((j+.5)*tau/n)+v2*sin((j+.5)*tau/n))*(r[i] if isinstance(r,list) else r) for j in range(n)])
    return loft(rings,c,0,m,smooth)


def circle(x,y,z,w,h,r,c,axis='x',m=iron,n=24,k=6):
    pts=[]
    for i in range(n+1):
        u,v=w*cos(i*tau/n),h*sin(i*tau/n)
        pts.append((x,y+u,z+v) if axis=='x' else (x+u,y,z+v) if axis=='y' else (x+u,y+v,z))
    return tube(pts,r,c,k,m)


def path(controls,r,c,n=6,m=iron,steps=6):
    pts=list(map(Vector,controls))
    line=[]
    for i in range(1,len(pts),3):
        a,b,d,e=pts[i-1:i+3]
        for j in range(steps):
            t=j/steps
            line.append(a*(1-t)**3 + b*3*t*(1-t)**2 + d*3*t*t*(1-t)+e*t**3)
    line.append(pts[-1])
    return tube(line,r,c,n,m)


def finish(name,far=None):
    bpy.ops.object.select_all(action="DESELECT")
    for obj in parts: obj.select_set(True)
    obj=parts[0]
    bpy.context.view_layer.objects.active=obj
    if len(parts)>1:bpy.ops.object.join()
    obj.name=name
    obj.data.name=name
    bpy.context.view_layer.update()
    catalogue[name]=[round(v,5) for v in obj.dimensions.xzy]
    parts.clear()
    if far:
        low=obj.copy()
        low.data=obj.data.copy()
        low.name=name+"_far"
        scene.collection.objects.link(low)
        low.data.calc_loop_triangles()
        if len(low.data.loop_triangles)>far:
            dec=low.modifiers.new("Distance","DECIMATE")
            dec.ratio=far/len(low.data.loop_triangles)
            dec.use_collapse_triangulate=True
            bpy.context.view_layer.objects.active=low
            bpy.ops.object.modifier_apply(modifier=dec.name)
    return obj


def export(path):
    dest=Path(path).resolve()
    dest.parent.mkdir(parents=True,exist_ok=True)
    (dest.with_suffix(".json")).write_text(json.dumps(catalogue,indent=2)+"\n")
    bpy.ops.export_scene.gltf(
        filepath=str(dest), export_format="GLB",
        export_normals=True, export_animations=False, export_yup=True,
        export_vertex_color='ACTIVE',export_all_vertex_colors=True)
