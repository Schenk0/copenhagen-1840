import {Group} from 'three'
import {Activity} from '../exercits/activity'
import {performer,piece} from '../gadeliv/stage'
import {along,dist,type Batch,type P,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {rod} from '../moulding'
import {metal} from '../siding'
import {chains,crown,horse} from './site'

const {sin,cos,PI}=Math
const span=along(chains[3],chains[0]),bay=dist(chains[3],chains[0])/6
const midpoint=span.point(3.5*bay,0),radius=bay/2-.151
const drop=.423,height=.764,size=.757

// The boy’s weight pulls the slack chain into two straight lengths.
// Alternate the planes of the links as on the unloaded chains.
function links(b:Batch){
  for(const s of [-1,1]){
    for(let i=0;i<20;i++){
      const pt=(j:number):V=>{
        const a=j*PI/5,t=(i+.5+.664*cos(a))/20,h=.028*sin(a)
        return [s*radius*t,drop*(t-1)+(i%2?h:0),i%2?0:h]
      }
      for(let k=0;k<10;k++)rod(b,i%2?0x514b44:0x393631,pt(k),pt(k+1),.01,5)
    }
  }
}

// Politivennen, 18 April 1835, pp. 250–51. The writer also reports
// earlier crowds at a funeral. Only the everyday play is staged here.
export function chainGame(parent:Group){
  const root=new Activity('Drengene ved Jernkæderne')
  root.position.set(midpoint[0],crown,midpoint[1])
  root.rotation.y=-Math.atan2(span.dz,span.dx)
  parent.add(root)
  const pivot=new Group()
  pivot.position.y=height
  root.add(pivot)
  piece(pivot,links,metal)
  const {pose,plant,grasp,expression}=performer(root,19,3,size)
  const {pelvis,spine,chest,head}=pose
  const pt=horse.point
  onDuty(pt(-7.071,-2.875),midpoint,19,'watch')
  onDuty(pt(-7.47,1.297),pt(-7.29,2.38),19,'talk')
  onDuty(pt(-7.29,2.38),pt(-7.47,1.297),19,'talk')

  return (time:number,eye:P)=>{
    const d=dist(midpoint,eye)
    root.visible=d<142
    if(!root.visible)return
    const phase=time*Math.sqrt(9.81/drop)
    const a=sin(phase)*(.271+.124*sin(time*.737))
    pivot.rotation.x=-a
    const z=drop*sin(a)/size
    const y=(height-drop*cos(a))/size
    pelvis.bone.position.set(0,y+.105,z+.026)
    pelvis.bone.rotation.set(.017,.01,0)
    spine.bone.rotation.set(.064-.397*a,.046*sin(time),.016)
    chest.bone.rotation.set(.058-.175*a,.083*sin(1.43*time),.031)
    head.bone.rotation.set(-.088+.301*a,.536*sin(.947*time),.046)
    for(const [i,{s,hem}] of pose.sides.entries()){
      // Keep the grips at fixed distances along each half of the chain.
      const offset=.239,depth=drop*(1-offset*size/radius)
      grasp(i,s*offset,(height-depth*cos(a))/size,depth*sin(a)/size,-.183,0,s*.168)
      plant(i,s*.154,.109+.118*(a+.313),.486+z+.331*a+.069*s,-.11-a*.218,.147*s,1)
      hem.bone.rotation.x=-1.24
    }
    expression(time,d,.63+.182*sin(phase),.543)
  }
}
