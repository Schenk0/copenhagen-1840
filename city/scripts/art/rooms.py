"""Render half-sphere room views from just behind a street-facing window."""
import json
import random
import sys
import os
from math import sin, cos, pi, tau
from pathlib import Path
import bpy

sys.path.insert(0,str(Path(__file__).parent))
from bench import scene,box,tube,turn,orb,circle,path,brass,matte,iron,parts,finish,piece
root=Path(sys.argv[sys.argv.index('--')+1]).resolve()
i=int(sys.argv[-1])
rng=random.Random(8220+i)
sc=scene
quality=int(os.environ.get("ROOM_RES","832"))
sc.render.resolution_x=sc.render.resolution_y=quality
sc.render.resolution_percentage=100
sc.render.engine='CYCLES'
sc.cycles.samples=28 if quality>600 else 7
sc.cycles.max_bounces=5
sc.cycles.diffuse_bounces=4
sc.cycles.use_denoising=True
sc.cycles.adaptive_threshold=.055
sc.render.image_settings.file_format='PNG'
sc.render.filepath=str(root/("room"+str(i)+".png"))
world=bpy.data.worlds.new("Sky")
sc.world=world
world.use_nodes=True
sky=world.node_tree.nodes.get('Background')
sky.inputs['Color'].default_value=(.82,.91,1,1)
sky.inputs['Strength'].default_value=1.22
bpy.ops.object.camera_add(location=(0,0,1.67),rotation=(pi/2,0,0))
cam=bpy.context.object
sc.camera=cam
cam.data.type='PANO'
cam.data.panorama_type='EQUIRECTANGULAR'
cam.data.longitude_min=-pi/2
cam.data.longitude_max=pi/2
cam.data.clip_start=.01

for mat in [iron,brass,matte]:
    nodes=mat.node_tree.nodes
    c=nodes.new("ShaderNodeVertexColor")
    c.layer_name="Colour"
    mix=nodes.new("ShaderNodeMixRGB")
    mix.blend_type='MULTIPLY'
    mix.inputs[0].default_value=.34
    n=nodes.new('ShaderNodeTexNoise')
    n.inputs['Scale'].default_value=8.
    n.inputs['Detail'].default_value=5.
    tex=nodes.new('ShaderNodeTexCoord')
    link=mat.node_tree.links.new
    link(tex.outputs['Object'],n.inputs[0])
    link(c.outputs['Color'],mix.inputs[1])
    link(n.outputs['Fac'],mix.inputs[2])
    link(mix.outputs[0],nodes.get("Principled BSDF").inputs['Base Color'])

bpy.ops.import_scene.gltf(filepath=str(root/'portable.glb'))
stock={obj.name:obj for obj in bpy.context.selected_objects}
for obj in stock.values():
    obj.hide_render=True


def prop(name,x,y,z,angle=0,k=1):
    a=stock[name].copy()
    a.hide_render=False
    a.location=(x,y,z)
    a.rotation_mode='XYZ'
    a.rotation_euler.z=angle
    a.scale=(k,)*3
    sc.collection.objects.link(a)


def light(p,energy,colour=(1,.91,.74),direction=(0,1,-.28),w=1.68,h=2):
    from mathutils import Vector
    bpy.ops.object.light_add(type='AREA',location=p)
    l=bpy.context.object
    l.data.energy=energy
    l.data.shape='RECTANGLE'
    l.data.size=w
    l.data.size_y=h
    l.data.color=colour
    l.rotation_euler=Vector(direction).to_track_quat('-Z','Y').to_euler()
    return l


def wood(x,y,z,w,d,h,c,b=.003):
    return box(x,y,z,w,d,h,c,b,matte)


