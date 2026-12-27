import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import {Activity} from '../exercits/activity'
import {oval,performer,piece,smooth,tau,unit} from '../gadeliv/stage'
import {dist,random,type P,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {turnings} from '../trinity/carving'
import {under} from '../wain'
import {axis,counter,floor,worker} from './plan'

const {cos,sin,exp}=Math
const gold=0xc39847,brass=0xb68940,glint=0xf0c262,iron=0x59483c
const arm=.262,drop=.304,h=counter.top+.006
const metal=new MeshStandardMaterial({
  vertexColors:true,metalness:.537,roughness:.371,side:DoubleSide,userData:{actor:true}
})
export const period=10.172
export const settle=6.881

function suspension(root:Group){
  return piece(root,b=>{
    for(const s of sides){
      rod(b,brass,[s*.017,0,0],[s*.017,.094,0],.006,7)
      rod(b,iron,[0,0,s*.044],[0,0,0],.008)
      oval(b,glint,0,0,s*.031,.011)
    }
    const p=(a:number):V=>[.033*cos(a),.128+.038*sin(a),0]
    for(let i=0;i<18;i++)rod(b,gold,p(i*tau/18),p((i+1)*tau/18),.006,7)
    rod(b,brass,[-.021,.096,0],[.021,.096,0],.007)
  },metal)
}
function bar(root:Group){
  return piece(root,b=>{
    for(const s of sides){
      for(const k of sides)rod(b,gold,[0,k*.018,0],[s*arm,0,0],.006,7)
      oval(b,glint,s*arm,0,0,.012,.014)
      oval(b,iron,s*arm*.42,0,0,.009)
    }
    rod(b,iron,[0,-.02,0],[0,.089,0],.004)
  },metal)
}
function pan(root:Group,weight:boolean){
  const dish=piece(root,b=>{
    turnings(b,gold,unit,0,0,[[0,0],[0,.042],[.011,.089],[.034,.112],[.041,.118],
      [.044,.116],[.044,.109],[.017,.087],[.004,.041],[.004,0]],24)
    for(let i=0;i<3;i++){
      const a=i*tau/3+.27
      const u=.111*cos(a),v=.111*sin(a)
      rod(b,iron,[0,drop,0],[u,.042,v],.0026,5)
      oval(b,glint,u,.042,v,.005,.006,6)
    }
    if(weight)turnings(b,brass,unit,0,0,[[.005,.041],[.014,.045],[.061,.042],[.073,.045],
      [.077,.043],[.083,.014],[.096,.014],[.103,.023],[.111,.022],[.112,0]],14)
  },metal)
  if(!weight)piece(dish,b=>{
    const seed=random(954)
    turnings(b,0x897449,unit,0,0,[[.01,.07],[.032,.094],[.06,0]],18)
    for(let i=0;i<176;i++){
      const r=.092*Math.sqrt(seed()),a=seed()*tau,x=r*cos(a),z=r*sin(a)
      const y=.063-.305*r+seed()*.006
      oval(b,[0x967446,0x847445,0xa18955,0x796c35][i%4],x,y,z,.006,.0039,4)
    }
  })
  return dish
}

export function weigh(parent:Group){
  const root=new Activity('En Urtekræmmer paa St. Pedersstræde')
  parent.add(root)
  root.position.set(worker[0],floor,worker[1])
  root.rotation.y=Math.atan2(axis.dz,-axis.dx)
  under(root,0,.031,.746,.624)
  const {pose,plant,grasp,expression}=performer(root,1,4)
  const {head,chest,spine,pelvis}=pose
  const fingers=shapeFingers(pose,false,false)
  const ring=suspension(root),beam=bar(root),pans=[pan(root,false),pan(root,true)]
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,worker)
    root.visible=range<23
    if(!root.visible||range>10&&time-last<.111)return
    last=time
    const t=time%period
    const lift=smooth(t,.661,1.954)-smooth(t,5.697,settle)
    const gaze=smooth(t,4.873,5.626)-smooth(t,7.26,8.091)
    const offer=smooth(t,6.382,7.744)-smooth(t,8.712,9.992)
    // The pivot and the unequal end heights share the same angle.
    // The cord lengths stay fixed and the two dishes remain level.
    const age=Math.max(0,t-.84)
    const tip=lift*(.017+.282*sin(4.79*age)*exp(-.834*age))
    const x=-.158-.025*lift+.014*sin(t*4.211)*lift
    const y=h+drop+.185*lift,z=.553-.036*lift
    ring.position.set(x,y,z)
    beam.position.copy(ring.position)
    beam.rotation.z=tip
    for(let i=0;i<2;i++){
      const s=sides[i]
      pans[i].position.set(x+s*arm*cos(tip),y-drop+s*arm*sin(tip),z)
    }
    pelvis.bone.position.set(-.024+.043*offer,.925-.018*offer,.011)
    spine.bone.rotation.set(.161-.093*lift,-.057+.057*offer,.023*lift)
    chest.bone.rotation.set(.081-.056*lift+.013*cos(time*2.221),-.083,.025*lift)
    head.bone.rotation.set(.336-.155*lift-.327*gaze,-.186+.223*lift*sin(time*2.714)+.213*gaze,.057*sin(time*1.613))
    plant(0,-.163,.095,.051,0,-.139,1)
    plant(1,.129,.093,-.061,0,.158,1)
    grasp(0,x,y+.138,z,-1.437,.431,.137)
    grasp(1,.319+.071*offer,1.018+.219*offer,.331+.153*offer,-1.764+.84*offer,-.296,-.106-1.144*offer)
    fingers(time,.37+.182*offer,-.285)
    expression(time+.114,range,.057+.427*gaze,.345+.292*lift)
  }
}
