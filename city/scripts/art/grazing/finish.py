"""Cloven hooves, horns, ears, eyes and muzzle. Bake visibility and the
three mesh levels with Blender. UV set 1 carries surface and rig IDs.
"""
import os
import sys
from pathlib import Path
from math import cos,sin,pi,tau,sqrt
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import bpy
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from sewing import Pattern, sides, curve, empty, reduce, export, mix

BODY, EAR, TAIL, HOOF, HEAD, EYE, LID, JAW, BAG, NOSE = range(10)
HAIR, SKIN, KERATIN, CORNEA, NOSE_PAD, SWITCH, HORN, PALE = range(8)


def hooves(p,cow):
    # The interdigital split widens slightly as it approaches the toes.
    for x,z in [(.261,.097),(-.339,.108)]:
        for s in sides:
            for d in sides:
                u=1.114 if cow else 1
                rows=[]
                for y,a,r,w in [(.0003,.007,.037,.011),(.005,.007,.04,.013),
                                 (.011,.007,.039,.013),(.032,.002,.033,.012),
                                 (.04,-.003,.026,.011),(.046,-.007,.019,.009)]:
                    row=[]
                    for j in range(14):
                        t=tau*j/14
                        depth=w*cos(t)*(.972-.09*sin(t))
                        row.append((x+(a+r*sin(t))*u,y,z*s+(depth+d*(.0127+.0026*sin(t)))*u))
                    rows.append(row)
                p.seam(rows,'41362b',HOOF,KERATIN,cap=True)
                p.tube(rows[-2]+[rows[-2][0]],.0018,'64584b',HOOF,KERATIN,5)
                p.bead((x-.043,.072,z*s+d*.012),(.011,.013,.008),'4d4034',HOOF,KERATIN,7,5)


def fly_switch(p,cow,lamb):
    if cow:
        p.tube([(-.416,.676,0),(-.478,.645,0),(-.502,.589,0),(-.522,.476,.008),
                (-.521,.317,.011),(-.537,.224,.017),(-.547,.184,.023)],
               [.028,.019,.014,.011,.008,.007,.004],'f2ede1',TAIL,HAIR,12,4)
        p.tube([(-.535,.236,.014),(-.541,.214,.018),(-.553,.17,.026),(-.574,.139,.032),(-.591,.111,.048)],
               [.006,.014,.019,.014,.001],'503829',TAIL,SWITCH,11,3)
        for i in range(14):
            a=tau*i/14
            x,z=.015*cos(a),.015*sin(a)
            p.tube([(-.533,.23,.016),(-.543+x*.6,.2,.02+z*.6),(-.552+x,.163,.028+z),
                    (-.574+x,.137,.032+z),(-.594+x*1.443,.101+.012*cos(a),.049+z)],
                   [.001,.004,.006,.003,.0001],'614a33',TAIL,SWITCH,5,3)
        for s in sides:
            for x,h in [(-.253,.203),(-.179,.205)]:
                p.tube([(x,.22,.043*s),(x,.192,.044*s),(x+.002,.17,s*.046),(x+.003,.157,s*.046)],
                       [.017,.013,.01,.004],'be8369',BAG,SKIN,10,3)
    else:
        p.tube([(-.402,.665,0),(-.464,.633,0),(-.496,.597,0),(-.51,.539,.003),
                (-.512,.488 if lamb else .463,.006),(-.504,.477 if lamb else .428,.008)],
               [.031,.045,.042,.034,.021,.005],'eee8de',TAIL,HAIR,12,3)


