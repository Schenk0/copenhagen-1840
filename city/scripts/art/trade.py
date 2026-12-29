"""A butcher's rail, cured meat, balances and the catch for the quay."""
from market import *


def provisions():
    @model('gammon',2280,437,False)
    def gammon(p):
        # The rind and the cut are built on the same asymmetrical joint.
        rings=curve([(.005,.023,-.01,.026,.031),(.016,.022,-.01,.059,.067),
          (.072,.016,0,.108,.107),(.147,-.008,.002,.131,.126),
          (.202,-.027,0,.113,.113),(.269,-.037,.003,.085,.081),
          (.343,-.024,.012,.046,.048),(.389,-.012,.003,.041,.039),
          (.433,.0,.001,.031,.029),(.455,.002,.0,.021,.017)],4)
        rows=[]
        for j,(y,x,z,w,d) in enumerate(rings):
            row=[]
            for i in range(34):
                t=tau*i/34
                scale=1+.026*sin(3*t+y*13)+.021*cos(t*5-17*y)+.021*sin(t*9+13*y)
                row.append((x+w*sin(t)*scale,y,z+d*cos(t)*scale))
            rows.append(row)
        p.seam(rows,'9c572c',0,MEAT,cap=True)
        for k,r in enumerate([.118,.103,.085,.037]):
            layers=[]
            for j in range(2):
                loop=[]
                for i in range(28):
                    t=i*tau/28
                    u=r*(1-.09*j)*(1+.09*sin(t*3+.27)+.057*cos(t*6))
                    loop.append((u*sin(t)*.67,.147+u*cos(t)*.83,-.129-.002*k-.001*j+.27*u*cos(t)))
                layers.append(loop)
            p.seam(layers,['d19869','a05843','87412c','8d4127'][k],0,MEAT,cap=True)
        for j in range(4):
            hoop(p,-.012,.376+.009*j,.004,.046-j*.001,.044,.004,hemp,WICKER,18)
        p.tube([(-.049,.38,.003),(-.035,.432,.005),(.0,.489,.008),(.023,.437,.006),(.029,.393,.003)],
                .005,hemp,0,WICKER,5,3)
        p.tube([(0,.559,.01),(.018,.565,.011),(.023,.532,.006),(.001,.504,.004),
            (-.009,.478,.007),(.014,.472,.007),(.027,.492,.013)],
           [.004,.004,.004,.004,.004,.004,.0002],forged,0,IRON,7,3)

    @model('links',2800,448,False)
    def links(p):
        path=[(-.067-.018*sin(j*pi/8.),.539-.053*j,.007*sin(j*1.1)) for j in range(10)]
        path.extend([(-.062,.037,-.004),(-.026,.018,.009),(.024,.024,.002),(.062,.047,.006)])
        path.extend([(.068+.011*sin(j*.7),.08+.053*j,.009*cos(j*1.1)) for j in range(9)])
        line=curve(path,2)
        def at(t):
            t=sat(t)*(len(line)-1)
            i=min(int(t),len(line)-2)
            return line[i].lerp(line[i+1],t-i)
        for j in range(9):
            c=p.random.choice(['873623','863c27','873821','923e21','a4532a'])
            points=[at((j+k/10)/9) for k in range(11)]
            p.tube(points,[.0034,.015,.022,.023,.024,.024,.024,.023,.022,.017,.0034],c,0,MEAT,10)
            p.bead(points[0],.0068,'ca914e',0,WICKER,6,4)
        p.tube([path[0],(.0,.606,0),path[-1]],.0024,hemp,0,WICKER,5)
        p.tube([(0,.63,.064),(.023,.664,.013),(0,.642,-.033),(-.014,.586,-.013),(.014,.581,-.013)],
             [.002,.004,.004,.003,.001],forged,0,IRON,6,3)

    @model('bacon',1440,260)
    def bacon(p):
        start=len(p.pos)
        n=29
        rows=[]
        for j in range(13):
            row=[]
            for i in range(n):
                t=i*tau/n
                k,l=sin(t),cos(t)
                x=.174*math.copysign(abs(k)**.58,k)
                z=.088*math.copysign(abs(l)**.47,l)
                scale=.98+.14*sin(x*12+j*.026)+.046*sin(8*t-j*.17)
                y=.013+j*.006+.008*sin(x*16.)+.0032*cos(6*t+j*.21)
                row.append((x*scale,y,z*scale))
            rows.append(row)
        for a,b,c in [(0,2,'a9623b'),(2,5,'edc09f'),(5,7,'a64e3b'),(7,8,'d49c7a'),
                      (8,11,'973c2d'),(11,12,'b9715b')]:
            p.seam(rows[a:b+1],c,0,MEAT,cap=True)
        for i in range(4):
            x=-.128+i*.062
            p.tube([(x,.082,-.064),(x+.023,.09,-.03),(x+.016,.092,.028),(x,.086,.069)],
                   [.003,.004,.0018,.006],'c79473',0,BONE,5,2)
        swivel(p,start,(0,.044,0),.02)

    @model('block',1550,326)
    def block(p):
        lathe(p,[(0,.215),(.008,.22),(.184,.223),(.202,.219),(.207,.211)],'795531',OAK,41,irregular=.036)
        for y in [.028,.16]:
            lathe(p,[(y,.221),(y+.006,.227),(y+.028,.229),(y+.031,.222)],forged,IRON,38,irregular=.026)
        lathe(p,[(.202,.211),(.21,.213),(.213,.19),(.212,.05)],'9a7751',CUT,46,irregular=.036)
        r=p.random
        for j in range(18):
            x,z=r.uniform(-.127,.116),r.uniform(-.11,.106)
            p.tube([(x,.213,z),(x+r.uniform(.012,.062),.213,z+r.uniform(-.081,.059))],
                 [.0009,.00032],'51351e',0,OAK,3,cap=False)

    @model('balance',4200,775)
    def scale(p):
        gold='b19359'
        lathe(p,[(0,.132),(.011,.132),(.014,.121),(.017,.094),(.029,.086),(.044,.045),(.049,.041),
              (.06,.034),(.068,.034),(.073,.021),(.432,.016),(.438,.023),(.455,.021),(.461,.016),(.58,.011)],
              '493831',IRON,26)
        for h,r in [(.041,.062),(.063,.036),(.092,.022),(.374,.02),(.427,.021),(.456,.024)]:
            hoop(p,0,h,0,r,r,.0038,gold,BRASS,24)
        p.bead((0,.584,0),.018,gold,0,BRASS,16)
        p.tube([(0,.532,0),(0,.532,-.044)],.012,gold,0,BRASS,12)
        for s in sides:
            p.tube([(0,.53,-.043),(.074*s,.509,-.043),(.271*s,.494-.013*s,-.043),
                 (.309*s,.498-.013*s,-.043)], [.018,.012,.006,.003],gold,0,BRASS,8,2)
            p.tube([(0,.452,-.044),(.07*s,.478,-.044),(.126*s,.501,-.044)], [.013,.008,.003],gold,0,BRASS,7,2)
            x=.298*s
            y=.091-.013*s
            lathe(p,[(y,.026),(y+.004,.058),(y+.013,.096),(y+.03,.128),(y+.041,.132),
                     (y+.045,.136),(y+.047,.131),(y+.044,.127),(y+.024,.106),
                     (y+.017,.085),(y+.005,.03)],gold,BRASS,34,x,-.043)
            for k in range(3):
                a=tau*k/3+.21
                start=(x+.131*sin(a),y+.041,-.043+.131*cos(a))
                p.tube([start,(x,y+.408,-.043)],.00194,forged,0,IRON,6)
                p.bead(start,.005,gold,0,BRASS,7,4)
        for i in range(3):
            x=(i-1)*.067
            lathe(p,[(0,.023),(.004,.027),(.046-i*.005,.024),(.051-i*.005,.022),(.055-i*.005,.008),
                     (.062-i*.005,.008),(.065-i*.005,.012),(.073-i*.005,.011)],gold,BRASS,14,x,-.158)

    @model('rye',1140,230)
    def rye(p):
        for j in range(2):
            x=(j-.5)*.167
            p.ellipse([(x,.0,0,.059,.132),(x,.009,0,.071,.139),(x,.047,0,.079,.15),
                       (x,.082,0,.071,.14),(x,.107,.005,.056,.117),(x,.124,.006,.03,.067),
                       (x,.126,.003,.004,.023)],'985229' if not j else 'b77436',0,GRAIN,24,sub=2)
            for k in range(4):
                z=(k-1.5)*.05
                y=.122-.012*abs(k-1.5)
                p.tube([(x-.062,y-.03,z-.025),(x-.02,y+.003,z),(x+.019,y+.004,z+.008),(x+.059,y-.026,z+.021)],
                     [.002,.005,.004,.0016],'d59e5d',0,GRAIN,6,2,cap=False)

    @model('cheese',1590,240)
    def cheese(p):
        lathe(p,[(0,.131),(.008,.146),(.018,.151),(.082,.15),(.092,.146),(.097,.131),(.096,.03)],
              'c6a05f',WAX,34,irregular=.012)
        for s in sides:
            x=-.02
            z=s*.021
            h=.153
            a=(x,h-.055,z)
            b=(x+.104,h-.055,z+.08*s)
            c=(x-.097,h-.055,z+.065*s)
            top=[(i,h,j) for i,y,j in (a,b,c)]
            p.mesh([a,b,c,*top],[(0,1,2),(0,3,4,1),(3,5,4),(1,4,5,2),(2,5,3,0)],'e2c481',0,WAX)
            plank(p,(x,.124,z+.073*s),(.205,.053,.008),'9c6533',WAX,.003,yaw=-s*.065)


