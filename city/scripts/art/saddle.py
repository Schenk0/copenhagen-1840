"""Working saddles for the riding ground, fitted to the same horse as the
carriages. X points towards the bit, +Z to the animal's right."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).parent))
from carriage import *
from harness import bridle,strap,loop,clasp,up,forward,walnut,gilt,metal,dark,oil
from stable import levels


def saddle(p,skin,aside):
    bridle(p,skin)
    # Bear on a wide pad either side of the spine. The two bands below
    # pass behind the elbow so the foreleg can fold freely.
    def back(x,t,h=0.):
        root=Vector((x,1.119,0))
        v=up*cos(t)+side*sin(t)
        return skin.hit(root,v)+v*h

    for d in [.078,.124]:
        path=[back(d,lerp(.398,tau-.398,i/61),.012) for i in range(62)]
        strap(p,path,lambda i,q:(q-Vector((d,1.119,0))).normalized(),.043,RIBS,'624332',.013,LEATHER)
        for s in sides:
            clasp(p,back(d,s*1.287,.033),up,side*s,.037,RIBS)
    ground='294553' if aside else '723021'
    border='ad8652' if aside else 'd3ad68'
    wool='181d25' if aside else '322118'
    # A piped wool saddlecloth. Round the corners and let the longer
    # rear points spring off the ribs instead of clinging to the horse.
    def pad(u,v,h):
        trim=abs(v)**15*abs(2*u-1)**9
        x=lerp(-.473,.251,u)+.036*trim*(1-2*u)-.062*abs(v)**3
        t=v*(1.566-.183*u-.091*trim-.033*sin(pi*u))
        wind=abs(v)**2*(.044*(1-u)**6+.008*sin(12*u+2*v)+.0027*cos(28*u-v))
        return back(x,t,h+wind+.014*v*v)
    nx,nz=35,48
    for level,h in enumerate([.027,.012]):
        rows=[[pad(i/nx,(2*j-nz)/nz,h) for j in range(nz+1)] for i in range(nx+1)]
        p.seam(rows,ground,RIBS,HEMP,closed=False,reverse=level>0)
    for dz,c,r in [(0,wool,.01),(.013,border,.0038),(.024,border,.0018)]:
        lo,hi=dz,1-dz
        ring=[]
        for i in range(nz):ring.append(pad(lo,(2*i/nz-1)*(1-dz*2),.027))
        for i in range(nx):ring.append(pad(lerp(lo,hi,i/nx),1-dz*2,.027))
        for i in range(nz):ring.append(pad(hi,(1-2*i/nz)*(1-dz*2),.027))
        for i in range(nx):ring.append(pad(lerp(hi,lo,i/nx),2*dz-1,.027))
        p.tube(ring+[ring[0]],r,c,RIBS,HEMP,6,cap=False)
    for s in sides:
        # Rounded skirts of the saddle over the girth buckles, with a
        # shorter sweat flap beneath and a line of hand-worked binding.
        for rise,trim,c in [(.041,0,dark),(.054,.028,'57341f')]:
            rows=[]
            for j in range(22):
                v=j/21
                row=[]
                for i in range(28):
                    u=i/27
                    x=lerp(-.259,.194,u)+.039*v
                    t=.168+v*(1.17-.143*abs(2*u-1)**4-.108*(1-u)**2-trim)
                    w=.043*(1-v)+.014*exp(-((u-.823)/.119)**2-((v-.573)/.335)**2)
                    row.append(back(x,t*s,rise+w))
                rows.append(row)
            p.seam(rows,c,RIBS,LEATHER,closed=False,reverse=s>0)
            edge=[row[0] for row in rows]+rows[-1][1:-1]+[row[-1] for row in rows[::-1]]
            p.tube(edge,.005,tint(rgb(c),.861),RIBS,LEATHER,6)
            if trim:
                inset=[row[1] for row in rows[:-2]]+rows[-2][1:-1]+[row[-2] for row in rows[-3::-1]]
                p.tube([q+side*s*.0012 for q in inset],.00134,'aa834f',RIBS,HEMP,4)
        for i,x in enumerate([-.264,.148]):
            q=back(x,.512*s,.081)
            p.bead(q+side*s*.006,.011,gilt,RIBS,BRASS,11,6)
            loop(p,q-up*.023,up,forward,.023,.0037,RIBS,gilt)
    # Smooth leather seat, lifted at the cantle and swallowed under a
    # rolled pommel at the withers.
    section=curve([(-.379,.103,1.53,.036),(-.353,.159,1.579,.052),(-.312,.181,1.6,.083),
                   (-.28,.181,1.591,.085),(-.207,.168,1.557,.076),(-.122,.145,1.538,.057),
                   (-.063,.138,1.531,.052),(.017,.127,1.541,.048),(.086,.119,1.565,.056),
                   (.124,.122,1.589,.07),(.154,.151,1.61,.083),(.177,.163,1.603,.078),
                   (.203,.149,1.567,.061)],4)
    rows=[]
    for x,w,y,h in section:
        row=[]
        for j in range(36):
            t=tau*j/36
            k=cos(t)
            v=sin(t)
            row.append(Vector((x-.023*v*v,y-h*(1-k)-.023*v*v,w*v)))
        rows.append(row)
    p.seam(rows,'432719',RIBS,LEATHER,cap=True)
    for s in sides:
        top=[r[5*s] for r in rows]
        p.tube(top,.0049,'744329',RIBS,LEATHER,6)
        p.tube([q+side*s*.003+up*.003 for q in top],.0016,'a17b51',RIBS,HEMP,5)
    if aside:
        for i,q in enumerate([(.102,1.639,-.034),(.086,1.552,-.19)]):
            r=Vector(q)
            p.tube([r+side*.041-up*.061,r,r+up*.051-side*.061,r+up*.044-side*.116],
                   [.032,.034,.027,.014],walnut,RIBS,LEATHER,12,smooth=4)


if __name__=='__main__':
    empty()
    skin=Skin(Pattern(1),Path(sys.argv[-2]))
    for aside in (False,True):
        pattern=Pattern(742)
        saddle(pattern,skin,aside)
        levels(pattern,'sidesaddle' if aside else 'saddle',21100,5620,1220,int(os.getenv('RAYS','19')))
    export(sys.argv[-1])
