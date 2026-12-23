import * as T from 'three'
import {clamp} from './geometry'
import {ease} from './hoof'
import {houndCoat} from './houndCoat'

const {PI,sin,cos,hypot,atan2,sqrt}=Math
const tau=2*PI
type Joint={bone:T.Bone;rest:T.Vector3;index:number}
const fore=[[.163,.495],[.237,.398],[.167,.265],[.176,.089],[.203,.022]]
const hind=[[-.218,.482],[-.224,.461],[-.158,.309],[-.302,.169],[-.323,.022]]

function rig(){
  const bones:T.Bone[]=[],roots:T.Bone[]=[]
  function joint(parent:Joint|null,x:number,y:number,z=0){
    const bone=new T.Bone()
    const rest=new T.Vector3(x,y,z)
    bone.position.copy(rest)
    if(parent){
      bone.position.sub(parent.rest)
      parent.bone.add(bone)
    }else roots.push(bone)
    bones.push(bone)
    return {bone,rest,index:bones.length-1}
  }
  const body=joint(null,0,.405)
  const neck=joint(body,.174,.455),head=joint(neck,.321,.611)
  const tail=joint(body,-.297,.49),mid=joint(tail,-.407,.474),tip=joint(mid,-.519,.48)
  const sides=[-1,1].map(s=>{
    const ear=joint(head,.302,.665,s*.061)
    const lid=joint(head,.389,.634,s*.052)
    function leg(front:boolean){
      const rest=front?fore:hind
      const joints=rest.map(([x,y])=>joint(null,x,y,s*(front?.068:.071)))
      return {joints,step:stride(joints,front,s)}
    }
    return {s,ear,lid,front:leg(true),back:leg(false)}
  })
  return {bones,roots,body,neck,head,tail,mid,tip,sides}
}

function bind(geometry:T.BufferGeometry,rigging:ReturnType<typeof rig>){
  const p=geometry.getAttribute('position'),tags=geometry.getAttribute('uv1')
  const ids=new Uint8Array(4*p.count),weights=new Float32Array(4*p.count)
  const {body,neck,head,tail,mid,tip,sides}=rigging
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const part=Math.floor(tags.getX(i)*32)
    const {front,back,ear,lid}=sides[Number(z>0)]
    const ahead=x>0
    const [blade,arm,shin,pastern,paw]=(ahead?front:back).joints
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
    if(part===1)pair(head,ear,ease(y,.683,.646))
    else if(part===2){
      if(x>-.368)pair(body,tail,ease(-x,.294,.355))
      else if(x>-.471)pair(tail,mid,ease(-x,.369,.445))
      else pair(mid,tip,ease(-x,.472,.567))
    }else if(part===5)add(lid)
    else if(part===3||part===4)add(head)
    else if(part===6)add(paw)
    else if(y<.219){
      if(y<.063)pair(paw,pastern,ease(y,.031,.062))
      else pair(pastern,shin,ahead?ease(y,.066,.116):ease(y,.139,.203))
    }else if(part===7||x>.302||(x>.13&&x*.68+y*.73>.476)){
      const rotate=ease(x*.63+y*.777,.577,.654)
      const reach=ease(x*.81+y*.587,.395,.506)
      add(body,(1-reach)*(1-rotate))
      add(neck,reach*(1-rotate))
      add(head,rotate)
    }else{
      const flank=ahead?ease(x,.103,.154):ease(x,-.096,-.169)
      const high=ahead?ease(y,.262,.44):ease(y,.268,.46)
      const width=ease(Math.abs(z),.025,.086)
      const leg=flank*(1-high)*(1-(1-width)*ease(y,ahead?.236:.312,ahead?.299:.359))
      const shoulder=ahead?ease(y,.302,.419):0
      const bend=ahead?ease(y,.233,.301):ease(y,.262,.355)
      const throat=ahead?ease(x*.81+y*.587,.395,.506)*ease(y,.276,.445):0
      add(body,(1-leg)*(1-throat))
      add(neck,(1-leg)*throat)
      add(blade,leg*shoulder)
      add(arm,leg*(1-shoulder)*bend)
      add(shin,leg*(1-bend))
    }
  }
  geometry.setAttribute('skinIndex',new T.BufferAttribute(ids,4))
  geometry.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
}

