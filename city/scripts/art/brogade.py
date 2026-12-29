"""Brogade 1. X follows the wall. Y is height, the quay is at negative Z.

From city/ with a fresh temporary directory as $tmp:
blender -b -t 2 -P scripts/art/brogade.py -- "$tmp/brogade.glb"
gltfpack -i "$tmp/brogade.glb" -o assets/workshop/brogade.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$tmp/brogade.json" assets/workshop/
"""
import sys
from math import cos, sin, tau, pi
from pathlib import Path

sys.path.insert(0,str(Path(__file__).parent))
from market import BRASS, IRON, OAK, WICKER, empty, model, plank, save, sides

PAINT=31
STONE=32
bronze='b1874b'
iron='393331'
wear='876449'
stone='e1cba5'
shadow='a89172'
green='36574f'


def strip(p,rows,c,kind,closed=False):
    """Leave a crisp arris between courses and between panel mouldings."""
    for a,b in zip(rows,rows[1:]):
        p.seam([a,b],c,0,kind,closed=closed)


def panel(p,x,y,w,h,low):
    def row(d,z):
        a,b=w*.5-d,h*.5-d
        return [(x+u,y+v,z) for u,v in [(-a,-b),(-a,b),(a,b),(a,-b)]]
    rim=[(0,.27),(.055,.218),(.096,.26)] if low else [
        (0,.285),(.009,.249),(.022,.242),(.032,.219),(.052,.211),
        (.074,.224),(.076,.263),(.092,.263),(.132,.231)]
    rows=[row(d,z) for d,z in rim]
    strip(p,rows,'507667',PAINT,True)
    p.mesh(rows[-1],[(0,1,2,3)],'44665d',0,PAINT)


def arch(p,low):
    # A shallow segment over dressed blocks. The projecting key is a
    # scrolled console, with a broader head to wedge into the ring.
    count=9
    # Mortar carries right through the soffit behind the open joints.
    strip(p,[[((1.223+r)*cos(t*pi/54),2.56+(.847+r)*sin(t*pi/54),z)
              for t in range(55)] for r,z in [(.014,.381),(.014,-.068),(.303,-.068)]],
          '80705e',STONE)
    for i in range(count):
        key=i==4
        m=3 if low else 6
        angles=[pi*(i+.007+.986*j/m)/count for j in range(m+1)]
        def row(r,z):
            return [((1.223+r)*cos(t),2.56+(.847+r)*sin(t),z) for t in angles]
        tone=[stone,'d2bc9c','dac29e','e6d3ac','efdebf'][min(i,count-i)]
        cuts=[(0,.321),(0,-.099),(.036,-.144),(.281,-.144),(.32,.021)] if low else [
            (0,.321),(0,-.097),(.024,-.134),(.042,-.143),(.059,-.112),
            (.073,-.103),(.094,-.137),(.224,-.137),(.247,-.162),
            (.302,-.161),(.317,-.147),(.317,.026)]
        if key:cuts=[(-.044,.32),(-.044,-.177),(.337,-.205),(.341,.024)]
        strip(p,[row(r,z) for r,z in cuts],tone,STONE)
    # Continuous impost through the springing, a darker course at the feet.
    for s in sides:
        x=1.372*s
        plank(p,(x,1.27,.101),(.303,2.58,.397),shadow,STONE,0)
        if not low:
            for j in range(5):
                plank(p,(x,.628+j*.419,-.054),(.29,.407,.124),
                      stone if j%2 else 'd7c2a1',STONE,.015)
            plank(p,(x,1.482,-.126),(.095,2.059,.063),'e6d1b3',STONE,.022)
        for y,w,h,d in [(.181,.412,.397,.418),(.401,.393,.071,.392),
                        (2.439,.368,.106,.363),(2.532,.432,.098,.443)]:
            plank(p,(x,y,.013),(w,h,d),stone if h<.2 else shadow,STONE,0 if low else .017)
    if low:return
    # Roll the two returns of the key back on themselves.
    profile=[(3.43,-.171),(3.401,-.232),(3.43,-.268),(3.465,-.257),
             (3.488,-.214),(3.575,-.207),(3.655,-.271),(3.717,-.314),
             (3.758,-.31),(3.779,-.237),(3.729,-.195),(3.692,-.244)]
    for s in sides:
        p.tube([(s*(.113+(h-3.39)*.12),h,z) for h,z in profile],.035,stone,0,STONE,8,2)
    p.seam([[(-.103,h,z),(.103,h,z)] for h,z in profile],'cfb792',0,STONE,closed=False,reverse=True)
    plank(p,(0,3.825,-.139),(.507,.093,.422),stone,STONE,.018)


