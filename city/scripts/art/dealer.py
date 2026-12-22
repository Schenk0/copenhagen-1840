"""Brass, secondhand books, cloth, country earthenware and soft sacks."""
from market import *


def thrift():
    @model('books',5100,631,proxy=True)
    def books(p,low=False):
        height=0
        for i,(w,d,h,colour) in enumerate([
                (.298,.194,.045,'684228'),(.302,.19,.041,'443127'),
                (.275,.166,.049,'384237'),(.228,.159,.034,'6e3124')]):
            start=len(p.pos)
            spine=-d*.49
            if low:
                y=height+h*.5
                plank(p,(0,y,0),(w-.01,h-.004,d-.009),'c6aa7c',PAPER,0)
                for k in sides:plank(p,(0,y+k*(h*.5-.003),0),(w,.006,d),colour,LINEN,0)
                p.tube([(-w*.5,y,spine+.008),(w*.5,y,spine+.008)],h*.52,colour,0,LINEN,8)
                for a in [-.421,-.335,.33,.442]:
                    p.tube([(w*a-.002,y,spine+.008),(w*a+.002,y,spine+.008)],h*.577,'ac8047',0,BRASS,6)
                # Same random stream as the blind embossing of the near edition.
                for j in range((3+i%2)*16):p.random.random()
                swivel(p,start,(0,y,0),p.random.uniform(-.21,.17))
                height+=h-.00076
                continue
            for y in [height+.0023,height+h-.0023]:
                plank(p,(0,y,0),(w,.0046,d),colour,LINEN,.0011)
                for k in [-1,1]:
                    plank(p,(k*(w*.5-.014),y+.00233,0),(.0008,.00034,d-.022),'996e39',BRASS)
                    plank(p,(0,y+.00233,k*(d*.5-.011)),(w-.026,.00034,.0008),'996e39',BRASS)
            y=height+h*.5
            plank(p,(0,y,.0013),(w-.011,h-.007,d-.012),'c6aa7c',PAPER,.001)
            for k in range(7):
                plank(p,(0,height+h*.2+.091*k*h,.0013),(w-.0105,.00032,d-.0112),'907354',PAPER)
            p.tube([(w*x,y,spine+.008) for x in [-.5,-.49,-.41,.4,.49,.5]],
                   [h*.445,h*.48,h*.5,h*.5,h*.48,h*.445],colour,0,LINEN,17)
            for a in [-.466,-.34,-.155,.155,.31,.466]:
                p.tube([(w*a-.002,y,spine+.008),(w*a,y,spine+.008),(w*a+.002,y,spine+.008)],
                    [h*.501,h*.54,h*.501],'ac8047',0,BRASS,16)
            for a in [-.434,.213,.4]:
                plank(p,(a*w,y,spine-h*.5+.0081),(.012,.012,.002),'ac8047',BRASS,.002,0,0,.785)
            for j in range(3+i%2):
                k=-.106*w
                for l in range(16):
                    k+=p.random.uniform(.002,.00345)
                    plank(p,(k,y+.0052-.004*j,spine-h*.5+.007),(.00097,.0023,.0011),'b89b63',BRASS)
            swivel(p,start,(0,y,0),p.random.uniform(-.21,.17))
            height+=h-.00076

    @model('candles',3080,461)
    def candles(p):
        lathe(p,[(0,.068),(.004,.071),(.009,.071),(.013,.066),(.015,.055),(.022,.052),
            (.026,.044),(.027,.031),(.038,.027),(.046,.021),(.049,.024),(.052,.024),(.054,.015),
            (.082,.013),(.093,.016),(.102,.022),(.117,.021),(.127,.016),(.132,.012),
            (.154,.011),(.161,.014),(.17,.016),(.172,.033),(.176,.042),(.179,.042),
            (.181,.039),(.178,.033),(.176,.022),(.181,.019),(.209,.017),(.216,.021),
            (.219,.023),(.224,.022),(.224,.014),(.197,.013)],'a78045',BRASS,29)
        lathe(p,[(.207,.0135),(.238,.014),(.262,.0137),(.268,.0139),(.281,.013),
            (.284,.012),(.276,.007),(.276,.0031)],'d8c693',WAX,19,irregular=.048)
        for t in (1,3.8,5.4):
            x=.013*sin(t);z=.013*cos(t)
            p.tube([(x,.278,z),(x*1.07,.27,z),(x,.249+.01*cos(t),z)],[.0015,.0029,.0007],'dcc496',0,WAX,6,3)
        p.tube([(0,.275,0),(.0007,.283,0),(.003,.289,0)],.0013,'312820',0,PLAIN,5)

    @model('flagon',2640,302)
    def bottle(p):
        lathe(p,[(0,.034),(.003,.041),(.009,.044),(.022,.047),(.141,.046),(.151,.046),
           (.16,.044),(.168,.042),(.177,.037),(.188,.026),(.199,.016),(.218,.014),
           (.3,.014),(.3,.017),(.311,.017),(.313,.014),(.315,.014)],'393e20',GLASS,31,irregular=.019)
        lathe(p,[(.313,.011),(.327,.011),(.329,.009)],'957646',WICKER,16)
        lathe(p,[(.29,.014),(.299,.018),(.316,.018),(.324,.014),(.331,.013),(.331,.003)],'7d2c20',WAX,17,irregular=.081)

    @model('ewer',2910,365)
    def ewer(p):
        lathe(p,[(0,.054),(.007,.061),(.013,.062),(.017,.053),(.03,.06),
            (.043,.069),(.068,.078),(.092,.083),(.111,.084),(.134,.08),(.153,.074),
            (.166,.066),(.18,.056),(.189,.049),(.203,.039),(.214,.035),(.224,.033),
            (.232,.035),(.236,.038),(.241,.037),(.244,.032),(.242,.029),(.211,.027),(.179,.042),(.119,.067)],
            '8d5029',GLAZE,32,irregular=.012)
        for y,r in [(.047,.071),(.152,.0745),(.157,.0715),(.164,.0677),(.171,.0628),(.207,.0375)]:
            hoop(p,0,y,0,r,r,.00147,'dfb977',GLAZE,33)
        p.tube([(.062,.065,0),(.103,.078,0),(.127,.129,0),(.126,.169,0),(.111,.194,.001),
                (.086,.205,.003),(.052,.205,.001),(.031,.208,0)],
                [.013,.012,.011,.01,.01,.012,.013,.018],'734124',0,GLAZE,11,4)

    @model('rugs',4500,510)
    def rugs(p):
        y=0
        for k,c in enumerate(['594638','867456','6d4634','a66e50']):
            start=len(p.pos)
            w=.23-k*.012
            d=.153-.009*k
            h=.032+.003*cos(8*k)
            def pt(x,v,l):
                warp=.005*sin(14*x+k)*(.72+.14*v)+.0023*cos(32*x+l*.25)+.0021*sin(x*5+v*.9)
                return (x*w+.006*cos(v*4+k),y+l*h+warp,d*v+.004*sin(x*6+v*1.8))
            rows=[]
            for j in range(20):
                x=j*2/19-1
                rows.append([pt(x,v,l) for v,l in [(1,.5),(.988,.89),(.936,1),(.3,1),(-.49,1),(-.938,1),
                          (-.99,.91),(-1,.54),(-.997,.39),(-.981,.06),(-.93,0),(.09,0),(.97,0),(.992,.08)]])
            p.seam(rows,c,0,LINEN,cap=True)
            if k==3:
                for s in sides:
                    for part in [.79,.84,.906]:
                        rows=[]
                        for i in [0,.026]:
                            line=[]
                            for l in range(12):
                                t=l*2/11-1
                                line.append(pt(t,s*(part+i),1.04))
                            rows.append(line)
                        p.seam(rows,'c2ab77',0,LINEN,closed=False)
                for j in range(80):
                    x=-1+j/39.5
                    a,b,z=pt(x,-1,.54)
                    p.tube([(a,b,z),(a+.002,b-.003,z-.006),(a+.003*sin(x*39),b-.014,z-p.random.uniform(.015,.026))],
                            [.0015,.0013,.00051],'ccb27f',0,LINEN,4,cap=False)
            swivel(p,start,(0,y,0),.089*sin(2*k))
            y+=h*.98

    @model('shawl',4560,522,False)
    def shawl(p):
        lines=[]
        for j in range(39):
            t=j/38
            y=.729-.69*t
            line=[]
            for i in range(36):
                u=i/35
                x=(u-.5)*(.288+.117*t)+.014*t*cos(6*t+u)
                a=30*u+1.12*t+1.06*sin(9*u+3*t)
                z=(.02+.012*t)*sin(a)+.005*cos(54*u-2*t)+.026*sin(6*t+u)-.019
                h=y+.016*cos(8*u-1.6*t)*t+.006*sin(27*u+5*t)*t
                line.append((x,h,z))
            lines.append(line)
        for a,b,c in [(0,2,'a38f66'),(2,31,'906648'),(31,32,'e0c995'),(32,34,'684130'),
                      (34,35,'e1c083'),(35,38,'7a4c32')]:
            p.seam(lines[a:b+1],c,0,STRIPE,closed=False)
        for a,b,c in lines[-1]:
            for dx in [-.0018,.0018]:
                p.tube([(a,b,c),(a+dx,b-.011,c),(a+dx*2.7,b-.038+p.random.random()*.011,c+.006)],
                   [.0019,.0016,.00045],'bb9e68',0,WICKER,4,cap=False)
        for edge in [0,35]:
            p.tube([line[edge] for line in lines],.0035,'c6a363',0,LINEN,6)
            a,b,c=lines[0][edge]
            p.tube([(a,b-.008,c),(a,.748,-.017),(a,.756,.013),(a,.726,.028)],
                   .004,hemp,0,WICKER,6,2)


