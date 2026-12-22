"""Cross-body mail pouch and light hand baggage."""
from sewing import *


def satchel(p):
    leather='764027'
    edge='49291b'
    brass='ad8151'
    thread='a8794e'
    width=.035
    # Fit the belt behind the waist, over one shoulder, and around the ribs,
    # rotating the broad side from the back to the front of the coat.
    guides=[
        (-.121,.973,-.204,1,.04,0),(-.103,1.08,-.157,1,.07,0),
        (-.094,1.18,-.111,1,.15,-.34),(-.105,1.317,-.122,.99,.1,-.28),
        (-.116,1.413,-.111,.99,.16,-.36),(-.125,1.473,-.069,1.,.34,-.16),
        (-.121,1.492,-.005,1,.25,.06),(-.118,1.469,.067,1,.14,.36),
        (-.098,1.424,.131,.87,.49,.33),(-.057,1.359,.159,.8,.55,.09),
        (-.001,1.293,.166,.75,.66,.01),(.052,1.238,.157,.75,.73,-.08),
        (.127,1.167,.102,.69,.8,-.52),(.16,1.126,.044,.46,.88,-.21),
        (.162,1.097,-.022,.23,.96,-.24),(.161,1.067,-.079,.64,.76,-.22),
        (.158,1.045,-.145,.98,.18,0),(.161,.971,-.207,1.,0,0)]
    points=curve([g[:3] for g in guides],5)
    across=[q.normalized() for q in curve([g[3:] for g in guides],5)]
    belt=[[v+w*width*j for j in [-.5,-.41,.4,.5]] for v,w in zip(points,across)]
    p.seam(belt,leather,BAG,HIDE,closed=False,reverse=True)
    for j in [0,-1]:
        p.tube([r[j] for r in belt],.00163,edge,BAG,HIDE,5,cap=False)
    for j in [1,-2]:
        p.tube([r[j] for r in belt],.00049,thread,BAG,HIDE,4,cap=False)
    # A two-bar slider.
    c=points[16]+Vector((0,0,-.006))
    along=(points[17]-points[15]).normalized()*.018
    a=across[16]*.022
    p.tube([c+a+along,c-a+along,c-a-along,c+a-along,c+a+along],.0032,brass,BAG,METAL,8,cap=False)
    p.tube([c-a,c+a],.0023,brass,BAG,METAL,7)
    for j in [19,20,21,22,23]:
        p.bead(points[j]+Vector((0,0,-.0017)),(.0023,.0023,.0013),'1b1009',BAG,HIDE,8,4)

    # A satchel with round corners, a little fullness between the straps,
    # a turnover flap and a double row of saddle stitch.
    def at(x,y,z):
        return (.024+x+.058*y,.877+y-.064*x,-.228+z+.028*x+.14*y)
    def base(x,y,z):
        w=.008*cos(x*18.+.4)*sin(y*13)+.014*(x/.166)**2
        return at(x,y,z+w)
    rows=[]
    for h,k in [(-.117,.81),(-.115,.918),(-.104,.982),(-.088,1.),(.001,1.),(.072,1.),(.086,.972),(.092,.821)]:
        row=[]
        for i in range(40):
            t=tau*i/40
            x=math.copysign(abs(sin(t))**.35,sin(t))*.168*k
            z=math.copysign(abs(cos(t))**.36,cos(t))*.048*k
            row.append(base(x,h,z))
        rows.append(row)
    p.seam(rows,'623723',BAG,HIDE,cap=True)
    for row in [rows[1],rows[-2]]:
        p.tube(row+[row[0]],.00221,edge,BAG,HIDE,6,cap=False)
    flap=[]
    profile=[(-.027,-.058),(.009,-.058),(.058,-.061),(.085,-.055),(.1,-.043),
             (.104,-.03),(.108,.001),(.104,.035),(.095,.046),(.075,.054),(.049,.054)]
    for j,(y,z) in enumerate(profile):
        row=[]
        for i in range(23):
            f=(i-11)/11
            x=f*(.164 if j>1 else .164-(.009 if j==0 else .002))
            dy=(.031*abs(f)**4-.005*cos(f*6))*step(2.6,0,j)
            row.append(base(x,y+dy,z-.0051*cos(f*7.)*step(3,0,j)))
        flap.append(row)
    p.seam(flap,'81472a',BAG,HIDE,closed=False,reverse=True)
    p.tube(flap[0],.0031,edge,BAG,HIDE,6)
    p.tube([Vector(v)+Vector((0,.006,-.001)) for v in flap[0]],.00067,thread,BAG,HIDE,4)
    for s in sides:
        x=.102*s
        idx=0 if s<0 else -1
        p.tube([r[idx] for r in flap],.00221,edge,BAG,HIDE,6)
        catch=[]
        for y,z,w in [(-.102,-.051,.005),(-.095,-.052,.012),(-.06,-.054,.012),
                     (-.041,-.062,.012),(.007,-.067,.012),(.063,-.069,.013),
                     (.087,-.062,.013),(.11,-.033,.013),(.114,.018,.013),(.101,.044,.012)]:
            catch.append([base(x+dx*w,y,z) for dx in [-1,0,1]])
        p.seam(catch,'4e2918',BAG,HIDE,closed=False,reverse=True)
        for k in [0,-1]:p.tube([r[k] for r in catch],.0014,thread,BAG,HIDE,5)
        for y in [.028,.047,-.075]:
            p.bead(base(x,y,-.069),(.004,.004,.0024),brass,BAG,METAL,10,5)
        buckle=[base(x+dx*.016,-.046+dy*.013,-.072) for dx,dy in [(1,1),(1,-1),(-1,-1),(-1,1),(1,1)]]
        p.tube(buckle,.0028,brass,BAG,METAL,7)
        p.tube([base(x,-.034,-.074),base(x,-.058,-.074)],.0024,brass,BAG,METAL,7)
        p.tube([base(x,.066,-.071),base(x,.075,-.069)],.0025,brass,BAG,METAL,6)


