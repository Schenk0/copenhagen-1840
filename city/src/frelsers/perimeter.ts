import {along,dist,type Frame,type P} from '../geometry'
import {core,gate,arm,axis,church,engineHouse,face,half,pt,rect,square,west,westernGate,yard} from './site'

import {halfRoom,passage,shaft,stairDoor,vestibule} from './landings'

type Front={g:Frame;radius:number;piers:number[];type:'arm'|'shoulder'|'side';index:number}
export const fronts:Front[]=[]
for(const [i,{g,extent,pilasters}] of church.entries()){
  fronts.push({g,radius:half,piers:pilasters,type:'arm',index:i})
  for(const s of [-1,1]){
    const length=extent-square
    const a=along(g.point(half*s,-length*.5),g.point(half*s,-length*.5-s))
    fronts.push({g:a,radius:length*.5,piers:[s*(length*.5-1),s*(1.021-length*.5)],type:'side',index:i})
    const d=(square+half)*.5*s
    const f=along(g.point(d,-length),g.point(d+1,-length))
    fronts.push({g:f,radius:(square-half)*.5,piers:[s*((square-half)*.5-1.024)],type:'shoulder',index:i})
  }
}

export const boundaries:{g:Frame;length:number;wall:boolean}[]=[]
for(const [i,a] of yard.entries()){
  const b=yard[(i+1)%yard.length]
  const g=face(...a,...b)
  const d=dist(a,b)
  const gaps: P[]=i===5?[[a[1]-westernGate-.61,a[1]+westernGate+.61]]:
    i===1?[[-a[0]-1.717,-a[0]+1.717]]:
    i===3?[[a[0]-engineHouse.r,a[0]-engineHouse.l],[a[0]-1.374,a[0]+1.374]]:[]
  let start=0
  for(const [end,after] of [...gaps,[d,d]]){
    boundaries.push({g:along(g.point(start,0),g.point(end,0)),length:end-start,wall:i===0||i>3})
    start=after
  }
}

// Each projection is shared with the collision plan. The rounded
// basement mouldings extend slightly beyond the brick pilasters.
export const piers=fronts.flatMap(({g,piers})=>piers.map(u=>rect(g,u-1.042,u+1.042,-.058,.624)))
export const enclosure=[
  ...boundaries.map(({g,length,wall})=>rect(g,0,length,wall?-.206:-.062,wall?.206:.062)),
  ...[-1,1].map(s=>rect(axis,-36.204,-34.96,s*westernGate,s*(westernGate+1.198))),
  ...[-1,1].map(s=>rect(axis,-35.439,-32.608,s*(westernGate-.142),s*(westernGate+.137))),
  rect(axis,engineHouse.l,engineHouse.r,engineHouse.b,engineHouse.t),
]
export const shell=[
  rect(axis,-square,square,-square,square),rect(axis,-half,half,-arm,arm),rect(axis,-square,arm,-half,half),
  rect(shaft,halfRoom,core,-half,half),
  rect(shaft,-core,core,vestibule,half),
  rect(shaft,-2.433,-.481,vestibule-.58,vestibule),
  ...[-1,1].map(s=>rect(shaft,-core,-halfRoom,1.052*s,gate*s)),
  rect(shaft,-core,core,-half,-passage),
  rect(shaft,-core,stairDoor.x-stairDoor.r,-passage,-vestibule),
  rect(shaft,stairDoor.x+stairDoor.r,core,-passage,-vestibule),
  ...[-1,1].map(s=>rect(shaft,-core,-halfRoom,gate*s,vestibule*s)),
  ...[-1,1].map(s=>rect(axis,-west-1.047,-west,1.108*s,2.139*s)),
]
export const gatePillars=[-1,1].map(s=>pt(-35.55,s*(westernGate+.6)))
