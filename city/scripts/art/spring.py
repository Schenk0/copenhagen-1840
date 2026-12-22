"""Public water supply. A bored timber stock, supported iron walking
beam, draw rod and bound open pail. Measured in the operator's frame."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *

stone=23
steel='45413c'
edge='837360'
strap='423830'
worn='87654b'
wood='534336'
pivot=3.554


def collar(p,y,r,h,low):
    lathe(p,[(y,r),(y+.004,r+.009),(y+h-.005,r+.01),(y+h,r+.003)],
          steel,IRON,10 if low else 24,irregular=.008)
    if low:return
    hoop(p,0,y+.004,0,r+.008,r+.008,.0029,edge,IRON)
    for i in range(7):
        a=tau*i/7+y
        p.bead(((r+.008)*sin(a),y+h/2,(r+.008)*cos(a)),(.008,.01,.009),
               edge,0,IRON,7,4)


def stock(p,low=False):
    # Rough hewn wood darkens at ground level and immediately below the spout.
    n=14 if low else 56
    profile=[(-.053,.168),(.02,.176),(.086,.181),(.313,.166),(.604,.162),(.862,.164),
             (1.049,.157),(1.389,.156),(1.712,.148),(2.461,.147),(2.894,.151),
             (3.188,.148),(3.214,.143),(3.217,.098),(3.187,.067),(2.95,.067)]
    rows=[]
    tones=[]
    for y,r in profile:
        row=[]
        for i in range(n):
            t=tau*i/n
            k=r+.0033*cos(t*5+.42*y)+.0027*sin(13*t)+p.random.uniform(-.0014,.0014)
            drip=(1-step(.989,1.083,y))*step(.63,.98,-sin(t))
            tones.append((.78+.22*step(.024,.68,y)-.23*drip)*
                    (1+.059*sin(t*12)+.036*cos(t*8)+p.random.uniform(-.033,.042)))
            row.append((k*sin(t),y,k*cos(t)))
        rows.append(row)
    p.seam(rows,wood,0,24,cap=True,shades=tones)
    for y,r,h in [(0,.179,.104),(.299,.17,.052),(.863,.169,.069),
                  (1.152,.164,.051),(2.838,.154,.054),(3.121,.152,.082)]:
        collar(p,y,r,h,low)
    if not low:
        for i in range(18):
            y=p.random.uniform(.02,2.911)
            h=p.random.uniform(.089,.49)
            t=p.random.uniform(0,tau)
            points=[]
            for j in range(7):
                a=t+.008*sin(.49*i+j)
                v=min(3.21,y+j*h/6)
                r=.151+.016*(1-step(.711,1.501,v))+.004*cos(a*5+.42*v)+.0027*sin(13*a)
                points.append((r*sin(a),v,r*cos(a)))
            p.tube(points,[.0001,.0013,.0013,.0021,.0018,.001,.0002],
                   p.random.choice(['937358','34271d','281e18']),0,OAK,4)
        for t in (2.12,3.8,.24,-2.62):
            x=.24*sin(t)
            z=.24*cos(t)
            p.ellipse([(x,y,z,w,d) for y,w,d in [(-.022,.127,.097),(.013,.126,.095),
                       (.024,.088,.071),(.026,.054,.047)]],'71665a',0,stone,11)
    # Iron saddle across the top. The lever's short end lifts the pump rod.
    for s in (-1,1):
        p.tube([(s*.045,2.851,.139),(s*.045,3.133,.154),(s*.045,3.31,.172),
                (s*.045,pivot,.17)],[.018,.024,.022,.021],steel,0,IRON,8)
        p.bead((s*.046,pivot,.17),(.024,.039,.037),strap,0,IRON,10)
    p.tube([(-.081,pivot,.17),(.081,pivot,.17)],.016,edge,0,IRON,9)
    # The discharge pipe, with a folded brass lip and dark, open end.
    p.tube([(-.134,1.044,0),(-.167,1.044,0),(-.185,1.044,0),(-.194,1.044,0)],
           [.089,.085,.081,.065],steel,0,IRON,16)
    p.tube([(-.159,1.044,0),(-.209,1.044,0),(-.278,1.051,0),(-.372,1.043,0),
            (-.423,1.022,0),(-.444,.993,0),(-.448,.963,0)],
           [.059,.057,.043,.039,.041,.039,.037],'786048',0,BRASS,16,1 if low else 3)
    lathe(p,[(.926,.039),(.932,.046),(.948,.045),(.957,.037),(.973,.038)],'937452',BRASS,18,x=-.448)
    lathe(p,[(.925,.031),(.931,.032)],'211b18',IRON,15,x=-.448)
    if not low:
        p.tube([(-.151,.873,0),(-.188,.898,0),(-.21,.969,0),(-.357,1.023,0)],
               [.022,.017,.013,.012],steel,0,IRON,7,4)
        p.tube([(-.27,1.05,0),(-.25,1.05,0)],.05,edge,0,BRASS,12)
        p.tube([(-.328,1.066,0),(-.348,1.109,0),(-.343,1.123,0)],.009,edge,0,BRASS,8,2)


def rocker(p):
    p.tube([(0,.026,-.17),(0,.047,-.103),(0,.006,0),(0,.009,.168),
            (0,-.041,.342),(0,-.047,.438)],
           [.026,.02,.031,.023,.018,.021],steel,0,IRON,11,3)
    p.tube([(-.041,0,0),(.041,0,0)],.037,strap,0,IRON,15)
    for h,z in [(.026,-.17),(-.047,.438)]:
        p.tube([(-.037,h,z),(.037,h,z)],.013,edge,0,IRON,8)
        for s in (-1,1):
            p.bead((s*.023,h,z),(.011,.026,.026),steel,0,IRON,9,5)


def piston(p):
    p.tube([(0,-.708,0),(0,-.14,0),(0,0,0)],[.017,.014,.011],edge,0,IRON,8)
    p.bead((0,0,0),(.016,.022,.022),steel,0,IRON)


def rod(p):
    p.tube([(0,0,0),(0,-.24,0),(0,-1.27,0),(0,-2.118,0),
            (0,-2.495,0)],[.013,.011,.013,.015,.013],steel,0,IRON,10)
    p.bead((0,0,0),(.015,.021,.022),steel,0,IRON)
    lathe(p,[(-2.506,.019),(-2.495,.026),(-2.44,.024),(-2.258,.02),
           (-2.21,.022),(-2.131,.024),(-2.121,.019)],worn,OAK,14,irregular=.011)
    for y in (-2.517,-2.143):
        lathe(p,[(y,.022),(y+.004,.027),(y+.027,.026),(y+.034,.02)],edge,IRON,12)
    p.bead((0,-2.521,0),(.022,.015,.022),strap,0,IRON)


def pail(p,low=False,up=False):
    h=.347
    n=14
    lathe(p,[(0,.138),(.033,.137),(.042,.131)],'65442b',OAK,n)
    for i in range(n):
        t=i*tau/n
        head=h+p.random.uniform(-.0038,.004)
        brass=i==0 or i==n//2
        if brass:head+=.032
        c=p.random.choice(['a17650','9a7048','8b623e','856041','af855c','956d49'])
        if low:
            y=[(0,.14),(head,.177),(head,.163),(.033,.13)]
            fractions=[-.499,.499]
        else:
            y=[(0,.135),(.006,.14),(.344,.177),(head-.004,.177),(head,.174),
               (head,.163),(head-.003,.16),(.336,.158),(.042,.123),(.03,.126)]
            fractions=[-.497,-.451,.041,.436,.49]
        p.seam([[(sin(t+j*tau/n)*r,b,cos(t+j*tau/n)*r) for j in fractions]
                 for b,r in y],c,0,OAK,closed=False)
    for y in [.042,.267,.314]:
        r=.142+y*.109
        lathe(p,[(y,r-.006),(y+.003,r+.004),(y+.019,r+.005),(y+.023,r+.001)],
              '565049',IRON,n)
        if not low:
            for i in range(0,n,3):
                t=i*tau/n
                p.bead((sin(t)*(r+.004),y+.011,cos(t)*(r+.004)),.005,edge,0,IRON,6,3)
    if low:return
    for s in (-1,1):
        plank(p,(0,.33,s*.18),(.036,.103,.015),steel,IRON,.002)
        p.tube([(0,.354,s*.16),(0,.354,s*.199)],.014,edge,0,IRON,8)
        p.bead((0,.354,s*.199),.013,steel,0,IRON)
    grip=[(.0 if up else -.196*sin(t),.354+(.226 if up else -.142)*sin(t),.192*cos(t))
          for t in (i*pi/26 for i in range(27))]
    p.tube(grip,.007,edge,0,IRON,7)
    p.tube(grip[10:17],[.01,.013,.014,.014,.014,.013,.01],worn,0,OAK,8)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('pump',11434,1346,False,False,True)(stock)
    model('leverBeam',1367,224,False,False)(rocker)
    model('pumpRod',911,146,False,False)(rod)
    model('piston',301,72,False,False)(piston)
    model('waterPail',3893,602,False,False,True)(pail)
    save(sys.argv[-1])
