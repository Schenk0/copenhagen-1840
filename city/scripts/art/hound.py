"""Fit skin details, ears, tail and collar, then bake self-shadow and LODs.

python scripts/art/pointer.py /tmp/pointer.npz
blender -b --factory-startup --threads 4 -P scripts/art/hound.py -- /tmp/pointer.npz /tmp/model.glb
gltfpack -i /tmp/model.glb -o assets/fair/hound.glb -kn -kv -vpf -vtf -vn 12 -cc
"""
import sys
import os
from pathlib import Path
from math import cos, sin, tau, pi, sqrt
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import bpy
import numpy as np
sys.path.insert(0,str(Path(__file__).parent))
from sewing import Pattern, sides, curve, empty, reduce, export

BODY,EAR,TAIL,HEAD,EYE,LID,CLAW,COLLAR=range(8)
COAT,VELVET,SKIN,GLASS,HAIR,BRASS,LEATHER=range(7)


def add_skin(p,path):
    mesh=np.load(path)
    v,f=mesh['v'],mesh['f']
    p.mesh(v,f,'ffffff',BODY,COAT)
    return BVHTree.FromPolygons(v.tolist(),f.tolist(),all_triangles=True)


def ears(p):
    sections=curve([
        (.302,.683,.043,.012,.007),(.303,.672,.055,.034,.013),
        (.296,.653,.071,.043,.017),(.288,.623,.081,.049,.015),
        (.286,.59,.083,.05,.011),(.293,.561,.087,.045,.009),
        (.304,.535,.088,.035,.008),(.312,.523,.088,.023,.006),
        (.317,.52,.085,.011,.004),(.318,.519,.084,.003,.001)],3)
    for s in sides:
        rows=[]
        for x,y,z,w,d in sections:
            row=[]
            for j in range(24):
                a=tau*j/24
                # A hollow behind the front fold and a slightly turned edge.
                u=cos(a)
                fold=sin(a)*d*(1+.31*cos(a*3.1))+.006*sin(4*u-.4)
                row.append((x+w*u,y+.009*u*min(1,max(0,(.648-y)*22)),s*(z+fold)))
            rows.append(row)
        p.seam(rows,'623b2c',EAR,VELVET,cap=True,reverse=s<0)
        edge=[row[1] for row in rows[3:]]+[row[11]for row in reversed(rows[5:-1])]
        p.tube(edge,.00175,'744833',EAR,VELVET,6)


def tail(p):
    # A continuous taper. The bones bend and swing this arc at runtime.
    p.tube([(-.279,.494,0),(-.311,.49,0),(-.359,.479,0),(-.426,.473,0),
            (-.485,.474,0),(-.534,.483,0),(-.582,.501,0),(-.609,.517,0),
            (-.619,.526,0)],[.024,.02,.018,.016,.014,.011,.008,.004,.0002],
           'ffffff',TAIL,COAT,16,5)


def nose(p):
    rows=[]
    for x,y,h,w in curve([(.489,.602,.015,.022),(.498,.602,.024,.029),
        (.509,.601,.023,.032),(.517,.599,.02,.029),(.522,.597,.016,.023),
        (.526,.6,.01,.015),(.527,.603,.002,.003)],2):
        row=[]
        for j in range(30):
            a=tau*j/30
            groove=.0028*max(0.,-cos(a))**4
            row.append((x-groove,y+h*cos(a),w*sin(a)))
        rows.append(row)
    p.seam(rows,'422d23',HEAD,SKIN,cap=True)
    for s in sides:
        p.tube([(.527,.601,.012*s),(.524,.605,.018*s),(.52,.604,.024*s),
                (.515,.597,.029*s),(.508,.594,.031*s)],
               [.003,.0048,.004,.0023,.0007],'180f0d',HEAD,SKIN,7,3)
        p.tube([(.527,.597,.012*s),(.525,.603,.009*s),(.521,.611,.014*s),
                (.515,.609,.024*s),(.509,.604,.03*s)],
               [.0013,.0018,.0016,.0019,.0006],'624332',HEAD,SKIN,7,3)
    p.tube([(.528,.6,0),(.523,.588,0),(.509,.576,0)],.00086,'231615',HEAD,SKIN,7,3)


