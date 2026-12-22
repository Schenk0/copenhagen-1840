"""Small-scale carving used on the neoclassical houses around the canal.
Corinthian capital finished against the wall, free-standing Ionic capital.
The flower, leaves and volutes are modelled, even in raking views."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *
STONE=23
limestone='e6d9bd'
sand='dac9ae'
ochre='ccba9c'
chalk='ebe0c7'


def leaf_tip(p,x,y,z,width,h,d,theta,colour):
    # Acanthus leaves with bent tips and a raised midrib.
    start=len(p.pos)
    rows=[]
    shade=[]
    for i in range(13):
        t=i/12
        profile=sin(pi*(t*.896+.081))**.61
        top=sin(pi*t)**.962
        tooth=1.-.219*(.5+.5*cos(t*16*pi))
        row=[]
        for j in range(11):
            a=j/5-1
            r=abs(a)
            vein=.015*exp(-r*r*39)
            b=.006*cos(r*4*pi)*sin(pi*t)
            edge=profile*tooth
            row.append((x+a*width*.528*edge,y+h*(t-.135*t**7)-.033*top*r,
                 z-d*t*t*t-t*.024-vein+b+.016*r*r))
            shade.append(.861+.097*top+.066*cos(r*4*pi))
        rows.append(row)
    p.seam(rows,colour,0,STONE,closed=False,shades=shade)
    p.tube([(r[5][0],r[5][1],r[5][2]-.004) for r in rows],.009,limestone,0,STONE,6)
    swivel(p,start,(x,y,z),yaw=theta)


def spiral(p,x,y,z,r,hand,width,depth):
    start=-pi/2
    trace=[]
    for i in range(37):
        t=i/36
        angle=start+pi*3.516*t
        radius=r*(.974-.883*t)
        trace.append((x+radius*sin(angle)*hand,y+radius*cos(angle),z))
    rows=[]
    for i,(u,v,w) in enumerate(trace):
        prev=Vector(trace[max(0,i-1)])
        d=Vector(trace[min(i+1,len(trace)-1)])-prev
        s=Vector((d.y,-d.x,0)).normalized()
        k=width*(1-.632*i/36)
        rows.append([Vector((u,v,w))+s*b*k+Vector((0,0,n*depth))
                     for b,n in [(.5,0),(.5,-.51),(.343,-.68),(.219,-.55),(-.176,-.56),(-.253,-.675),(-.493,-.536),(-.5,0)]])
    p.seam(rows,chalk,0,STONE,cap=True)
    u,v,w=trace[-1]
    p.tube([(u,v,z),(u,v,z-depth*.769)],[width*.291,width*.186],limestone,0,STONE,11)


def rosette(p,x,y,z,r):
    for i in range(9):
        a=tau*i/9
        pt=(x+.72*r*sin(a),y+.72*r*cos(a),z)
        start=len(p.pos)
        p.bead(pt,(r*.264,r*.491,r*.261),chalk,0,STONE,8,4)
        swivel(p,start,pt,roll=-a)
    p.bead((x,y,z-r*.115),r*.477,limestone,0,STONE,10,6)


def corinthian(p):
    for y,h,w,d,c in [(.021,.042,.641,.246,sand),(.054,.028,.668,.259,limestone),(.081,.022,.639,.244,sand),
            (.596,.04,.787,.366,sand),(.628,.029,.849,.418,chalk),(.655,.043,.875,.434,limestone)]:
        plank(p,(0,y,-.5*d),(w,h,d),c,STONE,.013)
    rows=[]
    for y,w,d in [(.087,.556,.172),(.216,.559,.183),(.316,.582,.201),(.449,.61,.233),
                    (.538,.708,.271),(.585,.771,.305)]:
        rows.append([(w*a,y,-d*b)for a,b in [(-.5,0),(-.5,.922),(-.475,1),(.475,1),(.5,.922),(.5,0)]])
    p.seam(rows,ochre,0,STONE,cap=True)
    for i in range(5):leaf_tip(p,(i-2)*.116,.081,-.195,.132,.284,.114,(2-i)*.143,limestone)
    for i in range(4):leaf_tip(p,(i-1.5)*.136,.186,-.228,.161,.329,.127,(1.5-i)*.211,sand)
    for s in sides:
        for i in range(2):leaf_tip(p,s*.252,.093,-.059-i*.071,.132,.313,.118,-s*1.277,limestone)
        leaf_tip(p,.261*s,.264,-.214,.132,.274,.14,-s*.627,chalk)
        spiral(p,s*.305,.494,-.285,.111,s,.074,.091)
        spiral(p,s*.115,.508,-.295,.073,-s,.051,.041)
        p.tube([(s*.145,.298,-.254),(s*.187,.394,-.299),(s*.192,.518,-.303)],
               [.022,.033,.031],limestone,0,STONE,7,3)
    rosette(p,0,.587,-.373,.062)


def ionic(p):
    lathe(p,[(0,.381),(.028,.39),(.036,.391),(.056,.373),(.078,.38),(.106,.38),
             (.196,.432),(.215,.447),(.243,.441),(.269,.413),(.345,.421)],
          limestone,STONE,36)
    for i in range(24):
        a=i*tau/24
        x=.385*sin(a)
        z=-.385*cos(a)
        p.bead((x,.198,z),(.047,.075,.046),sand,0,STONE,8,5)
    for d in sides:
        p.tube([(.491*d,.284,n)for n in [-.443,-.344,0,.344,.443]],[.193,.17,.138,.17,.193],
               ochre,0,STONE,21,3)
        for k in range(3):p.tube([(.492*d,.284,-.055+.043*k),(.492*d,.284,-.023+.043*k)],
                   .149,limestone,0,STONE,21)
    for d in sides:
        start=len(p.pos)
        for s in sides:
            spiral(p,.492*s,.285,-.439,.182,s,.117,.137)
            leaf_tip(p,.258*s,.117,-.332,.184,.236,.065,-s*.533,sand)
        for h,w,dz in [(.338,.732,.841),(.395,.949,.887),(.449,1.091,.926)]:
            plank(p,(0,h,-dz*.5),(w,.066,.079),limestone,STONE,.018)
        swivel(p,start,(0,0,0),yaw=0 if d>0 else pi)
    for y,h,w,c in [(.481,.049,1.087,sand),(.517,.034,1.121,chalk),(.551,.053,1.178,limestone)]:
        plank(p,(0,y,0),(w,h,w*.899),c,STONE,.016)


def urn(p):
    lathe(p,[(.085,.137),(.121,.148),(.146,.138),(.193,.093),(.221,.082),(.264,.108),
             (.293,.191),(.33,.209),(.357,.212),(.449,.202),(.573,.132),(.59,.125),(.614,.148),
             (.63,.144),(.664,.111),(.703,.062),(.714,.062),(.74,.026)],sand,STONE,24)
    plank(p,(0,.043,0),(.344,.089,.344),chalk,STONE,.017)
    p.bead((0,.776,.0),(.046,.047,.046),limestone,0,STONE,11,7)
    for s in sides:
        p.tube([(.169*s,.372,0),(.239*s,.429,0),(.266*s,.51,0),(.232*s,.54,0),(.165*s,.48,0)],
               [.038,.021,.031,.029,.023],limestone,0,STONE,9,3)
    for i in range(12):
        t=tau*i/12
        x=.176*sin(t);z=-.176*cos(t)
        start=len(p.pos)
        p.bead((x,.41,z),(.031,.091,.032),chalk,0,STONE,8,6)
        swivel(p,start,(x,.41,z),yaw=-t,pitch=.249)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('acanthus',4856,427,False,False)(corinthian)
    model('ionic',5238,524,False,False)(ionic)
    model('urn',2357,270,False,False)(urn)
    save(sys.argv[-1])
