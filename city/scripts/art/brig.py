"""The merchantman off Brogade in Holm's view from Gammelholm.
Metres. The water is at Y=0, bow towards +X, quay to port (-Z).
"""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from boats import *
from rigging import swinging
from cargo import ensign

pitch='302a26'
wales='232327'
gilt='cb9954'
spar='b58954'
ivory='e2d4b8'
running='97744d'
fall='423328'
half=14.


def rail(x):
    a=x/half
    return 2.693+.427*a*a+.185*a**4-.097*a


def breadth(x):
    t=min(1.,abs(x/half))
    if x<0:return 3.632-1.397*t**2.91
    return .081+3.551*(1.-t**2.672)**.673


def side(x,y,s,d=0):
    """A round forefoot, broad shoulders and a tuck under the stern."""
    t=x/half
    q=1-step(-1.47,1.34,y)
    if x<0:
        z=breadth(x)*(1.-q*(.188+.784*t**4))
        x+=q*1.637*t**4
    else:
        z=breadth(x)*(1.-q*(.187+.251*t**4))
        x-=q*1.093*t**4
    return Vector((x,y,(z+d)*s))


def planking(p,low):
    stations=[-14,-13,-10,-6,0,4,8,10,12,13,13.675,14]
    if not low:stations=sorted(stations+[i+.5 for i in range(-14,14)]+[13.89])
    # Carvel planking. In the distance keep the broad pale strake and dark
    # sheer intact, all the way round the turn of the bow.
    bands=[(-4.15,-3.3,'684535'),(-3.3,-2.682,'503b2e'),(-2.682,-1.646,'2d2828'),
           (-1.646,-.969,ivory),(-.969,0,'242427')]
    for s in sides:
        for i,(l,h,c) in enumerate(bands):
            courses=1 if low else max(2,round((h-l)/.212))
            kind=BAND if c==ivory else STRAKE
            for k in range(courses):
                a,b=lerp(l,h,k/courses),lerp(l,h,(k+1)/courses)
                profile=[(a,0),(b,0)] if low else [(a,0),(a+.014,.008),(b-.017,.011),(b,0)]
                rows=[[side(x,rail(x)+dy,s,d) for dy,d in profile] for x in stations]
                p.seam(rows,'b3a68e'if kind==BAND else c,0,kind,closed=False,reverse=s>0,
                       uv=[(x*.636,dy)for x in stations for dy,d in profile],
                       shades=[.954+.038*cos(.62*x+i+k)+.045*sin(k*7.23) for x in stations for _ in profile])
        p.seam([[side(x,rail(x)+h,s,d)for h,d in [(-.933,-.124),(0,-.124),(0,.0)]]
                for x in stations],'765033',0,DECK,closed=False,reverse=s<0)
        p.seam([[side(x,rail(x)-.914,s,-.046),(x,rail(x)-.845,0)]
                for x in stations],drift,0,SLAT,closed=False,reverse=s>0)
        edges=[(0,-.037,.237,.124,spar),(-.195,.017,.089,.056,gilt),
               (-.916,.046,.16,.139,wales),(-1.692,.051,.172,.158,wales)]
        for y,z,w,h,c in edges[:1 if low else 4]:
            beam(p,[side(x,rail(x)+y,s,z)for x in stations],w,h,c,RAIL)
        if low:continue
        # Fitted stanchions and a narrow rope ladder at the waist.
        for x in range(-13,14):
            z=s*(breadth(x)-.155)
            plank(p,(x,rail(x)-.476,z),(.124,.876,.151),oak,DECK,0)
        for j in range(7):
            y=2.283-.279*j
            beam(p,[side(x,y,s,.095)for x in (-.642,.345)],.207,.083,drift)
        for x in (-.584,.288):
            cable(p,[side(x,y,s,z)for y,z in [(2.644,-.176),(2.784,-.121),(2.784,.086),
                  (2.678,.159),(2.185,.159),(1.135,.159),(.497,.159)]],.033,hemp)
        # Drainage slots under the rail.
        for x in (-12.4,-9.6,-7.3,-4.556,-1.8,1.65,4.2,6.1,8.2,10.65):
            beam(p,[side(t,rail(t)-.812,s,.023)for t in (x-.163,x+.163)],.072,.081,'1c1715')
        # A few broken, nearly horizontal scrapes at chafing points.
        for centre in (-10.683,-5.271,-.532,.341,4.217,9.522):
            for j in range(4):
                x=centre+p.random.uniform(-.234,.151)
                w=p.random.uniform(.075,.421)
                y=rail(x)-p.random.uniform(1.16,1.509)
                dy=p.random.uniform(-.041,.047)
                thick=p.random.uniform(.012,.026)
                rows=[[side(x+w*t,y+dy*t+thick*r*k,s,.018)for k in sides]
                      for t,r in [(0,.257),(.174,.609),(.423,1),(.561,.513),(.682,.667),(1,.24)]]
                p.seam(rows,p.random.choice(['b47d51','cfad89','966947']),0,STRAKE,
                       closed=False,reverse=s>0)
    # Stem, rudder and painted transom.
    beam(p,[(side(half,y,1).x,y,0)for y in (-1.104,-.46,.0,.724,1.37,3.519)],
         .247,.265,pitch,RAIL,True)
    rows=[[side(-half,y,s)for s in sides]for y in (-.741,0,.643,.999,1.455,2.466,rail(-half))]
    p.seam(rows,wales,0,STRAKE,closed=False)
    beam(p,[(-14.18,3.24,0),(-14.135,1.486,0),(-13.321,.034,0),(-13.173,-.443,0)],
         .212,.382,oak,RAIL,True)
    beam(p,[(-14,rail(-14),s*2.227)for s in sides],.237,.131,spar)
    if low:return
    for y,c in [(1.715,gilt),(2.444,ivory),(3.102,gilt)]:
        beam(p,[(-14.086,y+.045*abs(z),z)for z in (-2.23,-1,0,1,2.23)],.142,.092,c)
    for j in range(-2,3):
        z=j*.784
        y=2.058+.044*abs(z)
        plank(p,(-14.149,y,z),(.098,.519,.667),drift,DECK)
        plank(p,(-14.206,y,z),(.057,.425,.598),'293234',LEAD)
        plank(p,(-14.246,y,z),(.057,.454,.034),gilt,RAIL,0)
        plank(p,(-14.247,y,z),(.057,.035,.614),gilt,RAIL,0)
    for s in sides:
        # Short painted scroll on the quarter, with a bright rail above.
        line=[side(t,rail(t)-dy,s,.057)for t,dy in
              [(-14,.392),(-13.42,.253),(-12.99,.558),(-13.42,.721),(-13.71,.579),(-13.57,.417)]]
        p.tube(line,[.044,.063,.071,.056,.084,.103],gilt,0,RAIL,7,3)


