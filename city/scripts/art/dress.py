"""Full walking skirts, coloured wool bodices and working aprons."""
from sewing import *
from tailoring import sleeves,shape,button


def rolled_edge(p,row,c,part,kind,r=.002):
    p.tube(row+row[:1],r,c,part,kind,5,cap=False)


def skirt(p,colour,apron,smart,stout):
    rnd=p.random
    phase=rnd.uniform(0,tau)
    n=116
    hem=.072 if smart else rnd.uniform(.11,.161)
    girth=.031 if smart else .0
    profile=[(hem,.363+girth,.331+girth,-.031),(.29,.335+girth,.319+girth,-.026),
          (.49,.307+girth,.284+girth,-.021),(.71,.274,.243,-.017),
          (.91,.22,.186,-.001),(1.028,.168,.135,.002),(1.073,.143,.111,.002)]
    def cut(t,h,over=0):
        w,d,z=shape(h,profile)
        q=step(1.076,.823,h)
        twist=.056*sin(2*t-2*h)+.047*cos(4*t+2*h)
        angle=t+twist
        airy=.65+.35*cos(3*t-.71)
        gather=.019*cos(14*angle+h*.93)+.0117*sin(22*t-h*1.23+phase)+.0065*sin(29*t+h*4.64)
        gather+=.0112*sin(34*t+h*3.1+phase*.6)*step(.70,1.05,h)
        gather*=lerp(.08,1,step(1.035,.924,h))*(.91+.22*airy)
        w+=.021*stout
        d+=.021*stout
        crease=.0053*sin(7*h+3*t)+.0023*cos(h*18-4*t)
        r=gather+q*crease+over
        dy=(.0116*sin(3*t+phase)+.008*cos(6*t+1.3)+.0053*cos(18*t+.44))*step(.53,hem,h)
        return ((w+r)*sin(t),h+dy,z+(d+r)*cos(t))
    rows=[]
    for j in range(34):
        h=lerp(hem,1.069,1-(1-j/33)**1.39)
        rows.append([cut(i*tau/n,h) for i in range(n)])
    p.seam(rows,colour,SKIRT,WOOL+TROUSER)
    hemcolour=tint(rgb(colour),.78)
    rolled_edge(p,rows[0],hemcolour,SKIRT,WOOL+TROUSER,.004)
    for h in ([.057,.069,.089] if smart else [.068,.077]):
        trim=[cut(i*tau/n,hem+h,.0035) for i in range(n)]
        rolled_edge(p,trim,hemcolour if smart else '886449',SKIRT,WOOL+TROUSER if smart else WOOL+ACCENT)
    # The underskirt remains visible in folds at the hem.
    p.seam([[((x*.951),y+.016,z*.948) for x,y,z in row] for row in rows[:8]],
            'b4a585',SKIRT,COTTON,reverse=True)
    if apron:
        dye,cloth=apron
        pin=[]
        for j in range(26):
            h=lerp(hem+.065,1.064,1-(1-j/25)**1.38)
            row=[]
            for i in range(45):
                t=(i-22)*tau/n
                k=.915+.085*step(.74,1.071,h)+.084*step(.73,hem,h)
                x,y,z=cut(t*k,h,.005+(.023 if p.coarse else .014)*step(1.072,.983,h)+.0026*sin(9*h+t*13.4))
                row.append((x,y+.01*cos(t*5+h)*step(.4,.1,h),z))
            pin.append(row)
        p.seam(pin,dye,SKIRT,cloth+VEST,closed=False)
        for k in [0,-1]:
            p.tube([r[k] for r in pin],.0029,tint(rgb(dye),.89),SKIRT,cloth+VEST,5)
        p.tube(pin[0],.0034,tint(rgb(dye),.91),SKIRT,cloth+VEST,6)


