"""Women's walking clothes. The working bodices hang from a dropped
shoulder seam. Their apron strings tie above the gathers in the skirt."""
from sewing import *
from tailoring import shape,button
from millinery import bow,bonnet,cap,kerchief,rolled_edge


def skirt(p,colour,apron,smart,stout,fabric=WOOL):
    rnd=p.random
    phase=rnd.uniform(0,tau)
    n=72 if p.coarse else 148
    hem=.072 if smart else rnd.uniform(.11,.161)
    girth=.009 if smart else .0
    profile=[(hem,.361+girth,.347+girth,-.045),(.274,.353+girth,.326+girth,-.036),
          (.49,.317+girth,.289+girth,-.034),(.703,.274+girth,.243+girth,-.028),
          (.866,.248,.212,-.018),(.965,.205,.168,-.009),
          (1.033,.162,.13,.0),(1.073,.143,.111,.002)]
    def cut(t,h,over=0):
        w,d,z=shape(h,profile)
        fall=step(.994,hem,h)
        twist=.062*sin(3*t-2*h)+.047*cos(4*t+2*h)
        angle=t+twist+.04*sin(8*t+h+phase)*(1.-fall)
        panel=angle+.163*fall*sin(2*t-1.11)+.046*fall*cos(5*t+h)
        # Wider gores hang in deep folds near the shoes. Small cartridge
        # pleats at the waist open out at different heights over the hip.
        sweep=.0185*cos(8*panel-.8*h)+.012*sin(13*t-h*1.71+phase)
        sweep-=.015*(.5+.5*cos(8*panel+1.06))**4
        sweep+=.0081*cos(19*angle+.9*h+phase)
        pin=.0134*cos(21*angle+h*.93)+.0097*sin(29*t-h*3.23+phase)
        pin+=.0058*sin(37*t+h*4.64)*step(.70,1.05,h)
        gather=lerp(pin,sweep,.31+.69*step(.977,.558,h))
        gather+=.0112*sin(39*t+h*3.1+phase*.6)*step(.824,1.05,h)
        gather*=lerp(.03,1.,step(1.055,.946,h))
        w+=.021*stout
        d+=.021*stout
        r=gather+.0038*sin(11*h+4*t)+.0023*cos(h*18-4*t)+over
        dy=(.0116*sin(3*t+phase)+.008*cos(6*t+1.3)+.0053*cos(18*t+.44))*step(.53,hem,h)
        return ((w+r)*sin(t)+.011*fall*sin(phase),h+dy,z+(d+r)*cos(t))
    rows=[]
    uv=[]
    for j in range(39):
        h=lerp(hem,1.069,1-(1-j/38)**1.39)
        rows.append([cut(i*tau/n,h) for i in range(n)])
        # Constant warp direction through the pleats, even as the mesh narrows.
        for i in range(n):
            t=i*tau/n
            uv.append((.331*t+.007*sin(4*t+3*h),h+.013*sin(5*t-2*h)))
    kind=fabric+TROUSER
    p.seam(rows,colour,SKIRT,kind,uv=uv)
    hemcolour=tint(rgb(colour),.78)
    rolled_edge(p,rows[0],hemcolour,SKIRT,kind,.004)
    for h in ([.057,.069,.089] if smart else [.068,.077]):
        trim=[cut(i*tau/n,hem+h,.0035) for i in range(n)]
        rolled_edge(p,trim,hemcolour if smart else '886449',SKIRT,WOOL+TROUSER if smart else WOOL+ACCENT)
    # Keep the inner facing well inside the hem even when the distant
    # silhouette is simplified and only one of the knees is raised.
    if not p.coarse:
        p.seam([[(.857*x,y+.023,.857*z) for x,y,z in row] for row in rows[:5]],
                tint(rgb(colour),.78),SKIRT,COTTON+TROUSER,reverse=True)
    if apron:
        dye,cloth=apron
        pin=[]
        uv=[]
        for j in range(37):
            h=lerp(hem+.065,1.064,1-(1-j/36)**1.38)
            row=[]
            for i in range(59):
                t=(i-29)*1.246/29
                k=.915+.085*step(.74,1.071,h)+.084*step(.73,hem,h)
                x,y,z=cut(t*k,h,.003+(.031 if p.coarse else .016)*step(1.078,1.008,h)+.0026*sin(9*h+t*13.4))
                row.append((x,y+.01*cos(t*5+h)*step(.4,.1,h),z))
                uv.append((.341*t+.008*cos(4*t+4*h),.976*h+.016*cos(t*4-h)))
            pin.append(row)
        p.seam(pin,dye,SKIRT,cloth+VEST,closed=False,uv=uv)
        for k in [0,-1]:
            p.tube([r[k] for r in pin],.0029,tint(rgb(dye),.89),SKIRT,cloth+VEST,5)
        for i in [0,1]:
            p.tube(pin[i],.0032-i*.0014,tint(rgb(dye),.88),SKIRT,cloth+VEST,6)


