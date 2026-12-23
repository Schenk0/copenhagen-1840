"""Original reliefs for Eigtved’s pavilions and Le Clerc’s bridge.
Blender in background, --python scripts/art/petzold.py -- petzold.glb.
Working in metres. In each relief the viewer stands at negative Z.
"""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).parent))
from classic import *

ivory='e5dbcb'
deep='b8aa96'
sand='cdbfa9'
silk='d8ccb8'
gold='ecc368'
burnish='b98631'


def wire(p,path,r,c=ivory,n=8,m=4):
    p.tube(path,r,c,0,STONE,n,m)


def oval(p,x,y,z,w,h,d,c=ivory,n=12):
    p.bead((x,y,z),(w,h,d),c,0,STONE,n,8)


def edge(p,path,r,c=ivory,z=0,n=7):
    wire(p,[(x,y,z) for x,y in path],r,c,n)


def rim(p,x,y,z,w,h,r,c=ivory):
    p.tube([(x+w*cos(tau*i/48),y+h*sin(tau*i/48),z) for i in range(49)],
        r,c,0,STONE,8,cap=False)


def crown(p):
    # Closed crown with eight ribs, raised pearls, cross and orb.
    lathe(p,[(0,.341),(.052,.336),(.053,.352),(.08,.376),(.194,.389),
        (.217,.423),(.257,.414),(.268,.398)],gold,BRASS,40)
    for h,w,d in [(.059,.361,.027),(.091,.379,.012),(.194,.399,.018),(.249,.419,.015)]:
        hoop(p,0,h,0,w,w,d,gold,BRASS,48)
    p.ellipse([(0,y,0,r,r) for y,r in [(.234,.386),(.342,.389),(.462,.34),
            (.558,.164),(.574,.072)]],'b48945',0,BRASS,28)
    for i in range(8):
        a=tau*i/8
        pt=lambda u,y,n:(u*cos(a)+n*sin(a),y,u*sin(a)-n*cos(a))
        p.tube([pt(0,h,r) for h,r in [(.172,.387),(.272,.436),(.404,.481),(.568,.389),
            (.592,.207),(.657,.105),(.716,.047)]],[.033,.058,.054,.041,.039,.037,.039],gold,0,BRASS,10,5)
        for h,r in [(.143,.391),(.299,.497),(.416,.531),(.545,.493),(.623,.375),(.656,.205)]:
            p.bead(pt(0,h,r),(.036,.039,.032),gold,0,BRASS,8,5)
        for s in sides:
            p.tube([pt(s*x,y,r) for x,y,r in [(0,.25,.433),(.067,.321,.442),(.122,.348,.417),
                (.142,.296,.392),(.104,.31,.417)]],[.028,.042,.032,.031,.023],gold,0,BRASS,7,5)
        p.bead(pt(.138,.173,.379),(.055,.055,.039),burnish,0,BRASS,10,7)
    p.bead((0,.761,0),(.112,.107,.112),gold,0,BRASS,20,12)
    hoop(p,0,.761,0,.111,.111,.019,gold,BRASS,24)
    plank(p,(0,.926,0),(.043,.211,.041),gold,BRASS,.006)
    plank(p,(0,.947,0),(.163,.041,.041),gold,BRASS,.006)


def shell(p):
    # Cockleshell and folded wings above the keystone.
    for i in range(13):
        a=(i-6)*.164
        x=sin(a)*.573
        wire(p,[(.107*x,-.128,-.044),(.376*x,.144,-.146),
            (.914*x,.081+.41*cos(a),-.122),(.867*x,.195+.457*cos(a),-.027)],
            [.032,.052,.065,.044],ivory if i%2 else silk)
    for s in sides:
        spiral(p,s*.641,.079,-.139,.238,-s,.106,.091)
        edge(p,[(s*.028,-.106),(s*.356,.219),(s*.552,.259),(s*.681,.148)],
             [.061,.077,.038,.024],silk,-.189)
        edge(p,[(s*.108,-.106),(s*.467,-.158),(s*.914,.022),(s*1.14,.235)],
             [.063,.057,.032,.007],ivory,-.121)
        for j in range(4):
            leaf_tip(p,s*(.314+.196*j),.137+j*.033,-.027,.192,.24-j*.018,.114,-.303*s,silk)
    rosette(p,0,-.078,-.23,.113)