def bodice(p,colour,style,stout,smart):
    cloth=WOOL if smart else COTTON
    if style=='bell':cloth=PRINT
    kind=cloth+COAT
    sleeves(p,colour,kind,style)
    n=63
    profile=[(1.029,.142,.112,.006),(1.066,.136,.11,.004),(1.147,.137,.107,.002),
              (1.239,.155,.121,.011),(1.305,.174,.144,.016),(1.374,.177,.126,.008),
              (1.422,.183,.105,-.003),(1.454,.174,.091,-.008),(1.479,.118,.074,-.005),
              (1.509,.072,.062,.007)]
    rows=[]
    for y,a,d,z in curve(profile,3):
        row=[]
        for i in range(n):
            t=tau*i/n
            k=cos(t)
            dart=step(.51,1.,k)*step(1.45,1.23,y)
            ease=stout*step(1.437,1.29,y)*.025
            drape=.0029*sin(t*21+y*2.7)+.0018*sin(16*y+7*t)
            drape+=.0032*sin(37*t-.43*y)*step(1.25,1.051,y)
            dy=-.035*dart*step(1.23,1.055,y)
            row.append(((a+ease+drape)*sin(t),y+dy,z+(d+ease+drape)*k))
        rows.append(row)
    p.seam(rows,colour,TORSO,kind,cap=True)
    p.tube([row[0] for row in rows[3:]],.00278,tint(rgb(colour),.83),TORSO,kind,5)
    for row in rows[6:19:2]:
        x,y,z=row[0]
        button(p,x,y,z+.004,'634327',.006)
    p.ellipse([(0,1.032,.004,.181+stout*.023,.155+stout*.024),
               (0,1.056,.004,.171+stout*.024,.144+stout*.024),
               (0,1.072,.003,.156+stout*.024,.129+stout*.024),
               (0,1.072,.002,.147+stout*.023,.118+stout*.023)],
              '382622' if smart else '503729',TORSO,WOOL+ACCENT,44)


def shawl(p,c,smart,stout):
    kind=COTTON+ACCENT
    p.ellipse([(0,1.492,.002,.071,.074),(0,1.518,.004,.067,.067),
               (0,1.526,.004,.069,.069),(0,1.535,.008,.065,.067)],
              'ede1cb',NECK,COTTON,32)
    rows=[]
    # Shoulder cape with a long point at the back and the ends crossed.
    for j in range(14):
        v=j/13
        row=[]
        for i in range(80):
            t=i*tau/80
            k,l=sin(t),cos(t)
            r=.0038*cos(28*t+v*1.461)+.0031*sin(17*t+v*6.4)
            back=max(-l,0.)**4
            front=max(l,0.)**6
            width=.078+.217*v+r
            depth=.083+.086*v+front*.007*v+r+.022*stout*v
            y=1.517-v*.024-v*v*(.05+(.051 if smart else .103)*back+.069*front)
            y+=.0031*sin(t*5+v)
            y+=.023*abs(k)**3*sin(v*pi)
            y-=.053*step(.73,1,v)*abs(k)**4
            # Round the rectangle of the shoulders instead of cutting through
            # their outer edge. The overlap also keeps the shawl on during a step.
            u=math.copysign(abs(k)**.92,k)
            row.append((width*u,y,(depth+r)*math.copysign(abs(l)**.91,l)+.004))
        rows.append(row)
    p.seam(rows,c,TORSO,kind,reverse=True)
    rolled_edge(p,rows[0],tint(rgb(c),.83),TORSO,kind,.0041)
    rolled_edge(p,rows[-1],tint(rgb(c),.72),TORSO,kind,.0038)
    if smart:
        for i in range(80):
            a=Vector(rows[-1][i])
            b=Vector(rows[-1][(i+1)%80])
            p.tube([a,a.lerp(b,.55)+Vector((0,-.009,0)),b],.0016,'f8edda',TORSO,COTTON,4,cap=False)
    if smart:
        bow(p,(0,1.414,.18+.013*stout),c,TORSO,kind,.96)
    else:
        for s in sides:
            scarf=[]
            for j in range(13):
                f=j/12
                x=s*lerp(.081,-.033,f)
                y=lerp(1.453,1.182,f)
                z=shape(y,[(1.182,.139),(1.282,.176),(1.339,.189),(1.385,.183),(1.453,.165)])[0]
                z+=.032*stout+(.009 if s>0 else 0)
                scarf.append([(x+.008*i*(1-.59*f),y+.004*i*s,z+.003*sin(f*7+i*1.41)) for i in range(-4,5)])
            p.seam(scarf,c,TORSO,kind,closed=False,reverse=True)
            p.tube([r[8] for r in scarf],.0022,tint(rgb(c),.77),TORSO,kind,5)
        bow(p,(0,1.204,.162+.032*stout),c,TORSO,kind,.69)

    if smart:
        button(p,0,1.411,.201+.013*stout,'a38756',.016)
        p.bead((.0,1.411,.207+.013*stout),(.009,.011,.003),'392e27',TORSO,METAL)


def bow(p,at,c,part,kind,size=1.):
    for s in sides:
        rows=[]
        for j in range(9):
            t=j/8
            row=[]
            for i in range(16):
                a=tau*i/16
                x=s*.059*t+.006*cos(a)
                y=(.009+.021*t**.85)*sin(a)+.008*t
                z=.008*cos(a)+.003*cos(3*a-t*1.67)
                row.append(tuple(u+v*size for u,v in zip(at,(x,y,z))))
            rows.append(row)
        p.seam(rows,c,part,kind,reverse=s>0)
    p.bead(at,(.016*size,.014*size,.017*size),tint(rgb(c),.92),part,kind,14,7)


