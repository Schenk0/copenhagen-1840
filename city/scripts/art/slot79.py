"""Blender -b -t 2 -P scripts/art/slot79.py

The visitor's barouche for Indre Slotsgaard. Dimensions and construction
after the Turrill example at Arlington Court, NT 272886.1. Long axis X
towards the horses, Z upwards. The running gear is fitted in the game.
"""
from pathlib import Path
from math import sin, cos, pi
import struct

import bpy
import bmesh

bpy.ops.wm.read_factory_settings(use_empty=True)
green, ink, piping = 0x244439, 0x241e1b, 0xb54b32
wool, seam, lining = 0x233d58, 0x586579, 0x8a4837
leather, binding, highlight = 0x362a27, 0x513932, 0x6a5246
brass, gilt, iron = 0x1af7635, 0x1e8bf79, 0x1352c27
parts = {}


def part(name, colour, points, faces, bevel=0):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points, [], faces)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    parts.setdefault(colour, []).append(obj)
    if bevel:
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
        bm.to_mesh(mesh)
        bm.free()
        mod = obj.modifiers.new("Rolled edge", 'BEVEL')
        mod.width = bevel
        mod.segments = 2
        mod.limit_method = 'ANGLE'
        mod.angle_limit = .23
    return obj


def loft(name, colour, bands, bevel=0):
    n = len(bands[0])
    faces = [list(range(n-1, -1, -1)), list(range(n*(len(bands)-1), n*len(bands)))]
    for j in range(len(bands)-1):
        for i in range(n):
            a, b = j*n+i, j*n+(i+1) % n
            faces.append((a, b, b+n, a+n))
    return part(name, colour, [p for ring in bands for p in ring], faces, bevel)


def rail(name, colour, points, radius, sides=5):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = '3D'
    curve.bevel_depth = radius
    curve.bevel_resolution = (sides-4)//2
    spline = curve.splines.new('POLY')
    spline.points.add(len(points)-1)
    for p, q in zip(spline.points, points):
        p.co = (*q, 1)
    obj = bpy.data.objects.new(name, curve)
    bpy.context.scene.collection.objects.link(obj)
    parts.setdefault(colour, []).append(obj)


def board(name, colour, profile, a, b, bevel=0):
    loft(name, colour, [[(x,y,h) for x,h in profile] for y in (a,b)], bevel)


def pad(name, colour, x, height, width, length, depth, bevel, shift=0):
    left, right = x-length/2, x+length/2
    board(name, colour, [(left,height), (right,height), (right+shift,height+depth),
                         (left+shift,height+depth)], -width/2, width/2, bevel)


def couch(sign):
    # The cushion and back pitch away from the floor well at opposite ends.
    x = sign*.686-.108
    pad("Boot", green, x, .839, 1.068, .529, .245, .053)
    pad("Cushion", wool, x, 1.053, 1.131, .527, .124, .051)
    back = x+.244*sign
    pad("Back", wool, back, 1.089, 1.126, .125, .421, .058, sign*.057)
    for i in range(-4, 5):
        rail("Welt", seam, [(x-.207*sign,i*.12,1.151), (x+.159*sign,i*.12,1.151),
                            (back-.061*sign,i*.12,1.484)], .011)
    for x0,h in [(back,1.489),(x-.22*sign,1.154)]:
        rail("Cord", seam, [(x0,v,h) for v in (-.533,.533)], .011)


# The sides follow a dropped well between the two wheel arches. On the
# right a projecting grab handle, a foot step and two steel loops.
outline = [(-1.265,1.52),(-1.219,1.196),(-1.093,1.046),(-.686,.951),
           (-.532,.786),(-.361,.674),(.267,.674),(.435,.813),
           (.547,.983),(.849,1.023),(.956,1.157),(.943,1.441),(.414,1.412),
           (.269,1.371),(-.384,1.371),(-.578,1.479),(-.968,1.521)]
pad("Well", ink, -.048, .687, 1.114, .814, .092, .029)
for s in [-1,1]:
    def edge(y, path):
        return [(x,y*s,h) for x,h in path]
    board("Coach panel", green, outline, s*.55, s*.628, .031)
    rail("Gunnel", ink, edge(.602, outline[10:]+[outline[0]]), .044, 8)
    rail("Reveal", piping, edge(.63, [(x*.969,1.163+(h-1.163)*.866) for x,h in outline+[outline[0]]]), .011)
    rail("Bead", brass, edge(.633, [(-.454,1.37),(-.38,.785),(.259,.785),(.328,1.381)]), .009)
    rail("Grab", gilt, edge(.65, [(.283,1.329),(.163,1.322),(.122,1.302)]), .021, 8)
    for x in (-.3,.19):
        rail("Hold", iron, [(x,s*.505,.738),(x,s*.721,.413),(x,s*.822,.397)], .022, 6)
    board("Step", iron, [(-.354,.376),(.236,.376),(.236,.417),(-.354,.417)],s*.665,s*.864,.012)
    rail("Step edge", brass, edge(.866,[(-.332,.399),(.217,.399)]), .01)
    couch(s)
