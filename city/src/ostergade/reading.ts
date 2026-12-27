import * as T from 'three'
import {Activity} from '../exercits/activity'
import {performer,smooth} from '../gadeliv/stage'
import {dist,type P} from '../geometry'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {paperPeriod} from './motion'
import {axis,desk,floor,point} from './plan'

const {sin,cos,PI}=Math
const width=.399,height=.572,centre=point(desk.x,desk.d)

// UV, fingertips and paper all follow the same bent sheet. Across is
// measured to the reader's right and down goes from masthead to footer.
function sheet(root:T.Group,map:T.Texture){
  const grid=new T.PlaneGeometry(width,height,9,13)
  const material=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.864,color:0xffefcf})
  material.userData.actor=true
  const mesh=new T.Mesh(grid,material)
  mesh.castShadow=mesh.receiveShadow=true
  mesh.layers.enable(1)
  mesh.frustumCulled=false
  root.add(mesh)
  const xyz=grid.getAttribute('position'),uv=grid.getAttribute('uv'),v=new T.Vector3()
  let pitch=0,lift=0,curl=0,bend=0,shift=0
  function at(across:number,down:number){
    const along=(down-.5)*height,x=(across-.5)*width
    const flex=bend*sin(down*PI)*(.47+across)+curl*(1-down)*sin(across*PI)
    const z=along*cos(pitch)+shift+flex*sin(pitch)
    const y=desk.h+.018+lift+(height*.5-along)*sin(pitch)+flex*cos(pitch)
    return v.set(x-.052,y,z)
  }
  function update(time:number,show:number,receive:number,turn:number){
    pitch=.066+.554*show+.086*receive+show*.026*sin(time*3.13)
    lift=.046*receive+.012*turn
    shift=-.049+.103*receive-.024*turn
    curl=.013*sin(time*2.7)*show+.024*turn
    bend=.019+.011*sin(3.47*time)*show+.011*receive
    for(let i=0;i<xyz.count;i++){
      at(uv.getX(i),1-uv.getY(i))
      xyz.setXYZ(i,v.x,v.y,v.z)
    }
    xyz.needsUpdate=true
    grid.computeVertexNormals()
  }
  return {at,update}
}

function hold(id:number,root:T.Group,x:number,z:number){
  const {actor,grasp,plant,expression,pose}=performer(root,id)
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(x,0,z)
  const direction=z>0?-1:1
  if(z>0)actor.rotation.y=PI
  under(root,x,z,.699,.684)
  function grip(i:number,p:T.Vector3,angle:number,curl:number,yaw:number,roll:number){
    grasp(i,(p.x-x)*direction,p.y,(p.z-z)*direction,angle,yaw,roll)
    const {knuckle,tips,s}=pose.sides[i]
    knuckle.bone.rotation.z=-s*curl
    tips.bone.rotation.z=-s*curl*.745
  }
  function rest(time:number,range:number,glance:number){
    plant(0,-.139,.093,.092,0,-.159,1)
    plant(1,.161,.093,-.055,0,.203,1)
    for(const {hem,train,hip} of pose.sides){
      hem.bone.rotation.x=z>0?.079+hip.bone.rotation.x*.27:hip.bone.rotation.x*.526
      train.bone.rotation.x=.025
    }
    expression(time+(z>0?.27:1.75),range,.086+.246*glance,.228+.203*glance)
    fingers(time,0,0)
  }
  return {pose,grip,rest}
}

export function exchange(parent:T.Group,map:T.Texture){
  const root=new Activity('Onsdagens Avis')
  root.position.set(centre[0],floor,centre[1])
  root.rotation.y=Math.atan2(axis.dz,-axis.dx)
  parent.add(root)
  const paper=sheet(root,map)
  const clerk=hold(23,root,0,-.781),visitor=hold(6,root,-.159,.806)
  const c=clerk.pose,g=visitor.pose,v=new T.Vector3()
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(centre,eye)
    root.visible=range<16
    if(!root.visible||range>8&&time-last<.084)return
    last=time
    const t=time%paperPeriod
    const show=smooth(t,.54,1.971)-smooth(t,8.537,10.13)
    const reach=smooth(t,1.464,2.676)-smooth(t,8.413,9.321)
    const receive=smooth(t,2.761,3.456)-smooth(t,7.636,8.446)
    const pointOut=smooth(t,3.969,4.782)-smooth(t,6.017,6.741)
    const glance=smooth(t,6.783,7.278)-smooth(t,8.114,8.752)
    const nod=smooth(t,7.315,7.64)-smooth(t,7.662,7.983)
    paper.update(time,show,receive,pointOut)
    const lean=.235-.126*show+.148*receive
    c.pelvis.bone.position.set(-.022-.023*pointOut,.916-.022*lean,.037+.057*pointOut)
    c.spine.bone.rotation.set(lean,.042-.089*pointOut,.024+.033*pointOut)
    c.chest.bone.rotation.set(.053+.014*sin(2.07*time),-.127*pointOut,0)
    c.head.bone.rotation.set(.371-.143*show+.076*pointOut-.391*glance,.059+.119*pointOut,-.041+.024*sin(time))
    clerk.grip(0,paper.at(.038,.061),-1.09-.509*show,.621,.37,-.128)
    const a=paper.at(.961,.058)
    // The away hand lets go and comes around the edge from above.
    a.x+=pointOut*(.032-.041*smooth(t,4.778,5.83))+.092*sin(pointOut*PI)
    a.z+=.141*pointOut+.063*sin(pointOut*PI)
    a.y+=.051*sin(pointOut*PI)-.105*pointOut
    clerk.grip(1,a,-1.053-.433*show+.081*pointOut,.603-.394*pointOut,-.213-.232*pointOut,.249)
    clerk.rest(time,range,glance)
    g.pelvis.bone.position.set(-.028*reach,.926-.012*reach,.019+.044*reach)
    g.spine.bone.rotation.set(.093+.166*reach-.033*glance,-.114,.042*reach)
    g.chest.bone.rotation.set(.055+.084*reach,-.035,.023*sin(1.47*time))
    g.head.bone.rotation.set(.36-.127*reach-.193*glance+.114*nod+.019*sin(2.67*time),-.096+.196*pointOut,-.033+.031*glance)
    for(let i=0;i<2;i++){
      const s=i?1:-1,target=paper.at(i?.027:.966,.943)
      v.set(-.159-s*.192,1.014+.008*sin(time+s),.322).lerp(target,reach)
      v.y+=.067*sin(PI*reach)
      visitor.grip(i,v,-1.067-.298*reach,.199+.321*reach,-s*.238,s*.119)
    }
    visitor.rest(time,range,glance)
  }
}
