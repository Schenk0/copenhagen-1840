"""Small things a walker can inspect inside the exchange and shops."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *

calf='674222'
walnut='60371f'
gold='c69b52'
paper='d1bd98'


def folios(p,low,folio):
    rnd=p.random
    bindings=['95552e','775040','245451','943b26','83643d','ad7135','584430','b48c65','394338']
    # Uninterrupted runs of one title, followed by loose volumes.
    dims=[]
    for group in range(6):
        copies=rnd.choice([1,1,1,2,3,4])
        h=rnd.uniform(.234,.313)*folio
        d=h*rnd.uniform(.613,.73)
        w=rnd.uniform(.029,.053)
        c=rnd.choice(bindings)
        for k in range(copies):
            dims.append((w,h,d,c,rnd.uniform(0,.012),k))
    width=sum(d[0] for d in dims)
    l=-width*.5
    for j,(w,h,d,c,z,k) in enumerate(dims):
        x=l+w/2
        l+=w+.0012
        start=len(p.pos)
        z=z-.072
        goldmark='c6a265' if j%3 else 'a68c55'
        # The convex back and its gilt bands use the same profile. A flat
        # ribbon suffices where the back of the tooling is never visible.
        if low:
            plank(p,(x,h/2,z+d/2),(w-.001,h,d),c,LEATHER,0)
        else:
            plank(p,(x,h/2,z+d/2),(w-.007,h-.009,d-.012),'c6b28a',PAPER,.0019)
            for s in sides:
                plank(p,(x+s*(w*.5-.00193),h/2,z+d/2),(.0038,h,d),c,LEATHER,0)
        steps=4 if low else 9
        def arc(y,b=1,off=0,left=0,right=1):
            angles=[pi*(left+(right-left)*i/steps-.5) for i in range(steps+1)]
            return [(x+w*b*sin(a)*.51,y,z+.0045-w*b*cos(a)*.291-off) for a in angles]
        profile=[(0,1),(h,1)] if low else [(0,.97),(.004,1.02),(.01,1),(h-.009,1),(h-.003,1.02),(h,.953)]
        p.seam([arc(y,b) for y,b in profile],c,0,LEATHER,cap=True,reverse=True)
        for hpart in [.058,.103,.321,.549,.661,.848,.909]:
            r=.00097 if hpart in [.058,.848] else .00134
            levels=[(-1,.00096),(1,.00096)] if low else [(-1,.00026),(0,.00161),(1,.00026)]
            p.seam([arc(h*hpart+r*v,1.019,s) for v,s in levels],goldmark,0,PLAIN,closed=False,reverse=True)
        label='793a2d' if c in ['245451','775040','394338'] else '473021'
        p.seam([arc(h*y,1.01,.00073,.169,.831) for y in [.69,.82]],label,0,LEATHER,closed=False,reverse=True)
        if not low:
            for k in range(3):
                half=.159+.031*cos(j*2.7+.61*k)
                p.seam([arc(h*(.727+.036*k)+v*.00132,1.021,.0014,.5-half,.5+half)
                        for v in sides],goldmark,0,PLAIN,closed=False,reverse=True)
        if j==0 or j==len(dims)-1:
            swivel(p,start,(x,0,0),0,0,.048 if j==0 else -.048)


def papers():
    @model('calf',7300,1360,proxy=True)
    def bound(p,low=False):folios(p,low,1)

    @model('volumes',7940,1560,proxy=True)
    def lying(p,low=False):folios(p,low,.792)

    @model('ledger',4300,397)
    def ledger(p):
        for s in sides:
            h=.043 if s>0 else .024
            plank(p,(s*.117,.004,0),(.235,.008,.307),walnut,LEATHER)
            # Unequal thickness on the two sides. Antique laid paper at
            # the gutter rises into a curl near the sewing of the spine.
            def top(x,z):return .013+h*(1-exp(-11*x))+.015*sin(pi*x)+.0023*cos(z*5.2+x*7)
            rows=[]
            for j in range(27):
                x=j/26
                rows.append([(s*.223*x,.009+(top(x,t)-.009)*k,t*.148) for t,k in
                             [(1,0),(1,.982),(.979,1),(.48,1),(0,1),(-.49,1),(-.98,1),(-1,.993),(-1,0)]])
            # Fit the ink to the open pages rather than stretching lines
            # across a flat plane above the curved gutter. Fold the UVs at
            # the cut edges to leave the fore-edge and page block clean.
            uv=[]
            ts=[1,1,.979,.48,0,-.49,-.98,-1,-1]
            for j in range(len(rows)):
                uv.extend([(.5+s*.5*j/26,.5+.5*t) for t in ts])
            p.seam(rows,paper,0,25,cap=True,uv=uv,reverse=s>0)
            for j in range(7):
                x=j/7
                p.tube([(s*.223,.009+(top(1,z)-.009)*x,z*.148)for z in (-1,0,1)],.00058,'9d835f',0,PAPER,4)
        p.tube([(0,.017,.145),(-.022,.031,.067),(-.027,.036,-.1),(-.039,.028,-.147),(-.045,.009,-.163)],
               .00247,'922b21',0,LINEN,6,2)

    @model('inkstand',2460,371,centre=False)
    def inkstand(p):
        plank(p,(0,.011,0),(.216,.022,.121),walnut,OAK,.009)
        for z in sides:
            for x in sides:
                lathe(p,[(0,.009),(.007,.012),(.011,.008)],gold,BRASS,11,.092*x,.046*z)
        for s in sides:
            x=s*.05
            lathe(p,[(.022,.037),(.029,.039),(.04,.034),(.056,.035),(.064,.037),
                   (.067,.026),(.082,.024),(.084,.02),(.066,.019)],'84a9a0',GLASS,10,x)
            hoop(p,x,.078,0,.025,.025,.0028,gold,BRASS,22)
            lathe(p,[(.061,.019),(.067,.021)],'161310',GLASS,20,x)
            if s<0:
                lathe(p,[(.082,.031),(.087,.033),(.093,.029),(.099,.018),(.104,.007),
                    (.116,.009),(.119,.004)],gold,BRASS,20,x)

    @model('quill',1072,0,centre=False,ground=False)
    def quill(p):
        # Split nib and the cut edges of a trimmed flight feather.
        def shaft(y):
            return (-.025*(y/.255)**2,y,.017*(y/.255)**2)
        p.tube([shaft(.012+.252*i/18) for i in range(19)],
               [.0033-.0028*i/18 for i in range(19)],'e1cf9f',0,BONE,8)
        p.tube([(0,0,0),(.0006,.004,0),shaft(.012)],[.00063,.0017,.00327],'312721',0,PLAIN,8)
        for s in sides:
            for j in range(26):
                y=.097+j*.006
                rows=[]
                for a in range(3):
                    t=y+.006*a*.5
                    x,_,z=shaft(t)
                    w=.026*sin((t-.094)/.168*pi)**.65
                    w*=p.random.uniform(.929,1.012)
                    r=w*s*(.67 if s>0 else 1)
                    rows.append([(x+k*r*.901,t+(k*.48+.126*k*k)*w,z+.437*k*r-.005*k*k) for k in [0,.45,1]])
                p.seam(rows,'ecdfc8' if s>0 else 'dfcec1',0,PAPER,closed=False)

    @model('ink',3700,510,centre=False)
    def pen(p):
        inkstand(p)
        def centre(t):
            return (.039+.136*t-.032*t*t,.042+.253*t,.003+.055*t*t)
        p.tube([centre(t/16)for t in range(17)],[.0018*(1-t/21)for t in range(17)],'e5d7af',0,BONE,6)
        for s in sides:
            for start,end in [(.272,.512),(.515,.648),(.65,.931),(.936,1.021)]:
                rows=[]
                for i in range(11):
                    t=start+(end-start)*i/10
                    x,y,z=centre(t)
                    w=.023*max(0,sin((t-.272)*4.22))**.61
                    rows.append([(x-w*f*s*.6,y+w*f*.517,z+w*f*s*.91-.0036*f*f)for f in (0,.39,.69,1)])
                p.seam(rows,'ecdfc8' if s>0 else 'dfcec1',0,PAPER,closed=False)

    @model('bell',1621,221)
    def bell(p):
        lathe(p,[(0,.047),(.003,.051),(.008,.051),(.016,.043),(.022,.038),(.051,.031),
               (.065,.021),(.068,.025),(.074,.022),(.076,.009)],'c89c54',BRASS,36)
        for y,r in [(.012,.045),(.032,.036),(.037,.035)]:
            hoop(p,0,y,0,r,r,.0015,gold,BRASS,24)
        lathe(p,[(.073,.011),(.086,.015),(.089,.013),(.093,.008),(.132,.009),
                 (.151,.016),(.163,.012),(.166,.005)],'56311f',OAK,20)


def cakes():
    @model('biscuits',4852,534)
    def biscuits(p):
        lathe(p,[(0,.109),(.006,.111),(.009,.121),(.019,.147),(.023,.16),(.028,.16),
              (.031,.156),(.024,.141),(.014,.108),(.014,.01)],'d6c5a5',GLAZE,35)
        hoop(p,0,.031,0,.151,.151,.0019,'285586',ENAMEL,41)
        for layer,n,r in [(0,8,.094),(1,5,.06),(0,1,0),(2,2,.034)]:
            for i in range(n):
                t=i*tau/n+.117*layer
                x,z=r*sin(t),r*cos(t)
                y=.014+layer*.024+p.random.random()*.004
                colour=p.random.choice(['bb732a','cf913f','b47538','cf8735'])
                lathe(p,[(y,.025),(y+.006,.032),(y+.014,.033),(y+.022,.028),
                      (y+.023,.022),(y+.026,.019),(y+.026,.006)],colour,GRAIN,14,x,z,.05)
                for k in range(3):
                    a=k*tau/3+4.12*i
                    p.bead((x+.014*sin(a),y+.025,z+.014*cos(a)),(.0038,.0017,.007),
                           'f1cb93',0,ROOT,6,4)
                p.bead((x,y+.026,z),(.005,.003,.006),'60260e',0,GLAZE,6,4)

    @model('oranges',7195,840)
    def oranges(p):
        lathe(p,[(0,.091),(.009,.124),(.019,.14),(.049,.163),(.074,.191),
               (.074,.182),(.043,.144),(.022,.105)],'914527',GLAZE,33)
        hoop(p,0,.071,0,.188,.188,.004,'dcad6f',GLAZE,40)
        for j,r,n in [(0,.12,10),(0,.045,4),(1,.082,7),(1,0.,1),(2,.036,3)]:
            for i in range(n):
                a=tau*i/n+j*.423
                x,z=r*sin(a),r*cos(a)
                y=.054+j*.056+.57*r*r+p.random.uniform(-.003,.003)
                w=p.random.uniform(.032,.038)
                p.bead((x,y,z),(w,w*.966,w),'d1801c' if i%2==0 else 'c26411',0,ROOT,12,8)
                p.bead((x,y+w*.958,z),(.006,.002,.006),'604420',0,BARK,5,4)
                if i%5==1:leaf(p,(x,y+.93*w,z),(x+.043,y+.014,z+.038),(.017,.017,0),.009,'534f1d',8,False)


def drapery():
    @model('bolts',4210,651,centre=True)
    def bolts(p):
        for j in range(5):
            n=5-j
            for i in range(n):
                h=.051+j*.077
                x=(i-(n-1)*.5)*.095
                z=p.random.uniform(-.031,.031)
                c=p.random.choice(['8a5439','4b5946','bf995e','755a41','9e764e','baa683',
                                   '65544e','534937','472c24','8b4e3b'])
                p.tube([(x,h,z-.299),(x+.005,h+.005,z),(x,h,z+.288)],.046,c,0,LINEN,14)
                p.tube([(x,h,z-.303),(x,h,z-.296)],.037,c,0,LINEN,14)
                p.tube([(x,h,z-.31),(x,h,z-.298)],.014,'493729',0,WICKER,11)
                for v in [-.231,.192]:
                    p.tube([(x,h,z+v-.003),(x,h,z+v+.003)],.047,'c6a76c',0,WICKER,12)
        for l in range(2):
            c='925942' if l==0 else 'dfcab1'
            p.tube([(.009+l*.014,.035,-.171),(.126,.021,-.228),(.247,.008,-.271)],.004,c,0,LINEN,8)


def lamps():
    @model('lampChimney',3060,471)
    def glassware(p):
        lathe(p,[(.002,.073),(.011,.078),(.018,.075),(.023,.059),(.026,.017),(.036,.024),
              (.048,.021),(.057,.013),(.097,.009),(.103,.016),(.109,.041),(.116,.073),
              (.129,.077),(.152,.078),(.166,.069),(.168,.026),(.18,.022)],'a78042',BRASS,26)
        lathe(p,[(.169,.023),(.176,.028),(.19,.035),(.202,.032),(.212,.022),
               (.283,.015),(.298,.02),(.295,.017),(.283,.013),(.232,.02)],'78918c',GLASS,30)
        for i in range(3):hoop(p,0,.174+.006*i,0,.029,.03,.002,gold,BRASS,23)

    @model('stationery',2655,364)
    def letters(p):
        for i in range(9):
            c=p.random.choice(['ebd9b2','d4c396','c3b28e','baa070'])
            y=i*.0036
            plank(p,(0,y+.001,0),(.205,.0037,.143),c,PAPER,.001,p.random.uniform(-.05,.05))
        for i in range(3):
            x=.0024*i
            p.tube([(x,0,-.077),(x,.034,-.077),(x,.036,.014),(x,.036,.057),(x,.034,.075),
                    (x,0,.075),(x,0,-.077)],.0016,'976537',0,WICKER,6)
        p.tube([(-.106,.02,.025),(-.105,.035,.025),(0,.037,.025),(.105,.036,.025),
             (.108,.002,.025),(-.106,.0,.025),(-.106,.02,.025)],.0016,'8e693d',0,WICKER,6)
        p.bead((.003,.039,.025),(.018,.003,.014),'9d2321',0,WAX,18,6)
        hoop(p,.003,.042,.025,.009,.009,.0012,'79201c',WAX,16)


if __name__=='__main__':
    empty()
    papers()
    cakes()
    drapery()
    lamps()
    from linen import tablecloth
    tablecloth()
    save(sys.argv[-1])
