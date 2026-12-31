import * as T from 'three'
import {under} from '../contact'
import {clamp} from '../geometry'
import {ease} from '../hoof'

export type Species='ewe'|'lamb'|'cow'
type Joint={bone:T.Bone,rest:T.Vector3,id:number}
const {sin,cos,hypot,atan2,asin,sqrt,PI}=Math
const tau=2*PI

// From scapula to forefoot, and hip through stifle, hock and fetlock.
// These are the metre-scale rest positions in sculpt.py.
const fore=[[.259,.536],[.173,.363],[.252,.207],[.218,.087],[.261,.035]]
const hind=[[-.31,.543],[-.204,.364],[-.372,.227],[-.381,.09],[-.339,.036]]

function bones(){
  const all:T.Bone[]=[],roots:T.Bone[]=[]
  function joint(parent:Joint|null,x:number,y:number,z=0):Joint{
    const bone=new T.Bone()
    const rest=new T.Vector3(x,y,z)
    bone.position.copy(rest)
    if(parent){
      bone.position.sub(parent.rest)
      parent.bone.add(bone)
    }else roots.push(bone)
    const id=all.length
    all.push(bone)
    return {bone,rest,id}
  }
  const body=joint(null,0,.512)
  const throat=joint(body,.252,.55)
  const neck=joint(body,.252,.55)
  const head=joint(neck,.605,.634)
  const jaw=joint(head,.614,.591)
  const tail=joint(body,-.45,.637)
  const mid=joint(tail,-.516,.465)
  const tip=joint(mid,-.535,.231)
  const flank=[-1,1].map(s=>{
    const ear=joint(head,.603,.665,s*.061)
    const lid=joint(head,.696,.604,s*.067)
    function leg(front:boolean){
      const joints=(front?fore:hind).map(([x,y])=>joint(null,x,y,s*(front?.097:.108)))
      return {joints,step:stride(joints,front,s)}
    }
    return {s,ear,lid,front:leg(true),back:leg(false)}
  })
  return {all,roots,body,neck,throat,head,jaw,tail,mid,tip,flank}
}

function bind(geo:T.BufferGeometry,rig:ReturnType<typeof bones>){
  const p=geo.getAttribute('position'),tags=geo.getAttribute('uv1')
  const ids=new Uint8Array(4*p.count),weights=new Float32Array(ids.length)
  const {body,throat,neck,head,jaw,tail,mid,tip,flank}=rig
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const {front,back,ear,lid}=flank[Number(z>0)]
    const ahead=x>0
    const [top,arm,shin,pastern,hoof]=(ahead?front:back).joints
    const part=Math.floor(tags.getX(i)*32)
    let k=i*4
    function add(j:Joint,w=1){
      if(w>1e-6){
        ids[k]=j.id
        weights[k++]=w
      }
    }
    function pair(a:Joint,b:Joint,t:number){add(a,1-t);add(b,t)}
    if(part===1)pair(head,ear,ease(Math.abs(z),.055,.091))
    else if(part===2){
      if(y>.531)pair(body,tail,ease(-x,.421,.486))
      else if(y>.308)pair(tail,mid,ease(y,.527,.361))
      else pair(mid,tip,ease(y,.296,.187))
    }else if(part===3)add(hoof)
    else if(part===6)add(lid)
    else if(part===7)add(jaw)
    else if(part===8)add(body)
    else if(part!==0)add(head)
    else if(x>.454){
      const section=.642*(x-.605)+.767*(y-.634)
      const reach=ease(x,.474,.588)
      const closed=ease(x,.614,.72)*ease(section,-.015,-.052)
      add(neck,1-reach)
      add(head,reach*(1-closed))
      add(jaw,reach*closed)
    }else if(y<.246&&Math.abs(z)>.063){
      if(y<.071)pair(hoof,pastern,ease(y,.042,.068))
      else if(y<.146)pair(pastern,shin,ease(y,.069,.118))
      else pair(shin,arm,ahead?ease(y,.181,.235):ease(y,.186,.265))
    }else{
      const strong=ease(Math.abs(z),.031,.091)
      const edge=ahead?ease(x,.109,.177):ease(-x,.139,.223)
      const leg=strong*edge*(1-ease(y,.328,.522))*(ahead?1-ease(x,.292,.391):1)
      const lift=ease(y,.295,.441)
      const sweep=ease(x+.196*(y-.55),.192,.458)*ease(y,.294,.408)
      add(top,leg*lift)
      add(arm,leg*(1-lift))
      add(body,(1-leg)*Math.max(0,1-sweep*2))
      add(throat,(1-leg)*(1-Math.abs(2*sweep-1)))
      add(neck,(1-leg)*Math.max(0,sweep*2-1))
    }
  }
  geo.setAttribute('skinIndex',new T.BufferAttribute(ids,4))
  geo.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
  return geo
}