def gathered(p,colour,kind,style):
    # The 1840 hvergarn dress at Nationalmuseet has a long fitted cuff.
    # A working sleeve folds back at the elbow instead.
    rolled=style=='working'
    cut=[(.855,.254,.047,.034,.04),(.898,.253,.034,.038,.043),
         (.978,.251,.012,.044,.05),(1.046,.249,-.009,.051,.056),
         (1.111,.241,-.025,.055,.063),(1.132,.238,-.028,.06,.066),
         (1.161,.235,-.023,.065,.067),(1.229,.226,-.012,.063,.071),
         (1.291,.215,-.006,.065,.073),(1.349,.205,-.002,.067,.077),
         (1.387,.195,-.003,.064,.076),(1.412,.183,-.002,.062,.072),
         (1.433,.174,-.005,.047,.065),(1.449,.163,-.005,.027,.039),
         (1.456,.156,-.006,.01,.015)]
    tight=tint(rgb(colour),.78)
    gathering=wrinkles([
        (-.038,.917,.051,.886,.005,.009,.006),
        (.057,.924,-.046,.957,.004,.011,-.008),
        (-.052,.954,.054,.989,.005,.014,-.008),
        (-.047,1.057,.059,1.091,.006,.013,.008),
        (.058,1.058,-.053,1.106,.006,.016,-.006),
        (-.056,1.135,.045,1.074,.008,.014,.013)])
    for s in sides:
        rows=[]
        uv=[]
        n=34 if p.coarse else 62
        for y,cx,z,a,b in curve(cut,4 if p.coarse else 6):
            if rolled and y<.999:continue
            large=exp(-((y-1.251)/(.126 if style=='bell' else .114))**2)
            cap=step(1.115,1.174,y)*step(1.445,1.373,y)
            puff=cap*large*dict(puff=.028,bell=.014,working=.011,fitted=.009)[style]
            a+=puff
            b+=.94*puff
            row=[]
            for j in range(n):
                t=tau*j/n
                k,l=sin(t),cos(t)
                pleat=0.
                for h,amplitude,tilt,arch,front in [(1.072,.009,.021,.014,-1),
                     (1.137,.014,.026,-.023,1),(1.167,.013,-.012,.019,1),(1.19,.011,-.051,.015,-1),
                     (1.237,.009,.026,-.022,1),(1.305,.006,-.047,.027,1),(1.394,.006,-.026,.018,-1)]:
                    f=(y-h-tilt*k-arch*l+.006*s)*42
                    if abs(f)<2.7:pleat+=amplitude*(1-2*f*f)*exp(-f*f)*step(-.78,.681,l*front)
                fold=cap*(.0054*cos(8*t-4*y+s)+.0047*sin(14*t+y*6.13+s))
                fold+=.0048*sin(15*t+3.6*y)*step(1.259,1.418,y)*step(1.454,1.421,y)
                fold+=.0026*sin(6*t+12*y-s)
                if y<1.149:
                    flutter=gathering(k*.059,y+.002*s+.003*cos(9.*y+3*t))
                    fold+=flutter*step(-.86,.513,l)
                    fold+=.0023*sin(7*t+14.2*y)*step(1.09,.889,y)
                r=fold+pleat
                dy=(-.018*k-.004*l)*step(1.285,1.417,y)*step(1.457,1.433,y)
                row.append(((cx+(a+r)*k)*s,y+dy,z+(b+r)*l))
                uv.append((.083*t,y+.014*l))
            rows.append(row)
        p.seam(rows,colour,SLEEVE,kind,cap=True,reverse=s<0,uv=uv)
        p.tube([row[round(n*.396)] for row in rows],.00135,tight,SLEEVE,kind,5)
        if rolled:
            p.ellipse([(s*.254,.853,.051,.028,.03),(s*.253,.894,.039,.032,.037),
                       (s*.25,.946,.023,.04,.039),(s*.25,1.039,-.004,.048,.045)],'cd9876',SLEEVE,FLESH,18)
            p.ellipse([(s*.25,.983,.009,.059,.062),(s*.25,.994,.006,.062,.066),
                       (s*.25,1.01,0,.063,.064),(s*.25,1.034,-.006,.071,.074),
                       (s*.25,1.045,-.007,.064,.072)],colour,SLEEVE,kind,36,sub=2)
        else:
            cuff='e2d7bc' if style!='puff' else 'ae875f'
            lining=PRINT if style=='puff' else COTTON
            # A folded linen band at the wrist. The standing edge and a
            # few small gathers below it pick up the light as she speaks.
            band=[]
            for h,w,d in [(.851,.034,.037),(.854,.039,.041),(.858,.04,.043),
                          (.873,.041,.045),(.883,.041,.046),(.885,.039,.044)]:
                row=[]
                for j in range(48):
                    t=tau*j/48
                    ridge=.0018*sin(7.*t+h*51)+.0012*cos(11*t+.4*s)
                    y=h+.0035*sin(t-.76*s)+.0016*cos(4*t)
                    z=.052-.32*(h-.851)
                    row.append((s*(.254+(w+ridge)*sin(t)),y,z+(d+ridge)*cos(t)))
                band.append(row)
            p.seam(band,cuff,SLEEVE,lining,reverse=s<0)
            for k in (1,-2):
                rolled_edge(p,band[k],tint(rgb(cuff),.884),SLEEVE,lining,.00131)
            if style=='fitted':
                lace=[]
                for v in [0,.28,.59,.78,1.]:
                    row=[]
                    for j in range(88):
                        t=tau*j/88
                        r=.036+v*(.0047+.0026*sin(17*t)+.0021*cos(22*t))
                        y=.855-v*(.012+.0024*sin(11*t))+.003*sin(t-.76*s)
                        row.append((s*(.254+r*sin(t)),y,.054+(r+.002)*cos(t)))
                    lace.append(row)
                p.seam(lace,'eee2cf',SLEEVE,COTTON,reverse=s>0)
                rolled_edge(p,lace[-1],'ece2cc',SLEEVE,COTTON,.00094)
            button(p,s*.269,.875,.091,'ba9157',.0053,SLEEVE)


