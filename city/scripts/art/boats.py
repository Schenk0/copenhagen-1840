"""The smaller boats in the canals. Dimensions are estimates, in metres.
The origin is on the waterline, +X towards the stem, +Z to starboard.
Keep the individual tools and rigs modular so the same working hull can
lie alongside empty, under sail or with its gear stowed.
"""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *
from math import hypot

STRAKE, BAND, RAIL, DECK, LEAD, CORD, SAIL, NET, TACKLE, SLAT, PAINT = range(11)
oak, drift, ash, black = '7d5739', '846342', 'a37751', '382c24'
hemp, tar, wrought, nail = 'b49a74', '453326', '524a41', '514336'
canvas, stitch = 'ddc59f', '967350'
ochre = 'b6804a'


def beam(p, path, w, h, c, kind=DECK, upright=False, k=1):
    """A four-square length bent around the boat with softened arrises."""
    pts=curve(path,k)
    scale=w if isinstance(w,list) else [w]*len(path)
    thick=h if isinstance(h,list) else [h]*len(path)
    sections=curve(list(zip(scale,thick)),k)
    rows=[]
    for j,(center,(width,height)) in enumerate(zip(pts,sections)):
        tangent=(pts[min(j+1,len(pts)-1)]-pts[max(0,j-1)]).normalized()
        a=Vector((1,0,0) if upright==2 else (0,0,1) if upright else (0,1,0))
        v=a.cross(tangent).normalized()
        u=tangent.cross(v).normalized()
        v*=width*.5
        u*=height*.5
        rows.append([center+u*x+v*y for x,y in [
                (.73,1),(-.83,1),(-1,.82),(-1,-.82),(-.81,-1),(.85,-1),(1,-.79),(1,.85)]])
    p.seam(rows,c,0,kind,cap=True)


def cable(p,line,r=.009,c=tar,b=0,smooth=1,n=5):
    """Fall, stay or sheet, with sag in the long unsupported stretches."""
    if b:
        pts=[Vector(a)for a in line]
        line=[]
        for a,v in zip(pts,pts[1:]):
            for j in range(8):
                t=j/8
                line.append(a.lerp(v,t)-Vector((0,4*t*(1-t)*b,0)))
        line.append(pts[-1])
    p.tube(line,r,c,0,CORD,n,smooth)


def coil(p,x,y,z,n=5,r=.155,l=.012):
    path=[]
    for j in range(n*24+1):
        a=j*tau/24
        q=(r+j/24*l*1.76)*(1+.059*sin(a*3+.11*j)+.12*cos(a*2))
        path.append((x+q*cos(a),y+l+.0085*sin(a*4+j*.013),z+q*sin(a)*.804))
    cable(p,path,l,hemp)
    end=path[-1]
    cable(p,[end,(end[0]-.066,y+.026,z+.141),(x-.069,y+.034,z+.053),(x+.103,y+.031,z-.037),
             (x+.3,y+.029,z+.087),(x+.437,y+.016,z-.033)],l,hemp,smooth=4)


def eyestrap(p,x,y,z,size=.067):
    for sign in sides:
        at=(x+sign*size*.825,y,z)
        p.tube([at,(at[0],y+.034,z)],.013,wrought,0,LEAD)
    p.tube([(x+size*cos(i*pi/16),y+.025+size*sin(i*pi/16),z)for i in range(17)],.011,wrought,0,LEAD)
    p.tube([(x,y+size*1.75+size*.87*cos(i*tau/18),z+size*.87*sin(i*tau/18))for i in range(19)],
            .01,wrought,0,LEAD,7,cap=False)


class Lines:
    def __init__(self,length=6.38,beam=1.974,freeboard=.432,depth=.429,transom=.049,full=.12):
        self.half=length*.5
        self.width=beam*.5
        self.depth=depth
        self.height=freeboard
        self.transom=transom
        self.full=full
        self.samples=[i.x for i in curve([(x,0)for x in [-1,-.96,-.88,-.75,-.54,-.284,0,.27,.54,.75,.91,.968,1]],3)]
    def sheer(self,t):
        return self.height+.182*t*t+.076*t**4+.032*t
    def broad(self,t):
        b=self.transom if t<0 else .024
        shape=1-max(.0,min(1.,t*t))**(1.11+self.full)
        return self.width*(b+(1-b)*shape**(.889-self.full*.46))*(1-.055*t)
    def pt(self,t,q,s,offset=0):
        rim=self.sheer(t)
        keel=-self.depth+(.162+.043*t)*t**4
        half=self.broad(t)
        # A fine forefoot under the stem and a wineglass section aft.
        flare=max(0.,q)
        width=(1.-(1.-flare)**2.63)**.815 if flare<1 else 1.
        width*=1.-.325*t*t*(1.-flare)**1.17 if flare<1. else 1.
        x=self.half*t*(1-(.064+.017*t)*(1-q)*abs(t)**3)
        return Vector((x,keel+(rim-keel)*q,s*(.027+max(0.,half-.027)*width+offset)))
    def sea(self,t,h):
        keel=-self.depth+(.162+.043*t)*t**4
        return (h-keel)/(self.sheer(t)-keel)


