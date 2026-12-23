"""Lamoureux's lead group on Kongens Nytorv, before the twentieth-century recast.

Blender in background with PORTRAITS set as for the Børsen figures. Pass the
horse.npz from anatomy.py and an output path after --. See the references in
src/kongens for the elevation, photographs and the assumptions made here.
"""
import os
from pathlib import Path
import subprocess
import sys

here=Path(__file__).parent
sys.path[:0]=[str(here.parent),str(here)]
import bpy
import numpy as np
from carriage import build, head, HAIR, FRINGE, LASH
from saddle import saddle
from sewing import Pattern, empty, reduce, export, occlude, sides
from math import sin, cos
from sculpture import prince, envy, guardians


class Lead(Pattern):
    """Use the solid strands of the mane. Omit the translucent flyaway hairs."""
    def mesh(self,points,faces,c,part,kind,*args,**kwargs):
        if kind not in (HAIR,FRINGE,LASH):
            super().mesh(points,faces,c,part,kind,*args,**kwargs)


def pose(p):
    xyz=np.array(p.pos,dtype=float)
    x,y,z=xyz[:,0],xyz[:,2],-xyz[:,1]
    u,v=x.copy(),y.copy()

    def ease(a,b,q):
        t=np.clip((q-a)/(b-a),0,1)
        return t*t*(3.-2.*t)

    # Working horse to Baroque charger. The crest rises steeply, then
    # falls to a tucked chin. Keep the bridle and the bit on the skull.
    lift=ease(.16,.91,x)*ease(.76,1.836,y)
    u+=lift*(.148-.411*ease(1.48,1.924,y))
    v+=lift*(.331+.039*ease(.764,.215,x))
    def pivot(cx,cy,a,b,t,k):
        u[:]+=k*(a+(x-cx)*cos(t)-(y-cy)*sin(t)-u)
        v[:]+=k*(b+(x-cx)*sin(t)+(y-cy)*cos(t)-v)
    pivot(1.029,1.688,.812,2.035,-.388,ease(.641,1.006,x)*ease(.906,1.158,y))
    # Lift the far foreleg and the near hind leg in diagonal pairs.
    # Preserve the volume of each joint by bending the distal segment
    # about the new position of the knee or hock.
    fore=ease(.19,.331,x)*ease(-.02,.105,z)
    pivot(.471,.524,.941,.707,1.099,fore*ease(1.089,.688,y))
    pivot(.471,.524,.941,.707,.054,fore*ease(.602,.468,y))
    pivot(.46,.228,.909,.412,-1.163,fore*ease(.257,.158,y))
    rear=ease(-.276,-.456,x)*(1-ease(-.931,-.98,x))
    far=rear*ease(.021,.119,z)
    near=rear*ease(.021,-.11,z)
    pivot(-.747,.049,-1.061,.049,-.003,far*ease(1.12,-.17,y))
    pivot(-.767,.555,-.653,.592,.889,near*ease(1.067,.548,y))
    pivot(-.763,.208,-.381,.364,.721,near*ease(.29,.175,y))
    # A slight bow to the chest and a thicker root to the neck.
    w=z*(1+.166*ease(.11,.74,x)*ease(1.15,1.503,y)*(1-ease(.68,1.047,x)))
    xyz[:,0],xyz[:,2],xyz[:,1]=u,v,-w
    p.pos=xyz.tolist()


def mount(p,src):
    skin=build(p,src,False)
    saddle(p,skin,False)
    # The curled mouthpiece rests at the bit. Deform its eye with the
    # horse and return the resulting endpoints to the rider's hands.
    rings=[]
    for s in sides:
        q=head(.463,-.049,.111*s)
        rings.append(len(p.pos))
        p.bead(q,.026,'aaaaaa',0,0)
    pose(p)
    bit=[(p.pos[i][0],p.pos[i][2],-p.pos[i][1]) for i in rings]
    prince(p,bit)


def cast(p,name,limit):
    source=p.object('Sculpt')
    data=source.data
    for layer in list(data.uv_layers):
        data.uv_layers.remove(layer)
    data.color_attributes.remove(data.color_attributes.active_color)
    item=reduce(source,limit,name)
    bpy.data.objects.remove(source,do_unlink=True)
    data=item.data
    data.polygons.foreach_set('use_smooth',np.ones(len(data.polygons),dtype=bool))
    data.update()
    rays=int(os.getenv('RAYS','30'))
    shadow=occlude(data,rays) if rays else np.ones(len(data.vertices))
    rgba=data.color_attributes.new(name='Cavities',type='BYTE_COLOR',domain='POINT')
    data.color_attributes.active_color=rgba
    shade=np.column_stack([shadow**1.8]*3+[np.ones(len(shadow))]).astype('f')
    rgba.data.foreach_set('color',shade.ravel())
    print(name,len(data.polygons),'triangles',flush=True)
    return item


if __name__=='__main__':
    empty()
    src,dest=sys.argv[-2:]
    p=Lead(1688)
    mount(p,src)
    horse=cast(p,'Hesten',48500)
    horse.scale=(1.491,)*3
    p=Pattern(1691)
    envy(p)
    fallen=cast(p,'Misundelse',6200)
    fallen.scale=horse.scale
    p=Pattern(1840)
    guardians(p)
    cast(p,'Dyderne',49600)
    export(dest)
    out=here.parents[2]/'assets'/'kongens'/'hesten.glb'
    subprocess.run(['gltfpack','-i',dest,'-o',str(out),'-kn','-kv','-cc'],check=True)
