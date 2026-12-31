"""Loose working canvas for the 11.3 m jagt in cargo.py. Bow +X, water Y=0."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from boats import *
from cargo import bowsprit, bundle, shrouds
from brig import canvas_panel
from rigging import block


def spar(y,z=0):
    return Vector((1.802-.0157*y,y,z))


def rig(p,low,main):
    # Keep the outline continuous between the distance meshes, including
    # the clews and the diagonal lifts. Drop the hoops and purchases first.
    def line(a,b,r=.019,c=tar,sag=.051):
        cable(p,[a,b],r,c,0 if low else sag,n=3 if low else 5)

    top=10.82 if main else 11.53
    mast=[spar(y) for y in (.774,6.51,8.756,top)]
    p.tube(mast,[.161,.107,.099,.042],ash,0,DECK,6 if low else 12)
    p.tube([spar(8.42),spar(8.81)],.119,black,0,RAIL,8)
    p.tube([spar(top-.095),spar(top)],.097,tar,0,RAIL,7)
    tip=Vector((8.893,2.045,.032))
    peak=spar(top-.39)
    line(tip,peak,.024,sag=0)
    line((5.56,1.51,0),spar(8.63),.028,sag=0)
    if low:
        p.tube([(3.152,1.337,0),(5.539,1.51,0),tip],[.101,.112,.049],drift,0,DECK,6)
        line((5.357,.514,0),tip)
        for s in sides:
            for x in [.87,1.37,1.998]:
                line((x,1.11,1.68*s),spar(8.53,s*.099),.027)
    else:
        bowsprit(p)
        shrouds(p,spar(8.53).x,8.53,1.802)
        for y in (1.14,1.62,1.85,8.54,8.74):
            hoop(p,*spar(y),.16-y*.004,.16-y*.004,.021,tar,CORD,12)
        for s in sides:
            line(spar(8.831,.108*s),(-1.851,1.04,s*1.639),.021)
            line(spar(top-.19),(.783,1.148,1.727*s),.013)

    # Sheet led aft from the loose clew. The luff remains on the stay.
    tack=tip.lerp(peak,.033)
    head=tip.lerp(peak,.473 if main else .882)
    clew=Vector((5.12,1.93,.493) if main else (3.027,2.052,.719))
    def jib(u,v):
        q=tack.lerp(clew,u).lerp(head,.997*v)
        fold=sin(pi*v)*u
        q.x+=fold*(.52+.104*sin(16*v-2*u))
        q.y-=(1-v)*sin(pi*u)*(.186+.089*cos(14*u))
        q.z+=.51*(1-v)*sin(pi*u)+fold*(.223+.083*sin(28*v-3*u))
        return q
    canvas_panel(p,low,jib,7 if main else 10,'d8ba91' if main else 'f2dfbd')
    for s in sides:
        line(clew,(1.323,1.148,s*1.721),.016,hemp,.182)
    if not low:
        for i in range(10):
            q=jib(0,i/9)
            p.tube([q+Vector((.041*s,.036*s,0)) for s in sides],.037,hemp,0,CORD,6)

    # One gaff is lowered. On the other the brails gather the leech,
    # leaving a belly in the canvas between the two bands of rope.
    heel=spar(2.038)
    boom=Vector((-5.948,2.369,.478 if main else .055))
    throat=spar(5.984 if main else 2.339)
    gaff=Vector((-4.363,8.187,.258) if main else (-4.279,2.779,.054))
    for a,b in [(heel,boom),(throat,gaff)]:
        p.tube([a,b],[.113,.069],oak,0,DECK,6 if low else 10)
        line(b,spar(9.136))
    for s in sides:
        line(boom,(-5.178,1.443,s*.752),.022,hemp)
    lift=throat.lerp(gaff,.563)
    line(lift,spar(8.946))
    line(spar(8.946),spar(1.954,.16),.017,hemp)
    if not low:
        for q in (lift,gaff,clew,boom):block(p,q,.072)
    if not main:
        if low:p.tube([spar(2.21),(-5.55,2.569,.051)],.187,canvas,0,SAIL,6)
        else:bundle(p,spar(2.21),(-5.55,2.569,.051),.181,12)
        return

    def cloth(u,v):
        # The foot and head lie along the inside faces of the spars.
        # Move only the loose centre, keeping both edges out of the wood.
        foot=heel.lerp(boom,.938*u)
        foot.y+=.101-.039*u
        head=throat.lerp(gaff,u)
        head.y-=.101-.039*u
        q=foot.lerp(head,v)
        gather=sin(pi*v)
        bag=sin(pi*u)
        q.x+=gather*(u*(1.304+.232*sin(11*v))+.081*bag*sin(29*v-8*u))
        q.y+=.129*u*gather*sin(19*v)
        q.z+=gather*(.648*bag+.146*u*sin(23*v-3*u)+.094*bag*sin(19*u+8*v))
        return q
    canvas_panel(p,low,cloth,12,'ddb586')
    for y in (.306,.654):
        cable(p,[cloth(i/16,y+.137*(1-i/16))+Vector((0,0,.063)) for i in range(17)],
              .021,'846248',n=3 if low else 5)
    if not low:
        for i in range(13):
            u=(i+.5)/13
            q=heel.lerp(boom,.938*u)
            r=.123-.041*u
            loop=[q+Vector((0,r*cos(j*tau/12),r*sin(j*tau/12))) for j in range(13)]
            p.tube(loop,.013,hemp,0,CORD,4,cap=False)
        for i in range(9):
            pt=cloth(0,i/8)
            hoop(p,*pt,.154,.151,.018,hemp,CORD,14,5)


if __name__=='__main__':
    empty()
    for name in ['klyver','storsejl']:
        model(name,12500,2300,False,False,proxy=True)(
            lambda p,low=False:rig(p,low,name=='storsejl'))
    save(sys.argv[-1])
