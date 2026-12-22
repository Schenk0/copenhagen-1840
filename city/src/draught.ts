import * as T from 'three'
import {loadModel} from './models'
import {clamp} from './geometry'
import {horsecoat} from './horsecoat'
import {ease,stride,legPose,limbs} from './hoof'
import animals from '../assets/cast/horses.glb'

type Joint={bone:T.Bone;index:number;rest:T.Vector3}
const {sin,cos,PI}=Math
const tau=PI*2
const pieces=new Map<string,T.BufferGeometry>()
const coats=new Map<number,T.Material>()

function rig(){
  const bones:T.Bone[]=[]
  const roots:T.Bone[]=[]
  function joint(parent:Joint|null,x:number,y:number,z=0){
    const bone=new T.Bone()
    const rest=new T.Vector3(x,y,z)
    bone.position.copy(rest)
    if(parent){
      bone.position.sub(parent.rest)
      parent.bone.add(bone)
    }else roots.push(bone)
    bones.push(bone)
    return {bone,index:bones.length-1,rest}
  }
  const body=joint(null,0,1.146),neck=joint(body,.432,1.345),head=joint(neck,1.012,1.621)
  const tail=joint(body,-.883,1.285),switchbone=joint(tail,-1.035,.922),tuft=joint(switchbone,-1.054,.592)
  const sides=[-1,1].map(s=>{
    const ear=joint(head,1.011,1.762,s*.066)
    const lid=joint(head,1.161,1.592,s*.127)
    const train=(front:boolean)=>{
      const list=(front?limbs.fore:limbs.hind)
      const joints=list.map(([x,y])=>joint(null,x,y,(front?.169:.172)*s))
      return {front,step:legPose(front,s===1),joints}
    }
    return {s,ear,lid,front:train(true),back:train(false)}
  })
  return {bones,roots,body,neck,head,tail,switchbone,tuft,sides}
}

function bind(geometry:T.BufferGeometry){
  const pos=geometry.getAttribute('position'),tags=geometry.getAttribute('uv1')
  const ids=new Uint8Array(pos.count*4)
  const weights=new Float32Array(pos.count*4)
  const {body,neck,head,tail,switchbone,tuft,sides}=rig()
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
    const part=Math.floor(tags.getX(i)*32)
    const {front,back,ear,lid}=sides[Number(z>0)]
    const fore=x>0
    const [top,arm,shin,pastern,hoof]=fore?front.joints:back.joints
    let j=i*4
    function add(b:Joint,v=1){
      if(v<.00001)return
      ids[j]=b.index
      weights[j++]=v
    }
    function pair(a:Joint,b:Joint,t:number){
      add(a,1-t)
      add(b,t)
    }
    if(part===1)add(head)
    else if(part===2)add(ear)
    else if(part===6)add(lid)
    else if(part===3){
      if(y>1.174)pair(body,tail,ease(-x,.828,1.011))
      else if(y>.772)pair(tail,switchbone,ease(y,1.138,.777))
      else pair(switchbone,tuft,ease(y,.773,.442))
    }else if(part===5)add(hoof)
    else if(part===10)pair(hoof,pastern,ease(y,.082,.177))
    else if(part===9)add(body)
    else if(part===8)pair(body,neck,ease(y,1.134,1.614)*.62)
    else if(y<.739&&Math.abs(x)>.31){
      if(y<.15)pair(hoof,pastern,ease(y,.085,.149))
      else if(y<.343)pair(pastern,shin,ease(y,.155,.258))
      else pair(shin,arm,ease(y,fore?.452:.478,fore?.607:.657))
    }else if(part===4||x>.823||(x>.231&&y>1.398)){
      const rotate=ease(x-.245*(y-1.6),.83,1.071)
      const bend=ease(x+.45*(y-1.453),.283,.658)
      add(body,(1-bend)*(1-rotate))
      add(neck,bend*(1-rotate))
      add(head,rotate)
    }else {
      const centre=fore?ease(x,.214,.383):ease(x,-.248,-.416)
      const reach=ease(y,fore?1.31:1.336,.843)*centre
      const upper=ease(y,fore?.764:.742,fore?.986:1.011)
      const flex=ease(y,1.234,.936)*ease(Math.abs(z),0,.136)
      const leg=reach*(.42+.58*flex)
      const chest=fore?ease(x+.24*(y-1.376),.487,.826)*ease(y,.929,1.34):0
      add(neck,chest)
      add(body,(1-leg)*(1-chest))
      add(top,upper*leg*(1-chest))
      add(arm,(1-upper)*leg*(1-chest))
    }
  }
  geometry.setAttribute('skinIndex',new T.BufferAttribute(ids,4))
  geometry.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
}

