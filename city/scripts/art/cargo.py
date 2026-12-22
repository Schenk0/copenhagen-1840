"""Small single-masted coasters and the rig of a larger Baltic trader.
The proportions are informed by Eckersberg's KKSgb4205 and Truslew's
KKSgb6034 at SMK. Gear stowed for harbour and loosely taken in."""
from boats import *
from rigging import block,belay,swinging


class Coaster(Lines):
    def __init__(self):
        super().__init__(11.3,3.54,1.08,.912,.601,.24)
    def sheer(self,t):
        return 1.063+.225*t*t+.117*t**4-.057*t
    def broad(self,t):
        if t<0:return self.width*(1.-.382*abs(t)**2.6)
        return self.width*(.036+.964*(1-min(1.,t)**2.274)**.681)
    def pt(self,t,q,s,offset=0):
        rim=self.sheer(t)
        keel=-self.depth+(.357-.09*t)*t**4
        width=self.broad(t)
        v=max(0.,q)
        w=(1.-(1.-v)**2.83)**.684 if v<1 else 1.
        if t<0:w*=1.-.697*t*t*(max(0.,1.-v))**1.18
        x=self.half*t*(1-(.134-.026*t)*(1-q)*abs(t)**3)
        return Vector((x,keel+(rim-keel)*q,s*(.066+(width-.066)*w+offset)))


def bower(p,b):
    # A stock anchor hung at the cathead.
    start=len(p.pos)
    pivot=(3.91,.612,1.59)
    for s in sides:
        line=[(3.43,.489,1.578),(3.38,.496+s*.169,1.578),(3.453,.484+.37*s,1.578),
              (3.616,.478+.492*s,1.578)]
        beam(p,line,[.075,.066,.059,.044],[.089,.066,.051,.035],wrought,LEAD,True,3)
        p.seam([[(3.569,.494+.489*s,v),(3.569,.448+.432*s,v),(3.843,.482+.465*s,v)]
                for v in [1.459,1.687]],wrought,0,LEAD,cap=True)
    beam(p,[(3.405,.489,1.579),(4.451,.485,1.579)],.069,.074,wrought,LEAD)
    beam(p,[(4.309,.484,1.069),(4.309,.484,2.079)],.069,.079,drift)
    for k in [1.321,1.513,1.645,1.85]:
        plank(p,(4.309,.484,k),(.081,.09,.049),tar,LEAD)
    p.tube([(4.489+.082*sin(i*tau/20),.479+.082*cos(i*tau/20),1.58)for i in range(21)],.024,wrought,0,LEAD)
    swivel(p,start,pivot,roll=.41,yaw=.211)
    for j in range(start,len(p.pos)):
        x,n,y=p.pos[j]
        p.pos[j]=(x,n-.092,y+.21)
    cable(p,[(4.232,1.25,1.537),(4.499,.965,1.576),(4.25,1.04,1.592),
             (4.146,1.213,1.521),(3.994,1.02,1.403)],.029,hemp,smooth=3)
    cable(p,[(3.101,1.054,1.371),(3.404,.502,1.808),(3.43,.418,1.796),
             (3.433,.539,1.723),(3.23,1.179,1.395)],.023,'977553',smooth=3)


def anchor_windlass(p):
    for s in sides:
        z=.721*s
        plank(p,(3.831,1.026,z),(.218,.653,.197),oak,SLAT,.017,roll=.06)
        beam(p,[(3.822,1.366,z),(4.221,1.358,z*2.15)],.159,.176,drift)
        plank(p,(4.205,1.364,z*2.12),(.178,.192,.094),tar,LEAD,.016,yaw=.39*s)
    p.tube([(3.813,1.151,z)for z in [-1.064,1.064]],.143,ash,0,DECK,12)
    for z in [-1.041,-.89,-.612,-.108,.108,.612,.89,1.041]:
        p.tube([(3.813,1.151,z-.024),(3.813,1.151,z+.024)],.16,wrought,0,LEAD,12)
    for z in [-.315,.331]:
        line=[]
        for i in range(14*6+1):
            t=tau*i/14
            line.append((3.813+.167*cos(t),1.151+.167*sin(t),z+(i/14-3)*.039))
        p.tube(line,.022,hemp,0,CORD,5)
    for s in sides:
        for i in range(4):
            t=pi*i*.5+.03
            plank(p,(3.813+.154*cos(t),1.151+.154*sin(t),s*.957),(.029,.049,.084),tar,LEAD,roll=t)


