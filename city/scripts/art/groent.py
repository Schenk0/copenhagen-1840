"""Summer greens for the market wagon and stalls, in metres with Y up.
Build and pack as described in assets/GROENT.md. Each far mesh is drawn
from the same plant and basket profiles before any simplification."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from market import (Vector, sin, cos, pi, tau, exp, rgb, lerp, mix, tint, step,
                    model, save, empty, swivel, LEAF, ROOT, LINEN, WICKER)

REEDS=26
willow=('ad7949','bd925d','ae8453','986434','c99561','a77a4e')
greens=('637e3d','769543','56733c','769344','617638','627f40')


def skin(p,rows,colours,kind,closed=True,cap=False,reverse=False):
    start=len(p.rgba)
    p.seam(rows,'ffffff',0,kind,closed=closed,cap=cap,reverse=reverse)
    p.rgba[start:]=[c+(1.,) for c in colours]


def cabbage(p,low=False,small=False):
    """A pale, closely folded heart inside progressively looser leaves."""
    coarse=low or small
    profile=[(.008,.028),(.024,.051),(.062,.079),(.099,.086),(.144,.079),
             (.189,.058),(.221,.035),(.24,.019),(.251,.006)]
    p.ellipse([(-.021*(y*4)**2,y,0,r,r*.936) for y,r in profile],
              'c6cf76',0,LEAF,8 if coarse else 20)
    p.ellipse([(0,0,0,.026,.023),(0,.006,0,.029,.026),(0,.035,0,.033,.03)],
              'e4d59c',0,ROOT,8 if coarse else 16)
    count=7 if low else 10 if small else 14
    for i in range(count):
        phase=.68+2.39996*i
        inside=i/(count-1)
        height=.129+.128*inside**.66+.021*sin(phase*2)*(1-.84*inside)
        base=mix('436848','adc468',inside)
        tip=mix('739356','dae592',inside)
        loose=(1-inside)**2
        m=5 if low else 8 if small else 15
        n=2 if low else 4 if small else 8
        rows=[]
        colours=[]
        for j in range(m+1):
            f=j/m
            row=[]
            for k in range(-n,n+1):
                u=k/n
                edge=abs(u)**3
                fold=sin(14*u+8*f+phase)*cos(8*u-9*f+phase)
                rip=step(.73,1,f)*sin(21*u+phase*2)**6
                a=phase+.25*f+.49*inside*f*f+.22*sin(f*3+phase)+u*(.21+.652*sin(f*2.71)**.69)
                y=.008+height*f-(.024*edge+.009*rip)*f**1.5
                y+=.005*fold*f-loose*f**4*(.026+.015*cos(9*u+phase))
                r=next((lerp(ra,rb,(y-ya)/(yb-ya)) for (ya,ra),(yb,rb)
                        in zip(profile,profile[1:]) if y<=yb),.005)
                r+=.004+.014*(1-inside)+.013*edge*f+.046*loose*f**3
                r+=.005*fold*f+.007*edge*sin(32*f+phase)*f-.006*rip
                x=r*sin(a)-.021*(4*y)**2
                row.append((x,y,r*.927*cos(a)))
                dye=mix(base,tip,.16+.78*f+.06*fold)
                vein=.53*exp(-abs(u)*19)*(1-.81*f)
                dye=mix(dye,'e1df9d',vein)
                dye=mix(dye,'b79c50',.37*rip*loose)
                colours.append(tint(dye,1+.083*fold+.055*sin(28*f-7*abs(u))))
            rows.append(row)
        skin(p,rows,colours,LEAF,False)
        if low or i>=(4 if small else 9):continue
        rib=mix(base,'dee3a0',.72)
        p.tube([r[n] for r in rows],[.0061*(1-.921*j/m) for j in range(m+1)],
               rib,0,LEAF,4,cap=False)
        if small or i>5:continue
        # Follow the folded blade at every column so the veins do not
        # appear to float or skip over the edge of a fold in profile.
        for s in (-1,1):
            for j in (4,8):
                riblets=[]
                for k in range(7):
                    a,b=rows[j+k//2],rows[j+(k+1)//2]
                    col=n+k*s
                    riblets.append(Vector(a[col]).lerp(b[col],.5))
                p.tube(riblets,[.0021,.00194,.00175,.00156,.0012,.00093,.00057],
                       mix(base,rib,.7),0,LEAF,4,cap=False)


def blade(p,root,end,bow,width,phase,low=False):
    """Lobed tops. The thick stem narrows to a stiff ridge along the leaf."""
    a,b,c=map(Vector,(root,end,bow))
    axis=(b-a).normalized()
    side=Vector((axis.z,0,-axis.x)).normalized()
    normal=axis.cross(side)
    side=side*cos(phase)+normal*sin(phase)
    normal=axis.cross(side)
    m=6 if low else 19
    n=1 if low else 2
    rows=[]
    colours=[]
    colour=greens[round(43*phase)%len(greens)]
    for j in range(m+1):
        f=j/m
        spine=a.lerp(b,f)+c*4*f*(1-f)
        row=[]
        for k in range(-n,n+1):
            u=k/n
            cleft=.36*max(0,sin(30*f+u+phase))**3*(1-step(.6,.81,f))
            w=width*(.036+sin(pi*f)**.47*step(.01,.58,f)*(1.26-cleft-.12*cos(16*f+phase)))
            ridge=w*abs(u)*(.36+.24*cos(11*f+u+phase))
            row.append(spine+side*(u*w)+normal*ridge-axis*(.46*w*u*u))
            dye=mix('bfc778',colour,step(.05,.46,f))
            colours.append(tint(dye,1+.113*cos(33*f+u)+.061*u))
        rows.append(row)
    skin(p,rows,colours,LEAF,False,reverse=True)
    if not low:
        p.tube([r[n] for r in rows[:-2:2]],[.003*(1-.88*j/8) for j in range(9)],
               'a4b867',0,LEAF,4,cap=False)


def bulb(p,top,end,r,colour,phase,low=False,carrot=False):
    """Turned along a bent axis, with a chalky tip and curling taproot."""
    a,b=Vector(top),Vector(end)
    axis=(b-a).normalized()
    side=axis.cross(Vector((0,1,0))).normalized()
    normal=axis.cross(side)
    bend=(side*sin(phase)+normal*cos(phase))*r
    profile=[(0,.27),(.089,.792),(.246,1),(.48,.965),(.696,.738),(.859,.449),(.959,.154),(1,.076)]
    if carrot:profile=[(0,.266),(.039,.86),(.126,1),(.423,.891),(.702,.581),(.906,.253),(1,.081)]
    if low:profile=[profile[i] for i in (0,2,4,-1)]
    n=5 if low else 10
    rows=[]
    colours=[]
    for f,w in profile:
        center=a.lerp(b,f)+bend*f*(1-f)
        row=[]
        for i in range(n):
            t=tau*i/n
            radius=w*r*(1+.033*sin(t*5+phase+f*7)+.035*cos(3*t-f))
            row.append(center+(side*cos(t)+normal*sin(t))*radius)
            pale=step(.644+.118*sin(t+phase),.948,f)*(.34 if carrot else 1)
            dye=mix(colour,'f4e3b2',pale)
            dye=mix(dye,'805124',.43*step(.11,.0,f))
            colours.append(tint(dye,.99+.051*sin(4*t+phase)+.059*cos(21*f-t)))
        rows.append(row)
    skin(p,rows,colours,ROOT,cap=True)
    if low:return
    tail=b+.029*axis-.53*bend
    p.tube([b-.003*axis,b+.011*axis,tail,tail+.012*axis+side*.009],
           [r*.097,.00166,.001,.00026],'e9ce94',0,ROOT,4,cap=False)
    if carrot:
        for j in (2,3,4):
            k=round(14*phase+2*j)%n
            p.tube([rows[j][(k+i)%n] for i in range(3)],[.0004,.0011,.00031],
                   '9f5a2a',0,ROOT,3,cap=False)


def bunch(p,low=False,packed=False):
    """The nine bulbs spread past a pinched neck bound twice with twine."""
    start=len(p.pos)
    for i in range(9):
        t=i*2.39996
        a=i*pi/4+.216+.067*cos(t)
        u,v=(cos(a),sin(a)) if i else (0,0)
        tie=(.011,.052+.014*u,.014*v)
        top=(.064+.019*cos(t),.068+.054*u,.056*v)
        end=(top[0]+.066+.016*sin(t),.068+.061*u+.008*sin(2*t),.073*v+.014*cos(t))
        colour=('bf312d','d54841','b13339','ce4340','a32c39')[i%5]
        bulb(p,top,end,.021+.002*cos(t),colour,t,low)
        p.tube([top,(.045,.5*(top[1]+tie[1]),.5*(top[2]+tie[2])),tie],
               [.005,.0046,.004],'aab451',0,LEAF,3 if low else 5,cap=False)
        for m in range(1 if packed or low else 2):
            z=.064*v+.031*cos(t+2*m)
            end=(-.173-.031*sin(4*t+m),.069+.033*u+.016*cos(t),z)
            blade(p,tie,end,(0,.037+.012*cos(5*t+m),.014*sin(t+2*m)),.024,
                  .87*sin(t+2*m),low)
    bind(p,.011,.052,0,low)
    if not low and not packed:
        p.tube([(.009,.072,0),(.022,.082,-.007),(.033,.081,.013),
                (.018,.074,.009),(.006,.078,-.007),(-.003,.064,-.021),(-.012,.039,-.027)],
               .00236,'ccb37d',0,WICKER,5,2)
    if not packed:
        # Rest on both the bulbs and the tips of the leaves.
        swivel(p,start,(0,0,0),roll=.0855)


def bind(p,x,y,z,low):
    n=8 if low else 18
    for dx in ([0] if low else [-.004,.003]):
        p.tube([(x+dx+.002*sin(a+.35),y+.021*cos(a),z+.019*sin(a))
                for a in (i*tau/n for i in range(n+1))],.0035,'c5a474',0,WICKER,4,cap=False)


def basket(p,w,d,h,low):
    """Split willow weavers alternate in front of and behind the stakes."""
    n=16 if low else 46 if h>.17 else 36
    def at(a,f,dr=0):
        scale=.719+.293*sin(f*1.76)+.007*cos(a*5+2*f)
        edge=.0051*sin(3*a-.36)+.003*cos(7*a+.25)
        return (sin(a)*(w*scale+dr),f*(h+edge*f),cos(a)*(d*scale+dr))
    def loop(f,dr):
        return [at(i*tau/n,f,dr) for i in range(n+1)]
    p.ellipse([(0,0,0,w*.71,d*.71),(0,.008,0,w*.739,d*.739)],'94613b',0,REEDS,n)
    # A shallow mound of loose leaves cradles the bundles and the heads.
    p.ellipse([(0,h*.72,0,w*.88,d*.88),(0,h-.006,0,w*.949,d*.944)],'4c6131',0,LEAF,16)
    for i in range(7 if low else 16):
        a=i*2.39996
        rows=[]
        colours=[]
        m=3 if low else 8
        for j in range(m+1):
            f=j/m
            row=[]
            for k in (-1,0,1) if low else (-1,-.5,0,.5,1):
                t=a+.19*sin(f*3.4)+k*(.32+.19*sin(pi*f))*(1-.83*f**4)
                reach=.14+(.852+.036*sin(a*8)-.052*abs(k))*f
                y=h+.008+.017*sin(pi*f)+.011*cos(t*7)+.009*sin(f*28+i)*k
                y+=.027*sin(a*4+.26)*f**3+.011*abs(k)
                row.append((w*reach*sin(t),y,d*reach*cos(t)))
                dye=mix('344927',greens[i%6],.33+.46*f)
                colours.append(tint(dye,1+.12*cos(16*f+5*t)+(.19 if k==0 else 0)))
            rows.append(row)
        skin(p,rows,colours,LEAF,False,reverse=True)
    if low:
        p.seam([loop(f,0)[:-1] for f in (0,.54,1)],'bc8c54',0,REEDS)
        p.tube(loop(1,0),.011,'ad8049',0,WICKER,4,cap=False)
        return
    courses=round(h/.0113)
    rows=[]
    colours=[]
    for j in range(2*courses+1):
        row=[]
        f=j/(2*courses)
        dye=rgb(willow[(j//2)%len(willow)])
        for i in range(n):
            high=(-1)**(i+j//2)
            reach=.0047+.0039*high if j%2 else -.001
            row.append(at(i*tau/n,f,reach))
            colours.append(tint(dye,(1.061+.078*high if j%2 else .783)+.043*sin(7*i)))
        rows.append(row)
    skin(p,rows,colours,REEDS)
    for i in range(n):
        p.tube([at((i+.089*sin(j*.8+i))*tau/n,j/5,.0029) for j in range(6)],
               .0042,willow[(3*i+1)%5],0,WICKER,4,cap=False)
    for f in (.055,.179,.898):
        p.tube(loop(f,.0068),.0053,'8f582e',0,WICKER,5,cap=False)
    p.tube(loop(1,0),.009,'855533',0,WICKER,5,cap=False)
    for phase in (0,pi):
        rim=[]
        for i in range(4*n+1):
            a=tau*i/(4*n)
            b=a*(n-2)+phase
            rim.append(at(a,1+.007*cos(b)/h,.003+.008*sin(b)))
        p.tube(rim,.0049,'c3975c',0,WICKER,4,cap=False)


def grip(p,w,h,low):
    """The bow tips slightly. One peeled withe spirals around its core."""
    def at(a,r=0,b=0):
        return ((w+r*sin(b))*cos(a),h+(.268+r*sin(b))*sin(a),
                .021*cos(a)+.045*sin(a)+r*cos(b))
    n=14 if low else 33
    p.tube([at(i*pi/n) for i in range(n+1)],.0149,'966638',0,WICKER,5 if low else 9)
    if low:return
    p.tube([at(i*pi/216,.014,.96*i) for i in range(217)],.0037,
           'd1a569',0,WICKER,4,cap=False)
    for s in (-1,1):
        for i in range(3):
            z=s*.021
            tie=[(s*(w+.021*cos(a)),h+.008*(i-1)+.016*cos(a),z+.023*sin(a))
                 for a in (j*tau/12 for j in range(13))]
            p.tube(tie,.0041,'b38146',0,WICKER,5,cap=False)


def cloth(p,w,d,h,side,low):
    """An unevenly folded linen liner with two narrow woven indigo bands."""
    rows=[]
    colours=[]
    n=9 if low else 43
    # Height relative to the rim and outward distance.
    folds=[(-.071,-.056),(-.008,-.029),(.018,-.015),(.023,.007),
           (.013,.024),(-.022,.028),(-.064,.024),(-.123,.018)]
    if low:folds=folds[::2]+folds[-1:]
    for dy,dr in folds:
        row=[]
        free=step(.02,-.113,dy)
        for j in range(n+1):
            u=2*j/n-1
            a=.124+.463*u+.107*side+.054*free
            pleat=.68*sin(11*u+side+free)+.32*sin(26*u-.6*free)+.146*cos(48*u+side)
            fall=free*(.029*u-.006*cos(4*u-.3)+.011*pleat)
            r=dr+.014*pleat*(.30+free)
            y=h+dy+.007*pleat+fall
            if side==1:y=h+.76*(y-h)-.037*u*free
            row.append(((w+r)*sin(a),y,side*(d+r)*cos(a)))
            colours.append(tint(rgb('d8d5be'),.951+.083*pleat+.022*sin(7*j)))
        rows.append(row)
    skin(p,rows,colours,LINEN,False,reverse=side>0)
    if low:return
    p.tube(rows[-1],.0021,'d8c29a',0,LINEN,4,cap=False)
    for f,r in ((.236,.00247),(.331,.00124)):
        line=[Vector(a).lerp(b,f)+Vector((0,0,side*.0019)) for a,b in zip(rows[-1],rows[-2])]
        p.tube(line,r,'446271',0,LINEN,4,cap=False)


def carry(p,low=False):
    w,d,h=.314,.184,.21
    basket(p,w,d,h,low)
    grip(p,w+.003,h,low)
    for side in (-1,1):cloth(p,w,d,h,side,low)
    # A small head tipped onto its side and two bundles laid head to tail.
    start=len(p.pos)
    cabbage(p,low,True)
    swivel(p,start,(0,0,0),.73,.28,.46)
    for i in range(start,len(p.pos)):
        x,z,y=p.pos[i]
        p.pos[i]=(.894*x-.126,.894*z+.005,.894*y+.183)
    for j,(x,z) in enumerate(((.007,-.041),(.145,.032))):
        start=len(p.pos)
        bunch(p,low,True)
        swivel(p,start,(0,0,0),.828-j*2.944,.237-.494*j,.234)
        for i in range(start,len(p.pos)):
            a,b,c=p.pos[i]
            p.pos[i]=(.941*a+x,.941*b-z,.941*c+.207+j*.011)
    for i in range(5):
        j=i%3
        top=(.114+.045*j+.019*(i//3),.233+.039*(i//3)+.011*sin(4*i),-.054+.012*j)
        end=(top[0]+.039,top[1]+.008+.017*cos(i),top[2]-.049)
        bulb(p,top,end,.022,'ca4b40' if i%2 else 'b53738',i*2.4,low)
    for i in range(10):
        t=i*2.4
        x=.208+.077*sin(t)
        z=.118*cos(t)
        blade(p,(.132,.191,.049),(x,.341+.039*sin(4*t),z),
              (.019,.031,.023*cos(t)),.033,.94*sin(t),low)


def carrot_top(p,neck,tip,t):
    a,b=Vector(neck),Vector(tip)
    axis=(b-a).normalized()
    side=axis.cross(Vector((0,cos(t),sin(t)))).normalized()
    for i in range(6):
        length=.026-i*.0021
        root=b+axis*(i*.004-.022)
        end=root+length*(.87*axis+(-1)**i*side)
        ridge=.0041*axis.cross(side)
        p.mesh([root,root.lerp(end,.39)+ridge,end,root.lerp(end,.61)-ridge],
               [(0,1,2,3)],greens[i],0,LEAF)


def roots(p,low=False):
    basket(p,.228,.177,.127,low)
    # Five early carrots per bunch, with the tops tied at the shoulders.
    for s in (-1,1):
        tie=(.142,.189+.013*s,s*.062)
        bind(p,*tie,low)
        for i in range(5):
            t=2.4*i+s
            y=.159+.042*(i//3)+s*.011
            dz=(i%3-1+.5*(i//3))*.053
            z=.065*s+dz
            top=(.083+.022*cos(t),y+.009*sin(t),z)
            end=(-.112+.031*sin(t),y+.019,z*.729+.022*sin(2*t))
            hue=('e17f2d','d96c29','d49940','e79030','b86422')[i]
            bulb(p,top,end,.026+.002*cos(t),hue,t,low,True)
            for k in range(1 if low else 3):
                neck=(tie[0],tie[1]+.022*(i//3)-.009,tie[2]+.235*dz)
                tip=(.183+.029*sin(k+t),y+.053+.019*k,z+.027*cos(t+k))
                p.tube([top,neck,tip],[.006,.0044,.0032],'91a14c',0,LEAF,4)
                if k and i%2==0:carrot_top(p,neck,tip,t+k)
    for j in range(5):
        t=2.4*j
        z=(j-2)*.054
        y=.149+.063*(j%2)
        x=-.152+.014*sin(t)
        bulb(p,(x,y+.018,z),(x+.093,y-.011,z*.864),.044,
             'b67763' if j%2 else 'dec47e',t,low)
        for k in range(2 if low else 4):
            a=t+k*2.7
            blade(p,(x,y+.015,z),(-.212+.034*sin(a),.261+.049*cos(a),z+.064*sin(a)),
                  (-.019,.038,.018*cos(t)),.025,.73*sin(a),low)


if __name__=='__main__':
    empty()
    model('spidskaal',6060,615,proxy=True)(cabbage)
    model('radisebundt',5020,654,proxy=True)(bunch)
    model('pilekurv',17600,1930,proxy=True)(carry)
    model('roekurv',10300,1370,proxy=True)(roots)
    save(sys.argv[-1])