def eyes(p):
    for s in sides:
        # Iris and cornea lie on a sphere. The upper lid is free to blink.
        u=Vector((.795,0,-.606*s))
        v=Vector((0,1,0))
        out=Vector((.606,0,.795*s))
        c=Vector((.389,.634,.052*s))
        def point(x,y,bias=0):
            return c+u*x+v*y+out*(sqrt(max(.0,.0114**2-x*x-y*y))+bias)
        p.bead(c,.0111,'432718',EYE,GLASS,18,11)
        for radius,bias,colour in [(.008,.00009,'714729'),(.006,.00032,'5c3821'),(.0047,.00047,'170f0b')]:
            rings=[]
            for k in range(4):
                r=radius*(.011+.33*k)
                rings.append([point(r*cos(tau*j/19)+.0018,r*sin(tau*j/19)+.00031,bias) for j in range(19)])
            p.seam(rings,colour,EYE,GLASS,reverse=s>0)
        p.bead(point(.0031,.0026,.00041),.00103,'f5e5c4',EYE,GLASS,8,4)
        for upper in [False,True]:
            lid=LID if upper else HEAD
            arc=[]
            for j in range(19):
                a=pi*j/18
                y=sin(a)*(.00672 if upper else -.0056)
                arc.append(point(.0108*cos(a),y-.00011*cos(a),.00031))
            p.tube(arc,.00164,'291914',lid,SKIN,7)
            rows=[arc]
            for k in range(1,6):
                t=k*.2
                rows.append([q+v*(.0087 if upper else -.007)*t+out*(.0012*sin(pi*t)-.0077*t)
                    for q in arc])
            p.seam(rows,'624236' if upper else '533321',lid,HAIR,closed=False,reverse=upper==(s>0))


def muzzle(p,surface):
    for s in sides:
        def cheek(x,y):
            q=surface.ray_cast((x,y,.221*s),(0,0,-s))[0]
            return Vector((x,y,q.z+.0005*s))
        lip=curve([(.369,.565),(.382,.555),(.413,.548),(.442,.544),(.461,.546),
                   (.482,.551),(.494,.556),(.503,.564),(.51,.571)],4)
        mouth=[cheek(x,y) for x,y in lip]
        for j in range(1,8):
            z=mouth[len(lip)-1].z*(1-j/7)
            y=.571+.002*j/7
            q=surface.ray_cast((.63,y,z),(-1,0,0))[0]
            mouth.append(Vector((q.x+.0002,y,z)))
        p.tube(mouth,
               [.00022+.00183*sin(pi*i/(len(lip)+1)) for i in range(len(lip))]+[.00068]*7,
               '291711',HEAD,SKIN,7)
        for j in range(24):
            x=.435+.049*p.random.random()
            y=.555+.032*p.random.random()
            p0=cheek(x,y)
            p.bead(p0,p.random.uniform(.0005,.0012),'583628',HEAD,HAIR,6,3)
            if j%3==0:
                p.tube([p0,p0+Vector((-.006,.003,s*.012)),p0+Vector((-.016,.001,s*.028))],
                       [.00034,.00016,.00008],'b39073',HEAD,HAIR,4,2)


def collar(p,surface):
    centre=Vector((.263,.529,0))
    axis=Vector((.709,.705,0)).normalized()
    up=Vector((-axis.y,axis.x,0))
    side=Vector((0,0,1))
    def point(a,x=0,r=.0026):
        d=up*cos(a)+side*sin(a)
        q=surface.ray_cast(centre+axis*x+d*.263,-d)[0]
        return q+d*r
    rows=[[point(tau*j/62,x) for j in range(62)]for x in [-.013,-.009,0,.009,.013]]
    p.seam(rows,'734129',COLLAR,LEATHER)
    for row in (rows[0],rows[-1]):
        p.tube(row+[row[0]],.00198,'482719',COLLAR,LEATHER,6)
    for a in [1.223,1.562]:
        p.tube([point(a,x,.0043)for x in [-.015,0,.015]],.0026,'b68349',COLLAR,BRASS)
    for x in [-.015,.015]:
        p.tube([point(a,x,.0043)for a in [1.223,1.3,1.4,1.5,1.562]],.0023,'be8d51',COLLAR,BRASS)
    for a in [1.79,1.942,2.1,2.255]:
        p.bead(point(a,r=.00361),.0027,'3b241b',COLLAR,LEATHER)


def claws(p):
    for x,z in [(.197,.068),(-.331,.071)]:
        for s in sides:
            for i in (-1.5,-.5,.5,1.5):
                mid=x+.036-.009*abs(i)
                d=s*(z+i*.015)
                p.tube([(mid+.014,.021,d),(mid+.021,.018,d),(mid+.025,.011,d+.001*i)],
                       [.0036,.003,.0004],'564535',CLAW,SKIN,6,2)


if __name__=='__main__':
    source,dest=sys.argv[-2:]
    empty()
    p=Pattern(23478)
    body=add_skin(p,source)
    ears(p)
    tail(p)
    nose(p)
    eyes(p)
    muzzle(p,body)
    collar(p,body)
    claws(p)
    full=p.object('hound',int(os.getenv('RAYS','32')))
    for name,count in [('pointer_far',1747),('pointer_mid',8723),('pointer',31241)]:
        reduce(full,count,name)
    bpy.data.objects.remove(full,do_unlink=True)
    export(dest)
