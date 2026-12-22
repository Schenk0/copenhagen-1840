"""Spars, standing rig and hemp canvas for the fish boats. The partly
lowered luff takes its outline from Petersen's view towards Højbro."""
from boats import *


def block(p,at,d=.041):
    x,y,z=at
    p.bead(at,(.87*d,1.51*d,d),oak,0,RAIL,8,7)
    for s in sides:
        p.tube([(x+s*.339*d,y+1.48*d*sin(tau*i/18),z+d*cos(tau*i/18))for i in range(19)],
               .152*d,tar,0,CORD,5,cap=False)
    p.tube([(x-d,y,z),(x+d,y,z)],.21*d,wrought,0,LEAD,6)


def belay(p,base,up):
    x,y,z=base
    q=Vector(up).lerp(Vector(base),.921)
    block(p,q,.055)
    cable(p,[up,q],.014,'33251f',.015)
    block(p,(x,y+.082,z))
    for k in sides:
        cable(p,[(x+.023*k,y+.079,z),(q.x+.026*k,q.y,q.z)],.008,'906a47')
    p.tube([(x,y+.07,z),(x,y-.053,z)],.021,tar,0,CORD)
    for i in range(3):hoop(p,q.x,q.y+.075+.017*i,q.z,.021,.022,.009,hemp,CORD,10)


def mastx(y):
    return 1.424-.047*y


def spar(p):
    for i,(l,h,r,a,c) in enumerate([(.164,.456,.076,.074,oak),(.447,4.729,.074,.054,drift),
            (4.729,4.921,.061,.061,tar),(4.919,5.878,.053,.041,'ad7b4a'),
            (5.878,6.192,.042,.034,'6c4a31'),(6.179,6.224,.073,.06,tar)]):
        p.tube([(mastx(t),t,0) for t in (l,h)],[r,a],c,0,DECK,14)
    for y in [.423,.752,1.237,4.668,4.702,4.918,5.832,6.014]:
        hoop(p,mastx(y),y,0,.075-.0047*y,.075-.0047*y,.015,
             tar if y>4 else hemp,CORD,17,6)
    plank(p,(1.406,.438,0),(.213,.055,.201),oak,DECK)
    # Backstays made up at the gunwale, with a pair of purchases.
    b=Lines()
    for s in sides:
        x,y,z=b.pt(.147,1,s,.012)
        belay(p,(x,y,z),(mastx(4.839),4.839,.064*s))
        cable(p,[(x,y+.022,z),(x+.025,y-.18,z+.058*s)],.019,tar)
        # Horn cleat and line hung on a turn, just above the thwart.
        for dx in [-.082,.082]:
            p.tube([(1.393,.913,s*.06),(1.39+dx,.913,s*.124),
                    (1.39+1.53*dx,.931,s*.137)],[.025,.024,.016],oak,0,DECK,7)
        for i in range(4):
            path=[]
            for j in range(21):
                a=tau*j/20
                path.append((1.36+.071*sin(a),.738+.196*cos(a)+.0027*i,s*(.104+i*.014+.029*sin(a+.5))))
            cable(p,path,.008,hemp)
    kabel=(mastx(4.883),4.883,0)
    cable(p,[kabel,(3.116,.731,0)],.015,tar,.014)
    cable(p,[(1.4,.899,-.096),(mastx(5.78),5.78,-.056),(1.39,1.316,-.077)],.009,hemp,.042)
    block(p,(mastx(5.78),5.79,-.063))
    for i in [0,.071]:
        cable(p,[(3.016,.573,i-.03),(3.119,.734,i-.03),(3.017,.76,i+.024)],.013,hemp,smooth=3)
    # Narrow pennant.
    rows=[]
    for i in range(13):
        t=i/12
        x=mastx(6.12)-.034-t*.756
        y=6.136-t*.174+.021*sin(t*16)
        z=-t*.107+.034*sin(t*10)
        rows.append([(x,y+.063*s*(1.-t*.928),z)for s in sides])
    start=len(p.pos)
    p.seam(rows,'a04d38',0,PAINT,closed=False)
    for i in range(13):
        for j in range(2):
            k=start+i*2+j
            p.roles[k]=(.514*i/12,p.roles[k][1])


