"""Nybørs 70. Local X runs along the wall, Y is up, -Z faces the street.

From city/ with a fresh temporary directory as $tmp:
blender -b -t 2 -P scripts/art/strand70.py -- "$tmp/strand70.glb"
gltfpack -i "$tmp/strand70.glb" -o assets/workshop/strand70.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$tmp/strand70.json" assets/workshop/
"""
import sys
from math import cos, sin, tau
from pathlib import Path

sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from market import BRASS, ENAMEL, GLAZE, PAPER, WICKER, empty, lathe, model, plank, save, sides
from signwork import at, beam, gold, oxblood, scroll, suspension

PAINT=31
blue='34555f'
edge='4e7074'
brass='d59c48'


def door(p,low=False):
    """Two moulded leaves with a fluted meeting stile and a cast ring pull."""
    for s in sides:
        x=.404*s
        plank(p,(x,1.14,.043),(.807,2.28,.101),blue,PAINT,0)
        for h,height in [(.461,.546),(1.618,1.057)]:
            # Frame the panel with an ovolo and a narrow quirk. Cut a
            # second pass on the inner face to raise the field.
            def mould(d,z):
                w,y=.311-d,height*.5-d
                return [(x+u,h+v,z) for u,v in [(-w,-y),(-w,y),(w,y),(w,-y)]]
            cuts=[(0,0),(.043,-.055),(.084,-.021),(.113,-.044)] if low else [
                (0,0),(.014,-.029),(.021,-.046),(.037,-.058),(.051,-.057),
                (.064,-.048),(.067,-.023),(.083,-.018),(.097,-.018),(.125,-.045)]
            rim=[mould(d,z) for d,z in cuts]
            for a,b in zip(rim,rim[1:]):p.seam([a,b],edge,0,PAINT)
            p.mesh(rim[-1],[(0,1,2,3)],blue,0,PAINT)
        # Repeated lozenge and rosette at the lock rail.
        y=.916
        p.seam([[(x+w*i,y+h*j,z) for i,j in [(-1,0),(0,1),(1,0),(0,-1)]]
                for w,h,z in [(.267,.139,0),(.219,.086,-.043)]],edge,0,PAINT,cap=True)
        p.bead((x,y,-.041),(.052,.052,.026),brass,0,BRASS,8 if low else 16,4)
        if low:continue
        plank(p,(x,.074,-.028),(.79,.13,.048),'2b4446',PAINT,.009)
        for j in range(6):
            p.bead((x+.139*(j-2.5),.084,-.053),(.012,.012,.007),brass,0,BRASS,6,3)
        for h in [.269,1.26,2.067]:
            u=.788*s
            lathe(p,[(h-.091,.017),(h-.072,.026),(h+.047,.022),(h+.069,.03),
                     (h+.081,.019)],'605449',BRASS,8,u,-.032)
    plank(p,(0,1.14,-.024),(.087,2.28,.086),edge,PAINT,0 if low else .011)
    if low:return
    for s in sides:plank(p,(s*.025,1.137,-.069),(.011,2.18,.009),'688684',PAINT,.002)
    u=-.104
    p.tube([(u,1.223,z) for z in [0,-.026,-.036,-.052,-.084,-.098]],
           [.081,.074,.047,.028,.049,.021],brass,0,BRASS,18)
    p.tube([(u+.061*sin(tau*i/24),1.148+.082*cos(tau*i/24),-.096+.023*cos(tau*i/24))
            for i in range(25)],.012,gold,0,BRASS,8,cap=False)
    p.bead((u,.923,-.014),(.044,.075,.016),brass,0,BRASS,14,5)
    p.bead((u,.936,-.028),(.012,.019,.005),'2c201a',0,PAINT,7,3)


def cone(p,low,x,y,z,k,carved):
    """A blue paper twist turned back at an angle to show the sugar."""
    n=8 if low else 20
    lathe(p,[(y+h*k,r*k) for h,r in [(0,.143),(.492,.064),(.563,.039),(.587,.016)]],
          'fff1d2',ENAMEL if carved else PAPER,n,x,z)
    rows=[]
    for h in [0,.16,.284]:
        row=[]
        for i in range(n):
            t=tau*i/n
            v=h if h<.2 else h+.048*sin(t+.38)+.086*cos(2*t+.45)
            r=k*(.152-.161*v+.004*cos(6*t))
            row.append((x+r*sin(t),y+k*v,z+r*cos(t)))
        rows.append(row)
    p.seam(rows,'37649d' if carved else '476e93',0,ENAMEL if carved else PAPER)
    if low:return
    mat=BRASS if carved else WICKER
    for h in [.057,.106]:
        lathe(p,[(y+k*v,k*(.158-.161*v)) for v in (h,h+(.024 if carved else .009))],
              gold if carved else 'c4a172',mat,n,x,z)
    if carved:p.tube(rows[-1]+[rows[-1][0]],.009,gold,0,BRASS,5,cap=False)


def sign(p,low=False):
    beam(p,low,'square')
    # A red and gilt shelf cradled by two opposing scrolls.
    for n in [.234,1.109]:
        suspension(p,n,-.737,low)
    for h,w,d in [(-.769,.324,.933),(-.807,.271,.893),(-.845,.315,.949)]:
        plank(p,at(.671,h),(w,.041,d),oxblood if h==-.807 else gold,
              PAINT if h==-.807 else BRASS,0 if low else .008)
    for s in sides:
        cone(p,low,0,-.749,-.671-.313*s,.777,True)
        scroll(p,[(.671+s*n,h) for n,h in [(0,-.974),(.193,-.928),(.302,-.861),
                  (.359,-.914),(.311,-.956),(.302,-.915)]],.018,brass,BRASS,1 if low else 3)
    cone(p,low,0,-.749,-.671,1.114,True)
    p.bead(at(.671,-.978),(.069,.096,.069),gold,0,BRASS,7 if low else 13,5)


def wares(p,low=False):
    for i,k in enumerate([.843,1,.629]):
        cone(p,low,-.564+i*.289,0,.026*(-1)**i,k,False)
    for i,c in enumerate(['c4d2c8','964f30','d5d3c4']):
        x=.263+i*.193
        h=[.228,.302,.249][i]
        lathe(p,[(0,.069),(.02,.076),(h-.063,.086),(h-.049,.085),(h-.028,.062),(h,.066)],
              c,GLAZE,8 if low else 18,x)
        lathe(p,[(h,.074),(h+.017,.078),(h+.03,.043),(h+.039,.017),(h+.056,.018)],
              '936744',PAINT,8 if low else 16,x)
        if not low:
            for v in [.038,h-.08]:
                lathe(p,[(v,.087),(v+.009,.087)],'254666',ENAMEL,18,x)


if __name__=='__main__':
    empty()
    for name,near,far,sculpt in [
        ('nyborsDoor',3680,566,door),
        ('mahlerSign',5740,1032,sign),
        ('mahlerShelf',3680,822,wares),
    ]:
        model(name,near,far,centre=False,ground=False,proxy=True)(sculpt)
    save(sys.argv[-1])
