"""Clouds, flowers and a figure on the pediment above Harsdorff's corner."""
from pathlib import Path
import subprocess
import sys
here=Path(__file__).parent
sys.path[:0]=[str(here.parent),str(here)]
from hesten import cast
from sculpture import arm, mass, line
from figures import drape,face
from sewing import Pattern,empty,export,sides,cos,sin,pi


def morning(p):
    drape(p,[(-.032,.816,.033,.279,.232),(-.109,.948,.023,.24,.218),
             (-.094,1.114,.01,.183,.169),(-.093,1.267,.055,.162,.133),
             (-.033,1.409,.049,.248,.17),(.002,1.529,.041,.219,.132),
             (.024,1.589,.048,.095,.073)],depth=.016)
    line(p,[(.008,1.505,.057),(.077,1.608,.055),(.16,1.686,.069)],.09)
    face(p,6,(.111,1.616,.065),1.558,yaw=.613,pitch=.478)
    mass(p,(.07,1.831,-.094),(.128,.153,.149))
    for j in range(6):
        d=j*.023
        line(p,[(-.203,1.548,.014),(-.177,1.448-d,.158),(.044,1.367-d,.207),
                (.225,1.416-d,.139),(.287,1.504-d,.047)],
             [.027,.034,.027,.032,.02])
    arm(p,-1,(-.186,1.471,.035),(-.378,1.204,.116),(-.658,1.125,.191))
    arm(p,1,(.184,1.479,.025),(.446,1.202,.022),(.801,1.181,.119))
    for s in sides:
        for i in range(7):
            a=s*(i*.029)
            line(p,[(-.197,1.407,.012),(-.427+a,1.643,.017),
                (-.086+a,1.909+a*.32,-.041),(.281+a,1.933,-.096),
                (.592+a,1.707-a*.341,-.124),(.789+a,1.322,-.052)],
                [.013,.019,.027,.021,.022,.007],7)
        for i in range(4):
            q=i*.083
            line(p,[(-.369,1.344-q,.069),(-.678,1.103,.183+q*.244),
                  (-.819,1.283-q,.083),(-1.07,1.146-q*.315,.042),
                  (-1.36,1.282-q,-.034)],[.017,.041,.054,.039,.017])
    # Build up the cloth stretched over the knees and curling round the hem.
    for j in range(19):
        t=j/18
        line(p,[(-.188,1.092-.292*t,.155),(.17,1.073-.352*t,.177+.128*t),
                (.483-.33*t,.978-.177*t,.196+.188*t),(.651-.52*t,.653,.181+.18*t),
                (.768-.521*t,.391,.114+.189*t),(.984-.771*t,.319-.057*t,.093+.041*t)],
                [.044,.078,.074,.069,.061,.041])
    mass(p,(.911,.373,.109),(.159,.06,.082))
    for i in range(14):
        d=i*.042
        u=.841+.468*d+.081*sin(i*1.235)
        a=i*.945
        for j in range(3):
            mass(p,(u+.032*sin(a+j*2),1.114-d+.036*cos(a+j*2),.107),(.031,.024,.021),6)


def clouds(p):
    for s in sides:
        for i in range(8):
            x=s*(.366+.559*i)
            h=(.53+.218*cos(5.631*i+s))*(1-i*.099)
            mass(p,(x,.172,-.127),(.588,h,.334),18)
            mass(p,(x+.264,.15,-.063),(.399,h*.828,.227),13)
        for i in range(16):
            t=i/15
            end=1.613+1.261*t
            line(p,[(s*.52,.31,.013),(s*end,1.51-.824*t,.044)],[.039,.016],6)
    for r in [.441,.493,.529]:
        line(p,[(-.127+r*cos(j*.157),-.167+r*sin(j*.157),.311)for j in range(3,18)],.027)
    for i in range(13):
        t=i/12
        line(p,[(-.19+.566*t,.275,.228),(-.356+.609*t,.553,.25),
                (-.513+.736*t,.643,.252)],[.049,.057,.044])


if __name__=='__main__':
    empty()
    p=Pattern(1779)
    clouds(p)
    morning(p)
    p.pos=[(x,z*.597+.031,max(.036,y*1.028))for x,z,y in p.pos]
    cast(p,'Morgen',16200)
    dest=sys.argv[-1]
    export(dest)
    out=here.parents[2]/'assets'/'kongens'/'aurora.glb'
    subprocess.run(['gltfpack','-i',dest,'-o',str(out),'-kn','-kv','-cc'],check=True)
