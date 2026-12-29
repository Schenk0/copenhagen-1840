"""Højbro, from the height of the decking, the free end of the chain
or the waterline. Shop axes are along the bridge, up and in from the edge.

In city/ with a fresh temporary directory as $tmp:
blender -b -t 2 -P scripts/art/hoejbro.py -- "$tmp/hoejbro.glb"
gltfpack -i "$tmp/hoejbro.glb" -o assets/workshop/hoejbro.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$tmp/hoejbro.json" assets/workshop/
"""
import sys
from math import cos, sin, tau, pi
from pathlib import Path

sys.path.insert(0,str(Path(__file__).parent))
from market import IRON, OAK, empty, lathe, model, plank, save, sides

STONE=32
limestone='dbc8a7'
light='e6d3ae'
sand='b59a74'
iron='393637'
polish='63594e'
wear='947855'


def axle(p,x,y,profile,c,n=10,cap=True):
    """Turn a hub, sheave or open wheel around the transverse axle."""
    p.seam([[(x+r*sin(tau*i/n),y+r*cos(tau*i/n),z) for i in range(n)]
            for z,r in profile],c,0,IRON,cap=cap,reverse=True)


def ashlar(p,profile,x=0,z=0,depth=None,edge=.028):
    # Keep every change of plane crisp, even in the lighter model.
    prev=None
    for y,a,c in profile:
        b=depth if depth else a
        d=min(a*.25,b*.31,edge)
        row=[(x+u,y,z+v) for u,v in [(a-d,b),(a,b-d),(a,d-b),(a-d,-b),
              (d-a,-b),(-a,d-b),(-a,b-d),(d-a,b)]]
        if not edge:row=row[::2]
        if prev is None:p.mesh(row,[list(range(len(row)-1,-1,-1))],c,0,STONE)
        else:
            for j in range(len(row)):
                k=(j+1)%len(row)
                p.mesh([prev[j],prev[k],row[k],row[j]],[(0,1,2,3)],c,0,STONE)
        prev=row
    p.mesh(row,[list(range(len(row)))],c,0,STONE)


def shaft(p,low):
    # Water runs from the iron bosses. Break the arris in a different
    # place on each edge, leaving the broad dressed faces true.
    levels=[.684,.96,2.1,3.8,4.022] if low else [
        .684,.751,.838,.976,1.121,1.176,1.249,1.753,1.804,1.938,2.46,
        2.67,2.782,2.86,3.208,3.39,3.48,3.652,3.759,3.87,3.971,4.022]
    chips=[1.176,3.208,1.804,2.67]
    for j in range(8):
        rows=[]
        shades=[]
        arris=j%2==0
        cuts=[0,1] if arris or low else [0,.297,.449,.518,.595,.79,1]
        for y in levels:
            a=.294-(y-.684)*(.079/3.338)
            b,c,d,e=[a-.023-.021*max(0,1-abs(y-t)/.119) for t in chips]
            row=[(b,a),(a,b),(a,-c),(c,-a),(-d,-a),(-a,-d),(-a,e),(-e,a)]
            x,z=row[j]
            X,Z=row[(j+1)%8]
            rows.append([(x+t*(X-x),y,z+t*(Z-z)) for t in cuts])
            for t in cuts:
                wash=max(0,1.73-y)*.074+max(0,y-3.63)*.28
                stain=max([0]+[1-(v-y)*2.1 for v in [.883,2.86,3.48,3.882] if y<=v])
                if j in (3,7):wash+=.212*stain*max(0,1-9*abs(t-.517))
                shades.append(1-wash+p.random.uniform(-.041,.033))
        p.seam(rows,'c4ad8c' if arris else limestone,0,STONE,closed=False,shades=shades)