def deck(p,b,ticks):
    # Continuous cambered decking below the separate run of each plank.
    for s in sides:
        edge=[]
        for t in b.samples:
            h=.734+.125*t*t
            x,y,z=b.pt(t,b.sea(t,h),s,-.015)
            edge.append([(x,y,z),(x,h+.044,0)])
        p.seam(edge,black,0,DECK,closed=False)
    for i in range(-9,10):
        w=.174
        path=[]
        for t in b.samples:
            h=.764+.125*t*t
            x,y,z=b.pt(t,b.sea(t,h),1,-.078)
            if z<(abs(i)+.33)*w:continue
            path.append((x,h+.04*(1-(.108*i)**2),i*w))
        if len(path)>1:beam(p,path,w-.006,.057,p.random.choice([drift,'7c6449','8c7151']),SLAT)
    for s in sides:
        for t in ticks[::2]:
            a=b.pt(t,.772,s,-.095)
            a.y=.723+.125*t*t
            v=b.pt(t,.986,s,-.116)
            beam(p,[a,v],.104,.126,oak,DECK,True)
        for t in [-.822,-.512,.579,.785]:
            x,y,z=b.pt(t,1.017,s,-.04)
            plank(p,(x,y+.082,z),(.132,.213,.142),oak,DECK,.018)
            plank(p,(x,y+.159,z),(.18,.061,.17),black,RAIL)
            beam(p,[(x-.174,y+.089,z),(x+.174,y+.089,z)],.051,.051,drift)
    # Tiller, pintles, rudder and a pair of towing eyes.
    x=-b.half
    beam(p,[(x-.101,1.556,0),(x+.066,.834,0),(x+.557,-.387,0)],.158,.214,oak,DECK,True)
    h=[(-.103,.841),(-.59,.503),(-.291,-.455),(.456,-.66),(.493,-.335),(.015,.902)]
    p.seam([[(x+i,y,s*.081)for i,y in h]for s in sides],tar,0,STRAKE,cap=True)
    for y,t in [(.227,.036),(.66,.011),(1.034,-.042),(1.286,-.079)]:
        plank(p,(x+t,y,0),(.491 if y<.7 else .188,.071,.209),wrought,LEAD)
    beam(p,[(x-.21,1.594,0),(x+.261,1.607,0),(x+.799,1.531,.078),(x+1.701,1.554,.136)],
         [.107,.102,.056,.046],[.139,.149,.061,.063],drift,RAIL,k=3)
    for s in sides:
        eyestrap(p,x,1.437,s*.818,.09)


def companion(p):
    # After cabin and skylight. Glazed openings inset into the panelling.
    plank(p,(-3.037,1.012,0),(1.862,.437,1.615),oak,SLAT)
    for j in range(3):
        y=.93+.117*j
        for s in sides:
            beam(p,[(-3.989,y,.822*s),(-2.127,y,.822*s)],.059,.113,'78543a',SLAT)
            beam(p,[(-3.061+.93*s,y,-.83),(-3.061+.93*s,y,.83)],.043,.113,ash,SLAT)
    for s in sides:
        for x in [-3.641,-3.057,-2.471]:
            z=.862*s
            plank(p,(x,1.059,z),(.423,.264,.039),'33261c',DECK)
            plank(p,(x,1.069,z+.021*s),(.372,.211,.027),'392f28',LEAD)
            for y in [.936,1.201]:plank(p,(x,y,z+.03*s),(.431,.032,.069),ash,DECK)
            for k in [-.203,.0,.203]:
                plank(p,(x+k,1.061,z+.036*s),(.031,.271,.063),drift,DECK)
    for i in range(-5,6):
        z=i*.162
        y=1.328-.056*z*z
        beam(p,[(-4.071,y,z),(-2.033,y,z)],.158,.087,'ad895a',BAND)
    for x in [-3.972,-2.075]:
        beam(p,[(x,1.326-.056*z*z,z)for z in [-.88,-.43,0,.43,.88]],.067,.141,black,DECK,k=3)
    plank(p,(-2.831,1.412,0),(.841,.15,.886),tar,RAIL)
    for s in sides:
        for i in range(6):
            x=-3.174+.137*i
            plank(p,(x,1.514,.212*s),(.127,.071,.438),oak,SLAT,.004,pitch=.094*s)
    for x in [-3.207,-2.438]:
        beam(p,[(x,1.548-.1*abs(z),z)for z in [-.523,-.02,.02,.523]],.051,.066,tar)
    # Cargo hatch and coaming.
    x=-.409
    plank(p,(x,.823,0),(2.461,.091,1.677),'241e18',RAIL)
    for s in sides:
        beam(p,[(x-1.302,.939,s*.848),(x+1.302,.939,s*.848)],.128,.311,drift)
        beam(p,[(x+1.273*s,.932,-.832),(x+1.273*s,.932,.836)],.111,.316,drift)
        for j in range(2):
            z=(.569+j*.241)*s
            beam(p,[(x-1.29,.975,z),(x+1.29,.975,z)],.177,.074,black,DECK)
    for i in range(10):
        u=x-1.154+i*.255
        beam(p,[(u,1.111,-.819),(u,1.121,.819)],.251,.071,
             p.random.choice(['674536','795338','82634a']),SLAT)
        for s in sides:
            p.tube([(u,1.139,s*.734),(u,1.154,s*.734)],.014,nail,0,LEAD,6)
    for t in sides:
        beam(p,[(x+t*1.099,1.167,-.784),(x+t*1.099,1.168,.779)],.071,.041,tar,LEAD)
    coil(p,.116,1.152,-.233,7,.226,.016)
    coil(p,-.965,1.154,.288,4,.171,.016)
    coil(p,2.82,.866,-.578,5,.201,.019)


