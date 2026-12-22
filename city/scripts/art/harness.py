"""Bridle and breastcollar. The front and rear of each strap follow the
clothed animal rather than an ideal cylinder. The free traces and reins
between moving points are drawn by the game."""
from carriage import *

walnut='3b271f'
edge='8a6643'
dark='291d18'
oil='513627'
trim='845c38'
metal='625b50'
gilt='b58b51'
up=Vector((0,1,0))
forward=Vector((1,0,0))


def strap(p,path,way,width,part,hue=walnut,height=.009,mat=LEATHER,stitch=True,smooth=1):
    """Build the grain side, two proud rolled edges and a backing."""
    points=curve(path,smooth) if smooth>1 else list(map(Vector,path))
    rows=[];edges=[[],[]]
    for i,at in enumerate(points):
        tangent=(points[min(i+1,len(points)-1)]-points[max(0,i-1)]).normalized()
        a=way(i,at) if callable(way) else way
        out=tangent.cross(a).normalized()
        away=out.cross(tangent).normalized()
        u=out*width*.5
        v=away*height*.5
        rows.append([at+u*.823+v,at+u+v*.602,at+u-v*.717,at+u*.91-v,at-u*.866-v,
          at-u-v*.762,at-u+v*.508,at-u*.818+v])
        for ring,s in zip(edges,sides):ring.append(at+v+u*(s*.76))
    p.seam(rows,hue,part,mat,cap=True)
    if not stitch:return
    for ring in edges:
        p.tube(ring,min(.00119,width*.036),edge,part,HEMP,4,cap=False)


def loop(p,q,a,b,radius,tube,part,hue=gilt,kind=BRASS):
    p.tube([Vector(q)+radius*(cos(i*tau/20)*a+sin(i*tau/20)*b) for i in range(21)],tube,hue,part,kind,6,cap=False)


def clasp(p,q,along,out,size,part):
    v=along.normalized()
    w=along.cross(out).normalized()
    path=[q+v*(a*size)+w*(b*size) for a,b in
        [(-.56,-.52),(-.56,.52),(-.429,.68),(.44,.686),(.543,.54),(.543,-.54),(.421,-.688),(-.46,-.683),(-.56,-.52)]]
    p.tube(path,.0029,gilt,part,BRASS,6,cap=False)
    p.tube([q+w*size*.611,q-w*size*.611],.0023,gilt,part,BRASS,5)
    p.tube([q,q+v*(size*.42)+out*.003,q+v*(size*.722)-out*.002],.0021,trim,part,BRASS,5)


def bridle(p,skin):
    def band(t,v,width):
        center=head(t,v,0)
        line=[]
        for i in range(39):
            theta=tau*i/38
            outward=bridge*cos(theta)+side*sin(theta)
            q=skin.hit(center,outward)
            line.append(q+outward*.007)
        strap(p,line,lambda i,q:(q-center).normalized(),width,SKULL,height=.008)
        return line
    band(.382,.015,.034)
    # The crown strap is fitted round the bases of the two ears.
    straps=[head(t,v,z) for t,v,z in [
      (.04,-.034,-.13),(-.021,-.004,-.128),(-.076,.007,-.103),(-.093,.012,-.056),
      (-.105,.016,0),(-.093,.012,.056),(-.076,.007,.103),(-.021,-.004,.128),(.04,-.034,.13)]]
    strap(p,straps,lambda i,q:(q-head(.066,-.03,0)).normalized(),.032,SKULL,oil,smooth=4)
    line=[]
    for j in range(19):
        t=(j/18-.5)*pi*.873
        v=bridge*cos(t)+side*sin(t)
        anchor=head(.041,.019,0)
        line.append(skin.hit(anchor,v)+v*.008)
    start=head(.035,-.035,-.157)
    end=head(.035,-.035,.157)
    line=[start,skin.face(.041,.019,.019,-1),*line,skin.face(.041,.019,.019,1),end]
    strap(p,line,lambda i,q:(q-head(.041,.019,0)).normalized(),.027,SKULL,dark,smooth=2)
    for i in range(3,21,2):
        q=line[i]
        p.bead(q+(q-head(.041,.019,0)).normalized()*.0045,.0048,gilt,SKULL,BRASS,7,4)
    for s in sides:
        line=[]
        for j in range(36):
            k=j/35
            t=.035+.416*k
            h=-.035+.026*sin(pi*k)-.005*k
            q=skin.face(t,h,.009,s)
            q.z=s*max(q.z*s,lerp(.156,.096,step(.265,.406,k)))
            if k>.67:q.z=s*lerp(.103,.111,(k-.67)/.33)
            line.append(q)
        yoke=line[0]
        strap(p,line,side*s,.028,SKULL,oil)
        strap(p,[q+Vector((.004,0,.006*s)) for q in line[9:22]],side*s,.021,SKULL,dark,stitch=False)
        clasp(p,line[17]+side*s*.008,nose,side*s,.027,SKULL)
        loop(p,yoke,nose,bridge,.024,.0046,SKULL)
        p.bead(head(.035,-.035,.166*s),(.016,.017,.007),gilt,SKULL,BRASS,11)
        # Throatlatch, a looser strap under the jowl, attached at the poll.
        q=[yoke,head(.129,-.164,.162*s),head(.195,-.17,.142*s),head(.25,-.162,.109*s),
           head(.263,-.166,.061*s),head(.263,-.166,.0)]
        strap(p,q,lambda i,q:(q-head(.141,-.063,0)).normalized(),.022,SKULL,dark,smooth=4)
        bit=head(.463,-.049,.111*s)
        loop(p,bit,nose,bridge,.037,.0054,SKULL,metal,IRON)
        p.tube([head(.478,-.057,.06*s),bit],.008,metal,SKULL,IRON,9)
        strap(p,[line[-5]+side*.006*s,line[-2]+side*.006*s,bit+.025*bridge,bit-.009*bridge],
              side*s,.021,SKULL,oil,stitch=False,smooth=3)


