"""Layers of solid locks and fine hair ribbons, combed along the crest."""
from carriage import *


def lock(p,path,axis,r,which,full=False,depth=.46):
    # Transport the section round each bend. Flip the second coordinate
    # here so the shader sees root = 0 and tip = 1 after glTF export.
    line=curve(path,2)
    s=p.random
    dye=tint(rgb(mane),s.uniform(.76,1.34 if full else 1.77))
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
        w=r*(.53+.47*step(.0,.214,a))*(.016+.984*(1.-step(.32,1.,a))**.61)
        k=1.-.39*step(.267,0.,a)+thick*a
        if full:
            rings=8
            row=[]
            for j in range(rings):
                t=tau*j/rings
                row.append(c+w*(u*cos(t)+v*(sin(t)*depth)))
                gradient.append(k)
                uv.append((j/rings,1.-a))
        else:
            row=[c-w*u,c+w*u]
            gradient.extend([k,k])
            uv.extend([(0.,1.-a),(1.,1.-a)])
        rows.append(row)
    p.seam(rows,dye,which,LOCK if full else HAIR,cap=full,closed=full,shades=gradient,uv=uv)


def comb(p,skin):
    r=p.random
    # Broad, flat underlocks overlap along the crest. Each breaks into a
    # few narrower wisps of different lengths following the same wave.
    for s,count in [(1,23),(-1,15)]:
        for i in range(count):
            x=lerp(.312,.981,(i+r.uniform(.1,.86))/count)
            width=r.uniform(.032,.049)
            length=(.223+.041*sin(32*x)+.028*cos(55*x))*(.365+.635*step(.368,.572,x))
            if s<0:length*=.688+.071*sin(32*x)
            fall=length*r.uniform(.233,.457)
            crest=r.uniform(.012,.029)
            lift=r.uniform(.009,.025)
            phase=21*x+r.uniform(-.72,.72)
            for layer in range(5 if s>0 else 4):
                core=layer==0
                offset=0 if core else width*r.uniform(-.855,.855)
                w=width if core else r.uniform(.0028,.0141)
                root=x+offset
                y=skin.crown(root)
                high=crest+(0 if core else r.uniform(-.005,.014))
                d=length*(1 if core else r.uniform(.81,1.29))
                wave=phase+r.uniform(-.52,.52)
                path=[(root+.014,y-.025,-.007*s),(root,y+high*.69,.011*s),
                      (root-.017,y+high,.038*s),(root-.033,y+high*.506,.074*s)]
                for t in [.148,.34,.631,.846,1.]:
                    u=root-.033-fall*t+.01*t*sin(7.5*t+wave)
                    u+=.031*step(.71,.51,x)*step(.398,.523,x)*step(0,.39,t)
                    v=skin.crown(u)-d*t
                    z=skin.at(u,v)+lift+.008*sin(8*t+wave)
                    if not core:z+=r.uniform(.005,.012)
                    path.append((u,v,s*z))
                lock(p,path,(1,.32,0),w,CREST,core,.247)

    # The forelock sweeps across one side of the blaze, splitting in
    # front of the browband. Keep both eyes clear when the head dips.
    for i in range(7):
        a=(i-3)*.016
        length=.218-.047*abs(i-2)/4+r.uniform(-.029,.013)
        for layer in range(6):
            core=layer==0
            offset=0 if core else r.uniform(-.012,.012)
            z=a+offset
            arc=sin(5.*a+.27)*.008+.006*r.random()
            end=length*(1 if core else r.uniform(.81,1.175))
            lift=(0 if core else .009)+r.uniform(0.,.006)
            path=[(1.0,1.763,z*.37),(1.029,1.805+lift,z*.73),
                  (1.084,1.798+arc+lift,z),(1.12,1.771+lift,z+.012),
                  head(.009,.132+lift,z*1.1+.017)]
            for j in [.279,.503,.71,.895,1.]:
                t=j*end
                spread=z*(1.12+.4*j)+.018*cos(4.4*j)-.017*j
                h=.158+.01*sin(j*4.+arc*225)-.013*j+lift
                path.append(head(t,h,spread))
            lock(p,path,(.09,0,1),r.uniform(.018,.027) if core else r.uniform(.002,.011),SKULL,core,.44)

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
