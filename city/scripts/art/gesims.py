"""Roof joinery, swept cornices and claywork at Ulfeldts Plads and Løvstræde.

From city/ with a fresh temporary directory as $tmp:
blender -b -t 2 -P scripts/art/gesims.py -- "$tmp/gesims.glb"
gltfpack -i "$tmp/gesims.glb" -o assets/workshop/gesims.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$tmp/gesims.json" assets/workshop/
"""
import sys
from functools import partial
from math import cos, sin, pi
from pathlib import Path

sys.path.insert(0,str(Path(__file__).parent))
from market import IRON, OAK, empty, lathe, model, plank, save, sides

LIME,PAINT=23,31
cream='f8eaca'
chalk='ffefcf'
umber='715642'
drip='544840'
lead='646462'


def sweep(p,path,section,kind=LIME):
    """Sweep a stepped section through each mitre. Keep the arrises sharp."""
    def row(y,n):
        return [(u,h+y,-n) for u,h in path]
    a=row(*section[0])
    for y,n,c in section[1:]:
        b=row(y,n)
        p.seam([a,b],c,0,kind,closed=False,reverse=True)
        a=b
    for end in (0,-1):
        cap=[row(y,n)[end] for y,n,*_ in section[:-1]]
        p.mesh(cap,[list(range(len(cap)))],section[2][2],0,kind,reverse=end==0)


def rake(p,low=False,through=False):
    # A shallow cyma below a broad dark soffit. The house scales the
    # pitch about the spring line, keeping the windows clear below.
    path=[(-3.2,0),(0,2.95),(3.2,0)]
    profile=[(-.411,-.018),(-.384,.088,umber),(-.234,.161,cream),(-.19,.41,drip),
             (-.048,.41,chalk),(.028,.484,'b99369'),(.067,.397,cream),(.021,-.025,'b88d61')]
    if not low:
        profile[2:3]=[(-.343,.092,cream),(-.325,.12,'b49168'),(-.29,.135,cream),
                      (-.258,.139,'e7cda5'),(-.246,.188,umber),(-.202,.19,chalk)]
        profile[9:10]=[(-.092,.41,chalk),(-.077,.39,'a77f59'),(-.05,.402,cream),
                        (-.035,.446,cream),(-.012,.473,'ebd0a6')]
    sweep(p,path,profile+[(*profile[0],umber)])
    if through:
        # A continuous tie at the spring of the pediment. On the other
        # fronts the moulding only returns a short distance at each end.
        tie=[(-.204,-.03),(-.187,.152,'aa8d6a'),(-.137,.172,cream),
             (-.094,.484,'73523d'),(.006,.51,chalk),(.044,.499,cream),
             (.074,-.028,'ad8e69'),(-.204,-.03,umber)]
        if not low:
            tie[3:4]=[(-.101,.365,umber),(-.079,.382,cream),
                      (-.067,.454,'eed9ad'),(-.042,.483,'c59b72')]
        sweep(p,[(-3.334,0),(3.334,0)],tie)
        return
    for s in sides:
        x=3.085*s
        sweep(p,[(x-.38,0),(x+.38,0)],[(-.453,-.022),(-.401,.144,umber),
              (-.244,.236,cream),(-.209,.405,umber),(-.087,.438,chalk),
              (-.017,.497,cream),(.035,.49,'dfbf94'),(.066,-.022,'bea587'),(-.453,-.022,umber)])
        if not low:
            plank(p,(s*3.018,-.448,-.063),(.383,.195,.214),'ecd4ad',LIME,.018)
            plank(p,(s*3.018,-.526,-.088),(.443,.071,.256),chalk,LIME,.007)


def hood(p,low=False,arched=False):
    # The arch is a shallow segment continuous with the lead strips in
    # attics.ts. The smaller pointed hood has its own dark tympanum.
    if arched:
        path=[(.87*t,.194*(1-t*t)) for t in (i/4 for i in range(-4,5))]
    else:
        path=[(-.768,-.054),(0,.369),(.768,-.054)]
        p.mesh([(x,y,-.041) for x,y in path],[(0,1,2)],'5a5244',0,PAINT)
    section=[(-.169,-.023),(-.132,.128,'67523c'),(-.096,.269,cream),
             (-.012,.311,'efdeb9'),(.018,.342,lead),(.037,.009,'575957')]
    if not low:
        section[2:3]=[(-.125,.21,'dfcaa9'),(-.107,.239,cream),(-.103,.274,'a08363'),
                      (-.072,.281,cream),(-.059,.305,chalk)]
    sweep(p,path,section+[(*section[0],'423626')],PAINT)
    for s in sides:
        u=s*(.682 if arched else .625)
        plank(p,(u,-.191,-.091),(.178,.151,.277),'dec59b',PAINT,0 if low else .011)
        if not low:
            plank(p,(u,-.271,-.078),(.133,.088,.205),'7e6141',PAINT,.009)
            plank(p,(u,-.146,-.137),(.233,.06,.332),cream,PAINT,.006)
    if not arched:
        plank(p,(0,-.074,-.07),(1.44,.093,.173),'e5d4ac',PAINT,0 if low else .009)


