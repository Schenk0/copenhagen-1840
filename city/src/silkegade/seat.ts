import * as T from 'three'
import hide from '../../assets/cast/brown_leather.webp'
import {Activity} from '../exercits/activity'
import {box,oval,performer,piece,smooth} from '../gadeliv/stage'
import {type Batch,dist,type P,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {texture} from '../surfaces'
import {under} from '../wain'
import {origin,wagon} from './plan'
import {brass,cherry,drop,hang,oak,seatX} from './wagon'

const {PI,sin,cos,exp}=Math
const oxblood=0x793c27,welt=0xae7450

function upholstery(b:Batch){
  // A shallow crown pressed down at the two rows of brass buttons.
  function patch(back:boolean){
    const c=back?oxblood:0x874934
    function p(u:number,v:number):V{
      const flute=(1-cos(u*PI*8))*(1-cos(v*PI*6))*.25
      const belly=(sin(u*PI)*sin(v*PI))**.45*(.053-.015*flute)
      const z=(u-.5)*.833
      if(back)return [-.174-v*.063+belly,.089+v*(.358+.055*sin(u*PI)),z]
      return [-.203+.449*v,.093+belly,z]
    }
    const edge=(q:V):V=>back?[q[0]-.053,q[1],q[2]]:[q[0],q[1]-.069,q[2]]
    for(let i=0;i<24;i++)for(let j=0;j<16;j++){
      const u=i/24,v=j/16
      const q=p(u,v),r=p((i+1)/24,v),s=p((i+1)/24,(j+1)/16),t=p(u,(j+1)/16)
      b.quad(c,q,r,s,t,.079,.062)
      b.quad(0x653422,edge(q),edge(t),edge(s),edge(r),.079,.062)
      function hem(a:V,z:V){
        b.quad(c,a,edge(a),edge(z),z,.067,.053)
        rod(b,welt,a,z,.005,5)
      }
      if(!i)hem(q,t)
      if(!j)hem(q,r)
      if(i===23)hem(r,s)
      if(j===15)hem(t,s)
    }
    if(back)for(const u of [.125,.375,.625,.875])for(const v of [.166,.5,.834])
      oval(b,brass,...p(u,v),.009,.008,7)
  }
  patch(false)
  patch(true)
}

function chair(root:T.Group){
  const rig=new T.Group()
  root.add(rig)
  const leather=new T.MeshStandardMaterial({normalMap:texture(hide),normalScale:new T.Vector2(.233,.233),
    roughness:.726,vertexColors:true,side:T.DoubleSide})
  leather.userData.actor=true
  piece(rig,upholstery,leather)
  piece(rig,b=>{
    box(b,oak,0,.002,0,.478,.049,.871)
    for(const s of sides){
      const z=s*.426
      rod(b,cherry,[-.193,0,z],[-.271,.462,z],.024,9)
      rod(b,cherry,[.153,.023,z],[.153,.243,z],.018,8)
      rod(b,oak,[.171,.244,z],[-.244,.263,z],.022,8)
      for(const x of [-.189,.189])rod(b,brass,[x,.004,z],[x,.004,z+s*.041],.022,8)
      oval(b,brass,.156,.246,z,.026,.015,8)
    }
    for(let i=0;i<16;i++){
      const at=(u:number):V=>[-.269,.451+.055*sin(PI*u/16),(u-8)*.054]
      rod(b,cherry,at(i),at(i+1),.019,8)
    }
  })
  const straps=sides.map(s=>{
    const mesh=piece(root,b=>{
      for(const t of sides){
        const z=t*.447
        box(b,0x603323,0,-drop*.5,z,.052,drop+.028,.016)
        for(const y of [-.055,-.126]){
          box(b,brass,0,y,z,.063,.011,.021)
          rod(b,brass,[0,y+.024,z],[0,y+.024,z+.013*t],.006,6)
        }
      }
    },leather)
    mesh.position.set(-seatX+s*.189,hang,0)
    return mesh
  })
  return (angle:number)=>{
    for(const strap of straps)strap.rotation.z=angle
    rig.position.set(-seatX+drop*sin(angle),hang-drop*cos(angle),0)
    return rig.position
  }
}

// Let the suspended seat oscillate under gravity, with losses in the
// leather at each swing. All four straps keep their original length.
export const period=7.514,release=2.118
export function demonstration(parent:T.Group){
  const root=new Activity('Agestolen')
  root.position.set(origin[0],0,origin[1])
  root.rotation.y=Math.atan2(wagon.dz,-wagon.dx)
  parent.add(root)
  const move=chair(root)
  const {actor,grasp,plant,pose,expression}=performer(root,3,2)
  const fingers=shapeFingers(pose,false,false)
  const {pelvis,spine,chest,head}=pose
  const x=-.279,z=-.907
  actor.position.set(x,0,z)
  under(root,x,z,.691,.613)
  under(root,0,0,3.719,1.687)
  for(const s of sides)for(const n of sides)under(root,s>0?.968:-1.044,n*.738,.636,.223)
  let previous=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,origin)
    root.visible=range<28
    if(!root.visible||range>10&&time-previous<.091)return
    previous=time
    const t=time%period,q=t-release
    const lean=smooth(t,.129,1.047)-smooth(t,2.184,2.97)
    const hold=smooth(t,.301,1.076)-smooth(t,release,2.68)
    const show=smooth(t,2.674,3.586)-smooth(t,5.291,6.253)
    const wave=sin(PI*hold)
    const angle=q>0?.573*exp(-.908*q)*cos(q*Math.sqrt(9.81/drop))*(1-smooth(t,6.319,7.44)):
      .573*smooth(t,1.101,release)
    const seat=move(angle)
    pelvis.bone.position.set(.03*lean,.92-.017*lean,.018)
    spine.bone.rotation.set(.067+.142*lean,.056+.127*show,-.026*lean)
    chest.bone.rotation.set(.04+.014*sin(1.48*time),.024+.164*show,0)
    head.bone.rotation.set(.226+.092*lean-.219*show+.028*sin(time*2.7),.138+.544*show+.43*angle,-.054*show)
    plant(0,-.146,.093,.017,0,-.231,1)
    plant(1,.129,.093,-.059,0,.163,1)
    const u=q>0?.573:angle
    const base=seat.x-x-.247+drop*(sin(u)-sin(angle))
    const y=seat.y+.494+drop*(cos(angle)-cos(u))
    grasp(0,base*hold+(-.239+.052*show)*(1-hold),y*hold+(1.341+.124*show)*(1-hold)+.119*wave,
      (.532*hold+.32*(1-hold))-.016*wave,-.961-1.096*hold,.134,-.221)
    grasp(1,.241+.064*show,1.342+.124*show,.347+.092*show,-1.249-.166*show,-.316*show,.196)
    const hand=pose.sides[0]
    hand.knuckle.bone.rotation.z=.377+.371*hold
    fingers(time,show,show)
    expression(time,range,.069+.421*show,.426*hold)
  }
}