def strakes(p,b,ticks):
    # Each board overlaps the upper edge of its neighbour. There is a
    # continuous inside skin, too, visible between the frames.
    for s in sides:
        for i in range(9):
            c=[tar,'4a3024','614633','5b402c','63412c','543e2d','523b2b','4a3931','382b21'][i]
            q=i/9
            course=1/9
            rows=[]
            for t in b.samples:
                taper=1-.59*abs(t)**5
                ring=[(-.09,.019),(-.074,.024),(.068,.023),(.935,.002),(1.028,.002),
                      (1.052,-.026),(.118,-.029),(-.09,-.014)]
                rows.append([b.pt(t,q+k*course,s,n*taper) for k,n in ring])
            p.seam(rows,c,0,STRAKE,cap=True,reverse=s>0)
        line=[b.pt(t,.944,s,.027)for t in b.samples]
        beam(p,line,.057,.063,'c1a06f',BAND)
        beam(p,[b.pt(t,.846,s,.052)for t in b.samples],.074,.067,black,RAIL)
        beam(p,[b.pt(t,1.005,s,-.027)for t in b.samples],.114,.078,oak,RAIL)
        beam(p,[b.pt(t,.872,s,-.079)for t in b.samples],.082,.071,drift)
        # Clench nails at the frames.
        for t in ticks:
            for i in [3,4,5,6,7,8]:
                a=b.pt(t,(i+.16)/9,s,.02)
                p.tube([a,a+Vector((0,0,.011*s))],[.013,.009],nail,0,LEAD,6)
    for t in sides:
        if t<0 and b.transom>.17:
            for i in range(8):
                a=b.pt(t,i/8,1)
                v=b.pt(t,(i+1)/8,1)
                path=[[(x+.031,y,s*z) for s in sides]for x,y,z in [a,v]]
                p.seam(path,oak,0,SLAT,closed=False)
                beam(p,[(a.x,a.y,a.z*s)for s in sides],.061,.031,black)
            beam(p,[b.pt(t,1,s)for s in sides],.133,.096,oak)
            continue
        path=[(b.pt(t,q,1).x,b.pt(t,q,1).y,0) for q in [.015,.315,.56,.817,1.088]]
        beam(p,path,.131,.126,oak,DECK,True,k=3)
        for f in [.79,.93]:
            x,y,z=b.pt(t,f,1)
            plank(p,(x,y+.027,0),(.148,.033,.146),wrought,LEAD)
    beam(p,[(x,y-.027,0) for x,y,z in (b.pt(t,.0,1)for t in b.samples)],.121,.14,black)


def ribs(p,b,ticks):
    for t in ticks:
        vs=[.263,.357,.491,.568,.69,.79,.879,.97]
        frames=[b.pt(t,q,-1,-.052)for q in vs[::-1]]+[b.pt(t,.23,1,-.052)]+[
            b.pt(t,q,1,-.052)for q in vs]
        beam(p,frames,.063,.079,drift,upright=2)
    # A sole of fitted floorboards just above the waterline.
    for s in sides:
        edge=[]
        for t in b.samples:
            q=b.sea(t,.081)
            x,y,z=b.pt(t,q,s,-.042)
            edge.append((x,.081,z))
        p.seam([[(x,y,z),(x,y,.0)] for x,y,z in edge],black,0,DECK,closed=False)
    for i in range(-5,6):
        w=.147
        path=[]
        for t in b.samples:
            x,y,z=b.pt(t,b.sea(t,.097),1,-.118)
            if z<(abs(i)+.29)*w:continue
            path.append((x,.1+.016*(t*t),i*w))
        if len(path)>1:beam(p,path,w-.006,.048,p.random.choice([drift,'76583d','8c6f4f']),SLAT)
    beam(p,[(-2.436,.161,0),(2.461,.161,0)],.141,.089,oak)
    for t in [-.766,-.418,0,.441,.772]:
        mid=b.sheer(t)-.101
        z=b.pt(t,.904,1,-.062).z
        beam(p,[(t*b.half,mid,s*z) for s in sides],.269,.067,ash)
        for s in sides:
            # Sawn knees between a thwart and the gunwale.
            x=t*b.half
            p.tube([(x,mid+.014,s*(z-.175)),(x,mid+.057,s*(z-.074)),(x+.032,mid+.163,s*(z-.021))],
                   [.042,.056,.031],oak,0,DECK,7,3)
            for dx in [-.071,.068]:
                p.tube([(x+dx,mid+.027,s*(z-.112)),(x+dx,mid+.041,s*(z-.112))],
                    .013,nail,0,LEAD,7)
    for t in [-.591,-.187,.244,.608]:
        for s in sides:
            pt=b.pt(t,1.044,s,-.026)
            for k in sides:
                at=pt+Vector((k*.062,.0,.0))
                p.tube([at-Vector((0,.086,0)),at+Vector((.026*k,.124,0))],[.023,.018],drift,0,DECK,8)
    for t in [-.888,.898]:
        x,y,z=b.pt(t,1,1)
        beam(p,[(x,y-.056,z*s)for s in sides],.129,.134,ash)
        eyestrap(p,x,y+.002,0,.053)