profile=[(1.029,.142,.112,.006),(1.066,.136,.11,.004),(1.147,.137,.107,.002),
         (1.239,.155,.121,.011),(1.305,.174,.144,.016),(1.374,.177,.126,.008),
         (1.42,.183,.105,-.003),(1.449,.158,.09,-.007),(1.48,.118,.074,-.005),
         (1.504,.078,.073,.004)]


def figure(y,stout):
    a,d,z=shape(y,profile)
    ease=stout*step(1.437,1.29,y)*.025
    return a+ease,d+ease,z


def bodice(p,colour,style,stout,smart,fabric=None,sleeve=None):
    if fabric is None:fabric=WOOL if smart else COTTON
    kind=fabric+COAT
    gathered(p,sleeve or colour,COTTON if sleeve else kind,style)
    n=48 if p.coarse else 91
    rows=[]
    uv=[]
    for y,_,_,_ in curve(profile,6):
        w,d,z=figure(y,stout)
        row=[]
        for i in range(n):
            t=tau*i/n
            k,l=sin(t),cos(t)
            dart=step(.51,1.,l)*step(1.45,1.23,y)
            drape=.0029*sin(t*21+y*2.7)+.0018*sin(16*y+7*t)
            drape+=.0044*sin(29*t-.43*y)*step(1.25,1.051,y)
            seam=abs(k)-(.28+.56*step(1.021,1.394,y))
            drape-=.004*exp(-(seam/.034)**2)
            dy=-.027*dart*step(1.235,1.054,y)
            row.append(((w+drape)*k,y+dy,z+(d+drape)*l))
            uv.append((.17*t,y))
        rows.append(row)
    p.seam(rows,colour,TORSO,kind,cap=True,uv=uv)
    p.tube([row[0] for row in rows[3:]],.00278,tint(rgb(colour),.83),TORSO,kind,5)
    for row in rows[6:43:4]:
        x,y,z=row[0]
        button(p,x,y,z+.004,'634327',.006)
    sash=tint(rgb(colour),.78) if smart else 'bdad8e'
    n=64
    rows=[]
    for j in range(10):
        f=j/9
        row=[]
        for i in range(n):
            t=tau*i/n
            h=lerp(1.047,1.079,f)+.004*sin(3*t)+.0023*cos(6*t+f)
            r=.003*cos(8*f+2*t)+.002*cos(14*t-f)
            a=lerp(.165,.15,f)+.021*stout
            z=lerp(.141,.126,f)+.023*stout
            row.append(((a+r)*sin(t),h,(z+r)*cos(t)+.003))
        rows.append(row)
    p.seam(rows,sash,TORSO,SILK if smart else COTTON)
    for row in [rows[0],rows[-1]]:rolled_edge(p,row,tint(rgb(sash),.82),TORSO,COTTON,.00167)
    if not smart:
        knot=(-.028,1.055,-.146-.02*stout)
        bow(p,knot,sash,TORSO,COTTON,1.08)
        for s in sides:
            strip=[]
            for j in range(16):
                f=j/15
                y=1.054-(.188+s*.041)*f
                z=knot[2]-.019-.14*f**.755
                x=-.028+.017*sin(f*4)+s*.053*f
                strip.append([(x+k*.0043,y+.003*s*k*f,z+.0028*sin(1.68*k+f*3.91)) for k in range(-4,5)])
            p.seam(strip,sash,SKIRT,COTTON,closed=False)


