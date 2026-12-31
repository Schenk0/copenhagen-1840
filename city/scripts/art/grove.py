"""Lime trees trained above head height. The same four leafy shoots
are used as geometry near the viewer and baked in plan for distant rows.
Set BAKE=1 for the orthographic spray sheet, then compress it to WebP."""
import sys,json
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from sewing import *

up=Vector((0,1,0))
def radial(a,r,y):
    return Vector((r*sin(a),y,-r*cos(a)))


def shoot(id):
    """Fold each blade along its midrib. Vary pitch, curl and age
    from the older leaves to the small, pale ones at the ends."""
    leaves,twig=Pattern(id),Pattern(id)
    rng=Random(5197+id)
    r=rng.uniform
    # Six points round each scan in its 320 by 480 cell, in pixels.
    # Cropping transparent corners keeps both render passes inexpensive.
    blades=[
        [(20,353),(165,443),(298,336),(20,99),(152,31),(298,122)],
        [(20,386),(148,462),(297,370),(20,91),(161,27),(297,123)],
        [(16,393),(155,460),(281,420),(16,116),(152,44),(281,123)],
        [(19,331),(153,419),(303,309),(19,125),(159,52),(303,111)],
        [(36,347),(154,422),(275,367),(36,121),(168,28),(275,115)],
        [(20,357),(152,433),(298,370),(20,139),(167,36),(298,138)]
    ]
    def leaf(root,angle,tilt,size,age):
        t=rng.randrange(len(blades))
        u,v=blades[t][1]
        forward=radial(angle,cos(tilt),sin(tilt))
        right=forward.cross(up).normalized()
        normal=right.cross(forward)
        k=r(-1.07,1.07)
        side=right*cos(k)+normal*sin(k)
        lift=side.cross(forward)
        points,uv,shades=[],[],[]
        shade=tint(mix('a9d8e5','fff3ac',age),r(.69,1.12))
        width=r(.302,.411)
        cup=r(.047,.166)
        twist=r(-.173,.173)
        # Set the end of the scanned stem a little inside the twig.
        for col,row in blades[t]:
            x=(col-u)/156
            z=(v-row-19)/463
            y=cup*abs(x)*(.37+.63*z)+z*(twist*x-.05)
            points.append(root+size*(forward*z+side*(width*x)+lift*y))
            uv.append(((t%3+col/320)/3,1-(t//3+row/480)/2))
            shades.append((.68+.32*z)*(1. if x else .92))
        leaves.mesh(points,[(0,1,4,3),(1,2,5,4)],shade,0,0,uv,shades)
    spine=[Vector((r(-.019,.021),r(-.024,.019)+.062*sin(j*.476),-.086*j+r(-.016,.016))) for j in range(11)]
    spine[0].zero()
    twig.tube(spine,[.008-.00064*j for j in range(11)],'835f35',0,0,3,1,False)
    for i,c in enumerate(spine[1:]):
        if i<9:
            angle=(-1)**i*r(.84,1.45)
            reach=r(.339,.445)*(1.-max(0,i-4)*.068)
            tip=c+radial(angle,reach,r(-.143,.136))
            tip.z=max(-.87,tip.z)
            mid=c.lerp(tip,.47)+Vector((.008,r(-.057,.069),-.029))
            twig.tube([c,mid,tip],[.0042,.0027,.0015],'968040',0,0,3,1,False)
            count=[11,14,9,13,16,10,12,11,9][(i+2*id)%9]
            for j in range(count):
                m=(j+r(.041,.938))/count
                b=c.lerp(mid,2*m) if m<.5 else mid.lerp(tip,2*m-1)
                size=r(.092,.149)*(1.-.249*m*m)
                leaf(b,angle+(-1)**j*r(.459,1.646),r(-.65,.71),size,r(.017,.49)+.49*m)
            leaf(tip,angle,r(-.26,.47),r(.068,.102),.88)
        leaf(c,(-1)**(i+1)*r(.47,1.363),r(-.38,.69),r(.081,.138),r(.03,.81))
    leaf(spine[-1],.035,.13,.087,1.)
    return leaves,twig


def bake(dest,shoots):
    """Alpha cutout and unlit colour. All lighting stays dynamic in game."""
    empty()
    leaf_map=Path(__file__).resolve().parents[2]/'assets/trees/leaf.webp'
    def surface(bitmap):
        mat=bpy.data.materials.new('Leaf' if bitmap else 'Tip')
        mat.use_nodes=True
        graph=mat.node_tree
        graph.nodes.clear()
        node=graph.nodes.new
        link=graph.links.new
        out=node('ShaderNodeOutputMaterial')
        tint=node('ShaderNodeVertexColor')
        tint.layer_name='Dye'
        emit=node('ShaderNodeEmission')
        if bitmap:
            tex=node('ShaderNodeTexImage')
            tex.image=bpy.data.images.load(str(leaf_map))
            multiply=node('ShaderNodeMixRGB')
            multiply.blend_type='MULTIPLY'
            multiply.inputs[0].default_value=1
            link(tint.outputs[0],multiply.inputs[1])
            link(tex.outputs[0],multiply.inputs[2])
            link(multiply.outputs[0],emit.inputs[0])
            mask=node('ShaderNodeMixShader')
            clear=node('ShaderNodeBsdfTransparent')
            link(tex.outputs[1],mask.inputs[0])
            link(clear.outputs[0],mask.inputs[1])
            link(emit.outputs[0],mask.inputs[2])
            link(mask.outputs[0],out.inputs[0])
        else:
            link(tint.outputs[0],emit.inputs[0])
            emit.inputs['Strength'].default_value=.159
            link(emit.outputs[0],out.inputs[0])
        return mat
    materials=[surface(True),surface(False)]
    for i,pair in enumerate(shoots):
        for j,part in enumerate(pair):
            obj=part.object('shoot')
            obj.location=(1.16*(i%2-.5),1.16*(.5-i//2)-.472,0)
            obj.data.materials.append(materials[j])
    sc=bpy.context.scene
    bpy.ops.object.camera_add(location=(0,0,3))
    sc.camera=bpy.context.object
    sc.camera.data.type='ORTHO'
    sc.camera.data.ortho_scale=2.32
    sc.view_settings.view_transform='Standard'
    sc.render.engine='CYCLES'
    sc.cycles.samples=6
    sc.cycles.use_denoising=False
    sc.cycles.transparent_max_bounces=24
    sc.render.film_transparent=True
    sc.render.resolution_x=sc.render.resolution_y=1152
    sc.render.resolution_percentage=100
    sc.render.image_settings.file_format='PNG'
    sc.render.image_settings.color_mode='RGBA'
    sc.render.filepath=str(dest.with_suffix('.png'))
    bpy.ops.render.render(write_still=True)


def bole(seed,trunk,wood,distant):
    """Continue the roots up the bole in long flutes. Keep the bark
    unwrap vertical through the swelling at the first forks."""
    crown=Vector((.203,2.638,-.109)) if seed else Vector((-.168,2.449,.057))
    lower=Vector((.067,1.138,-.036)) if seed else Vector((.019,1.262,.055))
    profile=[
        (0,-.243,0,.433,.36),(0,.006,0,.319,.36),
        (.003,.131,0,.243,.29),(.01,.317,.016,.198,.18),
        (lower.x*.67,.689,lower.z*.714,.172,.12),
        (*lower,.168,.099),(*lower.lerp(crown,.56),.163,.086),
        (*crown,.207,.13),(*crown+up*.227,.151,.093)]
    for target,n,smooth in [(trunk,36,3),(wood,12,1)]:
        points,shades,faces,uv=[],[],[],[]
        axes=curve([p[:3] for p in profile],smooth)
        radii=curve([p[3:] for p in profile],smooth)
        for j,(centre,(r,flare)) in enumerate(zip(axes,radii)):
            y=centre.y
            for i in range(n):
                a=-tau*i/n
                k=a+.152*sin(1.812*y+.56*seed)
                ridge=.638*cos(5*k)+.446*sin(7*k+1.949*seed)+.314*sin(3*k-1.942*y)
                rad=r*(1+flare*ridge+.024*cos(11*a+.923*y))
                points.append(centre+radial(a,rad,0))
                shades.append((.59+.42*step(-.05,.614,y))*(.928+.146*ridge))
                if j:
                    corners=[(i,j-1),(i+1,j-1),(i+1,j),(i,j)]
                    faces.append([row*n+col%n for col,row in corners])
                    uv.append([(col/n+.051,axes[row].y*.873) for col,row in corners])
        target.mesh(points,faces,'b1a99c',0,0,shades=shades,uvfaces=uv)
    distant.tube([(0,-.163,0),lower,crown,crown+up*.227],[.241,.173,.181,.143],'a49f97',0,0,5,1,False)
    # Pruning scars. A raised lip folds in over each darker hollow.
    for j in range(6):
        a=2.403*j+.74*seed
        centre=lower.lerp(crown,.237*j-.096)
        width=.044+.019*cos(1.71*a)
        rows,shades=[],[]
        for radius,depth,light in [(1.48,-.043,.63),(1.,.017,.88),(.7,.043,1.),(.5,.041,.72),(.32,.021,.41),(.01,.012,.22)]:
            row=[]
            for i in range(12):
                t=i*tau/12
                l=width*radius*(1+.071*sin(t*4+a))
                row.append(centre+radial(a+l*cos(t)/.164,.164+depth,1.41*l*sin(t)+depth*.36))
                shades.append(light)
            rows.append(row)
        trunk.seam(rows,'b7aa8d',0,0,shades=shades,reverse=True)
    return crown


def skylight(shoots,sprigs):
    """Cast rays through the crown. Leave room inside each six-sided
    outline for the serrations and the open space beside the stem."""
    blades=[]
    for leaves,_ in shoots:
        p=np.array(leaves.pos).reshape(-1,6,3)[:,[0,1,2,5,4,3],:]
        blades.append((.94*p+.06*p.mean(axis=1,keepdims=True)).reshape(-1,3))
    # Pattern stores Blender axes. The second component follows the twig.
    points=np.concatenate([blades[i]@np.array([side,stem,lift])+base
                           for i,base,side,stem,lift in sprigs])
    field=BVHTree.FromPolygons(points,np.arange(len(points)).reshape(-1,6))
    rays=[radial(k*2.39996,sqrt(1-y*y),y) for k in range(64) for y in [(k+.5)/64]]
    for i,base,side,stem,lift in sprigs:
        p=base+stem*.548
        yield sum(field.ray_cast(p,d,4.23)[0] is None for d in rays)/len(rays)


def tree(shoots,seed):
    rng=Random(seed+1708)
    r=rng.uniform
    trunk,wood,distant=[Pattern(seed) for _ in range(3)]
    clumps,crown=Pattern(seed),Pattern(seed)
    sprigs=[]
    def branch(points,radii,c,n=8,detail=2,far=False):
        trunk.tube(points,radii,c,0,0,n,detail,False)
        wood.tube(points,radii,c,0,0,max(3,n//2),1,False)
        if far:
            pick=[0,len(points)//2,-1]
            distant.tube([points[j] for j in pick],[radii[j] for j in pick],c,0,0,4,1,False)

    # Above a broad root plate divide the trunk into six crooked
    # leaders. The old lower boughs bow out, their youngest tips turn up.
    fork=bole(seed,trunk,wood,distant)
    for j in range(7):
        a=j*tau/7+r(-.176,.176)
        reach=r(.481,.784)
        branch([radial(a,.127,r(.31,.539)),radial(a+.072,.226,.103),
                radial(a,reach*.669,.024),radial(a-.211,reach,-.119)],
               [.042,r(.076,.124),.061,.014],'776c53',8,3)
    # Angle, clear height, horizontal reach and sweep.
    leaders=[
        [(.16,2.77,1.42,.34),(1.54,2.49,1.472,-.24),(2.78,2.71,1.436,.241),
         (3.85,2.14,1.46,-.24),(5.15,2.91,1.26,-.357),(4.53,3.294,.381,-1.47)],
        [(.67,2.96,1.04,-.27),(1.81,2.73,1.138,.19),(3.25,2.38,1.21,.24),
         (4.28,3.1,1.077,-.21),(5.71,2.39,1.109,.16),(1.25,3.581,.378,-1.26)]
    ]
    for j,(a,h,w,turn) in enumerate(leaders[seed]):
        base=fork+up*(.078*j-.203)
        knots=[base]
        for k in range(1,6):
            t=k/5
            width=w*pow(t,.76)+r(-.139,.137)
            knots.append(base+radial(a+turn*t+r(-.162,.166),width,h*t+r(-.122,.141)))
        branch(knots,[.118,.096,.071,.058,.045,.028],'aaa394',11,3,True)
        for k,start in enumerate(knots[1::2]):
            s=(-1)**k
            spread=r(.48,.97) if j!=5 else r(.87,1.97)
            angle=a+turn*(k+.5)/3+s*spread
            rise=r(.27,.871) if j!=5 else r(.17,.48)
            reach=r(1.147,1.539)-.358*k
            elbow=start+radial(angle-.31*s,.37*reach,rise*.613)
            wrist=start+radial(angle+.07*s,.77*reach,rise*.692)
            end=start+radial(angle,reach,rise)
            branch([start,elbow,wrist,end],[.061-.014*k,.044-.009*k,.024,.011],'a69b86',7,3)
            for m,root in enumerate([elbow,wrist,end]):
                sign=(-1)**m*s
                az=angle+sign*r(.463,1.25)
                collar=root+radial(az-.2*sign,r(.124,.251),r(-.101,.2))
                toe=root+radial(az,r(.279,.543),r(-.204,.419))
                branch([root,collar,toe],[.019,.011,.005],'99876b',5,2)
                for q in range(4 if m==2 else 3):
                    origin=[toe,collar,root,toe][q]
                    phi=az+q*1.72+r(-.46,.49)
                    rise=(origin.y-4.39)*.261+r(-.931,.923)
                    direction=radial(phi,r(.59,1.034),rise).normalized()
                    right=direction.cross(up).normalized()
                    tilt=r(-1.518,1.519)
                    side=right*cos(tilt)+right.cross(direction)*sin(tilt)
                    size=r(.917,1.297)
                    sprigs.append((rng.randrange(len(shoots)),origin,side*size,direction*size,side.cross(direction)*size))

    # New shoots on the old wood below the first fork.
    for j in range(4):
        a=.37+j*2.773
        origin=fork+radial(a,.114,-.34+.174*j)
        direction=radial(a,.88,.57).normalized()
        side=direction.cross(up).normalized()
        size=r(.327,.583)
        sprigs.append((j,origin,side*size,direction*size,side.cross(direction)*size))

    instances=sprays(shoots,sprigs,r,clumps,crown)
    for obj,name in [(trunk,'stem'),(wood,'wood'),(clumps,'spray'),(distant,'post'),(crown,'crown')]:
        materialize(obj,name+str(seed))
    return instances


def sprays(shoots,sprigs,r,clumps,crown,upper=None):
    # Fit the opaque part of each orthographic shot. The lower edge
    # includes the wood even when the first blade starts some way up.
    windows=[]
    for leaves,twig in shoots:
        xy=np.array(leaves.pos+twig.pos)[:,:2]
        windows.append((xy.min(axis=0)-.014,xy.max(axis=0)+.014))
    instances=[]
    for (id,base,side,stem,lift),sky in zip(sprigs,skylight(shoots,sprigs)):
        shade=tint(mix('a9ccbd','f6e5ad',r(.1,.83)),(.586+.913*sky)*r(.83,1.19))
        # Reuse the four shoot meshes. Store a local basis, root and dye
        # instead of duplicating their vertex buffers on disk.
        values=(*base,*side,*lift,*-stem,*shade)
        high=upper and base.y>=upper[0]
        if not high:
            instances.append([id,*[round(x,4) for x in values]])
        (left,bottom),(right,top)=windows[id]
        for target,detail in [(clumps,True),(crown,False)]:
            v,uv=[],[]
            for y in (bottom,top):
                for x in ([left,0,right] if detail else [left,right]):
                    u=.5+x/1.16
                    t=(y+.108)/1.16
                    bend=.016-.298*abs(u-.5)+.216*t*(u-.269)
                    v.append(base+stem*y+side*x+lift*bend)
                    uv.append(((id%2+u)*.5,1-(id//2+1-t)*.5))
            faces=[(0,1,4,3),(1,2,5,4)] if detail else [(0,1,3,2)]
            target.mesh(v,faces,shade,0,0,uv)
            if detail and high:
                upper[1].mesh(v,faces,shade,0,0,uv)
    return instances


def materialize(obj,name):
    m=obj.object(name)
    m.data.uv_layers.remove(m.data.uv_layers['Part'])
    print(m.name,len(m.data.vertices),'vertices')


if __name__=='__main__':
    dest=Path(sys.argv[-1])
    shoots=[shoot(i) for i in range(4)]
    if os.getenv('BAKE'):bake(dest,shoots)
    empty()
    for i,(leaves,twig) in enumerate(shoots):
        materialize(leaves,'blade'+str(i))
        materialize(twig,'twig'+str(i))
    dest.with_suffix('.json').write_text(json.dumps([tree(shoots,i) for i in range(2)],separators=(',',':')))
    export(dest)
