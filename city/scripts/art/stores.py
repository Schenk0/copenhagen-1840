"""Small-scale cabinet work for the trading floor. Coordinates in metres."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *

bronze='c79947'
reed='d9b677'
blue='30496d'
porcelain='d3cdb5'
satin='976a45'
ebony='2b241f'
mahogany='633622'


def inlay(p,x,y,z,w,h,band,c=reed,material=BRASS):
    for s in sides:
        plank(p,(x,y+h*.5*s,z),(w+band,band,band),c,material,.002)
        plank(p,(x+w*.5*s,y,z),(band,h,band),c,material,.002)


def dial(p,y,z,low):
    # A painted dial with the conventional IIII. All clocks refer to
    # the fixed time of the reconstruction, a quarter to nine.
    def at(a,r,off,z1):
        return (-r*sin(a)+off*cos(a),y+r*cos(a)+off*sin(a),z+z1)
    def ring(r,z1,radius,c):
        n=27 if low else 58
        p.tube([at(tau*i/n,r,0,z1) for i in range(n+1)],radius,c,0,BRASS,8 if not low else 4,cap=False)
    p.tube([(0,y,z+.009),(0,y,z)],.171,'ece3c8',0,ENAMEL,36 if low else 64)
    ring(.167,-.003,.009,bronze)
    if not low:
        for i in range(60):
            a=tau*i/60
            p.tube([at(a,.159,0,-.0009),at(a,.154 if i%5 else .149,0,-.0009)],.00093,
                   '473529',0,PLAIN,4,cap=False)
        for r in [.106,.146]:ring(r,-.001,.00076,satin)
    for i,letters in enumerate(('XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI')):
        for j,c in enumerate(letters):
            a=tau*i/12+(j-(len(letters)-1)*.5)*.11
            paths={'I':[(0,0)],'V':[(.006,0),(-.006,0)],'X':[(.006,-.006),(-.006,.006)]}
            for h,k in paths[c]:
                p.tube([at(a,.14,h,-.0011),at(a,.114,k,-.0011)],.00171,'282019',0,PLAIN,4,cap=False)
            if not low:
                for r in [.114,.14]:
                    p.tube([at(a,r,-.005,-.0013),at(a,r,.005,-.0013)],.00086,'2a2119',0,PLAIN,4,cap=False)
    for a,l,d in [(8.75*pi/6,.102,-.006),(1.5*pi,.142,-.011)]:
        path=[-.029,-.021,.001,.031,l*.743,l*.961,l]
        p.tube([at(a,r,0,d)for r in path],[.002,.007,.0027,.002,.006,.003,.0001],'272628',0,IRON,6)
    p.bead((0,y,z-.013),(.007,.007,.005),bronze,0,BRASS,12,6)
    if not low:
        for x in [-.065,.065]:
            p.bead((x,y-.041,z-.001),(.009,.009,.0014),bronze,0,BRASS,12,4)
            p.bead((x,y-.041,z-.002),(.004,.004,.00137),ebony,0,IRON,10,4)


def clocks():
    def case(p,low,rounded):
        c='526054' if rounded else '9a6944'
        second='39463d' if rounded else '6a402b'
        cream='ccc19e'
        def slab(w,b,t,d,tint=c,kind=OAK,x=0,z=0):
            plank(p,(x,(b+t)*.5,z),(w,t-b,d),tint,kind,.004 if not low else 0)
        slab(.508,0,.055,.267,second)
        slab(.478,.057,.434,.239)
        slab(.493,.042,.086,.255)
        slab(.478,.417,.438,.25,second)
        slab(.515,.434,.464,.264)
        slab(.412,.462,1.58,.207)
        slab(.464,1.53,1.583,.236,second)
        slab(.511,1.581,1.618,.271)
        slab(.448,1.615,2.038,.251)
        slab(.49,2.018,2.053,.269,second)
        slab(.521,2.046,2.078,.283)
        if rounded:
            p.tube([(0,2.037,-.108),(0,2.037,.123)],.184,c,0,OAK,40)
            p.tube([(.182*cos(t*pi/30),2.047+.183*sin(t*pi/30),-.116) for t in range(31)],
                   .012,second,0,OAK,7)
            for i in range(11):
                a=(i+1)*pi/12
                p.tube([(r*cos(a),2.068+r*sin(a),-.116) for r in [.024,.124]],.0026,bronze,0,BRASS,4)
        else:
            for s in sides:
                plank(p,(.113*s,2.125,-.014),(.285,.034,.261),c,OAK,.003,0,0,-s*.365)
                plank(p,(.113*s,2.145,-.143),(.286,.011,.008),bronze,BRASS,.002,0,0,-s*.365)
            p.mesh([(-.248,2.074,-.1),(.248,2.074,-.1),(0,2.168,-.1)],[(0,1,2)],second,0,OAK)
            p.bead((0,2.108,-.113),(.028,.028,.014),bronze,0,BRASS)
        for i,y in enumerate([.116,.388,.445,1.536,1.569,1.595,2.031,2.065]):
            if low and i%2:continue
            slab(.461 if i<2 else .501,y,y+.006,.009,bronze,BRASS,0,-.125 if i<2 else -.138)
        slab(.297,.534,1.461,.023,second,OAK,0,-.105)
        slab(.268,.558,1.432,.027,c,OAK,0,-.11)
        inlay(p,0,.997,-.125,.247,.848,.004)
        inlay(p,0,.247,-.121,.368,.241,.006)
        for s in sides:
            for a,b,w in [(.477,1.516,.183),(1.611,2.02,.198)]:
                x=s*w
                p.tube([(x,a,-.113),(x,b,-.113)],.018,second,0,OAK,10 if not low else 6)
                for y0 in (a+.037,b-.037):
                    p.tube([(x,y0-.017,-.114),(x,y0,.0-.114),(x,y0+.017,-.114)],
                        [.023,.024,.021],bronze,0,BRASS,9)
            if not low:
                for i in range(4):
                    x=-.146+i*.097
                    p.bead((x,.246,-.127),(.012,.012,.008),bronze,0,BRASS)
        p.bead((.123,1.108,-.13),(.008,.015,.008),bronze,0,BRASS)
        p.bead((.122,1.108,-.135),(.011,.011,.015),ebony,0,IRON)
        dial(p,1.816,-.134,low)
    @model('bornholm',11200,1940,proxy=True)
    def green(p,low=False):case(p,low,True)
    @model('standur',11200,1820,proxy=True)
    def oak(p,low=False):case(p,low,False)


def seats():
    @model('empireChair',6900,660,proxy=True)
    def chair(p,low=False):
        for s in sides:
            x=s*.207
            p.tube([(x*.89,.002,.243),(x*.948,.067,.223),(x,.397,.179),(x,.478,.181),
                    (x*.987,.711,.207),(x*.982,.869,.243)],
                   [.013,.015,.028,.024,.019,.027],mahogany,0,OAK,7 if low else 12,1 if low else 3)
            lathe(p,[(0,.009),(.011,.015),(.023,.018),(.032,.015),(.038,.013),(.298,.023),
                    (.303,.027),(.314,.027),(.32,.021),(.339,.028),(.357,.029),(.399,.022)],
                    mahogany,OAK,8 if low else 18,x,-.186)
            if not low:
                for h,r in [(.052,.014),(.287,.024),(.315,.028),(.364,.03)]:
                    hoop(p,x,h,-.186,r,r,.0018,bronze,BRASS,18)
            plank(p,(x,.405,0),(.044,.075,.431),mahogany,OAK)
            plank(p,(0,.403,s*.186),(.452,.078,.042),mahogany,OAK)
            if not low:plank(p,(0,.414,s*.208),(.434,.004,.006),bronze,BRASS,.001)
        plank(p,(0,.451,0),(.399,.078,.367),'445345',LINEN,.032)
        rows=[]
        for i in range(17):
            t=i/16-.5
            z=.227-.109*t**2
            y=.832-.025*cos(t*5)
            rows.append([(t*.45,y+h,z+d) for h,d in [(-.041,-.015),(.052,-.015),(.052,.016),(-.041,.016)]])
        p.seam(rows,mahogany,0,OAK,cap=True)
        for k in sides:
            p.tube([(t*.45,.832-.025*cos(t*5)+k*.035,.211-.109*t**2) for t in [(i-9)/18 for i in range(19)]],
                    .002,bronze,0,BRASS,5)
            p.tube([(k*.137,.474,.19),(k*.111,.561,.193),(k*.038,.682,.205),(k*.075,.797,.221)],
                [.013,.017,.023,.014],mahogany,0,OAK,8,2 if not low else 1)
        if not low:
            for r in [.03,.027,.009]:
                p.tube([(.05*cos(a),.816+r*sin(a),.21)for a in [tau*i/23 for i in range(24)]],.0021,reed,0,BRASS,6)


def ceramic():
    def vessel(p,c,k):
        lathe(p,[(0,.035),(.008,.037),(.013,.035),(.026,.043),(.064,.046),
           (.074,.05),(.077,.05),(.077,.047),(.068,.045),(.032,.04),(.018,.034),(.017,.001)],c,GLAZE,32)
        for y,r,t in [(.009,.037,blue),(.021,.04,blue),(.069,.048,k),(.076,.05,k)]:
            hoop(p,0,y,0,r,r,.00094,t,GLAZE,25)
        p.tube([(.036,.017,0),(.052,.021,0),(.066,.043,0),(.067,.061,.001),(.062,.066,0),(.044,.062,0)],
                 [.004,.0045,.0031,.0039,.004,.005],c,0,GLAZE,9,3)
        for i in range(10):
            a=i*tau/10
            for sign in sides:
                t=a+sign*.079
                p.tube([(.045*sin(a),.046,.045*cos(a)),(.046*sin(t),.039,.046*cos(t)),
                  (.0454*sin(t),.034,.0454*cos(t))],.0012,blue,0,GLAZE,5)
            p.bead((.0461*sin(a),.052,.0461*cos(a)),(.003,.004,.003),blue,0,GLAZE,5,4)
    @model('coffeeCup',4790,451,proxy=True)
    def cup(p,low=False):
        if low:
            lathe(p,[(0,.044),(.014,.081),(.02,.081),(.011,.046),(.012,.036),
                (.085,.049),(.085,.044),(.046,.036)],porcelain,GLAZE,17)
            hoop(p,0,.084,0,.05,.05,.0015,blue,GLAZE,16,4)
            p.tube([(.041,.032,0),(.066,.043,0),(.067,.07,0),(.04,.07,0)],.005,porcelain,0,GLAZE,5)
            return
        lathe(p,[(0,.047),(.007,.047),(.012,.068),(.016,.079),(.015,.081),(.02,.081),(.02,.077),
               (.012,.054),(.01,.048),(.009,.002)],porcelain,GLAZE,32)
        for r in [.049,.074,.081]:
            hoop(p,0,.011 if r<.06 else .02,0,r,r,.00103,blue,GLAZE,33)
        start=len(p.pos)
        vessel(p,'e2d9bf',blue)
        for i in range(start,len(p.pos)):
            x,z,y=p.pos[i]
            p.pos[i]=(x,z,y+.0091)

    @model('saucers',6520,559,proxy=True)
    def plates(p,low=False):
        if low:
            lathe(p,[(0,.09),(.016,.131),(.065,.13),(.082,.137),(.08,.121),(.068,.086)],
                   porcelain,GLAZE,20)
            for i in [0,2,4]:
                hoop(p,0,.022+.014*i,0,.132,.132,.0021,blue,GLAZE,13,4)
            return
        for i in range(5):
            y=i*.014
            lathe(p,[(h+y,r) for h,r in [(0,.089),(.007,.091),(.013,.119),(.019,.136),(.023,.138),
                  (.024,.138),(.022,.126),(.014,.093),(.011,.076),(.01,.001)]],
                  porcelain,GLAZE,32,x=.003*sin(i*3))
            hoop(p,.003*sin(i*3),y+.024,0,.136,.136,.001,blue,GLAZE)
        for r in [.091,.093,.122,.127]:hoop(p,0,.071 if r<.1 else .078,0,r,r,.0012,blue,GLAZE)

    @model('decanter',3450,341,proxy=True)
    def cut(p,low=False):
        if low:
            lathe(p,[(0,.061),(.013,.072),(.033,.065),(.139,.067),(.16,.065),(.211,.036),
                     (.243,.024),(.293,.024),(.303,.017),(.315,.021),(.343,.043),(.378,.003)],
                   '9ea8a1',GLASS,12)
            return
        lathe(p,[(0,.063),(.009,.068),(.023,.064),(.041,.067),(.149,.067),(.176,.063),(.192,.05),
               (.213,.028),(.235,.022),(.284,.02),(.287,.024),(.297,.027),(.302,.024)],'8c9488',GLASS,16)
        lathe(p,[(.292,.017),(.315,.018),(.344,.043),(.378,.017),(.38,.004)],'bbc0b1',GLASS,9)
        for j in range(16):
            a=j*tau/16
            p.tube([(.066*sin(a),.027,.066*cos(a)),(.072*sin(a),.053,.072*cos(a)),
                    (.067*sin(a),.134,.067*cos(a)),(.053*sin(a),.186,.053*cos(a))],
                   [.003,.0056,.005,.006],'9ea8a1',0,GLASS,5)
        for y in [.243,.258,.278]:
            hoop(p,0,y,0,.022,.022,.0031,'adad9f',GLASS)


if __name__=='__main__':
    empty()
    clocks()
    seats()
    ceramic()
    save(sys.argv[-1])
