"""An interpretation of a line infantry sentry in summer dress. The cross
belts and shako follow C. V. Bruun's 1837 engraving. The facing colour is
an estimate. No battalion numerals from the 1842 reform are used."""
from sewing import *
from tailoring import jacket, sleeves, chest_shape, button
from lasts import boots,trousers

red='ad2f24'
dark='292a36'
strap='e1d6b7'
sand='b6904d'
metal='b9975a'
leather='291f1a'
staff=14


def shako(p):
    # A lacquered peak, raised crown with a forward tilt, and chin strap.
    n=48
    start=len(p.pos)
    for profile,c,k in [
      ([(1.662,.094,.113),(1.702,.095,.113),(1.804,.114,.13),
        (1.871,.126,.133),(1.887,.124,.135)],'222223',WOOL),
      ([(1.663,.097,.113),(1.668,.098,.117),(1.701,.098,.117),(1.708,.096,.114)],'1b1818',HIDE),
      ([(1.855,.128,.139),(1.862,.129,.143),(1.891,.129,.143),(1.891,.122,.136)],'1b1715',HIDE)]:
        rows=[]
        for y,w,d in profile:
            rows.append([(w*sin(t),y-cos(t)*.011,.012+(y-1.67)*.201+d*cos(t))
                         for t in (tau*i/n for i in range(n))])
        p.seam(rows,c,HEAD,k,cap=True)
        for row in [rows[0],rows[-1]]:p.tube(row+row[:1],.0023,'43372e',HEAD,HIDE,5,cap=False)
    peak=[]
    for r,shift in [(.0,.0),(.38,.006),(.92,.013),(1.,.017),(1.,.024),(.0,.01)]:
        row=[]
        for i in range(34):
            a=(i/33-.5)*2.57
            row.append((.099*sin(a),1.676-.028*cos(a)-shift,.014+(.11+.056*r)*cos(a)))
        peak.append(row)
    p.seam(peak,'231a16',HEAD,HIDE,closed=False)
    p.tube(peak[3],.0026,'6e5534',HEAD,HIDE,5)
    for s in sides:
        for i in range(7):
            h=i/6
            p.bead((.094*s,1.683+.023*h,.057-.081*h),(.012,.012,.013),metal,HEAD,METAL)
        p.tube([(.088*s,1.687,.046),(.091*s,1.639,.024),(.079*s,1.576,.032),
                (.054*s,1.533,.044),(.018*s,1.506,.04),(.0,1.504,.039)],.0064,'31241d',HEAD,HIDE,6,3)
        p.bead((.099*s,1.679,.052),(.008,.015,.013),'b78d43',HEAD,METAL,14,7)
        p.tube([(.009*s,1.712,.145),(.06*s,1.762,.147),(.109*s,1.837,.117)],.0042,'514236',HEAD,HIDE,6,3)
    p.bead((0,1.726,.142),(.04,.04,.011),metal,HEAD,METAL,32,8)
    p.bead((0,1.726,.146),(.032,.032,.011),'a02920',HEAD,WOOL,26,6)
    p.tube([(0,1.681,.136),(0,1.812,.172),(0,1.884,.198),(0,1.939,.212)],
           [.01,.009,.009,.005],metal,HEAD,METAL,8,4)
    for i in range(12):
        t=tau*i/12
        p.tube([(.009*cos(t),1.88,.195+.009*sin(t)),(.027*cos(t),1.931,.208+.026*sin(t)),
                (.017*cos(t),1.95,.208+.017*sin(t)),(.006*cos(t),1.96,.21+.006*sin(t))],
            [.004,.011,.008,.003],strap,HEAD,WOOL,6,2)
    p.bead((0,1.868,.194),(.022,.022,.009),red,HEAD,WOOL,21,6)
    p.bead((0,1.868,.201),(.012,.012,.006),strap,HEAD,COTTON,18,6)
    for i in range(start,len(p.pos)):
        x,z,y=p.pos[i]
        p.pos[i]=(x,z,y+.019*step(1.524,1.632,y))


