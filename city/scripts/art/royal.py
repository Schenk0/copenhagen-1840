"""Sculpture for the second Christiansborg, prior to the bronzes.

Blender in background, --python scripts/art/royal.py -- royal.glb.
The figures use a shallow profile and draped silhouettes. See the four
Thorvaldsen designs cited in src/palace/REFERENCE.md.
"""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from classic import *


def capital(p):
    # The Corinthian bell and two rings of offset leaves.
    lathe(p,[(0,.38),(.023,.381),(.045,.407),(.068,.417),(.101,.402),
             (.118,.376),(.143,.388),(.167,.37),(.403,.383),(.566,.407),
             (.651,.436),(.77,.505),(.79,.502),(.808,.539),(.864,.537)],
          sand,STONE,48)
    for i in range(8):
        a=i*pi/4
        for t,r,y,w,h,d,c in [(a,.373,.122,.29,.357,.132,limestone),
            (a+pi/8,.399,.249,.356,.458,.177,limestone),
            (a+pi/8,.444,.512,.284,.227,.157,sand)]:
            leaf_tip(p,r*sin(t),y,-r*cos(t),w,h,d,-t,c)
    # A concave abacus, flower centred above the paired spirals.
    rows=[]
    for y,r in [(.804,.658),(.835,.669),(.851,.697),(.866,.687),
                (.911,.697),(.938,.729),(.974,.729),(.983,.719)]:
        row=[]
        for i in range(4):
            a=pi*.5*i
            for j in range(14):
                x=j/7-1
                z=1-.19*(1-x*x)
                row.append(((x*cos(a)-z*sin(a))*r,y,(-z*cos(a)-x*sin(a))*r))
        rows.append(row)
    p.seam(rows,limestone,0,STONE,cap=True)
    for i in range(4):
        origin=len(p.pos)
        for s in sides:
            for x,y,z,d in [(.241,.48,-.423,.081),(.342,.535,-.416,.127)]:
                leaf_tip(p,x*s,y,z,.254,.251,d,-.516*s,sand)
            spiral(p,.525*s,.688,-.553,.167,s,.098,.117)
            spiral(p,.149*s,.718,-.501,.106,-s,.066,.081)
            p.tube([(s*.254,.334,-.343),(s*.307,.507,-.389),(s*.361,.597,-.51),
                    (s*.361,.692,-.577)],[.032,.053,.051,.041],sand,0,STONE,8,4)
        rosette(p,0,.874,-.571,.084)
        swivel(p,origin,(0,0,0),yaw=pi*.5*i)
    for i in range(32):
        a=i*tau/32
        p.bead((.391*sin(a),.106,.391*cos(a)),(.022,.035,.021),chalk,0,STONE,7,5)


