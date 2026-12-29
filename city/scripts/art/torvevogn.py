"""Market wagon for the Amager greens. X runs towards the shafts, Y is up.
Both detail levels sit on the moving axles from wheels.py, in metres."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from wheels import *

PAINT, WILLOW = 31, 26
green,leaf,rail='31574a','426b58','28483b'
tar,bone,red='272822','e7dbae','963e2b'
weft,twine,reed='bfb9a6','876946','a47743'


def beam(p,path,w,h,c,kind=PAINT):
    """Octagonal moulding swept along a bent side rail."""
    points=list(map(Vector,path))
    b=min(w,h)*.167
    rows=[]
    for j,q in enumerate(points):
        tangent=points[min(j+1,len(path)-1)]-points[max(0,j-1)]
        out=Vector((-tangent.z,0,tangent.x)).normalized()
        up=out.cross(tangent).normalized()
        rows.append([q+up*u+out*v for u,v in [
            (-h*.5,-w*.5+b),(-h*.5+b,-w*.5),(h*.5-b,-w*.5),(h*.5,-w*.5+b),
            (h*.5,w*.5-b),(h*.5-b,w*.5),(-h*.5+b,w*.5),(-h*.5,w*.5-b)]])
    p.seam(rows,c,0,kind,cap=True)


def chassis(p,low):
    axles(p,-.973,.636,.769,walnut)
    plank(p,(0,.65,0),(2.703,.119,.122),walnut,BOARD)
    lathe(p,[(.571,.16),(.582,.186),(.634,.21),(.68,.21),(.699,.19)],steel,IRON,17,x=.976)
    lathe(p,[(.639,.281),(.667,.279),(.684,.253),(.698,.22)],'714d32',BOARD,20,x=.976)
    for s in sides:
        plank(p,(s*.975,.743,0),(.147,.109,1.23),'624429',BOARD,.01)
        plank(p,(0,.773,s*.347),(2.856,.135,.11),rail,PAINT,.011)
        if low:continue
        for x in [-1.242,-.747,.813,1.312]:
            plank(p,(x,.769,s*.343),(.06,.148,.127),forged,IRON)
        bind(p,[(-.86,.649,s*.267),(-.78,.642,s*.29),(-.493,.731,s*.338),
                (-.36,.786,s*.39)],.042,.021,steel,IRON)
        for x in [-1.326,1.334]:
            plank(p,(x,.757,s*.348),(.149,.154,.121),tar,IRON,.011)
            rivet(p,x,.757,s*.415,s,.021)
    for j in range(1 if low else 9):
        z=0 if low else (j-4)*.111
        plank(p,(0,.857,z),(2.61,.062,.994 if low else .108),ash,BOARD)


def flank(y):
    return .507+.381*(y-.88)


def lip(x):
    return 1.336+.046*step(.427,1.232,abs(x))+.109*step(.88,1.29,-x)


def hull(p,low):
    # The upper boards lift towards the head and tail of the rack.
    xx=[-1.339,-1.23,-1.073,-.95,-.742,-.49,-.13,.37,.571,.76,.949,1.157,1.34]
    for s in sides:
        def at(x,y,h=0):return (x,y,s*(flank(y)+h))
        for j,c in enumerate([rail,green,leaf]):
            rows=[]
            for x in xx:
                a=.873+.151*j
                b=a+.149 if j<2 else lip(x)
                rows.append([at(x,y,h) for y,h in [
                    (a+.008,-.034),(a,-.026),(a,-.007),(a+.007,0),
                    (b-.008,0),(b,-.008),(b,-.028),(b-.007,-.034)]])
            p.seam(rows,c,0,PAINT,cap=True,reverse=s>0)
        beam(p,[at(x,lip(x)+.006,-.013) for x in xx],.064,.052,rail)
        beam(p,[at(x,lip(x)+.034,-.012) for x in xx],.054,.01,'937147',BOARD)
        for offset,w,c in [(-.051,.053,tar),(-.049,.011,bone),(-.092,.005,bone)]:
            if not low or c==bone and w>.009:
                beam(p,[at(x,lip(x)+offset,.004) for x in xx],.009,w,c)
        if not low:
            beam(p,[at(x,.938,.004) for x in xx],.009,.008,bone)
            plank(p,(0,.866,s*.506),(2.728,.073,.081),tar,PAINT)
        for x in [-1.242,-.59,.48,1.248]:
            h=lip(x)
            center=(h+.825)*.5
            plank(p,at(x,center,.026),(.082,(h-.745)*1.072,.048),rail,PAINT,.009,pitch=s*.364)
            plank(p,at(x,h+.014,.037),(.095,.076,.067),tar,IRON,.009,pitch=s*.364)
            if low:continue
            plank(p,at(x,.87,.029),(.103,.133,.071),forged,IRON,.006,pitch=s*.364)
            for y in [.863,.973,1.113,1.243,h+.015]:
                rivet(p,*at(x,y,.066 if y in [.863,h+.015] else .054),s,.0125)
        for x in [-.624,.52]:
            y=lip(x)+.032
            p.tube([(x+.068*cos(j*pi/10),y+.061*sin(j*pi/10),s*(flank(y)-.028))
                    for j in range(11)],.011,steel,0,IRON,7)


def tail(p,low):
    # A removable board seats between the rear posts. Its curved crown
    # steps down to the cast corner irons. Two pin heads lift outwards.
    def back(y):
        return -1.279-.141*(y-.856)
    def crown(u):
        return 1.449+.142*exp(-7.23*u*u)+.057*step(.7,.967,abs(u))
    def pt(u,y,d=0):
        return (back(y)-d,y,u*(flank(y)-.02))
    zz=[i/15 for i in range(-15,16)]
    for j,c in enumerate([green,rail,green,leaf]):
        rows=[]
        for u in zz:
            a=.857+.16*j
            b=a+.158 if j<3 else crown(u)
            rows.append([pt(u,y,d) for y,d in [
                (a+.009,-.018),(a,-.012),(a,.012),(a+.008,.018),
                (b-.007,.018),(b,.012),(b,-.012),(b-.009,-.018)]])
        p.seam(rows,c,0,PAINT,cap=True)
    beam(p,[pt(u,crown(u),0) for u in zz],.053,.043,tar)
    beam(p,[pt(u,crown(u)-.042,.02) for u in zz],.009,.012,bone)
    if low:return
    # A pair of rounded, splayed strap hinges and their flared ends.
    for s in sides:
        rows=[]
        for y,w in [(.856,.042),(.935,.043),(1.142,.026),(1.253,.016),
                    (1.285,.028),(1.312,.027),(1.337,.003)]:
            rows.append([(back(y)-h,y,.346*s+z*w) for h,z in
                         [(.016,-1),(.039,-1),(.039,1),(.016,1)]])
        p.seam(rows,tar,0,IRON,cap=True)
        for y in [.943,1.094,1.298]:
            p.bead((back(y)-.043,y,s*.346),(.009,.015,.015),'84633a',0,BRASS,8,4)
        spoke(p,(-1.32,.877,.346*s-.093),(-1.32,.877,.346*s+.093),.017,steel)
        for y in [1.01,1.292]:
            at=pt(s,y,.02)
            p.tube([at, (at[0]-.021,y,s*(abs(at[2])+.073)),
                (-1.28,y,at[2]+s*.08),(-1.19,y,at[2]+s*.08)],.017,tar,0,IRON,7,3)
        p.tube([pt(s*.907,1.444,.016),pt(s*.916,1.583,.006),pt(s*.822,1.567,.009)],
               .011,forged,0,IRON,7,3)
    # Taper the white lining to tiny leaf-shaped stops at each corner.
    for s in sides:
        path=[pt(s*u,h,.022) for u,h in [(.665,1.26),(.618,1.194),(.473,1.162),
              (.377,1.197),(.196,1.204),(.087,1.165),(0,1.091)]]
        p.tube(path,[.002,.01,.006,.003,.006,.009,.006],bone,0,PAINT,5,4)
        p.bead(pt(s*.12,1.119,.022),(.006,.015,.052),bone,0,PAINT,9,4)


def front(p,low):
    # Rebate the headboard into the rising rails. Narrow bevels catch
    # the light, leaving the broad faces of the planks nearly planar.
    for j,c in enumerate([rail,green,leaf]):
        lo=.868+j*.167
        hi=lo+.165
        rows=[[(x,y,u*(flank(y)-.012)) for x,y in [
                (1.271,lo),(1.307,lo),(1.314,lo+.007),
                (1.314,hi-.007),(1.307,hi),(1.271,hi),
                (1.264,hi-.007),(1.264,lo+.007)]]
                for u in [-1,-.923,-.38,.38,.923,1]]
        p.seam(rows,c,0,PAINT,cap=True)
    beam(p,[(1.295,1.378,s*.688) for s in sides],.065,.047,rail)
    for y,h,c in [(1.331,.044,tar),(1.325,.009,bone),(1.287,.005,bone),(.923,.008,bone)]:
        beam(p,[(1.317,y,s*flank(y)) for s in sides],.01,h,c)
    if low:return
    for s in sides:
        bind(p,[(1.327,.847,s*.419),(1.328,.994,s*.447),
                (1.328,1.338,s*.545),(1.324,1.39,s*.551)],.064,.018,tar,IRON)
        for y in [.9,1.128,1.348]:
            p.bead((1.338,y,s*(.423+(y-.886)*.26)),(.008,.015,.015),'84633a',0,BRASS,8,4)


def coach_box(p,low):
    # Keep the worn centre of the cushion under the driver's pelvis.
    for s in sides:
        for x in [.742,1.131]:
            plank(p,(x,1.301,s*.404),(.078,.352,.099),walnut,BOARD)
        plank(p,(.936,1.428,s*.414),(.536,.069,.074),rail,PAINT)
        bind(p,[(1.534,.959,s*.436),(1.541,.893,s*.436),(1.266,.733,s*.436),
                (.967,.719,s*.436)],.047,.027,steel,IRON)
        p.tube([(.707,1.343,s*.596),(.719,1.584,s*.598),(.744,1.666,s*.599),
            (.853,1.689,s*.598),(1.105,1.647,s*.599),(1.159,1.59,s*.596),
            (1.165,1.346,s*.59)],.018,tar,0,IRON,8,2 if low else 5)
    plank(p,(1.463,.96,0),(.267,.043,1.136),walnut,BOARD)
    plank(p,(.939,1.452,0),(.459,.049,1.259),rail,PAINT)
    if low:return
    cushion=[(1.47,.202,.531),(1.492,.219,.547),(1.546,.217,.54),
             (1.562,.204,.526),(1.579,.168,.473),(1.585,.006,.009)]
    def corner(x):return math.copysign(abs(x)**.328,x)
    def edge(y,w,d):
        row=[]
        for j in range(52):
            t=tau*j/52
            x,z=w*corner(sin(t)),d*corner(cos(t))
            crease=.004*cos(31*t)+.0023*cos(51*t)
            sink=.05*exp(-16*z*z)*step(1.472,1.553,y)
            row.append((.928+x+crease,y-sink+crease,z))
        return row
    p.seam([edge(*section) for section in cushion],'723f2e',0,LEATHER,cap=True)
    path=edge(1.545,.218,.545)
    p.tube(path+[path[0]],.006,'ae8357',0,LEATHER,6,cap=False)
    for j in range(4):
        plank(p,(1.359+.065*j,.984,0),(.013,.01,1.104),forged,IRON)
    for s in sides:
        for z in [.337,.527]:
            p.bead((1.491,.991,z*s),(.017,.006,.017),steel,0,IRON,9,4)


def hamper(p,x,z,phase,low):
    """Lower tier of woven hampers, with the cloth caught below the lip."""
    n=16 if low else 52
    def rim(y,u,w,d,fall=0):
        a=u*tau
        ripple=cos(17*a+phase)+.61*sin(23*a+2.7*phase)+.42*cos(29*a)
        droop=.024*sin(4*a+phase)+.019*cos(7*a-3*phase)+.013*sin(9*a)
        k=1+(.007+.029*fall)*ripple
        return (x+w*k*sin(a),y+fall*droop+.005*sin(3*a+phase),z+d*k*cos(a))
    def row(y,w,d,f=0):
        return [rim(y,i/n,w,d,f) for i in range(n)]
    body=[(.889,.287,.182),(.932,.316,.187),(1.318,.354,.212),
          (1.421,.365,.216),(1.46,.36,.21)]
    p.seam([row(*s) for s in body],reed,0,WILLOW,cap=True)
    if not low:
        for i in range(10):
            sticks=[rim(y,i/10,w,d) for y,w,d in body]
            p.tube(sticks,.005,'92683c',0,WICKER,5)
    cloth=[(1.411,.39,.232,1.14),(1.427,.391,.229,1),
           (1.453,.368,.22,.337),(1.481,.388,.228,.226),
           (1.499,.38,.222,.176),(1.524,.316,.206),
           (1.537,.21,.157),(1.538,.063,.071)]
    p.seam([row(*s) for s in (cloth[::2] if low else cloth)],weft,0,LINEN,cap=True)
    if low:return
    for y,wide,t,colour in [(1.479,.39,.01,reed),(1.456,.376,.007,'a17142')]:
        loop=row(y,wide,.227,.268)
        p.tube(loop+loop[:1],t,colour,0,WICKER,6,cap=False)
    s=1 if z>0 else -1
    # Flatten the bail on the outside of each hamper for the next tier.
    handle=[(x+.139*cos(pi*i/19),1.481-.112*sin(pi*i/19),
             z+s*(.224+.025*sin(i*.36))) for i in range(20)]
    p.tube(handle,.016,'9b6236',0,WICKER,7)


def cover(p,s,low):
    # The loose end of a basket cloth is turned back over the gunwale.
    # A catenary at the hem lifts towards the two points of support.
    shift=-.146 if s<0 else -.183
    def point(u,v,offset=0):
        wave=sin(21*u-2.37*v)+.49*cos(51*u+v*1.418)+.216*sin(136*u-v*8)
        fold=.036*v*wave
        x=shift+(u-.5)*(.736+.093*v)+.038*sin(v*1.83+u*5)
        height=.345-.112*u+.148*sin(u*pi)+.042*sin(5*pi*u+1.12)
        top=1.472+.089*sin(pi*u)+.016*wave
        if v<.4:
            t=step(0,.4,v)
            y=lerp(top,lip(x)+.059,t)+.028*sin(3.14*t)
            z=lerp(.413,.713,v*2.5)+fold*.5
        else:
            t=(v-.4)/.6
            y=lip(x)+.059-height*t-.01*wave*t
            z=.72-.129*t+.094*sin(t*2.14)+fold+.015*sin(pi*u)
        return x,y,s*(z+offset)
    cols=13 if low else 54
    rows=[0,.18,.333,.4,.45,.56,.681,.763,.821,.869,.892,.932,.981,1]
    if low:rows=[0,.33,.41,.536,.78,1]
    p.seam([[point(i/cols,v) for i in range(cols+1)] for v in rows],
           'bcb8a9',0,LINEN,closed=False,reverse=s>0)
    if low:return
    def cord(v,r,c):
        p.tube([point(i/cols,v,.003) for i in range(cols+1)],r,c,0,LINEN,5)
    cord(.951,.0047,'855345')
    cord(.916,.0023,'a34d3b')
    cord(.998,.005,'c9b991')
    # The owner's initials embroidered in madder near the free corner.
    for path in [
        [(.184,.797),(.193,.627),(.226,.745),(.258,.637),(.266,.805)],
        [(.306,.806),(.312,.641)],[(.356,.65),(.351,.812)],[(.313,.72),(.352,.732)]]:
        p.tube([point(a,b,.006) for a,b in path],.0037,red,0,LINEN,5,4)


def ropes(p,low):
    # The lashings follow the shoulders of the lower hampers and pass
    # under the top tier. A turn round the staple holds the loose end.
    for x,w in [(-.624,-.415),(.52,.349)]:
        h=lip(x)+.032
        path=[(x+.032,h-.011,-.712),(x,h+.024,-.652),
              (lerp(x,w,.597),1.473,-.477),(w,1.496,-.392),(w,1.501,-.244),
              (w+.003,1.493,.19),(w-.008,1.496,.385),(lerp(x,w,.682),1.467,.475),
              (x,h+.027,.648),(x+.037,h-.011,.718)]
        p.tube(path,.012,twine,0,WICKER,7,2 if low else 4)
        if low:continue
        for s in sides:
            for j in range(2):
                loop=[]
                for i in range(13):
                    t=i*tau/12
                    loop.append((x+.036+.009*(j-i/12),h+.042+.021*sin(t),
                                 s*(flank(h)-.031+.023*cos(t))))
                p.tube(loop,.0085,twine,0,WICKER,6,cap=False)
            p.tube([(x+.037,h,.709*s),(x+.071,h+.031,.688*s),
                    (x+.04,h+.057,.642*s),(x+.004,h+.02,.65*s),
                    (x-.004,h+.01,.698*s),(x+.034,h+.045,.707*s),
                    (x+.061,h,.716*s),(x+.083,h-.094,.693*s)],
                   .011,twine,0,WICKER,7,3)
    # A flattened coil hangs on the forward iron, clear of the wheel.
    for i,c in enumerate([twine] if low else [twine,'916e48','9d7951','92704d']):
        path=[]
        for j in range(33):
            a=tau*j/32
            x=.462+(.062+.006*i)*sin(a)-.019*sin(2*a)+.043*cos(a)+.002*i
            y=1.214+(.192-.004*i)*cos(a)+.013*sin(a)+.006*cos(2*a+i)
            path.append((x,y,-(.717+.018*i+.006*sin(3*a+i)-.036*cos(a))))
        p.tube(path,.023 if low else .011,c,0,WICKER,6,cap=False)
    if not low:
        for j in range(3):
            y=1.31+j*.016
            p.tube([(.492+.061*sin(tau*i/16),y,-.72+.05*cos(tau*i/16))
                    for i in range(17)],.009,'795739',0,WICKER,6,cap=False)
        p.tube([(.522,1.342,-.757),(.567,1.281,-.764),(.536,1.261,-.765),
                (.515,1.285,-.762),(.55,1.316,-.766),(.564,1.161,-.761)],
               .01,twine,0,WICKER,7,4)


def market_wagon(p,low=False):
    chassis(p,low)
    hull(p,low)
    tail(p,low)
    front(p,low)
    coach_box(p,low)
    for s in sides:
        for i,x in enumerate([-.82,.007]):
            hamper(p,x,s*.242,s*1.362+i*2.1,low)
    cover(p,-1,low)
    ropes(p,low)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('torvevogn',32000,4350,False,False,True)(market_wagon)
    save(sys.argv[-1])
