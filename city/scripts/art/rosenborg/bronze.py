"""Finish the manes, tails and cast shadows of the statues in Blender."""
import sys
import math
from pathlib import Path
from math import sin,cos,pi
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from sewing import Pattern, empty, export

empty()
base=Path(sys.argv[-1])
green='738071'
gold='7d806a'
shade='505844'


def locks(p,surface):
    # Lay the curls along the neck, following the turned head. Each takes
    # a different turn at the point where it reaches the shoulder.
    for j in range(34):
        a=j*2*pi/34-.176
        start=.591-.051*math.sin(5.1*a)
        bottom=.171+.081*math.cos(2.71*a)+.14*(.5-.5*cos(a))
        path=[]
        radii=[]
        for i in range(18):
            f=i/17
            v=sin(f*pi)**.56
            y=start*(1-f)+bottom*f
            angle=a+.11*sin(y*29.31+1.93*a)+f*.26*math.sin(a*4.83)
            n=Vector((cos(angle),0,sin(angle)))
            org=Vector((.263,y,0))
            hit=surface.ray_cast(org+n*.346,-n,.273)
            if hit[0] is None:continue
            if (hit[0]-org).length>.307:continue
            path.append(hit[0]-n*.006)
            radii.append(.001+(.009+.007*(j%2))*v)
        if len(path)<6:continue
        p.tube(path,radii,green if j%3 else gold,0,0,n=7,smooth=1)
    for s in (-1,1):
        for j in range(4):
            path=[]
            for i in range(14):
                x=.23-i*(.018+.006*cos(j))
                z=s*(.038*j+.019*sin(i*.671+j*3))
                pt=surface.ray_cast(Vector((x,.772,z)),Vector((0,-1,0)),.52)[0]
                if pt is not None:path.append(pt-Vector((0,.004,0)))
            if len(path)>4:
                rad=[.001+.017*sin(i*pi/(len(path)-1)) for i in range(len(path))]
                p.tube(path,rad,green,0,0,n=7,smooth=1)


def statue(model,loud):
    npz=np.load(base/(model+'.npz'))
    v,f=npz['v'],npz['f']
    p=Pattern(1745)
    field=BVHTree.FromPolygons(v.tolist(),f.tolist(),all_triangles=True)
    x,y,z=v.T
    unease=np.sin(34*x+13*y)*np.cos(8*y-21*z)*np.sin(16*y-45*z)
    values=(.73+.425*y+.116*unease+.104*np.sin(71*x+23*y)*np.sin(89*z+3*x))
    p.mesh(v,f,green,0,0,shades=values)
    locks(p,field)
    # The figures are unequal. The one baring its teeth carries its tail
    # over the flank. The resting figure curls it under the thigh.
    if loud:
        def on_back(x,z):
            hit=field.ray_cast(Vector((x,.942,z)),Vector((0,-1,0)),1.02)[0]
            assert hit is not None
            return (x,hit.y,z)
        p.tube([(-.616,.259,0),(-.686,.202,-.097),(-.716,.085,-.216),
                (-.668,.045,-.298),(-.552,.11,-.282),(-.483,.249,-.263),
                on_back(-.445,-.165),on_back(-.327,-.119),on_back(-.181,-.08)],
               [.036,.032,.031,.024,.022,.021,.022,.023,.019],green,0,0,9,3)
        p.tube([on_back(-.277,-.112),on_back(-.204,-.085),on_back(-.129,-.054),
                on_back(-.03,-.034)],[.026,.041,.027,.002],gold,0,0,10,3)
    else:
        p.tube([(-.59,.281,.014),(-.675,.198,.096),(-.681,.098,.213),
                (-.605,.039,.266),(-.518,.033,.279),(-.392,.041,.253)],
               [.033,.031,.029,.026,.023,.022],green,0,0,9,3)
    a=-.835 if loud else .895
    def head(x,y,z):
        u=x-.315
        return (.315+u*cos(a)-z*sin(a),y+(.255*u if loud else 0),u*sin(a)+z*cos(a))
    for k in (-1,1):
        p.bead(head(.5,.685,k*.078),(.011,.013,.012),shade,0,0,11,7)
        if loud:
            p.tube([head(.546,.568,k*.057),head(.54,.55,k*.057),head(.531,.525,k*.056)],
                   [.012,.009,.002],gold,0,0,9,3)
    if loud:
        p.bead(head(.529,.524,0),(.03,.017,.024),shade,0,0,10,6)
    obj=p.object(model,rays=12)
    # Reuse the same 3D colour variation on both castings.
    for uv in list(obj.data.uv_layers):obj.data.uv_layers.remove(uv)
    print(model,len(obj.data.vertices),len(obj.data.polygons))

for model in ['silent','loud']:
    statue(model,model=='loud')
export(base/'lions.glb')
