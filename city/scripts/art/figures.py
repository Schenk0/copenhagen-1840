"""Sandstone figures for the foot of the Børsen ramp and the herms.
New carvings, using the same fitted head masks as the people in the street.
The dress is an interpretation, with the drapery brought across the chest."""
from market import *
from portraits import Sitter
from classic import STONE

rock='d0c0a3'
dress='c8b699'
hair='b9a98e'
shadow='9b8769'
metal='5e5d55'


def face(p,which,at,scale,yaw=0,pitch=0,beard=False,cap=False):
    a=len(p.pos)
    sitter=Sitter(Path(os.environ["PORTRAITS"]),p,which)
    sitter.face(carved=True)
    p.bead((0,1.677,-.032),(.081,.091,.092),rock,0,STONE,21,10)
    for i in range(a,len(p.pos)):
        p.rgba[i]=rgb(rock)+(1.,)
        p.roles[i]=(.5/32,1-(STONE+.5)/128)
    def lock(x,y,z,direction=0):
        s=len(p.pos)
        line=[(x+.016*(cos(3.*pi*i/12)-.49),y-.077*i/12,z+.007*sin(pi*3*i/12))for i in range(13)]
        p.tube(line,[.018*(1-(i/13)**6) for i in range(13)],hair,0,STONE,7)
        swivel(p,s,(x,y,z),yaw=direction)
    for i in range(17):
        t=tau*(.15+.7*i/16)
        x=.078*sin(t)
        z=-.009+.094*cos(t)
        lock(x,1.647+.029*sin(i*1.6),z,t)
        lock(x,1.706+.018*cos(i*2.7),z,t)
    if beard:
        for i in range(21):
            t=(i-10)*.121
            xx=.052*sin(t)
            p.tube([(xx,1.576+.051*abs(t),.042+.038*cos(t)),(xx+.006,1.541+.03*abs(t),.078+.026*cos(t)),
                (xx,1.482+.022*sin(2*t),.1+.024*cos(t)),(.76*xx+.022,1.421+.061*abs(t),.165+.016*sin(7*t)),
                (.602*xx+.008,1.394+.067*abs(t),.149+.019*sin(7*t))],
                [.009,.019,.016,.012,.002],hair,0,STONE,7,3)
        for s in sides:
            p.tube([(0,1.581,.094),(.023*s,1.573,.098),(.051*s,1.552,.093),(.04*s,1.543,.103)],
                [.007,.014,.009,.002],hair,0,STONE,8,4)
        for i in range(24):
            t=tau*i/24
            p.bead((.065*sin(t),1.724+.019*cos(5*t),.073*cos(t)),(.027,.038,.029),hair,0,STONE)
    if cap:
        for side in sides:
            start=len(p.pos)
            hoop(p,0,1.707,0,.079,.084,.026,dress,STONE)
            swivel(p,start,(0,1.707,0),roll=side*.473)
        p.bead((0,1.728,0),(.096,.062,.105),dress,0,STONE,17)
    swivel(p,a,(0,1.567,0),yaw=yaw,pitch=pitch)
    x,y,z=at
    for i in range(a,len(p.pos)):
        u,w,v=p.pos[i]
        p.pos[i]=(x+u*scale,-z+w*scale,y+(v-1.566)*scale)


def drape(p,profile,n=56,depth=.014,colour=dress,start=0,end=tau):
    rows=[]
    for j,(x,y,z,w,d) in enumerate(curve(profile,4)):
        row=[]
        for i in range(n):
            t=lerp(start,end,i/(n if end-start==tau else n-1))
            a=t+y*.433+.156*sin(2*t+.135*j)
            r=depth*(cos(a*9)+.53*cos(19*a+.076*j)+.184*sin(31*a))
            row.append((x+(w+r)*sin(t),y+.011*cos(6*t+y*13),z+(d+r)*cos(t)))
        rows.append(row)
    p.seam(rows,colour,0,STONE,closed=end-start==tau)


