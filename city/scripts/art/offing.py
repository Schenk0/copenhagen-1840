"""Waterline hulls and spars for the far side of the harbour.
Trace the same offsets as the workshop boats. At this distance the mast,
boom, yards, furled sail and outer stays carry the outline of each rig.
"""
import math
import sys
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from sewing import Pattern, sides, export, empty
from boats import Lines, BAND, STRAKE, DECK, CORD, SAIL, PAINT
from cargo import Coaster, cutter, brig, yards, stow
from baltic import tall


def hull(p, name):
    boat = Lines() if name == 'jolle' else Coaster()
    steps = [-1, -.79, -.52, -.24, .12, .48, .77, .92, 1]
    # Keep the rise of the topsides towards the transom and stem.
    for side in sides:
        for a,b,hue,kind in [(.14,.79,'482e24',STRAKE),(.79,.927,'624631',STRAKE),
                             (.927,1.02,'caac7a',BAND)]:
            p.seam([[boat.pt(t,v,side) for v in (a,b)] for t in steps],
                   hue,0,kind,closed=False,reverse=side>0)
    for t in sides:
        p.seam([[boat.pt(t,v,s) for s in sides] for v in (.14,.79,1.02)],
               '4b3624',0,DECK,closed=False,reverse=t>0)
    p.seam([[boat.pt(t,.931,s) for s in sides] for t in steps],
           '846649' if name != 'jolle' else '563824',0,DECK,closed=False)
    if name == 'jolle':
        return
    # Short companion and covered hatch. The lighter has a long stack
    # down the middle instead of the coasters' separate houses.
    loads = [(-3.6,3.8,1.276,1.624)] if name == 'pram' else [
        (-4.2,-2.8,.81,1.34),(-1.51,.69,1.06,1.58)]
    for a,b,w,h in loads:
        p.seam([[(u,.833,-w),(u,.833,w),(u,h,w),(u,h,-w)] for u in (a,b)],
               '796045',0,DECK,cap=True,reverse=True)


class Loft(Pattern):
    """Record each spar with its own station count before reducing it."""
    def __init__(self):
        super().__init__(1840)
        self.pieces=[]

    def seam(self,rows,c,part,kind,cap=False,closed=True,reverse=False,uv=None,shades=None):
        self.pieces.append((len(self.pos),len(rows),len(rows[0]),c,kind,closed,reverse))
        super().seam(rows,c,part,kind,cap,closed,reverse,uv,shades)

    def rig(self,p):
        for start,m,n,dye,kind,closed,reverse in self.pieces:
            # Work from the finished positions. The stowed rigs have had
            # their bowsprits shortened after all the gear was laid out.
            pts=self.pos[start:start+m*n]
            x,y,z=zip(*pts)
            length=max(max(a)-min(a) for a in (x,y,z))
            if length < (.061 if kind==PAINT else 4.5 if kind==CORD else .68):
                continue
            rings=min(m,5 if kind==SAIL else 3 if kind==CORD else 4)
            count=min(n,3 if kind==CORD else 4)
            rows=[]
            for j in range(rings):
                first=round((m-1)*j/(rings-1))*n
                row=[]
                for i in range(count):
                    k=n*i//count if closed else round(i*(n-1)/(count-1))
                    a,b,h=pts[first+k]
                    row.append((a,h,-b))
                rows.append(row)
            p.seam(rows,dye,0,kind,closed=closed,reverse=reverse)


if __name__ == '__main__':
    empty()
    for name in ['jolle','pram','jagt','trader']:
        form=Pattern(1840)
        hull(form,name)
        form.object(name,6)
    for name,draw in {
        'brig':brig,'gaff':cutter,'stowed':stow,'galeas':lambda p:stow(p,True),
        'squares':lambda p:yards(p,1.679,9.797,False),
        'poles':lambda p:tall(p,2),'tallship':lambda p:tall(p,3)
    }.items():
        loft=Loft()
        draw(loft)
        form=Pattern(1840)
        loft.rig(form)
        assert all(math.isfinite(x) for v in form.pos for x in v)
        form.object(name,4)
        print(name,len(form.faces)*2,'triangles')
    export(sys.argv[-1])
