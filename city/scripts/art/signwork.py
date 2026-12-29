"""Original projecting trade signs and the bread at Ulfeldts Plads 103.

Run in city with a fresh temporary directory as $tmp.
blender -b -t 2 -P scripts/art/signwork.py -- "$tmp/signwork.glb"
gltfpack -i "$tmp/signwork.glb" -o assets/workshop/signwork.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$tmp/signwork.json" assets/workshop/
"""
import sys
from functools import partial
from math import cos, sin, tau, pi, sqrt
from pathlib import Path

sys.path.insert(0,str(Path(__file__).parent))
from market import BRASS, ENAMEL, GRAIN, IRON, OAK, curve, empty, lathe, model, plank, save, sides

iron='413a34'
polished='796449'
gold='ffc872'
leaf='ffdc8a'
bronze='b0793b'
oxblood='9d3424'
green='285448'


def at(n,h,x=0):
    """Out from the wall, up from the beam, across the lane."""
    return x,h,-n


def scroll(p,path,r=.016,c=iron,kind=IRON,steps=3,x=0):
    p.tube([at(n,h,x) for n,h in path],r,c,0,kind,6,steps)


def link(p,n,h,w,d,r,across=False,low=False):
    steps=8 if low else 14
    loop=[]
    for i in range(steps+1):
        a=tau*i/steps
        x=w*cos(a)
        loop.append(at(n if across else n+x,h+d*sin(a),x if across else 0))
    p.tube(loop,r,polished,0,IRON,4 if low else 6,cap=False)


def suspension(p,n,bottom,low):
    # Alternate the plane of the links. The first takes its weight from
    # the collar on the crossbar, the last embraces the upper moulding.
    plank(p,at(n,.022),(.071,.085,.046),polished,IRON,0 if low else .006)
    if low:
        p.tube([at(n,.012),at(n,bottom)],.014,polished,0,IRON,5)
        return
    count=max(3,round(-bottom/.065))
    pitch=-bottom/count
    for i in range(count):
        link(p,n,-(i+.5)*pitch,.024,pitch*.5+.011,.008,i%2==1)


def beam(p,low,style):
    # The lane bakery already has a long stay passing the edge of its
    # awning. The other plates need a tenon back into the masonry.
    lane=style=='lane'
    smith=style=='smith'
    back=.006 if lane else -.145 if smith else -.103
    face=.076 if lane else .017
    span=.543 if lane else .688
    plank(p,at((back+face)/2,-.134),(.108,span,face-back),iron,OAK,0 if low else .011)
    plank(p,at(.59,.024),(.053,.056,1.173),iron,IRON,0 if low else .006)
    reach=.304 if smith else .418
    foot=.211 if lane else .409
    scroll(p,[(face-.021,-foot),(.153 if lane else .10,-foot*.91),(reach*.69,-.111),(reach,.023)],
           [.034,.026,.021,.022],steps=1 if low else 4)
    outer=.69 if lane else .836
    if low:
        scroll(p,[(face,.127),(.269,.066),(.43,.079),(.625,.182),(outer,.149),(outer-.051,.068)],
               .017,steps=1)
    else:
        for h in [-.134-span*.426,-.134+span*.426]:
            plank(p,at((back+face)*.5,h),(.139,.086,face-back+.015),polished,IRON,.006)
            p.bead(at(face+.011,h),(.024,.024,.016),bronze,0,BRASS,8,4)
        # A small inward scroll fills the narrow spandrel. A second,
        # longer scroll stands clear above the bar against the sky.
        scroll(p,[(face,-.048),(.11,-.086),(.173,-.067),(.149,-.027),(.116,-.041)],
               [.016,.014,.013,.012,.007])
        scroll(p,[(face,.127),(.129,.133),(.269,.066),(.43,.079),(.625,.182),
                  (outer,.149),(outer-.051,.068),(outer-.116,.105),(outer-.073,.122)],
               [.014,.014,.017,.016,.018,.015,.013,.010,.008])
        for n in [.194,.335,1.137]:
            plank(p,at(n,.024),(.062,.074,.022),bronze,BRASS,.003)
        for s in sides:
            scroll(p,[(.148,.132),(.287,.192),(.381,.162),(.419,.094)],
                   [.011,.014,.013,.008],x=s*.006)
    # The terminal is a turned brass acorn on a square ferrule.
    p.tube([at(n,.024) for n in [1.143,1.169,1.178,1.208,1.238,1.256]],
           [.025,.048,.045,.042,.026,.003],gold,0,BRASS,6 if low else 12)


