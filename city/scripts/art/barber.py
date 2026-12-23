"""Soft partings, swept temples and short whiskers for men indoors."""
from sewing import *


def comb(sitter,elder):
    p=sitter.pattern
    rnd=Random(72+sitter.which)
    dye=sitter.hair
    centre=Vector((0,1.634,-.007))

    def line(t):
        c=cos(t)
        brow=step(.16,.836,c)
        nape=step(-.032,-.71,c)
        peak=exp(-((c-.721)/.197)**2)
        return (.162+.472*brow-.792*nape+.061*peak+.016*sin(14*t)+.012*cos(23*t)+.0094*sin(46*t+1.)
              +(.078*brow+.081*peak if elder else 0.))

    def ray(t,h):
        return Vector((sin(t)*cos(h),sin(h),cos(t)*cos(h)))

    def at(v,extra=0.):
        v=v.normalized()
        hit=sitter.bvh.ray_cast(centre+v*.211,-v,.183)[0]
        if hit is None:hit=centre+v*.083
        t=math.atan2(v.x,v.z)
        h=math.asin(v.y)
        edge=step(0,.141,h-line(t))
        crest=step(-.091,.683,v.y)*step(-.728,.189,v.z)
        # A shallow groove from the forehead to the whorl on the crown.
        part=exp(-((v.x+.146+.049*v.z+.021*sin(6.7*v.z))/.094)**2)*crest
        depth=.0078+.0022*cos(18*v.y-9*v.x+11*v.z)+.0011*sin(33*v.y+23*v.x)
        depth+=crest*((.006 if elder else .012)+.0035*cos(9.*v.x+11.*v.z))
        return hit+v*(-.0013+depth*edge*(1.-.677*part)+extra)

    n=72 if p.coarse else 126
    count=20 if p.coarse else 34
    rows=[]
    shades=[]
    for j in range(count):
        row=[]
        for i in range(n):
            t=tau*i/n
            h=lerp(line(t),pi*.4999,j/(count-1))
            row.append(at(ray(t,h)))
            shades.append(.699+.22*step(0,.15,h-line(t)))
        rows.append(row)
    p.seam(rows,dye,HEAD,HAIR,shades=shades,cap=True)
    if p.coarse:return

    def stroke(rays,width,rise,dark=False):
        rows=[]
        fine=[]
        c=tint(rgb(dye),rnd.uniform(.814,1.081))
        if dark:c=mix(c,'2c221b',.183)
        for j,q in enumerate(rays):
            u=j/(len(rays)-1)
            across=(rays[min(j+1,len(rays)-1)]-rays[max(0,j-1)]).cross(q).normalized()
            breadth=.09+.91*max(0.,sin(pi*u))**.581
            crest=rise*breadth
            rows.append([at(q+across*(k*breadth*width),crest*(1-k*k)-.0007)
                         for k in (-1,-.51,0,.49,1)])
            fine.append(at(q+across*(.32*breadth*width+.014*sin(8*u)),crest+.0006))
        p.seam(rows,c,HEAD,HAIR,closed=False)
        shade=mix(c,'e1c896' if rnd.random()>.5 else '241815',rnd.uniform(.069,.292))
        p.tube(fine,[.000064+.00034*max(0.,sin(pi*j/(len(rays)-1)))**.39
               for j in range(len(rays))],shade,HEAD,HAIR,4,cap=False)

    for s in sides:
        for i in range(32):
            age=i/31
            a=(.818 if elder else .707)+age*2.091+rnd.uniform(-.041,.039)
            start=Vector((-.164+.024*s,sin(a),cos(a)))
            t=s*(.721+1.962*age+rnd.uniform(-.118,.088))
            h=line(t)+rnd.uniform(.091,.317)
            end=ray(t,h)
            phase=.351*sin(i*.323)+rnd.uniform(-.241,.421)
            rays=[]
            for j in range(21):
                u=j/20
                v=sin(u*pi)
                q=start.lerp(end,u)
                q.z+=v*(.139*cos(2*pi*u+phase)+.088+.013*cos(6.31*age))
                q.y+=v*(.103*sin(2*pi*u+phase)+.089)
                rays.append(q.normalized())
            stroke(rays,rnd.uniform(.061,.108),rnd.uniform(.0018,.0043))

        # A ragged nape softens the transition at the ears.
        for i in range(32):
            t=s*(1.027+i*.069+rnd.uniform(-.044,.021))
            h=line(t)
            q=[ray(t+(.097+.059*cos(t*5))*s*sin(pi*j/13)-.316*s*j/13,h+.569*j/13) for j in range(14)]
            stroke(q,.076,rnd.uniform(.0014,.0028),True)
        for i in range(21):
            t=s*(1.226+.195*i/21+.014*rnd.random())
            high=line(t)+.235
            depth=.257+rnd.uniform(-.052,.07)
            points=[]
            for j in range(12):
                u=j/11
                theta=t+.084*s*sin(u*pi)-.084*s*u*u
                h=lerp(high,-depth,u)
                points.append(at(ray(theta,h),.0046-.002*u))
            p.tube(points,[.0029*(1.-j/11.1)**.69 for j in range(12)],
                   tint(rgb(dye),rnd.uniform(.843,1.174)),HEAD,HAIR,5)
    # Broken roots along the hairline and fine hairs lifted from the comb.
    for i in range(229):
        angle=i*tau/229+rnd.uniform(-.018,.018)
        lead=sin(angle+.179)
        length=rnd.uniform(.216,.617)
        drift=.184*lead+rnd.uniform(-.128,.128)
        h=line(angle)+rnd.uniform(-.074,.042)
        outward=rnd.uniform(.0018,.0058)
        phase=rnd.uniform(0,tau)
        points=[]
        scale=rnd.uniform(.00026,.00069)
        for j in range(12):
            u=j/11
            t=angle+u*drift+.014*sin(7.*u+phase)
            points.append(at(ray(t,h+u*length),.00084+outward*sin(pi*u)))
        colour=mix(dye,'ddd0bb' if i%2 else '2b2521',rnd.uniform(.056,.319))
        p.tube(points,[scale*max(.037,sin(pi*j/11))**.45 for j in range(12)],
               colour,HEAD,HAIR,3,cap=False)
    if not elder:
        sweep=curve([(.025,.892),(.24,.787),(.394,.611),(.421,.481),(.363,.43),(.294,.481),(.35,.524)],4)
        for i in range(7):
            stroke([ray(t+.019*i,h+.024*cos(i)) for t,h in sweep],.036,.0036+.0004*i)
