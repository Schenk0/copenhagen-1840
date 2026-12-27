import {Euler,Group,MathUtils,MeshStandardMaterial,Quaternion,Vector3} from 'three'
import type {armature} from '../costume'
import {Batch,frame,type V} from '../geometry'
import {reaching} from '../handwork'
import {rod} from '../moulding'

const {cos,sin,exp,PI}=Math
const smooth=MathUtils.smoothstep
const local=frame([0,0],1,0)

function hoop(b:Batch,c:number,r:number,y:number,gauge:number,cross=false){
  function at(i:number):V{
    const x=r*sin(i*PI/8),h=y+r*cos(i*PI/8)
    return cross?[0,h,x]:[x,h,0]
  }
  for(let i=0;i<16;i++)rod(b,c,at(i),at(i+1),gauge,5)
}

function bunch(root:Group){
  const metal=new MeshStandardMaterial({vertexColors:true,metalness:.63,roughness:.364})
  metal.userData.actor=true
  const loop=new Batch()
  hoop(loop,0x967349,.064,0,.0054)
  rod(loop,0x674228,[-.031,.063,0],[.031,.063,0],.011)
  const handle=loop.mesh(root,metal)!
  handle.name='Nøgler ved Dosseringen'
  handle.layers.enable(1)
  const wards=[.137,.18,.148,.206].map((length,i)=>{
    const b=new Batch(),c=[0x897353,0x7e7463,0x5c5143,0xc19656][i]
    hoop(b,c,.022,-.016,.005,true)
    rod(b,c,[0,-.034,0],[0,-length,0],.0067)
    for(const y of [-.047,-length+.034])rod(b,c,[0,y,0],[0,y-.012,0],.0096)
    b.box(c,local,.011,-length+.016,0,.022,.024,.009)
    for(let k=0;k<2;k++)b.box(c,local,.025,-length+.007+k*.016,0,.015-i*.001,.009,.01)
    const key=b.mesh(handle,metal)!
    key.layers.enable(1)
    key.rotation.order='ZXY'
    const a=(i-1.5)*.341
    key.position.set(.064*sin(a),-.064*cos(a),0)
    return key
  })
  return {handle,wards}
}

// A hand checks the longest bit, then lets it swing back into the bunch.
// The free hand follows the bit itself through the turn.
export function keys(root:Group,pose:ReturnType<typeof armature>){
  const {handle,wards}=bunch(root),grip=reaching(pose)
  const {head,chest,spine}=pose
  const palm=new Vector3(),bit=new Vector3(),wrist=new Euler(),handPose=new Quaternion()
  const resting=new Quaternion().setFromEuler(new Euler(-.459,-.128,0))
  return (time:number)=>{
    const t=time%10.16
    const lift=smooth(t,.861,2.553)*(1-smooth(t,6.45,7.96))
    const hold=smooth(t,1.43,2.672)*(1-smooth(t,5.758,6.783))
    const turn=smooth(t,2.762,3.546)*(1-smooth(t,5.352,6.016))
    const look=smooth(t,4.323,4.943)*(1-smooth(t,5.636,6.201))
    const release=Math.max(t-6,0)
    const sway=.05*sin(time*2.114)+.024*sin(time*5.451)
    spine.bone.rotation.set(.099+.096*lift,-.164+.27*lift,.026*sin(time*1.6))
    chest.bone.rotation.set(.025+.074*hold,.197-.221*lift,-.039*hold)
    head.bone.rotation.set(.051+.335*lift-.521*look,-.175+.247*lift+.491*look+.115*sin(time*1.48),-.097*turn)
    handle.position.set(-.217+.119*lift,.826+.436*lift+.012*sin(2.2*time),.206+.233*lift+.022*turn)
    handle.rotation.set(.089*lift,-.245+.49*turn,.042*lift+sway)
    for(const [i,key]of wards.entries()){
      const flick=i===3?.274*exp(-release*3.48)*sin(release*11.4):0
      key.rotation.set(.161*sin(time*3.76+i)*(.68-.45*turn),.169*(i-1.5),
        (i-1.5)*.081+.062*sin(time*4.169+i*.32)+(i===3?1.212*turn:0)+flick)
    }
    palm.set(0,.063,0).applyQuaternion(handle.quaternion).add(handle.position)
    // Let the hand roll around the ring as it rises to shoulder height.
    handPose.setFromEuler(wrist.set(-.907-1.719*lift+.109*turn,PI/2,0)).premultiply(handle.quaternion)
    grip(0,palm,handPose)
    const key=wards[3]
    bit.set(0,-.148,0).applyQuaternion(key.quaternion).add(key.position)
      .applyQuaternion(handle.quaternion).add(handle.position)
    palm.set(.243,.829+.104*lift,.123+.148*lift).lerp(bit,hold)
    handPose.setFromEuler(wrist.set(-PI/2,0,-.415+.763*turn))
      .premultiply(key.quaternion).premultiply(handle.quaternion).slerp(resting,1-hold)
    grip(1,palm,handPose)
    const hand=pose.sides[1]
    hand.knuckle.bone.rotation.z=-.233-.518*hold
    hand.tips.bone.rotation.z=-.303-.381*hold
  }
}