export function prepare(scene:T.Object3D){
  const template=bones()
  const gather=(species:Species)=>{
    function get(suffix:string){
      const m=scene.getObjectByName(species+suffix)
      if(!(m instanceof T.Mesh))throw Error('Missing grazer '+species+suffix)
      return bind(m.geometry,template)
    }
    const mid=get('_mid')
    return {near:scene.getObjectByName(species)?get(''):mid,mid,far:get('_far')}
  }
  const herd={ewe:gather('ewe'),lamb:gather('lamb'),cow:gather('cow')}
  function refine(detail:T.Group){
    for(const name of ['ewe','lamb','cow'] as const){
      const m=detail.getObjectByName(name)
      if(m instanceof T.Mesh)herd[name].near=bind(m.geometry,template)
    }
  }
  return {...herd,refine}
}

export function strideLength(trot:number){return .653+.271*trot}

// Support travels backwards at the same speed as the body goes forwards.
// During recovery the toe rolls off, then two-link IK closes the wrist or
// hock above it. At a trot diagonal pairs take over from four separate beats.
function stride(joints:Joint[],front:boolean,s:number){
  const [hip,high,knee,ankle,toe]=joints.map(j=>j.rest)
  const a=high.distanceTo(knee),b=knee.distanceTo(ankle)
  const angles=joints.slice(0,4).map(({rest},i)=>atan2(joints[i+1].rest.y-rest.y,joints[i+1].rest.x-rest.x))
  return (phase:number,walk:number,trot:number,bob:number,pitch:number,graze:number,cow:boolean)=>{
    const t=(phase+2-(s>0?.5:0)-(front?.226+.274*trot:0))%1
    const stance=.639-trot*.164,v=Math.max(0,(t-stance)/(1-stance))
    const cycle=t/stance
    const reach=stance*.5*strideLength(trot)
    const advance=reach*(cycle<1?1-2*cycle:2*v*v*(3-2*v)-1)-.047*sin(tau*v)
    // At rest keep a cow's feet staggered and planted while it lowers
    // its head. The last stride determines how far each leg stays back.
    const stand=cow?(front?.083:-.072)*(.862+.138*cos(tau*phase+(front?0:1)))
      :(front?.042:-.027)*(.442+.558*graze)
    const dx=walk*advance+(1-walk)*s*stand
    const lift=sin(PI*v)
    const tilt=(cycle<1?.047*(1-ease(cycle,0,.127))-.481*ease(cycle,.841,1):
      -.48+.506*ease(v,.33,.833)-.643*lift*lift)*walk
    const hoof=joints[4].bone
    hoof.position.x=toe.x+dx
    hoof.position.y=toe.y*cos(tilt)+(tilt<0?-.048:.031)*sin(tilt)+walk*(.053+.043*trot)*lift**1.5
    hoof.rotation.z=tilt
    const fetlock=joints[3].bone.position
    const turn=1.48*dx-.481*walk*lift
    fetlock.x=hoof.position.x+(ankle.x-toe.x)*cos(turn)-(ankle.y-toe.y)*sin(turn)
    fetlock.y=hoof.position.y+(ankle.x-toe.x)*sin(turn)+(ankle.y-toe.y)*cos(turn)
    const arm=joints[1].bone.position
    arm.x=high.x+dx*(front?.337:.219)
    arm.y=high.y+bob+pitch*high.x+.014*walk*lift
    const x=fetlock.x-arm.x,y=fetlock.y-arm.y,d=hypot(x,y)
    const span=clamp(d,Math.abs(a-b)+.002,a+b-.00021)
    const run=(span*span+a*a-b*b)/(2*span)
    const bow=(front?1:-1)*sqrt(Math.max(0,a*a-run*run))
    arm.x=fetlock.x-x/d*span
    arm.y=fetlock.y-y/d*span
    const bend=joints[2].bone.position
    bend.x=arm.x+(x*run-y*bow)/d
    bend.y=arm.y+(y*run+x*bow)/d
    const shoulder=joints[0].bone.position
    shoulder.x=hip.x+dx*.101
    shoulder.y=hip.y+bob+pitch*hip.x
    for(let i=0;i<4;i++){
      const bone=joints[i].bone,p=bone.position,q=joints[i+1].bone.position
      bone.rotation.z=(atan2(q.y-p.y,q.x-p.x)-angles[i])*(i?.991:.64)
    }
  }
}

