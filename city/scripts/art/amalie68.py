"""Original sandstone cartouche, rocaille and wrought balcony for Amalienborg.

From city/ with a fresh temporary directory as $tmp:
blender -b -t 2 -P scripts/art/amalie68.py -- "$tmp/amalie68.glb"
gltfpack -i "$tmp/amalie68.glb" -o assets/amalie68/amalie68.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$tmp/amalie68.json" assets/amalie68/
"""
from math import cos, sin, tau, pi, hypot
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).parent))
from classic import leaf_tip, rosette
from market import IRON, empty, lathe, model, plank, save, sides

STONE=32
sand='d6bd95'
pale='e5d7b8'
lit='f1dfbf'
ochre='ba9873'
shadow='988364'
iron='393531'


def ribbon(p,path,w,z,c,low=False):
    """Sweep a stone scroll in the face. The narrow rib stands proud."""
    rows=[]
    for j,(x,y) in enumerate(path):
        a,b=path[max(j-1,0)]
        u,v=path[min(j+1,len(path)-1)]
        m=w[j] if isinstance(w,list) else w
        l=hypot(u-a,v-b)
        nx,ny=m*(v-b)/l,m*(a-u)/l
        rim=[(-1,0),(-.74,-.87),(.74,-.87),(1,0)] if low else [
            (-1,.13),(-.89,-.77),(-.65,-1),(-.48,-.79),(.34,-.81),(.67,-1.05),(.98,-.84),(1,.13)]
        rows.append([(x+k*nx,y+k*ny,z+m*d) for k,d in rim])
    p.seam(rows,c,0,STONE,cap=True)


def scroll(p,x,y,s,r,z,c,low):
    steps=10 if low else 24
    arc=[(-1.22+t*1.713*tau/steps,r*(1-.934*t/steps)) for t in range(steps+1)]
    ribbon(p,[(x+s*l*cos(a),y+l*sin(a)) for a,l in arc],
           [r*(.416-.231*i/steps) for i in range(steps+1)],z,c,low)
    if not low:p.bead((x,y,z-.053),(r*.204,r*.204,.112),lit,0,STONE,9,5)


def shield(p,s,low):
    # Two inward leaning unpainted fields. Leave the charges to the house.
    n=14 if low else 38
    def rim(k,z):
        return [(s*(.475+k*(.568*cos(t)+.132*sin(t))),.063+k*.798*sin(t),z)
                for t in (tau*j/n for j in range(n))]
    shape=[(1,.018),(1.04,-.322),(.85,-.475)] if low else [
        (.945,.166),(1.067,-.211),(1.059,-.278),(.998,-.371),(.915,-.386),(.871,-.457),(.829,-.469)]
    p.seam([rim(k,z) for k,z in shape],sand,0,STONE,cap=True)
    p.tube(rim(.902,-.463)+[rim(.902,-.463)[0]],.057,lit,0,STONE,4 if low else 8,cap=False)
    if not low:p.tube(rim(.784,-.471)+[rim(.784,-.471)[0]],.027,ochre,0,STONE,6,cap=False)


