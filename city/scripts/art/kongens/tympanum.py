"""The relief above Harsdorff's theatre, interpreted from A. Rosenberg's elevation."""
from pathlib import Path
import subprocess
import sys
here=Path(__file__).parent
sys.path[:0]=[str(here.parent),str(here)]
from hesten import cast
from sculpture import arm, mass, line
from figures import drape,face
from sewing import Pattern,empty,export,sides,cos,sin,pi


def muse(p,s):
    # Draped torso in half profile. The hem pools beneath the bent knee.
    start=len(p.pos)
    first=len(p.faces)
    drape(p,[(1.052,.07,0,.309,.231),(1.034,.163,-.006,.309,.201),
            (.946,.442,.011,.233,.159),(.904,.611,.039,.159,.133),
            (.846,.809,.048,.155,.14),(.825,.924,.052,.222,.134),
            (.79,1.119,.061,.192,.131),(.743,1.191,.046,.078,.079)],depth=.017)
    for i in range(8):
        d=i*.039
        line(p,[(.62,1.122-d*.432,.007),(.742,1.092-d,.193),
            (.848,1.116-d,.209),(.993,1.232-d,.169),(1.123,1.108-d,-.071)],
            [.018,.038,.031,.034,.022])
    arm(p,-1,(.642,1.071,.069),(.438,1.117,.106),(.264,1.409 if s<0 else 1.222,.09))
    arm(p,1,(.993,1.088,.072),(1.291,.991,.176),(1.547,.704 if s<0 else .914,.143))
    line(p,[(.82,1.129,.067),(.786,1.258,.041),(.763,1.332,.042)],.091)
    face(p,3 if s>0 else 5,(.776,1.259,.041),1.481,yaw=-.737,pitch=-.198 if s>0 else .076)
    mass(p,(.903,1.448,-.039),(.092,.092,.147))
    for j in range(5):
        d=j*.023
        line(p,[(.705,1.433,.118),(.766,1.491,.115),(.838,1.448,.121),
            (.921,1.392,.127),(.94,1.28,.116),(.989+d,1.142,.068),
            (1.041+d,1.026,.108)],.023)
    for j in range(11):
        d=j*.041
        line(p,[(.776,.661-d,.081),(1.176,.437-d*.656,.221),
            (1.475,.521-d*.724,.213),(1.729,.374-d*.717,.214),
            (1.912,.188-d*.213,.13),(2.268,.079,.063)],
            [.052,.096,.073,.065,.064,.043])
    # Throne step, suspended swags and foliage continuing into the corners.
    for j in range(5):
        d=j*.023
        line(p,[(1.266,.947,.074),(1.471,.984-d,.114),
            (1.72,.767-d,.14),(1.907,.585-d,.108),(2.277,.46-d,.106),
            (2.47,.581,.14)],.031)
    for i in range(14):
        t=i/13
        x=2.276+2.663*t
        y=.189+.149*sin(3*pi*t)
        k=1-t*.58
        dy=.403 if i%2 else .098
        line(p,[(x,y,.031),(x+.174,y+.121*k,.091),
            (x+.251,y+dy*k,.046),(x+.164,y+dy*k+.068,.024)],
            [.028,.091*k,.046*k,.006])
        mass(p,(x,y+.067,.112),(.072*k,.093*k,.078*k))
    for j in range(3):
        q=j*.051
        line(p,[(2.119+t*.141,.098+.069*sin(t*.614)+q,.089+q*.5) for t in range(22)],
            [.026+j*.002]*22)
    # A theatrical mask among the draperies on either side.
    face(p,7 if s>0 else 4,(2.196,.489,.129),1.895,yaw=-.541,pitch=.113,beard=s<0)
    for i in range(start,len(p.pos)):
        x,z,y=p.pos[i]
        p.pos[i]=(s*x,z,y)
    if s<0:
        p.faces[first:]=[face[::-1]for face in p.faces[first:]]


def lyre(p):
    for s in sides:
        line(p,[(0,.926,.129),(.206*s,.973,.128),(.334*s,1.128,.087),
             (.322*s,1.356,.116),(.269*s,1.524,.13),(.36*s,1.594,.149)],
             [.088,.082,.062,.047,.034,.051])
        for z in [1.052,1.443]:
            line(p,[(0,z,.157),(.327*s,z,.157)],.031)
        line(p,[(0,1.746,.11),(.254*s,1.682,.047),(.389*s,1.738,.027)],.033)
    for j in range(-4,5):line(p,[(.052*j,1.056,.132),(.061*j,1.446,.118)],.011)
    for i in range(12):
        t=(i+1)*pi/13
        line(p,[(.155*cos(t),1.624+.129*sin(t),.042),(.412*cos(t),1.624+.401*sin(t),.037)],[.032,.006])
    for h,r in [(.036,.533),(.099,.517),(.187,.438),(.721,.417),(.847,.523),(.957,.437)]:
        line(p,[(-r,h,.085),(r,h,.085)],.053)
    drape(p,[(0,.011,0,.463,.139),(0,.874,0,.439,.132)],depth=.004)


if __name__=='__main__':
    empty()
    p=Pattern(1774)
    for s in sides:muse(p,s)
    lyre(p)
    # Model in the round then cut the depth to meet a pale stone field.
    p.pos=[(x,z*.645-.059,y*1.092)for x,z,y in p.pos]
    cast(p,'Teater',19000)
    dest=sys.argv[-1]
    export(dest)
    out=here.parents[2]/'assets'/'kongens'/'tympanum.glb'
    subprocess.run(['gltfpack','-i',dest,'-o',str(out),'-kn','-kv','-cc'],check=True)