def deck(p,low):
    # A companion abaft the main and the ship's boat over the hatch.
    plank(p,(-9.183,2.361,0),(4.532,.846,3.14),oak,SLAT,0)
    plank(p,(-9.183,2.811,0),(4.821,.162,3.316),spar,DECK,0)
    plank(p,(-9.15,3.041,0),(2.342,.364,1.543),'6a4e32',SLAT,0)
    plank(p,(.943,2.107,0),(4.735,.613,2.517),oak,DECK,0)
    for s in sides:
        path=[]
        for i in range(-6,7):
            a=i/6
            r=.973*(1-.977*abs(a)**2.4)**.797
            x=1.156+a*3.108
            h=3.283+.296*a*a
            path.append([(x,2.447+.24*a*a,s*.013),(x,2.533+.24*a*a,s*r*.73),
                         (x,h,s*r),(x,h,s*(r-.05)),(x,2.669+.24*a*a,s*.013)])
        p.seam(path,wales,0,DECK,closed=False,reverse=s>0)
        beam(p,[row[2]for row in path],.093,.079,ivory,DECK)
        if low:continue
        for x in (-10.72,-9.71,-8.712,-7.711):
            plank(p,(x,2.397,1.583*s),(.667,.474,.092),pitch,DECK,0)
            plank(p,(x,2.404,1.632*s),(.579,.382,.036),'453d34',LEAD,0)
            for k in (-1,1):
                plank(p,(x+.125*k,2.404,1.662*s),(.029,.428,.035),spar,DECK,0)
        for x in (-9.91,-9.21,-8.51):
            plank(p,(x,3.221,.355*s),(.574,.045,.541),'3a3532',LEAD,0)
        for x in (-.459,1.154,2.812):
            cable(p,[(x,2.169,1.243*s),(x,3.082,1.061*s),(x,3.477,.943*s),(x,3.348,0)],
                  .038,hemp,smooth=3)
            beam(p,[(x,3.164,0),(x,3.164,.846*s)],.217,.063,spar)
    if low:return
    for x in (-12.08,11.67):
        y=rail(x)
        for s in sides:
            z=(breadth(x)-.06)*s
            for off in (-.104,.104):
                plank(p,(x+off,y+.088,z),(.092,.261,.183),pitch,DECK)
            # Short splice to the first point of the live line in harbour.ts.
            if s<0:
                plank(p,(x*.906,y-.457,z*.65),(.204,.805,.212),oak,SLAT)
                cable(p,[(x*.906,y-.174,z*.65),(x*.95,y+.092,z*.86),(x,y+.108,z-.151)],.032,hemp)
    for s in sides:
        for x in (-11.342,-6.11,-2.134,4.124,8.094,10.584):
            z=(breadth(x)-.304)*s
            for dx in (-.22,.22):plank(p,(x+dx,rail(x)-.241,z),(.191,1.149,.222),oak,SLAT)
            beam(p,[(x+dx,rail(x)+.197,z)for dx in (-.491,.491)],.19,.137,pitch)