def roundel(p,index):
    shell='cdbfa9'
    cream='e9deca'
    shade='cdb99b'
    # All four reliefs share the same beaded, dished marble edge.
    p.tube([(0,0,.032),(0,0,-.041),(0,0,-.069)],[.741,.741,.702],shell,0,STONE,64)
    def line(path,r,c=cream,z=-.087,n=8):
        p.tube([(x,y,z) for x,y in path],r,c,0,STONE,n,3)
    def oval(x,y,w,h,c=cream,z=-.101):
        p.bead((x,y,z),(w,h,.053),c,0,STONE,12,8)
    def ring(r,z,b,c):
        p.tube([(r*cos(i*tau/64),r*sin(i*tau/64),z)for i in range(65)],b,c,0,STONE,7,cap=False)
    ring(.717,-.052,.022,cream)
    ring(.689,-.062,.009,sand)
    line([(-.422,-.489),(0,-.489),(.416,-.489)],.015)
    s=1 if index in (0,2) else -1
    # Seated allegory, with cloak, weighted folds and differing attributes.
    x=-.282*s
    line([(x,-.442),(x,-.127),(x+.062*s,.129),(x+.031*s,.237)],
         [.083,.143,.152,.04],sand)
    line([(x,.152),(x+.077*s,.089),(x+.059*s,-.034),(x-.081*s,-.136)],
         [.104,.111,.101,.017],cream)
    line([(x,-.096),(x+.217*s,-.133),(x+.297*s,-.096),(x+.195*s,-.415),(x+.264*s,-.447)],
         [.11,.082,.08,.037,.016],cream,-.106)
    for i in range(6):
        w=i*.036
        line([(x-.064*s,.047-w),(x+.098*s,-.051-w*.62),(x+.27*s,-.073-w*.255)],
             [.027,.019,.011],limestone,-.197+i*.004,6)
    line([(x-.07*s,.124),(x-.094*s,-.104),(x-.063*s,-.461)], [.07,.039,.061],limestone)
    line([(x+.098*s,.148),(x+.21*s,.059),(x+.236*s,.178)], [.058,.046,.023],cream,-.088)
    oval(x+.06*s,.277,.078,.099)
    for j in range(9):
        a=j*3.1/8
        oval(x+s*(.041+.071*cos(a)),.289+.078*sin(a),.03,.026,limestone,-.124)
    line([(x+.133*s,.288),(x+.149*s,.243),(x+.106*s,.228)],[.02,.024,.021],cream,-.129)
    line([(x-.072*s,.151),(x-.158*s,.024),(x-.106*s,-.059)],[.061,.042,.033],cream,-.142)
    # The upright figure extends a cup or a scroll to the seated one.
    a=.292*s
    oval(a,.315,.07,.092)
    oval(a+.048*s,.376,.071,.062,limestone,-.129)
    line([(a-.047*s,.326),(a-.089*s,.289),(a-.048*s,.283)],.018,cream,-.12)
    line([(a,.255),(a+.018*s,.158),(a-.023*s,.003),(a+.074*s,-.224),(a+.06*s,-.398)],
          [.054,.122,.091,.109,.089],cream)
    for j in range(8):
        w=j*.031-.105
        line([(a+s*(.014+w*.8),.169),(a+s*(-.032+w*.679),.034),(a+s*(w+.067),-.246),
              (a+s*(w+.038),-.444)],[.021,.02,.025,.014],chalk,-.166+.025*cos(j*1.871),6)
    line([(a-.04*s,.203),(.14*s,.139),(-.012*s,.178)],[.046,.028,.02],cream,-.119)
    line([(a+.052*s,.202),(.208*s,.102),(.026*s,.266)],[.048,.038,.019],cream,-.184)
    line([(a-.036*s,-.406),(a-.065*s,-.461),(a-.109*s,-.463)],[.034,.036,.014])
    if index==0:
        line([(-.492,-.468),(-.404,.125)],[.071,.029],shade,-.134)
        line([(-.087,.208),(0,.184),(.056,.204)],[.01,.024,.013],cream)
        oval(.085,.441,.047,.061)
        line([(.119,.428),(.108,.32),(.223,.119)],[.021,.031,.044],cream)
    elif index==1:
        line([(.092,.226),(.056,-.001),(.011,-.467)],[.019,.021,.022],cream,-.181)
        line([(-.088,.257),(.041,.328),(.112,.263),(.012,.139),(.112,.036),(-.014,-.088),(.063,-.173)],
              [.021,.014,.016,.018,.017,.016,.009],cream,-.201,6)
    elif index==2:
        oval(-.24,-.339,.137,.049)
        line([(-.398,-.45),(-.248,-.373),(-.099,-.221)],[.009,.061,.024],cream,-.131)
        line([(.031,.305),(.079,.247),(.051,.077)],[.024,.018,.012],cream,-.138)
    else:
        line([(-.09,-.362),(-.063,-.211),(-.077,.02),(-.069,.126)],[.023,.043,.045,.02],cream,-.182)
        oval(-.069,.149,.036,.042,cream,-.183)
        line([(-.107,.046),(-.164,-.125)],[.022,.013],cream,-.192)
        line([(-.042,.046),(-.021,-.131)],[.022,.011],cream,-.192)
        line([(-.065,-.194),(-.011,-.357)],[.03,.018],cream,-.19)
        line([(-.142,-.414),(-.073,-.409),(.006,-.414)],.036,sand)
    # Keep only a shallow projection against the background.
    for j,(a,b,c) in enumerate(p.pos):
        if b>.069:p.pos[j]=(a,.069+(b-.069)*.58,c)


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('corinthian',12600,1514,False,False)(capital)
    for j,id in enumerate(['fortitude','health','justice','wisdom']):
        model(id,5312,757,False,False)(lambda p:roundel(p,j))
    save(sys.argv[-1])
