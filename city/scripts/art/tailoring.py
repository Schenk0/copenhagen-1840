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
        rows=[]
        n=29
        for y,cx,z,a,b in curve(layers,5):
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
                pleat*=.724*(.96-.42*abs(k)**3)
                pleat+=.0014*sin(theta*5.+y*4)+.00081*cos(theta*12.-y*7)
                if dress or not coat:
                    pleat*=1.24
                    pleat+=(.0043*cos(theta*9+1.4*y)+.0036*sin(theta*14-y*4.3))*large
                dy=(-.009*k-.003*l)*step(1.38,1.49,y)
                row.append(((cx+(a+pleat)*k)*s,y+dy,z+(b+pleat)*l))
            rows.append(row)
        p.seam(rows,colour,SLEEVE,kind,cap=True,reverse=s<0)
        piping=tint(rgb(colour),.81)
        p.tube([row[11] for row in rows],.00151,piping,SLEEVE,kind,4)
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


def chest_shape(y,stout):
    profile=[(.928,.174,.127,-.007),(.99,.168,.126,-.007),(1.073,.148,.11,-.006),
          (1.14,.152,.113,-.005),(1.24,.179,.124,.002),(1.327,.197,.133,.003),
          (1.402,.209,.118,-.006),(1.453,.194,.097,-.011),(1.48,.142,.083,-.008),
          (1.503,.07,.07,-.002)]
    a,b,z=shape(y,profile)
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
    def surface(y,t):
        a,b,z=chest_shape(y,stout)
        k,l=sin(t),cos(t)
        w=.0021*sin(t*9+y*7.7)+.00162*cos(t*17+y*2.7)
        for h,d,tilt,dir in [(1.097,.0077,.03,-1),(1.115,.0056,-.033,1),(1.195,.0068,.04,1),
                              (1.232,.0083,-.05,-1),(1.296,.0078,.091,-1),(1.33,.0065,-.076,1),(1.374,.004,.09,1)]:
            v=(y-h-tilt*k+.04*(1-l*dir))*36.
            if abs(v)>3:continue
            w+=d*exp(-v*v)*(1-2*v*v)*step(.26,.65,abs(k))
        w*=.87 if vest else .62
        # The back is cut in narrow shaped sections.
        w-=(.0035*exp(-((abs(k)-(.46+.36*step(1.18,1.47,y)))/.04)**2)
          +.0026*exp(-(k/.042)**2))*step(-.31,-.82,l)
        return ((a+w)*k,y,z+(b+w)*l)
    n=72
    rows=[]
    for j in range(39):
        y=lerp(bottom,1.502,j/38)
        row=[]
        for i in range(n):
            x,h,z=surface(y,i*tau/n)
            if vest:h-=.031*step(.94,1,z*7+.32)*step(1.03,bottom,h)
            row.append((x,h,z))
        rows.append(row)
    p.seam(rows,colour,TORSO,kind,cap=True)
    for s in sides:
        line=[]
        for y in [lerp(bottom,1.434,j/22) for j in range(23)]:
            t=pi-math.asin(.46+.36*step(1.18,1.47,y))
            x,_,z=surface(y,s*t)
            line.append((x,y,z-.0028))
        p.tube(line,.00145,dark,TORSO,kind,5)
    p.tube([surface(r[0][1],pi) for r in rows],.0021,dark,TORSO,kind,5)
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
            button(p,*front(gap*s,h,.009),gold,.007 if vest else .011)
    fold=[front(-(.004 if vest else .058),bottom+.03*i,.0041) for i in range(7 if not vest else 11)]
    p.tube(fold,.0024,dark,TORSO,kind,5)
    if long:
        p.ellipse([(0,1.047,-.006,.164+stout*.022,.121+stout*.027),
                   (0,1.052,-.006,.163+stout*.022,.12+stout*.027),
                   (0,1.074,-.006,.158+stout*.022,.117+stout*.026),
                   (0,1.082,-.006,.153+stout*.022,.114+stout*.027)],colour,TORSO,kind,40)
        for s in sides:
            button(p,.066*s,1.061,-.121-.021*stout,'544538',.011,sign=-1)
        tails(p,colour,dark,open_back,stout)


def tails(p,c,dark,cutaway,stout):
    for s in sides:
        rows=[]
        n=39
        for j in range(23):
            f=j/22
            y=lerp(.552 if cutaway else .57,1.075,f)
            a,b,z=shape(y,[(.545,.254,.212,-.014),(.734,.234,.192,.0),
                           (.865,.223,.171,-.002),(.917,.214,.16,-.007),(1.0,.181,.14,-.005),(1.076,.154,.115,-.007)])
            a+=.021*stout*f
            b+=.026*stout*f
            z+=.011*stout*f
            opening=1.31*step(1.062,1.001,y) if cutaway else .342*step(.96,.578,y)
            ring=[]
            for i in range(n+1):
                t=lerp(opening-.049,pi+.035-.081*(1-f),i/n)
                arc=step(.16,1.84,t)
                w=(.012*cos(11.45*t+.83*f)+.008*cos(6.48*t-.92*f)+.0047*sin(t*18.6+f*2.91))*(.11+.95*arc)
                w*=.41+.6*(1-f)
                dy=(.0053*sin(6.6*t+s)+.0091*cos(t))*(1-f)**2
                ring.append(((a+w)*s*sin(t),y+dy,z+(b+w)*cos(t)))
            rows.append(ring)
        p.seam(rows,c,TAIL,WOOL+COAT,closed=False,reverse=s<0)
        for i in [0,n]:
            p.tube([row[i] for row in rows],.00244,dark,TAIL,WOOL+COAT,6)
        p.tube(rows[0],.003,dark,TAIL,WOOL+COAT,5)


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
            p.tube([(s*.041,1.444,.106),(s*.063,1.479,.081),(s*.084,1.495,.044),
                    (s*.073,1.495,-.031),(s*.057,1.493,-.068),(0,1.49,-.082)],.018,colour,TORSO,WOOL+COAT,8,2)
    p.ellipse([(0,1.442,.135,.012,.009),(.002,1.447,.136,.017,.015),(.003,1.469,.138,.016,.013),
            (-.002,1.477,.135,.021,.011),(-.003,1.481,.133,.012,.009)],cravat,SCARF,WOOL+ACCENT,14)