def swinging(p,start,weights):
    for j,v in enumerate(weights):
        p.roles[start+j]=(.016+min(1,v)*.62,p.roles[start+j][1])


def sail(p,set_full):
    # A sprit's head extends aft when made up, the sail falls into folds
    # towards the clew when the sprit has been struck.
    length=4.097
    def panel(u,v):
        b=sin(pi*u)
        s=sin(pi*v)
        x=mastx(1)-.069-length*u
        x-=.047*3.822*v*(1-u)
        if set_full:
            h=lerp(1.151+.181*u-.141*b,4.756+1.223*u-.161*b,v)
            x+=v*.357*u
            z=.061+.429*u+.46*b*(.272+.788*s)+.018*b*sin(14*u+26*v)
        else:
            low=1.071-.337*u-.188*sin(pi*u)
            height=(1-u)**1.39*3.477+.02
            h=low+v*height+.016*sin(14*u+36*v)*b
            z=.043+.084*u+.089*b+.06*sin(15*v+4*u)*b+.045*sin(31*v/(.65+u)+4*u)*b*(1-v)
            z+=.044*(1-u)*sin(u*71+v*16)
        return Vector((x,h,z))
    widths=8
    for stripe in range(widths):
        rows=[];weights=[];uv=[];shades=[]
        for i in range(8):
            u=(stripe+i/7)/widths
            row=[]
            for j in range(32):
                v=j/31
                pt=panel(u,v)
                ease=sin(i/7*pi)
                pt.z+=.021*ease*sin(pi*v)
                row.append(pt)
                uv.append((u*widths*.563,pt.y))
                weights.append(sin(pi*u)*sin(pi*v)*(.64 if set_full else .32))
                shades.append(.907+.093*ease)
            rows.append(row)
        start=len(p.pos)
        dye=['d6c6a9','dfc9aa','cfbda2','d7c6a7','e0d1b3','d8c6aa','cdbfa4','ddceaf'][stripe]
        p.seam(rows,dye,0,SAIL,closed=False,uv=uv,shades=shades)
        swinging(p,start,weights)
    for i in sides:
        v=(i+1)*.5
        cable(p,[panel(j/46,v) for j in range(47)],.017,'c0aa8a')
        cable(p,[panel(v,j/18)for j in range(19)],.016,canvas)
    for j in range(10):
        a=panel(0,j/9)
        hoop(p,mastx(a.y),a.y,a.z*.5,.118,.10,.011,'ab895c',CORD,13)
    # Halyard, sheet, sprit and reefing lines.
    hal=[panel(0,1),(mastx(5.69)-.029,5.69,.062),(mastx(.924),.924,.117)]
    cable(p,hal,.012,hemp,.016)
    sheet=panel(1,0)
    block(p,sheet,.052)
    cable(p,[sheet,(-2.817,.62,.034)],.017,'7a5a38')
    cable(p,[sheet,(-1.862,.571,.73)],.012,hemp,.089)
    if set_full:
        a=panel(1,1)
        p.tube([(1.39,1.258,-.107),a+Vector((-.069,.078,-.087))],[.047,.033],ash,0,DECK,10)
        cable(p,[a,panel(0,1)],.014,hemp,.141)
        for i in range(1,12):
            u=i/12
            a=panel(u,.233)
            cable(p,[a,a+Vector((-.016,-.075,.044)),a+Vector((.037,-.218,.031))],.006,stitch,smooth=3)
    else:
        p.tube([(1.35,1.057,-.102),(-2.847,.758,.003)],[.047,.041],oak,0,DECK,9)
        cable(p,[panel(0,.353),(-2.819,.797,.114)],.014,'70563d',.341)
        cable(p,[panel(0,.288),(-2.807,.762,.014)],.009,'967152',.325)
        for j in [3,4,5]:
            a=panel(.142*j,.0)
            cable(p,[a,a+Vector((-.013,.112,.12)),a+Vector((.019,.214,-.054)),
                     a+Vector((-.016,.137,-.187)),a],.011,'8c7453',smooth=3)


def canvaswork():
    model('spar',4816,912,False,False)(spar)
    for name in ['hoisted','slack']:
        @model(name,6020,1094,False,False)
        def canvasboat(p):
            sail(p,name=='hoisted')
