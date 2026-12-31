import {standingHorse} from '../footpaths'
import type {MountedBeat} from '../hoof'
import type {Scene,Group} from 'three'
import {dist,type P} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides,Work} from '../mason'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {horseBox,mount,sand} from '../rider'
import {clearance,type teams} from '../teams'
import {bridge,prop} from '../world'
import {ridingHorse} from './bridle'
import {posts,type Post} from './plan'

const {sin,cos,PI}=Math

function rail(parent:Group,{f,origin}:Post,h:number){
  const w=new Work()
  const oak=0x66503a,gold=0xdaba7d,green=0x2d4643,iron=0x3e3730
  for(const s of sides){
    const u=s*1.173
    w.wood.post(oak,f.point(u,-1.26),h-.162,h+1.287,.116,.089,8)
    w.iron.post(iron,f.point(u,-1.26),h+1.172,h+1.26,.097,.097,8)
    for(let i=0;i<18;i++){
      const end=(a:number)=>f.pos(u+.074*cos(a*PI/9),h+.921+.087*sin(a*PI/9),-1.153)
      rod(w.iron,iron,end(i),end(i+1),.012,4)
    }
  }
  w.wood.box(oak,f,0,h+1.081,-1.26,2.994,.161,.147)
  w.wood.box(green,f,0,h+1.082,-1.174,1.437,.303,.055)
  for(const s of sides)w.wood.box(gold,f,0,h+1.082+s*.129,-1.141,1.403,.011,.016)
  lettering(w.iron,gold,f,0,h+1.011,-1.135,'RIDEHESTE',.137,1.34)
  prop(rectangle(f,0,-1.249,3.028,.24))
  w.finish(parent,'Rideheste',origin,124)
}

export function ridingSchool(scene:Scene,areas:Group,traffic:ReturnType<typeof teams>){
  const stock=posts.map(home=>{
    const horse=ridingHorse(home)
    standingHorse(()=>horseBox(...horse.pos,PI/2-horse.angle))
    const rider=mount(20,home.colour)
    scene.add(rider.root)
    rail(areas,home,horse.ground)
    return {horse,rider,kick:sand(scene,rider)}
  })
  type Entry=typeof stock[number]
  let current:Entry|undefined
  let parked:Entry|undefined
  let blockedUntil=0
  const head:P=[0,0],tail:P=[0,0]
  const passing=[head,tail]

  // Horses left in the street remain where the rider got down. A
  // deliberate map jump puts the last horse back at its own rail.
  function reset(){
    current?.horse.returnToRail()
    parked?.horse.returnToRail()
    current=parked=undefined
    blockedUntil=0
  }
  function nearby(p:P){
    return stock.find(({horse})=>dist(p,horse.pos)<3.54)
  }
  function board(p:P){
    const next=nearby(p)
    if(!next)return
    if(parked&&parked!==next)parked.horse.returnToRail()
    parked=undefined
    current=next
    return next.horse
  }
  function blocked(p:P){
    return traffic.obstacles.some(b=>clearance(p,b)<.383)
  }
  function dismount(clock:number){
    const p=current?.horse.getDown(blocked)
    if(!p){
      blockedUntil=clock+1.7
      return
    }
    parked=current
    current=undefined
    blockedUntil=0
    return p
  }
  function update(clock:number,dt:number,p:P,go:number,turn:number,fast:boolean,first:boolean,
                  hoof:(beat:MountedBeat)=>void){
    for(const entry of stock){
      if(entry===current)continue
      const {horse,rider}=entry
      const {pos:[x,z],ground,angle}=horse
      const d=dist(horse.pos,p)
      const root=rider.root
      root.visible=d<112
      entry.kick(clock,0,d)
      if(!root.visible)continue
      root.position.set(x,ground,z)
      root.rotation.set(0,PI/2-angle,0)
      rider.update(clock+x,0,0,d,0,.224*sin(clock*.659+z),false)
      if(d<15)traffic.stand(horseBox(x,z,root.rotation.y))
    }
    if(!current)return
    const {horse,rider}=current
    const held=horse.advance(dt,go,turn,fast,blocked)
    const {pos,angle,ground,metres,steer,speed,grade,trotting,galloping}=horse
    const [x,z]=pos
    rider.root.visible=true
    rider.root.position.set(x,ground,z)
    rider.root.rotation.set(0,PI/2-angle,grade,'YXZ')
    rider.actor.layers.enable(0)
    if(first)rider.actor.layers.disable(0)
    const soft=(x< -916||z< -1674||x>1100&&z>749)&&!bridge(pos)
    rider.update(clock,metres,speed,first?1.4:2.9,steer,0,true,trotting,galloping,
      (left,front,fraction)=>hoof({left,front,trot:trotting,soft,gallop:galloping,late:dt*fraction}))
    current.kick(clock,soft?speed:0,1)
    const dx=sin(angle),dz=-cos(angle)
    head[0]=x+1.38*dx;head[1]=z+1.38*dz
    tail[0]=x-.84*dx;tail[1]=z-.84*dz
    const phase=rider.phase*2*PI
    const bob=Math.min(1,speed)*((1-galloping)*cos(2*phase+.86)*(.016+.017*trotting)+
      galloping*.039*cos(phase-.7))
    return {pos,heading:angle,ground,held,bob,galloping}
  }
  return {update,board,dismount,reset,nearby,
    get horse(){return current?.horse},
    get body(){return current?passing:undefined},
    get dismountWarningUntil(){return blockedUntil},
    hideRider(){current?.rider.actor.layers.disable(0)}
  }
}
