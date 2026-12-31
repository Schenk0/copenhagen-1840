"""Narrow, wind-combed crowns beside Rosendal in Købke's morning view."""
import json
import sys
from math import cos, sin
from pathlib import Path
from random import Random

sys.path.insert(0,str(Path(__file__).parent))
from grove import Pattern, bole, empty, export, materialize, radial, shoot, sprays, up


def poplar():
    rng=Random(18360610)
    r=rng.uniform
    trunk,wood,post,clumps,crown,upper=[Pattern(3) for _ in range(6)]
    sprigs=[]

    def branch(points,widths,colour,n):
        trunk.tube(points,widths,colour,0,0,n,2,False)
        wood.tube(points,widths,colour,0,0,max(3,n//2),1,False)
        # Beyond the 87 m transition even the thick end of a
        # smaller branch covers about one pixel in a street view.
        if widths[0]>.036:
            post.tube(points[::2],widths[::2],colour,0,0,4,1,False)

    def sprig(p,a,rise,size):
        d=radial(a,1,rise).normalized()
        cross=d.cross(up).normalized()
        tilt=r(-1.51,1.51)
        side=cross*cos(tilt)+cross.cross(d)*sin(tilt)
        sprigs.append((rng.randrange(4),p,side*size,d*size,side.cross(d)*size))

    # Keep one dominant, slightly bent leader. The oldest laterals
    # start low and turn nearly vertical, forming small spires of their own.
    fork=bole(0,trunk,wood,post)
    axis=[fork]
    for i in range(1,13):
        axis.append(fork+radial(i*.38,.026*i,.783*i)+radial(1.393*i,.047,0))
    branch(axis,[.17*(1-i/13)**1.17 for i in range(13)],'a79f8c',13)
    for i in range(24):
        a=i*2.39996+r(-.193,.193)
        t=i/24
        x=10.88*t
        base=axis[int(x)].lerp(axis[int(x)+1],x%1)
        width=r(.826,1.093)*(1-.67*t*t)
        rise=r(2.396,4.372)*(1-.64*t*t)
        turn=r(-.38,.38)
        knots=[base]
        for j in range(1,5):
            v=j/4
            knots.append(base+radial(a+v*turn+r(-.113,.113),
                         width*(v**.51+r(-.062,.062)),rise*v+r(-.08,.08)))
        branch(knots,[.065*(1-.63*t)*f for f in [1,.78,.56,.34,.12]],'96917a',7)

        # A fan from each wrist breaks up the outside edge. Look up
        # through it from the path and the four folded shoots recur
        # as individual leaves on the same forks as the distant sprays.
        taper=1-.22*t*t
        for j,p in enumerate(knots[1:]):
            side=(-1)**j
            az=a+side*r(.34,1.42)
            reach=r(.218,.479)*(1-.473*t)
            end=p+radial(az,reach,r(-.152,.473))
            elbow=p.lerp(end,.53)+radial(a+.24,.068,-.066)
            branch([p,elbow,end],[.021,.013,.005],'8e7d63',5)
            sprig(end,az,r(.17,1.845)+t,taper*r(.856,1.19))
            sprig(elbow,a-side*r(.38,1.58),r(-.29,1.9)+t,taper*r(.83,1.177))
        sprig(knots[-1],a+turn,r(1.73,3.98),r(.92,1.214))

    for j in range(14):
        a=j*2.39996
        p=axis[9+j//4]+radial(a,.043,r(-.172,.108))
        sprig(p,a,r(1.27,3.49),r(.753,1.113))

    # Short lower shoots reach down behind the palings. Their tips
    # sit above the people on the other side of the fence.
    for j in range(5):
        a=j*2.39
        p=fork+radial(a,.04,-.872+.22*j)
        wrist=p+radial(a,.41,.154)
        tip=p+radial(a+.188,.727,r(.733,1.227))
        branch([p,wrist,tip],[.047,.031,.009],'8e7d63',6)
        for i in range(5):
            root=wrist.lerp(tip,i*.25)
            sprig(root,a+(-1)**i*r(.627,1.263),r(-.03,1.23),r(.69,.989))

    # Even at the fence the top of a poplar is many metres overhead.
    # Keep sprays there and split only the low shoots into separate leaves.
    instances=sprays([shoot(i) for i in range(4)],sprigs,r,clumps,crown,(6.4,upper))
    for geometry,name in [(trunk,'stem'),(wood,'wood'),(post,'post'),(clumps,'spray'),
                          (crown,'crown'),(upper,'upper')]:
        materialize(geometry,name+'3')
    return instances


if __name__=='__main__':
    dest=Path(sys.argv[-1])
    empty()
    dest.with_suffix('.json').write_text(json.dumps(poplar(),separators=(',',':')))
    export(dest)
