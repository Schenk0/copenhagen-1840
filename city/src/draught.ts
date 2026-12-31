import * as T from 'three'
import {under} from './contact'
import {additionalModels,loadModel} from './models'
import {clamp,type Frame,type P} from './geometry'
import {horsecoat} from './horsecoat'
import {ease,strideLength,legPose,limbs,type Gait,type HoofContact} from './hoof'
import animals from '../assets/cast/horses.glb'
import saddles from '../assets/cast/saddle.glb'

type Joint={bone:T.Bone;index:number;rest:T.Vector3}
const {sin,cos,PI}=Math
const tau=PI*2
const pieces=new Map<string,T.BufferGeometry>()
const coats=new Map<number,T.Material>()

// The same placement and clock drive the rig and its recorded breath.
const nose=1.328
export const waitingTeams:{muzzle:P;offset:number}[]=[]
export function harnessed(coat:number,f:Frame,lead:number,n=0,offset=0,gait:Gait='road'){
  const seed=waitingTeams.length
  waitingTeams.push({muzzle:f.point(lead+nose,n),offset})
  return draught(coat,true,gait,seed)
}

// Shared by the nostril flare, the dip of the poll and the cart's audio.
export function snuffleAge(time:number,seed:number){
  const period=18.37+seed%7*.793
  const age=(time-2.85+seed*7.139)%period
  return age<0?age+period:age
}

function rig(gait:Gait='road'){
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
  const forelock=joint(head,1.11,1.758),eyes=joint(head,1.161,1.59)
  const tail=joint(body,-.883,1.285),switchbone=joint(tail,-1.035,.922),tuft=joint(switchbone,-1.054,.592)
  const sides=[-1,1].map(s=>{
    const ear=joint(head,1.011,1.762,s*.066)
    const lid=joint(head,1.161,1.592,s*.127)
    const nostril=joint(head,nose,1.278,s*.082)
    const train=(front:boolean)=>{
      const list=(front?limbs.fore:limbs.hind)
      const joints=list.map(([x,y])=>joint(null,x,y,(front?.169:.172)*s))
      return {front,step:legPose(front,s===1,gait),joints}
    }
    return {s,ear,lid,nostril,front:train(true),back:train(false)}
  })
  return {bones,roots,body,neck,head,forelock,eyes,tail,switchbone,tuft,sides}
}

