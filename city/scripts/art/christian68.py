"""Fittings on Christian VIII's upper deck, in metres. +X aft except on
the truck guns, where +X points outboard. Y is height above the mounting.
"""
import sys
from math import cos,sin,tau
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from market import (Pattern,BRASS,IRON,GLASS,BOARD,SPOKE,OAK,WICKER,empty,
                    export,plank,lathe,hoop,sides)

oak='87512c'
pine='af8251'
walnut='562e1a'
red='92432c'
iron='49433b'
brass='cc9646'
hemp='bd9860'
paint=31


def rat(p):
    """Paired wheels, steering rope and a wooden binnacle."""
    h=1.003
    for s in sides:
        x=.211+s*.412
        plank(p,(x,.051,0),(.287,.102,1.228),oak,BOARD,.012)
        plank(p,(x,.547,0),(.162,1.045,.279),walnut,BOARD,.014)
        for d in sides:
            plank(p,(x,.329,.261*d),(.141,.651,.133),oak,BOARD,.009,pitch=-.49*d)
        plank(p,(x,h,0),(.213,.225,.309),brass,BRASS,.021)
    def shaft(a,b,r,c,kind):
        p.tube([(a,h,0),(b,h,0)],r,c,0,kind,14)
    shaft(-.483,.905,.075,iron,IRON)
    shaft(-.109,.535,.146,oak,OAK)
    winding=[(.042+i*.0037,h+.162*cos(i*tau/15),.162*sin(i*tau/15)) for i in range(91)]
    p.tube([(.042,.035,-.164),(.042,h,-.164)]+winding+[(.375,h,.164),(.375,.035,.164)],
           .028,hemp,0,WICKER,5,cap=False)
    for s in sides:
        x=.211+s*.584
        shaft(x-.074,x+.074,.163,oak,SPOKE)
        shaft(x+s*.061,x+s*.098,.136,brass,BRASS)
        shaft(x+s*.092,x+s*.122,.069,iron,IRON)
        def spoke(a,r,q=0):return (x+q,h+r*cos(a),r*sin(a))
        for r,q,c,k,w in [(.619,0,oak,BOARD,.065),(.62,.052*s,brass,BRASS,.014)]:
            p.tube([spoke(i*tau/32,r,q) for i in range(33)],w,c,0,k,7,cap=False)
        for i in range(10):
            a=tau*i/10
            p.tube([spoke(a,r) for r in [.132,.217,.248,.347,.553,.665,.698,.761,.806,.818]],
                   [.043,.046,.032,.024,.028,.034,.022,.034,.031,.013],pine if i==0 else oak,0,SPOKE,6)
            p.tube([spoke(a,.599,.046*s),spoke(a,.599,.069*s)],.021,brass,0,BRASS,5,cap=False)
    # Forward face of the solid aft plinth. Two glazed lights, a small
    # metal vent and the raised edges of the cabinet doors.
    x=-1.047
    plank(p,(x,.556,0),(.55,1.112,1.279),walnut,BOARD,.017)
    for y in [.108,.819,1.121]:
        plank(p,(x,y,0),(.598,.071,1.33),oak,SPOKE,.009)
    for s in sides:
        z=.328*s
        plank(p,(x+.283,.469,z),(.032,.546,.542),oak,BOARD,.009)
        plank(p,(x+.294,.974,z),(.029,.207,.474),'476260',GLASS,0)
        for t in sides:
            plank(p,(x+.309,.973,z+t*.253),(.043,.283,.048),brass,BRASS,0)
        plank(p,(x+.321,.639,s*.138),(.052,.098,.058),brass,BRASS,0)
    lathe(p,[(1.136,.129),(1.2,.094),(1.284,.094),(1.293,.149),(1.343,.049)],brass,BRASS,12,x)


