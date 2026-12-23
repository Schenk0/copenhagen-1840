"""Brims, ribbons, crowns and felt caps."""
from sewing import *


def hat(p,style):
    tall=style in ['stove','beaver','silk']
    colour={'stove':'231e1b','silk':'312821','beaver':'4a3324','flat':'654631','school':'383b3c','knit':'7a3025','tar':'2c2922'}[style]
    face=WOOL+COVER
    band='342726' if style=='beaver' else '211c19'
    if tall or style=='tar':
        brim=.14 if tall else .169
        height={'silk':.174,'stove':.166,'beaver':.148,'tar':.084}[style]
        tilt={'silk':.03,'stove':.026,'beaver':.018,'tar':.0061}[style]
        rakish=style=='silk'
        n=64
        def at(t,w,h,wing=0.):
            a=sin(t)
            b=cos(t)
            travel=.012*step(0,height,h)
            y=1.682+h-.014*b-.007*a
            y+=wing*(tilt*(a*a)**1.37-.0031*b+.0021*cos(3*t-.41))
            if rakish:
                y+=wing*(.0043*sin(3*t-2.1)+.0016*cos(5*t+.6))
                w+=wing*.0025*sin(5*t-.62)
            return (w*a+travel*.74,y,.008+(w+.022)*b+travel)
        # Bind the curled brim and press the crown to an oval. Both sit
        # on the same tilted plane to keep the ribbon against the turn-up.
        bands=[]
        for w,h in [(.081,-.003),(.105,-.003),(brim-.018,-.003),(brim-.007,-.0028),
                    (brim-.0015,-.0017),(brim,.0),(brim-.001,.002),(brim-.006,.0025),
                    (brim-.018,.0025),(.104,.002),(.083,.002)]:
            k=step(.091,brim,w)
            bands.append([at(tau*i/n,w,h,1-sqrt(1-k)) for i in range(n)])
        p.seam(bands,colour,HEAD,face)
        p.tube(bands[5]+[bands[5][0]],.00194,tint(rgb(colour),1.43),HEAD,HIDE,6,cap=False)
        layers=[]
        shades=[]
        for k,r in [(0,.093),(.04,.095),(.21,.095),(.467,.094),(.719,.095),
                    (.854,.098),(.934,.101),(.969,.102),(.988,.1016),(1,.099),(.999,.094),(.991,.065),(.991,.026)]:
            row=[]
            for i in range(n):
                t=tau*i/n
                wave=(.0021*sin(3*t+k*2)+.0011*cos(7*t-k*4))*sin(k*pi)
                if rakish:
                    wave-=.0038*exp(-((t-4.1)/.42)**2-((k-.39)/.213)**2)
                    wave-=.0031*exp(-((t-2.61)/.39)**2-((k-.754)/.173)**2)
                    wave+=.0012*sin(t*6+3*k)*sin(pi*k)
                row.append(at(t,r+wave,height*k))
                age=step(.931,1,k)*(.344+.107*sin(6*t))+.048*cos(4*t+6*k)+.042*sin(9*t+2*k)
                shades.append(1+age)
            layers.append(row)
        p.seam(layers,colour,HEAD,face,cap=True,shades=shades)
        # Narrow silk binding, edge piping and two shallow loops, flattened
        # against the left rear quarter of the crown.
        end=.027 if rakish else .032
        ribbons=[]
        stock='392c29' if rakish else band
        def tie(t,q,d=0.):
            h=.002+q*(end+.0017*cos(2*t+.45))+.0007*cos(5*t)
            r=.0984+d+.001*sin(t*3+q*5.)+.00064*cos(t*4-q)
            return at(t,r,h)
        for q in [0,.084,.23,.544,.778,.932,1.]:
            ribbons.append([tie(tau*i/n,q) for i in range(n)])
        p.seam(ribbons,stock,HEAD,SILK)
        hem=tint(rgb(stock),1.31)
        for j in [1,-1]:
            row=ribbons[j]
            p.tube(row+row[:1],.00116,hem,HEAD,SILK,5,cap=False)
        if tall and not p.coarse:
            for s in sides:
                loops=[]
                for j in range(10):
                    u=j/9
                    row=[]
                    for i in range(14):
                        t=tau*i/14
                        angle=2.38+s*(.021+.314*u)+.014*sin(t)
                        v=.51+(.316+.118*u)*sin(t)+.073*s*u
                        d=.0034+.0042*cos(t)*sin(u*pi)+.00136*cos(t*4+u*2)
                        row.append(tie(angle,v,d))
                    loops.append(row)
                p.seam(loops,stock,HEAD,SILK,reverse=s<0)
                p.tube(loops[-1]+loops[-1][:1],.00081,hem,HEAD,SILK,5,cap=False)
            knot=[]
            for j in range(8):
                t=j/7
                knot.append([tie(2.368+.078*sin(tau*i/16)+.028*t,.117+.795*t,
                    .004+.0053*cos(tau*i/16)+.0023*sin(t*pi)) for i in range(16)])
            p.seam(knot,stock,HEAD,SILK,cap=True)
    else:
        flat=style in ['flat','school']
        if flat:
            brim=[]
            for i in range(5):
                row=[]
                for j in range(27):
                    t=(j/26-.5)*2.12
                    r=.084+i*.022*cos(t*1.42)
                    row.append((sin(t)*r,1.663-.007*sin(t)**2-.0034*i,.008+cos(t)*(r+.006)))
                brim.append(row)
            p.seam(brim,'473724',HEAD,HIDE,closed=False,reverse=True)
            p.tube(brim[-1],.0023,'191915',HEAD,HIDE,5,cap=False)
        crowns=[(1.656,.096,.018),(1.678,.107,.016),(1.691,.117,.027),
               (1.711,.128,.037),(1.738,.119,.039),(1.762,.088,.034),(1.78,.031,.021),(1.783,.003,.022)]
        if style=='school':
            crowns=[(1.659,.093,.003),(1.682,.098,.006),(1.7,.117,.012),(1.718,.122,.016),
                    (1.744,.117,.019),(1.762,.101,.017),(1.771,.061,.014),(1.774,.003,.012)]
        if not flat:
            crowns=[(1.65,.095,.013),(1.69,.097,.012),(1.734,.098,.005),
                   (1.774,.081,-.019),(1.81,.057,-.041),(1.83,.012,-.056)]
        layers=[]
        for j,(y,w,z) in enumerate(curve(crowns,2)):
            row=[]
            for i in range(40):
                t=i*tau/40
                r=w+.0019*cos(7*t+j*.32)+.0023*sin(13*t-j*.42)
                row.append((sin(t)*r,y+.008*sin(t+.6)*w/.1,z+cos(t)*r*1.145))
            layers.append(row)
        p.seam(layers,colour,HEAD,face,cap=True)
        p.ellipse([(0,1.65,.011,.097,.119),(0,1.662,.012,.104,.124),(0,1.668,.013,.105,.125),(0,1.672,.013,.101,.121)],
                   band if flat else '65271d',HEAD,HIDE if flat else face,36)
        if flat:
            for j in range(0,40,5):
                p.tube([r[j] for r in layers[5:]],.00151,tint(rgb(colour),.81),HEAD,face,5)
            p.bead((0,1.775 if style=='school' else 1.784,.019),(.009,.006,.009),colour,HEAD,face)
        else:
            p.bead((0,1.835,-.062),.019,'692826',HEAD,face)
