import type {Group} from 'three'
import {Batch,frame,random,type P,type V} from './geometry'
import {solid} from './materials'
import type {sweepMotion} from './sweepMotion'

// At the foot of the steps on the first corner in Løvstræde. Leave
// enough space for the pull of the broom as well as the woman's feet.
export const doorstep:P=[-147.761,-279.988]
export const brushAngle=-.671
const step=frame(doorstep,Math.cos(brushAngle),-Math.sin(brushAngle))
export const brushAt=(x:number,z:number)=>step.point(x,-z)
export const sweptArea=brushAt(.314,.801)

export function sweepings(parent:Group){
  const seed=random(2784)
  const chaff=[0xbaa169,0x765d32,0xc0a575,0x857149,0x9b815b,0x5b4835]
  function straw(count:number,spread:number){
    const bits=new Batch()
    for(let i=0;i<count;i++){
      const colour=chaff[i%chaff.length]
      const x=(seed()+seed()-1)*spread,z=(seed()+seed()-1)*spread*.64
      const y=.009+seed()*.019
      const a=seed()*Math.PI,l=.012+seed()**2*.074,w=.002+seed()*.005
      const c=Math.cos(a),s=Math.sin(a)
      const p:V=[x-l*c,y*.74,z-l*s],q:V=[x+l*c,y+.009,z+l*s]
      bits.tri(colour,p,q,[x+w*s,y+.013,z-w*c])
      bits.tri(colour,q,p,[x-w*s,y-.005,z+w*c])
    }
    return bits.mesh(parent,solid,false)!
  }
  const pile=straw(94,.197),loose=straw(16,.097)
  pile.position.set(-.163,0,.643)
  return ({load,x,z,progress}:ReturnType<typeof sweepMotion>)=>{
    loose.visible=load>.018
    if(!loose.visible)return
    loose.position.set(x-.087-load*.04,load*.025,z-.042)
    loose.rotation.set(-.265*load,progress*1.1,.473*load)
    loose.scale.setScalar(Math.min(1,load*3.2))
  }
}
