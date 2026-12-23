"""Sculpt the two bronze lions at the head of the garden walk.

Use the same signed-distance surface builder as the draft horses. March
a symmetrical body, then look back towards the visitor in the park.
"""
import sys
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from volume import Volume


def spine(m):
    m.loft([
        (-.68,.125,.211,.064),(-.632,.071,.328,.137),
        (-.512,.038,.395,.199),(-.413,.022,.416,.21),
        (-.264,-.009,.423,.19),(-.113,-.022,.443,.208),
        (.011,-.027,.466,.217),(.128,.005,.486,.201),
        (.221,.008,.526,.185),(.357,.064,.466,.147),
        (.402,.084,.359,.118),(.427,.151,.254,.067)],.028)
    m.oval((-.119,.218,.088),(.371,.192,.118),.142,.022)
    m.oval((.192,.264,.17),(.127,.22,.077),-.247,.054)
    m.oval((.274,.486,0),(.235,.281,.197),-.216,.073)
    m.oval((.325,.349,.112),(.143,.225,.083),-.14,.036)
    # Bent hocks and the long forelegs.
    m.oval((-.514,.176,.162),(.183,.162,.126),.521,.037)
    m.oval((-.389,.209,.205),(.163,.088,.072),-.506,.04)
    m.line((-.676,.041,.163),(-.346,.077,.242),.051,.071,.021)
    m.line((-.358,.094,.243),(-.592,.093,.233),.014,.016,.008,True)
    m.oval((-.282,.032,.248),(.094,.049,.062),0,.017)
    m.line((.138,.231,.186),(.238,.03,.172),.072,.09,.036)
    m.oval((.26,.072,.191),(.109,.084,.067),-.129,.032)
    m.line((.21,.084,.197),(.704,.071,.178),.073,.057,.024)
    m.oval((.526,.067,.175),(.134,.048,.057),-.089,.014)
    m.oval((.631,.065,.185),(.083,.064,.079),.065,.02)
    for i in range(4):
        t=i-1.5
        m.oval((.706-.014*t*t,.038,.187+.039*t),(.063,.046,.023),-.303,.007)
        m.oval((-.228-.009*t*t,.026,.242+.032*t),(.046,.036,.019),-.157,.005)


def head(m,roar):
    m.oval((.36,.636,0),(.166,.175,.163),.03,.026)
    m.oval((.381,.757,.068),(.101,.058,.042),-.21,.018)
    m.oval((.459,.632,.07),(.083,.097,.063),.611,.031)
    m.oval((.451,.524,.048),(.088,.073,.064),.152,.019)
    m.oval((.349,.709,.147),(.054,.066,.049),-.513,.014)
    m.oval((.373,.709,.182),(.043,.051,.041),-.483,.006,True)
    m.oval((.5,.673,0),(.079,.063,.042),-.518,.019)
    # Nose, pads and a mobile lower jaw.
    m.oval((.556,.631,0),(.046,.034,.057),-.477,.01)
    m.oval((.522,.59,.041),(.063,.049,.061),.233,.019)
    m.oval((.584,.618,.031),(.013,.012,.014),-.181,.003,True)
    m.oval((.56,.576,0),(.006,.036,.004),-.105,.004,True)
    v=.034 if roar else 0
    m.oval((.505,.521-v,0),(.079,.054,.084),-.033-v*8,.014)
    m.oval((.56,.552-v*.486,0),(.069,.007+v,.111),.046,.0035,True)
    m.oval((.487,.685,.084),(.049,.032,.029),-.118,.013,True)
    m.oval((.467,.719,.072),(.071,.033,.072),-.037,.012)
    m.oval((.49,.665,.079),(.036,.019,.042),.183,.017)
    m.oval((.49,.684,.074),(.02,.016,.021),-.02,.004)
    m.oval((.469,.641,.12),(.04,.04,.019),-.163,.019)


def bronze(dest,roar):
    m=Volume([(-.816,.836),(-.124,.895),(0,.387)],.00374)
    spine(m)
    head(m,roar)
    x,y,z=np.ix_(*m.axes)
    # Wavy locks around the neck. Two lengths of wave scatter the highlights
    # and keep the fine combing coherent with the larger carved grooves.
    a=np.arctan2(z,x-.261)
    q=10.4*a+1.23*np.sin(23*y+a*3.23)+.77*np.sin(35*y+a*4.67)
    relief=.0173*np.sin(q)+.0041*np.sin(q*2.7+.26)+.0023*np.sin(q*6.37)
    mane=np.clip((.505-np.abs(y-.406))/.177,0,1)*np.clip((x-.013)/.137,0,1)
    mane=mane*np.clip((.717-y+.09*z)/.093,0,1)
    mane= mane*np.clip((.46+.33*z-x-.62*np.maximum(y-.293,0))/.071,0,1)
    m.data-=mane*relief
    np.maximum(m.data,-y-.002,out=m.data)
    gaussian_filter(m.data,.57,mode='mirror',output=m.data)
    v,f=m.skin(38512,sigma=0)
    # Collapse can leave two triangles on the same shallow groove.
    _,unique=np.unique(np.sort(f,axis=1),axis=0,return_index=True)
    f=f[np.sort(unique)]
    x,y,z=v.T
    factor=np.clip((y-.225)/.364,0,1)
    angle=(-.835 if roar else .895)*(factor**2*(3-2*factor))
    # Lean one of the figures towards its raised shoulders.
    u=x-.315
    w=u*np.cos(angle)-z*np.sin(angle)
    depth=u*np.sin(angle)+z*np.cos(angle)
    if roar:
        y+=.255*u*factor
    v=np.stack([w+.315,y,depth],axis=-1)
    np.savez(dest/('loud.npz' if roar else 'silent.npz'),v=v,f=f)


if __name__=='__main__':
    dest=Path(sys.argv[1])
    dest.mkdir(parents=True,exist_ok=True)
    for open_mouth in [True,False]:
        bronze(dest,open_mouth)