def portrait(p,queen):
    # Profile cut into a recessed, moulded oval.
    s=-1 if queen else 1
    oval(p,0,0,.009,.505,.61,.087,deep,28)
    rim(p,0,0,-.043,.522,.621,.041,sand)
    rim(p,0,0,-.088,.463,.569,.019,ivory)
    rim(p,0,0,-.051,.586,.692,.037,ivory)
    oval(p,-.032*s,.084,-.127,.194,.252,.098,ivory,22)
    oval(p,.042*s,-.043,-.119,.141,.129,.117,silk)
    edge(p,[(s*.114,.267),(s*.172,.135),(s*.226,.034),(s*.166,.029),(s*.166,-.089),
        (s*.109,-.15)], [.035,.038,.019,.027,.039,.031],ivory,-.166)
    oval(p,.116*s,.076,-.217,.04,.019,.018,deep)
    edge(p,[(s*.071,.112),(s*.117,.131),(s*.171,.118)],.017,ivory,-.217)
    edge(p,[(s*.049,-.129),(s*.058,-.226),(s*.237,-.327)],[.081,.093,.047],silk,-.123)
    oval(p,-.027*s,-.323,-.125,.262,.111,.087)
    edge(p,[(-.243*s,-.246),(-.053*s,-.343),(.269*s,-.361)], [.049,.042,.012],silk,-.199)
    for j in range(11):
        a=pi*.348+j*.243
        oval(p,s*(-.041+.187*cos(a)),.106+.243*sin(a),-.175,.064,.071,.061,sand)
    if queen:
        oval(p,-.206*s,.222,-.178,.121,.121,.079,silk)
        for j in range(9):oval(p,s*(.157-.036*j),.259+j*.009,-.224,.022,.021,.022)
    else:
        edge(p,[(s*.207,.219),(.091*s,.34),(-.107*s,.373),(-.243*s,.24)],
             [.011,.034,.052,.033],silk,-.193)
        edge(p,[(-.148*s,.258),(-.219*s,.036),(-.265*s,-.192)],[.084,.055,.027],silk,-.18)
    for s in sides:
        spiral(p,s*.667,.414,-.072,.162,-s,.056,.075)
        spiral(p,s*.579,-.386,-.063,.118,s,.052,.077)
        edge(p,[(s*.12,-.72),(s*.542,-.466),(s*.734,.083),(s*.706,.502)],
             [.019,.029,.048,.03],sand,-.06)
        for i in range(8):
            a=.334*i-.91
            origin=len(p.pos)
            h=.202+.046*cos(i*2)
            x,y=s*.664*cos(a),.738*sin(a)
            leaf_tip(p,x,y,-.031,.163,h,.086,s*.287,silk)
            swivel(p,origin,(x,y,0),0,0,s*(a-.639))
    rosette(p,0,.716,-.088,.15)
    for s in sides:
        edge(p,[(0,.679),(s*.21,.774),(s*.316,.631),(s*.505,.667)],
             [.055,.073,.036,.012],silk,-.127)


