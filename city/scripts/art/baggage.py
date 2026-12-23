"""Cross-body mail pouch and light hand baggage."""
from sewing import *


def satchel(p):
    leather='875035'
    edge='4e2715'
    brass='c29257'
    thread='ba895d'
    width=.049
    # Buckled sling, cut on the bias across the shoulder blades. The pouch
    # hangs over the left hip and clears both the vent and the free hand.
    guides=[
        (.022,.994,-.218,.918,.05,.28),(.022,1.019,-.196,.96,.08,.23),
        (.011,1.08,-.153,.94,.21,.03),(-.016,1.157,-.121,.91,.35,-.091),
        (-.052,1.244,-.139,.88,.44,-.151),(-.095,1.357,-.136,.9,.414,-.209),
        (-.119,1.431,-.092,1,.061,-.313),(-.126,1.466,-.054,1,.331,-.153),
        (-.129,1.481,-.003,1,.442,.072),(-.123,1.459,.056,1.,.32,.219),
        (-.089,1.412,.126,.762,.512,.322),(-.043,1.354,.17,.75,.66,.222),
        (.024,1.281,.161,.78,.62,.062),(.073,1.225,.143,.69,.72,-.16),
        (.143,1.139,.099,.52,.79,-.56),(.17,1.093,.049,.46,.88,-.21),
        (.182,1.049,-.021,.18,.96,-.24),(.211,1.029,-.076,.64,.78,-.31),
        (.235,1.003,-.117,.842,.43,.01),(.245,.968,-.146,.976,0,.276)]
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
            (-.5,.001),(-.42,.0023),(0,.0036),(.44,.0023),(.5,.001),(.5,-.0012),
            (0,-.002),(-.5,-.0012)]])
    shades=[(.882+.067*sin(i*.242)+.032*sin(.891*i+j*.563)+.031*cos(1.71*i))*
            (1.133 if j in (0,4) else 1.) for i in range(len(belt)) for j in range(8)]
    p.seam(belt,leather,BAG,HIDE,cap=True,reverse=True,shades=shades)
    for j in [0,4]:
        p.tube([r[j] for r in belt],.00143,edge,BAG,HIDE,5,cap=False)
    for j in [1,3]:
        p.tube([r[j] for r in belt],.00058,thread,BAG,HIDE,4,cap=False)
    # The loose end passes back under a leather keeper.
    c=points[22]+Vector((0,0,-.006))
    along=(points[23]-points[21]).normalized()*.021
    a=across[22]*.0291
    rim=[c+a*q+along*h for q,h in [(1,.76),(.942,.942),(.821,1),(-.82,1),(-.94,.941),
       (-1,.76),(-1,-.77),(-.941,-.946),(-.801,-1),(.812,-1),(.944,-.941),(1,-.77),(1,.76)]]
    p.tube(rim,.00333,brass,BAG,METAL,9,cap=False)
    p.tube([c-a,c+a],.0026,brass,BAG,METAL,8)
    p.tube([c,c-along+Vector((0,0,-.004))],.0025,brass,BAG,METAL,8)
    for j in range(22,31,2):
        p.bead(belt[j][2],(.0027,.0028,.0016),'23140c',BAG,HIDE,9,4)

    tab=[]
    for i in range(15,23):
        w=across[i]*.024
        if i==15:w*=.62
        u=points[i]+normals[i]*(.0057+.004*sin((i-15)*.452))
        tab.append([u+w*k+normals[i]*(.0022*(1-k*k)) for k in (-1,-.87,0,.87,1)])
    p.seam(tab,'714028',BAG,HIDE,closed=False)
    p.tube(tab[0],.0018,edge,BAG,HIDE,6)
    for j in [0,-1]:
        p.tube([r[j] for r in tab],.0016,edge,BAG,HIDE,5)
    for j in [1,-2]:
        p.tube([r[j] for r in tab],.00072,thread,BAG,HIDE,4)
    for k in [-1,1]:
        a=across[18]
        u=tab[3][2]
        keeper=[u+.0056*k*along.normalized()+.027*a*q+normals[18]*h
                for q,h in [(-.982,-.013),(-1,-.0003),(-.876,.001),(.0,.002),(.876,.001),(1,-.0003),(.982,-.013)]]
        p.tube(keeper,.00133,edge,BAG,HIDE,6)
        if k<0:bottom=keeper
    p.seam([bottom,keeper],'633820',BAG,HIDE,closed=False)

    pouch(p,brass,edge,thread)


