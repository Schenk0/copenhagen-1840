import * as T from 'three'
import type {armature} from '../costume'
import {Batch} from '../geometry'
import {reaching} from '../handwork'
import {paint} from '../materials'
import {rod} from '../moulding'
import {footingPose} from '../posture'
import {timber} from '../siding'

const wood=timber.clone()
wood.onBeforeCompile=timber.onBeforeCompile
wood.userData.actor=true
const iron=new T.MeshStandardMaterial({roughness:.646,metalness:.524,vertexColors:true,side:T.DoubleSide})
iron.userData.actor=true
let powder:T.CanvasTexture|undefined

// Andersen describes the paver's jomfru as a heavy wooden foot with
// an iron hoop below and a stick across the narrow top for arms.
function stamper(root:T.Group){
  const ram=new T.Group()
  const b=new Batch(),rim=new Batch()
  b.post(0x865330,[0,0],.024,.288,.127,.106,13)
  b.post(0x96704a,[0,0],.288,.476,.106,.066,13)
  b.post(0x936337,[0,0],.476,1.027,.066,.048,13)
  b.post(0xa98258,[0,0],1.026,1.048,.048,.041,13)
  rim.post(0x5d5547,[0,0],0,.067,.137,.134,13)
  rim.post(0x554331,[0,0],.161,.207,.124,.122,13)
  rim.post(0x645743,[0,0],.864,.893,.058,.056,13)
  rod(b,0x96673b,[-.302,.951,0],[.302,.951,0],.026,12)
  for(const s of [-1,1]){
    rod(b,0xbd986b,[s*.301,.951,0],[s*.322,.951,0],.029,12)
    rod(b,0xaf8554,[s*.322,.951,0],[s*.327,.951,0],.024,12)
    for(let i=0;i<12;i++){
      const end=(t:number):[number,number,number]=>[s*.327,.951+.024*Math.cos(t),.024*Math.sin(t)]
      b.tri(0x9b6949,[s*.327,.951,0],end(i*Math.PI/6),end((i+1)*Math.PI/6))
    }
  }
  for(const mesh of [b.mesh(ram,wood)!,rim.mesh(ram,iron)!])mesh.layers.enable(1)
  root.add(ram)
  return ram
}

function silt(root:T.Group){
  powder??=paint(64,64,ctx=>{
    const tint=ctx.createRadialGradient(32,32,1,32,32,31)
    tint.addColorStop(0,'#e1c39b9b')
    tint.addColorStop(.51,'#e3c9ac4b')
    tint.addColorStop(1,'#c7ab8e00')
    ctx.fillStyle=tint
    ctx.fillRect(0,0,64,64)
  })
  const dust=new T.Sprite(new T.SpriteMaterial({map:powder,transparent:true,depthWrite:false}))
  root.add(dust)
  return dust
}

export function pavingStones(root:T.Group,pose:ReturnType<typeof armature>){
  const ram=stamper(root),dust=silt(root)
  const {pelvis,spine,chest,head}=pose
  const grasp=reaching(pose),plant=footingPose(pose)
  const hold=new T.Vector3(),grip=new T.Quaternion()
  const tilt=new T.Euler()
  const {smoothstep}=T.MathUtils
  // Lift with the knees, then drop the tool under its own weight.
  // Three blows, then a short rest to inspect the seating of the stones.
  return function strike(clock:number){
    const t=clock%5.172
    const phase=t%1.153
    const drop=Math.max(0,phase-.649)
    const lift=t<3.459?Math.max(0,.307*smoothstep(phase,.071,.649)-4.905*drop*drop):0
    const strike=phase-.899
    const impulse=strike>0&&t<3.459?.026*Math.exp(-14*strike)*Math.sin(47*strike):0
    const transfer=lift/.307
    const rest=smoothstep(t,3.456,4.118)*(1-smoothstep(t,4.545,5.172))
    const dx=.042*Math.sin(clock*1.751)
    ram.position.set(.03*transfer,.047+lift+impulse,.493-.041*transfer)
    ram.rotation.z=dx*lift
    const high=transfer*.072
    pelvis.bone.position.set(dx*.38,.841+high+.038*rest,-.094+high)
    pelvis.bone.rotation.set(.096-.021*transfer,0,.026*Math.sin(clock))
    spine.bone.rotation.set(.361-.324*transfer-.191*rest,-.054,.031)
    chest.bone.rotation.set(.117-.084*transfer,.091,.008)
    head.bone.rotation.set(.31+.051*transfer-.312*rest,.458*rest,-.022)
    for(const [i,{s,hem}] of pose.sides.entries()){
      plant(i,s*.144,.093,s*.055,0,s*.234,1)
      hem.bone.rotation.x=-.527+.298*transfer+.079*rest
      hem.bone.position.z=.051-.035*transfer
      hold.set(s*.176,.931,.009).applyQuaternion(ram.quaternion).add(ram.position)
      grip.setFromEuler(tilt.set(-.646-.527*transfer,-s*Math.PI/2,0))
      grasp(i,hold,grip.premultiply(ram.quaternion))
    }
    const age=t<4.4?((t+.254)%1.153)/.683:1
    dust.visible=age<1&&t>.899&&t<3.887
    if(dust.visible){
      dust.material.opacity=.61*(1-age)
      dust.position.set(-.054+.213*age,.065+.163*age,.554)
      dust.scale.set(.247+.548*age,.119+.221*age,.21)
    }
  }
}
