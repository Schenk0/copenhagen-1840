"""Timber coasters at the exchange. Christensen describes their bowsprits
over the roadway and timber stacked right out onto the quay. The hull,
rigging, fastening and the various loads are interpretations."""
from cargo import *


def freight(p):
    b=Coaster()
    ticks=[-.963+i*.0655 for i in range(30)]
    strakes(p,b,ticks)
    deck(p,b,ticks)
    bower(p,b)
    anchor_windlass(p)
    # Aft hatch and steering position
    for i in range(4):
        h=.875+i*.119
        for s in sides:
            beam(p,[(-4.121,h,s*.784),(-2.884,h,s*.784)],.08,.115,drift if i%2 else oak,SLAT)
            beam(p,[(-3.501+s*.591,h,-.751),(-3.501+s*.591,h,.751)],.061,.115,oak,SLAT)
    for i in range(-4,5):
        z=i*.192
        beam(p,[(-4.182,1.321-.066*z*z,z),(-2.793,1.321-.066*z*z,z)],.189,.079,ash,BAND)
    for s in sides:
        for i in range(2):
            x=-3.821+i*.593
            plank(p,(x,1.132,s*.84),(.379,.236,.05),black,RAIL)
            plank(p,(x,1.132,s*.879),(.32,.186,.02),'302a24',LEAD)
            for x1 in [x-.155,x,x+.155]:
                plank(p,(x1,1.13,s*.891),(.037,.209,.029),drift,RAIL)
    # A long stack on each side of the main hatch, some ends a little
    # rough and uneven. Dunnage, lashings and short odds of cordage.
    for s in sides:
        for x in [-1.97,-.454,1.916]:
            beam(p,[(x,.864,s*.284),(x,.87,s*1.22)],.138,.134,'65432c',SLAT)
        for i in range(4):
            for j in range(8):
                dz=.405+.217*i
                z=dz*s
                h=.968+.077*j
                x=-2.482+p.random.uniform(-.136,.16)
                end=2.79+p.random.uniform(-.238,.215)
                tint=p.random.choice(['9a754d','af8957','b39773','936d46','a88050','b78e5e'])
                beam(p,[(x,h,z),(end,h,z+.019*s)],.213,.074,tint,SLAT)
                if j>=2 and i%2==1:
                    beam(p,[(end,h,z+.02*s),(end+.012,h,z+.02*s)],.213,.074,'bd9f77',SLAT)
        for x in [-1.84,1.916]:
            curve=[(x,.793,s*1.347),(x,1.313,s*1.214),(x,1.561,s*1.185),
                  (x,1.604,s*1.083),(x,1.608,s*.391),(x,1.544,s*.28),(x,.814,s*.174)]
            cable(p,curve,.025,hemp)
            cable(p,[(u+.042,v,w) for u,v,w in curve],.02,hemp)
            plank(p,(x,.937,1.319*s),(.091,.437,.071),drift,SLAT)
        coil(p,-3.563,.841,s*1.049,4,.119,.012)
    coil(p,-.829,.814,-.013,5,.149,.015)
    for i in range(3):
        x=-.371+.227*i
        beam(p,[(x,1.638,-1.318),(x-.123,1.662,1.349)],.216,.056,'9b784d',SLAT)


def headgear(p):
    # A raised jib boom, bobstay and guys over the quay.
    for start,end,a,b in [((3.128,1.281,0),(5.668,1.733,0),.122,.132),
            ((5.668,1.733,0),(8.344,2.833,0),.131,.091),((7.445,2.548,.067),(9.531,3.349,.067),.076,.046)]:
        p.tube([start,end],[a,b],drift,0,DECK,13)
        for t in [.042,.92]:
            o=Vector(start).lerp(Vector(end),t)
            v=(Vector(end)-Vector(start)).normalized()*.063
            p.tube([o-v,o+v],lerp(a,b,t)+.012,tar,0,LEAD,13)
    for s in sides:
        cable(p,[(5.404,.763,.23*s),(8.326,2.773,.027*s),(9.491,3.311,.067)],.017,tar,.016)
        cable(p,[(4.217,1.357,1.561*s),(7.784,2.627,.043*s)],.021,'49362b',.059)
        for x,y in [(3.312,1.34),(5.438,1.692)]:
            beam(p,[(x,.873,s*.081),(x,y,s*.081)],.103,.151,oak,RAIL,True)
    bundle(p,(5.816,1.956,-.021),(8.257,3.005,-.013),.116,8)