def spil(p):
    """Capstan with unshipped bars, broad whelps and pawls at the heel."""
    lathe(p,[(.005,.732),(.078,.749),(.127,.674),(.142,.668)],iron,IRON,24)
    lathe(p,[(.093,.509),(.189,.508),(.234,.342),(1.003,.302),(1.049,.541),
             (1.372,.541),(1.426,.478),(1.439,.218)],'75432b',SPOKE,24)
    for i in range(10):
        a=i*tau/10
        def wedge(r,y,w):return (r*sin(a)+w*cos(a),y,r*cos(a)-w*sin(a))
        rows=[]
        for y,r in [(.167,.539),(.282,.492),(.782,.413),(.968,.457),(1.059,.519)]:
            rows.append([wedge(u,y,d) for u,d in [(.27,-.071),(r,-.071),(r,.071),(.27,.071)]])
        p.seam(rows,pine if i%3==0 else oak,0,SPOKE,cap=True)
        plank(p,wedge(.535,1.201,0),(.14,.156,.033),'261f19',IRON,0,yaw=a)
        if i%2==0:
            plank(p,wedge(.636,.183,0),(.115,.082,.326),iron,IRON,.004,yaw=a,pitch=.21)
    for y in [.2,1.088,1.338]:
        lathe(p,[(y-.034,.55),(y+.034,.55)],iron,IRON,24)
    hoop(p,0,1.389,0,.496,.496,.024,brass,BRASS,24,5)
    lathe(p,[(1.421,.176),(1.456,.16),(1.48,.033)],iron,IRON,10)
    coils=[(.514*cos(i*.314),.39+i*.00321,.514*sin(i*.314)) for i in range(75)]
    p.tube([(-1.247,.037,-.22),(.375,.041,-.44),(.534,.163,-.156)]+coils,
           .036,hemp,0,WICKER,5)


def kanon(p):
    """Upper-deck carriage, turned iron, trucks and a slack breeching."""
    for x in [-.512,.566]:
        plank(p,(x,.205,0),(.136,.129,1.08),walnut,BOARD,0)
        for s in sides:
            p.tube([(x,.21,s*.375),(x,.21,s*.554)],.21,'78472b',0,OAK,9)
            p.tube([(x,.21,s*.545),(x,.21,s*.592)],.098,iron,0,IRON,7)
    plank(p,(0,.32,0),(1.392,.119,.692),walnut,BOARD,0)
    for s in sides:
        z=.329*s
        for x,y,w,h in [(.012,.491,1.498,.266),(.094,.66,1.247,.165),(.188,.777,.744,.141)]:
            plank(p,(x,y,z),(w,h,.142),red,paint,0)
        plank(p,(.181,.849,z),(.286,.082,.172),iron,IRON,0)
        for x in [-.539,.58]:
            p.tube([(x,.496,z),(x,.496,s*.438)],.049,iron,0,IRON,6)
        p.tube([(.17,.843,.131*s),(.17,.843,s*.442)],.089,iron,0,IRON,7)
    # The trunnion and tapered breech sit between the two stepped cheeks.
    def centre(x):return (x,.884+.042*x,0)
    profile=[(-1.078,.047),(-1.012,.11),(-.923,.084),(-.876,.163),(-.793,.251),
             (-.721,.257),(-.551,.231),(-.16,.223),(-.124,.239),(-.066,.239),
             (-.046,.215),(.299,.197),(.334,.208),(.381,.191),(1.184,.157),
             (1.276,.187),(1.353,.197),(1.416,.171),(1.416,.105),(1.236,.105)]
    p.seam([[(x,centre(x)[1]+r*cos(i*tau/13),r*sin(i*tau/13)) for i in range(13)]
            for x,r in profile],'393739',0,IRON,cap=True)
    p.tube([centre(1.233),centre(1.251)],.104,'130f0f',0,IRON,10)
    for s in sides:
        p.tube([(.781,.44,.697*s),(.418,.261,.741*s),(-.138,.214,.735*s),(-.561,.32,.619*s),
                (-.833,.539,.381*s),(-.931,.72,.225*s),(-.933,.878,.104*s),(-.938,.933,0)],
               .039,'967247',0,WICKER,5)
        plank(p,(.771,.446,.706*s),(.094,.171,.098),iron,IRON,0)


def jomfru(p):
    """Pair of channel deadeyes and the lighter lanyard between them."""
    for y in [0,.761]:
        p.tube([(0,y,-.101),(0,y,0),(0,y,.102)],[.142,.177,.142],'573922',0,OAK,9)
        for x,h in [(-.066,-.03),(.066,-.03),(0,.065)]:
            p.tube([(x,y+h,-.106),(x,y+h,.106)],.035,'201914',0,IRON,5)
    for i in [-1,0,1]:
        x=i*.067
        p.tube([(x,.03,-.104),(x,.218,-.044),(x,.571,-.044),(x,.766,-.104)],
               .019,hemp,0,WICKER,4,cap=False)
        p.tube([(x,.03,.104),(x,.766,.104)],.017,hemp,0,WICKER,4,cap=False)


if __name__=='__main__':
    empty()
    for i,make in enumerate([rat,spil,kanon,jomfru]):
        p=Pattern(120+i)
        make(p)
        obj=p.object(make.__name__,8)
        obj.data.calc_loop_triangles()
        print(obj.name,len(obj.data.loop_triangles),'triangles')
    export(sys.argv[-1])
