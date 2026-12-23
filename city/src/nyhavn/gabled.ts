import type {Frame} from '../geometry'
import {cream,iron,lime} from '../holmen/stonework'
import {sash,shifted,sides} from '../mason'
import {course,rod} from '../moulding'
import {pierced} from '../palace/masonry'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {slope,type Front} from './fronts'
import type {House} from './houses'
import {winch} from './storehouse'

const oak=0x5c493a,lead=0x534a42

// Paired low dormers in the roofs of the Boel and Bethel houses.
function boxDormer({body,trim}:YardWork,f:Frame,x:number,low:number,width:number,light:number,id:number){
  const n=-.366,join=shifted(f,x-width*.5,n)
  const rail=light===2?.117:.153,span=width/light,h=1.47
  body.wood.box(lead,join,width*.5,low+.881,-1.154,width,1.724,2.214)
  for(let i=0;i<light;i++)sash(body,trim,shifted(join,0,.162),{
    x:span*(i+.5),id:id+i,y:low+.258,width:span-rail,h,frame:0xbab9a4
  })
  body.wood.box(oak,join,width*.5,low+.213,.079,width+.077,.128,.379)
  for(const u of [0,width])body.wood.box(lead,join,u,low+.916,.061,.142,1.71,.288)
  body.get('sheet').box(0x70685c,join,width*.5,low+1.758,-1.046,width+.241,.137,2.587)
  rod(trim.iron,iron,join.pos(-.131,low+1.752,.252),join.pos(width+.131,low+1.752,.252),.052)
}

// Broad gables stand over the bays themselves. One house carried the
// middle floors farther out over the pavement, two others had paired lights.
export function gardenGables(work:YardWork,h:Front,d:House){
  const {w,f,depth}=slope(h),{eave,rise}=d
  const {body,trim}=work,brick=body.get('render')
  const twin=h.lot===280,store=h.lot===282,stone=h.lot===276
  const bay=w/d.bays,half=bay*(twin?1.506:1.591)
  const skirt=stone?2.684:2.461,ledge=eave+skirt,deep=depth*.504
  const top=Math.min(eave+rise-.137,ledge+half*(stone?.771:.922))
  const p=f.pos
  for(const [j,x] of (twin?[w*.25,w*.75]:[w*.5]).entries()){
    const n=h.lot===275?.34:.237
    const front=shifted(f,x-half,n)
    const lights=Array.from({length:3},(_,i)=>({
      x:half*(i+.5)*2/3,y:eave+.403,w:Math.min(1.237,bay*.652),h:skirt-.828
    }))
    pierced(brick,front,half*2,d.paint,ledge,lights,eave)
    for(const [i,o] of lights.entries())sash(body,trim,front,{...o,width:o.w,id:17*h.lot+j*3+i,frame:cream})
    brick.tri(d.paint,p(x-half,ledge,n),p(x,top,n),p(x+half,ledge,n),
      [0,20.23],[1,21.32],[2,20.23])
    for(const s of sides){
      const u=x+s*half
      brick.quad(d.paint,p(u,eave,n),p(u,ledge,n),p(u,ledge,-deep),p(u,eave,-deep))
      body.roof.quad(d.roof,p(u,ledge,n+.088),p(u,ledge,-deep),p(x,top,-deep),p(x,top,n+.088),
        Math.hypot(top-ledge,half)/2.09,deep*.5)
      body.stone.box(lime,f,u,eave+skirt*.5,n,.139,skirt+.149,.229)
      for(const [dy,v,r] of [[.031,.076,.112],[.098,.013,.081],[-.057,.122,.043]]){
        rod(body.stone,cream,p(u+s*.126,ledge+dy,v+n),p(x,top+dy,v+n),r,6)
      }
    }
    const id=h.lot*19+j
    sash(body,trim,shifted(f,0,n+.195),{x,width:1.064,y:ledge+.358,h:1.147,id,frame:0xe9dcc9})
    if(store)winch(work,f,x,top-.862,1.251)
    if(!twin){
      course(body.stone,cream,f,x-half-.134,x+half+.134,ledge,[
        [-.032,n-.13],[-.032,n+.241],[.064,n+.257],[.128,n+.318],[.154,n-.14]
      ])
    }
    beam(trim.wood,d.roof,p(x,top,n+.094),p(x,top,-deep),.134,.115)
  }
  if(twin||store){
    for(const s of sides)boxDormer(work,f,w*.5+s*w*.411,eave,bay*(twin?.89:1.46),twin?1:2,h.lot*17+s*4)
    if(twin)boxDormer(work,f,w*.5,eave,bay*1.697,2,h.lot*17)
  }
}
