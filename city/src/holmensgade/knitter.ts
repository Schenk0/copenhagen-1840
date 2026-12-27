import {type Group,Vector3,DynamicDrawUsage} from 'three'
import {Activity} from '../exercits/activity'
import {box,performer,piece,smooth} from '../gadeliv/stage'
import {dist,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {brass,bright,iron,oak,pitch,teeth,walnut} from './loom'
import {stroke} from './motion'
import {axis,floor,worker} from './plan'

const {PI,sin,cos}=Math
const sides=[-1,1]
const hub=.446,depth=.99,heel=.148,pivot=.159
const up=new Vector3(0,1,0)

// A thread or a connecting rod with one fixed and one moving end.
function line(root:Group,c:number,r:number,a:V){
  const m=piece(root,b=>rod(b,c,[0,0,0],[0,1,0],r,5))
  m.position.set(...a)
  const v=new Vector3()
  return (x:number,y:number,z:number)=>{
    v.set(x-a[0],y-a[1],z-a[2])
    m.scale.y=v.length()
    m.quaternion.setFromUnitVectors(up,v.normalize())
  }
}

function pulley(root:Group){
  const wheel=piece(root,b=>{
    for(const s of sides){
      const p=(a:number):V=>[.166*cos(a),.166*sin(a),.014*s]
      for(let j=0;j<20;j++)rod(b,walnut,p(j*PI/10),p((j+1)*PI/10),.013,5)
    }
    for(let i=0;i<6;i++){
      const a=i*PI/3
      rod(b,oak,[0,0,0],[.166*cos(a),.166*sin(a),0],.014,6)
    }
    rod(b,brass,[0,0,-.041],[0,0,.041],.031,11)
  })
  wheel.position.set(0,hub,depth)
  return wheel
}

function treadle(root:Group,s:number){
  const x=s*.163
  const arm=piece(root,b=>{
    box(b,oak,0,0,.418,.061,.042,.885)
    box(b,walnut,0,.021,.281,.119,.022,.308)
    for(const z of [.181,.215,.249,.283,.317,.351,.385])box(b,0x95623b,0,.034,z,.113,.006,.008)
    for(const z of [0,.793]){
      box(b,iron,0,0,z,.075,.05,.058)
      rod(b,brass,[-.044,0,z],[.044,0,z],.011,7)
    }
  })
  arm.position.set(x,pivot,heel)
  const reach=s===0?.767:.841
  const cord=line(root,s?0x9b8057:iron,s?.005:.009,[x,s?hub:.889,s?depth:.931])
  return (angle:number)=>{
    arm.rotation.x=angle
    cord(x,pivot-reach*sin(angle),heel+reach*cos(angle))
  }
}

function carriage(root:Group){
  const hands=piece(root,b=>{
    box(b,iron,0,1.087,.731,.813,.086,.073)
    box(b,oak,0,1.116,.705,.779,.043,.071)
    box(b,bright,0,1.057,.699,.642,.026,.057)
    box(b,iron,0,1.018,.761,.727,.049,.067)
    for(const s of sides){
      box(b,brass,s*.381,1.089,.719,.081,.098,.107)
      rod(b,iron,[s*.381,1.095,.69],[s*.364,.917,.534],.021,8)
      rod(b,brass,[s*.367,.93,.542],[s*.235,.93,.542],.023,8)
      rod(b,walnut,[s*.336,.93,.542],[s*.244,.93,.542],.028,9)
      rod(b,brass,[s*.376,.914,.543],[s*.376,.958,.543],.028,8)
    }
    for(let i=0;i<11;i++)box(b,brass,(i-5)*.045,1.081,.662,.013,.019,.016)
  })
  const shuttle=piece(root,b=>{
    box(b,brass,0,1.163,.706,.074,.067,.117)
    box(b,iron,0,1.053,.633,.021,.186,.018)
    rod(b,0x314663,[0,.974,.634],[0,.921,.668],.003,5)
  })
  const thread=line(root,0x405270,.0038,[-.076,1.585,.709])
  const press=piece(root,b=>{
    box(b,bright,0,.975,.613,.564,.028,.026)
    for(const s of sides){
      rod(b,iron,[s*.283,.976,.613],[s*.303,1.045,.954],.013,6)
      rod(b,iron,[s*.303,1.045,.954],[s*.303,.823,.954],.011,6)
    }
  })
  // Stagger the fall of the jacks under the travelling carrier. The full
  // row of sinkers shares a moving buffer, even during the transfer.
  const jacks=piece(root,b=>{
    for(let i=0;i<teeth;i++)box(b,i%2?bright:iron,(i+.5-teeth*.5)*pitch+pitch*.5,.996,.704,.004,.119,.047)
  })
  const xyz=jacks.geometry.getAttribute('position')
  const rest=Float32Array.from(xyz.array)
  if('setUsage' in xyz)xyz.setUsage(DynamicDrawUsage)
  return (motion:ReturnType<typeof stroke>)=>{
    const {travel,press:close,seat,lift,pull,side,feed}=motion
    const dy=.037*lift-.014*seat
    hands.position.set(0,dy,pull)
    jacks.position.copy(hands.position)
    shuttle.position.x=.237*travel
    thread(shuttle.position.x,1.189,.699)
    press.position.y=-.033*close
    for(let i=0;i<xyz.count;i++){
      const k=3*i,x=rest[k]
      const fall=smooth((shuttle.position.x-x)*side,-.013,.018)
      const sink=Math.round(x/pitch)%2===0?fall*feed:seat
      xyz.setY(i,rest[k+1]-.031*sink)
    }
    xyz.needsUpdate=true
    return dy
  }
}

export function knitter(parent:Group){
  const root=new Activity('Strømpestolen')
  root.position.set(worker[0],floor,worker[1])
  root.rotation.y=Math.atan2(axis.dz,-axis.dx)
  parent.add(root)
  const {pose,plant,grasp,expression}=performer(root,3,4)
  const {pelvis,spine,chest,head}=pose
  const fingers=shapeFingers(pose,false,true)
  const wheel=pulley(root),middle=treadle(root,0),outer=sides.map(s=>treadle(root,s))
  const stitch=carriage(root)
  let previous=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,worker)
    root.visible=range<18
    if(!root.visible||range>8&&time-previous<.081)return
    previous=time
    const motion=stroke(time)
    const {t,side,travel,press,pull,pause}=motion
    const dy=stitch(motion)
    wheel.rotation.z=-.414*travel
    middle(.141*press)
    pelvis.bone.position.set(0,.601,-.009)
    spine.bone.rotation.set(.194+.79*pull-.109*pause,.096*travel-.194*pause,.016*sin(time*1.41))
    chest.bone.rotation.set(.088+.19*pull-.046*pause,.034*travel-.148*pause,0)
    head.bone.rotation.set(.348+dy-.196*pause,.226*travel-.881*pause,.031*sin(time*2.7))
    for(const [i,{s,hem,train,hip}] of pose.sides.entries()){
      const shift=s===side?0:smooth(t,.818,1.26)-smooth(t,2.073,2.438)
      const angle=.063+.081*travel*s
      outer[i](angle)
      const foot=(1-shift)*angle+shift*press*.141
      const raise=.067*sin(PI*shift)
      plant(i,s*.163*(1-shift),pivot+.132-.257*sin(foot)+raise,.405,foot,s*.021,1)
      hem.bone.rotation.x=hip.bone.rotation.x*.33
      train.bone.rotation.x=.069
      grasp(i,s*.291,.934+dy,.541+pull,-.961,-s*.098,-s*.13)
    }
    fingers(time,.67,0)
    expression(time,range,.041+.239*pause,.247+.141*press)
  }
}