def collar(p,lace):
    # The ruffle opens unevenly over the edge of the neckband.
    white='efe4c9'
    p.ellipse([(0,1.485,.002,.075,.078),(0,1.503,.003,.069,.069),
               (0,1.521,.004,.064,.066),(0,1.532,.007,.062,.063)],white,NECK,COTTON,36)
    if not lace:return
    rows=[]
    n=116
    for j in range(8):
        v=j/7
        row=[]
        for i in range(n):
            t=tau*i/n
            r=.064+.013*v+(.0036*sin(t*24)+.0033*cos(t*34+v))*v
            y=1.51+.022*v+.004*sin(13*t+v)
            row.append((r*sin(t),y,.006+r*cos(t)))
        rows.append(row)
    p.seam(rows,white,NECK,COTTON)
    rolled_edge(p,rows[-1],'fff3dd',NECK,COTTON,.0012)


def shoulder_cover(p):
    # Stretch over the actual shoulder seam. Project onto the sewn
    # bodice so the same scarf can be worn over different sleeves.
    pieces=[face for face in p.faces if int(p.roles[face[0]][0]*32) in (TORSO,SLEEVE)]
    tree=BVHTree.FromPolygons([(x,y,-z)for x,z,y in p.pos],pieces)
    origin=Vector((0,1.296,.002))
    def fit(x,y,z):
        point=Vector((x,y,z))
        ray=(point-origin).normalized()
        hit=tree.ray_cast(origin+ray*.5,-ray,.483)[0]
        if hit and (hit-origin).length+.014>(point-origin).length:
            point=hit+ray*.014
        pt,n,_,d=tree.find_nearest(point,.009)
        if pt and n.dot(ray)>.1:
            point=pt+n*.009
        return point
    return fit


def facing(p,c,stout):
    # The long sides of a folded linen square cross over the bodice.
    # Trace the entire length continuously from the point at the back to
    # the tucked ends, so even the shoulder seam has an unbroken selvedge.
    kind=COTTON+ACCENT
    fit=shoulder_cover(p)
    for s in sides:
        rows=[]
        n=27
        def back(t,u):
            a,b=sin(t),cos(t)
            width=.074+.155*u
            y=1.511-.052*u-.237*u*max(0.,b)**3.2-.038*u*abs(a)
            ripple=.005*sin(14*t+4.189*u)+.003*cos(24*t-u)
            z=.006-(.088+.087*u+ripple)*b
            return fit(s*a*width,y,z)
        for j in range(32):
            rows.append([back(1.799*j/32,i/n) for i in range(n+1)])
        for j in range(45):
            f=j/44
            row=[]
            h=lerp(1.477,1.046,f)
            centre=.133-.228*f**1.18
            width=.071-.044*f+.01*sin(f*pi)
            for i in range(n+1):
                u=i/n*2-1
                x=(centre+width*u)*s
                y=h-.033*u*sin(pi*f)
                a,b,z=figure(y,stout)
                depth=z+b*sqrt(max(.28,1-(x/a)**2))
                r=.0043*sin(11*u+2*f+s)+.0028*cos(16*u-f*3)
                r+=.0053*sin(5*u+.61*f)
                r+=.024*step(.23,.48,f)*step(.93,.71,f) if s<0 else 0
                point=fit(x,y,depth+.019+r)
                if f<.21:
                    cover=back(1.799+f*2.35,i/n)
                    point=fit(*cover.lerp(point,step(0,.21,f)))
                if f>.83:
                    point=point.lerp(Vector((s*(-.088+.023*u),1.042,.056)),step(.842,1.,f))
                row.append(point)
            rows.append(row)
        p.seam(rows,c,MANTLE,kind,closed=False,reverse=s>0)
        for i in [0,-1,-3]:
            p.tube([r[i] for r in rows],.0016 if i!=-3 else .0012,
                   tint(rgb(c),.861 if i!=-3 else .73),MANTLE,kind,5)


