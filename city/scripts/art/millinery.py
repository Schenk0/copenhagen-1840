"""Silk and straw bonnets, plain caps and folded headscarves."""
from sewing import *


def rolled_edge(p,row,c,part,kind,r=.002):
    p.tube(row+row[:1],r,c,part,kind,5,cap=False)


def bow(p,at,c,part,kind,size=1.):
    # A folded loop rises again after the pinch at the knot.
    polarity=1 if at[2]>=0 else -1
    for s in sides:
        rows=[]
        for j in range(16):
            t=j/15
            row=[]
            for i in range(16):
                a=tau*i/16
                x=s*(.057*t+.008*cos(a)-.009*t*(sin(a)+.21))
                y=(.009+.018*t**.85)*sin(a)+.009*t+.004*sin(3.91*t+s)
                z=.013*cos(a)*sin(pi*t)**.66+.0042*cos(3*a-t*1.67)
                z+=.012*t**1.5-.006*cos(a)
                row.append(tuple(u+v*size for u,v in zip(at,(x,y,z*polarity))))
            rows.append(row)
        p.seam(rows,c,part,kind,reverse=s*polarity>0)
    p.bead(at,(.014*size,.012*size,.014*size),tint(rgb(c),.917),part,kind,14,7)


def ties(p,c,trim,knot):
    # The ribbons turn over themselves where they pass the ear.
    for s in sides:
        rows=[]
        track=[(.092,1.634,.024),(.093,1.579,.048),(.071,1.549,.071),(.035,1.527,.089),(.007,1.513,.109)]
        for j,(x,y,z) in enumerate(curve(track,6)):
            v=j/24
            row=[]
            for i in range(-4,5):
                u=i/4
                a=(.014+.007*sin(pi*v))*u
                d=.003*sin(4*u+v*8+s)
                row.append((s*(x+d+a*v),y+a*(.23+v*.49),z+d+a*(1.-v)))
            rows.append(row)
        p.seam(rows,c,HEAD,trim,closed=False,reverse=s<0)
    if knot:
        bow(p,(.002,1.513,.115),c,HEAD,trim,.885)
        for s in sides:
            rows=[]
            for j in range(13):
                f=j/12
                rows.append([(.005*i+s*(.033*f+.009*sin(2.6*f)),
                       1.511-(.064+.017*s)*f+f*.004*i,
                       .115+.021*f+.005*sin(f*6+1.073*i)) for i in range(-3,4)])
            p.seam(rows,c,NECK,trim,closed=False,reverse=True)