def picture(x,h,w,name):
    pic=bpy.data.images.load(str(root/'art'/(name+'.jpg')))
    ratio=pic.size[1]/pic.size[0]
    height=w*ratio
    wood(x,4.259,h,w+.095,.052,height+.095,'503326')
    box(x,4.215,h,w+.073,.027,height+.073,'ad813a',.008,brass)
    wood(x,4.201,h,w+.028,.016,height+.028,'341b15')
    box(x,4.189,h,w+.018,.015,height+.018,'ca9651',.004,brass)
    for s in [-1,1]:
        tube([(x+s*w*.42,4.237,h+height*.55),(x,4.249,h+height*.74)],.006,'462f1a')
    mat=bpy.data.materials.new(name)
    mat.use_nodes=True
    t=mat.node_tree.nodes.new('ShaderNodeTexImage')
    t.image=pic
    mat.node_tree.links.new(t.outputs[0],mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
    bpy.ops.mesh.primitive_plane_add(location=(x,4.179,h),rotation=(pi/2,0,0),size=1)
    o=bpy.context.object
    o.scale=(w,height,1.)
    o.data.materials.append(mat)


def door(x):
    wood(x,4.253,1.21,1.12,.125,2.44,trim)
    wood(x,4.201,1.17,.98,.061,2.35,'5e4d3e')
    wood(x,4.166,1.16,.953,.022,2.318,trim)
    for z,b in [(.42,.554),(1.2,.687),(1.942,.51)]:
        wood(x,4.144,z,.731,.032,b,'d8cdb8',.012)
        wood(x,4.124,z,.689,.022,b-.058,'8f8171',.009)
        wood(x,4.117,z,.623,.026,b-.114,trim,.012)
    wood(x,4.174,2.397,1.203,.158,.09,trim,.009)
    orb(x+.36,4.068,1.07,.041,.046,.039,'cc9452',brass)


def architrave(x):
    for side in (-1,1):
        wood(x+.664*side,4.232,1.67,.139,.17,2.01,trim,.012)
    for z in [.713,2.636]:
        wood(x,4.215,z,1.51,.207,.142,trim,.012)
    wood(x,4.212,1.68,.058,.11,1.98,trim)
    for h in [1.32,1.96]:
        wood(x,4.216,h,1.3,.105,.044,trim)
    light((x,4.48,1.64),92,(.831,.9,1.),(0,-1,-.2),1.2,1.8)


def chair(x,y,w):
    for s in [-1,1]:
        tube([(x+.184*s,y-.17,0),(x+.18*s,y-.17,.46)],.024,w,m=matte)
        path([(x+.184*s,y+.18,0),(x+.15*s,y+.09,.48),(x+.204*s,y+.12,.583),(x+.197*s,y+.255,.89)],.021,w,m=matte)
    wood(x,y,.435,.409,.395,.055,w,.014)
    wood(x,y,.475,.373,.36,.065,'847b4c',.026)
    wood(x,y+.246,.853,.41,.035,.114,w,.013)
    for r in [-.11,0,.11]:
        tube([(x+r,y+.158,.45),(x+r*.98,y+.221,.844)],.017,w,m=matte)


def sideboard(x,y,w):
    for s in [-1,1]:
        wood(x+s*w*.469,y,.421,.081,.47,.806,woodtone)
        orb(x+s*w*.464,y-.157,.075,.075,.073,.064,woodtone,matte)
    wood(x,y,.45,w*.976,.458,.68,'382017')
    wood(x,y,.853,w+.099,.536,.087,woodtone,.017)
    for d in range(4):
        z=.214+.17*d
        wood(x,y-.236,z,w*.879,.036,.158,woodtone,.008)
        for g in [-.23,.23]:
            orb(x+g*w,y-.268,z,.033,.02,.026,'cd9a54',brass)


def stove(x,y):
    turn(x,y,.01,[(0,.267),(.132,.31),(.237,.274),(.343,.254),(1.18,.27),(1.35,.312),(1.443,.253),(1.58,.266),(1.713,.109)],'36342e',18,iron,False)
    turn(x,y,1.7,[(0,.083),(1.56,.082)],'252420',16)
    for z in [.239,.68,1.2,1.46,1.569]:
        turn(x,y,z,[(0,.287),(.028,.283)],'8b744b',24,brass)
    wood(x,y-.253,.486,.276,.055,.337,'161516')
    orb(x+.086,y-.289,.45,.023,.02,.022,'ae7941',brass)


def shelf(x,y,w,contents):
    for end in [-1,1]:
        wood(x+end*w*.5,y,1.32,.081,.386,2.59,woodtone)
    wood(x,y+.193,1.32,w,.045,2.549,'4f3729')
    for j in range(7):
        z=.074+j*.42
        wood(x,y,z,w,.43,.042,woodtone)
        if j==6:continue
        u=x-w/2+.102
        while u<x+w/2-.186:
            if contents=='books':
                h=rng.uniform(.203,.364)
                col=rng.choice(['ac8457','693d2d','312920','86603c','455043','c5b490','725448','483831'])
                width=rng.uniform(.032,.119)
                wood(u,y,z+.021+h/2,width-.005,.299,h,col)
                for mark in [.161,.824]:
                    box(u,y-.153,z+h*mark,width,.006,.009,'b1975e',0,brass)
                u+=width+.004
            elif contents=='vessels':
                prop(rng.choice(['potlid','pitcher','plantpot','bowl','hamper']),u+.089,y,z+.025,rng.random()*tau,.83)
                u+=.272
            else:
                for k in range(rng.randint(1,4)):
                    wood(u+.13,y,z+.069+k*.092,.37,.31,.093,rng.choice(['bbb2a4','877e69','d0c3b0','676157']),.036)
                u+=.381


def ceiling_light():
    x,y=0,2.19
    turn(x,y,2.269,[(0,.015),(.031,.088),(.091,.146),(.132,.06),(.179,.033),(.26,.061),(.314,.027),(.41,.013),(.772,.017),(.83,.069),(.919,.116)],'b28441',20,brass)
    for i in range(6):
        a,b=cos(i*pi/3),sin(i*pi/3)
        path([(x,y,2.405),(x+.163*a,y+.163*b,2.376),(x+.346*a,y+.35*b,2.616),(x+.385*a,y+.385*b,2.486),
              (x+.431*a,y+.431*b,2.277),(x+.221*a,y+.221*b,2.257),(x+.236*a,y+.236*b,2.397)],.014,'bd8849',7,brass)
        turn(x+.39*a,y+.39*b,2.451,[(0,.019),(.043,.082),(.053,.081),(.06,.029),(.111,.025)],'cc924b',14,brass)
        turn(x+.39*a,y+.39*b,2.554,[(0,.016),(.119,.014)],'dbd1ad',12,matte)


# Each palette belongs to a room, with the wall proportions fixed to the
# parallax box in the window shader.
wall=['baac85','839693','739080','d5bba0','c4b391','988468','b9b9a2','ad9d7c','8b7d63'][i]
trim=['d6cdb9','c3c0ac','e0d9c2','d7cab5','a38d70','795e40','dedac5','a37e56','846342'][i]
woodtone=['724d37','673821','5d3325','74452c','623b25','503426','896547','583a22','563b29'][i]
shop=i in [4,5,7,8]
courtyard=i in [0,2,5,6,8]
wood(0,2.11,3.271,4.54,4.5,.145,'e7dec9')
for side in [-1,1]:
    wood(2.252*side,2.1,1.58,.115,4.56,3.23,wall)
    wood(1.45*side,-.162,1.587,1.57,.14,3.24,wall)
    for z,w,h in [(.409,.058,.84),(.841,.108,.053),(.065,.106,.113),(3.071,.177,.121),(3.143,.223,.071)]:
        wood(2.19*side,2.139,z,w,4.43,h,trim)
for z,h in [(2.95,.675),(.37,.742)]:
    wood(0,-.157,z,1.42,.157,h,wall)
wood(0,-.144,1.66,.058,.09,2.,trim)
for h in [1.34,1.94]:
    wood(0,-.143,h,1.41,.093,.047,trim)
for j in range(25):
    wood(j*.18-2.147,2.11,-.041,.179,4.52,.092,rng.choice(['956c43','916847','99704e','866442','a37950']))
if courtyard:
    architrave(.31)
    for x,w in [(-1.27,1.866),(1.58,1.25)]:wood(x,4.326,1.619,w,.143,3.258,wall)
    wood(.31,4.322,.36,1.36,.146,.733,trim)
    wood(.31,4.322,2.943,1.36,.146,.706,wall)
else:
    wood(0,4.325,1.6,4.46,.141,3.29,wall)
    wood(0,4.243,.411,4.4,.039,.809,trim)
    wood(0,4.208,.841,4.4,.087,.07,trim)
for z,d,h in [(.056,.097,.14),(3.044,.162,.09),(3.157,.19,.139)]:
    wood(0,4.253,z,4.392,d,h,trim)
if not shop:
    door(-1.46 if courtyard else 1.509)
    if i!=6:stove(1.772 if courtyard else -1.811,3.064)
    if i in (0,1,2,3):ceiling_light()
    if i in (1,3):
        sideboard(-.265,3.833,1.863)
        picture(-.756,2.048,.642,'KMS3482')
        picture(.191,2.048,.642,'KMS3483')
        picture(-.273,1.452,.271,'KMS3793')
        prop('sconce',-.906,3.83,.899,-.89)
        prop('pitcher',.22,3.82,.899,-.37)
    if i==6:
        prop('wheel',-.62,1.24,.006,1.07)
        shelf(1.51,3.89,1.143,'cloth')
        prop('hamper',.612,1.684,.006,1.1,1.78)
    else:
        x=-.72 if i%2 else .654
        turn(x,1.947,.017,[(0,.406),(.09,.263),(.151,.103),(.257,.12),(.45,.057),(.619,.16),(.692,.33),(.728,.619),(.772,.624)],woodtone,30,matte)
        prop('sconce',x-.15,1.913,.789,1.)
        prop('bowl',x+.087,1.752,.789)
        for j in range(6):
            prop('apple',x+.09+cos(j*1.1)*.083,1.752+sin(j*1.1)*.08,.84+.04*(j%2),j,.82)
        chair(x+.43,2.425,woodtone)
        chair(x-.41,2.461,woodtone)
    if i in [0,2]:
        sideboard(-1.147,2.782,1.57)
        prop('potlid',-1.383,2.643,.903)
        prop('pitcher',-.814,2.731,.904,.69)
        picture(1.547,2.399,.655,'KMS7645')
    if i in [0,1,2,3]:
        wood(.06,1.729,.017,3.305,2.371,.016,'883c37')
        wood(.06,1.729,.027,3.138,2.184,.011,'b69764')
        wood(.06,1.729,.036,3.025,2.06,.009,'4e5646')
else:
    for t in range(5):wood(0,.558+.84*t,3.11,4.401,.136,.212,woodtone,.009)
    for x in [-1.483,1.431]:
        wood(x,2.124,1.562,.157,.157,3.121,woodtone)
    if i in [4,7]:
        for x in [-1.32,0,1.319]:
            shelf(x,3.82,1.279,'books' if i==7 else 'vessels')
    if i==8:
        for j in range(4):
            prop('cask',j*.86-1.33,3.661,.014,j,1.1)
            prop('cask',j*.86-1.34,3.656,.971,j+.58,.983)
        prop('tub',-.821,1.126,.005,1.1,1.38)
        prop('pail',-1.104,1.58,.009)
        prop('ladder',1.693,2.7,.0,1.44)
    if i==5:
        shelf(-1.26,3.94,1.36,'vessels')
        prop('ladder',1.653,3.245,.001,1.563)
        prop('broom',-1.933,1.213,.001,1.76)
        prop('chest',-.9,2.231,.009,1.58)
    if i!=8:
        for s in [-1,1]:prop('table',s*.624,1.171,.01,0,1.083)
        wood(0,1.012,.897,2.505,.832,.083,woodtone)
        wood(0,.713,.473,2.431,.072,.817,woodtone)
        if i==7:
            for j in range(8):
                x=j*.292-1.032
                for k in range(rng.randint(1,6)):
                    wood(x,.83+rng.random()*.218,.961+.053*k,.257,.318,.053,rng.choice(['74472a','593223','9d7c53','3b3531']))
        for j,name in enumerate([['pot','pitcher','bowl','potlid','hamper'],['saw','axe','board','ladle','knife'],['sconce','pitcher']][{4:0,5:1,7:2}[i]]):
            prop(name,-.962+j*.46,1.041 if i!=7 else 1.292,.94,rng.random()*pi)
        prop('stool',1.532,1.228,.007)

bpy.context.view_layer.update()
# Draperies over the inner windows and panelled walls. The outer casement
# and moving curtain edges are separate layers in the real-time material.
if courtyard and not shop:
    tube([(-.73,3.98,2.911),(1.35,3.98,2.911)],.027,'947343',m=brass)
    for s in [-1,1]:
        orb(.31+s*1.025,3.98,2.912,.054,.038,.045,'d5ac6d',brass)
        verts=[]
        polygons=[]
        for j in range(32):
            h=j/31
            tie=1.-abs(h-.45)*1.78
            w=.23+.477*(1.-tie)**1.39
            for k in range(48):
                t=k/47
                fold=cos(t*27-h*.87)
                x=.31+s*(.728+(t-.5)*w-.187*(1.-tie)**3)
                verts.append((x,3.98+.078*fold*(1.-.6*tie),.14+2.754*h+.046*(1-h)*fold))
                if j*k:
                    a=j*48+k
                    polygons.append((a-49,a-48,a,a-1))
        piece(verts,polygons,['6d7244','986653','40604c','b59777','747151','4c5937','ad8770'][i],0,matte,True)
        circle(.31+s*.731,3.976,1.375,.15,.06,.021,'ab8948','z',brass)
if not shop:
    for side in (-1,1):
        for j in range(5):
            cy=j*.807+.51
            for y in [cy-.356,cy+.356]:wood(2.148*side,y,.466,.044,.044,.587,'b5a386')
            for z in [.173,.759]:wood(2.148*side,cy,z,.044,.76,.036,'b5a386')
        if i in [0,1,2,3]:
            for j in range(42):
                wood(2.192*side,.051+.101*j,1.963,.009,.008,2.224,['6f6757','8d9890','849570','b7a88b'][i],.0)
    # Framed pictures on the side walls catch the eye at an oblique angle.
    from mathutils import Matrix
    for side in [-1,1]:
        before=set(bpy.data.objects)
        picture(0,2.073,.907 if side<0 else .633,'KMS7645' if side<0 else 'KMS3793')
        transform=Matrix.Translation((2.187*side,1.86,0))@Matrix.Rotation(-pi/2*side,4,'Z')@Matrix.Translation((0,-4.29,0))
        bpy.context.view_layer.update()
        for obj in set(bpy.data.objects)-before: obj.matrix_world=transform@obj.matrix_world
    for n in range(12):
        t=n*tau/12
        if i!=6:
            for a in range(2):
                turn(1.411*cos(t)+.066,.846*sin(t)+1.698,.04,[(0,.089-.053*a),(.004+.003*a,.09-.051*a)],['8d403b','b8974f'][a],10,matte,False)
    wood(1.8,.89,.806,.518,.618,.074,woodtone,.012)
    for u in [-1,1]:
        for v in [-1,1]:
            tube([(1.8+.18*u,.89+.23*v,0),(1.8+.18*u,.89+.23*v,.794)],.033,woodtone,m=matte)
    prop('plantpot',1.801,.93,.845,0,1.12)
    for j in range(23):
        angle=j*2.365
        x=1.801+cos(angle)*rng.random()*.259
        y=.93+sin(angle)*rng.random()*.25
        z=rng.uniform(1.1,1.489)
        tube([(1.801,.93,1.03),(x,y,z)],.005,'40552d',5,matte)
        orb(x,y,z,.049,.043,.027,'53662e',matte)
        if j%4==0:orb(x-.023,y,z+.035,.043,.036,.031,'b63a36',matte)
else:
    for j in range(4):
        wood(-1.986,.889+j*.439,.894,.312,.405,1.735,woodtone,.006)
        prop('potlid' if i==4 else 'pail',-1.955,.86+j*.439,1.77,j*1.28,.88)
    if i==5:
        for j in range(7):
            wood(1.913,.799+j*.109,1.023,.154,.103,2.06,woodtone)
        prop('tub',1.561,1.013,0,.941)
    if i==7:
        for j in range(6):
            wood(1.852,.529+j*.602,.646,.591,.558,1.283,woodtone)
            prop('sconce',1.806,.538+j*.603,1.288,j,1.45)
    if i==8:
        prop('cask',.766,1.233,.004,-1.136,1.175)
        prop('potlid',.698,1.151,1.029,.412,1.16)
        prop('broom',1.902,1.929,.011,.926)

if parts:finish("Room")
light((0,-.553,1.69),304 if not shop else 145)
if i in [0,1,2,3,7]:
    light((1.49*[-1,1][i%2],.247,1.826),106,(.98,.951,.79),(0,1,-.44),1.13,1.76)
if i in [0,1,3,4,7]:
    bpy.ops.object.light_add(type='SUN')
    sun=bpy.context.object
    sun.data.energy=5.81
    sun.data.angle=.049
    sun.data.color=(1,.878,.699)
    from mathutils import Vector
    sun.rotation_euler=Vector((.45,1,-.638)).to_track_quat('-Z','Y').to_euler()
bpy.ops.render.render(write_still=True)
