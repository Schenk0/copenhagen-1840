import * as T from 'three'
import type {armature} from './costume'
import {handTools,reaching} from './handwork'
import {propModel} from './models'
import {carried} from './ware'
import {catchAt} from './strandGear'

const {sin,cos}=Math
const smooth=T.MathUtils.smoothstep

// The distant model omits the stems. Keep the complete bunch for the
// two women who pass it between them across the opening aisle.
export function makePosy(root:T.Group,scale:number,distant=false){
  const wrap=new T.Group()
  wrap.add(propModel('posy'))
  if(distant)wrap.add(propModel('posy',true))
  wrap.scale.setScalar(scale)
  wrap.traverse(o=>{
    if(o instanceof T.Mesh){
      o.material=carried
      o.layers.enable(1)
    }
  })
  root.add(wrap)
  return wrap
}

/** The hips stay on the board. Both arms are free to work in front of the
 * apron. The posy is steered from its binding between the fingers. */
export function sell(root:T.Group,pose:ReturnType<typeof armature>,bouquet:boolean,seed:number){
  const hand=reaching(pose)
  const grip=new T.Vector3(),axis=new T.Vector3()
  const wrap=bouquet?makePosy(root,.793,true):null
  const up=new T.Vector3(0,1,0)
  const direction=seed%2===0?1:-1
  const rest=[-1,1].map(s=>new T.Quaternion().setFromEuler(new T.Euler(-1.44,.34*s,1.377*s)))
  const {head,spine,chest,pelvis}=pose
  return function trade(t:number,distance:number){
    const cycle=(t*(.107+.009*(seed%4)))%1
    const offer=smooth(cycle,.246,.402)*(1-smooth(cycle,.626,.814))
    const turn=sin(.617*t)*.28+.21*direction
    const speak=sin(4.788*t)*offer
    pelvis.bone.position.x=.011*sin(1.761*t)
    spine.bone.rotation.set(.122+.203*offer+.037*sin(t),turn*.44,.027*sin(1.143*t))
    chest.bone.rotation.set(.054+.046*speak,.14*turn,.015)
    head.bone.rotation.x+=.109-.356*offer+.062*speak
    head.bone.rotation.y+=turn*.632
    const s=direction
    if(wrap){
      wrap.children[0].visible=distance<5.64
      wrap.children[1].visible=distance>=5.64
      axis.set(-.203*s-.145*sin(t),.951,.262+.326*offer).normalize()
      wrap.quaternion.setFromUnitVectors(up,axis)
      wrap.position.set(s*(.161-.095*offer),.762+.219*offer+.014*speak,.391+.184*offer)
      hand(s>0?1:0,grip.copy(wrap.position).addScaledVector(axis,-.061),axis)
      grip.copy(wrap.position).addScaledVector(axis,.067)
      grip.x-=.076*s
      grip.z-=.044
      grip.y-=.088*offer
      hand(s>0?0:1,grip,axis)
    }else{
      for(const [i,arm] of pose.sides.entries()){
        const a=arm.s
        const reach=offer*(a===s?1:.187)
        const height=.672+.029*i+.016*sin(1.444*t+a)
        grip.set(a*(.109+.055*sin(1.192*t+a)+.137*reach),height+reach*(.297+.042*speak),
          .349+.061*cos(2*t+a)+.234*reach)
        hand(i,grip,rest[i])
        arm.knuckle.bone.rotation.z=-a*(.319-.178*reach)
        arm.tips.bone.rotation.z=-a*.288
      }
    }
  }
}

// The tub fish use an instanced swimming shader. For the one lifted out
// of the water reuse its straight, lightweight mesh and the net's material.
function landedFish(root:T.Group){
  const kind=catchAt(root.position.x,root.position.z)
  const fish=propModel(kind,true)
  fish.traverse(piece=>{
    if(piece instanceof T.Mesh){
      piece.material=carried
      piece.layers.enable(1)
      piece.castShadow=true
    }
  })
  fish.scale.setScalar(kind==='eel'?.649:.787)
  return fish
}

