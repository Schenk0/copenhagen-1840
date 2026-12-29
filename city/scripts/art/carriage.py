"""Model the finer surfaces on the working horse, from eyelashes to shoes.

Silhouette after animal studies by Lundbye, with a harness that fits the
shafts of wheels.py. All dimensions in metres. Not a registered breed.
"""
import os,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from sewing import *
from mathutils import Matrix

# Each mesh has one tag for the skeleton and another for the surface.
SKIN,SKULL,EAR,DOCK,CREST,FOOT,LID,THROAT,YOKE,RIBS,ANKLE=range(11)
COAT,MUZZLE,GLINT,LASH,LOCK,HAIR,LINING,HORN,LEATHER,PAD,BRASS,IRON,HEMP,FRINGE,BRISTLE=range(15)
hide='864829'
boot='272325'
mane='241d1b'
chest='422c24'
eye='1e1612'
pitch=-1.0472
ca,sa=cos(pitch),sin(pitch)
origin=Vector((1.029,1.688,0))
nose=Vector((ca,sa,0))
bridge=Vector((-sa,ca,0))
side=Vector((0.,0.,1.))


def head(t,h,z):
    return origin+t*nose+h*bridge+z*side


def falloff(x,w):
    return exp(-(x/w)**2)


class Skin:
    def __init__(self,p,volume):
        data=np.load(str(volume))
        self.v=data['v']
        self.f=data['f']
        self.field=BVHTree.FromPolygons(self.v.tolist(),self.f.tolist(),all_triangles=True)
        p.mesh(self.v,self.f,hide,SKIN,COAT)
        for i,(x,y,z) in enumerate(self.v):
            a=abs(z)
            t=(x-origin.x)*ca+(y-origin.y)*sa
            h=-(x-origin.x)*sa+(y-origin.y)*ca
            k=1.+.081*falloff(x+.59,.35)*falloff(y-1.277,.46)
            k*=1.-.081*falloff(x,.62)*falloff(y-1.48,.142)
            k*=1.+.154*falloff(x+.1,.315)*falloff(y-.816,.128)
            k*=1.-.091*falloff(x-.561,.134)*falloff(y-1.21,.183)
            col=tint(rgb(hide),k)
            if x>1.015:
                # The short, black hair around the eyes and between the nostrils.
                mask=step(.351,.571,t+.008*sin(h*102)+.014*cos(z*83))
                col=mix(col,'392e2d',mask*.94)
                socket=falloff(t-.15,.063)*falloff(h-.068,.051)
                col=mix(col,'241f1d',socket*.91)
                inner=falloff(t-.5,.047)*falloff(h-.058,.022)
                col=mix(col,'130f0f',inner*step(.094,.052,a))
            if y<.76:
                col=mix(col,boot,step(.713,.357,y+.023*sin(31.*x)+.015*cos(z*124.)))
            p.rgba[i]=(*col,1.)

    def at(self,x,y):
        v=self.field.ray_cast((x,y,.6),(0,0,-1))[0]
        return v.z if v else 0.

    def hit(self,p,d):
        q=self.field.ray_cast(p,d)[0]
        return q if q is not None else p

    def crown(self,x):
        return self.field.ray_cast((x,2.12,0),(0,-1,0))[0].y

    def face(self,t,h,offset,s):
        x,y,_=head(t,h,0)
        return Vector((x,y,(self.at(x,y)+offset)*s))


def lips(p,skin,s):
    # Dark crease between lips, a slightly lighter rim to the nostril.
    points=[]
    for i in range(24):
        t=.469+i*.00604
        v=-.023+(t-.547)*.476-.0031*sin((t-.439)*55.)
        q=skin.face(t,v,.0015,s)
        points.append(q)
    p.tube(points,[.0007+.0026*sin(pi*i/23)**.58 for i in range(24)],'1c1414',SKULL,MUZZLE,6)
    p.bead(head(.51,.054,.059*s),(.019,.032,.004),'100f0e',SKULL,MUZZLE,14,9)
    ellipse=[]
    for j in range(39):
        t=j*tau/38
        a=.043*cos(t)
        b=.0185*sin(t)*(1.+.34*cos(t))
        u=.507+a*.917+b*.399
        h=.0561-a*.399+b*.917
        ellipse.append(skin.face(u,h,.0024,s))
    p.tube(ellipse,[.0029+.00195*sin(i*tau/38) for i in range(39)],'473732',SKULL,MUZZLE,6,cap=False)
    for i in range(25):
        t=p.random.uniform(.49,.589)
        q=p.random.uniform(-.047,.034)
        v=skin.face(t,q,.0006,s)
        if abs(v.z)<.024:continue
        w=v+Vector((.008*p.random.uniform(.3,1.27),-.007,.008*s))
        p.tube([v,w,w+Vector((.011,-.008,.011*s))],[.00061,.00033,.00016],'b9a17f',SKULL,BRISTLE,3)


