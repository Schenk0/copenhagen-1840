import type {Group} from 'three'
import {promenade} from '../company'
import {under} from '../contact'
import {box,performer,piece,smooth,staging} from '../gadeliv/stage'
import {frame,type V} from '../geometry'
import {school} from '../nyboder/site'
import {shapeFingers} from '../posture'

const {sin,cos,atan2}=Math
const place=school[0].f.point

// The two wings of the school flank Gåsegade. Arrivals can still walk
// the length of the street past the children gathered at the sunny wall.
function arrivals(){
  promenade([place(3,9.12),place(17,8.74),place(32,8.23),place(47,9.78),place(54,10.64),
    place(56.56,13.21),place(53,15.77),place(29,15.98),place(14,14.432),place(3,14.104),
    place(.67,11.86)],104,[
    {at:3.978,clothes:[19,19]},{at:29.221,clothes:[19]},{at:50.87,clothes:[3,19]},
    {at:66.514,clothes:[19,19],pause:[76,5.697]},{at:87.18,clothes:[5]}
  ])
}

function reader(root:Group){
  return piece(root,b=>{
    box(b,0x523020,0,0,0,.033,.036,.246)
    for(const s of [-1,1]){
      const p=(u:number,z:number,r=0):V=>[s*u,.007+u*.205+r,z]
      const page=(c:number,l:number,r:number,a:number,d:number,y:number)=>
        b.quad(c,p(l,a,y),p(l,d,y),p(r,d,y),p(r,a,y))
      page(0x773b24,0,.187,-.121,.121,-.016)
      page(0xedd9ad,.002,.181,-.115,.115,.008)
      for(const z of [-.115,.115]){
        b.quad(0xb5905d,p(0,z,.008),p(0,z,-.016),p(.181,z,-.016),p(.181,z,.008))
      }
      b.quad(0xc9a66c,p(.181,-.115,.008),p(.181,.115,.008),p(.181,.115,-.016),p(.181,-.115,-.016))
      for(let i=0;i<15;i++){
        const z=-.08+i*.011
        page(0x83684b,.022,.148+.011*sin(8*i),z,z+.002,.0083)
      }
    }
  })
}

// Stagger ages and sightlines. At each call the master looks up from
// the same book, waits for one child to answer, then continues reading.
const pupils=[
  [-1.792,1.146,.681],[-1.095,2.056,.843],[-.037,2.347,.722],
  [.891,1.586,.783],[1.958,1.247,.714],[1.695,2.814,.89],[-1.638,2.998,.874]
]
const order=[3,0,5,2,6,1,4],verse=5.61

export function lesson(parent:Group){
  arrivals()
  const p=place(38.182,2.693),a=place(39.557,5.46)
  const yaw=atan2(a[0]-p[0],a[1]-p[1])
  const f=frame(p,cos(yaw),-sin(yaw)),at=(x:number,z:number)=>f.point(x,-z)
  const {root,occupy,cue,finish}=staging(parent,{p,yaw,f,at},'Drengene i Gaasegade')
  const master=performer(root,2,1)
  const book=reader(root),flex=shapeFingers(master.pose,false,false)
  under(root,0,0,.859,.674)
  occupy(0,0,.426,.362)
  cue((t,d)=>{
    const part=t%verse,i=order[Math.floor(t/verse)%order.length]
    const [x,z]=pupils[i],look=atan2(x,z)
    const call=smooth(part,.43,1.218)-smooth(part,3.911,4.817)
    const ask=smooth(part,.757,1.563)-smooth(part,2.37,3.228)
    const {head,chest,spine,pelvis}=master.pose
    pelvis.bone.position.y=.914+.006*sin(2.46*t)
    head.bone.rotation.set(.557-.448*call+.043*sin(8*t)*ask,look*call*.784,.033*sin(t))
    chest.bone.rotation.y=.164*call*look
    spine.bone.rotation.x=.063-.046*call
    const high=1.191+.015*sin(1.775*t)-.082*call
    book.position.set(.085,high,.39)
    book.rotation.x=-.521+.191*call
    master.grasp(1,.205,high-.012,.369,-1.908,-.249,.979)
    master.grasp(0,-.041+ask*(-.196+.237*look),high+.069+.227*ask,.341+.181*ask,-1.656,.624-.713*ask,-.578)
    for(const [j,{s}] of master.pose.sides.entries())master.plant(j,.132*s,.093,.083*s,0,.181*s,1)
    if(d<9)flex(t,.073,.226*ask)
    master.expression(t,d,.164+.317*call,ask)
  })
  for(const [i,[x,z,k]] of pupils.entries()){
    const {actor,grasp,plant,pose,expression}=performer(root,19,6+i%3,k)
    const fingers=shapeFingers(pose,false,false)
    const {chest,head,spine,pelvis,hat}=pose
    actor.position.set(x,0,z)
    actor.rotation.y=atan2(-x,-z)+.146*cos(i*4.143)
    const build=.99+.103*sin(2.42*i)
    actor.scale.x*=build
    actor.scale.z*=build
    head.bone.scale.set((1+.08*cos(i*1.84))/build,1+.067*sin(i*3.943),1/build)
    hat.bone.rotation.set(-.04+.067*sin(i*1.612),.112*cos(i*2.114),.143*cos(i*1.322))
    hat.bone.scale.set(1+.084*sin(i),1+.176*cos(i),.989+.083*sin(i*1.218))
    under(root,x,z,.714,.581)
    occupy(x,z,.312,.289)
    cue((time,d)=>{
      const part=time%verse,t=time+i*2.561
      const next=order[Math.floor(time/verse)%order.length]
      const say=i===next?smooth(part,1.612,2.232)-smooth(part,3.49,4.194):0
      const turn=i===next?0:Math.sign(x-pupils[next][0])*(smooth(part,1.866,2.45)-smooth(part,3.211,3.954))
      const weight=.52+.47*sin(1.321*t)
      pelvis.bone.position.set(.024*cos(1.78*t),.909+.017*weight+.011*say,-.022)
      spine.bone.rotation.set(.058-.092*say,.086*turn,.032*sin(1.781*t))
      chest.bone.rotation.z=-.041*cos(1.97*t)
      head.bone.rotation.set(-.112-.036*say+.047*sin(t*2.13)+.043*say*cos(time*11.09),
        .145*sin(1.76*t)+.389*turn,.071*cos(t*.829))
      for(const [j,{s}] of pose.sides.entries()){
        plant(j,s*.118,.093,s*.097*cos(i),0,s*(.214+.084*cos(i)),1)
        const lift=j===i%2?say:0
        if((i===4||i===5)&&j!==i%2){
          grasp(j,.18*s,.961+.049*weight,-.145,.241,-.79*s,-.534*s)
          continue
        }
        const rest=i%3===0?.911:i===2?.478:0
        const y=.836+.038*weight+.267*rest
        grasp(j,s*(.291-.198*rest+.105*lift),y+(1.924-y)*lift,.116+.242*rest+.087*lift,
          -.213-1.339*rest-(2.517-1.339*rest)*lift,-.102*s,.085*s)
      }
      if(d<9)fingers(t,.126,.31*say)
      expression(t,d,.183+.382*weight,.813*say)
    })
  }
  return finish()
}