def pouch(p,brass,edge,thread):
    # A flat calfskin case with folded side gussets. The two straps compress
    # the leather. Between them the turnover bows under weight and wear.
    def at(x,y,z):
        middle=step(.16,.028,abs(x))
        softness=step(-.123,.046,y)
        fold=.007*sin(x*26.+y*4.2)+.0041*cos(48*x+7*y+1)
        low=y-.012*middle*softness+.003*sin(33*x+7.*y)+.0023*cos(18*y-51*x)
        depth=z+fold*.36+.006*softness*cos(25*x-8*y)+.0053*cos(24*y+16*x)-.0051*middle
        return Vector((.127+.939*x-.316*depth+.072*low,.859+low-.115*x-.126*depth,
                      -.212+.305*x+.943*depth+.153*low))

    def worn(x,y):
        grain=.057*sin(x*83.+y*37.)+.038*cos(x*137.-y*27.)+.017*sin(99*y+213*x)
        return 1.+grain+.19*step(.134,.163,abs(x))-.106*exp(-((abs(x)-.098)/.032)**2)

    body=[(.092,-.041),(.059,-.046),(.019,-.047),(-.056,-.052),(-.092,-.054),
            (-.109,-.051),(-.116,-.044),(-.12,-.031),(-.121,.026),(-.115,.04),
            (-.107,.046),(-.067,.05),(.042,.049),(.082,.042),(.091,.027)]
    panels=[]
    dye=[]
    width=36
    for y,z in curve(body,3):
        row=[]
        for i in range(width+1):
            x=.162*(2*i/width-1)
            row.append(at(x,y,z))
            dye.append(worn(x,y))
        panels.append(row)
    p.seam(panels,'754328',BAG,HIDE,closed=False,shades=dye)
    for s,i in [(-1,0),(1,-1)]:
        side=[]
        for y in [-.114,-.106,-.076,-.023,.012,.06,.085]:
            r=.87 if y<-.113 or y>.08 else 1.
            side.append([at(s*(.161+t*.012*step(-.119,-.02,y)),y,r*z)
                         for z,t in [(-.052,0),(-.042,.16),(-.031,.126),(-.011,-.44),
                             (0,-.71),(.012,-.39),(.03,.15),(.046,.12),(.05,0)]])
        p.seam(side,'61351e',BAG,HIDE,closed=False,reverse=s>0)
        p.tube([r[4] for r in side],.0017,edge,BAG,HIDE,6)
        p.tube([r[i] for r in panels],.0032,edge,BAG,HIDE,7)
        p.tube([r[i] for r in panels[9:28]],.00183,'945937',BAG,HIDE,6)

    # Roll the mouth into the front flap. The lower corners are cut back,
    # leaving a soft scallop between the two buckle straps.
    profile=[(-.059,-.061),(-.046,-.062),(-.022,-.06),(.018,-.058),(.067,-.059),
             (.084,-.057),(.098,-.046),(.105,-.027),(.109,.015),(.105,.036),
             (.094,.051),(.076,.056),(.045,.054),(.028,.053)]
    flap=[]
    dye=[]
    for j,(y,z) in enumerate(curve(profile,3)):
        row=[]
        for i in range(width+1):
            f=2*i/width-1
            x=f*(.168-.006*step(3,0,j))
            lower=step(9.,0.,j)
            centre=step(.113,.041,abs(x))
            corner=abs(f)**6
            dy=(.036*corner+.009*centre+.0037*cos(f*6))*lower+.0032*sin(12*f+.131*j)
            dz=-lower*(.0079*cos(5.1*f+.004*j)+.005*cos(f*12+.6)+.0075*corner)
            dz+=.0045*cos(24*y+2.3*f)*centre*step(19,5,j)
            row.append(at(x,y+dy,z+dz))
            dye.append(worn(x,y)*(.991+.12*exp(-((j-18)/5.7)**2)))
        flap.append(row)
    p.seam(flap,'925739',BAG,HIDE,closed=False,reverse=True,shades=dye)
    p.tube(flap[0],.0033,edge,BAG,HIDE,7)
    p.tube([v+Vector((.0007,.0053,-.0017)) for v in flap[0]],.00088,thread,BAG,HIDE,5)
    for s in sides:
        idx=0 if s<0 else -1
        p.tube([r[idx] for r in flap],.003,edge,BAG,HIDE,6)
        # A tapered buckle tongue and darkened edges on the closing straps.
        x=.104*s
        catch=[]
        for y,z,w in [(-.11,-.06,.004),(-.103,-.063,.014),(-.078,-.059,.014),(-.052,-.066,.014),
                     (-.029,-.069,.014),(.015,-.07,.014),(.063,-.069,.015),
                     (.087,-.064,.015),(.105,-.047,.015),(.114,-.023,.015),
                     (.115,.023,.015),(.105,.048,.015),(.067,.061,.014)]:
            catch.append([at(x+dx*w,y,z-.0028*(1.-dx*dx)) for dx in [-1,-.78,0,.78,1]])
        p.seam(catch,'62371e',BAG,HIDE,closed=False,reverse=True)
        for k in [0,-1]:p.tube([r[k] for r in catch],.00171,edge,BAG,HIDE,5)
        for k in [1,-2]:p.tube([r[k] for r in catch],.00076,'b17647',BAG,HIDE,4)
        for y in [.019,.045]:
            p.bead(at(x,y,-.073),(.005,.005,.0033),brass,BAG,METAL,11,6)
        for y in [-.028,-.088,-.099]:
            p.bead(at(x,y,-.068),(.0023,.0021,.0017),edge,BAG,HIDE,9,4)
        buckle=[at(x+dx*.019,-.062+dy*.018,-.073) for dx,dy in [(1,.72),(1,-.72),(.72,-1),
             (-.72,-1),(-1,-.72),(-1,.72),(-.72,1),(.72,1),(1,.72)]]
        p.tube(buckle,.00354,brass,BAG,METAL,9)
        p.tube([at(x,-.043,-.079),at(x,-.082,-.074)],.0033,brass,BAG,METAL,8)
        x=.117*s
        ring=[at(x+.026*sin(j*tau/24),.118+.014*cos(j*tau/24),.006) for j in range(25)]
        p.tube(ring,.0037,brass,BAG,METAL,8,cap=False)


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
