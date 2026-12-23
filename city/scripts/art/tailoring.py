"""Coats, shirtsleeves and neck cloths, cut on the common walking rig."""
from sewing import *


def button(p,x,y,z,c,r=.009,part=TORSO,sign=1,kind=METAL):
    p.bead((x,y,z),(r,r,.36*r),c,part,kind,11,5)
    pts=[(x+r*.82*sin(i*tau/10),y+r*.82*cos(i*tau/10),z+sign*r*.306) for i in range(11)]
    p.tube(pts,r*.084,tint(rgb(c),.83),part,kind,4,cap=False)


def sleeves(p,colour,kind,style='coat'):
    linen='ede3c9'
    dress=style in ['puff','working','bell']
    coat=style=='coat'
    rolled=style in ['rolled','working']
    for s in sides:
        layers=[(.859,.253,.046,.039,.043),(.872,.253,.042,.044,.048),
               (.903,.253,.035,.046,.05),(.989,.252,.007,.052,.059),
               (1.072,.246,-.018,.059,.067),(1.135,.24,-.023,.058,.067),
               (1.203,.233,-.016,.057,.063),(1.279,.224,-.008,.061,.071),
               (1.354,.213,.000,.072,.077),(1.414,.2,.004,.079,.084),
               (1.459,.188,.004,.061,.063),(1.475,.181,.001,.031,.034)]
        # Set the sleeve cap below the slope of the shoulder. The upper arm
        # hangs back slightly, with extra cloth on the outside of the elbow.
        if not dress:
            layers=[(.859,.253,.046,.039,.043),(.872,.253,.042,.044,.048),
               (.903,.253,.035,.046,.05),(.989,.249,.007,.052,.059),
               (1.072,.243,-.018,.056,.065),(1.135,.233,-.03,.055,.064),
               (1.203,.22,-.019,.051,.059),(1.279,.207,-.011,.055,.066),
               (1.352,.194,-.006,.062,.074),(1.401,.182,-.006,.062,.079),
               (1.433,.174,-.005,.047,.068),(1.452,.165,-.005,.026,.041),
               (1.459,.161,-.005,.01,.015)]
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
        n=32 if dress or p.coarse else 47
        for y,cx,z,a,b in curve(layers,3 if p.coarse else 7):
            if rolled and y<.995:continue
            large=exp(-((y-1.304)/(.153 if style=='bell' else .12))**2)
            if dress:
                puff=.035 if style=='puff' else .017
                a=(a+large*puff)*.854
                b=(b+large*puff)*.92
                cx-=.028*step(1.052,1.37,y)
                if style=='working':
                    a*=1.-.086*step(1.161,1.03,y)
                    b*=1.-.139*step(1.157,1.018,y)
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
                if not dress:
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
                if dress or not coat:
                    pleat*=1.24
                    pleat+=(.0043*cos(theta*9+1.4*y)+.0036*sin(theta*14-y*4.3))*large
                dy=(-.011*k-.003*l)*step(1.369,1.442,y)*step(1.46,1.432,y)
                row.append(((cx+(a+pleat)*k)*s,y+dy,z+(b+pleat)*l))
            rows.append(row)
        p.seam(rows,colour,SLEEVE,kind,cap=True,reverse=s<0)
        piping=tint(rgb(colour),.81)
        p.tube([row[round(n*.396)] for row in rows],.00119,piping,SLEEVE,kind,5)
        if rolled:
            p.ellipse([(s*.254,.855,.052,.025,.026),(s*.253,.894,.039,.03,.032),
                       (s*.25,.946,.023,.04,.039),(s*.25,1.024,-.004,.048,.045)],'c68f6e',SLEEVE,FLESH,18)
            p.ellipse([(s*.252,.958,.015,.057,.056),(s*.253,.965,.013,.059,.063),
                       (s*.252,.983,.009,.062,.065),(s*.253,.992,.005,.056,.06),
                       (s*.25,1.005,0,.065,.067),(s*.25,1.027,-.006,.067,.071),
                       (s*.25,1.047,-.007,.065,.072)],colour,SLEEVE,kind,24)
        else:
            p.ellipse([(s*.254,.845,.053,.036,.038),(s*.254,.847,.053,.038,.041),
                       (s*.252,.886,.041,.039,.043)],linen,SLEEVE,COTTON,22)
            if coat or dress:
                p.ellipse([(s*.254,.86,.049,.043,.045),(s*.254,.863,.048,.045,.048),
                           (s*.254,.886,.04,.046,.051),(s*.253,.919,.03,.052,.056),
                           (s*.253,.923,.029,.049,.052)],colour,SLEEVE,kind,24)
                for j in range(3 if coat else 1):
                    p.bead((s*(.291+.002*j),.874+.015*j,.018-.006*j),(.004,.0064,.006),
                           '987343' if coat else 'c9b894',SLEEVE,METAL,9,4)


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


