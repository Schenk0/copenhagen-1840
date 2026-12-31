"""Coats, shirtsleeves and neck cloths, cut on the common walking rig."""
from sewing import *


def button(p,x,y,z,c,r=.009,part=TORSO,sign=1,kind=METAL):
    p.bead((x,y,z),(r,r,.36*r),c,part,kind,11,5)
    pts=[(x+r*.82*sin(i*tau/10),y+r*.82*cos(i*tau/10),z+sign*r*.306) for i in range(11)]
    p.tube(pts,r*.084,tint(rgb(c),.83),part,kind,4,cap=False)


def sleeves(p,colour,kind,style='coat'):
    linen='ede3c9'
    walking=style=='walking'
    coat=walking or style=='coat'
    rolled=style=='rolled'
    for s in sides:
        # Set the sleeve cap below the slope of the shoulder. The upper arm
        # hangs back slightly, with extra cloth on the outside of the elbow.
        layers=[(.859,.253,.046,.038,.043),(.872,.253,.042,.041,.046),
               (.903,.253,.035,.044,.048),(.989,.249,.007,.049,.054),
               (1.072,.243,-.018,.053,.062),(1.135,.233,-.03,.052,.061),
               (1.203,.22,-.019,.049,.054),(1.279,.207,-.011,.054,.062),
               (1.352,.194,-.006,.061,.071),(1.399,.182,-.006,.064,.076),
               (1.432,.174,-.005,.047,.064),(1.448,.165,-.005,.029,.048),
               (1.456,.161,-.005,.012,.019)]
        forearm=wrinkles([
            (-.07,.942,.055,.997,.008,.019,-.009),
            (.073,1.008,-.041,1.062,.009,.014,.006),
            (-.072,1.116,.061,1.048,.008,.018,.009),
            (-.095,1.089,.052,1.151,.011,.014,-.004),
            (.063,1.22,-.015,1.152,.008,.019,.012),
            (-.017,1.239,.069,1.326,.008,.016,-.009),
            (.067,1.31,-.036,1.404,.008,.017,.007)])
        elbow=wrinkles([
            (-.091,1.23,.065,1.137,.01,.022,-.011),
            (.049,1.153,-.049,1.086,.008,.017,.011),
            (-.032,1.293,.066,1.256,.008,.019,.008),
            (.022,1.309,.065,1.415,.007,.021,.005)])
        rows=[]
        n,count=(32,3) if p.coarse else (44,8) if walking else (52,9)
        for y,cx,z,a,b in curve(layers,count):
            if rolled and y<.995:continue
            row=[]
            for i in range(n):
                theta=tau*i/n
                k,l=sin(theta),cos(theta)
                pleat=0.
                for h,deep,bend,tilt,front in [(1.025,.007,-.009,.025,1),(1.068,.011,.002,-.018,1),
                  (1.111,.012,-.021,.024,1),(1.145,.009,.019,-.027,1),(1.193,.009,.013,.029,-1),
                  (1.278,.009,.017,.041,1),(1.333,.006,.02,-.04,-1),(1.393,.005,-.023,.028,-1)]:
                    t=(y-h-tilt*k-bend*l+.004*s)*46.
                    if abs(t)<2.5:
                        pleat+=deep*(1-2*t*t)*exp(-t*t)*step(-.76,.63,l*front)
                pleat*=.71*(.98-.63*abs(k)**3)
                pleat+=.0014*sin(theta*5.+y*4)+.00081*cos(theta*12.-y*7)
                # Folds on the bias spiral up and away from the crook
                # of the elbow. Leave one long undisturbed seam behind.
                back=step(.24,-.78,l)
                rise=step(1.026,1.14,y)*step(1.415,1.29,y)
                pleat+=rise*(.0047*sin(4*theta-13*y+s)+.0023*cos(6*theta+5*y))
                pleat-=.004*back*exp(-((y-1.228-.063*k)/.033)**2)
                pleat+=.0062*back*exp(-((y-1.18-.057*k)/.037)**2)
                pleat-=.0038*exp(-((k-.3+.28*sin(y*15))/.24)**2)*back
                pleat+=.0031*k*cos(theta*4-y*11+s)*step(.872,.94,y)*step(1.14,1.053,y)
                crease=forearm(.078*k,y+.007*s)
                if l<0:crease=elbow(.078*k,y+.002*s)
                pleat+=.96*crease*step(-.05,.72,abs(l))
                # Extra volume near the crook softens into a long,
                # taut, slightly buckled run to the cuff.
                pleat+=.0049*sin(4*theta-8*y+s)*step(.85,.949,y)*step(1.251,1.059,y)
                pleat+=.0052*cos(3*theta+.6*s)*step(1.189,1.26,y)*step(1.44,1.348,y)
                if coat:
                    # At rest broadcloth hangs quietly below the elbow and
                    # gathers in the crook. Fine folds cross under the seam.
                    gather=step(.992,1.103,y)*step(1.284,1.139,y)
                    pleat*=.57+.26*gather
                    top=y+.018*l+.0026*sin(3*theta+3.1)
                    fold=top-.029*k*s
                    pleat+=back*(.0047*exp(-((fold-1.128)/.016)**2)
                              -.0059*exp(-((fold-1.147)/.014)**2)
                              +.005*exp(-((fold-1.16)/.021)**2))
                    pleat+=.0031*exp(-((k-.55)/.2)**2)*step(1.106,1.249,y)*step(1.439,1.391,y)
                    gather=step(1.329,1.396,y)*step(1.451,1.406,y)
                    pleat+=gather*(.0013*cos(18*theta+52*y)+.0023*sin(10*theta-21*y))
                    if walking:
                        # The back seam is eased into the elbow. Break
                        # the running folds at the elbow and sleeve cap.
                        crease=step(1.239,1.136,y)*step(.925,1.111,y)
                        bias=y-.039*k+.018*s-.012*cos(2*theta)
                        pleat+=.0023*crease*sin(97*bias+.746*sin(5*theta+34*y))
                        pleat+=back*(.0042*exp(-((bias-1.071)/.027)**2)
                                    -.0026*exp(-((bias-1.047)/.017)**2))
                        pleat+=gather*(.0028+.0023*cos(9*theta-13*y)+.0014*sin(15*theta+27*y))
                        pleat+=.0028*step(.914,.961,y)*step(1.117,1.028,y)*sin(3*theta+13*y)
                if not coat:
                    large=exp(-((y-1.304)/.12)**2)
                    pleat*=1.24
                    pleat+=(.0043*cos(theta*9+1.4*y)+.0036*sin(theta*14-y*4.3))*large
                dy=(-.011*k-.003*l)*step(1.369,1.442,y)*step(1.46,1.432,y)
                row.append(((cx+(a+pleat)*k)*s,y+dy,z+(b+pleat)*l))
            rows.append(row)
        p.seam(rows,colour,SLEEVE,kind,cap=True,reverse=s<0)
        piping=tint(rgb(colour),.81)
        p.tube([row[round(n*.396)] for row in rows],.0019 if walking else .00119,piping,SLEEVE,kind,5)
        if rolled:
            p.ellipse([(s*.254,.855,.052,.025,.026),(s*.253,.894,.039,.03,.032),
                       (s*.25,.946,.023,.04,.039),(s*.25,1.024,-.004,.048,.045)],'c68f6e',SLEEVE,FLESH,18)
            p.ellipse([(s*.252,.958,.015,.057,.056),(s*.253,.965,.013,.059,.063),
                       (s*.252,.983,.009,.062,.065),(s*.253,.992,.005,.056,.06),
                       (s*.25,1.005,0,.065,.067),(s*.25,1.027,-.006,.067,.071),
                       (s*.25,1.047,-.007,.065,.072)],colour,SLEEVE,kind,24)
        else:
            p.ellipse([(s*.254,.842,.054,.036,.039),(s*.254,.845,.053,.038,.042),
                       (s*.252,.896,.038,.039,.043)],linen,SLEEVE,COTTON,32)
            if coat:
                # A turned edge and three low domed buttons on the vent.
                p.ellipse([(s*.254,.86,.049,.041,.045),(s*.254,.863,.048,.044,.047),
                           (s*.254,.886,.04,.045,.049),(s*.253,.919,.03,.049,.054),
                           (s*.253,.923,.029,.048,.052)],colour,SLEEVE,kind,32)
                p.tube([(s*.29,.861,.023),(s*.293,.879,.018),(s*.295,.921,.002)],
                       .0014,piping,SLEEVE,kind,6)
                if walking:
                    # Dark braid where the turned cuff meets the sleeve.
                    p.ellipse([(s*.253,.914,.032,.049,.054),(s*.253,.917,.031,.051,.056),
                               (s*.253,.923,.029,.049,.054)],'211f23',SLEEVE,WOOL,24,cap=False)
                for j in range(3):
                    p.bead((s*(.29+.0016*j),.871+.017*j,.018-.007*j),(.0043,.0068,.0063),
                           '836443',SLEEVE,METAL,11,5)


