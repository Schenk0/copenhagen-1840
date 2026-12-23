import * as T from 'three'
import type {armature} from '../../costume'
import {Batch,type V} from '../../geometry'
import {reaching} from '../../handwork'

const {cos,sin,PI}=Math
const smooth=T.MathUtils.smoothstep
const tool=new T.MeshStandardMaterial({roughness:.472,side:T.DoubleSide,vertexColors:true})
tool.userData.actor=true

// Picture plane in the painter's coordinates. The panel tilts away
// slightly, so higher strokes must reach a little farther forward.
export const picturePlane=(y:number)=>.578+(y-1.339)*.107

function palette(){
  const paint=new Batch()
  const edge=(i:number,y:number):V=>{
    const a=PI*i/19
    return [.159*cos(a),y,.096*sin(a)+.022*cos(a+.8)]
  }
  for(let i=0;i<38;i++){
    paint.tri(0x996c39,edge(i,0),edge(i+1,0),[0,0,0])
    paint.tri(0x775332,edge(i,-.011),edge(i+1,-.011),[0,-.011,0])
    paint.quad(0x533923,edge(i,-.011),edge(i,0),edge(i+1,0),edge(i+1,-.011))
  }
  const colours=[0xe6d7bd,0x414534,0xc18936,0x99512e,0x462e23,0x536675,0xeee7d7]
  for(const [i,c]of colours.entries()){
    const [x,,z]=edge(12+i*3,0)
    paint.post(c,[x*.813,z*.751],0,.011,.014+.004*(i%2),.006,9)
    paint.post(c,[x*.763,z*.673],0,.004,.013,.012,9)
  }
  return paint
}

function brush(){
  const brush=new Batch()
  brush.post(0x754727,[0,0],.024,.312,.006,.0037,9)
  brush.post(0xcca55a,[0,0],.017,.044,.005,.0064,9)
  brush.post(0x573326,[0,0],0,.021,.0012,.005,9)
  return brush
}

export function painting(root:T.Group,pose:ReturnType<typeof armature>){
  const nib=brush().mesh(root,tool)!
  const board=palette().mesh(root,tool)!
  for(const o of [nib,board])o.layers.enable(1)
  const hands=reaching(pose)
  const palm=new T.Vector3(),axis=new T.Vector3(),colour=new T.Vector3()
  const wrist=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-PI/2)
  const grip=new T.Quaternion(),tilt=new T.Euler()
  const up=new T.Vector3(0,1,0)
  return function paint(time:number){
    const t=time%8.962
    // Draw the eye off the canvas to the subject and back, then load
    // the brush. Keep the end of the brush on the moving palette.
    const look=smooth(t,2.117,2.748)*(1-smooth(t,3.636,4.173))
    const wait=smooth(t,1.836,2.429)*(1-smooth(t,4.007,4.533))
    const load=smooth(t,6.677,7.443)*(1-smooth(t,8.231,8.962))
    const dip=smooth(t,7.417,7.581)*(1-smooth(t,8.131,8.341))
    const mark=(1-wait)*(1-load),dab=Math.max(0,cos(time*7.327))**3
    const sway=.013*sin(time*1.93)
    const {head,spine,chest,pelvis}=pose
    pelvis.bone.position.z=.026-.022*look
    spine.bone.rotation.set(.111+sway-.087*look,.087-.211*load,-.041+.046*look)
    chest.bone.rotation.set(.017-.042*look,.114+.058*sin(time*1.155)-.124*load,.028)
    head.bone.rotation.x=.242+.349*load-.337*look+.048*cos(time*1.56)
    head.bone.rotation.y=-.354+.678*look+.635*load-.111*sin(time*.818)
    board.position.set(.224-.038*load,1.129+.039*load+sway,.364+.033*load)
    board.rotation.set(.187-.125*load,-.089+.057*sin(time*1.61),.065+.034*look)
    palm.set(.007,-.021,-.078).applyQuaternion(board.quaternion).add(board.position)
    grip.setFromEuler(tilt.set(.258,.123,1.129)).multiply(wrist)
    hands(1,palm,grip)
    const row=1.311+.089*cos(.884*time)+mark*.027*sin(time*5.264)
    nib.position.set(-.064+.078*sin(time*1.427)+mark*.031*cos(time*5.033),
      row-.101*wait,picturePlane(row)-.007-.162*wait-.031*dab*mark)
    colour.set(-.104+.019*sin(time*8),.014,-.011+.016*cos(time*8)).applyQuaternion(board.quaternion).add(board.position)
    nib.position.lerp(colour,load)
    nib.position.y+=load*(1-dip)*.087
    axis.set(-.413-.316*load+.066*cos(time*4.25),-.218+.812*load+.067*sin(time*3.93),-.911+.593*load).normalize()
    nib.quaternion.setFromUnitVectors(up,axis)
    palm.copy(nib.position).addScaledVector(axis,.113)
    palm.x-=.024
    palm.y-=.009
    grip.setFromEuler(tilt.set(-.171+.366*load,.351-.453*load,-.557-.263*look)).multiply(wrist)
    hands(0,palm,grip)
    pose.sides[0].knuckle.bone.rotation.z=1.043
    pose.sides[0].tips.bone.rotation.z=1.083
  }
}
