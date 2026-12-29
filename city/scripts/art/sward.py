"""Small flowering colonies, then four side views of the same stems in long grass."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from sewing import Pattern, Vector, bpy, cos, sin, tau, mix, empty


def across(angle,rise=0,radius=1):
    return Vector((radius*cos(angle),rise,radius*sin(angle)))


def strip(p,a,b,c,side,colour,tip=.6,light=(.34,.83,1.)):
    # The last triangle of each grass leaf twists towards the light.
    q=side*tip
    p.mesh([a-side,a+side,b-q,b+q,c],[(0,1,3,2),(2,3,4)],colour,0,0,
           shades=[light[0],light[0],light[1],light[1],light[2]])


def tuft(p,foot,h,stems):
    """Folded leaves, a bent stem, then small irregular knots of flowers."""
    r=p.random.uniform
    a=r(0,tau)
    for i in range(stems):
        az=a+i*2.39996
        root=foot+across(az,0,r(.01,.106))
        w=across(az+tau/4,0,r(.0022,.0038))
        lean=across(az,r(.71,1.),r(.061,.368))*h
        neck=root+lean*.49+across(az,0,.042)
        tip=root+lean
        strip(p,root,neck,tip+lean*.046,w,'415122',.71)
        strip(p,root,neck,tip+lean*.046,across(az,0,.0029),'445527',.87)
        strip(p,neck,neck+lean*.21,neck+lean*.31+across(az,0,.131),w*2,'324714')
        colour=mix('404920','bb8758',r(.05,.91))
        for j in range(4):
            node=neck.lerp(tip+lean*.046,.476+.158*j)
            f=az+j*2.19
            end=node+across(f,r(.045,.078),.047-.014*j)
            strip(p,node,node.lerp(end,.64),end,across(f+tau/4,0,r(.001,.002)),colour,5.7,(.32,.68,1.))
    for j in range(16):
        az=a+j*2.4
        root=foot+across(az,0,r(.023,.132))
        size=h*r(.138,.642)
        reach=r(.139,.647)*size
        leaf=mix('222e0c','526023',r(0,1))
        if r(0,1)<.122:leaf='645321'
        strip(p,root,root+across(az,size*.64,.21*reach),root+across(az,size-reach*.45,reach),
              across(az+tau/4,0,r(.005,.014)),leaf)


def clover(p):
    r=p.random.uniform
    for i in range(23):
        a=i*2.4
        base=across(a,-.008,r(.022,.243))
        bud=i%4==0
        head=base+across(a,r(.164,.231) if bud else r(.072,.139),r(.013,.073))
        strip(p,base,base.lerp(head,.53),head,across(a+tau/4,0,.0021),'485023')
        if bud:
            # Corolla of upright flowers over the pinkish spent lower ones.
            for j in range(12):
                f=a+2.4*j
                mid=head+across(f,.0019*j,.016-.00056*j)
                top=mid+across(f,.0023*j-.008,.005)
                strip(p,head,mid,top,across(f+tau/4,0,.007),
                      mix('a06056','fffad8',min(1,j*.29)),1.24,(.32,.877,1.))
        else:
            for j in range(3):
                f=a+j*tau/3
                edge=across(f+tau/4,0,.016)
                middle=head+across(f,.016,.027)
                tip=head+across(f,.018,.042)
                p.mesh([head,middle-edge,middle+edge,tip-edge*.61,tip+edge*.61,middle+Vector((0,.005,0))],
                       [(0,1,5),(0,5,2),(1,3,5),(2,5,4),(5,3,4)],'3c591f',0,0,
                       shades=[.2,.7,.54,.44,.49,1.31])


def bake(path):
    empty()
    mat=bpy.data.materials.new('Grass')
    mat.use_nodes=True
    g=mat.node_tree
    g.nodes.clear()
    dye=g.nodes.new('ShaderNodeVertexColor')
    dye.layer_name='Dye'
    emit=g.nodes.new('ShaderNodeEmission')
    out=g.nodes.new('ShaderNodeOutputMaterial')
    g.links.new(dye.outputs[0],emit.inputs[0])
    g.links.new(emit.outputs[0],out.inputs[0])
    for i in range(4):
        p=Pattern(1806+317*i)
        r=p.random.uniform
        for j in range(57):
            x=r(-.467,.467)
            rise=.88+.16*sin(8*x+i)+.14*cos(22*x-3*i)
            h=r(.352,.647)*rise*(1-2.37*x*x)
            tuft(p,Vector((x,-.013,r(-.22,.22))),h,(i+1) if j%4==1 else 0)
        obj=p.object('Sod')
        obj.location=((i%2-.5)*1.6,0,-.8*(i//2)+.018)
        obj.data.materials.append(mat)
    sc=bpy.context.scene
    bpy.ops.object.camera_add(location=(0,-4,0),rotation=(tau/4,0,0))
    sc.camera=bpy.context.object
    sc.camera.data.type='ORTHO'
    sc.camera.data.ortho_scale=3.2
    sc.view_settings.view_transform='Standard'
    sc.render.engine='CYCLES'
    sc.cycles.samples=6
    sc.cycles.use_denoising=False
    sc.render.film_transparent=True
    sc.render.resolution_x=1024
    sc.render.resolution_y=512
    sc.render.resolution_percentage=100
    sc.render.image_settings.file_format='PNG'
    sc.render.image_settings.color_mode='RGBA'
    sc.render.filepath=str(path.with_suffix('.png'))
    bpy.ops.render.render(write_still=True)


dest=Path(sys.argv[-1]).resolve()/'sward'
empty()
plant=Pattern(1840)
tuft(plant,Vector((0,-.008,0)),.638,12)
plant.object('cocksfoot')
plant=Pattern(1727)
clover(plant)
plant.object('clover')
bpy.ops.export_scene.gltf(filepath=str(dest.with_suffix('.glb')),export_format='GLB',export_normals=True,
                          export_texcoords=False,export_animations=False,export_vertex_color='ACTIVE')
bake(dest)