def shape(y,profile):
    for (lo,*a),(hi,*b) in zip(profile,profile[1:]):
        if y<=hi:
            return [lerp(i,j,sat((y-lo)/(hi-lo))) for i,j in zip(a,b)]
    return profile[-1][1:]


# Broadcloth over the shoulder blades, cut snugly through the back.
chest_profile=curve([(.928,.174,.127,-.007),(.99,.169,.126,-.007),
    (1.073,.155,.112,-.006),(1.133,.158,.114,-.004),(1.241,.178,.124,.003),
    (1.327,.19,.132,.003),(1.39,.191,.121,-.005),(1.429,.187,.106,-.008),
    (1.452,.168,.092,-.008),(1.479,.12,.076,-.007),(1.505,.071,.071,-.001)],4)


def chest_shape(y,stout):
    a,b,z=shape(y,chest_profile)
    q=exp(-((y-1.13)/.24)**2)*stout
    return a+.022*q,b+.027*q,z+.012*q


def jacket(p,colour,style,stout=0,walking=False):
    long=style in ['frock','tails']
    open_back=style=='tails'
    vest=style=='vest'
    kind=(VEST if vest else COAT)+WOOL
    dark=tint(rgb(colour),.69)
    relief=tint(rgb(colour),1.105)
    pale='eedfbe'
    gold='9a7447' if not long else '725139'
    bottom=1.062 if long else .978
    stress=wrinkles([
        (-.187,1.098,-.047,1.114,.012,.017,.007),
        (-.118,1.108,.031,1.087,.006,.009,-.006),
        (.166,1.096,.013,1.113,.009,.011,-.008),
        (.174,1.141,.089,1.095,.008,.01,.009),
        (.19,1.188,.044,1.103,.01,.019,-.009),
        (.193,1.263,.084,1.144,.012,.016,-.007),
        (.184,1.335,.078,1.195,.021,.013,-.009),
        (-.167,1.279,-.067,1.131,.011,.017,-.008),
        (-.187,1.34,-.099,1.209,.011,.015,.008),
        (-.024,1.295,-.143,1.393,.014,.026,.005),
        (.134,1.4,.046,1.316,.007,.024,-.006),
        (-.124,1.33,-.176,1.362,.008,.013,-.008)])
    def surface(y,t):
        a,b,z=chest_shape(y,stout)
        k,l=sin(t),cos(t)
        w=.0021*sin(t*9+y*7.7)+.00162*cos(t*17+y*2.7)
        for h,d,tilt,dir in [(1.097,.0077,.03,-1),(1.115,.0056,-.033,1),(1.195,.0068,.04,1),
                              (1.232,.0083,-.05,-1),(1.296,.0078,.091,-1),(1.33,.0065,-.076,1),(1.374,.004,.09,1)]:
            v=(y-h-tilt*k+.04*(1-l*dir))*36.
            if abs(v)>3:continue
            w+=d*exp(-v*v)*(1-2*v*v)*step(.26,.65,abs(k))
        w*=.82 if vest else .478
        back=step(.02,-.64,l)
        # Diagonal tension ridges flank the tapered side-back seam of each
        # panel, continuing into a pair of shoulder blades and the armhole.
        seam=panel(y)
        side=abs(k)-seam
        pull=step(1.073,1.326,y)*step(1.477,1.413,y)
        blade=exp(-((y-1.314-.059*abs(k)+.012*k)/.091)**2)
        depth=back*(.009*blade*exp(-((abs(k)-.509)/.231)**2)
           +.0047*pull*exp(-((side+.149)/.126)**2)
           -.005*pull*exp(-((side-.055)/.119)**2)
           +.0023*exp(-((side-.062)/.036)**2)
           -.0044*exp(-(side/.033)**2)-.0037*exp(-(k/.024)**2))
        depth+=back*(.0028*sin(12*k+3*y)+.0018*sin(21*k-6*y))*step(1.08,1.26,y)
        w=w*.748+depth+stress(k*a,y)*back
        if walking:
            # Cloth drawn across the shoulder blades crumples into the
            # centre back and bundles against the higher waist seam.
            cross=y+.067*k+.023*sin(3.2*k-.71)
            buckle=y-.049*abs(k)+.016*sin(7*k+.6)
            w+=back*(.007*exp(-((buckle-1.12)/.019)**2)
                    -.005*exp(-((buckle-1.096)/.012)**2)
                    +.005*exp(-((cross-1.298)/.027)**2)
                    -.003*exp(-((cross-1.262)/.016)**2))
            w+=back*pull*(.004*sin(19*k+7*y)+.003*cos(31*k-14*y))*step(.16,.71,abs(k))
        return ((a+w)*k,y,z+(b+w)*l)
    def panel(y):
        return .365+.344*step(1.053,1.432,y)-.121*step(1.369,1.423,y)-.294*step(1.401,1.49,y)
    n,count=(48,38) if p.coarse else (104,63) if walking else (132,79)
    rows=[]
    for j in range(count+1):
        y=lerp(bottom,1.504,j/count)
        row=[]
        for i in range(n):
            x,h,z=surface(y,i*tau/n)
            if vest:h-=.031*step(.94,1,z*7+.32)*step(1.03,bottom,h)
            row.append((x,h,z))
        rows.append(row)
    p.seam(rows,colour,TORSO,kind,cap=True)
    for s in sides:
        line=[]
        for y in [lerp(bottom,1.484,j/31) for j in range(32)]:
            k=panel(y)
            t=pi-math.asin(k)
            x,_,z=surface(y,s*t)
            line.append((x,y,z-.0022))
        p.tube(line,.0023 if walking else .00143,tint(dark,.83),TORSO,kind,5)
    p.tube([surface(r[0][1],pi) for r in rows],.0021 if walking else .00157,tint(dark,.82),TORSO,kind,5)
    p.tube(rows[0]+rows[0][:1],.0027,dark,TORSO,kind,6,cap=False)
    def front(x,y,extra):
        a,b,z=chest_shape(y,stout)
        _,_,depth=surface(y,math.asin(max(-.999,min(.999,x/a))))
        return (x,y,depth+extra)

    def facing(edges,c,k,outline=False,sign=1):
        folds=[]
        for x,y,z,offset in edges:
            folds.append([front(lerp(x,z,i/6)*sign,y,offset+.0037*sin(pi*i/6)) for i in range(7)])
        p.seam(folds,c,TORSO,k,closed=False,reverse=sign<0)
        if outline:
            for i in [0,-1]:
                p.tube([row[i] for row in folds],.0019,dark,TORSO,k,5)
            p.tube(folds[-1],.0021,dark,TORSO,k,5)
        return folds
    if style=='uniform':return
    if not vest:
        # A visible V of the waistcoat, linen and cravat inside the lapels.
        facing([(-.006,1.222,.006,.014),(-.044,1.278,.037,.014),(-.069,1.322,.066,.013),(-.084,1.362,.079,.014),(-.105,1.428,.09,.012),
            (-.086,1.464,.071,.011),(-.046,1.483,.046,.011)],'957651',PRINT+VEST)
    # A single shirt front gathers into the buttoned placket. Let
    # the pleats disappear under the fall of the silk.
    shirt=[]
    for y,left,right,depth in curve([(1.34,-.005,.005,.018),(1.414,-.051,.043,.02),
                 (1.473,-.071,.071,.021),(1.493,-.057,.061,.012)],7):
        row=[]
        width=right-left
        for i in range(41):
            x=lerp(left,right,i/40)
            crease=step(.009,.014,abs(x))*step(.045,.034,abs(x))
            fold=.00146*sin(441*x+.39*sin(y*61))*crease*step(.024,.057,width)
            fold+=.0026*step(.009,.006,abs(x))
            row.append(front(x,y,depth+.0037*sin(pi*i/40)+fold))
        shirt.append(row)
    p.seam(shirt,pale,TORSO,COTTON,closed=False)
    for y in [1.385,1.423]:
        button(p,*front(.001,y,.027),'d4c196',.0048)
    for s in sides:
        if vest:
            edges=[(.009,1.308,.028,.022),(.02,1.348,.054,.018),
                (.072,1.424,.108,.021),(.087,1.476,.112,.017)]
        else:
            edges=[(-.008*s,1.205,.008,.024),(.014,1.248,.064,.022),(.042,1.303,.091,.022),
               (.067,1.35,.124,.022),(.073,1.36,.127,.022),(.074,1.376,.098,.023),
               (.078,1.383,.129,.024),(.076,1.403,.132,.022),(.071,1.463,.098,.02),(.059,1.491,.076,.019)]
        facing(edges,relief,kind,True,s)
    for j in range(4 if vest else 3):
        h=bottom+.043+j*(.077 if vest else .067)
        for s in [1] if vest else sides:
            gap=.005 if vest else .032+.017*j
            button(p,*front(gap*s,h,.0043),gold,.007 if vest else .011)
    fold=[front(-(.004 if vest else .058),bottom+.03*i,.0041) for i in range(7 if not vest else 11)]
    p.tube(fold,.0024,dark,TORSO,kind,5)
    if long:
        # The brass-edged covered buttons sit where the side backs meet the inverted box pleats.
        waist=[[surface(y,tau*i/n) for i in range(n)] for y in (1.054,1.059,1.066)]
        p.seam(waist,colour,TORSO,kind)
        for s in sides:
            x,y,z=surface(1.059,pi-s*.373)
            button(p,x,y,z-.009,'8c6e46',.0158,sign=-1)
            p.bead((x,y,z-.014),(.0119,.0119,.0047),tint(dark,.981),TORSO,kind,13,6)
        tails(p,colour,dark,open_back,stout,walking)


