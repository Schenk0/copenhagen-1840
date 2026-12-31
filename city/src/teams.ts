import {riders} from './rider'
import type {PassingBeat} from './hoof'
import {hitched} from './farm'
import * as T from 'three'
import {type P,clamp,dist} from './geometry'
import {court,mailAngle} from './courts'
import {footing,move} from './world'
import {circuit,lanes} from './lanes'
import {brewers} from './amalienborg/traffic'
import {draught,snuffleAge} from './draught'
import {line,under,wagon,type Load} from './wain'

const {sin,cos,hypot}=Math
const journeys:[lane:number,at:number,pace:number,coat:number,goods:Load][]=[
  [0,69.428,1.26,3,'greens'],
  [1,288,1.34,1,'casks'],
  [1,57,1.29,4,'grain'],
  [2,98,1.37,0,'grain'],
  [2,187,1.24,2,'greens'],
  [2,364,1.32,4,'casks'],
  [3,67.73,1.313,2,'grain'],
  [3,207.21,1.391,1,'casks'],
  [3,303.92,1.262,3,'greens'],
  [3,396.28,1.189,0,'grain'],
  [3,583.64,1.255,4,'timber'],
  [3,685.74,1.331,2,'casks'],
  [3,765.213,1.276,0,'timber'],
  [4,393,1.284,2,'timber'],
  [4,154,1.323,0,'casks'],
  [5,3.44,1.393,0,'grain'],
  [6,21.11,1.243,2,'casks'],
  [6,123.67,1.308,0,'grain'],
  [6,251.45,1.227,4,'timber'],
  [6,347.27,1.296,1,'greens'],
  [7,46.3,1.346,2,'greens'],
  [8,34,1.31,1,'grain'],
  [9,76,1.336,0,'greens'],
  [10,53,1.366,2,'casks'],
  [10,287,1.39,4,'grain'],
  [11,319,1.321,3,'grain'],
  [11,589,1.34,1,'casks'],
  [11,1033,1.28,4,'timber'],
  [12,109,1.339,0,'casks'],
  [12,485,1.29,1,'grain'],
  [13,64,1.36,2,'greens'],
  [13,406,1.32,1,'grain'],
  [14,211,1.315,3,'greens'],
  [14,767,1.35,2,'greens'],
  [14,1491,1.28,0,'casks'],
  [15,278,1.32,2,'grain'],
  [15,864,1.344,0,'casks'],
  [6,410.621,1.249,3,'grain'],
  [16,54,1.344,4,'casks'],
  [16,211,1.293,0,'grain'],
  [16,383,1.369,2,'greens'],
  [17,1.45,1.236,3,'timber'],
  [lanes.indexOf(brewers),2.3,1.237,4,'casks'],
  [lanes.indexOf(brewers),189,1.342,2,'timber'],
  [lanes.indexOf(brewers),327,1.268,1,'casks']
]

// Both animals face the hitching rail along the stable wall.
export const stable=[[16.35,45.89,2],[16.27,51.57,4]]
function atRest(scene:T.Scene){
  const keep=stable.map(([u,d,coat])=>{
    const horse=draught(coat),{root}=horse
    const location=court(u,d)
    root.position.set(location[0],0,location[1])
    root.rotation.y=-mailAngle
    under(root,0,0,2.978,1.35)
    const tie=line(root,3,.011)
    tie.points[2].set(18.14-u,1.106,.371)
    scene.add(root)
    return {horse,tie,location}
  })
  return (t:number,p:P)=>{
    for(const {horse,tie,location} of keep){
      const distance=dist(location,p)
      horse.root.visible=distance<76
      if(!horse.root.visible)continue
      const x=p[0]-location[0],z=p[1]-location[1]
      const look=(sin(mailAngle)*x-cos(mailAngle)*z)*clamp(2-distance*.38,0,1)
      horse.update(t,0,0,distance,0,look)
      if(distance>36)continue
      const {head,neck,body}=horse
      head.updateMatrix()
      neck.updateMatrix()
      body.updateMatrix()
      const [a,b,c]=tie.points
      a.set(.206,-.354,.118).applyMatrix4(head.matrix).applyMatrix4(neck.matrix).applyMatrix4(body.matrix)
      b.lerpVectors(a,c,.51)
      b.y-=.151
      tie.update(.023)
    }
  }
}

export type Obstacle={x:number;z:number;dx:number;dz:number;l:number;w:number}
function body(x:number,z:number,yaw:number,offset:number,l:number,w:number):Obstacle{
  const dx=cos(yaw),dz=-sin(yaw)
  return {x:x+dx*offset,z:z+dz*offset,dx,dz,l,w}
}
export function clearance(p:P,b:Obstacle){
  const x=p[0]-b.x,z=p[1]-b.z
  const u=Math.abs(x*b.dx+z*b.dz)-b.l,v=Math.abs(z*b.dx-x*b.dz)-b.w
  return Math.max(u,v)<0?Math.max(u,v):hypot(Math.max(0,u),Math.max(0,v))
}

