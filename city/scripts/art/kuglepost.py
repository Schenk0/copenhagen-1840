"""Reconstruction of a four-wheel kuglepost for the King's post yard.
Proportions from P. Klæstrup's view and the later museum reconstruction.
The cypher is drawn on the curvature of the woven, painted body.
"""
from wheels import *

body='d99e37'
umber='532915'
metal='665238'
cx,cy=-.255,1.423
a,b,c=.884,.679,.651


def hull(t,u,k=1.):
    return (cx+a*cos(t)*cos(u)*k,cy+b*sin(u)*k,c*sin(t)*cos(u)*k)


def monogram(p,s):
    # Local XY in metres, origin at the painted centre on either flank.
    def centre(u,v):
        x=u*s
        y=v-.037
        return(cx+x,cy+y,s*(.001+c*sqrt(max(.01,1-(x/a)**2-(y/b)**2))))
    def ink(points,width=.005,colour=umber):
        p.tube([centre(u,v) for u,v in curve(points,3)],width,colour,0,ENAMEL,6)
    ink([(.093,.116),(.088,.154),(.056,.169),(.013,.161),(-.039,.109),(-.067,.02),
       (-.064,-.074),(-.033,-.131),(.014,-.161),(.073,-.16),(.124,-.123),(.131,-.07),(.101,-.06)])
    ink([(.107,.073),(.069,.145),(.021,.164),(-.031,.154),(-.079,.121),(-.101,.073),
         (-.088,.031),(-.052,.021),(-.023,.043),(-.029,.064),(-.044,.056)],.0026)
    ink([(-.051,-.052),(-.056,.002),(-.047,.063),(-.023,.127)],.0067)
    ink([(.053,.133),(.041,.107),(.013,-.012),(-.018,-.097),(-.073,-.133),
         (-.115,-.131),(-.14,-.098),(-.124,-.063),(-.103,-.063)],.0054)
    ink([(.027,.142),(.067,.153),(.099,.132),(.114,.1),(.1,.065),(.058,.041),(.019,.032)],.0046)
    ink([(.018,.035),(.059,.022),(.071,-.016),(.081,-.078),(.117,-.122),
         (.153,-.116),(.177,-.078),(.165,-.056),(.149,-.063)],.0043)
    ink([(.012,-.082),(.025,-.111),(.037,-.082)],.002)
    for x in [.043,.052,.061]:ink([(x,-.082),(x,-.11)],.0022)
    ink([(.009,-.081),(.063,-.081)],.0009)
    ink([(.021,-.11),(.063,-.11)],.0009)
    # The crown is rendered as punched points and slender arches.
    for y in [.174,.185,.193]:
        ink([(-.098,.004+y),(-.03,.01+y),(.042,.008+y),(.098,.004+y)],.0038)
    for sig in sides:
        ink([(sig*.079,.179),(sig*.103,.216),(sig*.114,.254),(sig*.083,.266),
             (sig*.036,.246),(.0,.27)],.0055)
        ink([(sig*.056,.204),(sig*.038,.255),(sig*.012,.26),(.0,.268)],.0036)
        for k in range(3):
            x=sig*(.043*k+.016)
            ink([(x-.009,.207),(x,.219),(x+.009,.205)],.0026)
    for x in range(-4,5):p.bead(centre(x*.021,.184),.0042,'815725',0,BRASS,8,4)
    p.bead(centre(0,.271),.013,umber,0,ENAMEL,10,7)
    ink([(0,.278),(0,.308)],.0038)
    ink([(-.011,.299),(.011,.299)],.0028)


def breast(p):
    rows=[]
    for j in range(49):
        u=(j/48-.5)*(pi-.00042)
        row=[]
        for i in range(80):
            t=tau*i/80
            k=1.+(.0011*cos(28*t)+.0023*cos(18*t+.42*sin(8*u)))*cos(u)
            row.append(hull(t,u,k))
        rows.append(row)
    p.seam(rows,body,0,ENAMEL,cap=True,reverse=True)
    for i in range(16):
        t=tau*(i+.48)/16
        p.tube([hull(t,(j/37-.5)*pi,1.0006) for j in range(38)],.00117,
            'bd892c',0,ENAMEL,5,cap=False)
    for s in sides:
        monogram(p,s)
    # Rear horn and inspection hatch.
    def at(y,z,out=.002):
        return cx-a*sqrt(max(.01,1.-(y/b)**2-(z/c)**2))-out,cy+y,z
    p.tube([at(.046-.149*sin(i*tau/41),.118*cos(i*tau/41),.012) for i in range(42)],
           .012,umber,0,ENAMEL,9,cap=False)
    p.tube([at(.096,.109),at(.038,.17),at(.032,.198),at(.102,.244)],
           [.012,.017,.024,.052],umber,0,ENAMEL,11,4)
    p.tube([at(.111,-.114),at(.038,-.18),at(.016,-.244),at(-.011,-.287)],
           [.01,.009,.011,.018],umber,0,ENAMEL,8,3)
    for s in sides:
        seam=[at(-.243,s*.273),at(.11,s*.273),at(.203,s*.265),at(.266,s*.163),at(.279,0)]
        p.tube(curve(seam,10),.0043,'ac752f',0,PLAIN,8)
        x,y,z=at(-.033,s*.277)
        plank(p,(x,y,z),(.012,.082,.041),metal,BRASS,.002,yaw=.44*s)
    p.tube([at(-.242,.273*j/18) for j in range(-18,19)],.0048,'ac7729',0,PLAIN,7)