def tails(p,c,dark,cutaway,stout,walking):
    # The box pleats open either side of the vent. The narrow centre panel
    # stays still while the outer panels gather into long, asymmetric flutes.
    base=.551 if cutaway else .554
    scale=curve([(.545,.239,.199,-.023),(.717,.229,.181,-.024),
               (.84,.213,.162,-.015),(.933,.201,.151,-.009),
               (1.,.181,.14,-.005),(1.063,.16,.12,-.007)],4)
    for s in sides:
        rows=[]
        n,count=(32,24) if p.coarse else (86,39) if walking else (94,41)
        shades=[]
        for j in range(count+1):
            f=j/count
            y=lerp(base,1.065,f)
            a,b,z=shape(y,scale)
            a+=.021*stout*f
            b+=.026*stout*f
            z+=.011*stout*f
            opening=1.31*step(1.062,1.001,y) if cutaway else .278*step(.978,.566,y)
            ring=[]
            pleat=.373+.033*(1-f)+.017*s*sin(f*3.1)
            if walking:
                # The two folds spread as the wool falls over the hips.
                pleat+=.123*(1-f)+.055*s*sin(f*4.7)
            for i in range(n+1):
                t=lerp(opening-.036,pi+.035-.081*(1-f)**2,i/n)
                arc=pi-t
                angle=arc+.039*sin(t*4+f*3)+.025*cos(t*7-f*2.35+s)
                w=(.012*cos(12.1*angle+.21*s)+.006*cos(6.48*t-.92*f)
                   +.0047*sin(angle*18.6+f*1.67+s))*(.12+.87*step(.21,1.82,t))
                w*=step(pleat,pleat+.37,arc)
                w-=.031*exp(-((arc-pleat)/.068)**2)
                w+=.022*exp(-((arc-pleat-.119)/.107)**2)
                w+=.0047*cos(arc*11.+f)*step(pleat+.11,pleat-.04,arc)
                # Fullness gathers just beneath the pleats and flattens
                # farther down the front, where wool presses on the thigh.
                w+=.0058*sin(arc*27.4+1.66*f+s)*step(.614,.91,f)*step(.004,.4,arc)
                w*=step(1.,.83,f)*(.71+.31*(1-f))
                dy=(.0051*sin(6.6*t+s)+.009*cos(t)+.0032*cos(12*t))*(1-f)**1.62
                if walking:
                    fan=step(.024,.68,arc)*step(2.24,1.39,arc)*step(1.,.783,f)
                    # Let one blade of the vent turn over. Flutes lead
                    # down from the pleats and fan out around the turn.
                    fall=arc-pleat+.139*s*f+.043*sin(8*f+3*t+s)
                    w+=fan*(.0096*sin(11*fall)+.0067*cos(19*fall-2.7*f)
                           -.006*exp(-((fall-.42)/.07)**2))
                    # Leave room for a raised thigh and the outward
                    # shift of the hips as the wearer comes to a stop.
                    w+=.015*step(2.31,1.12,t)*exp(-((y-.823)/.119)**2)
                    w+=step(.35,0,arc)*s*(.007-.013*f)
                    w+=.006*step(.098,0,f)*cos(10*t+2*s)
                    dy+=step(.67,0,f)*(.013*sin(4*t+2*s)+.007*cos(12*t+s)+.009*s)
                ring.append(((a+w)*s*sin(t),y+dy,z+(b+w)*cos(t)))
                shade=1.-.142*exp(-((arc-pleat)/.093)**2)
                if walking:
                    shade+=.069*fan*sin(11*fall)+.068*step(.13,.01,f)
                    shade-=.169*exp(-((f-.024)/.017)**2)+.184*exp(-((arc-pleat)/.063)**2)
                shades.append(shade)
            rows.append(ring)
        p.seam(rows,c,TAIL,WOOL+COAT,closed=False,reverse=s<0,shades=shades)
        for i in [0,n]:
            p.tube([row[i] for row in rows],.0021,dark,TAIL,WOOL+COAT,6)
        p.tube(rows[0],.0024,dark,TAIL,WOOL+COAT,5)
        if walking:
            # A second pair of covered buttons secure the pleats below
            # the waist. The turned-in hem catches light from the street.
            x,y,z=rows[round(count*.21)][round(n*(.713 if cutaway else .811))]
            button(p,x,y,z-.006,'806544',.013,TAIL,-1)
            p.bead((x,y,z-.01),(.011,.011,.0037),dark,TAIL,WOOL+COAT,10,5)
            edge=[[(x*(1-r),y+h,z*(1-r)) for x,y,z in rows[0]]
                  for r,h in [(0,0),(.011,-.001),(.024,.002),(.029,.012)]]
            p.seam(edge,dark,TAIL,WOOL+COAT,closed=False,reverse=s>0)