// Steer against the wagon bed and the shafts separately. The shafts
// follow the horse round a corner before the hind wheels line up.
export function teams(scene:T.Scene){
  const school=riders(scene)
  const yard=atRest(scene),market=hitched(scene)
  const roads=lanes.map(circuit)
  const fleet=journeys.map(([id,d,pace,coat,goods],i)=>{
    const cart=wagon(i,coat,goods)
    cart.root.visible=false
    scene.add(cart.root)
    return {cart,road:roads[id],d,pace,speed:pace,metres:0}
  })
  const obstacles:Obstacle[]=[]
  const close:Obstacle[]=[]
  function update(time:number,dt:number,p:P,onWheel:(q:P,distance:number,speed:number,step:boolean,index:number,breath?:P)=>void,
                  onRider:PassingBeat){
    yard(time,p)
    market(time,p)
    obstacles.length=0
    close.length=0
    for(const [i,t] of fleet.entries()){
      const {road,cart,pace}=t
      let speed=pace
      // Look ahead through the bend before deciding whether to rein in.
      const here=road.position(t.d)
      const distance=hypot(here.x-p[0],here.z-p[1])
      if(distance<11){
        const {x,z,yaw,steer}=road.position(t.d+2.147)
        const along=(p[0]-x)*cos(yaw)-(p[1]-z)*sin(yaw)
        const side=(p[0]-x)*sin(yaw)+(p[1]-z)*cos(yaw)
        if(along>-.65&&Math.abs(side)<1.513){
          speed*=clamp((along-3.52)*.49,0,1)
        }
        speed*=1-.56*Math.abs(steer)
      }
      for(const front of fleet){
        if(front.road!==road||front===t)continue
        const gap=(front.d-t.d+road.length)%road.length
        speed*=clamp((gap-8)*.215,0,1)
      }
      t.speed+=clamp(speed-t.speed,-dt*2.39,dt*.836)
      t.metres+=t.speed*dt
      t.d=(t.d+t.speed*dt)%road.length
      cart.root.visible=distance<94
      if(!cart.root.visible)continue
      const {x,z,yaw,steer}=road.position(t.d)
      cart.root.position.set(x,footing([x,z]),z)
      cart.root.rotation.y=yaw
      const bed=body(x,z,yaw,.035,1.39,.971)
      const horse=body(x+.976*cos(yaw),z-.976*sin(yaw),yaw+steer,1.947,1.598,.487)
      obstacles.push(bed,horse)
      if(distance<16)close.push(bed,horse)
      // Let the horse notice a passer-by ahead of the shafts. Ease its
      // attention away again as the person falls behind the shoulder.
      const dx=p[0]-horse.x,dz=p[1]-horse.z
      const ahead=horse.dx*dx+horse.dz*dz
      const look=(horse.dz*dx-horse.dx*dz)*T.MathUtils.smoothstep(ahead,-1.7,.85)
        *(1-T.MathUtils.smoothstep(distance,8,11))
      const step=cart.update(time,dt,Math.max(0,distance-2.45),t.metres,t.speed,steer,look)
      if(distance<40){
        const breath=snuffleAge(time,i)<snuffleAge(time-dt,i)
        onWheel([horse.x,horse.z],distance,t.speed,step,i,
          breath?[horse.x+horse.dx*1.24,horse.z+horse.dz*1.24]:undefined)
      }
    }
    school(time,dt,p,obstacles,close,onRider)
  }

  function separate(p:P,boxes=close){
    for(const b of boxes){
      if(clearance(p,b)>=.358)continue
      const x=p[0]-b.x,z=p[1]-b.z
      const u=x*b.dx+z*b.dz,v=z*b.dx-x*b.dz
      let a=u-clamp(u,-b.l,b.l),s=v-clamp(v,-b.w,b.w)
      const d=hypot(a,s)
      if(d<.0001){
        if(Math.abs(u)-b.l>Math.abs(v)-b.w)a=(u<0?-1:1)*(b.l+.359)-u
        else s=(v<0?-1:1)*(b.w+.359)-v
      }else{
        const amount=.359/d-1
        a*=amount
        s*=amount
      }
      p=move(p,a*b.dx-s*b.dz,a*b.dz+s*b.dx)
    }
    return p
  }

  // Start sidestepping several strides before the meeting. Use the
  // walker's previous side to avoid changing course halfway past a cart.
  function pass(p:P,last:P){
    let target=p
    for(const b of obstacles){
      const x=p[0]-b.x,z=p[1]-b.z
      const u=x*b.dx+z*b.dz,v=z*b.dx-x*b.dz
      if(Math.abs(u)>b.l+3.68||Math.abs(v)>b.w+.633)continue
      const old=(last[1]-b.z)*b.dx-(last[0]-b.x)*b.dz
      const side=Math.abs(old)>.31?old:v
      const shift=((side<0?-1:1)*(b.w+.624)-v)*clamp((b.l+3.68-Math.abs(u))*.38,0,1)
      const offset=move(p,-b.dz*shift,b.dx*shift)
      if(dist(p,offset)>dist(p,target))target=offset
    }
    return target
  }

  function arm(p:P,dx:number,dz:number,limit:number,slope:number){
    if(close.length){
      for(let d=.24;d<limit;d+=.18){
        const q:P=[p[0]+dx*d,p[1]+dz*d]
        if(1.28+d*slope<2.667&&close.some(b=>clearance(q,b)<.133))return Math.max(.18,d-.16)
      }
    }
    return limit
  }
  function stand(box:Obstacle){
    obstacles.push(box)
    close.push(box)
  }
  return {update,arm,pass,separate,fleet,obstacles,stand}
}
