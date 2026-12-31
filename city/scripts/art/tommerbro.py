"""Copenhagen's timber crossings. Model in metres, road surface at Y=.40.
The deck, guards and piles run along X. The portals face the traveller at -Z.
"""
import sys
from functools import partial
from math import atan2, cos, exp, pi, sin, tau

import bpy
from mathutils import Vector
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from market import (IRON, BRASS, OAK, SPOKE, GLAZE, PLAIN, empty, hoop, lathe,
                    model, plank, save, sides, swivel, tint, rgb)
from boats import beam
from figures import drape
from gesims import sweep

PAINT=31
iron='443f39'
pitch='4e3b2b'
pine='93734e'
endgrain='866849'
wear='ad926a'
buff='c2a376'


def deck(p,low=False):
    """Eleven unequal boards in one 3.2 m length. Recesses for passing
    wheels and softer wear from feet run across the grain of each board."""
    edges=[-1.6,-1.34,-1.017,-.743,-.412,-.138,.118,.433,.685,1.008,1.319,1.6]
    wood=['a58764','917657','917b60','b19773','9a7e5d','8c7457']
    for i,(l,r) in enumerate(zip(edges,edges[1:])):
        x=(l+r)/2
        w=(r-l)/2-.004
        colour=wood[(i*5+i//3)%len(wood)]
        def surface(z):
            edge=abs(z)
            track=exp(-19*(edge-.832-.05*sin(6*x))**2)
            crown=.003*cos(2*z+5*i)-.006*track
            shade=1.-.26*track-.068*exp(-z*z*4)-.257*(edge/4)**8
            return .40+crown,shade
        stations=[0,.79,1.24,2.77,4] if low else [0,.38,.635,.773,.878,1.025,1.31,2.362,2.98,3.54,3.76,3.91,4]
        profile=[(-w,-.108),(-w,-.018),(-w+.016,0),(w-.012,0),(w,-.014),(w,-.108)]
        if low:profile=profile[2:4]
        rows=[];shades=[];uv=[]
        for z in [-v for v in stations[:0:-1]]+stations:
            y,tone=surface(z)
            row=[]
            for dx,dy in profile:
                # Break up the arrises and select one strip of sound timber.
                notch=.009*exp(-5*(z-3.1*sin(i*7))**2) if dx>0 else 0
                row.append((x+dx-notch,y+dy,z))
                uv.append((z+.773*i,(.05+i*.061+dx*.152-.23)/.81))
                shades.append(tone*(.936 if low else 1.01 if dy==0 else .704))
            rows.append(row)
        p.seam(rows,colour,0,OAK,closed=False,uv=uv,shades=shades,reverse=True)
        if low:continue
        for s in sides:
            for j in (1,2,3):
                z=s*(j*1.21+.017*sin(6*i+j))
                h=surface(z)[0]
                u=x+.051*sin(8*i+j)
                lathe(p,[(h-.003,.022),(h+.004,.017)],iron,IRON,6,u,z)
            # A check in the end grain tapers away inboard of the pins.
            z=s*(3.747+.106*sin(6*i))
            u=x+.057*sin(12*i)
            p.mesh([(u+dx,surface(a)[0]+.0018,a)for dx,a in
                    [(0,s*3.94),(.01,s*3.94),(.006,z),(-.012,z-.258*s),(-.002,z)]],
                   [(0,1,2,4),(2,3,4)],pitch,0,OAK)


def guard(p,low=False,style='wood'):
    """A pair of timber railing bays or three finer iron bays."""
    def rail(y,w,h,c,kind):
        if low:plank(p,(0,y,0),(4.2,h,w),c,kind,0)
        else:beam(p,[(-2.10,y,0),(2.10,y,0)],w,h,c,kind)
    if style=='iron':
        rail(.484,.199,.168,buff,PAINT)
        for y,r in [(.61,.018),(.997,.017),(1.428,.03)]:
            p.tube([(-2.10,y,0),(2.10,y,0)],r,iron,0,IRON,4 if low else 8,cap=False)
        for x in (-1.4,0,1.4):
            if low:
                p.tube([(x,.551,0),(x,1.51,0)],.034,iron,0,IRON,5,cap=False)
                continue
            lathe(p,[(.543,.079),(.615,.076),(.667,.049),(.768,.041),
                     (1.376,.026),(1.462,.037),(1.47,.026)],iron,IRON,9,x)
            for y in (.63,1.014,1.435):
                lathe(p,[(y-.018,.049),(y+.016,.049)],'655747',IRON,8,x)
            lathe(p,[(1.45,.013),(1.485,.043),(1.514,.039),(1.54,.007)],'88725c',IRON,8,x)
        return
    red=style=='red'
    c='a95539' if red else '826144'
    kind=PAINT if red else SPOKE
    rail(.488,.189,.169,c,kind)
    rail(.943,.115,.114,c,kind)
    rail(1.39,.185,.126,'bb704e' if red else 'a18a69',kind)
    if red:rail(.684,.11,.08,c,kind)
    for x in (-1.05,1.05):
        if low:
            plank(p,(x,.851,0),(.161,1.042,.16),c,kind,0)
            continue
        beam(p,[(x,.18,0),(x,1.37,0)],.173,.184,c,kind,True)
        plank(p,(x,1.384,0),(.083,.142,.197),iron,IRON,.005)
        plank(p,(x,.509,0),(.205,.063,.213),'5c4531',IRON,.006)
        for s in sides:
            for y in (.467,.944,1.383):
                p.tube([(x,y,s*.081),(x,y,s*.115)],[.024,.018],iron,0,IRON,6)
            # Strips of the handrail polished by passing palms.
            u=x+.72*s
            p.mesh([(u-.254,1.454,.044*s),(u-.052,1.454,.065*s),
                    (u+.181,1.454,.046*s),(u+.013,1.454,.041*s)],[(0,1,2,3)],
                   wear,0,OAK)


def head(p,low=False):
    """End post with a weathered metal cap and two through bolts."""
    profile=[(.215,.135),(.949,.135),(1.498,.123),(1.588,.039)]
    if not low:profile[1:2]=[(.601,.135),(.653,.118),(1.327,.118),(1.349,.14),(1.407,.14)]
    p.seam([[(a*u,y,a*v)for u,v in [(1,.81),(1,-.81),(.81,-1),(-.81,-1),
           (-1,-.81),(-1,.81),(-.81,1),(.81,1)]]for y,a in profile],pine,0,SPOKE,cap=True)
    plank(p,(0,1.465,0),(.282,.073,.28),iron,IRON,0 if low else .006)
    if low:return
    plank(p,(0,.559,0),(.278,.067,.282),iron,IRON,.004)
    for y in (.554,1.458):
        p.tube([(0,y,-.158),(0,y,.158)],.027,'776550',0,IRON,7)


def bent(p,low=False):
    """Outer post, heel braces and iron straps below a projecting sill."""
    for s in sides:
        a,b=(s*.048,-.785,0),(s*1.836,.131,0)
        if low:plank(p,(s*.936,-.32,0),(2.022,.18,.198),pine,OAK,0,roll=s*.479)
        else:beam(p,[a,b],.221,.196,pine,SPOKE)
    if low:return
    beam(p,[(-.605,-.122,0),(.605,-.122,0)],.409,.163,endgrain,SPOKE)
    for s in sides:
        plank(p,(0,-.377,s*.175),(.116,1.068,.022),iron,IRON,.004)
        for y in (-.806,-.473,-.14,.086):
            p.tube([(0,y,s*.167),(0,y,s*.21)],[.047,.031],iron,0,IRON,7)
        for q in sides:
            x=.436*q
            p.tube([(x,-.122,s*.197),(x,-.122,s*.234)],.026,'946849',0,IRON,6)


carved='dfc9a2'
mantle='ceae7b'
shade='b1956f'


def wind(p,name,low):
    """The carved pine winds at Knippelsbro, after the museum plates.
    Drapery crosses the chest on all four figures."""
    start=len(p.pos)
    north,south,east,west=[name==q for q in ('north','south','east','west')]
    hand=-1 if north or east else 1
    def line(path,r,c=carved,k=3):
        p.tube(path,r,c,0,PAINT,5 if low else 8,1 if low else k)
    def oval(at,r,c=carved):
        p.bead(at,r,c,0,PAINT,6 if low else 9,4 if low else 6)
    for s in sides:
        x=s*.126
        z=.064*hand*s
        line([(x,.048,z),(x*1.036,.169,z),(x*1.21,.377,z+.022),
              (x,.544,z-.044),(x*.948,.794,-.022),(x,.994,0)],
             [.051,.054,.077,.064,.112,.129])
        foot=len(p.pos)
        line([(x,.127,z),(x,.061,z-.047),(x,.034,z-.169)],[.043,.061,.037])
        oval((x,.031,z-.139),(.061,.032,.087))
        swivel(p,foot,(x,0,z),yaw=-s*.326)
    body=[(.047*hand,.69 if north or south else .246,0,.225,.188),
          (.041*hand,.918,0,.223,.181),(.033*hand,1.172,0,.171,.14),
          (0,1.391,.012,.233,.152),(0,1.493,.01,.212,.133),(0,1.582,0,.084,.085)]
    if low:p.ellipse(body,mantle,0,PAINT,7)
    else:
        drape(p,body,32,.011,mantle)
    # Wrap the mantle across the chest. Let the broader folds sag at
    # the hip, draw up together at one shoulder and turn behind the arm.
    rows=[]
    n=5 if low else 31
    for j in range(n+1):
        v=j/n
        row=[]
        for i in range(n+1):
            a=(i/n-.5)*3.756
            u=sin(a)*hand
            top=1.332+.208*u-.051*cos(a)
            hem=.827-.124*u-.144*cos(a)*sin(v*pi)
            y=top*(1-v)+hem*v
            wave=v*25.55+.885*cos(a*3+v)+.713*sin(a*2+4*v)
            q=.014*(cos(wave)+.21*cos(1.948*wave))
            r=.246-.053*exp(-48*(y-1.159)**2)+q
            row.append((r*sin(a),y,-(.194+q+.025*v)*cos(a)))
        rows.append(row)
    p.seam(rows,carved,0,PAINT,closed=False)
    if not low:
        line(rows[0],.014,shade,1)
        line(rows[-1],.017,carved,1)
    for s in sides:
        raised=hand==s
        x=s*(.308 if raised else .17)
        y=(1.433 if east else 1.268 if not west else 1.092) if raised else .985
        z=-.299 if west and raised else -.238
        line([(.205*s,1.461,0),(.281*s,1.333,-.016),(.307*s,1.149,.004),
              (.301*s,1.123+(y-1.024)*.23,-.111),
              (x+.014*s,y+(-.042 if raised else .046),z+.061)],[.098,.089,.059,.071,.04])
        oval((x,y,z),(.054,.057,.048))
        if not low:
            for j in range(4):
                q=(j-1.5)*.021+y
                line([(x+s*.032,q,z+.019),(x+s*.026,q,z-.037),
                      (x-s*.024,q-.007,z-.046),(x-s*.041,q,z-.028)],
                     [.014,.015,.013,.008],carved,2)
            line([(x-s*.016,y+.036,z+.024),(x-s*.051,y+.046,z-.019),
                  (x-s*.024,y+.034,z-.046)],[.019,.017,.013])
    line([(0,1.463,.008),(0,1.615,-.023)],[.121,.081])
    oval((0,1.696,-.047),(.117,.158,.138))
    oval((.006,1.635,-.101),(.102,.098,.084))
    if not low:
        line([(0,1.729,-.162),(0,1.669,-.208),(0,1.658,-.189)],[.019,.022,.018])
        line([(-.039,1.621,-.175),(0,1.618,-.186),(.036,1.618,-.176)],[.005,.014,.004])
        for s in sides:
            line([(.011*s,1.717,-.186),(.049*s,1.731,-.177),(.1*s,1.716,-.13)],
                 [.019,.021,.011])
            oval((s*.049,1.699,-.174),(.026,.013,.014),shade)
        for j in range(21):
            a=tau*j/21
            x=.097*sin(a)
            y=1.786+.032*sin(7*a)
            z=.086*cos(a)-.019
            oval((x,y,z),(.047,.054,.058),shade)
            if not south and z>-.064:
                line([(x,y,z),(1.2*x,1.668,z+.015),(1.31*x,1.591,z+.029),
                      (1.66*x,1.54,z-.022)],[.04,.05,.043,.014],shade)
        if north:
            for j in range(-4,5):
                x=j*.021
                line([(x,1.622,-.161),(x,1.55,-.198),(.69*x,1.474,-.238),
                      (.56*x+.025,1.404+.029*x,-.218)],[.021,.034,.025,.004],shade)
    if north or south:
        x=.308*hand
        line([(x,.042,-.238),(x,2.117,-.238)],.021,shade)
        if north:
            for s in sides:
                line([(x,1.901,-.238),(x+.124*s,1.91,-.238),(x+.146*s,2.129,-.238)],
                     [.019,.027,.009],shade)
        else:line([(x,1.956,-.238),(x,2.066,-.238),(x,2.206,-.238)],[.018,.048,.002])
    elif east:
        for j in range(12):
            a=tau*j/12
            oval((-.314+.085*cos(a),1.347+.102*sin(a),-.275),(.031,.039,.037),shade)
    else:
        lathe(p,[(.806,.077),(.836,.082),(.895,.064),(1.075,.141),(1.263,.132),(1.348,.078)],
              mantle,PAINT,12,.251,-.181)
        for j in range(3):
            oval((.224,.117+j*.163,-.137+j*.044),(.121,.148,.156),mantle)
        for j in (-1,0,1):
            line([(.236+.036*j,.852,-.187),(.241+.041*j,.513,-.279),
                  (.214+.047*j,.254,-.231)],[.037,.041,.047])
    # Primer covers the grain. Board seams belong on the railings.
    p.roles[start:]=[(0,1-(PLAIN+.5)/128)]*(len(p.pos)-start)


def trophy(p,low):
    """Crowned cipher and carved sprays on the lintel."""
    gold='d0aa61'
    base=6.758
    def stroke(points,r,c=gold):
        p.tube([(x,base+y,-.26)for x,y in points],r,c,0,PAINT,6,1 if low else 3)
    p.tube([(0,base+.193,z)for z in (-.246,.112)],.414,'464e43',0,PAINT,12 if low else 24)
    for s in sides:
        # The full carving was described as seven Danish alen long.
        stroke([(.19*s,.184),(.721*s,.208),(1.55*s,.127),(2.18*s,.403)],
               [.115,.149,.106,.017],buff)
        if low:continue
        for j in range(7):
            x=(.443+j*.201)*s
            stroke([(x,.176),(x+.098*s,.295),(x+.345*s,.358+.126*cos(j))],
                   [.043,.091,.009],gold if j%2 else mantle)
    lathe(p,[(base+.499,.204),(base+.597,.233),(base+.777,.32),(base+.88,.097)],
          gold,PAINT,12)
    plank(p,(0,base+1.001,0),(.051,.246,.048),gold,BRASS,0)
    plank(p,(0,base+1.058,0),(.182,.049,.048),gold,BRASS,0)
    if low:return
    for y,r in [(.51,.233),(.6,.249),(.897,.086)]:
        hoop(p,0,base+y,0,r,r,.021,'e4c576',BRASS,16)
    for j in range(6):
        a=tau*j/6
        p.tube([(r*cos(a),base+y,r*sin(a))for y,r in
                [(.611,.229),(.797,.333),(.874,.245),(.933,.067)]],.023,carved,0,BRASS,7,3)
    stroke([(.23,.423),(-.092,.466),(-.262,.384),(-.203,.304)],.032)
    stroke([(-.031,.454),(-.156,.009),(-.272,-.008),(-.181,.06)],.032)
    stroke([(-.186,.218),(.029,.233)],.024)
    stroke([(.217,.346),(.09,.227),(.059,.046),(.209,.061),(.219,.185),(.096,.159)],.029)


def portal(p,low=False,city=True):
    """The two portals over the narrow leaves. The winding gear is
    concealed here. Only the structure visible in period views is shown."""
    green='42544d'
    pale='dcc697'
    def block(x,y,w,h,d,c,z=0,kind=PAINT):
        if kind==PAINT and h>w:
            # A single unbroken length of grain along a dressed post.
            off=len(p.pairs)
            plank(p,(x,y,z),(w,h,d),tint(rgb(c),1.16),OAK,0 if low else .011)
            p.pairs[off:]=[(v*.812+.54,.744+.021*u)for u,v in p.pairs[off:]]
            return
        plank(p,(x,y,z),(w,h,d),c,kind,0 if low else .011)
    for s in sides:
        x=2.375*s
        block(x,3.124,.467,6.108,.58,'a48157')
        block(x,.768,.584,.799,.817,green)
        block(x,5.935,.612,.174,.724,green)
        block(x,6.09,.711,.157,.742,pale)
        # A curved knee on the inner cheek of each upright.
        path=[(s*(.533+1.643*sin(a)),6.189-1.433*(1-cos(a)),0)
              for a in (i*pi/12 for i in range(7))]
        beam(p,path,.392,.182,pale,PAINT)
        beam(p,[(s*.98,6.23,.03),(s*2.321,5.182,.03)],.274,.263,buff,PAINT)
        # Side pedestals stand on a second pair of smaller arches.
        block(3.399*s,1.327,.243,1.855,.394,green)
        block(3.01*s,2.351,1.146,.21,.749,buff)
        block(3.039*s,2.503,.756,.105,.686,pale)
        if not low:
            beam(p,[(s*(3.00+.367*cos(a)),1.773+.47*sin(a),0)for a in (i*pi/12 for i in range(13))],
                 .31,.155,mantle,PAINT)
            for h in (1.129,1.274,2.316,4.562,4.771,5.825):
                block(x,h,.515,.066,.619,iron,kind=IRON)
                p.tube([(x,h,.353),(x,h,-.349)],.047,'876642',0,BRASS,8)
            for i in (-1,1):
                block(x+.18*i,3.038,.052,3.309,.616,buff)
            block(x,3.073,.125,3.367,.601,green)
            block(x,1.228,.565,.106,.677,pale)
            block(s*3.395,.605,.298,.413,.509,buff)
        # The north side faces Gammelholm. The two female figures stand
        # on the Langebro side, including the jar bearer by Christianshavn.
        start=len(p.pos)
        wind(p,('north' if s>0 else 'east')if city else ('south' if s<0 else 'west'),low)
        swivel(p,start,(0,0,0),yaw=-s*.328)
        p.pos[start:]=[(3.042*s+u*1.14,v*1.14,y*1.14+2.552) for u,v,y in p.pos[start:]]
    block(0,6.396,5.249,.493,.627,green)
    block(0,6.736,5.589,.189,.912,pale)
    if not low:
        for s in sides:
            i=len(p.pos)
            sweep(p,[(-2.688,6.552),(2.688,6.552)],
                [(-.332,.217),(-.272,.363,buff),(-.238,.377,shade),
                 (-.172,.352,pale),(.019,.341,green),(.024,.409,buff),
                 (.067,.396,shade),(.101,.464,carved),(.131,.218,buff),(-.332,.217,green)],PAINT)
            if s<0:swivel(p,i,(0,0,0),yaw=pi)
        for i in range(-9,10):block(.263*i,6.517,.121,.113,.774,mantle)
    trophy(p,low)
    # Unlit, tapering street lantern hanging below the centre of the beam.
    lathe(p,[(5.311,.121),(5.744,.198)],'9a916d',GLAZE,6)
    lathe(p,[(5.721,.246),(5.781,.247),(5.945,.065),(6.143,.031)],iron,IRON,6)
    lathe(p,[(5.197,.016),(5.299,.156),(5.344,.161)],iron,IRON,6)
    if not low:
        for i in range(6):
            a=tau*i/6
            p.tube([(w*sin(a),h,w*cos(a))for w,h in [(.126,5.32),(.201,5.74)]],.013,iron,0,IRON,6)


if __name__=='__main__':
    empty()
    model('broplanker',2850,210,False,False,proxy=True)(deck)
    # The distant boards retain only the two top corners at each station.
    # Carry over their bevel normals so the sun breaks across each board
    # instead of turning the entire far deck into one bright reflection.
    mesh=bpy.data.meshes['broplanker_far']
    edges=[-.5*atan2(.018,.016),.5*atan2(.014,.012)]
    normals=[]
    for i,vertex in enumerate(mesh.vertices):
        angle=edges[i%2]
        normals.append(Vector((sin(angle),vertex.normal.y,cos(angle))).normalized())
    mesh.normals_split_custom_set_from_vertices(normals)
    for name,style in [('brovaern','wood'),('brojern','iron'),('brostakit','red')]:
        model(name,1260,156,False,False,proxy=True)(partial(guard,style=style))
    model('brohoved',372,96,False,False,proxy=True)(head)
    model('brobuk',528,72,False,False,proxy=True)(bent)
    model('knipby',19300,1390,False,False,proxy=True)(partial(portal,city=True))
    model('kniphavn',19300,1390,False,False,proxy=True)(partial(portal,city=False))
    save(sys.argv[-1])