def jacket(p,colour,style,stout=0):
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
        (-.177,1.085,-.021,1.119,.008,.016,.006),
        (.118,1.13,-.084,1.072,.007,.013,.012),
        (-.06,1.141,-.182,1.197,.008,.017,-.008),
        (.152,1.2,.012,1.13,.008,.016,-.012),
        (.172,1.298,.062,1.154,.009,.023,-.009),
        (-.17,1.27,-.052,1.112,.008,.02,-.017),
        (-.01,1.262,-.143,1.395,.0048,.022,.013),
        (.148,1.407,.053,1.277,.0054,.019,-.017),
        (.197,1.352,.098,1.291,.007,.016,-.011),
        (-.113,1.313,-.18,1.355,.008,.02,-.009)])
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
        seam=.289+.548*step(1.074,1.386,y)-.237*step(1.396,1.48,y)
        side=abs(k)-seam
        pull=.65*step(1.069,1.258,y)+.35*step(1.191,1.407,y)
        pull*=step(1.477,1.413,y)
        flare=exp(-((y-1.296-.122*abs(k)+.012*k)/.087)**2)
        depth=back*(.0087*flare*exp(-((abs(k)-.49)/.29)**2)
           +.011*pull*exp(-((side+.143)/.141)**2)
           -.0088*pull*exp(-((side-.055)/.119)**2)
           +.0056*pull*exp(-((side-.23)/.17)**2)
           -.004*exp(-(side/.043)**2)-.0037*exp(-(k/.038)**2))
        depth+=back*(.0028*sin(12*k+3*y)+.0021*sin(21*k-6*y))*step(1.08,1.26,y)
        w+=depth+stress(k*a,y)*back*1.17
        return ((a+w)*k,y,z+(b+w)*l)
    n=48 if p.coarse else 108
    rows=[]
    for j in range(61):
        y=lerp(bottom,1.504,j/60)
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
            k=.289+.548*step(1.074,1.386,y)-.237*step(1.396,1.48,y)
            t=pi-math.asin(k)
            x,_,z=surface(y,s*t)
            line.append((x,y,z-.0027))
        p.tube(line,.00112,dark,TORSO,kind,5)
    p.tube([surface(r[0][1],pi) for r in rows],.00142,dark,TORSO,kind,5)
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
    facing([(-.005,1.34,.005,.018),(-.051,1.414,.043,.02),(-.071,1.473,.071,.021),
            (-.057,1.493,.061,.012)],pale,COTTON)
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
        p.ellipse([(0,1.051,-.006,.165+stout*.022,.126+stout*.027),
                   (0,1.053,-.006,.169+stout*.022,.129+stout*.027),
                   (0,1.056,-.006,.168+stout*.022,.129+stout*.027),
                   (0,1.07,-.006,.165+stout*.022,.126+stout*.027),
                   (0,1.073,-.006,.166+stout*.022,.127+stout*.027),
                   (0,1.075,-.006,.159+stout*.022,.121+stout*.027)],colour,TORSO,kind,64,cap=False)
        for s in sides:
            button(p,.046*s,1.061,-.133-.026*stout,'63503a',.0126,sign=-1)
        tails(p,colour,dark,open_back,stout)