def breast(p,skin):
    # The wooden shafts pass about .46 m on either side of the centre.
    # A saddle over the ribs takes the shaft weight, the collar takes pull.

    def ring(x,w,c,d,t,pad=0):
        line=[];offset=[]
        pivot=Vector((x,1.128,0))
        for i in range(63):
            ang=i*tau/62
            v=side*sin(ang)+up*cos(ang)
            point=skin.hit(pivot,v)+(d*.44+.002+pad)*v
            line.append(point)
            offset.append(v)
        strap(p,line,lambda i,q:offset[i],w,RIBS,c,d,t,stitch=w<.116)
        return line
    ring(.113,.149,'654c3a',.038,PAD)
    ring(.109,.092,dark,.018,LEATHER,.036)
    for s in sides:
        anchor=Vector((.115,1.414,.249*s))
        loop(p,anchor,side,up,.049,.0081,RIBS,metal,IRON)
        anchor2=Vector((.111,1.473,.169*s))
        p.tube([anchor2-side*.043*s,anchor2,anchor-up*.028],[.017,.026,.015],oil,RIBS,LEATHER,9,smooth=3)
        for h,x in [(1.046,.111),(1.239,.111)]:
            v=skin.at(x,h)
            clasp(p,Vector((x,h,(v+.062)*s)),up,side*s,.086,RIBS)
        strap(p,[(.106,1.242,s*.395),(.124,1.092,s*.425),(.103,.942,s*.476),
             (.098,.837,s*.524),(.083,.797,s*.463),(.086,.869,s*.419),(.066,1.072,s*.4)],side*s,.043,RIBS,oil,smooth=3)
        # Padded bearing over the chest, returning over the neck.
        chain=[(.266,1.271,.329),(.362,1.242,.336),(.506,1.185,.335),
             (.642,1.132,.281),(.716,1.114,.226),(.76,1.098,.177),
             (.793,1.082,.083),(.804,1.078,0.)]
        pad=[Vector((x,y,z*s)) for x,y,z in chain]
        def outside(i,q):return Vector((q.x-.473,.0,q.z)).normalized()
        strap(p,pad,outside,.141,YOKE,'503021',.059,PAD,False,4)
        strap(p,[q+outside(0,q)*.034 for q in pad],outside,.096,YOKE,walnut,.016,LEATHER,True,4)
        strap(p,[q+outside(0,q)*.047 for q in pad],outside,.022,YOKE,oil,.011,LEATHER,False,4)
        link=Vector((.307,1.242,.377*s))
        loop(p,link,up,forward,.044,.008,YOKE)
        loop(p,link+side*.013*s,up,forward,.032,.006,YOKE,metal,IRON)
        grip=[link,(.352,1.335,s*.351),(.389,1.43,s*.319),(.414,1.5,s*.208),(.418,1.59,s*.115),(.423,1.621,s*.042),(.426,1.625,0)]
        def out(i,q):return (q-Vector((.288,1.298,0))).normalized()
        strap(p,grip,out,.073,YOKE,dark,.027,LEATHER,True,4)
        raiseAt=Vector(grip[1]).lerp(Vector(grip[2]),.47)
        clasp(p,raiseAt+side*s*.017,Vector(grip[2])-Vector(grip[1]),out(0,raiseAt),.067,YOKE)
        for i in [3,5,7,9,11]:
            q=curve(grip,4)[i]
            p.bead(q+out(0,q)*.011,.0067,trim,YOKE,BRASS,8)
        # The return strap is anchored to the crupper and breeching.
        strap(p,[(.116,1.535,.0),(-.071,1.469,.0),(-.144,1.466,0),(-.345,1.484,.0),
             (-.54,1.509,.0),(-.711,1.473,.042*s),(-.869,1.391,s*.106),
             (-.958,1.292,s*.11),(-.984,1.228,.038*s),(-.978,1.223,.0)],
             lambda i,q:(q-Vector((-.516,1.144,0))).normalized(),.053,RIBS,dark,.012,LEATHER,True,4)
        pad=[(-.337,1.086,.362*s),(-.507,1.069,.36*s),(-.701,1.074,.34*s),(-.826,1.092,.309*s),
             (-.924,1.113,.239*s),(-.967,1.133,.096*s),(-.977,1.143,0)]
        def hip(i,q):return (q-Vector((-.654,1.117,0))).normalized()
        strap(p,pad,hip,.089,RIBS,walnut,.026,LEATHER,True,4)
        strap(p,[(-.569,1.519,0),(-.574,1.494,.186*s),(-.571,1.462,.274*s),(-.572,1.411,.327*s),(-.571,1.322,.348*s),
             (-.581,1.171,.356*s),(-.581,1.031,.368*s)],lambda i,q:(q-Vector((-.571,1.147,0))).normalized(),
             .047,RIBS,oil,.012,LEATHER,True,4)
        clasp(p,Vector((-.582,1.121,.376*s)),up,side*s,.046,RIBS)
        link=Vector((-.312,1.074,.375*s))
        loop(p,link,up,forward,.042,.0067,RIBS)
        strap(p,[link,(-.119,1.007,.414*s),(.087,.941,s*.443),(.242,.881,.479*s),(.244,.841,.516*s),(.226,.817,.451*s),(.234,.857,.421*s),(.157,.91,.422*s)],
             side*s,.043,RIBS,dark,.011,LEATHER,True,4)


def fit(p,skin):
    bridle(p,skin)
    breast(p,skin)
