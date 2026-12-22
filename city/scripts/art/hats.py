"""Brims, ribbons, crowns and felt caps."""
from sewing import *


def hat(p,style):
    tall=style in ['stove','beaver']
    colour={'stove':'241f20','beaver':'34291f','flat':'654631','knit':'7a3025','tar':'2c2922'}[style]
    face=WOOL+COVER
    band='342726' if style=='beaver' else '171616'
    if tall or style=='tar':
        brim=.145 if tall else .169
        height=.165 if style=='stove' else .143 if tall else .083
        tilt=.027 if tall else .0061
        bands=[]
        n=64
        for w,h in [(.084,-.006),(.105,-.006),(brim-.013,-.006),(brim-.002,-.004),
                    (brim,-.001),(brim-.001,.0),(brim-.014,.001),(.104,.002),(.084,.001)]:
            row=[]
            for i in range(n):
                t=tau*i/n
                wing=step(.092,brim,w)
                y=1.686+h+tilt*sin(t)**2*wing-.013*cos(t)*w/.146-.004*sin(t)*w/.15
                row.append((w*sin(t),y,.015+(w+.019)*cos(t)))
            bands.append(row)
        p.seam(bands,colour,HEAD,face)
        p.tube(bands[4]+[bands[4][0]],.00197,band,HEAD,HIDE,6,cap=False)
        layers=[]
        for k,r in [(0,.098),(.14,.099),(.47,.096),(.78,.099),(.952,.103),(.985,.103),(1,.099),(1,.093),(.995,.034)]:
            row=[]
            for i in range(52):
                t=tau*i/52
                wave=.001*sin(4*t+k*5)*sin(k*pi)
                y=1.677+height*k-.012*cos(t)-.004*sin(t)
                row.append(((r+wave)*sin(t),y,.013+(r+.021+wave)*cos(t)+.008*k))
            layers.append(row)
        p.seam(layers,colour,HEAD,face,cap=True)
        for t in (0,1):
            ribbons=[]
            for h in [.0,.001,.031,.033]:
                ribbons.append([((.102-.001*t)*sin(a),1.686+h-.012*cos(a)-.004*sin(a),
                                    .014+(.122-.001*t)*cos(a)) for a in [j*tau/56 for j in range(56)]])
            if not t:p.seam(ribbons,band,HEAD,HIDE)
            else:
                for i in [1,3]:p.tube(ribbons[i]+[ribbons[i][0]],.0015,'433029',HEAD,WOOL,5,cap=False)
        for s in sides:
            p.bead((.1,1.698,.022+.016*s),(.005,.013,.024),band,HEAD,WOOL,10)
        p.bead((.104,1.698,.022),(.005,.012,.008),'3e2e20',HEAD,WOOL,9)
    else:
        flat=style=='flat'
        if flat:
            brim=[]
            for i in range(5):
                row=[]
                for j in range(27):
                    t=(j/26-.5)*2.12
                    r=.109+i*.017*cos(t*1.42)
                    row.append((sin(t)*r,1.675-.015*sin(t)**2-.005*i,.008+cos(t)*(r+.006)))
                brim.append(row)
            p.seam(brim,'473724',HEAD,HIDE,closed=False,reverse=True)
            p.tube(brim[-1],.0023,'191915',HEAD,HIDE,5,cap=False)
        crowns=[(1.656,.096,.018),(1.678,.107,.016),(1.691,.117,.027),
               (1.711,.128,.037),(1.738,.119,.039),(1.762,.088,.034),(1.78,.031,.021),(1.783,.003,.022)]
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
        p.ellipse([(0,1.661,.012,.099,.117),(0,1.674,.014,.108,.125),(0,1.691,.016,.106,.127)],
                   band if flat else '65271d',HEAD,HIDE if flat else face,36)
        if flat:
            for j in range(0,40,5):
                p.tube([r[j] for r in layers[5:]],.00151,tint(rgb(colour),.81),HEAD,face,5)
            p.bead((0,1.784,.021),(.009,.006,.009),colour,HEAD,face)
        else:
            p.bead((0,1.835,-.062),.019,'692826',HEAD,face)
