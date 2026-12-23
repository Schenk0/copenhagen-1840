"""Classical costume and poses on Lamoureux's monument.

All measurements here are in metres, before enlarging the mounted group.
Work with each figure facing +Z, then turn the charger towards +X.
"""
from figures import face,drape,swivel,hoop,lathe,rock,dress,hair,STONE
from sewing import Vector,pi,tau,sin,cos,sides


def line(p,path,r,n=10,s=3):
    p.tube(path,r,dress,0,STONE,n,s)


def mass(p,at,size,n=12):
    p.bead(at,size,rock,0,STONE,n,7)


def helmet(p,at,scale,yaw,tilt,laurel=True):
    x,y,z=at
    start=len(p.pos)
    p.ellipse([(0,.093,-.012,.108,.13),(0,.109,.009,.124,.155),
        (0,.125,.006,.117,.148),(0,.132,.003,.114,.117),(0,.176,-.007,.106,.107),
        (0,.207,-.018,.072,.088),(0,.227,-.024,.029,.035)],rock,0,STONE,n=30,sub=2)
    for h in (.115,.143):
        hoop(p,0,h,-.007,.115,.129,.007,dress,STONE)
    # A roll over the nape, the engraved brow piece and the horsehair crest.
    for s in sides:
        line(p,[(s*.066,.124,.104),(s*.061,.155,.091),(s*.078,.182,.027),
             (s*.081,.162,-.039),(s*.042,.149,-.109)],.009,7)
        if laurel:
            for j in range(10):
                a=j*.276
                k=len(p.pos)
                q=(s*.111*sin(a),.156+.011*sin(3*a),.115*cos(a)-.003)
                mass(p,q,(.013,.026,.008),6)
                swivel(p,k,q,yaw=s*a,roll=s*(.492 if j%2 else 1.109))
        line(p,[(s*.086,.133,.05),(s*.114,.118,.004),
            (s*.111,.074,-.028),(s*.093,.022,-.021)],[.016,.031,.023,.013])
    line(p,[(0,.163,.098),(0,.228,.029),(0,.243,-.064),
            (0,.157,-.139),(0,.056,-.174)],[.011,.023,.032,.024,.01])
    for i in range(-4,5):
        d=i*.008
        line(p,[(d,.211,.017),(d,.254,-.021),(d,.244,-.1),
            (d,.167,-.134),(d,.101,-.173)],
            [.013,.021,.022,.018,.007],7)
    for j in range(start,len(p.pos)):
        u,w,h=p.pos[j]
        p.pos[j]=(x+u*scale,-z+w*scale,y+h*scale)
    swivel(p,start,at,yaw=yaw,pitch=tilt)


def hand(p,s,q):
    x,y,z=q
    mass(p,q,(.047,.062,.047))
    for j in range(4):
        h=y+(j-1.5)*.021
        line(p,[(x+.031*s,h,z),(x+.028*s,h,z+.032),(x-.016*s,h,z+.043),
             (x-.043*s,h,z+.013)],[.014,.016,.014,.011],7,2)
    line(p,[(x-.029*s,y+.026,z-.043),(x-.051*s,y+.04,z-.001),
        (x-.031*s,y+.021,z+.034)],[.024,.018,.011],7,2)


def arm(p,s,start,elbow,grip):
    shoulder=Vector(start)
    bend=Vector(elbow)
    wrist=Vector(grip).lerp(bend,.251)
    line(p,[shoulder,shoulder.lerp(bend,.213),shoulder.lerp(bend,.517),
        shoulder.lerp(bend,.91),bend,bend.lerp(wrist,.309),bend.lerp(wrist,.808),
        wrist,grip],[.083,.089,.073,.052,.054,.071,.047,.038,.045],13)
    hand(p,s,grip)


