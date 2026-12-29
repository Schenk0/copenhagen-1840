"""A working Øresund jolle at Gammel Strand. Metres, bow +X, water Y=0,
quay on the starboard side (+Z). Both meshes use the boats.py material IDs.
"""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from boats import *
from rigging import block,belay,swinging
from morning import osier
from pier import wash


class Jolle(Lines):
    def sheer(self,t):
        return .481+.155*t*t+.047*t**4+.033*t


def hull(p,b,low):
    # Each course laps its neighbour, turning in quite sharply at the ends.
    # Exposed wood below the rubbing strake, rubbed green paint above it.
    stock=['453128','523523','6d4630','6b4432','552f22','7c3e2d','884833','803e2c','ab9771','adac87']
    frames=[i*.112 for i in range(-8,9)]
    for s in sides:
        for i,c in enumerate(stock):
            if low and i not in (4,7,9):continue
            kind=BAND if i>=8 else STRAKE
            if low:ring=[({4:-4,7:-2,9:-1}[i],0),(1,.016)]
            elif i<4:ring=[(-.11,.019),(.08,.024),(1.05,.001)]
            else:ring=[(-.11,.019),(-.06,.026),(.067,.024),(.94,.002),
                       (1.03,.002),(1.05,-.027),(.13,-.028),(-.11,-.014)]
            rows=[[b.pt(t,(i+a)/10,s,z*(1-.63*abs(t)**5))for a,z in ring]for t in b.samples]
            p.seam(rows,c,0,kind,closed=not low and i>=4,cap=not low and i>=4,reverse=s>0,
                   shades=[1+.045*sin(t*24+i)-.19*abs(t)**6 for t in b.samples for _ in ring])
        for q,z,w,h,c,kind in [(.793,.039,.079,.053,black,RAIL),(.852,.021,.047,.021,'dfbf88',DECK),
                                (1.008,-.021,.127,.067,'a47a51',RAIL),(.853,-.087,.078,.073,oak,DECK)]:
            if low and q<1:continue
            beam(p,[b.pt(t,q,s,z)for t in b.samples],w,h,c,kind)
        if low:continue
        # Clench nails and short broken streaks of wear in the paint.
        for t in frames:
            for i in (5,6,7,9):
                at=b.pt(t,(i+.096)/10,s,.019*(1-.63*abs(t)**5))
                p.tube([at,at+Vector((0,0,.013*s))],[.012,.008],nail,0,LEAD,5)
        for j in range(41 if s>0 else 13):
            t=p.random.uniform(-.88,.84)
            q=p.random.choice([.893,.962])+p.random.uniform(-.014,.014)
            r=p.random.uniform(.007,.061)
            def chip(dt,h):
                a=t+r*dt
                y=q+.009*h
                return b.pt(a,y,s,(.029-.024*(y*10%1))*(1-.63*abs(a)**5))
            p.mesh([chip(0,0),chip(.31,-.27),chip(1,.21),chip(.6,.35),chip(.36,1.08)],
                   [(0,1,2,3,4)],p.random.choice(['805138','ac845b','ccad7a']),0,SLAT,reverse=s<0)
        for t in frames:
            qs=[b.sea(t,.064),.672,.812,.942,1]
            beam(p,[b.pt(t,q,s,-.054)for q in qs],.069,.082,drift,upright=2)
    for t in sides:
        path=[(v.x,v.y,0)for v in [b.pt(t,q,1)for q in (.012,.56,.817,1.076)]]
        beam(p,path,.142,.133,drift,DECK,True)
        if low:continue
        beam(p,[(x+.071*t,y,0)for x,y,z in path],.025,.079,wrought,LEAD,True)
        for f in (.76,.95,1.064):
            x,y,z=b.pt(t,f,1)
            plank(p,(x,y,0),(.163,.035,.149),wrought,LEAD)
    if not low:beam(p,[(x,y-.027,0) for x,y,z in (b.pt(t,0,1)for t in b.samples)],.121,.14,black)
    start=len(p.pos)
    rudder(p,b)
    swivel(p,start,(-3.245,.72,0),yaw=.362)


