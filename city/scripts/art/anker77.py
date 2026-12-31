"""Fleet bower anchors and teaching frigate, Copenhagen 1840. Dimensions in metres.

Bake with Blender in the same colour / material space as the yard fittings.
blender -b --factory-startup --threads 2 -P scripts/art/anker77.py -- /tmp/anker.glb
gltfpack -i /tmp/anker.glb -o assets/anker77/anker.glb -kn -kv -vpf -vtf -vn 12 -cc
"""
import sys
from pathlib import Path
from math import sin, cos, tau, pi

sys.dont_write_bytecode = True
sys.path.insert(0,str(Path(__file__).parent))
from market import Pattern, IRON, OAK, WICKER, LINEN, plank, empty, export


def shoe(w,d):
    # The smith dresses the corners but leaves the flats of the bar.
    b = min(w,d)*.33
    return [(w,d-b),(w,-d+b),(w-b,-d),(-w+b,-d),(-w,-d+b),
            (-w,d-b),(-w+b,d),(w-b,d)]


def forge(p):
    p.seam([[(x,y,z) for x,z in shoe(w,d)] for y,w,d in [
        (.039,.14,.12),(.121,.173,.144),(.233,.175,.149),(.39,.146,.119),
        (.702,.12,.099),(2.93,.085,.081),(3.45,.107,.099),
        (3.53,.125,.116),(3.88,.124,.12),(3.93,.137,.129),
        (4.031,.137,.128),(4.089,.091,.109),(4.114,.061,.084)]],
        '4d463f',0,IRON,cap=True)
    for s in (-1,1):
        # The arms sweep up from the crown. Each flattened palm is forged
        # on the inner face of its bill, cupped slightly towards the shank.
        p.seam([[(s*(x-w*sin(a)),y+w*cos(a),z) for w,z in shoe(r,d)]
                for x,y,a,r,d in [(0,.179,0,.151,.142),(.193,.186,.05,.149,.143),
                (.482,.243,.29,.135,.126),(.816,.389,.519,.119,.105),
                (1.102,.633,.876,.111,.094),(1.281,.951,1.16,.101,.078),
                (1.455,1.327,1.201,.082,.064),(1.596,1.667,1.25,.017,.007)]],
                '51473d',0,IRON,cap=True,reverse=s>0)
        p.seam([[(s*(x-u-.065*abs(t)),y+.05*abs(t),t*d)
                 for u,t in [(.033,.96),(.009,1),(-.019,.977),(-.03,0),
                             (-.019,-.977),(.009,-1),(.033,-.96),(.049,0)]]
                for x,y,d in [(1.029,.678,.047),(1.147,.834,.221),
                              (1.236,1.005,.452),(1.317,1.205,.327),
                              (1.461,1.475,.139),(1.577,1.687,.009)]],
                '66594b',0,IRON,cap=True,reverse=s<0)
    # Ring through the eye. Serve the part in contact with the cable.
    def ring(a,r=.307):
        return r*sin(a),4.278+r*cos(a),0
    p.tube([ring(tau*j/32) for j in range(33)],.051,'453e36',0,IRON,8,cap=False)
    p.tube([ring(pi*j/20) for j in range(-13,14)],.064,'8e7357',0,WICKER,8)
    for j in (-13,-12,-11,11,12,13):
        t=pi*j/20
        p.tube([ring(t-.049),ring(t+.047)],.072,'47392b',0,WICKER,8)


def stock(p):
    # Two cheeks through-bolted around the shank and bound with iron.
    def section(x,h,w,extra=0):
        return [(a+extra,3.713+b,x) for a,b in shoe(w,h)]
    for s in (-1,1):
        for side in (-1,1):
            p.seam([section(s*x,h,w,side*(w+.003)) for x,h,w in [
                (0,.187,.091),(.419,.186,.091),(1.884,.123,.064),
                (2.062,.109,.058),(2.096,.092,.049)]],
                '876142' if side>0 else '99714d',0,OAK,cap=True,reverse=s>0)
        for x,h,w in [(.282,.202,.193),(.694,.188,.181),(1.814,.141,.144)]:
            p.seam([section(s*x+z,h,w) for z in [-.052,.052]],'3e372e',0,IRON,
                   reverse=True)
        for x,w in [(.464,.194),(1.681,.149)]:
            p.tube([(-w,3.713,s*x),(w,3.713,s*x)],.032,'433731',0,IRON,8)