def cover(p,x,y,z,colour):
    # A cover over a stowed cask.
    p.ellipse([(x,y+h,z,w,w)for h,w in [(0,.207),(.187,.244),(.441,.251),(.63,.204)]],oak,0,DECK,17)
    for h,w in [(.054,.227),(.251,.255),(.553,.226)]:
        p.tube([(x,y+h-.022,z),(x,y+h+.021,z)],w,wrought,0,LEAD,17)
    rows=[]
    for h,w in [(.496,.251),(.606,.227),(.637,.202),(.664,.165),(.68,.012)]:
        rows.append([(x+sin(t)*w*(1+.061*sin(t*9)),y+h+.012*cos(t*5+h*8),z+cos(t)*w*(1+.047*cos(t*7)))
                      for t in [tau*i/23 for i in range(23)]])
    p.seam(rows,colour,0,SAIL)
    hoop(p,x,y+.57,z,.249,.233,.013,hemp,CORD)


def hull(p):
    b=Coaster()
    ticks=[-.963+i*.0655 for i in range(30)]
    strakes(p,b,ticks)
    deck(p,b,ticks)
    bower(p,b)
    anchor_windlass(p)
    companion(p)
    for x,z in [(1.31,-.926),(1.938,-1.218),(1.816,.947),(-3.041,-1.183)]:
        cover(p,x,.81,z,'b49d7f'if z>0 else p.random.choice(['7a6252','a89574','604e41']))


def bundle(p,a,b,r=.132,count=11):
    """Canvas gathered round a lowered gaff. Cinch it between folds."""
    a,b=Vector(a),Vector(b)
    tangent=(b-a).normalized()
    u=tangent.cross(Vector((0,1,0))).normalized()
    v=tangent.cross(u).normalized()
    rows=[]
    for j in range(count*5+1):
        t=j/(count*5)
        pinch=.783+.119*(1.-cos(2*pi*t*count))+.047*sin(21*t+.1*j)
        ease=r*sin(pi*t)**.263
        radius=r*.129+ease*pinch
        cen=a.lerp(b,t)+v*r*(.338+.107*pinch+.115*sin(17*t))
        rows.append([cen+(u*cos(k)+v*sin(k))*radius*(1+.117*sin(6*k+t*22)+.068*sin(k*3+t*43)) for k in [
            tau*i/17 for i in range(17)]])
        if j%5==0 and j not in (0,count*5):
            cable(p,[cen+(u*cos(k)+v*sin(k))*radius*1.104 for k in [i*tau/15 for i in range(16)]],
                  .014,'755738',n=5)
    p.seam(rows,'cbb490',0,SAIL,cap=True)


