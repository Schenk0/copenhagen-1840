"""Work clothes for outdoor traders on Højbro Plads and Gammel Strand.
A skirt at rest has the shape of the seated figure and the stool underneath."""
from sewing import *
from dress import bodice,shawl,skirt
from millinery import cap,kerchief,rolled_edge
from tailoring import shape

# Rest hips are at .937. The sitters' hips are at .521 on a .405 seat.
offset=.416
fixed=14


def lap(p,c,apron,kind,full):
    # Width, front / side / back elevations and offsets. Extra length is
    # gathered at the back over the stool and in the two folds beside the knees.
    pattern=[
        (0,    .386,.066,.029,.267,.661,.146,-.223),
        (.135, .376,.179,.137,.317,.624,.153,-.211),
        (.272, .352,.291,.23,.369,.588,.148,-.206),
        (.388, .331,.411,.338,.416,.563,.132,-.203),
        (.468, .32,.507,.398,.439,.548,.119,-.2),
        (.529, .315,.556,.432,.482,.519,.111,-.194),
        (.589, .308,.589,.479,.513,.472,.093,-.183),
        (.656, .29,.61,.504,.54,.408,.081,-.185),
        (.777, .256,.61,.543,.562,.31,.06,-.164),
        (.86,  .217,.596,.565,.579,.225,.033,-.156),
        (.925, .179,.607,.596,.602,.16,.017,-.142),
        (.965, .164,.629,.627,.629,.138,.005,-.139),
        (1,    .148,.643,.647,.65,.116,.002,-.109)]
    phase=p.random.uniform(0,tau)
    def drape(t,v,layer=0):
        w,f,h,b,front,middle,back=shape(v,pattern)
        a=sin(t)
        k=cos(t)
        end=step(.987,.871,v)
        over=step(.35,.587,v)*step(.972,.85,v)
        r=(.0132*cos(16*t-.84*v+phase)+.0087*sin(22*t+v*1.67)+
           .0083*cos(32*t+v*4.344+phase)*step(.47,1,v))
        hemv=(.011*cos(5.1*t+phase)+.0065*cos(17*t-1.42))*step(.324,.0,v)
        ripple=(.0083*sin(24*v+3.*t)+.005*cos(v*45+4*t+.64))*over
        gather=(r+.0026*sin(14*t+17*v)+ripple)*end
        w+=.022*full
        space=.008*full
        x=(w+gather+layer)*math.copysign(abs(a)**.906,a)
        if k>=0:
            s=k**.599
            y=h+(f-h)*s
            z=middle+(front+space-middle)*s
            y-=.017*exp(-(x/.069)**2)*over
            y+=.011*exp(-((abs(x)-.105)/.07)**2)*over
            z+=gather*(1-over*.76)*k
            y+=hemv+(gather*.47+ripple)*k*over
        else:
            s=(-k)**1.89
            y=h+(b-h)*s+hemv
            z=middle+(back-space-middle)*(-k)**.887+gather*k
        y+=layer*over
        z+=layer*k*(1.-.77*over)
        return x,y+offset,z
    n=116
    rows=[[drape(tau*i/n,j/46) for i in range(n)] for j in range(47)]
    p.seam(rows,c,fixed,WOOL+TROUSER)
    for h in (0,.055,.064):
        row=[drape(tau*i/n,h,.002) for i in range(n)]
        rolled_edge(p,row,tint(rgb(c),.83),fixed,WOOL+TROUSER,.004 if not h else .002)
    cloth=[]
    for j in range(45):
        v=.058+.917*j/44
        row=[]
        for i in range(47):
            t=(i-23)*tau/n
            extra=(.019 if p.coarse else .0104)+.0036*sin(t*16-v*7.04)
            x,y,z=drape(t*.963,v,extra)
            row.append((x,y+.012*sin(t*6)*step(.223,.042,v),z))
        cloth.append(row)
    p.seam(cloth,apron,fixed,kind+VEST,closed=False)
    for row in [cloth[0],cloth[2]]+[[row[j]for row in cloth]for j in (0,-1)]:
        p.tube(row,.0023,tint(rgb(apron),.86),fixed,kind+VEST,5)


# Aprons range from unbleached linen and dark wool through narrow
# indigo ticking. The brighter neck cloths sit above the counters.
outfits=[
    ('35435a','3a4046','c8c0ab',TICKING,'744736','working','d7cdb5',COTTON,.51,'short'),
    ('543a3a','302729','915049',PRINT,'d8c8a9','bell','5c3533',PRINT,.14,'cross'),
    ('67402f','423e36','486763',CHECK,'504644','puff','843e35',COTTON,.48,'cross'),
    ('33485f','51483a','d9cdb4',COTTON,'9e523a','working','97412b',CHECK,.37,'stock'),
    ('41534f','333b4e','80524b',PRINT,'5a4136','working','ece1c7',COTTON,.764,'long'),
]


def trader(p,i):
    top,base,apron,weave,wrap,style,c,cloth,full,cut=outfits[i-14]
    if i<17:lap(p,base,apron,weave,full)
    else:skirt(p,base,(apron,weave),False,full)
    bodice(p,top,style,full,False,sleeve='dbcdb4' if i in (15,17) else None)
    shawl(p,wrap,False,full,cut)
    if i in (14,18):cap(p,c,i==14)
    else:kerchief(p,c,cloth,1 if i==15 else -1)