def bonnet(p,which,hue):
    # Bound back, gathered crown and a shallow turned brim. The silk
    # bonnet has a round back panel like the Met's 1840 example 104217.
    straw=which==10
    kind=COTTON if straw else SILK
    ribbon='416573' if straw else '563346'
    edge='c7a86f' if straw else 'ac845b'
    n=64 if p.coarse else 98
    end=2.20
    def at(t,f,extra=0.):
        s,b=sin(t),cos(t)
        rings=.0021*sin(17*t-f*3.4)+.0018*sin(27*t+1.8*f)
        bulk=.089+.017*step(.01,.38,f)+.004*f
        if straw:bulk+=.016*step(.514,1.,f)
        gather=rings*(.422 if straw else 1.)*step(1.,.317,f)*step(.0,.11,f)
        width=(bulk+gather+extra)
        top=bulk+.008+gather+extra
        puffy=.0081*cos((f-.13)*31)*step(.56,.03,f)*step(0,.15,f) if not straw else 0
        lower=step(.01,-.67,b)
        x=(width+puffy)*s*(1.-.076*lower)
        y=1.656+(top+puffy)*b+.003*sin(5*t+f)
        y+=.009*step(.21,0.,f)+(.005 if straw else -.006)*f**1.67-.025*lower*f
        z=-.148+.009*b+(.224 if straw else .209)*f
        z+=f**2*(.079 if straw else .015)*b
        z+=.024*lower*f-.009*sin(2*t+3.1*f)*f
        return Vector((x,y,z))
    # Inner crown. The bottom is cut away to clear the neck.
    sweep=[lerp(-end,end,i/n) for i in range(n+1)]
    arc=[at(a,0) for a in sweep]
    arc.extend(at(lerp(end,tau-end,i/32),0) for i in range(1,32))
    centre=Vector((.0,1.665,-.148))
    rows=[]
    for j in range(11):
        f=j/10
        rows.append([centre.lerp(pt,.02+.98*f)+Vector((0,0,-.006*(1-f*f)+.0011*sin(i*.88)*f))
                     for i,pt in enumerate(arc)])
    p.bead(centre+Vector((0,0,-.006)),.0038,edge,HEAD,SILK)
    p.seam(rows,hue,HEAD,kind,reverse=True)
    for row in rows[-2:]:rolled_edge(p,row,edge,HEAD,SILK,.002)
    brim=[[at(t,j/32) for t in sweep]for j in range(33)]
    p.seam(brim,hue,HEAD,kind,closed=False,reverse=True)
    for j in ([1,3,6,9,12,16,19,23,26,29,32] if straw else [2,6,9,13,16,24,28,30,32]):
        p.tube(brim[j],.0016 if j<32 else .0036,edge,HEAD,SILK,6,cap=False)
    for j in [0,-1]:
        p.tube([r[j] for r in brim],.0035,edge,HEAD,SILK,6)
    # Deep blue ribbon around the straw bonnet. On the silk cap the
    # ribbon sits nearer the nape, gathering the back into small flutes.
    base=.475 if straw else .138
    band=[]
    for j in range(10):
        f=j/9
        band.append([at(t,base+f*.183+.0074*cos(11*t+3*f),.0056+.0023*sin(9*f+t)) for t in sweep])
    p.seam(band,ribbon,HEAD,SILK,closed=False,reverse=True)
    for row in (band[0],band[-1]):p.tube(row,.0015,tint(rgb(ribbon),1.25),HEAD,SILK,5)
    # A bias-cut curtain of silk folds over the nape.
    lower=arc[n:]+[arc[0]]
    rows=[]
    for j in range(18):
        f=j/17
        row=[]
        for i,pt in enumerate(lower):
            v=i/(len(lower)-1)
            t=lerp(end,tau-end,v)
            flounce=.0073*sin(37*t+2*f)*f
            y=1.536-.018*sin(pi*v)+.009*f*cos(11*t)
            x=lerp(pt.x,.104*sin(t),f)+flounce*sin(t)
            z=lerp(pt.z,.025-.12*sin(pi*v),f)-.017*sin(pi*f)+flounce
            row.append(Vector((x,lerp(pt.y,y,f),z)))
        rows.append(row)
    p.seam(rows,hue,HEAD,kind,closed=False,reverse=True)
    p.tube(rows[-1],.0024,edge,HEAD,SILK,5)
    if not p.coarse:
        # Gathered cotton lining just visible under the brim.
        frill=[]
        for j in range(7):
            f=j/6
            row=[]
            for i in range(175):
                a=lerp(-2.01,2.01,i/174)
                v=.691+.062*f+.044*f*sin(61*a)
                row.append(at(a,v,-.003-.023*f-.0038*sin(61*a+f)))
            frill.append(row)
        p.seam(frill,'eadcc6',HEAD,COTTON,closed=False)
        p.tube(frill[-1],.0011,'f7e9d8',HEAD,COTTON,4,cap=False)
    if straw:
        for i in range(6):
            t=tau*i/6
            centre=at(-.818,base+.083,.009)
            line=[centre+Vector((.034*j/8*cos(t),.019*j/8,.031*j/8*sin(t))) for j in range(9)]
            p.tube(line,[.002+.0083*sin(pi*j/9) for j in range(9)],ribbon,HEAD,SILK,9)
        p.bead(centre+Vector((0,.016,0)),.011,edge,HEAD,SILK)
    else:
        bow(p,(.0,1.613,-.158),ribbon,HEAD,SILK,1.07)
    ties(p,ribbon,SILK,True)