def bonnet(p,which,hue):
    smart=which in [6,10]
    cap=which in [7,11]
    code=WOOL+COVER if not cap else COTTON+COVER
    n=62
    # Cut the cap in sections from nape to crown. A ruched edge catches
    # the light, with longer pieces tied around the bun on the back.
    rows=[]
    for j in range(29):
        f=j/28
        row=[]
        for i in range(n):
            t=i*tau/n
            line=-1.059+1.52*step(-.467,.952,cos(t))
            if smart:line+=.031
            a=lerp(line,1.569,f)
            fold=.0048*sin(14*t+f*2.1)+.0023*cos(23*t-f*3)
            row.append(((.126+fold)*sin(t)*cos(a),1.647+(.152+fold)*sin(a),
                          .007+(.151+fold)*cos(t)*cos(a)-.028*(1.-cos(t))*.5))
        rows.append(row)
    p.seam(rows,hue,HEAD,code)
    rolled_edge(p,rows[0],tint(rgb(hue),.82),HEAD,code,.006)
    if smart:
        edge=[]
        for j in range(10):
            f=j/9
            row=[]
            for i in range(55):
                a=(i/54-.5)*4.46
                z=.027+f*.124-.045*abs(a)
                row.append(((.126+f*.035)*sin(a),1.649+(.152+.034*f)*cos(a)+.006*f,z))
            edge.append(row)
        p.seam(edge,hue,HEAD,code,closed=False)
        trim='51302a' if which==6 else '655124'
        p.tube(edge[-1],.0042,trim,HEAD,WOOL,6)
        bow(p,(.13,1.685,.038),trim,HEAD,WOOL)
    if cap:
        flounce=[]
        for j in range(5):
            row=[]
            for i,base in enumerate(rows[0]):
                v=Vector(base)-Vector((0,1.64,.008))
                offset=j/4
                v=v.normalized()*(.004+offset*(.014+.005*sin(1.8238*i)))
                row.append(Vector(base)+v+Vector((0,-.013*offset,0)))
            flounce.append(row)
        p.seam(flounce,'f5e6ca',HEAD,COTTON,reverse=True)
        for i in range(n):
            a=Vector(flounce[-1][i])
            b=Vector(flounce[-1][(i+1)%n])
            p.tube([a,a.lerp(b,.4)+Vector((0,-.007,.004)),b],.0035,'f4e3bf',HEAD,COTTON,5,cap=False)
    if which in [8,9]:
        ribbon='3a2b29' if which==8 else hue
        bow(p,(0,1.625,-.157),ribbon,HEAD,WOOL)
        for s in sides:
            pieces=[]
            for j in range(19):
                v=j/18
                row=[]
                for i in range(9):
                    u=(i-4)/4
                    row.append((s*.062*v+u*(.038-.017*v)+.023*sin(3*v),
                        1.62-.32*v+.014*u,-.169+.036*v+.009*sin(u*6+v*5)))
                pieces.append(row)
            p.seam(pieces,ribbon,NECK,WOOL,closed=False)
    if smart or cap:
        silk='f6e8d0' if cap else hue
        for s in sides:
            p.tube([(.095*s,1.64,.045),(.089*s,1.586,.039),(.052*s,1.534,.076),(.009*s,1.51,.115)],
                   .006,silk,HEAD,COTTON,7,3)
        bow(p,(0,1.511,.114),silk,HEAD,COTTON,.65)


# Bodice, skirt, apron, fichu, sleeves, headwear, girth.
women=[
    ('3a4451','303642',None,'e4d8c1','puff','433735',.02),
    ('485d75','594943',('bd9c91',COTTON),'d6c9aa','puff','ebdcc1',.04),
    ('8e432c','32473e',('bb7052',CHECK),'936637','working','2c2627',.36),
    ('38465e','343f52',('c6bda8',PRINT),'9c6a37','working','834232',.52),
    ('284644','253e38',None,'e1cdae','bell','b4955e',.08),
    ('61332d','363232',('7a867d',COTTON),'575049','bell','d9c8ac',.49),
]


def dress(p,i):
    top,base,apron,wrap,style,cover,stout=women[i-6]
    smart=apron is None
    skirt(p,base,apron,smart,stout)
    bodice(p,top,style,stout,smart)
    shawl(p,wrap,smart,stout)
    bonnet(p,i,cover)
