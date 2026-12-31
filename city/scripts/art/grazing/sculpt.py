"""Sculpt the hide, head and legs in a single field. Local Y is height.
One model unit translates to roughly one metre on the ewe. Cattle and
lambs get different proportions before the final size change in the rig.
"""
import sys
from pathlib import Path
from math import cos, sin
import numpy as np
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree

sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from volume import Volume


def barrel(m,cow,lamb):
    if cow:
        # A long narrow brisket, a loose belly and angular hook and pin bones.
        m.loft([(-.491,.498,.562,.034),(-.473,.446,.631,.083),
                (-.415,.407,.684,.122),(-.332,.399,.701,.137),
                (-.253,.356,.694,.139),(-.194,.299,.682,.142),
                (-.071,.248,.676,.166),(.071,.253,.689,.162),
                (.185,.302,.707,.123),(.255,.297,.691,.104),
                (.339,.316,.617,.085),(.396,.371,.523,.04),(.404,.388,.47,.02)])
        # Carry the broad plane of the pelvis up from the thigh. The
        # hook is a smaller point on that ridge, clear of the last rib.
        m.oval((-.318,.581,.088),(.14,.099,.063),.321,.053)
        m.oval((-.201,.524,.179),(.081,.075,.037),-.74,.041,True)
        m.line((-.367,.684,0),(.297,.684,0),.014,.016,.041)
        m.line((-.416,.577,.095),(-.236,.636,.122),.028,.027,.039)
        m.line((-.306,.514,.17),(-.244,.625,.124),.017,.029,.042)
        m.line((-.365,.457,.147),(-.12,.308,.119),.009,.008,.031)
        m.oval((-.204,.286,0),(.146,.09,.087),.228,.022)
        m.oval((-.219,.243,.033),(.107,.054,.056),.18,.016)
        m.line((-.248,.247,.066),(-.127,.254,.055),.007,.008,.01)
        m.oval((.221,.554,.076),(.082,.134,.069),.331,.031)
        m.line((.129,.499,.122),(.173,.684,.06),.039,.028,.021)
        m.oval((.323,.343,.023),(.087,.049,.043),.47,.026)
        for i in range(4):
            x=.119-i*.047
            m.line((x,.429,.149),(x+.028,.59,.133),.01,.012,.014)
    else:
        # The lamb's long legs and comparatively narrow body remain visible
        # through a shorter spring coat.
        bottom=.043 if lamb else 0
        width=.833 if lamb else 1
        m.loft([(x,y+bottom,z,w*width) for x,y,z,w in [
                (-.486,.43,.562,.042),(-.458,.386,.637,.115),
                (-.391,.334,.697,.166),(-.304,.324,.713,.183),
                (-.2,.302,.703,.171),(-.083,.277,.694,.179),
                (.076,.283,.712,.182),(.205,.293,.726,.165),
                (.27,.302,.713,.143),(.339,.338,.66,.112),
                (.383,.389,.581,.084),(.403,.438,.511,.047)]])
        m.oval((.287,.426,.072),(.102,.121,.056),-.06,.032)
        if not lamb:
            m.oval((-.241,.572,.148),(.104,.116,.042),.21,.032)


def legs(m,cow,lamb):
    # Front wrist, rear hock, suspensory tendon and the flare into the claws.
    width=1.09 if cow else .898 if lamb else 1.
    for fore,xs,z in [(True,[(.259,.536),(.173,.363),(.252,.207),(.218,.087),(.261,.035)],.097),
                      (False,[(-.31,.543),(-.204,.364),(-.372,.227),(-.381,.09),(-.339,.036)],.108)]:
        def point(i):
            return (*xs[i],z)
        def limb(i,j,d,w,s):
            m.line(point(i),point(j),d*width,w*width,s)
        a,b,c,d,e=map(point,range(5))
        if fore:
            m.line((.143,.636,.066),a,.093,.069,.034)
            m.oval(a,(.087,.083,.061),.46,.024)
            limb(0,1,.075,.061,.041)
            m.oval((.218,.385,z),(.076,.097,.054),.275,.032)
            m.oval(b,(.047,.048,.045),0,.017)
            m.line((.219,.413,z),(.268,.197,z),.039*width,.031*width,.019)
            m.line((.18,.362,z),(.237,.216,z),.024*width,.023*width,.019)
            m.oval(c,(.027,.034,.023),.06,.011)
        else:
            m.oval((-.362,.467,z),(.109,.177,.083*width),.079,.024)
            m.oval((-.407,.449,z),(.056,.116,.056),-.27,.021)
            limb(0,1,.098,.067,.034)
            m.oval((-.275,.397,z),(.091,.123,.062),-.33,.024)
            m.line((-.207,.407,z),(-.381,.219,z),.046*width,.042*width,.023)
            m.line((-.386,.23,z),(-.395,.451,z),.026,.024,.022)
            m.oval((-.38,.223,z),(.027,.043,.027),-.112,.016)
            m.line((-.239,.326,z),(-.372,.178,z),.022*width,.022*width,.019)
        limb(2,3,.019,.016,.013)
        m.oval(d,(.023*width,.028,.021*width),-.1,.01)
        for sign in (-1,1):
            m.line((c[0]+sign*.012,c[1]+.01,z),(d[0]+sign*.011,d[1]-.014,z),.009*width,.013*width,.008)
        limb(3,4,.018,.019,.011)
        m.oval((e[0]-.009,.048,z),(.025*width,.022,.021*width),-.715,.009)