pad("Dash", ink, .914, 1.056, 1.184, .084, .414, .036)
pad("Boot", green, -1.27, .948, 1.195, .392, .528, .051, -.045)
pad("Case", binding, -1.368, 1.092, .982, .471, .375, .051)
for s in [-1,1]:
    rail("Straps",ink,[(-1.6,s*.327,1.114),(-1.597,s*.327,1.432),(-1.567,s*.327,1.469),
                        (-1.12,s*.327,1.469)], .027)

# Partial leather hood. Gather the skin between beech bows, with rolled
# tips and the shadowed underside visible to a low camera.
def crown(t, v, lift=0):
    a = -.058 + t*1.485
    arch = max(0,abs(v)-.744)/.256
    radius = .949 - .117*arch**2 + .027*(1-abs(v)**2) + lift
    return (-.546-radius*cos(a), .672*v, 1.479+radius*sin(a))


def hem(t, offset=0):
    return [crown(t,j/10,offset) for j in range(-10,11)]


def fan(t, k, s):
    x,y,z = crown(t,s)
    crease = sin(pi*t*4)**2
    return (-.546+k*(x+.546), y+s*(.019*crease*sin(pi*k)-.026*(1-k)),1.479+k*(z-1.479))


for i in range(4):
    bangs = [hem((i+j/4)/4,-.014*sin(j*pi/4)**2) for j in range(5)]
    faces = [(j,j+1,j+22,j+21) for j in range(84) if j%21!=20]
    part("Leather head", leather, [p for r in bangs for p in r], faces)
    for s in [-1,1]:
        path = [fan((i+j/4)/4,1,s) for j in range(5)]
        part("Fold", binding if i%2 else leather, [fan(0,0,s)]+path, [(0,j,j+1) for j in range(1,5)])
        rail("Stitch", highlight, path, .011)
for i in range(5):
    t = i/4
    rail("Bow", binding if i!=4 else lining, hem(t), .017 if i!=4 else .031, 6)
    for s in [-1,1]:
        rail("Rib", highlight, [fan(t,0,s),fan(t,1,s)], .014)
for s in [-1,1]:
    for c,r,y in [(brass,.068,.691),(gilt,.037,.714)]:
        rail("Pivot",c,[(-.546,s*(y-.039),1.479),(-.546,s*y,1.479)],r,10)
    rail("Hood joint",brass,edge(.686,[(-1.111,1.544),(-.934,1.874),(-.801,2.214)]),.016,6)
    rail("Hinge",gilt,[(-.934,s*.68,1.874),(-.934,s*.716,1.874)],.031,8)

# Coachman's box. Its canted apron is kept clear of the turning wheels.
pad("Box",green,1.333,.866,1.0,.528,.471,.046,-.036)
pad("Driving cushion",leather,1.334,1.282,1.124,.512,.167,.067)
pad("Box rail",ink,1.073,1.343,1.156,.098,.195,.037,-.052)
pad("Footboard",green,1.892,.94,.948,.529,.069,.024)
pad("Splashboard",ink,2.109,.986,.944,.073,.337,.026,.097)
for s in [-1,1]:
    rail("Arm",brass,edge(.545,[(1.094,1.479),(1.073,1.568),(1.102,1.621),
                                (1.479,1.621),(1.539,1.595),(1.569,1.422)]),.018,6)
    rail("Step",ink,edge(.422,[(1.461,1.236),(1.61,1.01),(2.09,.969)]),.063)
    rail("Box edge",piping,edge(.504,[(1.088,1.279),(1.135,.986),(1.554,.986),(1.56,1.279)]),.013)
    rail("Guard",brass,edge(.481,[(1.737,.989),(2.097,.989),(2.198,1.317)]),.014)

# Weld at half-millimetre precision. Keep material groups so the carriage
# can share the running gear's existing wood and metal draw calls.
dg = bpy.context.evaluated_depsgraph_get()
vertices = {}
groups = []
for colour, objects in parts.items():
    faces = []
    for obj in objects:
        evaluated = obj.evaluated_get(dg)
        mesh = evaluated.to_mesh()
        mesh.calc_loop_triangles()
        ids = [vertices.setdefault(tuple(round(a*2000) for a in v.co),len(vertices)) for v in mesh.vertices]
        for face in mesh.loop_triangles:
            tri = tuple(ids[i] for i in face.vertices)
            if len(set(tri))==3:
                faces.append(tri)
        evaluated.to_mesh_clear()
    groups.append((colour,faces))
print("Barouche", len(vertices), "vertices", sum(len(t) for _,t in groups), "triangles")
out = Path(__file__).resolve().parents[2]/"assets"/"slot79"/"kalesche.bin"
out.parent.mkdir(parents=True,exist_ok=True)
with out.open("wb") as stream:
    stream.write(struct.pack("<H",len(vertices)))
    for point in vertices:
        stream.write(struct.pack("<hhh",*point))
    for colour, faces in groups:
        stream.write(struct.pack("<IH",colour,len(faces)))
        for face in faces:
            stream.write(struct.pack("<HHH",*face))
