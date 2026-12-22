"""Model goods in shop coordinates. Y is height, the customer is at -Z.
Use the same per-vertex colour and area occlusion bake as the figures."""
import json,sys,os
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from sewing import *
from mathutils import Matrix

OAK,WICKER,LEAF,ROOT,MEAT,BONE,IRON,BRASS,GLAZE,LINEN,SCALE,PAPER,GLASS,WAX,PLAIN,GRAIN,BARK,CUT,STRIPE = range(19)
LEATHER,ENAMEL,BOARD,SPOKE = range(19,23)
hemp='b89d75'
forged='453b30'
catalogue={}
rays=int(os.environ.get('RAYS','16'))
seed=160
here=Path(__file__).parent


def model(name,near,far,centre=True,ground=True,proxy=False):
    """Decorate a model function with triangle counts for its two levels."""
    def bake(fn):
        rng=seed+sum(map(ord,name))
        p=Pattern(rng)
        fn(p)
        coords=np.array(p.pos)
        lo=coords.min(axis=0)
        hi=coords.max(axis=0)
        start=(lo+hi)*.5 if centre else np.zeros(3)
        start[2]=lo[2] if ground else 0
        p.pos=coords-start
        catalogue[name]=[round(v,5) for v in (hi-lo)[[0,2,1]]]
        full=p.object(name,rays)
        full.data.calc_loop_triangles()
        if proxy:
            # At a distance thin disconnected parts can collapse to shards.
            # Author the silhouette and register both at the same origin.
            shell=Pattern(rng)
            fn(shell,True)
            shell.pos=np.asarray(shell.pos)-start
            low=shell.object(name+'_far',max(4,rays//3))
            low.data.calc_loop_triangles()
            if far and len(low.data.loop_triangles)>far:
                simplified=reduce(low,far,name+'_reduced')
                bpy.data.objects.remove(low,do_unlink=True)
                simplified.name=simplified.data.name=name+'_far'
        elif far>0:reduce(full,far,name+'_far')
        count=len(full.data.loop_triangles)
        if count>near:
            close=reduce(full,near,name+'_near')
            bpy.data.objects.remove(full,do_unlink=True)
            close.name=name
            close.data.name=name
        print(name,count,'source triangles,',catalogue[name],flush=True)
        return fn
    return bake


def save(path):
    dest=Path(path).resolve()
    for obj in bpy.context.scene.objects:
        obj.data.validate()
        obj.data.update()
    dest.with_suffix('.json').write_text(json.dumps(catalogue,indent=2)+'\n')
    export(dest)


def swivel(p,start,centre,yaw=0,pitch=0,roll=0):
    # Rotate just the most recently modelled pieces around a local origin.
    from mathutils import Euler
    pivot=Vector(centre)
    m=Euler((pitch,yaw,roll),'YXZ').to_matrix()
    for j in range(start,len(p.pos)):
        x,z,y=p.pos[j]
        a,b,c=pivot+m@(Vector((x,y,-z))-pivot)
        p.pos[j]=(a,-c,b)


def hoop(p,x,y,z,w,d,r,colour=hemp,kind=WICKER,n=30,seg=6):
    p.tube([(x+w*sin(a),y,z+d*cos(a)) for a in (i*tau/n for i in range(n+1))],
           r,colour,0,kind,seg,cap=False)


def plank(p,at,dims,c,kind=OAK,bevel=.004,yaw=0,pitch=0,roll=0):
    h,w,d=dims[1]*.5,dims[0]*.5,dims[2]*.5
    b=min(h*.44,w*.44,d*.44,bevel)
    x,y,z=at
    rows=[]
    if b==0:
        start=len(p.pos)
        p.seam([[(x+i*w,y+dy,z+j*d) for i,j in [(1,1),(1,-1),(-1,-1),(-1,1)]]
                for dy in [-h,h]],c,0,kind,cap=True)
        if yaw or pitch or roll:swivel(p,start,at,yaw,pitch,roll)
        return
    for dy,k in [(-h,b),(-h+.29*b,.29*b),(-h+b,0),(h-b,0),(h-.29*b,.29*b),(h,b)]:
        row=[]
        for i,j in [(1,1),(1,-1),(-1,-1),(-1,1)]:
            v=[(x+i*(w-b*1.5),y+dy,z+j*(d-k)),(x+i*(w-k),y+dy,z+j*(d-b*1.5))]
            row.extend(v if i==j else reversed(v))
        rows.append(row)
    start=len(p.pos)
    p.seam(rows,c,0,kind,cap=True)
    if yaw or pitch or roll:swivel(p,start,at,yaw,pitch,roll)


def lathe(p,profile,c,kind,n=32,x=0,z=0,irregular=0):
    rows=[]
    for j,(y,w) in enumerate(profile):
        row=[]
        for i in range(n):
            t=tau*i/n
            a=w*(1+irregular*(.71*sin(5*t+y*1.26)+.43*sin(8*t+z*.13)+.29*cos(3*t+y*3.1)))
            row.append((x+a*sin(t),y,z+a*cos(t)))
        rows.append(row)
    p.seam(rows,c,0,kind,cap=True)


def leaf(p,base,end,bend,width,green,n=12,ribs=True):
    base,end,bend=Vector(base),Vector(end),Vector(bend)
    tangent=(end-base).normalized()
    sideways=tangent.cross(Vector((0,1,0)))
    if sideways.length<.05:sideways=Vector((1,0,0))
    up=sideways.cross(tangent).normalized()
    sideways.normalize()
    rows=[]
    shades=[]
    for i in range(n+1):
        f=i/n
        q=f*(1-f)
        v=base.lerp(end,f)+bend*(4*q)
        w=width*(.054+.94*sin(f*pi)**.57)*(.916+.136*cos(f*21))
        row=[]
        for j in range(7):
            t=j/3.-1.
            depth=w*(.24*abs(t)+.21*cos(f*10+t*3)*abs(t))
            row.append(v+sideways*t*w+up*depth)
            shades.append(.83+.25*(1-f)+p.random.uniform(-.121,.092))
        rows.append(row)
    p.seam(rows,green,0,LEAF,closed=False,shades=shades)
    if ribs:
        p.tube([r[3]+up*.0004 for r in rows],[.003*(1-.95*i/n) for i in range(n+1)],
               mix(green,'c3c77a',.51),0,LEAF,4,cap=False)


def wicker(p,w,d,h):
    n=48
    rows=[]
    def spot(t,y,dr=0):
        q=y/h
        r=.716+.284*sin(q*1.28)
        return ((w*r+dr)*sin(t),y,(d*r+dr)*cos(t))
    for j in range(9):rows.append([spot(i*tau/n,h*j/8) for i in range(n)])
    p.seam(rows,'816042',0,WICKER)
    p.ellipse([(0,.001,0,w*.7,d*.7),(0,.009,0,w*.73,d*.73)],'775031',0,WICKER,24)
    for i in range(0,n,2):
        t=i*tau/n
        p.tube([spot(t,j*h/4,.003) for j in range(5)],.0042,'835d36',0,WICKER,5,cap=False)
    depth=round(h/.0097)
    for j in range(depth+1):
        y=j*h/depth
        pts=[spot(i*tau/n,y,.0027+.0041*(-1)**(i+j)) for i in range(n+1)]
        p.tube(pts,.00482 if j not in [0,depth] else .0067,p.random.choice(['996336','ae8254','b29159']),0,WICKER,4,cap=False)
    for y in [h,h-.013]:hoop(p,0,y,0,w+.003,d+.003,.0056,'ad8050',WICKER,36)


def cabbage(p,x,y,z,radius,phase):
    rnd=p.random
    p.bead((x,y+radius*.98,z),(radius*.94,radius*.92,radius*.98),'abc469',0,LEAF,22,12)
    for i in range(18):
        t=phase+i*2.39996323
        green=mix('456238','c6cb78',i/18)
        rows=[]
        shades=[]
        for j in range(12):
            f=j/11
            a=lerp(-1.22,lerp(.514,1.74,i/18),f)
            row=[]
            for k in range(11):
                u=(k-5)/5
                ang=t+u*(.24+.56*sin(f*2.88))+.186*sin(f*3.7)
                flap=(.038*sin(13*u+phase)+.081*cos(8*u+i))*step(.6,1,f)
                r=radius*(1.243-.012*i+.012*sin(9*u+f*6)+flap+u**2*.035)
                lift=f**3*(1.-i/18)*1.1
                w=r*(cos(a)+.21*lift)
                h=r*(sin(a)-.17*lift-.13*u*u)
                row.append((x+w*sin(ang),y+radius*.96+h,z+w*cos(ang)))
                shades.append(.88+.154*f+.077*cos(15*u-7*f)+rnd.uniform(-.06,.08))
            rows.append(row)
        p.seam(rows,green,0,LEAF,closed=False,shades=shades)
        if i<9:
            p.tube([row[5] for row in rows],[radius*.038*(1-.89*j/11) for j in range(12)],
                   mix(green,'dbd699',.61),0,LEAF,4,cap=False)


def vegetables():
    @model('cabbage',2430,260)
    def model_head(p):
        cabbage(p,0,0,0,.104,.276)

    @model('radishes',5600,925)
    def bowl(p):
        wicker(p,.222,.174,.098)
        for i in range(28):
            r=sqrt(i/28)
            a=i*2.4
            x=.172*r*sin(a)
            y=.136-.041*r*r
            z=.124*r*cos(a)
            hue=p.random.choice(['994536','843f37','a44736','c45a4c','964631'])
            p.bead((x,y,z),(.031,.035,.03),hue,0,ROOT,9,5)
            if i%2==0:
                p.tube([(x,y+.027,z),(x+.012,y+.044,z+.013),(x+.025,y+.06,z+.005)],
                       [.006,.003,.0004],'eeddba',0,ROOT,4)
        for i in range(19):
            a=2.4*i
            x,z=.154*sin(a),.117*cos(a)
            leaf(p,(x,.124,z),(1.54*x,.143+.036*sin(11*a),1.63*z),(.016,.054,.03),.023,
                 p.random.choice(['507038','657339','6c8646']),7,False)

    @model('leeks',3900,610)
    def leeks(p):
        for i in range(9):
            x=.035*(i%3-1)
            y=.026+.031*(i//3)
            z=p.random.uniform(-.054,.031)
            a=(.218+x*.23,y,z+x)
            b=(-.059,y+.025,z+x*1.1)
            p.tube([a,(.196,y,z+x),(.127,y,z+x),b],[.011,.023,.014,.017],'dbd39b',0,ROOT,9)
            p.tube([b,(-.112,y+.025,z+x*1.16)],.016,'859343',0,LEAF,8)
            for k in range(3):
                leaf(p,(-.1,y+.026,z+x*1.16),(-.295+.045*sin(i*k),.023+.065*(i//3),x+z+.054*cos(k*8+i)),
                   (0,.056,-.014*k),.016,p.random.choice(['758648','395a31','4e713d']),7,False)
            p.tube([a,(.236,y,z+x),(.248,y-.009,z+x+.01)],[.006,.002,.0005],hemp,0,WICKER,4)
        for x in [.034,.044,.055]:
            p.tube([(x,.061+.077*sin(t),.086*cos(t)) for t in (tau*i/20 for i in range(21))],
                   .0031,hemp,0,WICKER,5,cap=False)

    @model('roots',4900,710,proxy=True)
    def roots(p,low=False):
        if low:
            p.ellipse([(0,0,0,.159,.145),(0,.12,0,.228,.203),(0,.132,0,.216,.19),
                       (0,.081,0,.184,.174)],'996336',0,WICKER,16)
        else:wicker(p,.228,.203,.127)
        for i in range(21):
            sign=1 if i%2 else -1
            x=.077*sign+.021*sin(i*38.1)
            y=.12+.032*(i//7)
            z=(i%7-3)*.039+p.random.uniform(-.011,.011)
            c=p.random.choice(['ae5823','c76926','b65f20','dd9839','c17225'])
            if low:
                p.tube([(x+sign*.061,y,z),(x+sign*.039,y+.004,z),
                       (x-sign*.121,y+.016,z+.014)],[.016,.025,.007],c,0,ROOT,4)
                if i%2:
                    p.tube([(x+sign*.054,y,z),(x+sign*.113,y+.049,z),
                            (x+sign*.191,y+.072+.031*sin(i*3),z+.033)],[.004,.026,.008],'637833',0,LEAF,4)
                continue
            p.tube([(x+sign*.063,y,z),(x+sign*.053,y+.005,z),
                    (x,y+.004,z),(x-sign*.103,y+.013,z+.008),(x-sign*.143,y+.012,z+.018)],
                   [.017,.023,.022,.008,.0018],c,0,ROOT,9)
            if i%2:
                for k in range(3):
                    leaf(p,(x+sign*.061,y,z),(x+sign*.189,y+.074+.031*sin(i*3),z+.061*cos(k*5+i)),
                         (-.014,.042,.005),.014,'637833',7,False)

    @model('braid',3600,530,False)
    def onion_line(p):
        p.tube([(0,.005,0),(.008,.272,.009),(-.013,.61,0)],.008,'806035',0,WICKER,6)
        for i in range(16):
            t=i*2.41
            r=p.random.uniform(.027,.043)
            x=r*.86*sin(t)
            z=r*.86*cos(t)
            y=.045+i*.03
            c=p.random.choice(['dbb170','b27b40','cd9656','d0ae7c'])
            p.bead((x,y,z),(r,.94*r,r),c,0,ROOT,12,8)
            p.tube([(x,y+.025,z),(x*.4,y+.045,z*.4),(.008,y+.093,0)],[.012,.006,.003],
                    'b69859',0,WICKER,6)
            for j in range(3):
                p.tube([(x,y-.85*r,z),(x+.012*sin(j*6.28/3),y-1.28*r,z+.008*cos(j*6.28/3))],
                        [.004,.0004],hemp,0,WICKER,4)
        for i in range(3):hoop(p,0,.526+i*.008,0,.021,.021,.0031,hemp,WICKER,16)


def produce():
    sys.modules["market"]=sys.modules[__name__]
    empty()
    catalogue.clear()
    vegetables()
    from trade import provisions,seafood
    provisions()
    seafood()
    from dealer import thrift,portage
    thrift()
    portage()
    save(sys.argv[-1])


if __name__=='__main__':produce()