def ears(p,cow,lamb):
    for s in sides:
        rows,lining=[],[]
        for z,y,width,thick in curve([(.047,0,.019,.013),(.076,.003,.019,.014),
                (.103,.014,.031,.013),(.133,.022,.042,.009),(.164,.019,.037,.008),
                (.19,.014,.025,.006),(.207,.006,.011,.005),(.212,.002,.002,.002)],3):
            row=[]
            for j in range(24):
                t=tau*j/24
                # A canoe-shaped ear with a hollow inner face, a rolled upper
                # margin, and an edge that turns forwards near the point.
                x=.604-(z-.064)*(.382 if cow else .213)
                x+=thick*cos(t)+.019*sin(t)**2-width*.29*sin(t)
                h=(.643 if cow else .671)+y+width*sin(t)+(.48 if lamb else -.155 if cow else 0)*(z-.071)
                row.append(Vector((x,h,s*z)))
            rows.append(row)
            lining.append([row[k%24]+Vector((.00062,0,0)) for k in range(-4,5)])
        p.seam(rows,'e1cfc3',EAR,HAIR,cap=True,reverse=s<0)
        p.seam(lining[5:-2],'996856' if cow else 'b69380',EAR,SKIN,closed=False,reverse=s<0)
        p.tube([row[5]for row in rows[3:-1]],.0026,'b5a28d',EAR,PALE,6)
        for i in range(21):
            a=lining[5+i%13][i%3]
            p.tube([a,a+Vector((.004,.003,.004*s)),a+Vector((.004,.01,.007*s))],
                   [.00086,.00061,.00009],'ccc1a7',EAR,PALE,4)
        if cow:
            profile=[(.594,.694,.061,.027),(.592,.723,.089,.025),(.587,.74,.121,.021),
                     (.604,.751,.156,.014),(.627,.769,.178,.009),(.654,.794,.184,.004),
                     (.67,.816,.179,.00031)]
            rings=[]
            for j,row in enumerate(curve(profile,5)):
                x,y,z,r=row
                p0=Vector((x,y,z*s))
                if j==0:
                    last=p0
                    continue
                tangent=(p0-last).normalized()
                u=tangent.cross(Vector((1,0,0))).normalized()
                v=tangent.cross(u)
                rings.append([p0+(u*cos(tau*i/16)+v*sin(tau*i/16))*r*(1+.016*cos(j*3.1)) for i in range(16)])
                last=p0
            start=len(p.pos)
            p.seam(rings,'edddbd',HEAD,HORN,cap=True)
            for i in range(start,len(p.pos)):
                fade=min(1.,max(0.,((i-start)//16-10)/15.))**1.46
                p.rgba[i]=mix('d8bc8e','48382c',fade)+(1.,)


def face(p,body,cow,lamb):
    k=1.132 if cow else .901 if lamb else 1.
    def point(u,v,w):
        return Vector((.605+u*k*cos(-.697)-v*sin(-.697),.634+u*k*sin(-.697)+v*cos(-.697),w))
    def skin(s,u,v):
        q=point(u,v,.203*s)
        return body.ray_cast(q,(0,0,-s))[0]+Vector((0,0,.00063*s))
    for s in sides:
        eye=point(.089,.035,s*.067)
        out=Vector((.337,-.025,s*.941))
        across=Vector((.941,.0,-.337*s))
        up=Vector((0,1,0))
        def lens(x,y,r=0):
            return eye+across*x+up*y+out*(sqrt(max(.0,.0159**2-x*x-y*y))+r)
        p.bead(eye,.01577,'281d18',EYE,CORNEA,16,12)
        for a,b,r,c in [(.0121,.0113,.00014,'956533'),(.0096,.0089,.00028,'74532e'),
                        (.0098,.0033,.00045,'100e0b')]:
            p.seam([[lens(a*t*cos(tau*j/22),b*t*sin(tau*j/22),r) for j in range(22)]
                    for t in [.007,.3,.616,.884,1]],c,EYE,CORNEA,reverse=s>0)
        p.bead(lens(.0052,.0042,.00052),.00127,'e1dcc8',EYE,CORNEA,8,4)
        for upper in sides:
            part=LID if upper>0 else HEAD
            arc=[lens(.0142*cos(i*pi/20),.008*sin(i*pi/20)*upper-.00055*cos(i*pi/20),.00057)for i in range(21)]
            p.tube(arc,.00195,'382520',part,SKIN,7)
            rows=[arc]
            for i in range(1,8):
                t=i/7
                rows.append([q+up*(.012*t*upper)+out*(.001*sin(pi*t)-.014*t)for q in arc])
            p.seam(rows,'654d3f',part,SKIN,closed=False,reverse=s*upper>0)
            if upper>0:
                for i in range(1,18):
                    a=arc[i]
                    p.tube([a,a+out*.005+up*.002,a+out*.009+up*.004-across*.002],
                           [.00067,.00049,.00007],'46322b',part,SKIN,4)
        lip=[skin(s,u,v) for u,v in [(.137,-.017),(.142,-.024),(.164,-.031),
              (.183,-.028),(.197,-.027),(.216,-.031),(.225,-.031)]]
        lip+=[point(.232,-.029,.016*s),point(.234,-.028,0)]
        p.tube(lip,[.00043,.0014,.002,.0016,.0017,.00173,.00181,.00172,.0016],'2f201e',JAW,SKIN,6,3)
        p.tube([q+Vector((-.003,-.002,0))for q in lip[2:]],.0026,'735543',JAW,SKIN,6,3)
    # The wet pad curves into the upper lip. A sheep has a distinctly
    # divided philtrum and a cow a broader, fleshier hairless muzzle.
    span=1.371 if cow else 1.
    profile=[(.204,-.001,.018,.021),(.218,.006,.031,.037),(.231,.008,.032,.039),
             (.239,.009,.024,.03),(.245,.007,.015,.017),(.247,.004,.005,.006)]
    rings=[]
    for u,v,a,b in curve(profile,3):
        rings.append([point(u-(0 if cow else .004*cos(tau*i/26)**6),v+a*cos(tau*i/26),
                           span*b*sin(tau*i/26))for i in range(26)])
    p.seam(rings,'493228' if cow else '40332f',NOSE,NOSE_PAD,cap=True)
    for s in sides:
        nostril=[point(u,v,s*z*span) for u,v,z in [(.244,.006,.017),(.243,.014,.019),
                 (.239,.019,.027),(.233,.019,.035),(.224,.012,.038)]]
        p.tube(nostril,[.002,.005,.006,.005,.002],'1b1314',NOSE,NOSE_PAD,7,3)
        p.tube([a+Vector((.003,.002,0)) for a in nostril],.002,'876955',NOSE,NOSE_PAD,6,3)
    if not cow:
        p.tube([point(.244,.013,0),point(.246,.004,0),point(.242,-.011,0),point(.235,-.029,0)],
               .00136,'241917',NOSE,SKIN,6,3)


def build(species,folder):
    p=Pattern(77651)
    mesh=np.load(folder/(species+'.npz'))
    v,f=mesh['v'],mesh['f']
    cow,lamb=species=='cow',species=='lamb'
    p.mesh(v,f,'ffffff',BODY,HAIR,shades=mesh['tone'])
    skin=BVHTree.FromPolygons(v.tolist(),f.tolist(),all_triangles=True)
    hooves(p,cow)
    fly_switch(p,cow,lamb)
    ears(p,cow,lamb)
    face(p,skin,cow,lamb)
    sculpt=p.object(species+'_sculpt',int(os.getenv('RAYS','20')))
    small=[i for i,(tag,_)in enumerate(p.roles) if int(tag*32) in (EYE,LID,JAW)]
    for name,count,omit in [(species+'_far',1192,small),(species+'_mid',6752,[]),
                            (species,33782 if lamb else 41651,[])]:
        reduce(sculpt,count,name,omit)
    bpy.data.objects.remove(sculpt,do_unlink=True)


if __name__=='__main__':
    empty()
    folder=Path(sys.argv[-1])
    for species in ['ewe','cow','lamb']:
        build(species,folder)
    export(folder/'flock.glb')