def bow(p,low):
    p.tube([(9.184,2.079,0),(14,3.54,0),(18.641,4.995,0)],[.211,.243,.149],spar,0,DECK,9)
    p.tube([(16.884,4.572,.189),(22.783,6.657,.189)],[.144,.082],spar,0,DECK,8)
    beam(p,[(14,1.195,0),(14.617,2.181,0),(15.846,3.281,0),(16.443,4.217,0)],
         [.245,.486,.417,.193],.278,wales,RAIL,True,2)
    for s in sides:
        cable(p,[(14,.694,.116*s),(18.53,4.968,.09*s),(22.671,6.602,.191)],.047,pitch)
        cable(p,[(11.16,2.522,2.204*s),(17.927,4.775,0)],.034,fall)
        beam(p,[(11.374,2.866,2.21*s),(13.79,3.029,.405*s),(16.42,4.217,.108*s)],
             .113,.14,gilt,RAIL,k=3)
        beam(p,[(9.507,2.65,1.727*s),(10.858,3.161,3.536*s)],.297,.338,oak)
        if low:continue
        x=15.67
        p.tube([(u,v,.186*s)for u,v in [(13.91,1.433),(14.564,2.41),(x,3.271),
            (16.248,3.804),(16.221,4.04),(15.946,3.98),(16.039,3.755)]],
            [.028,.058,.081,.088,.077,.055,.113],gilt,0,RAIL,8,3)
    if low:return
    for x in (11.94,13.821,14.427,14.538,14.674,15.857,17.119,18.439,18.582):
        y=3.54+.312*(x-14)
        p.tube([(x-.043,y-.014,0),(x+.043,y+.014,0)],.283 if x<16 else .225,pitch,0,RAIL,11)
    # A stock anchor secured to the starboard cathead and the rail.
    p.tube([(9.362,1.13,3.422),(10.822,2.477,3.49)],.097,wrought,0,LEAD,8)
    beam(p,[(10.65,2.32,2.59),(10.65,2.32,4.336)],.172,.152,drift)
    for i in sides:
        x,y=9.504-.597*i,1.181+.626*i
        p.tube([(9.336,1.1,3.419),(9.282-.397*i,1.023+.38*i,3.425),(x,y,3.438)],
               [.123,.109,.094],wrought,0,LEAD,8,3)
        p.seam([[(x,y,3.265),(x,y,3.59),(x+.451,y+.41,3.432)],
                [(x+.061,y-.061,3.265),(x+.061,y-.061,3.59),(x+.481,y+.38,3.432)]],
               wrought,0,LEAD,cap=True)
    cable(p,[(10.736,3.268,3.477),(10.81,2.394,3.504),(10.718,3.24,3.359)],.061,hemp)
    cable(p,[(9.263,2.861,2.967),(9.25,1.153,3.585),(9.391,1.037,3.42),
             (9.415,2.904,2.774)],.039,running,smooth=3)