def frigate(p):
    """Teaching model. Keep the standing rig exposed on the near side."""
    blue='252b32'
    gold='d9a353'
    buff='e1c28a'
    oak='a07140'
    brown='624526'
    hemp='6e4d32'
    def line(a,b,r=.006,c=hemp,k=WICKER):
        p.tube([a,b],r,c,0,k,5)
    plank(p,(0,.022,0),(2.681,.044,.573),brown)
    for s in (-1,1):
        plank(p,(s*.763,.089,0),(.11,.166,.251),oak)
        plank(p,(s*.763,.149,0),(.183,.057,.331),gold)
    # Frames, wale, painted gun strake and dark upper rail.
    frames=[(-1.217,.124,.086),(-1.147,.174,.047),(-.831,.216,.024),
        (-.269,.259,0),(.354,.247,.006),(.814,.207,.033),
        (1.147,.109,.066),(1.282,.015,.118)]
    def station(x,z,camber,h,k):
        return x*(.854+.31*h),h+camber,z*k
    for s in (-1,1):
        profile=[(.138,.034,'976039'),(.207,.571,'ae7246'),(.314,.917,'4c3629'),
            (.372,1,blue),(.418,.999,buff),(.514,.952,blue),(.563,.939,gold)]
        for (h,k,c),(u,r,_) in zip(profile,profile[1:]):
            p.seam([[station(x,z*s,b,t,q) for x,z,b in frames] for t,q in [(h,k),(u,r)]],
                   c,0,OAK,closed=False,reverse=s<0)
        edge=[station(x,z*s,b,.563,.939) for x,z,b in frames]
        p.tube(edge,.015,brown,0,OAK,5)
        for j in range(12):
            x=-1.071+j*.198
            for (a,l,h),(b,r,y) in zip(frames,frames[1:]):
                if a<=x<b:
                    t=(x-a)/(b-a)
                    plank(p,(x,.463+h+t*(y-h),s*(l+t*(r-l))*.984),(.097,.066,.029),
                          '191a1c',IRON,bevel=0)
                    break
    p.seam([[station(x,z*s,b,.563,.939) for x,z,b in frames] for s in (-1,1)],
           'bb8650',0,OAK,closed=False,reverse=True)
    for x,z,b in [frames[0],frames[-1]]:
        p.seam([[station(x,z*s,b,h,k) for s in (-1,1)] for h,k,_ in profile],blue,
               0,OAK,closed=False,reverse=x>0)
    plank(p,(-1.243,.577,0),(.035,.167,.278),blue,bevel=0,pitch=0,roll=.241)
    for i in range(-2,3):
        plank(p,(-1.265,.576,i*.055),(.024,.077,.034),gold,bevel=0)
    for s in (-1,1):
        line((-1.26,.604,.132*s),(-1.282,.652,.126*s),.018,gold,OAK)
    # Three masts, lower yards, topmasts, tops and standing rig.
    line((1.101,.597,0),(1.929,.999,0),.026,oak,OAK)
    for j,(x,h,reach) in enumerate([(-.907,2.127,.473),(-.067,2.596,.657),(.764,2.323,.558)]):
        def at(t,z=0):
            return x-.045*(t-.564),t,z
        top=.561+.58*(h-.561)
        line(at(.529),at(top+.084),.033,oak,OAK)
        line(at(top),at(h),.017,oak,OAK)
        line(at(h-.104),at(h+.025),.018,blue,OAK)
        for s in (-1,1):
            for d in (-1,0,1):
                line((x+d*.161,.539,s*.228),at(top,s*.044),.006,blue)
            line((x-.133,.531,s*.222),at(h-.122),.006,blue)
            for i in range(1,7):
                t=i/8
                a,y,z=at(.539+(top-.539)*t,s*(.228-.184*t))
                r=.161*(1-t)
                line((a-r,y,z),(a+r,y,z),.0042,hemp)
        for i,k in enumerate([1,.748,.522]):
            t=top-.081+i*(h-top)*.421
            r=k*reach
            left,y,_=at(t)
            p.tube([(left-.273*r,y-.002,-r),(left,y,.013),(left+.273*r,y+.02,r)],
                   [.011,.023,.011],brown,0,OAK,6)
            for s in (-1,1):line(at(t+.31*k),(left+s*.273*r,t,s*r),.005)
            if i==0:
                p.tube([(left+u*.273*r,t-.031-.037*abs(sin(u*6.28)),u*r)
                        for u in [-1,-.77,-.5,-.25,0,.25,.5,.77,1]],
                       [.015,.048,.036,.053,.043,.053,.039,.037,.015],'e3d3ab',0,LINEN,6)
        plank(p,at(top),(.153,.041,.278),brown,bevel=.004)
        if j==2:
            line(at(h),(1.929,.999,0),.007,blue)
            line(at(top),(1.603,.839,0),.006)
        else:
            line(at(h-.062),(x+.839,.691,.017),.006,blue)
    line((-.924,1.483,0),(-1.493,1.817,0),.017,brown)
    line((-1.493,1.817,0),(-.974,2.113,.016),.006,hemp)
    p.seam([[(-1.452-.391*u,1.863-.116*u-.158*t,.043*sin(7*u+t))
             for u in (0,.25,.5,.75,1)] for t in (0,1)],'ab292b',0,LINEN,closed=False)



empty()
for name in ['anker','stokanker']:
    p=Pattern(31077)
    forge(p)
    if name=='stokanker':
        stock(p)
    obj=p.object(name,14)
    obj.data.calc_loop_triangles()
    print(name,len(obj.data.loop_triangles),'triangles',flush=True)
p=Pattern(112)
frigate(p)
obj=p.object('skolefregat',12)
obj.data.calc_loop_triangles()
print('skolefregat',len(obj.data.loop_triangles),'triangles',flush=True)
export(sys.argv[-1])
