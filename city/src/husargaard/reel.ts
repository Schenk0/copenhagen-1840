import {type Group,Vector3} from 'three'
import {box,oval,performer,piece,staging,tau} from '../gadeliv/stage'
import type {V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {ash,brass,hemp,walnut} from '../nyboder/rock'
import {shapeFingers} from '../posture'
import {ring} from '../timbers'
import {axle,reel as f,windingAt} from './site'

const {sin,cos}=Math
const crank=.129,radius=.361,{x,y,z}=axle

// The six bars of the reel carry one continuous winding. A shorter
// crank on the facing side keeps the operator's elbow clear of them.
export function winding(parent:Group){
  const at=(u:number,v:number)=>f.point(u,-v)
  const stage=staging(parent,{f,at,p:at(0,0),yaw:-Math.atan2(f.dz,f.dx)},'Garn til Søetaten')
  const {root,work,occupy,set,put}=stage
  occupy(0,0,.644,.577)
  occupy(.119,.804,.993,.547)
  work.wood.box(walnut,f,.119,.598,-.799,1.05,.068,.554)
  for(const s of sides){
    const n=-z+s*.169
    for(const k of sides)rod(work.wood,walnut,f.pos(.119+k*.423,0,n),f.pos(.119+k*.29,.588,n),.034)
    work.wood.box(ash,f,x,.877,n,.076,.552,.046)
    work.wood.box(walnut,f,x,y,n,.109,.131,.066)
  }
  set('wicker',-1.026,-.453,.091,1.381)
  for(const s of sides)put('bundle',-1.023+.143*s,.368,-.473,.446*s,.512)
  const wheel=piece(root,b=>{
    for(let i=0;i<6;i++){
      const a=i*tau/6,h=a+tau/6
      rod(b,walnut,[0,0,0],[radius*cos(a),radius*sin(a),0],.022)
      const end=(t:number,n:number,r=radius):V=>[r*cos(t),r*sin(t),n]
      rod(b,ash,end(a,-.127),end(a,.127),.024)
      for(let j=0;j<15;j++){
        const d=(j-7)*.011
        rod(b,[hemp,0xe6bf8c,0xefd6ad][j%3],end(a,d,radius+.029),end(h,d+.0018,radius+.029),.008,4)
      }
    }
    rod(b,brass,[0,0,-.268],[0,0,.24],.035,9)
    box(b,walnut,crank/2,0,-.257,crank+.037,.038,.038)
    rod(b,ash,[crank,0,-.24],[crank,0,-.388],.018)
    oval(b,brass,crank,0,-.392,.023)
  })
  wheel.position.set(x,y,z)
  const {plant,grasp,pose,expression}=performer(root,18,1)
  const fingers=shapeFingers(pose,false,true)
  const supply=new Vector3(-.922,.573,.443),guide=new Vector3(),tip=new Vector3()
  const eye=new Vector3(-.437,1.278,z)
  rod(work.wood,ash,f.pos(-.361,.611,-z),f.pos(eye.x,eye.y-.027,-z),.013)
  ring(work.iron,brass,f,eye.x,eye.y,-z,.025,.006)
  const lead=new Vector3(),up=new Vector3(0,1,0)
  const route=[supply,guide,eye,tip]
  const thread=route.slice(1).map(()=>piece(root,b=>rod(b,hemp,[0,0,0],[0,1,0],.004,4)))
  stage.cue((time,d)=>{
    const {phase,angle:a}=windingAt(time),look=(.5+.5*cos(phase))**6
    wheel.rotation.z=a%tau
    pose.pelvis.bone.position.set(.007,.894,.067)
    pose.spine.bone.rotation.set(.16+.053*cos(a),-.122,.026*sin(a))
    pose.head.bone.rotation.set(.263-.149*look,-.204-.445*look,.03*sin(a))
    plant(0,-.152,.093,-.064,0,-.153,1)
    plant(1,.171,.093,.092,0,.179,1)
    grasp(1,x+crank*cos(a),y+crank*sin(a),z-.323,-1.571,.109,.193)
    guide.set(-.377,1.121+.067*cos(a),.426+.063*sin(a*.25))
    grasp(0,guide.x,guide.y,guide.z,-1.41,.071,-.26)
    // At a changeover both bars lie on one tangent from the guide eye.
    let slope=-Infinity
    for(let i=0;i<6;i++){
      const rim=a+tau*i/6
      const u=x+(radius+.029)*cos(rim),h=y+(radius+.029)*sin(rim)
      const rise=(h-eye.y)/(u-eye.x)
      if(rise>slope){tip.set(u,h,z);slope=rise}
    }
    for(const [i,t] of thread.entries()){
      t.position.copy(route[i])
      lead.subVectors(route[i+1],t.position)
      t.scale.y=lead.length()
      t.quaternion.setFromUnitVectors(up,lead.normalize())
    }
    if(d<9)fingers(time,.16,0)
    expression(time,d,.111+.149*look,.258-.114*look)
  })
  return stage.finish()
}