def shrouds(p,low,at,x,h):
    for s in sides:
        top=Vector(at(h+1.092,.153*s))
        # The lower deadeyes stand on the channel, outside the bulwark.
        feet=[]
        for i in (0,2,5)if low else range(6):
            u=x+.325-.627*i
            a=side(u,rail(u)-.293,s,.383)
            b=a.lerp(top,.073)
            feet.append(a)
            cable(p,[a if low else b,top],.046 if low else .033,pitch,n=4)
            if low:continue
            c=a.lerp(top,.019)
            foot=side(u-.227,rail(u)-1.346,s,.032)
            bend=side(u-.136,rail(u)-.913,s,.058)
            beam(p,[foot,bend,a,c],.117,.067,wales,LEAD,True)
            p.tube([foot,foot+Vector((0,.0,.079*s))],.059,'57493e',0,LEAD,7)
            # Three holes in each deadeye. The lanyard turns out over the
            # rim of each hole and back towards the other block.
            for o in (c,b):
                p.tube([(o.x,o.y,o.z+.074*k)for k in sides],.157,pitch,0,DECK,11)
                p.tube([(o.x,o.y,o.z+.086*k)for k in sides],.121,'875b36',0,DECK,11)
            for j in (-1,0,1):
                ends=[]
                for o,v in ((c,1),(b,-1)):
                    hole=o+Vector((.068*j,(.031 if j else -.051)*v,s*.091))
                    p.mesh([hole+Vector((.035*cos(k*pi/3),.035*sin(k*pi/3),0))for k in range(6)],
                           [(0,1,2,3,4,5)],'231c16',0,DECK,reverse=s<0)
                    arc=[hole,hole+Vector((0,.022*v,.041*s)),hole+Vector((0,.097*v,.048*s))]
                    ends.extend(arc if v>0 else reversed(arc))
                cable(p,ends,.019,hemp,n=5)
        a=side(x-3.546,rail(x-3.546)-.161,s,.421)
        beam(p,[a]+feet[::-1],.497,.142,wales,RAIL)
        cable(p,[a,at(h+9.04,.104*s)],.042,pitch,n=4)
        cable(p,[a,at(h+14.662,.046*s)],.033,fall,n=4)
        for u in (-.667,.478):
            cable(p,[(at(h)[0]+u,h,1.248*s),at(h+9.862,.117*s)],.032,pitch,n=4)
        if low:continue
        for j in range(32):
            t=.11+.0238*j
            q,b=[v.lerp(top,t)for v in [feet[0],feet[-1]]]
            cable(p,[q,q.lerp(b,.48)-Vector((0,.042,0)),b],.017,'685340',n=3)
        for pos in feet[::2]:
            cable(p,[pos,at(h-.201,s*1.194)],.022,running,n=4)


def mast(aft,y,z=0):
    x=-4.254 if aft else 6.873
    r=.067 if aft else .049
    return x-r*(y-2),y,z


