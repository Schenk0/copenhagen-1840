import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {type Frelsers} from './fabric'
import {around,entrance} from './helix'
import {clockFloor,drumInside,halfRoom,shaft,upper,watchFloor} from './landings'
import {bells,drumSide,eaves,gallery,low,stoneTop,tau} from './site'

const timber=0x71442b,heartwood=0x543a2a,pale=0x996949,iron=0x433831

function framing(w:Frelsers){
  const b=w.room.wood,t=w.fittings.iron
  for(const i of [0,2,4,6]){
    const f=drumSide(i,upper)
    // The courses retreat above the roof, freeing the full span
    // of the old bell floors for oak and the sash counterweights.
    b.box(timber,f,0,eaves+.026,(halfRoom-upper)*.5,2*upper,.209,upper-halfRoom+.023)
    for(const [lo,hi] of [[low,clockFloor],[clockFloor,bells],[bells,43.621]]){
      const size=hi-lo
      for(const s of sides){
        const x=s*3.896
        beam(b,heartwood,f.pos(x,lo,-.043),f.pos(x,hi-.103,-.043),.214,.239,.014,f)
        beam(b,timber,f.pos(x,hi-1.621,-.036),f.pos(x-s*1.229,hi-.261,-.036),.166,.164)
        for(const y of [hi-1.524,hi-.776]){
          t.box(iron,f,x,y,-.028,.234,.104,.257)
          rod(t,iron,f.pos(x,y,-.132),f.pos(x,y,-.16),.032)
        }
      }
      if(size>4)b.box(timber,f,0,hi-.287,-.061,2*upper-.201,.281,.284)
    }
  }
}

function lookout(w:Frelsers){
  const b=w.room.wood
  const top=gallery-.169,r=drumInside*Math.tan(Math.PI/8)
  for(let i=0;i<8;i++){
    const f=drumSide(i,drumInside)
    const p=f.pos
    b.box(heartwood,f,0,watchFloor+.082,-.056,2*r,.153,.149)
    b.box(timber,f,0,top-.176,-.12,2*r,.368,.282)
    for(const h of [50.333,52.235]){
      b.box(timber,f,0,h,-.086,2*r,.193,.163)
    }
    for(const s of sides){
      const x=(r-.119)*s
      beam(b,timber,p(x,stoneTop+.081,-.084),p(x,top,-.084),.211,.233,.014,f)
      beam(b,heartwood,p(x,50.412,-.067),p(s*.342,52.149,-.067),.148,.173)
      beam(b,pale,p(x,top-1.252,-.131),p(.539*s,top-.321,-.131),.136,.16)
      for(const h of [watchFloor+.739,50.005,52.809])w.fittings.iron.box(iron,f,x,h,-.093,.261,.11,.217)
    }
    // A close boarded collar just inside the lofty copper skin.
    beam(b,timber,p(-r+.321,52.341,-.056),p(r-.36,top-.317,-.056),.13,.161)
  }
}

function cabinet(w:Frelsers){
  const b=w.room.wood,top=gallery+2.436
  const edge=(a:number,h:number)=>around(a,h,2.749-.104*(h-gallery))
  const opening=.217
  const sill=(x:number,y:number)=>shaft.pos(x,gallery+y,2.707)
  w.windows.quad(0xffffff,sill(-.498,0),sill(-.498,2.184),sill(.498,2.184),sill(.498,0))
  for(let i=0;i<19;i++){
    const a=entrance+opening+(tau-2*opening)*i/19,d=entrance+opening+(tau-2*opening)*(i+1)/19
    b.quad(i%3?0xb78862:0xb38a5e,edge(a,gallery),edge(a,top),edge(d,top),edge(d,gallery))
    beam(b,heartwood,edge(a,gallery),edge(a,top),.081,.109)
    for(const y of [gallery+.091,gallery+1.34,top-.126])beam(b,heartwood,edge(a,y),edge(d,y),.116,.124)
  }
  beam(b,timber,edge(entrance-opening,gallery),edge(entrance-opening,top),.087,.097)
  const lintel=gallery+2.175
  for(const s of sides){
    b.box(heartwood,shaft,s*.526,gallery+1.086,2.63,.081,2.19,.191)
    w.fittings.iron.box(iron,shaft,s*.526,gallery+.981,2.516,.074,.148,.037)
  }
  b.box(heartwood,shaft,0,lintel+.121,2.544,1.197,.242,.369)
  b.post(0x66412d,shaft.point(0,0),top,top+.128,2.712,2.724,24)
  for(let i=0;i<8;i++){
    const a=i*tau/8
    beam(b,heartwood,around(a,top-.106,.03),around(a,top-.106,2.578),.17,.186)
  }
  turnings(w.fittings.iron,iron,shaft,0,0,[[top-.226,.183],[top-.167,.362],[top,.364]],12)
}

export function lantern(w:Frelsers){
  framing(w)
  lookout(w)
  cabinet(w)
}