def seafood():
    def fish(p,x,y,z,length,a,flat,low=False):
        k=length/.43
        start=len(p.pos)
        n=12 if low else 17
        rows=[]
        profile=[(-.217,.003,.003),(-.211,.009,.014),(-.177,.027,.033),
            (-.129,.034,.049),(-.06,.039,.056),(.014,.035,.054),
            (.107,.023,.035),(.154,.011,.014),(.165,.008,.011)]
        width=1.89 if flat else 1.
        thick=.48 if flat else .74
        for dx,h,d in curve(profile,1 if low else 3):
            row=[]
            for i in range(n):
                t=tau*i/n
                row.append((x+dx*k,y+sin(t)*h*k*thick,z+cos(t)*d*k*width+.007*k*sin(dx*17.)))
            rows.append(row)
        dark,pale=('666337','8e834d') if flat else ('344753','c8caba')
        if low:
            # One closed skin keeps the lengthwise strips from pulling apart.
            p.seam(rows,dark,0,SCALE,cap=True)
            stripe=[mix(dark,pale,step(.67,-.74,cos(tau*i/n)))+(1.,) for i in range(n)]
            p.rgba[start:]=stripe*len(rows)
        else:
            for i in range(n):
                angle=tau*(i+.5)/n
                col=mix(dark,pale,step(.67,-.74,cos(angle)))
                pair=[[r[i],r[(i+1)%n]] for r in rows]
                p.seam(pair,col,0,SCALE,closed=False)
        for j in range(11):
            f=j/10
            width=.078 if flat else .057
            edge=math.copysign(abs(f-.5)**1.31*2.41,f-.5)
            root=(x+.152*k,y,z+.012*k*edge)
            flap=(x+(.197+.032*abs(edge))*k,y+.005*k,z+width*k*edge)
            if not low:
                p.tube([root,flap],[.004*k,.0022*k],'60593d' if flat else '7a8a82',0,SCALE,5,cap=False)
            if j:
                p.mesh([last,root,flap,prev],[(0,1,2,3)],'645b36' if flat else '758987',0,SCALE)
            last,prev=root,flap
        for pos in [-.028,.028] if flat else [.012]:
            eye=(x-.173*k,y+.025*thick*k,z+pos*k)
            detail=(4,2) if low else (9,5)
            p.bead(eye,.009*k,'c6b487',0,GLAZE,*detail)
            p.bead((eye[0],eye[1]+.005*k,eye[2]),.0067*k,'141f19',0,GLASS,*detail)
        for s in sides:
            p.tube([(x-.154*k,y+.025*thick*k,z+.029*k*s),
                    (x-.126*k,y+.035*thick*k,z),
                    (x-.138*k,y+.018*thick*k,z-.033*k*s)],
                [.0009,.0021,.00096],'503331' if not flat else '353627',0,PLAIN,
                3 if low else 5,1 if low else 3,cap=False)
        if flat:
            for i in range(32):
                u=p.random.uniform(-.128,.078)
                v=p.random.uniform(-.069,.069)
                d=.018*(1-(u/.211)**2-(v/.124)**2)**.6
                if low:
                    p.mesh([(x+u*k+i,y+d*k+.001,z+v*k+j) for i,j in [(-.004,-.003),(.004,-.003),(0,.004)]],
                           [(0,2,1)],'ae6935',0,SCALE)
                else:
                    p.bead((x+u*k,y+d*k,z+v*k),(.004,.0019,.004),'ae6935',0,SCALE,6,4)
        swivel(p,start,(x,y,z),a)

    @model('plaice',1590,370,proxy=True)
    def plaice(p,low=False):
        fish(p,0,0,0,.385,.012,True,low)

    @model('herring',2900,390)
    def herring(p):
        for i in range(7):
            size=p.random.uniform(.268,.332)
            z=(i%4-1.5)*.078
            if i>=4:z+=.045
            fish(p,.014*sin(i),.023+.038*(i//4),z,size,.097*sin(i+1.6),False)
