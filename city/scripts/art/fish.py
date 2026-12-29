"""Den ferske fisk. Live fish use a straight rest pose from tail to nose.
The radial bend and tail beat are applied in metres in the vertex shader."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *
from morning import osier

COD,EEL,FIN=28,29,30


def body(p,profile,dorsal,side,pale,kind,n=23,j=4):
    rows=[]
    tones=[]
    for x,cy,h,r in curve(profile,j):
        row=[]
        for i in range(n):
            t=tau*i/n
            k=cos(t)
            row.append((x,cy+k*h,sin(t)*r))
            col=mix(side,dorsal,step(-.24,.771,k))
            tone=mix(col,pale,step(.02,-.84,k))
            tones.append(tint(tone,p.random.uniform(.948,1.072))+(1.,))
        rows.append(row)
    i=len(p.rgba)
    p.seam(rows,pale,0,kind,cap=True)
    p.rgba[i:i+len(tones)]=tones


def fin(p,a,b,colour,n=15,ray='b29b6d',radius=.00074,rays=True):
    points=[]
    faces=[]
    prev=0
    for j in range(n+1):
        t=j/n
        root=a(t)
        end=b(t)
        points.extend((root,end))
        if j:faces.append((prev-2,prev-1,prev+1,prev))
        if rays:p.tube([root,end],[radius,radius*.437],ray,0,FIN,4,cap=False)
        prev+=2
    p.mesh(points,faces,colour,0,FIN)


def eyes(p,x,y,w,r,low=False):
    for s in sides:
        if low:
            p.bead((x,y,w*s),(1.14*r,r,.5*r),'c9ae59',0,GLAZE,6,2)
            p.bead((x,y,(w+.39*r)*s),(.74*r,.74*r,.4*r),'162020',0,GLASS,5,2)
            continue
        p.bead((x,y,w*s),(1.39*r,1.302*r,.481*r),'423728',0,GLAZE,14,8)
        p.bead((x,y,(w+.215*r)*s),(r,r,r*.49),'c9ae59',0,GLAZE,16,9)
        p.bead((x+.094*r,y,(w+.377*r)*s),(r*.72,r*.73,r*.4),'162020',0,GLASS,14,8)
        p.bead((x+.471*r,y+.398*r,(w+.694*r)*s),.171*r,'eee9d9',0,GLAZE,8,4)


# Keep whole cross-sections along the spine. A single triangle from head to
# tail cuts across the tub when the swimming shader bends the fish.
def cod(p,low=False):
    # Three rounded dorsal fins, paired lower fins, a curved light
    # lateral line and a single barbel below the lower jaw.
    body(p,[(-.174,-.005,.014,.004),(-.156,-.004,.012,.007),
            (-.106,.0,.024,.014),(-.05,.003,.035,.021),(.018,.006,.049,.029),
            (.069,.005,.051,.033),(.114,.004,.044,.032),(.147,.006,.034,.029),
            (.168,.003,.027,.02),(.186,-.001,.013,.012),(.191,-.002,.007,.008)],
         '474734','968556','e3dab4',COD,12 if low else 31,2 if low else 5)
    for s in sides:
        lateral=[(-.159,.001,.005),(-.118,.003,.014),(-.078,.005,.019),(-.022,.013,.026),
                 (.013,.019,.029),(.043,.024,.03),(.084,.027,.031),(.123,.025,.028)]
        if low:
            p.seam([[(x,y+h,s*r) for h in (-.001,.001)] for x,y,r in lateral],
                   'e7daa6',0,FIN,closed=False)
        else:
            p.tube([(x,y,s*r)for x,y,r in lateral],.00119,'e7daa6',0,FIN,5,3)
            p.tube([(.11,.028,s*.028),(.095,.012,.033*s),(.099,-.019,s*.032),
                    (.116,-.032,s*.024),(.139,-.028,s*.015)],.0018,'473724',0,FIN,5,3)
            p.tube([(.105,.026,s*.03),(.093,.01,.034*s),(.095,-.019,s*.033),
                    (.114,-.033,s*.024)],.0016,'c8ac75',0,FIN,5,3)
            p.tube([(.19,-.003,s*.003),(.183,-.005,.017*s),(.166,-.009,s*.022),(.143,-.016,s*.026)],
                   [.0013,.0021,.0014,.00076],'382f20',0,FIN,6,3)
            p.tube([(.188,-.009,s*.006),(.171,-.016,.016*s),(.149,-.021,s*.023)],
                   [.0027,.006,.0031],'d2bd85',0,COD,7,3)
        fin(p,lambda t:(.086,-.015+t*.019,s*.033),
            lambda t:(.046-.027*sin(pi*t),-.046+.041*t,s*(.042+.013*sin(pi*t))),
            '826730',3 if low else 14,'bd9c56',rays=not low)
        fin(p,lambda t:(.101,-.032,s*(.007+.012*t)),
            lambda t:(.052+.02*t,-.057+.008*t,s*(.019+.013*t)),
            'a88142',3 if low else 8,'bc9e55',rays=not low)
    for x,u,y,v,h in [(-.139,-.081,.013,.028,.019),(-.075,.012,.03,.052,.025),
                       (.018,.081,.052,.053,.031),(-.141,-.08,-.013,-.024,-.016),
                       (-.077,.036,-.024,-.042,-.023)]:
        fin(p,lambda t:(x+(u-x)*t,lerp(y,v,t)-h*.23,0),
            lambda t:(x+(u-x)*t-.006-.015*math.sqrt(t),lerp(y,v,t)+h*sin(pi*(.048+.869*t))**.61,0),
            '746139',4 if low else 15,rays=not low)
    fin(p,lambda t:(-.154,.021*t-.016,0),
        lambda t:(-.207-.008*sin(pi*t),.072*t-.039,0),'746139',5 if low else 24,'9c8153',.0011,rays=not low)
    if not low:
        p.tube([(.175,-.017,0),(.17,-.031,0),(.166,-.041,-.002)],
               [.002,.0017,.00025],'ddc583',0,FIN,6,3)
    eyes(p,.149,.014,.0274,.0076,low)


def eel(p,low=False):
    body(p,[(-.321,0,.001,.001),(-.303,.003,.006,.003),(-.249,.004,.012,.006),
            (-.156,.002,.019,.011),(-.064,0,.021,.015),(.002,0,.024,.019),
            (.104,0,.024,.021),(.157,0,.023,.02),(.193,.002,.022,.021),
            (.226,.002,.019,.019),(.251,.001,.012,.015),(.266,-.002,.006,.008),
            (.269,-.003,.003,.005)],'343526','70633f','deba70',EEL,12 if low else 21,2 if low else 5)
    for s in sides:
        if not low:
            p.tube([(.267,-.003,.004*s),(.259,-.003,.011*s),(.251,-.004,.015*s),
                    (.239,-.006,.018*s),(.228,-.004,.019*s)],.00093,'342519',0,EEL,5,2)
        fin(p,lambda t:(.202,-.011+.017*t,.019*s),
            lambda t:(.163+.015*cos(t*tau),-.021+.025*t,s*(.024+.009*sin(t*pi))),
            '7b6232',3 if low else 11,'927b4d',rays=not low)
    for s in sides:
        end=.12 if s==1 else -.006
        # Anchor the coarse webs inside the body, one on each side of the tail.
        def root(t):
            x=-.321+t*(.321+end)
            return x,0 if low else .002+.016*step(-.31,-.129,x)*s,0
        def edge(t):
            y=.003+s*.03*sin(pi*t*.917)**.452
            return -.321+t*(.321+end),.0005*s if low and t==0 else y,0
        fin(p,root,edge,'5c5435',14 if low else 51,rays=False)
    eyes(p,.242,.009,.0149,.0042,low)


def smoke(p,low=False):
    # Fish stacked across a low tray, with a second layer over the tails.
    osier(p,.343,.239,.102,low)
    p.ellipse([(0,.039,0,.309,.204),(0,.087,0,.317,.21)],'705030',0,PLAIN,23)
    count=5 if low else 9
    for i in range(count):
        x=.051*sin(i*1.472)
        z=-.165+i*.073 if i<5 else -.119+(i-5)*.084
        y=.102+(.036 if i>=5 else .0)+.004*sin(i)
        start=len(p.pos)
        scale=.824+.212*p.random.random()
        def xyz(u,v,n):
            return x+scale*u,y+scale*v,z+scale*n
        length=.172*scale
        body(p,[(x+dx*length,y+dy*scale,h*scale,d*scale) for dx,dy,h,d in [
            (-.793,.006,.006,.008),(-.625,.002,.01,.017),(-.36,0,.017,.024),
            (.03,0,.02,.034),(.49,.003,.018,.032),(.816,.004,.015,.022),(1,.006,.006,.008)]],
            '9c632d','d29543','c48638',COD,8 if low else 17,1 if low else 2)
        fin(p,lambda t:xyz(-.127,.002,.023*t-.014),
            lambda t:xyz(-.169-.016*abs(2*t-1),.012,.076*t-.038),'523321',n=6,rays=not low,ray='704627')
        if not low:
            p.tube([xyz(.103,.018,-.019),xyz(.094,.021,.008),xyz(.108,.012,.026)],.0017,'67351f',0,FIN,5,3)
            p.bead(xyz(.133,.018,.005),(.005,.003,.005),'2c2118',0,GLAZE,8,5)
        swivel(p,start,(x,y,z),(.14*sin(i*.88)+(pi if i%2 else 0)),.109*sin(i),.034*cos(i*4.2))


def dip(p,low=False):
    """Short dip net. The origin is the grip at the heel of the shaft."""
    r=.121
    n=14 if low else 31
    p.tube([(0,-.076,0),(0,.003,0),(0,.479,0)],[.017,.015,.011],'785532',0,24,7 if low else 13)
    for h in [.036,.049,.399,.412,.425,.438,.451]:
        hoop(p,0,h,0,.014,.014,.003,hemp,WICKER,9 if low else 17,5)
    def mesh(i,t):
        a=tau*i/n
        w=r*(1-.977*t**2.1)
        return w*cos(a),.592+w*sin(a)-t*.014,.144*t
    p.tube([mesh(i,0)for i in range(n+1)],.0045,'65513a',0,IRON,6)
    for i in range(n):
        for s in sides:
            p.tube([mesh(i+s*j*.5,j/12)for j in range(13)],
                   .0011,'58422c',0,WICKER,3,cap=False)
    for j in [1,3,5,7,9]:
        p.tube([mesh(i,j/12) for i in range(n+1)],.00126,'705938',0,WICKER,3,cap=False)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('cod',4584,730,False,False,proxy=True)(cod)
    model('eel',3642,780,False,False,proxy=True)(eel)
    model('smoked',8317,834,proxy=True)(smoke)
    model('dipnet',6884,631,False,False,True)(dip)
    save(sys.argv[-1])