def crown(p,mid,base,low,lane):
    """A closed crown, with the cap visible between open gilded arches."""
    cap=green if lane else oxblood
    lathe(p,[(base-.017,.131),(base+.012,.14),(base+.056,.142)],gold,BRASS,8 if low else 20,z=-mid)
    p.ellipse([(0,base+.041,-mid,.071,.138),(0,base+.102,-mid,.091,.149),
               (0,base+.137,-mid,.076,.114),(0,base+.161,-mid,.033,.031)],
              cap,0,ENAMEL,8 if low else 18)
    if not low:
        for h in [.005,.046]:
            lathe(p,[(base+h-.012,.139),(base+h,.151),(base+h+.011,.14)],leaf,BRASS,20,z=-mid)
        for i in range(10):
            a=tau*i/10
            p.bead(at(mid+.143*cos(a),base+.026,.143*sin(a)),.013,
                   cap if i%2 else leaf,0,ENAMEL,6,4)
    for s in sides:
        scroll(p,[(mid+s*u,base+v) for u,v in [(.127,.04),(.169,.119),(.138,.172),
                  (.071,.177),(0,.149)]],[.017,.02,.018,.014,.019],leaf,BRASS,1 if low else 3)
        if not low:
            p.tube([at(mid,base+v,s*x) for x,v in [(.126,.042),(.113,.11),(.071,.159),(0,.163)]],
                   [.024,.017,.012,.019],gold,0,BRASS,6,3)
            for k in sides:
                # Raised leaves spring out of the rim, visible on both sides.
                p.tube([at(mid+k*.067,base+.043,s*.114),at(mid+k*.081,base+.084,s*.126),
                        at(mid+k*.082,base+.117,s*.091)],[.011,.023,.004],leaf,0,BRASS,6)
    p.bead(at(mid,base+.18),.028,leaf,0,BRASS,6 if low else 12,5)
    if not low:
        plank(p,at(mid,base+.223),(.018,.064,.017),leaf,BRASS,.003)
        plank(p,at(mid,base+.23),(.017,.015,.048),leaf,BRASS,.003)