def armour(p,centre):
    x,y,z=centre
    start=len(p.pos)
    p.ellipse([(0,0,0,.172,.137),(0,.037,0,.184,.146),(0,.068,.001,.158,.138),
        (0,.196,.007,.172,.14),(0,.27,.013,.21,.152),
        (0,.343,.005,.217,.138),(0,.388,0,.169,.103),(0,.397,0,.088,.082)],
        rock,0,STONE,32,sub=3)
    for h,w,d in [(.016,.181,.144),(.059,.168,.141)]:
        hoop(p,0,h,.003,w,d,.009,dress,STONE)
    for s in sides:
        mass(p,(.091*s,.258,.12),(.093,.066,.049))
        line(p,[(s*.242,.273,.018),(s*.176,.363,.087),(s*.131,.396,.026),
            (s*.146,.377,-.066),(s*.195,.311,-.094)],[.019,.044,.046,.039,.037])
        for j in range(9):
            a=j*.343
            # Pteruges under the shoulder cup.
            line(p,[(s*(.196+.043*sin(a)),.313,.075*cos(a)),
                (s*(.215+.086*sin(a)),.268,.09*cos(a)),
                (s*(.218+.099*sin(a)),.205+.012*sin(3*a),.097*cos(a))],
                [.03,.024,.013],7,2)
        line(p,[(s*.136,.13,.091),(s*.061,.121,.133),
            (s*.015,.166,.144),(s*.101,.165,.116)],[.01,.012,.014,.009])
    mass(p,(0,.254,.178),(.046,.052,.023))
    for j in range(start,len(p.pos)):
        u,w,h=p.pos[j]
        p.pos[j]=(x+u,w-z,y+h)


def foot(p,s,q):
    x,y,z=q
    mass(p,q,(.051,.071,.057))
    mass(p,(x,y-.044,z+.062),(.064,.046,.126))
    for j in range(5):
        mass(p,(x+s*(j-2)*.021,y-.059,z+.17-.008*j),
            (.015,.021,.037-.003*j),7)


def prince(p,bit):
    a=len(p.pos)
    armour(p,(0,1.739,-.079))
    # A deeply cut sash from one shoulder across the breastplate.
    for i in range(4):
        d=i*.024
        line(p,[(-.181,2.067-d*.24,-.191),(-.137+d,2.144,-.103),
            (-.123+d,2.11,-.014),(-.053+d,2.049,.081),
            (.079+d*.61,1.957-d,.077),(.173,1.897-d,-.061)],
            [.021,.031,.031,.028,.021,.024])
    # Wide mantle, with a folded fall behind the right arm.
    drape(p,[(-.093,1.686,-.278,.147,.162),(-.058,1.758,-.243,.141,.154),
        (-.052,1.928,-.201,.237,.119),(-.027,2.058,-.133,.239,.14),
        (0,2.129,-.069,.148,.063)],depth=.017,start=1.216,end=5.263)
    # Fluted skirt, low in back and lifted over the thighs.
    rows=[]
    for j in range(12):
        t=j/11
        row=[]
        for i in range(83):
            r=i*tau/83
            pleat=(.011*cos(r*16)+.009*cos(r*24-.91*t))*(.33+t)
            w=.166+.189*t+.039*t*t+pleat
            d=.139+.133*t+pleat
            row.append((w*sin(r),1.776-t*(.397-.106*cos(r)**2)+.012*sin(9*r),
                -.094+d*cos(r)+.051*t))
        rows.append(row)
    p.seam(rows,dress,0,STONE,reverse=True)
    for row in rows[-1],rows[-2]:line(p,[*row,row[0]],.009,6,1)
    for s in sides:
        knee=(s*.389,1.298,.122)
        ankle=(s*.398,.849,.077)
        line(p,[(s*.112,1.588,-.127),(s*.268,1.488,.016),
            (s*.331,1.407,.091),knee,(s*.409,1.201,.119),(s*.419,1.079,.077),
            (s*.41,.946,.078),ankle],[.162,.124,.102,.069,.078,.073,.05,.043],15)
        mass(p,(s*.388,1.289,.162),(.069,.083,.045))
        foot(p,s,ankle)
        hoop(p,ankle[0],.887,ankle[2],.051,.052,.009,hair,STONE)
    line(p,[(0,2.074,-.077),(0,2.189,-.11),(0,2.266,-.085)],[.114,.072,.082],18)
    face(p,3,(0,2.222,-.072),1.154,yaw=.211,pitch=.136)
    helmet(p,(0,2.222,-.072),1.152,.211,.136)
    # Long curled locks below the helmet, after the old photographs.
    for j in range(14):
        t=1.12+j*.316
        line(p,[(.091*sin(t),2.358,-.078+.096*cos(t)),(.122*sin(t),2.293,-.089+.096*cos(t)),
            (.096*sin(t+.196),2.246,-.094+.122*cos(t)),(.125*sin(t-.031),2.19,-.138+.131*cos(t)),
            (.128*sin(t+.073),2.137,-.145+.11*cos(t))],[.021,.028,.019,.027,.014],8)
    arm(p,-1,(-.196,2.053,-.073),(-.29,1.827,-.075),(-.253,1.697,.147))
    arm(p,1,(.193,2.056,-.073),(.268,1.811,-.158),(.119,1.711,.174))
    line(p,[(-.278,1.293,.061),(-.231,2.029,.219)],.028,14,1)
    line(p,[(.266,1.833,-.019),(.354,1.621,-.149),(.43,1.18,-.171)],
        [.013,.032,.019],12)
    swivel(p,a,(0,0,0),yaw=pi/2)
    for s,(x,y,z) in zip(sides,bit):
        line(p,[(x,y,z),(x-.069,y-.146,s*.151),(.642,1.356,s*.267),
            (.393,1.507,s*.235),(.18,1.716,-.116)],
            [.01,.013,.009,.011,.008],7)