def arms(p,low=False):
    # The stone drapery spreads onto the parapet well beyond the shields.
    # A roll of foliage returns over the edge and joins the lower consoles.
    plank(p,(0,-1.136,0),(3.48,.513,.791),shadow,STONE,0 if low else .067)
    plank(p,(0,-.965,-.023),(3.774,.147,.972),pale,STONE,0 if low else .042)
    p.bead((0,-.14,.043),(1.322,1.22,.372),shadow,0,STONE,12 if low else 19,7)
    for s in sides:
        shield(p,s,low)
        scroll(p,1.571*s,-.578,s,.447,-.244,pale,low)
        scroll(p,1.18*s,.69,-s,.349,-.187,sand,low)
        drape=[(.04,.973),(.591,1.194),(1.117,1.074),(1.391,.477),
               (1.563,.004),(1.858,-.207),(2.226,-.206),(2.551,-.434),(2.825,-.841)]
        ribbon(p,[(s*u,y) for u,y in drape],[.206,.218,.204,.279,.257,.199,.263,.212,.123],.016,sand,low)
        ribbon(p,[(s*x,y) for x,y in [(0,-.861),(.568,-.785),(.982,-.604),(1.211,-.151),(1.584,.184)]],
               [.139,.164,.19,.175,.038],-.351,pale,low)
        if low:continue
        for i in range(5):
            leaf_tip(p,s*(1.025+.149*i),-.608+.135*i,-.37,.416,.626-.023*i,.167,s*(.727-.313*i),pale)
        for i in range(6):
            leaf_tip(p,s*(1.526+.166*i),-.101-.067*i,-.109,.34,.556-.037*i,.117,s*(1.177-.193*i),lit)
        scroll(p,2.24*s,-.574,-s,.266,-.084,sand,False)
        p.tube([(s*x,y,-.4+.091*x) for x,y in [(.036,.911),(.761,1.167),(1.13,.976),
                (1.363,.481),(1.72,.218),(2.198,.214)]],[.058,.121,.092,.084,.093,.017],lit,0,STONE,8,2)
    if not low:rosette(p,0,-.787,-.617,.271)
    # A stone coronet rather than the polished royal crown of the throne.
    lathe(p,[(.88,.493),(.947,.685),(1.039,.705),(1.164,.691),(1.24,.759)],pale,STONE,14 if low else 24)
    for j in range(9):
        x,z=cos(tau*j/9),sin(tau*j/9)
        p.tube([(.649*x,1.188,.649*z),(.777*x,1.472,.777*z)],[.138,.061],sand,0,STONE,5)
        p.bead((.778*x,1.483,.778*z),.118,lit,0,STONE,5 if low else 9,3 if low else 5)


def carving(p,low=False):
    # A fluted shell at the head of the arch, with scrolled wings. Leave
    # daylight just below the wings so the curved head casts its own shadow.
    for s in sides:
        scroll(p,s*.808,.039,s,.293,-.092,sand,low)
        q=[(0,-.28),(.383,-.097),(.752,.016),(1.047,-.103),(1.237,.027),(1.306,.228)]
        ribbon(p,[(s*x,y) for x,y in q],[.112,.105,.093,.086,.084,.031],-.172,pale,low)
        if not low:
            for j in range(3):leaf_tip(p,s*(.298+.163*j),-.133+.074*j,-.229,.212,.47,.121,-s*(.576+j*.189),lit)
    for i in range(-4,5):
        h=.492-.014*i*i
        p.tube([(0,-.473,-.238),(.074*i,-.033,-.348),(.105*i,h,-.296)],
               [.029,.097,.083],lit,0,STONE,4 if low else 7,1 if low else 2)
    if not low:rosette(p,0,-.213,-.421,.202)


def balcony(p,low=False):
    # Three repeated panels between the column plinths, 2.82 m total.
    for y,h in [(0,.046),(.802,.076)]:
        plank(p,(0,y,0),(2.822,h,h*1.14),iron,IRON,0 if low else .009)
    for x in [-1.368,-.458,.458,1.368]:
        plank(p,(x,.39,0),(.049,.796,.064),iron,IRON,0 if low else .005)
    for x in [-.916,0,.916]:
        for s in sides:
            for t in sides:
                points=[(.023,.011),(.161,.121),(.261,.338),(.378,.268),(.344,.155),(.249,.204)]
                path=[(x+s*u,.391+t*y,-.013) for u,y in points]
                if low:
                    p.seam([[(u-.021,v,z),(u+.021,v,z)] for u,v,z in path],iron,0,IRON,closed=False)
                else:p.tube(path,.022,iron,0,IRON,5,2)
            if not low:plank(p,(x+s*.065,.389,-.022),(.028,.759,.057),iron,IRON,0)
        if not low:p.bead((x,.391,-.041),(.099,.086,.049),'896747',0,IRON,8,4)


if __name__=='__main__':
    empty()
    for name,near,far,fn in [
        ('amalieArms',6700,1450,arms),
        ('amalieCarving',2060,326,carving),
        ('amalieBalcony',1470,258,balcony),
    ]:
        model(name,near,far,centre=False,ground=False,proxy=True)(fn)
    save(sys.argv[-1])
