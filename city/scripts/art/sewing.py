"""Pattern pieces for the walking characters. The working axes are X left,
Y up, Z forward and the figures stand 1.75 m high before wardrobe and hats.
Surface and rig IDs live in UV1. The two nearest levels separate the face.
"""
import bpy
import math
import os
import numpy as np
from random import Random
from math import cos, sin, tau, pi, sqrt, exp
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree

# Matches the rig in costume.ts. Sides are inferred from the rest pose.
TORSO, HEAD, NECK, SLEEVE, HAND, LEG, SHOE, SKIRT, TAIL, SCARF, BAG, CARRY, LACE, EYE = range(14)
# The last digit of a material is the palette slot.
WOOL, COTTON, HIDE, METAL, FACE, FLESH, GLASS, HAIR, PRINT, CHECK = range(0,100,10)
PLAID, TICKING, SILK = 100,110,120
MANTLE,CLOAK = 15,16
COAT, VEST, TROUSER, ACCENT, COVER = range(1,6)
sides = (-1,1)


def lerp(a,b,p):
    return a+(b-a)*p


def sat(x):
    return min(1.,max(0.,x))


def step(lo,hi,x):
    t=sat((x-lo)/(hi-lo))
    return t*t*(3.-2.*t)


def curve(values,n=3):
    """Catmull-Rom interpolation of a seam or a sequence of cross sections."""
    rows=list(map(Vector,values))
    result=[]
    for i,(b,c) in enumerate(zip(rows,rows[1:])):
        da=(c-rows[max(i-1,0)])*.5
        db=(rows[min(i+2,len(rows)-1)]-b)*.5
        for j in range(n):
            t=j/n
            result.append(b+(da+((c-b)*3-2*da-db+(da+db-(c-b)*2)*t)*t)*t)
    return result+[rows[-1]]


def wrinkles(strokes):
    """Trace press marks in the cloth. Each bowed stroke has a crest, a
    narrow channel on one side and two ends which taper to nothing."""
    marks=[]
    for x,y,a,b,h,w,arch in strokes:
        dx,dy=a-x,b-y
        size=math.hypot(dx,dy)
        marks.append((x,y,dx/size,dy/size,size,h,w,arch))
    def sample(x,y):
        creases=0.
        for u,v,tx,ty,length,height,width,curve in marks:
            a,b=x-u,y-v
            f=(tx*a+ty*b)/length
            if f<=0 or f>=1:continue
            fullness=4*f*(1-f)
            k=(b*tx-a*ty+curve*fullness)/width
            if abs(k)<3.:
                creases+=height*fullness*(exp(-k*k)-.89*exp(-2.2*(k+.97)**2))
        return creases
    return sample


def tint(colour,k):
    return tuple(sat(c*k) for c in colour)


def rgb(code):
    if not isinstance(code,str):
        return code
    return tuple(c/255 for c in bytes.fromhex(code))


def mix(a,b,t):
    return tuple(lerp(i,j,t) for i,j in zip(rgb(a),rgb(b)))


def empty():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def occlude(data,amount):
    """Bake a short hemisphere of visibility per vertex, including cloth folds."""
    coords=[v.co.copy() for v in data.vertices]
    field=BVHTree.FromPolygons(coords,[p.vertices[:] for p in data.polygons])
    rays=[]
    for i in range(amount):
        f=(i+.5)/amount
        rays.append((cos(i*2.39996323)*sqrt(f),sin(i*2.39996323)*sqrt(f),sqrt(1-f)))
    up=Vector((0,0,1))
    right=Vector((1,0,0))
    result=[]
    for v,p in zip(data.vertices,coords):
        n=v.normal.copy()
        q=p+n*.00061
        tangent=n.cross(up if abs(n.z)<.88 else right).normalized()
        bitangent=n.cross(tangent)
        total=0.
        for x,y,z in rays:
            distance=field.ray_cast(q,tangent*x+bitangent*y+n*z,.21)[3]
            if distance is not None:
                total+=1/(1+distance*19.)
        result.append(max(.54,1.-total*.61/amount))
    return np.array(result)