def crest(p,low=False):
    # Five hollow half-rounds. The wide end rolls back over the last
    # narrow end, leaving a shadow under the joint and an open nose.
    count=4 if low else 8
    for i,c in enumerate(['ba603b','cb7248','bc6945','aa5536','c6663e']):
        def rim(x,r):
            return [(.4*i+x,.019+r*cos(a),r*sin(a))
                    for a in ((j/count-.5)*3.76 for j in range(count+1))]
        rows=[rim(0,.176),rim(.412,.145)] if low else [
            rim(.012,.139),rim(0,.176),rim(.041,.183),rim(.063,.171),rim(.412,.145)]
        p.seam(rows,c,0,LIME,closed=False)
        if not i:
            p.seam([rim(.014,.138),rim(.27,.105)],'623d2b',0,LIME,closed=False,reverse=True)


def stack(p,low=False,pots=False):
    # A projecting brick neck with stepped limewash, a sloping weather
    # and a dark lip. Smoke leaves the old centre line at the same height.
    def ring(y,a,b):
        return [(a*x,y,b*z) for x,z in [(1,1),(1,-1),(-1,-1),(-1,1)]]
    section=[(-.229,.499,.35),(-.186,.556,.393,'8a6245'),
             (-.105,.556,.393,'e6c19a'),(-.052,.604,.438,'583f30'),
             (.089,.604,.438,'a38160'),(.131,.559,.395,'dbbb8d'),
             (.137,.431,.297,'886049'),(.108,.406,.272,'4e382b')]
    if not low:
        section[3:4]=[(-.089,.539,.381,'ac7853'),(-.047,.564,.394,'644837'),
                      (-.038,.61,.445,'654b3a'),(-.021,.61,.445,'c49974')]
    prev=ring(*section[0])
    for y,a,b,c in section[1:]:
        row=ring(y,a,b)
        for j in range(4):
            k=(j+1)%4
            p.mesh([prev[j],prev[k],row[k],row[j]],[(0,1,2,3)],c,0,LIME)
        prev=row
    p.mesh(prev,[(0,1,2,3)],'37291f',0,LIME)
    if pots:
        profile=[(.099,.139),(.305,.103),(.35,.149),(.417,.142),(.417,.082),(.27,.078)]
        if not low:profile[1:2]=[(.16,.145),(.191,.126),(.307,.106),(.331,.139)]
        for s in sides:
            lathe(p,profile,'a95b3a',LIME,7 if low else 12,.225*s)
            lathe(p,[(.319,.08),(.377,.08)],'382a23',LIME,7 if low else 12,.225*s)
    else:
        plank(p,(0,.125,0),(.091,.059,.572),'74503f',LIME,0)


def hoist(p,low=False):
    # Oak gibbet with a cheek block over the half-round vent at No. 112.
    plank(p,(0,-.006,-.507),(.188,.191,1.138),'744d31',OAK,0 if low else .012)
    plank(p,(0,-.291,-.332),(.136,.129,.842),'61391f',OAK,0 if low else .01,pitch=.572)
    for s in sides:
        plank(p,(s*.075,-.12,-.935),(.042,.427,.167),drip,IRON,0)
    p.tube([(-.116,-.224,-.935),(.116,-.224,-.935)],.098,'976b43',0,OAK,8 if low else 14)
    p.tube([(0,-.21,-1.035),(0,-1.697,-.998)],.022,'664429',0,OAK,5 if low else 7)
    p.tube([(0,-1.665,-.999),(0,-1.827,-.999),(.084,-1.91,-.999),
            (.151,-1.85,-.999),(.137,-1.807,-.999)],.028,drip,0,IRON,5,1 if low else 3)
    if low:return
    for z in [-.116,-.735,-1.032]:
        plank(p,(0,-.006,z),(.211,.215,.062),'46372b',IRON,.006)
    for s in sides:
        p.tube([(0,-.227,-.935),(s*.14,-.227,-.935)],.031,drip,0,IRON,7)
        for i in [1,2]:
            u=.177*i*s
            plank(p,(u,.114,.0),(.038,.384-.042*i,.141),'785739',OAK,.003)


if __name__=='__main__':
    empty()
    for name,near,far,sculpt in [
        ('pladsRake',580,150,rake),
        ('gableTie',179,96,partial(rake,through=True)),
        ('kvistHead',458,92,hood),
        ('kvistArch',600,143,partial(hood,arched=True)),
        ('tiledCrest',348,64,crest),
        ('stackHead',154,84,stack),
        ('stackPots',652,272,partial(stack,pots=True)),
        ('loftWinch',1232,231,hoist),
    ]:
        model(name,near,far,centre=False,ground=False,proxy=True)(sculpt)
    save(sys.argv[-1])