def bowsprit(p):
    p.tube([(3.152,1.337,0),(5.539,1.51,.02),(7.865,1.882,.021),(8.941,2.053,.032)],
           [.101,.112,.076,.044],drift,0,DECK,12)
    for x,y,r in [(3.211,1.353,.117),(5.511,1.51,.13),(5.643,1.54,.136),(7.714,1.863,.099),(8.897,2.041,.07)]:
        p.tube([(x-.071,y,.018),(x+.071,y+.016,.02)],r,tar,0,RAIL,11)
    cable(p,[(5.357,.514,0),(7.736,1.836,0),(8.918,2.032,0)],.017,'3c3026',.062)
    for s in sides:
        cable(p,[(4.43,.941,1.1*s),(7.763,1.854,0)],.017,tar,.048)
    for x in [3.297,4.659]:
        plank(p,(x,1.067,0),(.179,.642,.127),oak,DECK)
    cable(p,[(3.241,1.209,0),(3.281,1.451,-.065),(3.287,1.485,.087),
        (3.263,1.198,.064),(3.128,1.189,.002)],.026,hemp,smooth=4)


def shrouds(p,mx,height,step,aft=False):
    b=Coaster()
    for s in sides:
        lower=[]
        pins=3 if aft else 4
        at=(mx,height,s*.117)
        for i in range(pins):
            x=step+.208-.392*i
            t=x/b.half
            x,y,z=b.pt(t,.916,s,.137)
            base=(x,y+.045,z)
            cable(p,[(x-.097,y-.346,z-.127*s),base,(x+.092,y-.347,z-.13*s)],.017,tar)
            belay(p,base,at)
            lower.append(Vector(base))
        beam(p,[m-Vector((0,.062,0)) for m in lower],.173,.078,black,RAIL)
        # Ratlines go from the forward edge of the first shroud to the last.
        n=round((height-2.95)/.327)
        for i in range(n):
            t=.11+.771*i/n
            a=lower[0].lerp(Vector(at),t)
            v=lower[-1].lerp(Vector(at),t)
            cable(p,[a,a.lerp(v,.471)+Vector((0,-.013,0)),v],.009,'715841',n=4)


def cutter(p,second=False):
    step=1.802 if not second else 2.174
    h=8.681 if not second else 9.437
    tx=step-.136
    def at(y,s=.0):
        return step-y*.0157,y,s
    for y,v,r,t,c in [(.816,1.173,.162,.151,tar),(1.142,6.472,.139,.108,drift),
            (6.469,h,.109,.102,oak),(h-.174,h+.186,.124,.119,black),(h+.181,h+1.178,.102,.087,drift),
            (h+1.163,h+1.242,.139,.129,tar)]:
        p.tube([at(y),at(v)],[r,t],c,0,DECK,16)
    for y in [1.22,1.738,2.074,3.019,5.334,6.599,7.777,h-.193,h+.296]:
        hoop(p,*at(y),.151-.0046*y,.151-.0046*y,.022,tar,CORD,17)
    for s in sides:
        for i in range(3):
            y=1.377+.249*i
            x=at(y)[0]
            plank(p,(x,y,.161*s),(.397,.066,.094),oak,RAIL,.012)
            for k in range(3):
                path=[(x+.125*sin(tau*j/17),y-.236+.261*cos(tau*j/17),s*(.196+.016*k+.023*cos(pi*j/17)))for j in range(18)]
                cable(p,path,.012,'916d48',n=5)
    shrouds(p,tx,h,step)
    bowsprit(p)
    for u,v in [(8.859,2.017),(5.566,1.559)]:
        end=at(h-.064 if u<6 else h+.781)
        start=(u,v,.023)
        cable(p,[end,start],.021,tar,.059)
        for j in [.049,.078,.107]:
            node=Vector(start).lerp(Vector(end),j)
            p.tube([node,node+Vector((-.069,.151,0))],.035,tar,0,CORD,6)
    # Both fore and main gaff are lowered along the boom.
    end=-1.52 if second else -5.971
    boom=(end,2.276,.043)
    p.tube([at(2.013),boom],[.117,.076],ash,0,DECK,12)
    gaff=Vector((end+.262,2.749,.035))if second else Vector((-4.279,2.747,.061))
    p.tube([at(2.318),gaff],[.103,.069],oak,0,DECK,10)
    bundle(p,at(2.195),(end+.48,2.377,.046),.189,6 if second else 13)
    # Throat and peak halyards, lifts, sheet and running backstays.
    for i,where in enumerate([gaff,Vector(at(2.312)).lerp(gaff,.43),Vector(at(2.321))]):
        pt=where+Vector((0,.142,.043))
        block(p,pt,.081)
        cable(p,[where,pt,at(h+.592-i*.346),at(1.812,.207)],.018,'846c4b',.061)
    cable(p,[boom,at(h)],.017,tar,.112)
    for s in sides:
        k=.25 if second else -1.86
        row=(k,1.013,s*1.644)
        block(p,(k,1.276,s*1.648),.078)
        cable(p,[row,at(h,s*.091)],.017,'453326',.056)
        cable(p,[at(1.588,s*.186),at(h-.611,s*.092)],.013,hemp,.128)
        for i in range(2):
            stern=(-1.292 if second else -5.229,1.042 if second else 1.361,.421*s+.051*i)
            cable(p,[stern,boom],.016,'94653c',.042)
    if second:return
    # Short truck, with room for a reefed topsail rig on some vessels.
    p.tube([at(h+.699,.147),at(h+3.474,.136)],[.071,.029],ash,0,DECK,9)
    cable(p,[at(1.677,.143),at(h+3.432,.141),at(h,.042)],.009,tar,.071)
    cable(p,[(7.531,1.853,.071),at(h+3.427,.141)],.011,tar,.129)
    plank(p,at(h+1.139,.063),(.262,.138,.513),black,RAIL)
    plank(p,at(h+.786,.063),(.261,.104,.451),black,RAIL)