def deck(p,b,low):
    # Fitted sole boards, frames, thwart knees and pairs of thole pins.
    edge=[b.pt(t,b.sea(t,.087),1)for t in b.samples]
    p.seam([[(x,y,z*s)for s in sides]for x,y,z in edge],drift if low else tar,0,SLAT,closed=False)
    if not low:
        for i in range(-5,6):
            path=[(x,.099,i*.147) for x,y,z in edge if z>.147*(abs(i)+.48)+.066]
            beam(p,[path[0],path[-1]],.141,.044,p.random.choice([drift,'987754','b48c64']),SLAT)
        beam(p,[(-2.324,.152,0),(2.435,.152,0)],.136,.064,oak)
    for x in (-1.428,-.115,1.277):
        z=b.pt(x/b.half,.92,1,-.054).z
        beam(p,[(x,.403,z*s)for s in sides],.287,.066,'ba9167')
        if low:continue
        for s in sides:
            beam(p,[(x,.407,s*(z-.187)),(x,.45,s*(z-.081)),(x,b.sheer(x/b.half)+.028,s*z)],
                 [.041,.071,.087],.079,oak,upright=2,k=3)
            for a in sides:
                p.tube([(x+a*.086,y,s*(z-.128))for y in (.428,.443)],.014,nail,0,LEAD,7)
    for sign,x,y in [(1,2.864,.733),(-1,-2.833,.674)]:
        # A short eye splice goes over a wooden fairlead. The moving
        # line to shore starts at its outer end in harbour.ts.
        bow=sign>0
        fair=(2.993,.768,.295) if bow else (-2.997,.706,.343)
        at=(2.963,.739,.244) if bow else (-2.962,.677,.291)
        a,h,d=at
        cable(p,[(x,y,0),(a,h+.037,d),fair],.015,'a78f6c')
        if low:continue
        plank(p,at,(.198,.044,.123),oak,DECK,.009,yaw=.665*sign)
        for side in sides:
            i,j=a+side*.048,d-side*.037*sign
            p.tube([(i,h+.011,j),(i,h+.064,j),(i+.018*side,h+.08,j-.014*side*sign)],
                   [.029,.026,.018],ash,0,DECK,8)
        z=b.broad(x/b.half)-.018
        beam(p,[(x,y-.118,z*s)for s in sides],.149,.104,ash)
        eyestrap(p,x,y-.083,0,.047)
        cable(p,[(x,y,0),(.68*x+.32*a,y+.013,d*.32)],.023,'766045')
    if low:return
    for t in (-.736,-.15,.28,.59):
        for s in sides:
            for k in sides:
                at=b.pt(t+k*.019,1,s,-.03)
                p.tube([at,at+Vector((.023*k,.153,0))],[.023,.018],ash,0,DECK,8)
    # Lay the oars inboard on the port side, blades aft.
    for x,z in [(-.313,-.402),(-.188,-.563)]:
        p.tube([(x+u,.472,z)for u in (-1.773,-1.23,-.93,1.317,1.386,1.437,1.712)],
               [.016,.022,.035,.036,.034,.023,.022],'bc8a59',0,DECK,9)
        beam(p,[(x+u,.471,z)for u in (-1.782,-1.723,-1.28,-1.113,-1.006)],
             [.122,.141,.129,.117,.052],[.012,.022,.035,.041,.039],'ad8055',SLAT,k=3)
        for u in (-.083,0,.083):
            p.tube([(x+u+k*.04,.472,z)for k in sides],.042,'583c2e',0,RAIL,8)


def mast(y):
    return Vector((1.302-.042*y,y,0))


def sprit(y):
    return Vector((1.288-.116*y,y,-.279))