def collar(p,colour,cravat,formal=True):
    # A folded linen band rises above the stock into two standing points.
    # The front of the wrap tucks under a loose hand-tied fall.
    linen='f4ead4'
    silk=SILK+ACCENT
    rows=[]
    for i in range(10):
        row=[]
        q=i/9
        side=.031+.286*q
        for j in range(49):
            t=lerp(side,tau-side,j/48)
            edge=step(.49,.973,cos(t))
            point=step(.692,.948,cos(t))
            depth=q*q*(.009+.009*edge)
            y=1.482+q*(.047+.002*sin(3*t-.91)+.007*point)
            row.append(((.061+depth)*sin(t),y,.006+(.069+depth)*cos(t)))
        rows.append(row)
    p.seam(rows,linen,NECK,COTTON,closed=False)
    p.tube(rows[-1],.00113,linen,NECK,COTTON,5,cap=False)

    layers=[]
    n=48 if p.coarse else 76
    for j in range(26):
        v=j/25
        row=[]
        for i in range(n):
            t=tau*i/n
            side=sin(t)
            front=step(-.39,.964,cos(t))
            cross=sin(t+.17)
            y=1.459+.071*v-front*(.028-.016*v)+.009*cross*(1.-v*.77)
            fold=.0047*sin(v*13-.74*cos(t)+2.4*side)+.0023*cos(24*v+3.*side-1.)
            swell=(.0076*sin(pi*v)+fold)*(.57+.43*front)
            width=.074+swell-.004*v
            depth=.074+swell+.043*front*(1-v)**1.37+.007*front
            row.append((width*side,y,.009+depth*cos(t)))
        layers.append(row)
    p.seam(layers,cravat,NECK,silk)
    p.tube(layers[-1]+layers[-1][:1],.0017,tint(rgb(cravat),.92),NECK,silk,5,cap=False)

    for s in sides:
        # The two ends are caught in the knot and disappear under the
        # lapels. One lies a little higher and overlaps the shirt front.
        ends=[]
        for j in range(13):
            t=j/12
            row=[]
            for i in range(-5,6):
                u=i/5
                x=.007+.029*t+.016*u*(1+.35*t)
                y=1.466-(.047-.004*s)*t-.008*u-.004*t*t*cos(2.1*u+.3)
                z=.11-.002*s-.006*t+.026*t*t+.0032*sin(4*u-.983*t+s)
                row.append((s*x,y,z))
            ends.append(row)
        p.seam(ends,cravat,SCARF,silk,closed=False,reverse=s<0)
        # Trace both sides of each flattened loop. The open ends turn
        # back behind the folded edge and into the darker waist of the knot.
        bands=[]
        for j in range(17):
            t=j/16
            row=[]
            for i in range(20):
                a=tau*i/20
                w=sin(a)
                v=cos(a)
                x=.007+(.042-.002*s)*t-.005*w*t+.002*v
                y=1.464+.002*s+(.012+.009*t)*w+.005*t*s+.002*v-.004*t*t
                depth=.0073-.0062*t**4+.0062*sin(pi*t)
                z=.125-.012*t*t+v*depth+.0041*cos(4*a+2.3*t-s)
                row.append((x*s,y,z))
            bands.append(row)
        p.seam(bands,cravat,SCARF,silk,reverse=s>0)
        p.tube(bands[-1]+bands[-1][:1],.00132,cravat,SCARF,silk,5,cap=False)
    # The crossing passes across the front of the knot diagonally.
    rows=[]
    for j in range(13):
        v=j/12
        row=[]
        for i in range(22):
            a=tau*i/22
            x=.002-.007*v+(.013+.004*sin(pi*v))*sin(a)
            y=1.445+.038*v+.003*sin(a)+.002*cos(3*a+v*4.)
            z=.126-.005*v+(.014+.003*sin(pi*v))*cos(a)+.0024*sin(4*a+v*2.)
            row.append((x,y,z))
        rows.append(row)
    p.seam(rows,cravat,SCARF,silk,cap=True)
    if formal:
        # A turnover collar fitted to the neck and swept forward into
        # the notch of the lapel. Deep indigo wool shows over the stock.
        rows=[]
        for q in [0,.087,.28,.66,.91,1.]:
            row=[]
            for i in range(63):
                t=lerp(.682,2*pi-.682,i/62)
                u,v=sin(t),cos(t)
                edge=step(-.31,.84,v)
                taper=step(.34,.97,v)
                a=lerp(.112,.084,q)
                b=lerp(.108,.083,q)
                z=lerp(-.006,.004,q)+v*(b+.012*edge)
                y=lerp(1.47,1.538,q)-(.018+.028*q)*edge-.007*taper
                row.append(((a+.004*sin(pi*q))*u,y,z))
            rows.append(row)
        p.seam(rows,colour,TORSO,WOOL+COAT,closed=False)
        for row in [rows[0],rows[-1]]:
            p.tube(row,.00247,tint(rgb(colour),.78),TORSO,WOOL+COAT,5)
        for i in [0,-1]:
            p.tube([row[i] for row in rows],.0028,colour,TORSO,WOOL+COAT,6)