def oars(p,b):
    for s in sides:
        x=-.291+s*.113
        z=s*.36
        y=.424+.013*x
        a=len(p.pos)
        p.tube([(x+u,y+.021,z)for u in [-1.76,-1.272,-.982,.023,1.294,1.389,1.437,1.677,1.702]],
            [.018,.019,.032,.039,.037,.036,.023,.023,.02],ash,0,DECK,9)
        for u in [-.064,.015,.096]:
            p.tube([(x+u-.039,y+.021,z),(x+u+.039,y+.021,z)],.042,'583c2e',0,RAIL,8)
        path=[(x+u,y+.019,z)for u in [-1.782,-1.723,-1.28,-1.113,-1.006]]
        beam(p,path,[.122,.141,.129,.117,.052],[.012,.022,.035,.041,.039],
             'ad8055',SLAT,k=3)
        swivel(p,a,(x,y,z),yaw=s*.061,pitch=.003*s,roll=.013)


def bumpers(p,b):
    for s in sides:
        for t in [-.502,.373]:
            pt=b.pt(t,1,s)
            x,y,z=pt
            z+=s*.127
            cable(p,[(x,y-.041,z),(x+.026,y+.044,z-.091*s),(x,y+.054,z-.231*s),
                     (x-.024,y-.042,z-.264*s)],.011,hemp,smooth=3)
            p.ellipse([(x,y+u,z,r,r) for u,r in [(-.39,.018),(-.35,.052),(-.292,.074),
                (-.124,.068),(-.08,.054),(-.055,.019)]],hemp,0,CORD,9)
            for j in range(5):hoop(p,x,y-.123-.043*j,z,.073,.073,.007,'937151',CORD,11,5)


def rudder(p,b):
    x=-b.half
    z=.0
    beam(p,[(x-.068,.771,z),(x-.024,.27,z),(x+.096,-.331,z)],.105,.111,oak,DECK,True)
    h=[(-.149,.446),(-.363,.257),(-.422,-.035),(-.391,-.41),(.041,-.389),(.016,.413)]
    p.seam([[(x+dx,y,s*.034)for dx,y in h]for s in sides],oak,0,STRAKE,cap=True)
    for u,v in [(.343,-.188),(.162,-.238)]:
        plank(p,(x+v*.5,u,.0),(-v+.105,.056,.108),wrought,LEAD)
    beam(p,[(x-.069,.711,0),(x+.22,.728,0),(x+.733,.694,.023),(x+1.384,.657,.041)],
         [.069,.061,.037,.035],[.079,.077,.057,.039],ash,RAIL,k=3)


def clinker():
    @model('jolle',24200,2734,False,False)
    def jolle(p):
        b=Lines()
        ticks=[-.876+i*.1095 for i in range(17)]
        strakes(p,b,ticks)
        ribs(p,b,ticks)
        oars(p,b)
        bumpers(p,b)
        rudder(p,b)
        coil(p,.571,.135,.292)
        coil(p,-.681,.135,-.313,4,.171,.011)


def boxes():
    for lid in [True,False]:
        @model("hyttefad" if lid else "livewell",6431,560,False,False,proxy=True)
        def box(p,low=False):
            if low:
                for s in sides:
                    plank(p,(s*.834,0,0),(.044,.412,.914),'69513e',SLAT,0)
                    plank(p,(0,0,s*.426),(1.686,.412,.044),'654934',DECK,0)
                    plank(p,(0,.079,s*.491),(1.71,.136,.096),'514234',RAIL,0)
                    plank(p,(s*.656,.22,0),(.391,.041,.874),'725238',SLAT,0)
                    plank(p,(0,.212,s*.438),(1.692,.038,.075),'534032',DECK,0)
                    eyestrap(p,s*.662,.239,.023,.042)
                start=len(p.pos)
                for i in range(6):
                    plank(p,(0,.242,(i-2.5)*.141),(.84,.041,.133),
                        p.random.choice(['755840','77624d','785639','624839']),SLAT,0)
                for s in sides:
                    plank(p,(s*.319,.205,0),(.069,.044,.779),drift,DECK,0)
                    plank(p,(s*.319,.274,-.213),(.055,.014,.392),wrought,LEAD,0)
                if not lid:swivel(p,start,(.0,.243,-.419),pitch=-1.882)
            else:well(p,lid)