def chassis(p):
    for i,(x,r,count) in enumerate([(-1.106,.738,14),(1.054,.499,12)]):
        axles(p,x,r,.794,post)
        for s in sides:
            wheel(p,x,r,s*.794,s,post,count,1.047-.164*i)
            # Fine red lining on the rim.
            for l in [.021,.052]:
                p.tube([(x+(r-l)*sin(tau*j/96),r+(r-l)*cos(tau*j/96),s*(.794+.029-.004*i)) for j in range(97)],
                     .00216,lining,0,ENAMEL,4,cap=False)
    spoke(p,(-1.18,.674,.0),(.86,.61,0),[.048,.053],post,BOARD,14)
    lathe(p,[(.551,.15),(.563,.219),(.591,.251),(.604,.248),(.636,.211),(.647,.172)],post,BOARD,32,x=1.054)
    lathe(p,[(.582,.25),(.589,.258),(.611,.262),(.619,.211)],metal,IRON,30,x=1.054)
    for s in sides:
        bind(p,[(-1.202,.772,s*.517),(-.96,.773,s*.461),(-.58,.673,s*.389),(.002,.594,s*.371),
                (.51,.586,s*.367),(.978,.674,s*.41),(1.16,.676,s*.456)],.078,.077,post,BOARD,0,5)
        bind(p,[(.653,.648,s*.359),(.758,.688,s*.376),(.949,.712,s*.439),
                (1.107,.712,s*.418),(1.23,.739,s*.391)],.128,.074,post,BOARD)
        for x,y,z in [(-1.12,.808,.478),(-.996,.798,.454),(.962,.696,.435),(1.111,.697,.432)]:
            plank(p,(x,y,z*s),(.051,.157,.129),metal,IRON,.004)
            rivet(p,x,y+.019,(z+.062)*s,s,.015)
        # Multiple leaves, graduated lengths, with a binding loop.
        for end in sides:
            x0=-1.05 if end<0 else 1.014
            y0=.835 if end<0 else .731
            z0=.412*s
            def bowed(j,k=0):
                t=pi*(1.495+j*1.1)
                return (x0+end*(.16+(.424+k)*cos(t)),y0+.413+(.413+k)*sin(t),z0)
            for k in range(4):
                line=[(x0-end*.116,y0-.011*k,z0)]+[bowed(j/34,.0112*k) for j in range(35-5*k)]
                bind(p,line,.061,.012,['655040','422e22','8d5d31','594235'][k],IRON)
            for j in [0,.493,.81]:
                a=bowed(j,-.01);b=bowed(j,.048)
                bind(p,[a,b],.074,.042,'8b673a',BRASS)
            ring=bowed(1)
            p.bead(ring,(.036,.025,.047),metal,0,BRASS,11,6)
            anchor=(-.838,1.111,z0) if end<0 else (.586,1.097,z0)
            bind(p,[ring,anchor],.055,.019,oil,LEATHER)
            rivet(p,*anchor,s,.023,metal)
        bind(p,[(-.874,1.127,z0),(-.658,.991,z0),(-.25,.875,z0),(.219,.992,z0),(.59,1.113,z0)],
             .071,.029,'493225',LEATHER,0,6)
        bind(p,[(.298,1.111,s*.328),(.666,1.076,s*.342),(.979,1.091,s*.332),
                (1.146,1.136,s*.332),(1.214,1.24,s*.332)],.064,.041,post,BOARD)
    # Dash, footwell and the postilion's narrow seat.
    plank(p,(.756,1.235,0),(.622,.327,.676),post,ENAMEL,.025)
    plank(p,(.784,1.409,0),(.684,.058,.744),lining,ENAMEL,.009)
    plank(p,(.813,1.476,0),(.572,.099,.722),oil,LEATHER,.029)
    plank(p,(.555,1.564,0),(.066,.249,.721),'473629',LEATHER,.016,roll=.126)
    for s in sides:
        for i in range(12):rivet(p,.574+.044*i,1.468,s*.363,s,.006,'be9558')
        bind(p,[(.644,1.48,s*.33),(.686,1.619,s*.326),(.794,1.639,s*.329),(.941,1.629,s*.334),(.973,1.477,s*.331)],
             .026,.024,nave,IRON,0,4)
        bind(p,[(.963,1.124,.244*s),(1.187,.987,.271*s),(1.336,.964,.289*s),
            (1.423,1.112,.291*s),(1.517,1.216,.304*s)],.037,.033,post,IRON,0,4)
        plank(p,(.761,1.109,s*.529),(.245,.035,.317),metal,IRON,.008)
        for x in [.528,.999]:rivet(p,x,1.206,s*.342,s,.016,'d9b359')
    for j in range(5):plank(p,(1.191+j*.046,1.018,0),(.043,.029,.659),walnut,BOARD)
    plank(p,(1.447,1.136,0),(.032,.24,.659),post,BOARD,.005,roll=-.584)
    # Clevis to receive a detachable pole for the pair.
    for s in sides:
        plank(p,(1.346,.506,s*.092),(.631,.09,.076),post,BOARD)
        plank(p,(1.621,.506,s*.092),(.081,.102,.083),metal,IRON)
    spoke(p,(1.634,.508,-.155),(1.634,.507,.155),.016,metal,IRON,14)


def letters():
    @model('kuglepost',50000,4296,False)
    def mail(p):
        chassis(p)
        breast(p)