// Four-beat walk becoming a diagonal trot. A paw rolls off its toes
// before coming forward. The elbow or stifle closes behind that arc.
export function dogStride(speed:number){
  return .748+.336*ease(speed,.88,1.58)
}

function stride(joints:Joint[],front:boolean,s:number){
  const [blade,arm,shin,pastern,paw]=joints
  const rest=front?fore:hind
  const [top,hip,knee,ankle,toe]=rest
  const a=hypot(knee[0]-hip[0],knee[1]-hip[1])
  const b=hypot(ankle[0]-knee[0],ankle[1]-knee[1])
  const angles=rest.slice(0,4).map(([x,y],i)=>atan2(rest[i+1][1]-y,rest[i+1][0]-x))
  const side=s>0?.5:0
  return function step(phase:number,speed:number,walk:number,bob:number,pitch:number,turn:number,pawUp=0){
    const trot=ease(speed,.88,1.58)
    const delay=side+(front?.218+.282*trot:0)
    const t=(phase-delay+2)%1
    const stance=(front?.636:.619)-.151*trot
    const u=t/stance
    const v=Math.max(0,(t-stance)/(1-stance))
    const roll=front?-.442:-.513
    const fold=sin(PI*v)**2
    const travel=dogStride(speed)*stance*.5
    const dx=u<=1?travel*(1-2*u):travel*(2*v*v*(3-2*v)-1)-.047*sin(tau*v)
    const push=-.76*pawUp+walk*(u<=1?.088*(1-ease(u,0,.097))+roll*ease(u,.893,1):
      roll-(front?.806:.442)*fold+(.088-roll)*ease(v,.33,.833))
    const lift=(front?.046:.039)*(1+.36*trot)*sin(PI*v)**1.39
    const offset=s*(front?.037:-.049)*(1-walk)
    const reach=.024*pawUp+walk*(dx+(front?.036:.041))+offset
    const foot=paw.bone.position
    foot.x=toe[0]+reach
    foot.y=Math.max(.022,.022*cos(push)+(push<0?-.043:.033)*sin(push))+walk*lift+.058*pawUp
    paw.bone.rotation.z=push
    const angle=front?1.51*reach-.636*walk*fold-.863*pawUp:2.74*reach+.679*walk*fold
    const wrist=pastern.bone.position
    wrist.x=foot.x+(ankle[0]-toe[0])*cos(angle)-(ankle[1]-toe[1])*sin(angle)
    wrist.y=foot.y+(ankle[0]-toe[0])*sin(angle)+(ankle[1]-toe[1])*cos(angle)
    const shoulder=arm.bone.position
    shoulder.x=hip[0]+reach*(front?.284:.105)+walk*(front?.012:.003)*fold
    shoulder.y=hip[1]+bob+pitch*hip[0]+walk*((front?.025:.006)*fold+.006*cos(t*tau+.36))
    const x=wrist.x-shoulder.x,y=wrist.y-shoulder.y,d=hypot(x,y)
    const dist=clamp(d,Math.abs(a-b)+.004,a+b-.00057)
    const bend=(dist*dist+a*a-b*b)/(2*dist)
    const normal=(front?-1:1)*sqrt(Math.max(0,a*a-bend*bend))
    shoulder.x=wrist.x-x/d*dist
    shoulder.y=wrist.y-y/d*dist
    const elbow=shin.bone.position
    elbow.x=shoulder.x+(x*bend-y*normal)/d
    elbow.y=shoulder.y+(y*bend+x*normal)/d
    const topBone=blade.bone.position
    topBone.x=top[0]+.169*(shoulder.x-hip[0])
    topBone.y=top[1]+bob+pitch*top[0]
    for(let i=0;i<5;i++){
      const {bone,rest}=joints[i]
      const p=bone.position
      p.z=rest.z+s*.015*walk*fold+turn*(.097-p.y)*p.x*.76
      if(i<4){
        const q=joints[i+1].bone.position
        const tilt=atan2(q.y-p.y,q.x-p.x)-angles[i]
        bone.rotation.z=i===0?tilt*.62:tilt
      }
    }
  }
}