def statue(p,sea):
    def line(path,r,c=rock,n=11,s=4):p.tube(path,r,c,0,STONE,n,s)
    sign=1 if sea else -1
    def foot(side):
        back=side==-sign
        x=side*(.138 if sea else .066)
        z=-.114 if back else .135
        k=(.036 if not sea else .129)*side
        ankle=(x,.129,z)
        line([ankle,(x+k*.15,.267,z+.021),(x+k*.46,.439,z+.025),(x+k*.62,.517,z+.037),
            (x*.822,.817,.044),(x*.659,.943,.017)],
            [.043,.061,.071,.061,.11,.125])
        p.bead((x+k*.614,.51,z+.071),(.044,.066,.029),rock,0,STONE)
        start=len(p.pos)
        p.bead((x,.074,z+.038),(.057,.054,.116),rock,0,STONE)
        p.bead((x,.095,z),(.047,.079,.065),rock,0,STONE)
        for i in range(5):
            p.bead((x+(i-2)*.02*side,.045,z+.157-i*.005),(.013,.023,.042-i*.004),rock,0,STONE)
        swivel(p,start,(x,0,z),yaw=side*.334)
    for side in sides:foot(side)
    # Contrapposto. One hip and the opposite shoulder carry the weight.
    drape(p,[(.054*sign,.695,.031,.216,.213),(.046*sign,.814,.024,.208,.186),
              (.04*sign,.953,.003,.195,.133),(.03*sign,1.11,0,.149,.124),
              (0,1.316,-.004,.195,.138),(-.012*sign,1.405,-.011,.218,.14),
              (-.011*sign,1.468,-.013,.191,.108),(-.013*sign,1.511,-.009,.079,.083)],depth=.009)
    # A heavier folded mantle falling behind the support.
    drape(p,[(.12,.06,-.113,.123,.136),(.127,.44,-.128,.168,.148),
          (.162,.86,-.119,.174,.144),(.167,1.141,-.068,.16,.164),
          (.114,1.477,-.036,.123,.114)],depth=.023,colour=hair,start=.676,end=4.872)
    for i in range(6):
        d=i*.039
        line([(.138,1.462-d*.31,-.142),(.158+d*.326,1.533-d*.256,-.006),
             (.129+d*.371,1.418-d*.233,.124),(-.016+d*.511,1.319-d*.496,.146),
             (-.164+d*.39,1.131-d*.464,.076),(-.18,1.112-d*.544,-.051)],
             [.027,.039,.025,.023,.032,.029],dress)
    for i in range(4):
        h=.013+i*.016
        line([(-.147,.927-i*.038,-.014),(-.143,.878-i*.038,.13),
              (.106,.907-i*.045,.214),(.257,1.078-h,.014)],.03,dress)
    face(p,2 if sea else 5,(-.016*sign,1.571,.012),1.128,yaw=.782*sign,pitch=.072,beard=sea)
    # Arms and clenched hands around the attributes.
    for side in sides:
        atPole=side!=sign
        elbow=(.293*side,1.149 if atPole else 1.126,-.002)
        palm=(.285*side if atPole else .234*side,
              (1.35 if sea else 1.219) if atPole else (.884 if sea else 1.298),
              .217 if atPole else (.098 if sea else .265))
        shoulder=(.195*side,1.408,-.01)
        wrist=(palm[0]+side*.023,palm[1]+(-.057 if atPole or not sea else .08),palm[2]-.07)
        line([shoulder,(.239*side,1.371,-.022),(.257*side,1.253,-.048),elbow,
              (.301*side,1.177 if not sea or atPole else 1.048,.088),wrist,palm],
              [.09,.087,.067,.053,.069,.042,.043])
        p.bead(palm,(.05,.063,.055),rock,0,STONE)
        x,y,z=palm
        for i in range(4):
            h=y+(i-1.5)*.021
            line([(x+.036*side,h,z),(x+.015*side,h,z+.051),(x-.027*side,h,z+.043),(x-.041*side,h,z+.019)],
                 [.015,.014,.012,.009],rock,7,2)
        line([(x-.032*side,y+.024,z-.024),(x-.046*side,y+.041,z+.024),
              (x-.028*side,y+.03,z+.044)],[.019,.02,.012],rock,7,2)
    if sea:
        x=-.284
        p.tube([(x,.067,.218),(x,1.963,.218)],[.011,.014],metal,0,IRON)
        for s in sides:
            p.tube([(x,1.774,.218),(x+.115*s,1.771,.218),(x+.101*s,1.836,.218),(x+.136*s,1.935,.218)],
                [.031,.019,.017,.004],metal,0,IRON,9,3)
        p.tube([(x,1.865,.218),(x,1.98,.218)],[.034,.001],metal,0,IRON)
    else:
        # Purse, caduceus, winged travelling hat.
        lathe(p,[(1.063,.024),(1.087,.076),(1.166,.084),(1.224,.026),(1.309,.022),
                 (1.34,.039)],dress,STONE,14,x=-.234,z=.267,irregular=.146)
        x=.285
        line([(x,.628,.219),(x,1.471,.219)],[.026,.018],hair)
        p.bead((x,1.48,.219),.029,rock,0,STONE)
        for s in sides:
            snake=[(x+s*.047*sin(i*.36),.688+i*.011,.22+.046*s*cos(i*.36)) for i in range(48)]
            p.tube(snake,.017,rock,0,STONE,8)
            line([(x,1.325,.218),(x+.073*s,1.297,.218),(x+.043*s,1.386,.218),(x,1.403,.223)],
                 [.02,.019,.033,.014])
        k=len(p.pos)
        p.bead((0,1.716,.01),(.155,.028,.169),dress,0,STONE,19)
        p.bead((0,1.742,.001),(.113,.084,.114),dress,0,STONE,16)
        for s in sides:
            for i in range(6):
                line([(s*.076,1.741,.037),(s*.087,1.837-.011*i,-.028),
                  (s*.119,1.855-.015*i,-.102),(s*.139,1.877-.021*i,-.154+.005*i)],
                  [.012,.014,.018,.006],hair,7,3)
        swivel(p,k,(0,1.719,.01),yaw=-.771,pitch=-.071)
    plank(p,(0,.012,.007),(.66,.041,.65),hair,STONE,.013)


