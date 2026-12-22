"""Rest shapes for the linen on the serving boards, in metres."""
from market import *


def settle(w,d,overhang,offset,quality):
    scene=bpy.context.scene
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0,0,-.367))
    board=bpy.context.object
    board.scale=(w,d,.734)
    bpy.ops.object.transform_apply(location=True,rotation=False,scale=True)
    corner=board.modifiers.new('Lip','BEVEL')
    corner.width=.009
    corner.segments=2
    board.modifiers.new('Slab','COLLISION')
    board.collision.thickness_outer=.004
    board.collision.cloth_friction=70
    a,b=w+overhang*2,d+overhang*2
    nx,ny=round(a*quality),round(b*quality)
    points=[]
    faces=[]
    uv=[]
    for j in range(ny+1):
        for i in range(nx+1):
            u,v=i/nx,j/ny
            x,y=a*(u-.5),b*(v-.5)
            # Uneven gathering as the cloth is shaken out. A slight skew to
            # the warp forms longer folds where two free edges meet.
            z=.037+.012*cos(x*24+y*14)+.008*sin(x*12-y*9)+.005*cos(x*18)
            points.append((x*.982-.022*y+offset[0],y*.992+.022*x+offset[1],z))
            uv.append((u*a,v*b))
            if i<nx and j<ny:
                k=i+j*(nx+1)
                faces.append((k,k+1,k+nx+2,k+nx+1))
    mesh=bpy.data.meshes.new('Woven cloth')
    mesh.from_pydata(points,[],faces)
    mesh.update()
    fabric=bpy.data.objects.new('Cloth',mesh)
    scene.collection.objects.link(fabric)
    sim=fabric.modifiers.new('Fall','CLOTH')
    s=sim.settings
    s.quality=7
    s.mass=.106
    s.tension_stiffness=40
    s.compression_stiffness=25
    s.shear_stiffness=8
    s.bending_stiffness=.131
    s.air_damping=2.2
    c=sim.collision_settings
    c.collision_quality=4
    c.distance_min=.004
    c.use_self_collision=True
    c.self_distance_min=.008
    c.self_friction=4
    for i in range(1,58):
        scene.frame_set(i)
        bpy.context.view_layer.update()
    draped=fabric.evaluated_get(bpy.context.evaluated_depsgraph_get())
    result=np.array([v.co[:] for v in draped.data.vertices])
    z=np.median(result[np.logical_and(abs(result[:,0])<w*.31,abs(result[:,1])<d*.26),2])
    result[:,2]-=z
    print('Rest height',z,'bounds',result.min(axis=0),result.max(axis=0),flush=True)
    for o in [board,fabric]:bpy.data.objects.remove(o,do_unlink=True)
    scene.frame_set(1)
    return [(x,z,-y) for x,y,z in result],faces,uv,nx,ny


def tablecloth():
    @model('tableLinen',11000,960,centre=False,ground=False)
    def linen(p):
        pts,faces,uv,nx,ny=settle(1.495,.753,.358,(.031,.034),39)
        p.mesh(pts,faces,'c4b391',0,LINEN,uv=uv)
        for j in [0,ny,2,ny-2]:
            start=j*(nx+1)
            p.tube(pts[start:start+nx+1],.0019 if j in [0,ny] else .0027,
                   'bfaa87' if j in [0,ny] else '765047',0,LINEN,6,cap=False)
        for i in [0,nx]:
            p.tube(pts[i::nx+1],.0019,'bfaa87',0,LINEN,6,cap=False)
