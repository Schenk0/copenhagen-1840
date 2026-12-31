"""Soft riding boots, slightly squared walking shoes and trousers."""
from sewing import *


def boots(p,woman=False,high=False,stockings=False,walking=False):
    for s in sides:
        x=s*.1
        size=.91 if woman else .969 if stockings else 1.
        sole='34251d'
        edge='4a3322'
        leather='382922' if high else '251e1a'
        n=34

        def shape(i,y,z,a,b):
            t=tau*i/n
            # A broad last with extra room for the big toe.
            c=cos(t)
            q=max(.0,c)
            sign=1 if sin(t)>=0 else -1
            X=a*sign*abs(sin(t))**.81*(.92+.19*c-.15*sin(2*t+.45)*q)
            Z=(1 if c>0 else -1)*abs(c)**.82*b
            return (x+s*(X-.006*q**2),y+.015*q**5,-.012+(Z+z+.012)*size)

        def cut(profile,c,part):
            rows=[[shape(i,*row) for i in range(n)] for row in profile]
            p.seam(rows,c,SHOE,part,cap=True,reverse=s<0)
            return rows

        cut([(.001,-.017,.041,.046),(.004,-.016,.043,.048),(.022,-.016,.044,.049)],sole,HIDE)
        platform=cut([(.009,.058,.056,.127),(.012,.058,.058,.129),(.022,.058,.059,.129),(.027,.058,.056,.126)],sole,HIDE)
        welt=platform[-2]
        p.tube(welt+[welt[0]],.0019,edge,SHOE,HIDE,5,cap=False)
        # Taper the shoe top inside the fitted cuff. Leave room for
        # the heel to roll up as the shin passes the planted foot.
        upper=[(.107,-.01,.047,.058),(.112,-.013,.044,.054),(.132,-.01,.046,.054),(.163,-.009,.044,.052)]
        if walking:
            upper=[(.107,-.01,.045,.054),(.112,-.011,.043,.052),(.124,-.01,.038,.045),(.136,-.009,.033,.039)]
        rows=cut([(.025,.056,.055,.126),(.032,.056,.056,.125),(.048,.053,.056,.119),
                  (.056,.047,.055,.114),(.061,.031,.053,.096),(.071,.011,.05,.077),
                  (.085,-.004,.047,.065),(.094,-.01,.047,.061),*upper],leather,HIDE)
        for t in (3,7):
            p.tube([rows[k][t] for k in range(3,10)],.00125,edge,SHOE,HIDE,4,cap=False)
        if high:
            rings=curve([(.105,-.011,.052,.059),(.127,-.014,.055,.055),(.148,-.018,.051,.056),
                         (.195,-.013,.052,.062),(.24,-.011,.055,.066),(.32,-.008,.066,.081),
                         (.379,.002,.071,.08),(.413,.01,.068,.078)],3)
            surface=[]
            for j,(y,z,a,b) in enumerate(rings):
                circle=[]
                for i in range(n):
                    t=i*tau/n
                    depth=.0051*sin(135*y+2.35*sin(t))*(1-step(.12,.27,y))
                    circle.append((x+(a+depth)*sin(t),y+.005*cos(t),(b+depth)*cos(t)+z))
                surface.append(circle)
            p.seam(surface,leather,LEG,HIDE,cap=True)
            p.ellipse([(x,.368,.001,.074,.082),(x,.371,.002,.076,.085),(x,.417,.01,.074,.081),
                       (x,.42,.01,.071,.08)],'503124',LEG,HIDE,28)
        else:
            for j in range(4):
                a=.013+j*.0006
                h=.073+j*.008
                z=.085-.0114*j
                p.tube([(x-a,h-.002,z-.005),(x,h+.003,z+.001),(x+a,h-.002,z-.005)],.00146,'44342a',SHOE,HIDE,5,cap=False)
        if stockings:
            p.ellipse([(x,.124,-.01,.037,.039),(x,.166,-.009,.041,.045),(x,.228,-.006,.051,.056),
                       (x,.312,.007,.063,.065),(x,.423,.015,.059,.067)],'d8cdb5',LEG,COTTON,23,sub=3)
        if woman:
            p.ellipse([(x,.115,-.009,.043,.052),(x,.16,-.007,.036,.042),(x,.255,-.001,.051,.058),
                       (x,.37,.017,.068,.071),(x,.479,.03,.067,.067),(x,.86,-.01,.089,.092)],'c8b99a',LEG,COTTON,18)


