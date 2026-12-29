"""Combine the symmetric sculpt with hand details and tack for the walk."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).parent))
from carriage import *
from harness import fit


def contact(p,tack):
    """Keep local contact darkening separate from the bare animal. The
    shader uses this channel only when the matching harness is attached."""
    leather=BVHTree.FromPolygons(tack.pos,tack.faces)
    for i,(_,v) in enumerate(p.roles):
        if int((1.-v)*128)!=COAT:continue
        distance=leather.find_nearest(p.pos[i],.074)[3]
        if distance is not None:
            p.rgba[i]=(*p.rgba[i][:3],1.-.49*step(.074,.006,distance))


def levels(p,name,limit,mid,far,rays,omit_mid=(),omit_far=()):
    source=p.object(name,rays)
    source.data.calc_loop_triangles()
    print(name,len(source.data.loop_triangles),'before simplification',flush=True)
    for count,suffix,skip in [(far,'_far',omit_far),(mid,'_mid',omit_mid),(limit,'_close',())]:
        # Cull fine disconnected strands and thread before simplifying.
        # Otherwise a few ribbon tips survive as long floating triangles.
        omit=[i for i,(_,v) in enumerate(p.roles) if int((1.-v)*128) in skip] if skip else []
        low=reduce(source,count,name+suffix,omit)
    bpy.data.objects.remove(source,do_unlink=True)
    low.name=low.data.name=name


if __name__=='__main__':
    empty()
    p=Pattern(42)
    skin=build(p,Path(sys.argv[-2]),False)
    t=Pattern(743)
    fit(t,skin)
    contact(p,t)
    rays=int(os.getenv('RAYS','24'))
    levels(p,'roan',82600,16400,2984,rays,(HAIR,BRISTLE),(HAIR,BRISTLE,FRINGE,LASH))
    levels(t,'harness',23800,6030,1100,rays,(HEMP,),(HEMP,))
    export(sys.argv[-1])