def portal(p,low=False):
    arch(p,low)
    # Two boarded leaves behind a deep stone reveal, an ochred fan grille.
    for s in sides:
        x=.614*s
        plank(p,(x,1.298,.327),(1.234,2.607,.093),green,PAINT,0)
        for h,a in [(.53,.676),(1.746,1.469)]:
            panel(p,x,h,.977,a,low)
        if low:continue
        plank(p,(x,.075,.243),(1.215,.147,.089),'284942',PAINT,.009)
        for j in range(7):
            p.bead((x+(j-3)*.161,.098,.195),(.014,.014,.011),bronze,0,BRASS,6,3)
        for y in [.218,2.196]:
            plank(p,(s*1.167,y,.241),(.102,.244,.079),iron,IRON,.012)
        u=s*.181
        p.bead((u,1.259,.241),(.078,.094,.064),bronze,0,BRASS,10,5)
        p.tube([(u+.077*sin(tau*i/18),1.171+.089*cos(tau*i/18),.151+.028*cos(tau*i/18))
                for i in range(19)],.014,bronze,0,BRASS,6,cap=False)
    plank(p,(0,1.302,.234),(.093,2.611,.109),'4e6f5f',PAINT,0 if low else .017)
    plank(p,(0,2.546,.197),(2.502,.126,.159),'567467',PAINT,0 if low else .019)
    for i in range(1,8):
        t=i*pi/8
        p.tube([(r*1.235*cos(t),2.563+r*.854*sin(t),.223) for r in [.21,.924]],.02,bronze,0,BRASS,5)
    for r in [.21,.924]:
        p.tube([(r*1.23*cos(i*pi/20),2.568+r*.847*sin(i*pi/20),.227)
                for i in range(21)],.024,'9b794b',0,BRASS,6)

def lintel(p,low=False):
    """The principal floor has a projecting rain hood over each light."""
    cuts=[(.038,.062),(.181,.089),(.244,.237),(.307,.205)] if low else [
        (.015,-.029),(.015,.102),(.041,.114),(.074,.096),
        (.166,.09),(.174,.131),(.197,.138),(.211,.159),
        (.218,.197),(.236,.252),(.287,.252),(.309,.191),(.329,-.034)]
    rows=[]
    for h,d in cuts:
        w=.699+d*.419
        rows.append([(w,h,.044),(w,h,-d),(-w,h,-d),(-w,h,.044)])
    strip(p,rows,'eddac1',STONE)
    for s in sides:
        x=.609*s
        # Sandstone brackets cut on the ogee, with a square seat.
        if low:plank(p,(x,.005,-.079),(.197,.338,.195),stone,STONE,0)
        else:
            profile=[(-.203,-.018),(-.203,.107),(-.166,.149),(-.129,.122),
                     (-.081,.127),(-.048,.182),(-.036,.218),(.017,.218),(.026,-.018)]
            rows=[[(x+.094*j,h,-d) for j in sides] for h,d in profile]
            strip(p,[row[::-1] for row in rows],stone,STONE)
            for i in [0,1]:
                p.mesh([r[i] for r in rows],[list(range(len(rows)))],stone,0,STONE,reverse=i==0)


