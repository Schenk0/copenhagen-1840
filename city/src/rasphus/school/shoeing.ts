import * as T from 'three'
import {Batch,frame,type V} from '../../geometry'
import type {armature} from '../../costume'
import {reaching} from '../../handwork'
import {rod} from '../../moulding'
import {footingPose} from '../../posture'

const {sin,cos,PI}=Math
const smooth=T.MathUtils.smoothstep
const tool=new T.MeshStandardMaterial({roughness:.571,metalness:.287,vertexColors:true,side:T.DoubleSide})
tool.userData.actor=true
const glow=new T.MeshStandardMaterial({roughness:.685,vertexColors:true,side:T.DoubleSide,emissive:0xff450b,emissiveIntensity:1.591})
glow.userData.actor=true

function hammer(root:T.Group){
  const b=new Batch(),f=frame([0,0],1,0)
  rod(b,0x855634,[0,0,-.377],[0,0,.033],.014,10)
  rod(b,0x754221,[0,0,-.381],[0,0,-.318],.016,10)
  b.box(0x584d43,f,0,.004,0,.057,.091,.064)
  b.post(0x67594b,[0,0],-.062,-.037,.03,.027,10)
  b.post(0x97836a,[0,0],-.067,-.062,.026,.03,10)
  b.box(0x756759,f,0,.054,0,.052,.026,.041)
  const o=b.mesh(root,tool)!
  o.layers.enable(1)
  return o
}

// The tong jaws grip the outside of the shoe throughout the lift.
// The two heels narrow towards their free ends.
function ironwork(root:T.Group,bar:boolean){
  const b=new Batch(),shoe=new Batch(),jaw=new T.Group()
  const at=(i:number,edge:number,y:number):V=>{
    const t=i/28,a=PI*(t*1.328-.664)
    const r=.063+edge*(.012-.003*Math.abs(t*2-1))
    return [sin(a)*r,y,.093*cos(a)+edge*.01*cos(a)-.018]
  }
  if(bar)shoe.box(0xde6324,frame([0,0],1,0),-.023,0,-.021,.194,.019,.032)
  else for(let i=0;i<28;i++){
    const c=i<5||i>23?0xc64a1a:0xff8c32
    for(const s of [-1,1]){
      const y=s*.006
      shoe.quad(c,at(i,s,y),at(i+1,s,y),at(i+1,-s,y),at(i,-s,y))
      shoe.quad(c,at(i,s,y),at(i+1,s,y),at(i+1,s,-y),at(i,s,-y))
    }
  }
  for(const s of [-1,1]){
    rod(b,0x4b3830,[.067,.01*s,-.022],[.126,.028-.006*s,-.093],.009,6)
    rod(b,0x635043,[.126,.028-.006*s,-.093],[.306,.128-.02*s,-.328],.008,6)
  }
  b.post(0x99805b,[.126,-.093],.008,.049,.015,.013)
  for(const part of [b.mesh(jaw,tool)!,shoe.mesh(jaw,glow)!])part.layers.enable(1)
  root.add(jaw)
  return jaw
}

export const forgeCycle=7.814
export const hitTimes=[.656,1.376,2.214,3.682,4.47,5.184,5.891]
export function shoeing(root:T.Group,pose:ReturnType<typeof armature>,bar=false){
  const grasp=reaching(pose),plant=footingPose(pose)
  const head=hammer(root),tong=ironwork(root,bar)
  const hold=new T.Vector3(),grip=new T.Quaternion(),tilt=new T.Euler()
  const hot=new T.MeshBasicMaterial({color:0xff9d42})
  const scale=new T.InstancedMesh(new T.OctahedronGeometry(.0042),hot,7)
  const part=new T.Object3D()
  scale.frustumCulled=false
  root.add(scale)
  return function forge(time:number){
    const t=time%forgeCycle
    let rise=0,age=2,turn=0
    for(const [i,hit] of hitTimes.entries()){
      const d=t-hit
      if(d<0){
        const lift=smooth(d,-.628,-.219)
        const drive=Math.max(0,1-(Math.max(0,d+.219)/.219)**2)
        rise=lift*drive*(i===3||i===0?1:i===5?.658:.824)
        break
      }
      age=d
      turn=sin(i*1.739)*smooth(d,.043,.156)
    }
    const show=smooth(t,2.242,2.66)*(1-smooth(t,2.752,3.221))
    const check=smooth(t,5.966,6.52)*(1-smooth(t,7.292,forgeCycle))
    const rebound=age<.161?.066*sin(age*PI/.161)*Math.exp(-age*5.12):0
    const dwell=show+check
    const {pelvis,spine,chest}=pose
    const lean=.375-.218*rise-.211*dwell+.014*sin(time)
    pelvis.bone.position.set(.019-.041*rise,.891+.023*rise,-.051)
    pelvis.bone.rotation.set(.074,-.068,.011)
    spine.bone.rotation.set(lean,-.026-.127*rise,.061*rise)
    chest.bone.rotation.set(.065,-.076-.084*rise,.039*rise)
    pose.head.bone.rotation.set(.226+.127*rise-.175*dwell,.112+.105*check+.054*cos(time*1.717),-.098*dwell)
    for(const [i,{s,hem}] of pose.sides.entries()){
      plant(i,s*.177,.093,s*.117,0,.226*s-.178,1)
      hem.bone.rotation.x=-.416+.084*rise
    }
    tong.position.set(.003+.014*turn,.821+.197*show+.349*check,.645-.015*turn-.086*dwell)
    tong.rotation.set(-.224*dwell,.082*turn-.187*dwell,-.21*check)
    hold.set(.239,.093,-.239).applyQuaternion(tong.quaternion).add(tong.position)
    grip.setFromEuler(tilt.set(.301,-.671,.159)).premultiply(tong.quaternion)
    grasp(1,hold,grip)

    head.rotation.set(-.219-1.071*rise+.184*dwell,.476-.162*rise,-.061*rise,'YXZ')
    head.position.set(-.061-.156*rise-.177*dwell,.893+.769*rise+.143*dwell+rebound,.666-.237*rise-.064*dwell)
    hold.set(0,0,-.274).applyQuaternion(head.quaternion).add(head.position)
    grasp(0,hold,head.quaternion)
    // A few tiny scales of oxide break away at impact.
    scale.visible=age<.293
    if(!scale.visible)return
    for(let i=0;i<scale.count;i++){
      const a=i*2.39+time-age
      part.position.set(-.06+age*sin(a),.826+age*(.572+.162*i-4.905*age),.659+age*cos(a))
      part.scale.setScalar(Math.max(0,1-age*3.48))
      part.updateMatrix()
      scale.setMatrixAt(i,part.matrix)
    }
    scale.instanceMatrix.needsUpdate=true
  }
}