def monogram(p,queen):
    # Shield, moulded border, clasp and intertwined royal initials.
    rows=[]
    for z,b in [(.059,1.08),(-.061,1.06),(-.14,.94),(-.177,.85)]:
        rows.append([((.861-.211*(.5-sin(a)*.5)**3)*b*cos(a),b*sin(a),z)
                     for a in [tau*i/52 for i in range(52)]])
    p.seam(rows,sand,0,STONE,cap=True)
    for v,z,q in [(1.037,-.102,.058),(.922,-.166,.021)]:
        p.tube([((.861-.211*(.5-sin(a)*.5)**3)*v*cos(a),v*sin(a),z)
              for a in [tau*i/52 for i in range(53)]],q,silk,0,STONE,8,cap=False)
    if queen:
        paths=[
            [(.274,.368),(.147,.526),(-.26,.416),(-.307,.223),(.129,-.014),
            (.162,-.264),(-.176,-.439),(-.39,-.354),(-.321,-.254)],
            [(-.385,-.474),(-.191,.323),(-.108,-.196),(.313,.448),(.233,-.407),(.429,-.273)]]
    else:
        paths=[
            [(.299,.309),(.19,.524),(-.194,.362),(-.461,-.074),(-.397,-.383),
             (-.099,-.443),(.238,-.277),(.321,-.111)],
            [(-.44,.169),(-.248,.327),(-.19,-.374),(.255,.542),(.454,.442),(.325,.379)],
            [(.461,.233),(.164,-.387),(.296,-.443),(.469,-.297)]]
    for i,path in enumerate(paths):edge(p,path,.051 if i==0 else .035,ivory,-.211)
    for s in sides:
        spiral(p,.673*s,.604,-.031,.264,s,.116,.169)
        spiral(p,.587*s,-.584,-.034,.137,-s,.151,.154)
        edge(p,[(0,.887),(s*.32,.787),(s*.711,.693),(s*.812,.209)],
            [.066,.098,.073,.02],silk,-.181)
        edge(p,[(s*.03,-.971),(s*.423,-.856),(s*.759,-.684),(s*.941,-.22)],
            [.039,.087,.085,.043],silk,-.081)
        for i in range(5):leaf_tip(p,s*(.866+.026*sin(i*1.24)),-.474+i*.207,-.038,.269,.36,.19,-s*.44,silk)
    rosette(p,0,-.935,-.14,.166)
    rosette(p,0,.869,-.205,.139)


def festoon(p):
    for i in range(35):
        q=i/17.-1
        x=q*1.54
        y=-.323*(1-q*q)
        oval(p,x,y,-.024,.09,.089,.079,sand,7)
        a=cos(i*8.717)
        origin=len(p.pos)
        leaf_tip(p,x,y,-.061,.144,.171+.06*a,.126,a*.334,silk)
        swivel(p,origin,(x,y,0),roll=a*1.543)
        if i%4==1:rosette(p,x,y+.019,-.128,.128)
        else:oval(p,x,y-.078,-.12,.044,.061,.041,ivory,7)
    for s in sides:spiral(p,1.526*s,.016,-.046,.125,-s,.112,.127)


