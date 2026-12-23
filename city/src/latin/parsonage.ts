import {along,dist,type P,type V} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {type Exterior,front} from '../wing'
import {type Chapel,grey,iron} from './craft'
import {pt} from './petriSite'
import {coachHouse,parsonage} from './petriYardPlan'

const yellow=0xb3996b,tile=0x9c472b,oak=0x433226
const eaves=8.093,ridge=12.738

function hip(w:Chapel){
  const {body}=w
  const p=parsonage
  const a=pt(-60.517,-35.261),b=pt(-53.794,-33.219)
  const corners=p.map((q,i)=>{
    const l=along(q,p[(i+4)%5]),r=along(q,p[(i+1)%5])
    return [q[0]-(l.dx+r.dx)*.364,q[1]-(l.dz+r.dz)*.364] as P
  })
  const at=(p:P,y:number):V=>[p[0],y,p[1]]
  const tops=[b,a,a,a,b]
  for(let i=0;i<5;i++){
    const j=(i+1)%5,u=corners[i],v=corners[j]
    const l=dist(u,v),f=along(u,v)
    const high=tops[i],end=tops[j]
    const uv=([x,z]:P):P=>{
      const dx=x-u[0],dz=z-u[1]
      return [(dx*f.dx+dz*f.dz)*.4786,Math.hypot(dx*f.dz-dz*f.dx,ridge-eaves)*.504]
    }
    body.roof.tri(tile,at(u,eaves),at(high,ridge),at(v,eaves),[0,0],uv(high),[l*.4786,0])
    if(high!==end)body.roof.tri(tile,at(v,eaves),at(high,ridge),at(end,ridge),[l*.4786,0],uv(high),uv(end))
    rod(body.wood,0x93492b,at(u,eaves),at(high,ridge),.094,8)
    body.wood.box(0x453526,f,l*.5,eaves-.051,-.134,l,.131,.391)
    body.iron.box(0x665b4c,f,l*.5,eaves-.047,.039,l,.097,.097)
  }
  rod(body.wood,tile,at(a,ridge),at(b,ridge),.121,8)
  const f=along(a,b)
  for(const u of [.894,5.646]){
    body.get('straw').box(yellow,f,u,ridge-.109,0,.817,2.973,.74)
    body.get('straw').box(yellow,f,u,ridge+1.251,0,.897,.163,.827)
    body.stone.box(grey,f,u,ridge+1.388,0,.988,.114,.894)
    body.wood.box(0x392f28,f,u,ridge+1.452,0,.763,.03,.644)
  }
  dormer(body,along(p[3],p[4]),8.922,eaves,-.698,671,true,tile)
}

function mews(w:Chapel){
  const {body,trim}=w
  const p=coachHouse,h=3.887
  const base:Exterior={family:'straw',colour:0xb99f79,wood:oak,sash:0x493a2e,cap:0x725336,bays:6,rows:[[.934,2.987]]}
  for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4],l=dist(a,b),f=along(a,b)
    if(i===1||i===3){
      front(w,f,l,h,{...base,closed:true},832+i)
      continue
    }
    if(i===2){
      front(w,f,l,h,{...base,door:[0,5]},817)
      continue
    }
    front(w,f,l,h,{...base,centres:[1.793,4.611,7.228,9.941,12.747,15.917],blind:[0]},666)
    const x=1.82,width=3.168
    body.wood.box(oak,f,x,1.744,.043,width,3.55,.137)
    for(const s of sides){
      const u=x+s*(width*.5-.087)
      body.wood.box(0x584131,f,u,1.767,.129,.19,3.611,.163)
      for(let j=0;j<20;j++){
        const a=.226*j-.924
        const l=Math.max(0,-a/.711),r=Math.min(1.283,(3.302-a)/.711)
        if(r<=l)continue
        const p=(u:number,y:number)=>f.pos(x+s*(u+.079),a+.711*u+y,.148)
        body.wood.quad(j%2?0x564330:0x473324,p(l,0),p(r,0),p(r,.212),p(l,.212))
      }
      for(const y of [.484,2.853])trim.iron.box(iron,f,x+s*1.019,y,.181,.811,.054,.041)
    }
    body.wood.box(0x61513b,f,x,1.777,.171,.143,3.488,.13)
    for(const y of [.168,3.424])body.wood.box(oak,f,x,y,.177,width,.236,.146)
    body.wood.box(oak,f,x,3.576,.109,width+.217,.148,.376)
  }
  pitched(body,p,h,2.742,tile,.154)(.781,0xad8d61,.641)
}

export function rectory(w:Chapel){
  const base:Exterior={
    family:'straw',colour:yellow,sash:0x48362c,cap:0x765437,wood:oak,
    bays:5,rows:[[1.884,4.259],[5.225,7.191]],cellar:true,
  }
  for(const [i,a] of parsonage.entries()){
    const b=parsonage[(i+1)%5],f=along(a,b),l=dist(a,b)
    const bays=[5,1,3,6,3][i]
    const door=i===3?[4]:i===4?[1]:undefined
    const face={...base,bays,door}
    front(w,f,l,eaves,face,431+i*71)
    const step=l/bays
    if(i===0){
      for(const j of [0,4]){
        const u=(j+.5)*step
        course(w.body.get('red'),0x805034,f,u-1.024,u+1.024,4.527,[[-.191,-.034],[-.191,.094],[-.071,.106],[-.027,.239],[.068,.274],[.131,-.078]])
      }
      for(const h of [1.777,5.113])w.body.get('straw').box(0x886744,f,l*.5,h,.069,3*step,.101,.207)
    }
    if(i===2){
      w.body.get('straw').box(0xbaa17a,f,step*1.5,3.063,.014,1.394,2.396,.061)
      w.body.stone.box(0x97816a,f,step*1.5,.829,.047,1.327,.996,.087)
    }
    if(door){
      const u=(door[0]+.5)*step
      for(let j=0;j<3;j++)w.body.stone.box(grey,f,u,.091+j*.133,.801-j*.313,1.747,.183+j*.267,.359)
    }
  }
  hip(w)
  mews(w)
}
