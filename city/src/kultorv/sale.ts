import {BufferGeometry,Color,CylinderGeometry,Float32BufferAttribute,Group,InstancedMesh,
  MeshStandardMaterial,Object3D,Points,PointsMaterial,Vector3} from 'three'
import {performer,piece,smooth,unit} from '../gadeliv/stage'
import {random} from '../geometry'
import {paint} from '../materials'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {heap} from './fuel'
import {cycle,first,last,scrape,tap} from './rhythm'
import {measure} from './site'

const {PI,sin,cos,sqrt}=Math
const grip=.229

// Eighteen potter. The nominal volume ends at the rim, not at the
// top of the heap. Model the inside as well as the outer staves.
function bushel(parent:Group){
  const tub=new Group()
  tub.name='Skjæppe'
  parent.add(tub)
  piece(tub,b=>{
    for(let i=0;i<20;i++){
      const a=i*PI/10,c=a+PI/10
      const ring=(r:number,h:number,t:number)=>unit.pos(r*cos(t),h,r*sin(t))
      const board=[0x845431,0x96673b,0x855937,0x724524,0x8c633c][i%5]
      for(const r of [.175,.188])b.quad(r===.175?0x503b2b:board,
        ring(r,-.107,a),ring(r,.09,a),ring(r,.09,c),ring(r,-.107,c))
      b.quad(0xb59061,ring(.175,.09,a),ring(.188,.09,a),ring(.188,.09,c),ring(.175,.09,c))
      for(const y of [-.087,.066])b.quad(0x3f3c38,
        ring(.19,y,a),ring(.19,y+.018,a),ring(.19,y+.018,c),ring(.19,y,c))
    }
    b.post(0x533b27,[0,0],-.106,-.091,.188,.188,20)
    for(const s of [-1,1]){
      rod(b,0x926138,[.182*s,0,0],[.28*s,0,0],.022,9)
      rod(b,0x383735,[.182*s,0,0],[.202*s,0,0],.032,8)
      rod(b,0x5c4230,[.28*s,0,0],[.289*s,0,0],.027,8)
    }
  })
  const load=piece(tub,b=>heap(b,random(1832),unit,0,.088,0,.169,.073,62))
  return {tub,load}
}

// Both palms and the release of each piece share the same rigid motion.
// One turn to the supply, a pause with the full measure, then a smaller
// second tilt to dislodge the last few pieces caught against a stave.
function swing(t:number){
  const across=smooth(t,.032,.462)-smooth(t,.814,1.633)
  const dip=smooth(t,.16,scrape)-smooth(t,.679,1.423)
  const turn=smooth(t,1.707,2.638)-smooth(t,4.163,5.476)
  const tilt=smooth(t,2.263,3.664)-smooth(t,3.997,4.936)
  const lift=smooth(t,1.131,1.877)-smooth(t,4.266,5.544)
  const shake=sin(28*(t-tap))*smooth(t,3.539,3.798)*(1-smooth(t,3.879,4.174))
  const yaw=.385*across-.331*turn
  const pitch=.047+.786*dip+1.846*tilt+.131*shake
  const x=.034+.293*across-.279*turn
  const y=1.092+.179*lift-.186*dip-.052*across-.062*tilt-.018*shake
  const z=.385+.063*across+.041*dip+.022*turn+.106*tilt
  return {x,y,z,yaw,pitch,dip,turn,tilt,across,lift}
}

// Black wood comes clear of the leading edge and falls under gravity.
// The sack hides each piece as it meets the pile at the bottom.
function cascade(parent:Group){
  const r=random(229)
  const geom=new CylinderGeometry(.286,.332,1,5).rotateZ(PI/2)
  const rock=geom.getAttribute('position')
  for(let i=0;i<rock.count;i++){
    const x=rock.getX(i),y=rock.getY(i),z=rock.getZ(i)
    rock.setXYZ(i,x-.224*y+.791*x*z,y+.114*x-.551*x*z,z)
  }
  geom.computeVertexNormals()
  const coal=new InstancedMesh(geom,new MeshStandardMaterial({
    roughness:.774,flatShading:true,userData:{actor:true}
  }),104)
  coal.name='Trækul'
  coal.frustumCulled=false
  coal.receiveShadow=true
  parent.add(coal)
  const p=new Object3D()
  const color=new Color()
  const lumps=Array.from({length:coal.count},(_,i)=>{
    const u=i/(coal.count-1)
    const land=first+(last-first)*(.08*u+.92*u**1.19)
    const t=land-.242+.057*u
    const {x,y,z,yaw,pitch}=swing(t)
    const side=(r()-.5)*.216
    const lip=sqrt(.175**2-side**2)
    const reach=lip*cos(pitch)+.092*sin(pitch)
    const a=x+cos(yaw)*side+sin(yaw)*reach
    const h=y+.092*cos(pitch)-lip*sin(pitch)
    const d=z+cos(yaw)*reach-sin(yaw)*side
    const speed=.216+.397*r(),flight=(sqrt(speed*speed+19.62*(h-.504))-speed)/9.81
    const vx=(-.328+.09*(r()-.5)+.52*side-a)/flight
    const vz=(.616+.21*(r()-.5)-d)/flight
    const size=i%5?.048+.066*r():.019+.026*r()
    coal.setColorAt(i,color.setHex([0x29272a,0x18181a,0x39393a,0x29272a][i%4]))
    return {t,a,h,d,speed,flight,vx,vz,size}
  })
  return (time:number)=>{
    const active=time>first-.296&&time<last+.236
    coal.visible=active
    if(!active)return
    let count=0
    for(const {a,d,h,flight,speed,size,t,vx,vz} of lumps){
      const age=time-t
      if(age<0||age>flight+.061)continue
      const y=h-speed*age-4.905*age*age
      if(y<.338)continue
      p.position.set(a+age*vx,y,d+age*vz)
      p.rotation.set(43*t+16*age,8*t-11*age,19*t+7*age)
      p.scale.set(size,.872*size,.918*size)
      p.updateMatrix()
      coal.setMatrixAt(count++,p.matrix)
    }
    coal.count=count
    coal.instanceMatrix.needsUpdate=true
  }
}