def statue(p,hero):
    # Fully draped seated stone figures, supported at the hip. The weight
    # falls on one forward leg. The mantle spills over the side of the seat.
    s=-1 if hero else 1
    wire(p,[(-s*.041,.053,0),(s*.033,.263,.004),(s*.008,.413,.023),
         (-s*.038,.607,-.008),(-s*.052,.766,-.026)],
         [.212,.193,.227,.25,.124],sand,12,4)
    for i in range(13):
        a=i*pi/12
        z=-sin(a)*.249
        x=-cos(a)*.259
        wire(p,[(x-.051*s,.617+x*s*.321,z),(x*.938,.39,z*.762),
             (x*.856+.022*s,.203,z*.839),(x*1.17,.064,z*1.134-.062)],
             [.034,.026,.032,.038],silk if i%3 else ivory,6)
    for j in sides:
        x=.177*j
        k=j*s
        y=.079 if k>0 else .164
        knee=x+s*(.042 if k>0 else -.092)
        ankle=knee+j*.054
        leg=-.377 if k>0 else -.294
        wire(p,[(x,.033,-.064),(x,.055,-.249),(knee,y,-.548),(knee,-.037,-.528),
             (ankle,-.33,leg),(ankle,-.54,leg-.033),(ankle+s*.033,-.599,leg-.213)],
             [.181,.184,.146,.114,.095,.052,.045],silk,10)
        oval(p,knee,y,-.573,.139,.141,.124,silk)
        oval(p,ankle,-.572,leg-.118,.067,.053,.141,silk)
        for t in range(4):
            off=(t-1.5)*.064
            wire(p,[(x+off,.209,-.159),(knee+off,y+.137,-.518),
                (knee+off*.86,y+.039,-.695),(knee+off*.41,-.112,-.651),
                (ankle+off*.622,-.187+.117*sin(6*t),leg-.132)],
                [.036,.032,.019,.026,.019],ivory if t%2 else limestone,6)
        upper=(j*.234,.644,-.032)
        if k<0:
            elbow=(j*.349,.462,-.16)
            hand=(j*.441,.226,-.229)
        else:
            elbow=(j*.321,.364,.093)
            hand=(j*.353,.117,-.038)
        wire(p,[upper,elbow,hand],[.103,.078,.051],silk,11)
        oval(p,*upper,.129,.118,.165,silk)
        oval(p,*elbow,.083,.086,.084)
        oval(p,*hand,.051,.097,.065)
        for t in range(4):
            h=(t-1.5)*.023
            wire(p,[hand,(hand[0]+h,hand[1]-.12,hand[2]-.042),
                (hand[0]+h,hand[1]-.138,hand[2]-.022)],[.021,.014,.01],ivory,6)
    for t in range(11):
        h=t*.054-.27
        wire(p,[(s*.245,.647,h*.49),(s*.318,.58,h+.059),
            (s*.309,.216+h*.09,h+.14),(s*.405,-.007,h*1.227+.117),
            (s*(.468+.087*sin(t*4)),-.396+.24*cos(t*.256),h*1.31+.179)],
            [.043,.043,.05,.077,.062],ivory if t%3==0 else silk,7)
    wire(p,[(-s*.029,.637,.005),(-s*.051,.834,-.021)],[.114,.083],ivory)
    start=len(p.pos)
    oval(p,0,.898,-.048,.136,.172,.143,silk,19)
    oval(p,0,.831,-.094,.109,.114,.107,ivory,17)
    wire(p,[(0,.924,-.17),(0,.865,-.227),(0,.842,-.209)],[.023,.024,.021],ivory)
    edge(p,[(-.046,.803),(0,.796),(.047,.802)],[.003,.014,.003],ivory,-.202)
    for j in sides:
        edge(p,[(j*.012,.922),(j*.073,.935),(j*.128,.921)],[.018,.024,.009],ivory,-.167)
        oval(p,j*.067,.893,-.176,.031,.012,.014,sand)
        oval(p,j*.137,.872,-.053,.026,.046,.026,sand)
    for i in range(24):
        a=i*2.813
        y=1.041-.156*(i/24)
        z=-.011+.116*cos(a)
        if z<-.083 and y<.968:continue
        oval(p,.119*sin(a),y,z,.052,.044,.051,sand,8)
    if hero:
        for i in range(10):
            a=i*.341
            oval(p,.107*cos(a),.767-.056*sin(a),-.074-.107*sin(a),.041,.083,.032,sand,8)
        oval(p,0,.994,-.021,.159,.119,.172,silk,16)
        wire(p,[(0,.993,-.172),(0,1.056,-.103),(0,1.137,.022),(0,.98,.18)],
             [.021,.064,.054,.023],ivory,11)
    else:
        oval(p,0,1.057,.069,.113,.089,.122,sand)
    swivel(p,start,(0,.85,0),yaw=s*.542,pitch=-.12,roll=s*.046)
    for i in range(5):
        edge(p,[(s*.259,.718-i*.023),(s*.053,.562-i*.046),(-s*.163,.512-i*.031),
            (-s*.257,.52-i*.022)],[.019,.044,.027,.022],ivory,-.209+i*.004)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('giltCrown',4800,866,False,False)(crown)
    model('shellKey',2920,397,False,False)(shell)
    model('festoon',3510,412,False,False)(festoon)
    for label,q in [('King',False),('Queen',True)]:
        model('old'+label,4760,673,False,False)(lambda p:monogram(p,q))
        model('cameo'+label,4360,641,False,False)(lambda p:portrait(p,q))
        model('carving'+label,7920,1118,False,False)(lambda p:statue(p,q))
    save(sys.argv[-1])