def yard(p,low,at,i,y,w,angle,aft):
    """A braced yard. Loose folds between the gaskets of the lower courses."""
    origin=Vector(at(y))+Vector((.382,0,0))
    v=Vector((sin(angle),.019*cos(i),cos(angle)))
    front=Vector((v.z,0,-v.x))
    q=w*.914
    p.tube([origin+v*a*w for a in (-1,-.815,0,.815,1)],
           [w*r for r in (.009,.014,.026,.014,.009)],'624633',0,DECK,6 if low else 11)
    for s in sides:
        tip=origin+v*w*.965*s
        cable(p,[tip,at(y+2.874,.066*s)],.036,fall,n=4)
        # Fore braces lead aft, the main braces forward except the lower one.
        brace=(-12.46,3.034,s*2.49)if aft and i==0 else mast(not aft,y-2.612,s*.117)
        cable(p,[tip,brace],.031,fall,0 if low else .162,n=4)
        if low:continue
        p.tube([origin+v*a*w*s for a in (.908,.945)],.019*w,pitch,0,RAIL,9)
        p.bead(tip,(.103,.175,.1),oak,0,DECK,7,5)
        cable(p,[tip,origin+v*(.53*w*s)-Vector((0,.766,0)),origin-Vector((0,.371,0))],
              .018,pitch,smooth=4,n=4)
    ties=8-i
    radius=(.341,.278,.171)[i]
    cloth=[]
    rings=ties*(2 if low else 6)
    for k in range(rings+1):
        u=k/rings
        t=2*u-1
        ease=sin(pi*u)**.43
        gather=sin(pi*ties*u)**2
        r=radius*(.21+ease*(.73+.24*gather+.095*cos(39*u)))
        # One course hangs loose to starboard, gathered more tightly to
        # port. The other sails sit in irregular bundles along their yards.
        drop=.119*ease
        if i==0 and not aft:
            drop+=ease*(.526+.112*gather+.299*cos(11*t)+.18*t+
                       1.643*exp(-16*(t-.343)**2)+.364*exp(-13*(t+.572)**2))
        centre=origin+v*q*t+front*.105
        n=6 if low else 13
        row=[]
        for j in range(n):
            a=tau*j/n
            rad=r*(1+.127*cos(a*3+u*28)+.097*sin(6*a+u*47))
            row.append(centre+front*(rad*cos(a)+(.113+.065*sin(33*t))*drop)+
                       Vector((0,(rad+drop*.5)*sin(a)-drop*.5-.132*r,0)))
        cloth.append(row)
        if not low and k%6==0 and 0<k<rings and drop<.55:
            cable(p,row+[row[0]],.036,running,n=4)
    p.seam(cloth,('d7c09c','c7aa83','b59878')[i],0,SAIL,cap=True)


def spars(p,low,aft):
    def at(y,z=0):return mast(aft,y,z)
    h=17.61 if aft else 16.08
    for l,r,u,v,c in [(1.736,h-.257,.336,.231,spar),(h-.257,h+1.431,.254,.198,wales),
            (h+1.392,h+9.084,.188,.132,'c7985d'),(h+9.084,h+9.987,.148,.113,pitch),
            (h+9.953,h+16.458,.113,.057,'ae7f4e')]:
        p.tube([at(l),at(r)],[u,v],c,0,DECK,8 if low else 14)
    for y,r in [(h,.857),(h+1.257,.371),(h+9.079,.356),(h+16.422,.129)]:
        plank(p,at(y),(r*1.72,.198,r*3.054),wales,RAIL,0)
    if not low:
        for y in (2.577,3.483,4.041,6.83,9.663,12.832,h-.413,h+.637,h+1.061):
            p.tube([at(y-.066),at(y+.066)],.382-.0067*y,pitch,0,RAIL,11)
        for s in sides:
            beam(p,[at(h-1.534,.166*s),at(h,1.091*s)],.203,.163,pitch,RAIL)
            for k in (-.556,0,.556):
                plank(p,(at(h)[0]+k,h+.292,1.179*s),(.084,.606,.095),oak,SLAT,0)
            plank(p,(at(h)[0],h+.604,1.179*s),(1.397,.088,.096),pitch,RAIL,0)
            cable(p,[at(2.304,.473*s),at(h,1.043*s),at(h+8.984,.177*s)],.023,running,n=4)
    shrouds(p,low,at,at(2)[0],h)
    for i,dy in enumerate((-2.563,2.486,8.243)):
        w=(7.081,6.317,4.383)[i]*(1 if aft else .959)
        yard(p,low,at,i,h+dy,w,.603-.034*i+.08*aft,aft)


def canvas_panel(p,low,point,count,colour):
    """Keep the sewn panels joined even after simplification. Heavier hems,
    corner patches and a band of weathering where the cloth lies bundled."""
    m=9 if low else 31
    n=2 if low else 6
    rows=[];weights=[];uv=[];shades=[]
    for i in range(n*count+1):
        k=i//n
        u=i/(n*count)
        seam=sin(pi*(i%n)/n)
        row=[]
        for j in range(m+1):
            v=j/m
            a=point(u,v)
            a.z+=.047*seam*sin(pi*v)
            row.append(a)
            weights.append(.894*sin(pi*u)*sin(pi*v))
            uv.append((.563*i/n,a.y))
            colour_shift=.047*cos(7*k)+.053*seam-.131*exp(-18*v)
            patch=min(u,1-u)+v<.254 or v>.839+min(u,1-u)
            shades.append(.96+colour_shift-(.154 if patch else 0)+.03*sin(i*.37+j*.623))
        rows.append(row)
    start=len(p.pos)
    p.seam(rows,colour,0,SAIL,closed=False,uv=uv,shades=shades)
    swinging(p,start,weights)
    if low:return
    for t in (0,1):
        cable(p,[point(t,j/m)for j in range(m+1)],.047,hemp)
        cable(p,[point(j/count,t)for j in range(count+1)],.049,hemp)