def mantle(p,c,stout,long):
    # A bias-cut shawl forms one broad point below the shoulder blades.
    # The front edges are held by a small clasp.
    fit=shoulder_cover(p)
    kind=WOOL+ACCENT if long else COTTON+ACCENT
    n=94 if p.coarse else 126
    rows=[]
    for j in range(30):
        f=j/29
        row=[]
        for i in range(n):
            t=tau*i/n
            k,l=sin(t),cos(t)
            back=max(-l,0.)**3
            front=max(l,0.)**2
            y=1.523-f*(.111+(.158 if long else .06)*abs(k)**3)
            y-=f**1.47*((.248 if long else .174)*back+(.185 if long else .128)*front)
            y+=.005*sin(4*t+4.12*f)+.008*cos(6*t+f)*f
            q=step(1.504,1.273,y)
            w=.074+.211*step(1.526,1.315,y)**.7
            d=.084+(.087+.022*stout)*q+.014*front*q
            r=(.0058*cos(14*t+f*1.82)+.0049*sin(8*t-2.69*f)+.0031*sin(21*t+.3*f))*f**.8
            x=(w+r)*math.copysign(abs(k)**.892,k)
            z=(d+r)*math.copysign(abs(l)**.824,l)+.004
            row.append(fit(x,y,z))
        rows.append(row)
    # The wool bridges fine gathers on the sleeve below it.
    for _ in range(5):
        relaxed=[rows[0]]
        for j in range(1,len(rows)-1):
            row=[]
            for i,pt in enumerate(rows[j]):
                average=(rows[j+1][i]+rows[j-1][i]+rows[j][i-1]+rows[j][(i+1)%n])*.25
                row.append(pt.lerp(average,.71))
            relaxed.append(row)
        rows=relaxed+[rows[-1]]
    p.seam(rows,c,MANTLE,kind,reverse=True)
    for j in [-1,-3,-4]:
        colour='ac7950' if long else 'e6d3ac'
        rolled_edge(p,rows[j],colour,MANTLE,COTTON,.0024 if j==-1 else .0016)
    if not p.coarse:
        for i,a in enumerate(rows[-1]):
            b=rows[-1][(i+1)%n]
            if long:
                for f in [0,.44]:
                    top=a.lerp(b,f)
                    tip=top+Vector((.008*sin(i+f),-.034-.014*cos(i+f),.006*cos(i*3)))
                    p.tube([top,top.lerp(tip,.5),tip],[.0024,.0016,.0003],
                           'ae7b51',MANTLE,WOOL,4,cap=False)
            else:
                p.tube([a,a.lerp(b,.55)+Vector((0,-.007,0)),b],.0014,'f9eed9',MANTLE,COTTON,4,cap=False)
    h=1.402
    z=rows[min(range(30),key=lambda j:abs(rows[j][0].y-h))][0].z+.009
    button(p,0,h,z,'aa8350',.017)
    p.bead((.0,h,z+.006),(.009,.011,.003),'392e27',TORSO,METAL)