def mizzen(p):
    x=-2.164
    y=7.188
    end=(x-.236,y,.0)
    top=(x-.291,y+1.571,0)
    tip=(-6.221,2.331,0)
    p.tube([(x,1.269,0),end,top],[.122,.087,.037],ash,0,DECK,10)
    for j in [1.563,2.059,5.589,y,8.678]:
        hoop(p,x-(j-1.269)*.039,j,0,.139-.0083*j,.139-.0083*j,.022,tar,CORD,14,6)
    shrouds(p,end[0],y,x,True)
    p.tube([(x,1.946,0),tip],[.104,.061],oak,0,DECK,11)
    p.tube([(x,2.197,0),(-5.386,2.792,.01)],[.073,.052],drift,0,DECK,10)
    bundle(p,(x,2.132,.0),(-5.969,2.462,.02),.154,7)
    cable(p,[tip,end,(2.021,9.991,0)],.019,tar,.146)
    cable(p,[(-5.216,2.838,0),top,(1.981,10.638,0)],.014,'594232',.091)
    for s in sides:
        cable(p,[(x,1.64,.127*s),end,(-3.92,1.121,1.442*s)],.017,'675137',.11)
        cable(p,[tip,(-5.27,1.381,.685*s)],.019,hemp,.059)
    ensign(p,top)


def ensign(p,top):
    x,y,z=top
    def point(u,v):
        x1=x-.054-1.631*u
        y1=y-1.201*v-.109*u+.093*u*sin(8*u-1.041*v)
        z1=z-.089+.309*u+.166*sin(9*u+v*1.34)
        return x1,y1,z1
    us=[0,12/37,16/37,1]
    vs=[0,12/28,16/28,1]
    for i in range(3):
        for j in range(3):
            start=len(p.pos)
            colour='d9cfb8'if i==1 or j==1 else'b0312a'
            rows=[];weights=[]
            for l in range(7):
                u=lerp(us[i],us[i+1],l/6)
                rows.append([point(u,lerp(vs[j],vs[j+1],k/5)) for k in range(6)])
                weights.extend([u*1.583]*6)
            p.seam(rows,colour,0,PAINT,closed=False)
            swinging(p,start,weights)