def eyes(p,skin,s):
    # Globe recessed in a bony collar. Leave a dark limbus, tear duct,
    # horizontal pupil and a raised upper lid with its own blink weights.
    t,v=.151,.065
    center=head(t,v,.116*s)
    x=Vector((.919,.244,-.289*s)).normalized()
    y=Vector((-.211,.959,-.083*s)).normalized()
    normal=x.cross(y)*s
    def surface(a,b,w):
        return center+x*a+y*b+normal*w
    # Fit the iris, radial fibres and horizontal pupil to one corneal
    # surface. A separate, flat pupil cut through the eye in profile.
    ring=[];dye=[]
    spokes=[p.random.uniform(.73,1.14) for _ in range(26)]
    for w,h,c in [(.0264,.0196,'1e1715'),(.027,.02,'251c19'),(.026,.0193,'211915'),
                  (.023,.017,'1e1715'),(.018,.0142,'1b1411'),(.0164,.013,'382217'),
                  (.0156,.0119,'51311a'),(.0144,.0096,'452819'),(.0135,.0054,'502e1a'),
                  (.0125,.0044,'100d0b'),(.0112,.0038,'0c0a09'),(.006,.002,'0c0b09'),
                  (.00073,.00051,'0d0b0a')]:
        row=[]
        for i,k in enumerate(spokes):
            a=w*cos(i*tau/len(spokes))
            b=h*sin(i*tau/len(spokes))
            depth=-.0044 if not ring else .022*sqrt(max(.0,1-(a/.027)**2-(b/.020)**2))
            row.append(surface(a,b,depth))
            dye.append((*tint(rgb(c),k if .013<w<.017 else 1.),1.))
        ring.append(row)
    start=len(p.pos)
    p.seam(ring,eye,SKULL,GLINT,cap=True,reverse=s<0)
    p.rgba[start:]=dye
    for d in sides:
        lid=LID if d>0 else SKULL
        def arc(j,k):
            a=pi*(j/24)
            r=1+k*.464
            u=.0255*cos(a)*r
            h=(.0129 if d>0 else -.0104)*sin(a)*r
            depth=.022*sqrt(max(.012,1.-(u/.027)**2-(h/.02)**2))
            return surface(u,h,depth+.0038-.0013*k)
        edge=[arc(i,.0) for i in range(25)]
        p.tube(edge,[.0034+.0012*sin(pi*i/24) for i in range(25)],'241917',lid,MUZZLE,6)
        rows=[edge,[arc(i,.474) for i in range(25)],[arc(i,1.47) for i in range(25)]]
        for j,q in enumerate(rows[-1]):
            q.z=s*(skin.at(q.x,q.y)-.002)
        p.seam(rows,'56372a',SKULL,MUZZLE,closed=False,reverse=s*d>0)
        if d<0:continue
        for i in range(22):
            a=arc(i+2,.077)
            q=p.random.uniform(.006,.013)
            e=a+normal*q+Vector((-.003,-.002,0))
            p.tube([a,e,e+y*(q*.37)-x*.003],[.00086,.00059,.00014],mane,lid,LASH,4)
        p.tube([arc(i,.77) for i in range(2,22)],.0024,'32201b',SKULL,MUZZLE,5)


