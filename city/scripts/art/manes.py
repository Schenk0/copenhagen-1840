"""Layers of solid locks and fine hair ribbons, combed along the crest."""
from carriage import *


def lock(p,path,axis,r,which,full=False,depth=.46):
    # The long axis is parallel-transported round each bend. One coordinate
    # is deliberately continuous down the lock for the streaks in horsecoat.ts.
    line=curve(path,3 if full else 2)
    s=p.random
    shade=s.uniform(.79,1.31)
    dye=tint(rgb(mane),shade)
    initial=Vector(axis)
    offset=s.random()*tau
    phase=s.uniform(5.,11.)
    thick=s.uniform(.051,.168)
    rows=[];gradient=[]
    uv=[]
    for i,c in enumerate(line):
        a=i/(len(line)-1)
        tangent=(line[min(i+1,len(line)-1)]-line[max(i-1,0)]).normalized()
        v=tangent.cross(initial).normalized()
        u=v.cross(tangent).normalized()
        initial=u
        wave=.12*sin(a*phase+offset)
        c=c+u*(wave*r)+v*(r*.146*cos(phase*a+offset))
        w=r*(.395+.605*step(.0,.214,a))*(.019+.981*(1.-step(.383,1.022,a))**.61)
        k=1.-.39*step(.267,0.,a)+thick*a
        if full:
            rings=9
            row=[]
            for j in range(rings):
                t=tau*j/rings
                row.append(c+w*(u*cos(t)+v*(sin(t)*depth)))
                gradient.append(k)
                uv.append((j/rings,a))
        else:
            row=[c-w*u,c+w*u]
            gradient.extend([k,k])
            uv.extend([(0.,a),(1.,a)])
        rows.append(row)
    p.seam(rows,dye,which,LOCK if full else HAIR,cap=full,closed=full,shades=gradient,uv=uv)


def comb(p,skin):
    r=p.random
    for i in range(90):
        core=i<23
        x=lerp(.316,.987,(i+r.random())/23 if core else r.random())
        y=skin.crown(x)
        depth=step(.24,.525,x)
        s=1 if core or r.random()<.814 else -1
        z=r.uniform(.01,.047)*s
        d=r.uniform(.157,.261)*(.52+.48*depth)
        curl=sin(x*21.84)*.014
        fall=r.uniform(-.162,-.021)
        if s<0:d*=.54
        line=[(x+.018,y-.028,.003*s),(x,y+.018,z*.46),
              (x+curl-.032,y+.031,z+.033*s)]
        for t in [.241,.619,1.]:
            u=x+fall*t-.046+curl*cos(5.*t)
            v=skin.crown(u)-d*t+.023*cos(pi*t*.68)
            b=skin.at(u,v) if v<skin.crown(u) else .07
            line.append((u,v,(b+.012+.026*(1.-t)+.01*sin(t*9.1+x*48.))*s))
        lock(p,line,(1,.261,.027),r.uniform(.018,.034) if core else r.uniform(.0028,.025),CREST,core,.59)

    # Forelock in front of the poll, parting between the ears.
    for i in range(21):
        a=r.uniform(-.066,.07)
        h=r.uniform(.103,.182)
        line=[(1.012,1.761,a*.36),(1.054,1.823,a*.58),
          (1.111,1.786,a),(1.143,1.736,a*1.07)]
        for q in [.785,1.]:
            v=head(h*q,.143+.007*cos(a*35)-.006*q,a*1.235)
            line.append(v)
        lock(p,line,(.113,.0,1),r.uniform(.018,.034) if i<4 else r.uniform(.005,.015),SKULL,i<4)
    # The tail is attached high on the croup. Whole bundles bend with
    # three bones, with some lateral spread at the ends.
    for i in range(77):
        a=i*2.39996323
        y=r.uniform(.29,.544)
        rise=sin(a)*r.uniform(.033,.081)
        f=cos(a)*r.uniform(.021,.068)
        z=sin(a)*r.uniform(.083,.142)
        dx=r.uniform(.014,.152)
        points=[(-.818,1.329,.018*sin(a)),(-.947+f*.391,1.307+rise*.172,rise*.52),
          (-1.015+f*.854,1.161,rise),(-1.043+f,.944,rise*1.188),
          (-1.039+f,.728,z*.792),(-1.02-dx*.4+f,(y+.705)/2,z),
          (-1.-dx+f*1.33,y,z*.931)]
        lock(p,points,(sin(a),-.036,cos(a)),r.uniform(.037,.067) if i<12 else r.uniform(.005,.033),DOCK,i<12,.78)
