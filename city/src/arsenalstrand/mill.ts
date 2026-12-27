import {Group} from 'three'
import {draught} from '../draught'
import {Activity} from '../exercits/activity'
import {hemp,iron,oak,pine,tar,yaw} from '../fladen/kit'
import {Batch,dist,type P,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {metal,timber} from '../siding'
import {beam} from '../timbers'
import {line,under} from '../wain'
import {deck} from './barge'
import {drive} from './ladder'
import {millMotion,radius,secondLead,teamCentre as centre} from './motion'
import {hull} from './plan'
import {rake} from './rake'

const {PI,sin,cos}=Math

function sweep(parent:Group){
  const shaft=new Group()
  shaft.position.set(centre,deck,0)
  parent.add(shaft)
  const b=new Batch(),m=new Batch()
  b.post(oak,[0,0],-.021,2.824,.231,.182,10)
  for(const y of [.098,.817,1.161,1.945,2.631])
    m.post(iron,[0,0],y,y+.102,.255-y*.016,.255-y*.016,10)
  const team=sides.map((s,i)=>{
    const horse=draught(i?2:3,true,'walk')
    horse.root.position.set(0,0,s*radius)
    horse.root.rotation.y=i?0:PI
    under(horse.root,0,0,2.781,1.147)
    shaft.add(horse.root)
    const rear=-1.569*s,z=radius*s
    beam(b,pine,[0,1.031,0],[rear,.754,z],.146,.184)
    beam(b,tar,[rear,.75,z-.53],[rear,.75,z+.53],.112,.106)
    rod(m,iron,[-.216*s,.983,.317*s],[rear,.773,z-.448*s],.023)
    for(const d of sides){
      const offset=s*d*.37
      beam(b,0x684329,[rear,.747,z+offset],[.512*s,1.112,z+offset*.94],.028,.051,.003)
      rod(m,iron,[rear,.762,z+offset-.053],[rear,.762,z+offset+.053],.078,7)
    }
    const a:V=[0,2.018,0],u:V=[rear,.821,z]
    rod(b,hemp,a,u,.018)
    return {s,horse,rein:line(shaft,5,.013)}
  })
  b.mesh(shaft,timber,true)
  m.mesh(shaft,metal,true)
  return (time:number,travel:number,speed:number,range:number,step?:(p:P)=>void)=>{
    shaft.rotation.y=travel/radius
    for(const {s,horse,rein} of team){
      if(horse.update(time,travel+(s>0?secondLead:0),speed,range,.282)&&step){
        const a=shaft.rotation.y
        step(hull.point(centre+s*radius*sin(a),-s*radius*cos(a)))
      }
      const {head,neck,body}=horse
      head.updateMatrix()
      neck.updateMatrix()
      body.updateMatrix()
      const [a,b,c,d,e]=rein.points
      a.set(.118*s,1.926,.128*s)
      e.set(.194,-.311,-.123).applyMatrix4(head.matrix).applyMatrix4(neck.matrix).applyMatrix4(body.matrix)
      e.set(s*e.x,e.y,s*(radius+e.z))
      b.lerpVectors(a,e,.25).y-=.101
      c.lerpVectors(a,e,.5).y-=.138
      d.lerpVectors(a,e,.75).y-=.101
      rein.update(.003)
    }
  }
}

export function horseMill(parent:Group){
  const root=new Activity('Søbaggen · Hestegang')
  root.position.set(hull.x,0,hull.z)
  root.rotation.y=-yaw(hull)
  parent.add(root)
  const turn=sweep(root),chain=drive(root),spread=rake(root)
  const here=hull.point(centre,0)
  let last=-1
  return (time:number,eye:P,step:(p:P)=>void)=>{
    const range=dist(eye,here)
    root.visible=range<149
    if(!root.visible||range>43&&time-last<.094)return
    const hear=range<30&&time-last<.18
    last=time
    const motion=millMotion(time)
    turn(time,motion.travel,motion.speed,range,hear?step:undefined)
    chain(time,motion,range)
    spread(time,eye,motion.release)
  }
}