function bind(geometry:T.BufferGeometry){
  const pos=geometry.getAttribute('position'),tags=geometry.getAttribute('uv1')
  const ids=new Uint8Array(pos.count*4)
  const weights=new Float32Array(pos.count*4)
  const {body,neck,head,forelock,eyes,tail,switchbone,tuft,sides}=rig()
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
    const part=Math.floor(tags.getX(i)*32)
    const surface=Math.floor(tags.getY(i)*128)
    const {front,back,ear,lid,nostril}=sides[Number(z>0)]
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
    if(part===1&&surface===2)add(eyes)
    else if(part===1&&(surface===4||surface===5)){
      pair(head,forelock,ease(y,1.759,1.6))
    }else if(part===6||(part===1&&surface===1&&y>1.54)){
      // The lashes and leading edge travel over the globe. Keep the two
      // corners and the outer edge of the upper eyelid attached to the face.
      const u=x-1.166,v=y-1.593-.266*u
      const fold=part===6?1:ease(v,.002,.009)*ease(v,.022,.013)
      pair(head,lid,fold*ease(Math.abs(u),.027,.009))
    }else if(x>1.2&&(part===0||part===1&&surface===1)){
      // Use the sculpt's muzzle coordinates to leave the noseband, bit
      // and lips in place while the fleshy wings of the nostrils expand.
      const along=.5*(x-1.029)-.866*(y-1.688)
      const height=.866*(x-1.029)+.5*(y-1.688)
      const flare=ease(along,.395,.48)*ease(along,.601,.526)*ease(height,-.005,.046)*ease(Math.abs(z),.001,.076)
      pair(head,nostril,flare)
    }else if(part===1)add(head)
    else if(part===2)add(ear)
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

function collect(items:T.Group){
  items.traverse(o=>{
    if(o instanceof T.Mesh){
      bind(o.geometry)
      pieces.set(o.name,o.geometry)
    }
  })
}

export async function makeHorses(){
  const parts=await Promise.all([loadModel(animals),loadModel(saddles)])
  parts.forEach(collect)
  additionalModels(saddles,collect)
}

export function draught(variant:number,tack:boolean|'saddle'|'sidesaddle'=true,gait:Gait='road',cart?:number){
  const mounted=typeof tack==='string'
  const type=mounted?tack:'harness'
  const trot=gait==='trot'
  // Only the working harness uses the fitted contact shadow in horses.glb.
  const seat=tack===true?-1:tack==='sidesaddle'?2:mounted?1:0
  const key=variant*4+seat
  if(!coats.has(key))coats.set(key,horsecoat(variant,seat))
  const paint=coats.get(key)!
  const root=new T.Group()
  root.name=mounted?'School horse':'Carriage horse'
  root.userData.moving=true
  const {bones,roots,body,neck,head,forelock,eyes,tail,switchbone,tuft,sides}=rig(gait)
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
  const harness=tack?add(type):null
  const silhouette=add('roan',true)
  const feet=sides.flatMap(({front,back})=>[front.joints[4].bone,back.joints[4].bone])
  const hoofShade=feet.map(foot=>({foot,spot:under(root,0,0,.389,.286)}))
  const phaseOffset=variant*.3817
  let phase=0
  let glance=0,last=0
  let prev='_far'
  function update(time:number,metres:number,speed:number,distance:number,steer=0,look=0,trotting=trot?1:0,
                  gallop=0,onContact?:HoofContact){
    const lod=distance<9.5?'':distance<29?'_mid':'_far'
    if(lod!==prev){
      skin.geometry=pieces.get('roan'+lod)!
      if(harness)harness.geometry=pieces.get(type+lod)??pieces.get(type+'_mid')!
      silhouette.geometry=pieces.get('roan'+(lod===''?'_mid':'_far'))!
      prev=lod
    }
    // The lifted tail extends beyond the cart horse's bounds.
    bounds.radius=1.747+.318*gallop
    phase=(metres/strideLength[gait]+phaseOffset)%1
    const t=time+phaseOffset*19
    const walk=ease(speed,0,.747)
    const a=phase*tau
    const sway=sin(a)*walk
    const swish=Math.pow(Math.max(0,sin(.873*t)),6)*sin(6.217*t)*(tack?1:.49)
    const beat=(.015+.018*trotting)*cos(2*a+.21+.216*trotting)-.013-.005*trotting
    // In gallop the trunk has one flight arc per stride, rocking from
    // hind to fore support. The shoulders and hips follow opposite arcs.
    const flight=gallop>0?.048*cos(a-.7)-.033:beat
    const bob=(beat+gallop*(flight-beat))*walk+.004*sin(t*1.58)
    const idle=Math.sin(.386*t)
    const lean=clamp(steer,-.3,.3)
    let alert=clamp(look,-.426,.426)*(1-walk)
    const age=cart===undefined?Infinity:snuffleAge(time,cart)
    const exhale=ease(age,0,.136)*ease(age,.693,.205)
    const breath=.5+.5*sin(t*1.83+.41*sin(t*.718))
    if(cart!==undefined){
      // Follow a passer-by even at a full walk. Let the ear lead the
      // turn, then ease the head back as the passer falls behind.
      const target=Math.tanh(look)*ease(distance,6.8,4.1)
      const dt=clamp(time-last,0,.1)
      last=time
      glance+=(target-glance)*(1-Math.exp(-dt*5.2))
      alert=glance*(.423-.094*walk)
      body.bone.scale.z=1+.016*breath-.009*exhale
    }
    const nod=Math.pow(Math.max(0,sin(.563*t)),4)
    body.bone.position.set(0,1.146+bob,.016*sway+.011*idle*(1-walk))
    body.bone.rotation.set(-sway*.026+.01*sin(t*1.21),0,.024*sin(2*a)*walk+.006*sin(t*.676))
    neck.bone.rotation.set(.008*sin(t*1.41),.42*lean+.032*sway+alert*.393,
      -.076-.064*walk*cos(2*a-.485)+.018*sin(t*1.73)-.158*nod*(1-walk))
    head.bone.rotation.set(-.022*sway+.014*sin(t*1.103),.43*lean+.048*sin(t*.95)+alert*.61,
      -.047-.041*walk*sin(2*a)+.014*sin(t*2.347)-.106*nod)
    neck.bone.rotation.z+=.047*Math.abs(glance)-.059*exhale
    head.bone.rotation.z-=.043*exhale
    forelock.bone.rotation.set(.078*sin(a-.8)*walk+.11*alert+.024*idle,0,
      .058+.048*walk*cos(2*a-.42)+.026*exhale)
    if(mounted){
      // A raised poll and a softer nod than a horse pulling a carriage.
      neck.bone.rotation.z+=.18+(trot?.049:.021)*walk*cos(2*a-.485)
      head.bone.rotation.z-=.218
      body.bone.rotation.x+=trot?.012*sway:0
    }
    tail.bone.rotation.set(.133*sin(t*1.357)+.831*swish+.118*sway,0,
       -.036-.12*Math.abs(swish)-.081*walk)
    switchbone.bone.rotation.set(.21*sin(t*1.37-.58)+.63*swish,.022*idle,.048+sway*.113)
    tuft.bone.rotation.set(-.164*sin(t*2.684)+.13*sway,0,.038*sin(t*1.873))
    if(gallop>0){
      body.bone.rotation.z+=gallop*(.063*cos(a-1.56)-.024*sin(2*a))
      // Extend the poll, let the muzzle reach ahead and trail the tail
      // in three overlapping waves, each lagging behind the previous one.
      neck.bone.rotation.z+=gallop*(-.045+.047*cos(a-1.03)-neck.bone.rotation.z)
      head.bone.rotation.z+=gallop*(.147-.082*cos(a-1.08)-head.bone.rotation.z)
      forelock.bone.rotation.z-=gallop*(.342+.073*cos(a-.5))
      tail.bone.rotation.x*=1-.63*gallop
      tail.bone.rotation.z+=gallop*(-.648+.098*cos(a-.93))
      switchbone.bone.rotation.z-=gallop*(.265-.129*cos(a-2.1))
      tuft.bone.rotation.z-=gallop*(.134-.106*cos(a-3.52))
    }
    let footfall=false
    const blink=(t+.526*sin(t*.781))%4.639
    const close=Math.max(ease(blink,1.61,1.684)*ease(blink,1.836,1.715),.75*ease(age,.016,.081)*ease(age,.31,.104))
    // Let the corneas recede inside the thin lid mesh during closure.
    eyes.bone.scale.z=1-.106*close
    eyes.bone.position.y=eyes.rest.y-head.rest.y-.003*close
    for(const {s,ear,lid,nostril,front,back} of sides){
      const listen=cart===undefined?0:ease(-s*look,0,1.34)*ease(distance,7.3,4.7)
      const flick=Math.max(0,sin(1.43*t+s*1.91+.71*idle))**12
      ear.bone.rotation.set(s*(.087+.109*idle+.181*listen),
        .132*sin(t*2.701+s)-s*.48*listen,.034+.418*flick+.083*listen+.116*exhale)
      lid.bone.position.copy(lid.rest).sub(head.rest)
      lid.bone.position.x+=.0043*close
      lid.bone.position.y-=.0219*close
      lid.bone.position.z+=s*.004*close
      const flare=.26*breath+exhale+gallop*(.54+.34*cos(a-1.8))
      nostril.bone.position.copy(nostril.rest).sub(head.rest)
      nostril.bone.position.x+=.005+.002*flare
      nostril.bone.position.z+=s*.004*flare
      nostril.bone.rotation.y=s*(.427+.049*flare)
      nostril.bone.scale.y=1+.088*flare
      for(const {joints,step,front:fore} of [front,back]){
        const heave=.813*bob+gallop*(.187*bob+joints[0].rest.x*body.bone.rotation.z)
        const {contact,pose,elapsedFraction}=step(phase,walk,heave,.68*(1-walk),trotting,gallop)
        if(contact){
          footfall=true
          onContact?.(s<0,fore,elapsedFraction)
        }
        for(let i=0;i<joints.length;i++){
          const {bone,rest}=joints[i]
          bone.position.set(pose[i].x,pose[i].y,rest.z+s*.013*walk*ease(pose[i].y,.127,.352))
          bone.rotation.z=pose[i].tilt
        }
      }
    }
    // The ankle rolls forward as the shoe leaves the road. Fade the
    // contact out over the lift, on both ridden horses and cart teams.
    for(const {foot,spot} of hoofShade){
      const size=(1-ease(foot.position.y,.077,.169))*(1-ease(distance,18,24))
      spot.visible=size>.03
      if(!spot.visible)continue
      spot.position.set(foot.position.x-.082*foot.rotation.z,.013,foot.position.z)
      spot.scale.set(.389*size,.286*size,1)
    }
    if(harness)harness.visible=mounted||distance<46
    return footfall
  }
  return {root,feet,head:head.bone,neck:neck.bone,body:body.bone,update,get phase(){return phase}}
}