def coat(p):
    jacket(p,red,'uniform',.03)
    sleeves(p,red,WOOL)
    p.ellipse([(0,1.458,-.007,.102,.107),(0,1.483,-.006,.095,.099),
               (0,1.536,-.004,.088,.084),(0,1.543,-.004,.086,.084)],dark,NECK,WOOL,43)
    p.ellipse([(0,1.489,-.006,.074,.067),(0,1.549,.008,.067,.061),
               (0,1.571,.012,.065,.067)],'bd8e74',NECK,FLESH,26)
    p.ellipse([(0,1.536,-.004,.089,.085),(0,1.542,-.004,.089,.085)],red,NECK,WOOL,44)
    for s in sides:
        # Short red tails split just below the soldier's belt.
        rows=[]
        for j in range(12):
            q=j/11
            y=.692+.326*q
            line=[]
            for i in range(25):
                t=lerp(1.71-.37*q,pi+.035,i/24)
                a=.184+.038*(1-q)
                b=.147+.031*(1-q)+.004*sin(15*t)
                line.append((a*s*sin(t),y+.192*(1-q)*(1-i/24)**2,b*cos(t)-.016))
            rows.append(line)
        p.seam(rows,red,TAIL,WOOL,reverse=s<0,closed=False)
        p.tube([r[0]for r in rows],.005,strap,TAIL,COTTON,7)
        p.tube(rows[0],.004,strap,TAIL,COTTON,7)
        # Buttoned facing down the chest.
        panel=[]
        for j in range(16):
            y=1.011+.465*j/15
            a,b,z=chest_shape(y,.03)
            line=[]
            for i in range(9):
                x=s*lerp(.003,.051+.046*j/15,i/8)
                depth=b*sqrt(1-(x/a)**2)+z+.011
                line.append((x,y,depth))
            panel.append(line)
        p.seam(panel,dark,TORSO,WOOL,reverse=s<0,closed=False)
        for i in [0,-1]:p.tube([r[i]for r in panel],.0029,red,TORSO,WOOL,6)
        for j in range(1,16,2):
            x,y,z=panel[j][6]
            button(p,x,y,z+.004,metal,.0086)
        p.ellipse([(s*.254,.861,.049,.045,.049),(s*.254,.869,.046,.048,.052),
                   (s*.252,.921,.031,.055,.06),(s*.252,.939,.026,.054,.06)],dark,SLEEVE,WOOL,26)
        for j in [0,1,2]:
            p.bead((s*.301,.878+.019*j,.041-.005*j),(.0061,.007,.006),metal,SLEEVE,METAL,11,6)
        # A cloth shoulder roll and white piping around the laced edge.
        p.bead((s*.182,1.473,-.003),(.091,.027,.063),dark,SLEEVE,WOOL,24,8)
        row=[]
        for i in range(30):
            t=tau*i/29
            row.append((s*(.184+.085*cos(t)),1.481-.003*sin(t),.063*sin(t)))
        for j in range(2):
            p.tube([(x,y+j*.007,z)for x,y,z in row],.0035,strap,SLEEVE,COTTON,6,cap=False)
        button(p,s*.13,1.493,.03,metal,.008)
    # Shoulder belts form one continuous loop down to the cartridge pouch.
    for s in sides:
        for layer in [-1,1]:
            rows=[]
            for j in range(36):
                h=j/35
                y=lerp(1.01,1.488,h)
                a,b,z=chest_shape(y,.03)
                x=lerp(-.142,.131,h)*s
                bias=(.022+.004*s if layer>0 else .009+.003*s)+.006*(1-h)
                row=[]
                for i in range(8):
                    u=x+(i/7-.5)*.064
                    dep=sqrt(max(.036,1-(u/a)**2))*b+(.006 if i in (0,7) else .009)
                    row.append((u,y,z+layer*(dep+bias)))
                rows.append(row)
            p.seam(rows,strap,TORSO,HIDE,closed=False,reverse=layer<0)
            for i in [0,-1]:p.tube([row[i] for row in rows],.0028,'bfac88',TORSO,HIDE,5)
    p.ellipse([(0,.981,-.008,.183,.143),(0,.987,-.008,.185,.146),
              (0,1.031,-.007,.177,.14),(0,1.035,-.007,.173,.136)],'2e241a',TORSO,HIDE,44)
    p.bead((0,1.011,.136),(.041,.032,.008),sand,TORSO,METAL,16,5)
    # Squared leather pouch with a folded flap and two brass studs.
    for y,h,z,w,d,c in [(.944,.132,-.179,.122,.043,'32261e'),(.973,.084,-.217,.124,.013,'463227')]:
        row=[(-w+d*.32,d),(-w,d*.63),(-w,-d*.63),(-w+d*.32,-d),
             (w-d*.32,-d),(w,-d*.63),(w,d*.63),(w-d*.32,d)]
        p.seam([[(a*k,y+yy*h,b*k+z)for a,b in row]for k,yy in [(.949,-.5),(1,-.443),(1,.443),(.96,.5)]],
               c,TORSO,HIDE,cap=True)
    for s in sides:
        button(p,s*.082,.946,-.234,sand,.006,TORSO,-1)
    p.tube([(-.113,.937,-.233),(0,.935,-.232),(.113,.937,-.233)],.0019,'7f5e43',TORSO,HIDE)


def sentry_prop(p):
    # A single non-interactive silhouette belonging to the costume.
    x=.099
    profile=[(.0,.318,.04,.058),(.011,.318,.041,.06),(.138,.304,.036,.056),
             (.292,.282,.028,.034),(.443,.278,.029,.043),(.581,.286,.023,.032),
             (.993,.277,.018,.024),(1.389,.268,.017,.024),(1.467,.268,.017,.024)]
    p.ellipse([(x,y,z,a,b) for y,z,a,b in profile],'61371f',staff,HIDE,24,sub=3)
    p.tube([(x,.436,.315),(x,.771,.309),(x,1.209,.296),(x,1.529,.29)],
        [.018,.017,.014,.013],'67625c',staff,METAL,11,5)
    for y,z,r in [(0,.318,.059),(.532,.301,.046),(1.04,.287,.036),(1.443,.279,.035)]:
        p.ellipse([(x,y,z,r*.721,r),(x,y+.023,z,r*.721,r)],metal,staff,METAL,18)
    p.tube([(x,1.431,.297),(x,1.483,.315),(x,1.502,.348),(x,1.595,.347),(x,1.865,.342)],
       [.012,.012,.012,.013,.0011],'a5a29b',staff,METAL,7,3)
    p.tube([(x+.014,.548,.316),(x+.019,.708,.37),(x+.018,.93,.369),(x+.009,1.131,.326),
            (x+.002,1.366,.306)],.01,'51351e',staff,HIDE,7,3)


def uniform(p):
    boots(p)
    trousers(p,'d4cbb6')
    coat(p)
    shako(p)
    sentry_prop(p)