def rig(p,b,low):
    # Sprit brought to the mast, its heel in a rope strop. No boom.
    for path,ends,r,c in [(mast,[.149,.77,4.76,5.55],[.082,.071,.047,.034],'ac7a4d'),
                          (mast,[5.53,5.584],[.074,.052],tar),
                          (sprit,[.816,1.495,4.626,5.318],[.029,.052,.044,.026],'95633a')]:
        p.tube([path(h) for h in ends],r,c,0,DECK,7 if low else 14)
    cable(p,[mast(4.986),(3.174,.8,0)],.015,tar,.014)
    for s in sides:
        foot=b.pt(.212,1,s,.012)
        up=mast(4.946)+Vector((0,0,.059*s))
        if low:cable(p,[foot,up],.015)
        else:
            belay(p,foot,up)
            cable(p,[foot,foot+Vector((.025,-.18,.058*s))],.019)
    if low:return
    for y in (.478,1.106,1.136,4.824,4.867,4.911,4.954,4.998,5.438):
        x,y,z=mast(y)
        r=.082-y*.0056
        hoop(p,x,y,z,r,r,.016,hemp if y<4 else tar,CORD,17)
    for s in sides:
        cable(p,[(1.257+.067*s,1.12,-.026),(1.19+.04*s,.858,-.267),sprit(.845)],.017,tar)
        beam(p,[(1.272,.761,.053),(1.272+.094*s,.788,.136),(1.272+.155*s,.806,.155)],
             [.052,.049,.032],.048,drift)
    plank(p,(1.292,.445,0),(.239,.066,.213),oak,DECK)
    block(p,(1.148,5.25,.061),.056)
    cable(p,[(1.34,.806,.112),(1.166,5.301,.075),(1.104,5.262,.081),(.994,4.712,-.062)],.011,hemp)
    for i in range(5):
        cable(p,[(1.286+(.089-.037*cos(a))*sin(a)-.031*cos(a),.665+.145*cos(a)+.006*i,
                  .134+i*.016+.027*sin(a+.5))for a in (tau*j/24 for j in range(25))],.01,hemp)
    cable(p,[(1.325,.818,.135),(1.271,.735,.191),(1.262,.607,.245),(1.27,.461,.292),
             (1.216,.45,.362),(1.185,.445,.529)],.009,hemp,smooth=4)


def cloth(u,v):
    # Two pinches above, low loose belly clear of the thwarts below.
    # Gather the panel widths towards the luff, deepen the creases
    # opposite the ties and let them run out diagonally into the foot.
    b=sin(pi*u)
    bottom=step(.49,0,v)
    ease=max(0,1-v/.625)
    pinch=sin(pi*ease)**2 if v<.625 else sin((v-.625)*4*pi)**2
    y=1.184+3.515*v+(.414*u-.064*b)*step(.89,1,v)-(.222*b+.199*u)*bottom
    x=mast(y).x-.091-u*(.324+3.173*ease**1.52+(.104+.139*ease)*pinch)
    a=u*38+3.8*v+1.9*sin(u*8+v*3)
    ridge=sin(a)+.54*cos(1.69*a+v*17)+.29*sin(38*v+u*3)
    z=-.068-.155*u-.315*b*ease+(.043+.046*pinch+.027*bottom)*ridge*b**.42
    z+=.032*sin(28*v)*u*ease+.022*sin(26*v-13*u)*b*bottom
    return Vector((x+.037*ridge*b*(1-ease),y+.043*ridge*b*bottom,z))