def traveller(p,mx,end,h,after):
    """Lowered fore-and-aft canvas on a gaff."""
    a=(mx-.037,2.013,0)
    b=(end,2.339,0)
    p.tube([a,b],[.103,.064],ash,0,DECK,10)
    p.tube([(mx,2.358,.023),(end+.434,2.688,.015)],[.083,.062],oak,0,DECK,10)
    bundle(p,(mx-.063,2.197,0),(end+.26,2.461,.016),.132,7)
    for x in [mx-.18,end+.448]:
        block(p,(x,2.774,.041),.073)
        cable(p,[(x,2.611,.043),(mx-.147,h,.067),(mx,1.662,.214)],.016,'a57e48',.053)
    cable(p,[b,(mx-.123,h+.183,0)],.017,tar,.049)
    for s in sides:
        cable(p,[b,(-5.09 if after else end+.173,1.257,1.001*s)],.016,hemp,.042)


def tall(p,count):
    headgear(p)
    two=count==2
    spars=[(2.472,8.781),(-1.169,9.645)] if two else [(2.66,8.24),(-.137,9.022),(-2.331,7.234)]
    tops=[]
    for j,(x,h) in enumerate(spars):
        last=j==count-1
        high=(x-.173,h,0)
        low=(x,.821,0)
        peak=(x-.252,h+1.052,0)
        p.tube([low,high,peak],[.119,.091,.068],ash,0,DECK,13)
        for y in [1.681,2.107,3.247,h-1.339,h-.13,h+.06,h+.816,h+1.059]:
            u=x-.0176*y
            p.tube([(u,y-.027,0),(u,y+.027,0)],.144 if y<3 else .117 if y<h else .092,tar,0,RAIL,13)
        shrouds(p,high[0],h,x,last)
        if last or two:
            traveller(p,x,-6.018 if last else -1.019,h,last)
            p.tube([(x-.16,h,.063),(x-.297,h+2.271,.063)],[.077,.036],oak,0,DECK,8)
            tip=(x-.297,h+2.271,.063)
        else:
            tip=yards(p,high[0],h+.717,True)
        tops.append(tip)
        if j==0:
            for a,b in [((5.687,1.846,0),high),((9.517,3.337,.067),tip),((8.274,2.896,0),peak)]:
                cable(p,[a,b],.018,tar,.05)
        else:
            cable(p,[tops[j-1],tip],.018,'33261f',.079)
            cable(p,[(spars[j-1][0],h-.187,0),tip],.012,tar,.065)
        for s in sides:
            cable(p,[tip,(x-1.456,1.084,1.673*s)],.018,tar,.094)
            cable(p,[(x,1.586,s*.133),(x-.171,h-.217,s*.093)],.011,hemp,.058)
    if two:
        h=spars[0][1]
        for i in range(2):
            x=2.447
            y=h-1.375+i*1.92
            w=2.628-.51*i
            p.tube([(x,y,-w),(x,y,0),(x,y,w)],[.048,.084,.048],drift,0,DECK,10)
            bundle(p,(x,y+.072,-w*.874),(x,y+.072,w*.874),.099,8)
            for s in sides:cable(p,[(x,y,w*s),tops[0]],.013,tar,.062)


def drying(p):
    """Partly set sprit and jib on the small boat at the bend in the quay."""
    def panel(u,v):
        b=sin(pi*u)
        a=sin(pi*v)
        x=1.38+1.741*u*(1-v)-.193*v
        y=.962-.171*u+v*(3.836+.171*u)
        z=-.094-.082*(1-v)-.227*b*a-.031*sin(13*u+28*v)*a-.048*b
        return Vector((x,y,z))
    for j in range(5):
        arr=[]
        st=[]
        weights=[]
        for i in range(5):
            u=(j+i*.25)/5.
            row=[]
            for n in range(24):
                v=n/23.
                pt=panel(u,v)
                row.append(pt)
                st.append((.563*(j+i*.25),pt[1]))
                weights.append(.051+.37*sin(u*pi)*sin(v*pi))
            arr.append(row)
        start=len(p.pos)
        p.seam(arr,'c4b099',0,SAIL,closed=False,uv=st)
        swinging(p,start,weights)
    for u in [0,1]:
        cable(p,[panel(u,i/21)for i in range(22)],.019,stitch)
    cable(p,[panel(i/22,0)for i in range(23)],.014,stitch)
    cable(p,[panel(0,0),(.426,.753,-.701),(-1.671,.674,-.918)],.011,hemp,.041)
    cable(p,[panel(0,1),(1.19,4.837,0),(1.321,1.162,.046)],.012,tar,.058)


def timber_trade():
    model('trader',27012,2817,False,False)(freight)
    model('poles',23568,4218,False,False)(lambda p:tall(p,2))
    model('tallship',38492,6917,False,False)(lambda p:tall(p,3))
    model('jib',3412,268,False,False)(drying)