def bore(p,cx,cy,z,w,h,depth,c):
    """Short stretch of board with a circular hole right through it."""
    a=.021
    holes=[]
    for j in range(12):
        t=tau*(j+.5)/12
        u,v=cos(t)*w,sin(t)*h
        u,v=u/hypot(u,v),v/hypot(u,v)
        holes.append((u,v))
    def ring(u,v,hole):
        r=a if hole else .5/max(abs(u)/w,abs(v)/h)
        return cx+u*r,cy+v*r
    for side in sides:
        rows=[[(x,y,z+side*depth*.5) for x,y in (ring(u,v,hole)for u,v in holes)] for hole in (True,False)]
        p.seam(rows,c,0,DECK,reverse=side>0)
    p.seam([[(cx+u*a,cy+v*a,z+side*depth*.5)for u,v in holes]for side in sides],black,0,SLAT,reverse=True)


def well(p,lid):
    # Slits below the surface, and round holes in the waterline strake.
    for s in sides:
        for i in range(3):
            y=.136-i*.134
            x=s*.834
            beam(p,[(x,y,-.449),(x,y,.449)],.044,.125,'74523e',SLAT)
            if i==0:
                z=s*.426
                beam(p,[(-.82,y,z),(.82,y,z)],.04,.131,'79624c',DECK)
            elif i==1:
                for j in range(12):
                    bore(p,(j-5.5)*.136,.0,s*.426,.136,.132,.04,'71563b')
            else:
                beam(p,[(-.82,y,s*.426),(.82,y,s*.426)],.04,.121,'614637',SLAT)
        for k in sides:
            beam(p,[(s*.772,-.221,k*.386),(s*.772,.214,k*.386)],.082,.071,oak,DECK,True)
            beam(p,[(s*.834,.175,k*.426),(s*.834,.175,k*.295)],.043,.044,wrought,LEAD)
            beam(p,[(s*.834,.175,k*.445),(s*.725,.175,k*.445)],.047,.044,wrought,LEAD)
        hoopx=s*.662
        beam(p,[(hoopx,.219,k*.439)for k in sides],.269,.042,'725238',SLAT)
        eyestrap(p,hoopx,.239,.023,.042)
        beam(p,[(-.853,.214,s*.437),(.853,.214,s*.437)],.092,.039,'534032',DECK)
        beam(p,[(-.854,.077,s*.493),(.854,.077,s*.493)],.102,.139,'514234',RAIL)
        for k in [-.782,-.332,.332,.782]:
            p.tube([(k,.075,s*.539),(k,.075,s*.552)],.017,nail,0,LEAD,7)
        plank(p,(s*.478,.218,0),(.094,.045,.882),oak,SLAT)
    for k in [-.315,.315]:
        p.tube([(k,.241,-.438),(k,.241,-.347)],[.016,.013],wrought,0,LEAD)
    start=len(p.pos)
    for i in range(6):
        z=(i-2.5)*.141
        beam(p,[(-.419,.242,z),(.419,.242,z)],.136,.041,
             p.random.choice(['755840','77624d','785639','624839']),SLAT)
    for s in sides:
        x=.319*s
        plank(p,(x,.274,-.213),(.055,.014,.392),wrought,LEAD)
        p.tube([(x-.039,.264,-.419),(x+.039,.264,-.419)],.016,wrought,0,LEAD,8)
        for z in [-.071,-.296,-.369]:p.tube([(x,.27,z),(x,.286,z)],.013,nail,0,LEAD,7)
        beam(p,[(x,.205,-.395),(x,.205,.384)],.069,.044,drift,DECK)
    plank(p,(0,.273,.337),(.081,.014,.226),wrought,LEAD)
    eyestrap(p,0,.273,.296,.043)
    if not lid:swivel(p,start,(.0,.243,-.419),pitch=-1.882)
    else:cable(p,[(0,.279,.351),(-.019,.289,.458),(-.052,.137,.578),(.008,.102,.557),
                   (.069,.187,.546),(.023,.264,.421),(.041,.276,.37)],.009,tar,smooth=3)


if __name__=='__main__':
    empty()
    catalogue.clear()
    sys.modules['boats']=sys.modules[__name__]
    clinker()
    boxes()
    from rigging import canvaswork
    canvaswork()
    from cargo import shipment
    shipment()
    from baltic import timber_trade
    timber_trade()
    save(sys.argv[-1])
