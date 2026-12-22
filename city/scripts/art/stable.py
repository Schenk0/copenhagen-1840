"""Combine the symmetric sculpt with hand details and tack for the walk."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).parent))
from carriage import *
from harness import fit


def levels(p,name,limit,mid,far,rays):
    source=p.object(name,rays)
    source.data.calc_loop_triangles()
    print(name,len(source.data.loop_triangles),'before simplification',flush=True)
    for count,suffix in [(far,'_far'),(mid,'_mid'),(limit,'_close')]:
        low=reduce(source,count,name+suffix)
    bpy.data.objects.remove(source,do_unlink=True)
    low.name=low.data.name=name


if __name__=='__main__':
    empty()
    p=Pattern(42)
    skin=build(p,Path(sys.argv[-2]),False)
    t=Pattern(743)
    fit(t,skin)
    rays=int(os.getenv('RAYS','24'))
    levels(p,'roan',71500,16400,2984,rays)
    levels(t,'harness',17400,5580,1020,rays)
    export(sys.argv[-1])