// A trace of carbon dust rises off the sack after the first impact.
function fines(parent:Group){
  const r=random(350)
  const dust=Array.from({length:26},()=>({x:.143*(r()-.5),y:.267*r(),z:.243*(r()-.5),delay:r()*.56}))
  const shape=new BufferGeometry()
  const p=new Float32BufferAttribute(new Float32Array(dust.length*3),3)
  shape.setAttribute('position',p)
  const map=paint(32,32,ctx=>{
    const fade=ctx.createRadialGradient(16,16,0,16,16,16)
    fade.addColorStop(0,'#ffffff')
    fade.addColorStop(1,'#ffffff00')
    ctx.fillStyle=fade
    ctx.fillRect(0,0,32,32)
  })
  const material=new PointsMaterial({map,size:.251,color:0x433732,transparent:true,depthWrite:false})
  const plume=new Points(shape,material)
  plume.frustumCulled=false
  parent.add(plume)
  return (time:number,d:number)=>{
    plume.visible=d<19&&time>first&&time<last+.592
    if(!plume.visible)return
    material.opacity=.055*smooth(time,first,first+.313)*(1-smooth(time,last,last+.592))
    for(let i=0;i<dust.length;i++){
      const {x,y,z,delay}=dust[i]
      const t=Math.max(0,time-first-delay)
      p.setXYZ(i,x-.328+.146*t,.615+(.258+y)*t,z+.616-.149*t)
    }
    p.needsUpdate=true
  }
}

function customer(parent:Group){
  const {actor,grasp,plant,pose,expression}=performer(parent,8,2)
  actor.position.set(-.936,0,.667)
  actor.rotation.y=PI/2
  under(actor,0,.011,.828,.836)
  const {pelvis,spine,chest,head,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  return (time:number,d:number,t:number)=>{
    const answer=smooth(t,1.333,1.907)-smooth(t,2.207,2.877)
    const heave=smooth(t,first-.211,first+.422)-smooth(t,last,4.632)
    const eye=smooth(t,.891,1.616)-smooth(t,2.873,3.64)
    const nod=.141*(1-smooth(Math.abs(t-2.064),0,.227))
    pelvis.bone.position.set(.03,.851-.019*heave,-.027)
    spine.bone.rotation.set(.381+.061*heave,.142,.028)
    chest.bone.rotation.y=.136*eye
    head.bone.rotation.set(.226-.663*eye+.069*heave+nod,.039+.29*eye,.062*sin(1.397*time))
    for(let i=0;i<2;i++){
      const {s}=sides[i]
      plant(i,.126*s,.093,.069*s,0,.12*s,1)
    }
    // One hand keeps the mouth open. The other signals for a share.
    grasp(1,.192,.757,.427,-.43,.134,.18)
    grasp(0,-.213-.108*answer,1.006+.269*answer,.321+.174*answer,-1.291-.728*answer,.143,.171)
    sides[0].knuckle.bone.rotation.z=.352
    sides[0].tips.bone.rotation.z=.414
    if(d<9)fingers(time,answer,0)
    expression(time+.98,d,.184+.44*eye,.18+.347*answer)
  }
}

export function sale(root:Group){
  const station=new Group()
  station.position.set(measure.x,0,measure.z)
  station.rotation.y=-Math.atan2(measure.dz,measure.dx)
  root.add(station)
  const {actor,pose,plant,grasp,expression}=performer(station,1,4)
  const {pelvis,spine,chest,head,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  under(actor,0,.043,.932,.819)
  const {tub,load}=bushel(station)
  const pour=cascade(station)
  const dust=fines(station)
  const buy=customer(station)
  const hand=new Vector3()
  return (time:number,d:number)=>{
    const t=time%cycle
    const {x,y,z,yaw,pitch,dip,turn,tilt,across,lift}=swing(t)
    tub.position.set(x,y,z)
    tub.rotation.set(pitch,yaw,0,'YXZ')
    const full=smooth(t,.511,.728)-smooth(t,first-.26,last-.195)
    load.visible=full>.05
    load.position.y=-.146*(1-full)
    pour(t)
    dust(t,d)
    const shift=.103*across-.085*turn
    const glance=smooth(t,1.221,1.753)-smooth(t,2.312,2.684)
    pelvis.bone.position.set(shift,.869-.106*dip-.019*turn,-.034*dip+.016*tilt)
    pelvis.bone.rotation.y=.416*yaw
    spine.bone.rotation.set(.135+.398*dip+.134*tilt-.091*lift,.482*yaw,-.551*shift)
    chest.bone.rotation.y=.191*yaw
    head.bone.rotation.set(.216-.141*dip-.323*glance+.05*sin(2*time),-.551*glance-.092*tilt,-.034)
    for(let i=0;i<2;i++){
      const {s}=sides[i]
      plant(i,s*.163,.093,.049*s,0,s*.176,1)
      hand.set(s*grip,0,0).applyQuaternion(tub.quaternion).add(tub.position)
      grasp(i,hand.x,hand.y,hand.z,-1.138+.398*pitch,yaw,.044*s)
    }
    if(d<9)fingers(time,0,0)
    expression(time,d,.131+.336*glance,.352*dip+.17*lift)
    buy(time,d,t)
  }
}