def tails(p,c,dark,cutaway,stout):
    # The box pleats open either side of the vent. The narrow centre panel
    # stays still while the outer panels gather into long, asymmetric flutes.
    base=.551 if cutaway else .578
    scale=curve([(.545,.234,.188,-.029),(.717,.227,.18,-.024),
               (.84,.214,.167,-.017),(.933,.201,.154,-.009),
               (1.,.181,.14,-.005),(1.076,.155,.115,-.007)],4)
    for s in sides:
        rows=[]
        n=32 if p.coarse else 71
        for j in range(32):
            f=j/31
            y=lerp(base,1.075,f)
            a,b,z=shape(y,scale)
            a+=.021*stout*f
            b+=.026*stout*f
            z+=.011*stout*f
            opening=1.31*step(1.062,1.001,y) if cutaway else .293*step(.975,.578,y)
            ring=[]
            pleat=.294+.039*(1-f)+.016*s*sin(f*4)
            for i in range(n+1):
                t=lerp(opening-.036,pi+.035-.081*(1-f)**2,i/n)
                arc=pi-t
                angle=arc+.041*sin(t*4+f*3)+.019*cos(t*7-f*2.35+s)
                w=(.013*cos(13.45*angle+.21*s)+.007*cos(6.48*t-.92*f)
                   +.0076*sin(angle*18.6+f*1.67+s))*(.12+.87*step(.21,1.82,t))
                w*=step(pleat,pleat+.37,arc)
                w-=.023*exp(-((arc-pleat)/.074)**2)
                w+=.018*exp(-((arc-pleat-.114)/.103)**2)
                w+=.0052*cos(arc*12.+f)*step(pleat+.11,pleat-.04,arc)
                w*=step(1.,.792,f)*(.71+.31*(1-f))
                dy=(.0049*sin(6.6*t+s)+.011*cos(t)+.0032*cos(12*t))*(1-f)**1.62
                ring.append(((a+w)*s*sin(t),y+dy,z+(b+w)*cos(t)))
            rows.append(ring)
        p.seam(rows,c,TAIL,WOOL+COAT,closed=False,reverse=s<0)
        for i in [0,n]:
            p.tube([row[i] for row in rows],.0021,dark,TAIL,WOOL+COAT,6)
        p.tube(rows[0],.0024,dark,TAIL,WOOL+COAT,5)


def collar(p,colour,cravat,formal=True):
    # Gathered shirting and turnover collar behind a wrapped neck-stock.
    p.ellipse([(0,1.432,.004,.092,.078),(0,1.467,.002,.083,.073),
               (0,1.491,.003,.075,.073),(0,1.541,.008,.074,.07),
               (0,1.547,.008,.07,.068)],'f6edce',NECK,COTTON,32)
    rows=[]
    for j in range(10):
        row=[]
        for i in range(44):
            t=tau*i/44
            v=j/9
            y=1.441+.086*v+.009*sin(t-.121)*v
            depth=.0034*sin(t*1.83+y*186)+.0023*cos(t*5.31-y*104)
            row.append(((.082+depth)*sin(t),y,(.085+depth)*cos(t)+.008))
        rows.append(row)
    p.seam(rows,cravat,NECK,WOOL+ACCENT)
    for s in sides:
        points=[(s*x,y,z) for x,y,z in [(.008,1.512,.086),(.045,1.533,.076),(.071,1.522,.046),
                      (.048,1.493,.099),(.028,1.51,.091)]]
        p.mesh(points,[(0,1,4),(1,3,4),(1,2,3)],'fff1d2',NECK,COTTON,reverse=s>0)
        # Two pressed loops with the edges turned back into the knot.
        bands=[]
        for i in range(9):
            t=i/8
            x=(.004+.052*t)*s
            h=1.462+.003*s+.009*t*s
            z=.135-.018*t*t
            bands.append([(x,h+(.011+.012*t)*sin(j*tau/14),z+(.006+.004*t)*cos(j*tau/14)+.0023*cos(j*1.1+t*2.1)) for j in range(14)])
        p.seam(bands,cravat,SCARF,WOOL+ACCENT,cap=True,reverse=s>0)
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
    p.ellipse([(0,1.442,.135,.012,.009),(.002,1.447,.136,.017,.015),(.003,1.469,.138,.016,.013),
            (-.002,1.477,.135,.021,.011),(-.003,1.481,.133,.012,.009)],cravat,SCARF,WOOL+ACCENT,14)
