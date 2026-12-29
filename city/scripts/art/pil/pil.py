"""One old waterside pollard. In the game's coordinates +X is the lake."""
import json
from pathlib import Path
import sys
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from grove import bake, materialize, radial, skylight, up
from sewing import Pattern, Random, Vector, cos, curve, empty, export, mix, sin, tau, tint


def shoot(seed):
    """Narrow pointed leaves alternately down a limber wand. The six
    vertices fold along the pale midrib of a scan in the existing atlas."""
    rng=Random(319+seed)
    r=rng.uniform
    blade,twig=Pattern(seed),Pattern(seed)
    def leaf(root,a,length,age):
        tile=rng.randrange(6)
        tilt=r(-.48,.61)
        along=radial(a,cos(tilt),sin(tilt))
        right=along.cross(up).normalized()
        roll=r(-1.07,1.31)
        side=cos(roll)*right+sin(roll)*right.cross(along)
        across=side.cross(along)
        width=r(.084,.145)
        points,uv=[],[]
        for x,t in [(-.72,.167),(0,-.013),(.72,.167),(-.98,.545),(0,1),(.98,.545)]:
            curl=.052*abs(x)-t*t*.106
            points.append(root+length*(along*t+side*(width*x)+across*curl))
            uv.append(((tile%3+.5+.324*x)/3,1-(tile//3+.879-.764*t)/2))
        shade=tint(mix('96c4ed','ecf3c1',age),r(.794,1.133))
        blade.mesh(points,[(0,1,4,3),(1,2,5,4)],shade,0,0,uv,[.791,.71,.911,.893,1.,.992])
    spine=[Vector((.037*sin(seed+j*.44),.102*sin(j*.47),-.09*j)) for j in range(11)]
    spine[0].zero()
    twig.tube(spine,[.007-.00052*i for i in range(11)],'88724b',0,0,3,1,False)
    for i,base in enumerate(spine[1:]):
        if i<9:
            a=(-1)**i*r(.732,1.469)
            tip=base+radial(a,r(.214,.395)*(1-.056*i),r(-.146,.135))
            tip.z=max(-.874,tip.z)
            mid=base.lerp(tip,.5)+Vector((.011,r(-.028,.051),-.022))
            twig.tube([base,mid,tip],[.0036,.0023,.0011],'a98151',0,0,3,1,False)
            for k in range(10):
                t=(k+r(0,.57))*.1
                node=base.lerp(mid,2*t) if t<.5 else mid.lerp(tip,2*t-1)
                leaf(node,a+(-1)**k*r(.517,1.16),r(.097,.168)*(1-t*.26),r(0,.382)+.61*t)
            leaf(tip,a,.113,.842)
        leaf(base,(-1)**(i+1)*r(.364,1.361),r(.086,.135),r(.132,.79))
    leaf(spine[-1],.171,.116,1.)
    return blade,twig


def pollard(trunk,wood,post):
    """Ridged bark flares at the roots and bunches around old pruning cuts."""
    profile=[(0,-.162,0,.356),(.007,.061,0,.273),(.034,.32,-.027,.192),
             (.129,.804,-.048,.173),(.178,1.162,-.022,.19),(.364,1.577,.03,.164),
             (.49,1.834,.045,.244),(.566,1.986,.046,.362),(.641,2.117,.027,.328),
             (.62,2.216,.026,.188),(.63,2.157,.034,.02)]
    for target,n,smooth in [(trunk,36,3),(wood,13,1),(post,6,1)]:
        rows,shades,uv=[],[],[]
        for x,y,z,radius in curve(profile,smooth):
            row=[]
            for j in range(n):
                a=-tau*j/n
                k=a-.181*y+.223*sin(y*3.71)
                grain=.076*cos(k*5)+.058*sin(k*9)+.029*cos(k*13)
                l=radius*(1+grain*(1+.68*abs(y-1)))
                row.append(Vector((x,y+grain*l,z))+radial(a,l,0))
                shades.append((.686+.77*grain) if y<.27 else .926+.863*grain)
                uv.append((1.13*j/n,y*.721))
            rows.append(row)
        target.seam(rows,'958e79',0,0,uv=uv,shades=shades)
    for i in range(8):
        a=i*tau/8
        root=[radial(a,.104,.451),radial(a-.094,.218,.142),radial(a,.413,.023),radial(a+.37,.711,-.11)]
        trunk.tube(root,[.049,.101,.063,.009],'756344',0,0,8,2,False)
    head=Vector((.574,2.066,.038))
    for j in range(9):
        a=j*2.4
        bud=head+radial(a,.248,.099*sin(3.47*a))
        trunk.bead(bud,(.11,.135,.12),'897562',0,0,9,6)
        if j%2==0:
            end=bud+radial(a,.177,.085)
            axis=(end-bud).normalized()
            trunk.tube([bud,bud.lerp(end,.81),end],[.113,.091,.069],'ac9479',0,0,9,2,False)
            trunk.tube([end-axis*.006,end+axis*.006],[.07,.049],'d0a56c',0,0,9)
            trunk.tube([end,end+axis*.009],[.034,.029],'4d3723',0,0,9)
    return head


def tree(shoots):
    rng=Random(1734)
    r=rng.uniform
    trunk,wood,post,spray,crown=[Pattern(i) for i in range(5)]
    head=pollard(trunk,wood,post)
    placements=[]
    def sprig(p,az,upward,size):
        axis=radial(az,r(.37,.791),upward).normalized()
        right=axis.cross(up).normalized()
        roll=r(-1.383,1.383)
        side=right*cos(roll)+right.cross(axis)*sin(roll)
        placements.append((rng.randrange(4),p,side*size,axis*size,side.cross(axis)*size))
    # Keep the older, bowed limbs on the water side. The central shoots
    # rise above the lighter ends that hang down in broken groups.
    leaders=[(2.951,2.821,-.437,1.14),(1.392,4.76,-1.529,.317),
             (.584,3.911,-2.337,.892),(-1.125,4.127,-1.348,.528),
             (-1.41,4.884,.573,.213),(-.521,3.727,2.353,.713),
             (1.133,4.427,1.591,.635),(2.661,3.681,1.304,.96),
             (1.982,4.317,-.114,.552),(-.442,5.67,-.451,.193)]
    for i,(dx,y,dz,arch) in enumerate(leaders):
        a=2.38*i
        origin=head+radial(a,.148,r(-.125,.059))
        end=head+Vector((dx,y-head.y,dz))
        knots=[origin]
        for j in range(1,6):
            t=j/5
            kink=radial(a+1.713*j,r(.038,.157),arch*4*t*(1-t))
            knots.append(origin.lerp(end,t)+kink)
        radii=[.102,.077,.064,.043,.024,.008]
        trunk.tube(knots,radii,'b39d76',0,0,9,3,False)
        wood.tube(knots,radii,'ac9776',0,0,4,1,False)
        post.tube(knots[0:5:2],[.098,.057,.024],'a28b67',0,0,3,1,False)
        for j,p in enumerate(knots[2:]):
            water=p.x>1.68 and p.y<4.64
            az=a+2.68*j
            tip=p+radial(az,r(.546,.987),r(-.522,-.019) if water else r(-.207,.486))
            elbow=p.lerp(tip,.52)+radial(az+1.4,.103,.154)
            branch=[p,elbow,tip]
            trunk.tube(branch,[.031,.017,.007],'afa16f',0,0,5,2,False)
            wood.tube(branch,[.029,.017,.005],'998960',0,0,3,1,False)
            for k,root in enumerate([elbow,tip,tip,p]):
                drop=r(-1.593,-.773) if water else r(-1.21,.66)
                if root.y>4.384 and k>1:drop=r(.237,1.316)
                sprig(root,az+k*1.562,drop,r(.914,1.304))
            if water:
                whip=tip+radial(az,.263,-.716)
                trunk.tube([tip,whip],[.009,.004],'a18858',0,0,4,1,False)
                wood.tube([tip,whip],[.008,.003],'998057',0,0,3,1,False)
                sprig(whip,az+.242,-1.591,min(1.11,whip.y-.173))
    for i in range(5):
        sprig(head+radial(i*2.4,.17,-.193),i*2.4,.458,r(.426,.831))

    transforms=[]
    for (id,root,side,axis,lift),sky in zip(placements,skylight(shoots,placements)):
        dye=tint(mix('b6dbf3','eee3b1',r(.05,.81)),(.663+sky*.827)*r(.85,1.15))
        values=(*root,*side,*lift,*-axis,*dye)
        transforms.append([id,*[round(x,4) for x in values]])
        for obj,columns in [(spray,[-.479,0,.479]),(crown,[-.479,.479])]:
            points,uv=[],[]
            for y in (-.011,1.043):
                for x in columns:
                    # The centre of each shoot starts on its branch.
                    bend=(.047*y-.32*abs(x) if obj==spray else -.092*y)+.087*y*x
                    points.append(root+side*x+axis*y+lift*bend)
                    uv.append(((id%2+.5+x/1.16)*.5,1-(id//2+1-(y+.108)/1.16)*.5))
            faces=[(0,1,4,3),(1,2,5,4)] if len(columns)==3 else [(0,1,3,2)]
            obj.mesh(points,faces,dye,0,0,uv)
    for obj,name in [(trunk,'stem'),(wood,'wood'),(post,'post'),(spray,'spray'),(crown,'crown')]:
        materialize(obj,name+'2')
    return transforms


dest=Path(sys.argv[-1]).resolve()/'pil.glb'
shoots=[shoot(i) for i in range(4)]
bake(dest,shoots)
empty()
for i,(blades,twigs) in enumerate(shoots):
    materialize(blades,'pilblade'+str(i))
    materialize(twigs,'piltwig'+str(i))
dest.with_suffix('.json').write_text(json.dumps(tree(shoots),separators=(',',':')))
export(dest)
