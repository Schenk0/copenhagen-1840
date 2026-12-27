import {DoubleSide,Euler,Group,MathUtils,MeshStandardMaterial,Quaternion,Vector3} from 'three'
import {line} from '../cord'
import type {armature} from '../costume'
import {Batch} from '../geometry'
import {reaching} from '../handwork'
import {rod} from '../moulding'
import {deck,hawser,lineHand,shed,workingAngle} from './site'

const {sin,cos}=Math
const smooth=MathUtils.smoothstep

// Bind the eye of the line with tightly wound twine. One firm tug tests
// the binding before the two hands come together and turn the ends over.
function eye(root:Group){
  const b=new Batch(),hemp=0xb99863
  for(let i=0;i<13;i++){
    const t=i*Math.PI*2/13,u=(i+1)*Math.PI*2/13
    rod(b,hemp,[.033*sin(t),-.061+.068*cos(t),0],
      [.033*sin(u),-.061+.068*cos(u),0],.0145,6)
  }
  for(let j=0;j<7;j++){
    const h=.025-j*.008
    rod(b,j%2?0x9e5637:0xaf633e,[0,h,0],[0,h-.008,0],.021,8)
  }
  const m=b.mesh(root,new MeshStandardMaterial({vertexColors:true,roughness:.871,userData:{actor:true}}))!
  m.layers.enable(1)
  return m
}

export function splice(root:Group,pose:ReturnType<typeof armature>){
  const flax=new MeshStandardMaterial({color:0xb78f59,roughness:.895,side:DoubleSide,userData:{actor:true}})
  const {points,update}=line(root,9,.0155,false,flax)
  const loop=eye(root),hold=reaching(pose)
  const [pin,guide]=points,pull=points[7],end=points[8]
  const [x,z]=shed.point(hawser.x,hawser.n),up=new Vector3(0,1,0)
  pin.set(-.651,.034,-.392).multiplyScalar(hawser.scale)
    .applyAxisAngle(up,hawser.turn-Math.atan2(shed.dz,shed.dx))
    .add(new Vector3(x-lineHand[0],hawser.y-deck,z-lineHand[1])).applyAxisAngle(up,-workingAngle)
  const hand=new Quaternion(),wrist=new Euler(),down=new Vector3(0,-1,0),tail=new Vector3()
  const {spine,chest,head}=pose
  return (time:number)=>{
    const t=time%8.78
    const tug=smooth(t,.611,2.273)*(1-smooth(t,4.658,6.178))
    const turn=smooth(t,2.692,3.717)*(1-smooth(t,4.338,5.396))
    const look=smooth(t,5.418,6.354)*(1-smooth(t,7.281,8.461))
    const draw=.014*sin(3.21*time)
    spine.bone.rotation.set(.218-.114*tug,.156-.238*tug,.026*sin(1.482*time))
    chest.bone.rotation.set(.055,.067-.191*look,-.043*tug)
    head.bone.rotation.set(.367+.116*tug-.531*look,-.036-.416*look+.077*sin(1.971*time),-.146*turn)
    guide.set(.113+.086*tug,1.08+.143*tug+draw,.469-.089*tug)
    pull.set(-.04-.218*tug,1.084+.173*tug-.057*turn,.384+.079*tug+.016*sin(2*time))
    end.copy(pull).add(tail.set(-.061-.037*tug,-.089+.043*tug,.038+.029*turn))
    loop.position.copy(end)
    loop.quaternion.setFromUnitVectors(down,tail.set(-.253-.315*tug,-.888,.127+.977*turn).normalize())
    loop.rotateY(-.967+.764*turn)
    // Let the spare length hang below the hands as they draw together.
    const free=.914-pin.distanceTo(guide)-end.distanceTo(pull)
    const dip=.455*Math.sqrt(Math.max(0,free*free-guide.distanceToSquared(pull)))
    for(let i=1;i<6;i++){
      const u=i/6,arc=4*u*(1-u)
      const bight=points[1+i].lerpVectors(guide,pull,u)
      bight.y-=dip*arc
      bight.z+=arc*(.024+.016*sin(3.43*time))
    }
    update(0)
    hold(1,guide,hand.setFromEuler(wrist.set(-1.327-.293*tug,-1.203-.203*tug,.037)))
    hold(0,pull,hand.setFromEuler(wrist.set(-1.363-.422*tug+.175*turn,1.255+.104*tug,.261*turn)))
    pose.sides[1].knuckle.bone.rotation.z=-.66-.273*tug
  }
}