def hatch(p,low=False):
    """A pair of iron-hung hatch doors with red ochre oil paint."""
    for s in sides:
        leaf=.427*s
        plank(p,(leaf,1.005,.047),(.851,2.01,.102),'76412d',PAINT,0)
        for i,c in enumerate(['a65237','a24933','94442b','9e4732','a04b2b']):
            x=leaf+.17*(i-2)
            if low:
                # Keep the normals of the broad boards flat when the
                # bevels drop out. A rounded door reflects the whole sky.
                p.mesh([(x+u,y,-.031) for u,y in [(-.084,0),(-.084,2.01),(.084,2.01),(.084,0)]],
                       [(0,1,2,3)],c,0,PAINT)
            else:plank(p,(x,1.005,-.011),(.169,2.01,.039),c,PAINT,.009)
        for y in [.27,1.738]:
            z=-.051
            plank(p,(.548*s,y,z),(.691,.066,.049),iron,IRON,0)
            plank(p,(.851*s,y,z),(.079,.221,.106),'463e33',IRON,0)
            if low:continue
            p.bead((.196*s,y,z),(.07,.061,.019),iron,0,IRON,8,4)
            for dx in [.194,.398,.563,.768]:
                p.bead((dx*s,y,-.079),.018,'826854',0,IRON,5,3)
        if low:continue
        plank(p,(s*.133,.958,-.046),(.094,.159,.059),iron,IRON,.012)
        p.tube([(s*.133+.068*sin(tau*i/14),.894+.074*cos(tau*i/14),-.088)
                for i in range(15)],.014,'6b5642',0,IRON,5,cap=False)


def hoist(p,low=False):
    """The axle hangs between two long cheeks through-bolted to the beam."""
    def wood(x,y,z,w,h,d,c,kind=OAK,**angles):
        plank(p,(x,y,z),(w,h,d),c,kind,0 if low else .012,**angles)
    wood(0,0,-1.061,.272,.259,2.698,'70492b')
    wood(0,.35,-.951,.183,.156,2.238,'825735',pitch=-.247)
    for s in sides:
        wood((.384 if low else .395)*s,-.052,-.711,.114,.137,1.749,'694a32',yaw=.433*s)
        wood(.131*s,-.173,-2.047,.044,.596,.146,iron,IRON)
    for z in [-2.26,-1.734,-.33]:
        wood(0,0,z,.292,.278,.078,'584432',IRON)
    def turn(h,n,r):
        steps=8 if low else 16
        p.seam([[(x,h+r*m*cos(tau*i/steps),n+r*m*sin(tau*i/steps)) for i in range(steps)]
                for x,m in [(-.107,1),(-.059,.89),(.059,.89),(.107,1)]],wear,0,OAK,cap=True)
        p.tube([(-.172,h,n),(.172,h,n)],.039,iron,0,IRON,7)
    turn(-.339,-2.045,.187)
    rope='c7a46d'
    p.tube([(0,-.655,.089),(0,-.273,-1.886),(0,-.16,-2.048),
            (0,-.241,-2.192),(0,-.342,-2.236),(0,-2.328,-2.232)],
           .027,rope,0,WICKER,6)
    # The free hook is hauled clear of heads at the upper storeys.
    p.tube([(0,-2.274,-2.23),(0,-2.537,-2.23),(-.076,-2.624,-2.26),
            (-.157,-2.587,-2.233),(-.174,-2.496,-2.21)],
           [.03,.032,.029,.021,.011],iron,0,IRON,7,1 if low else 3)
    if low:return
    for j in range(4):
        p.tube([(0,-2.265-.031*j,-2.23),(0,-2.295-.031*j,-2.23)],.043,rope,0,WICKER,8)
    for dx in sides:
        for dy in [-.04,.061]:
            p.bead((.155*dx,dy,-2.047),.03,wear,0,IRON,6,4)


if __name__=='__main__':
    empty()
    for name,near,far,sculpt in [
        ('brogadePort',4910,1180,portal),
        ('brogadeLintel',176,53,lintel),
        ('brogadeHatch',1560,144,hatch),
        ('brogadeHoist',1480,319,hoist)
    ]:
        model(name,near,far,centre=False,ground=False,proxy=True)(sculpt)
    save(sys.argv[-1])
