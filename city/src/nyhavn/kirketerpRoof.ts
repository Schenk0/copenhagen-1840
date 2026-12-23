import {along,dist,type Frame} from '../geometry'
import {sash,shifted,sides} from '../mason'
import {rod} from '../moulding'
import {pediment} from '../order'
import {pierced} from '../palace/masonry'
import {beam,ring} from '../timbers'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {cream,gilding,iron,lime} from '../holmen/stonework'
import {slope,type Front} from './fronts'
import type {House} from './houses'

const {cos,sin,PI}=Math

export function oculus({body,trim}:YardWork,f:Frame,x:number,h:number,n:number,r:number){
  const at=(t:number)=>f.pos(x+r*cos(t),h+r*sin(t),n)
  for(let i=0;i<20;i++)body.iron.tri(0x282728,f.pos(x,h,n),at(i*PI/10),at((i+1)*PI/10))
  ring(body.stone,cream,f,x,h,n+.021,r,.074,0,20)
  ring(trim.stone,lime,f,x,h,n+.047,r+.067,.032,0,20)
  for(const a of [0,PI*.5])rod(trim.wood,lime,at(a),at(a+PI),.021)
}

// A late drawing preserves the old curved attic and the stepped parapet.
// The second upper floor present in the drawing postdates the walk.
export function cornerRoof(work:YardWork,h:Front,d:House){
  const {body,trim}=work,{w,f,depth}=slope(h),{eave,rise}=d
  const x=.5*w,half=w*.291,head=eave+2.227
  const p=f.pos,colour=d.paint
  const segment=(angle:number,z:number,r=0)=>p(x+(half+r)*cos(angle),head+(2.349+r)*sin(angle),z)
  for(let i=0;i<24;i++){
    const a=PI*i/24,b=PI*(i+1)/24
    body.get('render').tri(colour,p(x,head,.263),segment(a,.263),segment(b,.263),
      [1,20.3],[1+cos(a),20.31+sin(a)],[1+cos(b),20.31+sin(b)])
    body.get('sheet').quad(0x5e5950,segment(a,.322),segment(a,-depth*.496),segment(b,-depth*.496),
      segment(b,.322),.37,2.033)
    rod(body.stone,cream,segment(a,.331),segment(b,.331),.094,7)
    rod(trim.iron,iron,segment(a,.268,.094),segment(b,.268,.094),.041)
  }
  const front=shifted(f,x-half,.256)
  const lights=Array.from({length:3},(_,j)=>({x:half*(.333+.667*j),y:eave+.38,w:1.524,h:1.411}))
  pierced(body.get('render'),front,half*2,colour,head,lights,eave)
  for(const [i,o] of lights.entries())sash(body,trim,front,{...o,width:o.w,id:321+i,frame:cream})
  for(const s of sides){
    const u=x+s*half
    body.stone.quad(colour,p(u,eave,.269),p(u,head,.269),p(u,head,-depth*.494),p(u,eave,-depth*.494))
    trim.stone.box(lime,f,u,eave+1.092,.271,.114,2.22,.131)
    pediment(body,f,x+s*w*.201,eave-.671,.357,.756,.404,lime)
  }
  body.stone.box(cream,f,x,head,.241,half*2+.203,.203,.261)
  oculus(work,f,x,head+.962,.302,.546)
  const base=head+2.343
  body.iron.post(iron,f.point(x,.056),base-.057,base+2.133,.06,.021)
  sphere(body.iron,gilding,f,x,base+.826,.056,.153)
  for(const s of sides)rod(body.iron,iron,p(x+s*.87,base-.181,.092),p(x,base+.559,.052),.044)
  body.iron.tri(gilding,p(x,base+1.59,.056),p(x-.918,base+1.89,.056),p(x-.858,base+1.258,.056))

  const side=along(h.p[1],h.p[2]),span=dist(h.p[1],h.p[2])
  const centre=span*.5,peak=eave+rise,parts=8
  const step=span/(2*parts+1)
  for(let j=-parts;j<=parts;j++){
    const u=centre+j*step,high=peak+.826-Math.abs(j)*rise/(parts+.5)
    body.get('render').box(0xd0b699,side,u,(eave+high)*.5,.036,step+.011,high-eave,.326)
    body.stone.box(0x807465,side,u,high,.033,step+.113,.117,.412)
    if(Math.abs(j)===5)trim.iron.box(iron,side,u,eave+.753,.221,.092,.441,.093)
  }
  sphere(body.iron,gilding,side,centre,peak+1.154,.114,.233)
  for(const u of [-1,0,1]){
    const x=centre+1.836*u,y=eave+.876
    sash(body,trim,shifted(side,0,.381),{x,width:1.239,h:1.739,y,frame:cream,id:427+u})
    const crown=(i:number)=>side.pos(x+.617*cos(i*PI/12),y+1.739+.43*sin(i*PI/12),.281)
    for(let j=0;j<12;j++){
      body.wood.tri(iron,side.pos(x,y+1.739,.263),crown(j),crown(j+1))
      rod(body.stone,cream,crown(j),crown(j+1),.065,6)
    }
  }
  const high=eave+3.478
  sash(body,trim,shifted(side,0,.381),{x:centre,width:1.302,h:1.054,y:high,frame:cream,id:491})
  beam(body.wood,0x513627,side.pos(centre,high+1.189,.177),side.pos(centre,high+1.189,.619),.131,.158)
  for(let i=0;i<Math.floor(eave/.392);i++){
    const y=.196+i*.392,s=i%2?.416:.573
    for(const x of y>4.4?[s*.5,w-s*.5]:[w-s*.5])body.stone.box(lime,f,x,y,.048,s,.384,.162)
    body.stone.box(lime,side,s*.5,y,.048,s,.384,.162)
  }
}

export function lambWindow(work:YardWork,f:Frame,w:number,d:House){
  const {eave,bays}=d
  oculus(work,f,w*.5,eave+2.344+w/bays*.276,.277,.303)
}
