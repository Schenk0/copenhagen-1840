import {along,type Frame} from '../geometry'
import {cornice,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {shutter} from '../nyhavn/storehouse'
import {pierced,recess,type Hole} from '../palace/masonry'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'

const iron=0x493834,oak=0x634935,red=0x91452d

export function loading(w:YardWork,f:Frame,x:number,y:number,floor:number){
  const o={x,y,w:1.715,h:2.01}
  if(floor===2){
    shutter(w,f,o,red)
    // A lip at the open loading floor and a removable guard against a fall.
    w.body.wood.box(oak,f,x,y+.027,-.272,o.w,.125,.656)
    rod(w.trim.iron,iron,f.pos(x-.91,y+.861,-.121),f.pos(x+.91,y+.861,-.121),.032)
  }else{
    recess(w.body.stone,f,o,0x795b43,.319)
    wall(w.body.wood,oak,f,x-o.w/2,x+o.w/2,y,y+o.h,-.313)
    dress(f)('brogadeHatch',x,y,.019)
  }
  w.body.stone.box(0xcda879,f,x,y-.048,.014,1.976,.105,.319)
  if(floor<4)w.body.wood.box(oak,f,x,y+o.h+.097,.031,2.117,.192,.172)
  return o
}

// Hinges on alternating piers let the shutters lie on the wall or
// turn into the light. The outboard leaf never covers the next opening.
function vent({body,trim}:YardWork,f:Frame,o:Hole,i:number,turn:number){
  const {x,y,w,h}=o
  recess(body.stone,f,o,0x82674c,.337)
  wall(body.wood,0x261e16,f,x-w*.5,x+w*.5,y,y+h,-.334)
  body.stone.box(0x9c7951,f,x,y-.047,-.077,w+.16,.096,.399)
  const s=i===0||i===4||i===5?1:-1,hinge=x+w*.5*s
  const leaf=along(f.point(hinge,.06),f.point(hinge-s*Math.cos(turn),.06+Math.sin(turn)))
  const paints=[0x94452f,0x86422e,0x9c5235,0x8c412e]
  body.wood.box(0x753527,leaf,w*.5,y+h*.5,0,w,h,.067)
  for(let j=0;j<4;j++)wall(trim.wood,paints[(i+j)%4],leaf,w*j/4,w*(j+1)/4-.005,y,y+h,-s*.039)
  for(const v of [.176,h-.175]){
    trim.iron.box(iron,leaf,w*.364,y+v,-s*.044,w*.748,.051,.041)
    trim.wood.box(0x83462e,leaf,w*.5,y+v,s*.052,w*.98,.113,.048)
    trim.iron.box(iron,f,hinge,y+v,.07,.061,.16,.122)
  }
  if(turn)for(const d of sides)trim.iron.box(iron,f,x+d*w*.199,y+h*.5,-.137,.034,h,.041)
  // Low segmental relieving course in the yellow brickwork.
  const at=(u:number,a:number)=>f.pos(x+.551*u,y+h+.12*(1-u*u)+a,.026)
  for(let j=0;j<7;j++){
    const a=2*j/7-1,b=2*(j+1)/7-1
    trim.stone.quad(j%2?0xb9885b:0xc49165,at(a,0),at(a,.163),at(b,.163),at(b,0))
  }
}

export function warehouse(w:YardWork,f:Frame,width:number,eaves:number,tone:number){
  const {body,trim}=w
  const holes:Hole[]=[]
  // Keep the ground-floor shutters flat against the narrow wharf.
  const turns=[[0,3.094,0,0,0,3.081,0],[.178,0,0,0,.947,2.239,.359],
    [2.935,.361,0,0,0,.967,0],[0,.573,1.877,0,.155,0,2.822]]
  for(let floor=0;floor<4;floor++){
    const y=.747+floor*2.52
    holes.push(loading(w,f,width*.5,y,floor))
    for(const i of [0,1,2,4,5,6]){
      const x=width*(i+.5)/7
      const o={x,y:y+.529,w:.851,h:1.238}
      holes.push(o)
      vent(w,f,o,i,turns[floor][i])
    }
  }
  pierced(body.get('straw'),f,width,tone,eaves,holes,.71)
  wall(body.stone,0x897463,f,0,width,-.047,.71)
  body.stone.box(0xb49875,f,width*.5,.663,.014,width,.116,.159)
  cornice(body,f,width,eaves-.029,0xdfc393)
  // A pair of mooring piles outside the existing timber revetment.
  for(const x of [2.326,11.551]){
    beam(body.wood,oak,f.pos(x,-1.937,1.467),f.pos(x,.852,1.418),.296,.296,.031,f)
    for(const y of [.785,.173,-.455])body.iron.box(iron,f,x,y,1.43,.321,.06,.319)
    body.wood.box(0x87674b,f,x,.846,1.418,.282,.043,.278)
    ring(trim.iron,iron,f,x,.513,1.571,.104,.021,.251,11)
    rod(trim.iron,iron,f.pos(x,.613,1.517),f.pos(x,.613,1.639),.036)
  }
}
