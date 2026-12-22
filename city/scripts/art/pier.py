"""Loose boards, roundwood, coopered vessels and gear for the quay.
The low versions preserve individual plank edges and the outline of lashings."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *
from boats import beam

colours=['b9976b','b2875d','ad7d4a','9a7043','9d7850','ab825d','ad8a63','b59a74','b49261']
dark=['755438','69452d','875e3c','826345']
cord='a98859'
SAWN=24


def bound(p,x,w,h,foot,low):
    path=[(x,foot,-w*.46),(x,foot,w*.46),(x,foot+.043,w*.506),(x,h-.046,w*.506),
          (x,h,w*.471),(x-.017,h,-w*.475),(x,h-.049,-w*.506),(x,foot+.046,-w*.506)]
    path.append(path[0])
    p.tube(path,.016,cord,0,WICKER,5 if low else 8,cap=False)
    if low:return
    p.tube([(a+.031,b,c)for a,b,c in path],.013,cord,0,WICKER,6,cap=False)
    n=w*.5+.024
    for j in range(4):
        p.tube([(x+.014+.041*cos(i*tau/10),h-.171+j*.018,n+.027*sin(i*tau/10))for i in range(11)],
                .009,'836443',0,WICKER,6,cap=False)
    p.tube([(x-.024,h-.151,n),(x-.082,h-.189,n+.006),(x-.119,h-.323,n+.04),
            (x-.114,h-.382,n+.073)],.013,cord,0,WICKER,6,3)


def deals(p,low=False,long=False):
    depth=.99 if long else 1.163
    gap=.231 if not long else .197
    length=4.34 if long else 3.193
    layers=9 if long else 6
    for s in sides:
        x=s*length*.336
        beam(p,[(x,.082,-depth*.553),(x,.078,depth*.563)],.143,.156,'775536',OAK)
    for i in range(layers):
        h=.197+i*.087
        for j in range(5):
            n=(j-2)*(gap+.002)+p.random.uniform(-.009,.009)
            d=p.random.uniform(-.068,.068)
            a=-length*.5+d+p.random.uniform(-.158,.048)
            b=length*.5+d+p.random.uniform(-.083,.113)
            c=p.random.choice(colours)
            y=h+p.random.uniform(-.002,.002)
            if low:
                plank(p,((a+b)*.5,y,n),(b-a,.084,gap),c,SAWN,0)
                continue
            mid=(a+b)*.5
            skew=.009*sin(i*14+j*3)
            beam(p,[(a,y,n),(mid,y+.002,n+skew),(b,y-.005,n)],gap,.084,c,SAWN)
            for x in [a-.002,b+.002]:
                plank(p,(x,y-.002,n),(.009,.077,gap-.009),'c3a47a',CUT,.0016)
                if (i+j)%3:
                    p.tube([(x+.005*cos(j),y+.034*s,n+gap*.36*sin(j+x)),
                        (x+.006*cos(j),y-.003,n+.018*sin(j+x))],[.0024,.0008],'695539',0,OAK,4)
        if i%3==2:
            for s in sides:
                x=s*.112*length
                plank(p,(x,h-.012,depth*.501),(.092,.014,.006),'835d3c',OAK,0)
    if long:
        for x in [-1.12,1.017]:bound(p,x,depth,.159+.087*layers,.144,low)
    else:
        for k in range(2):
            x=.124-.061*k
            n=k*.32-.219
            plank(p,(x,.719,n),(2.767,.076,.24),colours[k+2],BOARD,0 if low else .0074,yaw=.187*k-.036)


def lengths(p,low=False):
    rng=p.random
    for x in [-1.006,1.029]:
        beam(p,[(x,.061,-.721),(x,.056,.686)],.134,.115,'6c4a31',OAK)
        for k in sides:
            beam(p,[(x,.071,k*.61),(x,.793,k*.693)],.079,.081,'876244',OAK,True)
    lo_radius=.126
    for row in range(3):
        for j in range(4-row):
            r=lo_radius*rng.uniform(.952,1.077)
            y=.24+.218*row
            n=(j-1.5+row*.5)*.251
            a=rng.uniform(-1.853,-1.671)
            b=rng.uniform(1.553,1.936)
            rolled=rng.uniform(-.019,.02)
            c=rng.choice(dark)
            axis=[(a,y,n),(0,y+rolled,n+.022),(b,y,n)]
            p.tube(axis[::2] if low else axis,[r,r*.922] if low else [r,r*1.01,r*.922],c,0,BARK,7 if low else 15,1,False)
            for endpoint in [a,b]:
                size=(r if endpoint==a else r*.92)*.993
                t=.012 if endpoint>0 else -.012
                p.tube([(endpoint-t,y,n),(endpoint+t,y,n)],size,'c49d68',0,CUT,7 if low else 16)
                if low:continue
                for sc in [.329,.642,.846]:
                    p.tube([(endpoint+t*1.06,y+size*sc*(sin(z)+.051*cos(z*4)),n+size*sc*cos(z))
                           for z in [tau*i/19 for i in range(20)]],.00116,'ab7853',0,CUT,4,cap=False)
                d=sin(endpoint*19)
                p.tube([(endpoint+t*1.05,y+k*size*cos(d),n+k*size*sin(d))
                        for k in [.033,.461,.95]],[.003,.002,.001],'62472b',0,OAK,4)
    for x in [-.772,.749]:
        path=[(x,.097,-.137),(x,.106,.412),(x,.173,.509),(x,.297,.514),(x,.346,.491),
              (x,.758,.235),(x,.814,.142),(x,.817,-.135),(x,.763,-.232),(x,.361,-.489),
              (x,.251,-.513),(x,.151,-.482),(x,.091,-.413),(x,.097,-.137)]
        for u in [x,x+.033]:p.tube([(u,y,z)for _,y,z in path],.016,cord,0,WICKER,5,cap=False)


def wash(p,x,y,z,r,h,low,ears=True):
    """Stave tub with looped iron hoops and opposing hand holes."""
    pieces=16 if r<.301 else 21
    if low:pieces=12
    def point(q,m,w):
        t=tau*q/pieces
        rad=r*(.846+.154*m)+w
        return x+sin(t)*rad,y+h*m,z+cos(t)*rad
    for i in range(pieces):
        handle=ears and i in (0,pieces//2)
        top=1.008+.015*sin(i*17.)
        c=colours[(i*3+i//3)%len(colours)]
        def stave(a,b,l,v,col):
            p.seam([[point(q,t,k) for q,k in [(a,0),(b,0),(b,-.021),(a,-.021)]]
                    for t in (l,v)],col,0,OAK,cap=True)
        a,b=i+.009,i+.991
        if handle:
            stave(a,b,0,1.055,c)
            stave(a,a+.163,1.055,1.172,c)
            stave(b-.163,b,1.055,1.172,c)
            stave(a,b,1.172,1.269,c)
        else:
            stave(a,b,0,top,c)
    for i,m in enumerate([.17,.862]):
        k=.061 if low else .054
        p.seam([[point(j,m+t,.009) for j in range(pieces)]for t in [-k,k]],
                     '5a4739',0,IRON)
        if low:continue
        for j in [0,1,2,7,9,10,16]:
            p.bead(point(j,m,.009),.007,'6f6456',0,IRON,6,4)
    rr=r*.84
    p.tube([(x,y+.026,z),(x,y+.051,z)],rr,'785136',0,OAK,pieces)
    if not low:
        for j in range(-2,3):
            off=rr*j*.364
            h1=sqrt(rr*rr-off*off)
            plank(p,(x,y+.052,z+off),(h1*1.911,.004,.004),'514532',OAK,0)


def nested(p,low=False):
    for i in range(3):wash(p,0,i*.214,0,.411-i*.067,.439-.045*i,low)


def line(p,low=False):
    # A laid hemp hawser with braided strands and two trailing ends.
    def fold(x,y,z):
        return x+sin(y*35)*.015,y,z+.016*sin(x*11)
    coords=[]
    for i in range(5):
        for j in range(35):
            t=tau*(j/35.+i)
            b=sin(3*t)*.012+.033*sin(t*2+.6)+.038*sin(j*.176+2*i)
            w=.323+b
            d=.264+b*.87
            coords.append(Vector(fold(w*cos(t),.037+(i+j/35)*.054+.01*cos(t*5),d*sin(t))))
    coords.extend(map(Vector,[(.334,.287,-.061),(.422,.231,.131),(.515,.11,.098),(.521,.028,-.082),
                       (.31,.026,-.38),(.023,.026,-.428),(-.302,.023,-.366),(-.769,.026,-.497)]))
    if low:
        p.tube(coords[::2],.034,cord,0,WICKER,5)
        return
    path=curve(coords,3)
    for i,c in enumerate(['a78250','ac9061','92724a']):
        strand=[]
        for j,b in enumerate(path):
            q=path[min(j+1,len(path)-1)]-path[max(j-1,0)]
            u=q.cross(Vector((0,1,0))).normalized()
            v=q.cross(u).normalized()
            a=tau*i/3+.656*j
            strand.append(b+(cos(a)*u+sin(a)*v)*.014)
        p.tube(strand,.0178,c,0,WICKER,6)


def tools(p,low=False):
    # A few carved bowls and scoops cut from light wood.
    for i in range(3):
        x,z=[(-.265,.015),(.212,.064),(.033,-.157)][i]
        r=[.166,.149,.112][i]
        h=r*.637
        p.ellipse([(x,y*h,z,r*t,r*t) for y,t in [(0,.45),(.081,.596),(.419,.922),
                (.911,1),(1,.963),(.963,.912),(.803,.901),(.43,.754),(.175,.416)]],
                colours[i],0,OAK,12 if low else 28)
        start=len(p.pos)
        y=h*.64
        p.bead((x,y,z),(.042,.013,.067),'a28353',0,OAK,7 if low else 14,4)
        p.tube([(x,y,z),(x,y+.016,z-.074),(x,y+.094,z-.217)],[.016,.009,.016],
               'bb9861',0,OAK,6 if low else 9,1 if low else 3)
        swivel(p,start,(x,y,z),yaw=i*1.719+.441)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('deals',3591,618,proxy=True)(deals)
    model('lumber',4224,684,proxy=True)(lambda p,low=False:deals(p,low,True))
    model('roundwood',5273,813,proxy=True)(lengths)
    model('washTub',2487,609,proxy=True)(lambda p,low=False:wash(p,0,0,0,.376,.409,low))
    model('nested',5103,1197,proxy=True)(nested)
    model('hawser',4608,702,proxy=True)(line)
    model('utensils',3021,746,proxy=True)(tools)
    save(sys.argv[-1])
