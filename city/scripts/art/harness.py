"""Bridle and stave harness. The front and rear of each strap follow the
clothed animal rather than an ideal cylinder. The free traces and reins
between moving points are drawn by the game."""
from carriage import *

walnut='3b271f'
edge='8a6643'
dark='291d18'
oil='513627'
trim='845c38'
WOOD=15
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


def cavesson(p):
    """Sweep the padded noseband over the bridge and round the jaw.
    The strap and the bearing below have different widths and turn-ups.
    """
    half=[(.378,.112,0.),(.378,.107,.033),(.378,.089,.057),(.379,.061,.075),
          (.381,.018,.081),(.38,-.019,.084),(.376,-.054,.092),
          (.372,-.087,.082),(.373,-.102,.051),(.375,-.105,0)]
    center=head(.378,.007,0)
    path=curve([head(t,h,-z) for t,h,z in half[:0:-1]]+[head(*q) for q in half],2)
    def out(i,q):return (q-center).normalized()
    strap(p,path,out,.047,SKULL,'432b22',.012,PAD,False)
    strap(p,[q+out(0,q)*.0085 for q in path],out,.036,SKULL,'69452d',.01)
    for s in sides:
        clasp(p,head(.376,-.076,.103*s),bridge,side*s,.035,SKULL)
        for t,h,z in [(.378,.106,.045),(.379,.076,.073)]:
            q=head(t,h,z*s)
            p.bead(q+out(0,q)*.014,.0045,gilt,SKULL,BRASS,8,4)


def cheek(p,s):
    # The upper billet narrows below a folded keeper. Avoid the bony eye
    # socket and leave the lower end free of the face as it meets the bit.
    outward=side*s
    path=[(.035,-.035,.145),(.085,-.031,.148),(.146,-.03,.144),
          (.209,-.03,.134),(.268,-.035,.128),(.341,-.042,.118),
          (.392,-.044,.114),(.429,-.045,.111)]
    line=curve([head(t,h,z*s) for t,h,z in path],3)
    strap(p,line,outward,.03,SKULL,walnut,.009)
    strap(p,[q+outward*.008 for q in line[2:12]],outward,.023,SKULL,oil,.008,stitch=False)
    clasp(p,line[11]+outward*.013,nose,outward,.031,SKULL)
    for k in [3,5,7,9]:
        p.bead(line[k]+outward*.012,.00245,'191310',SKULL,LEATHER,7,4)
    for k in [4,13,18]:
        q=line[k]
        lift=.016 if k==4 else .009
        strap(p,[q-bridge*.018,q-bridge*.017+outward*lift,q+bridge*.017+outward*lift,
                 q+bridge*.018],outward,.012,SKULL,dark,.006,stitch=False,smooth=2)
    # A scuffed leather washer sits behind the rolled brass boss.
    q=line[0]
    p.bead(q,(.033,.033,.011),dark,SKULL,LEATHER,20,6)
    loop(p,q+outward*.01,nose,bridge,.024,.0043,SKULL)
    p.bead(q+outward*.01,(.019,.019,.008),trim,SKULL,BRASS,15,5)
    p.bead(q+outward*.018,(.009,.009,.004),gilt,SKULL,BRASS,10,5)
    return line


def bridle(p,skin,working=False):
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
    if working:cavesson(p)
    else:band(.382,.015,.034)
    # The crown strap is fitted round the bases of the two ears.
    straps=[head(t,v,z) for t,v,z in [
      (.04,-.034,-.13),(-.021,-.004,-.128),(-.076,.007,-.103),(-.093,.012,-.056),
      (-.105,.016,0),(-.093,.012,.056),(-.076,.007,.103),(-.021,-.004,.128),(.04,-.034,.13)]]
    strap(p,straps,lambda i,q:(q-head(.066,-.03,0)).normalized(),.032,SKULL,oil,smooth=4)
    if working:
        # Span the little hollow between the brow ridge and each temple.
        half=[(.038,.133,0),(.04,.13,.057),(.043,.115,.096),
              (.047,.078,.126),(.044,.018,.132),(.035,-.035,.145)]
        line=curve([head(t,h,-z) for t,h,z in half[:0:-1]]+[head(*q) for q in half],2)
    else:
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
    for q in line[3:21:2]:
        p.bead(q+(q-head(.041,.019,0)).normalized()*.0045,.0048,gilt,SKULL,BRASS,7,4)
    for s in sides:
        if working:
            line=cheek(p,s)
            yoke=line[0]
        else:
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
        if working:
            q=[yoke,head(.108,-.127,.164*s),head(.164,-.167,.165*s),head(.22,-.181,.144*s),
               head(.256,-.18,.086*s),head(.27,-.175,.0)]
        else:
            q=[yoke,head(.129,-.164,.162*s),head(.195,-.17,.142*s),head(.25,-.162,.109*s),
               head(.263,-.166,.061*s),head(.263,-.166,.0)]
        strap(p,q,lambda i,q:(q-head(.141,-.063,0)).normalized(),.022,SKULL,dark,smooth=4)
        bit=head(.463,-.049,.111*s)
        loop(p,bit,nose,bridge,.037,.0054,SKULL,metal,IRON)
        p.tube([head(.478,-.057,.06*s),bit],.008,metal,SKULL,IRON,9)
        if working:
            strap(p,[line[-4]+side*.008*s,line[-2]+side*.009*s,bit-nose*.038+side*.009*s,
                   bit-nose*.029,bit-nose*.037-side*.01*s,line[-3]-side*.008*s],
                   side*s,.022,SKULL,oil,.008,stitch=False,smooth=3)
            p.bead(line[-3]+side*.012*s,.0046,gilt,SKULL,BRASS,9,5)
            billet(p,bit,side*s,.037,.023,SKULL)
            continue
        strap(p,[line[-5]+side*.006*s,line[-2]+side*.006*s,bit+.025*bridge,bit-.009*bridge],
              side*s,.021,SKULL,oil,stitch=False,smooth=3)