def basket(p,cloth):
    reed='916139'
    pale='b78346'
    dark='604229'
    rnd=p.random

    def point(a,h):
        return (.235+(.097+h*.176)*sin(a),.418+h,.039+(.147+h*.235)*cos(a))

    # Willow basket with a bow handle over the longer direction.
    r=[[point(i*tau/44,h) for i in range(44)] for h in [0,.013,.126,.136]]
    p.seam(r,reed,CARRY,WOOL,cap=True)
    for i in range(31):
        a=tau*i/31
        p.tube([point(a,.006),point(a,.134)],.0042,dark,CARRY,WOOL,5,cap=False)
    for j in range(16):
        h=.004+j*.0087
        radius=.0034 if j>0 and j<15 else .0057
        hoop=[point(tau*i/62,h+.00107*(-1)**(i+j)) for i in range(63)]
        p.tube(hoop,radius,pale if j%3==0 else '815632',CARRY,WOOL,4,cap=False)
    for i in range(3):
        handle=[]
        for j in range(27):
            a=pi*j/26
            b=a*16+i*tau/3.
            handle.append((.235+.004*sin(b),.542+.208*sin(a),.04+.177*cos(a)+.004*cos(b)))
        p.tube(handle,.0051,reed if i!=1 else pale,CARRY,WOOL,6)
    if cloth:
        rows=[]
        for i in range(15):
            f=i/14
            row=[]
            for j in range(18):
                t=(j/17-.5)*2.
                w=.01*sin(11*t+3*f)+.008*sin(3*t-f)
                row.append((.24+.111*t,.526+.052*sin(pi*f)+w-.043*t*t,.029+.13*cos(f*pi)))
            rows.append(row)
        p.seam(rows,'b68573',CARRY,CHECK)
        for j in range(4):
            p.bead((.243+rnd.uniform(-.041,.035),.542,.016+j*.033),(.043,.047,.03),
                ['a86a36','ab7843','9a6434','ca9255'][j],CARRY,HIDE,10,7)
    else:
        for i in range(3):
            for j in range(5):
                x=.235+(i-1)*.056
                z=.036+(j-2)*.059
                p.bead((x,.546+rnd.random()*.018,z),(.028,.035,.026),
                   ['e6c898','d7b78a','b88455','d7c698'][rnd.randrange(4)],CARRY,COTTON,10,6)
        for s in sides:
            for j in range(9):
                a=tau*j/9
                p.tube([(.227,.547,s*.083+.04),(.24+.049*sin(a),.579,s*.083+.04+.047*cos(a)),
                        (.24+.067*sin(a),.581+rnd.uniform(-.017,.017),s*.083+.04+.051*cos(a))],
                       [.006,.009,.0013],'6a7337',CARRY,WOOL,4)


def apron(p):
    rows=[]
    for j in range(23):
        f=j/22
        row=[]
        for i in range(29):
            a=(i/28-.5)*2.87
            w=.009*cos(a*8+f*3.1)+.005*sin(a*14-f*4)
            x=(.241+(.19-.241)*f+w)*sin(a)
            y=.514+.586*f+.011*cos(5*a)*(1-f)**2
            z=(.2-.054*f+w)*cos(a)+.018
            row.append((x,y,z))
        rows.append(row)
    p.seam(rows,'bbac89',TAIL,COTTON)
    for row in [rows[0],rows[2]]:
        p.tube(row,.0023,'927b5e',TAIL,COTTON,5,cap=False)
    p.ellipse([(0,1.065,.001,.192,.182),(0,1.075,.001,.189,.176),
               (0,1.091,.001,.177,.155),(0,1.102,.001,.177,.151)],'9a896c',TORSO,COTTON,34)