export function makeRig(meshes:ReturnType<typeof prepare>,material:T.Material){
  const rig=bones()
  const {body,throat,neck,head,jaw,tail,mid,tip,flank}=rig
  const root=new T.Group()
  root.name='Græsning'
  root.userData.moving=true
  root.add(...rig.roots)
  root.updateMatrixWorld(true)
  const skin=new T.SkinnedMesh(meshes.ewe.near,material)
  skin.bind(new T.Skeleton(rig.all))
  skin.layers.enable(1)
  skin.castShadow=skin.receiveShadow=true
  skin.boundingSphere=new T.Sphere(new T.Vector3(.175,.467,0),1.016)
  root.add(skin)
  const feet=flank.flatMap(({front,back})=>[front,back].map(({joints})=>({
    hoof:joints[4].bone,spot:under(root,0,0,1,1)
  })))
  // Do not change the outline of an animal the walker is looking at.
  let close:Species|undefined
  function pose(species:Species,range:number,time:number,phase:number,walk:number,trot:number,
    graze:number,look:number,alert:number){
    const cow=species==='cow',lamb=species==='lamb'
    const levels=meshes[species]
    if(range>=6.57||close!==species)skin.geometry=range<6.57?levels.near:range<19.22?levels.mid:levels.far
    close=range<6.57?species:undefined
    const beat=sin(phase*tau)*walk
    const canter=cos(phase*tau*2+.21)*walk
    const breath=sin(time*(cow?1.616:lamb?3.022:2.213))
    const bob=(.012+.017*trot)*canter+.0026*breath-.013*graze
    const pitch=.017*sin(phase*tau*2+.86)*walk-.038*graze
    body.bone.position.set(0,.512+bob,.014*beat+.0028*breath)
    body.bone.rotation.set(-beat*.046,.026*beat,pitch)
    body.bone.scale.z=1+.016*breath

    // Solve the grazing angle from the length of the neck and muzzle.
    // The head rocks independently as the animal plucks the grass.
    const nod=.527*alert+.041*breath-.037*canter
    const poll=.311+.241*nod+.032*sin(time*1.217)
    const pad=cow?.279:lamb?.222:.247
    const nip=Math.max(0,sin(time*3.6))**5
    const down=-.661+.113*nip+.052*sin(2.03*time)
    const reach=asin(clamp((.021+.025*nip-pad*sin(down-.697)-(.55+bob+.252*pitch))/.363,-.971,.94))-.234
    const tilt=poll+(reach-poll)*graze-pitch
    const cant=.478*look
    neck.bone.rotation.set(0,cant,tilt,'YZX')
    throat.bone.rotation.set(0,cant*.5,tilt*.5,'YZX')
    head.bone.rotation.set(.064*look+.022*sin(1.486*time),.522*look,
      (1-graze)*(.174*nod+.026*breath)+graze*down-tilt-pitch,'YZX')
    const chew=(1-.81*walk)*(sin(time*(cow?6.114:8.542))+.21*sin(time*17.112))
    jaw.bone.rotation.z=-.041-.032*chew
    jaw.bone.position.z=.006*chew
    const flick=Math.max(0,sin(1.187*time))**6
    tail.bone.rotation.set(.17*beat+.49*flick*sin(6.571*time),.104*beat,-.157*walk-.24*flick)
    mid.bone.rotation.set(.517*flick*sin(6.571*time-.99)+.144*beat,0,-.243*flick)
    tip.bone.rotation.set(.521*flick*sin(6.571*time-1.6)+.159*sin(time*2.7),0,-.25*flick)
    const blink=1-ease(Math.abs((time+1.273)%4.673-2.332),.034,.137)
    for(const {s,ear,lid,front,back}of flank){
      const twitch=Math.max(0,cos(time*1.221+s*1.126))**21
      ear.bone.rotation.set(s*(.087*sin(2.372*time)+.274*twitch-.181*alert-.123*canter),
        s*(.38*twitch+.26*alert-.11*graze),0)
      lid.bone.position.y=lid.rest.y-head.rest.y-.0137*blink
      front.step(phase,walk,trot,bob,pitch,graze,cow)
      back.step(phase,walk,trot,bob,pitch,graze,cow)
    }
    // At close range the four cloven hooves sit outside the pooled
    // shadow under the belly. Follow each toe until it leaves the road.
    for(const {hoof,spot} of feet){
      const pressure=ease(hoof.position.y,.087,.036)*ease(range,10,6)
      spot.visible=pressure>.025
      if(!spot.visible)continue
      spot.position.set(hoof.position.x+.007-.039*hoof.rotation.z,.009,hoof.position.z)
      spot.scale.set(.219*pressure,.148*pressure,1)
    }
  }
  return {root,skin,pose}
}