def billet(p,q,out,radius,width,part):
    """Fold leather through the iron ring around the end of a moving line."""
    strap(p,[q-forward*a+out*b for a,b in [
        (.0,-.004),(radius,-.011),(radius+.009,0.),(radius,.012),(.007,.009),(-.003,.003)]],
        out,width,part,walnut,.007,stitch=False,smooth=2)
    p.bead(q-forward*.012+out*.013,width*.129,gilt,part,BRASS,8,4)


def staves(p):
    """Two bent wooden hames bedded in separate stuffed, welted pads.

    The centreline follows the hollow just ahead of the shoulder blade.
    The lower ends turn underneath the breast. The upper ends stand free
    of the pads for the crown strap and turn out clear of the mane.
    """
    bearing=[(.786,1.016,.031),(.784,1.019,.089),(.768,1.034,.168),
             (.735,1.069,.234),(.681,1.134,.278),(.629,1.213,.297),
             (.575,1.299,.299),(.531,1.380,.283),(.494,1.447,.238),
             (.458,1.513,.194),(.428,1.568,.146),(.411,1.609,.094),
             (.405,1.624,.058)]
    directions=[(1,-.28,.07),(1,-.23,.18),(.9,-.08,.41),(.68,.08,.72),
             (.48,.23,.87),(.35,.34,.92),(.29,.38,.93),(.18,.44,.92),
             (.084,.49,.87),(-.032,.56,.81),(-.19,.67,.68),(-.33,.79,.53),
             (-.38,.88,.36)]
    # Cross sections from the leather back to the crown of the stuffed roll.
    pad=[(-.83,-.52),(-.58,-.86),(-.21,-.98),(.64,-.91),(.89,-.58),(1.,-.06),
         (.96,.48),(.82,.88),(.58,.98),(.48,.85),(.36,.86),(-.23,.89),
         (-.34,.81),(-.45,1.06),(-.67,1.16),(-.84,1.07),(-.97,.78),(-1.,.24)]
    wood=[(-.96,-.74),(-.78,-1.),(.71,-1.),(.96,-.75),(1.,.18),(.96,.38),
          (.62,.91),(.5,.97),(-.49,.97),(-.63,.88),(-1.,.26)]
    for s in sides:
        outward=side*s
        line=curve([(x,y,z*s) for x,y,z in bearing],3)
        normals=curve([(x,y,z*s) for x,y,z in directions],3)
        def frame(path,i,normal):
            tangent=(path[min(len(path)-1,i+1)]-path[max(0,i-1)]).normalized()
            a=tangent.cross(normal).normalized()*s
            return a,a.cross(tangent)*s

        rows=[];stave=[]
        for i,q in enumerate(line):
            a,b=frame(line,i,normals[i])
            t=i/(len(line)-1)
            w=(.073+.01*sin(pi*t))*(.49+.51*step(0,.15,t)-.21*step(.76,1,t))
            d=(.042+.007*sin(pi*t))*(.36+.64*step(0,.11,t)-.34*step(.83,1,t))
            rows.append([q+a*(u*w)+b*(v*d) for u,v in pad])
            stave.append(q+a*.007+b*(.74*d+.016))
        p.seam(rows,'462c21',YOKE,PAD,cap=True,reverse=s>0)
        for j,r,c in [(4,.0032,'7c5034'),(7,.0049,oil),(15,.0043,'69432d')]:
            p.tube([row[j] for row in rows],r,c,YOKE,LEATHER,6)
        # Hand-shaped staves narrow above the trace point and turn back up
        # through two iron ferrules. The tip is a blunt oval in end grain.
        stave=stave[:-3]+curve([stave[-4],(.392,1.662,.094*s),
              (.395,1.714,.102*s),(.417,1.746,.117*s),(.435,1.759,.119*s)],3)[1:]
        sections=[]
        for i,q in enumerate(stave):
            normal=normals[min(i,31)].lerp(outward,step(28,36,i))
            a,b=frame(stave,i,normal)
            t=i/(len(stave)-1)
            w=.024+.012*step(0,.27,t)-.018*step(.418,.916,t)+.005*step(.83,.95,t)
            d=.021+.007*step(0,.27,t)-.012*step(.51,.91,t)
            k=1.-.61*step(.963,1.,t)
            sections.append([(a*(u*w)+b*(v*d))*k for u,v in wood])
        def face(i,h):
            return [stave[i]+v*h for v in sections[i]]
        p.seam([face(i,1.) for i in range(len(stave))],'764e32',YOKE,WOOD,cap=True,
            reverse=s>0,shades=[k for _ in stave for k in (.68,.63,.66,.82,.95,1.,1.16,1.03,.86,.78,.74)])
        for i in [3,14,20,28,37,42]:
            p.seam([face(i-1,.98),face(i-1,1.126),face(i,1.145),face(i,1.)],
                   '48423a',YOKE,IRON,reverse=s>0)
            q=stave[i].lerp(stave[i-1],.5)+sections[i][7]*1.088
            p.bead(q,.0061,gilt,YOKE,BRASS,8,4)
        # The iron guide stands clear of the pad. Both it and the lower
        # trace ring follow the same rigid points as the free rein and trace.
        guide=Vector((.591,1.361,.418*s))
        p.tube([stave[19],(.588,1.326,.383*s),guide-up*.042],[.021,.013,.01],metal,YOKE,IRON,8,3)
        loop(p,guide,side,up,.043,.0074,RIBS,metal,IRON)
        end=Vector((.307,1.242,.389*s))
        loop(p,end,forward,up,.041,.0082,RIBS,metal,IRON)
        billet(p,end,outward,.041,.043,RIBS)
        # The leather tug doubles through the ring. A narrower return and
        # two keepers sit on top of it on the outside of each shoulder.
        tug=curve([end+forward*.037-outward*.011,(.407,1.236,.368*s),
              (.502,1.225,.36*s),(.579,1.215,.361*s),stave[15]],3)
        strap(p,tug,outward,.068,RIBS,walnut,.017)
        strap(p,[tug[1]-forward*.008-outward*.012,tug[0],tug[0]+up*.002+outward*.026,
                 tug[2]+outward*.021,tug[5]+outward*.016,tug[8]+outward*.014],
                 outward,.05,RIBS,oil,.011,stitch=False,smooth=3)
        clasp(p,tug[6]+outward*.026,forward,outward,.055,RIBS)
        for j in [3,8]:
            v=tug[j]+outward*.006
            strap(p,[v-up*.038,v-up*.035+outward*.019,v+up*.035+outward*.019,
                v+up*.038],outward,.014,RIBS,dark,.008,stitch=False,smooth=2)
        q=stave[15]+outward*.016
        p.tube([tug[-4],q-up*.002-outward*.005,q+forward*.015],[.014,.024,.01],
               metal,YOKE,IRON,8,3)
        p.bead(q+outward*.015,(.017,.017,.007),gilt,YOKE,BRASS,12,5)

    # Broad straps tie the two halves at nape and chest. They leave the
    # windpipe free and allow the collar to open below the neck.
    strap(p,[(.378,1.637,-.119),(.378,1.637,-.062),(.379,1.64,.0),
          (.378,1.637,.062),(.378,1.637,.119)],-forward,.056,YOKE,dark,.019,smooth=3)
    strap(p,[(.828,1.025,-.108),(.84,1.016,-.057),(.848,1.013,0),
          (.84,1.016,.057),(.828,1.025,.108)],forward,.058,YOKE,oil,.015,smooth=3)
    clasp(p,Vector((.858,1.013,-.012)),side,forward,.06,YOKE)
    loop(p,Vector((.843,.972,0)),side,up,.031,.006,YOKE,metal,IRON)


def breast(p,skin):
    staves(p)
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
        anchor=Vector((.111,1.434,.291*s))
        loop(p,anchor,side,up,.049,.0081,RIBS,metal,IRON)
        anchor2=Vector((.111,1.459,.204*s))
        p.tube([anchor2-side*.048*s,anchor2,anchor-side*.046*s],[.017,.026,.015],oil,RIBS,LEATHER,9,smooth=3)
        for h,x in [(1.046,.111),(1.239,.111)]:
            v=skin.at(x,h)
            clasp(p,Vector((x,h,(v+.062)*s)),up,side*s,.086,RIBS)
        strap(p,[(.106,1.242,s*.395),(.124,1.092,s*.425),(.103,.942,s*.476),
             (.098,.837,s*.524),(.083,.797,s*.463),(.086,.869,s*.419),(.066,1.072,s*.4)],side*s,.043,RIBS,oil,smooth=3)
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
    bridle(p,skin,working=True)
    breast(p,skin)