def throat(m,cow,lamb):
    k=1 if cow else .884 if lamb else 1.14
    m.loft([(u,lo*k,hi*k,w*k) for u,lo,hi,w in [
        (-.088,-.142,.092,.061),(.04,-.174,.135,.119),
        (.134,-.155,.109,.106),(.231,-.124,.077,.081),
        (.321,-.093,.068,.071),(.412,-.053,.031,.045),
        (.448,-.016,.005,.021)]],.043,(.252,.55,0),.286)
    m.line((.224,.664,.016),(.6,.68,.018),.036,.041,.03)
    if cow:
        m.line((.246,.513,.094),(.542,.621,.052),.027,.023,.042)
        m.line((.313,.433,.087),(.56,.537,.059),.015,.026,.037)
        m.oval((.425,.423,0),(.164,.069,.021),.639,.023)
        m.line((.31,.332,0),(.561,.509,0),.031,.02,.023)
        for j in range(5):
            x=.336+.037*j
            m.line((x,.323+j*.024,.017),(x+.04,.443+j*.027,.039),.009,.009,.012)


def skull(m,cow,lamb):
    angle=-.697
    k=1.132 if cow else .901 if lamb else 1.
    origin=.605,.634,0
    def point(u,v,w):
        return (.605+u*k*cos(angle)-v*sin(angle),.634+u*k*sin(angle)+v*cos(angle),w)
    m.loft([(x*k,lo,hi,d) for x,lo,hi,d in [
        (-.11,-.048,.025,.042),(-.062,-.074,.078,.073),
        (-.015,-.086,.092,.081),(.047,-.098,.089,.079),
        (.091,-.084,.078,.072),(.132,-.069,.069,.058),
        (.177,-.06,.057,.046),(.203,-.06,.048,.045),
        (.223,-.047,.031,.042),(.234,-.025,.007,.024)]],.018,origin,angle)
    m.oval(point(.047,-.043,.041),(.068,.063,.044),angle,.016)
    m.oval(point(.082,.034,.064),(.037,.037,.021),angle,.015)
    m.oval(point(.089,.035,.086),(.023,.017,.024),-.157,.007,True)
    m.line(point(.07,.059,.071),point(.132,.049,.053),.012,.012,.011)
    m.line(point(.037,-.044,.076),point(.152,-.036,.047),.006,.007,.009,True)
    m.line(point(.083,-.08,.044),point(.216,-.05,.031),.017,.014,.01)
    if cow:
        m.oval(point(.145,.055,.02),(.072,.016,.024),angle,.013)
        m.oval(point(-.03,.072,.054),(.039,.032,.029),.14,.026)
        m.oval(point(.196,.001,.031),(.043,.047,.028),angle,.017)
    else:
        m.line(point(.058,.074,0),point(.229,.039,0),.021,.028,.013)


def crimp(points,faces,lamb):
    # Clumps split along the nearest two lock centres. Both sides come
    # from one irregular field to avoid a seam down the animal's back.
    x,y,z=points.T
    normal=np.zeros_like(points)
    a,b,c=points[faces].transpose(1,0,2)
    face=np.cross(b-a,c-a)
    for i in range(3):
        np.add.at(normal,faces[:,i],face)
    normal/=np.maximum(1e-8,np.linalg.norm(normal,axis=1)[:,None])
    fade=np.clip((y-.24)*17,0,1)*np.clip((.561-x)*15.,0,1)
    rng=np.random.default_rng(43364)
    centres=rng.random((2574,3))*[1.16,.562,.468]+[-.556,.208,-.234]
    d=cKDTree(centres).query(points,k=2)[0]
    knots=np.sqrt(np.clip((d[:,1]-d[:,0])/.024,0,1))-.38
    noise=rng.normal(size=[32]*3)
    def grain(size):
        return map_coordinates(noise,points.T*size,mode='wrap',order=1)
    depth=(knots*.017+.007*grain(12)+.003*grain(34)+.009*grain(6))*fade
    points+=normal*(depth*(.493 if lamb else 1))[:,None]
    return np.clip(.963+knots*fade*.113+.046*grain(9)+.026*grain(33),.72,1.)


def sculpt(species,dest):
    cow=species=='cow'
    lamb=species=='lamb'
    m=Volume([(-.54,.966),(-.014,.834),(0,.269)],.0046)
    barrel(m,cow,lamb)
    legs(m,cow,lamb)
    throat(m,cow,lamb)
    skull(m,cow,lamb)
    v,f=m.skin(33000 if cow else 44500 if lamb else 66100,sigma=.294)
    tone=crimp(v,f,lamb) if not cow else np.ones(len(v))
    np.savez(dest/(species+'.npz'),v=v,f=f,tone=tone)


if __name__=='__main__':
    for species in ['ewe','cow','lamb']:
        sculpt(species,Path(sys.argv[1]))