export function houndRig(parts:T.Object3D){
  const root=new T.Group()
  root.name='Market dog'
  root.userData.moving=true
  root.renderOrder=-4
  const skeleton=rig()
  const {bones,roots,body,neck,head,tail,mid,tip,sides}=skeleton
  root.add(...roots)
  root.updateMatrixWorld(true)
  function part(suffix:string){
    const mesh=parts.getObjectByName('pointer'+suffix)
    if(!(mesh instanceof T.Mesh))throw Error('Missing dog mesh '+suffix)
    const geo:T.BufferGeometry=mesh.geometry
    bind(geo,skeleton)
    return geo
  }
  const close=part(''),medium=part('_mid'),far=part('_far')
  const skin=new T.SkinnedMesh(close,houndCoat())
  skin.bind(new T.Skeleton(bones))
  skin.boundingSphere=new T.Sphere(new T.Vector3(0,.348,0),.958)
  skin.layers.enable(1)
  skin.castShadow=skin.receiveShadow=true
  root.add(skin)
  function pose(time=0,phase=0,speed=0,sniff=0,look=0,turn=0,dist=2,beg=0){
    skin.geometry=dist<6.3?close:dist<19?medium:far
    const walk=ease(speed,.026,.594),trot=ease(speed,.88,1.58)
    const a=phase*tau
    const beat=sin(a)*walk
    const rapid=cos(2*a+.26)
    const bob=(.009+.009*trot)*(rapid-.49)*walk+.002*sin(time*2.7)-.043*sniff
    const pitch=-.224*sniff+.042*sin(2*a-.06)*walk*(1-trot)+.008*sin(time*1.8)
    const idle=sin(.957*time)
    body.bone.position.set(0,.405+bob,.013*beat+.009*idle*(1-walk)+.012*beg)
    body.bone.scale.z=1+.016*sin(time*3.771)
    body.bone.rotation.set(-beat*.046+.006*idle,.029*beat,pitch)
    neck.bone.rotation.set(0,.35*turn+.52*look,
      -.174*walk-.053*walk*rapid+.027*sin(time*2.15)-1.238*sniff+.112*look*look+.245*beg,'YZX')
    head.bone.rotation.set(-.073*look-.034*beat+.014*sin(time*2.545),.48*look+.19*turn,
      .025*sin(time*2.7)+.115*sniff+.11*look*look+.138*beg+.096*walk-.026*walk*sin(2*a),'YZX')
    const wag=sin(time*8.116)*(.253+.142*idle)+.463*beg*sin(time*12.438)
    tail.bone.rotation.set(0,.32*wag+.16*beat-.24*turn,.154+.252*sniff+.102*idle-.207*walk)
    mid.bone.rotation.set(0,.84*wag+.112*beat,.028*sin(time*3.71)-.087*walk*rapid)
    tip.bone.rotation.set(0,.21*sin(time*8.116-.62)+.113*wag,.096*sin(time*4.876))
    const blink=1-ease(Math.abs((time+.762)%3.671-1.837),.008,.098)
    for(const {s,ear,lid,front,back} of sides){
      const flap=.193*walk*(1+.418*trot)*(.52+.53*sin(2*a+.461+s*.342))
      ear.bone.rotation.set(-s*(flap+.09*sniff),s*(.026+.087*beat),.052*idle-.091*walk+1.23*sniff+.094*beat)
      lid.bone.position.y=lid.rest.y-head.rest.y-.0094*blink
      front.step(phase,speed,walk,bob,pitch,turn,s<0?beg:0)
      back.step(phase,speed,walk,bob,pitch,turn)
    }
  }
  return {root,pose}
}