def smakke(p,low):
    m,n=(21,16)if low else (84,64)
    panels=['d49666','ddad7d','ce9769','daa472','c88a57','da9e65','ba774e']
    rows=[];uv=[];dye=[];weights=[]
    for j in range(n+1):
        v=j/n
        row=[]
        for i in range(m+1):
            u=i/m
            row.append(cloth(u,v))
            c=panels[min(6,i*7//m)]
            # Repairs cut from lighter cloth and unevenly weathered seams.
            if .32<u<.423 and .08<v<.161 or .747<u<.856 and .036<v<.103:c='e5b481'
            hem=min(1.,u*47,(1-u)*47,v*26,(1-v)*27)
            f=.717+.294*hem+.042*sin(35*u+v*13)-.113*step(.13,0,v)+.071*sin(u*7-4*v)
            dye.append(tint(rgb(c),f)+(1.,))
            uv.append((u*7*.563,v*4.11))
            weights.append(.39*sin(pi*u)*sin(v*pi)*step(.625,.17,v))
        rows.append(row)
    start=len(p.pos)
    p.seam(rows,canvas,0,SAIL,closed=False,uv=uv,reverse=True)
    p.rgba[start:]=dye
    swinging(p,start,weights)
    cable(p,[rows[0][-1],(-2.51,.615,-.414),(-2.343,.551,-.508)],.018,'895f41')
    if low:return
    # Bolt ropes, lacing at the luff and a pair of spun-yarn ties.
    for i in (0,-1):
        cable(p,rows[i],.016,'b5875c')
        cable(p,[row[i] for row in rows],.017,'946342')
    cable(p,[cloth(1,1),sprit(5.146)],.021,hemp)
    for i in range(0,n+1,8):
        x,y,z=rows[i][0]
        hoop(p,x+.072,y,z*.475,.104,.096,.011,'b79063',CORD,14)
    for v in (.625,.875):
        x,y,z=cloth(0,v)
        for k in (-1,1):
            hoop(p,x-.116,y+.018*k,-.121,.294,.211,.018,'68412c',CORD,24)
        cable(p,[(x-.24,y,.069),(x-.263,y-.033,.087),(x-.217,y-.054,.102),
                 (x-.218,y-.007,.061),(x-.28,y-.08,.051),(x-.292,y-.236,.032)],.013,hemp,smooth=3)


def herrings(p):
    profile=[(-.159,.006),(-.078,.031),(.013,.046),(.088,.041),(.121,.037),(.149,.026),(.183,.008)]
    for i in range(8):
        x,y,z=.047*sin(i*7),.082+.043*(i//3),((i%3)-1)*.097+(.041 if i>=6 else 0)
        rows=[];dye=[]
        for u,w in profile:
            row=[]
            for j in range(8):
                a=tau*j/8
                row.append((x+u,y+.54*w*sin(a),z+w*cos(a)+.72*u*u))
                dye.append(rgb(['d3c09d','e5ddc1','a9b5b2','48666a','273e45','3a555c','9ca49a','cfb88f'][j])+(1.,))
            rows.append(row)
        start=len(p.pos)
        p.seam(rows,'bac4bf',0,LEAD,cap=True)
        p.rgba[start:]=dye
        p.mesh([(x+u,y,z+v)for u,v in [(-.143,.016),(-.218,-.021),(-.194,.018),(-.222,.054)]],
               [(0,1,2),(0,2,3)],'657576',0,LEAD)
        p.bead((x+.139,y+.014,z+.001),(.011,.005,.012),'262321',0,LEAD,7,4)
        swivel(p,start,(x,y,z),yaw=(i%2)*pi+.224*sin(i*2),roll=.081*cos(i))


def stores(p,low):
    if low:
        p.ellipse([(-.115,.436,.282,.242,.161),(-.115,.607,.282,.327,.225)],ochre,0,CORD,10)
        return
    # The quay's tub and willow creel share their shape with the boats.
    # Convert shop material codes to shipwright codes at the point of use.
    start=len(p.pos)
    wash(p,-1.936,.121,.309,.214,.357,False)
    for i in range(start,len(p.pos)):
        kind=LEAD if int((1-p.roles[i][1])*128)==IRON else DECK
        p.roles[i]=(0,1-(kind+.5)/128)
    start=len(p.pos)
    osier(p,.319,.211,.162,low=True,handle=True)
    for i in range(20):
        a=i*tau/20
        p.tube([(r*.321*sin(a),h,r*.212*cos(a))for h,r in [(.008,.757),(.062,.927),(.158,1.02)]],
               .005,'8e613b',0,WICKER,5,cap=False)
    for h in (.09,.132,.153):
        hoop(p,0,h,0,.327,.218,.005,'c4915a',WICKER,31,5)
    p.roles[start:]=[(0,1-(CORD+.5)/128)]*(len(p.pos)-start)
    p.ellipse([(0,.017,0,.233,.15),(0,.068,0,.267,.171)],'4a4b41',0,DECK,18)
    herrings(p)
    swivel(p,start,(0,0,0),yaw=-.247)
    p.pos[start:]=[(x-.115,z-.282,y+.436)for x,z,y in p.pos[start:]]
    coil(p,.53,.126,.429,6,.139,.014)
    coil(p,1.947,.126,-.325,4,.119,.012)


def net(p,b,low):
    # A wet net hauled over the near rail, meshes closing in at the folds.
    def knot(u,v):
        x=-2.068+1.452*u+.089*sin(pi*u)*sin(5*v+u*6)
        t=x/b.half
        r=step(.08,.503,v)
        curl=sin(21*u+v*4)+.43*sin(35*u)
        sag=.107*abs(2*u-1)**6-.069*sin(pi*u)+.021*curl
        y=b.sheer(t)+.056+sag*step(.367,0,v)-(.309+.169*sin(pi*u))*step(.484,1,v)
        z=b.broad(t)-.17+.301*r-.048*step(.75,1,v)
        return Vector((x,y,z+.023*curl))
    for j in range(10):
        a=knot(j*.1,0)
        d=knot(j*.1+.074,0)
        col=['a34a2b','c88749','ba7337','9c6439'][j%4]
        p.tube([a,a.lerp(d,.17),a.lerp(d,.86),d],[.026,.046,.048,.032],col,0,DECK,6 if low else 9)
        if not low:
            p.tube([a.lerp(d,.55),a.lerp(d,.69)],.05,'e3c794',0,CORD,9)
            p.bead(knot(j*.1+.04,1),(.029,.033,.018),wrought,0,LEAD,6,4)
    m,n=28,12
    for v in (0,1):cable(p,[knot(i/m,v) for i in range(m+1)],.014,tar)
    if low:return
    for j in range(n):
        for i in range(m):
            e=(i+j)%2
            p.tube([knot((i+e)/m,j/n),knot((i+1-e)/m,(j+1)/n)],.0052,
                   '93704d' if e else '63472f',0,NET,4,cap=False)
    for i in (0,1):
        cable(p,[knot(i,j/n)for j in range(n+1)],.01,tar)
        at=knot(i,0)
        pin=b.pt(-.717 if not i else -.169,1,1,-.03)+Vector((.017 if not i else -.017,.114,0))
        cable(p,[at,pin],.012,hemp,.007)
        hoop(p,*pin,.028,.028,.01,'ad885a',CORD,12)
    for t in (.083,.455):
        x,y,z=b.pt(t,1,1,.143)
        cable(p,[(x,y-.061,z),(x+.013,y+.041,z-.109),(x,y+.057,z-.238),(x,y-.031,z-.268)],
              .013,hemp,smooth=3)
        p.ellipse([(x,y+h,z,r,r)for h,r in [(-.413,.019),(-.36,.068),(-.31,.082),
                   (-.124,.077),(-.08,.058),(-.046,.016)]],hemp,0,CORD,10)
        for j in range(7):
            hoop(p,x,y-.122-.035*j,z,.079,.079,.012,'8c6544',CORD,13,5)


def fishing(p,low=False):
    b=Jolle(beam=2.046,depth=.504,transom=.043,full=.178)
    if low:b.samples=b.samples[::3]
    hull(p,b,low)
    deck(p,b,low)
    rig(p,b,low)
    smakke(p,low)
    stores(p,low)
    net(p,b,low)


if __name__=='__main__':
    empty()
    model('smakke',59000,3600,False,False,proxy=True)(fishing)
    save(sys.argv[-1])
