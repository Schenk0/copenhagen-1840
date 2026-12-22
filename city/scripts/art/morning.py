"""Loose flowers and food at the Wednesday markets. The waist-shaped
stands and shallow trays follow Sally Henriques' 1844 view of Højbro Plads."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *
from pier import wash

REEDS=26
petals=27
green=['516530','304223','667237','748341','526536','394b2b']
roses=['bf4250','a8323c','dc7476','efaaa0','bb3c40','f7e1ba','d27666','d9989e']
colours=['b28d5a','ae754b','876b46','c59662','915e40','a27850']


def osier(p,w,d,h,low=False,handle=False):
    """Split willow over heavier vertical stakes. The two-ply lip
    wraps the ends of the stakes above the finer field of weaving."""
    n=16 if low else 44
    def point(a,y,r=0):
        k=.731+.297*sin(y/h*1.83)
        return sin(a)*(k*w+r),y,cos(a)*(k*d+r)
    rows=[]
    for y in [0,.38*h,.75*h,h]:
        rows.append([point(i*tau/n,y)for i in range(n)])
    p.seam(rows,'ad7f51',0,REEDS)
    p.ellipse([(0,.005,0,w*.74,d*.74),(0,.021,0,w*.744,d*.744)],'86603d',0,REEDS,n)
    hoop(p,0,h,0,w*1.015,d*1.015,.009,'97673d',WICKER,n,5)
    if handle:
        grip=[(w*1.014*cos(i*pi/18),h+sin(i*pi/18)*d*1.074,.031*cos(i*pi/18))
              for i in range(19)]
        p.tube(grip,[.013*(1+.124*cos(i*.43))for i in range(19)],'a6774d',0,WICKER,6 if low else 11)
        if not low:
            for j in range(2):
                loop=[]
                for i in range(153):
                    a=i*pi/152
                    t=a*58+pi*j
                    loop.append((cos(a)*(w*1.014+.012*sin(t)),h+sin(a)*(d*1.074+.012*sin(t)),.031*cos(a)+.012*cos(t)))
                p.tube(loop,.0022,hemp,0,WICKER,4,cap=False)
    if low:return
    for i in range(0,n,3):
        p.tube([point(i*tau/n,h*j/6,.004)for j in range(7)],.006,
               p.random.choice(colours),0,WICKER,5,cap=False)
    for y in [.012,.029,h*.69,h-.014]:
        k=.732+.297*sin(y/h*1.83)
        hoop(p,0,y,0,w*k+.002,d*k+.002,.0056,'8f663e',WICKER,n,5)
    for i in range(2):
        rim=[]
        for j in range(189):
            a=tau*j/188
            b=a*35+pi*i
            rim.append(point(a,h+.0074*cos(b),.0076*sin(b)))
        p.tube(rim,.00385,'c69b68',0,WICKER,5,cap=False)


def side_basket(p,low=False):
    # A pair of hemp lashings draw the handle against the wagon's side rail.
    start=len(p.pos)
    osier(p,.317,.186,.216,low,True)
    p.ellipse([(0,.124,0,.266,.158),(0,.211,0,.292,.172)],'5d6734',0,LEAF,17)
    for i in range(5):
        x=(i%3-1)*.178+(.086 if i>2 else 0)
        z=-.063 if i<3 else .067
        y=.168+.018*i
        if low:p.bead((x,y+.07,z),(.096,.077,.089),'92a158',0,LEAF,7,5)
        else:cabbage(p,x,y,z,.082,i)
    swivel(p,start,(0,0,0),pitch=.188)
    p.pos=[(x,z+.201,y-.37) for x,z,y in p.pos]
    for s in sides:
        line=[(s*.091,.052,.059),(s*.098,.078,.018),(s*.11,.092,-.088),
            (s*.051,.048,-.177),(.046*s,.001,-.209),(.031*s,-.013,-.156),
            (.082*s,.041,-.027),(.097*s,.055,.059)]
        p.tube(line,.0096,'b49369',0,WICKER,5,1 if low else 3)


def stand(p,low=False):
    profile=[(.0,.212),(.014,.229),(.044,.229),(.134,.197),(.196,.171),
             (.303,.158),(.379,.168),(.434,.198),(.471,.216),(.483,.213)]
    lathe(p,profile,'8b603a',REEDS,14 if low else 34,irregular=.025)
    if low:return
    for i in range(26):
        a=tau*i/26
        for offset in (-.023,.022):
            line=[]
            for h,r in profile:
                k=a+offset*cos(h*3.1)+h*.15
                line.append(((r+.004)*sin(k),h,(r+.005)*cos(k)))
            p.tube(line,.0061,p.random.choice(colours),0,WICKER,6)
    for y,r in [(.014,.224),(.041,.225),(.173,.186),(.217,.172),(.318,.168),(.46,.22),(.479,.217)]:
        hoop(p,0,y,0,r,r,.0084,'a1774b',WICKER,31)


def stool(p,low=False):
    # A portable board stool. The legs are cut away along the bottom,
    # leaving four feet. A wedge through each end secures the stretcher.
    bevel=.0 if low else .003
    plank(p,(0,.382,0),(.532,.046,.236),'ac8152',OAK,bevel)
    for s in sides:
        for i in sides:
            plank(p,(.198*s,.066,.082*i),(.042,.14,.061),'835935',OAK,bevel,roll=.184*s)
        plank(p,(.162*s,.239,0),(.042,.258,.225),'95683f',OAK,bevel,roll=.184*s)
        if not low:
            plank(p,(.219*s,.276,.016),(.014,.108,.029),'68432c',OAK,.002,roll=.048*s)
            for i in sides:
                p.bead((.154*s,.406,.078*i),(.005,.002,.005),'544438',0,IRON,9,4)
    plank(p,(0,.276,0),(.462,.056,.079),'714730',OAK,bevel)


def flower(p,at,r,dye,low=False,full=False,seed=0):
    """Open corollas, conical buds and uneven cups of overlapping petals."""
    x,y,z=at
    start=len(p.pos)
    phase=sin(seed*47.55)
    if low:
        lathe(p,[(y-r*.582,r*.349),(y,r),(y+r*.371,r*.921),(y+r*.486,r*.591)],
              dye,petals,5,x=x,z=z)
    else:
        count=15 if full else 8
        for i in range(count):
            angle=2.39996323*i+phase
            f=i/count
            scale=r*(1.-f*.685)
            row=[]
            for j in range(4):
                t=j/3
                ring=[]
                for a in [-1,0,1]:
                    b=angle+a*(.57 if full else .398)*(.796+.204*t)
                    h=y+r*(-.53+f*.79+.946*t-.19*t*t+.123*cos(i*7.7+t))
                    if full:h+=t*r*(.272+.407*f)
                    w=scale*(.176+.91*t-.235*a*a*t**2)
                    if full:w+=r*(.137*sin(t*pi)-.051*cos(i*2.7))
                    ring.append((x+w*sin(b),h+r*.141*abs(a)*t,z+w*cos(b)))
                row.append(ring)
            p.seam(row,mix(dye,'88292d' if full else 'b7874b',.13*f),0,petals,closed=False)
        if not full:p.bead((x,y+.238*r,z),(.31*r,.233*r,.31*r),'db982e',0,ROOT,7,3)
        else:p.bead((x,y+.708*r,z),(.254*r,.294*r,.27*r),mix(dye,'682330',.27),0,petals,7,4)
    swivel(p,start,at,seed*.243,.552*cos(seed*1.13),.537*sin(seed*2.1))


def blossom(p,low=False,kind=0):
    rng=p.random
    if kind==2:
        w,d,h=.133,.12,.143
    else:
        w,d,h=.326,.291,.147
        osier(p,w,d,h,low)
        p.ellipse([(0,.096,0,.285,.25),(0,.176,0,.296,.257),(0,.269,0,.189,.16)],
                  '434825',0,LEAF,16)
    n=17 if kind==2 else 69
    for i in range(n):
        k=math.sqrt((i+.261)/n)
        t=2.39996323*i
        r=rng.uniform(.028,.051)*(.683 if kind==2 else 1)
        full=kind!=1 and i%7<5
        hue=rng.choice(roses if full else ['f5edd2','e9d8bd','e9b755','f4e4d7','fee4a5','aea3b9'])
        y=h+(.097 if kind==2 else .164)*sqrt(1-.99*k*k)+rng.uniform(.027,.089)
        x,z=sin(t)*w*k,cos(t)*d*k
        at=(x,y,z)
        if not low:
            p.tube([(x*.14,-.132 if kind==2 else .106,z*.14),(x*.215,.023 if kind==2 else .12,z*.215),
                    (x*.57,y*.72,z*.57),at],[.0036,.0031,.0027,.0025],green[i%6],0,LEAF,5)
            if i%2==0:
                t1=t+.773
                leaf(p,(x*.3,y*.49,z*.3),(x+.085*sin(t1),y-.058,z+.091*cos(t1)),
                    (.006,.042,-.01),.024,green[(i+2)%6],5,False)
        if not low or i%3!=0:
            flower(p,at,r if not low else r*1.372,hue,low,full,i+phase_seed(kind))
    if kind==2:
        for j in range(4):
            hoop(p,0,.023+j*.007,0,.029,.028,.004,'bd9363',WICKER,12)
        return
    if low:return
    for i in range(22):
        t=i*tau/22
        x=sin(t)
        z=cos(t)
        leaf(p,(x*.237,.168,z*.176),(x*rng.uniform(.36,.429),rng.uniform(.057,.188),z*.361),
             (.03*cos(t),.086,.024*sin(t)),rng.uniform(.023,.055),green[i%6],8,False)


def phase_seed(kind):
    return [1.01,2.52,4.16][kind]


def eggs(p,low=False):
    osier(p,.257,.206,.143,low,True)
    p.ellipse([(0,.078,0,.21,.17),(0,.124,0,.237,.183)],'98794a',0,WICKER,18)
    rng=p.random
    for i in range(47):
        t=i*2.399963
        q=sqrt(i/47)
        x=.215*sin(t)*q
        z=.161*cos(t)*q
        y=.151+.047*(1-q*q)+.006*sin(t*7)
        size=rng.uniform(.0193,.025)
        c=rng.choice(['fbecd2','efdbbe','faf0cd','d7b086','d7a977','f2ebde'])
        start=len(p.pos)
        if low:p.bead((x,y,z),(.026,.029,.023),c,0,BONE,5,3)
        else:
            p.ellipse([(x,y+size*h,z,size*w,size*w) for h,w in
                [(-1.26,.084),(-1.18,.434),(-.924,.732),(-.51,.94),(-.13,1),(.48,.924),
                 (.94,.697),(1.24,.381),(1.348,.115)]],c,0,BONE,12)
        swivel(p,start,(x,y,z),t,.913*cos(t*4),.757*sin(17*t))
    if low:return
    for i in range(68):
        t=i*tau/68
        r=rng.uniform(.151,.236)
        p.tube([(r*sin(t),.128,r*.764*cos(t)),(r*sin(t+.362),.137,r*.817*cos(t+.362)),
            (r*sin(t+.524),rng.uniform(.134,.179),r*.81*cos(t+.524))],.0018,'d9b677',0,WICKER,4,cap=False)


def greens(p,low=False):
    osier(p,.371,.342,.421,low)
    p.ellipse([(0,.231,0,.322,.292),(0,.348,0,.344,.301)],'657040',0,LEAF,14)
    def head(x,y,z,r,i):
        if low:p.bead((x,y+r,z),(r,r,r),'97a459',0,LEAF,9,5)
        else:cabbage(p,x,y,z,r,i*2.471)
    for i in range(7):
        a=tau*i/7
        r=.103+.008*cos(i*7.7)
        head(.256*sin(a),.313,.236*cos(a),r,i)
    for i in range(3):
        a=tau*i/3+.429
        head(.117*sin(a),.417,.109*cos(a),.101+.011*sin(9*i),i)


def tubers(p,low=False):
    wash(p,0,0,0,.286,.257,low)
    p.ellipse([(0,.103,0,.241,.241),(0,.261,0,.246,.246)],'88643b',0,ROOT,13)
    for i in range(56):
        t=i*2.399963
        q=sqrt(i/56)
        x=.244*sin(t)*q
        z=.244*cos(t)*q
        y=.249+.10*(1-q**1.5)+.011*sin(t*7)
        c=p.random.choice(['ac8146','956a37','ba8f56','b18453','ae7e4c'])
        start=len(p.pos)
        p.bead((x,y,z),(.052+.011*sin(3*t),.032,.035),c,0,ROOT,6 if low else 12,3 if low else 7)
        if not low:
            for j in range(i%3+2):
                u=t+3.1*j
                p.bead((x+.036*sin(u),y+.023,z+.021*cos(u)),.0037,'705139',0,ROOT,5,3)
        swivel(p,start,(x,y,z),t*.407,.613*cos(7*t),.471*sin(11*t))


def asparagus(p,low=False):
    osier(p,.33,.238,.132,low)
    for j in range(5):
        cx=(j%3-1)*.172+.043*(j//3)
        cy=.119+.135*(j//3)
        start=len(p.pos)
        for i in range(21):
            t=2.399963*i
            q=sqrt(i/21)*.072
            x=cx+sin(t)*q
            y=cy+cos(t)*q
            z=.183+p.random.uniform(-.031,.02)
            c=p.random.choice(['e6d5aa','ebd7a5','e4d8ac','d5d595'])
            if low and i<13:continue
            p.tube([(x,y,-.178),(x,y,.0),(x+.006,y,z-.049),(x+.006,y,z-.018),(x,y+.003,z)],
                   [.017,.015,.013,.012,.004],c,0,ROOT,5 if low else 10)
            if low:continue
            p.bead((x+.002,y+.003,z-.014),(.011,.013,.025),'ac9b63',0,LEAF,7,5)
            for g in range(6):
                a=tau*g/6
                p.tube([(x+.011*sin(a),y+.011*cos(a),z-.028),(x+.009*sin(a),y+.009*cos(a),z-.012)],
                     [.005,.001],'d0bc7f',0,ROOT,4)
        for z in (-.101,.051):
            for d in [0,.007]:
                p.tube([(cx+.088*cos(i*tau/19),cy+.086*sin(i*tau/19),z+d) for i in range(20)],
                       .005,'8e6e3e',0,WICKER,5)
        swivel(p,start,(cx,cy,0),sin(j*.75)*.07,-.066-.028*j)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('trestle',1168,210,False,False,True)(stool)
    model('stand',4622,395,False,False,True)(stand)
    model('wicker',4713,403,False,False,True)(lambda p,low=False:osier(p,.288,.184,.128,low,True))
    model('roseTray',19777,1474,False,False,True)(blossom)
    model('daisies',12913,1004,False,False,True)(lambda p,low=False:blossom(p,low,1))
    model('posy',6841,913,False,False,True)(lambda p,low=False:blossom(p,low,2))
    model('eggs',7737,991,False,False,True)(eggs)
    model('greens',14681,1307,False,False,True)(greens)
    model('potatoes',8466,1053,False,False,True)(tubers)
    model('asparagus',10162,988,False,False,True)(asparagus)
    model('barrelBasket',9246,833,False,False,True)(side_basket)
    save(sys.argv[-1])
