import {Group,Vector3} from 'three'
import {performer,piece,smooth,unit} from '../gadeliv/stage'
import type {V} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {blows} from './rhythm'
import {boardN,strikeN,strikeX,table,workerX} from './site'

const {PI,sin,cos}=Math
export const wet=table+.059

// A short handle and a blade broader at the far end. Cut a rosette
// and two fine rows of notches on the back of the bat.
function paddle(parent:Group){
  return piece(parent,b=>{
    const point=(x:number,y:number,d:number):V=>[x,y,d]
    const profile=[
      [-.067,.023],[-.038,.017],[.078,.019],[.099,.028],[.131,.062],[.371,.079],[.397,.062]
    ]
    for(let i=0;i<profile.length;i++){
      const [d,w]=profile[i]
      if(i===0||i===profile.length-1)
        b.quad(0x875531,point(-w,-.017,d),point(-w,.017,d),point(w,.017,d),point(w,-.017,d))
      if(!i)continue
      const [a,u]=profile[i-1]
      for(const s of [-1,1]){
        b.quad(0xb78a58,point(-u,s*.017,a),point(u,s*.017,a),point(w,s*.017,d),point(-w,s*.017,d))
        b.quad(0x8e592d,point(s*u,-.017,a),point(s*u,.017,a),point(s*w,.017,d),point(s*w,-.017,d))
      }
    }
    const p=(a:number,r:number)=>unit.pos(cos(a)*r,.0176,-.253+r*sin(a))
    for(let i=0;i<18;i++){
      const a=i*PI/9
      const u=p(a,.045),v=p(a+PI/9,.045)
      rod(b,0x71442b,u,v,.002,3)
      b.tri(i%2?0x714227:0xcfa26b,p(0,0),p(a,i%2?.014:.041),p(a+PI/9,i%2?.041:.014))
      const q=.156+.011*i
      for(const s of [-1,1]){
        const x=s*(.038+.067*q)
        b.tri(0x764933,point(x,.0176,q),point(x+.009*s,.0176,q-.004),point(x+.009*s,.0176,q+.004))
      }
    }
  })
}

export function washer(root:Group){
  const {actor,grasp,plant,pose,expression}=performer(root,17,0)
  const {pelvis,spine,chest,head,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(workerX,0,-boardN)
  actor.rotation.y=PI/2
  under(actor,0,0,.837,.846)
  const bat=paddle(root)
  bat.name='Banketærskelen'
  const hand=new Vector3()
  return (time:number,t:number,d:number)=>{
    let swing=0
    for(const beat of blows){
      const u=t-beat
      const power=beat===blows[0]||beat===blows[3]||beat===blows[6]?1:.787
      swing+=power*(smooth(u,-.516,-.196)-smooth(u,-.161,0))
              +.067*(smooth(u,.009,.061)-smooth(u,.067,.196))
    }
    const glance=smooth(t,2.411,2.827)-smooth(t,3.11,3.476)
    const tug=smooth(t,5.5,6.113)-smooth(t,6.214,6.687)
    const sway=.013*sin(time*1.537)
    pelvis.bone.position.set(.033+sway,.819+.039*swing,-.051)
    spine.bone.rotation.set(.473-.159*swing-.137*glance,.089-.224*swing,.042)
    chest.bone.rotation.set(.223-.068*swing,-.17*swing,.012)
    head.bone.rotation.set(.128-.386*glance,.211-.176*swing-.831*glance,-.04+sway)
    for(const [i,{s}]of sides.entries())plant(i,.143*s,.093,-.126*s,0,.252*s,1)

    hand.set(strikeN-boardN-.081*swing,wet+.017+.394*swing,strikeX-workerX-.341-.154*swing)
    bat.position.copy(hand).applyQuaternion(actor.quaternion).add(actor.position)
    bat.quaternion.copy(actor.quaternion)
    bat.rotateX(-1.082*swing)
    bat.rotateZ(-.201*swing)
    grasp(0,hand.x,hand.y,hand.z,-1.418-.573*swing,.104,-.365)
    grasp(1,.246,wet+.052+.044*tug,.557-.046*tug,-1.107,-.096,1.06)
    if(d<9)fingers(time,0,0)
    expression(time+.316,d,.074+.206*glance,.346+.521*glance)
  }
}
