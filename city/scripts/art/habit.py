"""Mounted clothes after Marstrand's Ryttere (1831) and the side-saddle
habit in Lundbye's Erindring fra Ridehuset (1844). Measurements in the
rider's frame, with +X to the rider's left and +Z towards the horse's ears."""
from sewing import *
from tailoring import jacket,sleeves,collar
from dress import bodice,collar as ruffle
from hats import hat
from lasts import boots
from millinery import rolled_edge,bow

# Lower garments are cut over a mounted pose, independent of the walking
# rig. These two part codes are the boots and the windblown skirts.
MOUNT,HABIT=17,18


def breeches(p,colour):
    # The seat lies in a shallow hollow. The hind seam disappears into
    # the saddle and each thigh wraps down around the barrel of the horse.
    section=[(.562,.399,.18,.048,.057),(.615,.399,.204,.069,.074),
         (.662,.384,.214,.077,.081),(.713,.354,.214,.078,.092),
         (.749,.322,.198,.081,.099),(.779,.278,.175,.094,.117),
         (.816,.233,.145,.108,.138),(.841,.196,.118,.123,.149),
         (.871,.179,.077,.117,.164),(.903,.144,.048,.117,.165),
         (.936,.103,.015,.099,.156),(.993,.066,-.004,.088,.128),
         (1.067,.053,-.008,.076,.111)]
    n=48 if not p.coarse else 24
    crush=wrinkles([
        (-.073,.619,.077,.669,.006,.014,.006),
        (.092,.682,-.101,.668,.008,.021,.015),
        (-.06,.676,.083,.717,.005,.023,-.01),
        (.108,.735,-.054,.829,.009,.021,-.012),
        (-.118,.795,.142,.871,.009,.021,.005),
        (.121,.932,-.047,.908,.006,.022,.013),
    ])
    for s in sides:
        rows=[]
        for y,x,z,w,d in curve(section,7):
            circle=[]
            for j in range(n):
                t=j*tau/n
                k,l=sin(t),cos(t)
                fold=exp(-((y-.647)/.047)**2)*(.0059*sin((y-.618)*151+t)+.003*cos(t*6.))
                pull=crush(d*l,y+.004*s)*step(.15,.83,k)
                pull+=.0049*sin(74*y+2*l+s)*exp(-((y-.754)/.141)**2)
                knuckle=exp(-((y-.696)/.047)**2)*step(-.16,.85,l)
                b=.24*step(.704,.789,y)*step(.949,.855,y)
                X=x+(w+fold+pull)*k
                Y=y+b*.105*k
                Z=z+(d+fold*.76+pull)*l+.012*knuckle
                # Both inner seams flatten out at the fork. The upper seat
                # is a single volume, including a narrower waist under the coat.
                blend=step(.788,.925,y)
                u=(t+pi/3)%tau
                a=u*.6 if u<pi*5/3 else pi+(u-pi*5/3)*3
                r=max(0.,sin(a))
                waist=step(.875,1.009,y)
                X=lerp(X,r*(.216-.058*waist+pull),blend)
                Y-=.042*step(.773,.876,y)*max(0.,-sin(a))
                Z=lerp(Z,-.004+(.163-.051*waist+pull*r)*cos(a),blend)
                circle.append((X*s,Y,Z))
            rows.append(circle)
        p.seam(rows,colour,MOUNT,WOOL,cap=True,reverse=s<0)
        p.tube([r[n//4] for r in rows[3:-8]],.0019,tint(rgb(colour),.81),MOUNT,WOOL,5)
    start=len(p.pos)
    boots(p,high=True)
    for i in range(start,len(p.pos)):
        x,z,y=p.pos[i]
        sign=1 if x>0 else -1
        z=-z
        lift=step(.02,.414,y)
        x+=sign*(.326-.019*lift+.079*z)
        u=.083+z+.265*y
        v=.176+y+.092*z
        p.pos[i]=(x,-u,v)
        p.roles[i]=((MOUNT+.5)/32,p.roles[i][1])
    for s in sides:
        # The stirrup passes around the ball of the foot and has a flat,
        # broad tread. Two narrow straps double back up to the tree.
        axis=.432*s
        metal='8e8a7b'
        row=[(axis+s*(x-.036*step(.223,.318,y)),y,z) for x,y,z in [
            (-.08,.199,.193),(-.081,.251,.189),(-.064,.299,.184),
            (-.031,.312,.181),(0,.315,.18),(.036,.309,.181),
            (.067,.289,.188),(.076,.241,.193),(.073,.2,.194)]]
        p.tube(row,.0078,metal,MOUNT,METAL,8,smooth=4)
        tread=[(axis+s*k*.016,.194+.075*(z-.195),z) for k in range(-5,6) for z in [.171,.218]]
        p.mesh(tread,[(i,i+1,i+3,i+2) for i in range(0,20,2)],metal,MOUNT,METAL)
        for z in [.171,.194,.218]:
            p.tube([(axis-.079,.194,z),(axis+.079,.194,z)],.006,metal,MOUNT,METAL,7)
        eye=[(axis-s*.036+.028*cos(tau*j/24),.321+.016*sin(tau*j/24),.184) for j in range(25)]
        p.tube(eye,.0048,metal,MOUNT,METAL,6)
        for k in [0,.007]:
            strap=[((x+k)*s,y,z) for x,y,z in [(.396,.333,.184),(.392,.349,.181),(.381,.391,.139),
                    (.367,.461,.113),(.361,.556,.09),(.363,.66,.069),(.307,.751,.053),(.235,.814,.023)]]
            p.seam([[(x,y,z-.018),(x+s*.003,y,z-.016),(x+s*.003,y,z+.016),
                      (x,y,z+.018),(x-s*.004,y,z+.013),(x-s*.004,y,z-.013)]
                    for x,y,z in curve(strap,3)],'372316',MOUNT,HIDE)


def frock(p,colour,master):
    start=len(p.pos)
    jacket(p,colour,'tails' if master else 'short',.084)
    for i in range(start,len(p.pos)):
        part,cloth=p.roles[i]
        if int(part*32)!=TAIL:continue
        x,z,y=p.pos[i]
        z=-z
        # The long skirts part over the cantle and trail across the croup.
        drop=sat((1.054-y)/.505)
        flare=step(.0,.554,drop)
        width=.164+.069*step(.0,.72,drop)
        depth=.122+.065*step(.055,.719,drop)
        arc=math.atan2(abs(x)/width,-(z+.008+.021*drop)/depth)
        k=sin(arc)
        wave=.0096*cos(arc*23.4-1.6*drop)+.021*sin(arc*11.4+drop)
        x*=1+.221*step(0,.27,drop)+.388*flare
        z+=.032*step(.36,.14,drop)*step(.7,1.42,arc)
        z-=.324*drop*(1-.52*k**2)
        fall=.136*step(0,.39,drop)+.078*step(.36,1.,drop)
        side=.151*drop+.076*flare
        swing=wave*flare*step(.13,.41,arc)
        y=max(0,y-1.054)+1.054-fall-side*k*k-.102*drop*k**8+swing
        p.pos[i]=(x,-z,y)
        p.roles[i]=((HABIT+.5)/32,cloth)
    sleeves(p,colour,WOOL+COAT)
    collar(p,colour,'e8d5ae' if master else 'e1ccb0')
    if master:hat(p,'silk')
    else:
        hat(p,'flat')
        p.ellipse([(0,1.037,.001,.174,.133),(0,1.042,.002,.175,.136),
                   (0,1.063,.003,.174,.131),(0,1.069,.003,.171,.128)],
                  '33261e',TORSO,HIDE,48)


def riding_skirt(p,colour):
    # The right leg passes over the front horn and the left boot hangs
    # on the near side. A long overskirt drapes across both knees.
    n=43 if p.coarse else 102
    rows=[]
    shades=[]
    for h,x,z,a,b in curve([
        (-.206,.388,-.094,.051,.157),(-.196,.39,-.092,.052,.161),
        (-.153,.392,-.081,.056,.182),(-.074,.391,-.062,.062,.223),
        (.163,.395,-.031,.066,.276),(.343,.411,.012,.083,.301),
        (.534,.423,.064,.081,.298),(.648,.416,.086,.09,.289),
        (.748,.374,.112,.12,.295),(.81,.298,.128,.165,.298),
        (.877,.169,.108,.263,.275),(.95,.083,.057,.264,.253),
        (1.016,.031,.023,.218,.178),(1.054,.003,.003,.159,.131),
        (1.064,0,.002,.154,.124)],9):
        row=[]
        for j in range(n):
            t=tau*j/n
            k,l=sin(t),cos(t)
            width=step(1.051,.859,h)
            fall=step(.898,.28,h)
            # Radiating folds bunch under the thigh. Lower down the
            # weight of each pleat straightens the grain to the hem.
            gather=0.
            for height,arch,amp,span in [(.693,.174,.022,.032),(.555,.249,.032,.046),
                    (.467,.283,.024,.036),(.289,.343,.037,.061),(.219,.343,.023,.052),
                    (.154,.366,.015,.035),(-.079,.476,.017,.041)]:
                t0=(h-height-arch*(l-.152)**2-.091*l-.039*k)/span
                gather+=amp*(exp(-t0*t0)-.66*exp(-1.6*(t0+1.141)**2))
            plume=.027*sin(13*t+h*2.7)+.018*cos(7*t-1.83*h)+.012*cos(19*t+.48*h)
            drape=width*(.72*plume+1.32*gather)*(.29+.71*step(-.2,.62,k))
            dy=fall**3*(.233*step(-.421,.98,l)+.081*step(-.61,-1,l)+.014*sin(9*t)+.014*k)
            lift=step(.611,.928,h)*step(1.043,.938,h)
            px=x+(a+drape)*k
            py=h+dy+.094*l*lift
            pz=z+(b+.59*drape)*l
            row.append((px,py,pz))
            shades.append(1+2.68*gather*step(-.15,.66,k))
        rows.append(row)
    p.seam(rows,colour,HABIT,WOOL,shades=shades)
    for j in [0,6]:rolled_edge(p,rows[j],tint(rgb(colour),.746),HABIT,WOOL,.0035)


def riding_cap(p):
    # A shallow dark peaked riding cap and a small bow over the bun.
    crown='302f2a'
    p.ellipse([(0,1.676,.001,.092,.115),(0,1.692,.001,.097,.118),
               (.002,1.72,-.002,.098,.117),(.007,1.751,-.008,.105,.122),
               (.009,1.775,-.009,.101,.116),(.013,1.782,-.011,.092,.105),
               (.013,1.783,-.011,.011,.006)],crown,HEAD,WOOL,52,sub=3)
    p.ellipse([(0,1.673,.001,.097,.119),(0,1.679,.001,.099,.12),
               (.001,1.698,.001,.098,.12)],'211b18',HEAD,HIDE,48)
    peak=[]
    for j in range(8):
        row=[]
        for i in range(31):
            t=(i/30-.5)*2.52
            k=cos(t*1.173)
            row.append((.109*sin(t)+.003,1.679-.002*j+.005*sin(t),
                        (.124+.009*j*k)*cos(t)))
        peak.append(row)
    p.seam(peak,'2c241f',HEAD,HIDE,closed=False)
    p.tube(peak[-1],.0021,'443832',HEAD,HIDE,5,cap=False)
    bow(p,(.007,1.665,-.149),'27231f',HEAD,SILK,.946)
    for s in sides:
        p.tube([(s*.011,1.664,-.145),(s*.047,1.627,-.148),(s*.04,1.59,-.133),
               (s*.026,1.564,-.109),(s*.018,1.542,-.101)],
               [.007,.008,.007,.006,.003],'2c2927',HEAD,SILK,6,smooth=3)



def outfit(p,i):
    if i==21:
        green='294845'
        riding_skirt(p,green)
        bodice(p,green,'fitted',.046,True,WOOL)
        ruffle(p,True)
        p.ellipse([(0,1.461,.01,.063,.068),(0,1.468,.012,.066,.071),
                   (0,1.485,.003,.067,.071)],green,NECK,WOOL,36)
        p.bead((0,1.483,.084),(.018,.014,.006),'c5a06e',NECK,METAL,15,7)
        p.bead((0,1.482,.089),(.012,.008,.004),'3d2c20',NECK,HIDE,12,6)
        riding_cap(p)
    else:
        master=i==20
        breeches(p,'b5a689' if master else '766e5c')
        frock(p,'242e37' if master else '69322b',master)