def cap(p,c,wide=False):
    # Two pieces of gathered linen. A shallow caul covers the bun.
    kind=COTTON
    n=66 if p.coarse else 112
    def at(a,f,off=0.):
        s,b=sin(a),cos(a)
        line=-.933+1.408*step(-.266,.846,b)+.074*sin(a*4-.32)
        v=lerp(line,1.568,f)
        j=.0039*cos(15*a-.8*f)+.0027*sin(22*a+5*f)
        r=.101+(j+.0042*sin(pi*f)+off)*cos(v)
        rear=.039*max(0.,-b)**1.17
        y=1.645+(.137+j)*sin(v)
        z=-.011+(.142+j)*cos(v)*b-rear*sin(.85+pi*f*.688)
        return Vector((r*s*cos(v),y,z))
    rows=[[at(tau*i/n,j/24) for i in range(n)] for j in range(25)]
    p.seam(rows,c,HEAD,kind)
    for row in rows[:2]:rolled_edge(p,row,'c7baa5',HEAD,COTTON,.0025)
    width=.02 if wide else .014
    ruffle=[]
    for j in range(10):
        v=j/9
        row=[]
        for i in range(161):
            a=lerp(-1.967,1.967,i/160)
            k,b=sin(a),cos(a)
            pleat=.0052*cos(44*a+2.7*v)
            depth=width*v+pleat
            line=at(a,.006)
            row.append(line+Vector((k*(.006+pleat-.412*depth),
                (.002-.485*depth)*max(.036,b),depth+.0038*sin(v*4+32*a))))
        ruffle.append(row)
    p.seam(ruffle,'f6ecda',HEAD,COTTON,closed=False,reverse=True)
    p.tube(ruffle[-1],.0016,'f8f2e6',HEAD,COTTON,5,cap=False)
    bow(p,(0,1.578,-.169),'f4ead2',HEAD,COTTON,.78)
    if wide:ties(p,'f5ead7',COTTON,True)


def kerchief(p,c,print_kind,side):
    # Folded square around the hair. The knot can sit at the nape or chin.
    n=66
    rows=[]
    kind=print_kind+COVER
    for j in range(28):
        f=j/27
        row=[]
        for i in range(n):
            t=tau*i/n
            a,b=sin(t),cos(t)
            drape=.0031*sin(17*t-.88*f)+.0023*cos(28*t+3*f)+.0052*cos(9*t+2*f)
            y0=-1.173+1.538*step(-.328,.69,b)+.047*cos(t*5)
            v=lerp(y0,pi*.498,f)
            u=cos(v)*a
            x=(.111+drape)*u
            z=(.144+drape)*b*cos(v)-.015+(b-.5)*.021
            y=1.652+(.141+drape)*sin(v)
            y+=.019*sin(t+side)*cos(v)
            if b<0:z-=.041*sin(f*pi)*abs(b)
            row.append((x,y,z))
        rows.append(row)
    p.seam(rows,c,HEAD,kind)
    rolled_edge(p,rows[0],tint(rgb(c),.867),HEAD,kind,.0052)
    rolled_edge(p,rows[1],tint(rgb(c),1.16),HEAD,kind,.0031)
    if side>0:
        for s in sides:
            pts=[(s*.098,1.655,.024),(s*.084,1.58,.042),(s*.055,1.534,.071),(.007,1.508,.107)]
            p.tube(pts,[.014,.016,.011,.008],c,HEAD,kind,9,3)
        bow(p,(.002,1.512,.115),c,HEAD,kind,.764)
    else:
        bow(p,(0,1.603,-.217),c,HEAD,kind,1.14)
        for side in sides:
            end=[]
            for j in range(21):
                f=j/20
                end.append([(.006*i*(.62+sin(pi*f)*.61)+side*(.071*f-.012*sin(pi*f)),
                     1.61-.20*f+.031*f*side+.016*f*abs(i*.142)**2,
                     -.217+.059*f-.02*sin(5*f)+.013*sin(i*1.39+f*3.1)) for i in range(-8,9)])
            p.seam(end,c,NECK,kind,closed=False)