def portage():
    @model('sack',5370,560)
    def sack(p):
        profile=curve([(0,.109,.081),(.017,.155,.113),(.066,.181,.143),(.13,.187,.161),(.26,.177,.146),
           (.353,.157,.128),(.453,.136,.107),(.485,.137,.109),(.523,.149,.124),(.534,.149,.127),
           (.523,.143,.123),(.492,.13,.106),(.44,.122,.091),(.39,.112,.09)],3)
        rows=[]
        for j,(y,w,d) in enumerate(profile):
            row=[]
            for i in range(48):
                t=i*tau/48
                k=.19+1.1*(y/.54)**2
                t0=t+.054*sin(19*y-4*t)
                dr=k*(.107*sin(7*t0+.9*y)+.099*cos(5*t-4*y)+.061*sin(t*12-y*8))
                dh=.014*sin(3*t+y*14)*k+.011*cos(6*t+5*y)*k
                row.append((w*(1+dr)*sin(t)+y*.03,y+dh,d*(1+dr)*cos(t)))
            rows.append(row)
        p.seam(rows,'9c815b',0,LINEN,cap=True)
        for i in [9,33]:
            p.tube([l[i] for l in rows],.0032,'715333',0,WICKER,5)
        p.tube(rows[-11]+[rows[-11][0]],.0048,'ac9666',0,WICKER,6,cap=False)
        p.bead((.012,.43,0),(.105,.078,.078),'a48749',0,GRAIN,25,11)
        for i in range(160):
            rad=sqrt(p.random.random())
            u=rad*.093*sin(i*2.4)
            v=rad*.064*cos(i*2.4)
            y=.514-.038*rad*rad+p.random.uniform(-.005,.004)
            p.bead((u+.014,y,v),(.007,.004,.0045),p.random.choice(['966e3e','c8a05b','cdae67']),0,GRAIN,6,4)
        # Handle of the wooden scoop.
        p.tube([(.05,.46,.017),(.061,.528,.022),(.086,.575,.025),(.101,.6,.028)],
               [.034,.007,.012,.009],'7c5432',0,OAK,9,3)

    @model('bundle',3100,415)
    def bundle(p):
        rows=[]
        for y,w,d in curve([(.011,.135,.091),(.024,.202,.149),(.062,.232,.157),(.131,.218,.153),
           (.201,.202,.145),(.248,.183,.131),(.296,.158,.121),(.37,.131,.083),(.405,.082,.065),
           (.43,.047,.049),(.462,.035,.041),(.479,.04,.043),(.513,.061,.074),(.55,.078,.099)],4):
            row=[]
            for i in range(45):
                t=i*tau/45
                k=.16+.96*y*y/.31
                z=(1.+k*(.16*cos(8*t+3*y)+.096*sin(13*t-4*y)+.073*cos(11*t+3*y)))
                row.append((w*z*sin(t)+.072*sin(4*y),y+.017*k*cos(t*7.4+y*21.),d*z*cos(t)))
            rows.append(row)
        p.seam(rows,'b69768',0,LINEN,cap=True)
        for i in range(4):hoop(p,.071,.441+i*.007,0,.041,.046,.004,'816241',WICKER,19)
        p.tube([(.107,.445,.012),(.126,.436,-.008),(.146,.391,-.041),(.133,.329,-.078)],.005,'85623f',0,WICKER,5,4)
        for i in [7,29]:
            p.tube([line[i] for line in rows],.0038,'896947',0,LINEN,4,cap=False)
