"""Cross-body mail pouch and light hand baggage."""
from sewing import *


def satchel(p):
    leather='764632'
    edge='49291b'
    brass='ad8151'
    thread='a8794e'
    width=.042
    # Buckled sling, cut on the bias across the shoulder blades. The pouch
    # hangs over the left hip and clears both the vent and the free hand.
    guides=[
        (.054,.971,-.248,1,.05,0),(.051,1.005,-.221,.94,.18,.19),
        (.024,1.077,-.146,.85,.39,.027),(-.009,1.157,-.119,.9,.42,-.128),
        (-.046,1.244,-.137,.88,.44,-.151),(-.095,1.357,-.136,.9,.414,-.209),
        (-.119,1.431,-.092,1,.061,-.313),(-.126,1.466,-.054,1,.331,-.153),
        (-.129,1.481,-.003,1,.442,.072),(-.123,1.459,.056,1.,.32,.219),
        (-.089,1.412,.126,.762,.512,.322),(-.043,1.354,.17,.75,.66,.222),
        (.024,1.281,.161,.78,.62,.062),(.073,1.225,.143,.69,.72,-.16),
        (.143,1.139,.099,.52,.79,-.56),(.17,1.093,.049,.46,.88,-.21),
        (.185,1.043,-.021,.18,.96,-.24),(.2,1.019,-.088,.382,.84,-.215),
        (.211,.99,-.126,.83,.44,.05),(.211,.946,-.15,.88,0,.47)]
    points=curve([g[:3] for g in guides],5)
    across=[q.normalized() for q in curve([g[3:] for g in guides],5)]
    # Fit the sling to the actual panels, keeping enough space to cross the
    # raised seams. Smooth the contacts so it bridges hollows in the cloth.
    coat=BVHTree.FromPolygons([(x,y,-z) for x,z,y in p.pos],p.faces)
    normals=[]
    lift=[]
    for i,(v,w) in enumerate(zip(points,across)):
        axis=points[min(i+1,len(points)-1)]-points[max(i-1,0)]
        normal=axis.cross(w).normalized()
        normals.append(normal)
        offsets=[]
        for j in [-1,0,1]:
            off=coat.ray_cast(v+w*width*.5*j+normal*.052,-normal,.085)[3]
            if off is not None:offsets.append(.056-off)
        lift.append(max(offsets or [0])*step(5,15,i)*step(87,78,i))
    for k in range(3):
        lift=[0]+[max(lift[i]-.0007,.26*lift[i-1]+.48*lift[i]+.26*lift[i+1])
                  for i in range(1,len(points)-1)]+[0]
    points=[v+normals[i]*lift[i] for i,v in enumerate(points)]
    belt=[]
    for i,(v,w) in enumerate(zip(points,across)):
        # The leather has thickness even in profile. Burnished edges catch
        # the light, with two narrow rows of sewing set a little way in.
        axis=points[min(i+1,len(points)-1)]-points[max(i-1,0)]
        normal=w.cross(axis).normalized()
        belt.append([v+w*width*j-normal*d for j,d in [
            (-.5,.001),(-.42,.0023),(0,.0036),(.42,.0023),(.5,.001),(.5,-.0012),
            (0,-.002),(-.5,-.0012)]])
    p.seam(belt,leather,BAG,HIDE,cap=True,reverse=True)
    for j in [0,4]:
        p.tube([r[j] for r in belt],.00143,edge,BAG,HIDE,5,cap=False)
    for j in [1,3]:
        p.tube([r[j] for r in belt],.00049,thread,BAG,HIDE,4,cap=False)
    # A two-bar slider.
    c=points[22]+Vector((0,0,-.006))
    along=(points[23]-points[21]).normalized()*.019
    a=across[22]*.025
    p.tube([c+a+along,c-a+along,c-a-along,c+a-along,c+a+along],.0032,brass,BAG,METAL,8,cap=False)
    p.tube([c-a,c+a],.0023,brass,BAG,METAL,7)
    for j in range(24,30):
        p.bead(belt[j][2],(.0023,.0023,.0013),'1b1009',BAG,HIDE,8,4)

    # A satchel with round corners, a little fullness between the straps,
    # a turnover flap and a double row of saddle stitch.
    def at(x,y,z):
        return (.122+.778*x-.46*z+.076*y,.866+y-.104*x,
                -.218+.453*x+.785*z+.119*y)
    def base(x,y,z):
        w=.006*cos(x*19.+.4)*sin(y*13)+.014*(x/.166)**2
        w+=.0023*cos(x*73-y*17)+.0018*sin(37*y+16*x)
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
    p.seam(flap,'84523a',BAG,HIDE,closed=False,reverse=True)
    p.tube(flap[0],.0031,edge,BAG,HIDE,6)
    p.tube([Vector(v)+Vector((.002,.006,-.002)) for v in flap[0]],.00067,thread,BAG,HIDE,4)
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