def ears(p,s):
    # A thin, concave pinna with a folded rim. The opening faces forward
    # and out, so the two ears can prick and swivel independently.
    base=Vector((1.011,1.768,.066*s))
    axis=Vector((.283,.938,.181*s)).normalized()
    out=Vector((-.45,-.062,s*.89)).normalized()
    forward=axis.cross(out).normalized()*s
    def point(h,u,d):
        return base+axis*h+out*u+forward*d
    sections=curve([(-.036,.016,.02),(.003,.029,.033),(.037,.041,.039),(.074,.042,.034),
                    (.106,.035,.025),(.145,.019,.016),(.173,.006,.007),(.18,.001,.003)],3)
    back=[];front=[];edges=[[],[]]
    for h,w,d in sections:
        row=[];inside=[]
        for i in range(19):
            u=(i/18-.5)*pi
            shift=step(.012,.053,h)*step(.18,.117,h)
            curl=cos(u)*shift
            bend=.005*sin(h*25)
            row.append(point(h,w*sin(u),bend-d*(cos(u)-.75*shift)))
            inside.append(point(h,w*sin(u)*.943,bend+d*(cos(u)-2.38*curl+.87*shift)))
        back.append(row)
        front.append(inside)
        for arr,j in zip(edges,[0,-1]):arr.append(row[j])
    p.seam(back,'513225',EAR,COAT,closed=False,reverse=s>0)
    p.seam(front,'745042',EAR,LINING,closed=False,reverse=s<0)
    for ring in edges:p.tube(ring,[.0021+.00198*sin(pi*j/(len(ring)-1)) for j in range(len(ring))],boot,EAR,LINING,6)
    for _ in range(43):
        h=p.random.uniform(.039,.133)
        u=p.random.choice(sides)
        w=.04*(1-.46*step(.07,.132,h))*u
        v=point(h,w,.017)
        p.tube([v,v+axis*.008-out*w*.25,v+axis*.017-out*w*.49+forward*.006],
               [.00091,.0006,.0001],'b09878',EAR,BRISTLE,3)


def hoof(p,s,fore):
    x,z=(.501,.167*s) if fore else (-.72,.171*s)
    dark='302a26'
    def section(x,h,w,d,l):
        return [(x+cos(tau*i/32)*d,h+l*cos(tau*i/32),z+w*sin(tau*i/32)) for i in range(32)]
    base=section(x+.01,.011,.071,.089,0)
    bottom=section(x+.011,.018,.072,.089,0)
    cap=section(x-.017,.099,.056,.064,.021)
    p.seam([base,bottom,section(x-.009,.073,.06,.073,.014),cap],
           '53483c',FOOT,HORN,cap=True,reverse=True)
    p.seam([section(x-.017,.095,.056,.066,.021),section(x-.019,.106,.056,.064,.022),
        section(x-.019,.119,.047,.049,.015)],'423732',FOOT,HORN,cap=True,reverse=True)
    rows=[]
    for i in range(36):
        a=(i/35-.5)*pi*1.624
        rows.append([(x+.008+(.089-r)*cos(a),h,z+(.07-r)*sin(a)) for h,r in
            [(.001,.002),(.002,-.001),(.012,-.001),(.014,.019),(.001,.019)]])
    p.seam(rows,'4b4740',FOOT,IRON,cap=True)
    for i in range(5):
        a=(i-2)*.49
        p.bead((x+.08*cos(a),.044,z+.067*sin(a)),(.0034,.0051,.0042),'5d5044',FOOT,IRON,6,4)
    # Short coronet hairs lie against the hoof. The longer fetlock
    # feather follows the pastern down, curling back towards the heel.
    for i in range(89):
        theta=p.random.uniform(0,tau)
        t=Vector((cos(theta),0,sin(theta)))
        length=.011+p.random.random()**2*.027
        start=Vector((x-.017,.115+.018*t.x,z))+t*.047
        p.tube([start,start+t*.011+Vector((.001,-.009,0)),start+t*.015+Vector((.006,-length,0))],
            [.0038,.0021,.00023],p.random.choice(['29221d','332721','392c25']),ANKLE,FRINGE,3)
    for i in range(41):
        a=p.random.uniform(1.717,4.565)
        length=p.random.uniform(.041,.084)
        q=Vector((x-.05+.05*cos(a),.21+p.random.random()*.038,z+.046*sin(a)))
        p.tube([q,q+Vector((-.015,-length*.39,.011*sin(a))),
                q+Vector((-.008,-length*.75,.013*sin(a))),q+Vector((.004,-length,.01*sin(a)))],
               [.0044,.004,.0021,.00018],'352820',ANKLE,FRINGE,3)


def build(p,src,include=True):
    skin=Skin(p,src)
    for s in sides:
        eyes(p,skin,s)
        lips(p,skin,s)
        ears(p,s)
        hoof(p,s,True)
        hoof(p,s,False)
    from manes import comb
    comb(p,skin)
    if include and not os.getenv("LOOSE"):
        from harness import fit
        fit(p,skin)
    return skin
