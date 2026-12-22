"""Wheelwright's shop. +X forward, +Y up, +Z to the driver's right."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).parent))
from market import *

oil='32251d'
steel='514b40'
ash='735235'
pine='96683e'
walnut='50331e'
post='be8a30'
lining='973e22'
nave='4c4238'


def spoke(p,a,b,r,c,kind=IRON,n=9):
    p.tube([a,b],r,c,0,kind,n)


def rivet(p,x,y,z,s=1,size=.013,c=steel):
    p.tube([(x,y,z-.009*s),(x,y,z+.003*s),(x,y,z+.009*s)],
            [size,size,size*.71],c,0,IRON,9)


def bind(p,line,b,h,c,kind,side=0,smooth=2):
    # Rectangular bent iron, spring or strap. 'side' is the binormal.
    pts=curve(line,smooth)
    rows=[]
    for j,q in enumerate(pts):
        tangent=(pts[min(j+1,len(pts)-1)]-pts[max(0,j-1)]).normalized()
        a=Vector((0,0,1) if side==0 else (1,0,0))
        v=tangent.cross(a).normalized()*(h*.5)
        u=v.cross(tangent).normalized()*(b*.5)
        rows.append([q+u,q+.934*u+.99*v,q-u+v,q-u-v,q+.99*u-.91*v])
    p.seam(rows,c,0,kind,cap=True)


def wheel(p,x,r,z,s,c,spokes=12,weight=1):
    """Segmented felloes, round-ended spokes, iron tyre and lynch pin."""
    k=weight
    tyre=.055*k
    hub=.091*k
    dish=.041*k
    phase=.138*x
    metal='423b34'
    def at(t,rad,h):
        return (x+cos(t)*rad,r+sin(t)*rad,z+h*s)
    for i in range(spokes):
        t=i*tau/spokes+phase
        near=at(t,hub*.81,dish)
        outer=at(t,r-.037,0)
        axis=(Vector(outer)-Vector(near)).normalized()
        u=Vector((-sin(t),cos(t),0))
        v=axis.cross(u)
        rows=[]
        for q,a,b in [(0,.028,.021),(.08,.034,.022),(.183,.028,.02),(.58,.021,.017),(.94,.022,.016),(1,.023,.017)]:
            center=Vector(near).lerp(Vector(outer),q)
            rows.append([center+u*(k*a*cos(tau*j/8))+v*(k*b*sin(tau*j/8)) for j in range(8)])
        p.seam(rows,c,0,SPOKE,cap=True)
    for i in range(spokes//2):
        t=phase-tau/spokes*.5
        a=t+2*i*tau/spokes+.002
        b=t+2*(i+1)*tau/spokes-.002
        rows=[]
        k0=tyre*.51
        f=r-.008
        for j in range(13):
            rows.append([at(lerp(a,b,j/12),f-u*k,d*k0) for d,u in
                [(1.,.004),(.88,.0),(-.91,.0),(-1.,.004),(-1.,.048),(-.84,.056),(.85,.056),(1.,.048)]])
        p.seam(rows,tint(rgb(c),.955+.09*p.random.random()),0,SPOKE,cap=True,reverse=s>0)
        for t in (a+.051,a+.13):
            rivet(p,*at(t,r-.036,k0),s,.0083*k)
    rows=[]
    for i in range(97):
        rows.append([at(i*tau/96,r-u*k,b*tyre) for b,u in
          [(.535,.004),(.475,0),(-.475,0),(-.535,.004),(-.531,.014),(.527,.014)]])
    p.seam(rows,metal,0,IRON,reverse=s>0)
    # A rounded nave narrowing at both ends.
    def hubpart(profile,hue,mat,n=24):
        p.tube([(x,r,z+u*k*s) for u,rad in profile],[rad*k for u,rad in profile],hue,0,mat,n)
    hubpart([(-.108,.066),(-.095,.071),(-.06,.084),(.028,.094),(.065,.093),(.086,.089),
             (.131,.075),(.156,.065),(.166,.061)],c,BOARD)
    for h,rad in [(-.079,.077),(.098,.087),(.147,.072)]:
        hubpart([(h-.014,rad*.96),(h-.013,rad),(h+.009,rad),(h+.012,rad*.95)],metal,IRON)
    hubpart([(.161,.049),(.189,.047),(.197,.035),(.199,.023)],steel,IRON,18)
    spoke(p,(x-.008,r+.062,z+.181*k*s),(x+.014,r-.065,z+.181*k*s),.0077*k,metal)
    p.bead((x-.009,r+.061,z+.181*k*s),.012*k,nave,0,IRON)


def axles(p,x,r,w,c):
    plank(p,(x,r,.0),(.125,.117,w*2-.211),c,BOARD,.014)
    spoke(p,(x,r,-w-.04),(x,r,w+.04),.048,steel,IRON,14)
    for s in sides:
        for zz in [.348,w-.151]:
            plank(p,(x,r,s*zz),(.141,.127,.046),steel,IRON,.005)
            rivet(p,x,r+.003,s*(zz+.022),s,.015)
        p.tube([(x,r,s*(w-.168)),(x,r,s*(w-.092))],.059,nave,0,IRON,15)


def handcart(p):
    for s in sides:
        wheel(p,0,.604,.774*s,s,'785232',12,.996)
        plank(p,(.826,.602,.496*s),(3.897,.105,.094),ash,BOARD,.007)
        start=len(p.pos)
        p.tube([(2.69,.602,.496*s),(2.81,.602,.496*s),(3.096,.602,.496*s),
                (3.125,.602,.496*s),(3.159,.602,.496*s)],
               [.051,.03,.027,.035,.026],walnut,0,BOARD,17)
        for x in [2.598,2.733]:
            plank(p,(x,.602,.496*s),(.036,.115,.104),forged,IRON)
        for j in range(3):
            y=.797+.156*j
            col=p.random.choice(['80512f','784d2d','98683d','80613d'])
            plank(p,(0,y,s*(.555+.036*j)),(2.07,.154,.034),col,BOARD,.006,pitch=s*.216)
            plank(p,(s*(1.015+.025*j),y,0),(.037,.151,1.08+j*.072),col,BOARD,.005,roll=-s*.139)
        for side in sides:
            for x in [.9*side]:
                plank(p,(x,.948,.627*s),(.067,.621,.048),walnut,BOARD,.006,pitch=s*.216)
                for j in range(3):rivet(p,x,.797+.156*j,s*(.621+.036*j),s,.013)
                plank(p,(x,1.171,.675*s),(.084,.049,.058),forged,IRON,pitch=s*.216)
                plank(p,(x,.727,.582*s),(.083,.074,.059),forged,IRON,pitch=s*.216)
            x=.86
            plank(p,(x,.304,.505*s),(.061,.595,.063),walnut,BOARD,.005,roll=-.173)
            plank(p,(x-.052,.035,.505*s),(.077,.071,.074),forged,IRON,.004)
        bind(p,[(.385,.55,.496*s),(.455,.538,.496*s),(.904,.207,.506*s)],.045,.019,forged,IRON)
        for x in [.17,.31,-.129]:
            plank(p,(x,.607,.496*s),(.047,.128,.112),forged,IRON)
        # Ring in the side for securing a rope or a cover.
        for x in [-.79,.786]:
            z=.686*s
            p.tube([(x+.046*cos(i*tau/19),1.043+.048*sin(i*tau/19),z+.009*sin(i*tau/19)) for i in range(20)],
                   .006,steel,0,IRON,6,cap=False)
            rivet(p,x,1.089,z,s,.017)
    axles(p,0,.604,.774,ash)
    for j in range(8):
        plank(p,(0,.68,(j-3.5)*.136),(2.1,.071,.133),p.random.choice([ash,pine,'805631']),BOARD)


def wagon(p):
    # Hub height compensates for the smaller steerable front wheels.
    axles(p,-.973,.636,.769,ash)
    plank(p,(0,.65,0),(2.71,.123,.123),walnut,BOARD)
    lathe(p,[(.571,.16),(.582,.186),(.634,.21),(.68,.21),(.699,.19)],steel,IRON,21,x=.976)
    lathe(p,[(.639,.281),(.667,.279),(.684,.253),(.698,.22)],'714d32',BOARD,28,x=.976)
    for s in sides:
        # Bolster supporting the rack.
        plank(p,(s*.975,.743,0),(.147,.109,1.23),'604425',BOARD,.01)
        plank(p,(0,.77,s*.347),(2.856,.135,.11),walnut,BOARD,.011)
        for x in [-1.239,-.74,.81,1.302]:
            plank(p,(x,.769,s*.343),(.06,.148,.127),forged,IRON)
        for j in range(3):
            plank(p,(0,.967+j*.164,s*(.533+j*.062)),(2.654,.17,.036),
                  ['795733','92663e','805332'][j],BOARD,.007,pitch=s*.363)
            plank(p,(s*(1.302+.009*j),.967+j*.164,0),(.039,.162,1.05+j*.118),
                  ['865d3b','805330','815638'][j],BOARD,.007)
        for x in [-1.21,-.515,.361,1.173]:
            plank(p,(x,1.094,s*.614),(.058,.747,.041),walnut,BOARD,.007,pitch=.363*s)
            for j in range(3):rivet(p,x,.967+j*.164,s*(.604+j*.061),s,.012)
            plank(p,(x,1.383,s*.721),(.071,.064,.053),forged,IRON,pitch=.363*s)
            plank(p,(x,.843,s*.524),(.069,.07,.058),forged,IRON,pitch=.363*s)
        plank(p,(0,1.381,s*.681),(2.711,.045,.066),ash,BOARD,.006)
        for x in [-.737,.731]:
            bind(p,[(x-.051,1.4,.673*s),(x,1.459,.684*s),(x+.051,1.402,.675*s)],.019,.008,steel,IRON,0,5)
        for x in [.744,1.133]:
            plank(p,(x,1.292,s*.384),(.078,.406,.1),walnut,BOARD)
        plank(p,(.936,1.439,s*.366),(.505,.089,.055),walnut,BOARD)
    for j in range(9):plank(p,(0,.857,(j-4)*.111),(2.61,.062,.108),ash,BOARD)
    # A high transverse seat and footboard.
    for j in range(3):plank(p,(.939+(j-1)*.144,1.51,0),(.141,.059,1.33),ash,BOARD)
    plank(p,(1.463,.96,0),(.267,.043,1.136),walnut,BOARD)
    for s in sides:
        bind(p,[(1.534,.959,s*.436),(1.541,.893,s*.436),(1.266,.733,s*.436),(.967,.719,s*.436)],.047,.027,steel,IRON)



def turntable(p):
    axles(p,.976,.519,.769,ash)
    for s in sides:
        # A pair of shafts and a swingletree. Traces reach the collar.
        bind(p,[(.988,.602,s*.493),(1.416,.627,s*.519),(1.731,.751,s*.598),
                (2.27,.832,s*.564),(3.616,.867,s*.464),(3.731,.879,s*.463)],.071,.069,ash,BOARD,0,6)
        for x,y,z in [(1.26,.616,.501),(1.311,.623,.51),(2.141,.821,.581),(3.58,.86,.468),(3.628,.87,.466)]:
            plank(p,(x,y,s*z),(.026,.085,.089),steel,IRON)
    spoke(p,(1.798,.72,-.539),(1.798,.72,.539),.0358,walnut,BOARD,14)
    for s in sides:spoke(p,(1.798,.72,s*.49),(1.798,.72,s*.564),.043,steel,IRON,14)
    p.pos=[(x-.976,z,y) for x,z,y in p.pos]


def cartage():
    model('barrow',29700,2820,False)(handcart)
    model('wain',17300,1780,False,False)(wagon)
    model('shafts',4600,801,False,False)(turntable)
    for name,r in [('hindwheel',.636),('forewheel',.519)]:
        @model(name,6700,916,False,False)
        def one(p):
            wheel(p,0,r,0,1,ash,12 if r>.6 else 10,1.066)
            p.pos=[(x,z,y-r) for x,z,y in p.pos]


if __name__=='__main__':
    empty()
    catalogue.clear()
    cartage()
    sys.modules["wheels"]=sys.modules[__name__]
    from kuglepost import letters
    letters()
    save(sys.argv[-1])