export async function makeHorses(){
  const items=await loadModel(animals)
  items.traverse(o=>{
    if(o instanceof T.Mesh){
      bind(o.geometry)
      pieces.set(o.name,o.geometry)
    }
  })
}

export function draught(variant:number,tack=true){
  if(!coats.has(variant))coats.set(variant,horsecoat(variant))
  const paint=coats.get(variant)!
  const root=new T.Group()
  root.name='Carriage horse'
  root.userData.moving=true
  const {bones,roots,body,neck,head,tail,switchbone,tuft,sides}=rig()
  root.add(...roots)
  root.updateMatrixWorld(true)
  const skeleton=new T.Skeleton(bones)
  const bounds=new T.Sphere(new T.Vector3(.112,1.,0),1.747)
  function add(name:string,shadow=false){
    const m=new T.SkinnedMesh(pieces.get(name+'_far'),paint)
    m.name=name
    m.bind(skeleton)
    m.boundingSphere=bounds
    root.add(m)
    if(shadow){
      m.layers.set(1)
      m.castShadow=true
    }else m.receiveShadow=true
    return m
  }
  const skin=add('roan')
  const harness=tack?add('harness'):null
  const silhouette=add('roan',true)
  const phaseOffset=variant*.3817
  let prev='_far'
  function update(time:number,metres:number,speed:number,distance:number,steer=0,look=0){
    const lod=distance<9.5?'':distance<29?'_mid':'_far'
    if(lod!==prev){
      skin.geometry=pieces.get('roan'+lod)!
      if(harness)harness.geometry=pieces.get('harness'+lod)!
      silhouette.geometry=pieces.get('roan'+(lod===''?'_mid':'_far'))!
      prev=lod
    }
    const phase=(metres/stride+phaseOffset)%1
    const t=time+phaseOffset*19
    const walk=ease(speed,0,.747)
    const a=phase*tau
    const gait=sin(a)*walk
    const swish=Math.pow(Math.max(0,sin(.873*t)),6)*sin(6.217*t)
    const bob=(.015*cos(2*a+.21)-.013)*walk+.004*sin(t*1.58)
    const idle=Math.sin(.386*t)
    const lean=clamp(steer,-.3,.3)
    const alert=clamp(look,-.426,.426)*(1-walk)
    const nod=Math.pow(Math.max(0,sin(.563*t)),4)
    body.bone.position.set(0,1.146+bob,.016*gait+.011*idle*(1-walk))
    body.bone.rotation.set(-gait*.026+.01*sin(t*1.21),0,.024*sin(2*a)*walk+.006*sin(t*.676))
    neck.bone.rotation.set(.008*sin(t*1.41),.42*lean+.032*gait+alert*.393,
      -.076-.064*walk*cos(2*a-.485)+.018*sin(t*1.73)-.158*nod*(1-walk))
    head.bone.rotation.set(-.022*gait+.014*sin(t*1.103),.43*lean+.048*sin(t*.95)+alert*.61,
      -.047-.041*walk*sin(2*a)+.014*sin(t*2.347)-.106*nod)
    tail.bone.rotation.set(.133*sin(t*1.357)+.831*swish+.118*gait,0,
       -.036-.12*Math.abs(swish)-.081*walk)
    switchbone.bone.rotation.set(.21*sin(t*1.37-.58)+.63*swish,.022*idle,.048+gait*.113)
    tuft.bone.rotation.set(-.164*sin(t*2.684)+.13*gait,0,.038*sin(t*1.873))
    let footfall=false
    const blink=ease(Math.abs((t+.249)%3.781-1.951),.009,.095)
    for(const {s,ear,lid,front,back} of sides){
      ear.bone.rotation.set(.179*s*idle,.157*sin(t*2.701+s),.084+.488*Math.max(0,sin(t*1.76+s))**6)
      lid.bone.position.y=lid.rest.y-head.rest.y-.0191*(1-blink)
      for(const {joints,step} of [front,back]){
        const {contact,pose}=step(phase,walk,.813*bob,.68*(1-walk))
        if(contact)footfall=true
        for(let i=0;i<joints.length;i++){
          const {bone,rest}=joints[i]
          bone.position.set(pose[i].x,pose[i].y,rest.z+s*.013*walk*ease(pose[i].y,.127,.352))
          bone.rotation.z=pose[i].tilt
        }
      }
    }
    if(harness)harness.visible=distance<46
    return footfall
  }
  return {root,head:head.bone,neck:neck.bone,body:body.bone,update}
}
