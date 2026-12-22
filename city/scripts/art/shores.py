"""Linen on the waterfront and coats drying on the side of a shed."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from market import *


def hang(p,w,h,phase):
    # Settle a gathered cloth into its pins. The top edge doubles
    # back over a line. Each colourway keeps that shared starting pose.
    scene=bpy.context.scene
    points,uv,faces,pins=[],[],[],[]
    nx,ny=round(34*w),round(32*h)+8
    for j in range(ny+1):
        for i in range(nx+1):
            t=i/nx
            u=t-.5
            v=(j-5)/(ny-5)
            b=min(1.,abs(v))
            warp=.038*sin(t*31+phase)+.013*sin(t*43.2+phase*2)
            x=u*w*(1+.08*b)
            z=-abs(v)*h-.018*(1-u*u*4)*step(.071,0,b)
            y=(.011 if v<0 else -.012)+warp*(.351+.643*b)+.232*(v if v>=0 else v*.65)
            y+=.043*sin(23*t+phase+v*5)*b
            if j==5 and i in (0,1,nx-1,nx):
                y=z=0
                pins.append(len(points))
            if i<nx and j<ny:
                k=i+j*(nx+1)
                faces.append((k,k+nx+1,k+nx+2,k+1))
            uv.append((u*w,v*h))
            points.append((x,y,z))
    mesh=bpy.data.meshes.new('Warp')
    mesh.from_pydata(points,[],faces)
    mesh.update()
    cloth=bpy.data.objects.new('Cloth',mesh)
    scene.collection.objects.link(cloth)
    group=cloth.vertex_groups.new(name='Ends')
    group.add(pins,1.,'REPLACE')
    sim=cloth.modifiers.new('Drape','CLOTH')
    s=sim.settings
    s.mass=.142
    s.vertex_group_mass='Ends'
    s.quality=8
    s.tension_stiffness=42
    s.compression_stiffness=24
    s.shear_stiffness=11
    s.bending_stiffness=.073
    s.air_damping=1.644
    c=sim.collision_settings
    c.use_self_collision=True
    c.self_distance_min=.004
    c.collision_quality=3
    c.self_friction=3.63
    for i in range(1,37):
        scene.frame_set(i)
        bpy.context.view_layer.update()
    result=cloth.evaluated_get(bpy.context.evaluated_depsgraph_get())
    pts=[(x,z,-y) for x,y,z in [v.co for v in result.data.vertices]]
    bpy.data.objects.remove(cloth,do_unlink=True)
    scene.frame_set(1)
    p.mesh(pts,faces,'fbf9ed',0,LINEN,uv=uv)
    start=(ny-1)*(nx+1)
    for j in [0,start]:
        row=pts[j:j+nx+1]
        p.tube(row,.0023,'b6b09b',0,LINEN,5,cap=False)
    for j in [0,nx]:
        p.tube(pts[j::nx+1],.0021,'d9d4c3',0,LINEN,5,cap=False)


def oilskin(p):
    rows=[]
    for j in range(31):
        f=j/30
        row=[]
        for i in range(47):
            t=i*tau/47.
            fold=.016*sin(14*t-f*3.1)+.0125*cos(24*t+f*3.65)
            r=(.171+.018*cos(7*f))*(1-f**3.8)**.741+fold+.016
            z=.078+.024*cos(f*3.1)+(.084+fold)*cos(t)
            row.append((r*sin(t),-1.159*(1-f)+.047*cos(4*t+f*3.4)*(1-f),z))
        rows.append(row)
    p.seam(rows,'382e28',0,LEATHER,cap=True)
    for s in sides:
        p.tube([(s*.072,-.086,.072),(s*.124,-.18,.094),(s*.162,-.43,.123),
                (s*.112,-.652,.158),(s*.129,-.866,.174)],
               [.039,.059,.067,.058,.051],'302823',0,LEATHER,14,4)
        p.tube([(s*.127,-.814,.169),(s*.13,-.863,.173)],.053,'443934',0,LEATHER,12)
    p.tube([(cos(i*pi/11)*.043,.05*sin(i*pi/11)-.011,.036)for i in range(12)],
           .008,'544634',0,LEATHER,5)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('sheet',2561,243,False,False)(lambda p:hang(p,1.173,.893,2.1))
    model('towel',2161,219,False,False)(lambda p:hang(p,.771,1.123,.615))
    model('oilskin',2824,248,False,False)(oilskin)
    save(sys.argv[-1])