def trousers(p,colour,high=False,loose=False,walking=False):
    for s in sides:
        # Front-hanging break, crease behind the knee, and smaller puckers
        # on either side of the inseam at the thigh.
        profile=[(.083,.102,-.007,.067,.078),(.096,.102,-.007,.067,.079),
            (.162,.1,-.002,.068,.078),(.29,.103,.003,.065,.074),
            (.413,.103,.016,.076,.081),(.493,.103,.029,.074,.080),
            (.573,.099,.022,.079,.087),(.668,.097,.012,.084,.093),
            (.802,.095,.004,.087,.103),(.872,.089,-.002,.088,.106),
            (.939,.074,-.005,.081,.099),(1.016,.06,-.006,.068,.084)]
        if walking:
            # Narrow leg with room over the shoe. A longer outside seam
            # catches on the instep and breaks the cloth at the back ankle.
            profile[:6]=[(.079,.101,-.008,.059,.067),(.098,.101,-.008,.059,.068),
                (.17,.101,-.005,.058,.068),(.289,.103,-.002,.063,.071),
                (.391,.106,.011,.071,.085),(.495,.103,.031,.067,.077)]
        n=32 if p.coarse else 48
        brush=wrinkles([
            (-.064,.181,.043,.125,.006,.02,-.007),
            (.095,.149,-.052,.18,.009,.021,-.015),
            (-.071,.177,.09,.241,.011,.024,.013),
            (.076,.289,-.09,.252,.007,.018,.012),
            (-.02,.244,.064,.378,.006,.02,-.012),
            (.07,.361,-.07,.42,.006,.024,.01),
            (-.074,.44,.038,.523,.006,.018,-.015),
            (.079,.476,.017,.555,.008,.019,.008)])
        pinches=wrinkles([
            (.076,.124,-.086,.164,.015,.022,.014),
            (-.091,.191,.047,.142,.012,.022,-.011),
            (.066,.19,-.068,.235,.011,.021,.014),
            (-.065,.23,.041,.305,.007,.023,-.013),
            (.068,.329,.024,.419,.006,.021,.003),
            (.01,.465,-.094,.405,.008,.025,.013),
            (-.091,.464,.092,.441,.011,.018,.017),
            (.083,.519,-.051,.473,.012,.021,-.006),
            (-.046,.59,.073,.504,.008,.017,.013),
            (-.096,.519,.019,.58,.008,.017,-.02)])
        folds=[
            # height, amplitude, sharpness, front or back, tilt, arc
            (.163,.009,36,1,-.024,-.009),(.202,.012,33,1,.031,.015),
            (.224,.005,32,-1,-.03,.026),(.447,.0077,41,-1,.026,-.013),
            (.488,.0117,37,-1,-.031,.02),(.523,.008,36,-1,.024,.016),
            (.55,.0063,28,1,-.05,-.055),(.707,.0095,24,1,.044,-.074),
            (.779,.009,32,-1,.046,-.016),(.791,.006,19,1,-.05,-.072),
        ]
        rows=[]
        sections=curve(profile,4 if p.coarse else 8 if walking else 10)
        for y,cx,z,a,b in sections:
            ring=[]
            if high and y<.357:continue
            for i in range(n):
                theta=tau*i/n
                k,l=sin(theta),cos(theta)
                pleat=0.
                for h,amp,sharp,direction,tilt,arch in folds:
                    t=(y-h-tilt*k-arch*(1-l*direction)+.012*sin(h*28+s))*sharp
                    if abs(t)>2.7:continue
                    pleat+=amp*(1-2*t*t)*exp(-t*t)*step(-.4,.74,l*direction)
                pleat*=.629 if loose else .394
                pleat+=.0021*cos(theta*5-y*11)+.00134*sin(theta*9+4*y)
                if y<.622:
                    q=y+.007*sin(theta+9*y)+s*.007
                    crease=(pinches if l<0 else brush)(.086*k,q)
                    pleat+=crease*step(-.04,.662,abs(l))*(.942 if loose else .733)
                    side=step(.867,.448,abs(l))
                    pleat+=side*(.0034*sin(3*theta+17*y+s)+.0027*cos(6*theta-11*y))
                    pleat+=.0029*sin(theta*4+y*7)*step(.58,.368,y)
                    pleat-=.0041*exp(-((y-.155-.025*k)/.021)**2)*side
                    # A shallow channel of cloth falls from the pressed
                    # side seam, meeting the shoe just behind the ankle.
                    arc=step(.61,.491,y)*step(.143,.231,y)
                    fold=theta-(2.112+.083*s+.46*(y-.291))
                    pleat+=arc*(.0038*exp(-(fold/.35)**2)-.0047*exp(-((fold-.25)/.17)**2))
                ease=(1+.13*step(.81,.324,y)) if loose else 1.
                dy=step(.169,.092,y)*(.044*max(l,0)**3-.009+.005*k*s-.0032*sin(3*theta+1.6*s))
                if walking and y<.59:
                    pleat*=step(.082,.181,y)*.66+.48
                    # Deep folds on the inside of a bent knee run down
                    # towards the opposite side of the calf on each leg.
                    back=step(.31,-.86,l)
                    pinch=y-.431+.064*k+.022*s+.01*sin(theta*2)
                    pleat+=back*(.009*exp(-(pinch/.026)**2)-.006*exp(-((pinch+.027)/.019)**2))
                    pleat+=step(.086,.162,y)*step(.506,.352,y)*(.004*sin(3*theta+9*y+s)+.0023*cos(6*theta-13*y))
                    dy+=step(.189,.078,y)*(.024*k*k-.004*s*l+.007*sin(theta*2+s))
                X=cx+(a*ease+pleat)*k
                Z=z+(b*ease+pleat)*l
                # Above the fork the two legs become one. The inside seams
                # meet underneath and share the same centre-front vertices.
                if y>.663:
                    f=step(.677,.844,y)
                    t=(theta+pi*.3125)%tau
                    outside=t<=pi*1.625+.0001
                    h=t/1.625 if outside else pi+(t-1.625*pi)/.375
                    width=.187-.039*step(.875,1.016,y)
                    depth=.132-.028*step(.879,1.016,y)
                    X=lerp(X,max(0.,sin(h))*(width+pleat),f)
                    Z=lerp(Z,-.004+(depth+pleat*abs(sin(h)))*cos(h),f)
                    if not outside:dy-=.026*step(.72,.846,y)*sin(h+pi)
                ring.append((X*s,y+dy,Z))
            rows.append(ring)
        # Warp and weft stay straight in the flat pattern, even where
        # compression makes the measured circumference change on the leg.
        uv=None
        if walking:
            uv=[(.418*i/n,y-.081) for y,*_ in sections for i in range(n)]
        p.seam(rows,colour,LEG,WOOL+TROUSER,cap=True,reverse=s<0,uv=uv)
        piping=tint(rgb(colour),.81)
        p.tube([ring[n//4] for ring in rows],.00176,piping,LEG,WOOL+TROUSER,5)
        p.tube(rows[0]+[rows[0][0]],.00128,piping,LEG,WOOL+TROUSER,4,cap=False)
        if walking and not p.coarse:
            # Four little buttons down the outside split at the ankle.
            placket=[]
            for ring in rows:
                if ring[n//4][1]>.285:break
                placket.append([(x+.002*s,y,z) for x,y,z in ring[n//4:n//4+3]])
            p.seam(placket,piping,LEG,WOOL+TROUSER,closed=False,reverse=s<0)
            for h in [.13,.168,.207,.244]:
                x,y,z=min((r[1] for r in placket),key=lambda q:abs(q[1]-h))
                p.bead((x+s*.002,y,z),(.0027,.0053,.0053),'ad9677',LEG,COTTON,8,4)
    # Fly and an unbroken fall over the waist seam between both legs.
    p.tube([(0,.848,.128),(.009,.889,.128),(.011,.943,.119),(.012,.987,.104)],.00212,tint(rgb(colour),.8),TORSO,WOOL+TROUSER,5)