def cape(p,c):
    # After the long mantle in Marstrand's Scene ved et konsumtionshus.
    # A short capelet covers the shoulders. The heavier, lined part beneath
    # falls clear of the arms and opens over the folds of the skirt.
    fit=shoulder_cover(p)
    n=72 if p.coarse else 126
    kind=WOOL+ACCENT
    profile=[
        (.155,.467,.417,-.062,1.346),
        (.422,.437,.382,-.053,1.391),
        (.701,.393,.321,-.046,1.487),
        (.974,.35,.274,-.042,1.78),
        (1.139,.342,.221,-.026,1.961),
        (1.283,.301,.157,-.021,1.843),
        (1.382,.265,.136,-.016,1.437),
        (1.445,.212,.109,-.008,.835),
        (1.481,.166,.093,-.002,.013),
        (1.525,.077,.081,.0,.001)]
    profile=curve(profile,4)
    for upper in [False,True]:
        rows=[]
        for j in range(24 if upper else 53):
            f=j/(23 if upper else 52)
            row=[]
            for i in range(n+1):
                alpha=i/n
                k=1-abs(2*alpha-1)
                length=(.243+.058*sin(k*pi)) if upper else 1.18+.178*k
                y=1.521-length*f**1.39
                a,b,z,start=shape(y,profile)
                t=lerp(start,tau-start,alpha)
                if upper:
                    a+=.014
                    b+=.027
                    t=lerp(f*.276,tau-f*.276,alpha)
                wind=step(1.34,.436,y)
                t+=.038*sin(9*t+y*1.72)*wind
                x,l=sin(t),cos(t)
                r=.006*cos(11*t+3.1*y)+.0055*sin(19*t-y*1.09)
                r+=.0043*cos(32*t+y*7.1)*step(1.33,1.511,y)
                r+=wind*(.018*sin(8*t-2.27*y)+.016*cos(19*t-y*1.4)+.0077*sin(14*t+y))
                q=math.copysign(abs(x)**.856,x)
                v=math.copysign(abs(l)**.81,l)
                x=(a+r)*q+.023*wind*sin(3*t-.75*y)
                z+=(b+r)*v-.022*wind*sin(3*t-.17*y)
                y+=f*f*(.0075*sin(6*t+y*3.1)+.0045*cos(17*t+f))
                if y>1.187:
                    point=fit(x,y,z)
                    if upper:
                        point+=Vector((q,.26,v))*.0089
                else:point=Vector((x,y,z))
                row.append(point)
            rows.append(row)
        part=MANTLE if upper else CLOAK
        p.seam(rows,c,part,kind,closed=False,reverse=True)
        for j in [0,-1]:
            edge=[row[j] for row in rows]
            p.tube(edge,.0068,'436267',part,SILK,7)
            p.tube([row[2 if not j else -3] for row in rows[:-2]],.002,'c3a472',part,SILK,5)
        for j in [-1,-2,-3]:
            p.tube(rows[j],.0042 if j==-1 else .0021,'443125' if j!=-2 else 'b28b60',part,COTTON,6)
    button(p,.0,1.482,.127,'b2794d',.015)


def shawl(p,c,smart,stout,cut='cross'):
    collar(p,smart or cut=='stock')
    if cut=='stock':
        p.ellipse([(0,1.482,.005,.081,.082),(0,1.494,.005,.078,.079),
                   (0,1.51,.005,.076,.073)],c,NECK,SILK+ACCENT,42)
        bow(p,(.002,1.481,.097),c,NECK,SILK+ACCENT,.9)
    elif cut=='cape':cape(p,c)
    elif cut=='cross':facing(p,c,stout)
    else:mantle(p,c,stout,cut=='long')


# Bodice, skirt, apron, fichu, sleeves, headwear, girth.
women=[
    ('603b4e','603b4e',None,'493842','puff','b39873',.02),
    ('485d75','594943',('c7b9a2',TICKING),'d6c9aa','puff','ebdcc1',.04),
    ('8e432c','32473e',('bb7052',CHECK),'936637','working','35505d',.36),
    ('38465e','343f52',('c6bda8',PRINT),'783b33','working','834232',.52),
    ('294944','263f3f',None,'814525','fitted','b4955e',.08),
    ('61332d','363232',('7a867d',COTTON),'575049','bell','d9c8ac',.49),
]


def dress(p,i):
    top,base,apron,wrap,style,cover,stout=women[i-6]
    smart=apron is None
    fabric={6:PLAID,10:SILK}.get(i,WOOL)
    skirt(p,base,apron,smart,stout,fabric)
    bodice(p,top,style,stout,smart,fabric if smart else COTTON)
    cut=['stock','cross','stock','long','cape','short'][i-6]
    shawl(p,wrap,smart,stout,cut)
    if smart:bonnet(p,i,cover)
    elif i in (7,11):cap(p,cover,i==7)
    else:kerchief(p,cover,PRINT if i==8 else COTTON,1 if i==8 else -1)