def tower(p,low=False):
    # Four lightly tapered square standards. Plane the arrises and
    # turn back both the foot moulding and the lip of the cap.
    ashlar(p,[(-.61,.376,sand),(-.086,.373,'ac9073'),(-.059,.385,sand),
              (.129,.385,'b09679'),(.182,.339,'dbc6a0'),(.551,.332,'bca686'),
              (.569,.346,'b3936a'),(.599,.346,'dac19a'),(.612,.292,'eed5a9'),
              (.651,.286,'b69a73'),(.684,.294,light)],edge=.023)
    shaft(p,low)
    ashlar(p,[(4.022,.215,sand),(4.081,.255,'aa855e'),(4.112,.255,'f5ddbb'),
              (4.128,.237,'d1b894'),(4.152,.259,'dac29e'),(4.174,.268,light),
              (4.221,.341,'856445'),(4.334,.341,'d6bc91'),(4.416,.202,light),
              (4.432,.202,'bba383')],edge=.023)
    # The projecting sheave works outside the handrail.
    h=3.882
    axle(p,0,h,[(-.39,.071),(.269,.071)],iron,8)
    axle(p,0,h,[(-.354,.163),(-.318,.142),(-.282,.163)],polish,10 if low else 20)
    if low:
        for y,r in [(.883,.295),(2.86,.249),(3.48,.239)]:
            axle(p,0,y,[(r-.032,.065),(r+.04,.063)],polish,6)
        return
    for z in [-.366,-.267]:
        plank(p,(0,h-.136,z),(.124,.481,.024),iron,IRON,.005)
        for t in [-.319,-.233]:axle(p,0,h+t,[(z-.022,.033),(z+.022,.033)],wear,6)
    axle(p,0,h,[(-.403,.044),(-.366,.05)],wear,7)
    for y,r in [(.883,.295),(2.86,.249),(3.48,.239),(h,.273)]:
        for s in sides:
            axle(p,0,y,[(s*r-.028,.069),(s*r+.028,.069)],polish,10)
            axle(p,0,y,[(s*r-.049,.037),(s*r+.049,.037)],'51473d',6)


def winch(p,low=False):
    # Paired cheek frames, outboard drum and a single handwheel.
    # The crank faces the road. Its wooden grip clears both iron legs.
    h=.535
    for z in [-.133,.128]:
        plank(p,(0,.037,z),(.768,.074,.117),polish,IRON,0 if low else .007)
        for s in sides:
            plank(p,(s*.169,.296,z),(.095,.555,.077),iron,IRON,0 if low else .007,roll=s*.429)
            if not low:
                axle(p,s*.28,.106,[(z-.058,.034),(z+.058,.034)],wear,6)
                lathe(p,[(.071,.031),(.106,.031)],polish,IRON,6,s*.341,z)
        plank(p,(0,h-.088,z),(.338,.088,.096),polish,IRON,0 if low else .007)
        axle(p,0,h,[(z-.068,.101),(z+.068,.101)],iron,9 if low else 16)
    axle(p,0,h,[(-.398,.056),(.382,.056)],polish,10)
    axle(p,0,h,[(-.393,.148),(-.372,.15),(-.362,.101),(-.25,.101),(-.239,.148),(-.215,.147)],iron,12 if low else 20)
    if not low:
        # Chain wound onto the outboard drum, with a notched lock wheel
        # and a short pawl behind the spokes.
        line=[(.121*sin(i*pi/8),h+.121*cos(i*pi/8),-.363+.105*i/52) for i in range(53)]
        p.tube(line,.018,polish,0,IRON,6)
        axle(p,0,h,[(-.05,.184),(.016,.184)],'534335',20)
        for i in range(16):
            a=i*tau/16
            plank(p,(.187*sin(a),h+.187*cos(a),-.02),(.036,.054,.072),polish,IRON,0,roll=-a)
        plank(p,(.218,h+.077,0),(.074,.236,.065),iron,IRON,.004,roll=.241)
        axle(p,.241,h-.024,[(-.071,.036),(.074,.036)],wear,7)
    # The bright, narrow arris is polished by hand.
    profile=[(.24,.376),(.24,.422),(.291,.422),(.291,.376),(.24,.376)]
    if not low:
        profile=[(.237,.381),(.237,.414),(.247,.426),(.288,.426),
                 (.302,.415),(.302,.392),(.284,.376),(.247,.376),(.237,.381)]
    axle(p,0,h,profile,polish,16 if low else 32,False)
    axle(p,0,h,[(.195,.089),(.309,.102),(.348,.084)],iron,10 if low else 18)
    for i in range(8):
        a=i*pi/4+.337
        def at(r,z):return r*sin(a),h+r*cos(a),z
        p.tube([at(.074,.266),at(.236,.266),at(.393,.266)],[.034,.019,.027],
               iron,0,IRON,4 if low else 6)
        if i==3:
            x,y,_=at(.398,0)
            axle(p,x,y,[(.222,.041),(.525,.023)],iron,8)
            p.tube([at(.398,z) for z in [.333,.347,.395,.473,.498]],
                   [.027,.039,.037,.046,.026],'956338',0,OAK,8)
    if not low:
        axle(p,0,h,[(.348,.064),(.379,.061)],wear,7)
        axle(p,0,h,[(.381,.042),(.402,.038)],polish,6)


