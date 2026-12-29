"""Nyholm's building slips. Local X runs down the ways, Y is up, Z across."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from sewing import Pattern,Vector,empty,export,sides,lerp,rgb


def xyz(x,y=0,z=0):
    return Vector((x,y,z))


def fair(offsets,t):
    u=t*(len(offsets)-1)
    i=int(u)
    a,b,c,d=(offsets[max(0,min(i+j,len(offsets)-1))] for j in [-1,0,1,2])
    v=u-i
    return b+.5*v*((c-a)+v*((2*a-5*b+4*c-d)+v*(3*b-a-3*c+d)))


oak=['a88053','ad895f','b28b60','a27952','926a48','bb9565']
tar='352c24'
pine='815a37'
chalk='e3ce9f'
up=xyz(0,1)
across=xyz(0,0,1)


def build(stage):
    p=Pattern(176+stage)
    tall=stage==2
    bow=4.84
    length,half,rise=(39.963,5.944,7.914) if tall else (32.441,4.963,6.715)
    def bed(x):return 1.985-x*.0298 if tall else 1.447-x*.027

    # Match the yard's corvette offsets, including the sling eyes on the
    # counter and the edge of the loose working cloth (holmen/yard/hull.ts).
    def at(t,v,s,r=0):
        a=1-t
        x=bow+t*length-a**3*2.176*v**1.51+t**3*(.753*v+.822*v**3)
        breadth=fair([0,.426,.716,.877,.972,1,.998,.985,.953,.894,.794,.712,.648],t)
        girth=fair([0,.282,.543,.704,.821,.916,.972,.996,1,.994,.977,.95,.918],v)
        heel=fair([0,0,0,0,0,.002,.009,.054,.21,.367],t)
        b=max(0,1-1.6*v)
        n=half*breadth*girth*(1-(.799*t**4+.472*a**4)*b)
        y=bed(x)+.571+rise*lerp(heel,1,v**1.243)+(.754*a**4+.692*t**4)*v
        return xyz(x,y-b*r,s*(n+r*min(1,v*6)))

    # Use one board of the existing five-board timber scan. V follows the
    # actual arc length so that the grain also bends around a frame heel.
    def strip(rows,c,k=1):
        w=min(.092,(rows[0][1]-rows[0][0]).length*.299)
        u=(p.random.randrange(5)+.5)*.2
        v=p.random.random()
        uv=[]
        for i,row in enumerate(rows):
            if i:v+=(row[0]-rows[i-1][0]).length*.386
            uv.extend([(u-w,v),(u+w,v)])
        shade=k*p.random.uniform(.948,1.052)
        hue=tuple((a/12.92 if a<.04045 else ((a+.055)/1.055)**2.4)*shade for a in rgb(c))
        p.seam(rows,hue,0,0,closed=False,uv=uv)

    def solid(rows,c):
        for i in range(4):strip([(a[i-1],a[i]) for a in rows],c)
        for a in [rows[0],rows[-1]]:strip([(a[0],a[1]),(a[3],a[2])],c,.77)

    def beam(a,b,w,h,c):
        axis=(b-a).normalized()
        l=axis.cross(up if abs(axis.y)<.98 else across).normalized()
        r=axis.cross(l)*(h*.5)
        d=l*(w*.5)
        solid([[v-d-r,v+d-r,v+d+r,v-d+r] for v in [a,b]],c)

    # Keel, deep deadwood aft and a continuous curved stem.
    end=bow+length
    beam(xyz(bow-.27,bed(bow)+.354),xyz(end+.22,bed(end)+.354),.476,.494,'745031')
    for t in (0,1):
        rows=[]
        for i in range(14):
            a=at(t,i/13,0)
            rows.append([a+xyz(x,0,z) for x,z in [(-.297,-.2),(.098,-.2),(.098,.2),(-.297,.2)]])
        solid(rows,pine)
    beam(xyz(end,bed(end)+.52),at(1,0,0)+up*.14,.418,.519,'8b6746')
    for s in sides:
        rows=[]
        for i in range(13):
            a=at(.62+i*.38/12,0,0)+across*(s*.191)
            rows.append([xyz(a.x,bed(a.x)+.49,a.z),a+up*.132])
        strip(rows,'745035')

    def shore(t,v,s,x,n):
        a=xyz(x,bed(x)+.16,s*n)
        b=at(t,v,s,.15)
        beam(a-xyz(.508),a+xyz(.508),.427,.197,tar)
        beam(a,b,.254,.266,'aa8355')
        beam(b-up*.27,b+up*.127,.345,.317,'745238')
        if tall:
            beam(b,b+up*.23,.392,.373,tar)
            beam(b+up*.23,b+up*.382,.293,.277,'976f46')

    def skeleton():
        # A few mould frames and floors on the middle slip, full-height
        # frames held by longitudinal ribbands on the south slip.
        count=36 if stage else 22
        for s in sides:
            for i in range(1,count):
                t=i/count
                full=stage or i in (4,7,10,13,16,19)
                h=p.random.uniform(.984,1.031) if full else p.random.uniform(.132,.358)
                width=(.428 if stage else .376)/length*.5
                rows=[]
                steps=15 if full else 5
                for j in range(steps+1):
                    v=h*j/steps
                    rows.append([at(t+u,v,s,r) for u,r in
                                 [(-width,0),(width,0),(width,-.286),(-width,-.286)]])
                solid(rows,p.random.choice(oak))
                if full and (not stage or i%3==0):
                    x=round((bow+t*length)/1.273)*1.273
                    shore(t,.743,s,x,6.827)
                if s==1 and full and i%6==0:
                    beam(at(t,.7,1,-.153),at(t,.7,-1,-.153),.274,.235,pine)
            for v in ([.292,.532,.742,.956] if stage else [.534,.913]):
                row=[]
                for i in range(37):
                    if not stage and i<6:continue
                    row.append([at(i/36,v+h,s,r) for h,r in
                                [(0,-.013),(.018,-.013),(.018,.087),(0,.087)]])
                solid(row,pine)
            # Fashion pieces carry the projecting ends of the transoms.
            solid([[at(1,v,s)+xyz(x,0,z) for x,z in
                    [(-.16,-.121),(.13,-.121),(.13,.121),(-.16,.121)]]
                   for v in [j/14 for j in range(15)]],oak[2])
        for v in [.32,.58,.716,.929]:
            beam(at(1,v,1),at(1,v,-1),.259,.277,'a27b52')
        beam(at(.058,0,0)+up*.286,at(.655,0,0)+up*.286,.416,.35,pine)

    def shell():
        # Twelve open ports on each side, with a continuous sill, thick
        # jambs and caulked carvel seams. End cuts fall on different frames.
        ports=[.092+.074*i for i in range(12)]
        stations=[0,.018,.042]+[x+d for x in ports for d in (-.016,.016,.037)]+[.966,.986,1]
        # Every third interval across the gun deck is a port.
        openings=list(range(3,len(stations)-4,3))
        end=len(stations)-1
        piers=list(zip([0]+[i+1 for i in openings],openings+[end]))
        courses=[0,.019,.036,.053,.070,.087,.104,.123,.143,.165,.19,.218,.248,.278,.309]
        courses.extend(.341+.032*i for i in range(21))
        courses.append(1.)
        for s in sides:
            for j,(a,b) in enumerate(zip(courses,courses[1:])):
                port=27<=j<=30
                wale=j in (18,25,32,35)
                dye=['584331','66503b','614936'] if j<19 else oak
                if 26<=j<=31:dye=[chalk,'d9c199']
                if wale:dye=[tar]
                r=.11 if wale else .01
                y=b-.00168
                cuts=[0]+list(range(5+(j*4)%9,end-3,9))+[end]
                for i,(l,h) in enumerate(piers if port else zip(cuts,cuts[1:])):
                    strip([[at(t,a,s,r),at(t,y,s,r)] for t in stations[l:h+1]],dye[(j+i)%len(dye)])
                for l,h in piers if port else [(0,end)]:
                    strip([[at(t,y,s,r),at(t,b,s,r)] for t in stations[l:h+1]],tar,.57)
                if wale:
                    for k in [a,b]:
                        strip([[at(t,k,s,r),at(t,k,s,.01)] for t in stations],tar)
                if j in [26,31]:
                    edge=b if j==26 else a
                    for i in openings:
                        strip([[at(t,edge,s,r),at(t,edge,s,-.25)] for t in stations[i:i+2]],pine)
            for t in ports:
                for d in [-.016,.016]:
                    strip([[at(t+d,v,s,.01),at(t+d,v,s,-.252)] for v in courses[27:32]],pine)
                shore(t,.644,s,round((bow+length*t)/1.273)*1.273,7.976)
            # Cover the end grain at the sheer.
            solid([[at(t,v,s,r) for v,r in [(.988,-.235),(1,-.235),(1,.054),(.988,.054)]]
                   for t in stations],pine)
            solid([[at(1,v,s,r)+xyz(x) for x,r in [(-.083,-.068),(.085,-.068),(.085,.116),(-.083,.116)]]
                   for v in courses[2:]],pine)
        for v in [.655,.912]:
            strip([[at(t,v,s,-.078) for s in sides] for t in stations[1:]],'6f5236',.59)
        # Crown the transom above the two square stern lights.
        def stern(v,k):
            t=k/4.5-1
            return at(1,v,t)+xyz(.284*v,.41*max(0,v-.59))*(1-t*t)
        for j,(a,b) in enumerate(zip(courses,courses[1:])):
            for i in range(9):
                c='4d3e31' if j<19 else 'a0784e'
                if i in [3,5] and 27<=j<=30:c='241e18'
                strip([[stern(v,k) for v in [a,b]] for k in [i,i+1]],c)
            if j in (25,32,35):
                solid([[stern(v,k)+xyz(r) for v,r in [(a,-.04),(a,.114),(b,.114),(b,-.04)]]
                       for k in range(10)],tar)
        for i in (3,5):
            for k in [i,i+1]:
                beam(stern(.717,k),stern(.861,k),.119,.129,'68472b')
            for v in [.718,.86]:
                beam(stern(v,i),stern(v,i+1),.115,.129,'775738')
        # A long ladder inside the staging, between two shores. The upper
        # ends bear on the wale, the feet share a chock on a sleeper.
        x=17*1.273
        foot=xyz(x,bed(x)+.204,7.959)
        head=at(.425,.889,1,.153)
        beam(foot-xyz(.472),foot+xyz(.472),.264,.169,pine)
        for s in sides:
            beam(foot+xyz(s*.269),head+xyz(s*.269),.093,.125,'b68e59')
        for i in range(1,22):
            step=foot.lerp(head,i/22)
            beam(step-xyz(.27),step+xyz(.27),.067,.061,'c29c68')

    def roof():
        # A temporary boarded covering, with the after bays left clear
        # for the sheer legs and their purchase. The trusses bear on the
        # inboard edge of the cap, inside the working cloth.
        def slope(x,k):
            return xyz(x,bed(x)+11.768-2.125*abs(k),k*6.924)
        for i in range(14):
            t=.024+.066*i
            a=at(t,1,1,-.188)
            x=a.x
            left,right=slope(x,-.95),slope(x,.95)
            beam(left,right,.172,.268,'835c3a')
            beam(left.lerp(right,.5),slope(x,0),.157,.159,pine)
            for s in sides:
                rail=at(t,1,s,-.188)
                beam(rail-up*.13,slope(x,rail.z/6.924),.184,.172,pine)
                beam(slope(x,0),slope(x,s),.155,.187,'916841')
                beam(rail,slope(x,s*.472),.136,.129,pine)
        for s in sides:
            for k in [.04,.518,.963]:
                beam(slope(2.23,k*s),slope(41.47,k*s),.113,.129,pine)
            # Share the exact eave cut between adjacent boards, including
            # its slight deviation. Keep daylight out from below.
            def board(i):
                x=2.16+i*.304
                return [slope(x,k)+up*.094 for k in [0,s*p.random.uniform(.997,1.004)]]
            row=board(0)
            for i in range(1,131):
                edge=board(i)
                c=p.random.choice(['95543d','8b4e37','96583d','8d543c'])
                strip(list(zip(row,edge)),c)
                row=edge
            beam(slope(2.14,s),slope(41.72,s),.129,.193,'6c422c')
        beam(slope(2.111,0)+up*.091,slope(41.749,0)+up*.091,.326,.153,'7d442f')

    if tall:
        shell()
        roof()
    else:
        skeleton()
    obj=p.object(['koel','spanter','skrog'][stage],rays=4)
    mesh=obj.data
    mesh.uv_layers.remove(mesh.uv_layers['Part'])
    mesh.calc_loop_triangles()
    print(obj.name,len(mesh.loop_triangles),'triangles')


if __name__=='__main__':
    empty()
    for i in range(3):build(i)
    export(sys.argv[-1])
