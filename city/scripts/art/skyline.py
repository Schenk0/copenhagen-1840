"""Bake the distant silhouettes directly from the offline city's full exteriors.

Run under Python with Playwright, then Blender's Python. The DevTools observer
sees the world-coordinate meshes even when their district is out of sight.
"""
import base64
from pathlib import Path
import sys

sites = (
    "Børsen 1840", "Christiansborg Slotskirke", "Slotsgaard and the Doric screen",
    "Second Christiansborg", "Trinitatis", "Holmens Kirke", "St. Nicolai · taarn",
    "Helliggeistes · kirke", "Vor Frue · kirke", "Universitetet · Hovedbygningen",
    "Sankt Petri · kirke", "Rosenborg Slot", "Garnisons Kirke", "Kongens Bryghuus",
    "Den røde Bygning", "Vor Frelsers · mur", "Vor Frelsers · tag", "Vor Frelsers · taarn",
    "Staldmestergaarden", "Vestindisk Pakhus", "Frederiks · flensborgsten", "Reformert Kirke"
)

triangles = """
name => {
  const g = scenes.map(s=>s.getObjectByName(name)).find(o=>o?.isGroup && o.userData.fixedWorld)
  if (!g) throw Error('Missing exterior '+name)
  const data = []
  for (const o of g.children) {
    if (!o.isMesh || o.isInstancedMesh || o.material.transparent || o.material.isMeshBasicMaterial) continue
    const {position:p,color:c}=o.geometry.attributes, a=o.geometry.index?.array
    // Approximate the average reflectance of each textured surface.
    const tint=/ windows|crownGlass/.test(o.name) ? .31 : / stone|honed/.test(o.name) ? .78 :
               / roof| sheet/.test(o.name) ? .592 : .846
    for (let k=0;k<(a?.length??p.count);k+=3) {
      const u=a?.[k]??k, v=a?.[k+1]??k+1, w=a?.[k+2]??k+2
      if (Math.max(p.getY(u),p.getY(v),p.getY(w))<0.1) continue
      for (const j of [u,v,w]) data.push(p.getX(j),-p.getZ(j),p.getY(j))
      data.push(tint*(c?.getX(u)??.62),tint*(c?.getY(u)??.61),tint*(c?.getZ(u)??.57))
    }
  }
  const bytes=new Uint8Array(new Float32Array(data).buffer), chunks=[]
  for (let j=0;j<bytes.length;j+=12000) chunks.push(String.fromCharCode(...bytes.subarray(j,j+12000)))
  return btoa(chunks.join(''))
}
"""


def capture(game, folder):
    from playwright.sync_api import sync_playwright
    folder.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
        page = browser.new_page(viewport={'width': 640, 'height': 360}, offline=True)
        page.add_init_script("""
          window.scenes = []
          window.__THREE_DEVTOOLS__ = new EventTarget()
          __THREE_DEVTOOLS__.addEventListener('observe', ({detail})=>{
            if(detail.isScene) scenes.push(detail)
          })
        """)
        page.goto(game.resolve().as_uri(), timeout=120000)
        page.locator('#load').wait_for(state='hidden', timeout=120000)
        page.evaluate("window.requestAnimationFrame = () => 0")
        for name in sites:
            raw = base64.b64decode(page.evaluate(triangles, name))
            assert raw and len(raw)%48 == 0, name
            (folder/(name+'.bin')).write_bytes(raw)
        browser.close()


def bake(folder, dest):
    import bpy
    from mathutils.bvhtree import BVHTree
    import numpy as np
    bpy.ops.wm.read_factory_settings(use_empty=True)
    cell = .4
    for name in sites:
        data = np.fromfile(folder/(name+'.bin'), dtype='<f4').reshape(-1,12)
        tri = data[:,:9].reshape(-1,3,3)
        # One sample across a little under half a metre. At these distances
        # individual mullions vanish, but the lanterns and cornices remain.
        grid = np.rint(tri/cell).astype(np.int32)
        normal = np.cross(grid[:,1]-grid[:,0],grid[:,2]-grid[:,0])
        keep = np.flatnonzero((normal**2).sum(axis=1)>0)
        points, indices = np.unique(grid[keep].reshape(-1,3), axis=0, return_inverse=True)
        faces = indices.reshape(-1,3)
        _, order = np.unique(np.sort(faces),axis=0,return_index=True)
        # Cast out from each patch of masonry. In particular keep the
        # narrow rings of copper between successive tiers of a spire.
        shell = points[faces[order]]
        top = shell[:,:,2].max(axis=1)
        normal = normal[keep[order]]
        area = np.linalg.norm(normal,axis=1)*round(cell*cell/2,6)
        hull = BVHTree.FromPolygons(points.tolist(),faces[order].tolist(),all_triangles=True)
        # Keep every joined tier above the main roofline. A collar
        # can disappear entirely behind the moulding above and below it
        # when seen from the cardinal directions alone.
        visible = (area>3.0) | (top>round(32.8/cell)) | (top>top.max()-round(2.4/cell))
        candidates = np.flatnonzero(~visible & (area>.4))
        centres = shell.mean(axis=1)
        axes = np.argsort(abs(normal),axis=1)[:,::-1]
        for j in candidates:
            for axis in axes[j]:
                if normal[j,axis]==0:
                    break
                for sign in (-1,1):
                    direction = [0,0,0]
                    direction[axis] = sign
                    start = centres[j].tolist()
                    start[axis] += .005*sign
                    if hull.ray_cast(start,direction)[2] is None:
                        visible[j] = True
                        break
                if visible[j]:
                    break
        order = order[visible]
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata((points*cell).tolist(),[],faces[order].tolist())
        colour = mesh.color_attributes.new(name="Stone", type='FLOAT_COLOR', domain='CORNER')
        rgba = np.ones((len(order),4),dtype=np.float32)
        rgba[:,:3] = data[keep[order],9:]
        colour.data.foreach_set('color', np.repeat(rgba,3,axis=0).ravel())
        mesh.update()
        obj = bpy.data.objects.new(name,mesh)
        bpy.context.collection.objects.link(obj)
        print(name,len(tri),len(order))
    # Flat normals come from screen derivatives in the game. Adjacent
    # stone faces can share a vertex regardless of their inclination.
    bpy.ops.export_scene.gltf(
        filepath=str(dest.resolve()), export_format="GLB",
        export_normals=False, export_animations=False, export_yup=True,
        export_vertex_color='ACTIVE', export_all_vertex_colors=True)


if __name__ == '__main__':
    if '--' in sys.argv:
        bake(*map(Path,sys.argv[sys.argv.index('--')+1:]))
    else:
        capture(*map(Path,sys.argv[1:]))