def standard(p,low=False):
    # Origin is the first horizontal rod. The socket extends through
    # the edge timber. All three bars run through enlarged eyes.
    if low:
        lathe(p,[(-.238,.057),(-.103,.057),(-.084,.032),(.826,.024),(.873,.048),(.909,.019)],iron,IRON,6)
        return
    lathe(p,[(-.231,.067),(-.188,.067),(-.177,.053),(-.128,.05),(-.12,.059),
             (-.094,.055),(-.081,.041),(.736,.025),(.794,.038)],iron,IRON,8)
    for h in [0,.374,.816]:
        lathe(p,[(h-.039,.031),(h-.025,.046),(h+.022,.046),(h+.043,.031)],polish,IRON,8)
    lathe(p,[(.845,.038),(.858,.055),(.876,.053),(.898,.041),(.909,.012)],'4c433b',IRON,8)
    plank(p,(0,-.196,0),(.215,.028,.151),iron,IRON,0)
    for s in sides:lathe(p,[(-.185,.018),(-.163,.016)],wear,IRON,6,s*.081,0)


def chain(p,low=False):
    if low:
        p.tube([(0,0,0),(1,0,0)],.017,'49403a',0,IRON,5,cap=False)
        return
    for i in range(8):
        path=[]
        for j in range(8):
            a=pi*(j//4+j%4/3)
            x=(i+.5)/8+(.036 if j<4 else -.036)+.036*sin(a)
            y=.035*cos(a)
            path.append((x,0,y) if i%2 else (x,y,0))
        p.tube(path+path[:1],.012,polish if i%2 else iron,0,IRON,4,cap=False)


def eye(p,low=False):
    # A fork over the head of the yellow leaf beam holds the lifting ring.
    plank(p,(0,-.208,.024),(.182,.453,.062),iron,IRON,0 if low else .014)
    for s in sides:
        axle(p,0,-.212+s*.136,[(-.038,.036),(.044,.036)],wear,6)
        p.tube([(s*.176,-.42,.022),(s*.058,-.134,.014),(s*.036,.046,-.074)],
               .027,polish,0,IRON,5)
    axle(p,0,.024,[(-.119,.043),(.022,.043)],iron,7)
    n=8 if low else 14
    p.tube([(.062*sin(tau*i/n),.074+.098*cos(tau*i/n),-.092) for i in range(n+1)],
           .022,polish,0,IRON,5,cap=False)


def voussoirs(p,low=False):
    # One ring matches the same 21 facets as the shadowed vault.
    for i in range(21):
        c=['ac9274','b19070','b59c80','a0866a','af9473'][i%5]
        key=i==10
        thickness=.274 if key else .238
        front=-.153 if key else -.094-.012*(i%3)
        def face(z,bevel):
            a=i*pi/21+.0016+bevel/2.25
            b=(i+1)*pi/21-.0016-bevel/2.25
            return [(r*cos(t),r*sin(t),z) for t,r in
                [(a,2.25+bevel),(b,2.25+bevel),(b,2.25+thickness-bevel),(a,2.25+thickness-bevel)]]
        back=face(.018,0)
        edge=face(front+.018,0)
        head=face(front,.018)
        p.seam([back,edge],sand,0,STONE)
        if not low:p.seam([edge,head],'cdb48f',0,STONE)
        p.mesh(edge if low else head,[(0,1,2,3)],light if key else c,0,STONE)


def pier(p,low=False):
    # A course darkened by water, five offset lifts and the capping stone.
    base=-.21
    for i,top in enumerate([.177,.504,.839,1.167,1.485,1.769]):
        half=1.51-.019*i
        edges=[-half,-.85,.083,.891,half] if i%2 else [-half,-.464,.587,half]
        for j,(a,b) in enumerate(zip(edges,edges[1:])):
            stone=['936f56','a38668','b28c6d','a58669'][(j*3+i)%4] if i else '615e4c'
            r=(b-a)/2-.006
            depth=.352-.008*i+.006*(j%3)
            if low:
                ashlar(p,[(base,r,sand),(top-.009,r,stone)],(a+b)*.5,depth=depth,edge=0)
            else:
                ashlar(p,[(base,r-.021,sand),(base+.018,r,'9d7958'),(top-.024,r,stone),
                       (top-.007,r-.018,'d4b68f' if i else '75634c')],(a+b)*.5,depth=depth)
        base=top
    ashlar(p,[(1.761,1.425,sand),(1.829,1.535,'9c805e'),(1.966,1.535,'bca187'),
           (2.008,1.487,light)],depth=.405,edge=.045)


if __name__=='__main__':
    empty()
    for name,near,far,sculpt in [
        ('hoejTower',2500,680,tower),
        ('hoejWindlass',3890,922,winch),
        ('hoejPost',338,78,standard),
        ('hoejChain',540,18,chain),
        ('hoejEye',450,174,eye),
        ('hoejArch',421,211,voussoirs),
        ('hoejPier',1450,366,pier),
    ]:
        model(name,near,far,centre=False,ground=False,proxy=True)(sculpt)
    save(sys.argv[-1])
