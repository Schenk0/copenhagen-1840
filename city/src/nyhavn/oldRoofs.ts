import {along,dist} from '../geometry'
import {cream,iron,lime} from '../holmen/stonework'
import {sash,shifted,sides} from '../mason'
import {rod} from '../moulding'
import {pierced} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import type {YardWork} from '../wing'
import {slope,type Front} from './fronts'
import type {House} from './houses'
import {oculus} from './kirketerpRoof'

// The hip facing Kongens Nytorv, seen in Andreas Juuel's 1865 view.
export function wineRoof({body}:YardWork,h:Front,d:House){
  const {p:[a,b,c,z],f,w}=slope(h)
  const {eave,rise,roof}=d
  const side=along(b,c),run=dist(b,c)
  const stack=pitched(body,[b,c,z,a],eave,rise,roof,.358)
  stack(.085,0x92725c,.871)
  stack(.178,0xb18a6b,.68)
  dormer(body,f,w*.491,eave+.201,-.524,72,true,roof)
  for(const [j,l] of [.207,.462,.726].entries()){
    dormer(body,side,l*run,eave+.156,-.644,81+j,true,roof)
  }
}

// The harbour master's small house carries a broad, off-centre gable
// nearly to its ridge. The attic ends in a round light above one sash.
export function oldGable(work:YardWork,h:Front,d:House){
  const {w,f,depth}=slope(h),{eave,rise,paint,roof}=d
  const {body,trim}=work,brick=body.get('render')
  const x=w*.584,half=w*.369,span=half*2,p=f.pos
  const shoulder=eave+2.251,top=eave+rise-.137,at=shifted(f,x-half,.189)
  const lights=Array.from({length:3},(_,i)=>({x:span*(i+.5)/3,y:eave+.473,h:1.393,w:1.067}))
  pierced(brick,at,span,paint,shoulder,lights,eave)
  for(const [j,o] of lights.entries())sash(body,trim,at,{...o,id:123+j,width:o.w,frame:cream})
  brick.tri(paint,p(x-half,shoulder,.189),p(x,top,.189),p(x+half,shoulder,.189),
    [0,20.2],[1,21.1],[2,20.2])
  const base=shoulder+.494
  sash(body,trim,shifted(f,0,.382),{x,id:126,y:base,width:1.089,h:1.221,frame:cream})
  oculus(work,f,x,top-1.144,.247,.251)
  for(const s of sides){
    const u=x+half*s,run=depth*.485
    brick.quad(paint,p(u,eave,.186),p(u,shoulder,.186),p(u,shoulder,-run),p(u,eave,-run))
    body.roof.quad(roof,p(u,shoulder,.248),p(u,shoulder,-run),p(x,top,-run),p(x,top,.248),2.271,run*.55)
    rod(body.iron,0x5d5a50,p(u,shoulder,.233),p(x,top,.233),.085,7)
    body.stone.box(lime,f,u,eave+1.128,.237,.113,2.284,.164)
    for(const k of [.31,.943]){
      const a=x+s*k*half
      trim.iron.box(iron,f,a,shoulder-.182,.238,.068,.462,.058)
    }
  }
  rod(body.wood,roof,p(x,top,.279),p(x,top,-depth*.51),.112,8)
}