class Pattern:
    def __init__(self,seed,coarse=False):
        self.coarse=coarse
        self.pos=[]
        self.shapes={}
        self.faces=[]
        self.pairs=[]
        self.rgba=[]
        self.roles=[]
        self.flyaways=[]
        self.random=Random(seed)

    def mesh(self,points,faces,c,part,kind,uv=None,shades=None,reverse=False,uvfaces=None):
        if self.coarse:
            if kind==GLASS or (len(points)<52 and part!=SHOE):return
            corners=np.asarray(points)
            if np.ptp(corners,axis=0).max()<.067 and part!=SHOE:return
        k=len(self.pos)
        count=len(points)
        self.pos.extend((x,-z,y) for x,y,z in points)
        colour=rgb(c)
        if shades is None:
            self.rgba.extend([colour+(1.,)]*count)
        else:
            self.rgba.extend([tint(colour,v)+(1.,) for v in shades])
        # Stored as UV1, flipped once by the glTF exporter.
        self.roles.extend([((part+.5)/32,1-(kind+.5)/128)]*count)
        if uv is None and uvfaces is None:
            uv=[(x*1.7,y*1.7) for x,y,z in points]
        for j,face in enumerate(faces):
            order=face[::-1] if reverse else face
            self.faces.append(tuple(k+i for i in order))
            if uvfaces is not None:
                row=uvfaces[j]
                self.pairs.extend(row[::-1] if reverse else row)
            else:
                self.pairs.extend(uv[i] for i in order)

    def seam(self,rows,c,part,kind,cap=False,closed=True,reverse=False,uv=None,shades=None):
        n=len(rows[0])
        faces=[]
        points=[p for row in rows for p in row]
        if uv is None:
            uv=[]
            length=[0.]*n
            for j,row in enumerate(rows):
                d=0
                for i,p in enumerate(row):
                    if i:d+=math.dist(row[i-1],p)
                    if j:length[i]+=math.dist(rows[j-1][i],p)
                    uv.append((d,length[i]))
        loop=[]
        for j in range(len(rows)-1):
            for i in range(n if closed else n-1):
                a=j*n+i
                b=j*n+(i+1)%n
                face=(a,b,b+n,a+n)
                faces.append(face)
                if i==n-1:
                    width=math.dist(points[a],points[b])
                    loop.append([uv[a],(uv[a][0]+width,uv[b][1]),(uv[a+n][0]+width,uv[b+n][1]),uv[a+n]])
                else:
                    loop.append([uv[h] for h in face])
        if cap:
            m=len(points)
            faces.extend([list(reversed(range(n))),list(range(m-n,m))])
            for face in faces[-2:]:
                loop.append([(points[i][0],points[i][2]) for i in face])
        self.mesh(points,faces,c,part,kind,uvfaces=loop,shades=shades,reverse=reverse)

    def tube(self,points,r,c,part,kind,n=7,smooth=1,cap=True):
        if self.coarse and (max(r) if isinstance(r,list) else r)<.007 and not (part==CARRY and len(points)==27):return
        line=curve(points,smooth) if smooth>1 else list(map(Vector,points))
        radii=r if isinstance(r,(list,tuple)) else [r]*len(points)
        if smooth>1:radii=[p.x for p in curve([(v,0) for v in radii],smooth)]
        rows=[]
        u=None
        for i,p in enumerate(line):
            axis=(line[min(i+1,len(line)-1)]-line[max(i-1,0)]).normalized()
            if u is None:u=Vector((1,0,0)) if abs(axis.x)<.8 else Vector((0,1,0))
            v=axis.cross(u).normalized()
            u=v.cross(axis).normalized()
            rows.append([p+(u*cos(j*tau/n)+v*sin(j*tau/n))*max(.00008,radii[i]) for j in range(n)])
        start=len(self.pos)
        self.seam(rows,c,part,kind,cap=cap)
        if kind==HAIR and max(radii)<.00125:
            self.flyaways.extend(range(start,len(self.pos)))

    def ellipse(self,profile,c,part,kind,n=32,cap=True,sub=1):
        sections=curve(profile,sub) if sub>1 else profile
        self.seam([[(x+w*sin(tau*i/n),y,z+d*cos(tau*i/n)) for i in range(n)]
                   for x,y,z,w,d in sections],c,part,kind,cap=cap)

    def bead(self,p,r,c,part,kind,n=10,m=6):
        x,y,z=p
        a,b,d=r if isinstance(r,tuple) else (r,r,r)
        self.ellipse([(x,y+b*sin(t),z,a*cos(t),d*cos(t)) for t in [(j/m-.5)*3.121 for j in range(m+1)]],
                     c,part,kind,n)

    def object(self,name,rays=0):
        data=bpy.data.meshes.new(name)
        data.from_pydata(self.pos,[],self.faces,shade_flat=False)
        data.update()
        uv=data.uv_layers.new(name="Stitch")
        uv.data.foreach_set("uv",np.asarray(self.pairs,dtype=np.float32).reshape(-1))
        codes=data.uv_layers.new(name="Part")
        ids=np.empty(len(data.loops),dtype=np.int32)
        data.loops.foreach_get("vertex_index",ids)
        codes.data.foreach_set("uv",np.asarray(self.roles,dtype=np.float32)[ids].reshape(-1))
        rgba=data.color_attributes.new(name="Dye",type="FLOAT_COLOR",domain="POINT")
        data.color_attributes.active_color=rgba
        values=np.asarray(self.rgba,dtype=np.float32)
        if rays:values[:,:3]*=occlude(data,rays)[:,None]
        rgba.data.foreach_set("color",values.ravel())
        for name_,parts in self.shapes.items():
            field=np.zeros((len(self.pos),3),dtype=np.float32)
            for start,values in parts:
                field[start:start+len(values)]=values
            data.attributes.new(name_,type='FLOAT_VECTOR',domain='POINT').data.foreach_set('vector',field.ravel())
        item=bpy.data.objects.new(name,data)
        bpy.context.scene.collection.objects.link(item)
        return item


def reduce(obj,limit,name,omit=()):
    low=obj.copy()
    low.data=obj.data.copy()
    low.name=low.data.name=name
    bpy.context.scene.collection.objects.link(low)
    if omit:
        import bmesh
        bm=bmesh.new()
        bm.from_mesh(low.data)
        bm.verts.ensure_lookup_table()
        bmesh.ops.delete(bm,geom=[bm.verts[i] for i in omit],context='VERTS')
        bm.to_mesh(low.data)
        bm.free()
        low.data.update()
    low.data.calc_loop_triangles()
    n=len(low.data.loop_triangles)
    if n>limit:
        dec=low.modifiers.new("Distance","DECIMATE")
        dec.ratio=limit/n
        dec.use_collapse_triangulate=True
        bpy.context.view_layer.objects.active=low
        bpy.ops.object.modifier_apply(modifier=dec.name)
        low.data.validate()
        low.data.update()
    return low


def export(dest):
    bpy.ops.export_scene.gltf(
        filepath=str(Path(dest).resolve()), export_format="GLB",
        export_normals=True, export_animations=False, export_yup=True,
        export_vertex_color='ACTIVE',export_all_vertex_colors=True)