def herm(p,which,low=False):
    if low:
        plank(p,(0,.361,.013),(.315,.716,.129),hair,STONE,0)
        plank(p,(0,.724,.045),(.415,.055,.269),rock,STONE,0)
        p.ellipse([(0,.02,.036,.127,.078),(0,.285,.081,.224,.117),
            (0,.388,.073,.12,.099),(0,.466,.106,.08,.113),(0,.579,.081,.098,.153),
            (0,.686,.063,.133,.122)],rock,0,STONE,n=9)
        return
    # Separate textile-wrapped herm and laurel mask for the repeating bays.
    face(p,which,(0,.472,.073),1.241,yaw=.147 if which==1 else -.063,pitch=.009,cap=which==1)
    if which!=1:
        for i in range(12):
            t=tau*i/12
            p.bead((.096*sin(t),.659,.057+.111*cos(t)),(.038,.063,.044),hair,0,STONE)
    drape(p,[(0,.018,.039,.132,.087),(0,.17,.052,.109,.106),(0,.288,.061,.203,.133),
          (0,.346,.044,.18,.091),(0,.406,.041,.082,.086)],depth=.006)
    for s in sides:
        for j in range(3):
            p.tube([(s*.111,.34,.087),(s*.154,.309,.137),(s*.08,.273-.041*j,.179),
                 (s*.001,.238-.041*j,.14)],.019,dress,0,STONE,8,3)
        p.bead((s*.193,.292,.102),(.041,.093,.069),rock,0,STONE)
    plank(p,(0,.36,.011),(.313,.719,.136),hair,STONE,.016)
    plank(p,(0,.721,.037),(.413,.055,.269),rock,STONE,.011)
