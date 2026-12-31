"""Søerne in June. Model in metres, with Y up, for the lake bank shader."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from sewing import Pattern, Vector, bpy, cos, sin, tau, mix, empty


def reach(angle,rise=0,radius=1):
    return Vector((radius*cos(angle),rise,radius*sin(angle)))


def tube(p,start,end,profile,colour,sides=3):
    verts,faces,shade=[],[],[]
    for i,(t,radius,value) in enumerate(profile):
        for j in range(sides):
            verts.append(start.lerp(end,t)+reach(j*tau/sides,0,radius))
            shade.append(value)
            if i:
                a=(i-1)*sides+j
                b=(i-1)*sides+(j+1)%sides
                faces.append((a,a+sides,b+sides,b))
    p.mesh(verts,faces,colour,0,0,shades=shade)


def blade(p,at,a,h,spread,w,colour,fold=.17,twist=.26):
    """The blade turns in the wind and curls over at the tip."""
    verts,shade=[],[]
    for t,scale,gain in ((0,.81,.41),(.49,1,.76),(.817,.637,.94)):
        centre=at+reach(a,h*t-fold*t**4,spread*t**1.87)
        side=reach(a+tau/4+t*twist,0,w*scale)
        verts.extend([centre-side,centre+side])
        shade.extend([gain*.81,gain])
    verts.append(at+reach(a,h-fold,spread))
    p.mesh(verts,[(0,1,3,2),(2,3,5,4),(4,5,6)],colour,0,0,shades=shade+[1.])


def tagror(p):
    # No purple panicles yet. Fresh leaves alternate along each jointed
    # stem, with the old broken straw remaining at the water's edge.
    r=p.random.uniform
    for i in range(6):
        a=i*2.4
        base=reach(a,-.087,r(.056,.548))
        h=r(1.19,1.96)
        crown=base+reach(a,h,r(.109,.362))
        tube(p,base,crown,[(0,.013,.27),(1,.005,.93)],'43531a')
        for k in range(6):
            axis=a+k*tau/2+r(-.398,.398)
            neck=base.lerp(crown,.33+.131*k)
            spread=r(.379,.519)*(1-.073*k)
            green=mix('15290d','495b21',r(0,1))
            blade(p,neck,axis,r(.211,.319),spread,r(.014,.022),green,
                  r(.158,.378)*(1-.177*k),r(-1,1))
    for i in range(5):
        a=i*2.4
        base=reach(a,-.095,r(.206,.627))
        crown=base+reach(a,r(.373,1.13),r(.047,.368))
        tube(p,base,crown,[(0,.009,.36),(1,.005,.93)],'95632d')


def dunhammer(p):
    r=p.random.uniform
    for j in range(3):
        base=reach(2.4*j,-.08,r(.08,.27))
        a=r(0,tau)
        for i in range(7):
            angle=a+2.4*i
            blade(p,base+reach(angle,0,r(.02,.068)),angle,r(1.17,2.1),
                  r(.056,.41),r(.009,.016),mix('1c300a','454b10',r(0,1)),
                  r(.03,.31),r(-1.7,1.7))
        if j==2:continue
        neck=base+reach(a,1.923-.348*j,r(.083,.32))
        tube(p,base,neck,[(0,.013,.24),(1,.007,.98)],'686323')
        top=neck+(neck-base)*.181
        tube(p,neck,top,[(0,.007,.48),(.038,.021,.72),(.541,.022,1),(.59,.013,1.1)],
             '46230d' if j==0 else '766221',6)
        tube(p,neck,top,[(.587,.011,.64),(.761,.01,.9),(1,.002,.87)],'bf882d',5)


def bloom(p,at,a,k):
    # Three broad yellow falls, each with a little amber mark at
    # the throat, alternate with three small upright standards.
    for j in range(3):
        t=a+j*tau/3
        def v(x,y,z):
            return at+k*(reach(t,y,x)+reach(t+tau/4,0,z))
        p.mesh([v(0,0,0),v(.024,.022,-.012),v(.024,.022,.012),
                v(.048,.011,-.023),v(.051,.014,.021),v(.059,-.014,-.017),
                v(.057,-.016,.016),v(.054,-.031,0)],
               [(0,2,1),(1,2,4,3),(3,4,6,5),(5,6,7)],'ffc315',0,0,
               shades=[.46,.86,.97,1,.94,.88,.92,.79])
        p.mesh([v(.014,.016,0),v(.03,.022,-.006),v(.043,.019,0),v(.03,.023,.005)],
               [(0,1,2,3)],'ad5805',0,0)
        blade(p,at,t+.978,.047*k,.019*k,.009*k,'f7c82b',.01,.26)


def guliris(p):
    r=p.random.uniform
    for j in range(4):
        a=j*2.4
        foot=reach(a,-.065,r(.07,.255))
        for i in range(7):
            # The swords rise in a nearly flat fan.
            angle=a+i*tau/2+r(-.21,.21)
            blade(p,foot+reach(angle,0,.011*i),angle,r(.81,1.056)-i*.056,
                  .067+.043*i,r(.014,.02),mix('1d390d','476317',r(0,1)),
                  .017+.02*i,r(-.65,.65))
        if j==2:continue
        head=foot+reach(a,.94-.074*j,r(.063,.174))
        tube(p,foot,head,[(0,.009,.23),(1,.006,1)],'426409')
        bud=head+reach(a,-.091,.082)
        tube(p,foot.lerp(head,.673),bud,[(0,.005,.82),(1,.004,1)],'526910')
        blade(p,bud,a,.114,.044,.012,'729126',.014)
        blade(p,head,a+2.6,.083,.045,.009,'899329',.021)
        bloom(p,head,a,r(.9,1.17))
        if j==1:bloom(p,bud,a+1.714,.89)


def hestehov(p):
    # After the flowers, heart-shaped leaves rise on hollow stalks.
    # A paler inner ring picks up the ribs of each folded lamina.
    r=p.random.uniform
    half=[(-.25,.04),(-.618,.287),(-.456,.618),(-.12,.899),
          (.292,1.03),(.667,.91),(1.156,.737),(1.383,.278)]
    outline=[*half,(1.572,0),*((u,-v) for u,v in reversed(half))]
    n=len(outline)
    for j in range(5):
        a=j*2.4
        foot=reach(a,-.301,.034)
        hub=reach(a,r(.326,.612),r(.09,.284))
        tube(p,foot,hub,[(0,.018,.34),(1,.009,.88)],'53451b')
        scale=r(.161,.253)
        rise=r(-.39,.57)
        skew=r(-.448,.485)
        points,shades,faces=[hub],[.82],[]
        def vertex(x,z,y,light):
            drop=.248*x*x+.312*z*z
            delta=reach(a,rise*x+skew*z+y-drop,x)+reach(a+tau/4,0,z)
            points.append(hub+scale*delta)
            shades.append(light)
        for k,(u,v) in enumerate(outline):
            # Alternating ridges continue into the toothed margin.
            h=k%2
            vertex(.48*u,.48*v,.142*h,.641+.372*h)
            length=r(.89,1.024)
            vertex(length*u,length*v,.13*h,r(.479,.857)+.16*h)
            x,z=outline[(k+1)%n]
            vertex(.416*(u+x),.416*(v+z),.072,r(.53,.829))
            i=3*k+1
            q=3*((k+1)%n)+1
            faces.extend([(0,i,q),(i,i+1,i+2,q),(q,i+2,q+1)])
        p.mesh(points,faces,mix('102409','304518',r(0,1)),0,0,shades=shades)
    for k in range(8):
        a=k*2.4
        blade(p,reach(a,-.268,r(.053,.133)),a,r(.491,.748),r(.21,.428),
              r(.009,.015),'536022',.173)


empty()
for i,model in enumerate([tagror,dunhammer,guliris,hestehov]):
    pattern=Pattern(18400610+i)
    model(pattern)
    # The bank descends steeply through the outside blades. Draw their
    # buried ends in towards the crown of the plant like a rhizome.
    if model==guliris:
        pattern.pos=[(x*.35,z*.35,y-.387) if abs(y+.065)<1e-5 else (x,z,y) for x,z,y in pattern.pos]
    item=pattern.object(model.__name__,rays=12)
    item.data.calc_loop_triangles()
    print(item.name,len(item.data.loop_triangles),'triangles')
bpy.ops.export_scene.gltf(filepath=str(Path(sys.argv[-1]).resolve()/'marsh.glb'),export_format='GLB',
                          export_normals=True,export_texcoords=False,export_animations=False,
                          export_vertex_color='ACTIVE')