def canvas(p,low):
    # Forward stays and halyards pass over the bowsprit and jib boom.
    for x,y,z,h in [(14.312,3.654,0,17.42),(18.398,4.931,0,22.58),
                    (22.649,6.613,.189,25.986),(22.686,6.617,.189,31.814)]:
        cable(p,[(x,y,z),mast(False,h)],.049 if h<20 else .037,pitch,n=4)
    for h,v in [(17.41,3.61),(24.977,17.02),(26.968,24.78),(32.712,30.507)]:
        cable(p,[mast(True,h),mast(False,v)],.039,fall,0 if low else .143,n=4)
    # The jib has been partly lowered down the outer stay.
    tack=Vector((22.607,6.667,.188))
    clew=Vector((9.127,5.383,.312))
    head=tack.lerp(Vector(mast(False,25.986)),.489)
    def jib(u,v):
        a=tack.lerp(clew,u).lerp(head,.978*v)
        fold=sin(pi*v)
        a.x+=u*fold*(1.482+.37*sin(8*v)+.14*sin(23*v-3*u))
        a.y-=(.804+.107*sin(17*u))*sin(pi*u)*(1-v)+.473*u*fold
        a.z+=(1-v)*(.227*sin(27*u+7*v)+1.559)*sin(pi*u)
        a.z+=u*fold*(.92+.183*cos(19*v+9*u)+.088*cos(42*v-7*u))
        return a
    canvas_panel(p,low,jib,15,'efd6ae')
    if not low:
        for j in range(13):
            at=jib(0,j/12)
            p.tube([at+Vector((.109*k,.094*k,0))for k in sides],.073,'987450',0,CORD,7)
    for s in sides:
        cable(p,[clew,(4.641,2.842,3.15*s)],.036,running,.36 if not low else 0,n=4)
    # Boom, peak and throat of the gaff. Brails gather the leech partway
    # towards the mast, leaving some air in the lower folds.
    heel=Vector(mast(True,4.057))
    boom=Vector((-15.158,4.569,.473))
    throat=Vector(mast(True,10.113))
    peak=Vector((-12.034,13.314,.251))
    for a,b in [(heel,boom),(throat,peak)]:
        p.tube([a,b],[.156,.098],spar,0,DECK,7 if low else 11)
        cable(p,[b,mast(True,17.057)],.035,fall,n=4)
    for s in sides:
        cable(p,[boom,(-13.748,3.23,.439*s)],.036,running,n=4)
    cable(p,[throat.lerp(peak,.619),mast(True,17.936),mast(True,3.182,.341)],.036,running,n=4)
    def gaff(u,v):
        a=heel.lerp(boom,.903*u).lerp(throat.lerp(peak,u),v)
        gather=sin(pi*v)
        a.x+=u*(2.127+.443*sin(11*v-1.6))*gather+.133*sin(26*v-13*u)*gather
        a.y+=.152*u*sin(v*17)*gather-.253*sin(u*pi)*(1-v)
        a.z+=.238*sin(pi*u)*sin(v*16+u*5)*(1-v)+.732*sin(pi*u)*gather+.207*u*sin(25*v)*gather
        return a
    canvas_panel(p,low,gaff,12,'d9bb8f')
    for v in (.412,.674):
        cable(p,[gaff(j/15,v+.173*(1-j/15))+Vector((0,.0,.094))for j in range(16)],.043,running,n=4)
    ensign(p,peak)
    if not low:
        for i in range(9):hoop(p,*mast(True,4.27+i*.663),.376,.376,.029,hemp,CORD,14,5)


def merchant(p,low=False):
    planking(p,low)
    deck(p,low)
    bow(p,low)
    for aft in (False,True):spars(p,low,aft)
    canvas(p,low)


if __name__=='__main__':
    empty()
    model('merchant',42200,7150,False,False,proxy=True)(merchant)
    save(sys.argv[-1])