def envy(p):
    # A twisted figure under the raised hoof supports the heavy lead.
    # Extend the folded garment all the way across the fallen figure.
    line(p,[(-.396,.077,.037),(-.137,.135,.037),(.18,.16,.038),(.412,.174,.035),
        (.648,.136,.01),(.782,.102,.008),(.958,.079,.02)],
        [.085,.149,.153,.146,.173,.153,.065],15)
    for j in range(10):
        a=.49+.282*j
        x=sin(a)
        z=cos(a)
        line(p,[(-.39,.05+.048*x,.049+.039*z),(.052+.016*x,.118+.13*x,.029+.149*z),
            (.26,.125+.143*x,.054+.133*z),(.458,.171+.146*x,.055+.155*z),
            (.661,.132+.174*x,.033+.176*z),(.79,.069+.123*x,.005+.194*z)],
            [.026,.054,.031,.056,.031,.027],7)
    a=len(p.pos)
    face(p,2,(0,0,0),1.093,beard=True)
    swivel(p,a,(0,0,0),yaw=1.173,pitch=-.305,roll=-1.569)
    for j in range(a,len(p.pos)):
        u,w,h=p.pos[j]
        p.pos[j]=(.928+u,w-.017,h+.084)
    # One knee rises to the belly, the other leg trails on the ground.
    line(p,[(.19,.137,-.09),(-.064,.111,-.141),(-.284,.072,-.157),
         (-.664,.061,-.113),(-.881,.048,-.122),(-.966,.091,-.097)],
        [.141,.124,.091,.072,.052,.04])
    line(p,[(.227,.177,.12),(.133,.407,.159),(.061,.712,.154),(.033,.697,.145),
        (-.107,.493,.115),(-.23,.246,.07),(-.327,.158,.066)],
        [.133,.13,.081,.082,.084,.051,.056])
    line(p,[(.693,.133,-.132),(.549,.209,-.26),(.325,.288,-.21),(.216,.337,-.091),
        (.183,.422,.073)],[.083,.076,.065,.044,.036])
    hand(p,-1,(.177,.423,.087))
    line(p,[(.766,.142,.133),(.984,.119,.243),(1.075,.076,.196),
        (1.163,-.071,.153),(1.104,-.098,.089)],[.102,.067,.06,.044,.043])
    hand(p,1,(1.098,-.103,.072))


