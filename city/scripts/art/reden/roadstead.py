"""Vessels beyond the customs landing. Metres, bow +X, water at Y=0."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from boats import *


def ship(p,rig):
    ship=rig in ('ligger','fuldrigger')
    single=rig=='jagt'
    sailing=rig in ('fuldrigger','skonnertbrig')
    length=37.6 if ship else 18.7 if single else 28.4
    dark='312d29'
    buff='c7a367'
    iron='333031'
    rope='4c4031'
    cloth='e9dcbf' if ship else 'd8c194' if not single else 'ad633f'
    def pt(x,y,z=0):return Vector((x*length,y*length,z*length))
    def spar(a,b,r,c=buff):
        p.tube([a,b],[r*length,.74*r*length],c,0,DECK,6)
    def line(a,b,c=rope,r=.00206):
        p.tube([a,b],length*r,c,0,CORD,3,cap=False)
    def panel(a,b,c,d,hue,kind=DECK):
        p.seam([[a,b],[d,c]],hue,0,kind,closed=False)
    def sail(rows,hue):
        m,n=len(rows),len(rows[0])
        first=len(p.pos)
        p.seam(rows,hue,0,SAIL,closed=False,
               shades=[1-.116*(j==0)-.027*(i%3)+.044*sin(i*.82+j) for j in range(m) for i in range(n)])
        # Pin the yard, foot and side ropes. Only the free cloth stirs.
        for j in range(1,m-1):
            for i in range(1,n-1):
                p.roles[first+j*n+i]=(.017+.73*sin(pi*i/(n-1))*sin(pi*j/(m-1)),1-(SAIL+.5)/128)

    # Sheer rising towards the counter stern, broad shoulders and a raked cutwater.
    def rim(x):
        return .099+.021*(2*x)**2+.017*(.5-x)**6
    def edge(x,s,h=0):
        aft=x<0
        width=.126 if single else .114
        b=1-(.421 if aft else .991)*abs(2*x)**(3.2 if aft else 2.71)
        t=max(0,(-h-.039)*8)
        return pt(x-.044*t*(2*x)**5,rim(x)+h,s*(.002+width*b*(1-.18*t-.63*t*(2*x)**4)))
    stations=[-.5,-.471,-.414,-.312,-.158,0,.2,.312,.386,.434,.477,.5]
    bands=[(-.159,-.095,'663928',STRAKE),(-.095,-.065,dark,STRAKE),
           (-.065,-.041,'a39579',BAND),(-.041,-.007,'292a2b',STRAKE),(-.007,0,buff,RAIL)]
    for s in sides:
        for a,b,hue,kind in bands:
            p.seam([[edge(t,s,a),edge(t,s,b)] for t in stations],hue,0,kind,
                   closed=False,reverse=s>0,shades=[.93+.055*cos(t*23)for t in stations for _ in sides])
        if not single:
            for i in range(10):
                x=-.394+i*.081
                def port(u,v):return edge(x+u,s,v)+pt(0,0,s*.0015)
                panel(port(-.011,-.062),port(-.011,-.042),port(.011,-.042),port(.011,-.062),dark)
        line(edge(.29,s),edge(-.389,s),'785330',.0023)
    p.seam([[edge(t,s)for s in sides]for t in stations],'8a6446',0,DECK,closed=False)
    for x in [-.5,.5]:
        for a,b,hue,kind in bands:
            panel(edge(x,1,b),edge(x,1,a),edge(x,-1,a),edge(x,-1,b),hue,kind)
    if not single:
        for i in range(-2,3):
            z=i*.023
            panel(pt(-.502,.109,z-.008),pt(-.502,.124,z-.008),pt(-.502,.124,z+.008),pt(-.502,.109,z+.008),'bca875')
        # A low deckhouse and a boat on chocks.
        plank(p,pt(-.369,.128),pt(.14,.047,.122),'815336',DECK,0)
        plank(p,pt(-.369,.155),pt(.155,.012,.136),'c3a77c',DECK,0)
        for x in [.009,.104]:plank(p,pt(x,.109),pt(.015,.028,.084),dark,DECK,0)
        p.seam([[pt(.049+.116*i,.117+.024*(1-x*x),x*(.038-.035*i*i))
                 for x in [-1,0,1]] for i in [-1,-.64,0,.64,1]],'b09c77',0,DECK,closed=False)
    tip=pt(.731,.222)
    spar(pt(.38,.099),tip,.008)
    line(tip,pt(.488,.039))
    if not sailing:line(edge(.465,1,-.027),pt(.753,-.037,.051),iron,.0028)

    def mast(x,h):
        def at(y,z=0):return pt(x-.034*y,y,z)
        spar(at(.094),at(.591*h),.009,'bd985e')
        spar(at(.569*h),at(.854*h),.006,'966a3d')
        spar(at(.84*h),at(h),.0037,'705032')
        plank(p,at(.573*h),pt(.049,.012,.084),dark,DECK,0)
        for s in sides:
            a=at(.576*h,.031*s)
            for d in [.016,-.038,-.092]:line(a,edge(x+d,s),dark,.00246)
            line(a,at(.846*h))
            line(at(.846*h),edge(x-.133,s),dark)
        return at

    yards=[(.541,.304,.339),(.81,.228,.234),(.958,.148,.127)]
    def square(at,h,tier):
        level,_,drop=yards[tier]
        y=level*h
        # Yards are braced round on the moving ships. At anchor keep
        # small irregular rolls and one loose bunt between the lifts.
        loose=not sailing and tier==1 and h>1.04
        def yard(t,stage=tier):
            height,width,_=yards[stage]
            z=t*width*(1 if ship else .927)
            return at(height*h)+pt(.012+z*(.65 if sailing else .147),-.009*t*t,z)
        spar(yard(-1),yard(1),.0064-tier*.001,iron)
        for s in sides:
            line(yard(s),at(min(h,y+.113)))
            if tier<2:line(yard(s),edge(max(-.483,at(y).x/length-.18),s))
        def sheet(t,v):
            billow=sin(pi*v)*cos(t*pi/2)
            fold=sin(t*19+v*1.67)
            if sailing:
                w=.021*t*v
                return yard(t*.953)+pt(.072*billow+.015*fold*billow+w*.655+.015*v,
                    -v*(drop*h+.014*t*t)+.006*fold*billow,w-.048*billow)
            belly=(.012+.009*(1-t*t)+.004*fold)/(1+tier*.334)
            if loose:belly+=.132*(1-t*t)+.012*fold
            return yard(.946*t)+pt(.018*billow+.008*v,-v*belly,.004*fold*v)
        n=6 if sailing or loose else 2
        sail([[sheet(t/5,j/n)for t in range(-5,6)]for j in range(n+1)],cloth)
        for s in sides:
            if sailing:
                lower=tier>0 and not (h<1 and tier==1)
                target=yard(s*.914,tier-1) if lower else edge(max(-.483,at(y).x/length-.116),s)
                line(sheet(s,1),target)
            elif loose:line(sheet(.416*s,1),yard(.771*s),'947343')

    def gaff(at,m):
        high=.442*m if single else .66*m if rig=='skonnertbrig' else .482*m
        bottom=at(.167)
        peak=pt(-.526,high+.169,-.072)
        boom=pt(-.587,.186,-.094)
        throat=at(high)
        spar(throat,peak,.0053)
        spar(bottom,boom,.0063)
        line(peak,at(m))
        line(boom,peak)
        def clothPoint(x,t):
            q=bottom.lerp(boom,.943*x).lerp(throat.lerp(peak,x),t)
            gather=sin(pi*t)
            q.z-=length*gather*(.07*sin(pi*x)+.007*cos(19*x))
            if single:
                q.y-=length*t*sin(pi*x)*(.181+.023*sin(23*x))
                q.z+=length*.023*gather*sin(23*x)
            return q
        if sailing or single:
            sail([[clothPoint(i/8,j/6) for i in range(9)]for j in range(7)],cloth)
            if single:
                for t in [.25,.5,.75]:line(throat.lerp(peak,t),clothPoint(t,1))
        else:
            p.tube([bottom.lerp(boom,t)+pt(0,.012+.004*cos(t*28))for t in [0,.16,.34,.51,.68,.85,.96]],
                   .0128*length,'caba9e',0,SAIL,5)

    fore=.138 if single else .266
    fh=.92 if single else 1.012
    front=mast(fore,fh)
    line(tip,front(fh))
    line(edge(.483,1),front(.593*fh))
    if sailing:
        # Separate triangular panels between the forestay and jib stay.
        for a,b,c in [(front(.925*fh),pt(.669,.213),pt(.467,.22,-.019)),
                      (front(.664*fh),pt(.51,.167),front(.148,-.026))]:
            p.mesh([a,b,c,a.lerp(b,.55).lerp(c,.29)+pt(.018,0,-.045)],
                   [(0,1,3),(1,2,3),(2,0,3)],cloth,0,SAIL,
                   uv=[(0,16),(5,0),(0,0),(2.3,5)])
    if single:
        gaff(front,fh)
        return
    main=mast(-.053 if ship else -.137,1.116)
    line(main(1.116),front(fh))
    line(main(.891),front(.127))
    for tier in range(3):
        square(front,fh,tier)
        if rig!='skonnertbrig':square(main,1.116,tier)
    after=main
    height=1.116
    if ship:
        height=.834
        after=mast(-.327,height)
        line(after(height),main(1.116))
        for tier in [1,2]:square(after,height,tier)
    gaff(after,height)
    # A short length of moving bunting, with no assigned home port.
    truck=after(height)
    tail=pt(.073,-.018,-.133) if sailing else pt(-.153,-.021,.009)
    ribbon=[[truck+tail*(j/4)+pt(0,t*(.042-.007*j),.008*sin(j*2.39))for t in [-1,0]]for j in range(5)]
    p.seam(ribbon,'973e2f',19,PAINT,closed=False)


if __name__=='__main__':
    empty()
    for name in ['ligger','brig','jagt','fuldrigger','skonnertbrig']:
        model(name,5000,0,False,False)(lambda p:ship(p,name))
    save(sys.argv[-1])