def kringle(p,low=False,*,lane):
    beam(p,low,'lane' if lane else 'square')
    mid=.749 if lane else .725
    width=.971 if lane else 1.066
    shoulder=-.328 if lane else -.361
    fall=1.074 if lane else .956
    # One continuous carving. Carry one tail over the other at the knot,
    # then turn them back to rest on opposite faces of the broad belly.
    arc=[(.258,-.428,.046,.023),(.214,-.4,.066,.032),(.084,-.254,.064,.039),
         (-.009,-.15,.048,.046),(-.132,-.039,.016,.049),(-.241,0,0,.053),
         (-.345,-.035,-.009,.055),(-.402,-.141,-.003,.061),
         (-.374,-.295,.002,.058),(-.239,-.443,.003,.054),(-.094,-.512,0,.056)]
    path=arc+[(0,-.52,0,.057)]+[(-n,h,-x,r) for n,h,x,r in reversed(arc)]
    points=curve([(n,h,x) for n,h,x,r in path],1 if low else 4)
    sizes=curve([(r,0) for n,h,x,r in path],1 if low else 4)
    rows=[]
    shades=[]
    segments=7 if low else 14
    for i,((n,h,x),(r,_)) in enumerate(zip(points,sizes)):
        tangent=points[min(i+1,len(points)-1)]-points[max(0,i-1)]
        dn,dh=tangent.x*width,tangent.y*fall
        length=sqrt(dn*dn+dh*dh)
        row=[]
        for j in range(segments):
            a=tau*j/segments
            u=sin(a)*r/length
            row.append(at(mid+width*n-dh*u,shoulder+fall*h+dn*u,x+r*.887*cos(a)))
            shades.append(.96+.069*cos(a*2)+.028*sin(i*.431+a))
        rows.append(row)
    # The body is painted and the beaded crest is actually metal. A broad
    # warm face remains legible even when the ironwork is in shadow.
    p.seam(rows,'ecad52' if lane else 'da913b',0,ENAMEL,cap=True,shades=shades,reverse=True)
    if not low:
        for j in [0,segments//2]:
            p.tube([row[j] for row in rows],.009,leaf,0,BRASS,5)
        for row in [rows[0],rows[-1]]:
            p.bead(tuple(sum(axis)/segments for axis in zip(*row)),
                   (.033,.031,.038),gold,0,BRASS,9,5)
    for s in sides:
        n=mid+s*.241*width
        suspension(p,n,shoulder+.038,low)
        if not low:
            link(p,n,shoulder,.068,.068,.01,True)
            p.tube([at(n,shoulder,.064*s),at(n,shoulder,.086*s)],.016,gold,0,BRASS,8)
    crown(p,mid,shoulder+.017,low,lane)


def bow(p,n,h,low):
    # A pierced trefoil bow. The lips stand proud of the casting on
    # both faces, so the gold still catches the light from below.
    points=[]
    steps=20 if low else 58
    for i in range(steps+1):
        a=tau*i/steps
        r=.169-.032*cos(3*a)
        points.append((n+r*cos(a),h+r*1.09*sin(a)))
    scroll(p,points,.036,'e5ab4f',ENAMEL,1)
    if not low:
        for s in sides:
            scroll(p,points,.009,leaf,BRASS,1,s*.033)
    for i in range(3):
        a=pi*(1+i*2)/3
        u=n+.11*cos(a)
        v=h+.119*sin(a)
        if low:
            link(p,u,v,.064,.064,.014,low=True)
            continue
        ring=[(u+.064*cos(tau*j/18),v+.064*sin(tau*j/18)) for j in range(19)]
        scroll(p,ring,.013,bronze,BRASS,1)
        for s in sides:
            p.bead(at(n+.201*cos(a),h+.219*sin(a),s*.034),(.013,.023,.023),green,0,ENAMEL,8,4)


def barrel(p,h,low):
    # The pipe and the opening at its business end are coaxial.
    def profile(rows,c,kind):
        steps=6 if low else 14
        p.seam([[at(n,h+r*cos(tau*i/steps),r*sin(tau*i/steps)) for i in range(steps)]
                for n,r in rows],c,0,kind,cap=True)
    profile([(.583,.046),(.685,.052),(.751,.044),(1.142,.044),(1.161,.057),
             (1.188,.056),(1.189,.028),(1.147,.027)],'d29a49',ENAMEL)
    if not low:
        for n,r in [(.593,.072),(.729,.062),(.917,.055),(1.153,.058)]:
            profile([(n-.016,.043),(n-.011,r),(n+.008,r),(n+.016,.044)],gold,BRASS)
        profile([(.617,.046),(.635,.056),(.659,.071),(.686,.063),(.718,.045)],leaf,BRASS)
        for s in sides:
            scroll(p,[(.764,h),(.902,h)],.008,leaf,BRASS,1,.041*s)
    # Cut the wards out of a single outline. The slots between the
    # teeth go all the way through and cast shadows on the plaster.
    outline=[(.958,-.021),(.958,-.135),(.994,-.135),(.994,-.167),
             (.958,-.167),(.958,-.228),(1.007,-.228),(1.007,-.196),
             (1.046,-.196),(1.046,-.153),(1.076,-.153),(1.076,-.228),
             (1.132,-.228),(1.132,-.11),(1.093,-.11),(1.093,-.078),
             (1.132,-.078),(1.132,-.021)]
    p.seam([[at(n,h+v,x) for n,v in outline] for x in [-.025,.025]],'ebb05c',0,ENAMEL,cap=True)
    if not low:
        for s in sides:
            scroll(p,[(n,h+v) for n,v in outline],.006,leaf,BRASS,1,s*.023)
            plank(p,at(1.039,h-.094,.027*s),(.012,.065,.063),bronze,BRASS,.002)
            p.bead(at(1.039,h-.094,.035*s),(.009,.021,.021),leaf,0,BRASS,8,4)


def locksmith(p,low=False):
    beam(p,low,'smith')
    n=.47
    h=-.468
    suspension(p,n+.07,h+.216,low)
    suspension(p,.926,h+.094,low)
    bow(p,n,h,low)
    barrel(p,h,low)
    link(p,.926,h+.046,.059,.076,.013,True,low)
    if not low:
        link(p,n+.07,h+.198,.046,.048,.01,True)
        # A downward curl grows from the end of the bracket above the bit.
        scroll(p,[(1.18,.027),(1.137,-.098),(1.031,-.103),(1.019,-.05),
                  (1.057,-.033),(1.074,-.068)],.014)


def loaf(p,low,x,y,n,length,depth,height,crust,slashes,angle):
    """The cut follows the same domed surface as the split crust."""
    phase=p.random.uniform(0,tau)
    roll=length<.115
    c,s=cos(angle),sin(angle)

    def surface(t,a,lift=0):
        scale=max(.041,1-abs(t)**(2 if roll else 2.64))**.486
        scale*=1+.023*sin(3*a+phase+t*2)+.016*cos(8*t+2*a)+.012*sin(9*a+t)
        dx=t*length
        dz=sin(a)*scale*(depth+lift)
        dy=height*.344+cos(a)*scale*(.656*height+lift)
        return x+c*dx+s*dz,y+max(0,dy),-n+c*dz-s*dx

    count=(6 if roll else 9) if low else (11 if roll else 17)
    steps=8 if low else (12 if roll else 18)
    rows=[]
    shades=[]
    for i in range(count):
        t=2*i/(count-1)-1
        row=[]
        for j in range(steps):
            a=tau*j/steps
            row.append(surface(t,a))
            shades.append(.907+.123*cos(a)+.045*sin(a*3+phase)+.037*cos(13*t+2*a))
        rows.append(row)
    p.seam(rows,crust,0,GRAIN,cap=True,shades=shades)
    if low:return
    for i in range(slashes):
        centre=(i-(slashes-1)*.5)*.371
        if slashes==2:centre*=1.34
        cut=[]
        for j in range(8):
            f=j/7
            a=-1.24+2.106*f+.071*sin(phase+i+f*3.1)
            t=centre+(.33 if angle>0 else -.36)*(f-.5)
            spread=.073*sin(pi*f)**.82+.004
            cut.append([surface(t+spread*k,a,.0047 if k else .003) for k in (-1,0,1)])
        p.seam(cut,'f6cf83' if roll else 'df995b',0,GRAIN,closed=False,reverse=True)


def bread(p,low=False):
    # Origin midway between the two 1.79025 m bays, on the sill.
    # The lower tray has room for rye loaves. The shallower upper
    # rack shows pale split rolls with one round, lighter loaf.
    left,right=-.895126,.895126
    base=.089
    upper=.4576654
    for i,(u,l,d,h,c,k,a) in enumerate([
        (left-.288,.221,.103,.188,'a85427',3,.093),
        (left+.306,.201,.107,.166,'964221',2,-.12),
        (right-.301,.214,.099,.151,'9b4825',3,.093),
        (right+.295,.219,.098,.173,'ad602f',4,-.14)]):
        loaf(p,low,u,base,.003*(i%2),l,d,h,c,k,a)
    loaf(p,low,right+.297,upper,0,.195,.109,.179,'d99043',2,.139)
    for i,u in enumerate([left-.294,left+.307,right-.302]):
        for s in sides:
            c=['cf873c','e1a051','d39950'][i]
            loaf(p,low,u+s*.115,upper,.019*s,.098,.083,.11+.011*s,c,1,.377*s)


if __name__=='__main__':
    empty()
    for name,near,far,sculpt in [
        ('klenzKringle',6400,1270,partial(kringle,lane=False)),
        ('faberKringle',6400,1270,partial(kringle,lane=True)),
        ('smedKey',5100,1090,locksmith),
        ('klenzBread',4560,830,bread),
    ]:
        model(name,near,far,centre=False,ground=False,proxy=True)(sculpt)
    save(sys.argv[-1])
