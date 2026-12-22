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
    """Alternate, serrated leaves, cupped around a bent midrib."""
    leaves,twig=Pattern(id),Pattern(id)
    rng=Random(5197+id)
    r=rng.uniform
    def leaf(root,angle,tilt,size,bright):
        t=rng.randrange(6)
        forward=radial(angle,cos(tilt),sin(tilt))
        right=forward.cross(up).normalized()
        normal=right.cross(forward)
        k=r(-.88,.88)
        side=right*cos(k)+normal*sin(k)
        lift=side.cross(forward)
        points,uv,shades=[],[],[]
        shade=tint(mix('90dee0','ffdead',r(.06,.89)),bright*r(.68,1.14))
        d=r(-.22,.04)
        for i,z in enumerate([0,.53,1.]):
            for x in [-1,0,1]:
                y=d*z*z+.077*abs(x)*(.56 if i==0 else 1.)
                points.append(root+size*(forward*z+side*(.35*x)+lift*y))
                uv.append(((t%3+.5+.487*x)/3,1-(t//3+.98-.965*z)/2))
                shades.append((.78+.22*z)*(1. if x else .92))
        leaves.mesh(points,[(i,i+1,i+4,i+3) for i in [0,1,3,4]],shade,0,0,uv,shades)
        # A continuous petiole remains visible where alpha coverage on
        # the scanned stem falls away against the sky.
        end=root+size*(forward*.224+lift*d*.121)
        w=side*.00137
        twig.mesh([root-w,root+w,end+w*.67,end-w*.67],[(0,1,2,3)],'a89a50',0,0)
    spine=[Vector((r(-.024,.024) if j else 0,r(-.027,.023)+.06*sin(j*.442),-.091*j)) for j in range(10)]
    spine[0].y=0
    twig.tube(spine,[.008-.00069*j for j in range(10)],'775c32',0,0,3,1,False)
    for i,c in enumerate(spine[1:]):
        if i<7:
            angle=(-1)**i*r(.68,1.32)
            t=r(.297,.451)*(1.-max(0,i-3)*.06)
            tip=c+radial(angle,t,r(-.082,.071))
            tip.z=max(-.847,tip.z)
            mid=c.lerp(tip,.47)+Vector((.008,r(-.063,.052),-.014))
            twig.tube([c,mid,tip],[.0042,.0027,.0015],'968040',0,0,3,1,False)
            for j in range(7):
                m=j/6
                b=c.lerp(mid,2*m) if m<.5 else mid.lerp(tip,2*m-1)
                leaf(b,angle+(-1)**j*r(.51,1.37),r(-.54,.56),r(.114,.162),.83+.18*m)
            leaf(tip,angle,r(-.273,.473),r(.11,.144),1.)
        for k in range(2 if i>=6 else 1):
            leaf(c,(-1)**(i+k+1)*r(.47,1.296),r(-.33,.61),r(.119,.155),1.)
    leaf(spine[-1],.035,.13,.129,1.)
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


def tree(shoots,seed):
    rng=Random(seed+1708)
    r=rng.uniform
    trunk,wood,distant=[Pattern(seed) for _ in range(3)]
    clumps,crown=Pattern(seed),Pattern(seed)
    instances=[]
    def branch(points,radii,c,n=8,detail=2,far=False):
        selected=[0,len(points)//2,-1]
        trunk.tube(points,radii,c,0,0,n,detail,False)
        if n>3:wood.tube(points,radii,c,0,0,max(3,n//2),1,False)
        if far:distant.tube([points[j] for j in selected],[radii[j] for j in selected],c,0,0,4,1,False)
    def sprig(base,axis,size):
        direction=axis.normalized()
        right=direction.cross(up).normalized()
        lift=right.cross(direction)
        tilt=r(-1.415,1.414)
        side=right*cos(tilt)+lift*sin(tilt)
        normal=side.cross(direction)
        tip=base+direction*size
        outer=(tip-Vector((0,5.313,0))).length
        light=.537+.426*step(.591,2.284,outer)+.074*(tip.y-5.3)
        shade=tint(mix('aed3ac','eee3b1',r(0,1)),light*r(.835,1.244))
        id=rng.randrange(len(shoots))
        # Reuse the four shoot meshes. Store a local basis, root and dye
        # instead of duplicating their vertex buffers on disk.
        values=(*base,*(side*size),*(normal*size),*(-direction*size),*shade)
        instances.append([id,*[round(x,4) for x in values]])
        for target,detail in [(clumps,True),(crown,False)]:
            v,uv=[],[]
            for y in (0,1):
                for x in ([0,.5,1] if detail else [0,1]):
                    v.append(base+size*(direction*(y*1.16-.108)+side*((x-.5)*1.16)+normal*(.106 if x==.5 else -.031)))
                    uv.append(((id%2+x)*.5,1-(id//2+1-y)*.5))
            target.mesh(v,[(0,1,4,3),(1,2,5,4)] if detail else [(0,1,3,2)],shade,0,0,uv)
    # The trunk broadens into the old roots and into a fork. Keep the
    # centre clear under the crown, as in the prints of the Børsen ramp.
    tree=[Vector((0,-.243,0)),Vector((0,.017,0)),Vector((.018,.265,-.019)),
          Vector((.054,.997,-.071)),Vector((.027,1.911,-.043)),Vector((-.058,2.447,-.007)),
          Vector((-.086,2.808,.051)),Vector((.102,3.717,.075)),Vector((.184,4.646,-.086)),
          Vector((.111,5.409,-.035)),Vector((-.102,6.382,.004)),Vector((-.077,6.997,.169))]
    if seed%2:
        for i,p in enumerate(tree):
            p.x+=.094*sin(i*.527)
            p.z-=.015*i
    branch(tree,[.279,.207,.169,.133,.136,.154,.146,.119,.086,.061,.041,.013],'868284',16,3,True)
    for j in range(10):
        a=j*2.412+r(-.17,.17)
        v=r(.367,.65)
        branch([radial(a,.113,r(.19,.494)),radial(a-.054,.173,.092),
                radial(a,v*.696,.007),radial(a+.13,v,-.124)],
                [.036,r(.053,.081),.042,.016],'767173',9,3)
    for j in range(12):
        h=r(.341,3.454)
        p=min(tree,key=lambda v:abs(v.y-h)).copy()
        p.y=h
        a=r(0,tau)
        k=r(.019,.053)
        spot=p+radial(a,.124,0)
        trunk.bead(spot,(k,k*r(1.13,1.91),k),'727571',0,0,9,6)
    for j in range(15):
        t=j/14
        a=j*2.403+r(-.18,.18)
        at=5.1+5.33*t
        base=tree[int(at)].lerp(tree[int(at)+1],at%1.)
        l=(1.014+.537*sin(pi*(t+.052)))*r(.833,1.095)
        rise=lerp(r(.987,1.62),r(.231,.645),t)
        goal=base+radial(a,l,rise)
        drift=r(-.263,.282)
        elbow=base+radial(a+drift,l*.433,rise*.539)
        bud=base.lerp(elbow,.364)+radial(a+1.533,.091,-.071)
        curl=elbow.lerp(goal,.527)+radial(a-1.28,-.133,.054)
        thick=lerp(.087,.033,t)*r(.67,1.)
        branch([base,bud,elbow,curl,goal],[thick,thick*.857,thick*.667,thick*.432,.011],'8a827e',9,3,j<12)
        for n in range(5):
            arm=[bud,elbow,elbow.lerp(curl,.572),curl,goal][n]
            angle=a+r(.482,1.259)*(-1)**(n+j)
            length=r(.323,.752) if n!=4 else .246
            b=arm+radial(angle,length,r(-.227,.472)+t*.11)
            joint=arm.lerp(b,.533)+radial(angle-1.29,.043,.049)
            branch([arm,joint,b],[.022,.014,.006],'796a58',5,1)
            for v in range(2+(n==4)):
                phi=lerp(a,angle,.473)+r(.33,1.05)*(-1)**v if v<2 else angle
                anchor=b if v!=1 else joint
                dy=(-.333+.424*t+.422*t*t)+r(-.436,.535)+(.547 if v==2 else 0)
                spread=.468+.531*sin((.128+.856*t)*pi)
                d=radial(phi,spread,dy)
                sprig(anchor,d,r(.857,1.216))
    for obj,name in [(trunk,'stem'),(wood,'wood'),(clumps,'spray'),(distant,'post'),(crown,'crown')]:
        materialize(obj,name+str(seed))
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