def yards(p,x,h,square=True):
    """Cross trees, tops, reefed canvas and running lines."""
    rx=x+.181
    k=h/9.91
    peak=(x+.1,h+3.417*k,.0)
    if square:
        for b,w in [(0,1.083),(.297,.934)]:
            for i in range(-4,5):
                d=i*.102
                beam(p,[(x+d,h+b,s*(w-abs(d)*.321))for s in sides],.094,.079,oak,SLAT)
    else:
        beam(p,[(x,h,s*.537)for s in sides],.241,.109,black,DECK)
    if square:p.tube([(x+.109,h-.573,.02),peak],[.073,.031],drift,0,DECK,10)
    for i,(l,r) in enumerate([(-2.328,2.962),(.493,2.438),(2.236,1.678)]):
        a,b=[(rx,h+l*k,s*r)for s in sides]
        p.tube([a,a[:2]+(0,),b],[.053,.095,.053],drift,0,DECK,9)
        bundle(p,(rx,h+l*k+.052,-r*.887),(rx,h+l*k+.052,r*.887),.114-i*.019,9-i)
        for s in sides:
            endpoint=(rx,h+l*k,s*r)
            block(p,endpoint,.047)
            cable(p,[endpoint,(x,h+l*k+1.079,0)],.012,tar,.028)
            cable(p,[endpoint,(x-1.62,1.179,1.631*s)],.014,tar,.114)
    for s in sides:
        cable(p,[(x,h,s*(.791 if square else .439)),peak],.018,tar,.044)
        cable(p,[(x-1.171,1.088,1.729*s),peak],.012,tar,.141)
    return peak


def brig(p):
    cutter(p,True)
    a=yards(p,2.027,10.499)
    x=-1.605
    tip=(-1.858,10.774,0)
    p.tube([(x,.933,0),tip],[.157,.107],drift,0,DECK,13)
    shrouds(p,tip[0],10.047,x)
    b=yards(p,-1.839,10.593)
    cable(p,[a,b],.014,tar,.091)
    cable(p,[a,(x-.144,7.311,0)],.013,'896746',.087)
    cable(p,[(8.713,2.013,0),a],.017,tar,.089)
    p.tube([(x,2.113,.0),(-5.892,2.619,0)],[.089,.066],oak,0,DECK,9)
    bundle(p,(x-.172,2.132,.0),(-5.761,2.761,0),.171,9)
    cable(p,[(-5.769,2.671,0),tip],.019,tar,.143)
    for s in sides:
        cable(p,[(-5.601,2.636,0),(-5.373,1.384,s*.691)],.015,hemp,.031)
        cable(p,[(-4.937,1.307,s*1.307),tip],.017,tar,.147)
    ensign(p,b)


def stow(p,second=False):
    cutter(p,second)
    if second:mizzen(p)
    # The bowsprit is run in before making fast close to Højbro.
    for i,(x,z,y) in enumerate(p.pos):
        if x>5.746:
            p.pos[i]=(5.746+.299*(x-5.746),z,y-.084*(x-5.746))


def lighter(p):
    b=Coaster()
    ticks=[-.963+i*.0655 for i in range(30)]
    strakes(p,b,ticks)
    deck(p,b,ticks)
    for i in range(3):
        x=-2.351+i*2.186
        for s in sides:
            for j in range(3):
                y=.896+j*.143
                z=s*.579
                beam(p,[(x-1.10,y,z),(x+1.079,y,z)],1.127,.137,'51402d',SLAT)
    for layer in range(5):
        h=1.258+.087*layer
        for j in range(9):
            if layer>=3 and j>=7:continue
            u=j*.23-.996+.01*p.random.uniform(-1,1)
            offset=p.random.uniform(-.39,.31)
            r=p.random.uniform(.714,1.24)
            beam(p,[(-3.71+offset,h,u),(2.262+r+offset,h,u)],.214,.081,
                  p.random.choice(['9a764e','947348','957851','906d43','90683c']),SLAT)
    for x in [-2.676,1.981]:
        cable(p,[(x,1.11,-1.69),(x,1.59,-1.166),(x,1.718,-1.052),(x,1.717,.5),
                 (x,1.574,.949),(x,1.086,1.688)],.021,hemp,smooth=2)
    for i in range(3):
        beam(p,[(-3.662,1.732+i*.068,.089-i*.09),(3.345,1.735+i*.068,-.75+i*.289)],.149,.066,ash,DECK)
    coil(p,-4.416,.923,-.342)
    coil(p,4.261,.901,.437,5,.218,.019)


def shipment():
    model('jagt',30122,3112,False,False)(hull)
    model('pram',24280,2100,False,False)(lighter)
    model('stowed',17515,3919,False,False)(stow)
    model('gaff',17976,3846,False,False)(cutter)
    model('squares',9368,2506,False,False)(lambda p:yards(p,1.679,9.797,False))
    model('galeas',26022,6294,False,False)(lambda p:stow(p,True))
    model('brig',38710,7800,False,False)(brig)