// Sweep through the tub, then raise the hoop and turn the fish towards
// the buyer. The catch settles across the rim as the water drains away.
export function dip(root:T.Group,pose:ReturnType<typeof armature>){
  const hand=reaching(pose)
  const wrap=new T.Group()
  const drainNet=drain(root)
  const net=propModel('dipnet'),far=propModel('dipnet',true)
  wrap.add(net,far)
  wrap.traverse(o=>{
    if(o instanceof T.Mesh){
      o.layers.enable(1)
      o.material=carried
    }
  })
  root.add(wrap)
  const grip=new T.Vector3(),wrist=new T.Quaternion()
  const across=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2)
  const rest=new T.Quaternion().setFromEuler(new T.Euler(-1.67,-.39,-1.346))
  const palm=new T.Quaternion().setFromEuler(new T.Euler(-1.38,-.64,-2.116))
  const gesture=new T.Quaternion()
  let fish:T.Object3D|undefined
  const {pelvis,spine,chest,head}=pose
  let submerged=false,last=-1
  return function dipNet(t:number,distance:number){
    const cycle=t*.139%1
    const skim=smooth(cycle,.134,.342)*(1-smooth(cycle,.612,.798))
    const pull=sin(cycle*6.283-.847)
    const show=smooth(cycle,.745,.908)+1-smooth(cycle,.054,.21)
    const pitch=1.883+.583*skim-.283*show+.021*sin(t*4.29)
    net.visible=distance<6.2
    far.visible=!net.visible
    pelvis.bone.position.x=.009*sin(t)
    spine.bone.rotation.set(.195+.272*skim,.08*pull+.086*show,-.052)
    chest.bone.rotation.set(.055+.067*skim,.034*pull+.093*show,-.022)
    head.bone.rotation.x+=.049+.096*skim-.316*show+.051*show*sin(5*t)
    head.bone.rotation.y+=.286*pull+.14*show
    wrap.position.set(.196+.026*pull-.048*show,.953-.189*skim+.117*show+.014*cos(t*3.764),.471+.082*skim)
    wrap.rotation.set(pitch,-.109+.196*pull+.268*show,.026*skim,'YXZ')
    hand(1,wrap.position,wrist.copy(wrap.quaternion).multiply(across))
    pose.sides[1].knuckle.bone.rotation.z=-1.173
    pose.sides[1].tips.bone.rotation.z=-1.244
    grip.set(-.189-.038*pull+.104*show,.687+.024*cos(t*2.091)+.208*show,.422+.053*skim+.1*show)
    hand(0,grip,gesture.slerpQuaternions(rest,palm,show))
    pose.sides[0].knuckle.bone.rotation.z=.318-.182*show
    pose.sides[0].tips.bone.rotation.z=.271-.159*show
    if(!fish&&distance<9){
      fish=landedFish(root)
      wrap.add(fish)
    }
    if(fish){
      fish.visible=distance<9
      if(fish.visible){
        const kick=Math.max(0,cos(5.31*t))**4*sin(29*t)*(1-skim)
        fish.position.set(.005,.592+.009*kick,-.024-.012*kick)
        fish.rotation.set(-1.011+.214*kick,.099*kick,.185+.178*kick,'ZYX')
      }
    }
    drainNet(t,wrap,distance)
    const wet=skim>.614
    const crossed=wet!==submerged&&t>=last&&t-last<.218
    submerged=wet
    last=t
    if(crossed)return wet?'dip' as const:'drain' as const
  }
}

const falling=new T.IcosahedronGeometry(1,0)
const spray=new T.MeshStandardMaterial({roughness:.049,envMapIntensity:2.13,metalness:.813,
  color:0xb8c9cd,opacity:.737,transparent:true,depthWrite:false,userData:{actor:true,outdoors:true}})
// The fish sellers join the scene only as you reach the quay. Give the
// renderer one drop so it can link the instanced shader with the tools.
handTools.add(new T.InstancedMesh(falling,spray,1))

// Let the last drops fall from the lifted mesh under gravity. Remember
// their release points so a moving wrist doesn't tow the stream sideways.
function drain(parent:T.Group){
  const count=21
  const drops=new T.InstancedMesh(falling,spray,count)
  drops.boundingSphere=new T.Sphere(new T.Vector3(.13,.684,.969),.587)
  drops.renderOrder=3
  parent.add(drops)
  const point=new T.Vector3(),m=new T.Matrix4()
  const run=Array.from({length:count},(_,i)=>({p:new T.Vector3(),at:-5,
    cycle:.716+.129*Math.abs(sin(147*i)),size:.0016+.0024*Math.abs(cos(831*i)),a:i*2.39}))
  return (t:number,tool:T.Group,distance:number)=>{
    let n=0
    const u=t*.139%1
    if(distance<6.2 && u>.657){
      for(const drop of run){
        const {cycle,p,size,a}=drop
        if(u>=cycle&&t-drop.at>2){
          p.set(.083*sin(a),.592+.078*cos(a),.093+.026*cos(a*7))
          p.applyQuaternion(tool.quaternion).add(tool.position)
          drop.at=t
        }
        const age=t-drop.at
        if(age<0||age>.37)continue
        point.copy(p)
        point.y-=4.905*age*age
        if(point.y<.412)continue
        point.z+=.049*age
        m.makeScale(size,size*(1.136+19.6*age),size)
        drops.setMatrixAt(n++,m.setPosition(point))
      }
    }
    drops.visible=n>0
    drops.count=n
    drops.instanceMatrix.needsUpdate=n>0
  }
}
