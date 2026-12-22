"""Ornament at Børsen. The tails follow Amberg's elevation of the
1776 spire, with the older flags and the same three crowns. The lead
skin, anatomy, tooling and profile of the finial are interpretive."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *
from classic import STONE,spiral
lead='7d8388'
light='969ba0'
patina='63686c'
gilt='e7bb67'
black='3e4246'
sandstone='cfb791'
ivory='ebd5ae'


def wyvern(p):
    def leadwork(trace,w,c=lead,n=10,s=3):
        p.tube(trace,w,c,0,IRON,n,s)

    # Each tail is a swept tube. At the point where they meet, the
    # haunch rolls outward and the dragon stretches down over the eave.
    path=[]
    radii=[]
    for i in range(153):
        u=i/152.
        t=14.648*(.764*u+.236*u*u)
        r=.901*(1-u)**1.117+.081
        path.append((r*sin(t),4.115+15.912*u,r*cos(t)))
        radii.append(r*.751)
    # A continuous sweep avoids a crease between the torso and tail.
    spine=[(0,.44,4.212,.271),(0,.479,3.939,.261),(0,.634,3.409,.388),
           (0,1.067,2.923,.533),(.006,1.884,2.361,.547),(0,2.431,1.788,.544),
           (-.13,2.804,1.518,.685),(-.21,3.54,1.11,.77),(-.158,3.786,1.033,.764)]
    sections=curve(spine+[(*path[0],radii[0]),(*path[1],radii[1])],5)[:-5]
    leadwork([row.xyz for row in sections]+path[1:],[v.w for v in sections]+radii[1:],'868b91',16,1)
    for side in sides:
        # Projecting hind legs, joints, feet and individual toes.
        leadwork([(.337*side,2.854,1.337),(.616*side,2.914,1.662),(.681*side,2.565,1.904),
                  (.498*side,2.313,2.215),(.504*side,2.287,2.346)],
                 [.336,.361,.265,.169,.154],light,11)
        for i in range(4):
            x=side*(.4+i*.084)
            leadwork([(side*.482,2.362,2.239),(x,2.276,2.45),(x*1.013,2.136,2.497),
                      (x*.977,2.108,2.469)],[.085,.057,.032,.006],lead,7,2)
    for side in sides:
        leadwork([(.257*side,1.287,2.858),(.546*side,1.036,3.183),(.621*side,.662,3.182),
                  (1.091*side,.426,3.582),(1.322*side,.253,3.512)],
                 [.287,.267,.159,.112,.129],light,10,4)
        for i in range(4):
            x=side*(1.331+i*.086)
            z=3.492-.092*i
            leadwork([(side*1.248,.323,3.531),(x,.249,z),(x+.072*side,.131,z+.127),
                      (x+.034*side,.035,z+.158)],[.095,.071,.053,.015],lead,8)
    # Spine ridge and chevrons beaten into the belly plates.
    for i in range(9,27):
        x,y,z,r=sections[i]
        a=(sections[i+1].xyz-sections[i-1].xyz).normalized()
        v=Vector((0,-a.z,a.y))
        rib=[]
        for j in range(11):
            angle=(j-5)*.216
            ridge=r+.007-.19*step(.74,1.08,abs(angle))
            point=Vector((x,y,z))+ridge*(v*cos(angle)+Vector((sin(angle),0,0)))
            rib.append(point+.029*a*(1-abs(angle)))
        leadwork(rib,.032,light,7,1)
    p.bead((0,.477,4.178),(.396,.332,.491),light,0,IRON,17,10)
    p.bead((0,.383,4.584),(.318,.182,.407),lead,0,IRON,14,9)
    p.bead((0,.19,4.57),(.264,.093,.423),patina,0,IRON,14,9)
    for side in sides:
        x=.273*side
        leadwork([(x,.551,4.25),(.326*side,.793,4.081),(.442*side,.98,3.942)],
             [.094,.082,.007],lead,9)
        p.bead((side*.291,.55,4.361),(.133,.114,.151),patina,0,IRON,10)
        p.bead((side*.339,.548,4.402),(.072,.083,.086),light,0,IRON,10)
        p.bead((side*.38,.563,4.423),(.028,.037,.042),black,0,IRON,9)
        leadwork([(side*.323,.546,4.191),(side*.374,.668,4.267),(side*.366,.677,4.358),
                 (side*.238,.592,4.578)],[.031,.076,.064,.021],light,8)
        p.bead((.17*side,.50,4.787),(.072,.036,.091),black,0,IRON)
        for i in range(6):
            z=4.334+.092*i
            leadwork([(side*(.312-.009*i),.318,z),(.277*side,.189,z+.022)],[.034,.006],ivory,6,1)


def dragons(p):
    for i in range(4):
        k=len(p.pos)
        wyvern(p)
        swivel(p,k,(0,0,0),yaw=i*pi*.5)
    lathe(p,[(.03,4.0),(.173,4.023),(.266,3.72),(.391,3.13),(.724,2.51),
             (1.112,2.062),(1.44,1.923),(2.163,1.401),(3.261,1.071)],patina,IRON,8)
    for i in range(16):
        t=i*tau/16
        seq=[(.179,3.976),(.4,3.119),(.71,2.56),(1.137,2.06),(1.529,1.884),(2.346,1.351)]
        if i%2!=0:seq=[(y,r*.92388)for y,r in seq]
        p.tube([(r*sin(t),y,r*cos(t))for y,r in seq],.053,light,0,IRON,7,4)
    lathe(p,[(3,.383),(19.883,.127),(22.071,.121),(26.712,.071)],patina,IRON,10)
    for i,(y,r) in enumerate([(21.035,.312),(22.988,.256),(24.53,.22)]):
        p.bead((0,y,0),r,gilt,0,BRASS,16,10)
        r*=1.216
        h=y+.91
        lathe(p,[(h-.039,r*.87),(h,r*.84),(h+.068,r*.84),(h+.108,r*1.02)],gilt,BRASS,18)
        for j in range(9):
            c=j*tau/9
            p.tube([(a*r*sin(c),h+v*r,a*r*cos(c))for a,v in [
                (.86,.013),(1.14,.522),(1.171,.694),(1.312,.794)]],
                [r*.191,r*.157,r*.041,r*.109],gilt,0,BRASS,7)
            p.bead((1.277*r*sin(c),h+.798*r,1.277*r*cos(c)),r*.127,gilt,0,BRASS)
    # Gilt vane and the openwork ball at the tip.
    p.bead((0,26.843,0),.116,gilt,0,BRASS)
    p.tube([(0,26.751,0),(0,27.337,0)],[.058,.026],gilt,0,BRASS)
    p.tube([(-.146,27.159,0),(.146,27.159,0)],.034,gilt,0,BRASS)
    p.mesh([(-.032,25.972,0),(-1.456,25.878,-.086),(-.919,26.148,0),(-1.456,26.448,.121),
            (-.042,26.404,.008)],[[0,1,2,4],[2,3,4]],gilt,0,BRASS)
    for h in [25.985,26.411]:
        p.tube([(0,h,0),(-1.447,h,-.078 if h<26 else .118)],.024,gilt,0,BRASS)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('dragons',22660,3200,False,False)(dragons)
    from figures import herm,statue
    model('mercury',8174,646,False,False)(lambda p:statue(p,False))
    model('neptune',8492,676,False,False)(lambda p:statue(p,True))
    model('draped',4131,173,False,False,proxy=True)(lambda p,low=False:herm(p,1,low))
    model('laurel',4227,176,False,False,proxy=True)(lambda p,low=False:herm(p,6,low))
    save(sys.argv[-1])