def seated(p,which):
    # The seated pairs share a narrow ledge. Vary the crossed legs, angle
    # of the hips, shoulders and gaze before adding each attribute.
    a=len(p.pos)
    warrior=which in ('Alexander','Minerva')
    giant=which=='Hercules'
    female=which in ('Minerva','Artemisia')
    outside=-1 if which in ('Minerva','Artemisia') else 1
    near=outside if which in ('Alexander','Artemisia') else -outside
    twist=outside*(.091 if warrior else .167)
    for s in sides:
        down=near==s
        x,y,z=s*(.159 if down else .149),.97,.343 if down else .375
        q=(x,y,z)
        footAt=(x+.039*s,.414 if down else .487,.427 if down else .275)
        line(p,[(s*.103,.971,-.029),(s*.113,.962,.106),(s*.134,.954,.247),q,
            (x,.913,z+.011),(.5*(x+footAt[0]),.766,(z+footAt[2])*.5),
            (footAt[0],.572,footAt[2]),footAt],
            [.141,.137,.121,.092,.081,.078,.049,.043],15)
        mass(p,(x,.961,z+.041),(.071,.077,.068))
        foot(p,s,footAt)
        # A folded hem across each leg, rising at the knee.
        rows=[]
        for j in range(12):
            t=j/11
            section=[]
            for i in range(40):
                k=i*tau/40
                r=.177-.046*t+.011*cos(9*k+1.336*t)
                h=.144+.014*cos(8*k-.984*t)
                section.append((s*.115+s*.041*t+r*cos(k),.964+h*sin(k),
                    -.042+t*(.387+.109*max(sin(k),-.41))))
            rows.append(section)
        p.seam(rows,dress,0,STONE)
        line(p,rows[-1]+[rows[-1][0]],.009,6,1)
        if female or not down:
            dx=footAt[0]
            drape(p,[(dx,.337 if not down else .516,.222,.103,.119),
                (dx,.617 if not down else .764,.243,.104,.139),
                (x,.841,.302,.113,.124),(x,.956,.336,.116,.111)],
                33,.013,start=-1.047,end=4.79)
    swivel(p,a,(0,.962,0),yaw=twist)
    neck=(.013*outside,1.572,.019)
    if warrior:
        armour(p,(0,1.046,.004))
    else:
        drape(p,[(0,.948,0,.207,.142),(0,1.081,.002,.171,.144),(0,1.184,0,.157,.128),
            (.013*outside,1.301,.014,.194,.154),(.017*outside,1.41,.006,.22,.141),
            (.026*outside,1.466,0,.177,.097),neck+(.068,.081)],n=52,depth=.009)
    # A roll of gathered fabric over the waist and back of the seat.
    drape(p,[(0,.472,-.146,.205,.152),(0,.837,-.091,.245,.201),
            (0,.955,-.069,.23,.184),(.076*outside,1.24,-.084,.169,.087),
            (.129*outside,1.479,-.031,.076,.064)],40,.018,start=1.179,end=5.163)
    for j in range(5):
        d=j*.023
        line(p,[(.242*outside,1.343+d,-.094),(.191*outside,1.48+d*.236,.029),
            (.124*outside,1.362+d,.153),(-.026*outside,1.337-d*.541,.181),
            (-.157*outside,1.346-d,.119),(-.216*outside,1.426-d,.029)],
            [.026,.036,.034,.027,.023,.02])
        line(p,[(.214*outside,1.09-d,-.081),(.193*outside,1.085-d,.121),
            (.032*outside,1.114-d,.213+d*.81),(-.064*outside,1.069-d,.212+d),
            (-.194*outside,1.04-d,.078)],[.035,.029,.031,.026,.041])
    line(p,[(0,1.389,0),(0,1.477,.012),neck],[.108,.071,.082],18)
    yaw=outside*(.375 if warrior else .617)
    tilt=-.031 if giant else .085
    face(p,{'Minerva':6,'Artemisia':10,'Alexander':12,'Hercules':2}[which],
        neck,1.062,yaw=yaw,pitch=tilt,beard=giant)
    if warrior:
        helmet(p,neck,1.081,yaw,tilt,which=='Alexander')
    if which=='Artemisia':
        # The queen's pointed diadem.
        a=len(p.pos)
        for i in range(10):
            t=tau*i/10
            line(p,[(.098*sin(t),1.713,.018+.112*cos(t)),
                (.109*sin(t),1.798,.018+.117*cos(t))],[.023,.002],7,1)
        hoop(p,0,1.722,.017,.106,.113,.017,dress,STONE)
        mass(p,(0,1.712,.016),(.111,.062,.109))
        swivel(p,a,neck,yaw=yaw,pitch=tilt)
    if which=='Minerva':
        arm(p,-1,(-.189,1.383,0),(-.338,1.179,.136),(-.296,1.465,.326))
        arm(p,1,(.196,1.391,.02),(.267,1.183,.056),(.189,1.05,.298))
        line(p,[(-.29,.307,.33),(-.296,1.465,.328),(-.309,2.067,.323)],.014,10,1)
        line(p,[(-.309,2.011,.323),(-.311,2.071,.323),
            (-.314,2.173,.323)],[.01,.036,.001],8,1)
        mass(p,(0,1.329,.219),(.051,.064,.023))
        # A round shield propped against the leg.
        k=len(p.pos)
        mass(p,(.278,.789,.307),(.302,.318,.041),22)
        for r in (.105,.247,.302):
            s=len(p.pos)
            hoop(p,.278,.789,.35,r,r,.011,dress,STONE)
            swivel(p,s,(.278,.789,.35),pitch=pi/2)
        mass(p,(.278,.789,.372),(.094,.094,.069))
        swivel(p,k,(.278,.789,.307),yaw=.997,pitch=-.209)
    if which=='Hercules':
        arm(p,1,(.206,1.41,.038),(.294,1.14,.171),(.479,1.221,.362))
        arm(p,-1,(-.182,1.378,.04),(-.274,1.142,.109),(-.016,1.174,.268))
        # Knotted club over the shoulder and fruit in the other hand.
        line(p,[(-.059,1.146,.312),(.152,1.338,.122),(.388,1.492,-.029),
            (.427,1.553,-.093)],[.034,.046,.069,.061],12)
        for u,v,w in [(.261,1.449,.067),(.319,1.39,.093),(.422,1.519,-.136)]:
            mass(p,(u,v,w),(.053,.038,.051))
        mass(p,(.48,1.284,.364),.054)
    if which=='Artemisia':
        arm(p,-1,(-.198,1.361,.035),(-.31,1.159,.219),(-.476,1.011,.373))
        arm(p,1,(.188,1.402,.041),(.276,1.163,.126),(.368,1.063,.329))
        lathe(p,[(1.031,.051),(1.044,.061),(1.062,.034),(1.109,.079),
            (1.189,.071),(1.205,.044),(1.231,.065)],rock,STONE,18,.246,.218)
    if which=='Alexander':
        arm(p,1,(.199,1.408,.036),(.287,1.151,.118),(.512,1.206,.293))
        arm(p,-1,(-.19,1.386,.04),(-.289,1.119,.043),(-.35,.956,.213))
        # Sword drawn low. The free hand holds the Gordian knot.
        line(p,[(-.327,1.081,.195),(-.364,.871,.236),(-.451,.51,.468)],
            [.021,.027,.002],8,1)
        line(p,[(-.452,.859,.234),(-.266,.867,.249)],.014,7,1)
        for j in range(3):
            s=len(p.pos)
            hoop(p,.512,1.269,.295,.052,.043,.017,dress,STONE,17)
            swivel(p,s,(.512,1.269,.295),pitch=.628*j,roll=.77*j)
        line(p,[(.523,1.3,.296),(.521,1.381,.311),(.566,1.395,.35)],.012)
        line(p,[(.515,1.21,.294),(.523,1.147,.306),(.562,1.135,.338)],.013)


def guardians(p):
    for name,x,z in [('Minerva',.917,-.957),('Hercules',-.943,-.957),
                     ('Artemisia',-.931,.957),('Alexander',.922,.957)]:
        start=len(p.pos)
        seated(p,name)
        swivel(p,start,(0,0,0),yaw=pi if z<0 else 0)
        for j in range(start,len(p.pos)):
            u,w,h=p.pos[j]
            p.pos[j]=(x+u*1.593,w*1.593-z,(h-.32)*1.593+.279-3.137)
